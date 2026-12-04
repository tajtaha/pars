const storageKey = "pars-shahnameh-progress";

export function readShahnamehProgress(stories) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey) || "null");
    const records = {};
    for (const story of stories) {
      const record = stored?.[story.id];
      if (!record || typeof record.sceneId !== "string" || !Array.isArray(record.visited)) continue;
      const validIds = new Set(story.scenes.map((scene) => scene.id));
      if (!validIds.has(record.sceneId)) continue;
      const visited = record.visited.filter((sceneId) => validIds.has(sceneId));
      if (!visited.includes(record.sceneId)) visited.push(record.sceneId);
      records[story.id] = {
        sceneId: record.sceneId,
        visited
      };
    }
    return { records, failed: false };
  } catch {
    return { records: {}, failed: true };
  }
}

export function saveShahnamehProgress(storyId, sceneId, visited) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
    const next = stored && typeof stored === "object" && !Array.isArray(stored) ? stored : {};
    next[storyId] = { sceneId, visited };
    window.localStorage.setItem(storageKey, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}
