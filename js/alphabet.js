/**
 * Persian alphabet letter data and helpers.
 */
import { readStorageWithLegacy } from "./storage.js";

const storageKey = "irannegasht-alphabet-learned";
const legacyStorageKey = "pars-alphabet-learned";

// Learned-letter state is filtered against the current alphabet so an old
// saved list can never point at a letter that no longer exists.
export function readLearnedLetters(letters) {
  try {
    const stored = JSON.parse(readStorageWithLegacy(storageKey, legacyStorageKey) || "[]");
    const validIds = new Set(letters.map((letter) => letter.id));
    return {
      learned: Array.isArray(stored) ? stored.filter((id) => validIds.has(id)) : [],
      failed: false
    };
  } catch {
    return { learned: [], failed: true };
  }
}

export function saveLearnedLetters(learnedIds) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(learnedIds));
    return true;
  } catch {
    return false;
  }
}

// Browsers report speech voices asynchronously; prefer a Persian (fa/fa-IR)
// voice and return null when the device has none so the UI can explain why.
export function getPersianSpeechVoice(voices) {
  return voices.find((voice) => /^fa(?:-|$)/i.test(voice.lang.replace(/_/g, "-"))) || null;
}

// Fisher–Yates shuffle, returning a new array so the source letter list is intact.
function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

// Each question pairs one target letter with three distinct distractors; the
// four options are shuffled so the correct answer is not in a fixed position.
export function createAlphabetTest(letters, questionCount = 5) {
  return shuffled(letters).slice(0, questionCount).map((target) => {
    const distractors = shuffled(letters.filter((letter) => letter.id !== target.id)).slice(0, 3);
    return {
      targetId: target.id,
      targetName: target.name,
      options: shuffled([target, ...distractors])
    };
  });
}
