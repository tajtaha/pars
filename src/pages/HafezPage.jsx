import React, { useState } from "react";
import { hafezEntries } from "../../js/data/hafez.js";
import PageHero from "../components/PageHero.jsx";

const copy = {
  fa: {
    title: "فال حافظ", intro: "لحظه‌ای درنگ کن و با شعر حافظ همراه شو.",
    instruction: "نیتت را در دل نگه دار، سپس کتاب را باز کن.", book: "دیوان حافظ", bookHint: "برای گشودن لمس کن یا کلید بزن",
    open: "گرفتن فال", another: "فال دیگر", save: "ذخیره به‌صورت تصویر", copy: "کپی متن",
    explanation: "برداشت ساده", source: "ارجاع", caution: "فال حافظ یک رسم فرهنگی و سرگرمی است، نه پیش‌بینی آینده.",
    statusEmpty: "یک غزل واقعی حافظ را به‌تصادف بخوان.", copied: "متن کپی شد.",
    copyFailed: "کپی متن انجام نشد؛ اجازه دسترسی به کلیپ‌بورد را بررسی کن.",
    saved: "تصویر فال آماده شد.", imageFailed: "ساخت تصویر ممکن نشد؛ دوباره تلاش کن.",
    audio: "پخش صدا", verification: "متن و ارجاع نیازمند بازبینی نهایی‌اند."
  },
  en: {
    title: "Fal-e Hafez", intro: "Take a quiet moment with the poetry of Hafez.",
    instruction: "Make a silent wish, then open the book.", book: "Divan of Hafez", bookHint: "Press Enter, Space, or tap to open",
    open: "Draw a fal", another: "Another fal", save: "Save as image", copy: "Copy text",
    explanation: "Plain-language explanation", source: "Reference", caution: "Fal-e Hafez is a cultural tradition and entertainment, not a prediction.",
    statusEmpty: "Read a randomly selected real ghazal by Hafez.", copied: "Text copied.",
    copyFailed: "Could not copy. Check clipboard permission.",
    saved: "Fal image is ready.", imageFailed: "Could not create the image. Please try again.",
    audio: "Play audio", verification: "Text and references need a final review."
  }
};

function chooseEntry(previousId) {
  const choices = hafezEntries.filter((entry) => entry.id !== previousId);
  const pool = choices.length ? choices : hafezEntries;
  return pool[Math.floor(Math.random() * pool.length)];
}

function wrapText(context, value, maxWidth) {
  const lines = [];
  let line = "";
  value.split(/\s+/).forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function copyWithFallback(value) {
  if (typeof document.execCommand !== "function") return false;
  const field = document.createElement("textarea");
  field.value = value;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  try {
    field.select();
    return document.execCommand("copy");
  } finally {
    field.remove();
  }
}

export default function HafezPage({ language }) {
  const text = copy[language];
  const [entry, setEntry] = useState(null);
  const [previousId, setPreviousId] = useState(null);
  const [opening, setOpening] = useState(false);
  const [status, setStatus] = useState("");

  async function reveal() {
    if (opening) return;
    setOpening(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await new Promise((resolve) => window.setTimeout(resolve, 520));
    }
    const next = chooseEntry(previousId);
    setEntry(next);
    setPreviousId(next.id);
    setOpening(false);
    setStatus("");
  }

  async function copyText() {
    if (!entry) return;
    try {
      const value = `${entry.text}\n${entry.reference[language]}`;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
        } catch (error) {
          if (!copyWithFallback(value)) throw error;
        }
      } else if (!copyWithFallback(value)) {
        throw new Error("Clipboard copy is unavailable.");
      }
      setStatus(text.copied);
    } catch (error) {
      console.error("Could not copy the Hafez text.", error);
      setStatus(text.copyFailed);
    }
  }

  async function saveImage() {
    if (!entry) return;
    await document.fonts.ready;
    const canvas = document.createElement("canvas");
    canvas.width = 1800;
    canvas.height = 1100;
    const context = canvas.getContext("2d");
    if (!context) {
      setStatus(text.imageFailed);
      return;
    }
    context.fillStyle = "#f7f5ef";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.strokeStyle = "#d7a64c";
    context.lineWidth = 5;
    context.strokeRect(70, 70, canvas.width - 140, canvas.height - 140);
    context.strokeRect(88, 88, canvas.width - 176, canvas.height - 176);
    context.fillStyle = "#143b3c";
    context.direction = "rtl";
    context.textAlign = "center";
    context.font = "700 50px Vazirmatn, sans-serif";
    context.fillText(text.title, canvas.width / 2, 220);
    context.font = "500 56px Vazirmatn, sans-serif";
    const lines = wrapText(context, entry.text, 1320);
    const startY = canvas.height / 2 - ((lines.length - 1) * 86) / 2;
    lines.forEach((line, index) => context.fillText(line, canvas.width / 2, startY + index * 86, 1320));
    context.fillStyle = "#805711";
    context.font = "400 30px Vazirmatn, sans-serif";
    context.fillText(entry.reference[language], canvas.width / 2, canvas.height - 190);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) {
      setStatus(text.imageFailed);
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pars-hafez-${entry.id}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(text.saved);
  }

  return (
    <>
      <PageHero language={language} pageId="hafez" title={text.title} description={text.intro} />
      <section className="hafez-main" aria-labelledby="hafez-heading">
        <div className="hafez-intro">
          <h2 id="hafez-heading">{text.instruction}</h2>
          <p className="hafez-note" role="note">{text.caution}</p>
        </div>
        <div className="hafez-ritual">
          <p className="hafez-instruction">{entry ? text.verification : text.statusEmpty}</p>
          <button className={`hafez-book${opening ? " is-opening" : ""}`} type="button" onClick={reveal} disabled={opening} aria-label={text.open}>
            <strong>{text.book}</strong><span>{text.bookHint}</span>
          </button>
          {entry && (
            <section className="hafez-result" aria-live="polite" aria-labelledby="fal-couplet">
              <p className="hafez-couplet" id="fal-couplet" lang="fa" dir="rtl">{entry.text}</p>
              <p className="hafez-reference">{text.source}: <a href={entry.source} target="_blank" rel="noreferrer">{entry.reference[language]}</a></p>
              <h3>{text.explanation}</h3>
              <p className="hafez-explanation">{entry.explanation[language]}</p>
            </section>
          )}
          {entry?.audio && <audio className="hafez-audio" controls preload="none" src={`../${entry.audio}`} aria-label={text.audio} />}
          {entry && (
            <div className="hafez-actions">
              <button type="button" onClick={reveal}>{text.another}</button>
              <button type="button" className="button-secondary" onClick={saveImage}>{text.save}</button>
              <button type="button" className="button-secondary" onClick={copyText}>{text.copy}</button>
            </div>
          )}
          <p className="hafez-status" role="status" aria-live="polite">{status}</p>
        </div>
      </section>
    </>
  );
}
