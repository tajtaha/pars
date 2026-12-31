/**
 * Persian proverbs explorer with revealable meanings and a small recall quiz.
 */
import React, { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { proverbs } from "../data/proverbs.js";
import "../../css/proverbs.css";

const labels = {
  fa: {
    title: "ضرب‌المثل‌های فارسی", intro: "ضرب‌المثل‌های رایج فارسی را با معنای آن‌ها و برابرهای انگلیسی بخوان.",
    search: "جست‌وجو در ضرب‌المثل‌ها", placeholder: "واژه‌ای در مثل یا معنا…", empty: "مثلی با این جست‌وجو پیدا نشد.",
    show: "نمایش معنا", hide: "پنهان‌کردن معنا", literal: "ترجمهٔ لفظی", meaning: "معنا", count: "مثل نمایش‌داده‌شده",
    quizTitle: "آزمون کوتاه", quizIntro: "یک مثل را ببین و معنای درست را انتخاب کن.", start: "شروع آزمون",
    correct: "درست است.", wrong: "درست نیست؛ معنای درست نمایش داده شد.", next: "مثل بعدی", score: "امتیاز"
  },
  en: {
    title: "Persian Proverbs", intro: "Read common Persian proverbs with their meanings and English renderings.",
    search: "Search proverbs", placeholder: "A word in the proverb or meaning…", empty: "No proverb matches this search.",
    show: "Show meaning", hide: "Hide meaning", literal: "Literal rendering", meaning: "Meaning", count: "proverbs shown",
    quizTitle: "Short quiz", quizIntro: "See a proverb and pick the meaning that fits.", start: "Start quiz",
    correct: "Correct.", wrong: "Not quite; the right meaning is shown.", next: "Next proverb", score: "Score"
  }
};

function buildQuiz() {
  const picks = [...proverbs].sort(() => Math.random() - 0.5).slice(0, 5);
  return picks.map((item) => {
    const others = proverbs.filter((p) => p.id !== item.id).sort(() => Math.random() - 0.5).slice(0, 2).map((p) => p.meaning);
    return { item, options: [item.meaning, ...others].sort(() => Math.random() - 0.5) };
  });
}

export default function ProverbsPage({ language }) {
  const text = labels[language];
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState("");
  const [quiz, setQuiz] = useState(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState("");
  const [score, setScore] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return proverbs;
    return proverbs.filter((p) => [p.fa, p.en, p.meaning.fa, p.meaning.en].join(" ").toLowerCase().includes(q));
  }, [query]);

  const current = quiz?.[index];
  function startQuiz() { setQuiz(buildQuiz()); setIndex(0); setPicked(""); setScore(0); }
  function answer(option) {
    if (picked) return;
    setPicked(option);
    if (option.en === current.item.meaning.en) setScore((s) => s + 1);
  }
  function nextQuestion() {
    if (index + 1 >= (quiz?.length || 0)) { setQuiz(null); return; }
    setIndex((i) => i + 1); setPicked("");
  }

  return (
    <>
      <PageHero language={language} pageId="proverbs" title={text.title} description={text.intro} />
      <div className="proverbs-main section-wrap">
        <div className="proverbs-toolbar">
          <label>
            <span>{text.search}</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={text.placeholder} />
          </label>
          <span className="proverbs-count">{new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(filtered.length)} {text.count}</span>
        </div>
        {filtered.length === 0 && <p role="status">{text.empty}</p>}
        <ul className="proverbs-list">
          {filtered.map((proverb) => (
            <li key={proverb.id} className="proverb-card">
              <blockquote lang="fa" dir="rtl">{proverb.fa}</blockquote>
              <p className="proverb-literal">{text.literal}: <span lang="en">{proverb.en}</span></p>
              {openId === proverb.id && <p className="proverb-meaning">{text.meaning}: {proverb.meaning[language]}</p>}
              <button type="button" onClick={() => setOpenId(openId === proverb.id ? "" : proverb.id)}>
                {openId === proverb.id ? text.hide : text.show}
              </button>
            </li>
          ))}
        </ul>
        <section className="proverbs-quiz" aria-labelledby="proverbs-quiz-title">
          <h2 id="proverbs-quiz-title">{text.quizTitle}</h2>
          {!current && <><p>{text.quizIntro}</p>{quiz === null && <button type="button" onClick={startQuiz}>{text.start}</button>}</>}
          {current && (
            <div>
              <blockquote lang="fa" dir="rtl">{current.item.fa}</blockquote>
              <div className="proverbs-options">
                {current.options.map((option) => (
                  <button key={option.en} type="button" disabled={Boolean(picked)} onClick={() => answer(option)}
                    className={picked && option.en === current.item.meaning.en ? "is-correct" : picked === option ? "is-wrong" : ""}>
                    {option[language]}
                  </button>
                ))}
              </div>
              {picked && <p role="status">{picked.en === current.item.meaning.en ? text.correct : text.wrong}</p>}
              {picked && <button type="button" onClick={nextQuestion}>{text.next}</button>}
              <p className="proverbs-score">{text.score}: {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(score)}</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
