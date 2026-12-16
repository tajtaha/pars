/**
 * Dated archive of features and site changes with year and type filters.
 */
import React, { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import ShareButton from "../components/ShareButton.jsx";
import { newsPosts } from "../../js/data/news.js";
import { siteUpdates } from "../data/siteUpdates.js";
import "../../css/community.css";

const labels = {
  fa: {
    title: "آرشیو",
    intro: "همهٔ نوشته‌ها و تغییرهای تاریخ‌دار سایت، با جست‌وجو و صافی سال و نوع.",
    search: "جست‌وجو در آرشیو",
    placeholder: "عنوان یا خلاصه…",
    type: "نوع",
    allTypes: "همه",
    news: "نوشتار",
    update: "به‌روزرسانی سایت",
    year: "سال",
    allYears: "همهٔ سال‌ها",
    count: (shown, total) => `${new Intl.NumberFormat("fa-IR").format(shown)} از ${new Intl.NumberFormat("fa-IR").format(total)} مدخل`,
    empty: "مدخلی با این جست‌وجو پیدا نشد.",
    export: "بارگیری این فهرست (JSON)",
    rss: "خوراک RSS",
    sitemap: "نقشهٔ سایت",
    note: "آرشیو نوشته‌ها و تغییرهای دیده‌شدنی را نگه می‌دارد. همهٔ صفحه‌ها همچنان در نقشهٔ سایت و جست‌وجوی سراسری در دسترس‌اند.",
    source: "باز کردن",
    shareTitle: "آرشیو ایران نگاشت"
  },
  en: {
    title: "Archive",
    intro: "Every dated feature and visible site change, with search plus year and type filters.",
    search: "Search the archive",
    placeholder: "Title or summary…",
    type: "Type",
    allTypes: "All",
    news: "Feature",
    update: "Site update",
    year: "Year",
    allYears: "All years",
    count: (shown, total) => `${shown} of ${total} entries`,
    empty: "No entries match this search.",
    export: "Download this list (JSON)",
    rss: "RSS feed",
    sitemap: "Sitemap",
    note: "The archive keeps features and visible changes. Every page remains available through the sitemap and full-site search.",
    source: "Open",
    shareTitle: "Iran Negasht archive"
  }
};

function normalize(value) {
  return String(value || "").toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

function dateValue(value) {
  return new Date(value.length === 10 ? `${value}T12:00:00Z` : value);
}

function formatDate(value, language) {
  return new Intl.DateTimeFormat(
    language === "en" ? "en-GB" : "fa-IR-u-ca-persian",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  ).format(dateValue(value));
}

export default function ArchivePage({ language }) {
  const text = labels[language];
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [year, setYear] = useState("all");

  const entries = useMemo(() => {
    const news = newsPosts.map((post) => ({
      id: `news-${post.id}`,
      kind: "news",
      date: post.date,
      title: post.title,
      summary: post.summary,
      href: `news-article.html?id=${encodeURIComponent(post.id)}`
    }));
    const updates = siteUpdates.map((update) => ({
      id: `update-${update.id}`,
      kind: "update",
      date: update.date,
      title: update.title,
      summary: update.summary,
      href: `updates.html#${update.id}`
    }));
    return [...news, ...updates].sort((a, b) => dateValue(b.date) - dateValue(a.date));
  }, []);

  const years = useMemo(() => [...new Set(entries.map((entry) => entry.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a)), [entries]);

  const filtered = useMemo(() => {
    const needle = normalize(query);
    return entries.filter((entry) => {
      if (type !== "all" && entry.kind !== type) return false;
      if (year !== "all" && !entry.date.startsWith(year)) return false;
      if (!needle) return true;
      return normalize(`${entry.title.fa} ${entry.title.en} ${entry.summary.fa} ${entry.summary.en}`).includes(needle);
    });
  }, [entries, query, type, year]);

  function exportList() {
    const payload = {
      exportedAt: new Date().toISOString(),
      filters: { query, type, year },
      entries: filtered.map((entry) => ({
        type: entry.kind,
        date: entry.date,
        title: entry.title,
        summary: entry.summary,
        url: new URL(entry.href, window.location.href).href
      }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "irannegasht-archive.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      <PageHero language={language} pageId="archive" title={text.title} description={text.intro} />
      <section className="page-main archive-main">
        <div className="archive-toolbar">
          <label htmlFor="archive-search">{text.search}
            <input id="archive-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.placeholder} />
          </label>
          <label htmlFor="archive-type">{text.type}
            <select id="archive-type" value={type} onChange={(event) => setType(event.target.value)}>
              <option value="all">{text.allTypes}</option>
              <option value="news">{text.news}</option>
              <option value="update">{text.update}</option>
            </select>
          </label>
          <label htmlFor="archive-year">{text.year}
            <select id="archive-year" value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="all">{text.allYears}</option>
              {years.map((item) => <option value={item} key={item}>{item}</option>)}
            </select>
          </label>
          <ShareButton language={language} title={text.shareTitle} text={text.intro} />
        </div>

        <div className="archive-actions">
          <span role="status" aria-live="polite">{text.count(filtered.length, entries.length)}</span>
          <button className="button button-outline" type="button" onClick={exportList}>
            <Icon name="download" size={16} />{text.export}
          </button>
          <a href="../feed.xml" type="application/rss+xml"><Icon name="rss" size={15} />{text.rss}</a>
          <a href="./sitemap.html"><Icon name="map" size={15} />{text.sitemap}</a>
        </div>

        {filtered.length ? (
          <ol className="archive-list">
            {filtered.map((entry) => (
              <li className="archive-item" key={entry.id} id={entry.id}>
                <div className="archive-meta">
                  <time dateTime={entry.date.slice(0, 10)}>{formatDate(entry.date, language)}</time>
                  <span className={`archive-type is-${entry.kind}`}>{entry.kind === "news" ? text.news : text.update}</span>
                </div>
                <div className="archive-copy">
                  <h2>{entry.title[language]}</h2>
                  <p>{entry.summary[language]}</p>
                  <a href={entry.href}>{text.source} ↗</a>
                </div>
              </li>
            ))}
          </ol>
        ) : <p className="archive-empty" role="status">{text.empty}</p>}

        <p className="archive-note">{text.note}</p>
      </section>
    </>
  );
}
