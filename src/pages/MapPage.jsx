import React, { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { sites } from "../../js/data/sites.js";
import PageHero from "../components/PageHero.jsx";

const localImages = import.meta.glob("../../img/*.jpg", {
  eager: true,
  import: "default",
  query: "?url"
});

const translations = {
  fa: {
    title: "نقشه میراث ایران", intro: "مکان‌های تاریخی را با فیلتر دوره و دسته‌بندی یا جست‌وجوی نام کاوش کن.",
    notice: "توضیحات کوتاه‌اند و برای انتشار نهایی نیازمند راستی‌آزمایی هستند.", verify: "نیازمند راستی‌آزمایی",
    search: "جست‌وجو در نام مکان‌ها", placeholder: "نام فارسی یا انگلیسی را بنویس…", era: "دوره تاریخی", category: "دسته‌بندی",
    allEras: "همه دوره‌ها", allCategories: "همه دسته‌ها", reset: "بازنشانی نمای نقشه", count: "مکان",
    list: "فهرست مکان‌ها", empty: "مکانی با این فیلترها پیدا نشد.", mapLabel: "نقشه تعاملی میراث ایران",
    mapError: "نقشه بارگذاری نشد. اتصال اینترنت و دسترسی به سرویس نقشه را بررسی کن.",
    details: "جزئیات مکان", description: "درباره مکان", gallery: "تصاویر مکان",
    photoCredit: "اعتبار تصویر",     sources: "منابع", zoom: "برو به مکان", close: "بستن جزئیات",
    loadMore: "بارگذاری مکان‌های تکمیلی از ویکی‌داده",     loadingMore: "در حال دریافت مکان‌ها از منابع عمومی…",
    loadedMore: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} مکان تکمیلی بارگذاری شد.`,
    partialMore: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} مکان بارگذاری شد؛ برخی دسته‌ها در دسترس نبودند.`,
    moreError: "دریافت مکان‌های تکمیلی ممکن نشد. داده‌های ویکی‌داده فعلاً در دسترس نیستند.",
    noPhotos: "برای این رکورد عکس دارای منبع در دسترس نیست.", unknownEra: "نامشخص",
    categories: { palace: "کاخ", tomb: "آرامگاه", city: "شهر / بافت تاریخی", monument: "یادمان" },
    eras: { achaemenid: "هخامنشی", elamite: "ایلامی", sasanian: "ساسانی", islamic: "دوره اسلامی", safavid: "صفوی", qajar: "قاجار", unknown: "نامشخص" }
  },
  en: {
    title: "Iran's Heritage Map", intro: "Explore historic places. Filter by era or category, or search for a place by name.",
    notice: "Short descriptions are flagged for verification before publication.", verify: "Needs verification",
    search: "Search site names", placeholder: "Enter a Persian or English name…", era: "Historical era", category: "Category",
    allEras: "All eras", allCategories: "All categories", reset: "Reset map view", count: "sites",
    list: "Places", empty: "No places match these filters.", mapLabel: "Interactive map of Iranian heritage",
    mapError: "The map could not load. Check your internet connection and access to the map service.",
    details: "Place details", description: "About this place", gallery: "Site photographs",
    photoCredit: "Photo credit",     sources: "Sources", zoom: "Zoom to site", close: "Close details",
    loadMore: "Load more places from Wikidata", loadingMore: "Loading public place data…",
    loadedMore: (count) => `${count} additional places loaded.`,
    partialMore: (count) => `${count} places loaded; some Wikidata categories were unavailable.`,
    moreError: "Additional locations could not be loaded. Wikidata is unavailable right now.",
    noPhotos: "No sourced photograph is available for this record.", unknownEra: "Unspecified",
    categories: { palace: "Palace", tomb: "Tomb", city: "City / historic fabric", monument: "Monument" },
    eras: { achaemenid: "Achaemenid", elamite: "Elamite", sasanian: "Sasanian", islamic: "Islamic era", safavid: "Safavid", qajar: "Qajar", unknown: "Unspecified" }
  }
};

const defaultView = { center: [32, 53], zoom: 5 };
const categoryColors = { palace: "#b9822d", tomb: "#3e6cb1", city: "#27847d", monument: "#644d8d" };
const sourceLabelsFa = {
  "UNESCO World Heritage Centre": "مرکز میراث جهانی یونسکو",
  "Encyclopaedia Iranica — Hafez": "دانشنامهٔ ایرانیکا — حافظ",
  "Encyclopaedia Iranica — Ferdowsi": "دانشنامهٔ ایرانیکا — فردوسی",
  Wikidata: "ویکی‌داده"
};
const wikidataTypes = ["Q839954", "Q9259", "Q684740", "Q33506", "Q16560"];

function wikidataQuery(typeId) {
  return `SELECT DISTINCT ?item ?itemLabel ?coord ?type WHERE {
    ?item wdt:P17 wd:Q794; wdt:P625 ?coord; wdt:P31 wd:${typeId}.
    BIND(wd:${typeId} AS ?type)
    SERVICE wikibase:label { bd:serviceParam wikibase:language "fa,en". }
  } LIMIT 100`;
}

export default function MapPage({ language }) {
  const text = translations[language];
  const isEnglish = language === "en";
  const mapElement = useRef(null);
  const mapRef = useRef(null);
  const markerLayer = useRef(null);
  const detailsRef = useRef(null);
  const [search, setSearch] = useState("");
  const [era, setEra] = useState("all");
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [mapError, setMapError] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [communityPlaces, setCommunityPlaces] = useState([]);
  const [communityState, setCommunityState] = useState("idle");
  const communityRequestStarted = useRef(false);
  const allSites = useMemo(() => [...sites, ...communityPlaces], [communityPlaces]);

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
  const photoUrl = (path) => localImages[`../../img/${path.split("/").pop()}`] || path;

  useEffect(() => {
    if (!mapElement.current) return undefined;
    let timer = 0;
    let tileErrors = 0;
    let firstTileLoaded = false;
    let map;
    try {
      map = L.map(mapElement.current, { scrollWheelZoom: true, zoomControl: true }).setView(defaultView.center, defaultView.zoom);
      mapRef.current = map;
      markerLayer.current = L.layerGroup().addTo(map);
      const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      });
      tileLayer.on("tileload", () => {
        firstTileLoaded = true;
        tileErrors = 0;
        window.clearTimeout(timer);
        setMapError(false);
        setMapReady(true);
      });
      tileLayer.on("tileerror", () => {
        tileErrors += 1;
        if (tileErrors >= 3) setMapError(true);
      });
      tileLayer.addTo(map);
      timer = window.setTimeout(() => {
        if (!firstTileLoaded) setMapError(true);
      }, 8000);
    } catch (error) {
      console.error("Could not initialize the heritage map.", error);
      setMapError(true);
    }

    return () => {
      window.clearTimeout(timer);
      if (map) map.remove();
      mapRef.current = null;
      markerLayer.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = markerLayer.current;
    if (!layer) return;
    layer.clearLayers();
    filteredSites.forEach((site, index) => {
      const label = site.name[language];
      const number = isEnglish ? String(index + 1) : new Intl.NumberFormat("fa-IR").format(index + 1);
      const icon = L.divIcon({
        className: `heritage-marker marker-${site.category}`,
        html: `<span aria-hidden="true"><b>${number}</b></span>`,
        iconSize: [34, 40],
        iconAnchor: [17, 36]
      });
      const marker = L.marker(site.coordinates, {
        icon, title: label, alt: label, keyboard: true, riseOnHover: true
      }).on("click", () => chooseSite(site.id));
      marker.addTo(layer);
    });
  }, [filteredSites, language, mapReady]);

  useEffect(() => {
    if (selectedId && !filteredSites.some((site) => site.id === selectedId)) setSelectedId(null);
  }, [filteredSites, selectedId]);

  function chooseSite(id) {
    setSelectedId(id);
    if (window.matchMedia("(max-width: 700px)").matches) {
      window.requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    }
  }

  function resetView() {
    setSearch("");
    setEra("all");
    setCategory("all");
    setSelectedId(null);
    if (mapRef.current) mapRef.current.setView(defaultView.center, defaultView.zoom);
  }

  async function loadCommunityPlaces() {
    if (communityRequestStarted.current || communityPlaces.length) return;
    communityRequestStarted.current = true;
    setCommunityState("loading");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 90000);
    try {
      const responses = [];
      for (const typeId of wikidataTypes) {
        try {
          const query = encodeURIComponent(wikidataQuery(typeId));
          const response = await fetch(`https://query.wikidata.org/sparql?query=${query}&format=json`, {
            headers: { Accept: "application/sparql-results+json" },
            signal: controller.signal
          });
          if (!response.ok) throw new Error(`Wikidata query for ${typeId} failed: ${response.status}`);
          const data = await response.json();
          if (!Array.isArray(data.results?.bindings)) throw new Error(`Wikidata returned no results for ${typeId}.`);
          responses.push({ status: "fulfilled", value: data.results.bindings });
        } catch (reason) {
          responses.push({ status: "rejected", reason });
        }
        if (controller.signal.aborted) break;
        if (typeId !== wikidataTypes[wikidataTypes.length - 1]) {
          await new Promise((resolve) => window.setTimeout(resolve, 900));
        }
      }
      const failedRequests = responses.filter((result) => result.status === "rejected");
      failedRequests.forEach((result) => console.warn("A Wikidata heritage category could not be loaded.", result.reason));
      const bindings = responses
        .filter((result) => result.status === "fulfilled")
        .flatMap((result) => result.value);
      if (bindings.length === 0) throw new Error("Wikidata returned no heritage-place records.");
      const curatedCoordinates = sites.map((site) => site.coordinates);
      const loaded = bindings.flatMap((binding) => {
        const entityUrl = binding.item?.value;
        const point = binding.coord?.value?.match(/^Point\(([-\d.]+)\s+([-\d.]+)\)$/);
        const label = binding.itemLabel?.value;
        if (!entityUrl || !point || !label) return [];
        const longitude = Number(point[1]);
        const latitude = Number(point[2]);
        if (latitude < 25 || latitude > 40.5 || longitude < 44 || longitude > 63.5) return [];
        if (curatedCoordinates.some(([lat, lon]) => Math.abs(lat - latitude) < .004 && Math.abs(lon - longitude) < .004)) return [];
        const qid = entityUrl.split("/").pop();
        const typeId = binding.type?.value?.split("/").pop();
        const category = typeId === "Q684740" ? "palace" : "monument";
        return [{
          id: `wikidata-${qid}`,
          name: { fa: label, en: label },
          coordinates: [latitude, longitude],
          era: "unknown",
          category,
          description: {
            fa: "این رکورد مکان از ویکی‌داده آمده و توضیح تحریریه‌ای برای آن افزوده نشده است. برای بررسی نام و جزئیات، صفحه منبع را ببینید.",
            en: "This place record comes from Wikidata and has no editorial description. Check its source page to verify the name and details."
          },
          images: [],
          sources: [{ label: "Wikidata", url: entityUrl }],
          needsVerification: true
        }];
      });
      const unique = [...new Map(loaded.map((place) => [place.id, place])).values()];
      setCommunityPlaces(unique);
      setCommunityState(unique.length ? failedRequests.length ? "partial" : "loaded" : "empty");
      communityRequestStarted.current = unique.length > 0;
    } catch (error) {
      console.warn("Could not load additional heritage locations from Wikidata.", error);
      setCommunityState("error");
      communityRequestStarted.current = false;
    } finally {
      window.clearTimeout(timeout);
    }
  }

  useEffect(() => {
    loadCommunityPlaces();
  }, []);

  function zoomToSite(site) {
    if (mapRef.current) mapRef.current.flyTo(site.coordinates, 10, { duration: .6 });
  }

  return (
    <>
      <PageHero language={language} pageId="map" title={text.title} description={text.intro} />
      <div className="map-page-container">
        <p className="map-sample-notice" role="note"><span>{text.notice}</span><strong>{text.verify}</strong></p>
        {mapError && <div className="map-error" role="alert">{text.mapError}</div>}
        <div className="map-layout">
          <section className="map-column" aria-label={text.mapLabel}>
            <div className="map-frame"><div id="heritage-map" ref={mapElement} role="application" aria-label={text.mapLabel} /></div>
          </section>
          <aside className="map-sidebar" aria-label={text.list}>
            <section id="site-detail" className="site-detail" ref={detailsRef} tabIndex={-1} aria-live="polite" aria-labelledby="detail-heading" hidden={!selectedSite}>
              {selectedSite && (
                <>
                  <div className="detail-heading-row">
                    <div>                    <p className="detail-eyebrow">{text.eras[selectedSite.era] || text.unknownEra} · {text.categories[selectedSite.category]}</p><h2 id="detail-heading">{selectedSite.name[language]}</h2></div>
                    <button className="detail-close" type="button" onClick={() => setSelectedId(null)} aria-label={text.close}>×</button>
                  </div>
                  <h3>{text.description}</h3>
                  <p className="site-description">{selectedSite.description[language]}</p>
                  <p className="verify-flag">{text.verify}</p>
                  {selectedSite.images.length
                    ? <section className="site-gallery" aria-label={text.gallery}>
                      <h3>{text.gallery}</h3>
                      <div className="site-gallery-grid">
                        {selectedSite.images.map((image) => (
                          <figure key={image.source}>
                            <img src={photoUrl(image.src)} alt={image.alt[language]} loading="lazy" />
                            <figcaption><span>{text.photoCredit}:</span> <a href={image.source} target="_blank" rel="noreferrer">{image.credit}</a></figcaption>
                          </figure>
                        ))}
                      </div>
                    </section>
                    : <p className="map-no-photos">{text.noPhotos}</p>}
                  <div className="site-sources"><strong>{text.sources}:</strong>{selectedSite.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{isEnglish ? source.label : sourceLabelsFa[source.label] || source.label}</a>)}</div>
                  <button className="zoom-site" type="button" onClick={() => zoomToSite(selectedSite)} disabled={!mapRef.current}>{text.zoom}</button>
                </>
              )}
            </section>
            <form className="map-filters" onSubmit={(event) => event.preventDefault()}>
              <label className="map-search-label" htmlFor="map-search">{text.search}</label>
              <input id="map-search" type="search" placeholder={text.placeholder} autoComplete="off" value={search} onChange={(event) => setSearch(event.target.value)} />
              <div className="map-filter-row"><label htmlFor="era-filter">{text.era}</label><select id="era-filter" value={era} onChange={(event) => setEra(event.target.value)}><option value="all">{text.allEras}</option>{Object.entries(text.eras).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></div>
              <div className="map-filter-row"><label htmlFor="category-filter">{text.category}</label><select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">{text.allCategories}</option>{Object.entries(text.categories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></div>
              <button className="map-reset map-load-community" type="button" onClick={loadCommunityPlaces} disabled={communityState === "loading" || communityPlaces.length > 0}>{communityState === "loading" ? text.loadingMore : text.loadMore}</button>
              {communityState === "loaded" && <p className="map-community-status" role="status">{text.loadedMore(communityPlaces.length)}</p>}
              {communityState === "partial" && <p className="map-community-error" role="alert">{text.partialMore(communityPlaces.length)}</p>}
              {communityState === "empty" && <p className="map-community-error" role="status">{text.moreError}</p>}
              {communityState === "error" && <p className="map-community-error" role="alert">{text.moreError}</p>}
              <button className="map-reset" type="button" onClick={resetView}>{text.reset}</button>
            </form>
            <div className="site-list-header"><h2>{text.list}</h2><output aria-live="polite">{isEnglish ? `${filteredSites.length} ${filteredSites.length === 1 ? "site" : "sites"}` : `${new Intl.NumberFormat("fa-IR").format(filteredSites.length)} ${text.count}`}</output></div>
            {filteredSites.length === 0
              ? <p className="site-empty">{text.empty}</p>
              : <ul className="site-list" aria-label={text.list}>{filteredSites.map((site, index) => (
                <li key={site.id}><button className={`site-list-item${selectedId === site.id ? " is-selected" : ""}`} type="button" onClick={() => chooseSite(site.id)} aria-pressed={selectedId === site.id}>
                  <span className={`site-index marker-${site.category}`} aria-hidden="true" style={{ backgroundColor: categoryColors[site.category] }}>{isEnglish ? index + 1 : new Intl.NumberFormat("fa-IR").format(index + 1)}</span>
                  <span className="site-list-copy"><strong>{site.name[language]}</strong><span>{text.eras[site.era]} · {text.categories[site.category]}</span></span>
                </button></li>
              ))}</ul>}
          </aside>
        </div>
      </div>
    </>
  );
}
