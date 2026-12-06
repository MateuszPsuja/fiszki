import type { Subject } from '../models/subject.model';

// SVG illustrations for vocabulary words - simple, kid-friendly inline SVGs
const WORD_SVGS: Record<string, string> = {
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
  'one': '<svg viewBox="0 0 100 100"><text x="50" y="65" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">1</text></svg>',
  'two': '<svg viewBox="0 0 100 100"><text x="50" y="65" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">2</text></svg>',
  'three': '<svg viewBox="0 0 100 100"><text x="50" y="65" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">3</text></svg>',
  'four': '<svg viewBox="0 0 100 100"><text x="50" y="65" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">4</text></svg>',
  'five': '<svg viewBox="0 0 100 100"><text x="50" y="65" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">5</text></svg>',
  'dog': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="35" ry="25" fill="#92400E"/><circle cx="35" cy="45" r="8" fill="#FFF"/><circle cx="65" cy="45" r="8" fill="#FFF"/><circle cx="35" cy="45" r="4" fill="#1F2937"/><circle cx="65" cy="45" r="4" fill="#1F2937"/><ellipse cx="50" cy="55" rx="8" ry="5" fill="#1F2937"/></svg>',
  'cat': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="30" ry="25" fill="#6B7280"/><polygon points="30,40 35,20 45,35" fill="#6B7280"/><polygon points="70,40 65,20 55,35" fill="#6B7280"/><circle cx="40" cy="50" r="6" fill="#FFF"/><circle cx="60" cy="50" r="6" fill="#FFF"/><circle cx="40" cy="50" r="3" fill="#1F2937"/><circle cx="60" cy="50" r="3" fill="#1F2937"/></svg>',
  'bird': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="55" rx="25" ry="20" fill="#3B82F6"/><circle cx="40" cy="45" r="5" fill="#FFF"/><circle cx="40" cy="45" r="2.5" fill="#1F2937"/><polygon points="60,50 75,45 60,55" fill="#F97316"/></svg>',
  'fish': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="30" ry="18" fill="#F97316"/><polygon points="80,50 95,35 95,65" fill="#F97316"/><circle cx="35" cy="45" r="4" fill="#FFF"/><circle cx="35" cy="45" r="2" fill="#1F2937"/></svg>',
  'apple': '<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="30" fill="#EF4444"/><path d="M50,25 Q55,15 60,20" stroke="#22C55E" stroke-width="3" fill="none"/><ellipse cx="45" cy="35" rx="8" ry="5" fill="#22C55E"/></svg>',
  'bread': '<svg viewBox="0 0 100 100"><rect x="25" y="40" width="50" height="35" rx="10" fill="#D97706"/><rect x="30" y="35" width="40" height="10" rx="5" fill="#FBBF24"/></svg>',
  'milk': '<svg viewBox="0 0 100 100"><rect x="35" y="30" width="30" height="50" rx="3" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><rect x="40" y="25" width="20" height="10" rx="2" fill="#3B82F6"/></svg>',
  'default': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#E5E7EB"/><text x="50" y="60" font-size="30" text-anchor="middle" fill="#9CA3AF">?</text></svg>',
};

export function getWordSvg(svgId: string): string {
  return WORD_SVGS[svgId] ?? WORD_SVGS['default'];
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
    ],
  },
];