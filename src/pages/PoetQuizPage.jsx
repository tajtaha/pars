/**
 * Weighted 'which poet?' quiz with deterministic tie-breaking and reachability guarantees.
 */
import React, { useState } from "react";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import { poetQuizQuestions } from "../../js/data/poetquiz.js";
import { scorePoetQuiz } from "../../js/poetquiz.js";
import "../../css/poetquiz.css";

const words = {
  fa: {
    title: "تو کدام شاعر فارسی هستی؟",
    intro: "یک آزمون سبک‌دلانه دربارهٔ سلیقه و حال‌وهوایت؛ برای سرگرمی است، نه آزمون روان‌شناختی.",
    step: "پرسش", choose: "یک پاسخ را انتخاب کن.", back: "پرسش پیشین", next: "ادامه", result: "هم‌نشین شاعرانهٔ تو",
    why: "چرا این نتیجه؟", work: "اثر شناخته‌شده", retry: "شروع دوباره", save: "ذخیرهٔ نتیجه به‌صورت تصویر",
    name: "نام روی کارت", nameHint: "نام", download: "بارگیری تصویر", poetry: "برو به شعر و ادب",
    forFun: "این آزمون فقط برای سرگرمی است و ویژگی‌های شخصیتی را نمی‌سنجد."
  },
  en: {
    title: "Which Persian Poet Are You?",
    intro: "A lighthearted quiz about taste and mood—for fun, not a psychological test.",
    step: "Question", choose: "Choose one answer.", back: "Previous question", next: "Continue", result: "Your poetic match",
    why: "Why you matched", work: "A well-known work", retry: "Try again", save: "Save result as image",
    name: "Name on the card", nameHint: "Your name", download: "Download image", poetry: "Explore poetry",
    forFun: "This quiz is only for fun and does not measure personality traits."
  }
};

function saveResultImage(profile, displayName, language) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 760;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable.");
  context.fillStyle = "#f7f5ef";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#0e4544";
  context.fillRect(42, 42, canvas.width - 84, canvas.height - 84);
  context.strokeStyle = "#efc477";
  context.lineWidth = 3;
  context.strokeRect(70, 70, canvas.width - 140, canvas.height - 140);
  context.textAlign = "center";
  context.direction = language === "fa" ? "rtl" : "ltr";
  context.fillStyle = "#efc477";
  context.font = "600 34px Vazirmatn, sans-serif";
  context.fillText(language === "fa" ? "ایران نگاشت · آزمون سرگرمی" : "IRAN NEGASHT · FOR FUN", 600, 150);
  context.fillStyle = "#fffefa";
  context.font = "700 72px Vazirmatn, sans-serif";
  context.fillText(profile.name[language], 600, 310);
  context.fillStyle = "#efc477";
  context.font = "500 40px Vazirmatn, sans-serif";
  context.fillText(displayName || (language === "fa" ? "هم‌نشین شعر" : "Poetry companion"), 600, 390);
  context.fillStyle = "#f7f5ef";
  context.font = "400 26px Vazirmatn, sans-serif";
  context.fillText(language === "fa" ? "نتیجه‌ای برای سرگرمی، نه آزمون روان‌شناختی" : "A playful match, not a psychological test", 600, 540);
  const link = document.createElement("a");
  link.download = "irannegasht-poet-match.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function PoetQuizPage({ language }) {
  const text = words[language];
  const [answers, setAnswers] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [displayName, setDisplayName] = useState("");
  const [saveError, setSaveError] = useState(false);
  const completed = answers.length === poetQuizQuestions.length;
  const result = completed ? scorePoetQuiz(answers) : null;
  const progress = completed ? 100 : Math.round((questionIndex / poetQuizQuestions.length) * 100);
  const question = poetQuizQuestions[questionIndex];

  function chooseAnswer(optionIndex) {
    setAnswers((current) => [...current.slice(0, questionIndex), optionIndex]);
  }

  function goNext() {
    if (questionIndex < poetQuizQuestions.length - 1) setQuestionIndex((index) => index + 1);
    else setAnswers((current) => [...current.slice(0, questionIndex + 1)]);
  }

  function goBack() {
    if (completed) {
      setQuestionIndex(poetQuizQuestions.length - 1);
      return;
    }
    setQuestionIndex((index) => Math.max(0, index - 1));
  }

  function retry() {
    setAnswers([]);
    setQuestionIndex(0);
    setSaveError(false);
  }

  function downloadImage() {
    try {
      saveResultImage(result.poet, displayName.trim(), language);
      setSaveError(false);
    } catch (error) {
      console.error("Could not save poet quiz result.", error);
      setSaveError(true);
    }
  }

  return (
    <>
      <PageHero language={language} pageId="poet-quiz" title={text.title} description={text.intro} />
      <section className="poet-quiz-main">
        <p className="poet-quiz-note" role="note">{text.forFun}</p>
        <div className="poet-quiz-progress">
          <span>{completed ? text.result : `${text.step} ${questionIndex + 1} / ${poetQuizQuestions.length}`}</span>
          <div className="poet-quiz-track" role="progressbar" aria-label={text.step} aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}>
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
        {result ? (
          <article className="poet-result" aria-live="polite">
            <p className="section-kicker">{text.result}</p>
            <h2>{result.poet.name[language]}</h2>
            <p>{result.poet.description[language]}</p>
            <p className="poet-result-why"><strong>{text.why}:</strong> {result.reason?.[language] || text.intro}</p>
            <p><strong>{text.work}:</strong> {result.poet.work[language]}</p>
            <label htmlFor="poet-card-name">{text.name}</label>
            <input id="poet-card-name" value={displayName} maxLength="40" placeholder={text.nameHint} onChange={(event) => setDisplayName(event.target.value)} />
            <div className="poet-quiz-actions">
              <button type="button" className="poet-primary" onClick={downloadImage}><Icon name="download" size={16} className="btn-icon" />{text.save}</button>
              <button type="button" onClick={retry}>{text.retry}</button>
              <a href="./poetry.html">{text.poetry} ↗</a>
            </div>
            {saveError && <p className="poet-error" role="alert">{language === "fa" ? "تصویر ذخیره نشد؛ مرورگر را دوباره امتحان کن." : "The image could not be saved. Please try again."}</p>}
          </article>
        ) : question ? (
          <section className="poet-question" aria-labelledby="poet-question-title">
            <h2 id="poet-question-title">{question.prompt[language]}</h2>
            <p>{text.choose}</p>
            <div className="poet-options">
              {question.options.map((option, index) => (
                <button key={option.text.en} type="button" aria-pressed={answers[questionIndex] === index} onClick={() => chooseAnswer(index)}>
                  <span aria-hidden="true">{String.fromCharCode(65 + index)}</span>{option.text[language]}
                </button>
              ))}
            </div>
            <div className="poet-quiz-actions">
              <button type="button" onClick={goBack} disabled={questionIndex === 0}>{text.back}</button>
              <button type="button" className="poet-primary" onClick={goNext} disabled={answers[questionIndex] === undefined}>{text.next}</button>
            </div>
          </section>
        ) : null}
      </section>
    </>
  );
}
