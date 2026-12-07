import { Component, signal, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { SubjectService, needsDeckSelection } from '../../core/services/subject.service';
import type { Subject } from '../../core/models/subject.model';

@Component({
  selector: 'app-subject-select',
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <header class="text-center py-8">
          <h1 class="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Wybierz temat nauki
          </h1>
          <p class="text-gray-600">Co dziś chcesz potrenować?</p>
        </header>

        <!-- Subject Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          @for (subject of subjects(); track subject.id) {
            <button
              (click)="selectSubject(subject)"
              class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left border-l-4"
              [class.border-l-violet-500]="subject.difficulty === 'beginner'"
              [class.border-l-blue-500]="subject.difficulty === 'intermediate'"
              [class.border-l-red-500]="subject.difficulty === 'advanced'"
            >
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 rounded-xl bg-gradient-to-br {{ subject.color }} flex items-center justify-center text-3xl">
                  {{ subject.icon }}
                </div>
                <div>
                  <h3 class="font-bold text-lg text-gray-800">{{ subject.namePl }}</h3>
                  <p class="text-sm text-gray-500">{{ subject.nameEn }}</p>
                  <div class="flex items-center gap-2 mt-1">
                    <span class="text-xs px-2 py-0.5 rounded-full"
                          [class.bg-green-100]="subject.difficulty === 'beginner'"
                          [class.text-green-700]="subject.difficulty === 'beginner'"
                          [class.bg-blue-100]="subject.difficulty === 'intermediate'"
                          [class.text-blue-700]="subject.difficulty === 'intermediate'"
                          [class.bg-red-100]="subject.difficulty === 'advanced'"
                          [class.text-red-700]="subject.difficulty === 'advanced'">
                      {{ getDifficultyLabel(subject.difficulty) }}
                    </span>
                    <span class="text-xs text-gray-400">{{ subject.words.length }} słówek</span>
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
            class="text-gray-600 hover:text-gray-800 font-medium"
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