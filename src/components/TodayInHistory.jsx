/**
 * Today's sourced history entry.
 */
import React, { useEffect, useMemo, useState } from "react";
import { pageHref, pages } from "../data/pages.js";
import Icon from "./Icon.jsx";
import { todayFallbackFacts } from "../../js/data/today.js";
import {
  formatGregorianDate,
  formatJalaliDate,
  fromDateInputValue,
  getHistoryEntry,
  getJalaliDateParts,
  getJalaliMonthDays,
  getJalaliMonthLabel,
  getRandomFallbackFact,
  shiftCalendarDate,
  shiftJalaliMonth,
  toDateInputValue
} from "../../js/today.js";
import "../../css/today.css";

const words = {
  fa: {
    title: "امروز در تاریخ", description: "یک روز در تقویم شمسی و میلادی، همراه با مدخل‌های دارای منبع.",
    jalali: "تقویم شمسی", gregorian: "تقویم میلادی", previous: "روز قبل", next: "روز بعد",
    datePicker: "انتخاب تاریخ میلادی", year: "سال یا دوره", category: "دسته‌بندی", source: "منبع",
    entryLabel: "مدخل تاریخی",
    verify: "دارای منبع", fallback: "از قفسهٔ منابع برای روزی که مدخلی ندارد",
    learnMore: "برو به صفحهٔ «امروز در تاریخ»", today: "برو به امروز",
    calendarView: "نمای تقویم شمسی", hideCalendar: "بستن تقویم", calendarLabel: "تقویم ماهانهٔ شمسی",
    previousMonth: "ماه قبل", nextMonth: "ماه بعد",
    entryLegend: "روز دارای مدخل", todayLegend: "امروز",
    computus: "تاریخ‌ها بر پایهٔ تقویم هجری خورشیدی (شمسی) و برابر میلادی نمایش داده می‌شوند.",
    weekdays: ["ش", "ی", "د", "س", "چ", "پ", "ج"]
  },
  en: {
    title: "Today in History", description: "A date in the Persian and Gregorian calendars, with source-linked entries.",
    jalali: "Persian calendar", gregorian: "Gregorian calendar", previous: "Previous day", next: "Next day",
    datePicker: "Choose Gregorian date", year: "Year or era", category: "Category", source: "Source",
    entryLabel: "Historical entry",
    verify: "Sourced", fallback: "From the reference shelf for a day without an entry",
    learnMore: "Open Today in History", today: "Jump to today",
    calendarView: "Persian calendar view", hideCalendar: "Hide calendar", calendarLabel: "Monthly Persian calendar",
    previousMonth: "Previous month", nextMonth: "Next month",
    entryLegend: "Day with an entry", todayLegend: "Today",
    computus: "Dates are shown in the Solar Hijri (Persian) and Gregorian calendars.",
    weekdays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"]
  }
};

function localDateTimeValue(date) {
  return `${toDateInputValue(date)}T12:00:00`;
}

function todayAtNoon() {
  const now = new Date();
  now.setHours(12, 0, 0, 0);
  return now;
}

export default function TodayInHistory({ language, compact = false }) {
  const text = words[language];
  const [date, setDate] = useState(todayAtNoon);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const initialParts = getJalaliDateParts(date);
  const [viewMonth, setViewMonth] = useState({ year: initialParts.year, month: initialParts.month });
  const inputValue = toDateInputValue(date);
  const todayValue = toDateInputValue(todayAtNoon());
  const entry = getHistoryEntry(date);
  const fallback = useMemo(() => entry ? null : getRandomFallbackFact(), [entry, inputValue]);
  const jalaliLabel = formatJalaliDate(date, language);
  const gregorianLabel = formatGregorianDate(date, language);
  const todayPage = pages.find((page) => page.id === "today");
  const hasFallbackSources = todayFallbackFacts.some((fact) => fact.source);
  const monthLabel = getJalaliMonthLabel(viewMonth.year, viewMonth.month, language);
  const monthGrid = useMemo(() => getJalaliMonthDays(viewMonth.year, viewMonth.month), [viewMonth.year, viewMonth.month]);
  const numberFormat = useMemo(() => new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US"), [language]);

  useEffect(() => {
    const parts = getJalaliDateParts(date);
    setViewMonth({ year: parts.year, month: parts.month });
  }, [inputValue]);

  function changeDay(offset) {
    setDate((current) => shiftCalendarDate(current, offset));
  }

  function chooseDate(event) {
    const nextDate = fromDateInputValue(event.target.value);
    if (nextDate) setDate(nextDate);
  }

  function chooseDay(day) {
    setDate(new Date(day));
  }

  function jumpToToday() {
    setDate(todayAtNoon());
  }

  function changeMonth(offset) {
    setViewMonth((current) => shiftJalaliMonth(current.year, current.month, offset));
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
          <button type="button" onClick={() => changeDay(-1)} aria-label={text.previous}><Icon name={language === "fa" ? "chevronRight" : "chevronLeft"} size={16} /></button>
          <label>
            <span>{text.datePicker}</span>
            <input type="date" value={inputValue} onChange={chooseDate} aria-label={text.datePicker} />
          </label>
          <button type="button" onClick={() => changeDay(1)} aria-label={text.next}><Icon name={language === "fa" ? "chevronLeft" : "chevronRight"} size={16} /></button>
          <button type="button" className="today-text-button" onClick={jumpToToday}>{text.today}</button>
          <button
            type="button"
            className={`today-text-button today-calendar-toggle${calendarOpen ? " is-active" : ""}`}
            aria-expanded={calendarOpen}
            aria-controls="today-calendar"
            onClick={() => setCalendarOpen((current) => !current)}
          >
            <Icon name="calendar" size={15} className="btn-icon" />{calendarOpen ? text.hideCalendar : text.calendarView}
          </button>
        </div>
      </div>

      <div className="today-dates" aria-live="polite">
        <p><span>{text.jalali}</span><time dateTime={localDateTimeValue(date)}>{jalaliLabel}</time></p>
        <p><span>{text.gregorian}</span><time dateTime={localDateTimeValue(date)}>{gregorianLabel}</time></p>
      </div>
      <p className="today-computus-note">{text.computus}</p>

      {calendarOpen && (
        <div className="today-calendar" id="today-calendar">
          <div className="today-calendar-head">
            <button type="button" onClick={() => changeMonth(-1)} aria-label={text.previousMonth}><Icon name={language === "fa" ? "chevronRight" : "chevronLeft"} size={16} /></button>
            <p aria-live="polite">{monthLabel}</p>
            <button type="button" onClick={() => changeMonth(1)} aria-label={text.nextMonth}><Icon name={language === "fa" ? "chevronLeft" : "chevronRight"} size={16} /></button>
          </div>
          <div className="today-calendar-grid" role="group" aria-label={`${text.calendarLabel}: ${monthLabel}`}>
            {text.weekdays.map((weekday) => <span className="today-calendar-weekday" key={weekday} aria-hidden="true">{weekday}</span>)}
            {Array.from({ length: monthGrid.offset }, (_, index) => <span className="today-calendar-pad" key={`pad-${index}`} aria-hidden="true" />)}
            {monthGrid.days.map((day) => {
              const parts = getJalaliDateParts(day);
              const value = toDateInputValue(day);
              const dayEntry = getHistoryEntry(day);
              const classes = ["today-calendar-day"];
              if (value === inputValue) classes.push("is-selected");
              if (value === todayValue) classes.push("is-today");
              if (dayEntry) classes.push("has-entry");
              return (
                <button
                  key={value}
                  type="button"
                  className={classes.join(" ")}
                  aria-pressed={value === inputValue}
                  aria-current={value === todayValue ? "date" : undefined}
                  aria-label={`${formatJalaliDate(day, language)}${dayEntry ? (language === "fa" ? "؛ دارای مدخل" : "; entry available") : ""}`}
                  onClick={() => chooseDay(day)}
                >
                  <span>{numberFormat.format(parts.day)}</span>
                  {dayEntry && <span className="today-calendar-dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <p className="today-calendar-legend">
            <span className="today-calendar-dot" aria-hidden="true" />{text.entryLegend}
            <span className="today-calendar-today-mark" aria-hidden="true" />{text.todayLegend}
          </p>
        </div>
      )}

      {entry ? (
        <article className="today-entry" aria-live="polite">
          <div className="today-entry-kicker">
            <span>{text.entryLabel}</span>
            <span>{text.verify}</span>
          </div>
          <p className="today-entry-copy" lang={language} dir={language === "fa" ? "rtl" : "ltr"}>{entry.text[language]}</p>
          <dl className="today-entry-meta">
            <div><dt>{text.year}</dt><dd>{entry.year[language]}</dd></div>
            <div><dt>{text.category}</dt><dd>{entry.category[language]}</dd></div>
            <div><dt>{text.source}</dt><dd>{entry.source.url ? <a href={entry.source.url} target="_blank" rel="noreferrer">{entry.source[language]} <Icon name="external" size={13} /></a> : entry.source[language]}</dd></div>
          </dl>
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
              {text.source} <Icon name="external" size={13} />
            </a>
          </article>
        )
      )}

      {compact && <a className="today-more-link" href={pageHref(todayPage, "home")}>{text.learnMore} <Icon name="external" size={13} /></a>}
    </section>
  );
}
