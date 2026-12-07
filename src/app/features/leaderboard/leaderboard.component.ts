import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SvgAvatarComponent } from 'angular-avatar-player';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-leaderboard',
  imports: [CommonModule, SvgAvatarComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-2xl mx-auto">
        <header class="text-center py-8">
          <h1 class="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2">
            🏆 Tablica wyników
          </h1>
          <p class="text-gray-600">Najlepsze wyniki graczy</p>
        </header>

        @if (leaderboard().length > 0) {
          <div class="space-y-3">
            @for (entry of leaderboard(); track entry.user.id; let i = $index) {
              <div class="bg-white rounded-2xl p-4 shadow-lg flex items-center gap-4"
                   [class.ring-2]="i === 0"
                   [class.ring-yellow-400]="i === 0">
                <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                     [class.bg-yellow-400]="i === 0"
                     [class.bg-gray-400]="i === 1"
                     [class.bg-orange-400]="i === 2"
                     [class.bg-gray-300]="i > 2">
                  {{ i + 1 }}
                </div>
                <!-- The player's avatar. The idsPrefix binding must be unique per row: clip-path
                     ids are resolved document-wide, so a shared prefix would make every avatar on
                     the board clip against the first one rendered. Animations stay at their default
                     (on) so each player's face is as lively here as it is in the quiz header. -->
                <div class="w-12 h-12 shrink-0 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full flex items-center justify-center overflow-hidden ring-2 ring-white shadow">
                  <app-svg-avatar [config]="entry.user.avatarConfig" [idsPrefix]="'lb-' + entry.user.id" />
                </div>
                <div class="flex-1">
                  <div class="font-bold text-gray-800">{{ entry.user.name }}</div>
                  <div class="text-sm text-gray-500">{{ entry.totalQuizzes }} testów</div>
                </div>
                <div class="text-right">
                  <div class="text-xl font-bold"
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
          <div class="bg-white rounded-2xl p-12 shadow-lg text-center">
            <div class="text-4xl mb-4">📊</div>
            <p class="text-gray-600">Brak wyników. Zagraj pierwszy test!</p>
          </div>
        }

        <div class="text-center mt-8">
          @if (confirmReset()) {
            <!-- Two-step confirm: kids share this device, so an accidental tap on
                 "wipe all scores" must not be irreversible. -->
            <p class="text-sm text-red-600 font-medium mb-2">Wyczyścić wyniki wszystkich graczy?</p>
            <div class="flex justify-center gap-3">
              <button (click)="resetScores()" class="px-5 py-2 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-colors">
                Tak, wyczyść
              </button>
              <button (click)="confirmReset.set(false)" class="px-5 py-2 border-2 border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Anuluj
              </button>
            </div>
          } @else {
            <button (click)="confirmReset.set(true)" class="text-red-500 hover:text-red-700 font-medium text-sm">
              🗑️ Zresetuj tablicę wyników
            </button>
          }
        </div>

        <div class="text-center mt-4">
          <button (click)="goBack()" class="text-violet-600 hover:text-violet-800 font-medium">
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