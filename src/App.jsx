/**
 * Application shell: route registry, language/theme/accent/text-size preferences, lazy page loading, and canonical/Open Graph metadata updates.
 */
import React, { lazy, Suspense, useEffect, useState } from "react";
import { ConfigProvider, Select, theme as antdTheme } from "antd";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import PageFeedback from "./components/PageFeedback.jsx";
import AppStatus from "./components/AppStatus.jsx";
import { notFoundPage, pages } from "./data/pages.js";
import { getSeasonForDate } from "../js/seasonal.js";
import { readStorageWithLegacy } from "../js/storage.js";
import { recipes } from "../js/data/recipes.js";
import "../css/seasonal.css";
import "../css/pwa.css";

const GenericPage = lazy(() => import("./pages/GenericPage.jsx"));
const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const MapPage = lazy(() => import("./pages/MapPage.jsx"));
const HafezPage = lazy(() => import("./pages/HafezPage.jsx"));
const NamePage = lazy(() => import("./pages/NamePage.jsx"));
const ProverbsPage = lazy(() => import("./pages/ProverbsPage.jsx"));
const CollectionsPage = lazy(() => import("./pages/CollectionsPage.jsx"));
const SavedPage = lazy(() => import("./pages/SavedPage.jsx"));
const TeacherPage = lazy(() => import("./pages/TeacherPage.jsx"));
const DailyRitualPage = lazy(() => import("./pages/DailyRitualPage.jsx"));
const PatternPage = lazy(() => import("./pages/PatternPage.jsx"));
const HaftsinPage = lazy(() => import("./pages/HaftsinPage.jsx"));
const QuizPage = lazy(() => import("./pages/QuizPage.jsx"));
const NewsPage = lazy(() => import("./pages/NewsPage.jsx"));
const CulturePage = lazy(() => import("./pages/CulturePage.jsx"));
const ShahnamehPage = lazy(() => import("./pages/ShahnamehPage.jsx"));
const AlphabetPage = lazy(() => import("./pages/AlphabetPage.jsx"));
const TodayPage = lazy(() => import("./pages/TodayPage.jsx"));
const PoetQuizPage = lazy(() => import("./pages/PoetQuizPage.jsx"));
const CuisinePage = lazy(() => import("./pages/CuisinePage.jsx"));
const RecipePage = lazy(() => import("./pages/RecipePage.jsx"));
const InstrumentsPage = lazy(() => import("./pages/InstrumentsPage.jsx"));
const CeremoniesPage = lazy(() => import("./pages/CeremoniesPage.jsx"));
const EraPage = lazy(() => import("./pages/EraPage.jsx"));
const UpdatesPage = lazy(() => import("./pages/UpdatesPage.jsx"));
const DownloadsPage = lazy(() => import("./pages/DownloadsPage.jsx"));
const GalleryPage = lazy(() => import("./pages/GalleryPage.jsx"));
const ArchivePage = lazy(() => import("./pages/ArchivePage.jsx"));
const PathsPage = lazy(() => import("./pages/PathsPage.jsx"));
const AccountPage = lazy(() => import("./pages/AccountPage.jsx"));

const accents = {
  gold: { primary: "#b58a3a", link: "#805711", linkDark: "#f0c77b" },
  turquoise: { primary: "#2f7c79", link: "#1f5f5d", linkDark: "#8fd8d3" },
  pomegranate: { primary: "#a83f39", link: "#7a2320", linkDark: "#f0a49e" },
  saffron: { primary: "#b97018", link: "#7a4708", linkDark: "#f3c078" }
};

const aliases = { "pattern-studio": "pattern", "haft-sin": "haftsin" };
const aliasCanonicalPaths = {
  "/pages/pattern-studio.html": "/pages/pattern.html",
  "/pages/haft-sin.html": "/pages/haftsin.html"
};
const canonicalBase = typeof __IRAN_NEGASHT_SITE_URL__ === "string" ? __IRAN_NEGASHT_SITE_URL__ : "https://irannegasht.ir";

function readPreference(key, fallback) {
  const value = readStorageWithLegacy(key, key.replace(/^irannegasht-/, "pars-"));
  return value || fallback;
}

function writePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Preferences remain available for the current page if storage is blocked.
  }
}


// Floating "back to top" control; appears only after the reader has scrolled
// past one screen, works with the keyboard, and moves focus to the main landmark.
function BackToTop({ language }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function onScroll() { setVisible(window.scrollY > 700); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button type="button" className="back-to-top" onClick={() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.getElementById("main-content")?.focus?.();
    }} aria-label={language === "en" ? "Back to top" : "بازگشت به بالای صفحه"}>
      <span aria-hidden="true">↑</span>
    </button>
  );
}

export default function App({ pageId: initialPageId }) {
  const pageId = aliases[initialPageId] || initialPageId;
  const [language, setLanguage] = useState(() => readPreference("irannegasht-language", "fa"));
  const [theme, setTheme] = useState(() => readPreference("irannegasht-theme", "light"));
  const [accent, setAccent] = useState(() => {
    const stored = readPreference("irannegasht-accent", "gold");
    return Object.hasOwn(accents, stored) ? stored : "gold";
  });
  const [fontSize, setFontSize] = useState(() => {
    const stored = Number(readPreference("irannegasht-font-size", "17"));
    return Number.isInteger(stored) && stored >= 17 && stored <= 21 ? stored : 17;
  });
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const isEnglish = language === "en";
  const activeSeason = getSeasonForDate(currentDate);
  const page = pages.find((item) => item.id === pageId);
  const recipe = pageId === "recipe" ? recipes.find((item) => item.id === new URLSearchParams(window.location.search).get("id")) : null;
  const resolvedPageId = page || ["home", "news-article", "era"].includes(pageId) || recipe ? pageId : "not-found";

  // Apply the four preferences to the document once, then persist them. Doing
  // this on <html>/<body> keeps CSS and the reading direction correct before a
  // lazy page has finished loading.
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
    document.body.lang = language;
    document.body.dir = isEnglish ? "ltr" : "rtl";
    document.body.classList.toggle("dark-mode", theme === "dark");
    document.body.dataset.season = activeSeason;
    document.body.dataset.accent = accent;
    document.documentElement.style.setProperty("--site-font-size", `${fontSize}px`);
    writePreference("irannegasht-language", language);
    writePreference("irannegasht-theme", theme);
    writePreference("irannegasht-accent", accent);
    writePreference("irannegasht-font-size", String(fontSize));
  }, [language, theme, isEnglish, fontSize, activeSeason, accent]);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentDate(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  // Keep the document head in step with client-side navigation: canonical URL,
  // Open Graph locale/title/description, and a noindex marker for unknown ids.
  useEffect(() => {
    const titleMeta = document.querySelector('meta[property="og:title"]');
    const description = document.querySelector('meta[name="description"]');
    const descriptionMeta = document.querySelector('meta[property="og:description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const socialUrl = document.querySelector('meta[property="og:url"]');
    const socialLocale = document.querySelector('meta[property="og:locale"]');
    const queryId = ["news-article", "recipe", "era"].includes(pageId) ? new URLSearchParams(window.location.search).get("id") : null;
    const canonicalPath = aliasCanonicalPaths[window.location.pathname] || window.location.pathname;
    const canonicalUrl = `${canonicalBase}${canonicalPath}${queryId ? `?id=${encodeURIComponent(queryId)}` : ""}`;
    const isNotFound = !page && !["home", "news-article", "era"].includes(pageId) && !recipe;
    if (isNotFound) {
      canonical?.remove();
      let robots = document.querySelector('meta[name="robots"]');
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = "noindex, follow";
    } else if (canonical) {
      canonical.href = canonicalUrl;
    }
    if (socialUrl) socialUrl.content = canonicalUrl;
    if (socialLocale) socialLocale.content = isEnglish ? "en_US" : "fa_IR";
    if (pageId === "news-article") return;
    if (pageId === "era") return;
    const pageData = page || (pageId === "home" ? null : notFoundPage);
    let title;
    let summary;
    if (pageId === "recipe" && recipe) {
      title = `${recipe.name[language]} | Iran Negasht`;
      summary = recipe.historyNote[language];
    } else if (pageId === "home") {
      title = isEnglish ? "Iran Negasht | Iran, a land of a thousand stories" : "ایران نگاشت | ایران، سرزمین هزار و یک روایت";
      summary = isEnglish
        ? "Stories of Iran, a bridge to the world; explore Iranian culture and history with Iran Negasht."
        : "روایتی از ایران، پلی به جهان؛ سفری در فرهنگ و تاریخ ایران.";
    } else {
      title = `${isEnglish ? pageData.en : pageData.fa} | Iran Negasht`;
      summary = isEnglish ? pageData.descEn : pageData.descFa;
    }
    document.title = title;
    if (description) description.content = summary;
    if (titleMeta) titleMeta.content = title;
    if (descriptionMeta) descriptionMeta.content = summary;
  }, [isEnglish, page, pageId, recipe]);

  // Deep links such as updates.html#gallery-archive-account arrive before the
  // lazy page has rendered, so wait briefly for the target to exist.
  useEffect(() => {
    if (!window.location.hash) return undefined;
    let cancelled = false;
    let tries = 0;
    const jump = () => {
      if (cancelled) return;
      let id = "";
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        id = window.location.hash.slice(1);
      }
      const target = id ? document.getElementById(id) : null;
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
      tries += 1;
      if (tries < 20) window.setTimeout(jump, 80);
    };
    jump();
    return () => { cancelled = true; };
  }, [pageId, isEnglish]);


  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;
    const selector = ".postcard-wrap, .fact-card, .era-link-card, .collection-stop, .proverb-card, .ritual-card, .saved-card, .feature-links a, .paths-teaser-grid a";
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-revealed"); observer.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const attach = () => document.querySelectorAll(selector).forEach((node) => { if (!node.classList.contains("is-revealed")) { node.classList.add("reveal-item"); observer.observe(node); } });
    attach();
    const timer = window.setTimeout(attach, 400);
    const mutation = new MutationObserver(attach);
    mutation.observe(document.getElementById("main-content") || document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); mutation.disconnect(); window.clearTimeout(timer); };
  }, [pageId]);

  function toggleTheme() {
    setTheme((current) => current === "dark" ? "light" : "dark");
  }

  // One route table for the whole site. Each page is a lazy chunk, so the home
  // page does not download the map, the quiz, or the pattern studio up front.
  let content;
  if (pageId === "home") content = <HomePage language={language} season={activeSeason} />;
  else if (pageId === "map") content = <MapPage language={language} />;
  else if (pageId === "hafez") content = <HafezPage language={language} />;
  else if (pageId === "name") content = <NamePage language={language} />;
  else if (pageId === "pattern") content = <PatternPage language={language} />;
  else if (pageId === "haftsin") content = <HaftsinPage language={language} />;
  else if (pageId === "quiz") content = <QuizPage language={language} />;
  else if (pageId === "poet-quiz") content = <PoetQuizPage language={language} />;
  else if (pageId === "cuisine") content = <CuisinePage language={language} />;
  else if (pageId === "recipe") content = <RecipePage language={language} recipeId={new URLSearchParams(window.location.search).get("id")} />;
  else if (pageId === "instruments") content = <InstrumentsPage language={language} />;
  else if (pageId === "ceremonies") content = <CeremoniesPage language={language} />;
  else if (pageId === "shahnameh") content = <ShahnamehPage language={language} />;
  else if (pageId === "alphabet") content = <AlphabetPage language={language} />;
  else if (pageId === "paths") content = <PathsPage language={language} />;
  else if (pageId === "today") content = <TodayPage language={language} />;
  else if (pageId === "updates") content = <UpdatesPage language={language} />;
  else if (pageId === "downloads") content = <DownloadsPage language={language} />;
  else if (pageId === "gallery") content = <GalleryPage language={language} />;
  else if (pageId === "archive") content = <ArchivePage language={language} />;
  else if (pageId === "account") content = <AccountPage language={language} />;
  else if (pageId === "era") content = <EraPage language={language} eraId={new URLSearchParams(window.location.search).get("id")} />;
  else if (pageId === "news" || pageId === "news-article") content = <NewsPage language={language} pageId={pageId} />;
  else if (pageId === "proverbs") content = <ProverbsPage language={language} />;
  else if (pageId === "collections") content = <CollectionsPage language={language} />;
  else if (pageId === "saved") content = <SavedPage language={language} />;
  else if (pageId === "teacher") content = <TeacherPage language={language} />;
  else if (pageId === "daily-ritual") content = <DailyRitualPage language={language} />;
  else if (pageId === "culture" || ["poetry", "music", "architecture", "festivals", "crafts"].includes(pageId)) content = <CulturePage language={language} pageId={pageId} />;
  else if (page) content = <GenericPage page={page} language={language} pageId={pageId} />;
  else content = <GenericPage page={notFoundPage} language={language} pageId="not-found" />;

  // Only the few AntD controls (search, menu, tabs) read these tokens; the
  // site's own CSS uses the same accent variables, so both themes stay in sync.
  return (
    <ConfigProvider
      direction={isEnglish ? "ltr" : "rtl"}
      theme={{
        algorithm: theme === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: accents[accent].primary,
          colorLink: theme === "dark" ? accents[accent].linkDark : accents[accent].link,
          borderRadius: 8,
          fontFamily: '"Vazirmatn", Tahoma, sans-serif',
          colorBgContainer: theme === "dark" ? "#143d3c" : "#fffdf8",
          colorBgElevated: theme === "dark" ? "#164544" : "#fffdf8",
          colorText: theme === "dark" ? "#f3ead9" : "#232323",
          colorTextSecondary: theme === "dark" ? "#c7bcab" : "#5d5a52",
          colorBorder: theme === "dark" ? "#2b5a57" : "#ddd4c3",
          zIndexPopupBase: 1200
        }
      }}
    >
      <a className="skip-link" href="#main-content">{isEnglish ? "Skip to main content" : "رفتن به محتوای اصلی"}</a>
      <SiteHeader language={language} setLanguage={setLanguage} theme={theme} toggleTheme={toggleTheme} accent={accent} setAccent={setAccent} fontSize={fontSize} setFontSize={setFontSize} pageId={resolvedPageId} />
      <main id="main-content">
        <Suspense fallback={<p className="route-loading" role="status">{isEnglish ? "Loading page…" : "در حال بارگذاری صفحه…"}</p>}>{content}</Suspense>
        <PageFeedback language={language} pageId={resolvedPageId} />
      </main>
      <AppStatus language={language} />
      <SiteFooter language={language} pageId={resolvedPageId} />
      <BackToTop language={language} />
    </ConfigProvider>
  );
}
