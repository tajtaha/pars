/**
 * localStorage helpers with legacy-key migration and quota/security fallbacks.
 */
export function readStorageWithLegacy(key, legacyKey) {
  try {
    const current = window.localStorage.getItem(key);
    if (current !== null) return current;
    const legacy = window.localStorage.getItem(legacyKey);
    if (legacy !== null) {
      window.localStorage.setItem(key, legacy);
      return legacy;
    }
  } catch {
    // Storage can be unavailable; callers fall back to defaults.
  }
  return null;
}
