import { Component, inject, signal, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { SoundService } from '../../core/services/sound.service';

@Component({
  selector: 'app-summary',
  imports: [],
  template: `
    <!-- CSS-only celebration confetti; hidden under prefers-reduced-motion. -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden="true">
      <span class="confetti-dot" style="left: 6%;  background: #FFC93C; animation-delay: 0s"></span>
      <span class="confetti-dot" style="left: 17%; background: #FF6B6B; animation-delay: .5s; width: 12px; height: 12px"></span>
      <span class="confetti-dot" style="left: 29%; background: #54A0FF; animation-delay: 1s"></span>
      <span class="confetti-dot" style="left: 41%; background: #2ED573; animation-delay: .3s; width: 8px; height: 8px"></span>
      <span class="confetti-dot" style="left: 54%; background: #A55EEA; animation-delay: .8s"></span>
      <span class="confetti-dot" style="left: 66%; background: #FF9F43; animation-delay: .1s; width: 12px; height: 12px"></span>
      <span class="confetti-dot" style="left: 79%; background: #FF6B6B; animation-delay: .6s"></span>
      <span class="confetti-dot" style="left: 91%; background: #FFC93C; animation-delay: 1.2s; width: 8px; height: 8px"></span>
    </div>

    <div class="min-h-screen p-4 flex items-center justify-center">
      <div class="max-w-md w-full sticker sticker-static p-8 text-center">
        <div class="text-6xl mb-4 icon-wiggle">
          @if (score() >= 90) { 🏆 } @else if (score() >= 50) { 🎉 } @else { 💪 }
        </div>
        <h1 class="title-fun text-3xl text-ink mb-2 rotate-[-1deg]">Gratulacje!</h1>
        <p class="text-lg text-ink/70 mb-6">Ukończyłeś test!</p>

        <div class="sticker sticker-static bg-sunshine/30 p-6 mb-6">
          <div class="title-fun text-6xl text-ink leading-none">{{ score() }}%</div>
          <div class="text-sm font-bold text-ink/70 mt-1">Twój wynik</div>
        </div>

        <div class="flex flex-wrap justify-center gap-3 mb-6">
          <span class="chip bg-sky/20 text-sm px-4 py-2">⏱️ Czas: {{ time() }}</span>
          <span class="chip bg-coral/25 text-sm px-4 py-2">❌ Błędy: {{ mistakes() }}</span>
        </div>

        <button (click)="goToSubjects()" class="btn-chunky w-full text-lg mb-3">
            Kolejny test
        </button>
        <button (click)="goHome()" class="btn-chunky btn-chunky-ghost w-full">
          Strona główna
        </button>
      </div>
    </div>
  `,
})
export default class SummaryComponent implements OnDestroy {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private soundService = inject(SoundService);
  private finishTimer: ReturnType<typeof setTimeout> | null = null;

  readonly score = signal(0);
  readonly time = signal('');
  readonly mistakes = signal(0);

  constructor() {
    // Prefer the result handed over by the quiz navigation; when the page is
    // opened directly (bookmark, refresh, typed URL) there is no navigation
    // state, so fall back to the player's most recent persisted result instead
    // of rendering an empty 0% / 00:00 card.
    const state = history.state;
    const userId = this.route.snapshot.paramMap.get('userId');
    const latest = userId ? this.userService.getUserStats(userId).history[0] : undefined;

    this.score.set(state?.score ?? latest?.score ?? 0);
    this.time.set(state?.time ?? latest?.time ?? '00:00');
    this.mistakes.set(state?.mistakes ?? latest?.mistakes ?? 0);

    // Let the confetti land first, then play the celebration fanfare. Once it
    // has started it is deliberately not cut off on destroy - a lingering
    // root-singleton AudioContext is negligible.
    this.finishTimer = setTimeout(() => void this.soundService.playFinish(), 1000);
  }

  ngOnDestroy(): void {
    // Only the pending delay is cancelled; an already-playing fanfare runs out.
    if (this.finishTimer !== null) {
      clearTimeout(this.finishTimer);
      this.finishTimer = null;
    }
  }

  goToSubjects(): void {
    const userId = this.route.snapshot.paramMap.get('userId');
    this.router.navigate(['/subjects', userId]);
  }

  goHome(): void {
    this.router.navigate(['/users']);
  }
}
