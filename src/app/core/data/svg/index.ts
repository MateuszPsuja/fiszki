// Inline SVG illustrations for every vocabulary word, one file per quiz category.
//
// Style guide (apply to every illustration):
// - viewBox="0 0 100 100", content centered with >=8u margin from the edges.
// - Flat "sticker" style: solid bright fills, thick dark rounded outline, no
//   gradients, no filters, no drop-shadow blurs.
// - Outline on main shapes: stroke="#1F2937" stroke-width="3"
//   stroke-linecap="round" stroke-linejoin="round" — one width only
//   (tiny accents may use 2.5).
// - Palette: red #EF4444, orange #F97316, amber #F59E0B, yellow #FBBF24,
//   green #22C55E, teal #14B8A6, blue #3B82F6, violet #8B5CF6, pink #EC4899,
//   brown #92400E, gray #6B7280, white #FFF. 2-4 colors per object
//   (main + darker shade + accent); optional white highlight sliver.
// - Silhouettes must read instantly at 160px; simple, rounded, friendly shapes.
// - Optional flat ground shadow: <ellipse> fill="#0F172A" opacity="0.08".
// - Numbers: big bold rounded digit (Arial, fill #1F2937) + N countable
//   mini-objects in the same style.
// - Colors: rounded-rect swatch (rx~16) filled with the exact color, dark
//   outline, small white highlight.
import { COLORS_SVGS } from './colors';
import { NUMBERS_SVGS } from './numbers';
import { ANIMALS_SVGS } from './animals';
import { FOOD_SVGS } from './food';
import { HOME_SVGS } from './home';
import { SCHOOL_SVGS } from './school';
import { TRAVEL_SVGS } from './travel';
import { SHARED_SVGS } from './shared';

export const WORD_SVGS: Record<string, string> = {
  ...SHARED_SVGS,
  ...COLORS_SVGS,
  ...NUMBERS_SVGS,
  ...ANIMALS_SVGS,
  ...FOOD_SVGS,
  ...HOME_SVGS,
  ...SCHOOL_SVGS,
  ...TRAVEL_SVGS,
};