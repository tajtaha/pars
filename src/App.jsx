import React, { useEffect, useState } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import { pages } from "./data/pages.js";
import GenericPage from "./pages/GenericPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import MapPage from "./pages/MapPage.jsx";
import HafezPage from "./pages/HafezPage.jsx";
import NamePage from "./pages/NamePage.jsx";
import PatternPage from "./pages/PatternPage.jsx";
import HaftsinPage from "./pages/HaftsinPage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import NewsPage from "./pages/NewsPage.jsx";
import CulturePage from "./pages/CulturePage.jsx";

const aliases = { "pattern-studio": "pattern", "haft-sin": "haftsin" };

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
  const isEnglish = language === "en";
  const page = pages.find((item) => item.id === pageId);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
    document.body.lang = language;
    document.body.dir = isEnglish ? "ltr" : "rtl";
    document.body.classList.toggle("dark-mode", theme === "dark");
    writePreference("pars-language", language);
    writePreference("pars-theme", theme);
  }, [language, theme, isEnglish]);

  useEffect(() => {
    const description = document.querySelector('meta[name="description"]');
    if (pageId === "home") {
      document.title = isEnglish ? "Pars | Iran, a land of a thousand stories" : "پارس | ایران، سرزمین هزار و یک روایت";
      if (description) description.content = isEnglish
        ? "Stories of Iran, a bridge to the world; explore Iranian culture and history with Pars."
        : "روایتی از ایران، پلی به جهان؛ سفری در فرهنگ و تاریخ ایران.";
      return;
    }
    if (page) {
      const title = isEnglish ? page.en : page.fa;
      document.title = `${title} | Pars`;
      if (description) description.content = isEnglish ? page.descEn : page.descFa;
    }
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
  else if (pageId === "news" || pageId === "news-article") content = <NewsPage language={language} pageId={pageId} />;
  else if (pageId === "culture" || ["poetry", "music", "cuisine", "architecture", "festivals", "crafts"].includes(pageId)) content = <CulturePage language={language} pageId={pageId} />;
  else if (page) content = <GenericPage page={page} language={language} pageId={pageId} />;
  else content = <GenericPage page={pages.find((item) => item.id === "sitemap")} language={language} pageId="sitemap" />;

  return (
    <>
      <a className="skip-link" href="#main-content">{isEnglish ? "Skip to main content" : "رفتن به محتوای اصلی"}</a>
      <SiteHeader language={language} setLanguage={setLanguage} theme={theme} toggleTheme={toggleTheme} pageId={pageId} />
      <main id="main-content">{content}</main>
      <SiteFooter language={language} pageId={pageId} />
    </>
  );
}
