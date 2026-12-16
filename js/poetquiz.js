/**
 * Poet-quiz scoring, weighting, and tie-breaking.
 */
import { poetProfiles, poetQuizQuestions } from "./data/poetquiz.js";

// Adjust each option's weights in poetquiz.js to tune the match.
export function scorePoetQuiz(answers, questions = poetQuizQuestions) {
  const scores = Object.fromEntries(poetProfiles.map((poet) => [poet.id, 0]));
  const reasons = Object.fromEntries(poetProfiles.map((poet) => [poet.id, []]));

  answers.forEach((optionIndex, questionIndex) => {
    const option = questions[questionIndex]?.options[optionIndex];
    if (!option) return;
    Object.entries(option.weights).forEach(([poetId, weight]) => {
      if (!(poetId in scores)) return;
      scores[poetId] += weight;
      if (option.reasons[poetId]) reasons[poetId].push(option.reasons[poetId]);
    });
  });

  const winner = poetProfiles.reduce((best, poet) => (
    scores[poet.id] > scores[best.id] ? poet : best
  ), poetProfiles[0]);

  return { poet: winner, scores, reason: reasons[winner.id][0] || null };
}
