import test from "node:test";
import assert from "node:assert/strict";
import { learningPaths } from "../src/data/learningPaths.js";
import {
  badgeFor,
  countDone,
  countSteps,
  isStepDone,
  pathDoneCount,
  readProgress,
  resetProgress,
  toggleStep
} from "../src/data/learningProgress.js";

function installStorage() {
  const values = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (key) => (values.has(key) ? values.get(key) : null),
      setItem: (key, value) => values.set(key, String(value)),
      removeItem: (key) => values.delete(key)
    }
  };
}

test("steps toggle on and off and survive a read", () => {
  installStorage();
  assert.equal(readProgress().steps["persian-letters:alphabet"], undefined);
  toggleStep("persian-letters", "alphabet", true);
  assert.equal(readProgress().steps["persian-letters:alphabet"], true);
  toggleStep("persian-letters", "alphabet", false);
  assert.equal(readProgress().steps["persian-letters:alphabet"], undefined);
  delete globalThis.window;
});

test("counts and badges follow the stored steps", () => {
  installStorage();
  assert.equal(countDone(readProgress(), learningPaths), 0);
  toggleStep("persian-letters", "alphabet", true);
  toggleStep("persian-letters", "name", true);
  const state = readProgress();
  assert.equal(countDone(state, learningPaths), 2);
  const path = learningPaths.find((item) => item.id === "persian-letters");
  assert.equal(pathDoneCount(state, path), 2);
  assert.ok(isStepDone(state, "persian-letters", "name"));
  assert.equal(badgeFor(0, countSteps(learningPaths), "en"), "Not started");
  assert.equal(badgeFor(countSteps(learningPaths), countSteps(learningPaths), "en"), "All paths complete");
  resetProgress();
  assert.equal(countDone(readProgress(), learningPaths), 0);
  delete globalThis.window;
});

test("damaged storage falls back to an empty state", () => {
  installStorage();
  window.localStorage.setItem("irannegasht-learn-progress", "{not json");
  assert.equal(countDone(readProgress(), learningPaths), 0);
  delete globalThis.window;
});
