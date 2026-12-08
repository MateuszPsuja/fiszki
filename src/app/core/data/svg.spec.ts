import { WORD_SVGS } from './svg/index';
import { COLORS_SVGS } from './svg/colors';
import { NUMBERS_SVGS } from './svg/numbers';
import { ANIMALS_SVGS } from './svg/animals';
import { FOOD_SVGS } from './svg/food';
import { HOME_SVGS } from './svg/home';
import { SCHOOL_SVGS } from './svg/school';
import { TRAVEL_SVGS } from './svg/travel';
import { SHARED_SVGS } from './svg/shared';

describe('word SVG registry', () => {
  const records: Array<[string, Record<string, string>]> = [
    ['shared', SHARED_SVGS],
    ['colors', COLORS_SVGS],
    ['numbers', NUMBERS_SVGS],
    ['animals', ANIMALS_SVGS],
    ['food', FOOD_SVGS],
    ['home', HOME_SVGS],
    ['school', SCHOOL_SVGS],
    ['travel', TRAVEL_SVGS],
  ];

  // A key defined in two category files would be silently overwritten by the
  // spread in svg/index.ts, so the merged size must equal the sum of parts.
  it('has no duplicate keys across category files', () => {
    const total = records.reduce((sum, [, rec]) => sum + Object.keys(rec).length, 0);
    expect(Object.keys(WORD_SVGS).length).toBe(total);
  });

  it('merges every category record into WORD_SVGS', () => {
    for (const [, rec] of records) {
      for (const key of Object.keys(rec)) {
        expect(WORD_SVGS[key]).toBe(rec[key]);
      }
    }
  });

  it('gives every illustration a non-empty svg string', () => {
    for (const [key, svg] of Object.entries(WORD_SVGS)) {
      expect(svg, key).toMatch(/^<svg /);
    }
  });
});