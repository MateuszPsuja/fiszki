export type SubjectDifficulty = 'beginner' | 'intermediate' | 'advanced';

/**
 * How hard a single word is to learn. Drives the "how many words do I want?"
 * screen: an easy deck takes only `easy` words, a big one takes everything.
 */
export type WordLevel = 'easy' | 'medium' | 'hard';

export interface VocabularyWord {
  id: string;
  polish: string;
  english: string[];
  svgId?: string; // key to look up inline SVG illustration (optional - quiz hides the picture when absent)
  flag?: string; // emoji flag of the country this word belongs to (optional)
  category: string;
  /** Learning difficulty. Defaults to 'easy' when omitted, so old data keeps working. */
  level?: WordLevel;
}

export interface Subject {
  id: string;
  namePl: string;
  nameEn: string;
  icon: string; // emoji
  color: string; // Tailwind gradient classes
  difficulty: SubjectDifficulty;
  words: VocabularyWord[];
}