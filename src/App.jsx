import React, { lazy, Suspense, useEffect, useState } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import PageFeedback from "./components/PageFeedback.jsx";
import ReadAloudControls from "./components/ReadAloudControls.jsx";
import { notFoundPage, pages } from "./data/pages.js";

const GenericPage = lazy(() => import("./pages/GenericPage.jsx"));
const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const MapPage = lazy(() => import("./pages/MapPage.jsx"));
const HafezPage = lazy(() => import("./pages/HafezPage.jsx"));
const NamePage = lazy(() => import("./pages/NamePage.jsx"));
const PatternPage = lazy(() => import("./pages/PatternPage.jsx"));
const HaftsinPage = lazy(() => import("./pages/HaftsinPage.jsx"));
const QuizPage = lazy(() => import("./pages/QuizPage.jsx"));
const NewsPage = lazy(() => import("./pages/NewsPage.jsx"));
const CulturePage = lazy(() => import("./pages/CulturePage.jsx"));
const ShahnamehPage = lazy(() => import("./pages/ShahnamehPage.jsx"));

const aliases = { "pattern-studio": "pattern", "haft-sin": "haftsin" };
const canonicalBase = typeof __PARS_SITE_URL__ === "string" ? __PARS_SITE_URL__ : "https://pars.example";

function readPreference(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value || fallback;
  } catch {
    return fallback;
  }
}

function writePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Preferences remain available for the current page if storage is blocked.
  }
}

export default function App({ pageId: initialPageId }) {
  const pageId = aliases[initialPageId] || initialPageId;
  const [language, setLanguage] = useState(() => readPreference("pars-language", "fa"));
  const [theme, setTheme] = useState(() => readPreference("pars-theme", "light"));
  const [fontSize, setFontSize] = useState(() => {
    const stored = Number(readPreference("pars-font-size", "16"));
    return Number.isInteger(stored) && stored >= 16 && stored <= 20 ? stored : 16;
  });
  const isEnglish = language === "en";
  const page = pages.find((item) => item.id === pageId);
  const resolvedPageId = page || ["home", "news-article"].includes(pageId) ? pageId : "not-found";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
    document.body.lang = language;
    document.body.dir = isEnglish ? "ltr" : "rtl";
    document.body.classList.toggle("dark-mode", theme === "dark");
    document.documentElement.style.setProperty("--site-font-size", `${fontSize}px`);
    writePreference("pars-language", language);
    writePreference("pars-theme", theme);
    writePreference("pars-font-size", String(fontSize));
  }, [language, theme, isEnglish, fontSize]);

  useEffect(() => {
    const titleMeta = document.querySelector('meta[property="og:title"]');
    const description = document.querySelector('meta[name="description"]');
    const descriptionMeta = document.querySelector('meta[property="og:description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const socialUrl = document.querySelector('meta[property="og:url"]');
    const socialLocale = document.querySelector('meta[property="og:locale"]');
    const articleId = pageId === "news-article" ? new URLSearchParams(window.location.search).get("id") : null;
    const canonicalUrl = `${canonicalBase}${window.location.pathname}${articleId ? `?id=${encodeURIComponent(articleId)}` : ""}`;
    if (canonical) {
      canonical.href = canonicalUrl;
    }
    if (socialUrl) socialUrl.content = canonicalUrl;
    if (socialLocale) socialLocale.content = isEnglish ? "en_US" : "fa_IR";
    if (pageId === "news-article") return;
    const pageData = page || (pageId === "home" ? null : notFoundPage);
    let title;
    let summary;
    if (pageId === "home") {
      title = isEnglish ? "Pars | Iran, a land of a thousand stories" : "پارس | ایران، سرزمین هزار و یک روایت";
      summary = isEnglish
        ? "Stories of Iran, a bridge to the world; explore Iranian culture and history with Pars."
        : "روایتی از ایران، پلی به جهان؛ سفری در فرهنگ و تاریخ ایران.";
    } else {
      title = `${isEnglish ? pageData.en : pageData.fa} | Pars`;
      summary = isEnglish ? pageData.descEn : pageData.descFa;
    }
    document.title = title;
    if (description) description.content = summary;
    if (titleMeta) titleMeta.content = title;
    if (descriptionMeta) descriptionMeta.content = summary;
  }, [isEnglish, page, pageId]);

  function toggleTheme() {
    setTheme((current) => current === "dark" ? "light" : "dark");
  }

  let content;
  if (pageId === "home") content = <HomePage language={language} />;
  else if (pageId === "map") content = <MapPage language={language} />;
  else if (pageId === "hafez") content = <HafezPage language={language} />;
  else if (pageId === "name") content = <NamePage language={language} />;
  else if (pageId === "pattern") content = <PatternPage language={language} />;
  else if (pageId === "haftsin") content = <HaftsinPage language={language} />;
  else if (pageId === "quiz") content = <QuizPage language={language} />;
  else if (pageId === "shahnameh") content = <ShahnamehPage language={language} />;
  else if (pageId === "news" || pageId === "news-article") content = <NewsPage language={language} pageId={pageId} />;
  else if (pageId === "culture" || ["poetry", "music", "cuisine", "architecture", "festivals", "crafts"].includes(pageId)) content = <CulturePage language={language} pageId={pageId} />;
  else if (page) content = <GenericPage page={page} language={language} pageId={pageId} />;
  else content = <GenericPage page={notFoundPage} language={language} pageId="not-found" />;

  return (
    <>
      <a className="skip-link" href="#main-content">{isEnglish ? "Skip to main content" : "رفتن به محتوای اصلی"}</a>
      <SiteHeader language={language} setLanguage={setLanguage} theme={theme} toggleTheme={toggleTheme} fontSize={fontSize} setFontSize={setFontSize} pageId={resolvedPageId} />
      <main id="main-content">
        <ReadAloudControls language={language} pageId={resolvedPageId} />
        <Suspense fallback={<p className="route-loading" role="status">{isEnglish ? "Loading page…" : "در حال بارگذاری صفحه…"}</p>}>{content}</Suspense>
        <PageFeedback language={language} pageId={resolvedPageId} />
      </main>
      <SiteFooter language={language} pageId={resolvedPageId} />
    </>
  );
}
