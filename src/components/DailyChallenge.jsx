/**
 * Deterministic daily question card with a locally stored streak.
 */
import React, { useMemo, useState } from "react";
import { dateKey, optionOrderForDate, previousDateKey, questionForDate } from "../../js/daily.js";
import Icon from "./Icon.jsx";
import "../../css/daily.css";

const DAILY_KEY = "irannegasht-daily-answer";
const STREAK_KEY = "irannegasht-daily-streak";

function readToday(key) {
  try {
    const raw = window.localStorage.getItem(DAILY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.date === key && Number.isInteger(parsed.choice) ? parsed : null;
  } catch {
    return null;
  }
}

function readStreak() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STREAK_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return { version: 1, lastDate: "", streak: 0, best: 0 };
    return {
      version: 1,
      lastDate: typeof parsed.lastDate === "string" ? parsed.lastDate : "",
      streak: Number.isInteger(parsed.streak) ? parsed.streak : 0,
      best: Number.isInteger(parsed.best) ? parsed.best : 0
    };
  } catch {
    return { version: 1, lastDate: "", streak: 0, best: 0 };
  }
}

const labels = {
  fa: {
    kicker: "چالش امروز",
    title: "یک پرسش، هر روز",
    intro: "هر روز یک پرسش از بانک آزمون سایت؛ پاسخ و توضیح همان‌جا می‌آید.",
    correct: "درست بود.",
    wrong: "پاسخ درست این بود:",
    why: "چرا؟",
    done: "فردا یک پرسش تازه می‌آید.",
    streak: (n) => `${new Intl.NumberFormat("fa-IR").format(n)} روز پیاپی`,
    best: (n) => `بهترین: ${new Intl.NumberFormat("fa-IR").format(n)}`,
    full: "آزمون کامل",
    choose: "یکی را انتخاب کن"
  },
  en: {
    kicker: "Daily challenge",
    title: "One question a day",
    intro: "Each day brings one question from the site's quiz bank; the answer and explanation appear right here.",
    correct: "That is correct.",
    wrong: "The correct answer was:",
    why: "Why?",
    done: "A new question arrives tomorrow.",
    streak: (n) => `${n} day${n === 1 ? "" : "s"} in a row`,
    best: (n) => `Best: ${n}`,
    full: "Full quiz",
    choose: "Choose one"
  }
};

export default function DailyChallenge({ language, pageId = "home", className = "" }) {
  const isEnglish = language === "en";
  const t = labels[language];
  const key = dateKey();
  const question = useMemo(() => questionForDate(key), [key]);
  const order = useMemo(() => optionOrderForDate(key, question?.options[language].length || 0), [key, language, question]);
  const [answer, setAnswer] = useState(() => readToday(key));
  const [streak, setStreak] = useState(() => readStreak());

  if (!question) return null;
  const options = question.options[language];
  const correctLabel = options[question.correct];
  const answered = Boolean(answer);

  function choose(index) {
    if (answered) return;
    const isCorrect = index === question.correct;
    const nextStreak = readStreak();
    if (nextStreak.lastDate !== key) {
      const continued = nextStreak.lastDate === previousDateKey();
      const value = continued ? nextStreak.streak + 1 : 1;
      const updated = { version: 1, lastDate: key, streak: value, best: Math.max(nextStreak.best, value) };
      try {
        window.localStorage.setItem(STREAK_KEY, JSON.stringify(updated));
        window.localStorage.setItem(DAILY_KEY, JSON.stringify({ date: key, choice: index, correct: isCorrect }));
      } catch {
        // The answer still shows for this page view when storage is blocked.
      }
      setStreak(updated);
    }
    setAnswer({ date: key, choice: index, correct: isCorrect });
  }

  return (
    <section className={`daily ${className}`.trim()} aria-labelledby="daily-title">
      <div className="daily-copy">
        <p className="section-kicker">{t.kicker}</p>
        <h2 id="daily-title">{t.title}</h2>
        <p className="daily-intro">{t.intro}</p>
        <p className="daily-streak">
          <Icon name="sparkle" size={15} />
          <span>{t.streak(streak.streak)}</span>
          {streak.best > 0 && <span className="daily-best">{t.best(streak.best)}</span>}
        </p>
      </div>
      <div className="daily-card">
        <p className="daily-topic">{question.topicTitle[language]}</p>
        <p className="daily-question">{question.question[language]}</p>
        <div className="daily-options" role="group" aria-label={t.choose}>
          {order.map((optionIndex) => {
            const chosen = answer?.choice === optionIndex;
            const correct = answered && optionIndex === question.correct;
            return (
              <button
                key={optionIndex}
                type="button"
                className={`daily-option${correct ? " is-correct" : ""}${chosen && !correct ? " is-wrong" : ""}`}
                aria-pressed={chosen}
                disabled={answered}
                onClick={() => choose(optionIndex)}
              >
                {options[optionIndex]}
              </button>
            );
          })}
        </div>
        <div className="daily-result" role="status" aria-live="polite">
          {answered && (
            <>
              <p className={answer.correct ? "is-correct" : "is-wrong"}>
                {answer.correct ? t.correct : <>{t.wrong} <strong>{correctLabel}</strong>.</>}
              </p>
              <p className="daily-why"><strong>{t.why}</strong> {question.explanation[language]}</p>
              <p className="daily-next">{t.done}</p>
            </>
          )}
        </div>
        <a className="daily-link" href={pageId === "home" || pageId === "not-found" ? "pages/quiz.html" : "./quiz.html"}>
          {t.full} <Icon name={isEnglish ? "arrowRight" : "arrowLeft"} size={15} />
        </a>
      </div>
    </section>
  );
}
