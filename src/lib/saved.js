const KEY = "irannegasht:saved:v1";

export function readSaved() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSaved(items) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("irannegasht:saved-changed"));
  } catch {
    // Storage can be blocked; saving is best-effort.
  }
}

export function toggleSaved(item) {
  const items = readSaved();
  const exists = items.some((entry) => entry.id === item.id);
  const next = exists ? items.filter((entry) => entry.id !== item.id) : [{ ...item, savedAt: Date.now() }, ...items];
  writeSaved(next);
  return next;
}

export function isSaved(id) {
  return readSaved().some((entry) => entry.id === id);
}
