import { Injectable, computed, signal } from '@angular/core';
import type { Subject, VocabularyWord, WordLevel } from '../models/subject.model';

/** How many words a session should cover - chosen on the "how much?" screen. */
export type DeckSize = 'small' | 'medium' | 'large';

/** Words per deck size. `large` always means "everything available". */
const DECK_SIZES: Record<DeckSize, number> = {
  small: 10,
  medium: 25,
  large: Number.MAX_SAFE_INTEGER,
};

/**
 * True when a subject is big enough to be worth asking how many words the
 * session should cover. Smaller subjects skip the "how many words?" step and
 * go straight to the quiz - choosing a deck size out of ~10 words is pointless.
 */
export function needsDeckSelection(wordCount: number): boolean {
  return wordCount > 10;
}

/**
 * Drops the "large" option when it offers no more words than "medium": a
 * subject with 25 or fewer words would otherwise show two identical rows.
 */
export function withoutRedundantLargeOption(
  options: Array<{ size: DeckSize; count: number }>,
): Array<{ size: DeckSize; count: number }> {
  const mediumCount = options.find(o => o.size === 'medium')?.count;
  return options.filter(o => o.size !== 'large' || o.count !== mediumCount);
}

@Injectable({ providedIn: 'root' })
export class SubjectService {
  private readonly subjects = signal<Subject[]>([]);

  /** True once the lazily-imported word data has arrived. */
  readonly loaded = computed(() => this.subjects().length > 0);

  constructor() {
    this.loadSubjects();
  }

  private loadSubjects(): void {
    // Import will be done dynamically to keep bundle small
    import('../data/subjects.data').then(module => {
      this.subjects.set(module.SUBJECTS);
    });
  }

  getSubjects(): Subject[] {
    return this.subjects();
  }

  getSubjectById(id: string): Subject | undefined {
    return this.subjects().find(s => s.id === id);
  }

  getWordsForSubject(subjectId: string): VocabularyWord[] {
    const subject = this.getSubjectById(subjectId);
    return subject?.words ?? [];
  }

  /**
   * True when a subject is worth asking about deck size.
   *
   * Only subjects that actually span difficulty levels benefit from the choice -
   * for the rest we skip the screen and go straight to the quiz, so nothing that
   * worked before changes behaviour.
   */
  hasLevels(subjectId: string): boolean {
    const words = this.getWordsForSubject(subjectId);
    return new Set(words.map(w => w.level ?? 'easy')).size > 1;
  }

  /** How many words each deck size would yield for a subject. */
  getDeckOptions(subjectId: string): Array<{ size: DeckSize; count: number }> {
    const words = this.getWordsForSubject(subjectId);
    const options = (Object.keys(DECK_SIZES) as DeckSize[]).map(size => ({
      size,
      count: Math.min(this.buildDeck(words, size).length, words.length),
    }));
    return withoutRedundantLargeOption(options);
  }

  /**
   * Build the deck for a session.
   *
   * Words are taken easiest-first and never exceed the requested size, so a
   * "small" deck is always the beginner subset rather than an arbitrary slice.
   */
  buildDeck(words: VocabularyWord[], size: DeckSize): VocabularyWord[] {
    const limit = DECK_SIZES[size];
    if (words.length <= limit) return [...words];

    const rank: Record<WordLevel, number> = { easy: 0, medium: 1, hard: 2 };
    // Stable sort by difficulty keeps the original order inside each level.
    const sorted = words
      .map((word, index) => ({ word, index }))
      .sort((a, b) => rank[a.word.level ?? 'easy'] - rank[b.word.level ?? 'easy'] || a.index - b.index);

    return sorted.slice(0, limit).map(entry => entry.word);
  }

  /** Convenience wrapper: subject + deck size in one call. */
  getDeckForSubject(subjectId: string, size: DeckSize = 'large'): VocabularyWord[] {
    return this.buildDeck(this.getWordsForSubject(subjectId), size);
  }
}

/** Test-only helper: build a word without touching the real data file. */
export function makeWord(id: string, level?: WordLevel): VocabularyWord {
  return { id, polish: id, english: [id], category: 'test', level };
}