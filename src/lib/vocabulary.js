// The quiz word list (Grade 3 updated list), grouped into 6 levels.
export const LEVELS = [
  {
    id: 1,
    title: "Numbers 1",
    titleHe: "מספרים א׳",
    emoji: "🌱",
    words: [
      { en: "zero", he: "אפס" },
      { en: "one", he: "אחת" },
      { en: "two", he: "שתיים" },
      { en: "three", he: "שלוש" },
      { en: "four", he: "ארבע" },
      { en: "five", he: "חמש" },
      { en: "six", he: "שש" },
    ],
  },
  {
    id: 2,
    title: "Numbers 2",
    titleHe: "מספרים ב׳",
    emoji: "🔢",
    words: [
      { en: "seven", he: "שבע" },
      { en: "eight", he: "שמונה" },
      { en: "nine", he: "תשע" },
      { en: "ten", he: "עשר" },
      { en: "eleven", he: "אחת עשרה" },
      { en: "twelve", he: "שתים עשרה" },
    ],
  },
  {
    id: 3,
    title: "Words and Phrases",
    titleHe: "מילים וביטויים",
    emoji: "💬",
    words: [
      { en: "and", he: "ו־ / וגם" },
      { en: "bad", he: "רע" },
      { en: "end", he: "סוף" },
      { en: "look", he: "הסתכלו" },
      { en: "I am", he: "אני" },
    ],
  },
  {
    id: 4,
    title: "Family and People",
    titleHe: "משפחה ואנשים",
    emoji: "👨‍👩‍👧",
    words: [
      { en: "mom", he: "אמא" },
      { en: "dad", he: "אבא" },
      { en: "grandma", he: "סבתא" },
      { en: "grandpa", he: "סבא" },
      { en: "boy", he: "ילד" },
      { en: "girl", he: "ילדה" },
      { en: "brother", he: "אח" },
      { en: "sister", he: "אחות" },
      { en: "Ann", he: "אן (שם)" },
    ],
  },
  {
    id: 5,
    title: "Things and Body",
    titleHe: "חפצים וגוף",
    emoji: "🎒",
    words: [
      { en: "bag", he: "תיק" },
      { en: "bed", he: "מיטה" },
      { en: "book", he: "ספר" },
      { en: "nose", he: "אף" },
    ],
  },
  {
    id: 6,
    title: "Food and Animals",
    titleHe: "אוכל ובעלי חיים",
    emoji: "🍎",
    words: [
      { en: "apple", he: "תפוח" },
      { en: "avocado", he: "אבוקדו" },
      { en: "banana", he: "בננה" },
      { en: "egg", he: "ביצה" },
      { en: "dog", he: "כלב" },
      { en: "cat", he: "חתול" },
    ],
  },
];

export const ALL_WORDS = LEVELS.flatMap((level) => level.words);

export function getLevel(id) {
  return LEVELS.find((level) => String(level.id) === String(id)) ?? null;
}