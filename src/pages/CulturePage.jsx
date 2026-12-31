/**
 * Culture tabs (music, crafts, architecture, and more) built from content modules.
 */
import React, { useEffect, useRef, useState } from "react";
import { Tabs } from "antd";
import { cultureTopics } from "../../js/data/culture.js";
import { instruments } from "../../js/data/instruments.js";
import { extraRecordings } from "../data/recordings.js";
import PageHero from "../components/PageHero.jsx";
import VideoGallery from "../components/VideoGallery.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { videos } from "../data/videos.js";
import { getImageDimensions } from "../data/imageDimensions.js";
import "../../css/culture.css";

const localAudio = import.meta.glob("../../media/audio/*.mp3", {
  eager: true,
  import: "default",
  query: "?url"
});

const localImages = import.meta.glob(
  ["../../img/**/*.{webp,jpg,jpeg,png,svg}", "!../../img/brand/**"],
  {
    eager: true,
    import: "default",
    query: "?url"
  }
);

const labels = {
  fa: {
    title: "فرهنگ و هنر", intro: "از شعر و موسیقی تا معماری، خوراک، جشن‌ها و هنرهای دستی را کاوش کن.",
    introHeading: "روایت‌هایی از زندگی فرهنگی", sections: "بخش‌ها",
    gallery: "گالری تصاویر", imageNote: "عکس‌ها از ویکی‌مدیا کامانز؛ نویسنده و مجوز هر عکس زیر آن آمده است.",
    didYouKnow: "آیا می‌دانستی؟", miniQuiz: "آزمون کوتاه این موضوع",
    videos: "ویدیوها", videoNote: "ویدیوها از ویکی‌مدیا کامانز؛ نام سازنده و مجوز هر ویدیو زیر آن آمده است.",
    references: "منابع", close: "بستن تصویر", previous: "تصویر پیشین", next: "تصویر بعدی",
    poems: "منتخب شعر", poemsNote: "متن‌های کلاسیک در مالکیت عمومی‌اند؛ ترجمه‌های انگلیسی آزاد و برای آشنایی‌اند. برای متن کامل به پیوند گنجور مراجعه کنید.",
    facts: "دانستنی‌های کلیدی", factNote: "این نکته‌ها برای مرور سریع موضوع‌اند و جای منابع تفصیلی را نمی‌گیرند.", source: "متن کامل و منبع",
    contents: "در این صفحه", relatedTitle: "بیشتر در فرهنگ و هنر",
    verseTitle: "بیتِ روز", verseIntro: "یک بیت تصادفی از شاعران این صفحه ببین و ترجمه را خودت رد یا نشان کن.",
    verseNext: "بیت دیگر", verseShow: "نمایش ترجمه", verseHide: "پنهان کردن ترجمه", verseFrom: "از",
    listenTitle: "گوش دادن به سازها", listenIntro: "نمونه‌های صوتی دارای مجوز از سازهای ایرانی؛ هر بار یک نمونه پخش می‌شود.", listenCredit: "اعتبار",
    extraTitle: "اتاق شنیدن", extraIntro: "دو اجرای دیگر از موسیقی ایرانی با مجوز بازنشر."
  },
  en: {
    title: "Culture & Arts", intro: "Explore poetry, music, architecture, cuisine, festivals, and crafts.",
    introHeading: "Stories of cultural life", sections: "Explore a topic",
    gallery: "Image gallery", imageNote: "Photographs from Wikimedia Commons; each caption links to its author and licence.",
    didYouKnow: "Did you know?", miniQuiz: "Take a short quiz on this topic",
    videos: "Videos", videoNote: "Videos from Wikimedia Commons; each caption links to its author and licence.",
    references: "References", close: "Close image", previous: "Previous image", next: "Next image",
    poems: "Selected poems", poemsNote: "The classical texts are in the public domain; the English versions are free translations for orientation. Open the Ganjoor link for the full text.",
    facts: "Key facts", factNote: "These points are a quick review and do not replace the detailed references.", source: "Full text and source",
    contents: "On this page", relatedTitle: "More in Culture & Arts",
    verseTitle: "Verse of the day", verseIntro: "See a random verse from the poets on this page and reveal its translation when you want.",
    verseNext: "Another verse", verseShow: "Show translation", verseHide: "Hide translation", verseFrom: "from",
    listenTitle: "Listen to the instruments", listenIntro: "Licensed recordings of Iranian instruments; one clip plays at a time.", listenCredit: "Credit",
    extraTitle: "Listening room", extraIntro: "Two further licensed performances of Iranian music."
  }
};

function imageUrl(file) {
  return localImages[`../../img/${file}`] || `../img/${file}`;
}

// A small poetry interaction: draw a random verse from the topic's poems and
// let the reader reveal or hide the English translation. The draw avoids
// repeating the same verse twice in a row.
function ListeningStrip({ language, text }) {
  const recordings = instruments.filter((item) => item.audioPath);
  const playing = useRef(null);
  useEffect(() => () => playing.current?.pause(), []);
  return (
    <div className="listen-grid">
      {recordings.map((instrument) => (
        <article className="listen-card" key={instrument.id}>
          <h3>{instrument.name[language]}</h3>
          <audio controls preload="none" src={localAudio[`../../media/audio/${instrument.audioPath}`] || `../media/audio/${instrument.audioPath}`} onPlay={(event) => {
            if (playing.current && playing.current !== event.currentTarget) { playing.current.pause(); playing.current.currentTime = 0; }
            playing.current = event.currentTarget;
          }} />
          {instrument.credits?.audio && (
            <small>{text.listenCredit}: <a href={instrument.credits.audio.source} target="_blank" rel="noreferrer">{instrument.credits.audio.credit}</a></small>
          )}
        </article>
      ))}
    </div>
  );
}

function ExtraRecordings({ language, text }) {
  const playing = useRef(null);
  useEffect(() => () => playing.current?.pause(), []);
  return (
    <div className="listen-grid">
      {extraRecordings.map((item) => (
        <article className="listen-card" key={item.id}>
          <h3>{item.title[language]}</h3>
          <p>{item.note[language]}</p>
          <audio controls preload="none" src={localAudio[`../../media/audio/${item.file}`] || `../media/audio/${item.file}`} onPlay={(event) => {
            if (playing.current && playing.current !== event.currentTarget) { playing.current.pause(); playing.current.currentTime = 0; }
            playing.current = event.currentTarget;
          }} />
          <small>{text.listenCredit}: <a href={item.source} target="_blank" rel="noreferrer">{item.credit}</a></small>
        </article>
      ))}
    </div>
  );
}

function RandomVerse({ poems, language, text }) {
  const isEnglish = language === "en";
  const [pick, setPick] = useState(null);
  const [showTranslation, setShowTranslation] = useState(false);

  function draw() {
    const total = poems.length;
    if (!total) return;
    let next = Math.floor(Math.random() * total);
    if (pick && total > 1 && next === pick.poemIndex) next = (next + 1) % total;
    const poem = poems[next];
    let verseIndex = Math.floor(Math.random() * poem.verses.length);
    if (pick && next === pick.poemIndex && poem.verses.length > 1 && verseIndex === pick.verseIndex) {
      verseIndex = (verseIndex + 1) % poem.verses.length;
    }
    setPick({ poemIndex: next, verseIndex });
    setShowTranslation(false);
  }

  const poem = pick ? poems[pick.poemIndex] : null;
  const verse = poem ? poem.verses[pick.verseIndex] : null;

  return (
    <div className="poem-draw" role="group" aria-label={text.verseTitle}>
      <div className="poem-draw-head">
        <h3>{text.verseTitle}</h3>
        <p>{text.verseIntro}</p>
      </div>
      {verse && (
        <figure className="poem-draw-card">
          <blockquote lang="fa" dir="rtl">{verse.fa}</blockquote>
          {showTranslation ? (
            <p className="poem-draw-translation" lang="en" dir="ltr">{verse.en}</p>
          ) : null}
          <figcaption>{text.verseFrom} {poem.poet[language]} · {poem.title[language]}</figcaption>
        </figure>
      )}
      <div className="poem-draw-actions">
        <button type="button" onClick={draw}>{verse ? text.verseNext : text.verseTitle}</button>
        {verse && (
          <button type="button" aria-pressed={showTranslation} onClick={() => setShowTranslation((value) => !value)}>
            {showTranslation ? text.verseHide : text.verseShow}
          </button>
        )}
      </div>
    </div>
  );
}

const relatedTopics = {
  poetry: ["shahnameh", "hafez", "music", "culture"],
  music: ["instruments", "poetry", "ceremonies", "culture"],
  cuisine: ["map", "ceremonies", "crafts", "culture"],
  architecture: ["map", "crafts", "today", "culture"],
  festivals: ["ceremonies", "haftsin", "cuisine", "culture"],
  crafts: ["instruments", "architecture", "map", "culture"]
};

export default function CulturePage({ language, pageId }) {
  const isEnglish = language === "en";
  const text = labels[language];
  const topic = cultureTopics.find((item) => item.id === pageId);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const dialogRef = useRef(null);
  const lastTrigger = useRef(null);
  const hub = pageId === "culture" || !topic;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    dialogRef.current?.focus();
    function handleKey(event) {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") setLightboxIndex((index) => (index + 1) % topic.gallery.length);
      if (event.key === "ArrowLeft") setLightboxIndex((index) => (index - 1 + topic.gallery.length) % topic.gallery.length);
      if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll("button:not([disabled])");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, topic]);

  useEffect(() => {
    if (lightboxIndex === null) lastTrigger.current?.focus();
  }, [lightboxIndex]);

  const title = hub ? text.title : topic.title[language];
  const description = hub ? text.intro : topic.intro[language];
  const hasVideos = topic ? videos.some((video) => video.topics.includes(topic.id)) : false;
  const tocItems = topic
    ? [
      ...topic.sections.map((section, index) => ({ href: `#section-${index + 1}`, label: section.title[language] })),
      ...(topic.facts?.length ? [{ href: "#culture-facts-title", label: text.facts }] : []),
      ...(topic.poems?.length ? [{ href: "#culture-poems-title", label: text.poems }] : []),
      { href: "#culture-gallery-title", label: text.gallery },
      ...(hasVideos ? [{ href: "#culture-videos-title", label: text.videos }] : []),
      { href: "#culture-did-you-know", label: text.didYouKnow },
      { href: "#culture-references-title", label: text.references }
    ]
    : [];

  return (
    <>
      <PageHero language={language} pageId={pageId} title={title} description={description} />
      {hub
        ? <section className="culture-hub">
          <div className="culture-hub-intro"><p className="section-kicker">{isEnglish ? "A living heritage" : "میراثی زنده"}</p><h2>{text.introHeading}</h2><p>{text.intro}</p></div>
          <div className="culture-topic-grid">
            {cultureTopics.map((item, index) => (
              <a className="culture-topic-card" key={item.id} href={`./${item.id}.html`}>
                <span className="culture-topic-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title[language]}</h3>
                <p>{item.intro[language]}</p>
                <span className="culture-topic-link">{isEnglish ? "Explore topic" : "کاوش این موضوع"} ↗</span>
              </a>
            ))}
          </div>
          <VideoGallery language={language} heading={text.videos} note={text.videoNote} />
        </section>
        : <article className="culture-article">
          <nav className="page-toc" aria-label={text.contents}>
            <span className="page-toc-title">{text.contents}</span>
            <ol>{tocItems.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ol>
          </nav>
          <section aria-labelledby="culture-sections-title">
            <h2 id="culture-sections-title">{text.sections}</h2>
            <div className="culture-sections">
              {topic.sections.map((section, index) => <section id={`section-${index + 1}`} key={section.title.en}><h3>{section.title[language]}</h3><p>{section.text[language]}</p></section>)}
            </div>
          </section>
          {topic.facts?.length > 0 && (
            <section className="culture-facts" id="culture-facts" aria-labelledby="culture-facts-title">
              <h2 id="culture-facts-title">{text.facts}</h2>
              <p className="culture-image-note">{text.factNote}</p>
              <div className="culture-fact-grid">
                {topic.facts.map((fact, index) => (
                  <article className="culture-fact-card" key={fact.en}>
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <p>{fact[language]}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          {topic.id === "music" && (
            <section className="culture-listen" aria-labelledby="culture-listen-title">
              <h2 id="culture-listen-title">{text.listenTitle}</h2>
              <p className="culture-image-note">{text.listenIntro}</p>
              <ListeningStrip language={language} text={text} />
              <h2>{text.extraTitle}</h2>
              <p className="culture-image-note">{text.extraIntro}</p>
              <ExtraRecordings language={language} text={text} />
            </section>
          )}
          {topic.poems?.length > 0 && (
            <section className="culture-poems" id="culture-poems" aria-labelledby="culture-poems-title">
              <h2 id="culture-poems-title">{text.poems}</h2>
              <p className="culture-image-note">{text.poemsNote}</p>
              <Tabs
                className="culture-poem-tabs"
                items={topic.poems.map((poem, index) => ({
                  key: String(index),
                  label: `${poem.poet[language]} · ${poem.title[language]}`,
                  children: (
                    <div className="poem-panel">
                      <div className="poem-verses" lang="fa" dir="rtl">
                        {poem.verses.map((verse) => <p key={verse.fa}>{verse.fa}</p>)}
                      </div>
                      <div className="poem-translation" lang="en" dir="ltr">
                        {poem.verses.map((verse) => <p key={verse.en}>{verse.en}</p>)}
                      </div>
                      <p className="poem-note">{poem.note[language]}</p>
                      <a className="poem-source" href={poem.source} target="_blank" rel="noreferrer">{text.source} ↗</a>
                    </div>
                  )
                }))}
              />
              <RandomVerse poems={topic.poems} language={language} text={text} />
            </section>
          )}
          <section className="culture-gallery" id="culture-gallery" aria-labelledby="culture-gallery-title">
            <h2 id="culture-gallery-title">{text.gallery}</h2>
            <p className="culture-image-note">{text.imageNote}</p>
            <div className="culture-gallery-grid">
              {topic.gallery.map((image, index) => (
                <figure key={image.image + image.source}>
                  <button type="button" className="culture-gallery-trigger" aria-label={`${isEnglish ? "Enlarge" : "بزرگ‌نمایی"}: ${image.alt[language]}`} onClick={(event) => {
                    lastTrigger.current = event.currentTarget;
                    setLightboxIndex(index);
                  }}>
                    <img {...getImageDimensions(image.image)} src={imageUrl(image.image)} alt={image.alt[language]} loading="lazy" decoding="async" />
                  </button>
                  <figcaption>{image.caption[language]} <a href={image.source} target="_blank" rel="noreferrer">{image.credit}</a></figcaption>
                </figure>
              ))}
            </div>
          </section>
          <VideoGallery language={language} id="culture-videos" topic={topic.id} heading={text.videos} note={text.videoNote} />
          <aside className="culture-fact" id="culture-did-you-know"><h2>{text.didYouKnow}</h2><p>{topic.didYouKnow[language]}</p></aside>
          <a className="culture-quiz-link" href={`./quiz.html?topic=${encodeURIComponent(topic.quizTopic)}`}>{text.miniQuiz} ↗</a>
          <section className="culture-references" id="culture-references" aria-labelledby="culture-references-title">
            <h2 id="culture-references-title">{text.references}</h2>
            <ol>{topic.references.map((reference, index) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">[{index + 1}] {reference.label} ↗</a></li>)}</ol>
          </section>
          <section className="culture-related" aria-labelledby="culture-related-title">
            <h2 id="culture-related-title">{text.relatedTitle}</h2>
            <RelatedLinks language={language} pageId={topic.id} ids={relatedTopics[topic.id] || ["culture", "map", "instruments", "cuisine"]} />
          </section>
          {lightboxIndex !== null && (
            <div className="culture-lightbox" role="dialog" aria-modal="true" aria-label={text.gallery} tabIndex={-1} ref={dialogRef} onClick={(event) => {
              if (event.target === event.currentTarget) setLightboxIndex(null);
            }}>
              <button className="culture-lightbox-close" type="button" onClick={() => setLightboxIndex(null)} aria-label={text.close}>×</button>
              <button className="culture-lightbox-previous" type="button" onClick={() => setLightboxIndex((index) => (index - 1 + topic.gallery.length) % topic.gallery.length)} aria-label={text.previous}>‹</button>
              <figure>
                <img {...getImageDimensions(topic.gallery[lightboxIndex].image)} src={imageUrl(topic.gallery[lightboxIndex].image)} alt={topic.gallery[lightboxIndex].alt[language]} loading="lazy" decoding="async" />
                <figcaption>{topic.gallery[lightboxIndex].caption[language]} · {topic.gallery[lightboxIndex].credit}</figcaption>
              </figure>
              <button className="culture-lightbox-next" type="button" onClick={() => setLightboxIndex((index) => (index + 1) % topic.gallery.length)} aria-label={text.next}>›</button>
            </div>
          )}
        </article>}
    </>
  );
}
