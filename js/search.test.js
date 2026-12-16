import test from "node:test";
import assert from "node:assert/strict";
import { ALIAS_GROUPS, foldSearchText, normalizeSearch } from "../js/search.js";

test("folding unifies Persian and Arabic letter forms", () => {
  assert.equal(normalizeSearch("كتاب"), normalizeSearch("کتاب"));
  assert.equal(normalizeSearch("علي"), normalizeSearch("علی"));
  assert.equal(normalizeSearch("احمد"), normalizeSearch("أحمد"));
  assert.equal(normalizeSearch("أحمد"), normalizeSearch("إحمد"));
});

test("folding removes diacritics, tatweel, and zero-width joiners", () => {
  assert.equal(normalizeSearch("حَافِظ"), "hafez");
  assert.equal(normalizeSearch("هفت‌سین"), "haft sin");
  assert.equal(normalizeSearch("کــتاب"), normalizeSearch("کتاب"));
  assert.equal(normalizeSearch("Hāfez"), "hafez");
  assert.equal(normalizeSearch("Shāhnāmeh"), "shahnameh");
});

test("punctuation and apostrophes do not block a match", () => {
  assert.equal(normalizeSearch("Sa'di"), "saadi");
  assert.equal(normalizeSearch("Takht-e Jamshid"), "persepolis");
  assert.equal(normalizeSearch("Haft-Sin"), "haft sin");
  assert.equal(normalizeSearch("  Nowruz!  "), "nowruz");
});

test("spelling variants share one canonical token", () => {
  for (const group of ALIAS_GROUPS) {
    const canonical = normalizeSearch(group[0]);
    for (const alias of group) {
      assert.equal(normalizeSearch(alias), canonical, `"${alias}" should fold to "${canonical}"`);
    }
  }
});

test("a Persian query reaches the English spelling and the reverse", () => {
  const haystack = normalizeSearch("Fal-e Hafez with real couplets from Ganjoor");
  assert.ok(haystack.includes(normalizeSearch("حافظ")));

  const persian = normalizeSearch("تخت جمشید در دورهٔ هخامنشی");
  assert.ok(persian.includes(normalizeSearch("Persepolis")));
  assert.ok(persian.includes(normalizeSearch("Achaemenid")));
});

test("multi-word queries keep their word order and meaning", () => {
  assert.equal(normalizeSearch("Naqsh-e Jahan Square"), "naqsh e jahan square");
  assert.equal(normalizeSearch("Chaharshanbe Suri"), "chaharshanbe suri");
  assert.equal(normalizeSearch("شب یلدا"), "yalda");
});

test("unrelated words are not rewritten", () => {
  assert.equal(normalizeSearch("gallery"), "gallery");
  assert.equal(normalizeSearch("موسیقی"), "موسیقی");
  assert.equal(normalizeSearch("tar"), "tar");
});

test("empty and junk input normalise to an empty string", () => {
  assert.equal(normalizeSearch(""), "");
  assert.equal(normalizeSearch("   "), "");
  assert.equal(normalizeSearch("…!?"), "");
  assert.equal(normalizeSearch(null), "");
  assert.equal(foldSearchText(undefined), "");
});
