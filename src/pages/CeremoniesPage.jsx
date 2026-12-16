/**
 * Ceremony dates, countdowns, and downloadable all-day calendar entries.
 */
import React, { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { ceremonyKnowledge, ceremonies } from "../../js/data/ceremonies.js";
import { createCeremonyIcs, getUpcomingCeremonies, isCeremonyToday } from "../../js/ceremonies.js";
import { getImageDimensions } from "../data/imageDimensions.js";
import "../../css/ceremonies.css";

const localImages = import.meta.glob("../../img/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

function imageUrl(file) {
  return localImages[`../../img/${file}`] || `../img/${file}`;
}

const ceremonyPhotos = [
  {
    image: "festival-haftsin.webp",
    caption: { fa: "سفرهٔ هفت‌سین، چیده‌شده برای نوروز.", en: "A Haft-Sin table arranged for Nowruz." },
    credit: "Katzenfee50 · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Haft-sin,_Nowruz,_Still-life-3205068.jpg"
  },
  {
    image: "festival-yalda.webp",
    caption: { fa: "سفرهٔ یلدا در آمستردام، ۲۰۱۱.", en: "A Yalda table in Amsterdam, 2011." },
    credit: "PersianDutchNetwork · CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Yalda_Night_Table_Amsterdam_2011_Photo_by_Pejman_Akbarzadeh_Persian_Dutch_Network.jpg"
  },
  {
    image: "festival-chaharshanbeh.webp",
    caption: { fa: "جشن آتش چهارشنبه‌سوری.", en: "The Chaharshanbeh Suri fire festival." },
    credit: "CC BY-SA 4.0 · Adventure.ir",
    source: "https://commons.wikimedia.org/wiki/File:Fire-festival-in-Iran.jpg"
  },
  {
    image: "festival-sizdah-bedar.webp",
    caption: { fa: "بزرگداشت سیزده‌بدر در هلند، ۲۰۱۱.", en: "A Sizdah Bedar gathering in the Netherlands, 2011." },
    credit: "PersianDutchNetwork · CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Persians_in_Holland_Celebrating_Sizdah_Bedar,_April_2011_-_Photo_by_Persian_Dutch_Network-PDN.jpg"
  }
];

const words = {
  fa: {
    title: "شمارش آیین‌ها", intro: "روزهای پیشِ‌رو را بر پایهٔ تاریخ‌های تقویمی ببین.",
    next: "آیین بعدی", today: "امروز روز این آیین است.", in: "تا روز آیین باقی‌مانده",
    days: "روز", hours: "ساعت", minutes: "دقیقه", all: "همهٔ آیین‌ها",
    traditions: "رسم‌های مرتبط", add: "افزودن به تقویم",
    photos: "آیین‌ها در تصویر", photosNote: "عکس‌ها از ویکی‌مدیا کامانز؛ نویسنده و مجوز هر عکس زیر آن آمده است.",
    timing: "شمارش بر پایهٔ روز تقویمی است؛ زمان دقیق نجومی نوروز و یلدا هر سال متفاوت است.",
    more: "بیشتر بخوانید", knowledgeTitle: "دفترچهٔ آیین‌ها", knowledgeIntro: "نوشتارهای کوتاه دربارهٔ تقویم، تنوع منطقه‌ای و آیین‌های زنده.",
    sourceLabel: "منبع"
  },
  en: {
    title: "Ceremonies Countdown", intro: "See upcoming celebrations by their calendar dates.",
    next: "Next ceremony", today: "Today is the day of this ceremony.", in: "Time until the ceremony day",
    days: "days", hours: "hours", minutes: "minutes", all: "All ceremonies",
    traditions: "Related customs", add: "Add to calendar",
    photos: "Traditions in pictures", photosNote: "Photographs from Wikimedia Commons; each caption links to its author and licence.",
    timing: "Countdowns use calendar dates; the exact astronomical moment of Nowruz and Yalda varies by year.",
    more: "Read more", knowledgeTitle: "Ceremony notes", knowledgeIntro: "Short readings on the calendar, regional variation, and living traditions.",
    sourceLabel: "Source"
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
            <article key={event.id} id={`ceremony-${event.id}`} className="ceremony-card">
              <div className="ceremony-card-heading">
                <div><h3>{event.name[language]}</h3><time dateTime={`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`}>{formatDate(date, language)}</time></div>
                <button type="button" onClick={() => downloadCalendar(event, date)}><Icon name="download" size={16} className="btn-icon" />{text.add}</button>
              </div>
              <p>{event.description[language]}</p>
              {event.notes?.[language]?.length > 0 && (
                <details className="ceremony-notes">
                  <summary>{text.more}</summary>
                  {event.notes[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </details>
              )}
              <h4>{text.traditions}</h4>
              <ul>{event.traditions[language].map((item) => <li key={item}>{item}</li>)}</ul>
              <a className="ceremony-source" href={event.source} target="_blank" rel="noreferrer">{language === "fa" ? "منبع" : "Source"} <Icon name="external" size={13} /></a>
            </article>
          ))}
        </div>
        <section className="ceremony-knowledge" aria-labelledby="ceremony-knowledge-title">
          <h2 id="ceremony-knowledge-title">{text.knowledgeTitle}</h2>
          <p className="ceremony-knowledge-intro">{text.knowledgeIntro}</p>
          <div className="ceremony-knowledge-grid">
            {ceremonyKnowledge.map((note) => (
              <article key={note.id}>
                <h3>{note.title[language]}</h3>
                {note.paragraphs[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <a href={note.source.url} target="_blank" rel="noreferrer">{text.sourceLabel}: {note.source.label} ↗</a>
              </article>
            ))}
          </div>
        </section>
        <section className="ceremony-gallery" aria-labelledby="ceremony-gallery-title">
          <h2 id="ceremony-gallery-title">{text.photos}</h2>
          <p className="ceremony-gallery-note">{text.photosNote}</p>
          <div className="ceremony-gallery-grid">
            {ceremonyPhotos.map((photo) => (
              <figure key={photo.image}>
                <img {...getImageDimensions(photo.image)} src={imageUrl(photo.image)} alt={photo.caption[language]} loading="lazy" decoding="async" />
                <figcaption>{photo.caption[language]} <a href={photo.source} target="_blank" rel="noreferrer">{photo.credit}</a></figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="ceremony-related" aria-labelledby="ceremony-related-title">
          <h2 id="ceremony-related-title">{language === "fa" ? "بیشتر در آیین‌ها و زندگی ایرانی" : "More in ceremonies and living Iran"}</h2>
          <RelatedLinks language={language} pageId="ceremonies" ids={["festivals", "haftsin", "cuisine", "today"]} />
        </section>
      </div>
    </>
  );
}
