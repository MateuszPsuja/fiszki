import { Component, signal, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { SubjectService } from '../../core/services/subject.service';
import { SpeechService } from '../../core/services/speech.service';
import { UserService } from '../../core/services/user.service';
import { getWordSvg } from '../../core/data/subjects.data';
import type { VocabularyWord } from '../../core/models/subject.model';

@Component({
  selector: 'app-quiz',
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-2xl mx-auto">
        <header class="flex justify-between items-center py-4 mb-4">
          <button (click)="goBack()" class="text-gray-600 hover:text-gray-800">Wróć</button>
          <span class="font-bold text-violet-600">{{ modeLabel() }}</span>
          <div class="font-mono text-lg font-bold text-violet-600">{{ elapsedTime() }}</div>
        </header>
        <div class="mb-6">
          <div class="h-4 bg-gray-200 rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all duration-500" [style.width.%]="progressPercent()"></div>
          </div>
          <p class="text-center text-sm text-gray-600 mt-1">{{ progress().completed }} / {{ progress().total }}</p>
        </div>
        @if (currentWord(); as word) {
          <div class="bg-white rounded-3xl p-8 shadow-xl">
            <div class="w-40 h-40 mx-auto mb-6 bg-gray-50 rounded-2xl flex items-center justify-center" [innerHTML]="getSvg(word.svgId)"></div>
            <div class="text-center mb-6">
              <p class="text-sm text-gray-500 mb-1">{{ modeLabel() }}</p>
              <h2 class="text-3xl font-bold text-gray-800">{{ displayedWord() }}</h2>
            </div>
            <div class="space-y-4">
              <input type="text" [value]="userAnswer()" (input)="onInput($event)" (keyup.enter)="checkAnswer()" [disabled]="isChecking()" placeholder="Wpisz tłumaczenie..." class="w-full px-4 py-3 border-2 rounded-xl text-lg focus:outline-none transition-colors" autofocus />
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
      </div>
    </div>
  `,
})
export default class QuizComponent implements OnInit, OnDestroy {
  private quizService = inject(QuizService);
  private subjectService = inject(SubjectService);
  private speechService = inject(SpeechService);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  readonly currentWord = signal<VocabularyWord | null>(null);
  readonly progress = signal({ completed: 0, total: 0, mistakes: 0 });
  readonly elapsedTime = signal('00:00');
  readonly userAnswer = signal('');
  readonly feedback = signal<'correct' | 'incorrect' | null>(null);
  readonly isChecking = signal(false);
  readonly displayedWord = signal('');
  readonly correctAnswer = signal('');
  readonly modeLabel = signal('PL-EN');

  private mode: 'pl-en' | 'en-pl' = 'pl-en';
  private subjectId = '';
  private userId = '';
  private updateInterval: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('userId') ?? '';
    this.subjectId = this.route.snapshot.paramMap.get('subjectId') ?? '';
    this.mode = Math.random() > 0.5 ? 'pl-en' : 'en-pl';
    this.modeLabel.set(this.mode === 'pl-en' ? 'PL-EN' : 'EN-PL');

    const words = this.subjectService.getWordsForSubject(this.subjectId);
    if (words.length > 0) {
      this.quizService.startQuiz(words);
      this.setupSubscriptions();
    }
  }

  ngOnDestroy(): void {
    this.quizService.stopTimer();
    this.speechService.cancel();
    if (this.updateInterval) clearInterval(this.updateInterval);
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.userAnswer.set(target.value);
  }

  private setupSubscriptions(): void {
    const updateWord = () => {
      const word = this.quizService.currentWord();
      this.currentWord.set(word);
      if (word) {
        if (this.mode === 'pl-en') {
          this.displayedWord.set(word.polish);
          this.correctAnswer.set(word.english.join(' / '));
        } else {
          const randomIdx = Math.floor(Math.random() * word.english.length);
          this.displayedWord.set(word.english[randomIdx]);
          this.correctAnswer.set(word.polish);
        }
      }
      if (this.quizService.state().isComplete) this.finishQuiz();
    };

    this.updateInterval = setInterval(() => {
      updateWord();
      this.progress.set(this.quizService.progress());
      this.elapsedTime.set(this.quizService.getElapsedTime());
    }, 100);
  }

  checkAnswer(): void {
    if (this.isChecking()) return;
    const answer = this.userAnswer().trim();
    if (!answer) return;

    this.isChecking.set(true);
    const isCorrect = this.quizService.checkAnswer(answer, this.mode);

    if (isCorrect) {
      this.feedback.set('correct');
      const word = this.currentWord();
      if (word) this.speechService.speak(word.english[0], 'en-US');
      setTimeout(() => { this.quizService.handleCorrectAnswer(); this.resetForNextWord(); }, 2000);
    } else {
      this.feedback.set('incorrect');
      const word = this.currentWord();
      if (word) {
        const speakText = this.mode === 'pl-en' ? word.english[0] : word.polish;
        const lang = this.mode === 'pl-en' ? 'en-US' : 'pl-PL';
        this.speechService.speak(speakText, lang);
      }
      setTimeout(() => { this.quizService.handleWrongAnswer(); this.resetForNextWord(); }, 4000);
    }
  }

  private resetForNextWord(): void {
    this.userAnswer.set('');
    this.feedback.set(null);
    this.isChecking.set(false);
  }

  private finishQuiz(): void {
    if (this.updateInterval) clearInterval(this.updateInterval);
    const score = this.quizService.calculateScore();
    const time = this.quizService.getElapsedTime();
    const completedWords = this.quizService.getCompletedWordIds();

    this.userService.saveQuizResult(this.userId, this.subjectId, score, this.quizService.state().mistakesCount, time, this.mode, completedWords);
    this.router.navigate(['/summary', this.userId, this.subjectId], { state: { score, time, mistakes: this.quizService.state().mistakesCount } });
  }

  goBack(): void {
    this.quizService.reset();
    this.router.navigate(['/subjects', this.userId]);
  }

  getSvg(svgId: string): string { return getWordSvg(svgId); }

  progressPercent(): number {
    const p = this.progress();
    if (p.total === 0) return 0;
    return Math.max(5, (p.completed / p.total) * 100);
  }
}