import { Component, computed, inject, signal } from '@angular/core';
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
  imports: [AvatarEditorComponent, SvgAvatarComponent],
  template: `
    <div class="min-h-screen p-4">
      <div class="max-w-3xl mx-auto">
        <!-- Unknown id: the profile was deleted in another tab, or the link is stale. -->
        @if (!user()) {
          <div class="sticker sticker-static p-6 text-center mt-8">
            <div class="text-4xl mb-2 icon-wiggle">🤷</div>
            <p class="text-lg text-ink/70 mb-4">Nie znaleziono tego profilu.</p>
            <button (click)="goBack()" class="btn-chunky btn-chunky-ghost text-sm">
              ← Wróc do wyboru profilu
            </button>
          </div>
        }

        @if (user(); as u) {
          <div class="sticker sticker-static p-4">
            <!-- Identity: avatar on the left, name and actions on the right.
                 Keeping both in one row is what stops the page from growing a
                 second screenful of chrome above the trait pickers. -->
            <header class="flex items-center gap-4 pb-3 border-b-[3px] border-dashed border-ink/20">
              <!-- Live preview doubles as the page's only avatar rendering, so
                   the editor itself no longer draws one. -->
              <div
                class="shrink-0 w-24 h-24 rounded-full bg-sky/15 border-[3px] border-ink ring-4 ring-sky/40 flex items-center justify-center overflow-hidden"
              >
                <app-svg-avatar [config]="avatar()!" [idsPrefix]="'edit-' + u.id" />
              </div>

              <div class="flex-1 min-w-0">
                <label for="profile-name" class="block text-xs font-bold text-ink/70 mb-1">
                  Edycja profilu · {{ u.name }}
                </label>
                <input
                  id="profile-name"
                  type="text"
                  [value]="name()"
                  (input)="onNameInput($event)"
                  placeholder="Wpisz swoje imię..."
                  class="input-fun"
                />

                <div class="flex gap-2 mt-2">
                  <button
                    (click)="goBack()"
                    class="btn-chunky btn-chunky-ghost text-sm px-4 py-2"
                  >
                    Anuluj
                  </button>
                  <button
                    (click)="save()"
                    [disabled]="!canSave() || !dirty()"
                    class="btn-chunky btn-sky flex-1 text-sm px-4 py-2"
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
            <button (click)="goBack()" class="btn-chunky btn-chunky-ghost text-sm px-4 py-2">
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