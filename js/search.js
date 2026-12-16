// Search folding shared by the header autocomplete and its tests.
//
// Two jobs:
//   1. Make text comparable: normalise the Latin and Persian alphabets, strip
//      diacritics and punctuation, and collapse whitespace.
//   2. Map well-known spelling variants to one token, so "Hafiz", "Hāfez",
//      "حافظ", and "Hafez" all reach the same entries. The mapping is applied
//      to both the query and the searchable text, which is what makes a
//      Persian query find an English-titled entry and the other way round.

// The first spelling in each group is the canonical token. Every group must be
// internally consistent: a spelling may only appear in one group.
const ALIAS_GROUPS = [
  ["hafez", "hafiz", "حافظ"],
  ["shahnameh", "shahname", "shahnama", "شاهنامه"],
  ["ferdowsi", "firdausi", "ferdousi", "فردوسی"],
  ["persepolis", "takht jamshid", "takht e jamshid", "تخت جمشید"],
  ["nowruz", "norouz", "noruz", "نوروز"],
  ["yalda", "شب یلدا", "یلدا", "shab e yalda", "shabe yalda"],
  ["isfahan", "esfahan", "اصفهان"],
  ["shiraz", "شیراز"],
  ["tehran", "تهران"],
  ["tabriz", "تبریز"],
  ["yazd", "یزد"],
  ["kashan", "کاشان"],
  ["mashhad", "مشهد"],
  ["rumi", "molana", "mowlana", "molavi", "مولانا", "مولوی"],
  ["saadi", "sadi", "سعدی"],
  ["khayyam", "خیام"],
  ["attar", "عطار"],
  ["nezami", "نظامی"],
  ["haft sin", "haftsin", "haft seen", "هفت سین"],
  ["achaemenid", "hakhamanesh", "hakhamaneshi", "هخامنشی"],
  ["sassanid", "sasanian", "sasanid", "ساسانی"],
  ["safavid", "safavids", "صفوی"],
  ["qajar", "ghajar", "قاجار"],
  ["cyrus", "kurosh", "کوروش"],
  ["zoroastrian", "zoroastrians", "زرتشتی"],
  ["simorgh", "simurgh", "سیمرغ"],
  ["rostam", "رستم"],
  ["chaharshanbe suri", "chaharshanbeh suri", "چهارشنبه سوری"],
  ["sizdah bedar", "sizdeh bedar", "سیزده بدر"],
  ["mehregan", "مهرگان"],
  ["naqsh e jahan", "naqsh jahan", "نقش جهان"],
  ["golestan", "گلستان"],
  ["pahlavi", "پهلوی"],
  ["timurid", "تیموری"],
  ["caravanserai", "caravanserais", "کاروانسرا"],
  ["qanat", "ghanat", "قنات"],
  ["windcatcher", "badgir", "بادگیر"],
  ["muqarnas", "مقرنس"],
  ["setar", "سه تار", "سهتار"],
  ["dotar", "دوتار"],
  ["kamancheh", "کمانچه"],
  ["santur", "سنتور"],
  ["tombak", "تنبک"],
  ["ney", "نی"]
];

// Multi-word aliases ("takt e jamshid") are matched before single words, so a
// query is never split in a way that loses the longer spelling.
const MAX_ALIAS_WORDS = ALIAS_GROUPS.reduce(
  (max, group) => Math.max(max, ...group.map((alias) => foldSearchText(alias).split(" ").length)),
  1
);

/**
 * Lower-level folding: alphabet, diacritics, punctuation, whitespace.
 * Exported because the alias table itself is built from it and the tests use
 * it to prove every alias is stored in its folded form.
 */
export function foldSearchText(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")            // Latin accents: ā, ē, š, č
    .replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]/g, "") // Arabic marks
    .replace(/[\u0640]/g, "")                    // tatweel
    .replace(/[\u200c\u200d\u200e\u200f]/g, " ") // zero-width and direction marks
    .replace(/[\u064a\u0649]/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/[\u0623\u0625\u0622]/g, "ا")
    .replace(/\u0629/g, "ه")
    .replace(/[\u06c0\u06d5]/g, "ه")
    .replace(/['’‘`]/g, "")                      // sa'di → sadi
    .replace(/[^\p{L}\p{N}]+/gu, " ")            // punctuation, hyphens, ×
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

const aliasLookup = new Map();
for (const group of ALIAS_GROUPS) {
  const canonical = foldSearchText(group[0]);
  for (const alias of group) {
    const key = foldSearchText(alias);
    const existing = aliasLookup.get(key);
    if (existing && existing !== canonical) {
      throw new Error(`Search alias "${alias}" maps to both "${existing}" and "${canonical}".`);
    }
    aliasLookup.set(key, canonical);
  }
}

function mapAliases(tokens) {
  const mapped = [];
  for (let index = 0; index < tokens.length;) {
    let consumed = 0;
    for (let width = Math.min(MAX_ALIAS_WORDS, tokens.length - index); width > 1; width -= 1) {
      const canonical = aliasLookup.get(tokens.slice(index, index + width).join(" "));
      if (canonical) {
        mapped.push(canonical);
        consumed = width;
        break;
      }
    }
    if (!consumed) {
      mapped.push(aliasLookup.get(tokens[index]) || tokens[index]);
      consumed = 1;
    }
    index += consumed;
  }
  return mapped;
}

/**
 * Folding used for every comparison in the search box: foldSearchText plus the
 * spelling-variant map. Query and haystack must both pass through this.
 */
export function normalizeSearch(value) {
  const folded = foldSearchText(value);
  if (!folded) return "";
  return mapAliases(folded.split(" ")).join(" ");
}

export { ALIAS_GROUPS };
