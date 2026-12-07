import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import type { AvatarConfig } from 'angular-avatar-player';
import { SvgAvatarComponent } from 'angular-avatar-player';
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
  imports: [CommonModule, AvatarEditorComponent, SvgAvatarComponent],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-violet-100 via-purple-50 to-amber-50 p-4">
      <div class="max-w-3xl mx-auto">
        <!-- Unknown id: the profile was deleted in another tab, or the link is stale. -->
        @if (!user()) {
          <div class="bg-white rounded-2xl p-6 shadow-xl text-center mt-8">
            <div class="text-3xl mb-2">🤷</div>
            <p class="text-gray-600 mb-4">Nie znaleziono tego profilu.</p>
            <button (click)="goBack()" class="text-violet-600 hover:text-violet-800 font-medium">
              ← Wróc do wyboru profilu
            </button>
          </div>
        }

        @if (user(); as u) {
          <div class="bg-white rounded-2xl p-4 shadow-xl">
            <!-- Identity: avatar on the left, name and actions on the right.
                 Keeping both in one row is what stops the page from growing a
                 second screenful of chrome above the trait pickers. -->
            <header class="flex items-center gap-4 pb-3 border-b border-gray-100">
              <!-- Live preview doubles as the page's only avatar rendering, so
                   the editor itself no longer draws one. -->
              <div
                class="shrink-0 w-24 h-24 rounded-full bg-gradient-to-br from-violet-50 to-purple-100 flex items-center justify-center overflow-hidden"
              >
                <app-svg-avatar [config]="avatar()!" [idsPrefix]="'edit-' + u.id" />
              </div>

              <div class="flex-1 min-w-0">
                <label for="profile-name" class="block text-xs font-medium text-gray-700 mb-1">
                  Edycja profilu · {{ u.name }}
                </label>
                <input
                  id="profile-name"
                  type="text"
                  [value]="name()"
                  (input)="onNameInput($event)"
                  placeholder="Wpisz swoje imię..."
                  class="w-full px-3 py-2 border-2 border-gray-200 rounded-xl focus:border-violet-500 focus:outline-none transition-colors"
                />

                <div class="flex gap-2 mt-2">
                  <button
                    (click)="goBack()"
                    class="px-3 py-1.5 border-2 border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Anuluj
                  </button>
                  <button
                    (click)="save()"
                    [disabled]="!canSave() || !dirty()"
                    class="flex-1 px-3 py-1.5 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-xl text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                  >
                    Zapisz ✓
                  </button>
                </div>
              </div>
            </header>

            <!-- Avatar Editor -->
            <div class="pt-3">
              <app-avatar-editor
                [config]="avatar()!"
                [idsPrefix]="'edit-' + u.id"
                (changed)="onAvatarChanged($event)"
              />
            </div>
          </div>

          <!-- Back Link -->
          <div class="text-center mt-4">
            <button (click)="goBack()" class="text-violet-600 hover:text-violet-800 font-medium text-sm">
              ← Wróc do wyboru profilu
            </button>
          </div>
        }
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