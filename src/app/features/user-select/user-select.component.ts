import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import type { UserProfile } from '../../core/models/user.model';

@Component({
  selector: 'app-user-select',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <header class="text-center py-8">
          <h1 class="text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2">
            📚 Fiszki Kids
          </h1>
          <p class="text-gray-600">Wybierz swój profil lub stwórz nowy!</p>
        </header>

        <!-- User List -->
        @if (users().length > 0) {
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
            @for (user of users(); track user.id) {
              <button
                (click)="selectUser(user)"
                class="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-violet-300"
              >
                <div class="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full flex items-center justify-center">
                  <span class="text-3xl">{{ user.avatarConfig.gender === 'woman' ? '👧' : '👦' }}</span>
                </div>
                <p class="font-bold text-gray-800 truncate">{{ user.name }}</p>
              </button>
            }
          </div>
        }

        <!-- Create New User Button -->
        @if (!showCreateForm()) {
          <div class="text-center">
            <button
              (click)="showCreateForm.set(true)"
              class="bg-gradient-to-r from-violet-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              ➕ Stwórz nowy profil
            </button>
          </div>
        }

        <!-- Create User Form -->
        @if (showCreateForm()) {
          <div class="bg-white rounded-3xl p-6 shadow-xl max-w-md mx-auto">
            <h2 class="text-2xl font-bold text-center mb-4 text-gray-800">Nowy profil</h2>

            <!-- Name Input -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-1">Twoje imię</label>
              <input
                type="text"
                [value]="newUserName()"
                (input)="newUserName.set($any($event.target).value)"
                placeholder="Wpisz swoje imię..."
                class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
              />
            </div>

            <!-- Avatar Preview -->
            <div class="mb-4 p-4 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl">
              <p class="text-center text-sm text-gray-600 mb-2">Twój awatar</p>
              <div class="w-32 h-32 mx-auto">
                <!-- Placeholder for avatar - will be replaced with actual AvatarPlayerComponent -->
                <div class="w-full h-full bg-gradient-to-br from-violet-200 to-purple-200 rounded-full flex items-center justify-center">
                  <span class="text-5xl">{{ tempAvatarGender() === 'woman' ? '👧' : '👦' }}</span>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-3">
              <button
                (click)="showCreateForm.set(false)"
                class="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Anuluj
              </button>
              <button
                (click)="createUser()"
                [disabled]="!newUserName().trim()"
                class="flex-1 px-4 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Utwórz ✓
              </button>
            </div>
          </div>
        }

        <!-- Leaderboard Link -->
        <div class="text-center mt-8">
          <a routerLink="/leaderboard" class="text-violet-600 hover:text-violet-800 font-medium">
            🏆 Zobacz tablicę wyników
          </a>
        </div>
      </div>
    </div>
  `,
})
export default class UserSelectComponent {
  readonly users = signal<UserProfile[]>([]);
  readonly showCreateForm = signal(false);
  readonly newUserName = signal('');
  readonly tempAvatarGender = signal<'man' | 'woman'>('man');

  constructor(
    private userService: UserService,
    private router: Router,
  ) {
    this.loadUsers();
  }

  private loadUsers(): void {
    // Small delay to ensure service is initialized
    setTimeout(() => {
      this.users.set(this.userService.users());
    }, 0);
  }

  selectUser(user: UserProfile): void {
    this.userService.setActiveUser(user);
    this.router.navigate(['/subjects', user.id]);
  }

  createUser(): void {
    const name = this.newUserName().trim();
    if (!name) return;

    // Create default avatar config
    const avatarConfig = {
      id: crypto.randomUUID(),
      name,
      gender: this.tempAvatarGender() as 'man' | 'woman',
      skinTone: 'medium' as const,
      haircut: 'short' as const,
      hairColor: 'brown' as const,
      eyeColor: 'brown' as const,
      mustache: 'none' as const,
      beard: 'none' as const,
      eyeStyle: 'round' as const,
      glasses: 'none' as const,
      profession: 'none' as const,
    };

    const user = this.userService.createUser(name, avatarConfig);
    this.router.navigate(['/subjects', user.id]);
  }
}