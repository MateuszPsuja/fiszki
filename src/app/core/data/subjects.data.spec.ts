import { SUBJECTS, getWordFlag } from './subjects.data';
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