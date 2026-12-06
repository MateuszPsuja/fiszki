import type { Subject, VocabularyWord } from '../models/subject.model';

// SVG illustrations for vocabulary words - simple, kid-friendly inline SVGs.
// Every word in SUBJECTS below has a matching entry here, so no question ever
// falls back to the generic placeholder. Add new words => add an illustration.
const WORD_SVGS: Record<string, string> = {
  // --- Kolory / colors -------------------------------------------------
  'red': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#EF4444"/></svg>',
  'blue': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#3B82F6"/></svg>',
  'green': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#22C55E"/></svg>',
  'yellow': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#EAB308"/></svg>',
  'orange': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#F97316"/></svg>',
  'purple': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#A855F7"/></svg>',
  'pink': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#EC4899"/></svg>',
  'brown': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#92400E"/></svg>',
  'black': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#1F2937"/></svg>',
  'white': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/></svg>',

  // --- Liczby / numbers ------------------------------------------------
  'one': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">1</text></svg>',
  'two': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">2</text></svg>',
  'three': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">3</text></svg>',
  'four': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">4</text></svg>',
  'five': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">5</text></svg>',

  // --- Zwierzeta / animals ---------------------------------------------
  'dog': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="35" ry="25" fill="#92400E"/><circle cx="35" cy="45" r="8" fill="#FFF"/><circle cx="65" cy="45" r="8" fill="#FFF"/><circle cx="35" cy="45" r="4" fill="#1F2937"/><circle cx="65" cy="45" r="4" fill="#1F2937"/><ellipse cx="50" cy="55" rx="8" ry="5" fill="#1F2937"/></svg>',
  'cat': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="30" ry="25" fill="#6B7280"/><polygon points="30,40 35,20 45,35" fill="#6B7280"/><polygon points="70,40 65,20 55,35" fill="#6B7280"/><circle cx="40" cy="50" r="6" fill="#FFF"/><circle cx="60" cy="50" r="6" fill="#FFF"/><circle cx="40" cy="50" r="3" fill="#1F2937"/><circle cx="60" cy="50" r="3" fill="#1F2937"/></svg>',
  'bird': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="55" rx="25" ry="20" fill="#3B82F6"/><circle cx="40" cy="45" r="5" fill="#FFF"/><circle cx="40" cy="45" r="2.5" fill="#1F2937"/><polygon points="60,50 75,45 60,55" fill="#F97316"/></svg>',
  'fish': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="30" ry="18" fill="#F97316"/><polygon points="80,50 95,35 95,65" fill="#F97316"/><circle cx="35" cy="45" r="4" fill="#FFF"/><circle cx="35" cy="45" r="2" fill="#1F2937"/></svg>',
  'rabbit': '<svg viewBox="0 0 100 100"><ellipse cx="40" cy="30" rx="6" ry="18" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="60" cy="30" rx="6" ry="18" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="50" cy="62" r="24" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="42" cy="57" r="3.5" fill="#1F2937"/><circle cx="58" cy="57" r="3.5" fill="#1F2937"/><ellipse cx="50" cy="68" rx="4" ry="3" fill="#EC4899"/></svg>',
  'horse': '<svg viewBox="0 0 100 100"><path d="M30,85 L30,55 Q30,35 50,32 L62,20 L74,26 L70,40 Q70,55 55,58 L55,85" fill="#92400E"/><circle cx="66" cy="28" r="3" fill="#1F2937"/></svg>',
  'cow': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="34" ry="24" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="36" cy="50" r="7" fill="#1F2937"/><circle cx="64" cy="66" r="6" fill="#1F2937"/><ellipse cx="50" cy="34" rx="18" ry="12" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="44" cy="32" r="3" fill="#1F2937"/><circle cx="56" cy="32" r="3" fill="#1F2937"/></svg>',
  'sheep': '<svg viewBox="0 0 100 100"><circle cx="40" cy="55" r="18" fill="#FFF"/><circle cx="60" cy="55" r="18" fill="#FFF"/><circle cx="50" cy="42" r="16" fill="#FFF"/><circle cx="72" cy="40" r="9" fill="#374151"/><circle cx="70" cy="38" r="2.5" fill="#FFF"/></svg>',
  'pig': '<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="30" fill="#F9A8D4"/><polygon points="30,32 38,46 24,46" fill="#F9A8D4"/><polygon points="70,32 76,46 62,46" fill="#F9A8D4"/><ellipse cx="50" cy="62" rx="12" ry="9" fill="#EC4899"/><circle cx="45" cy="62" r="2.5" fill="#9D174D"/><circle cx="55" cy="62" r="2.5" fill="#9D174D"/><circle cx="38" cy="46" r="3.5" fill="#1F2937"/><circle cx="62" cy="46" r="3.5" fill="#1F2937"/></svg>',
  'duck': '<svg viewBox="0 0 100 100"><ellipse cx="48" cy="62" rx="28" ry="18" fill="#FBBF24"/><circle cx="66" cy="40" r="14" fill="#FBBF24"/><polygon points="78,40 94,44 78,50" fill="#F97316"/><circle cx="68" cy="36" r="3" fill="#1F2937"/></svg>',
  'apple': '<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="30" fill="#EF4444"/><path d="M50,25 Q55,15 60,20" stroke="#22C55E" stroke-width="3" fill="none"/><ellipse cx="45" cy="35" rx="8" ry="5" fill="#22C55E"/></svg>',
  'bread': '<svg viewBox="0 0 100 100"><rect x="25" y="40" width="50" height="35" rx="10" fill="#D97706"/><rect x="30" y="35" width="40" height="10" rx="5" fill="#FBBF24"/></svg>',
  'milk': '<svg viewBox="0 0 100 100"><rect x="35" y="30" width="30" height="50" rx="3" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><rect x="40" y="25" width="20" height="10" rx="2" fill="#3B82F6"/></svg>',
  'egg': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="24" ry="30" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/></svg>',
  'cheese': '<svg viewBox="0 0 100 100"><polygon points="20,70 80,70 80,40 20,55" fill="#FBBF24"/><circle cx="38" cy="62" r="4" fill="#D97706"/><circle cx="58" cy="58" r="5" fill="#D97706"/><circle cx="70" cy="64" r="3" fill="#D97706"/></svg>',
  'water': '<svg viewBox="0 0 100 100"><path d="M50,20 Q75,55 75,68 A25,25 0 0 1 25,68 Q25,55 50,20" fill="#3B82F6"/></svg>',
  'juice': '<svg viewBox="0 0 100 100"><rect x="34" y="28" width="32" height="52" rx="4" fill="#F97316"/><rect x="38" y="36" width="24" height="20" rx="2" fill="#FFF"/><line x1="58" y1="28" x2="66" y2="14" stroke="#D97706" stroke-width="3"/></svg>',
  'banana': '<svg viewBox="0 0 100 100"><path d="M25,40 Q30,80 70,72 Q50,68 40,38 Z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/></svg>',
  'cake': '<svg viewBox="0 0 100 100"><rect x="25" y="55" width="50" height="25" rx="4" fill="#F9A8D4"/><rect x="30" y="42" width="40" height="16" rx="4" fill="#FFF"/><rect x="48" y="26" width="4" height="16" fill="#EF4444"/><ellipse cx="50" cy="24" rx="3" ry="6" fill="#FBBF24"/></svg>',

  // --- Fallback: only used if a word is missing an illustration --------
  'default': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#E5E7EB"/><text x="50" y="62" font-size="30" text-anchor="middle" fill="#9CA3AF">?</text></svg>',
};

/**
 * Returns the inline SVG for a word, or `null` when there is no illustration.
 *
 * Returning null (instead of silently substituting the "?" placeholder) lets the
 * quiz hide the picture entirely rather than showing an empty box that looks broken.
 */
export function getWordSvg(svgId: string | undefined): string | null {
  if (!svgId) return null;
  return WORD_SVGS[svgId] ?? null;
}

/** True when a dedicated illustration exists for this word. */
export function hasWordSvg(svgId: string | undefined): boolean {
  return !!svgId && svgId in WORD_SVGS;
}

export const SUBJECTS: Subject[] = [
  {
    id: 'colors',
    namePl: 'Kolory',
    nameEn: 'Colors',
    icon: '🎨',
    color: 'from-pink-500 to-rose-500',
    difficulty: 'beginner',
    words: [
      { id: 'c1', polish: 'czerwony', english: ['red'], svgId: 'red', category: 'colors' },
      { id: 'c2', polish: 'niebieski', english: ['blue'], svgId: 'blue', category: 'colors' },
      { id: 'c3', polish: 'zielony', english: ['green'], svgId: 'green', category: 'colors' },
      { id: 'c4', polish: 'żółty', english: ['yellow'], svgId: 'yellow', category: 'colors' },
      { id: 'c5', polish: 'pomarańczowy', english: ['orange'], svgId: 'orange', category: 'colors' },
      { id: 'c6', polish: 'fioletowy', english: ['purple'], svgId: 'purple', category: 'colors' },
      { id: 'c7', polish: 'różowy', english: ['pink'], svgId: 'pink', category: 'colors' },
      { id: 'c8', polish: 'brązowy', english: ['brown'], svgId: 'brown', category: 'colors' },
      { id: 'c9', polish: 'czarny', english: ['black'], svgId: 'black', category: 'colors' },
      { id: 'c10', polish: 'biały', english: ['white'], svgId: 'white', category: 'colors' },
    ],
  },
  {
    id: 'numbers',
    namePl: 'Liczby',
    nameEn: 'Numbers',
    icon: '🔢',
    color: 'from-blue-500 to-cyan-500',
    difficulty: 'beginner',
    words: [
      { id: 'n1', polish: 'jeden', english: ['one'], svgId: 'one', category: 'numbers' },
      { id: 'n2', polish: 'dwa', english: ['two'], svgId: 'two', category: 'numbers' },
      { id: 'n3', polish: 'trzy', english: ['three'], svgId: 'three', category: 'numbers' },
      { id: 'n4', polish: 'cztery', english: ['four'], svgId: 'four', category: 'numbers' },
      { id: 'n5', polish: 'pięć', english: ['five'], svgId: 'five', category: 'numbers' },
    ],
  },
  {
    id: 'animals',
    namePl: 'Zwierzęta',
    nameEn: 'Animals',
    icon: '🐾',
    color: 'from-amber-500 to-orange-500',
    difficulty: 'beginner',
    words: [
      { id: 'a1', polish: 'pies', english: ['dog'], svgId: 'dog', category: 'animals' },
      { id: 'a2', polish: 'kot', english: ['cat'], svgId: 'cat', category: 'animals' },
      { id: 'a3', polish: 'ptak', english: ['bird'], svgId: 'bird', category: 'animals' },
      { id: 'a4', polish: 'ryba', english: ['fish'], svgId: 'fish', category: 'animals' },
      { id: 'a5', polish: 'królik', english: ['rabbit'], svgId: 'rabbit', category: 'animals' },
      { id: 'a6', polish: 'koń', english: ['horse'], svgId: 'horse', category: 'animals' },
      { id: 'a7', polish: 'krowa', english: ['cow'], svgId: 'cow', category: 'animals' },
      { id: 'a8', polish: 'owca', english: ['sheep'], svgId: 'sheep', category: 'animals' },
      { id: 'a9', polish: 'świnia', english: ['pig'], svgId: 'pig', category: 'animals' },
      { id: 'a10', polish: 'kaczka', english: ['duck'], svgId: 'duck', category: 'animals' },
    ],
  },
  {
    id: 'food',
    namePl: 'Jedzenie',
    nameEn: 'Food',
    icon: '🍎',
    color: 'from-red-500 to-pink-500',
    difficulty: 'beginner',
    words: [
      { id: 'f1', polish: 'jabłko', english: ['apple'], svgId: 'apple', category: 'food' },
      { id: 'f2', polish: 'chleb', english: ['bread'], svgId: 'bread', category: 'food' },
      { id: 'f3', polish: 'mleko', english: ['milk'], svgId: 'milk', category: 'food' },
      { id: 'f4', polish: 'jajko', english: ['egg'], svgId: 'egg', category: 'food' },
      { id: 'f5', polish: 'ser', english: ['cheese'], svgId: 'cheese', category: 'food' },
      { id: 'f6', polish: 'woda', english: ['water'], svgId: 'water', category: 'food' },
      { id: 'f7', polish: 'sok', english: ['juice'], svgId: 'juice', category: 'food' },
      { id: 'f8', polish: 'banan', english: ['banana'], svgId: 'banana', category: 'food' },
      { id: 'f9', polish: 'ciasto', english: ['cake'], svgId: 'cake', category: 'food' },
    ],
  },
  {
    // Migrated from kraje.html (allWords) - countries and their citizens.
    id: 'countries',
    namePl: 'Kraje i obywatele',
    nameEn: 'Countries & Citizens',
    icon: '🌍',
    color: 'from-emerald-500 to-teal-500',
    difficulty: 'intermediate',
    words: [
      // --- Kraje / countries -------------------------------------------
      { id: 'k1', polish: 'Chiny', english: ['China'], flag: '🇨🇳', category: 'countries' },
      { id: 'k2', polish: 'Włochy', english: ['Italy'], flag: '🇮🇹', category: 'countries' },
      { id: 'k3', polish: 'Rosja', english: ['Russia'], flag: '🇷🇺', category: 'countries' },
      { id: 'k4', polish: 'Wielka Brytania', english: ['the UK'], flag: '🇬🇧', category: 'countries' },
      { id: 'k5', polish: 'Meksyk', english: ['Mexico'], flag: '🇲🇽', category: 'countries' },
      { id: 'k6', polish: 'Turcja', english: ['Turkey'], flag: '🇹🇷', category: 'countries' },
      { id: 'k7', polish: 'Hiszpania', english: ['Spain'], flag: '🇪🇸', category: 'countries' },
      { id: 'k8', polish: 'Francja', english: ['France'], flag: '🇫🇷', category: 'countries' },
      { id: 'k9', polish: 'Polska', english: ['Poland'], flag: '🇵🇱', category: 'countries' },
      { id: 'k10', polish: 'Rumunia', english: ['Romania'], flag: '🇷🇴', category: 'countries' },
      { id: 'k11', polish: 'Grecja', english: ['Greece'], flag: '🇬🇷', category: 'countries' },
      { id: 'k12', polish: 'Stany zjednoczone', english: ['the USA'], flag: '🇺🇸', category: 'countries' },
      { id: 'k13', polish: 'Kanada', english: ['Canada'], flag: '🇨🇦', category: 'countries' },
      { id: 'k14', polish: 'Portugalia', english: ['Portugal'], flag: '🇵🇹', category: 'countries' },
      { id: 'k15', polish: 'Australia', english: ['Australia'], flag: '🇦🇺', category: 'countries' },
      { id: 'k16', polish: 'Afryka Południowa', english: ['South Africa'], flag: '🇿🇦', category: 'countries' },
      { id: 'k17', polish: 'Indie', english: ['India'], flag: '🇮🇳', category: 'countries' },
      { id: 'k18', polish: 'Nowa Zelandia', english: ['New Zealand'], flag: '🇳🇿', category: 'countries' },
      { id: 'k19', polish: 'Irlandia', english: ['Ireland'], flag: '🇮🇪', category: 'countries' },
      { id: 'k20', polish: 'Brazylia', english: ['Brazil'], flag: '🇧🇷', category: 'countries' },
      { id: 'k21', polish: 'Mozambik', english: ['Mozambique'], flag: '🇲🇿', category: 'countries' },

      // --- Obywatele / citizens ----------------------------------------
      // No own flag: a nationality is not a country. The quiz shows the flag of
      // the matching country via getWordFlag() instead (see below).
      { id: 'o1', polish: 'Chińczyk', english: ['Chinese'], category: 'citizens' },
      { id: 'o2', polish: 'Włoch', english: ['Italian'], category: 'citizens' },
      { id: 'o3', polish: 'Rosjanin', english: ['Russian'], category: 'citizens' },
      { id: 'o4', polish: 'Brytyjczyk', english: ['British'], category: 'citizens' },
      { id: 'o5', polish: 'Meksykanin', english: ['Mexican'], category: 'citizens' },
      { id: 'o6', polish: 'Turek', english: ['Turkish'], category: 'citizens' },
      { id: 'o7', polish: 'Hiszpan', english: ['Spanish'], category: 'citizens' },
      { id: 'o8', polish: 'Francuz', english: ['French'], category: 'citizens' },
      { id: 'o9', polish: 'Polak', english: ['Polish'], category: 'citizens' },
      { id: 'o10', polish: 'Rumun', english: ['Romanian'], category: 'citizens' },
      { id: 'o11', polish: 'Grek', english: ['Greek'], category: 'citizens' },
      { id: 'o12', polish: 'Amerykanin', english: ['American'], category: 'citizens' },
      { id: 'o13', polish: 'Kanadyjczyk', english: ['Canadian'], category: 'citizens' },
      { id: 'o14', polish: 'Portugalczyk', english: ['Portuguese'], category: 'citizens' },
      { id: 'o15', polish: 'Australijczyk', english: ['Australian'], category: 'citizens' },
      { id: 'o16', polish: 'Afrykanin', english: ['South African'], category: 'citizens' },
      // TODO(kraje.html): the source spells this "Hindus" - kept verbatim on purpose.
      { id: 'o17', polish: 'Hindus', english: ['Indian'], category: 'citizens' },
      { id: 'o18', polish: 'Nowozelandczyk', english: ['New Zealander'], category: 'citizens' },
      { id: 'o19', polish: 'Irlandczyk', english: ['Irish'], category: 'citizens' },
      { id: 'o20', polish: 'Brazylijczyk', english: ['Brazilian'], category: 'citizens' },
      { id: 'o21', polish: 'Mozambijczyk', english: ['Mozambican'], category: 'citizens' },
    ],
  },
];

/**
 * Maps a citizen to the flag of its country, e.g. "Polak" -> 🇵🇱.
 *
 * Citizens carry no flag of their own, so we pair them with the country whose
 * English name is the matching noun ("Poland"/"Polish", "the UK"/"British").
 * The map is derived from SUBJECTS - a single source of truth, nothing duplicated.
 */
const CITIZEN_FLAGS: Record<string, string> = (() => {
  const pairs: Array<[string, string]> = [
    ['Chinese', 'China'],
    ['Italian', 'Italy'],
    ['Russian', 'Russia'],
    ['British', 'the UK'],
    ['Mexican', 'Mexico'],
    ['Turkish', 'Turkey'],
    ['Spanish', 'Spain'],
    ['French', 'France'],
    ['Polish', 'Poland'],
    ['Romanian', 'Romania'],
    ['Greek', 'Greece'],
    ['American', 'the USA'],
    ['Canadian', 'Canada'],
    ['Portuguese', 'Portugal'],
    ['Australian', 'Australia'],
    ['South African', 'South Africa'],
    ['Indian', 'India'],
    ['New Zealander', 'New Zealand'],
    ['Irish', 'Ireland'],
    ['Brazilian', 'Brazil'],
    ['Mozambican', 'Mozambique'],
  ];

  const map: Record<string, string> = {};
  for (const subject of SUBJECTS) {
    const byEnglish = new Map(subject.words.flatMap(w => w.english.map(e => [e, w] as const)));
    for (const [citizenEn, countryEn] of pairs) {
      const citizen = byEnglish.get(citizenEn);
      const country = subject.words.find(w => w.english.includes(countryEn));
      if (citizen && country?.flag) map[citizen.polish] = country.flag;
    }
  }
  return map;
})();

/**
 * Returns the emoji flag to show for a word, or `null` when there is none.
 *
 * Country words carry their own `flag`; citizens fall back to the flag of the
 * country they belong to, so "Polak" shows 🇵🇱 too.
 */
export function getWordFlag(word: VocabularyWord): string | null {
  return word.flag ?? CITIZEN_FLAGS[word.polish] ?? null;
}

/** True when a flag should be rendered for this word. */
export function hasWordFlag(word: VocabularyWord): boolean {
  return getWordFlag(word) !== null;
}