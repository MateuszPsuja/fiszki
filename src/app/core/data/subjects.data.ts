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
  'grey': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#6B7280"/></svg>',
  'gray': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#9CA3AF"/></svg>',
  'gold': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#D4AF37"/></svg>',
  'silver': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#C0C0C0"/></svg>',
  'beige': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#F5F5DC"/></svg>',
  'turquoise': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#40E0D0"/></svg>',
  'navy': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#1E3A8A"/></svg>',
  'lime': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#84CC16"/></svg>',
  'olive': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#808000"/></svg>',
  'maroon': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#800000"/></svg>',

  // --- Liczby / numbers ------------------------------------------------
  'one': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">1</text></svg>',
  'two': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">2</text></svg>',
  'three': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">3</text></svg>',
  'four': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">4</text></svg>',
  'five': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">5</text></svg>',
  'six': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">6</text></svg>',
  'seven': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">7</text></svg>',
  'eight': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">8</text></svg>',
  'nine': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">9</text></svg>',
  'ten': '<svg viewBox="0 0 100 100"><text x="50" y="68" font-size="60" text-anchor="middle" fill="#3B82F6" font-weight="bold">10</text></svg>',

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
  'mouse': '<svg viewBox="0 0 100 100"><circle cx="34" cy="42" r="12" fill="#D1D5DB"/><circle cx="66" cy="42" r="12" fill="#D1D5DB"/><ellipse cx="50" cy="62" rx="22" ry="20" fill="#E5E7EB"/><circle cx="43" cy="58" r="3.5" fill="#1F2937"/><circle cx="57" cy="58" r="3.5" fill="#1F2937"/><ellipse cx="50" cy="68" rx="4" ry="3" fill="#EC4899"/></svg>',
  'squirrel': '<svg viewBox="0 0 100 100"><path d="M70,70 Q92,60 84,34 Q78,20 66,28" fill="#B45309"/><ellipse cx="46" cy="62" rx="18" ry="20" fill="#D97706"/><circle cx="46" cy="38" r="14" fill="#D97706"/><polygon points="38,26 42,14 48,26" fill="#B45309"/><circle cx="42" cy="36" r="3" fill="#1F2937"/></svg>',
  'fox': '<svg viewBox="0 0 100 100"><polygon points="28,34 34,16 46,30" fill="#EA580C"/><polygon points="72,34 66,16 54,30" fill="#EA580C"/><ellipse cx="50" cy="56" rx="26" ry="24" fill="#F97316"/><path d="M50,72 L38,60 Q50,54 62,60 Z" fill="#FFF"/><circle cx="42" cy="48" r="3.5" fill="#1F2937"/><circle cx="58" cy="48" r="3.5" fill="#1F2937"/></svg>',
  'deer': '<svg viewBox="0 0 100 100"><path d="M36,30 L30,14 M36,30 L24,22 M64,30 L70,14 M64,30 L76,22" stroke="#92400E" stroke-width="3" fill="none"/><ellipse cx="50" cy="60" rx="22" ry="24" fill="#B45309"/><circle cx="42" cy="54" r="3.5" fill="#1F2937"/><circle cx="58" cy="54" r="3.5" fill="#1F2937"/><ellipse cx="50" cy="68" rx="5" ry="4" fill="#1F2937"/></svg>',
  'wolf': '<svg viewBox="0 0 100 100"><polygon points="30,32 36,14 48,28" fill="#6B7280"/><polygon points="70,32 64,14 52,28" fill="#6B7280"/><ellipse cx="50" cy="56" rx="26" ry="24" fill="#9CA3AF"/><path d="M50,74 L40,58 Q50,52 60,58 Z" fill="#E5E7EB"/><circle cx="42" cy="48" r="3.5" fill="#1F2937"/><circle cx="58" cy="48" r="3.5" fill="#1F2937"/></svg>',
  'bear': '<svg viewBox="0 0 100 100"><circle cx="32" cy="34" r="11" fill="#92400E"/><circle cx="68" cy="34" r="11" fill="#92400E"/><circle cx="50" cy="58" r="28" fill="#B45309"/><ellipse cx="50" cy="68" rx="12" ry="9" fill="#FBBF24"/><circle cx="42" cy="50" r="3.5" fill="#1F2937"/><circle cx="58" cy="50" r="3.5" fill="#1F2937"/></svg>',
  'lion': '<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="34" fill="#D97706"/><circle cx="50" cy="52" r="24" fill="#FBBF24"/><circle cx="42" cy="46" r="3.5" fill="#1F2937"/><circle cx="58" cy="46" r="3.5" fill="#1F2937"/><ellipse cx="50" cy="60" rx="6" ry="4" fill="#92400E"/></svg>',
  'tiger': '<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="30" fill="#F97316"/><path d="M32,38 L44,42 M68,38 L56,42 M30,58 L42,58 M70,58 L58,58" stroke="#1F2937" stroke-width="3"/><circle cx="42" cy="48" r="3.5" fill="#FFF"/><circle cx="58" cy="48" r="3.5" fill="#FFF"/><ellipse cx="50" cy="60" rx="6" ry="4" fill="#1F2937"/></svg>',
  'elephant': '<svg viewBox="0 0 100 100"><circle cx="28" cy="46" r="16" fill="#9CA3AF"/><circle cx="72" cy="46" r="16" fill="#9CA3AF"/><ellipse cx="50" cy="52" rx="24" ry="22" fill="#D1D5DB"/><path d="M50,68 Q50,86 66,84" stroke="#D1D5DB" stroke-width="9" fill="none"/><circle cx="43" cy="46" r="3.5" fill="#1F2937"/><circle cx="57" cy="46" r="3.5" fill="#1F2937"/></svg>',
  'monkey': '<svg viewBox="0 0 100 100"><circle cx="28" cy="48" r="10" fill="#92400E"/><circle cx="72" cy="48" r="10" fill="#92400E"/><circle cx="50" cy="50" r="26" fill="#B45309"/><ellipse cx="50" cy="58" rx="16" ry="14" fill="#FBBF24"/><circle cx="43" cy="44" r="3.5" fill="#1F2937"/><circle cx="57" cy="44" r="3.5" fill="#1F2937"/></svg>',
  'owl': '<svg viewBox="0 0 100 100"><polygon points="32,26 40,38 26,38" fill="#92400E"/><polygon points="68,26 60,38 74,38" fill="#92400E"/><ellipse cx="50" cy="56" rx="26" ry="28" fill="#B45309"/><circle cx="41" cy="48" r="9" fill="#FFF"/><circle cx="59" cy="48" r="9" fill="#FFF"/><circle cx="41" cy="48" r="4" fill="#1F2937"/><circle cx="59" cy="48" r="4" fill="#1F2937"/><polygon points="50,56 45,64 55,64" fill="#F97316"/></svg>',
  'frog': '<svg viewBox="0 0 100 100"><circle cx="34" cy="38" r="11" fill="#22C55E"/><circle cx="66" cy="38" r="11" fill="#22C55E"/><ellipse cx="50" cy="60" rx="30" ry="22" fill="#4ADE80"/><circle cx="34" cy="36" r="4.5" fill="#FFF"/><circle cx="66" cy="36" r="4.5" fill="#FFF"/><circle cx="34" cy="36" r="2" fill="#1F2937"/><circle cx="66" cy="36" r="2" fill="#1F2937"/><path d="M38,66 Q50,74 62,66" stroke="#166534" stroke-width="3" fill="none"/></svg>',
  'turtle': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="30" ry="20" fill="#166534"/><path d="M28,52 Q50,34 72,52" fill="#22C55E"/><circle cx="80" cy="52" r="9" fill="#4ADE80"/><circle cx="82" cy="49" r="2.5" fill="#1F2937"/><rect x="34" y="74" width="8" height="10" rx="3" fill="#4ADE80"/><rect x="60" y="74" width="8" height="10" rx="3" fill="#4ADE80"/></svg>',
  'snake': '<svg viewBox="0 0 100 100"><path d="M20,80 Q50,80 50,60 Q50,40 74,40" stroke="#22C55E" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="78" cy="38" r="10" fill="#4ADE80"/><circle cx="81" cy="35" r="2.5" fill="#1F2937"/></svg>',
  'bee': '<svg viewBox="0 0 100 100"><ellipse cx="52" cy="60" rx="24" ry="18" fill="#FBBF24"/><path d="M40,44 Q30,26 46,34 M64,44 Q74,26 58,34" stroke="#93C5FD" stroke-width="4" fill="none"/><rect x="44" y="46" width="6" height="30" fill="#1F2937"/><rect x="58" y="46" width="6" height="30" fill="#1F2937"/></svg>',
  'penguin': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="24" ry="30" fill="#1F2937"/><ellipse cx="50" cy="62" rx="15" ry="22" fill="#FFF"/><circle cx="43" cy="42" r="4" fill="#FFF"/><circle cx="57" cy="42" r="4" fill="#FFF"/><circle cx="43" cy="42" r="2" fill="#1F2937"/><circle cx="57" cy="42" r="2" fill="#1F2937"/><polygon points="50,48 44,54 56,54" fill="#F97316"/></svg>',
  'kangaroo': '<svg viewBox="0 0 100 100"><ellipse cx="52" cy="66" rx="18" ry="20" fill="#B45309"/><circle cx="46" cy="34" r="13" fill="#D97706"/><polygon points="40,22 44,10 50,22" fill="#B45309"/><path d="M68,74 Q86,80 82,58" stroke="#B45309" stroke-width="7" fill="none"/><circle cx="42" cy="32" r="3" fill="#1F2937"/></svg>',
  'giraffe': '<svg viewBox="0 0 100 100"><path d="M56,88 L56,40 Q56,26 68,24" stroke="#FBBF24" stroke-width="12" fill="none"/><circle cx="72" cy="24" r="11" fill="#FDE047"/><path d="M66,14 L64,6 M78,14 L80,6" stroke="#92400E" stroke-width="3"/><circle cx="58" cy="46" r="4" fill="#B45309"/><circle cx="62" cy="60" r="4" fill="#B45309"/><circle cx="74" cy="22" r="2.5" fill="#1F2937"/></svg>',
  'zebra': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="32" ry="22" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M34,40 L34,76 M46,36 L46,80 M58,36 L58,80 M70,40 L70,76" stroke="#1F2937" stroke-width="4"/><circle cx="76" cy="42" r="3" fill="#FFF"/></svg>',
  'camel': '<svg viewBox="0 0 100 100"><path d="M28,74 L28,54 Q38,38 50,54 Q62,38 72,54 L72,74" fill="#D97706"/><path d="M72,54 Q86,50 84,34" stroke="#D97706" stroke-width="8" fill="none"/><circle cx="86" cy="30" r="8" fill="#B45309"/><circle cx="88" cy="28" r="2.5" fill="#1F2937"/></svg>',
  'crocodile': '<svg viewBox="0 0 100 100"><rect x="14" y="52" width="66" height="18" rx="9" fill="#16A34A"/><path d="M80,52 L94,58 L80,70 Z" fill="#15803D"/><path d="M22,52 L28,44 M34,52 L40,44 M46,52 L52,44 M58,52 L64,44" stroke="#166534" stroke-width="4"/><circle cx="76" cy="48" r="4" fill="#FFF"/><circle cx="76" cy="48" r="2" fill="#1F2937"/></svg>',
  'parrot': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="20" ry="26" fill="#22C55E"/><circle cx="50" cy="34" r="14" fill="#EF4444"/><path d="M50,34 Q64,36 58,46 Z" fill="#F97316"/><circle cx="46" cy="32" r="3.5" fill="#FFF"/><circle cx="46" cy="32" r="1.8" fill="#1F2937"/><path d="M50,84 L44,94 M50,84 L56,94" stroke="#3B82F6" stroke-width="4"/></svg>',
  'snail': '<svg viewBox="0 0 100 100"><circle cx="56" cy="54" r="20" fill="#D97706"/><path d="M56,54 Q56,42 68,44 Q76,48 70,58 Q62,64 56,54" stroke="#92400E" stroke-width="3" fill="none"/><ellipse cx="30" cy="70" rx="16" ry="8" fill="#A3E635"/><path d="M24,62 L20,50 M32,62 L36,50" stroke="#A3E635" stroke-width="3"/></svg>',
  'spider': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="16" fill="#1F2937"/><path d="M36,44 L20,32 M36,54 L18,54 M36,64 L20,76 M64,44 L80,32 M64,54 L82,54 M64,64 L80,76" stroke="#1F2937" stroke-width="3"/><circle cx="45" cy="48" r="2.5" fill="#FFF"/><circle cx="55" cy="48" r="2.5" fill="#FFF"/></svg>',
  'crab': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="26" ry="18" fill="#DC2626"/><circle cx="42" cy="52" r="3.5" fill="#FFF"/><circle cx="58" cy="52" r="3.5" fill="#FFF"/><path d="M26,50 Q12,42 16,30 M74,50 Q88,42 84,30" stroke="#DC2626" stroke-width="6" fill="none"/><circle cx="16" cy="28" r="7" fill="#B91C1C"/><circle cx="84" cy="28" r="7" fill="#B91C1C"/></svg>',
  'hedgehog': '<svg viewBox="0 0 100 100"><path d="M26,66 Q30,34 56,36 Q80,40 78,66 Z" fill="#92400E"/><path d="M34,44 L30,32 M46,38 L44,26 M58,38 L60,26 M68,44 L74,34" stroke="#78350F" stroke-width="3"/><ellipse cx="34" cy="66" rx="14" ry="10" fill="#FBBF24"/><circle cx="30" cy="62" r="2.5" fill="#1F2937"/></svg>',
  'bat': '<svg viewBox="0 0 100 100"><path d="M50,58 Q30,34 12,44 Q22,52 20,66 Q36,58 50,70" fill="#4B5563"/><path d="M50,58 Q70,34 88,44 Q78,52 80,66 Q64,58 50,70" fill="#4B5563"/><ellipse cx="50" cy="62" rx="10" ry="12" fill="#374151"/><circle cx="46" cy="58" r="2.5" fill="#FBBF24"/><circle cx="54" cy="58" r="2.5" fill="#FBBF24"/></svg>',
  'whale': '<svg viewBox="0 0 100 100"><path d="M16,58 Q30,36 58,40 Q86,44 84,62 Q70,74 44,72 Q20,70 16,58" fill="#3B82F6"/><path d="M84,58 L96,44 L96,72 Z" fill="#2563EB"/><circle cx="34" cy="52" r="3.5" fill="#FFF"/><circle cx="34" cy="52" r="1.8" fill="#1F2937"/><path d="M40,36 Q44,26 40,20" stroke="#93C5FD" stroke-width="3" fill="none"/></svg>',
  'dolphin': '<svg viewBox="0 0 100 100"><path d="M18,60 Q34,34 62,42 Q84,48 78,64 Q56,72 34,68 Z" fill="#60A5FA"/><path d="M62,42 L74,26 L78,44 Z" fill="#3B82F6"/><circle cx="34" cy="52" r="3" fill="#FFF"/><circle cx="34" cy="52" r="1.6" fill="#1F2937"/></svg>',
  'octopus': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="44" rx="24" ry="22" fill="#EC4899"/><circle cx="42" cy="42" r="4" fill="#FFF"/><circle cx="58" cy="42" r="4" fill="#FFF"/><circle cx="42" cy="42" r="2" fill="#1F2937"/><circle cx="58" cy="42" r="2" fill="#1F2937"/><path d="M32,62 Q26,80 34,84 M44,64 Q42,82 48,86 M56,64 Q58,82 52,86 M68,62 Q74,80 66,84" stroke="#EC4899" stroke-width="5" fill="none"/></svg>',
  'apple': '<svg viewBox="0 0 100 100"><circle cx="50" cy="55" r="30" fill="#EF4444"/><path d="M50,25 Q55,15 60,20" stroke="#22C55E" stroke-width="3" fill="none"/><ellipse cx="45" cy="35" rx="8" ry="5" fill="#22C55E"/></svg>',
  'bread': '<svg viewBox="0 0 100 100"><rect x="25" y="40" width="50" height="35" rx="10" fill="#D97706"/><rect x="30" y="35" width="40" height="10" rx="5" fill="#FBBF24"/></svg>',
  'milk': '<svg viewBox="0 0 100 100"><rect x="35" y="30" width="30" height="50" rx="3" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><rect x="40" y="25" width="20" height="10" rx="2" fill="#3B82F6"/></svg>',
  'egg': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="24" ry="30" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/></svg>',
  'cheese': '<svg viewBox="0 0 100 100"><polygon points="20,70 80,70 80,40 20,55" fill="#FBBF24"/><circle cx="38" cy="62" r="4" fill="#D97706"/><circle cx="58" cy="58" r="5" fill="#D97706"/><circle cx="70" cy="64" r="3" fill="#D97706"/></svg>',
  'water': '<svg viewBox="0 0 100 100"><path d="M50,20 Q75,55 75,68 A25,25 0 0 1 25,68 Q25,55 50,20" fill="#3B82F6"/></svg>',
  'juice': '<svg viewBox="0 0 100 100"><rect x="34" y="28" width="32" height="52" rx="4" fill="#F97316"/><rect x="38" y="36" width="24" height="20" rx="2" fill="#FFF"/><line x1="58" y1="28" x2="66" y2="14" stroke="#D97706" stroke-width="3"/></svg>',
  'banana': '<svg viewBox="0 0 100 100"><path d="M25,40 Q30,80 70,72 Q50,68 40,38 Z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/></svg>',
  'cake': '<svg viewBox="0 0 100 100"><rect x="25" y="55" width="50" height="25" rx="4" fill="#F9A8D4"/><rect x="30" y="42" width="40" height="16" rx="4" fill="#FFF"/><rect x="48" y="26" width="4" height="16" fill="#EF4444"/><ellipse cx="50" cy="24" rx="3" ry="6" fill="#FBBF24"/></svg>',
  'strawberry': '<svg viewBox="0 0 100 100"><path d="M50,84 Q24,66 30,44 Q36,28 50,28 Q64,28 70,44 Q76,66 50,84" fill="#EF4444"/><path d="M38,28 L50,20 L62,28 Z" fill="#22C55E"/><circle cx="44" cy="48" r="2.5" fill="#FEF3C7"/><circle cx="56" cy="52" r="2.5" fill="#FEF3C7"/><circle cx="50" cy="64" r="2.5" fill="#FEF3C7"/></svg>',
  'grapes': '<svg viewBox="0 0 100 100"><path d="M50,26 L50,38 M50,38 Q38,40 36,46" stroke="#166534" stroke-width="3" fill="none"/><circle cx="40" cy="50" r="9" fill="#A855F7"/><circle cx="60" cy="50" r="9" fill="#A855F7"/><circle cx="50" cy="62" r="9" fill="#9333EA"/><circle cx="34" cy="66" r="9" fill="#9333EA"/><circle cx="66" cy="66" r="9" fill="#A855F7"/></svg>',
  'lemon': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="54" rx="32" ry="22" fill="#FDE047"/><path d="M82,54 L92,50 M18,54 L8,50" stroke="#EAB308" stroke-width="4"/></svg>',
  'watermelon': '<svg viewBox="0 0 100 100"><path d="M16,70 A34,34 0 0 1 84,70 Z" fill="#22C55E"/><path d="M22,70 A28,28 0 0 1 78,70 Z" fill="#EF4444"/><circle cx="42" cy="60" r="2.5" fill="#1F2937"/><circle cx="58" cy="60" r="2.5" fill="#1F2937"/></svg>',
  'cherry': '<svg viewBox="0 0 100 100"><path d="M40,60 Q46,32 62,28 M60,62 Q62,36 62,28" stroke="#166534" stroke-width="3" fill="none"/><circle cx="38" cy="70" r="12" fill="#DC2626"/><circle cx="62" cy="72" r="12" fill="#B91C1C"/></svg>',
  'pear': '<svg viewBox="0 0 100 100"><path d="M50,30 Q34,44 34,62 A16,16 0 0 0 66,62 Q66,44 50,30" fill="#A3E635"/><path d="M50,30 L52,18" stroke="#92400E" stroke-width="3"/></svg>',
  'carrot': '<svg viewBox="0 0 100 100"><path d="M50,86 L34,44 Q50,36 66,44 Z" fill="#F97316"/><path d="M42,40 L36,22 M50,38 L50,20 M58,40 L64,22" stroke="#22C55E" stroke-width="4" fill="none"/></svg>',
  'tomato': '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="30" fill="#EF4444"/><path d="M50,28 L44,20 M50,28 L56,20 M50,28 Q38,26 36,32 Q50,38 64,32 Q62,26 50,28" fill="#22C55E"/></svg>',
  'cucumber': '<svg viewBox="0 0 100 100"><rect x="20" y="42" width="60" height="20" rx="10" transform="rotate(-20 50 52)" fill="#16A34A"/><circle cx="40" cy="52" r="2" fill="#BBF7D0"/><circle cx="58" cy="46" r="2" fill="#BBF7D0"/></svg>',
  'potato': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="55" rx="32" ry="24" transform="rotate(-15 50 55)" fill="#D97706"/><circle cx="40" cy="50" r="2.5" fill="#92400E"/><circle cx="60" cy="60" r="2.5" fill="#92400E"/></svg>',
  'onion': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="28" ry="24" fill="#FBCFE8"/><path d="M50,36 Q42,58 50,84 M50,36 Q58,58 50,84" stroke="#DB2777" stroke-width="2" fill="none"/><path d="M50,36 L50,22" stroke="#16A34A" stroke-width="4"/></svg>',
  'pepper': '<svg viewBox="0 0 100 100"><path d="M38,36 Q26,60 40,78 Q56,90 68,72 Q76,52 62,36 Z" fill="#DC2626"/><path d="M50,36 L50,24 M50,24 L60,20" stroke="#16A34A" stroke-width="4" fill="none"/></svg>',
  'mushroom': '<svg viewBox="0 0 100 100"><path d="M20,54 A30,26 0 0 1 80,54 Z" fill="#DC2626"/><circle cx="40" cy="42" r="4" fill="#FFF"/><circle cx="60" cy="44" r="4" fill="#FFF"/><rect x="42" y="54" width="16" height="28" rx="4" fill="#FEF3C7"/></svg>',
  'broccoli': '<svg viewBox="0 0 100 100"><circle cx="38" cy="42" r="14" fill="#16A34A"/><circle cx="62" cy="42" r="14" fill="#15803D"/><circle cx="50" cy="32" r="12" fill="#22C55E"/><rect x="44" y="52" width="12" height="30" rx="4" fill="#A3E635"/></svg>',
  'rice': '<svg viewBox="0 0 100 100"><path d="M22,58 A28,22 0 0 1 78,58 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="42" cy="46" rx="6" ry="3" transform="rotate(-20 42 46)" fill="#F3F4F6"/><path d="M18,58 L82,58 Q82,78 50,78 Q18,78 18,58" fill="#9CA3AF"/></svg>',
  'pasta': '<svg viewBox="0 0 100 100"><path d="M24,64 Q34,34 50,44 Q66,54 76,34" stroke="#FBBF24" stroke-width="6" fill="none"/><path d="M24,74 Q38,48 52,58 Q66,68 76,48" stroke="#FDE047" stroke-width="6" fill="none"/></svg>',
  'pizza': '<svg viewBox="0 0 100 100"><path d="M50,20 L82,80 L18,80 Z" fill="#FBBF24"/><path d="M50,32 L74,76 L26,76 Z" fill="#FDE047"/><circle cx="46" cy="60" r="5" fill="#DC2626"/><circle cx="60" cy="70" r="5" fill="#DC2626"/></svg>',
  'soup': '<svg viewBox="0 0 100 100"><path d="M18,50 L82,50 Q82,80 50,80 Q18,80 18,50" fill="#F97316"/><ellipse cx="50" cy="50" rx="32" ry="7" fill="#FDBA74"/><path d="M40,36 Q44,26 40,20 M58,36 Q62,26 58,20" stroke="#D1D5DB" stroke-width="3" fill="none"/></svg>',
  'salad': '<svg viewBox="0 0 100 100"><path d="M18,54 L82,54 Q82,80 50,80 Q18,80 18,54" fill="#E5E7EB"/><circle cx="38" cy="46" r="10" fill="#22C55E"/><circle cx="58" cy="44" r="9" fill="#EF4444"/><circle cx="50" cy="52" r="7" fill="#FBBF24"/></svg>',
  'sandwich': '<svg viewBox="0 0 100 100"><rect x="20" y="36" width="60" height="12" rx="6" fill="#D97706"/><rect x="22" y="48" width="56" height="8" fill="#22C55E"/><rect x="22" y="56" width="56" height="8" fill="#EF4444"/><rect x="20" y="64" width="60" height="12" rx="6" fill="#D97706"/></svg>',
  'burger': '<svg viewBox="0 0 100 100"><path d="M22,44 A28,20 0 0 1 78,44 Z" fill="#D97706"/><rect x="20" y="46" width="60" height="8" rx="3" fill="#22C55E"/><rect x="20" y="56" width="60" height="10" rx="3" fill="#92400E"/><path d="M22,70 L78,70 Q78,80 50,80 Q22,80 22,70" fill="#B45309"/></svg>',
  'fries': '<svg viewBox="0 0 100 100"><rect x="34" y="26" width="7" height="34" rx="2" fill="#FBBF24"/><rect x="46" y="20" width="7" height="40" rx="2" fill="#FDE047"/><rect x="58" y="26" width="7" height="34" rx="2" fill="#FBBF24"/><path d="M28,52 L72,52 L66,84 L34,84 Z" fill="#DC2626"/></svg>',
  'meat': '<svg viewBox="0 0 100 100"><ellipse cx="52" cy="56" rx="30" ry="22" fill="#B91C1C"/><ellipse cx="52" cy="56" rx="18" ry="12" fill="#EF4444"/><path d="M24,44 Q14,36 22,30" stroke="#FFF" stroke-width="6" fill="none"/></svg>',
  'chicken': '<svg viewBox="0 0 100 100"><ellipse cx="54" cy="60" rx="28" ry="20" fill="#FBBF24"/><path d="M30,44 Q18,30 30,24 Q44,20 44,36" fill="#D97706"/><circle cx="34" cy="30" r="3" fill="#1F2937"/></svg>',
  'ham': '<svg viewBox="0 0 100 100"><path d="M28,72 Q22,44 50,36 Q80,30 78,58 Q76,78 50,78 Z" fill="#F9A8D4"/><ellipse cx="50" cy="56" rx="18" ry="14" fill="#EC4899"/><path d="M28,72 L20,84" stroke="#FFF" stroke-width="6"/></svg>',
  'sausage': '<svg viewBox="0 0 100 100"><rect x="18" y="44" width="64" height="18" rx="9" fill="#B45309"/><path d="M28,48 L28,58 M46,48 L46,58 M64,48 L64,58" stroke="#92400E" stroke-width="2"/></svg>',
  'steak': '<svg viewBox="0 0 100 100"><path d="M24,50 Q30,28 56,32 Q82,36 78,58 Q74,78 48,74 Q22,70 24,50" fill="#9F1239"/><path d="M38,48 Q48,42 62,48 Q66,58 52,62 Q38,60 38,48" fill="#E11D48"/></svg>',
  'butter': '<svg viewBox="0 0 100 100"><rect x="22" y="46" width="56" height="26" rx="3" fill="#FDE047"/><path d="M22,46 L38,32 L94,32 L78,46 Z" fill="#FEF08A"/></svg>',
  'jam': '<svg viewBox="0 0 100 100"><rect x="30" y="40" width="40" height="42" rx="5" fill="#DC2626"/><rect x="28" y="30" width="44" height="12" rx="3" fill="#9CA3AF"/><rect x="36" y="52" width="28" height="18" rx="2" fill="#FEF3C7"/></svg>',
  'honey': '<svg viewBox="0 0 100 100"><path d="M34,44 L66,44 L72,80 L28,80 Z" fill="#F59E0B"/><rect x="36" y="32" width="28" height="12" rx="3" fill="#D97706"/><path d="M44,58 Q50,68 56,58" stroke="#FEF3C7" stroke-width="3" fill="none"/></svg>',
  'sugar': '<svg viewBox="0 0 100 100"><rect x="34" y="34" width="32" height="46" rx="4" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M40,46 L60,46 M40,58 L60,58" stroke="#93C5FD" stroke-width="3"/></svg>',
  'salt': '<svg viewBox="0 0 100 100"><path d="M36,42 L64,42 L70,80 L30,80 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><rect x="38" y="28" width="24" height="14" rx="3" fill="#9CA3AF"/><circle cx="46" cy="34" r="2" fill="#FFF"/><circle cx="54" cy="34" r="2" fill="#FFF"/></svg>',
  'chocolate': '<svg viewBox="0 0 100 100"><rect x="24" y="36" width="52" height="48" rx="3" fill="#78350F"/><path d="M40,36 L40,84 M58,36 L58,84 M24,52 L76,52 M24,68 L76,68" stroke="#451A03" stroke-width="2"/></svg>',
  'candy': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="18" fill="#EC4899"/><path d="M32,54 L16,40 L16,68 Z" fill="#FBCFE8"/><path d="M68,54 L84,40 L84,68 Z" fill="#FBCFE8"/></svg>',
  'ice cream': '<svg viewBox="0 0 100 100"><polygon points="36,52 64,52 50,86" fill="#D97706"/><circle cx="42" cy="44" r="12" fill="#FBCFE8"/><circle cx="58" cy="44" r="12" fill="#BAE6FD"/><circle cx="50" cy="32" r="10" fill="#FEF3C7"/></svg>',
  'cookie': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="30" fill="#D97706"/><circle cx="40" cy="46" r="4" fill="#78350F"/><circle cx="60" cy="52" r="4" fill="#78350F"/><circle cx="48" cy="66" r="4" fill="#78350F"/></svg>',
  'donut': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="30" fill="#D97706"/><path d="M20,54 A30,30 0 0 1 80,54 Q70,44 50,44 Q30,44 20,54" fill="#EC4899"/><circle cx="50" cy="54" r="10" fill="#FEF3C7"/></svg>',
  'tea': '<svg viewBox="0 0 100 100"><path d="M26,44 L70,44 L66,78 Q50,86 34,78 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M70,50 Q86,54 70,66" stroke="#D1D5DB" stroke-width="3" fill="none"/><path d="M34,52 L62,52 L60,74 L38,74 Z" fill="#B45309"/></svg>',
  'coffee': '<svg viewBox="0 0 100 100"><path d="M28,42 L72,42 L68,80 L32,80 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M32,50 L68,50 L66,76 L34,76 Z" fill="#78350F"/><path d="M44,32 Q48,24 44,18 M58,32 Q62,24 58,18" stroke="#D1D5DB" stroke-width="3" fill="none"/></svg>',
  'plum': '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="26" fill="#7E22CE"/><path d="M50,32 Q46,44 50,58" stroke="#581C87" stroke-width="2" fill="none"/><path d="M50,32 L54,20" stroke="#92400E" stroke-width="3"/></svg>',
  'pineapple': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="24" ry="28" fill="#FBBF24"/><path d="M32,44 L68,44 M30,58 L70,58 M32,72 L68,72 M50,36 L50,90" stroke="#D97706" stroke-width="2"/><path d="M50,34 L40,16 M50,34 L60,16 M50,34 L50,12" stroke="#22C55E" stroke-width="4" fill="none"/></svg>',
  'eggplant': '<svg viewBox="0 0 100 100"><path d="M62,32 Q80,52 66,74 Q50,90 34,74 Q24,58 44,40 Z" fill="#7E22CE"/><path d="M44,40 L38,28 M44,40 L56,30" stroke="#16A34A" stroke-width="4"/></svg>',
  'garlic': '<svg viewBox="0 0 100 100"><path d="M50,34 Q74,48 68,70 Q60,84 50,84 Q40,84 32,70 Q26,48 50,34" fill="#FDF4FF" stroke="#D1D5DB" stroke-width="2"/><path d="M50,34 L50,84 M40,40 Q38,66 44,82 M60,40 Q62,66 56,82" stroke="#E5E7EB" stroke-width="2"/><path d="M50,34 L50,20" stroke="#16A34A" stroke-width="4"/></svg>',
  'pumpkin': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="32" ry="24" fill="#F97316"/><path d="M50,38 L50,86 M34,42 Q30,62 34,82 M66,42 Q70,62 66,82" stroke="#C2410C" stroke-width="2"/><path d="M50,38 L50,26" stroke="#16A34A" stroke-width="5"/></svg>',
  'corn': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="16" ry="30" fill="#FDE047"/><path d="M42,34 L42,80 M50,30 L50,86 M58,34 L58,80" stroke="#EAB308" stroke-width="2"/><path d="M34,50 Q18,58 26,78 Q38,72 34,50 M66,50 Q82,58 74,78 Q62,72 66,50" fill="#22C55E"/></svg>',
  'peas': '<svg viewBox="0 0 100 100"><path d="M22,60 Q40,34 78,44" stroke="#16A34A" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="38" cy="50" r="5" fill="#4ADE80"/><circle cx="52" cy="44" r="5" fill="#4ADE80"/><circle cx="66" cy="44" r="5" fill="#4ADE80"/></svg>',
  'beans': '<svg viewBox="0 0 100 100"><ellipse cx="38" cy="46" rx="9" ry="14" transform="rotate(-25 38 46)" fill="#65A30D"/><ellipse cx="58" cy="56" rx="9" ry="14" transform="rotate(20 58 56)" fill="#4D7C0F"/><ellipse cx="44" cy="70" rx="9" ry="14" transform="rotate(-10 44 70)" fill="#65A30D"/></svg>',
  'cabbage': '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="28" fill="#A3E635"/><path d="M28,50 Q50,34 72,50 M32,66 Q50,80 68,66 M50,30 L50,86" stroke="#65A30D" stroke-width="2" fill="none"/></svg>',
  'lettuce': '<svg viewBox="0 0 100 100"><path d="M24,70 Q20,40 50,36 Q80,40 76,70 Z" fill="#4ADE80"/><path d="M34,70 Q34,48 50,44 M66,70 Q66,48 50,44" stroke="#16A34A" stroke-width="2" fill="none"/></svg>',
  'omelette': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="34" ry="18" fill="#FDE047"/><path d="M28,56 Q50,44 72,56" stroke="#EAB308" stroke-width="3" fill="none"/><ellipse cx="50" cy="76" rx="36" ry="6" fill="#9CA3AF"/></svg>',
  'pancakes': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="72" rx="32" ry="8" fill="#D97706"/><ellipse cx="50" cy="62" rx="30" ry="8" fill="#FBBF24"/><ellipse cx="50" cy="52" rx="28" ry="8" fill="#D97706"/><path d="M36,44 Q50,36 64,44" stroke="#B45309" stroke-width="5" fill="none"/></svg>',
  'porridge': '<svg viewBox="0 0 100 100"><path d="M20,52 L80,52 Q78,80 50,80 Q22,80 20,52" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="50" cy="52" rx="30" ry="8" fill="#FEF3C7"/><path d="M42,38 Q46,28 42,22 M58,38 Q62,28 58,22" stroke="#D1D5DB" stroke-width="3" fill="none"/></svg>',
  'noodles': '<svg viewBox="0 0 100 100"><path d="M20,54 L80,54 Q78,80 50,80 Q22,80 20,54" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M30,50 Q36,36 44,50 M48,50 Q54,36 62,50 M64,50 Q70,38 74,50" stroke="#FBBF24" stroke-width="4" fill="none"/></svg>',
  'curry': '<svg viewBox="0 0 100 100"><path d="M18,54 L82,54 Q80,80 50,80 Q20,80 18,54" fill="#F97316"/><ellipse cx="50" cy="54" rx="32" ry="8" fill="#FDBA74"/><circle cx="42" cy="52" r="4" fill="#DC2626"/><circle cx="58" cy="54" r="4" fill="#16A34A"/></svg>',
  'sushi': '<svg viewBox="0 0 100 100"><rect x="28" y="44" width="44" height="30" rx="4" fill="#FFF"/><rect x="28" y="52" width="44" height="14" fill="#1F2937"/><ellipse cx="50" cy="46" rx="14" ry="6" fill="#F97316"/></svg>',
  'smoothie': '<svg viewBox="0 0 100 100"><path d="M34,32 L66,32 L62,84 L38,84 Z" fill="#EC4899"/><rect x="32" y="26" width="36" height="8" rx="3" fill="#FBCFE8"/><path d="M58,26 L70,12" stroke="#D1D5DB" stroke-width="4"/></svg>',
  'lemonade': '<svg viewBox="0 0 100 100"><path d="M34,34 L66,34 L62,84 L38,84 Z" fill="#FDE047"/><rect x="32" y="28" width="36" height="8" rx="3" fill="#FEF08A"/><circle cx="66" cy="30" r="7" fill="#FBBF24"/><path d="M56,34 L64,18" stroke="#D1D5DB" stroke-width="3"/></svg>',
  'cocoa': '<svg viewBox="0 0 100 100"><path d="M28,44 L72,44 L68,82 L32,82 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M32,52 L68,52 L66,78 L34,78 Z" fill="#78350F"/><ellipse cx="50" cy="52" rx="18" ry="4" fill="#A16207"/></svg>',
  'milkshake': '<svg viewBox="0 0 100 100"><path d="M36,40 L64,40 L60,84 L40,84 Z" fill="#FBCFE8"/><ellipse cx="50" cy="38" rx="16" ry="8" fill="#FFF"/><circle cx="50" cy="28" r="5" fill="#DC2626"/><path d="M62,40 L74,20" stroke="#D1D5DB" stroke-width="3"/></svg>',
  'popcorn': '<svg viewBox="0 0 100 100"><circle cx="40" cy="34" r="8" fill="#FFF"/><circle cx="56" cy="32" r="8" fill="#FEF3C7"/><circle cx="48" cy="24" r="7" fill="#FFF"/><path d="M30,44 L70,44 L64,84 L36,84 Z" fill="#DC2626"/><path d="M40,44 L40,84 M52,44 L52,84 M64,44 L64,84" stroke="#FFF" stroke-width="3"/></svg>',
  'crisps': '<svg viewBox="0 0 100 100"><path d="M32,30 L68,30 L72,84 L28,84 Z" fill="#3B82F6"/><ellipse cx="44" cy="52" rx="12" ry="7" transform="rotate(-20 44 52)" fill="#FDE047"/><ellipse cx="58" cy="66" rx="12" ry="7" transform="rotate(15 58 66)" fill="#FBBF24"/></svg>',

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
      { id: 'c11', polish: 'szary (bryt.)', english: ['grey'], svgId: 'grey', category: 'colors' },
      { id: 'c12', polish: 'szary (amer.)', english: ['gray'], svgId: 'gray', category: 'colors' },
      { id: 'c13', polish: 'złoty', english: ['gold'], svgId: 'gold', category: 'colors' },
      { id: 'c14', polish: 'srebrny', english: ['silver'], svgId: 'silver', category: 'colors' },
      { id: 'c15', polish: 'beżowy', english: ['beige'], svgId: 'beige', category: 'colors' },
      { id: 'c16', polish: 'turkusowy', english: ['turquoise'], svgId: 'turquoise', category: 'colors' },
      { id: 'c17', polish: 'granatowy', english: ['navy'], svgId: 'navy', category: 'colors' },
      { id: 'c18', polish: 'jaskrawozielony', english: ['lime'], svgId: 'lime', category: 'colors' },
      { id: 'c19', polish: 'oliwkowy', english: ['olive'], svgId: 'olive', category: 'colors' },
      { id: 'c20', polish: 'bordowy', english: ['maroon'], svgId: 'maroon', category: 'colors' },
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
      { id: 'n6', polish: 'sześć', english: ['six'], svgId: 'six', category: 'numbers' },
      { id: 'n7', polish: 'siedem', english: ['seven'], svgId: 'seven', category: 'numbers' },
      { id: 'n8', polish: 'osiem', english: ['eight'], svgId: 'eight', category: 'numbers' },
      { id: 'n9', polish: 'dziewięć', english: ['nine'], svgId: 'nine', category: 'numbers' },
      { id: 'n10', polish: 'dziesięć', english: ['ten'], svgId: 'ten', category: 'numbers' },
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
      { id: 'a1', polish: 'pies', english: ['dog'], svgId: 'dog', category: 'animals', level: 'easy' },
      { id: 'a2', polish: 'kot', english: ['cat'], svgId: 'cat', category: 'animals', level: 'easy' },
      { id: 'a3', polish: 'ptak', english: ['bird'], svgId: 'bird', category: 'animals', level: 'easy' },
      { id: 'a4', polish: 'ryba', english: ['fish'], svgId: 'fish', category: 'animals', level: 'easy' },
      { id: 'a5', polish: 'królik', english: ['rabbit'], svgId: 'rabbit', category: 'animals', level: 'easy' },
      { id: 'a6', polish: 'koń', english: ['horse'], svgId: 'horse', category: 'animals', level: 'easy' },
      { id: 'a7', polish: 'krowa', english: ['cow'], svgId: 'cow', category: 'animals', level: 'easy' },
      { id: 'a8', polish: 'owca', english: ['sheep'], svgId: 'sheep', category: 'animals', level: 'medium' },
      { id: 'a9', polish: 'świnia', english: ['pig'], svgId: 'pig', category: 'animals', level: 'easy' },
      { id: 'a10', polish: 'kaczka', english: ['duck'], svgId: 'duck', category: 'animals', level: 'medium' },
      { id: 'a11', polish: 'mysz', english: ['mouse'], svgId: 'mouse', category: 'animals', level: 'easy' },
      { id: 'a12', polish: 'wiewiórka', english: ['squirrel'], svgId: 'squirrel', category: 'animals', level: 'hard' },
      { id: 'a13', polish: 'lis', english: ['fox'], svgId: 'fox', category: 'animals', level: 'medium' },
      { id: 'a14', polish: 'sarna', english: ['deer'], svgId: 'deer', category: 'animals', level: 'hard' },
      { id: 'a15', polish: 'wilk', english: ['wolf'], svgId: 'wolf', category: 'animals', level: 'medium' },
      { id: 'a16', polish: 'niedźwiedź', english: ['bear'], svgId: 'bear', category: 'animals', level: 'medium' },
      { id: 'a17', polish: 'lew', english: ['lion'], svgId: 'lion', category: 'animals', level: 'easy' },
      { id: 'a18', polish: 'tygrys', english: ['tiger'], svgId: 'tiger', category: 'animals', level: 'medium' },
      { id: 'a19', polish: 'słoń', english: ['elephant'], svgId: 'elephant', category: 'animals', level: 'easy' },
      { id: 'a20', polish: 'małpa', english: ['monkey'], svgId: 'monkey', category: 'animals', level: 'medium' },
      { id: 'a21', polish: 'sowa', english: ['owl'], svgId: 'owl', category: 'animals', level: 'hard' },
      { id: 'a22', polish: 'żaba', english: ['frog'], svgId: 'frog', category: 'animals', level: 'medium' },
      { id: 'a23', polish: 'żółw', english: ['turtle'], svgId: 'turtle', category: 'animals', level: 'hard' },
      { id: 'a24', polish: 'wąż', english: ['snake'], svgId: 'snake', category: 'animals', level: 'medium' },
      { id: 'a25', polish: 'pszczoła', english: ['bee'], svgId: 'bee', category: 'animals', level: 'easy' },

      // --- Zwierzęta zaawansowane / advanced animals ---------------------
      { id: 'a26', polish: 'pingwin', english: ['penguin'], svgId: 'penguin', category: 'animals', level: 'medium' },
      { id: 'a27', polish: 'kangur', english: ['kangaroo'], svgId: 'kangaroo', category: 'animals', level: 'hard' },
      { id: 'a28', polish: 'żyrafa', english: ['giraffe'], svgId: 'giraffe', category: 'animals', level: 'medium' },
      { id: 'a29', polish: 'zebra', english: ['zebra'], svgId: 'zebra', category: 'animals', level: 'hard' },
      { id: 'a30', polish: 'wielbłąd', english: ['camel'], svgId: 'camel', category: 'animals', level: 'hard' },
      { id: 'a31', polish: 'krokodyl', english: ['crocodile'], svgId: 'crocodile', category: 'animals', level: 'medium' },
      { id: 'a32', polish: 'papuga', english: ['parrot'], svgId: 'parrot', category: 'animals', level: 'hard' },
      { id: 'a33', polish: 'ślimak', english: ['snail'], svgId: 'snail', category: 'animals', level: 'hard' },
      { id: 'a34', polish: 'pająk', english: ['spider'], svgId: 'spider', category: 'animals', level: 'easy' },
      { id: 'a35', polish: 'krab', english: ['crab'], svgId: 'crab', category: 'animals', level: 'hard' },
      { id: 'a36', polish: 'jeż', english: ['hedgehog'], svgId: 'hedgehog', category: 'animals', level: 'hard' },
      { id: 'a37', polish: 'nietoperz', english: ['bat'], svgId: 'bat', category: 'animals', level: 'hard' },
      { id: 'a38', polish: 'wieloryb', english: ['whale'], svgId: 'whale', category: 'animals', level: 'medium' },
      { id: 'a39', polish: 'delfin', english: ['dolphin'], svgId: 'dolphin', category: 'animals', level: 'medium' },
      { id: 'a40', polish: 'ośmiornica', english: ['octopus'], svgId: 'octopus', category: 'animals', level: 'hard' },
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
      { id: 'f1', polish: 'jabłko', english: ['apple'], svgId: 'apple', category: 'food', level: 'easy' },
      { id: 'f2', polish: 'chleb', english: ['bread'], svgId: 'bread', category: 'food', level: 'easy' },
      { id: 'f3', polish: 'mleko', english: ['milk'], svgId: 'milk', category: 'food', level: 'easy' },
      { id: 'f4', polish: 'jajko', english: ['egg'], svgId: 'egg', category: 'food', level: 'easy' },
      { id: 'f5', polish: 'ser', english: ['cheese'], svgId: 'cheese', category: 'food', level: 'medium' },
      { id: 'f6', polish: 'woda', english: ['water'], svgId: 'water', category: 'food', level: 'easy' },
      { id: 'f7', polish: 'sok', english: ['juice'], svgId: 'juice', category: 'food', level: 'easy' },
      { id: 'f8', polish: 'banan', english: ['banana'], svgId: 'banana', category: 'food', level: 'easy' },
      { id: 'f9', polish: 'ciasto', english: ['cake'], svgId: 'cake', category: 'food', level: 'medium' },

      // --- Owoce / fruit -------------------------------------------------
      { id: 'f10', polish: 'truskawka', english: ['strawberry'], svgId: 'strawberry', category: 'food', level: 'medium' },
      { id: 'f11', polish: 'winogrono', english: ['grapes'], svgId: 'grapes', category: 'food', level: 'hard' },
      { id: 'f12', polish: 'cytryna', english: ['lemon'], svgId: 'lemon', category: 'food', level: 'medium' },
      { id: 'f13', polish: 'arbuz', english: ['watermelon'], svgId: 'watermelon', category: 'food', level: 'hard' },
      { id: 'f14', polish: 'wiśnia', english: ['cherry'], svgId: 'cherry', category: 'food', level: 'hard' },
      { id: 'f15', polish: 'gruszka', english: ['pear'], svgId: 'pear', category: 'food', level: 'medium' },

      // --- Warzywa / vegetables ------------------------------------------
      { id: 'f16', polish: 'marchewka', english: ['carrot'], svgId: 'carrot', category: 'food', level: 'easy' },
      { id: 'f17', polish: 'pomidor', english: ['tomato'], svgId: 'tomato', category: 'food', level: 'medium' },
      { id: 'f18', polish: 'ogórek', english: ['cucumber'], svgId: 'cucumber', category: 'food', level: 'hard' },
      { id: 'f19', polish: 'ziemniak', english: ['potato'], svgId: 'potato', category: 'food', level: 'easy' },
      { id: 'f20', polish: 'cebula', english: ['onion'], svgId: 'onion', category: 'food', level: 'medium' },
      { id: 'f21', polish: 'papryka', english: ['pepper'], svgId: 'pepper', category: 'food', level: 'hard' },
      { id: 'f22', polish: 'grzyb', english: ['mushroom'], svgId: 'mushroom', category: 'food', level: 'medium' },
      { id: 'f23', polish: 'brokuł', english: ['broccoli'], svgId: 'broccoli', category: 'food', level: 'hard' },

      // --- Dania / meals -------------------------------------------------
      { id: 'f24', polish: 'ryż', english: ['rice'], svgId: 'rice', category: 'food', level: 'easy' },
      { id: 'f25', polish: 'makaron', english: ['pasta'], svgId: 'pasta', category: 'food', level: 'medium' },
      { id: 'f26', polish: 'pizza', english: ['pizza'], svgId: 'pizza', category: 'food', level: 'easy' },
      { id: 'f27', polish: 'zupa', english: ['soup'], svgId: 'soup', category: 'food', level: 'medium' },
      { id: 'f28', polish: 'sałatka', english: ['salad'], svgId: 'salad', category: 'food', level: 'medium' },
      { id: 'f29', polish: 'kanapka', english: ['sandwich'], svgId: 'sandwich', category: 'food', level: 'hard' },
      { id: 'f30', polish: 'hamburger', english: ['burger'], svgId: 'burger', category: 'food', level: 'easy' },
      { id: 'f31', polish: 'frytki', english: ['fries'], svgId: 'fries', category: 'food', level: 'medium' },

      // --- Mięso / meat --------------------------------------------------
      { id: 'f32', polish: 'mięso', english: ['meat'], svgId: 'meat', category: 'food', level: 'easy' },
      { id: 'f33', polish: 'kurczak', english: ['chicken'], svgId: 'chicken', category: 'food', level: 'medium' },
      { id: 'f34', polish: 'szynka', english: ['ham'], svgId: 'ham', category: 'food', level: 'hard' },
      { id: 'f35', polish: 'kiełbasa', english: ['sausage'], svgId: 'sausage', category: 'food', level: 'hard' },
      { id: 'f36', polish: 'stek', english: ['steak'], svgId: 'steak', category: 'food', level: 'hard' },

      // --- Przekąski i napoje / snacks & drinks --------------------------
      { id: 'f37', polish: 'masło', english: ['butter'], svgId: 'butter', category: 'food', level: 'medium' },
      { id: 'f38', polish: 'dżem', english: ['jam'], svgId: 'jam', category: 'food', level: 'hard' },
      { id: 'f39', polish: 'miód', english: ['honey'], svgId: 'honey', category: 'food', level: 'medium' },
      { id: 'f40', polish: 'cukier', english: ['sugar'], svgId: 'sugar', category: 'food', level: 'easy' },
      { id: 'f41', polish: 'sól', english: ['salt'], svgId: 'salt', category: 'food', level: 'easy' },
      { id: 'f42', polish: 'czekolada', english: ['chocolate'], svgId: 'chocolate', category: 'food', level: 'medium' },
      { id: 'f43', polish: 'cukierek', english: ['candy'], svgId: 'candy', category: 'food', level: 'easy' },
      { id: 'f44', polish: 'lody', english: ['ice cream'], svgId: 'ice cream', category: 'food', level: 'medium' },
      { id: 'f45', polish: 'ciasteczko', english: ['cookie'], svgId: 'cookie', category: 'food', level: 'hard' },
      { id: 'f46', polish: 'pączek', english: ['donut'], svgId: 'donut', category: 'food', level: 'hard' },
      { id: 'f47', polish: 'herbata', english: ['tea'], svgId: 'tea', category: 'food', level: 'easy' },
      { id: 'f48', polish: 'kawa', english: ['coffee'], svgId: 'coffee', category: 'food', level: 'easy' },

      // --- Owoce (dodatkowe) / more fruit --------------------------------
      { id: 'f49', polish: 'śliwka', english: ['plum'], svgId: 'plum', category: 'food', level: 'hard' },
      { id: 'f50', polish: 'ananas', english: ['pineapple'], svgId: 'pineapple', category: 'food', level: 'medium' },

      // --- Warzywa zaawansowane / advanced vegetables --------------------
      { id: 'f51', polish: 'bakłażan', english: ['eggplant'], svgId: 'eggplant', category: 'food', level: 'hard' },
      { id: 'f52', polish: 'czosnek', english: ['garlic'], svgId: 'garlic', category: 'food', level: 'hard' },
      { id: 'f53', polish: 'dynia', english: ['pumpkin'], svgId: 'pumpkin', category: 'food', level: 'medium' },
      { id: 'f54', polish: 'kukurydza', english: ['corn'], svgId: 'corn', category: 'food', level: 'hard' },
      { id: 'f55', polish: 'groch', english: ['peas'], svgId: 'peas', category: 'food', level: 'hard' },
      { id: 'f56', polish: 'fasola', english: ['beans'], svgId: 'beans', category: 'food', level: 'hard' },
      { id: 'f57', polish: 'kapusta', english: ['cabbage'], svgId: 'cabbage', category: 'food', level: 'hard' },
      { id: 'f58', polish: 'sałata', english: ['lettuce'], svgId: 'lettuce', category: 'food', level: 'hard' },

      // --- Dania zaawansowane / advanced meals ---------------------------
      { id: 'f59', polish: 'omlet', english: ['omelette'], svgId: 'omelette', category: 'food', level: 'medium' },
      { id: 'f60', polish: 'naleśniki', english: ['pancakes'], svgId: 'pancakes', category: 'food', level: 'hard' },
      { id: 'f61', polish: 'kasza', english: ['porridge'], svgId: 'porridge', category: 'food', level: 'hard' },
      { id: 'f62', polish: 'makaron chiński', english: ['noodles'], svgId: 'noodles', category: 'food', level: 'medium' },
      { id: 'f63', polish: 'curry', english: ['curry'], svgId: 'curry', category: 'food', level: 'hard' },
      { id: 'f64', polish: 'sushi', english: ['sushi'], svgId: 'sushi', category: 'food', level: 'medium' },

      // --- Napoje i przekąski zaawansowane / advanced drinks & snacks ----
      { id: 'f65', polish: 'koktajl', english: ['smoothie'], svgId: 'smoothie', category: 'food', level: 'hard' },
      { id: 'f66', polish: 'limonada', english: ['lemonade'], svgId: 'lemonade', category: 'food', level: 'medium' },
      { id: 'f67', polish: 'kakao', english: ['cocoa'], svgId: 'cocoa', category: 'food', level: 'hard' },
      { id: 'f68', polish: 'koktajl mleczny', english: ['milkshake'], svgId: 'milkshake', category: 'food', level: 'medium' },
      { id: 'f69', polish: 'popcorn', english: ['popcorn'], svgId: 'popcorn', category: 'food', level: 'hard' },
      { id: 'f70', polish: 'czipsy', english: ['crisps'], svgId: 'crisps', category: 'food', level: 'medium' },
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