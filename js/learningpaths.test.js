import test from "node:test";
import assert from "node:assert/strict";
import { learningPaths } from "../src/data/learningPaths.js";
import { pages } from "../src/data/pages.js";

const pageIds = new Set(pages.map((page) => page.id));

test("every learning-path step points at a real page", () => {
  for (const path of learningPaths) {
    assert.ok(path.steps.length >= 2, `${path.id}: needs at least two steps`);
    for (const step of path.steps) {
      assert.ok(pageIds.has(step), `${path.id}: unknown page "${step}"`);
    }
  }
});

test("learning paths have unique ids and complete bilingual copy", () => {
  const ids = learningPaths.map((path) => path.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate path id");
  for (const path of learningPaths) {
    for (const field of ["title", "audience", "time", "goal", "check"]) {
      assert.ok(path[field]?.fa && path[field]?.en, `${path.id}: ${field} is incomplete`);
    }
  }
});

test("the learn group contains the paths page and at least five tools", () => {
  const learnPages = pages.filter((page) => page.group === "learn").map((page) => page.id);
  assert.ok(learnPages.includes("paths"));
  assert.ok(learnPages.length >= 6, "the Learn & Create group is unexpectedly small");
});
