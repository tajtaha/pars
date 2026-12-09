import { getJalaliDateParts } from "./today.js";
import { readStorageWithLegacy } from "./storage.js";

const storageKey = "irannegasht-season-override";
const legacyStorageKey = "pars-season-override";
const allowedOverrides = new Set(["auto", "spring", "summer", "autumn", "winter", "nowruz", "yalda"]);

export function getSeasonForDate(date = new Date()) {
  const { month, day } = getJalaliDateParts(date);
  if (month === 1 && day <= 13) return "nowruz";
  if (month === 9 && day >= 29) return "yalda";
  if (month <= 3) return "spring";
  if (month <= 6) return "summer";
  if (month <= 9) return "autumn";
  return "winter";
}

export function readSeasonOverride() {
  try {
    const stored = readStorageWithLegacy(storageKey, legacyStorageKey);
    return allowedOverrides.has(stored) ? stored : "auto";
  } catch {
    return "auto";
  }
}

export function saveSeasonOverride(value) {
  if (!allowedOverrides.has(value)) return false;
  try {
    window.localStorage.setItem(storageKey, value);
    return true;
  } catch {
    return false;
  }
}
