import { Component, signal, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SvgAvatarComponent } from 'angular-avatar-player';
import type { AvatarConfig } from 'angular-avatar-player';
import { UserService } from '../../core/services/user.service';
import type { UserProfile } from '../../core/models/user.model';
import { defaultAvatarTraits } from '../../core/data/avatar-traits';
import AvatarEditorComponent from '../../shared/avatar-editor.component';

@Component({
  selector: 'app-user-select',
  imports: [RouterLink, SvgAvatarComponent, AvatarEditorComponent],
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
        @if (users().length > 0 && !showCreateForm()) {
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
            @for (user of users(); track user.id) {
              <!-- A div, not a button: the edit/delete icons below are themselves buttons and
                   buttons cannot nest. The avatar area stays clickable to select. -->
              <div class="relative bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border-2 border-transparent hover:border-violet-300">
                @if (confirmDeleteId() === user.id) {
                  <div class="absolute inset-0 bg-white rounded-2xl flex flex-col items-center justify-center gap-2 p-4 z-10">
                    <p class="text-sm font-medium text-gray-800 text-center">Usunąć profil {{ user.name }}?</p>
                    <div class="flex gap-2">
                      <button
                        type="button"
                        (click)="deleteUser(user.id)"
                        class="px-3 py-1.5 rounded-lg bg-red-500 text-white text-sm font-bold hover:bg-red-600 transition-colors"
                      >
                        Tak, usuń
                      </button>
                      <button
                        type="button"
                        (click)="confirmDeleteId.set(null)"
                        class="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                      >
                        Anuluj
                      </button>
                    </div>
                  </div>
                }
                <!-- Delete profile: top-left, mirrors the edit button top-right. -->
                <button
                  type="button"
                  (click)="confirmDeleteId.set(user.id)"
                  [attr.aria-label]="'Usuń profil ' + user.name"
                  title="Usuń profil"
                  class="absolute top-2 left-2 w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                >
                  🗑️
                </button>
                <!-- Edit profile: opens /profile/:userId, which owns the name and avatar editor. -->
                <button
                  type="button"
                  (click)="editUser(user)"
                  [attr.aria-label]="'Edytuj profil ' + user.name"
                  title="Edytuj profil"
                  class="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-violet-100 text-violet-700 hover:bg-violet-200 transition-colors"
                >
                  ✏️
                </button>

                <button (click)="selectUser(user)" class="w-full">
                  <div class="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-violet-100 to-purple-100 rounded-full flex items-center justify-center overflow-hidden">
                    <!-- Unique prefix per profile: clip-path ids are resolved document-wide, so a shared one would make every avatar clip against the first. -->
                    <app-svg-avatar [config]="user.avatarConfig" [idsPrefix]="'u-' + user.id" />
                  </div>
                  <p class="font-bold text-gray-800 truncate">{{ user.name }}</p>
                </button>
              </div>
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
          <div class="w-full bg-white rounded-3xl p-6 shadow-xl max-w-4xl mx-auto">
            <h2 class="text-2xl font-bold text-center mb-4 text-gray-800">Nowy profil</h2>

            <!-- Name Input -->
            <div class="mb-4">
              <label for="new-user-name" class="block text-sm font-medium text-gray-700 mb-1">Twoje imię</label>
              <input
                id="new-user-name"
                type="text"
                [value]="newUserName()"
                (input)="onNameInput($event)"
                placeholder="Wpisz swoje imię..."
                class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
              />
            </div>

            <!-- Avatar Editor -->
            <div class="mb-4">
              <p class="text-center text-sm text-gray-600 mb-2">Twój awatar</p>
              <app-avatar-editor
                [config]="draftAvatar()"
                [idsPrefix]="'editor'"
                (changed)="onAvatarChanged($event)"
              />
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
  private userService = inject(UserService);
  private router = inject(Router);

  /**
   * Live view of the saved profiles. Derived from the service signal instead of
   * a local copy: UserService loads synchronously from localStorage, so there is
   * nothing to wait for, and a copy could only ever drift out of sync.
   */
  readonly users = computed(() => this.userService.users());
  readonly showCreateForm = signal(false);
  readonly newUserName = signal('');
  readonly confirmDeleteId = signal<string | null>(null);

  /**
   * Avatar being designed for the profile about to be created.
   *
   * `id` and `name` are placeholders until save: the editor needs a complete
   * config to render, but neither value is meaningful before the player exists.
   */
  readonly draftAvatar = signal<AvatarConfig>({
    id: 'draft',
    name: '',
    ...defaultAvatarTraits(),
  });

  selectUser(user: UserProfile): void {
    this.userService.setActiveUser(user);
    this.router.navigate(['/subjects', user.id]);
  }

  /** Open the profile editor for an existing player. */
  editUser(user: UserProfile): void {
    this.router.navigate(['/profile', user.id]);
  }

  /** Delete a profile (and its stats) after the inline confirm. */
  deleteUser(id: string): void {
    this.userService.deleteUser(id);
    this.confirmDeleteId.set(null);
  }

  /** Apply an edit from the avatar editor. */
  onAvatarChanged(config: AvatarConfig): void {
    this.draftAvatar.set(config);
  }

  /** Typed handler for the name field (avoids `$any` in the template). */
  onNameInput(event: Event): void {
    this.newUserName.set((event.target as HTMLInputElement).value);
  }

  createUser(): void {
    const name = this.newUserName().trim();
    if (!name) return;

    // The draft carries the traits the player picked; only its identity is
    // still a placeholder.
    const draft = this.draftAvatar();
    const avatarConfig: AvatarConfig = {
      ...draft,
      id: crypto.randomUUID(),
      name,
    };

    const user = this.userService.createUser(name, avatarConfig);
    this.router.navigate(['/subjects', user.id]);
  }
}