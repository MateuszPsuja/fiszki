import type { Subject, VocabularyWord } from '../models/subject.model';

// SVG illustrations for vocabulary words - simple, kid-friendly inline SVGs.
// Every word in SUBJECTS below has a matching entry here, so no question ever
// falls back to the generic placeholder. Add new words => add an illustration.
const WORD_SVGS: Record<string, string> = {
  // --- Kolory / colors -------------------------------------------------
  'red': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-red" cx="35%" cy="35%"><stop offset="0%" stop-color="#FCA5A5"/><stop offset="100%" stop-color="#DC2626"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-red)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FEE2E2" opacity="0.6"/></svg>',
  'blue': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-blue" cx="35%" cy="35%"><stop offset="0%" stop-color="#93C5FD"/><stop offset="100%" stop-color="#2563EB"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-blue)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#DBEAFE" opacity="0.6"/></svg>',
  'green': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-green" cx="35%" cy="35%"><stop offset="0%" stop-color="#86EFAC"/><stop offset="100%" stop-color="#16A34A"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-green)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#DCFCE7" opacity="0.6"/></svg>',
  'yellow': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-yellow" cx="35%" cy="35%"><stop offset="0%" stop-color="#FDE047"/><stop offset="100%" stop-color="#CA8A04"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-yellow)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FEF9C3" opacity="0.6"/></svg>',
  'orange': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-orange" cx="35%" cy="35%"><stop offset="0%" stop-color="#FDBA74"/><stop offset="100%" stop-color="#EA580C"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-orange)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FFEDD5" opacity="0.6"/></svg>',
  'purple': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-purple" cx="35%" cy="35%"><stop offset="0%" stop-color="#C4B5FD"/><stop offset="100%" stop-color="#7C3AED"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-purple)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#EDE9FE" opacity="0.6"/></svg>',
  'pink': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-pink" cx="35%" cy="35%"><stop offset="0%" stop-color="#FBCFE8"/><stop offset="100%" stop-color="#DB2777"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-pink)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FCE7F3" opacity="0.6"/></svg>',
  'brown': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-brown" cx="35%" cy="35%"><stop offset="0%" stop-color="#D97706"/><stop offset="100%" stop-color="#78350F"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-brown)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FEF3C7" opacity="0.6"/></svg>',
  'black': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-black" cx="35%" cy="35%"><stop offset="0%" stop-color="#4B5563"/><stop offset="100%" stop-color="#111827"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-black)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#6B7280" opacity="0.4"/></svg>',
  'white': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-white" cx="35%" cy="35%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E5E7EB"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-white)" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#F9FAFB" opacity="0.8"/></svg>',
  'grey': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-grey" cx="35%" cy="35%"><stop offset="0%" stop-color="#9CA3AF"/><stop offset="100%" stop-color="#4B5563"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-grey)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#D1D5DB" opacity="0.6"/></svg>',
  'gray': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-gray" cx="35%" cy="35%"><stop offset="0%" stop-color="#D1D5DB"/><stop offset="100%" stop-color="#6B7280"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-gray)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#E5E7EB" opacity="0.6"/></svg>',
  'gold': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-gold" cx="35%" cy="35%"><stop offset="0%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#B45309"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-gold)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FEF3C7" opacity="0.6"/></svg>',
  'silver': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-silver" cx="35%" cy="35%"><stop offset="0%" stop-color="#E5E7EB"/><stop offset="100%" stop-color="#9CA3AF"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-silver)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#F3F4F6" opacity="0.6"/></svg>',
  'beige': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-beige" cx="35%" cy="35%"><stop offset="0%" stop-color="#FEF3C7"/><stop offset="100%" stop-color="#D6BC92"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-beige)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FFFBEB" opacity="0.6"/></svg>',
  'turquoise': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-turquoise" cx="35%" cy="35%"><stop offset="0%" stop-color="#99F6E4"/><stop offset="100%" stop-color="#0D9488"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-turquoise)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#CCFBF1" opacity="0.6"/></svg>',
  'navy': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-navy" cx="35%" cy="35%"><stop offset="0%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#1E3A8A"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-navy)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#93C5FD" opacity="0.6"/></svg>',
  'lime': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-lime" cx="35%" cy="35%"><stop offset="0%" stop-color="#BEF264"/><stop offset="100%" stop-color="#65A30D"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-lime)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#ECFCCB" opacity="0.6"/></svg>',
  'olive': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-olive" cx="35%" cy="35%"><stop offset="0%" stop-color="#A3E635"/><stop offset="100%" stop-color="#4D7C0F"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-olive)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#D9F99D" opacity="0.6"/></svg>',
  'maroon': '<svg viewBox="0 0 100 100"><defs><radialGradient id="rg-maroon" cx="35%" cy="35%"><stop offset="0%" stop-color="#F87171"/><stop offset="100%" stop-color="#991B1B"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="url(#rg-maroon)"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="#FECACA" opacity="0.6"/></svg>',

  // --- Liczby / numbers ------------------------------------------------
  'one': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">1</text></svg>',
  'two': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">2</text></svg>',
  'three': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">3</text></svg>',
  'four': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">4</text></svg>',
  'five': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">5</text></svg>',
  'six': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">6</text></svg>',
  'seven': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">7</text></svg>',
  'eight': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">8</text></svg>',
  'nine': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="48" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">9</text></svg>',
  'ten': '<svg viewBox="0 0 100 100"><rect x="15" y="15" width="70" height="70" rx="12" fill="#DBEAFE"/><text x="50" y="68" font-size="42" text-anchor="middle" fill="#1D4ED8" font-weight="bold" font-family="Arial, sans-serif">10</text></svg>',

  // --- Zwierzeta / animals ---------------------------------------------
  'dog': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="68" rx="28" ry="20" fill="#D97706"/><circle cx="50" cy="42" r="22" fill="#F59E0B"/><ellipse cx="32" cy="32" rx="8" ry="14" fill="#D97706" transform="rotate(-15 32 32)"/><ellipse cx="68" cy="32" rx="8" ry="14" fill="#D97706" transform="rotate(15 68 32)"/><circle cx="42" cy="40" r="5" fill="#FFF"/><circle cx="58" cy="40" r="5" fill="#FFF"/><circle cx="42" cy="40" r="2.5" fill="#1F2937"/><circle cx="58" cy="40" r="2.5" fill="#1F2937"/><ellipse cx="50" cy="50" rx="6" ry="4" fill="#1F2937"/><path d="M44,54 Q50,58 56,54" stroke="#1F2937" stroke-width="2" fill="none"/></svg>',
  'cat': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="65" rx="24" ry="22" fill="#6B7280"/><circle cx="50" cy="42" r="20" fill="#9CA3AF"/><polygon points="34,28 38,14 44,28" fill="#6B7280"/><polygon points="66,28 62,14 56,28" fill="#6B7280"/><circle cx="42" cy="40" r="5" fill="#FDE047"/><circle cx="58" cy="40" r="5" fill="#FDE047"/><ellipse cx="42" cy="40" rx="1.5" ry="3" fill="#1F2937"/><ellipse cx="58" cy="40" rx="1.5" ry="3" fill="#1F2937"/><path d="M46,48 L50,52 L54,48" stroke="#EC4899" stroke-width="2" fill="none"/><path d="M30,50 L20,48 M30,54 L18,56 M70,50 L80,48 M70,54 L82,56" stroke="#9CA3AF" stroke-width="1.5"/></svg>',
  'bird': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="22" ry="18" fill="#3B82F6"/><circle cx="50" cy="40" r="16" fill="#60A5FA"/><path d="M66,40 Q78,38 82,44 Q78,48 66,46 Z" fill="#F97316"/><circle cx="44" cy="38" r="4" fill="#FFF"/><circle cx="44" cy="38" r="2" fill="#1F2937"/><path d="M30,58 Q20,50 24,40 M70,58 Q80,50 76,40" stroke="#2563EB" stroke-width="3" fill="none"/><path d="M44,72 L44,82 M56,72 L56,82" stroke="#F97316" stroke-width="3"/></svg>',
  'fish': '<svg viewBox="0 0 100 100"><ellipse cx="45" cy="50" rx="28" ry="16" fill="#F97316"/><path d="M73,50 L90,38 L90,62 Z" fill="#FB923C"/><circle cx="32" cy="46" r="4" fill="#FFF"/><circle cx="32" cy="46" r="2" fill="#1F2937"/><path d="M50,42 Q55,38 60,42 M50,58 Q55,62 60,58" stroke="#EA580C" stroke-width="2" fill="none"/><ellipse cx="45" cy="50" rx="18" ry="10" fill="#FDBA74" opacity="0.3"/></svg>',
  'rabbit': '<svg viewBox="0 0 100 100"><ellipse cx="38" cy="26" rx="7" ry="20" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="62" cy="26" rx="7" ry="20" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="50" cy="62" r="24" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="42" cy="57" r="4" fill="#1F2937"/><circle cx="58" cy="57" r="4" fill="#1F2937"/><ellipse cx="50" cy="68" rx="5" ry="3.5" fill="#EC4899"/><path d="M44,72 Q50,76 56,72" stroke="#D1D5DB" stroke-width="1.5" fill="none"/></svg>',
  'horse': '<svg viewBox="0 0 100 100"><path d="M35,82 L35,58 Q35,42 50,38 L60,26 L72,30 L68,42 Q68,54 58,58 L58,82" fill="#92400E"/><path d="M60,26 L64,18 L68,26 Z" fill="#78350F"/><circle cx="64" cy="32" r="3" fill="#1F2937"/><path d="M35,58 Q28,52 30,44" stroke="#78350F" stroke-width="3" fill="none"/></svg>',
  'cow': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="30" ry="22" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="38" cy="54" r="6" fill="#1F2937"/><circle cx="62" cy="68" r="5" fill="#1F2937"/><ellipse cx="50" cy="36" rx="16" ry="11" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><circle cx="44" cy="34" r="3" fill="#1F2937"/><circle cx="56" cy="34" r="3" fill="#1F2937"/><path d="M38,28 L34,20 M62,28 L66,20" stroke="#D1D5DB" stroke-width="3"/></svg>',
  'sheep': '<svg viewBox="0 0 100 100"><circle cx="42" cy="58" r="16" fill="#FFF"/><circle cx="58" cy="58" r="16" fill="#FFF"/><circle cx="50" cy="46" r="14" fill="#FFF"/><circle cx="70" cy="42" r="8" fill="#374151"/><circle cx="68" cy="40" r="2.5" fill="#FFF"/><path d="M42,70 L42,78 M58,70 L58,78" stroke="#374151" stroke-width="3"/></svg>',
  'pig': '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="28" fill="#F9A8D4"/><polygon points="32,34 38,46 26,46" fill="#F9A8D4"/><polygon points="68,34 74,46 62,46" fill="#F9A8D4"/><ellipse cx="50" cy="64" rx="11" ry="8" fill="#EC4899"/><circle cx="46" cy="64" r="2.5" fill="#9D174D"/><circle cx="54" cy="64" r="2.5" fill="#9D174D"/><circle cx="40" cy="48" r="3.5" fill="#1F2937"/><circle cx="60" cy="48" r="3.5" fill="#1F2937"/></svg>',
  'duck': '<svg viewBox="0 0 100 100"><ellipse cx="48" cy="62" rx="26" ry="17" fill="#FBBF24"/><circle cx="66" cy="42" r="13" fill="#FDE047"/><path d="M78,42 L92,45 L78,50 Z" fill="#F97316"/><circle cx="68" cy="38" r="3" fill="#1F2937"/><path d="M30,62 Q24,58 26,52 M66,74 L66,82 M54,74 L54,82" stroke="#EAB308" stroke-width="2.5"/></svg>',
  'mouse': '<svg viewBox="0 0 100 100"><circle cx="34" cy="42" r="11" fill="#D1D5DB"/><circle cx="66" cy="42" r="11" fill="#D1D5DB"/><ellipse cx="50" cy="62" rx="20" ry="18" fill="#E5E7EB"/><circle cx="43" cy="58" r="3.5" fill="#1F2937"/><circle cx="57" cy="58" r="3.5" fill="#1F2937"/><ellipse cx="50" cy="68" rx="4" ry="3" fill="#EC4899"/><path d="M34,42 Q28,36 32,30 M66,42 Q72,36 68,30" stroke="#D1D5DB" stroke-width="2"/></svg>',
  'squirrel': '<svg viewBox="0 0 100 100"><path d="M68,68 Q88,58 82,34 Q76,22 66,28" fill="#B45309"/><ellipse cx="46" cy="62" rx="16" ry="18" fill="#D97706"/><circle cx="46" cy="40" r="13" fill="#F59E0B"/><polygon points="38,28 42,16 48,28" fill="#B45309"/><circle cx="42" cy="38" r="3" fill="#1F2937"/><ellipse cx="50" cy="50" rx="6" ry="4" fill="#FDE047"/></svg>',
  'fox': '<svg viewBox="0 0 100 100"><polygon points="30,34 34,18 44,32" fill="#EA580C"/><polygon points="70,34 66,18 56,32" fill="#EA580C"/><ellipse cx="50" cy="56" rx="24" ry="22" fill="#F97316"/><path d="M50,70 L40,60 Q50,55 60,60 Z" fill="#FFF"/><circle cx="42" cy="48" r="3.5" fill="#1F2937"/><circle cx="58" cy="48" r="3.5" fill="#1F2937"/><path d="M46,54 L50,58 L54,54" stroke="#1F2937" stroke-width="2"/></svg>',
  'deer': '<svg viewBox="0 0 100 100"><path d="M38,32 L32,16 M38,32 L26,24 M62,32 L68,16 M62,32 L74,24" stroke="#92400E" stroke-width="3.5" fill="none"/><ellipse cx="50" cy="60" rx="20" ry="22" fill="#B45309"/><circle cx="42" cy="54" r="3.5" fill="#1F2937"/><circle cx="58" cy="54" r="3.5" fill="#1F2937"/><ellipse cx="50" cy="68" rx="5" ry="4" fill="#1F2937"/></svg>',
  'wolf': '<svg viewBox="0 0 100 100"><polygon points="32,32 36,16 46,30" fill="#6B7280"/><polygon points="68,32 64,16 54,30" fill="#6B7280"/><ellipse cx="50" cy="56" rx="24" ry="22" fill="#9CA3AF"/><path d="M50,72 L42,60 Q50,55 58,60 Z" fill="#E5E7EB"/><circle cx="42" cy="48" r="3.5" fill="#1F2937"/><circle cx="58" cy="48" r="3.5" fill="#1F2937"/></svg>',
  'bear': '<svg viewBox="0 0 100 100"><circle cx="34" cy="36" r="10" fill="#92400E"/><circle cx="66" cy="36" r="10" fill="#92400E"/><circle cx="50" cy="58" r="26" fill="#B45309"/><ellipse cx="50" cy="66" rx="11" ry="8" fill="#FBBF24"/><circle cx="42" cy="50" r="3.5" fill="#1F2937"/><circle cx="58" cy="50" r="3.5" fill="#1F2937"/></svg>',
  'lion': '<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="32" fill="#D97706"/><circle cx="50" cy="52" r="22" fill="#FBBF24"/><circle cx="42" cy="46" r="3.5" fill="#1F2937"/><circle cx="58" cy="46" r="3.5" fill="#1F2937"/><ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#92400E"/></svg>',
  'tiger': '<svg viewBox="0 0 100 100"><circle cx="50" cy="52" r="28" fill="#F97316"/><path d="M34,38 L44,42 M66,38 L56,42 M32,58 L42,58 M68,58 L58,58" stroke="#1F2937" stroke-width="3.5"/><circle cx="42" cy="48" r="3.5" fill="#FFF"/><circle cx="58" cy="48" r="3.5" fill="#FFF"/><ellipse cx="50" cy="60" rx="5" ry="3.5" fill="#1F2937"/></svg>',
  'elephant': '<svg viewBox="0 0 100 100"><circle cx="30" cy="48" r="14" fill="#9CA3AF"/><circle cx="70" cy="48" r="14" fill="#9CA3AF"/><ellipse cx="50" cy="52" rx="22" ry="20" fill="#D1D5DB"/><path d="M50,66 Q50,82 64,80" stroke="#D1D5DB" stroke-width="8" fill="none"/><circle cx="43" cy="46" r="3.5" fill="#1F2937"/><circle cx="57" cy="46" r="3.5" fill="#1F2937"/></svg>',
  'monkey': '<svg viewBox="0 0 100 100"><circle cx="30" cy="48" r="9" fill="#92400E"/><circle cx="70" cy="48" r="9" fill="#92400E"/><circle cx="50" cy="50" r="24" fill="#B45309"/><ellipse cx="50" cy="56" rx="14" ry="12" fill="#FBBF24"/><circle cx="43" cy="44" r="3.5" fill="#1F2937"/><circle cx="57" cy="44" r="3.5" fill="#1F2937"/></svg>',
  'owl': '<svg viewBox="0 0 100 100"><polygon points="34,28 40,38 28,38" fill="#92400E"/><polygon points="66,28 60,38 72,38" fill="#92400E"/><ellipse cx="50" cy="56" rx="24" ry="26" fill="#B45309"/><circle cx="41" cy="48" r="8" fill="#FFF"/><circle cx="59" cy="48" r="8" fill="#FFF"/><circle cx="41" cy="48" r="3.5" fill="#1F2937"/><circle cx="59" cy="48" r="3.5" fill="#1F2937"/><polygon points="50,56 46,62 54,62" fill="#F97316"/></svg>',
  'frog': '<svg viewBox="0 0 100 100"><circle cx="36" cy="40" r="10" fill="#22C55E"/><circle cx="64" cy="40" r="10" fill="#22C55E"/><ellipse cx="50" cy="60" rx="28" ry="20" fill="#4ADE80"/><circle cx="36" cy="38" r="4" fill="#FFF"/><circle cx="64" cy="38" r="4" fill="#FFF"/><circle cx="36" cy="38" r="1.8" fill="#1F2937"/><circle cx="64" cy="38" r="1.8" fill="#1F2937"/><path d="M40,66 Q50,72 60,66" stroke="#166534" stroke-width="2.5" fill="none"/></svg>',
  'turtle': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="28" ry="18" fill="#166534"/><path d="M30,52 Q50,36 70,52" fill="#22C55E"/><circle cx="78" cy="52" r="8" fill="#4ADE80"/><circle cx="80" cy="49" r="2.5" fill="#1F2937"/><rect x="36" y="72" width="7" height="9" rx="3" fill="#4ADE80"/><rect x="58" y="72" width="7" height="9" rx="3" fill="#4ADE80"/></svg>',
  'snake': '<svg viewBox="0 0 100 100"><path d="M22,78 Q50,78 50,60 Q50,42 72,42" stroke="#22C55E" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="76" cy="40" r="9" fill="#4ADE80"/><circle cx="79" cy="37" r="2.5" fill="#1F2937"/></svg>',
  'bee': '<svg viewBox="0 0 100 100"><ellipse cx="52" cy="60" rx="22" ry="16" fill="#FBBF24"/><path d="M42,46 Q32,28 46,36 M62,46 Q72,28 58,36" stroke="#93C5FD" stroke-width="3.5" fill="none"/><rect x="46" y="48" width="5" height="26" fill="#1F2937"/><rect x="58" y="48" width="5" height="26" fill="#1F2937"/></svg>',
  'penguin': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="22" ry="28" fill="#1F2937"/><ellipse cx="50" cy="62" rx="14" ry="20" fill="#FFF"/><circle cx="43" cy="42" r="3.5" fill="#FFF"/><circle cx="57" cy="42" r="3.5" fill="#FFF"/><circle cx="43" cy="42" r="1.8" fill="#1F2937"/><circle cx="57" cy="42" r="1.8" fill="#1F2937"/><polygon points="50,48 45,53 55,53" fill="#F97316"/></svg>',
  'kangaroo': '<svg viewBox="0 0 100 100"><ellipse cx="52" cy="66" rx="16" ry="18" fill="#B45309"/><circle cx="46" cy="36" r="12" fill="#D97706"/><polygon points="40,24 44,12 50,24" fill="#B45309"/><path d="M66,72 Q82,78 78,58" stroke="#B45309" stroke-width="6" fill="none"/><circle cx="42" cy="34" r="3" fill="#1F2937"/></svg>',
  'giraffe': '<svg viewBox="0 0 100 100"><path d="M56,86 L56,42 Q56,28 66,26" stroke="#FBBF24" stroke-width="11" fill="none"/><circle cx="70" cy="26" r="10" fill="#FDE047"/><path d="M64,16 L62,8 M76,16 L78,8" stroke="#92400E" stroke-width="3"/><circle cx="58" cy="48" r="3.5" fill="#B45309"/><circle cx="62" cy="60" r="3.5" fill="#B45309"/><circle cx="72" cy="24" r="2.5" fill="#1F2937"/></svg>',
  'zebra': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="30" ry="20" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M36,42 L36,74 M46,38 L46,78 M58,38 L58,78 M68,42 L68,74" stroke="#1F2937" stroke-width="3.5"/><circle cx="74" cy="44" r="3" fill="#FFF"/></svg>',
  'camel': '<svg viewBox="0 0 100 100"><path d="M30,72 L30,56 Q38,42 50,56 Q62,42 70,56 L70,72" fill="#D97706"/><path d="M70,56 Q82,52 80,36" stroke="#D97706" stroke-width="7" fill="none"/><circle cx="82" cy="32" r="7" fill="#B45309"/><circle cx="84" cy="30" r="2.5" fill="#1F2937"/></svg>',
  'crocodile': '<svg viewBox="0 0 100 100"><rect x="16" y="52" width="62" height="16" rx="8" fill="#16A34A"/><path d="M78,52 L90,57 L78,68 Z" fill="#15803D"/><path d="M24,52 L29,45 M34,52 L39,45 M44,52 L49,45 M54,52 L59,45" stroke="#166534" stroke-width="3.5"/><circle cx="74" cy="48" r="3.5" fill="#FFF"/><circle cx="74" cy="48" r="1.8" fill="#1F2937"/></svg>',
  'parrot': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="18" ry="24" fill="#22C55E"/><circle cx="50" cy="36" r="13" fill="#EF4444"/><path d="M50,36 Q62,38 57,46 Z" fill="#F97316"/><circle cx="46" cy="34" r="3" fill="#FFF"/><circle cx="46" cy="34" r="1.6" fill="#1F2937"/><path d="M50,82 L45,90 M50,82 L55,90" stroke="#3B82F6" stroke-width="3.5"/></svg>',
  'snail': '<svg viewBox="0 0 100 100"><circle cx="56" cy="54" r="18" fill="#D97706"/><path d="M56,54 Q56,43 66,45 Q73,48 68,57 Q62,62 56,54" stroke="#92400E" stroke-width="2.5" fill="none"/><ellipse cx="32" cy="68" rx="14" ry="7" fill="#A3E635"/><path d="M26,61 L22,50 M34,61 L38,50" stroke="#A3E635" stroke-width="2.5"/></svg>',
  'spider': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="14" fill="#1F2937"/><path d="M38,45 L24,34 M38,54 L22,54 M38,63 L24,74 M62,45 L76,34 M62,54 L78,54 M62,63 L76,74" stroke="#1F2937" stroke-width="2.5"/><circle cx="46" cy="49" r="2.5" fill="#FFF"/><circle cx="54" cy="49" r="2.5" fill="#FFF"/></svg>',
  'crab': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="24" ry="16" fill="#DC2626"/><circle cx="43" cy="53" r="3" fill="#FFF"/><circle cx="57" cy="53" r="3" fill="#FFF"/><path d="M28,50 Q16,43 19,32 M72,50 Q84,43 81,32" stroke="#DC2626" stroke-width="5.5" fill="none"/><circle cx="19" cy="30" r="6" fill="#B91C1C"/><circle cx="81" cy="30" r="6" fill="#B91C1C"/></svg>',
  'hedgehog': '<svg viewBox="0 0 100 100"><path d="M28,64 Q32,36 54,38 Q76,42 74,64 Z" fill="#92400E"/><path d="M36,46 L32,35 M46,40 L44,29 M56,40 L58,29 M66,46 L71,36" stroke="#78350F" stroke-width="2.5"/><ellipse cx="36" cy="64" rx="12" ry="9" fill="#FBBF24"/><circle cx="32" cy="60" r="2.5" fill="#1F2937"/></svg>',
  'bat': '<svg viewBox="0 0 100 100"><path d="M50,58 Q32,36 14,45 Q23,52 21,65 Q36,58 50,69" fill="#4B5563"/><path d="M50,58 Q68,36 86,45 Q77,52 79,65 Q64,58 50,69" fill="#4B5563"/><ellipse cx="50" cy="61" rx="9" ry="11" fill="#374151"/><circle cx="46" cy="57" r="2.5" fill="#FBBF24"/><circle cx="54" cy="57" r="2.5" fill="#FBBF24"/></svg>',
  'whale': '<svg viewBox="0 0 100 100"><path d="M18,58 Q31,38 56,41 Q82,44 80,61 Q68,72 44,70 Q22,68 18,58" fill="#3B82F6"/><path d="M80,58 L91,45 L91,71 Z" fill="#2563EB"/><circle cx="35" cy="52" r="3" fill="#FFF"/><circle cx="35" cy="52" r="1.6" fill="#1F2937"/><path d="M41,38 Q44,29 41,23" stroke="#93C5FD" stroke-width="2.5" fill="none"/></svg>',
  'dolphin': '<svg viewBox="0 0 100 100"><path d="M20,60 Q35,36 60,43 Q80,48 75,63 Q55,70 35,67 Z" fill="#60A5FA"/><path d="M60,43 L71,28 L74,44 Z" fill="#3B82F6"/><circle cx="35" cy="52" r="3" fill="#FFF"/><circle cx="35" cy="52" r="1.5" fill="#1F2937"/></svg>',
  'octopus': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="44" rx="22" ry="20" fill="#EC4899"/><circle cx="43" cy="42" r="3.5" fill="#FFF"/><circle cx="57" cy="42" r="3.5" fill="#FFF"/><circle cx="43" cy="42" r="1.8" fill="#1F2937"/><circle cx="57" cy="42" r="1.8" fill="#1F2937"/><path d="M34,60 Q28,76 35,80 M44,62 Q42,78 48,82 M56,62 Q58,78 52,82 M66,60 Q72,76 65,80" stroke="#EC4899" stroke-width="4.5" fill="none"/></svg>',
  'apple': '<svg viewBox="0 0 100 100"><circle cx="50" cy="56" r="28" fill="#EF4444"/><path d="M50,28 Q54,18 58,22" stroke="#22C55E" stroke-width="3" fill="none"/><ellipse cx="46" cy="36" rx="7" ry="4.5" fill="#22C55E"/></svg>',
  'bread': '<svg viewBox="0 0 100 100"><rect x="26" y="42" width="48" height="32" rx="9" fill="#D97706"/><rect x="31" y="37" width="38" height="9" rx="4.5" fill="#FBBF24"/></svg>',
  'milk': '<svg viewBox="0 0 100 100"><rect x="36" y="32" width="28" height="46" rx="3" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><rect x="41" y="27" width="18" height="9" rx="2" fill="#3B82F6"/></svg>',
  'egg': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="58" rx="22" ry="28" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/></svg>',
  'cheese': '<svg viewBox="0 0 100 100"><polygon points="22,68 78,68 78,42 22,56" fill="#FBBF24"/><circle cx="39" cy="60" r="3.5" fill="#D97706"/><circle cx="57" cy="57" r="4.5" fill="#D97706"/><circle cx="68" cy="62" r="2.5" fill="#D97706"/></svg>',
  'water': '<svg viewBox="0 0 100 100"><path d="M50,22 Q73,54 73,66 A23,23 0 0 1 27,66 Q27,54 50,22" fill="#3B82F6"/></svg>',
  'juice': '<svg viewBox="0 0 100 100"><rect x="35" y="30" width="30" height="48" rx="4" fill="#F97316"/><rect x="39" y="37" width="22" height="18" rx="2" fill="#FFF"/><line x1="57" y1="30" x2="64" y2="17" stroke="#D97706" stroke-width="3"/></svg>',
  'banana': '<svg viewBox="0 0 100 100"><path d="M27,42 Q31,78 68,71 Q51,67 41,40 Z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/></svg>',
  'cake': '<svg viewBox="0 0 100 100"><rect x="27" y="56" width="46" height="23" rx="4" fill="#F9A8D4"/><rect x="31" y="44" width="38" height="15" rx="4" fill="#FFF"/><rect x="48" y="29" width="4" height="15" fill="#EF4444"/><ellipse cx="50" cy="27" rx="3" ry="5.5" fill="#FBBF24"/></svg>',
  'strawberry': '<svg viewBox="0 0 100 100"><path d="M50,82 Q26,66 31,45 Q37,30 50,30 Q63,30 69,45 Q74,66 50,82" fill="#EF4444"/><path d="M39,30 L50,22 L61,30 Z" fill="#22C55E"/><circle cx="45" cy="49" r="2.5" fill="#FEF3C7"/><circle cx="55" cy="53" r="2.5" fill="#FEF3C7"/><circle cx="50" cy="63" r="2.5" fill="#FEF3C7"/></svg>',
  'grapes': '<svg viewBox="0 0 100 100"><path d="M50,28 L50,39 M50,39 Q39,41 37,46" stroke="#166534" stroke-width="3" fill="none"/><circle cx="41" cy="51" r="8" fill="#A855F7"/><circle cx="59" cy="51" r="8" fill="#A855F7"/><circle cx="50" cy="62" r="8" fill="#9333EA"/><circle cx="35" cy="65" r="8" fill="#9333EA"/><circle cx="65" cy="65" r="8" fill="#A855F7"/></svg>',
  'lemon': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="54" rx="30" ry="20" fill="#FDE047"/><path d="M80,54 L89,50 M20,54 L11,50" stroke="#EAB308" stroke-width="3.5"/></svg>',
  'watermelon': '<svg viewBox="0 0 100 100"><path d="M18,69 A32,32 0 0 1 82,69 Z" fill="#22C55E"/><path d="M24,69 A26,26 0 0 1 76,69 Z" fill="#EF4444"/><circle cx="43" cy="60" r="2.5" fill="#1F2937"/><circle cx="57" cy="60" r="2.5" fill="#1F2937"/></svg>',
  'cherry': '<svg viewBox="0 0 100 100"><path d="M41,61 Q46,34 61,30 M59,63 Q61,38 61,30" stroke="#166534" stroke-width="3" fill="none"/><circle cx="39" cy="70" r="11" fill="#DC2626"/><circle cx="61" cy="72" r="11" fill="#B91C1C"/></svg>',
  'pear': '<svg viewBox="0 0 100 100"><path d="M50,32 Q36,45 36,61 A15,15 0 0 0 64,61 Q64,45 50,32" fill="#A3E635"/><path d="M50,32 L52,20" stroke="#92400E" stroke-width="3"/></svg>',
  'carrot': '<svg viewBox="0 0 100 100"><path d="M50,84 L36,45 Q50,38 64,45 Z" fill="#F97316"/><path d="M43,42 L38,25 M50,40 L50,22 M57,42 L62,25" stroke="#22C55E" stroke-width="3.5" fill="none"/></svg>',
  'tomato': '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="28" fill="#EF4444"/><path d="M50,30 L45,22 M50,30 L55,22 M50,30 Q39,28 37,33 Q50,38 63,33 Q61,28 50,30" fill="#22C55E"/></svg>',
  'cucumber': '<svg viewBox="0 0 100 100"><rect x="22" y="43" width="56" height="18" rx="9" transform="rotate(-20 50 52)" fill="#16A34A"/><circle cx="41" cy="52" r="2" fill="#BBF7D0"/><circle cx="57" cy="47" r="2" fill="#BBF7D0"/></svg>',
  'potato': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="55" rx="30" ry="22" transform="rotate(-15 50 55)" fill="#D97706"/><circle cx="41" cy="50" r="2.5" fill="#92400E"/><circle cx="59" cy="60" r="2.5" fill="#92400E"/></svg>',
  'onion': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="26" ry="22" fill="#FBCFE8"/><path d="M50,38 Q43,58 50,82 M50,38 Q57,58 50,82" stroke="#DB2777" stroke-width="2" fill="none"/><path d="M50,38 L50,24" stroke="#16A34A" stroke-width="3.5"/></svg>',
  'pepper': '<svg viewBox="0 0 100 100"><path d="M40,38 Q29,60 41,76 Q55,87 66,71 Q73,53 61,38 Z" fill="#DC2626"/><path d="M50,38 L50,26 M50,26 L59,22" stroke="#16A34A" stroke-width="3.5" fill="none"/></svg>',
  'mushroom': '<svg viewBox="0 0 100 100"><path d="M22,54 A28,24 0 0 1 78,54 Z" fill="#DC2626"/><circle cx="41" cy="43" r="3.5" fill="#FFF"/><circle cx="59" cy="45" r="3.5" fill="#FFF"/><rect x="43" y="54" width="14" height="26" rx="4" fill="#FEF3C7"/></svg>',
  'broccoli': '<svg viewBox="0 0 100 100"><circle cx="39" cy="43" r="13" fill="#16A34A"/><circle cx="61" cy="43" r="13" fill="#15803D"/><circle cx="50" cy="34" r="11" fill="#22C55E"/><rect x="45" y="53" width="10" height="28" rx="4" fill="#A3E635"/></svg>',
  'rice': '<svg viewBox="0 0 100 100"><path d="M24,57 A26,20 0 0 1 76,57 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="43" cy="47" rx="5.5" ry="3" transform="rotate(-20 43 47)" fill="#F3F4F6"/><path d="M20,57 L80,57 Q80,76 50,76 Q20,76 20,57" fill="#9CA3AF"/></svg>',
  'pasta': '<svg viewBox="0 0 100 100"><path d="M26,63 Q35,35 50,44 Q65,53 74,35" stroke="#FBBF24" stroke-width="5.5" fill="none"/><path d="M26,73 Q38,49 51,57 Q65,67 74,49" stroke="#FDE047" stroke-width="5.5" fill="none"/></svg>',
  'pizza': '<svg viewBox="0 0 100 100"><path d="M50,22 L80,78 L20,78 Z" fill="#FBBF24"/><path d="M50,33 L72,75 L28,75 Z" fill="#FDE047"/><circle cx="47" cy="59" r="4.5" fill="#DC2626"/><circle cx="59" cy="68" r="4.5" fill="#DC2626"/></svg>',
  'soup': '<svg viewBox="0 0 100 100"><path d="M20,50 L80,50 Q80,78 50,78 Q20,78 20,50" fill="#F97316"/><ellipse cx="50" cy="50" rx="30" ry="6.5" fill="#FDBA74"/><path d="M41,37 Q44,28 41,22 M57,37 Q60,28 57,22" stroke="#D1D5DB" stroke-width="3" fill="none"/></svg>',
  'salad': '<svg viewBox="0 0 100 100"><path d="M20,54 L80,54 Q80,78 50,78 Q20,78 20,54" fill="#E5E7EB"/><circle cx="39" cy="47" r="9" fill="#22C55E"/><circle cx="57" cy="45" r="8" fill="#EF4444"/><circle cx="50" cy="52" r="6.5" fill="#FBBF24"/></svg>',
  'sandwich': '<svg viewBox="0 0 100 100"><rect x="22" y="37" width="56" height="11" rx="5.5" fill="#D97706"/><rect x="24" y="48" width="52" height="7" fill="#22C55E"/><rect x="24" y="55" width="52" height="7" fill="#EF4444"/><rect x="22" y="62" width="56" height="11" rx="5.5" fill="#D97706"/></svg>',
  'burger': '<svg viewBox="0 0 100 100"><path d="M24,45 A26,18 0 0 1 76,45 Z" fill="#D97706"/><rect x="22" y="47" width="56" height="7" rx="3" fill="#22C55E"/><rect x="22" y="56" width="56" height="9" rx="3" fill="#92400E"/><path d="M24,68 L76,68 Q76,77 50,77 Q24,77 24,68" fill="#B45309"/></svg>',
  'fries': '<svg viewBox="0 0 100 100"><rect x="35" y="27" width="6.5" height="32" rx="2" fill="#FBBF24"/><rect x="46.5" y="21" width="6.5" height="38" rx="2" fill="#FDE047"/><rect x="58" y="27" width="6.5" height="32" rx="2" fill="#FBBF24"/><path d="M29,52 L71,52 L65,83 L35,83 Z" fill="#DC2626"/></svg>',
  'meat': '<svg viewBox="0 0 100 100"><ellipse cx="52" cy="56" rx="28" ry="20" fill="#B91C1C"/><ellipse cx="52" cy="56" rx="17" ry="11" fill="#EF4444"/><path d="M26,45 Q16,37 23,31" stroke="#FFF" stroke-width="5.5" fill="none"/></svg>',
  'chicken': '<svg viewBox="0 0 100 100"><ellipse cx="54" cy="60" rx="26" ry="18" fill="#FBBF24"/><path d="M31,45 Q20,32 31,26 Q43,22 43,37" fill="#D97706"/><circle cx="35" cy="31" r="3" fill="#1F2937"/></svg>',
  'ham': '<svg viewBox="0 0 100 100"><path d="M29,71 Q24,45 50,38 Q78,32 76,57 Q74,76 50,76 Z" fill="#F9A8D4"/><ellipse cx="50" cy="56" rx="17" ry="13" fill="#EC4899"/><path d="M29,71 L21,83" stroke="#FFF" stroke-width="5.5"/></svg>',
  'sausage': '<svg viewBox="0 0 100 100"><rect x="19" y="45" width="62" height="17" rx="8.5" fill="#B45309"/><path d="M29,49 L29,58 M46,49 L46,58 M63,49 L63,58" stroke="#92400E" stroke-width="2"/></svg>',
  'steak': '<svg viewBox="0 0 100 100"><path d="M26,51 Q31,30 55,33 Q79,37 76,57 Q73,76 48,73 Q24,69 26,51" fill="#9F1239"/><path d="M39,49 Q48,43 60,49 Q64,57 51,61 Q39,59 39,49" fill="#E11D48"/></svg>',
  'butter': '<svg viewBox="0 0 100 100"><rect x="24" y="47" width="52" height="24" rx="3" fill="#FDE047"/><path d="M24,47 L38,34 L90,34 L76,47 Z" fill="#FEF08A"/></svg>',
  'jam': '<svg viewBox="0 0 100 100"><rect x="31" y="41" width="38" height="40" rx="5" fill="#DC2626"/><rect x="29" y="31" width="42" height="11" rx="3" fill="#9CA3AF"/><rect x="37" y="52" width="26" height="17" rx="2" fill="#FEF3C7"/></svg>',
  'honey': '<svg viewBox="0 0 100 100"><path d="M35,45 L65,45 L70,79 L30,79 Z" fill="#F59E0B"/><rect x="37" y="33" width="26" height="11" rx="3" fill="#D97706"/><path d="M45,58 Q50,67 55,58" stroke="#FEF3C7" stroke-width="3" fill="none"/></svg>',
  'sugar': '<svg viewBox="0 0 100 100"><rect x="35" y="35" width="30" height="44" rx="4" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M41,46 L59,46 M41,57 L59,57" stroke="#93C5FD" stroke-width="3"/></svg>',
  'salt': '<svg viewBox="0 0 100 100"><path d="M37,43 L63,43 L68,79 L32,79 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><rect x="39" y="29" width="22" height="13" rx="3" fill="#9CA3AF"/><circle cx="46" cy="35" r="2" fill="#FFF"/><circle cx="54" cy="35" r="2" fill="#FFF"/></svg>',
  'chocolate': '<svg viewBox="0 0 100 100"><rect x="25" y="37" width="50" height="46" rx="3" fill="#78350F"/><path d="M40,37 L40,83 M58,37 L58,83 M25,52 L75,52 M25,67 L75,67" stroke="#451A03" stroke-width="2"/></svg>',
  'candy': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="17" fill="#EC4899"/><path d="M33,54 L18,41 L18,67 Z" fill="#FBCFE8"/><path d="M67,54 L82,41 L82,67 Z" fill="#FBCFE8"/></svg>',
  'ice cream': '<svg viewBox="0 0 100 100"><polygon points="37,53 63,53 50,85" fill="#D97706"/><circle cx="43" cy="45" r="11" fill="#FBCFE8"/><circle cx="57" cy="45" r="11" fill="#BAE6FD"/><circle cx="50" cy="34" r="9.5" fill="#FEF3C7"/></svg>',
  'cookie': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="28" fill="#D97706"/><circle cx="41" cy="47" r="3.5" fill="#78350F"/><circle cx="59" cy="52" r="3.5" fill="#78350F"/><circle cx="48" cy="65" r="3.5" fill="#78350F"/></svg>',
  'donut': '<svg viewBox="0 0 100 100"><circle cx="50" cy="54" r="28" fill="#D97706"/><path d="M22,54 A28,28 0 0 1 78,54 Q69,45 50,45 Q31,45 22,54" fill="#EC4899"/><circle cx="50" cy="54" r="9.5" fill="#FEF3C7"/></svg>',
  'tea': '<svg viewBox="0 0 100 100"><path d="M27,45 L69,45 L65,77 Q50,85 35,77 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M69,51 Q84,54 69,65" stroke="#D1D5DB" stroke-width="3" fill="none"/><path d="M35,52 L61,52 L59,73 L37,73 Z" fill="#B45309"/></svg>',
  'coffee': '<svg viewBox="0 0 100 100"><path d="M29,43 L71,43 L67,79 L33,79 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M33,51 L67,51 L65,75 L35,75 Z" fill="#78350F"/><path d="M45,33 Q48,25 45,19 M57,33 Q60,25 57,19" stroke="#D1D5DB" stroke-width="3" fill="none"/></svg>',
  'plum': '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="24" fill="#7E22CE"/><path d="M50,34 Q47,45 50,58" stroke="#581C87" stroke-width="2" fill="none"/><path d="M50,34 L53,22" stroke="#92400E" stroke-width="3"/></svg>',
  'pineapple': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="22" ry="26" fill="#FBBF24"/><path d="M33,45 L67,45 M31,58 L69,58 M33,71 L67,71 M50,37 L50,88" stroke="#D97706" stroke-width="2"/><path d="M50,35 L41,18 M50,35 L59,18 M50,35 L50,14" stroke="#22C55E" stroke-width="3.5" fill="none"/></svg>',
  'eggplant': '<svg viewBox="0 0 100 100"><path d="M61,34 Q78,52 65,73 Q50,88 35,73 Q26,58 44,41 Z" fill="#7E22CE"/><path d="M44,41 L39,30 M44,41 L55,32" stroke="#16A34A" stroke-width="3.5"/></svg>',
  'garlic': '<svg viewBox="0 0 100 100"><path d="M50,36 Q72,48 67,69 Q60,82 50,82 Q40,82 33,69 Q28,48 50,36" fill="#FDF4FF" stroke="#D1D5DB" stroke-width="2"/><path d="M50,36 L50,82 M41,41 Q39,65 44,80 M59,41 Q61,65 56,80" stroke="#E5E7EB" stroke-width="2"/><path d="M50,36 L50,22" stroke="#16A34A" stroke-width="3.5"/></svg>',
  'pumpkin': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="30" ry="22" fill="#F97316"/><path d="M50,40 L50,84 M35,43 Q31,61 35,80 M65,43 Q69,61 65,80" stroke="#C2410C" stroke-width="2"/><path d="M50,40 L50,28" stroke="#16A34A" stroke-width="4.5"/></svg>',
  'corn': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="56" rx="15" ry="28" fill="#FDE047"/><path d="M43,35 L43,79 M50,31 L50,84 M57,35 L57,79" stroke="#EAB308" stroke-width="2"/><path d="M35,51 Q20,58 27,76 Q38,71 35,51 M65,51 Q80,58 73,76 Q62,71 65,51" fill="#22C55E"/></svg>',
  'peas': '<svg viewBox="0 0 100 100"><path d="M24,59 Q40,35 76,44" stroke="#16A34A" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="39" cy="50" r="4.5" fill="#4ADE80"/><circle cx="52" cy="45" r="4.5" fill="#4ADE80"/><circle cx="65" cy="45" r="4.5" fill="#4ADE80"/></svg>',
  'beans': '<svg viewBox="0 0 100 100"><ellipse cx="39" cy="47" rx="8" ry="13" transform="rotate(-25 39 47)" fill="#65A30D"/><ellipse cx="57" cy="56" rx="8" ry="13" transform="rotate(20 57 56)" fill="#4D7C0F"/><ellipse cx="45" cy="69" rx="8" ry="13" transform="rotate(-10 45 69)" fill="#65A30D"/></svg>',
  'cabbage': '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="26" fill="#A3E635"/><path d="M29,51 Q50,36 71,51 M33,65 Q50,78 67,65 M50,32 L50,84" stroke="#65A30D" stroke-width="2" fill="none"/></svg>',
  'lettuce': '<svg viewBox="0 0 100 100"><path d="M26,69 Q22,41 50,37 Q78,41 74,69 Z" fill="#4ADE80"/><path d="M35,69 Q35,49 50,45 M65,69 Q65,49 50,45" stroke="#16A34A" stroke-width="2" fill="none"/></svg>',
  'omelette': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="32" ry="17" fill="#FDE047"/><path d="M30,56 Q50,45 70,56" stroke="#EAB308" stroke-width="3" fill="none"/><ellipse cx="50" cy="75" rx="34" ry="6" fill="#9CA3AF"/></svg>',
  'pancakes': '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="71" rx="30" ry="7.5" fill="#D97706"/><ellipse cx="50" cy="62" rx="28" ry="7.5" fill="#FBBF24"/><ellipse cx="50" cy="53" rx="26" ry="7.5" fill="#D97706"/><path d="M37,45 Q50,38 63,45" stroke="#B45309" stroke-width="4.5" fill="none"/></svg>',
  'porridge': '<svg viewBox="0 0 100 100"><path d="M22,53 L78,53 Q76,79 50,79 Q24,79 22,53" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><ellipse cx="50" cy="53" rx="28" ry="7.5" fill="#FEF3C7"/><path d="M43,39 Q46,30 43,24 M57,39 Q60,30 57,24" stroke="#D1D5DB" stroke-width="3" fill="none"/></svg>',
  'noodles': '<svg viewBox="0 0 100 100"><path d="M22,55 L78,55 Q76,79 50,79 Q24,79 22,55" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M31,51 Q36,38 44,51 M48,51 Q54,38 61,51 M63,51 Q69,39 73,51" stroke="#FBBF24" stroke-width="3.5" fill="none"/></svg>',
  'curry': '<svg viewBox="0 0 100 100"><path d="M20,55 L80,55 Q78,79 50,79 Q22,79 20,55" fill="#F97316"/><ellipse cx="50" cy="55" rx="30" ry="7.5" fill="#FDBA74"/><circle cx="43" cy="53" r="3.5" fill="#DC2626"/><circle cx="57" cy="55" r="3.5" fill="#16A34A"/></svg>',
  'sushi': '<svg viewBox="0 0 100 100"><rect x="29" y="45" width="42" height="28" rx="4" fill="#FFF"/><rect x="29" y="52" width="42" height="13" fill="#1F2937"/><ellipse cx="50" cy="47" rx="13" ry="5.5" fill="#F97316"/></svg>',
  'smoothie': '<svg viewBox="0 0 100 100"><path d="M35,33 L65,33 L61,83 L39,83 Z" fill="#EC4899"/><rect x="33" y="27" width="34" height="7.5" rx="3" fill="#FBCFE8"/><path d="M57,27 L68,14" stroke="#D1D5DB" stroke-width="3.5"/></svg>',
  'lemonade': '<svg viewBox="0 0 100 100"><path d="M35,35 L65,35 L61,83 L39,83 Z" fill="#FDE047"/><rect x="33" y="29" width="34" height="7.5" rx="3" fill="#FEF08A"/><circle cx="65" cy="31" r="6.5" fill="#FBBF24"/><path d="M56,35 L63,20" stroke="#D1D5DB" stroke-width="3"/></svg>',
  'cocoa': '<svg viewBox="0 0 100 100"><path d="M29,45 L71,45 L67,81 L33,81 Z" fill="#FFF" stroke="#D1D5DB" stroke-width="2"/><path d="M33,52 L67,52 L65,77 L35,77 Z" fill="#78350F"/><ellipse cx="50" cy="52" rx="17" ry="4" fill="#A16207"/></svg>',
  'milkshake': '<svg viewBox="0 0 100 100"><path d="M37,41 L63,41 L59,83 L41,83 Z" fill="#FBCFE8"/><ellipse cx="50" cy="39" rx="15" ry="7.5" fill="#FFF"/><circle cx="50" cy="29" r="4.5" fill="#DC2626"/><path d="M61,41 L72,22" stroke="#D1D5DB" stroke-width="3"/></svg>',
  'popcorn': '<svg viewBox="0 0 100 100"><circle cx="41" cy="35" r="7.5" fill="#FFF"/><circle cx="55" cy="33" r="7.5" fill="#FEF3C7"/><circle cx="48" cy="26" r="6.5" fill="#FFF"/><path d="M31,45 L69,45 L63,83 L37,83 Z" fill="#DC2626"/><path d="M41,45 L41,83 M52,45 L52,83 M63,45 L63,83" stroke="#FFF" stroke-width="3"/></svg>',
  'crisps': '<svg viewBox="0 0 100 100"><path d="M33,31 L67,31 L71,83 L29,83 Z" fill="#3B82F6"/><ellipse cx="45" cy="53" rx="11" ry="6.5" transform="rotate(-20 45 53)" fill="#FDE047"/><ellipse cx="57" cy="65" rx="11" ry="6.5" transform="rotate(15 57 65)" fill="#FBBF24"/></svg>',

  // --- Fallback: only used if a word is missing an illustration --------
  'default': '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="#E5E7EB"/><text x="50" y="62" font-size="28" text-anchor="middle" fill="#9CA3AF">?</text></svg>',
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