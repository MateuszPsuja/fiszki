import { Component, signal, inject, effect, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { SubjectService } from '../../core/services/subject.service';
import type { DeckSize } from '../../core/services/subject.service';

/**
 * Asks how many words the session should cover before starting the quiz.
 *
 * Shown for every subject with more than 10 words; smaller subjects are
 * routed straight to /quiz (see SubjectSelectComponent).
 */
@Component({
  selector: 'app-deck-select',
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-md mx-auto">
        <header class="text-center py-8">
          @if (subject(); as s) {
            <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br {{ s.color }} flex items-center justify-center text-4xl mb-3">
              {{ s.icon }}
            </div>
          }
          <h1 class="text-2xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Ile słówek chcesz potrenować?
          </h1>
          <p class="text-gray-600 mt-1">{{ subject()?.namePl }} · {{ totalWords() }} słówek dostępnych</p>
        </header>

        <div class="space-y-3">
          @for (option of options(); track option.size) {
            <button
              (click)="start(option.size)"
              [disabled]="option.count === 0"
              class="w-full bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left border-l-4 disabled:opacity-50 disabled:hover:translate-y-0"
              [class.border-l-green-500]="option.size === 'small'"
              [class.border-l-yellow-500]="option.size === 'medium'"
              [class.border-l-red-500]="option.size === 'large'"
            >
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-bold text-lg text-gray-800">{{ getLabel(option.size) }}</div>
                  <div class="text-sm text-gray-500">{{ getDescription(option) }}</div>
                </div>
                <div class="text-2xl font-bold"
                     [class.text-green-600]="option.size === 'small'"
                     [class.text-yellow-600]="option.size === 'medium'"
                     [class.text-red-600]="option.size === 'large'">
                  {{ option.count }}
                </div>
              </div>
            </button>
          }
        </div>

        <div class="text-center mt-8">
          <button (click)="goBack()" class="text-gray-600 hover:text-gray-800 font-medium">← Wróć</button>
        </div>
      </div>
    </div>
  `,
})
export default class DeckSelectComponent {
  private subjectService = inject(SubjectService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  readonly options = signal<Array<{ size: DeckSize; count: number }>>([]);

  private readonly subjectId = () => this.route.snapshot.paramMap.get('subjectId') ?? '';

  /** Recomputed whenever the lazily-loaded word data lands. */
  readonly subject = signal(this.subjectService.getSubjectById(this.subjectId()) ?? null);

  readonly totalWords = computed(() => this.subject()?.words.length ?? 0);

  /** Whether the subject actually spans difficulty levels - drives the descriptions. */
  readonly hasLevels = computed(() => this.subjectService.hasLevels(this.subjectId()));

  constructor() {
    effect(() => {
      if (!this.subjectService.loaded()) return;
      const id = this.subjectId();
      // Re-read once the data arrives, otherwise we would render an empty list.
      this.subject.set(this.subjectService.getSubjectById(id) ?? null);
      this.options.set(this.subjectService.getDeckOptions(id));
    });
  }

  start(size: DeckSize): void {
    const userId = this.route.snapshot.paramMap.get('userId');
    if (!userId) return;
    // Size travels in the URL so a refresh or a shared link keeps the same deck.
    this.router.navigate(['/quiz', userId, this.subjectId()], { queryParams: { size } });
  }

  goBack(): void {
    const userId = this.route.snapshot.paramMap.get('userId');
    if (userId) this.router.navigate(['/subjects', userId]);
    else this.router.navigate(['/users']);
  }

  getLabel(size: DeckSize): string {
    return { small: 'Mało', medium: 'Średnio', large: 'Dużo' }[size];
  }

  getDescription(option: { size: DeckSize; count: number }): string {
    // Single-level subjects have no "easiest words" distinction, so describe
    // the choice by quantity instead of difficulty.
    if (!this.hasLevels()) {
      if (option.size === 'large') return 'Wszystkie słówka z tematu';
      return `Pierwsze ${option.count} słówek`;
    }
    return {
      small: 'Tylko najłatwiejsze słówka',
      medium: 'Łatwe i średnie słówka',
      large: 'Wszystkie słówka, łącznie z trudnymi',
    }[option.size];
  }
}