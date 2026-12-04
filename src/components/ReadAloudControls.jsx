import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  clearSpeechHighlight,
  findSpeechVoice,
  getMainContentSegments,
  highlightSpeechRange,
  supportsSpeechSynthesis
} from "../../js/readaloud.js";
import "../../css/readaloud.css";

const labels = {
  fa: {
    group: "خواندن محتوای صفحه",
    play: "خواندن صفحه",
    resume: "ادامهٔ خواندن",
    pause: "مکث",
    stop: "توقف",
    paused: "خواندن مکث شده است.",
    speed: "سرعت خواندن",
    detecting: "در حال بررسی صداهای دستگاه…",
    noVoice: "صدای فارسی در این دستگاه در دسترس نیست؛ صداها به سیستم‌عامل وابسته‌اند.",
    unsupported: "این مرورگر از خواندن صوتی پشتیبانی نمی‌کند.",
    reading: "در حال خواندن محتوای صفحه.",
    finished: "خواندن صفحه به پایان رسید.",
    stopped: "خواندن متوقف شد.",
    noText: "متنی برای خواندن در بخش اصلی پیدا نشد.",
    error: "خواندن صوتی با خطا روبه‌رو شد."
  },
  en: {
    group: "Read page content aloud",
    play: "Read page aloud",
    resume: "Resume reading",
    pause: "Pause",
    stop: "Stop",
    paused: "Reading is paused.",
    speed: "Reading speed",
    detecting: "Checking the voices available on this device…",
    noVoice: "No English voice is available on this device; voices depend on the operating system.",
    unsupported: "Speech synthesis is not supported by this browser.",
    reading: "Reading the page content.",
    finished: "Finished reading the page.",
    stopped: "Reading stopped.",
    noText: "No readable text was found in the main content.",
    error: "Speech synthesis encountered an error."
  }
};

export default function ReadAloudControls({ language, pageId }) {
  const text = labels[language];
  const rateId = useId();
  const supported = supportsSpeechSynthesis();
  const [voices, setVoices] = useState([]);
  const [voicesReady, setVoicesReady] = useState(false);
  const [rate, setRate] = useState(1);
  const [isReading, setIsReading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [status, setStatus] = useState("");
  const session = useRef(0);
  const rateRef = useRef(rate);
  const voice = findSpeechVoice(voices, language);
  rateRef.current = rate;

  useEffect(() => {
    if (!supported) {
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
    };
  }, [supported]);

  const stopReading = useCallback((announce = true) => {
    session.current += 1;
    if (supported) window.speechSynthesis.cancel();
    clearSpeechHighlight();
    setIsReading(false);
    setIsPaused(false);
    setStatus(announce ? text.stopped : "");
  }, [supported, text]);

  useEffect(() => {
    stopReading(false);
    return () => stopReading(false);
  }, [pageId, language, stopReading]);

  function speakFromStart() {
    if (!supported || !voice) return;
    const root = document.querySelector("main#main-content");
    const segments = getMainContentSegments(root, language);
    if (!segments.length) {
      setStatus(text.noText);
      return;
    }

    session.current += 1;
    const currentSession = session.current;
    window.speechSynthesis.cancel();
    clearSpeechHighlight();
    setIsReading(true);
    setIsPaused(false);
    setStatus(text.reading);

    function speakNext(index) {
      if (session.current !== currentSession) return;
      if (index >= segments.length) {
        clearSpeechHighlight();
        setIsReading(false);
        setIsPaused(false);
        setStatus(text.finished);
        return;
      }

      const segment = segments[index];
      const utterance = new window.SpeechSynthesisUtterance(segment.text);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = rateRef.current;
      utterance.onstart = () => {
        if (session.current !== currentSession) return;
        highlightSpeechRange(segment.range);
        setStatus(text.reading);
      };
      utterance.onend = () => {
        if (session.current !== currentSession) return;
        clearSpeechHighlight();
        speakNext(index + 1);
      };
      utterance.onerror = (event) => {
        if (session.current !== currentSession || ["canceled", "interrupted"].includes(event.error)) return;
        clearSpeechHighlight();
        setIsReading(false);
        setIsPaused(false);
        setStatus(text.error);
      };
      window.speechSynthesis.speak(utterance);
    }

    speakNext(0);
  }

  function handlePlay() {
    if (isPaused && supported) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setStatus(text.reading);
      return;
    }
    if (!isReading) speakFromStart();
  }

  function handlePause() {
    if (!supported || !isReading || isPaused) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
    setStatus(text.paused);
  }

  const unavailableMessage = !supported
    ? text.unsupported
    : !voicesReady
      ? text.detecting
      : !voice
        ? text.noVoice
        : "";

  return (
    <section className="read-aloud-tools" role="group" aria-label={text.group}>
      <div className="read-aloud-actions">
        <button type="button" className="read-aloud-play" onClick={handlePlay} disabled={!voice || (isReading && !isPaused)}>
          <span aria-hidden="true">▶</span>
          {isPaused ? text.resume : text.play}
        </button>
        <button type="button" onClick={handlePause} disabled={!isReading || isPaused || !supported}>{text.pause}</button>
        <button type="button" onClick={() => stopReading()} disabled={!isReading || !supported}>{text.stop}</button>
        <label htmlFor={rateId}>{text.speed}</label>
        <select id={rateId} value={rate} onChange={(event) => setRate(Number(event.target.value))}>
          <option value="0.75">0.75×</option>
          <option value="1">1×</option>
          <option value="1.25">1.25×</option>
          <option value="1.5">1.5×</option>
        </select>
      </div>
      <p className="read-aloud-status" role="status" aria-live="polite">
        {status || unavailableMessage}
      </p>
    </section>
  );
}
