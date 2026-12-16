/**
 * Timeline of Iranian eras with sourced stops and per-era detail.
 */
import React, { useEffect } from "react";
import { Tabs, Tag, Timeline } from "antd";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import VideoGallery from "../components/VideoGallery.jsx";
import { eraById, eras, eraHref } from "../data/eras.js";
import { getImageDimensions } from "../data/imageDimensions.js";
import { pageHref, pages } from "../data/pages.js";
import "../../css/eras.css";

const localImages = import.meta.glob("../../img/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

const text = {
  fa: {
    missing: "این دوره پیدا نشد یا شناسهٔ آن معتبر نیست.",
    back: "بازگشت به خانه",
    overview: "داستان دوره",
    facts: "واقعیت‌ها و نکته‌ها",
    events: "رویدادهای کلیدی",
    gallery: "تصویرها و ویدیوها",
    sources: "منابع",
    sites: "مکان‌هایی برای کاوش",
    map: "دیدن این مکان‌ها روی نقشه",
    sourceNote: "تاریخ‌ها تقریبی‌اند؛ برای جزئیات هر رویداد، منبع را باز کن.",
    imageNote: "عکس‌ها از ویکی‌مدیا کامانز؛ نام عکاس و مجوز زیر هر تصویر آمده است.",
    videoNote: "ویدیوهای کوتاه از ویکی‌مدیا کامانز؛ نام سازنده و مجوز زیر هر ویدیو آمده است.",
    previous: "دورهٔ قبلی",
    next: "دورهٔ بعدی",
    factsCount: "نکتهٔ مستند",
    sitesCount: "مکان پیشنهادی",
    videosCount: "ویدیو",
    period: "دوره",
    highlight: "ردپایی برای کشف",
    openSource: "منبع",
    galleryEmpty: "برای این دوره ویدیویی ثبت نشده است."
  },
  en: {
    missing: "This era could not be found or has an invalid id.",
    back: "Back home",
    overview: "The story",
    facts: "Facts and notes",
    events: "Key events",
    gallery: "Images and videos",
    sources: "Sources",
    sites: "Places to explore",
    map: "See these places on the map",
    sourceNote: "Dates are approximate; open a source for details on each event.",
    imageNote: "Photographs from Wikimedia Commons; the author and licence are listed under each image.",
    videoNote: "Short clips from Wikimedia Commons; each caption links to its author and licence.",
    previous: "Previous era",
    next: "Next era",
    factsCount: "sourced notes",
    sitesCount: "suggested places",
    videosCount: "videos",
    period: "Period",
    highlight: "A place to explore",
    openSource: "Source",
    galleryEmpty: "No video is recorded for this era."
  }
};

export default function EraPage({ language, eraId }) {
  const isEnglish = language === "en";
  const words = text[language];
  const era = eraById[eraId] || (eraId ? null : eras[0]);
  const asset = (filename) => localImages[`../../img/${filename}`] || `../img/${filename}`;

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');
    const socialTitle = document.querySelector('meta[property="og:title"]');
    const socialDescription = document.querySelector('meta[property="og:description"]');
    if (!era) {
      document.title = isEnglish ? "Era not found | Iran Negasht" : "دوره پیدا نشد | ایران نگاشت";
      return;
    }
    if (!eraId) {
      const url = new URL(window.location.href);
      url.searchParams.set("id", era.id);
      window.history.replaceState({}, "", url);
    }
    const title = `${era[language]} | Iran Negasht`;
    const summary = era[isEnglish ? "textEn" : "textFa"];
    document.title = title;
    if (description) description.content = summary;
    if (socialTitle) socialTitle.content = title;
    if (socialDescription) socialDescription.content = summary;
  }, [era, eraId, isEnglish, language]);

  if (!era) {
    return (
      <main className="era-page era-page-missing">
        <PageHero language={language} pageId="era" title={isEnglish ? "Era not found" : "دوره پیدا نشد"} description={words.missing} />
        <a className="era-back" href="../index.html"><Icon name={isEnglish ? "arrowLeft" : "arrowRight"} size={16} />{words.back}</a>
      </main>
    );
  }

  const index = eras.findIndex((item) => item.id === era.id);
  const previous = eras[(index - 1 + eras.length) % eras.length];
  const next = eras[(index + 1) % eras.length];
  const mapPage = pages.find((page) => page.id === "map");
  const videoCount = era.videos.length;

  const items = [
    {
      key: "story",
      label: words.overview,
      children: (
        <div className="era-story">
          {era.overview[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="era-panel">
            <h3>{words.events}</h3>
            <Timeline
              items={era.events[language].map((event) => ({
                color: "var(--gold, #b58a3a)",
                content: <span>{event}</span>
              }))}
            />
          </div>
        </div>
      )
    },
    {
      key: "facts",
      label: words.facts,
      children: (
        <div className="era-facts-grid">
          {era.facts.map((fact, factIndex) => (
            <article className="era-fact" key={fact.en}>
              <span className="era-fact-number" aria-hidden="true">{String(factIndex + 1).padStart(2, "0")}</span>
              <p>{fact[language]}</p>
              <a href={fact.source} target="_blank" rel="noreferrer">{words.openSource} <Icon name="external" size={13} /></a>
            </article>
          ))}
        </div>
      )
    },
    {
      key: "gallery",
      label: words.gallery,
      children: (
        <div className="era-gallery-wrap">
          <p className="era-media-note">{words.imageNote}</p>
          <div className="era-gallery">
            {era.gallery.map((item) => (
              <figure className="era-gallery-card" key={item.image}>
                <img {...getImageDimensions(item.image)} style={item.position ? { objectPosition: item.position } : undefined} src={asset(item.image)} alt={item.alt[language]} loading="lazy" decoding="async" />
                <figcaption>
                  <span>{item.caption[language]}</span>
                  <a href={item.source} target="_blank" rel="noreferrer">{item.credit}</a>
                </figcaption>
              </figure>
            ))}
          </div>
          {videoCount > 0 ? (
            <VideoGallery
              language={language}
              ids={era.videos}
              heading={words.gallery}
              note={words.videoNote}
              className="era-videos"
            />
          ) : (
            <p className="era-media-note">{words.galleryEmpty}</p>
          )}
        </div>
      )
    },
    {
      key: "sources",
      label: words.sources,
      children: (
        <div className="era-sources">
          <div className="era-panel">
            <h3>{words.sites}</h3>
            <ul className="era-sites">
              {era.sites[language].map((site) => <li key={site}><Icon name="map" size={15} />{site}</li>)}
            </ul>
            <a className="era-map-link" href={pageHref(mapPage, "era")}>{words.map} <Icon name="external" size={14} /></a>
          </div>
          <div className="era-panel">
            <h3>{words.sources}</h3>
            <ul className="era-source-list">
              {era.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer">{source.label[language]} <Icon name="external" size={13} /></a>
                </li>
              ))}
            </ul>
            <p className="era-media-note">{words.sourceNote}</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <main className="era-page">
      <nav className="breadcrumbs era-breadcrumbs" aria-label={isEnglish ? "Breadcrumb" : "مسیر صفحه"}>
        <a href="../index.html">{isEnglish ? "Home" : "خانه"}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{era[language]}</span>
      </nav>
      <section className="era-hero" style={{ "--era-color": era.color, "--era-accent": era.accent }}>
        <figure className="era-hero-media">
          <img {...getImageDimensions(era.image)} style={era.imagePosition ? { objectPosition: era.imagePosition } : undefined} src={asset(era.image)} alt={era[isEnglish ? "altEn" : "altFa"]} loading="eager" decoding="async" />
          <figcaption>
            <span>{era[isEnglish ? "captionEn" : "captionFa"]}</span>
            <a href={era.source} target="_blank" rel="noreferrer">{era.credit}</a>
          </figcaption>
        </figure>
        <div className="era-hero-copy">
          <Tag className="era-period-tag">{era.period[language]}</Tag>
          <h1>{era[language]}</h1>
          <p>{era[isEnglish ? "textEn" : "textFa"]}</p>
          <p className="era-highlight"><span>{words.highlight}</span><strong>{era[isEnglish ? "highlightEn" : "highlightFa"]}</strong></p>
          <dl className="era-stats">
            <div><dt>{words.factsCount}</dt><dd>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(era.facts.length)}</dd></div>
            <div><dt>{words.sitesCount}</dt><dd>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(era.sites[language].length)}</dd></div>
            <div><dt>{words.videosCount}</dt><dd>{new Intl.NumberFormat(isEnglish ? "en-US" : "fa-IR").format(videoCount)}</dd></div>
          </dl>
        </div>
      </section>

      <Tabs className="era-tabs" defaultActiveKey="story" items={items} />

      <nav className="era-pager" aria-label={isEnglish ? "Era pages" : "صفحه‌های دوره‌ها"}>
        <a href={eraHref(previous.id, "era")}><span>{words.previous}</span><strong><Icon name={isEnglish ? "chevronLeft" : "chevronRight"} size={16} />{previous[language]}</strong></a>
        <a href={eraHref(next.id, "era")}><span>{words.next}</span><strong>{next[language]}<Icon name={isEnglish ? "chevronRight" : "chevronLeft"} size={16} /></strong></a>
      </nav>
    </main>
  );
}
