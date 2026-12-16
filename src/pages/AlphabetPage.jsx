/**
 * Persian alphabet explorer with letter forms, names, and examples.
 */
import React, { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { getPersianSpeechVoice, readLearnedLetters, saveLearnedLetters, createAlphabetTest } from "../../js/alphabet.js";
import { persianAlphabet } from "../../js/data/alphabet.js";
import "../../css/alphabet.css";

const words = {
  fa: {
    title: "کاوشگر الفبای فارسی", intro: "۳۲ حرف فارسی را ببین، شکل‌های پیوسته را مقایسه کن و با کارت و آزمون تمرین کن.",
    explore: "کاوش حروف", practice: "کارت‌های تمرین", test: "آزمون کوتاه",
    letters: "حروف فارسی", selected: "حرف انتخاب‌شده", isolated: "جدا", initial: "آغاز", medial: "میانه", final: "پایان",
    sound: "آوای حرف", examples: "دو واژه",
    dotConstellation: "نقشهٔ نقطه‌های حروف", dotCount: "نقطه",
    learned: "این حرف را یاد گرفتم", learnedCount: "حرف یادگرفته‌شده",
    flip: "نمایش پشت کارت", hide: "نمایش روی کارت", previous: "قبلی", next: "بعدی",
    flashHint: "برای برگرداندن کارت، Enter یا فاصله را بزن.", learnedSaved: "پیشرفت روی همین دستگاه ذخیره شد.",
    storageError: "ذخیره‌سازی در این مرورگر در دسترس نیست؛ پیشرفت فقط تا زمان بستن صفحه می‌ماند.",
    needVoice: "صدای فارسی در این دستگاه در دسترس نیست؛ صداها به سیستم‌عامل وابسته‌اند.",
    checkingVoice: "در حال بررسی صداهای دستگاه…", noSpeech: "این مرورگر از گفتار پشتیبانی نمی‌کند.",
    playLetter: "شنیدن صدای حرف", playWord: "شنیدن واژه", noLetter: "حرفی برای نمایش نیست.",
    answer: "گزینهٔ حرف", correct: "درست است.", incorrect: "این پاسخ درست نیست.",
    continue: "سؤال بعدی", result: "نتیجهٔ آزمون", restart: "آزمون دوباره", start: "شروع آزمون",
    score: "امتیاز", testInfo: "پنج پرسش تصادفی از نام حروف؛ پاسخ را از میان چهار گزینه انتخاب کن.",
    allLetters: "همهٔ حرف‌ها",
    modeLabel: "حالت الفبا"
  },
  en: {
    title: "Persian Alphabet Explorer", intro: "Explore all 32 Persian letters, compare their connected forms, and practise with cards and a short quiz.",
    explore: "Explore letters", practice: "Flashcards", test: "Quick test",
    letters: "Persian letters", selected: "Selected letter", isolated: "Isolated", initial: "Initial", medial: "Medial", final: "Final",
    sound: "Letter sound", examples: "Two example words",
    dotConstellation: "Letter dot constellation", dotCount: "dots",
    learned: "I learned this letter", learnedCount: "letters learned",
    flip: "Show card back", hide: "Show card front", previous: "Previous", next: "Next",
    flashHint: "Press Enter or Space to flip the card.", learnedSaved: "Progress saved on this device.",
    storageError: "Browser storage is unavailable; progress will last only until this page is closed.",
    needVoice: "No Persian voice is available on this device; voices depend on the operating system.",
    checkingVoice: "Checking the voices available on this device…", noSpeech: "Speech synthesis is not supported by this browser.",
    playLetter: "Hear letter", playWord: "Hear word", noLetter: "No letter is selected.",
    answer: "Letter option", correct: "Correct.", incorrect: "That answer is not correct.",
    continue: "Next question", result: "Test result", restart: "Try again", start: "Start test",
    score: "Score", testInfo: "Five random letter-name questions; choose one of four letters.",
    allLetters: "All letters",
    modeLabel: "Alphabet mode"
  }
};

function number(value, language) {
  return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(value);
}

export default function AlphabetPage({ language }) {
  const text = words[language];
  const [mode, setMode] = useState("explore");
  const [selectedId, setSelectedId] = useState(persianAlphabet[0]?.id || "");
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [learnedState, setLearnedState] = useState(() => readLearnedLetters(persianAlphabet));
  const [storageNotice, setStorageNotice] = useState(() => learnedState.failed ? "error" : "");
  const [voices, setVoices] = useState([]);
  const [voicesReady, setVoicesReady] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answerId, setAnswerId] = useState("");
  const [score, setScore] = useState(0);

  const selectedLetter = persianAlphabet.find((letter) => letter.id === selectedId);
  const practiceLetter = persianAlphabet[practiceIndex];
  const learned = useMemo(() => new Set(learnedState.learned), [learnedState.learned]);
  const voice = getPersianSpeechVoice(voices);

  useEffect(() => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setVoicesReady(true);
      return undefined;
    }
    const synthesis = window.speechSynthesis;
    const updateVoices = () => {
      setVoices(synthesis.getVoices());
      setVoicesReady(true);
    };
    updateVoices();
    synthesis.addEventListener?.("voiceschanged", updateVoices);
    const timer = window.setTimeout(updateVoices, 700);
    return () => {
      window.clearTimeout(timer);
      synthesis.removeEventListener?.("voiceschanged", updateVoices);
      synthesis.cancel();
    };
  }, []);

  // Speech synthesis: voices can arrive after first paint (voiceschanged), so
  // we read them once, listen for the event, and keep the cleanup that cancels
  // any queued utterance when the page unmounts.
  function speak(value) {
    if (!voice || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(value);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    window.speechSynthesis.speak(utterance);
  }

  function toggleLearned(letter) {
    const next = new Set(learnedState.learned);
    if (next.has(letter.id)) next.delete(letter.id);
    else next.add(letter.id);
    const nextLearned = [...next];
    const saved = saveLearnedLetters(nextLearned);
    setLearnedState({ learned: nextLearned, failed: !saved });
    setStorageNotice(saved ? "saved" : "error");
  }

  function beginTest() {
    setQuestions(createAlphabetTest(persianAlphabet));
    setQuestionIndex(0);
    setAnswerId("");
    setScore(0);
    setMode("test");
  }

  function selectAnswer(optionId) {
    if (answerId) return;
    setAnswerId(optionId);
    if (optionId === questions[questionIndex]?.targetId) setScore((current) => current + 1);
  }

  function advanceQuestion() {
    setQuestionIndex((current) => current + 1);
    setAnswerId("");
  }

  const voiceMessage = !("speechSynthesis" in window)
    ? text.noSpeech
    : !voicesReady
      ? text.checkingVoice
      : !voice
        ? text.needVoice
        : "";
  const activeQuestion = questions[questionIndex];
  const testFinished = questions.length > 0 && questionIndex >= questions.length;

  return (
    <>
      <PageHero language={language} pageId="alphabet" title={text.title} description={text.intro} />
      <section className="alphabet-main">
        <nav className="alphabet-modes" aria-label={text.modeLabel}>
          <button type="button" aria-pressed={mode === "explore"} onClick={() => setMode("explore")}>{text.explore}</button>
          <button type="button" aria-pressed={mode === "practice"} onClick={() => { setIsFlipped(false); setMode("practice"); }}>{text.practice}</button>
          <button type="button" aria-pressed={mode === "test"} onClick={beginTest}>{text.test}</button>
        </nav>

        {mode === "explore" && (
          <div className="alphabet-explorer">
            <section className="alphabet-grid-panel" aria-labelledby="alphabet-grid-heading">
              <div className="alphabet-section-heading">
                <h2 id="alphabet-grid-heading">{text.letters}</h2>
                <span>{number(persianAlphabet.length, language)}</span>
              </div>
              <div className="alphabet-grid" role="group" aria-label={text.allLetters}>
                {persianAlphabet.map((letter) => (
                  <button
                    className={`alphabet-tile${selectedId === letter.id ? " is-active" : ""}`}
                    type="button"
                    key={letter.id}
                    aria-pressed={selectedId === letter.id}
                    aria-label={`${letter.letter} ${letter.name[language]} — ${number(letter.dotCount, language)} ${text.dotCount}`}
                    data-dots={letter.dotCount ? "•".repeat(letter.dotCount) : "◇"}
                    onClick={() => setSelectedId(letter.id)}
                  >
                    <span className="alphabet-tile-letter" lang="fa" dir="rtl">{letter.letter}</span>{" "}
                    <span className="alphabet-tile-name">{letter.name[language]}</span>
                  </button>
                ))}
              </div>
              <div className="alphabet-legend">
                <span><i className="legend-dots" aria-hidden="true">•••</i>{text.dotConstellation}</span>
              </div>
            </section>

            {selectedLetter ? (
              <article className="alphabet-detail" aria-labelledby="alphabet-selected-heading">
                <div className="alphabet-detail-heading">
                  <span className="alphabet-detail-glyph" lang="fa" dir="rtl">{selectedLetter.letter}</span>
                  <div>
                    <p className="section-kicker">{text.selected}</p>
                    <h2 id="alphabet-selected-heading">{selectedLetter.name[language]}</h2>
                  </div>
                  {voice && <button className="alphabet-sound-button" type="button" onClick={() => speak(selectedLetter.letter)} aria-label={`${text.playLetter}: ${selectedLetter.letter}`}>▶ {text.playLetter}</button>}
                </div>
                <div className="alphabet-form-grid" aria-label={language === "fa" ? "شکل‌های حرف" : "Letter forms"}>
                  {[
                    ["isolated", text.isolated],
                    ["initial", text.initial],
                    ["medial", text.medial],
                    ["final", text.final]
                  ].map(([form, label]) => (
                    <div className="alphabet-form" key={form}>
                      <span>{label}</span>
                      <bdi lang="fa" dir="rtl">{selectedLetter.forms[form]}</bdi>
                    </div>
                  ))}
                </div>
                <section className="alphabet-sound-note">
                  <h3>{text.sound}</h3>
                  <p lang="en" dir="ltr">{selectedLetter.sound.en}</p>
                  {language === "fa" && <p lang="fa" dir="rtl">{selectedLetter.sound.fa}</p>}
                </section>
                <section className="alphabet-examples">
                  <h3>{text.examples}</h3>
                  <ul>
                    {selectedLetter.examples.map((example) => (
                      <li key={example.word}>
                        <bdi className="alphabet-example-word" lang="fa" dir="rtl">{example.word}</bdi>
                        <span className="alphabet-example-transliteration" dir="ltr">{example.transliteration}</span>
                        <span>{example.meaning[language]}</span>
                        {voice && <button type="button" className="alphabet-word-audio" onClick={() => speak(example.word)} aria-label={`${text.playWord}: ${example.word}`}>▶</button>}
                      </li>
                    ))}
                  </ul>
                </section>
                {!voice && <p className="alphabet-voice-note" role="status">{voiceMessage}</p>}
              </article>
            ) : <p>{text.noLetter}</p>}
          </div>
        )}

        {mode === "practice" && practiceLetter && (
          <section className="alphabet-practice" aria-labelledby="alphabet-practice-heading">
            <div className="alphabet-section-heading">
              <h2 id="alphabet-practice-heading">{text.practice}</h2>
              <span><bdi dir="ltr">{number(learned.size, language)} / {number(persianAlphabet.length, language)}</bdi> {text.learnedCount}</span>
            </div>
            <button
              className={`alphabet-flashcard${isFlipped ? " is-flipped" : ""}`}
              type="button"
              onClick={() => setIsFlipped((current) => !current)}
              aria-label={isFlipped ? text.hide : text.flip}
              aria-pressed={isFlipped}
            >
              {!isFlipped
                ? <><span className="flashcard-letter" lang="fa" dir="rtl">{practiceLetter.letter}</span><span>{text.flashHint}</span></>
                : <div className="flashcard-back">
                  <strong lang="fa" dir="rtl">{practiceLetter.letter} · {practiceLetter.name.fa}</strong>
                  <span>{practiceLetter.name.en}</span>
                  <span lang="en" dir="ltr">{practiceLetter.sound.en}</span>
                  <span>{practiceLetter.examples.map((example) => example.word).join(" · ")}</span>
                </div>}
            </button>
            <div className="alphabet-practice-controls">
              <button type="button" onClick={() => { setPracticeIndex((index) => (index + persianAlphabet.length - 1) % persianAlphabet.length); setIsFlipped(false); }}>{text.previous}</button>
              <button type="button" className="alphabet-learned-button" aria-pressed={learned.has(practiceLetter.id)} onClick={() => toggleLearned(practiceLetter)}>
                {learned.has(practiceLetter.id) ? `✓ ${text.learned}` : text.learned}
              </button>
              <button type="button" onClick={() => { setPracticeIndex((index) => (index + 1) % persianAlphabet.length); setIsFlipped(false); }}>{text.next}</button>
            </div>
            <p className="alphabet-storage-status" role="status" aria-live="polite">
              {storageNotice === "error" ? text.storageError : storageNotice === "saved" ? text.learnedSaved : learnedState.failed ? text.storageError : ""}
            </p>
          </section>
        )}

        {mode === "test" && (
          <section className="alphabet-test" aria-labelledby="alphabet-test-heading">
            <h2 id="alphabet-test-heading">{text.test}</h2>
            {testFinished ? (
              <div className="alphabet-test-result">
                <p className="section-kicker">{text.result}</p>
                <strong>{text.score}: <bdi dir="ltr">{number(score, language)} / {number(questions.length, language)}</bdi></strong>
                <button type="button" className="alphabet-test-start" onClick={beginTest}>{text.restart}</button>
              </div>
            ) : activeQuestion ? (
              <>
                <div className="alphabet-test-heading">
                  <p>{text.testInfo}</p>
                  <span><bdi dir="ltr">{number(questionIndex + 1, language)} / {number(questions.length, language)}</bdi></span>
                </div>
                <p className="alphabet-test-prompt" lang={language} dir={language === "fa" ? "rtl" : "ltr"}>
                  {language === "fa" ? `نام «${activeQuestion.targetName.fa}» مربوط به کدام حرف است؟` : `Which letter is named “${activeQuestion.targetName.en}”?`}
                </p>
                <div className="alphabet-test-options" role="group" aria-label={text.answer}>
                  {activeQuestion.options.map((option) => (
                    <button
                      type="button"
                      key={option.id}
                      disabled={Boolean(answerId)}
                      className={answerId === option.id ? (option.id === activeQuestion.targetId ? "is-correct" : "is-wrong") : ""}
                      onClick={() => selectAnswer(option.id)}
                    >
                      <span lang="fa" dir="rtl">{option.letter}</span>
                    </button>
                  ))}
                </div>
                {answerId && (
                  <div className={`alphabet-answer-feedback${answerId === activeQuestion.targetId ? " is-correct" : " is-wrong"}`} role="status" aria-live="polite">
                    {answerId === activeQuestion.targetId ? text.correct : `${text.incorrect} ${activeQuestion.targetName[language]}`}
                  </div>
                )}
                {answerId && <button type="button" className="alphabet-test-start" onClick={advanceQuestion}>{text.continue}</button>}
              </>
            ) : (
              <div className="alphabet-test-result">
                <p>{text.testInfo}</p>
                <button type="button" className="alphabet-test-start" onClick={beginTest}>{text.start}</button>
              </div>
            )}
          </section>
        )}
      </section>
    </>
  );
}
