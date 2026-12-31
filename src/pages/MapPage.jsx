/**
 * Interactive map of Iran: bundled Natural Earth boundaries, sourced place records, filters, and an accessible list fallback. Leaflet loads only on this route.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../../css/map.css";
import { sites } from "../../js/data/sites.js";
import mapPlaces from "../../js/data/map-places.json";
import PageHero from "../components/PageHero.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { eraHref } from "../data/eras.js";
import { getImageDimensions } from "../data/imageDimensions.js";
import { attachBasemap } from "../data/mapBasemap.js";

const localImages = import.meta.glob("../../img/**/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

const translations = {
  fa: {
    title: "نقشه میراث ایران", intro: "مکان‌های تاریخی را با فیلتر دوره و دسته‌بندی یا جست‌وجوی نام کاوش کن.",
    notice: "توضیحات و مختصات از منابع پیوندشده گرفته شده‌اند؛ برای جزئیات کامل منبع را باز کنید.",
    search: "جست‌وجو در نام مکان‌ها", placeholder: "نام فارسی یا انگلیسی را بنویس…", era: "دوره تاریخی", category: "دسته‌بندی",
    allEras: "همه دوره‌ها", allCategories: "همه دسته‌ها", reset: "بازنشانی نمای نقشه", count: "مکان",
    list: "فهرست مکان‌ها", empty: "مکانی با این فیلترها پیدا نشد.", mapLabel: "نقشه تعاملی میراث ایران",
    details: "جزئیات مکان", description: "درباره مکان", gallery: "تصاویر مکان",
    photoCredit: "اعتبار تصویر",     sources: "منابع", zoom: "برو به مکان", close: "بستن جزئیات",
    popupOpen: "جزئیات کامل", eraPage: "صفحهٔ این دوره", moreEra: "همهٔ مکان‌های این دوره",
    relatedTitle: "بیشتر در تاریخ و میراث",
    legendTitle: "رنگ نشانگرها نوع مکان را نشان می‌دهد", legendNote: "شمارهٔ هر نشانگر با شمارهٔ همان مکان در فهرست یکی است.",
    noPhotos: "برای این رکورد عکس دارای منبع در دسترس نیست.", unknownEra: "نامشخص",
    categories: { palace: "کاخ", tomb: "آرامگاه", city: "شهر / بافت تاریخی", monument: "یادمان" },
    eras: { achaemenid: "هخامنشی", elamite: "ایلامی", sasanian: "ساسانی", islamic: "دوره اسلامی", safavid: "صفوی", qajar: "قاجار", unknown: "نامشخص" }
  },
  en: {
    title: "Iran's Heritage Map", intro: "Explore historic places. Filter by era or category, or search for a place by name.",
    notice: "Descriptions and coordinates come from the linked sources; open them for the full record.",
    search: "Search site names", placeholder: "Enter a Persian or English name…", era: "Historical era", category: "Category",
    allEras: "All eras", allCategories: "All categories", reset: "Reset map view", count: "sites",
    list: "Places", empty: "No places match these filters.", mapLabel: "Interactive map of Iranian heritage",
    details: "Place details", description: "About this place", gallery: "Site photographs",
    photoCredit: "Photo credit",     sources: "Sources", zoom: "Zoom to site", close: "Close details",
    popupOpen: "Open full details", eraPage: "Era page", moreEra: "All sites from this era",
    relatedTitle: "More in history and heritage",
    legendTitle: "Marker colours show the type of place", legendNote: "Each number matches the same place in the list.",
    noPhotos: "No sourced photograph is available for this record.", unknownEra: "Unspecified",
    categories: { palace: "Palace", tomb: "Tomb", city: "City / historic fabric", monument: "Monument" },
    eras: { achaemenid: "Achaemenid", elamite: "Elamite", sasanian: "Sasanian", islamic: "Islamic era", safavid: "Safavid", qajar: "Qajar", unknown: "Unspecified" }
  }
};

const defaultView = { center: [32, 53], zoom: 5 };
const categoryColors = { palace: "#a06b1f", tomb: "#3e6cb1", city: "#23756f", monument: "#644d8d" };
const sourceLabelsFa = {
  "UNESCO World Heritage Centre": "مرکز میراث جهانی یونسکو",
  "Encyclopaedia Iranica — Hafez": "دانشنامهٔ ایرانیکا — حافظ",
  "Encyclopaedia Iranica — Ferdowsi": "دانشنامهٔ ایرانیکا — فردوسی",
  Wikidata: "ویکی‌داده"
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function summarize(text, limit = 130) {
  const clean = String(text ?? "").trim();
  return clean.length > limit ? `${clean.slice(0, limit).trimEnd()}…` : clean;
}

export default function MapPage({ language }) {
  const text = translations[language];
  const isEnglish = language === "en";
  const mapElement = useRef(null);
  const mapRef = useRef(null);
  const markerLayer = useRef(null);
  const markersById = useRef(new Map());
  const detailsRef = useRef(null);
  const deepLinkHandled = useRef(false);
  const [search, setSearch] = useState("");
  const [era, setEra] = useState("all");
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  // Two sources meet here: curated heritage records (with bilingual copy) and
  // generated place records. Both carry coordinates, so one list can drive the
  // markers, the accessible list, and the deep links.
  const allSites = useMemo(() => [...sites, ...mapPlaces], []);

  // Filters are additive; a site must match the era, the category, and the
  // name search. Filtering never mutates the source records.
  const filteredSites = useMemo(() => {
    const query = search.trim().toLocaleLowerCase(language);
    return allSites.filter((site) => {
      const byEra = era === "all" || site.era === era;
      const byCategory = category === "all" || site.category === category;
      const byName = !query || `${site.name.fa} ${site.name.en}`.toLocaleLowerCase(language).includes(query);
      return byEra && byCategory && byName;
    });
  }, [allSites, category, era, language, search]);
  const selectedSite = allSites.find((site) => site.id === selectedId && filteredSites.some((visible) => visible.id === site.id));
  const photoUrl = (path) => localImages[`../../img/${String(path).replace(/^\.\.\/img\//, "")}`] || path;

  // Create Leaflet once per language. The map is wrapped in try/catch because a
  // blocked script or a missing container must leave the accessible list usable
  // instead of taking down the page.
  useEffect(() => {
    if (!mapElement.current) return undefined;
    let map;
    let basemap;
    try {
      map = L.map(mapElement.current, {
        scrollWheelZoom: true,
        zoomControl: true,
        minZoom: 4,
        maxZoom: 9
      }).setView(defaultView.center, defaultView.zoom);
      mapRef.current = map;
      basemap = attachBasemap(L, map, { language });
      markerLayer.current = L.layerGroup().addTo(map);
      function onPopupOpen(event) {
        const link = event.popup.getElement()?.querySelector("[data-site-detail]");
        if (!link) return;
        link.onclick = (clickEvent) => {
          clickEvent.preventDefault();
          chooseSite(link.getAttribute("data-site-detail"), true);
        };
      }
      map.on("popupopen", onPopupOpen);
      setMapReady(true);
      window.setTimeout(() => map.invalidateSize(), 0);
    } catch (error) {
      console.error("Could not initialize the heritage map.", error);
    }

    return () => {
      basemap?.dispose();
      if (map) map.remove();
      mapRef.current = null;
      markerLayer.current = null;
      markersById.current.clear();
    };
  }, [language]);

  useEffect(() => {
    const layer = markerLayer.current;
    if (!layer) return;
    layer.clearLayers();
    markersById.current.clear();
    filteredSites.forEach((site, index) => {
      const label = site.name[language];
      const markerColor = site.markerColor || categoryColors[site.category];
      const number = isEnglish ? String(index + 1) : new Intl.NumberFormat("fa-IR").format(index + 1);
      const icon = L.divIcon({
        className: `heritage-marker marker-${site.category}`,
        html: `<span aria-hidden="true" style="--marker-color:${markerColor}"><b>${number}</b></span>`,
        iconSize: [34, 40],
        iconAnchor: [17, 36]
      });
      const meta = `${text.eras[site.era] || text.unknownEra} · ${text.categories[site.category]}`;
      const arrow = isEnglish ? "→" : "←";
      const popup = `<div class="map-popup" dir="${isEnglish ? "ltr" : "rtl"}">
        <strong>${escapeHtml(label)}</strong>
        <span>${escapeHtml(meta)}</span>
        <p>${escapeHtml(summarize(site.description[language]))}</p>
        <a href="#site-detail" data-site-detail="${escapeHtml(site.id)}">${escapeHtml(text.popupOpen)} ${arrow}</a>
      </div>`;
      const marker = L.marker(site.coordinates, {
        icon, title: label, alt: label, keyboard: true, riseOnHover: true
      })
        .bindPopup(popup, { className: "map-site-popup", maxWidth: 280, minWidth: 215, autoPanPadding: [26, 26] })
        .on("click", () => chooseSite(site.id));
      marker.addTo(layer);
      markersById.current.set(site.id, marker);
    });
  }, [filteredSites, language, mapReady, text]);

  useEffect(() => {
    if (selectedId && !filteredSites.some((site) => site.id === selectedId)) {
      setSelectedId(null);
      syncSiteUrl(null);
    }
  }, [filteredSites, selectedId]);

  useEffect(() => {
    if (!mapReady || deepLinkHandled.current) return;
    deepLinkHandled.current = true;
    const requested = new URLSearchParams(window.location.search).get("site");
    if (!requested) return;
    const site = allSites.find((item) => item.id === requested);
    if (!site) return;
    setSearch("");
    setEra("all");
    setCategory("all");
    setSelectedId(site.id);
    mapRef.current?.setView(site.coordinates, 8);
    window.setTimeout(() => {
      const marker = markersById.current.get(site.id);
      if (marker) {
        marker.openPopup();
        mapRef.current?.panTo(site.coordinates);
      }
    }, 60);
  }, [allSites, mapReady]);

  function syncSiteUrl(id) {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("site", id);
    else url.searchParams.delete("site");
    window.history.replaceState({}, "", url);
  }

  function chooseSite(id, focusDetails = false) {
    setSelectedId(id);
    syncSiteUrl(id);
    const marker = markersById.current.get(id);
    if (marker && !marker.isPopupOpen()) marker.openPopup();
    if (focusDetails) {
      window.requestAnimationFrame(() => {
        detailsRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
        detailsRef.current?.focus({ preventScroll: true });
      });
    }
  }

  function resetView() {
    setSearch("");
    setEra("all");
    setCategory("all");
    setSelectedId(null);
    syncSiteUrl(null);
    mapRef.current?.closePopup();
    if (mapRef.current) mapRef.current.setView(defaultView.center, defaultView.zoom);
  }

  function zoomToSite(site) {
    if (mapRef.current) mapRef.current.flyTo(site.coordinates, 10, { duration: .6 });
  }

  return (
    <>
      <PageHero language={language} pageId="map" title={text.title} description={text.intro} />
      <div className="map-page-container">
        <p className="map-data-notice" role="note"><span>{text.notice}</span></p>
        <div className="map-layout">
          <section className="map-column" aria-label={text.mapLabel}>
            <div className="map-frame"><div id="heritage-map" ref={mapElement} role="application" aria-label={text.mapLabel} /></div>
            <div className="map-legend">
              <p className="map-legend-title">{text.legendTitle}</p>
              <ul>
                {Object.entries(text.categories).map(([id, label]) => (
                  <li key={id}><span className={`map-legend-swatch marker-${id}`} style={{ backgroundColor: categoryColors[id] }} aria-hidden="true" />{label}</li>
                ))}
              </ul>
              <p className="map-legend-note">{text.legendNote}</p>
            </div>
            <section id="site-detail" className="site-detail" ref={detailsRef} tabIndex={-1} aria-live="polite" aria-labelledby="detail-heading" hidden={!selectedSite}>
              {selectedSite && (
                <>
                  <div className="detail-heading-row">
                    <div>                    <p className="detail-eyebrow">{text.eras[selectedSite.era] || text.unknownEra} · {text.categories[selectedSite.category]}</p><h2 id="detail-heading">{selectedSite.name[language]}</h2></div>
                    <button className="detail-close" type="button" onClick={() => { setSelectedId(null); syncSiteUrl(null); }} aria-label={text.close}>×</button>
                  </div>
                  <h3>{text.description}</h3>
                  <p className="site-description">{selectedSite.description[language]}</p>
                  {selectedSite.images.length
                    ? <section className="site-gallery" aria-label={text.gallery}>
                      <h3>{text.gallery}</h3>
                      <div className="site-gallery-grid">
                        {selectedSite.images.map((image) => (
                          <figure key={image.source}>
                            <img {...getImageDimensions(image.src)} src={photoUrl(image.src)} alt={image.alt[language]} loading="lazy" decoding="async" />
                            <figcaption><span>{text.photoCredit}:</span> <a href={image.source} target="_blank" rel="noreferrer">{image.credit}</a></figcaption>
                          </figure>
                        ))}
                      </div>
                    </section>
                    : <p className="map-no-photos">{text.noPhotos}</p>}
                  <div className="site-sources"><strong>{text.sources}:</strong>{selectedSite.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{isEnglish ? source.label : sourceLabelsFa[source.label] || source.label}</a>)}</div>
                  <div className="site-detail-links">
                    <a href={eraHref(selectedSite.era, "map")}>{text.eraPage} ↗</a>
                    <button type="button" onClick={() => { setEra(selectedSite.era); setCategory("all"); setSearch(""); }}>{text.moreEra}</button>
                  </div>
                  <button className="zoom-site" type="button" onClick={() => zoomToSite(selectedSite)} disabled={!mapRef.current}>{text.zoom}</button>
                </>
              )}
            </section>
          </section>
          <aside className="map-sidebar" aria-label={text.list}>
            <form className="map-filters" onSubmit={(event) => event.preventDefault()}>
              <label className="map-search-label" htmlFor="map-search">{text.search}</label>
              <input id="map-search" type="search" placeholder={text.placeholder} autoComplete="off" value={search} onChange={(event) => setSearch(event.target.value)} />
              <div className="map-filter-row"><label htmlFor="era-filter">{text.era}</label><select id="era-filter" value={era} onChange={(event) => setEra(event.target.value)}><option value="all">{text.allEras}</option>{Object.entries(text.eras).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></div>
              <div className="map-filter-row"><label htmlFor="category-filter">{text.category}</label><select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">{text.allCategories}</option>{Object.entries(text.categories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></div>
              <button className="map-reset" type="button" onClick={resetView}>{text.reset}</button>
            </form>
            <div className="site-list-header"><h2>{text.list}</h2><output aria-live="polite">{isEnglish ? `${filteredSites.length} ${filteredSites.length === 1 ? "site" : "sites"}` : `${new Intl.NumberFormat("fa-IR").format(filteredSites.length)} ${text.count}`}</output></div>
            {filteredSites.length === 0
              ? <p className="site-empty">{text.empty}</p>
              : <ul className="site-list" aria-label={text.list}>{filteredSites.map((site, index) => (
                <li key={site.id}><button className={`site-list-item${selectedId === site.id ? " is-selected" : ""}`} type="button" onClick={() => chooseSite(site.id, true)} aria-pressed={selectedId === site.id}>
                  <span className={`site-index marker-${site.category}`} aria-hidden="true" style={{ backgroundColor: site.markerColor || categoryColors[site.category] }}>{isEnglish ? index + 1 : new Intl.NumberFormat("fa-IR").format(index + 1)}</span>
                  <span className="site-list-copy"><strong>{site.name[language]}</strong><span>{text.eras[site.era]} · {text.categories[site.category]}</span></span>
                </button></li>
              ))}</ul>}
          </aside>
        </div>
        <section className="map-related" aria-labelledby="map-related-title">
          <h2 id="map-related-title">{text.relatedTitle}</h2>
          <RelatedLinks language={language} pageId="map" ids={["today", "architecture", "shahnameh", "cuisine"]} />
        </section>
      </div>
    </>
  );
}
