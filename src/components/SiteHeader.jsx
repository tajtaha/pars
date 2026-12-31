/**
 * Header: brand, responsive navigation, cross-script search, language, theme, accent, and text size.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AutoComplete, Button, Drawer, Dropdown, Menu, Popover, Slider, Tooltip } from "antd";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import { normalizeSearch } from "../../js/search.js";
import brandMark from "../../img/brand/emblem.png";
import Icon from "./Icon.jsx";

const groupNames = {
  fa: {
    explore: "کاوش",
    culture: "فرهنگ و هنر",
    living: "زندگی و آیین",
    learn: "آموزش و ساخت",
    more: "بیشتر"
  },
  en: {
    explore: "Explore",
    culture: "Culture & Arts",
    living: "Living Iran",
    learn: "Learn & Create",
    more: "More"
  }
};

const groupOrder = ["explore", "culture", "living", "learn", "more"];

const typeNames = {
  fa: {
    page: "صفحه", site: "مکان", recipe: "خوراک", news: "نوشتار", era: "دورهٔ تاریخی",
    culture: "فرهنگ و هنر", story: "شاهنامه", instrument: "ساز", ceremony: "آیین",
    hafez: "حافظ", haftsin: "هفت‌سین", video: "ویدیو"
  },
  en: {
    page: "Page", site: "Place", recipe: "Recipe", news: "Feature", era: "Historical era",
    culture: "Culture & Arts", story: "Shahnameh", instrument: "Instrument", ceremony: "Ceremony",
    hafez: "Hafez", haftsin: "Haft-Sin", video: "Video"
  }
};

// The content index is a separate chunk (about 300 kB). It is loaded on the
// first focus of the search box, never on page load, and the promise is reused
// so typing does not trigger another download.
let searchIndexPromise = null;
function loadSearchIndex() {
  if (!searchIndexPromise) {
    searchIndexPromise = import("../data/searchIndex.json")
      .then((module) => module.default.entries || [])
      .catch((error) => {
        searchIndexPromise = null;
        throw error;
      });
  }
  return searchIndexPromise;
}

function homeHref(pageId) {
  if (pageId === "home") return "#main-content";
  if (pageId === "not-found") return "./index.html";
  return "../index.html";
}

const accentNames = {
  fa: { gold: "زرّین", turquoise: "فیروزه‌ای", pomegranate: "اناری", saffron: "زعفرانی" },
  en: { gold: "Gold", turquoise: "Turquoise", pomegranate: "Pomegranate", saffron: "Saffron" }
};

const accentOrder = ["gold", "turquoise", "pomegranate", "saffron"];

export default function SiteHeader({ language, setLanguage, theme, toggleTheme, accent, setAccent, fontSize, setFontSize, pageId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState("");
  const [query, setQuery] = useState("");
  const [indexEntries, setIndexEntries] = useState([]);
  const [indexStatus, setIndexStatus] = useState("idle");
  const navRef = useRef(null);
  const indexRequested = useRef(false);
  const isEnglish = language === "en";
  const labels = groupNames[language];
  const searchText = isEnglish ? "Search Iran Negasht" : "در ایران نگاشت جست‌وجو کن...";
  const resultsLabel = isEnglish ? "Search results" : "نتایج جست‌وجو";
  const emptyLabel = isEnglish ? "No matching pages found." : "نتیجه‌ای پیدا نشد.";
  const textSizeLabel = isEnglish ? "Text size" : "اندازهٔ متن";
  const printLabel = isEnglish ? "Print this page" : "چاپ این صفحه";
  const accentLabel = isEnglish ? "Accent colour" : "رنگ تأکید";
  const accountLabel = isEnglish ? "My Iran Negasht" : "ایران نگاشت من";
  const accountPage = pages.find((page) => page.id === "account");
  const pagesGroupLabel = isEnglish ? "Pages" : "صفحه‌ها";
  const contentGroupLabel = isEnglish ? "Content" : "درون مطالب";
  const loadingLabel = isEnglish ? "Loading content search…" : "در حال بارگذاری جست‌وجوی محتوا…";
  const suggestionLabel = isEnglish ? "Try" : "امتحان کنید";
  const searchSuggestions = isEnglish
    ? ["Hafez", "Persepolis", "Nowruz", "Isfahan"]
    : ["حافظ", "تخت جمشید", "نوروز", "اصفهان"];
  const RECENTS_KEY = "irannegasht:searches:v1";
  const [recentQueries, setRecentQueries] = useState([]);
  const [searchFocused, setSearchFocused] = useState(false);
  useEffect(() => {
    try { const stored = JSON.parse(window.localStorage.getItem(RECENTS_KEY) || "[]"); if (Array.isArray(stored)) setRecentQueries(stored); } catch { /* ignore */ }
  }, []);
  function rememberSearch(term) {
    const clean = String(term || "").trim();
    if (!clean) return;
    setRecentQueries((current) => {
      const next = [clean, ...current.filter((item) => item !== clean)].slice(0, 5);
      try { window.localStorage.setItem(RECENTS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }
  const recentLabel = isEnglish ? "Recent searches" : "جست‌وجوهای اخیر";
  const menuLabel = isEnglish ? "Menu" : "فهرست";
  const now = new Date();
  const jalaliDate = new Intl.DateTimeFormat(isEnglish ? "en-US-u-ca-persian" : "fa-IR-u-ca-persian", {
    year: "numeric", month: "long", day: "numeric"
  }).format(now);
  const gregorianDate = new Intl.DateTimeFormat(isEnglish ? "en-US-u-ca-gregory" : "fa-IR-u-ca-gregory", {
    year: "numeric", month: "short", day: "numeric"
  }).format(now);

  // The navigation is generated from the page registry, so adding a page to
  // pages.js automatically adds it to the matching menu and the search index.
  const groups = useMemo(() => groupOrder.map((groupId) => ({
    id: groupId,
    label: labels[groupId],
    items: pages.filter((page) => page.group === groupId)
  })), [labels]);

  // Page titles and descriptions are already in memory, so these matches are
  // shown first and need no network request.
  const matches = useMemo(() => {
    const needle = normalizeSearch(query);
    if (!needle) return [];
    return pages.filter((page) => normalizeSearch(`${page.fa} ${page.en} ${page.descFa} ${page.descEn}`)
      .includes(needle)).slice(0, 4);
  }, [language, query]);

  const normalizedIndex = useMemo(() => indexEntries.map((entry) => ({
    entry,
    title: normalizeSearch(entry.title[language]),
    body: normalizeSearch(`${entry.title[language]} ${entry.text[language]}`)
  })), [indexEntries, language]);

  // Body matches are ranked: an exact title beats a prefix, which beats a
  // substring, and each matching token adds a little. Ties keep index order.
  const contentMatches = useMemo(() => {
    const needle = normalizeSearch(query);
    if (!needle) return [];
    const tokens = needle.split(" ").filter(Boolean);
    if (!tokens.length) return [];
    return normalizedIndex
      .filter((item) => item.entry.type !== "page")
      .map((item) => {
        if (!tokens.every((token) => item.body.includes(token))) return null;
        let score = 0;
        if (item.title === needle) score += 220;
        else if (item.title.startsWith(needle)) score += 140;
        else if (item.title.includes(needle)) score += 100;
        for (const token of tokens) if (item.title.includes(token)) score += 18;
        return { entry: item.entry, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 9)
      .map((item) => item.entry);
  }, [normalizedIndex, query]);

  const searchOptions = useMemo(() => {
    const groups = [];
    if (matches.length) {
      groups.push({
        label: <span className="search-group-label">{pagesGroupLabel}</span>,
        options: matches.map((page) => ({
          value: `page:${page.id}`,
          label: (
            <span className="search-option">
              <strong>{pageTitle(page, language)}</strong>
              <span>{isEnglish ? page.descEn : page.descFa}</span>
            </span>
          )
        }))
      });
    }
    if (contentMatches.length) {
      groups.push({
        label: <span className="search-group-label">{contentGroupLabel}</span>,
        options: contentMatches.map((entry) => {
          const raw = entry.text[language].trim();
          const snippet = raw.length > 92 ? `${raw.slice(0, 92).trimEnd()}…` : raw;
          return {
            value: entry.id,
            label: (
              <span className="search-option">
                <strong>{entry.title[language]}</strong>
                <span><em>{typeNames[language][entry.type] || ""}</em>{snippet ? ` · ${snippet}` : ""}</span>
              </span>
            )
          };
        })
      });
    }
    if (!query.trim() && recentQueries.length) {
      groups.unshift({
        label: <span className="search-group-label">{recentLabel}</span>,
        options: recentQueries.map((term) => ({ value: `recent:${term}`, label: <span className="search-option"><strong>{term}</strong></span> }))
      });
    }
    return groups;
  }, [contentMatches, contentGroupLabel, isEnglish, language, matches, pagesGroupLabel, query, recentQueries, recentLabel]);

  function ensureIndex() {
    if (indexRequested.current) return;
    indexRequested.current = true;
    setIndexStatus("loading");
    loadSearchIndex()
      .then((entries) => {
        setIndexEntries(entries);
        setIndexStatus("ready");
      })
      .catch(() => setIndexStatus("error"));
  }

  useEffect(() => {
    if (query.trim()) ensureIndex();
  }, [query]);

  function openSearchHref(href) {
    setQuery("");
    setOpenGroup("");
    setMenuOpen(false);
    const base = pageId === "home" || pageId === "not-found" ? "pages/" : "./";
    const currentRoute = pages.find((item) => item.id === pageId)?.route;
    const [path, hash] = href.split("#");
    if (currentRoute && path.split("?")[0] === currentRoute && hash) {
      window.location.hash = `#${hash}`;
      return;
    }
    window.location.href = `${base}${href}`;
  }

  function onSearchSelect(value) {
    if (value.startsWith("recent:")) {
      const term = value.slice(7);
      setQuery(term);
      ensureIndex();
      return;
    }
    rememberSearch(query);
    if (value.startsWith("page:")) {
      goToPage(value.slice(5));
      return;
    }
    const entry = indexEntries.find((item) => item.id === value);
    if (entry) openSearchHref(entry.href);
  }

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    function measure() {
      const height = `${Math.ceil(nav.getBoundingClientRect().height)}px`;
      document.documentElement.style.setProperty("--header-sticky", height);
      document.documentElement.style.setProperty("--header-offset", height);
    }
    measure();
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    observer?.observe(nav);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") {
        setOpenGroup("");
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function goToPage(id) {
    const page = pages.find((item) => item.id === id);
    if (!page) return;
    setOpenGroup("");
    setMenuOpen(false);
    setQuery("");
    window.location.href = pageHref(page, pageId);
  }

  function onSearchKeyDown(event) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    rememberSearch(query);
    if (matches[0]) goToPage(matches[0].id);
    else if (contentMatches[0]) openSearchHref(contentMatches[0].href);
  }

  const mobileItems = [
    { key: "home", label: isEnglish ? "Home" : "خانه" },
    ...groups.map((group) => ({
      key: group.id,
      label: group.label,
      children: group.items.map((page) => ({ key: page.id, label: pageTitle(page, language) }))
    }))
  ];

  return (
    <>
      <header className="site-header">
        <div className="header-top">
        <a className="brand" href={homeHref(pageId)}>
          <span className="brand-mark" aria-hidden="true"><img src={brandMark} alt="" width="58" height="39" /></span>
          <span className="brand-copy">
            <span className="brand-name">{isEnglish ? "Iran Negasht" : "ایران نگاشت"}</span>
            <span className="brand-tagline">{isEnglish ? "Stories of Iran, a bridge to the world" : "روایتی از ایران، پلی به جهان"}</span>
          </span>
        </a>

        <form className="search-wrap" role="search" autoComplete="off" onSubmit={(event) => { event.preventDefault(); if (matches[0]) goToPage(matches[0].id); else if (contentMatches[0]) openSearchHref(contentMatches[0].href); }}>
          <AutoComplete
            className="header-search"
            value={query}
            options={searchOptions}
            onSearch={(value) => setQuery(value)}
            onSelect={onSearchSelect}
            onKeyDown={onSearchKeyDown}
            onFocus={() => { setSearchFocused(true); ensureIndex(); }}
            onBlur={() => window.setTimeout(() => setSearchFocused(false), 120)}
            open={searchFocused && searchOptions.length > 0}
            filterOption={false}
            notFoundContent={query.trim() ? (
              <div className="search-empty">
                <span>{indexStatus === "loading" ? loadingLabel : emptyLabel}</span>
                {indexStatus !== "loading" ? (
                  <div className="search-suggestions">
                    <span>{suggestionLabel}</span>
                    {searchSuggestions.map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="search-suggestion"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => setQuery(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
            popupMatchSelectWidth
            classNames={{ popup: { root: "header-search-dropdown" } }}
            placeholder={searchText}
            aria-label={searchText}
            allowClear
          />
          <Button className="search-button" type="text" htmlType="submit" aria-label={resultsLabel} icon={<Icon name="search" size={20} />} />
        </form>

        <div className="header-tools" aria-label={isEnglish ? "Display settings" : "تنظیمات نمایش"}>
          <Tooltip title={printLabel}>
            <Button className="tool-button tool-print" type="text" onClick={() => window.print()} aria-label={printLabel} icon={<Icon name="print" size={20} />} />
          </Tooltip>
          <span className="tool-divider" aria-hidden="true" />
          <Tooltip title={isEnglish ? "Light / dark theme" : "پوستهٔ روشن یا تیره"}>
            <Button className="tool-button" type="text" data-action="theme" onClick={toggleTheme} aria-label={isEnglish ? "Toggle light or dark theme" : "تغییر پوسته روشن یا تیره"} icon={<Icon name={theme === "dark" ? "moon" : "sun"} size={20} />} />
          </Tooltip>
          <span className="tool-divider" aria-hidden="true" />
          <Popover
            trigger="click"
            placement="bottom"
            title={textSizeLabel}
            content={(
              <div className="font-size-popover">
                <Slider
                  min={17}
                  max={21}
                  step={1}
                  value={fontSize}
                  onChange={(value) => setFontSize(Number(value))}
                  tooltip={{ formatter: (value) => `${value}px` }}
                  aria-label={textSizeLabel}
                />
                <output htmlFor="font-size-control">{fontSize}px</output>
              </div>
            )}
          >
            <Button className="tool-button" type="text" data-tour="text-size" aria-label={textSizeLabel} icon={<Icon name="text" size={20} />} />
          </Popover>
          <span className="tool-divider" aria-hidden="true" />
          <Popover
            trigger="click"
            placement="bottom"
            title={accentLabel}
            content={(
              <div className="accent-palette" role="group" aria-label={accentLabel}>
                {accentOrder.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className={`accent-swatch is-${id}${accent === id ? " is-active" : ""}`}
                    aria-pressed={accent === id}
                    onClick={() => setAccent(id)}
                  >
                    <span className="accent-dot" aria-hidden="true" />
                    {accentNames[language][id]}
                  </button>
                ))}
              </div>
            )}
          >
            <Button className="tool-button tool-accent" type="text" aria-label={accentLabel} icon={<Icon name="palette" size={20} />} />
          </Popover>
          <span className="tool-divider" aria-hidden="true" />
          <Tooltip title={isEnglish ? "تغییر زبان به فارسی" : "Switch to English"}>
            <Button className="tool-button tool-language" type="text" data-action="language" onClick={() => setLanguage(isEnglish ? "fa" : "en")} aria-label={isEnglish ? "تغییر زبان به فارسی" : "Switch to English"} icon={<Icon name="globe" size={18} />}>
              <span>{isEnglish ? "فا" : "EN"}</span>
            </Button>
          </Tooltip>
          <span className="tool-divider" aria-hidden="true" />
          <Tooltip title={accountLabel}>
            <Button
              className="tool-button"
              type="text"
              href={accountPage ? pageHref(accountPage, pageId) : undefined}
              aria-label={accountLabel}
              icon={<Icon name="user" size={20} />}
            />
          </Tooltip>
        </div>
        </div>
      </header>

      <div className="nav-bar" ref={navRef}>
        <Button className="mobile-toggle" type="text" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(true)} icon={<Icon name="menu" size={20} />}>
          <span>{menuLabel}</span>
        </Button>

        <nav className="primary-nav" aria-label={isEnglish ? "Main navigation" : "پیمایش اصلی"}>
          <a className="nav-link" href={homeHref(pageId)} aria-current={pageId === "home" ? "page" : undefined}>
            {isEnglish ? "Home" : "خانه"}
          </a>
          {groups.map((group) => {
            const active = group.items.some((page) => page.id === pageId);
            return (
              <Dropdown
                key={group.id}
                trigger={["hover", "click"]}
                open={openGroup === group.id}
                onOpenChange={(open) => setOpenGroup(open ? group.id : "")}
                menu={{
                  items: group.items.map((page) => ({
                    key: page.id,
                    label: (
                      <span className="nav-dropdown-item">
                        <span>{pageTitle(page, language)}</span>
                        <small>{isEnglish ? page.descEn : page.descFa}</small>
                      </span>
                    ),
                    onClick: () => goToPage(page.id)
                  })),
                  selectable: true,
                  selectedKeys: active ? [pageId] : [],
                  className: "nav-dropdown"
                }}
                classNames={{ root: "nav-dropdown-overlay" }}
              >
                <button className={`nav-menu-trigger${active ? " is-active" : ""}`} type="button" aria-haspopup="menu" aria-expanded={openGroup === group.id}>
                  {group.label}
                  <Icon name="chevronDown" size={15} className="nav-chevron" />
                </button>
              </Dropdown>
            );
          })}
        </nav>

        <time className="nav-date" lang={isEnglish ? "en" : "fa"} dir={isEnglish ? "ltr" : "rtl"} dateTime={now.toISOString().slice(0, 10)} aria-label={isEnglish ? `${jalaliDate} in the Persian calendar, ${gregorianDate} in the Gregorian calendar` : `${jalaliDate}، برابر با ${gregorianDate}`}>
          <span className="nav-date-jalali">{jalaliDate}</span>
          <span className="nav-date-divider" aria-hidden="true">·</span>
          <span className="nav-date-gregorian">{gregorianDate}</span>
        </time>
      </div>

      <Drawer
        className="mobile-nav-drawer"
        title={isEnglish ? "Browse Iran Negasht" : "گشتن در ایران نگاشت"}
        placement={isEnglish ? "left" : "right"}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        size={320}
        id="mobile-navigation"
      >
        <Menu
          mode="inline"
          selectedKeys={[pageId]}
          items={mobileItems}
          onClick={({ key }) => {
            if (key === "home") {
              setMenuOpen(false);
              window.location.href = homeHref(pageId);
              return;
            }
            if (pages.some((page) => page.id === key)) goToPage(key);
          }}
        />
      </Drawer>
    </>
  );
}
