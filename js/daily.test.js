import test from "node:test";
import assert from "node:assert/strict";
import { dateKey, optionOrderForDate, previousDateKey, questionCount, questionForDate } from "./daily.js";

test("the daily question is stable for a date and varies across days", () => {
  const first = questionForDate("2026-12-15");
  const again = questionForDate("2026-12-15");
  assert.equal(first.id, again.id);
  const week = new Set();
  for (let day = 10; day <= 20; day += 1) {
    week.add(questionForDate(`2026-12-${String(day).padStart(2, "0")}`).id);
  }
  assert.ok(week.size >= 5, "the daily rotation is not using enough of the bank");
  assert.equal(questionCount(), 20);
});

test("daily options are a full permutation", () => {
  for (const key of ["2026-01-01", "2026-06-30", "2026-12-31"]) {
    const order = optionOrderForDate(key, 4);
    assert.deepEqual([...order].sort((a, b) => a - b), [0, 1, 2, 3]);
  }
});

test("date keys are local and roll back across a month boundary", () => {
  const december = new Date(2026, 11, 1, 12, 0, 0);
  assert.equal(dateKey(december), "2026-12-01");
  assert.equal(previousDateKey(december), "2026-11-30");
});
