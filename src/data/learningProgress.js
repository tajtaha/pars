// Learning-path progress is stored on this device only. Nothing is sent
// anywhere and there is no account: the state describes this browser.
const STORAGE_KEY = "irannegasht-learn-progress";

function emptyState() {
  return { version: 1, steps: {}, startedAt: "", updatedAt: "" };
}

export function readProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || typeof parsed.steps !== "object" || !parsed.steps) {
      return emptyState();
    }
    return {
      version: 1,
      steps: parsed.steps,
      startedAt: typeof parsed.startedAt === "string" ? parsed.startedAt : "",
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : ""
    };
  } catch {
    return emptyState();
  }
}

function writeProgress(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The checkbox still reflects the click for this page view.
  }
}

export function stepKey(pathId, pageId) {
  return `${pathId}:${pageId}`;
}

export function isStepDone(state, pathId, pageId) {
  return Boolean(state?.steps?.[stepKey(pathId, pageId)]);
}

export function toggleStep(pathId, pageId, done) {
  const state = readProgress();
  const key = stepKey(pathId, pageId);
  const next = { ...state.steps };
  if (done) next[key] = true;
  else delete next[key];
  const now = new Date().toISOString();
  const updated = {
    version: 1,
    steps: next,
    startedAt: state.startedAt || now,
    updatedAt: now
  };
  writeProgress(updated);
  return updated;
}

export function resetProgress() {
  const state = emptyState();
  writeProgress(state);
  return state;
}

export function countDone(state, paths) {
  return paths.reduce(
    (total, path) => total + path.steps.filter((pageId) => isStepDone(state, path.id, pageId)).length,
    0
  );
}

export function countSteps(paths) {
  return paths.reduce((total, path) => total + path.steps.length, 0);
}

export function pathDoneCount(state, path) {
  return path.steps.filter((pageId) => isStepDone(state, path.id, pageId)).length;
}

export function badgeFor(done, total, language) {
  const labels = language === "en"
    ? ["Not started", "First steps", "Explorer", "Pathfinder", "All paths complete"]
    : ["آغازنشده", "نخستین گام‌ها", "کاوشگر", "راه‌بلد", "همهٔ مسیرها"];
  if (!done) return labels[0];
  if (done >= total) return labels[4];
  if (done >= Math.ceil(total * 0.6)) return labels[3];
  if (done >= Math.ceil(total * 0.3)) return labels[2];
  return labels[1];
}
