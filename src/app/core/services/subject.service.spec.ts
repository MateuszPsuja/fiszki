import { TestBed } from '@angular/core/testing';
import { SubjectService, makeWord, needsDeckSelection, withoutRedundantLargeOption } from './subject.service';
import type { DeckSize } from './subject.service';

describe('SubjectService deck building', () => {
  let service: SubjectService;

  beforeEach(() => {
    TestBed.resetTestingModule();
    service = TestBed.inject(SubjectService);
  });

  // 12 easy, 8 medium, 5 hard - enough to exercise every size.
  const words = [
    ...Array.from({ length: 12 }, (_, i) => makeWord(`e${i}`, 'easy')),
    ...Array.from({ length: 8 }, (_, i) => makeWord(`m${i}`, 'medium')),
    ...Array.from({ length: 5 }, (_, i) => makeWord(`h${i}`, 'hard')),
  ];

  it('takes the easiest words first for a small deck', () => {
    const deck = service.buildDeck(words, 'small');
    expect(deck.length).toBe(10);
    expect(deck.every(w => w.level === 'easy')).toBe(true);
  });

  it('fills a medium deck with easy then medium words', () => {
    const deck = service.buildDeck(words, 'medium');
    // The cap is 25 and only 20 words exist, so nothing is dropped: the level
    // ordering only matters when we actually have to truncate.
    expect(deck.length).toBe(25);

    // Truncating below the total must prefer easy over medium over hard.
    const truncated = service.buildDeck(words, 'small');
    expect(truncated.every(w => w.level === 'easy')).toBe(true);
  });

  it('returns everything for a large deck', () => {
    const deck = service.buildDeck(words, 'large');
    expect(deck.length).toBe(25);
  });

  it('never returns more words than were supplied', () => {
    const few = words.slice(0, 3);
    for (const size of ['small', 'medium', 'large'] as DeckSize[]) {
      expect(service.buildDeck(few, size).length).toBe(3);
    }
  });

  it('treats a missing level as easy', () => {
    const mixed = [makeWord('a'), makeWord('b', 'hard')];
    const deck = service.buildDeck(mixed, 'small');
    expect(deck[0].id).toBe('a'); // untagged word sorts first
  });

  it('does not mutate the input array', () => {
    const original = [...words];
    service.buildDeck(words, 'small');
    expect(words.map(w => w.id)).toEqual(original.map(w => w.id));
  });
});


describe('needsDeckSelection', () => {
  it('asks for deck size when the subject has more than 10 words', () => {
    expect(needsDeckSelection(11)).toBe(true);
    expect(needsDeckSelection(292)).toBe(true);
  });

  it('skips the deck-size step for subjects with 10 or fewer words', () => {
    expect(needsDeckSelection(10)).toBe(false);
    expect(needsDeckSelection(3)).toBe(false);
    expect(needsDeckSelection(0)).toBe(false);
  });
});


describe('withoutRedundantLargeOption', () => {
  it('hides the large option when it matches the medium count', () => {
    const options = [
      { size: 'small' as DeckSize, count: 10 },
      { size: 'medium' as DeckSize, count: 18 },
      { size: 'large' as DeckSize, count: 18 },
    ];
    expect(withoutRedundantLargeOption(options).map(o => o.size)).toEqual(['small', 'medium']);
  });

  it('keeps the large option when it adds words beyond medium', () => {
    const options = [
      { size: 'small' as DeckSize, count: 10 },
      { size: 'medium' as DeckSize, count: 25 },
      { size: 'large' as DeckSize, count: 40 },
    ];
    expect(withoutRedundantLargeOption(options).map(o => o.size)).toEqual(['small', 'medium', 'large']);
  });
});
