import { readStorageWithLegacy } from "./storage.js";

const storageKey = "irannegasht-alphabet-learned";
const legacyStorageKey = "pars-alphabet-learned";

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

export function getPersianSpeechVoice(voices) {
  return voices.find((voice) => /^fa(?:-|$)/i.test(voice.lang.replace(/_/g, "-"))) || null;
}

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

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
