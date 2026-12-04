import test from "node:test";
import assert from "node:assert/strict";
import { poetQuizQuestions } from "./data/poetquiz.js";
import { scorePoetQuiz } from "./poetquiz.js";

test("poet quiz awards the selected poet's configured weights", () => {
  const result = scorePoetQuiz(Array(8).fill(2));
  assert.equal(result.poet.id, "ferdowsi");
  assert.equal(result.scores.ferdowsi, 8);
});

test("poet quiz keeps ties deterministic", () => {
  const result = scorePoetQuiz([]);
  assert.equal(result.poet.id, "hafez");
});

test("every poet can be reached by at least one answer path", () => {
  const winners = new Set();
  function explore(questionIndex, answers) {
    if (questionIndex === poetQuizQuestions.length) {
      winners.add(scorePoetQuiz(answers).poet.id);
      return;
    }
    poetQuizQuestions[questionIndex].options.forEach((_, optionIndex) => {
      explore(questionIndex + 1, [...answers, optionIndex]);
    });
  }
  explore(0, []);
  assert.deepEqual([...winners].sort(), ["ferdowsi", "hafez", "khayyam", "rumi", "saadi"]);
});
