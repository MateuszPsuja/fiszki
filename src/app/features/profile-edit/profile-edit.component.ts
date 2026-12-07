import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import type { AvatarConfig } from 'angular-avatar-player';
import { UserService } from '../../core/services/user.service';
import type { UserProfile } from '../../core/models/user.model';
import AvatarEditorComponent from '../../shared/avatar-editor.component';

/**
 * Edits one existing player: their name and the traits of their avatar.
 *
 * Reached from the ✏️ icon on a profile card at /users. The saved-avatar grid
 * is deliberately not shown here — this page exists to change that avatar, so
 * showing every other one would only add noise above the editor.
 */
@Component({
  selector: 'app-profile-edit',
  imports: [CommonModule, AvatarEditorComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-4xl mx-auto">
        <!-- Header -->
        <header class="text-center py-8">
          <h1 class="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2">
            ✏️ Edycja profilu
          </h1>
          @if (user(); as u) {
            <p class="text-gray-600">Zmień imię lub wygląd awatara gracza {{ u.name }}</p>
          }
        </header>

        <!-- Unknown id: the profile was deleted in another tab, or the link is stale. -->
        @if (!user()) {
          <div class="bg-white rounded-3xl p-8 shadow-xl text-center">
            <div class="text-4xl mb-4">🤷</div>
            <p class="text-gray-600 mb-6">Nie znaleziono tego profilu.</p>
            <button (click)="goBack()" class="text-violet-600 hover:text-violet-800 font-medium">
              ← Wróć do wyboru profilu
            </button>
          </div>
        }

        @if (user(); as u) {
          <div class="w-full bg-white rounded-3xl p-6 shadow-xl max-w-4xl mx-auto">
            <!-- Name Input -->
            <div class="mb-4">
              <label for="profile-name" class="block text-sm font-medium text-gray-700 mb-1">Twoje imię</label>
              <input
                id="profile-name"
                type="text"
                [value]="name()"
                (input)="onNameInput($event)"
                placeholder="Wpisz swoje imię..."
                class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
              />
            </div>

            <!-- Avatar Editor -->
            <div class="mb-4">
              <p class="text-center text-sm text-gray-600 mb-2">Twój awatar</p>
              <app-avatar-editor
                [config]="avatar()!"
                [idsPrefix]="'edit-' + u.id"
                (changed)="onAvatarChanged($event)"
              />
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-3">
              <button
                (click)="goBack()"
                class="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Anuluj
              </button>
              <button
                (click)="save()"
                [disabled]="!canSave() || !dirty()"
                class="flex-1 px-4 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                Zapisz ✓
              </button>
            </div>
          </div>
        }

        <!-- Back Link -->
        <div class="text-center mt-8">
          <button (click)="goBack()" class="text-violet-600 hover:text-violet-800 font-medium">
            ← Wróć do wyboru profilu
          </button>
        </div>
      </div>
    </div>
  `,
})
export default class ProfileEditComponent {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  /** The profile being edited, resolved from the :userId param. */
  readonly user = computed<UserProfile | null>(() => {
    const id = this.route.snapshot.paramMap.get('userId');
    return id ? (this.userService.users().find(u => u.id === id) ?? null) : null;
  });

  /** Name being typed. Seeded from the profile, so it survives re-navigation. */
  readonly name = signal('');

  /** Traits being edited. Seeded from the profile's saved avatar config. */
  readonly avatar = signal<AvatarConfig | null>(null);

  constructor() {
    // Seed both drafts once the profile is known. Guarded on identity so a
    // re-render does not overwrite edits already in progress.
    const user = this.user();
    if (user) {
      this.name.set(user.name);
      this.avatar.set({ ...user.avatarConfig });
    }
  }

  /** True when either field differs from what is stored. */
  readonly dirty = computed(() => {
    const user = this.user();
    const avatar = this.avatar();
    if (!user || !avatar) return false;
    return (
      this.name().trim() !== user.name ||
      JSON.stringify(avatar) !== JSON.stringify(user.avatarConfig)
    );
  });

  readonly canSave = computed(() => !!this.user() && !!this.avatar());

  onNameInput(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
  }

  /** Apply an edit from the avatar editor. */
  onAvatarChanged(config: AvatarConfig): void {
    this.avatar.set(config);
  }

  save(): void {
    const user = this.user();
    const avatar = this.avatar();
    const name = this.name().trim();
    if (!user || !avatar || !name) return;

    // `id` and `name` travel inside the config as well: they are part of
    // AvatarConfig, so leaving them stale would desync it from the profile.
    this.userService.updateUser(user.id, {
      name,
      avatarConfig: { ...avatar, id: user.avatarConfig.id, name },
    });
    this.router.navigate(['/users']);
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}