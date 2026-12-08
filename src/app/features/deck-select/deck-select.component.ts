import { Component, signal, inject, effect, computed } from '@angular/core';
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
  imports: [],
  template: `
    <div class="min-h-screen p-4">
      <div class="max-w-md mx-auto">
        <header class="text-center py-8">
          @if (subject(); as s) {
            <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br {{ s.color }} border-[3px] border-ink shadow-[4px_4px_0_rgba(43,43,58,0.25)] flex items-center justify-center text-4xl mb-3 rotate-[-2deg]">
              <span class="icon-wiggle">{{ s.icon }}</span>
            </div>
          }
          <h1 class="title-fun text-2xl sm:text-3xl text-ink">
            Ile słówek chcesz potrenować?
          </h1>
          <p class="text-ink/70 mt-1">{{ subject()?.namePl }} · {{ totalWords() }} słówek dostępnych</p>
        </header>

        <div class="space-y-4">
          @for (option of options(); track option.size) {
            <button
              (click)="start(option.size)"
              [disabled]="option.count === 0"
              class="sticker w-full p-5 text-left flex items-center justify-between gap-4 disabled:opacity-50 disabled:hover:translate-y-0"
            >
              <div class="min-w-0">
                <div class="title-fun text-xl text-ink">{{ getLabel(option.size) }}</div>
                <div class="text-sm text-ink/60">{{ getDescription(option) }}</div>
              </div>
              <!-- Big count in an accent circle: green / yellow / red kept from the old design. -->
              <div class="w-14 h-14 shrink-0 rounded-full border-[3px] border-ink flex items-center justify-center title-fun text-2xl shadow-[2px_2px_0_rgba(43,43,58,0.25)]"
                   [class.bg-mint]="option.size === 'small'"
                   [class.bg-sunshine]="option.size === 'medium'"
                   [class.bg-coral]="option.size === 'large'"
                   [class.text-white]="option.size !== 'medium'">
                {{ option.count }}
              </div>
            </button>
          }
        </div>

        <div class="text-center mt-8">
          <button (click)="goBack()" class="btn-chunky btn-chunky-ghost text-sm">← Wróć</button>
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