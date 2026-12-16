/**
 * Deterministic daily-question selection and option rotation.
 */
import { quizTopics } from "./data/quiz.js";

// A single question is chosen per calendar day from the existing quiz bank.
// The choice is deterministic, so every visitor on the same day sees the same
// question without any server or shared state.
const allQuestions = quizTopics.flatMap((topic) =>
  topic.questions.map((question) => ({ ...question, topicId: topic.id, topicTitle: topic.title }))
);

export function dateKey(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function previousDateKey(date = new Date()) {
  return dateKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1));
}

export function dayNumber(key) {
  const [year, month, day] = key.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

export function questionForDate(key) {
  if (!allQuestions.length) return null;
  return allQuestions[((dayNumber(key) % allQuestions.length) + allQuestions.length) % allQuestions.length];
}

// A tiny deterministic shuffle keeps the correct option in a different place
// each day without changing the question bank.
export function optionOrderForDate(key, count) {
  let seed = dayNumber(key) || 1;
  const order = Array.from({ length: count }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

export function questionCount() {
  return allQuestions.length;
}
