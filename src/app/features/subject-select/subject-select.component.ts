import { Component, signal, inject, effect } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { SubjectService, needsDeckSelection } from '../../core/services/subject.service';
import type { Subject } from '../../core/models/subject.model';

@Component({
  selector: 'app-subject-select',
  imports: [],
  template: `
    <div class="min-h-screen p-4">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <header class="text-center py-8">
          <h1 class="title-fun text-3xl sm:text-4xl text-tangerine rotate-[-1deg] mb-2">
            <span class="icon-wiggle">🎯</span> Wybierz temat nauki
          </h1>
          <p class="text-lg text-ink/70">Co dziś chcesz potrenować?</p>
        </header>

        <!-- Subject Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          @for (subject of subjects(); track subject.id) {
            <button
              (click)="selectSubject(subject)"
              class="sticker p-5 text-left"
            >
              <div class="flex items-center gap-4">
                <!-- Icon tile keeps the subject's own gradient from the data file;
                     the ink outline and hard shadow give it the sticker look. -->
                <div class="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br {{ subject.color }} border-[3px] border-ink shadow-[3px_3px_0_rgba(43,43,58,0.25)] flex items-center justify-center text-3xl">
                  <span class="icon-wiggle">{{ subject.icon }}</span>
                </div>
                <div class="min-w-0">
                  <h3 class="title-fun text-xl text-ink">{{ subject.namePl }}</h3>
                  <p class="text-sm text-ink/60">{{ subject.nameEn }}</p>
                  <div class="flex flex-wrap items-center gap-2 mt-2">
                    <span class="chip"
                          [class.bg-mint/40]="subject.difficulty === 'beginner'"
                          [class.bg-sunshine/50]="subject.difficulty === 'intermediate'"
                          [class.bg-coral/30]="subject.difficulty === 'advanced'">
                      @if (subject.difficulty === 'beginner') { 🌱 } @else if (subject.difficulty === 'intermediate') { ⭐ } @else { 🔥 }
                      {{ getDifficultyLabel(subject.difficulty) }}
                    </span>
                    <span class="chip bg-paper">{{ subject.words.length }} słówek</span>
                  </div>
                </div>
              </div>
            </button>
          }
        </div>

        <!-- Back Button -->
        <div class="text-center mt-8">
          <button
            (click)="goBack()"
            class="btn-chunky btn-chunky-ghost text-sm"
          >
            ← Wróć do wyboru profilu
          </button>
        </div>
      </div>
    </div>
  `,
})
export default class SubjectSelectComponent {
  private subjectService = inject(SubjectService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  readonly subjects = signal<Subject[]>([]);

  constructor() {
    // React to the lazily-loaded data instead of polling for it.
    effect(() => {
      const subs = this.subjectService.getSubjects();
      if (subs.length > 0) this.subjects.set(subs);
    });
  }

  selectSubject(subject: Subject): void {
    const userId = this.route.snapshot.paramMap.get('userId');
    if (!userId) return;

    // Subjects with more than 10 words get the "how many words?" step first;
    // small subjects go straight to the quiz with every word.
    const target = needsDeckSelection(subject.words.length) ? 'deck' : 'quiz';
    this.router.navigate([`/${target}`, userId, subject.id]);
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }

  getDifficultyLabel(difficulty: string): string {
    const labels: Record<string, string> = {
      'beginner': 'Łatwy',
      'intermediate': 'Średni',
      'advanced': 'Trudny',
    };
    return labels[difficulty] ?? difficulty;
  }
}