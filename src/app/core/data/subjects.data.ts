import type { Subject, VocabularyWord } from '../models/subject.model';

import { WORD_SVGS } from './svg/index';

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
  {
    // Home & household vocabulary - rooms, furniture, appliances, bathroom items.
    id: 'home',
    namePl: 'Dom i mieszkanie',
    nameEn: 'Home & House',
    icon: '🏠',
    color: 'from-yellow-500 to-amber-500',
    difficulty: 'beginner',
    words: [
      { id: 'h1', polish: 'dom', english: ['house'], svgId: 'house', category: 'home' },
      { id: 'h2', polish: 'okno', english: ['window'], svgId: 'window', category: 'home' },
      { id: 'h3', polish: 'drzwi', english: ['door'], svgId: 'door', category: 'home' },
      { id: 'h4', polish: 'łóżko', english: ['bed'], svgId: 'bed', category: 'home' },
      { id: 'h5', polish: 'stół', english: ['table'], svgId: 'table', category: 'home' },
      { id: 'h6', polish: 'krzesło', english: ['chair'], svgId: 'chair', category: 'home' },
      { id: 'h7', polish: 'lodówka', english: ['fridge'], svgId: 'fridge', category: 'home' },
      { id: 'h8', polish: 'kuchenka', english: ['stove'], svgId: 'stove', category: 'home' },
      { id: 'h9', polish: 'pralka', english: ['washing machine'], svgId: 'washing machine', category: 'home' },
      { id: 'h10', polish: 'kanapa', english: ['sofa'], svgId: 'sofa', category: 'home' },
      { id: 'h11', polish: 'lustro', english: ['mirror'], svgId: 'mirror', category: 'home' },
      { id: 'h12', polish: 'dywan', english: ['carpet'], svgId: 'carpet', category: 'home' },
      { id: 'h13', polish: 'lampa', english: ['lamp'], svgId: 'lamp', category: 'home' },
      { id: 'h14', polish: 'zegar', english: ['clock'], svgId: 'clock', category: 'home' },
      { id: 'h15', polish: 'obraz', english: ['picture'], svgId: 'picture', category: 'home' },
      { id: 'h16', polish: 'wanna', english: ['bath'], svgId: 'bath', category: 'home' },
      { id: 'h17', polish: 'zlew', english: ['sink'], svgId: 'sink', category: 'home' },
      { id: 'h18', polish: 'toaleta', english: ['toilet'], svgId: 'toilet', category: 'home' },
      { id: 'h19', polish: 'klucz', english: ['key'], svgId: 'key', category: 'home' },
      { id: 'h20', polish: 'ogród', english: ['garden'], svgId: 'garden', category: 'home' },

      // --- Dom / home (part 2) - reuse of illustrations from part 1 ------
      { id: 'h21', polish: 'garaż', english: ['garage'], svgId: 'garage', category: 'home' },
      { id: 'h22', polish: 'balkon', english: ['balcony'], svgId: 'balcony', category: 'home' },
      { id: 'h23', polish: 'schody', english: ['stairs'], svgId: 'stairs', category: 'home' },
      { id: 'h24', polish: 'dach', english: ['roof'], svgId: 'roof', category: 'home' },
      { id: 'h25', polish: 'płot', english: ['fence'], svgId: 'fence', category: 'home' },
      { id: 'h26', polish: 'zasłona', english: ['curtain'], svgId: 'curtain', category: 'home' },
      { id: 'h27', polish: 'półka', english: ['shelf'], svgId: 'shelf', category: 'home' },
      { id: 'h28', polish: 'poduszka', english: ['pillow'], svgId: 'pillow', category: 'home' },
      { id: 'h29', polish: 'kołdra', english: ['blanket'], svgId: 'blanket', category: 'home' },
      { id: 'h30', polish: 'ręcznik', english: ['towel'], svgId: 'towel', category: 'home' },
      { id: 'h31', polish: 'szczotka', english: ['brush'], svgId: 'brush', category: 'home' },
      { id: 'h32', polish: 'mydło', english: ['soap'], svgId: 'soap', category: 'home' },
      { id: 'h33', polish: 'szczoteczka do zębów', english: ['toothbrush'], svgId: 'toothbrush', category: 'home' },
      { id: 'h34', polish: 'pasta do zębów', english: ['toothpaste'], svgId: 'toothpaste', category: 'home' },
      { id: 'h35', polish: 'prysznic', english: ['shower'], svgId: 'shower', category: 'home' },
      { id: 'h36', polish: 'radio', english: ['radio'], svgId: 'radio', category: 'home' },
      { id: 'h37', polish: 'telewizor', english: ['TV'], svgId: 'tv', category: 'home' },
      { id: 'h38', polish: 'komputer', english: ['computer'], svgId: 'computer', category: 'home' },
      { id: 'h39', polish: 'telefon', english: ['phone'], svgId: 'phone', category: 'home' },

      // --- Dom / home (part 2) - new illustrations ------------------------
      { id: 'h40', polish: 'kuchnia', english: ['kitchen'], svgId: 'kitchen', category: 'home' },
      { id: 'h41', polish: 'sypialnia', english: ['bedroom'], svgId: 'bedroom', category: 'home' },
      { id: 'h42', polish: 'łazienka', english: ['bathroom'], svgId: 'bathroom', category: 'home' },
      { id: 'h43', polish: 'salon', english: ['living room'], svgId: 'living room', category: 'home' },
      { id: 'h44', polish: 'komin', english: ['chimney'], svgId: 'chimney', category: 'home' },
      { id: 'h45', polish: 'furtka', english: ['gate'], svgId: 'gate', category: 'home' },
      { id: 'h46', polish: 'skrzynka na listy', english: ['mailbox'], svgId: 'mailbox', category: 'home' },
      { id: 'h47', polish: 'szafa', english: ['wardrobe'], svgId: 'wardrobe', category: 'home' },
      { id: 'h48', polish: 'fotel', english: ['armchair'], svgId: 'armchair', category: 'home' },
      { id: 'h49', polish: 'regał', english: ['bookcase'], svgId: 'bookcase', category: 'home' },
      { id: 'h50', polish: 'kuchenka mikrofalowa', english: ['microwave'], svgId: 'microwave', category: 'home' },
      { id: 'h51', polish: 'czajnik', english: ['kettle'], svgId: 'kettle', category: 'home' },
      { id: 'h52', polish: 'zmywarka', english: ['dishwasher'], svgId: 'dishwasher', category: 'home' },
      { id: 'h53', polish: 'piekarnik', english: ['oven'], svgId: 'oven', category: 'home' },
      { id: 'h54', polish: 'odkurzacz', english: ['vacuum cleaner'], svgId: 'vacuum cleaner', category: 'home' },
      { id: 'h55', polish: 'żelazko', english: ['iron'], svgId: 'iron', category: 'home' },
      { id: 'h56', polish: 'wentylator', english: ['fan'], svgId: 'fan', category: 'home' },
      { id: 'h57', polish: 'żarówka', english: ['light bulb'], svgId: 'light bulb', category: 'home' },
      { id: 'h58', polish: 'świeca', english: ['candle'], svgId: 'candle', category: 'home' },
      { id: 'h59', polish: 'talerz', english: ['plate'], svgId: 'plate', category: 'home' },
      { id: 'h60', polish: 'kubek', english: ['cup'], svgId: 'cup', category: 'home' },
      { id: 'h61', polish: 'widelec', english: ['fork'], svgId: 'fork', category: 'home' },
      { id: 'h62', polish: 'nóż', english: ['knife'], svgId: 'knife', category: 'home' },
      { id: 'h63', polish: 'łyżka', english: ['spoon'], svgId: 'spoon', category: 'home' },
      { id: 'h64', polish: 'garnek', english: ['pot'], svgId: 'pot', category: 'home' },
      { id: 'h65', polish: 'butelka', english: ['bottle'], svgId: 'bottle', category: 'home' },
      { id: 'h66', polish: 'miotła', english: ['broom'], svgId: 'broom', category: 'home' },
      { id: 'h67', polish: 'mop', english: ['mop'], svgId: 'mop', category: 'home' },
      { id: 'h68', polish: 'kosz na śmieci', english: ['dustbin'], svgId: 'dustbin', category: 'home' },
      { id: 'h69', polish: 'pilot', english: ['remote control'], svgId: 'remote control', category: 'home' },
      { id: 'h70', polish: 'materac', english: ['mattress'], svgId: 'mattress', category: 'home' },
    ],
  },
  {
    // School vocabulary - classroom items, stationery, school life.
    id: 'school',
    namePl: 'Szkoła',
    nameEn: 'School',
    icon: '🏫',
    color: 'from-indigo-500 to-blue-500',
    difficulty: 'beginner',
    words: [
      { id: 's1', polish: 'szkoła', english: ['school'], svgId: 'blackboard', category: 'school' },
      { id: 's2', polish: 'nauczyciel', english: ['teacher'], svgId: 'globe', category: 'school' },
      { id: 's3', polish: 'uczeń', english: ['student'], svgId: 'notebook', category: 'school' },
      { id: 's4', polish: 'ołówek', english: ['pencil'], svgId: 'ruler', category: 'school' },
      { id: 's5', polish: 'długopis', english: ['pen'], svgId: 'calculator', category: 'school' },
      { id: 's6', polish: 'zakreślacz', english: ['marker'], svgId: 'eraser', category: 'school' },
      { id: 's7', polish: 'kredka', english: ['crayon'], svgId: 'scissors', category: 'school' },
      { id: 's8', polish: 'zeszyt', english: ['notebook'], svgId: 'notebook', category: 'school' },
      { id: 's9', polish: 'podręcznik', english: ['textbook'], svgId: 'book', category: 'school' },
      { id: 's10', polish: 'kartka do ćwiczeń', english: ['exercise book'], svgId: 'notebook', category: 'school' },
      { id: 's11', polish: 'linijka', english: ['ruler'], svgId: 'ruler', category: 'school' },
      { id: 's12', polish: 'gumka', english: ['eraser'], svgId: 'eraser', category: 'school' },
      { id: 's13', polish: 'ostrzalka', english: ['sharpener'], svgId: 'scissors', category: 'school' },
      { id: 's14', polish: 'plecak', english: ['backpack'], svgId: 'backpack', category: 'school' },
      { id: 's15', polish: 'lunchbox', english: ['lunchbox'], svgId: 'pencil case', category: 'school' },
      { id: 's16', polish: 'butelka z wodą', english: ['water bottle'], svgId: 'backpack travel', category: 'school' },
      { id: 's17', polish: 'klasa', english: ['classroom'], svgId: 'blackboard', category: 'school' },
      { id: 's18', polish: 'biurko', english: ['desk'], svgId: 'table', category: 'school' },
      { id: 's19', polish: 'krzesło szkolne', english: ['chair'], svgId: 'chair', category: 'school' },
      { id: 's20', polish: 'tablica', english: ['blackboard'], svgId: 'blackboard', category: 'school' },
      { id: 's21', polish: 'kreda', english: ['chalk'], svgId: 'chalk', category: 'school' },
      { id: 's22', polish: 'dzwonek', english: ['bell'], svgId: 'bell', category: 'school' },
      { id: 's23', polish: 'piłka', english: ['ball'], svgId: 'ball', category: 'school' },
      { id: 's24', polish: 'skakanka', english: ['skipping rope'], svgId: 'skipping rope', category: 'school' },
      { id: 's25', polish: 'ławka', english: ['bench'], svgId: 'bench', category: 'school' },
      { id: 's26', polish: 'szafka', english: ['cupboard'], svgId: 'cupboard', category: 'school' },
      { id: 's27', polish: 'wieszak', english: ['coat rack'], svgId: 'coat rack', category: 'school' },
      { id: 's28', polish: 'szatnia', english: ['cloakroom'], svgId: 'cloakroom', category: 'school' },
      { id: 's29', polish: 'korytarz', english: ['hallway'], svgId: 'hallway', category: 'school' },
      { id: 's30', polish: 'sala gimnastyczna', english: ['gym'], svgId: 'gym', category: 'school' },
      { id: 's31', polish: 'boisko', english: ['playground'], svgId: 'playground', category: 'school' },
      { id: 's32', polish: 'biblioteka', english: ['library'], svgId: 'library', category: 'school' },
      { id: 's33', polish: 'stołówka', english: ['canteen'], svgId: 'canteen', category: 'school' },
      { id: 's34', polish: 'farby', english: ['paints'], svgId: 'paints', category: 'school' },
      { id: 's35', polish: 'pędzel', english: ['paintbrush'], svgId: 'paintbrush', category: 'school' },
      { id: 's36', polish: 'paleta', english: ['palette'], svgId: 'palette', category: 'school' },
      { id: 's37', polish: 'taśma', english: ['tape'], svgId: 'tape', category: 'school' },
      { id: 's38', polish: 'zszywacz', english: ['stapler'], svgId: 'stapler', category: 'school' },
      { id: 's39', polish: 'segregator', english: ['ring binder'], svgId: 'ring binder', category: 'school' },
      { id: 's40', polish: 'teczka', english: ['folder'], svgId: 'folder', category: 'school' },
      { id: 's41', polish: 'słownik', english: ['dictionary'], svgId: 'dictionary', category: 'school' },
      { id: 's42', polish: 'atlas', english: ['atlas'], svgId: 'atlas', category: 'school' },
      { id: 's43', polish: 'rysunek', english: ['drawing'], svgId: 'drawing', category: 'school' },
      { id: 's44', polish: 'naklejka', english: ['sticker'], svgId: 'sticker', category: 'school' },
      { id: 's45', polish: 'gwiazdka', english: ['star'], svgId: 'star', category: 'school' },
      { id: 's46', polish: 'muzyka', english: ['music'], svgId: 'music', category: 'school' },
      { id: 's47', polish: 'doniczka', english: ['flowerpot'], svgId: 'flowerpot', category: 'school' },
      { id: 's48', polish: 'apteczka', english: ['first aid kit'], svgId: 'first aid kit', category: 'school' },
      { id: 's49', polish: 'termos', english: ['thermos'], svgId: 'thermos', category: 'school' },
      { id: 's50', polish: 'sprawdzian', english: ['test'], svgId: 'test', category: 'school' },
    ],
  },
  {
    // Travel & holidays vocabulary - transport, accommodation, nature, travel items.
    id: 'travel',
    namePl: 'Podróże i wakacje',
    nameEn: 'Travel & Holidays',
    icon: '✈️',
    color: 'from-cyan-500 to-teal-500',
    difficulty: 'intermediate',
    words: [
      { id: 't1', polish: 'podróż', english: ['travel'], svgId: 'compass', category: 'travel' },
      { id: 't2', polish: 'wyprawa', english: ['journey'], svgId: 'map', category: 'travel' },
      { id: 't3', polish: 'wycieczka', english: ['trip'], svgId: 'suitcase', category: 'travel' },
      { id: 't4', polish: 'wakacje', english: ['holiday'], svgId: 'sun', category: 'travel' },
      { id: 't5', polish: 'urlop', english: ['vacation'], svgId: 'umbrella', category: 'travel' },
      { id: 't6', polish: 'walizka', english: ['suitcase'], svgId: 'suitcase', category: 'travel' },
      { id: 't7', polish: 'plecak podróżny', english: ['backpack'], svgId: 'backpack travel', category: 'travel' },
      { id: 't8', polish: 'paszport', english: ['passport'], svgId: 'passport', category: 'travel' },
      { id: 't9', polish: 'bilet', english: ['ticket'], svgId: 'ticket', category: 'travel' },
      { id: 't10', polish: 'mapa', english: ['map'], svgId: 'map', category: 'travel' },
      { id: 't11', polish: 'aparat', english: ['camera'], svgId: 'camera', category: 'travel' },
      { id: 't12', polish: 'okulary przeciwsłoneczne', english: ['sunglasses'], svgId: 'sunglasses', category: 'travel' },
      { id: 't13', polish: 'kapelusz', english: ['hat'], svgId: 'hat', category: 'travel' },
      { id: 't14', polish: 'piłka plażowa', english: ['beach ball'], svgId: 'beach ball', category: 'travel' },
      { id: 't15', polish: 'zamek z piasku', english: ['sandcastle'], svgId: 'sandcastle', category: 'travel' },
      { id: 't16', polish: 'muszla', english: ['shell'], svgId: 'shell', category: 'travel' },
      { id: 't17', polish: 'góra', english: ['mountain'], svgId: 'mountain', category: 'travel' },
      { id: 't18', polish: 'namiot', english: ['tent'], svgId: 'tent', category: 'travel' },
      { id: 't19', polish: 'ognisko', english: ['campfire'], svgId: 'campfire', category: 'travel' },
      { id: 't20', polish: 'łódka', english: ['boat'], svgId: 'boat', category: 'travel' },
      { id: 't21', polish: 'samolot', english: ['airplane'], svgId: 'airplane', category: 'travel' },
      { id: 't22', polish: 'pociąg', english: ['train'], svgId: 'train', category: 'travel' },
      { id: 't23', polish: 'autobus', english: ['bus'], svgId: 'bus', category: 'travel' },
      { id: 't24', polish: 'rower', english: ['bicycle'], svgId: 'bicycle', category: 'travel' },
      { id: 't25', polish: 'samochód', english: ['car'], svgId: 'car', category: 'travel' },
      { id: 't26', polish: 'taksówka', english: ['taxi'], svgId: 'taxi', category: 'travel' },
      { id: 't27', polish: 'statek', english: ['ship'], svgId: 'ship', category: 'travel' },
      { id: 't28', polish: 'helikopter', english: ['helicopter'], svgId: 'helicopter', category: 'travel' },
      { id: 't29', polish: 'tramwaj', english: ['tram'], svgId: 'tram', category: 'travel' },
      { id: 't30', polish: 'hotel', english: ['hotel'], svgId: 'hotel', category: 'travel' },
      { id: 't31', polish: 'lotnisko', english: ['airport'], svgId: 'airport', category: 'travel' },
      { id: 't32', polish: 'dworzec', english: ['station'], svgId: 'station', category: 'travel' },
      { id: 't33', polish: 'plaża', english: ['beach'], svgId: 'beach', category: 'travel' },
      { id: 't34', polish: 'morze', english: ['sea'], svgId: 'sea', category: 'travel' },
      { id: 't35', polish: 'las', english: ['forest'], svgId: 'forest', category: 'travel' },
      { id: 't36', polish: 'wyspa', english: ['island'], svgId: 'island', category: 'travel' },
      { id: 't37', polish: 'latarnia morska', english: ['lighthouse'], svgId: 'lighthouse', category: 'travel' },
      { id: 't38', polish: 'zamek', english: ['castle'], svgId: 'castle', category: 'travel' },
      { id: 't39', polish: 'most', english: ['bridge'], svgId: 'bridge', category: 'travel' },
      { id: 't40', polish: 'basen', english: ['swimming pool'], svgId: 'swimming pool', category: 'travel' },
      { id: 't41', polish: 'torba', english: ['bag'], svgId: 'bag', category: 'travel' },
      { id: 't42', polish: 'krem z filtrem', english: ['sunscreen'], svgId: 'sunscreen', category: 'travel' },
      { id: 't43', polish: 'pocztówka', english: ['postcard'], svgId: 'postcard', category: 'travel' },
      { id: 't44', polish: 'klapki', english: ['flip-flops'], svgId: 'flip-flops', category: 'travel' },
      { id: 't45', polish: 'pamiątka', english: ['souvenir'], svgId: 'souvenir', category: 'travel' },
      { id: 't46', polish: 'śpiwór', english: ['sleeping bag'], svgId: 'sleeping bag', category: 'travel' },
      { id: 't47', polish: 'latarka', english: ['flashlight'], svgId: 'flashlight', category: 'travel' },
      { id: 't48', polish: 'prom', english: ['ferry'], svgId: 'ferry', category: 'travel' },
      { id: 't49', polish: 'kemping', english: ['camping'], svgId: 'camping', category: 'travel' },
      { id: 't50', polish: 'podróżnik', english: ['traveler'], svgId: 'traveler', category: 'travel' },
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