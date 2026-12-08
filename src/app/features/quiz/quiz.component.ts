import { Component, signal, inject, computed, effect, OnInit, OnDestroy, ElementRef, viewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import type { SafeHtml } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import type { QuizMode } from '../../core/services/quiz.service';
import { SubjectService } from '../../core/services/subject.service';
import type { DeckSize } from '../../core/services/subject.service';
import { SpeechService } from '../../core/services/speech.service';
import { SoundService, FEEDBACK_SOUND_DELAY_MS } from '../../core/services/sound.service';
import { UserService } from '../../core/services/user.service';
import { SvgAvatarComponent } from 'angular-avatar-player';
import { getWordSvg, hasWordSvg, getWordFlag } from '../../core/data/subjects.data';
import type { VocabularyWord } from '../../core/models/subject.model';

@Component({
  selector: 'app-quiz',
  imports: [SvgAvatarComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-2xl mx-auto">

        @if (mode() === null) {
          <!-- Step 1: choose the learning direction -->
          <header class="text-center py-8">
            <h1 class="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Wybierz kierunek nauki
            </h1>
            <p class="text-gray-600">Test z {{ totalWords() }} słówkami</p>
          </header>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <button (click)="selectMode('pl-en')"
                    class="bg-white rounded-3xl p-8 shadow-xl border-4 transition-all hover:-translate-y-1"
                    [class.border-violet-500]="mode() === 'pl-en'"
                    [class.border-transparent]="mode() !== 'pl-en'">
              <div class="text-4xl mb-3">🇵🇱 → 🇬🇧</div>
              <div class="font-bold text-lg text-gray-800">Polski → Angielski</div>
            </button>

            <button (click)="selectMode('en-pl')"
                    class="bg-white rounded-3xl p-8 shadow-xl border-4 transition-all hover:-translate-y-1"
                    [class.border-violet-500]="mode() === 'en-pl'"
                    [class.border-transparent]="mode() !== 'en-pl'">
              <div class="text-4xl mb-3">🇬🇧 → 🇵🇱</div>
              <div class="font-bold text-lg text-gray-800">Angielski → Polski</div>
            </button>
          </div>

        } @else {
          <!-- Step 2: the quiz itself -->
          <header class="flex items-center gap-3 sm:gap-6 py-6 sm:py-8 mb-4 sm:mb-6">
            <!-- Left column: Back button -->
            <div class="shrink-0">
              <button (click)="goBack()" class="text-gray-700 hover:text-gray-900 font-semibold text-sm sm:text-base">Wróć</button>
            </div>

            <!-- Middle column: two columns of their own - the player's avatar on the LEFT,
                 then quiz name and languages stacked in the RIGHT one. The flex-1/min-w-0 pair
                 lets the title truncate instead of pushing the timer off screen; items-center
                 keeps both halves vertically aligned with each other. -->
            <div class="flex flex-row items-center justify-center gap-3 sm:gap-5 flex-1 min-w-0">
              <!-- The player's own avatar. The idsPrefix binding is required whenever more than one
                   avatar is inlined: clip-path ids resolve document-wide, so a shared prefix
                   would make every avatar clip against the first one on the page. Animations are
                   left at their default (on) - blinking, eye movement and the idle head sway run
                   outside Angular's zone, and the library already disables them under
                   prefers-reduced-motion. -->
              @if (player(); as p) {
                <div class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full flex items-center justify-center overflow-hidden ring-2 sm:ring-4 ring-white shadow-md sm:shadow-lg">
                  <app-svg-avatar [config]="p.avatarConfig" [idsPrefix]="'quiz-' + p.id" />
                </div>
              }
              <!-- Right half: subject name above the learning direction. Left-aligned so a long
                   title reads naturally next to the avatar rather than centred over it. -->
              <div class="flex flex-col items-start justify-center gap-0.5 sm:gap-1 min-w-0">
                @if (currentSubject(); as subject) {
                  <h1 class="font-bold text-violet-700 text-xl sm:text-3xl truncate leading-tight">
                    {{ subject.icon }} {{ subject.namePl }}
                  </h1>
                }
                <span class="text-xs sm:text-base text-gray-600 font-medium">
                  {{ modeDisplay() }}
                </span>
              </div>
            </div>

            <!-- Right column: Timer -->
            <div class="flex justify-end shrink-0">
              <div class="font-mono text-lg sm:text-2xl font-bold text-violet-600">{{ elapsedTime() }}</div>
            </div>
          </header>
          <div class="mb-6">
            <div class="h-4 bg-gray-200 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all duration-500" [style.width.%]="progressPercent()"></div>
            </div>
            <p class="text-center text-sm text-gray-600 mt-1">{{ progress().completed }} / {{ progress().total }}</p>
          </div>
          @if (currentWord(); as word) {
            <div class="bg-white rounded-3xl p-8 shadow-xl">
              <!-- Picture is shown only when this word actually has an illustration -->
              @if (hasPicture(word)) {
                <div class="w-40 h-40 mx-auto mb-6 bg-gray-50 rounded-2xl flex items-center justify-center" [innerHTML]="svgFor(word)"></div>
              }
              <!-- Country flag: shown for countries, and for citizens via their country -->
              @if (flagFor(word); as fl) {
                <div class="text-7xl text-center mb-4 leading-none" role="img" aria-label="{{ word.polish }}">{{ fl }}</div>
              }
              <div class="text-center mb-6">
                <p class="text-sm text-gray-500 mb-1">{{ modeDisplay() }}</p>
                <h2 class="text-3xl font-bold text-gray-800">{{ displayedWord() }}</h2>
              </div>
              <div class="space-y-4">
                <input #answerInput type="text" [value]="userAnswer()" (input)="onInput($event)" (keyup.enter)="checkAnswer()" [disabled]="isChecking()" placeholder="{{ answerPlaceholder() }}" aria-label="{{ answerPlaceholder() }}" class="w-full px-4 py-3 border-2 rounded-xl text-lg focus:outline-none transition-colors" autofocus />
                <button (click)="checkAnswer()" [disabled]="isChecking() || !userAnswer().trim()" class="w-full py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 hover:shadow-lg transition-all">Sprawdź</button>
                @if (feedback()) {
                  <div class="p-4 rounded-xl text-center font-medium" [class.bg-green-100]="feedback() === 'correct'" [class.text-green-700]="feedback() === 'correct'" [class.bg-red-100]="feedback() === 'incorrect'" [class.text-red-700]="feedback() === 'incorrect'">
                    @if (feedback() === 'correct') { Świetnie! } @else { Błąd: <strong>{{ correctAnswer() }}</strong> }
                  </div>
                }
              </div>
            </div>
          } @else {
            <div class="bg-white rounded-3xl p-12 shadow-xl text-center">
              <div class="animate-spin w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p class="text-gray-600">Ładowanie...</p>
            </div>
          }
        }
      </div>
    </div>
  `,
})
export default class QuizComponent implements OnInit, OnDestroy {
  private quizService = inject(QuizService);
  private subjectService = inject(SubjectService);
  private speechService = inject(SpeechService);
  private soundService = inject(SoundService);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);

  /** The answer field. Kept focused for the whole quiz so typing never breaks off. */
  private readonly answerInput = viewChild<ElementRef<HTMLInputElement>>('answerInput');

  readonly currentWord = signal<VocabularyWord | null>(null);
  readonly progress = signal({ completed: 0, total: 0, mistakes: 0 });
  readonly elapsedTime = signal('00:00');
  readonly userAnswer = signal('');
  readonly feedback = signal<'correct' | 'incorrect' | null>(null);
  readonly isChecking = signal(false);
  readonly displayedWord = signal('');
  readonly correctAnswer = signal('');

  /** Null until the player picks a direction - drives the mode-selection screen. */
  readonly mode = signal<QuizMode | null>(null);

  readonly totalWords = computed(() => this.subjectService.getDeckForSubject(this.subjectId, this.deckSize()).length);

  /**
   * Deck size picked on the previous screen. Anything unrecognised (or absent)
   * falls back to 'large', which is the old "use every word" behaviour.
   */
  private deckSize = signal<DeckSize>('large');

  /** Direction shown in the header, pairing each flag with its language name. */
  readonly modeDisplay = computed(() => {
    const m = this.mode();
    if (m === 'pl-en') return '🇵🇱 Polski → 🇬🇧 Angielski';
    if (m === 'en-pl') return '🇬🇧 Angielski → 🇵🇱 Polski';
    return '';
  });

  readonly answerPlaceholder = computed(() =>
    this.mode() === 'en-pl' ? 'Wpisz tłumaczenie po polsku...' : 'Wpisz tłumaczenie po angielsku...',
  );

  /** Current subject being quizzed - used to show its name in the header. */
  readonly currentSubject = computed(() => {
    if (!this.subjectId) return null;
    return this.subjectService.getSubjectById(this.subjectId);
  });

  /**
   * The profile behind this quiz, which supplies the avatar shown in the header.
   *
   * A `computed` over the service signal rather than a one-off read: word data
   * arrives via dynamic import and can resolve after ngOnInit (see the effect in
   * the constructor), so re-deriving keeps the avatar correct instead of leaving
   * it null when the profile is not yet loaded. Null for an unknown `userId`,
   * which makes the template skip the badge rather than render an empty circle.
   */
  readonly player = computed(() => this.userService.users().find(u => u.id === this.userId) ?? null);

  private subjectId = '';
  private userId = '';

  /** Set once the deck has actually started, so we don't restart it on every data change. */
  private quizStarted = false;

  /**
   * Latches the end-of-quiz transition so `finishQuiz()` can only ever run once.
   *
   * `isComplete` stays true for the rest of the session (nothing clears it until
   * the next beginQuiz/reset), and syncFromService() is called from a mirroring
   * effect plus a 1s timer - so without this latch every subsequent signal change
   * re-entered finishQuiz(), which saved the result and navigated again in a tight
   * synchronous loop. That pegged the main thread at 100% CPU: the page froze and
   * nothing could be clicked. See quiz.component.spec.ts for the regression guard.
   */
  private finished = false;

  /**
   * Pending timers for the answer-feedback sequence (advance to next word).
   * Tracked so ngOnDestroy() can cancel them - otherwise a queued callback would
   * poke the service after this component is gone.
   */
  private pendingTimers: number[] = [];

  /**
   * Set in ngOnDestroy(). Async continuations (promise chains, queued timers)
   * can still resolve after the component is gone; every path that touches the
   * service or navigates checks this flag first.
   */
  private destroyed = false;

  constructor() {
    // The word data arrives via a dynamic import, which can resolve AFTER this
    // component's ngOnInit (e.g. on a direct visit to /quiz/:userId/:subjectId).
    // Watching the signal means we start as soon as it lands instead of racing it.
    effect(() => {
      if (!this.subjectService.loaded()) return;
      if (this.quizStarted) return;

      const mode = this.mode();
      if (mode === null) return;

      this.beginQuiz();
    });

    // Mirror the service's live state into the component signals. Without this,
    // progress and elapsedTime were only copied once at quiz start (and after
    // each answer), so the progress bar and clock appeared frozen. The effect
    // re-runs whenever any of these service signals change - no polling needed.
    //
    // NOTE: this effect must not write a signal it also reads. syncFromService()
    // already copies `progress`, so writing it here too made Angular treat the
    // effect as self-invalidating and drop the update - which is what froze the
    // bar at 0/N after every answer. Only the word swap happens here; progress
    // and the clock are owned by syncFromService().
    effect(() => {
      const word = this.quizService.currentWord();
      if (!word) return; // No active quiz (before start / after reset): nothing to mirror.

      // While feedback is showing, keep the answered word on screen - swapping it
      // now would flicker the card mid-feedback. resetForNextWord() syncs after.
      if (this.isChecking()) return;
      this.syncFromService();
    });
  }

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('userId') ?? '';
    this.subjectId = this.route.snapshot.paramMap.get('subjectId') ?? '';

    // Honour the deck size chosen on /deck/:userId/:subjectId. A bad or missing
    // value simply leaves the 'large' default in place.
    const size = this.route.snapshot.queryParamMap.get('size');
    if (size === 'small' || size === 'medium' || size === 'large') {
      this.deckSize.set(size);
    }

    // Mirror the service state so a re-entered quiz keeps its chosen direction.
    const existing = this.quizService.mode();
    if (existing) {
      this.mode.set(existing);
      // If data is already loaded, beginQuiz() runs here; otherwise the effect above does it.
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.quizService.stopTimer();
    this.speechService.cancel();
    this.soundService.dispose();
    this.clearPendingTimers();
  }

  /** Cancel every queued feedback timer (called on teardown and before a new answer). */
  private clearPendingTimers(): void {
    this.pendingTimers.forEach(id => clearTimeout(id));
    this.pendingTimers = [];
  }

  /**
   * setTimeout that is cancelled automatically when the component is destroyed.
   * Also a no-op once destroyed: promise continuations (e.g. speech finishing)
   * can resolve after ngOnDestroy() and must not schedule new work.
   */
  private later(callback: () => void, delayMs: number): void {
    if (this.destroyed) return;

    const id = window.setTimeout(() => {
      this.pendingTimers = this.pendingTimers.filter(t => t !== id);
      callback();
    }, delayMs);
    this.pendingTimers.push(id);
  }

  /**
   * Put the caret back in the answer field. The input is disabled while feedback
   * plays, which makes the browser drop focus - without this the next question
   * would appear with no focused field and typing would go nowhere. Runs on the
   * next animation frame so it happens after Angular has re-rendered the new word.
   */
  private focusAnswer(): void {
    requestAnimationFrame(() => this.answerInput()?.nativeElement.focus());
  }

  selectMode(mode: QuizMode): void {
    this.mode.set(mode);
    this.quizService.setMode(mode);
  }

  private beginQuiz(): void {
    // Defensive latch: the constructor effect already guards on quizStarted, but a
    // second entry point must never re-arm a running deck.
    if (this.quizStarted) return;

    const words = this.subjectService.getDeckForSubject(this.subjectId, this.deckSize());
    if (words.length === 0) return;

    this.quizStarted = true;
    // Clear the end-of-quiz latch: a fresh deck is a fresh run that must be able
    // to finish again (replaying the same subject would otherwise never navigate).
    this.finished = false;
    this.quizService.startQuiz(words);
    this.syncFromService();
    // autofocus only fires on the very first render of a page; grab focus here so
    // the field is ready to type in as soon as the first question appears.
    this.focusAnswer();
  }

  /**
   * Pull the current word/progress/timer out of the service into component signals.
   * Bails out once destroyed: a late timer or promise continuation must not poke
   * a torn-down component (which could otherwise save + navigate from nowhere).
   */
  private syncFromService(): void {
    if (this.destroyed) return;

    const word = this.quizService.currentWord();
    this.currentWord.set(word);
    this.progress.set(this.quizService.progress());
    this.elapsedTime.set(this.quizService.getElapsedTime());

    if (word) {
      if (this.mode() === 'pl-en') {
        this.displayedWord.set(word.polish);
        this.correctAnswer.set(word.english.join(' / '));
      } else {
        const randomIdx = Math.floor(Math.random() * word.english.length);
        this.displayedWord.set(word.english[randomIdx]);
        this.correctAnswer.set(word.polish);
      }
    }

    if (this.quizService.state().isComplete) this.finishQuiz();
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.userAnswer.set(target.value);
  }

  checkAnswer(): void {
    if (this.isChecking()) return;
    const answer = this.userAnswer().trim();
    if (!answer) return;

    const mode = this.mode();
    if (!mode) return;

    // Drop any sequence left over from a previous word before starting a new one.
    this.clearPendingTimers();

    this.isChecking.set(true);
    const isCorrect = this.quizService.checkAnswer(answer, mode);
    const word = this.currentWord();

    if (isCorrect) {
      this.feedback.set('correct');
      // Always pronounce the ENGLISH name, in both directions: hearing the target
      // language is what makes an EN->PL answer stick too. The happy chime follows
      // the speech so it never talks over the word being learned.
      const speakText = word ? word.english[0] : '';
      void this.speakThenFeedback(speakText, 'en-US', () => {
        if (word) this.quizService.handleCorrectAnswer();
        this.resetForNextWord();
      }, () => this.soundService.playCorrect());
    } else {
      this.feedback.set('incorrect');
      // Speak the correct answer first - SpeechService cancels any pending
      // utterance, so overlapping speech and sound would cut one of them off. The
      // error cue lands FEEDBACK_SOUND_DELAY_MS after the speech has finished.
      const speakText = !word ? '' : mode === 'pl-en' ? word.english[0] : word.polish;
      const lang = mode === 'pl-en' ? 'en-US' : 'pl-PL';
      void this.speakThenFeedback(speakText, lang, () => {
        if (word) this.quizService.handleWrongAnswer();
        this.resetForNextWord();
      }, () => this.soundService.playWrong());
    }
  }

  /**
   * Speak [text], wait FEEDBACK_SOUND_DELAY_MS once it has finished, play the cue
   * returned by [playCue], then run [onDone]. Keeping the whole chain in one place
   * means both answer paths advance exactly when their audio ends instead of on a
   * hardcoded timer that could cut the sound off.
   */
  private speakThenFeedback(
    text: string,
    lang: 'en-US' | 'pl-PL',
    onDone: () => void,
    playCue: () => Promise<void>,
  ): Promise<void> {
    const cue = () => {
      // The cue resolves once it has finished playing; advance after that.
      return playCue().then(onDone);
    };

    if (!text) {
      // Nothing to pronounce (no word data): still give the sound its beat.
      this.later(() => void cue(), FEEDBACK_SOUND_DELAY_MS);
      return Promise.resolve();
    }

    return this.speechService.speak(text, lang).then(() => {
      this.later(() => void cue(), FEEDBACK_SOUND_DELAY_MS);
    });
  }

  private resetForNextWord(): void {
    this.userAnswer.set('');
    this.feedback.set(null);
    this.isChecking.set(false);
    // Re-read the service immediately instead of waiting for a polling tick.
    // Routed through later() so the callback is cancelled if we are destroyed
    // inside this window - a raw setTimeout would otherwise still run.
    this.later(() => {
      this.syncFromService();
      this.focusAnswer();
    }, 0);
  }

  private finishQuiz(): void {
    // Latch: isComplete stays true until the next beginQuiz()/reset(), so every
    // later syncFromService() call would otherwise re-run this whole block -
    // saving the result and navigating again, forever. That synchronous loop is
    // what froze the page at the end of a quiz.
    if (this.finished) return;
    this.finished = true;

    // A late continuation must not save or navigate from a destroyed component.
    if (this.destroyed) return;

    const mode = this.mode();
    if (!mode) return;

    this.quizService.stopTimer();
    const score = this.quizService.calculateScore();
    const time = this.quizService.getElapsedTime();
    const completedWords = this.quizService.getCompletedWordIds();

    this.userService.saveQuizResult(this.userId, this.subjectId, score, this.quizService.state().mistakesCount, time, mode, completedWords);
    this.router.navigate(['/summary', this.userId, this.subjectId], { state: { score, time, mistakes: this.quizService.state().mistakesCount } });
  }

  goBack(): void {
    this.quizService.reset();
    this.router.navigate(['/subjects', this.userId]);
  }

  hasPicture(word: VocabularyWord): boolean { return hasWordSvg(word.svgId); }

  /** Emoji flag for the current word, or null when it has none. */
  flagFor(word: VocabularyWord): string | null { return getWordFlag(word); }

  /**
   * Returns a trusted SVG string for [innerHTML].
   *
   * Angular's default sanitization strips the SVG namespace, which makes the
   * browser treat <svg> as an unknown HTML element and render nothing. The
   * illustrations are static strings from our own data file (never user input),
   * so bypassing sanitization here is safe and makes them actually display.
   */
  svgFor(word: VocabularyWord): SafeHtml {
    const svg = getWordSvg(word.svgId);
    if (!svg) return '';
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }

  progressPercent(): number {
    const p = this.progress();
    if (p.total === 0) return 0;
    return Math.max(5, (p.completed / p.total) * 100);
  }
}