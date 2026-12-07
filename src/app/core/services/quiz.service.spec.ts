import { TestBed } from '@angular/core/testing';
import { QuizService } from './quiz.service';
import type { VocabularyWord } from '../models/subject.model';

const word = (id: string): VocabularyWord => ({
  id,
  polish: id,
  english: [`${id}-en`],
  category: 'test',
});

describe('QuizService completion', () => {
  let service: QuizService;

  beforeEach(() => {
    TestBed.resetTestingModule();
    service = TestBed.inject(QuizService);
  });

  it('marks the quiz complete once the last word is answered correctly', () => {
    service.startQuiz([word('a'), word('b')]);

    service.checkAnswer('a-en', 'pl-en');
    service.handleCorrectAnswer();
    expect(service.state().isComplete).toBe(false);

    // Answering the final remaining word empties the pool.
    const last = service.currentWord()!;
    service.checkAnswer(last.english[0], 'pl-en');
    service.handleCorrectAnswer();

    expect(service.state().words.length).toBe(0);
    expect(service.state().isComplete).toBe(true);
  });

  it('does not keep re-arming the timer after completion', () => {
    service.startQuiz([word('a')]);
    const last = service.currentWord()!;
    service.checkAnswer(last.english[0], 'pl-en');
    service.handleCorrectAnswer();

    expect(service.state().isComplete).toBe(true);
    // stopTimer() must have cleared the interval handle, otherwise a stale
    // timer keeps ticking (and re-entering the signal) after the quiz ended.
    expect(service.state().timerInterval).toBeNull();
  });
});

describe('QuizService scoring', () => {
  let service: QuizService;

  beforeEach(() => {
    TestBed.resetTestingModule();
    service = TestBed.inject(QuizService);
  });

  /** Answer the currently displayed word correctly and advance. */
  function answerCurrentCorrectly(): void {
    const current = service.currentWord()!;
    expect(service.checkAnswer(current.english[0], 'pl-en')).toBe(true);
    service.handleCorrectAnswer();
  }

  it('scores 100 when every word is answered correctly on the first try', () => {
    service.startQuiz([word('a'), word('b'), word('c')]);

    while (!service.state().isComplete) answerCurrentCorrectly();

    expect(service.calculateScore()).toBe(100);
  });

  it('scores 75 when one word of four is missed on the first try', () => {
    service.startQuiz([word('a'), word('b'), word('c'), word('d')]);

    // Miss 'a' once (it gets re-queued), then answer everything correctly.
    const first = service.currentWord()!;
    expect(service.checkAnswer('wrong-answer', 'pl-en')).toBe(false);
    service.handleWrongAnswer();

    while (!service.state().isComplete) answerCurrentCorrectly();

    // 1 distinct first-try miss out of 4 words -> accuracy (4 - 1) / 4 = 75%.
    expect(service.calculateScore()).toBe(75);
  });

  it('counts a word missed twice as a single failure', () => {
    // Deterministic scenario: a one-word deck, so the re-queued word is always
    // the card shown next (handleWrongAnswer() inserts mid-pool, which with a
    // single remaining word puts it back at index 0).
    service.startQuiz([word('solo')]);

    expect(service.checkAnswer('nope', 'pl-en')).toBe(false);
    service.handleWrongAnswer();
    expect(service.calculateScore()).toBe(0); // 1 of 1 words missed

    const solo = service.currentWord()!;
    expect(solo.id).toBe('solo'); // re-queued back into the pool
    expect(service.checkAnswer('nope', 'pl-en')).toBe(false);
    service.handleWrongAnswer();
    // Second miss of the SAME word must not change the score.
    expect(service.calculateScore()).toBe(0);

    while (!service.state().isComplete) answerCurrentCorrectly();
    expect(service.calculateScore()).toBe(0);
  });

  it('returns 0 for an empty deck without producing NaN', () => {
    service.startQuiz([]);
    expect(Number.isNaN(service.calculateScore())).toBe(false);
    expect(service.calculateScore()).toBe(0);
  });

  it('clears first-try misses when a new quiz starts', () => {
    service.startQuiz([word('a'), word('b')]);
    const first = service.currentWord()!;
    service.checkAnswer('nope', 'pl-en');
    service.handleWrongAnswer();
    expect(service.calculateScore()).toBe(50);

    // A fresh run must not inherit the previous run's misses.
    service.startQuiz([word('c'), word('d')]);
    while (!service.state().isComplete) answerCurrentCorrectly();
    expect(service.calculateScore()).toBe(100);
  });
});