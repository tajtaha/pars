/**
 * Local visit statistics with a reset control. Nothing leaves the browser.
 */
import React, { useEffect, useMemo, useState } from "react";
import { sites } from "../../js/data/sites.js";
import { recipes } from "../../js/data/recipes.js";
import { newsPosts } from "../../js/data/news.js";
import { cultureTopics } from "../../js/data/culture.js";
import { instruments } from "../../js/data/instruments.js";
import { shahnamehStories } from "../../js/data/shahnameh.js";
import mapPlaces from "../../js/data/map-places.json";
import { galleryImages } from "../data/gallery.js";
import { pages } from "../data/pages.js";
import { pageLabel, readVisitStats, resetVisitStats } from "../data/localStats.js";
import { videos } from "../data/videos.js";

function formatNumber(value, language) {
  return new Intl.NumberFormat(language === "en" ? "en-GB" : "fa-IR").format(value);
}

export default function SiteStats({ language, showReset = false }) {
  const isEnglish = language === "en";
  const [stats, setStats] = useState(() => readVisitStats());
  const labels = isEnglish
    ? {
      title: "Site statistics",
      intro: "Content totals for Iran Negasht, plus visit counts kept only in this browser.",
      content: "Published content",
      local: "Your visits on this device",
      totalVisits: "Page views",
      pagesSeen: "Pages seen",
      first: "First visit",
      last: "Latest visit",
      top: "Most visited pages on this device",
      noVisits: "No local page views have been recorded yet.",
      note: "These visit figures are stored in this browser only. Iran Negasht does not use a server-side analytics service, cookies, or a shared visitor counter.",
      reset: "Reset local visit statistics",
      resetDone: "Local visit statistics were reset.",
      contentCounts: [
        ["pages", "Pages", pages.length],
        ["places", "Places on the map", sites.length + mapPlaces.length],
        ["recipes", "Recipes", recipes.length],
        ["features", "News features", newsPosts.length],
        ["topics", "Culture topics", cultureTopics.length],
        ["stories", "Shahnameh retellings", shahnamehStories.length],
        ["instruments", "Instruments", instruments.length],
        ["images", "Gallery photographs", galleryImages.length],
        ["videos", "Videos", videos.length]
      ]
    }
    : {
      title: "آمار سایت",
      intro: "شمار محتوای منتشرشدهٔ ایران نگاشت، همراه با شمار بازدیدهایی که فقط در همین مرورگر نگه داشته می‌شود.",
      content: "محتوای منتشرشده",
      local: "بازدیدهای تو روی این دستگاه",
      totalVisits: "بازدید صفحه",
      pagesSeen: "صفحهٔ دیده‌شده",
      first: "نخستین بازدید",
      last: "آخرین بازدید",
      top: "پربازدیدترین صفحه‌ها روی این دستگاه",
      noVisits: "هنوز بازدیدی از صفحه‌ها روی این دستگاه ثبت نشده است.",
      note: "این آمار بازدید فقط در همین مرورگر ذخیره می‌شود. ایران نگاشت از ابزار آمارگیری سروری، کوکی یا شمارندهٔ بازدید مشترک استفاده نمی‌کند.",
      reset: "پاک‌کردن آمار بازدید محلی",
      resetDone: "آمار بازدید محلی پاک شد.",
      contentCounts: [
        ["pages", "صفحه", pages.length],
        ["places", "مکان روی نقشه", sites.length + mapPlaces.length],
        ["recipes", "خوراک", recipes.length],
        ["features", "نوشتار", newsPosts.length],
        ["topics", "موضوع فرهنگ", cultureTopics.length],
        ["stories", "روایت شاهنامه", shahnamehStories.length],
        ["instruments", "ساز", instruments.length],
        ["images", "عکس گالری", galleryImages.length],
        ["videos", "ویدیو", videos.length]
      ]
    };

  function reset() {
    resetVisitStats();
    setStats(readVisitStats());
  }

  const topPages = useMemo(() => Object.entries(stats.pages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6), [stats]);
  const max = topPages[0]?.[1] || 1;
  const pagesSeen = Object.keys(stats.pages).length;
  const formatDate = (value) => value
    ? new Intl.DateTimeFormat(isEnglish ? "en-GB" : "fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(new Date(value))
    : "—";

  return (
    <section className="page-card site-stats" aria-labelledby="site-stats-title">
      <h2 id="site-stats-title">{labels.title}</h2>
      <p>{labels.intro}</p>

      <h3>{labels.content}</h3>
      <dl className="stats-grid">
        {labels.contentCounts.map(([key, label, value]) => (
          <div className="stat-tile" key={key}>
            <dt>{label}</dt>
            <dd>{formatNumber(value, language)}</dd>
          </div>
        ))}
      </dl>

      <h3>{labels.local}</h3>
      <dl className="stats-summary">
        <div><dt>{labels.totalVisits}</dt><dd>{formatNumber(stats.total, language)}</dd></div>
        <div><dt>{labels.pagesSeen}</dt><dd>{formatNumber(pagesSeen, language)}</dd></div>
        <div><dt>{labels.first}</dt><dd>{formatDate(stats.firstVisit)}</dd></div>
        <div><dt>{labels.last}</dt><dd>{formatDate(stats.lastVisit)}</dd></div>
      </dl>

      <h3>{labels.top}</h3>
      {topPages.length ? (
        <ol className="stats-bars">
          {topPages.map(([id, count]) => (
            <li key={id}>
              <span className="stats-bar-label">{pageLabel(id, language)}</span>
              <span className="stats-bar-track" aria-hidden="true">
                <span className="stats-bar" style={{ width: `${Math.max(6, (count / max) * 100)}%` }} />
              </span>
              <span className="stats-bar-value">{formatNumber(count, language)}</span>
            </li>
          ))}
        </ol>
      ) : <p className="stats-empty">{labels.noVisits}</p>}

      <p className="stats-note">{labels.note}</p>
      {showReset && <button className="button button-outline" type="button" onClick={reset}>{labels.reset}</button>}
    </section>
  );
}
