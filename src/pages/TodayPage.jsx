/**
 * Jalali/Gregorian date view, today in history, and ceremony countdowns.
 */
import React from "react";
import PageHero from "../components/PageHero.jsx";
import TodayInHistory from "../components/TodayInHistory.jsx";
import Icon from "../components/Icon.jsx";
import { todayHistoryEntries } from "../../js/data/today.js";
import "../../css/today.css";

const monthNames = {
  fa: ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"],
  en: ["Farvardin", "Ordibehesht", "Khordad", "Tir", "Mordad", "Shahrivar", "Mehr", "Aban", "Azar", "Dey", "Bahman", "Esfand"]
};

const labels = {
  fa: {
    archiveTitle: "همهٔ مدخل‌ها",
    archiveNote: "هر مدخل به یک منبع پیوند دارد؛ تاریخ‌ها بر پایهٔ تقویم هجری خورشیدی است.",
    source: "منبع"
  },
  en: {
    archiveTitle: "All entries",
    archiveNote: "Each entry links to a source; dates follow the Solar Hijri calendar.",
    source: "Source"
  }
};

export default function TodayPage({ language }) {
  const isEnglish = language === "en";
  const title = isEnglish ? "Today in History" : "امروز در تاریخ";
  const description = isEnglish
    ? "Browse a date in the Persian calendar, with source-linked entries and reference facts."
    : "تاریخی را در گاه‌شمار شمسی ببین؛ مدخل‌های دارای منبع و واقعیت‌های ارجاع‌دار.";
  const words = labels[language];
  const entries = Object.values(todayHistoryEntries)
    .sort((a, b) => a.month - b.month || a.day - b.day);

  return (
    <>
      <PageHero language={language} pageId="today" title={title} description={description} />
      <TodayInHistory language={language} />
      <section className="today-archive section-wrap" aria-labelledby="today-archive-title">
        <div className="today-archive-head">
          <div>
            <p className="section-kicker">{isEnglish ? "Reference shelf" : "قفسهٔ منابع"}</p>
            <h2 id="today-archive-title">{words.archiveTitle}</h2>
          </div>
          <p>{words.archiveNote}</p>
        </div>
        <ol className="today-archive-list">
          {entries.map((entry) => (
            <li key={`${entry.month}-${entry.day}`}>
              <time dateTime={`--${String(entry.month).padStart(2, "0")}-${String(entry.day).padStart(2, "0")}`}>
                <span>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(entry.day)}</span>
                {monthNames[language][entry.month - 1]}
              </time>
              <p>{entry.text[language]}</p>
              <a href={entry.source.url} target="_blank" rel="noreferrer">{words.source} <Icon name="external" size={13} /></a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
