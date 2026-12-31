/**
 * Home page: hero, era timeline, daily card, and entry points to every section. Content is composed from data modules so Persian and English stay in step.
 */
import React, { useEffect, useState } from "react";
import { pages, pageHref, pageTitle } from "../data/pages.js";
import { getImageDimensions } from "../data/imageDimensions.js";
import { LatestNews } from "./NewsPage.jsx";
import TodayInHistory from "../components/TodayInHistory.jsx";
import VideoGallery from "../components/VideoGallery.jsx";
import SeasonalGreeting from "../components/SeasonalGreeting.jsx";
import DailyChallenge from "../components/DailyChallenge.jsx";
import IranScrollMap from "../components/IranScrollMap.jsx";
import SaveButton from "../components/SaveButton.jsx";
import TrustStrip from "../components/TrustStrip.jsx";
import Icon from "../components/Icon.jsx";
import { todayFallbackFacts } from "../../js/data/today.js";
import { eras as eraData, eraHref } from "../data/eras.js";
import { learningPaths } from "../data/learningPaths.js";

const localImages = import.meta.glob("../../img/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

export default function HomePage({ language, season = "spring" }) {
  const [activeEra, setActiveEra] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const isEnglish = language === "en";
  const era = eraData[activeEra];
  const hero = eraData[heroIndex];

  const eraProgressText = isEnglish
    ? `${activeEra + 1} of ${eraData.length} eras`
    : `${new Intl.NumberFormat("fa-IR").format(activeEra + 1)} از ${new Intl.NumberFormat("fa-IR").format(eraData.length)} دوره`;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % eraData.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroIndex]);

  useEffect(() => {
    const steps = [...document.querySelectorAll(".era-step")];
    if (!steps.length || !("IntersectionObserver" in window)) return undefined;
    steps.forEach((step, index) => {
      step.style.top = `${index * 100}vh`;
      step.style.height = "100vh";
      step.setAttribute("aria-hidden", "true");
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveEra(Number(entry.target.dataset.era));
      });
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const asset = (filename) => localImages[`../../img/${filename}`] || `../img/${filename}`;
  const intro = isEnglish
    ? "The past lives beyond books: in a tile's pattern, a familiar melody, and traditions carried across generations."
    : "اینجا گذشته فقط در کتاب‌ها نیست؛ در نقش یک کاشی، در نغمه‌ای آشنا و در رسم‌هایی که نسل به نسل مانده‌اند، جاری است.";
  const pathCount = isEnglish ? learningPaths.length : new Intl.NumberFormat("fa-IR").format(learningPaths.length);
  const featureIds = ["map", "hafez", "name", "alphabet", "pattern", "haftsin", "quiz"];
  const featureIcons = ["map", "book", "pen", "letters", "pattern", "bowl", "quiz"];
  const featureCopy = isEnglish
    ? [
      ["Explore the heritage map", "Discover places across Iran"],
      ["Open a Hafez reading", "A sourced couplet and reflection"],
      ["Write your name", "Explore Persian lettering"],
      ["Explore the alphabet", "Learn all 32 Persian letters"],
      ["Design a pattern", "Create geometric tile-inspired art"],
      ["Arrange Haft-Sin", "Build a Nowruz table"],
      ["Test your knowledge", "Try culture quizzes"]
    ]
    : [
      ["نقشهٔ میراث را ببین", "مکان‌هایی در گوشه‌وکنار ایران"],
      ["فال حافظ را باز کن", "بیتی مستند و برداشتی کوتاه"],
      ["نامت را بنویس", "با نوشتار فارسی آشنا شو"],
      ["الفبای فارسی را بیاموز", "با ۳۲ حرف فارسی آشنا شو"],
      ["نقشی طراحی کن", "نقش‌های هندسی الهام‌گرفته از کاشی"],
      ["هفت‌سین را بچین", "سفره‌ای برای نوروز بساز"],
      ["دانسته‌هایت را بیازما", "آزمون‌های فرهنگ"]
    ];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true">
          <img key={hero.image} style={hero.imagePosition ? { objectPosition: hero.imagePosition } : undefined} src={asset(hero.image)} alt="" loading="eager" fetchPriority="high" decoding="async" />
        </div>
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-star" aria-hidden="true"><Icon name="sparkle" size={14} /></span>{isEnglish ? "A journey to our roots, a view to tomorrow" : "سفری به ریشه‌ها، نگاهی به فردا"}</p>
          <h1 id="hero-title">{isEnglish ? <>Iran, a land of<br /><span>a thousand stories</span></> : <>ایران، سرزمین<br /><span>هزار و یک روایت</span></>}</h1>
          <p className="hero-copy">{isEnglish ? "From the grandeur of Persepolis to the voice of Hafez, from Isfahan's tiles to living traditions — discover Iran with Iran Negasht." : "از شکوه تخت جمشید تا طنین شعر حافظ، از رنگ کاشی‌های اصفهان تا گرمای آیین‌ها؛ با ایران نگاشت، ایران را دوباره کشف کن."}</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#journey">{isEnglish ? "Begin the journey" : "سفر را آغاز کن"} <Icon name={isEnglish ? "arrowRight" : "arrowLeft"} size={18} /></a>
            <a className="button button-glass" href={pageHref(pages.find((page) => page.id === "culture"), "home")}><Icon name="play" size={16} />{isEnglish ? "A window into Iranian culture" : "دریچه‌ای به فرهنگ ایران"}</a>
          </div>
        </div>
        <a className="hero-scroll" href="#journey" aria-label={isEnglish ? "Scroll to the journey through history" : "پیمایش به بخش سفر در تاریخ"}><span /></a>
        <div className="hero-slides" role="group" aria-label={isEnglish ? "Featured images from Iranian history" : "تصاویر برگزیده از تاریخ ایران"}>
          <button
            type="button"
            className="hero-slide-arrow"
            aria-label={isEnglish ? "Previous featured image" : "تصویر برگزیدهٔ قبلی"}
            onClick={() => setHeroIndex((current) => (current - 1 + eraData.length) % eraData.length)}
          >
            <Icon name={isEnglish ? "chevronLeft" : "chevronRight"} size={20} />
          </button>
          <div className="hero-slide-dots">
            {eraData.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                className={index === heroIndex ? "is-active" : ""}
                aria-label={`${isEnglish ? slide.captionEn : slide.captionFa} (${index + 1}/${eraData.length})`}
                aria-pressed={index === heroIndex}
                onClick={() => setHeroIndex(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="hero-slide-arrow"
            aria-label={isEnglish ? "Next featured image" : "تصویر برگزیدهٔ بعدی"}
            onClick={() => setHeroIndex((current) => (current + 1) % eraData.length)}
          >
            <Icon name={isEnglish ? "chevronRight" : "chevronLeft"} size={20} />
          </button>
        </div>
      </section>
      <div className="hero-credit-strip">
        <span>{isEnglish ? hero.captionEn : hero.captionFa}</span>
        <a href={hero.source} target="_blank" rel="noreferrer">{hero.credit}</a>
      </div>
      <SeasonalGreeting language={language} season={season} />
      <section className="intro section-wrap">
        <div className="section-kicker">{isEnglish ? "Iran Negasht, a window to Iran" : "ایران نگاشت، پنجره‌ای به ایران"}</div>
        <h2>{isEnglish ? <>Stories that <em>live on</em></> : <>روایت‌هایی که <em>زنده‌اند</em></>}</h2>
        <p>{intro}</p>
        <div className="feature-links">
          {featureIds.map((id, index) => {
            const page = pages.find((item) => item.id === id);
            return (
              <a key={id} href={pageHref(page, "home")}>
                <span className="feature-icon" aria-hidden="true"><Icon name={featureIcons[index]} size={22} /></span>
                <strong>{featureCopy[index][0]}</strong><span>{featureCopy[index][1]}</span>
              </a>
            );
          })}
        </div>
        <a className="home-about-teaser" href={pageHref(pages.find((page) => page.id === "about"), "home")}>
          <span className="section-kicker">{isEnglish ? "About Iran Negasht" : "دربارهٔ ایران نگاشت"}</span>
          <strong>{isEnglish ? "A student project for thoughtful, bilingual exploration." : "پروژه‌ای دانشجویی برای کاوشی سنجیده و دوزبانه."}</strong>
          <span className="teaser-arrow" aria-hidden="true"><Icon name="arrowUp" size={20} /></span>
        </a>
      </section>

      <section className="paths-teaser section-wrap" aria-labelledby="paths-teaser-title">
        <div className="paths-teaser-head">
          <div>
            <p className="section-kicker">{isEnglish ? "Learn by doing" : "با انجام دادن بیاموز"}</p>
            <h2 id="paths-teaser-title">{isEnglish ? "Start with a path, not a page" : "با یک مسیر شروع کن، نه یک صفحه"}</h2>
          </div>
          <a className="text-link" href={pageHref(pages.find((page) => page.id === "paths"), "home")}>
            {isEnglish ? `All ${pathCount} paths` : `هر ${pathCount} مسیر`} <Icon name={isEnglish ? "arrowRight" : "arrowLeft"} size={16} />
          </a>
        </div>
        <div className="paths-teaser-grid">
          {learningPaths.slice(0, 3).map((path) => (
            <a key={path.id} href={`${pageHref(pages.find((page) => page.id === "paths"), "home")}#${path.id}`}>
              <strong>{path.title[language]}</strong>
              <span>{path.goal[language]}</span>
              <small>{path.time[language]}</small>
            </a>
          ))}
        </div>
      </section>
      <section className="journey" id="journey" aria-labelledby="journey-title">
        <div className="journey-sticky" id="journey-stage" style={{ "--era-color": era.color, "--era-accent": era.accent, "--era-image": `url("${asset(era.image)}")` }}>
          <div className="journey-ornament" aria-hidden="true" />
          <div className="journey-inner">
            <div className="journey-meta">
              <p className="section-kicker">{isEnglish ? "Iran Negasht timeline" : "خط زمان ایران نگاشت"}</p>
              <p className="journey-count" aria-label={eraProgressText}>
                <span>{isEnglish ? String(activeEra + 1).padStart(2, "0") : new Intl.NumberFormat("fa-IR").format(activeEra + 1).padStart(2, "۰")}</span>
                <span className="count-divider" aria-hidden="true">—</span>
                <span>{isEnglish ? "07" : "۰۷"}</span>
              </p>
            </div>
            <div className="journey-copy" aria-live="polite">
              <p className="era-date">{isEnglish ? era.dateEn : era.dateFa}</p>
              <h2 id="journey-title">{isEnglish ? "A journey through 2,500 years" : "سفر در ۲۵۰۰ سال"}</h2>
              <h3>{isEnglish ? era.en : era.fa}</h3>
              <p>{isEnglish ? era.textEn : era.textFa}</p>
              <p className="era-highlight"><span>{isEnglish ? "A place to explore" : "ردپایی برای کشف"}</span><strong>{isEnglish ? era.highlightEn : era.highlightFa}</strong></p>
              <a className="text-link era-explore-button" href={eraHref(era.id, "home")}>{isEnglish ? "More about this era" : "بیشتر درباره این دوره"} <Icon name={isEnglish ? "arrowRight" : "arrowLeft"} size={16} /></a>
            </div>
            <figure className="journey-visual">
              <img {...getImageDimensions(era.image)} src={asset(era.image)} alt={isEnglish ? era.altEn : era.altFa} loading="lazy" decoding="async" />
              <figcaption>
                <span>{isEnglish ? era.captionEn : era.captionFa}</span>
                <a href={era.source} target="_blank" rel="noreferrer">{era.credit}</a>
              </figcaption>
            </figure>
            <div className="era-progress" aria-label={isEnglish ? "Journey through time" : "سفر در زمان"}>
              <span className="progress-label">{isEnglish ? "Journey through time" : "سفر در زمان"}</span>
              <div className="progress-track" role="progressbar" aria-label={isEnglish ? "Journey through the eras" : "پیشرفت سفر در دوره‌ها"} aria-valuemin={1} aria-valuemax={eraData.length} aria-valuenow={activeEra + 1} aria-valuetext={eraProgressText}>
                <span style={{ width: `${((activeEra + 1) / eraData.length) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
        <div className="era-steps" aria-hidden="true">
          {eraData.map((item, index) => <article className={`era-step${activeEra === index ? " is-active" : ""}`} data-era={index} key={item.en} aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><h3>{isEnglish ? item.en : item.fa}</h3></article>)}
        </div>
      </section>
      <section className="era-links section-wrap" id="era-pages" aria-labelledby="era-links-title">
        <div className="era-links-head">
          <div>
            <p className="section-kicker">{isEnglish ? "Full era pages" : "صفحه‌های کامل دوره‌ها"}</p>
            <h2 id="era-links-title">{isEnglish ? "Step into each era" : "به هر دوره قدم بگذار"}</h2>
          </div>
          <p>{isEnglish ? "Each page collects images, videos, key events, facts, and sources." : "هر صفحه تصویرها، ویدیوها، رویدادهای کلیدی، واقعیت‌ها و منابع را یک‌جا گرد آورده است."}</p>
        </div>
        <div className="era-link-grid">
          {eraData.map((item) => (
            <a className="era-link-card" href={eraHref(item.id, "home")} key={item.id} style={{ "--era-color": item.color, "--era-accent": item.accent }}>
              <img {...getImageDimensions(item.image)} src={asset(item.image)} alt={isEnglish ? item.altEn : item.altFa} loading="lazy" decoding="async" />
              <span className="era-link-copy">
                <span className="era-link-period">{isEnglish ? item.period.en : item.period.fa}</span>
                <strong>{isEnglish ? item.en : item.fa}</strong>
                <span className="era-link-more">{isEnglish ? "Open era page" : "گشودن صفحهٔ دوره"} <Icon name={isEnglish ? "arrowRight" : "arrowLeft"} size={15} /></span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <TodayInHistory language={language} compact />
      <DailyChallenge language={language} pageId="home" />
      <VideoGallery
        language={language}
        heading={isEnglish ? "Iran in motion" : "ایران در حرکت"}
        note={isEnglish ? "Short clips from Wikimedia Commons; each caption links to its author and licence." : "ویدیوهای کوتاه از ویکی‌مدیا کامانز؛ نام سازنده و مجوز هر ویدیو زیر آن آمده است."}
        className="section-wrap"
      />
      <LatestNews language={language} />
      <section className="fact-strip section-wrap" aria-labelledby="fact-strip-title">
        <div className="fact-strip-heading">
          <p className="section-kicker">{isEnglish ? "Small notes, long stories" : "یادداشت‌هایی کوتاه، روایت‌هایی بلند"}</p>
          <h2 id="fact-strip-title">{isEnglish ? "Did you know?" : "می‌دانستی؟"}</h2>
          <p>{isEnglish ? "Short reference-linked facts; follow each link for the full source." : "واقعیت‌های کوتاه همراه با ارجاع؛ برای متن کامل، هر پیوند را باز کن."}</p>
        </div>
        <div className="fact-strip-grid">
          {todayFallbackFacts.map((fact, index) => (
            <article className="fact-card" key={fact.source}>
              <span aria-hidden="true">0{index + 1}</span>
              <p>{isEnglish ? fact.en : fact.fa}</p>
              <a href={fact.source} target="_blank" rel="noreferrer">{isEnglish ? "Open source" : "منبع"} <Icon name="external" size={13} /></a>
            </article>
          ))}
        </div>
      </section>
      <IranScrollMap language={language} />
      <section className="postcards section-wrap" aria-labelledby="postcards-title">
        <div className="postcards-head">
          <p className="section-kicker">{isEnglish ? "Postcards from Iran" : "کارت‌پستال‌هایی از ایران"}</p>
          <h2 id="postcards-title">{isEnglish ? <>Four windows onto <em>a living land</em></> : <>چهار پنجره به <em>سرزمینی زنده</em></>}</h2>
        </div>
        <div className="postcards-grid">
          {[
            { image: "persepolis.webp", fa: "ستون‌هایی که هنوز ایستاده‌اند", en: "Columns still standing", noteFa: "تخت جمشید، شیراز", noteEn: "Persepolis, near Shiraz", href: "map.html?site=persepolis" },
            { image: "naqsh-e-jahan.webp", fa: "نصف جهان، زیر آفتاب عصر", en: "Half the world, in afternoon light", noteFa: "میدان نقش جهان، اصفهان", noteEn: "Naqsh-e Jahan Square, Isfahan", href: "map.html?site=naqsh-e-jahan" },
            { image: "taq-kasra.webp", fa: "طاقی که آسمان را قاب گرفت", en: "An arch that framed the sky", noteFa: "طاق کسری، تیسفون", noteEn: "Taq Kasra, Ctesiphon", href: "map.html?site=taq-kasra" },
            { image: "golestan-palace.webp", fa: "آینه‌کاری و خاطرهٔ قاجار", en: "Mirrorwork and Qajar memory", noteFa: "کاخ گلستان، تهران", noteEn: "Golestan Palace, Tehran", href: "map.html?site=golestan" }
          ].map((card) => (
            <div className="postcard-wrap" key={card.image}>
              <a className="postcard" href={pageHref(pages.find((page) => page.id === "map"), "home").replace("map.html", card.href)}>
                <img {...getImageDimensions(card.image)} src={asset(card.image)} alt={isEnglish ? card.en : card.fa} loading="lazy" decoding="async" />
                <span className="postcard-body">
                  <strong>{isEnglish ? card.en : card.fa}</strong>
                  <small>{isEnglish ? card.noteEn : card.noteFa}</small>
                </span>
              </a>
              <SaveButton item={{ id: `postcard:${card.image}`, title: isEnglish ? card.en : card.fa, note: isEnglish ? card.noteEn : card.noteFa, href: `../pages/${card.href}` }} language={language} />
            </div>
          ))}
        </div>
      </section>
      <TrustStrip language={language} />
      <section className="closing section-wrap">
        <p className="section-kicker">{isEnglish ? "The story continues" : "روایت ادامه دارد"}</p>
        <h2>{isEnglish ? <>Which path will <em>you choose?</em></> : <>کدام مسیر را <em>انتخاب می‌کنی؟</em></>}</h2>
        <div className="closing-links">
          {["haftsin", "culture", "news"].map((id, index) => {
            const page = pages.find((item) => item.id === id);
            const labels = isEnglish ? ["Build a Haft-Sin table", "Culture & arts", "Iran Negasht updates"] : ["سفره هفت‌سین را بچین", "فرهنگ و هنر", "تازه‌های ایران نگاشت"];
            return <a key={id} href={pageHref(page, "home")}>{labels[index]} <Icon name="external" size={14} /></a>;
          })}
        </div>
      </section>
    </>
  );
}
