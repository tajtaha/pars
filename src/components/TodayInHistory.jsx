import React, { useMemo, useState } from "react";
import { pageHref, pages } from "../data/pages.js";
import { todayFallbackFacts } from "../../js/data/today.js";
import {
  formatGregorianDate,
  formatJalaliDate,
  fromDateInputValue,
  getHistoryEntry,
  getRandomFallbackFact,
  shiftCalendarDate,
  toDateInputValue
} from "../../js/today.js";
import "../../css/today.css";

const words = {
  fa: {
    title: "امروز در تاریخ", description: "یک روز در تقویم شمسی و میلادی، همراه با یادداشتی برای بررسی.",
    jalali: "تقویم شمسی", gregorian: "تقویم میلادی", previous: "روز قبل", next: "روز بعد",
    datePicker: "انتخاب تاریخ میلادی", year: "سال یا دوره", category: "دسته‌بندی", source: "منبع",
    placeholder: "جای‌نگهدار محتوا", replace: "رویداد و جزئیات را با محتوای مستند جایگزین کن.",
    verify: "نیازمند راستی‌آزمایی", fallback: "واقعیت نمونه با منبع برای روزی که مدخلی ندارد",
    learnMore: "برو به صفحهٔ «امروز در تاریخ»"
  },
  en: {
    title: "Today in History", description: "A date in the Persian and Gregorian calendars, with a sourced note to review.",
    jalali: "Persian calendar", gregorian: "Gregorian calendar", previous: "Previous day", next: "Next day",
    datePicker: "Choose Gregorian date", year: "Year or era", category: "Category", source: "Source",
    placeholder: "Content placeholder", replace: "Replace this entry with a sourced historical event.",
    verify: "Needs verification", fallback: "Reference-linked sample fact for a day with no entry",
    learnMore: "Open Today in History"
  }
};

function localDateTimeValue(date) {
  return `${toDateInputValue(date)}T12:00:00`;
}

export default function TodayInHistory({ language, compact = false }) {
  const text = words[language];
  const [date, setDate] = useState(() => {
    const now = new Date();
    now.setHours(12, 0, 0, 0);
    return now;
  });
  const inputValue = toDateInputValue(date);
  const entry = getHistoryEntry(date);
  const fallback = useMemo(() => entry ? null : getRandomFallbackFact(), [entry, inputValue]);
  const jalaliLabel = formatJalaliDate(date, language);
  const gregorianLabel = formatGregorianDate(date, language);
  const todayPage = pages.find((page) => page.id === "today");
  const hasFallbackSources = todayFallbackFacts.some((fact) => fact.needsVerification && fact.source);

  function changeDay(offset) {
    setDate((current) => shiftCalendarDate(current, offset));
  }

  function chooseDate(event) {
    const nextDate = fromDateInputValue(event.target.value);
    if (nextDate) setDate(nextDate);
  }

  return (
    <section className={`today-history${compact ? " is-compact" : ""}`} aria-labelledby="today-history-heading">
      <div className="today-history-head">
        <div>
          <p className="section-kicker">{language === "fa" ? "روایت یک روز" : "A date, a story"}</p>
          <h2 id="today-history-heading">{text.title}</h2>
          {!compact && <p className="today-history-description">{text.description}</p>}
        </div>
        <div className="today-date-controls" role="group" aria-label={language === "fa" ? "پیمایش تاریخ" : "Date navigation"}>
          <button type="button" onClick={() => changeDay(-1)} aria-label={text.previous}>{language === "fa" ? "→" : "←"}</button>
          <label>
            <span>{text.datePicker}</span>
            <input type="date" value={inputValue} onChange={chooseDate} aria-label={text.datePicker} />
          </label>
          <button type="button" onClick={() => changeDay(1)} aria-label={text.next}>{language === "fa" ? "←" : "→"}</button>
        </div>
      </div>

      <div className="today-dates" aria-live="polite">
        <p><span>{text.jalali}</span><time dateTime={localDateTimeValue(date)}>{jalaliLabel}</time></p>
        <p><span>{text.gregorian}</span><time dateTime={localDateTimeValue(date)}>{gregorianLabel}</time></p>
      </div>

      {entry ? (
        <article className="today-entry is-placeholder" aria-live="polite">
          <div className="today-entry-kicker">
            <span>{text.placeholder}</span>
            <span>{text.verify}</span>
          </div>
          <p className="today-entry-copy" lang={language} dir={language === "fa" ? "rtl" : "ltr"}>{entry.text[language]}</p>
          <dl className="today-entry-meta">
            <div><dt>{text.year}</dt><dd>{entry.year[language]}</dd></div>
            <div><dt>{text.category}</dt><dd>{entry.category[language]}</dd></div>
            <div><dt>{text.source}</dt><dd>{entry.source[language]}</dd></div>
          </dl>
          <p className="today-verify-note">{text.replace}</p>
        </article>
      ) : (
        fallback && hasFallbackSources && (
          <article className="today-entry today-fallback" aria-live="polite">
            <div className="today-entry-kicker">
              <span>{text.fallback}</span>
              <span>{text.verify}</span>
            </div>
            <p className="today-entry-copy" lang={language} dir={language === "fa" ? "rtl" : "ltr"}>{fallback[language]}</p>
            <a href={fallback.source} target="_blank" rel="noreferrer">
              {text.source} ↗
            </a>
          </article>
        )
      )}

      {compact && <a className="today-more-link" href={pageHref(todayPage, "home")}>{text.learnMore} ↗</a>}
    </section>
  );
}
