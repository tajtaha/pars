/**
 * Local page-visit counters and reset. No analytics server is involved.
 */
import { pages } from "./pages.js";

// Visit counts are kept on the visitor's own device. There is no server,
// analytics service, cookie, or fingerprinting here: the numbers describe
// this browser only and are labelled that way wherever they are shown.
const STORAGE_KEY = "irannegasht-visits";
const aliases = {
  "pattern-studio": "pattern",
  "haft-sin": "haftsin",
  "news-article": "news",
  "recipe": "cuisine",
  "era": "today"
};

function emptyStats() {
  return { version: 1, total: 0, pages: {}, firstVisit: "", lastVisit: "" };
}

export function readVisitStats() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStats();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return emptyStats();
    return {
      version: 1,
      total: Number.isFinite(parsed.total) ? parsed.total : 0,
      pages: parsed.pages && typeof parsed.pages === "object" ? parsed.pages : {},
      firstVisit: typeof parsed.firstVisit === "string" ? parsed.firstVisit : "",
      lastVisit: typeof parsed.lastVisit === "string" ? parsed.lastVisit : ""
    };
  } catch {
    return emptyStats();
  }
}

export function recordVisit(pageId) {
  if (!pageId || pageId === "not-found") return;
  const id = aliases[pageId] || pageId;
  const stats = readVisitStats();
  const now = new Date().toISOString();
  stats.total += 1;
  stats.pages[id] = (Number(stats.pages[id]) || 0) + 1;
  if (!stats.firstVisit) stats.firstVisit = now;
  stats.lastVisit = now;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // A blocked storage area simply means this visit is not counted.
  }
}

export function resetVisitStats() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to do when storage is unavailable.
  }
}

export function pageLabel(pageId, language) {
  const page = pages.find((item) => item.id === pageId);
  if (page) return language === "en" ? page.en : page.fa;
  const fallback = {
    home: { fa: "خانه", en: "Home" },
    news: { fa: "تازه‌ها", en: "News & Stories" }
  };
  return fallback[pageId]?.[language] || pageId;
}
