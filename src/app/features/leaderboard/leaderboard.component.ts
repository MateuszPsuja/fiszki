import { Component, inject, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SvgAvatarComponent } from 'angular-avatar-player';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-leaderboard',
  imports: [SvgAvatarComponent],
  template: `
    <div class="min-h-screen p-4">
      <div class="max-w-2xl mx-auto">
        <header class="text-center py-8">
          <h1 class="title-fun text-3xl sm:text-4xl text-ink rotate-[-1deg] mb-2">
            <span class="icon-wiggle">🏆</span> Tablica wyników
          </h1>
          <p class="text-lg text-ink/70">Najlepsze wyniki graczy</p>
        </header>

        @if (leaderboard().length > 0) {
          <div class="space-y-4">
            @for (entry of leaderboard(); track entry.user.id; let i = $index) {
              <!-- Top-3 rows get gold/silver/bronze badges and a subtle playful tilt. -->
              <div class="sticker sticker-static p-4 flex items-center gap-4"
                   [class.bg-sunshine/10]="i === 0"
                   [class.rotate-[-1deg]]="i === 0 || i === 2"
                   [class.rotate-[1deg]]="i === 1">
                <div class="w-12 h-12 shrink-0 rounded-full border-[3px] border-ink flex items-center justify-center title-fun text-xl shadow-[2px_2px_0_rgba(43,43,58,0.25)]"
                     [class.bg-sunshine]="i === 0"
                     [class.bg-gray-300]="i === 1"
                     [class.bg-tangerine]="i === 2"
                     [class.bg-paper]="i > 2">
                  {{ i + 1 }}
                </div>
                <!-- The player's avatar. The idsPrefix binding must be unique per row: clip-path
                     ids are resolved document-wide, so a shared prefix would make every avatar on
                     the board clip against the first one rendered. Animations stay at their default
                     (on) so each player's face is as lively here as it is in the quiz header. -->
                <div class="w-12 h-12 shrink-0 bg-grape/10 border-[3px] border-ink rounded-full flex items-center justify-center overflow-hidden">
                  <app-svg-avatar [config]="entry.user.avatarConfig" [idsPrefix]="'lb-' + entry.user.id" />
                </div>
                <div class="flex-1 min-w-0">
                  <div class="title-fun text-ink truncate">{{ entry.user.name }}</div>
                  <div class="text-sm font-bold text-ink/60">{{ entry.totalQuizzes }} testów</div>
                </div>
                <div class="text-right shrink-0">
                  <div class="title-fun text-xl"
                       [class.text-green-600]="entry.bestScore >= 80"
                       [class.text-yellow-600]="entry.bestScore >= 50 && entry.bestScore < 80"
                       [class.text-red-600]="entry.bestScore < 50">
                    {{ entry.bestScore }}%
                  </div>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="sticker sticker-static p-12 text-center">
            <div class="text-4xl mb-4 icon-wiggle">📊</div>
            <p class="text-lg font-bold text-ink/70">Brak wyników. Zagraj pierwszy test!</p>
          </div>
        }

        <div class="text-center mt-8">
          @if (confirmReset()) {
            <!-- Two-step confirm: kids share this device, so an accidental tap on
                 "wipe all scores" must not be irreversible. -->
            <div class="sticker sticker-static inline-block p-5">
              <p class="text-sm font-bold text-ink mb-3">Wyczyścić wyniki wszystkich graczy?</p>
              <div class="flex justify-center gap-3">
                <button (click)="resetScores()" class="btn-chunky btn-coral text-sm px-4 py-2">
                  Tak, wyczyść
                </button>
                <button (click)="confirmReset.set(false)" class="btn-chunky btn-chunky-ghost text-sm px-4 py-2">
                  Anuluj
                </button>
              </div>
            </div>
          } @else {
            <button (click)="confirmReset.set(true)" class="btn-chunky btn-chunky-white text-sm text-coral">
              🗑️ Zresetuj tablicę wyników
            </button>
          }
        </div>

        <div class="text-center mt-4">
          <button (click)="goBack()" class="btn-chunky btn-chunky-ghost text-sm">
            ← Wróć
          </button>
        </div>
      </div>
    </div>
  `,
})
export default class LeaderboardComponent {
  private userService = inject(UserService);
  private router = inject(Router);

  /** Reactive so the board refreshes whenever stats change (e.g. after a quiz). */
  readonly leaderboard = computed(() => this.userService.getLeaderboard());

  /** Drives the two-step "wipe all scores" confirmation in the template. */
  readonly confirmReset = signal(false);

  /** Clear every saved result; the board recomputes from the emptied stats signal. */
  resetScores(): void {
    this.userService.resetStats();
    this.confirmReset.set(false);
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}