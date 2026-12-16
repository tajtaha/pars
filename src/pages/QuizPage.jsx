/**
 * Four-topic heritage quiz with local scoring and an explanation after each answer.
 */
import React, { useState } from "react";
import { quizTopics } from "../../js/data/quiz.js";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import { readStorageWithLegacy } from "../../js/storage.js";
import "../../css/quiz.css";

const storageKey = "irannegasht-quiz-progress";
const legacyStorageKey = "pars-quiz-progress";
const emptyProgress = { best: {}, completedTopics: [], attempts: 0 };

// Saved progress is untrusted input: read it once, shape it back into the
// expected fields, and surface a storage flag instead of throwing on bad JSON.
function readProgress() {
  try {
    const saved = JSON.parse(readStorageWithLegacy(storageKey, legacyStorageKey) || "null");
    if (!saved || typeof saved !== "object") return { value: emptyProgress, failed: false };
    return {
      value: {
        best: saved.best && typeof saved.best === "object" ? saved.best : {},
        completedTopics: Array.isArray(saved.completedTopics) ? saved.completedTopics : [],
        attempts: Number.isFinite(saved.attempts) ? saved.attempts : 0
      },
      failed: false
    };
  } catch (error) {
    console.error("Could not read quiz progress from local storage.", error);
    return { value: emptyProgress, failed: true };
  }
}

function localizedNumber(value, language) {
  return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(value);
}

// The certificate is drawn on a 2400×1500 canvas so the PNG stays crisp when
// printed. It is labelled as participation only, never as an official award.
function drawCertificate(name, language, completedCount) {
  const canvas = document.createElement("canvas");
  canvas.width = 2400;
  canvas.height = 1500;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Certificate canvas is unavailable.");
  context.fillStyle = "#f7f5ef";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#123d3b";
  context.fillRect(0, 0, canvas.width, 72);
  context.fillRect(0, canvas.height - 72, canvas.width, 72);
  context.strokeStyle = "#d7a64c";
  context.lineWidth = 12;
  context.strokeRect(100, 100, canvas.width - 200, canvas.height - 200);
  context.lineWidth = 3;
  context.strokeRect(126, 126, canvas.width - 252, canvas.height - 252);
  context.textAlign = "center";
  context.direction = language === "fa" ? "rtl" : "ltr";
  context.fillStyle = "#143b3c";
  context.font = "700 92px Vazirmatn, sans-serif";
  context.fillText(language === "fa" ? "گواهی مشارکت" : "Certificate of Participation", 1200, 410);
  context.font = "400 46px Vazirmatn, sans-serif";
  context.fillText(language === "fa" ? "این گواهی به" : "This certificate is presented to", 1200, 545);
  context.fillStyle = "#805711";
  context.font = "700 82px Vazirmatn, sans-serif";
  context.fillText(name, 1200, 700, 1900);
  context.fillStyle = "#143b3c";
  context.font = "400 44px Vazirmatn, sans-serif";
  context.fillText(language === "fa"
    ? `برای تکمیل ${localizedNumber(completedCount, language)} موضوع آزمون در وب‌سایت ایران نگاشت`
    : `for completing ${completedCount} quiz topics on the Iran Negasht website`, 1200, 840, 1950);
  context.font = "400 32px Vazirmatn, sans-serif";
  context.fillText(language === "fa"
    ? "این گواهی مشارکت از وب‌سایت ایران نگاشت است و گواهی رسمی محسوب نمی‌شود."
    : "A participation certificate from this website; it is not an official certification.", 1200, 1010, 2000);
  context.font = "600 38px Vazirmatn, sans-serif";
  context.fillText("IRAN NEGASHT · CULTURE & HISTORY", 1200, 1190);
  return canvas;
}

export default function QuizPage({ language }) {
  const isEnglish = language === "en";
  const words = isEnglish ? {
    title: "Iran: Quick Quiz", intro: "Choose a topic and test what you know about Iranian history and culture.",
    notice: "Questions draw on the site's sourced pages; open the references if you want to check a detail.",
    fieldNote: "A field guide to culture & history",
    chapters: "Four chapters · 20 questions",
    choose: "Choose a topic", start: "Start quiz", best: "Best score", completed: "Completed",
    question: "Question", next: "Next question", finish: "See my score", correct: "Correct answer.",
    incorrect: "Not quite. The correct answer is shown above.", explanation: "Why",
    score: "Your score", retry: "Retry this topic", another: "Try another topic",
    perfectMessage: "Excellent work — every answer was correct.",
    goodMessage: "Good effort. Review the explanations and give it another try.",
    retryMessage: "Keep exploring; another round will help you learn more.",
    badges: "Progress badges", badgeFirst: "First quiz completed", badgePerfect: "Perfect score", badgeAll: "All four topics completed",
    certificate: "Participation certificate", certificateHelp: "Complete every topic to unlock a downloadable certificate. This is not an official certification.",
    name: "Name for certificate", download: "Download PNG", print: "Print certificate", certificateTitle: "Certificate of Participation",
    noName: "Enter a name before downloading.", storageError: "Progress could not be saved in this browser.",
    exportError: "Could not create the certificate image. Try again.", ready: "Certificate image downloaded.",
    questionCount: "questions"
  } : {
    title: "آزمون دانستنی‌های ایران", intro: "موضوعی را برگزین و دانسته‌هایت را درباره تاریخ و فرهنگ ایران بسنج.",
    notice: "پرسش‌ها بر پایهٔ صفحه‌های دارای منبع سایت‌اند؛ برای بررسی جزئیات، منابع را باز کن.",
    fieldNote: "راهنمایی برای کاوش فرهنگ و تاریخ",
    chapters: "چهار فصل · ۲۰ پرسش",
    choose: "انتخاب موضوع", start: "آغاز آزمون", best: "بهترین امتیاز", completed: "تکمیل‌شده",
    question: "پرسش", next: "پرسش بعد", finish: "دیدن امتیاز", correct: "پاسخ درست است.",
    incorrect: "این پاسخ درست نیست؛ پاسخ درست در بالا مشخص شده است.", explanation: "چرا؟",
    score: "امتیاز تو", retry: "دوباره همین موضوع", another: "آزمودن موضوع دیگر",
    perfectMessage: "آفرین؛ همه پاسخ‌ها درست بود.",
    goodMessage: "تلاش خوبی بود؛ توضیح‌ها را مرور کن و دوباره بیازمای.",
    retryMessage: "به کاوش ادامه بده؛ یک دور دیگر به یادگیری کمک می‌کند.",
    badges: "نشان‌های پیشرفت", badgeFirst: "تکمیل نخستین آزمون", badgePerfect: "امتیاز کامل", badgeAll: "تکمیل هر چهار موضوع",
    certificate: "گواهی مشارکت", certificateHelp: "پس از تکمیل هر چهار موضوع، می‌توانی گواهی مشارکت را دریافت کنی. این گواهی رسمی نیست.",
    name: "نام روی گواهی", download: "بارگیری تصویر PNG", print: "چاپ گواهی", certificateTitle: "گواهی مشارکت",
    noName: "برای بارگیری، نامی وارد کن.", storageError: "پیشرفت در این مرورگر ذخیره نشد.",
    exportError: "ساخت تصویر گواهی انجام نشد؛ دوباره تلاش کن.", ready: "تصویر گواهی بارگیری شد.",
    questionCount: "پرسش"
  };
  const [stored] = useState(readProgress);
  const [progress, setProgress] = useState(stored.value);
  const [storageError, setStorageError] = useState(stored.failed);
  // A topic can be preselected with ?topic=id; unknown ids fall back to the
  // topic chooser so a stale link never breaks the page.
  const requestedTopic = new URLSearchParams(window.location.search).get("topic");
  const initialTopic = quizTopics.find((topic) => topic.id === requestedTopic)?.id || "";
  const [topicId, setTopicId] = useState(initialTopic);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [certificateName, setCertificateName] = useState("");
  const [status, setStatus] = useState("");

  const selectedTopic = quizTopics.find((topic) => topic.id === topicId);
  const currentQuestion = selectedTopic?.questions[questionIndex];
  const allTopicsCompleted = quizTopics.every((topic) => progress.completedTopics.includes(topic.id));
  const isPerfect = Object.keys(progress.best).some((id) => progress.best[id] === 5);
  const topicIndex = quizTopics.findIndex((topic) => topic.id === topicId);

  function startTopic(id) {
    setTopicId(id);
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStatus("");
  }

  function chooseAnswer(index) {
    if (!currentQuestion || selected !== null) return;
    setSelected(index);
    if (index === currentQuestion.correct) setScore((value) => value + 1);
  }

  function saveCompletion(finalScore) {
    const next = {
      best: { ...progress.best, [topicId]: Math.max(progress.best[topicId] || 0, finalScore) },
      completedTopics: [...new Set([...progress.completedTopics, topicId])],
      attempts: progress.attempts + 1
    };
    setProgress(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch (error) {
      console.error("Could not save quiz progress to local storage.", error);
      setStorageError(true);
    }
  }

  function nextQuestion() {
    if (questionIndex + 1 === selectedTopic.questions.length) {
      saveCompletion(score);
      setFinished(true);
      return;
    }
    setQuestionIndex((index) => index + 1);
    setSelected(null);
  }

  async function downloadCertificate() {
    if (!certificateName.trim()) {
      setStatus(words.noName);
      return;
    }
    try {
      await document.fonts.ready;
      const canvas = drawCertificate(certificateName.trim(), language, quizTopics.length);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Certificate PNG export returned no image.");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "irannegasht-participation-certificate.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus(words.ready);
    } catch (error) {
      console.error("Could not export the quiz certificate.", error);
      setStatus(words.exportError);
    }
  }

  return (
    <>
      <PageHero language={language} pageId="quiz" title={words.title} description={words.intro} />
      <section className="quiz-main">
        <p className="quiz-notice" role="note">{words.notice}</p>
        {storageError && <p className="quiz-storage-error" role="alert">{words.storageError}</p>}
        <section className="quiz-opening" aria-label={words.fieldNote}>
          <div className="quiz-opening-seal" aria-hidden="true"><span>پ</span><i>✦</i></div>
          <div className="quiz-opening-copy">
            <p className="section-kicker">{words.fieldNote}</p>
            <h2>{selectedTopic ? selectedTopic.title[language] : words.choose}</h2>
            <p>{words.chapters}</p>
          </div>
          <div className="quiz-chapter-stamps" aria-hidden="true">
            {quizTopics.map((topic, index) => <span className={index === topicIndex ? "is-current" : ""} key={topic.id}>{localizedNumber(index + 1, language)}</span>)}
          </div>
        </section>
        {!selectedTopic && (
          <section aria-labelledby="quiz-topics-title">
            <h2 id="quiz-topics-title">{words.choose}</h2>
            <div className="quiz-topic-grid">
              {quizTopics.map((topic, index) => (
                <article className={`quiz-topic-card quiz-topic-${topic.id}`} key={topic.id}>
                  <div className="quiz-topic-card-top"><span>{localizedNumber(index + 1, language)}</span><i aria-hidden="true">✦</i></div>
                  <h3>{topic.title[language]}</h3>
                  <p>{localizedNumber(topic.questions.length, language)} {words.questionCount}</p>
                  <p>{words.best}: <bdi dir="ltr">{Number.isFinite(progress.best[topic.id]) ? localizedNumber(progress.best[topic.id], language) : "—"} / {localizedNumber(topic.questions.length, language)}</bdi></p>
                  {progress.completedTopics.includes(topic.id) && <span className="quiz-completed">{words.completed}</span>}
                  <button type="button" className="quiz-primary" onClick={() => startTopic(topic.id)}>{words.start}</button>
                </article>
              ))}
            </div>
          </section>
        )}
        {selectedTopic && !finished && currentQuestion && (
          <section className={`quiz-question-card quiz-topic-${selectedTopic.id}`} aria-labelledby="quiz-question-title">
            <div className="quiz-question-meta">
              <span className="quiz-question-topic"><i aria-hidden="true">✦</i>{selectedTopic.title[language]}</span>
              <span>{words.question} <bdi dir="ltr">{localizedNumber(questionIndex + 1, language)} / {localizedNumber(selectedTopic.questions.length, language)}</bdi></span>
            </div>
            <div className="quiz-progress-track" role="progressbar" aria-label={`${words.question} ${questionIndex + 1}`} aria-valuemin={0} aria-valuemax={selectedTopic.questions.length} aria-valuenow={questionIndex + 1}>
              <span style={{ width: `${((questionIndex + 1) / selectedTopic.questions.length) * 100}%` }} />
            </div>
            <h2 id="quiz-question-title">{currentQuestion.question[language]}</h2>
            <div className="quiz-options">
              {currentQuestion.options[language].map((option, index) => {
                const isCorrect = currentQuestion.correct === index;
                const isSelected = selected === index;
                return (
                  <button
                    className={`quiz-option${selected !== null && isCorrect ? " is-correct" : ""}${isSelected && !isCorrect ? " is-incorrect" : ""}`}
                    type="button"
                    key={option}
                    onClick={() => chooseAnswer(index)}
                    disabled={selected !== null}
                    aria-pressed={isSelected}
                  ><span className="quiz-option-letter" aria-hidden="true">{String.fromCharCode(65 + index)}</span><span>{option}</span></button>
                );
              })}
            </div>
            <div className="quiz-feedback" role="status" aria-live="polite">
              {selected !== null && <>
                <strong><span aria-hidden="true">{selected === currentQuestion.correct ? "✦" : "↗"}</span>{selected === currentQuestion.correct ? words.correct : words.incorrect}</strong>
                <h3>{words.explanation}</h3>
                <p>{currentQuestion.explanation[language]}</p>
              </>}
            </div>
            {selected !== null && <button className="quiz-primary" type="button" onClick={nextQuestion}>{questionIndex + 1 === selectedTopic.questions.length ? words.finish : words.next}</button>}
          </section>
        )}
        {selectedTopic && finished && (
          <section className={`quiz-result quiz-topic-${selectedTopic.id}`} aria-live="polite">
            <div className="quiz-score-seal" style={{ "--score-progress": `${(score / selectedTopic.questions.length) * 100}%` }} aria-hidden="true">
              <span><bdi dir="ltr">{localizedNumber(score, language)}<small>/{localizedNumber(selectedTopic.questions.length, language)}</small></bdi></span>
            </div>
            <p className="section-kicker">{selectedTopic.title[language]}</p>
            <h2>{words.score}: <bdi dir="ltr">{localizedNumber(score, language)} / {localizedNumber(selectedTopic.questions.length, language)}</bdi></h2>
            <p>{score === selectedTopic.questions.length ? words.perfectMessage : score >= 3 ? words.goodMessage : words.retryMessage}</p>
            <div className="quiz-result-actions">
              <button className="quiz-primary" type="button" onClick={() => startTopic(topicId)}>{words.retry}</button>
              <button className="quiz-secondary" type="button" onClick={() => { setTopicId(""); setFinished(false); }}>{words.another}</button>
            </div>
          </section>
        )}
        <section className="quiz-badges" aria-labelledby="quiz-badges-title">
          <h2 id="quiz-badges-title">{words.badges}</h2>
          <ul>
            <li className={progress.attempts > 0 ? "is-earned" : ""}>{words.badgeFirst}</li>
            <li className={isPerfect ? "is-earned" : ""}>{words.badgePerfect}</li>
            <li className={allTopicsCompleted ? "is-earned" : ""}>{words.badgeAll}</li>
          </ul>
        </section>
        <section className="quiz-certificate" aria-labelledby="quiz-certificate-title">
          <h2 id="quiz-certificate-title">{words.certificate}</h2>
          <p>{words.certificateHelp}</p>
          {allTopicsCompleted && <>
            <div className="certificate-preview" aria-label={words.certificateTitle}>
              <strong>{words.certificateTitle}</strong>
              <span>{certificateName || (isEnglish ? "Your name" : "نام شما")}</span>
              <small>{isEnglish ? "Participation certificate from Iran Negasht · Not official" : "گواهی مشارکت از ایران نگاشت · غیررسمی"}</small>
            </div>
            <label htmlFor="certificate-name">{words.name}</label>
            <input id="certificate-name" type="text" maxLength={60} value={certificateName} onChange={(event) => setCertificateName(event.target.value)} />
            <div className="quiz-result-actions">
              <button className="quiz-primary" type="button" onClick={downloadCertificate}><Icon name="download" size={16} className="btn-icon" />{words.download}</button>
              <button className="quiz-secondary" type="button" onClick={() => window.print()}><Icon name="print" size={16} className="btn-icon" />{words.print}</button>
            </div>
            <p className="quiz-status" role="status" aria-live="polite">{status}</p>
            <div className="print-certificate" dir={isEnglish ? "ltr" : "rtl"}>
              <p>{words.certificateTitle}</p>
              <h2>{certificateName || (isEnglish ? "Participant" : "شرکت‌کننده")}</h2>
              <p>{words.certificateHelp}</p>
              <strong>{isEnglish ? "Participation certificate from Iran Negasht — not an official certification." : "گواهی مشارکت از وب‌سایت ایران نگاشت — گواهی رسمی نیست."}</strong>
            </div>
          </>}
        </section>
      </section>
    </>
  );
}
