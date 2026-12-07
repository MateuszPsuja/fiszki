import type {
  AvatarConfig,
  BeardStyle,
  EyeColor,
  EyeStyle,
  Gender,
  GlassesStyle,
  HairColor,
  HaircutStyle,
  MustacheStyle,
  PreviewKind,
  ProfessionType,
  SkinTone,
} from 'angular-avatar-player';
import { EYE_COLORS, HAIR_COLORS, SKIN_TONES, buildTraitPreview } from 'angular-avatar-player';

/** A single selectable trait value with its rendered thumbnail. */
export interface TraitOption<T extends string = string> {
  readonly value: T;
  /** Human-readable label shown under the thumbnail. */
  readonly label: string;
}

/** A colour swatch for skin / hair / eye pickers. */
export interface SwatchOption<T extends string = string> {
  readonly value: T;
  readonly label: string;
  /** CSS colour used to paint the swatch. */
  readonly color: string;
}

/**
 * Build a standalone SVG thumbnail for one trait option.
 *
 * The geometry comes from the same part data the renderer uses, so a preview
 * can never drift from the avatar it produces — which is the whole reason to
 * show artwork instead of an emoji or a bare word.
 */
function preview(kind: PreviewKind, value: string): string {
  return buildTraitPreview(kind, value);
}

/** Map every value of a trait union into {@link TraitOption}s. */
function shapeOptions<T extends string>(values: readonly T[]): TraitOption<T>[] {
  return values.map((value) => ({ value, label: value }));
}

// ── Shape traits ────────────────────────────────────────────
// Values are listed explicitly rather than derived from the palette objects so
// that a typo is a compile error instead of a silently missing option.

export const GENDER_OPTIONS = shapeOptions<Gender>(['man', 'woman']);

export const HAIRCUT_OPTIONS = shapeOptions<HaircutStyle>([
  'short',
  'long',
  'curly',
  'bald',
  'bun',
  'ponytail',
  'mohawk',
]);

export const EYE_STYLE_OPTIONS = shapeOptions<EyeStyle>(['round', 'almond', 'wide', 'narrow']);

export const MUSTACHE_OPTIONS = shapeOptions<MustacheStyle>([
  'none',
  'thin',
  'thick',
  'handlebar',
  'chevron',
]);

export const BEARD_OPTIONS = shapeOptions<BeardStyle>([
  'none',
  'stubble',
  'short',
  'long',
  'goatee',
]);

export const GLASSES_OPTIONS = shapeOptions<GlassesStyle>([
  'none',
  'round',
  'rectangular',
  'sunglasses',
  'monocle',
]);

export const PROFESSION_OPTIONS = shapeOptions<ProfessionType>([
  'none',
  'doctor',
  'engineer',
  'teacher',
  'chef',
  'police',
  'astronaut',
  'artist',
  'business',
]);

// ── Colour traits ───────────────────────────────────────────
// Driven by the package's own palettes, so a colour added upstream shows up
// here without an edit. `base` is the face fill for skin tones; hair and eye
// colours are flat strings.

export const SKIN_TONE_OPTIONS: SwatchOption<SkinTone>[] = (
  Object.keys(SKIN_TONES) as SkinTone[]
).map((value) => ({ value, label: value, color: SKIN_TONES[value].base }));

export const HAIR_COLOR_OPTIONS: SwatchOption<HairColor>[] = (
  Object.keys(HAIR_COLORS) as HairColor[]
).map((value) => ({ value, label: value, color: HAIR_COLORS[value] }));

export const EYE_COLOR_OPTIONS: SwatchOption<EyeColor>[] = (
  Object.keys(EYE_COLORS) as EyeColor[]
).map((value) => ({ value, label: value, color: EYE_COLORS[value] }));

/**
 * The starting point for a new profile.
 *
 * `id` and `name` are filled in by the caller — an avatar belongs to a player,
 * so neither exists until there is one.
 */
export function defaultAvatarTraits(): Omit<AvatarConfig, 'id' | 'name'> {
  return {
    gender: 'man',
    skinTone: 'medium',
    haircut: 'short',
    hairColor: 'brown',
    eyeColor: 'brown',
    mustache: 'none',
    beard: 'none',
    eyeStyle: 'round',
    glasses: 'none',
    profession: 'none',
  };
}

/** Pick a uniformly random element. */
function pick<T>(values: readonly T[]): T {
  return values[Math.floor(Math.random() * values.length)];
}

/**
 * Roll a complete set of traits at random, keeping `id` and `name`.
 *
 * Deliberately uniform rather than weighted: for a kids' app every combination
 * should be about equally likely, so a rare-looking option is not hidden.
 */
export function randomAvatarTraits(
  base: Omit<AvatarConfig, 'id' | 'name'> = defaultAvatarTraits(),
): Omit<AvatarConfig, 'id' | 'name'> {
  return {
    ...base,
    gender: pick(GENDER_OPTIONS).value,
    skinTone: pick(SKIN_TONE_OPTIONS).value,
    haircut: pick(HAIRCUT_OPTIONS).value,
    hairColor: pick(HAIR_COLOR_OPTIONS).value,
    eyeColor: pick(EYE_COLOR_OPTIONS).value,
    mustache: pick(MUSTACHE_OPTIONS).value,
    beard: pick(BEARD_OPTIONS).value,
    eyeStyle: pick(EYE_STYLE_OPTIONS).value,
    glasses: pick(GLASSES_OPTIONS).value,
    profession: pick(PROFESSION_OPTIONS).value,
  };
}

/** Re-exported so templates can build thumbnails without importing the package. */
export { preview as traitPreview };