import { Component, input, output, computed, inject } from '@angular/core';
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser';
import type { AvatarConfig, PreviewKind } from 'angular-avatar-player';
import {
  BEARD_OPTIONS,
  EYE_COLOR_OPTIONS,
  EYE_STYLE_OPTIONS,
  GENDER_OPTIONS,
  GLASSES_OPTIONS,
  HAIRCUT_OPTIONS,
  HAIR_COLOR_OPTIONS,
  MUSTACHE_OPTIONS,
  PROFESSION_OPTIONS,
  SKIN_TONE_OPTIONS,
  randomAvatarTraits,
  traitPreview,
} from '../core/data/avatar-traits';

/** One picker row. `shape` renders thumbnails, `swatch` renders colours. */
interface TraitGroup {
  label: string;
  key: keyof AvatarConfig;
  kind: 'shape' | 'swatch';
  previewKind?: PreviewKind;
  options: ReadonlyArray<{ value: string; label: string; color?: string }>;
}

/**
 * How many thumbnail columns a shape group gets.
 *
 * The trait grid is sized to fit without scrolling, so the column count is
 * fixed per breakpoint instead of `auto-fill`: with auto-fill a wide card can
 * end up with one lonely column and a very tall stack. Values are chosen from
 * the widest option list (9 professions) — 3 columns at every size keeps that
 * group to three rows, which is what makes the no-scroll layout possible.
 */
const SHAPE_COLS = 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-5';

/**
 * Trait editor for a player's avatar.
 *
 * Renders the live avatar next to every picker so a change is visible the
 * moment it is made — showing artwork rather than a list of words is what lets
 * a child see what "mohawk" or "monocle" actually looks like.
 */
@Component({
  selector: 'app-avatar-editor',
  imports: [],
  template: `
    <div class="flex flex-col gap-3">
      <!-- Randomize -->
      @if (!hideRandomize()) {
        <button
          type="button"
          (click)="randomize()"
          class="w-full py-2 bg-white border-2 border-violet-300 text-violet-700 rounded-xl font-bold hover:bg-violet-50 transition-colors"
        >
          🎲 Losuj wygląd
        </button>
      }

      <!-- Traits -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
        @for (group of groups(); track group.label) {
          <fieldset>
            <legend class="text-xs font-bold text-gray-700 mb-1.5">{{ group.label }}</legend>

            @if (group.kind === 'shape') {
              <!-- Shape traits: SVG thumbnails built from the real geometry -->
              <div class="grid {{ SHAPE_COLS }} gap-1">
                @for (opt of group.options; track opt.value) {
                  <button
                    type="button"
                    (click)="select(group.key, opt.value)"
                    [attr.aria-label]="group.label + ': ' + opt.label"
                    [title]="opt.label"
                    class="flex flex-col items-center gap-0 p-0.5 rounded-lg border-2 transition-all"
                    [class.border-violet-500]="isSelected(group.key, opt.value)"
                    [class.bg-violet-200]="isSelected(group.key, opt.value)"
                    [class.border-violet-200]="!isSelected(group.key, opt.value)"
                    [class.bg-violet-100/70]="!isSelected(group.key, opt.value)"
                  >
                    <span class="w-8 h-8" [innerHTML]="thumb(group.previewKind, opt.value)"></span>
                    <span class="text-[9px] leading-tight text-gray-600 truncate w-full text-center">{{
                      opt.label
                    }}</span>
                  </button>
                }
              </div>
            } @else {
              <!-- Colour traits: swatches painted from the package palettes -->
              <div class="flex flex-wrap gap-1.5">
                @for (opt of group.options; track opt.value) {
                  <button
                    type="button"
                    (click)="select(group.key, opt.value)"
                    [attr.aria-label]="group.label + ': ' + opt.label"
                    [title]="opt.label"
                    class="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 bg-violet-100/70"
                    [class.border-violet-600]="isSelected(group.key, opt.value)"
                    [class.border-gray-200]="!isSelected(group.key, opt.value)"
                    [style.background-color]="opt.color"
                  ></button>
                }
              </div>
            }
          </fieldset>
        }
      </div>
    </div>
  `,
})
export default class AvatarEditorComponent {
  /** The avatar being edited. Bound from the parent, which owns persistence. */
  readonly config = input.required<AvatarConfig>();

  /** Emitted on every trait change with the full updated config. */
  readonly changed = output<AvatarConfig>();

  /**
   * Namespace for this preview's generated clip-path ids.
   *
   * Required because several avatars can share a page: `face-clip`, `hat-clip`
   * and `helmet-clip` are all resolved by id, so without a unique prefix every
   * avatar clips against the first one rendered.
   */
    readonly idsPrefix = input.required<string>();

    /**
     * Hides the built-in randomize button. Hosts that place their own randomize
     * control next to the name field (e.g. the new-profile form's two-column
     * header) set this and call {@link randomize} themselves.
     */
    readonly hideRandomize = input(false);

  /** Exposed to the template so the column classes stay in one place. */
  protected readonly SHAPE_COLS = SHAPE_COLS;

  private readonly sanitizer = inject(DomSanitizer);

  /**
   * Cache of generated thumbnails, keyed by "kind:value".
   *
   * A plain Map rather than a signal: `thumb()` is called from the template on
   * every change-detection pass, and writing to a signal there throws NG0600.
   * The cache only ever grows within one component instance, so it needs no
   * reactivity of its own — nothing observes it.
   */
  private readonly thumbCache = new Map<string, SafeHtml>();

  readonly groups = computed<TraitGroup[]>(() => [
    { label: 'Płeć', key: 'gender', kind: 'shape', previewKind: 'gender', options: GENDER_OPTIONS },
    { label: 'Kolor skóry', key: 'skinTone', kind: 'swatch', options: SKIN_TONE_OPTIONS },
    { label: 'Fryzura', key: 'haircut', kind: 'shape', previewKind: 'haircut', options: HAIRCUT_OPTIONS },
    { label: 'Kolor włosów', key: 'hairColor', kind: 'swatch', options: HAIR_COLOR_OPTIONS },
    { label: 'Oczy', key: 'eyeStyle', kind: 'shape', previewKind: 'eyeStyle', options: EYE_STYLE_OPTIONS },
    { label: 'Kolor oczu', key: 'eyeColor', kind: 'swatch', options: EYE_COLOR_OPTIONS },
    { label: 'Wąsy', key: 'mustache', kind: 'shape', previewKind: 'mustache', options: MUSTACHE_OPTIONS },
    { label: 'Broda', key: 'beard', kind: 'shape', previewKind: 'beard', options: BEARD_OPTIONS },
    { label: 'Okulary', key: 'glasses', kind: 'shape', previewKind: 'glasses', options: GLASSES_OPTIONS },
    { label: 'Zawód', key: 'profession', kind: 'shape', previewKind: 'profession', options: PROFESSION_OPTIONS },
  ]);

  /** Build (and memoise) the thumbnail for one option. */
  thumb(kind: PreviewKind | undefined, value: string): SafeHtml {
    if (!kind) return '';
    const key = `${kind}:${value}`;
    const cached = this.thumbCache.get(key);
    if (cached) return cached;

    // The geometry is static per trait and comes from our own package.
    const safe = this.sanitizer.bypassSecurityTrustHtml(traitPreview(kind, value));
    this.thumbCache.set(key, safe);
    return safe;
  }

  isSelected(key: keyof AvatarConfig, value: string): boolean {
    return this.config()[key] === value;
  }

  select<K extends keyof AvatarConfig>(key: K, value: AvatarConfig[K]): void {
    if (this.config()[key] === value) return;
    this.changed.emit({ ...this.config(), [key]: value });
  }

  randomize(): void {
    const { id, name, ...traits } = this.config();
    this.changed.emit({ id, name, ...randomAvatarTraits(traits) });
  }
}