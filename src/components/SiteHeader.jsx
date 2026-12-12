import React, { useEffect, useMemo, useRef, useState } from "react";
import { AutoComplete, Button, Drawer, Dropdown, Menu, Popover, Slider, Tooltip } from "antd";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import brandMark from "../../img/brand/mark.svg";
import Icon from "./Icon.jsx";

const groupNames = {
  fa: {
    explore: "کاوش",
    culture: "فرهنگ و هنر",
    living: "زندگی و آیین",
    learn: "بیاموز و بازی کن",
    more: "بیشتر"
  },
  en: {
    explore: "Explore",
    culture: "Culture & Arts",
    living: "Living Iran",
    learn: "Learn & Play",
    more: "More"
  }
};

const groupOrder = ["explore", "culture", "living", "learn", "more"];

function homeHref(pageId) {
  if (pageId === "home") return "#main-content";
  if (pageId === "not-found") return "./index.html";
  return "../index.html";
}

export default function SiteHeader({ language, setLanguage, theme, toggleTheme, fontSize, setFontSize, pageId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState("");
  const [query, setQuery] = useState("");
  const [compact, setCompact] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const headerRef = useRef(null);
  const isEnglish = language === "en";
  const labels = groupNames[language];
  const searchText = isEnglish ? "Search Iran Negasht" : "در ایران نگاشت جست‌وجو کن...";
  const resultsLabel = isEnglish ? "Search results" : "نتایج جست‌وجو";
  const emptyLabel = isEnglish ? "No matching pages found." : "نتیجه‌ای پیدا نشد.";
  const textSizeLabel = isEnglish ? "Text size" : "اندازهٔ متن";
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

  const matches = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase(language);
    if (!needle) return [];
    return pages.filter((page) => `${page.fa} ${page.en} ${page.descFa} ${page.descEn}`
      .toLocaleLowerCase(language).includes(needle)).slice(0, 6);
  }, [language, query]);

  const searchOptions = matches.map((page) => ({
    value: page.id,
    label: (
      <span className="search-option">
        <strong>{pageTitle(page, language)}</strong>
        <span>{isEnglish ? page.descEn : page.descFa}</span>
      </span>
    )
  }));

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    function measure() {
      const height = `${Math.ceil(header.getBoundingClientRect().height)}px`;
      document.documentElement.style.setProperty("--header-sticky", height);
      document.documentElement.style.setProperty("--header-offset", height);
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
    function onKey(event) {
      if (event.key === "Escape") {
        setOpenGroup("");
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Partially persistent header: leave while reading downward, return as soon
  // as the reader scrolls up. It also condenses to a slimmer bar after the
  // first screen so the page keeps as much vertical room as possible.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    function update() {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return;
      if (y < 32) {
        setHeaderHidden(false);
        setCompact(false);
      } else {
        setCompact(true);
        if (delta > 0 && y > 180) setHeaderHidden(true);
        else if (delta < 0) setHeaderHidden(false);
      }
      lastY = y;
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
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
    if (matches[0]) goToPage(matches[0].id);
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
    <header
      className={`site-header${compact ? " is-compact" : ""}${headerHidden && !menuOpen && !openGroup ? " is-hidden" : ""}`}
      ref={headerRef}
      onFocusCapture={() => setHeaderHidden(false)}
    >
      <div className="header-top">
        <a className="brand" href={homeHref(pageId)}>
          <span className="brand-mark" aria-hidden="true"><img src={brandMark} alt="" width="38" height="38" /></span>
          <span className="brand-copy">
            <span className="brand-name">{isEnglish ? "Iran Negasht" : "ایران نگاشت"}</span>
            <span className="brand-tagline">{isEnglish ? "Stories of Iran, a bridge to the world" : "روایتی از ایران، پلی به جهان"}</span>
          </span>
        </a>

        <form className="search-wrap" role="search" autoComplete="off" onSubmit={(event) => { event.preventDefault(); if (matches[0]) goToPage(matches[0].id); }}>
          <AutoComplete
            className="header-search"
            value={query}
            options={searchOptions}
            onSearch={(value) => setQuery(value)}
            onSelect={(id) => goToPage(id)}
            onKeyDown={onSearchKeyDown}
            notFoundContent={query.trim() ? <span className="search-empty">{emptyLabel}</span> : null}
            popupMatchSelectWidth
            placeholder={searchText}
            aria-label={searchText}
            allowClear
          />
          <Button className="search-button" type="text" htmlType="submit" aria-label={resultsLabel} icon={<Icon name="search" size={20} />} />
        </form>

        <div className="header-tools" aria-label={isEnglish ? "Display settings" : "تنظیمات نمایش"}>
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
                  min={16}
                  max={20}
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
          <Tooltip title={isEnglish ? "تغییر زبان به فارسی" : "Switch to English"}>
            <Button className="tool-button tool-language" type="text" data-action="language" onClick={() => setLanguage(isEnglish ? "fa" : "en")} aria-label={isEnglish ? "تغییر زبان به فارسی" : "Switch to English"} icon={<Icon name="globe" size={18} />}>
              <span>{isEnglish ? "فا" : "EN"}</span>
            </Button>
          </Tooltip>
        </div>
      </div>

      <div className="nav-bar">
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
    </header>
  );
}
