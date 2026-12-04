import React, { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { ceremonies } from "../../js/data/ceremonies.js";
import { createCeremonyIcs, getUpcomingCeremonies, isCeremonyToday } from "../../js/ceremonies.js";
import "../../css/ceremonies.css";

const words = {
  fa: {
    title: "شمارش آیین‌ها", intro: "روزهای پیشِ‌رو را بر پایهٔ تاریخ‌های تقویمی ببین.",
    next: "آیین بعدی", today: "امروز روز این آیین است.", in: "تا روز آیین باقی‌مانده",
    days: "روز", hours: "ساعت", minutes: "دقیقه", all: "همهٔ آیین‌ها",
    traditions: "رسم‌های نمونه", add: "افزودن به تقویم", verify: "نیازمند راستی‌آزمایی",
    timing: "شمارش بر پایهٔ روز تقویمی است؛ زمان دقیق نجومی نوروز و یلدا باید پیش از انتشار در پیکربندی بررسی شود."
  },
  en: {
    title: "Ceremonies Countdown", intro: "See upcoming celebrations by their calendar dates.",
    next: "Next ceremony", today: "Today is the day of this ceremony.", in: "Time until the ceremony day",
    days: "days", hours: "hours", minutes: "minutes", all: "All ceremonies",
    traditions: "Sample traditions", add: "Add to calendar", verify: "Needs verification",
    timing: "Countdowns use calendar dates; verify exact astronomical moments for Nowruz and Yalda in the configuration before publishing."
  }
};

function formatDate(date, language) {
  return new Intl.DateTimeFormat(language === "fa" ? "fa-IR-u-ca-persian" : "en-US", {
    year: "numeric", month: "long", day: "numeric"
  }).format(date);
}

function countdownParts(date, now) {
  const totalMinutes = Math.max(0, Math.floor((date.getTime() - now.getTime()) / 60000));
  return {
    days: Math.floor(totalMinutes / 1440),
    hours: Math.floor((totalMinutes % 1440) / 60),
    minutes: totalMinutes % 60
  };
}

function downloadCalendar(event, date) {
  const blob = new Blob([createCeremonyIcs(event, date)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function CeremoniesPage({ language }) {
  const text = words[language];
  const [now, setNow] = useState(() => new Date());
  const upcoming = useMemo(() => getUpcomingCeremonies(now), [now]);
  const next = upcoming[0];
  const countdown = next ? countdownParts(next.date, now) : null;

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <PageHero language={language} pageId="ceremonies" title={text.title} description={text.intro} />
      <div className="ceremonies-main">
        <p className="ceremonies-verify" role="note">{text.timing}</p>
        {next && <section className="ceremony-countdown" aria-labelledby="ceremony-next-heading">
          <p className="section-kicker">{text.next}</p>
          <h2 id="ceremony-next-heading">{next.event.name[language]}</h2>
          <p>{formatDate(next.date, language)}</p>
          {isCeremonyToday(next.date, now)
            ? <p className="ceremony-today" role="status">{text.today}</p>
            : <div className="ceremony-clock" aria-live="polite">
              <span><bdi dir="ltr">{countdown.days}</bdi>{text.days}</span>
              <span><bdi dir="ltr">{countdown.hours}</bdi>{text.hours}</span>
              <span><bdi dir="ltr">{countdown.minutes}</bdi>{text.minutes}</span>
            </div>}
        </section>}
        <h2 className="ceremonies-list-title">{text.all}</h2>
        <div className="ceremony-list">
          {upcoming.map(({ event, date }) => (
            <article key={event.id} className="ceremony-card">
              <div className="ceremony-card-heading">
                <div><h3>{event.name[language]}</h3><time dateTime={`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`}>{formatDate(date, language)}</time></div>
                <button type="button" onClick={() => downloadCalendar(event, date)}>{text.add}</button>
              </div>
              <p>{event.description[language]}</p>
              <h4>{text.traditions}</h4>
              <ul>{event.traditions[language].map((item) => <li key={item}>{item}</li>)}</ul>
              {event.needsVerification && <span className="ceremony-verify-tag">{text.verify}</span>}
              <a className="ceremony-source" href={event.source} target="_blank" rel="noreferrer">{language === "fa" ? "منبع برای بررسی" : "Reference to review"} ↗</a>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
