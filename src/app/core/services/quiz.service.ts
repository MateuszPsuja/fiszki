import { Injectable, signal } from '@angular/core';
import type { VocabularyWord } from '../models/subject.model';

export type QuizMode = 'pl-en' | 'en-pl';

export interface QuizState {
  words: VocabularyWord[];
  currentIndex: number;
  mistakesCount: number;
  startTime: number | null;
  timerInterval: ReturnType<typeof setInterval> | null;
  isComplete: boolean;
}

@Injectable({ providedIn: 'root' })
export class QuizService {
  private readonly _state = signal<QuizState>({
    words: [],
    currentIndex: 0,
    mistakesCount: 0,
    startTime: null,
    timerInterval: null,
    isComplete: false,
  });

  /** Direction chosen by the player. Owned here (not in a component) so it survives navigation. */
  private readonly _mode = signal<QuizMode | null>(null);
  readonly mode = this._mode.asReadonly();

  /** Size of the deck when the quiz started - needed for scoring, since `words` shrinks as you answer. */
  private totalWords = 0;

  /** Ids of words answered correctly at least once during this run. */
  private readonly masteredIds = new Set<string>();

  /**
   * Ids of words that were missed on their FIRST attempt, deduplicated: a word
   * failed twice still counts as one failure. This is what the score is built
   * from - see calculateScore().
   */
  private readonly wrongFirstTryIds = new Set<string>();

  readonly state = this._state.asReadonly();
  readonly currentWord = signal<VocabularyWord | null>(null);
  readonly progress = signal({ completed: 0, total: 0, mistakes: 0 });
  readonly elapsedTime = signal('00:00');

  setMode(mode: QuizMode): void {
    this._mode.set(mode);
  }

  startQuiz(words: VocabularyWord[]): void {
    const shuffled = this.shuffleArray([...words]);
    this.totalWords = shuffled.length;
    this.masteredIds.clear();
    this.wrongFirstTryIds.clear();

    this._state.set({
      words: shuffled,
      currentIndex: 0,
      mistakesCount: 0,
      startTime: Date.now(),
      timerInterval: null,
      isComplete: false,
    });

    this.updateCurrentWord();
    this.startTimer();
  }

  private updateCurrentWord(): void {
    const state = this._state();
    const word = state.words[state.currentIndex] ?? null;
    this.currentWord.set(word);

    // Progress is measured against the ORIGINAL deck size: `completed` counts the
    // words mastered so far, while `total` stays fixed. Deriving it from the
    // shrinking pool (as before) always produced completed === 0 and a frozen bar.
    this.progress.set({
      completed: this.masteredIds.size,
      total: this.totalWords,
      mistakes: state.mistakesCount,
    });
  }

  private startTimer(): void {
    this.stopTimer();
    const interval = setInterval(() => {
      const state = this._state();
      if (state.startTime) {
        const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
        const seconds = (elapsed % 60).toString().padStart(2, '0');
        this.elapsedTime.set(`${minutes}:${seconds}`);
      }
    }, 1000);

    this._state.update(s => ({ ...s, timerInterval: interval }));
  }

  stopTimer(): void {
    const state = this._state();
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      this._state.update(s => ({ ...s, timerInterval: null }));
    }
  }

  getElapsedTime(): string {
    return this.elapsedTime();
  }

  checkAnswer(userAnswer: string, mode: QuizMode): boolean {
    const word = this.currentWord();
    if (!word) return false;

    const normalizedUser = this.normalizeString(userAnswer);
    let isCorrect = false;

    if (mode === 'pl-en') {
      isCorrect = word.english.some(ans => this.normalizeString(ans) === normalizedUser);
    } else {
      isCorrect = this.normalizeString(word.polish) === normalizedUser;
    }

    return isCorrect;
  }

  handleCorrectAnswer(): void {
    const state = this._state();
    // Remember the word as mastered before it leaves the pool.
    const answered = state.words[state.currentIndex];
    if (answered) this.masteredIds.add(answered.id);

    // Remove word from pool (it's been mastered)
    const newWords = [...state.words];
    newWords.splice(state.currentIndex, 1);

    this._state.update(s => ({ ...s, words: newWords }));
    // Refresh progress right away - advanceToNext() may find an empty pool and
    // return before calling updateCurrentWord(), which would leave the bar stale.
    this.refreshProgress();
    this.advanceToNext();
  }

  handleWrongAnswer(): void {
    const state = this._state();
    const word = state.words[state.currentIndex];

    // Record the miss for scoring - but only once per word, so a word that is
    // re-queued and failed again does not double-count against the score.
    if (word) this.wrongFirstTryIds.add(word.id);

    // Move word deeper in queue (not to the very end)
    const newWords = [...state.words];
    newWords.splice(state.currentIndex, 1);
    const insertPos = Math.min(
      newWords.length,
      Math.max(3, Math.floor(newWords.length / 2))
    );
    newWords.splice(insertPos, 0, word);

    this._state.update(s => ({
      ...s,
      words: newWords,
      mistakesCount: s.mistakesCount + 1,
    }));

    this.refreshProgress();
    this.advanceToNext();
  }

  /** Re-publish the progress snapshot from current state (mastered count / deck size). */
  private refreshProgress(): void {
    const state = this._state();
    this.progress.set({
      completed: this.masteredIds.size,
      total: this.totalWords,
      mistakes: state.mistakesCount,
    });
  }

  private advanceToNext(): void {
    const state = this._state();
    if (state.words.length === 0) {
      this._state.update(s => ({ ...s, isComplete: true }));
      this.stopTimer();
      return;
    }

    // Always show index 0 since we removed/inserted words
    this._state.update(s => ({ ...s, currentIndex: 0 }));
    this.updateCurrentWord();
  }

  calculateScore(): number {
    // Accuracy-based score: the share of deck words answered correctly on their
    // FIRST try. The old formula divided mistakes by totalWords * 2, which kept
    // scores pinned near 95% even when half the deck was missed (e.g. a 70-word
    // food deck needed >140 mistakes to drop below 95%). Deduplicating misses
    // per word means re-answering a previously-missed word neither inflates nor
    // deflates the result - only distinct first-try failures count.
    if (this.totalWords === 0) return 0;
    const accuracy = 1 - this.wrongFirstTryIds.size / this.totalWords;
    return Math.max(0, Math.min(100, Math.round(accuracy * 100)));
  }

  getCompletedWordIds(): string[] {
    // Words answered correctly at least once during this run.
    return [...this.masteredIds];
  }

  private normalizeString(str: string): string {
    return str.trim().toLowerCase()
      .replace(/ą/g, 'a')
      .replace(/ć/g, 'c')
      .replace(/ę/g, 'e')
      .replace(/ł/g, 'l')
      .replace(/ń/g, 'n')
      .replace(/ó/g, 'o')
      .replace(/ś/g, 's')
      .replace(/ź|ż/g, 'z');
  }

  private shuffleArray<T>(array: T[]): T[] {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  reset(): void {
    this.stopTimer();
    this.totalWords = 0;
    this.masteredIds.clear();
    this.wrongFirstTryIds.clear();
    this._state.set({
      words: [],
      currentIndex: 0,
      mistakesCount: 0,
      startTime: null,
      timerInterval: null,
      isComplete: false,
    });
    this.currentWord.set(null);
    this.progress.set({ completed: 0, total: 0, mistakes: 0 });
    this.elapsedTime.set('00:00');
  }
}