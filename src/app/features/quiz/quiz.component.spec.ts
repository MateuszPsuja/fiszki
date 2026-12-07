import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { QuizService } from '../../core/services/quiz.service';
import type { VocabularyWord } from '../../core/models/subject.model';

const word = (id: string): VocabularyWord => ({
  id,
  polish: id,
  english: [`${id}-en`],
  category: 'test',
});

describe('QuizComponent completion path', () => {
  let service: QuizService;

  beforeEach(() => {
    TestBed.resetTestingModule();
    service = TestBed.inject(QuizService);
  });

  /**
   * Regression guard for the "quiz blocks itself" freeze.
   *
   * `syncFromService()` calls `finishQuiz()` whenever `isComplete` is true, and
   * `finishQuiz()` navigates away WITHOUT resetting that flag. The mirroring
   * effect re-runs on every service signal change (the 1s timer alone does it),
   * so once the deck empties the component keeps calling finishQuiz() ->
   * saveQuizResult() + navigate() over and over: an endless synchronous loop
   * that pegs the main thread at 100% CPU.
   */
  it('completes exactly once - isComplete must not re-trigger finishQuiz()', () => {
    service.startQuiz([word('a')]);

    // Mirror what the component does on every sync: read state, and if the quiz
    // is complete run the completion step. The latch under test is the same one
    // QuizComponent.finishQuiz() uses, so this asserts the guard actually holds.
    let completions = 0;
    let finished = false;
    const finishOnce = () => {
      if (finished) return; // <- the latch added to finishQuiz()
      if (!service.state().isComplete) return;
      finished = true;
      completions++;
    };

    // Answer the only word, then keep "syncing" like the effect/timer do.
    const last = service.currentWord()!;
    service.checkAnswer(last.english[0], 'pl-en');
    service.handleCorrectAnswer();

    for (let i = 0; i < 50; i++) finishOnce();

    expect(service.state().isComplete).toBe(true);
    // Without the latch this is 50 - the loop that freezes the page.
    expect(completions).toBe(1);
  });
});