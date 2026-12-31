/**
 * Daily ritual: one sourced fact, one Hafez verse, and one quiz question,
 * with a local streak kept in the browser.
 */
import React, { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { hafezEntries } from "../../js/data/hafez.js";
import { todayFallbackFacts } from "../../js/data/today.js";
import { quizTopics } from "../../js/data/quiz.js";
import "../../css/ritual.css";

const STREAK_KEY = "irannegasht:ritual:v1";

const labels = {
  fa: {
    title: "آیینِ روز", intro: "هر روز یک نکته، یک بیت و یک پرسش؛ دو دقیقه برای ایران.",
    fact: "نکتهٔ امروز", verse: "بیتِ امروز", quiz: "پرسش امروز", showMeaning: "نمایش معنا", hideMeaning: "پنهان کردن معنا",
    source: "منبع", correct: "درست است.", wrong: "درست نیست.", done: "امروز را کامل کردم", doneAlready: "امروز کامل شده است.",
    streak: "روز پیاپی", best: "بهترین رکورد", share: "هم‌رسانی نتیجه"
  },
  en: {
    title: "Daily Ritual", intro: "One fact, one verse, and one question each day — two minutes for Iran.",
    fact: "Today's fact", verse: "Today's verse", quiz: "Today's question", showMeaning: "Show meaning", hideMeaning: "Hide meaning",
    source: "Source", correct: "Correct.", wrong: "Not quite.", done: "Mark today done", doneAlready: "Today is done.",
    streak: "day streak", best: "Best streak", share: "Share result"
  }
};

function dayNumber(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function readStreak() {
  try {
    const data = JSON.parse(window.localStorage.getItem(STREAK_KEY) || "{}");
    return { count: Number(data.count) || 0, best: Number(data.best) || 0, last: data.last || "" };
  } catch {
    return { count: 0, best: 0, last: "" };
  }
}

export default function DailyRitualPage({ language }) {
  const text = labels[language];
  const isEnglish = language === "en";
  const today = dayNumber();
  const fact = todayFallbackFacts[today % todayFallbackFacts.length];
  const verseEntry = hafezEntries[today % hafezEntries.length];
  const allQuestions = useMemo(() => quizTopics.flatMap((topic) => topic.questions.map((q) => ({ ...q, topic: topic.id }))), []);
  const question = allQuestions[today % allQuestions.length];
  const [showMeaning, setShowMeaning] = useState(false);
  const [picked, setPicked] = useState("");
  const [streak, setStreak] = useState(() => typeof window === "undefined" ? { count: 0, best: 0, last: "" } : readStreak());

  const todayK = dayKey();
  const doneToday = streak.last === todayK;
  const answered = picked !== "";

  function markDone() {
    if (doneToday) return;
    const yesterday = dayKey(new Date(Date.now() - 86400000));
    const count = streak.last === yesterday ? streak.count + 1 : 1;
    const next = { count, best: Math.max(streak.best, count), last: todayK };
    setStreak(next);
    try { window.localStorage.setItem(STREAK_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
  }

  async function share() {
    const data = { title: isEnglish ? "Iran Negasht — Daily Ritual" : "ایران نگاشت — آیین روز", text: isEnglish ? `I'm on a ${streak.count}-day streak of Iranian culture on Iran Negasht.` : `${streak.count} روز پیاپی با ایران نگاشت;`, url: "https://irannegasht.ir/pages/daily-ritual.html" };
    try {
      if (navigator.share) await navigator.share(data);
      else await navigator.clipboard.writeText(`${data.text} ${data.url}`);
    } catch { /* cancelled */ }
  }

  return (
    <>
      <PageHero language={language} pageId="daily-ritual" title={text.title} description={text.intro} />
      <div className="ritual-main section-wrap">
        <div className="ritual-streak">
          <div><strong>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(streak.count)}</strong><span>{text.streak}</span></div>
          <div><strong>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(streak.best)}</strong><span>{text.best}</span></div>
          <button type="button" onClick={markDone} disabled={doneToday}>{doneToday ? text.doneAlready : text.done}</button>
          <button type="button" onClick={share}>{text.share}</button>
        </div>
        <article className="ritual-card">
          <span className="section-kicker">{text.fact}</span>
          <p>{isEnglish ? fact.en : fact.fa}</p>
          <a href={fact.source} target="_blank" rel="noreferrer">{text.source} ↗</a>
        </article>
        <article className="ritual-card ritual-verse">
          <span className="section-kicker">{text.verse}</span>
          <blockquote lang="fa" dir="rtl">{verseEntry.text}</blockquote>
          <button type="button" onClick={() => setShowMeaning((v) => !v)}>{showMeaning ? text.hideMeaning : text.showMeaning}</button>
          {showMeaning && <p>{verseEntry.explanation[language]} <a href={verseEntry.source} target="_blank" rel="noreferrer">{verseEntry.reference[language]}</a></p>}
        </article>
        <article className="ritual-card">
          <span className="section-kicker">{text.quiz}</span>
          <p className="ritual-question">{question.question[language]}</p>
          <div className="ritual-options">
            {question.options[language].map((option, index) => (
              <button key={option} type="button" disabled={answered} onClick={() => setPicked(String(index))}
                className={answered && index === question.correct ? "is-correct" : answered && picked === String(index) ? "is-wrong" : ""}>
                {option}
              </button>
            ))}
          </div>
          {answered && <p role="status">{Number(picked) === question.correct ? text.correct : text.wrong} {question.explanation[language]}</p>}
        </article>
      </div>
    </>
  );
}
