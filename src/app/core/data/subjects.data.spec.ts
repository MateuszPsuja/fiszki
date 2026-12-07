import { SUBJECTS, getWordFlag, hasWordSvg } from './subjects.data';
import type { VocabularyWord } from '../models/subject.model';

describe('countries subject data', () => {
  const countries = SUBJECTS.find(s => s.id === 'countries');

  it('exposes the migrated countries subject', () => {
    expect(countries).toBeTruthy();
    // 21 countries + 21 citizens, as in kraje.html.
    expect(countries?.words.length).toBe(42);
  });

  it('gives every country its own flag and no citizen one', () => {
    const words = countries!.words;
    for (const word of words) {
      if (word.category === 'countries') {
        expect(word.flag).toBeTruthy();
      } else {
        expect(word.flag).toBeUndefined();
      }
    }
  });

  it('uses unique word ids', () => {
    const ids = SUBJECTS.flatMap(s => s.words.map(w => w.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe('getWordFlag', () => {
    const find = (polish: string): VocabularyWord => {
      const word = countries!.words.find(w => w.polish === polish);
      if (!word) throw new Error(`no such word: ${polish}`);
      return word;
    };

    it('returns the flag carried by a country', () => {
      expect(getWordFlag(find('Polska'))).toBe('🇵🇱');
      expect(getWordFlag(find('Wielka Brytania'))).toBe('🇬🇧');
      expect(getWordFlag(find('Stany zjednoczone'))).toBe('🇺🇸');
    });

    it('falls back to the country flag for a citizen', () => {
      expect(getWordFlag(find('Polak'))).toBe('🇵🇱');
      expect(getWordFlag(find('Brytyjczyk'))).toBe('🇬🇧');
      expect(getWordFlag(find('Amerykanin'))).toBe('🇺🇸');
    });

    it('returns null for words without any flag', () => {
      const red = SUBJECTS.find(s => s.id === 'colors')!.words[0];
      expect(red.polish).toBe('czerwony');
      expect(getWordFlag(red)).toBeNull();
    });
  });
});

describe('vocabulary deck sizes', () => {
  // The agreed sizes: colors 20, numbers 10, animals 40, food 70, home 70.
  const expectedSizes: Record<string, number> = {
    colors: 20,
    numbers: 10,
    animals: 40,
    food: 70,
    home: 70,
    school: 50,
    travel: 50,
  };

  for (const [subjectId, size] of Object.entries(expectedSizes)) {
    it(`has ${size} words in "${subjectId}"`, () => {
      const subject = SUBJECTS.find(s => s.id === subjectId);
      expect(subject).toBeTruthy();
      expect(subject?.words.length).toBe(size);
    });

    // A missing illustration is silent: the quiz hides the picture instead of
    // erroring, so this guards against a word added without its SVG.
    it(`gives every "${subjectId}" word an illustration`, () => {
      const subject = SUBJECTS.find(s => s.id === subjectId)!;
      const missing = subject.words.filter(w => !hasWordSvg(w.svgId)).map(w => w.polish);
      expect(missing).toEqual([]);
    });

    it(`gives every "${subjectId}" word a unique id and english name`, () => {
      const words = SUBJECTS.find(s => s.id === subjectId)!.words;
      const ids = words.map(w => w.id);
      expect(new Set(ids).size).toBe(ids.length);

      const polishNames = words.map(w => w.polish.toLowerCase());
      expect(new Set(polishNames).size).toBe(polishNames.length);
    });
  }
});

describe('word levels', () => {
  // Only the two big subjects are split into difficulty tiers; the rest stay
  // level-less and must keep working (they default to 'easy').
  it('tags every animals/food word with a known level', () => {
    for (const id of ['animals', 'food']) {
      const words = SUBJECTS.find(s => s.id === id)!.words;
      const unknown = words.filter(w => !['easy', 'medium', 'hard'].includes(w.level ?? ''));
      expect(unknown).toEqual([]);
    }
  });

  it('leaves colors/numbers/countries without levels', () => {
    for (const id of ['colors', 'numbers', 'countries']) {
      const words = SUBJECTS.find(s => s.id === id)!.words;
      expect(words.every(w => w.level === undefined)).toBe(true);
    }
  });

  it('has enough easy words to fill a small deck in animals and food', () => {
    for (const id of ['animals', 'food']) {
      const words = SUBJECTS.find(s => s.id === id)!.words;
      const easy = words.filter(w => w.level === 'easy').length;
      expect(easy).toBeGreaterThanOrEqual(10);
    }
  });
});