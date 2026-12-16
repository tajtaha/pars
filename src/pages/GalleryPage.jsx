/**
 * Licensed photo and video gallery with filters and per-item credits.
 */
import React, { useEffect, useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import ShareButton from "../components/ShareButton.jsx";
import { galleryImages } from "../data/gallery.js";
import { pageHref, pages } from "../data/pages.js";
import "../../css/community.css";

const labels = {
  fa: {
    title: "گالری تصاویر",
    intro: "عکس‌های دارای مجوز از میراث، فرهنگ، خوراک، هنر و ویدیوهای ایران؛ با نام سازنده و پیوند منبع.",
    search: "جست‌وجو در گالری",
    placeholder: "نام مکان، موضوع یا سازنده…",
    filter: "دسته",
    all: "همهٔ تصاویر",
    groups: { heritage: "میراث و مکان", culture: "فرهنگ و هنر", food: "خوراک", art: "نگارگری", video: "ویدیو", news: "نوشتار" },
    count: (shown, total) => `${new Intl.NumberFormat("fa-IR").format(shown)} از ${new Intl.NumberFormat("fa-IR").format(total)} تصویر`,
    empty: "تصویری با این جست‌وجو پیدا نشد.",
    source: "منبع و مجوز",
    open: "باز کردن صفحهٔ مرتبط",
    video: "ویدیو",
    more: "نمایش تصویرهای بیشتر",
    note: "همهٔ تصاویر از ویکی‌مدیا کامانز یا آثار اصلی همین پروژه‌اند. برای بررسی مجوز، پیوند منبع هر تصویر را باز کن. صفحهٔ منابع فهرست کامل را دارد.",
    credits: "دیدن فهرست کامل منابع",
    shareTitle: "گالری تصاویر ایران نگاشت"
  },
  en: {
    title: "Image gallery",
    intro: "Licensed photographs of Iranian heritage, culture, food, art, and video stills, with the author and source link.",
    search: "Search the gallery",
    placeholder: "Place, topic, or author…",
    filter: "Category",
    all: "All images",
    groups: { heritage: "Heritage & places", culture: "Culture & arts", food: "Food", art: "Paintings", video: "Video", news: "Features" },
    count: (shown, total) => `${shown} of ${total} images`,
    empty: "No images match this search.",
    source: "Source and licence",
    open: "Open the related page",
    video: "Video",
    more: "Show more images",
    note: "Every image comes from Wikimedia Commons or is original project artwork. Open each source link to check its licence; the Credits page lists the complete set.",
    credits: "See the complete credits",
    shareTitle: "Iran Negasht image gallery"
  }
};

const groupOrder = ["heritage", "culture", "food", "art", "video", "news"];
const PAGE_SIZE = 24;

function normalize(value) {
  return String(value || "").toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

export default function GalleryPage({ language }) {
  const text = labels[language];
  const isEnglish = language === "en";
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, group]);

  const filtered = useMemo(() => {
    const needle = normalize(query);
    return galleryImages.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!needle) return true;
      const haystack = normalize([
        item.title?.fa, item.title?.en,
        item.caption?.fa, item.caption?.en,
        item.alt?.fa, item.alt?.en,
        item.credit
      ].join(" "));
      return haystack.includes(needle);
    });
  }, [group, query]);

  const shown = filtered.slice(0, visible);
  const creditsPage = pages.find((page) => page.id === "credits");
  const availableGroups = useMemo(
    () => groupOrder.filter((id) => galleryImages.some((item) => item.group === id)),
    []
  );

  return (
    <>
      <PageHero language={language} pageId="gallery" title={text.title} description={text.intro} />
      <section className="page-main gallery-main">
        <div className="gallery-toolbar">
          <label htmlFor="gallery-search">{text.search}
            <input id="gallery-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.placeholder} />
          </label>
          <label htmlFor="gallery-group">{text.filter}
            <select id="gallery-group" value={group} onChange={(event) => setGroup(event.target.value)}>
              <option value="all">{text.all}</option>
              {availableGroups.map((id) => <option value={id} key={id}>{text.groups[id]}</option>)}
            </select>
          </label>
          <ShareButton language={language} title={text.shareTitle} text={text.intro} />
        </div>
        <p className="gallery-count" role="status" aria-live="polite">{text.count(filtered.length, galleryImages.length)}</p>

        {shown.length ? (
          <div className="gallery-grid">
            {shown.map((item) => (
              <figure className="gallery-card" key={item.id}>
                <a className="gallery-media" href={item.source} target="_blank" rel="noreferrer" aria-label={`${text.source}: ${item.title[language]}`}>
                  <img src={item.src} alt={item.alt[language]} loading="lazy" decoding="async" />
                  {item.video && <span className="gallery-badge"><Icon name="play" size={13} />{text.video}</span>}
                </a>
                <figcaption>
                  <span className="gallery-group">{text.groups[item.group]}</span>
                  <h2>{item.title[language]}</h2>
                  <p>{item.caption[language]}</p>
                  <small>{item.credit} · <a href={item.source} target="_blank" rel="noreferrer">{text.source} ↗</a></small>
                  <a className="gallery-page-link" href={item.href}>{text.open} ↗</a>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : <p className="gallery-empty" role="status">{text.empty}</p>}

        {visible < filtered.length && (
          <div className="gallery-more">
            <button className="button button-gold" type="button" onClick={() => setVisible((current) => current + PAGE_SIZE)}>
              {text.more}
            </button>
          </div>
        )}

        <p className="gallery-note">{text.note} <a href={pageHref(creditsPage, "gallery")}>{text.credits}</a></p>
      </section>
    </>
  );
}
