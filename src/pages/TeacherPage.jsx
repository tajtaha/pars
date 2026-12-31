/**
 * Teacher mode: builds a printable worksheet with multiple-choice questions
 * and a separate answer key from the existing quiz bank.
 */
import React, { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { quizTopics } from "../../js/data/quiz.js";
import "../../css/teacher.css";

const labels = {
  fa: { title: "حالت معلم", intro: "از بانک پرسش‌ها یک برگهٔ تمرین چاپی با کلید پاسخ بساز.", topic: "موضوع", count: "تعداد پرسش", build: "ساخت برگه", print: "چاپ برگه", name: "نام دانش‌آموز", date: "تاریخ", key: "کلید پاسخ", answer: "پاسخ درست", empty: "برای ساختن برگه، یک موضوع انتخاب کن." },
  en: { title: "Teacher Mode", intro: "Build a printable worksheet with an answer key from the question bank.", topic: "Topic", count: "Number of questions", build: "Build worksheet", print: "Print worksheet", name: "Student name", date: "Date", key: "Answer key", answer: "Correct answer", empty: "Pick a topic to build a worksheet." }
};

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function TeacherPage({ language }) {
  const text = labels[language];
  const [topicId, setTopicId] = useState(quizTopics[0].id);
  const [count, setCount] = useState(5);
  const [sheet, setSheet] = useState(null);

  const topic = quizTopics.find((item) => item.id === topicId) || quizTopics[0];

  function build() {
    const picked = shuffle(topic.questions).slice(0, count).map((item) => {
      const options = item.options[language].map((label, index) => ({ label, correct: index === item.correct }));
      return { id: item.id, prompt: item.question[language], options: shuffle(options) };
    });
    setSheet({ title: topic.title[language], questions: picked, date: new Date().toLocaleDateString(language === "fa" ? "fa-IR-u-ca-persian" : "en-GB") });
  }

  const key = useMemo(() => sheet ? sheet.questions.map((item, index) => ({
    n: index + 1,
    answer: item.options.find((option) => option.correct)?.label
  })) : [], [sheet]);

  return (
    <>
      <PageHero language={language} pageId="teacher" title={text.title} description={text.intro} />
      <div className="teacher-main section-wrap">
        <div className="teacher-controls no-print">
          <label>{text.topic}
            <select value={topicId} onChange={(event) => setTopicId(event.target.value)}>
              {quizTopics.map((item) => <option key={item.id} value={item.id}>{item.title[language]}</option>)}
            </select>
          </label>
          <label>{text.count}
            <select value={count} onChange={(event) => setCount(Number(event.target.value))}>
              {[3, 4, 5].filter((n) => n <= topic.questions.length).map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <button type="button" className="button button-gold" onClick={build}>{text.build}</button>
          {sheet && <button type="button" className="button" onClick={() => window.print()}>{text.print}</button>}
        </div>
        {sheet && (
          <article className="worksheet">
            <header>
              <div><input className="worksheet-name" aria-label={text.name} placeholder={text.name} /></div>
              <div><strong>{sheet.title}</strong><span>{text.date}: {sheet.date}</span></div>
            </header>
            <ol className="worksheet-questions">
              {sheet.questions.map((item) => (
                <li key={item.id}>
                  <p>{item.prompt}</p>
                  <div className="worksheet-options">
                    {item.options.map((option, index) => <span key={option.label}>{["الف", "ب", "پ", "ت"][index] || String.fromCharCode(65 + index)}. {option.label}</span>)}
                  </div>
                </li>
              ))}
            </ol>
            <section className="worksheet-key">
              <h2>{text.key}</h2>
              <ol>
                {key.map((item) => <li key={item.n}>{text.answer}: {item.answer}</li>)}
              </ol>
            </section>
          </article>
        )}
      </div>
    </>
  );
}
