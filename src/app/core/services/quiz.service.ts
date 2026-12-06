import { Injectable, signal } from '@angular/core';
import type { VocabularyWord } from '../models/subject.model';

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

  readonly state = this._state.asReadonly();
  readonly currentWord = signal<VocabularyWord | null>(null);
  readonly progress = signal({ completed: 0, total: 0, mistakes: 0 });
  readonly elapsedTime = signal('00:00');

  startQuiz(words: VocabularyWord[]): void {
    const shuffled = this.shuffleArray([...words]);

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

    const completed = state.words.length - (state.words.length - state.currentIndex);
    this.progress.set({
      completed,
      total: state.words.length,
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

  checkAnswer(userAnswer: string, mode: 'pl-en' | 'en-pl'): boolean {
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
    // Remove word from pool (it's been mastered)
    const newWords = [...state.words];
    newWords.splice(state.currentIndex, 1);

    this._state.update(s => ({ ...s, words: newWords }));
    this.advanceToNext();
  }

  handleWrongAnswer(): void {
    const state = this._state();
    const word = state.words[state.currentIndex];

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

    this.progress.update(p => ({ ...p, mistakes: p.mistakes + 1 }));
    this.advanceToNext();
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
    const state = this._state();
    const totalWords = state.words.length + (state.words.length === 0 ? 0 : 1); // approximate
    const maxMistakes = Math.max(totalWords * 2, 1);
    return Math.max(0, Math.round((1 - state.mistakesCount / maxMistakes) * 100));
  }

  getCompletedWordIds(): string[] {
    // Words that were never missed are "completed"
    // This is a simplification - in reality we'd track per-word errors
    const state = this._state();
    return state.words.map(w => w.id);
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