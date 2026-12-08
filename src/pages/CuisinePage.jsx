import React, { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import PageHero from "../components/PageHero.jsx";
import { recipes } from "../../js/data/recipes.js";
import { recipePhotos } from "../data/recipePhotos.js";
import "../../css/map.css";
import "../../css/cuisine.css";

const words = {
  fa: {
    title: "خوراک‌های ایران", intro: "دستورهای خانگی را بر پایهٔ منطقه، زمان و گونه کاوش کن؛ مقدارها را می‌توان با ذائقه تنظیم کرد.",
    search: "جست‌وجوی غذا", region: "منطقه", tag: "گونه", time: "حداکثر زمان", all: "همه", count: "دستور",
    noResults: "دستوری با این گزینه‌ها پیدا نشد.", map: "نقشهٔ منطقه‌ای خوراک", regionList: "فهرست منطقه‌ها",
    mapError: "نقشه در دسترس نیست؛ فهرست منطقه‌ها همچنان قابل استفاده است.",
    tags: { vegetarian: "گیاهی", dessert: "دسر", festive: "مناسبتی", main: "غذای اصلی", side: "پیش‌غذا", soup: "آش و سوپ" },
    minutes: "دقیقه", prep: "آماده‌سازی", cook: "پخت", recipe: "دیدن دستور",
    verification: "مقدارها تقریبی‌اند و می‌توانند با ذائقه و شمار افراد تنظیم شوند."
  },
  en: {
    title: "Iranian Cuisine", intro: "Explore home-style recipes by region, time, and type; quantities can be adjusted to taste.",
    search: "Search dishes", region: "Region", tag: "Type", time: "Maximum time", all: "All", count: "recipes",
    noResults: "No recipes match these filters.", map: "Regional food map", regionList: "Regions",
    mapError: "The map is unavailable; the region list remains usable.",
    tags: { vegetarian: "Vegetarian", dessert: "Dessert", festive: "Festive", main: "Main", side: "Side", soup: "Soup" },
    minutes: "min", prep: "Prep", cook: "Cook", recipe: "View recipe",
    verification: "Quantities are approximate and can be adjusted to taste and serving size."
  }
};

function RecipeMap({ language, activeRegion, setActiveRegion }) {
  const mapRef = useRef(null);
  const elementRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const regions = useMemo(() => [...new Map(recipes.map((recipe) => [
    recipe.region.id,
    { ...recipe.region, coordinates: recipe.coordinates }
  ])).values()], []);

  useEffect(() => {
    if (!elementRef.current) return undefined;
    let map;
    let timer = 0;
    let firstTileLoaded = false;
    let tileErrors = 0;
    try {
      map = L.map(elementRef.current, { scrollWheelZoom: true, zoomControl: true }).setView([33, 53], 5);
      const tiles = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      });
      tiles.on("tileload", () => {
        firstTileLoaded = true;
        tileErrors = 0;
        window.clearTimeout(timer);
        setFailed(false);
      });
      tiles.on("tileerror", () => {
        tileErrors += 1;
        if (tileErrors >= 3) setFailed(true);
      });
      tiles.addTo(map);
      regions.forEach((region) => {
        const marker = L.circleMarker(region.coordinates, {
          radius: 8, color: "#fffefa", weight: 2, fillColor: "#267d79", fillOpacity: 1
        }).addTo(map);
        marker.bindTooltip(region[language]);
        marker.on("click", () => setActiveRegion((current) => current === region.id ? "all" : region.id));
      });
      mapRef.current = map;
      window.setTimeout(() => map.invalidateSize(), 0);
      timer = window.setTimeout(() => {
        if (!firstTileLoaded) setFailed(true);
      }, 8000);
    } catch (error) {
      console.error("Could not initialize the cuisine map.", error);
      setFailed(true);
    }
    return () => {
      window.clearTimeout(timer);
      map?.remove();
      mapRef.current = null;
    };
  }, [language, regions, setActiveRegion]);

  return (
    <section className="cuisine-map-panel" aria-labelledby="cuisine-map-title">
      <h2 id="cuisine-map-title">{words[language].map}</h2>
      {failed && <p className="cuisine-map-error" role="status">{words[language].mapError}</p>}
      <div className="cuisine-map" ref={elementRef} role="application" aria-label={words[language].map} />
      <ul className="cuisine-region-list" aria-label={words[language].regionList}>
        {regions.map((region) => (
          <li key={region.id}>
            <button type="button" aria-pressed={activeRegion === region.id} onClick={() => setActiveRegion((current) => current === region.id ? "all" : region.id)}>
              {region[language]} <span>{recipes.filter((recipe) => recipe.region.id === region.id).length}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CuisinePage({ language }) {
  const text = words[language];
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");
  const [tag, setTag] = useState("all");
  const [maxTime, setMaxTime] = useState("all");
  const regions = [...new Map(recipes.map((recipe) => [recipe.region.id, recipe.region])).values()];
  const filtered = recipes.filter((recipe) => {
    const query = search.trim().toLocaleLowerCase(language);
    const matchesText = !query || `${recipe.name.fa} ${recipe.name.en} ${recipe.region.fa} ${recipe.region.en}`.toLocaleLowerCase(language).includes(query);
    return matchesText
      && (region === "all" || recipe.region.id === region)
      && (tag === "all" || recipe.tags.includes(tag))
      && (maxTime === "all" || recipe.prepMinutes + recipe.cookMinutes <= Number(maxTime));
  });

  return (
    <>
      <PageHero language={language} pageId="cuisine" title={text.title} description={text.intro} />
      <div className="cuisine-main">
        <p className="cuisine-verification" role="note">{text.verification}</p>
        <RecipeMap language={language} activeRegion={region} setActiveRegion={setRegion} />
        <form className="cuisine-filters" onSubmit={(event) => event.preventDefault()}>
          <label>{text.search}<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
          <label>{text.region}<select value={region} onChange={(event) => setRegion(event.target.value)}><option value="all">{text.all}</option>{regions.map((item) => <option key={item.id} value={item.id}>{item[language]}</option>)}</select></label>
          <label>{text.tag}<select value={tag} onChange={(event) => setTag(event.target.value)}><option value="all">{text.all}</option>{Object.entries(text.tags).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
          <label>{text.time}<select value={maxTime} onChange={(event) => setMaxTime(event.target.value)}><option value="all">{text.all}</option><option value="60">60 {text.minutes}</option><option value="120">120 {text.minutes}</option><option value="240">240 {text.minutes}</option></select></label>
        </form>
        <div className="cuisine-results-heading"><h2>{language === "fa" ? "دستورها" : "Recipes"}</h2><output aria-live="polite">{filtered.length} {text.count}</output></div>
        {filtered.length ? <div className="recipe-card-grid">
          {filtered.map((recipe) => {
            const photo = recipePhotos[recipe.id];
            return (
              <article className="recipe-card" key={recipe.id}>
                {photo && (
                  <figure className="recipe-card-art">
                    <img src={photo.src} alt={photo.alt[language]} loading="lazy" decoding="async" />
                  </figure>
                )}
                <div className="recipe-card-copy">
                  <p className="section-kicker">{recipe.region[language]}</p>
                  <h3>{recipe.name[language]}</h3>
                  <p>{recipe.historyNote[language]}</p>
                  <div className="recipe-tags">{recipe.tags.map((item) => <span key={item}>{text.tags[item]}</span>)}</div>
                  <p className="recipe-time">{text.prep}: {recipe.prepMinutes} · {text.cook}: {recipe.cookMinutes} {text.minutes}</p>
                  {photo && <p className="recipe-photo-credit"><a href={photo.source} target="_blank" rel="noreferrer">{photo.credit} · {photo.license} ↗</a></p>}
                  <a href={`./recipe.html?id=${encodeURIComponent(recipe.id)}`}>{text.recipe} ↗</a>
                </div>
              </article>
            );
          })}
        </div> : <p className="cuisine-empty" role="status">{text.noResults}</p>}
      </div>
    </>
  );
}
