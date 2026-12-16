/**
 * Fal-e Hafez and the ghazal catalogue. Couplets link to Ganjoor references; no poem text is invented.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { hafezEntries } from "../../js/data/hafez.js";
import "../../css/hafez.css";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import { getImageDimensions } from "../data/imageDimensions.js";

const localImages = import.meta.glob("../../img/*.{webp,svg}", {
  eager: true,
  import: "default",
  query: "?url"
});

function imageUrl(file) {
  return localImages[`../../img/${file}`] || `../img/${file}`;
}

const catalogUrl = "https://api.ganjoor.net/api/ganjoor/cat?url=%2Fhafez";
const poemUrl = (path) => `https://api.ganjoor.net/api/ganjoor/poem?url=${encodeURIComponent(path)}`;
const localDataUrl = new URL("../data/hafez-divan.json", document.baseURI).href;

const copy = {
  fa: {
    title: "فال حافظ", intro: "لحظه‌ای درنگ کن و با شعر حافظ همراه شو.",
    instruction: "نیتت را در دل نگه دار، سپس کتاب را بگشا.", book: "دیوان حافظ",
    bookHint: "برای گشودن لمس کن یا کلید بزن", draw: "گشودن دیوان و گرفتن فال",
    another: "فال دیگر", save: "ذخیره غزل به‌صورت تصویر", copy: "کپی غزل",
    explanation: "دربارهٔ غزل", source: "متن و ارجاع", caution: "فال حافظ یک رسم فرهنگی و سرگرمی است، نه پیش‌بینی آینده.",
    statusEmpty: "برای گرفتن فال، یک غزل را به‌تصادف از میان غزل‌های دیوان برگزین.",
    catalog: "خواندن همه بخش‌های دیوان", search: "جست‌وجو در شعرها", choose: "انتخاب شعر",
    loadingCatalog: "در حال دریافت فهرست دیوان از گنجور…", loadingPoem: "در حال گشودن شعر…",
    catalogError: "فهرست دیوان از گنجور بارگذاری نشد. اتصال اینترنت را بررسی و دوباره تلاش کن.",
    poemError: "متن غزل بارگذاری نشد. اتصال اینترنت را بررسی و دوباره تلاش کن.",
    retry: "تلاش دوباره", copied: "متن غزل کپی شد.",
    copyFailed: "کپی متن انجام نشد؛ اجازه دسترسی به کلیپ‌بورد را بررسی کن.",
    saved: "تصویر غزل آماده شد.", imageFailed: "ساخت تصویر ممکن نشد؛ دوباره تلاش کن.",
    englishUnavailable: "این صفحه متن اصلی فارسی را نمایش می‌دهد؛ ترجمه یا شرح انگلیسی برای این غزل در دسترس نیست.",
    noResults: "غزلی با این جست‌وجو پیدا نشد.", attribution: "فهرست و متن غزل‌ها از گنجور دریافت می‌شود."
  },
  en: {
    title: "Fal-e Hafez", intro: "Take a quiet moment with the poetry of Hafez.",
    instruction: "Make a silent wish, then open the book.", book: "Divan of Hafez",
    bookHint: "Press Enter, Space, or tap to open", draw: "Open the Divan and draw a fal",
    another: "Another fal", save: "Save ghazal as image", copy: "Copy ghazal",
    explanation: "About this ghazal", source: "Text and reference", caution: "Fal-e Hafez is a cultural tradition and entertainment, not a prediction.",
    statusEmpty: "Draw a random ghazal from the Divan to begin.",
    catalog: "Browse all sections of the Divan", search: "Search the poems", choose: "Choose a poem",
    loadingCatalog: "Loading the Divan catalog from Ganjoor…", loadingPoem: "Opening the poem…",
    catalogError: "The Ganjoor catalog could not be loaded. Check your internet connection and try again.",
    poemError: "The ghazal could not be loaded. Check your internet connection and try again.",
    retry: "Try again", copied: "Ghazal text copied.",
    copyFailed: "Could not copy. Check clipboard permission.",
    saved: "Ghazal image is ready.", imageFailed: "Could not create the image. Please try again.",
    englishUnavailable: "This page presents the original Persian text; an English translation or explanation is not available for this ghazal.",
    noResults: "No ghazals match this search.", attribution: "The catalog and poem text are provided by Ganjoor."
  }
};

function chooseRandom(poems, previousId) {
  const falPoems = poems.filter((poem) => poem.urlSlug !== "dibache");
  const choices = falPoems.filter((poem) => poem.id !== previousId);
  const pool = choices.length ? choices : falPoems;
  return pool[Math.floor(Math.random() * pool.length)];
}

function wrapText(context, value, maxWidth) {
  const lines = [];
  let line = "";
  value.split(/\s+/).forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function copyWithFallback(value) {
  if (typeof document.execCommand !== "function") return false;
  const field = document.createElement("textarea");
  field.value = value;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  try {
    field.select();
    return document.execCommand("copy");
  } finally {
    field.remove();
  }
}

export default function HafezPage({ language }) {
  const text = copy[language];
  const [catalog, setCatalog] = useState([]);
  const [catalogError, setCatalogError] = useState(false);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [entry, setEntry] = useState(null);
  const [previousId, setPreviousId] = useState(null);
  const [opening, setOpening] = useState(false);
  const [loadingPoem, setLoadingPoem] = useState(false);
  const [poemError, setPoemError] = useState(false);
  const [status, setStatus] = useState("");
  const cache = useRef(new Map());
  const localPoems = useRef(null);

  // The Divan catalog is fetched once with an 18 s timeout. The bundled local
  // copy is tried first (offline-friendly); on failure the live Ganjoor API is
  // read section by section, and only a real network/empty response shows the
  // error state. A poem already opened is reused from the in-memory cache.
  useEffect(() => {
    const controller = new AbortController();
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 18000);
    async function loadCatalog() {
      setLoadingCatalog(true);
      setCatalogError(false);
      try {
        try {
          const localResponse = await fetch(localDataUrl, { signal: controller.signal });
          if (localResponse.ok) {
            const localData = await localResponse.json();
            if (Array.isArray(localData.catalog) && localData.catalog.length > 0) {
              localPoems.current = localData.poems || {};
              setCatalog(localData.catalog);
              return;
            }
          }
        } catch (error) {
          if (error.name === "AbortError") throw error;
        }
        const response = await fetch(catalogUrl, { signal: controller.signal });
        if (!response.ok) throw new Error(`Ganjoor catalog request failed: ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data.cat?.children)) throw new Error("Ganjoor returned no Divan sections.");
        const sectionCatalogs = await Promise.all(data.cat.children.map(async (section) => {
          const sectionResponse = await fetch(`https://api.ganjoor.net/api/ganjoor/cat?url=${encodeURIComponent(section.fullUrl)}`, { signal: controller.signal });
          if (!sectionResponse.ok) throw new Error(`Ganjoor section request failed: ${sectionResponse.status}`);
          const sectionData = await sectionResponse.json();
          if (!Array.isArray(sectionData.cat?.poems)) throw new Error(`Ganjoor returned no poems for ${section.fullUrl}.`);
          return sectionData.cat.poems.map((poem) => ({ ...poem, apiPath: `${section.fullUrl}/${poem.urlSlug}`, sectionTitle: section.title }));
        }));
        const openingPoems = Array.isArray(data.cat.poems)
          ? data.cat.poems.map((poem) => ({ ...poem, apiPath: `${data.cat.fullUrl}/${poem.urlSlug}`, sectionTitle: data.cat.title }))
          : [];
        const allPoems = [...openingPoems, ...sectionCatalogs.flat()];
        if (allPoems.length === 0) throw new Error("Ganjoor returned an empty Divan catalog.");
        setCatalog(allPoems);
      } catch (error) {
        if (error.name !== "AbortError" || timedOut) {
          setCatalogError(true);
        }
      } finally {
        window.clearTimeout(timeoutId);
        if (!controller.signal.aborted || timedOut) setLoadingCatalog(false);
      }
    }
    loadCatalog();
    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const visiblePoems = useMemo(() => {
    const query = catalogSearch.trim().toLocaleLowerCase(language);
    if (!query) return catalog;
    return catalog.filter((poem) => `${poem.title} ${poem.excerpt}`.toLocaleLowerCase(language).includes(query));
  }, [catalog, catalogSearch, language]);

  async function reveal(poem = null) {
    if (opening || loadingPoem || catalog.length === 0) return;
    const chosen = poem || chooseRandom(catalog, previousId);
    if (!chosen) return;
    setOpening(true);
    setPoemError(false);
    setStatus("");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await new Promise((resolve) => window.setTimeout(resolve, 420));
    }
    setOpening(false);
    setLoadingPoem(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 18000);
    try {
      let data = cache.current.get(chosen.id) || localPoems.current?.[chosen.id];
      if (!data) {
        const response = await fetch(poemUrl(chosen.apiPath), { signal: controller.signal });
        if (!response.ok) throw new Error(`Ganjoor poem request failed: ${response.status}`);
        data = await response.json();
        if (typeof data.plainText !== "string" || !data.plainText.trim()) {
          throw new Error("Ganjoor returned an empty poem.");
        }
        cache.current.set(chosen.id, data);
      }
      setEntry(data);
      setPreviousId(chosen.id);
    } catch (error) {
      setPoemError(true);
    } finally {
      window.clearTimeout(timeoutId);
      setLoadingPoem(false);
      setOpening(false);
    }
  }

  async function copyText() {
    if (!entry) return;
    try {
      const value = `${entry.plainText}\n${entry.fullTitle}\nhttps://ganjoor.net${entry.fullUrl}`;
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
        } catch (error) {
          if (!copyWithFallback(value)) throw error;
        }
      } else if (!copyWithFallback(value)) {
        throw new Error("Clipboard copy is unavailable.");
      }
      setStatus(text.copied);
    } catch (error) {
      console.error("Could not copy the Hafez text.", error);
      setStatus(text.copyFailed);
    }
  }

  async function saveImage() {
    if (!entry) return;
    try {
      await document.fonts.ready;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable.");
      context.font = "500 48px Vazirmatn, sans-serif";
      context.direction = "rtl";
      const lines = entry.plainText.split(/\r?\n/).flatMap((line) => wrapText(context, line, 1450));
      const lineHeight = 68;
      canvas.width = 1800;
      canvas.height = Math.max(1000, 350 + lines.length * lineHeight);
      context.fillStyle = "#f7f5ef";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.strokeStyle = "#d7a64c";
      context.lineWidth = 5;
      context.strokeRect(70, 70, canvas.width - 140, canvas.height - 140);
      context.strokeRect(88, 88, canvas.width - 176, canvas.height - 176);
      context.textAlign = "center";
      context.fillStyle = "#143b3c";
      context.font = "700 50px Vazirmatn, sans-serif";
      context.fillText(text.title, canvas.width / 2, 175);
      context.font = "500 48px Vazirmatn, sans-serif";
      const startY = (canvas.height - (lines.length - 1) * lineHeight) / 2 + 25;
      lines.forEach((line, index) => context.fillText(line, canvas.width / 2, startY + index * lineHeight, 1480));
      context.fillStyle = "#805711";
      context.font = "400 26px Vazirmatn, sans-serif";
      context.fillText(entry.fullTitle, canvas.width / 2, canvas.height - 150, 1450);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) throw new Error("Canvas PNG export returned no image.");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `irannegasht-hafez-${entry.urlSlug}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus(text.saved);
    } catch (error) {
      console.error("Could not export the Hafez ghazal image.", error);
      setStatus(text.imageFailed);
    }
  }

  const couplets = entry ? entry.plainText.split(/\r?\n/).filter(Boolean).reduce((result, line, index, lines) => {
    if (index % 2 === 0) result.push([line, lines[index + 1]].filter(Boolean));
    return result;
  }, []) : [];
  const midpoint = Math.ceil(couplets.length / 2);
  const poemSlug = entry?.urlSlug || "";
  const curatedEntry = hafezEntries.find((item) => item.source.endsWith(`/sh${poemSlug.replace("sh", "")}`));
  const explanation = language === "fa"
    ? entry?.poemSummary || "این غزل از متن فارسی دیوان حافظ در گنجور دریافت شده است."
    : curatedEntry?.explanation.en || text.englishUnavailable;

  return (
    <>
      <PageHero language={language} pageId="hafez" title={text.title} description={text.intro} />
      <section className="hafez-main" aria-labelledby="hafez-heading">
        <div className="hafez-intro">
          <h2 id="hafez-heading">{text.instruction}</h2>
          <p className="hafez-note" role="note">{text.caution}</p>
          <figure className="hafez-portrait">
            <img {...getImageDimensions("poet-hafez.webp")} src={imageUrl("poet-hafez.webp")} alt={language === "fa" ? "نگارهٔ حافظ اثر آنسلم فویرباخ" : "Hafez painted by Anselm Feuerbach"} loading="lazy" decoding="async" />
            <figcaption>
              {language === "fa" ? "«حافظ در کنار میخانه»، اثر آنسلم فویرباخ." : "\"Hafis vor der Schenke\" by Anselm Feuerbach."}{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Anselm_Feuerbach_Hafis_vor_der_Schenke_(cropped).jpg" target="_blank" rel="noreferrer">Public domain ↗</a>
            </figcaption>
          </figure>
        </div>
        <div className="hafez-ritual">
          <p className="hafez-instruction">{loadingCatalog ? text.loadingCatalog : catalogError ? text.catalogError : entry ? text.attribution : text.statusEmpty}</p>
          <button className={`hafez-book${opening ? " is-opening" : ""}`} type="button" onClick={() => reveal()} disabled={loadingCatalog || catalogError || loadingPoem || opening} aria-expanded={Boolean(entry)} aria-controls={entry ? "fal-content" : undefined}>
            <span className="hafez-book-cover"><strong>{text.book}</strong><span>{text.bookHint}</span></span>
          </button>
          {catalogError && <button className="hafez-retry" type="button" onClick={() => window.location.reload()}>{text.retry}</button>}
          {loadingPoem && <p className="hafez-loading" role="status">{text.loadingPoem}</p>}
          {poemError && <p className="hafez-error" role="alert">{text.poemError}</p>}
          {entry && (
            <section className="hafez-result" id="fal-content" aria-live="polite">
              <header className="hafez-result-heading">
                <p>{entry.fullTitle}</p>
                <a href={`https://ganjoor.net${entry.fullUrl}`} target="_blank" rel="noreferrer">{text.source} ↗</a>
              </header>
              <div className="hafez-open-spread" lang="fa" dir="rtl">
                {[couplets.slice(0, midpoint), couplets.slice(midpoint)].map((page, pageIndex) => (
                  <div className="hafez-page" key={pageIndex} aria-label={language === "fa" ? `صفحه ${pageIndex + 1}` : `Page ${pageIndex + 1}`}>
                    {page.map((couplet, coupletIndex) => (
                      <p className="hafez-couplet" key={`${pageIndex}-${coupletIndex}`}>
                        {couplet.map((line) => <span key={line}>{line}</span>)}
                      </p>
                    ))}
                    <span className="hafez-page-number" aria-hidden="true">{language === "fa" ? new Intl.NumberFormat("fa-IR").format(pageIndex + 1) : pageIndex + 1}</span>
                  </div>
                ))}
              </div>
              <div className="hafez-explanation">
                <h3>{text.explanation}</h3>
                <p lang={language === "fa" ? "fa" : "en"}>{explanation}</p>
              </div>
            </section>
          )}
          {entry && (
            <div className="hafez-actions">
              <button type="button" onClick={() => reveal()} disabled={loadingPoem}>{text.another}</button>
              <button type="button" className="button-secondary" onClick={saveImage}><Icon name="download" size={16} className="btn-icon" />{text.save}</button>
              <button type="button" className="button-secondary" onClick={copyText}><Icon name="copy" size={16} className="btn-icon" />{text.copy}</button>
            </div>
          )}
          <p className="hafez-status" role="status" aria-live="polite">{status}</p>
          <details className="hafez-catalog">
            <summary>{text.catalog}{catalog.length ? ` · ${language === "fa" ? new Intl.NumberFormat("fa-IR").format(catalog.length) : catalog.length}` : ""}</summary>
            {catalogError
              ? <p className="hafez-error">{text.catalogError}</p>
              : <>
                <label htmlFor="hafez-search">{text.search}</label>
                <input id="hafez-search" type="search" value={catalogSearch} onChange={(event) => setCatalogSearch(event.target.value)} />
                <label htmlFor="hafez-poem">{text.choose}</label>
                <select id="hafez-poem" size="8" value="" onChange={(event) => {
                  const selected = catalog.find((poem) => String(poem.id) === event.target.value);
                  if (selected) reveal(selected);
                }}>
                  <option value="" disabled>{text.choose}</option>
                  {visiblePoems.map((poem) => <option key={poem.id} value={poem.id}>{poem.sectionTitle} · {poem.title} — {poem.excerpt}</option>)}
                </select>
                {visiblePoems.length === 0 && <p>{text.noResults}</p>}
              </>}
          </details>
          <p className="hafez-attribution">{text.attribution} <a href="https://ganjoor.net/hafez/ghazal" target="_blank" rel="noreferrer">Ganjoor</a>.</p>
        </div>
      </section>
    </>
  );
}
