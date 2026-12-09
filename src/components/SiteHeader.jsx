import React, { useEffect, useRef, useState } from "react";
import { pageHref, pageTitle, pages } from "../data/pages.js";

const groupNames = {
  fa: { culture: "فرهنگ و هنر", learn: "یاد بگیر و بیازما", more: "بیشتر" },
  en: { culture: "Culture & Arts", learn: "Learn & Explore", more: "More" }
};

export default function SiteHeader({ language, setLanguage, theme, toggleTheme, fontSize, setFontSize, pageId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState("");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const navRef = useRef(null);
  const searchRef = useRef(null);
  const isEnglish = language === "en";
  const groups = groupNames[language];
  const searchText = isEnglish ? "Search Iran Negasht" : "در ایران نگاشت جست‌وجو کن...";
  const resultsLabel = isEnglish ? "Search results" : "نتایج جست‌وجو";
  const emptyLabel = isEnglish ? "No matching pages found." : "نتیجه‌ای پیدا نشد.";
  const textSizeLabel = isEnglish ? "Text size" : "اندازهٔ متن";
  const matches = query.trim()
    ? pages.filter((page) => `${page.fa} ${page.en} ${page.descFa} ${page.descEn}`.toLocaleLowerCase(language).includes(query.trim().toLocaleLowerCase(language))).slice(0, 6)
    : [];
  const now = new Date();
  const jalaliDate = new Intl.DateTimeFormat(isEnglish ? "en-US-u-ca-persian" : "fa-IR-u-ca-persian", {
    year: "numeric", month: "long", day: "numeric"
  }).format(now);
  const gregorianDate = new Intl.DateTimeFormat(isEnglish ? "en-US-u-ca-gregory" : "fa-IR-u-ca-gregory", {
    year: "numeric", month: "short", day: "numeric"
  }).format(now);
  const headerRef = useRef(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    function measure() {
      document.documentElement.style.setProperty("--header-sticky", `${Math.ceil(header.getBoundingClientRect().height)}px`);
    }
    measure();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    observer?.observe(header);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    function syncOffset() {
      const height = Math.ceil(headerRef.current?.getBoundingClientRect().height || 0);
      document.documentElement.style.setProperty("--header-offset", `${headerHidden ? 0 : height}px`);
    }
    syncOffset();
    window.addEventListener("resize", syncOffset, { passive: true });
    return () => window.removeEventListener("resize", syncOffset);
  }, [headerHidden]);

  useEffect(() => {
    const keepVisible = menuOpen || searchOpen || Boolean(openGroup);
    if (keepVisible) setHeaderHidden(false);
  }, [menuOpen, searchOpen, openGroup]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    let lastY = window.scrollY || 0;
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY || 0;
      const delta = y - lastY;
      const interacting = menuOpen || searchOpen || Boolean(openGroup) || header.contains(document.activeElement);

      if (interacting || y <= 80 || Math.abs(delta) < 6) {
        setHeaderHidden(false);
      } else if (delta > 0) {
        setHeaderHidden(true);
      } else {
        setHeaderHidden(false);
      }
      lastY = y;
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("focusin", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("focusin", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [menuOpen, searchOpen, openGroup]);

  useEffect(() => {
    function dismiss(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenGroup("");
        setMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) setSearchOpen(false);
      if (event.key === "Escape") {
        setOpenGroup("");
        setSearchOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  function navigateToFirst(event) {
    event.preventDefault();
    if (matches[0]) window.location.href = pageHref(matches[0], pageId);
  }

  function chooseLink() {
    setOpenGroup("");
    setMenuOpen(false);
  }

  return (
    <header className={`site-header${headerHidden ? " is-hidden" : ""}`} ref={headerRef}>
      <div className="header-top">
        <a className="brand" href={pageId === "home" ? "#main-content" : pageId === "not-found" ? "./index.html" : "../index.html"}>
          <span className="brand-copy">
            <span className="brand-name">{isEnglish ? "Iran Negasht" : "ایران نگاشت"}</span>
            <span className="brand-tagline">{isEnglish ? "Stories of Iran, a bridge to the world" : "روایتی از ایران، پلی به جهان"}</span>
          </span>
          <span className="brand-mark" aria-hidden="true">✺</span>
        </a>
        <form className="search-wrap" role="search" autoComplete="off" ref={searchRef} onSubmit={navigateToFirst}>
          <input
            type="search"
            aria-label={searchText}
            placeholder={searchText}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }}
            onFocus={() => setSearchOpen(true)}
          />
          <button className="search-button" type="submit" aria-label={resultsLabel}>⌕</button>
          <div className={`search-results${searchOpen ? " is-open" : ""}`} role="listbox" aria-label={resultsLabel}>
            {matches.map((page) => (
              <a className="search-result" role="option" key={page.id} href={pageHref(page, pageId)} onClick={() => setSearchOpen(false)}>
                <strong>{pageTitle(page, language)}</strong>
                <span>{isEnglish ? page.descEn : page.descFa}</span>
              </a>
            ))}
            {searchOpen && query.trim() && matches.length === 0 && <p className="search-empty">{emptyLabel}</p>}
          </div>
        </form>
        <div className="header-tools" aria-label={isEnglish ? "Display settings" : "تنظیمات نمایش"}>
          <button className="tool-button" type="button" data-action="theme" onClick={toggleTheme} aria-label={isEnglish ? "Toggle light or dark theme" : "تغییر پوسته روشن یا تیره"} title={isEnglish ? "Toggle theme" : "تغییر پوسته"}>
            {theme === "dark" ? "☾" : "☼"}
          </button>
          <span className="tool-divider" aria-hidden="true" />
          <details className="font-size-tool">
            <summary className="tool-button" data-tour="text-size" aria-label={textSizeLabel} title={textSizeLabel}>Aa</summary>
            <div className="font-size-popover">
              <label htmlFor="font-size-control">{textSizeLabel}</label>
              <input id="font-size-control" type="range" min="16" max="20" step="1" value={fontSize} onChange={(event) => setFontSize(Number(event.target.value))} aria-label={textSizeLabel} />
              <output htmlFor="font-size-control">{fontSize}px</output>
            </div>
          </details>
          <span className="tool-divider" aria-hidden="true" />
          <button className="tool-button" type="button" data-action="language" onClick={() => setLanguage(isEnglish ? "fa" : "en")} aria-label={isEnglish ? "تغییر زبان به فارسی" : "Switch to English"}>
            {isEnglish ? "فا" : "EN"}
          </button>
        </div>
      </div>
      <div className="nav-bar">
        <button className="mobile-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen((open) => !open)}>
          <span aria-hidden="true">☰</span><span>{isEnglish ? "Menu" : "فهرست"}</span>
        </button>
        <nav className={`primary-nav${menuOpen ? " is-open" : ""}`} id="primary-nav" aria-label={isEnglish ? "Main navigation" : "پیمایش اصلی"} ref={navRef}>
          <a className="nav-link" href={pageId === "home" ? "#main-content" : pageId === "not-found" ? "./index.html" : "../index.html"} aria-current={pageId === "home" ? "page" : undefined} onClick={chooseLink}>
            {isEnglish ? "Home" : "خانه"}
          </a>
          {Object.entries(groups).map(([groupId, groupName]) => (
            <div
              className={`nav-menu${openGroup === groupId ? " is-open" : ""}`}
              key={groupId}
              onMouseEnter={() => setOpenGroup(groupId)}
              onMouseLeave={() => setOpenGroup("")}
            >
              <button
                className="nav-menu-trigger"
                type="button"
                aria-expanded={openGroup === groupId}
                aria-controls={`mega-${groupId}`}
                onClick={() => setOpenGroup(groupId)}
              >
                {groupName}<span className="nav-chevron" aria-hidden="true" />
              </button>
              <div className="mega-menu" id={`mega-${groupId}`} hidden={openGroup !== groupId}>
                {pages.filter((page) => page.group === groupId).map((page) => (
                  <a key={page.id} href={pageHref(page, pageId)} aria-current={pageId === page.id ? "page" : undefined} onClick={chooseLink}>
                    {pageTitle(page, language)}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <time className="nav-date" lang={isEnglish ? "en" : "fa"} dir={isEnglish ? "ltr" : "rtl"} dateTime={now.toISOString().slice(0, 10)} aria-label={isEnglish ? `${jalaliDate} in the Persian calendar, ${gregorianDate} in the Gregorian calendar` : `${jalaliDate}، برابر با ${gregorianDate}`}>
          <span className="nav-date-jalali">{jalaliDate}</span>
          <span className="nav-date-divider" aria-hidden="true">·</span>
          <span className="nav-date-gregorian">{gregorianDate}</span>
        </time>
      </div>
    </header>
  );
}
