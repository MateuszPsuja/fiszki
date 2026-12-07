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