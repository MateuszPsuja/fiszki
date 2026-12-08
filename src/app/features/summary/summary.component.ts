import { Component, inject, signal } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-summary',
  imports: [],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4 flex items-center justify-center">
      <div class="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl text-center">
        <div class="text-6xl mb-4">🎉</div>
        <h1 class="text-2xl font-bold text-gray-800 mb-2">Gratulacje!</h1>
        <p class="text-gray-600 mb-6">Ukończyłeś test!</p>

        <div class="bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-6 text-white mb-6">
          <div class="text-4xl font-bold">{{ score() }}%</div>
          <div class="text-sm opacity-80">Twój wynik</div>
        </div>

        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="bg-gray-50 rounded-xl p-4">
            <div class="text-2xl font-bold text-violet-600">{{ time() }}</div>
            <div class="text-xs text-gray-500">Czas</div>
          </div>
          <div class="bg-gray-50 rounded-xl p-4">
            <div class="text-2xl font-bold text-red-500">{{ mistakes() }}</div>
            <div class="text-xs text-gray-500">Błędy</div>
          </div>
        </div>

        <button (click)="goToSubjects()" class="w-full py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition-all mb-3">
            Kolejny test
        </button>
        <button (click)="goHome()" class="w-full py-3 border-2 border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          Strona główna
        </button>
      </div>
    </div>
  `,
})
export default class SummaryComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);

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
  }

  goToSubjects(): void {
    const userId = this.route.snapshot.paramMap.get('userId');
    this.router.navigate(['/subjects', userId]);
  }

  goHome(): void {
    this.router.navigate(['/users']);
  }
}
