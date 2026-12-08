import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import QuizComponent from './quiz.component';
import { QuizService } from '../../core/services/quiz.service';
import { SubjectService } from '../../core/services/subject.service';
import { SpeechService } from '../../core/services/speech.service';
import { SoundService, FEEDBACK_SOUND_DELAY_MS } from '../../core/services/sound.service';
import { UserService } from '../../core/services/user.service';
import type { VocabularyWord } from '../../core/models/subject.model';

const word = (id: string): VocabularyWord => ({
  id,
  polish: id,
  english: [`${id}-en`],
  category: 'test',
});

/**
 * Component-side guards for the quiz lifecycle.
 *
 * These mount the real `QuizComponent` (with stubbed audio/route/data services)
 * instead of re-implementing its logic, so a regression in the component - most
 * importantly the `finished` latch that stops `finishQuiz()` from re-running -
 * is actually caught here.
 */
describe('QuizComponent', () => {
  const navigate = vi.fn();
  const saveQuizResult = vi.fn();
  const deck = [word('a')];

  let fixture: ComponentFixture<QuizComponent>;
  let component: QuizComponent;
  let quizService: QuizService;

  beforeEach(() => {
    navigate.mockClear();
    saveQuizResult.mockClear();
    TestBed.resetTestingModule();

    TestBed.configureTestingModule({
      imports: [QuizComponent],
      providers: [
        { provide: Router, useValue: { navigate } },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: { get: (key: string) => (key === 'userId' ? 'u1' : 's1') },
              queryParamMap: { get: () => null },
            },
          },
        },
        // jsdom implements neither speechSynthesis nor AudioContext, so both
        // audio services are stubbed to settle immediately.
        { provide: SpeechService, useValue: { speak: () => Promise.resolve(), cancel: () => {} } },
        {
          provide: SoundService,
          useValue: {
            playCorrect: () => Promise.resolve(),
            playWrong: () => Promise.resolve(),
            dispose: () => {},
          },
        },
        {
          provide: SubjectService,
          useValue: {
            loaded: signal(true),
            getDeckForSubject: () => deck,
            getSubjectById: () => undefined,
          },
        },
        { provide: UserService, useValue: { users: signal([]), saveQuizResult } },
        { provide: DomSanitizer, useValue: { bypassSecurityTrustHtml: (html: string) => html } },
      ],
    });

    fixture = TestBed.createComponent(QuizComponent);
    component = fixture.componentInstance;
    quizService = TestBed.inject(QuizService);
  });

  afterEach(() => {
    fixture.destroy();
  });

  /** Let pending timers/microtasks run, then render. */
  async function settle(ms = 0): Promise<void> {
    if (ms > 0) await new Promise(resolve => setTimeout(resolve, ms));
    fixture.detectChanges();
  }

  /** Mount, pick a direction, and let the auto-start effect begin the quiz. */
  function startQuiz(): void {
    fixture.detectChanges();
    component.selectMode('pl-en');
    fixture.detectChanges();
  }

  it('auto-starts the quiz once a direction is picked', () => {
    fixture.detectChanges();
    expect(quizService.state().words.length).toBe(0);

    component.selectMode('pl-en');
    fixture.detectChanges();

    expect(quizService.state().words.length).toBe(1);
    expect(quizService.currentWord()).toBeTruthy();
  });

  it('shows the direction screen again when the quiz is re-entered', () => {
    startQuiz();
    expect(component.mode()).toBe('pl-en');
    const startTime = quizService.state().startTime;

    // Simulate leaving the quiz (Wróć / Kolejny test) and coming back: a fresh
    // component instance must land on the selection screen, not resume the old
    // direction. The mode used to be persisted in QuizService and restored in
    // ngOnInit, which made it impossible to change the direction.
    fixture.destroy();
    fixture = TestBed.createComponent(QuizComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.mode()).toBeNull();
    // No auto-resume: the deck must not be (re)started behind the selection screen.
    expect(quizService.state().startTime).toBe(startTime);
  });

  it('finishes exactly once - saves and navigates a single time', async () => {
    startQuiz();

    // Answer the only word correctly through the real UI path.
    component.userAnswer.set('a-en');
    component.checkAnswer();

    // The feedback sequence waits for speech plus the cue delay before resyncing.
    await settle(FEEDBACK_SOUND_DELAY_MS + 250);

    expect(saveQuizResult).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith(
      ['/summary', 'u1', 's1'],
      expect.objectContaining({ state: expect.objectContaining({ score: 100 }) }),
    );
  });

  it('does not re-finish when service signals change after completion', async () => {
    startQuiz();

    component.userAnswer.set('a-en');
    component.checkAnswer();
    await settle(FEEDBACK_SOUND_DELAY_MS + 250);
    expect(navigate).toHaveBeenCalledTimes(1);

    // The elapsed-time tick is what used to re-enter finishQuiz() in a tight
    // loop (save + navigate forever) and freeze the page. The latch must hold.
    quizService.elapsedTime.set('00:05');
    await settle();

    expect(navigate).toHaveBeenCalledTimes(1);
    expect(saveQuizResult).toHaveBeenCalledTimes(1);
  });
});