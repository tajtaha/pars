/* Interactive heritage map: Leaflet rendering and accessible list controls. */
(() => {
  const app = document.getElementById("map-app");
  const sites = window.parsSites || [];
  const translations = {
    fa: {
      home: "خانه", title: "نقشه میراث ایران", intro: "یازده مکان تاریخی را کاوش کن؛ با فیلتر دوره و دسته‌بندی یا جست‌وجوی نام.", sample: "توضیحات کوتاه‌اند و برای انتشار نهایی نیازمند راستی‌آزمایی هستند.",
      search: "جست‌وجو در نام مکان‌ها", searchPlaceholder: "نام فارسی یا انگلیسی را بنویس…", era: "دوره تاریخی", category: "دسته‌بندی",
      allEras: "همه دوره‌ها", allCategories: "همه دسته‌ها", reset: "بازنشانی نمای نقشه", count: "مکان", listTitle: "فهرست مکان‌ها",
      empty: "مکانی با این فیلترها پیدا نشد.", mapLabel: "نقشه تعاملی میراث ایران", mapError: "نقشه بارگذاری نشد. اتصال اینترنت و دسترسی به سرویس نقشه را بررسی کن.",
      details: "جزئیات مکان", choose: "برای دیدن جزئیات، یک مکان را از نقشه یا فهرست انتخاب کن.",
      description: "درباره مکان", gallery: "مقایسه دو تصویر واقعی از مکان", viewOne: "نمای اول", viewTwo: "نمای دوم",
      slider: "نمایش بخشی از تصویر اول", photoCredit: "اعتبار تصویر", sources: "منابع", zoom: "برو به مکان", close: "بستن جزئیات",
      verify: "نیازمند راستی‌آزمایی", categories: { palace: "کاخ", tomb: "آرامگاه", city: "شهر / بافت تاریخی", monument: "یادمان" },
      eras: { achaemenid: "هخامنشی", elamite: "ایلامی", sasanian: "ساسانی", islamic: "دوره اسلامی", safavid: "صفوی", qajar: "قاجار" }
    },
    en: {
      home: "Home", title: "Iran's Heritage Map", intro: "Explore eleven historic places. Filter by era or category, or search for a place by name.", sample: "Short descriptions are flagged for verification before publication.",
      search: "Search site names", searchPlaceholder: "Enter a Persian or English name…", era: "Historical era", category: "Category",
      allEras: "All eras", allCategories: "All categories", reset: "Reset map view", count: "sites", listTitle: "Places",
      empty: "No places match these filters.", mapLabel: "Interactive map of Iranian heritage", mapError: "The map could not load. Check your internet connection and access to the map service.",
      details: "Place details", choose: "Select a place on the map or in the list to see its details.",
      description: "About this place", gallery: "Compare two site photographs", viewOne: "View one", viewTwo: "View two",
      slider: "Reveal the first site photograph", photoCredit: "Photo credit", sources: "Sources", zoom: "Zoom to site", close: "Close details",
      verify: "Needs verification", categories: { palace: "Palace", tomb: "Tomb", city: "City / historic fabric", monument: "Monument" },
      eras: { achaemenid: "Achaemenid", elamite: "Elamite", sasanian: "Sasanian", islamic: "Islamic era", safavid: "Safavid", qajar: "Qajar" }
    }
  };
  const state = { language: document.body.lang === "en" ? "en" : "fa", era: "all", category: "all", search: "", selectedId: null };
  const defaultView = { center: [32, 53], zoom: 5 };
  let map = null;
  let markerLayer = null;
  let tileLayer = null;
  let controlsBound = false;
  let tileErrorCount = 0;
  let firstTileLoaded = false;
  let tileTimeout = 0;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function renderShell() {
    const text = translations[state.language];
    app.innerHTML = `
      <section class="page-hero map-page-hero">
        <div class="page-hero-inner">
          <nav class="breadcrumbs" aria-label="${state.language === "fa" ? "مسیر صفحه" : "Breadcrumb"}">
            <a href="../index.html">${text.home}</a><span aria-hidden="true">/</span><span aria-current="page">${text.title}</span>
          </nav>
          <h1>${text.title}</h1>
          <p>${text.intro}</p>
        </div>
      </section>
      <div class="map-page-container">
        <p class="map-sample-notice" role="note">${text.sample} <span>${text.verify}</span></p>
        <div class="map-error" id="map-error" role="alert" hidden>${text.mapError}</div>
        <div class="map-layout">
          <section class="map-column" aria-label="${text.mapLabel}">
            <div class="map-frame">
              <div id="heritage-map" role="application" aria-label="${text.mapLabel}"></div>
            </div>
          </section>
          <aside class="map-sidebar" aria-label="${text.listTitle}">
            <section id="site-detail" class="site-detail" tabindex="-1" aria-live="polite" aria-labelledby="detail-heading" hidden></section>
            <form class="map-filters" id="map-filters">
              <label class="map-search-label" for="map-search">${text.search}</label>
              <input id="map-search" type="search" placeholder="${text.searchPlaceholder}" autocomplete="off">
              <div class="map-filter-row">
                <label for="era-filter">${text.era}</label>
                <select id="era-filter"></select>
              </div>
              <div class="map-filter-row">
                <label for="category-filter">${text.category}</label>
                <select id="category-filter"></select>
              </div>
              <button class="map-reset" type="button" id="reset-map">${text.reset}</button>
            </form>
            <div class="site-list-header">
              <h2>${text.listTitle}</h2>
              <output id="result-count" aria-live="polite"></output>
            </div>
            <p class="site-empty" id="site-empty" hidden>${text.empty}</p>
            <ul class="site-list" id="site-list" aria-label="${text.listTitle}"></ul>
          </aside>
        </div>
      </div>`;
  }

  function renderFilterOptions() {
    const text = translations[state.language];
    const eraSelect = document.getElementById("era-filter");
    const categorySelect = document.getElementById("category-filter");
    eraSelect.innerHTML = `<option value="all">${text.allEras}</option>${Object.entries(text.eras).map(([id, label]) => `<option value="${id}">${label}</option>`).join("")}`;
    categorySelect.innerHTML = `<option value="all">${text.allCategories}</option>${Object.entries(text.categories).map(([id, label]) => `<option value="${id}">${label}</option>`).join("")}`;
    eraSelect.value = state.era;
    categorySelect.value = state.category;
    document.getElementById("map-search").value = state.search;
    document.getElementById("map-search").setAttribute("aria-label", text.search);
  }

  function visibleSites() {
    const query = state.search.trim().toLocaleLowerCase(state.language);
    return sites.filter((site) => {
      const matchesEra = state.era === "all" || site.era === state.era;
      const matchesCategory = state.category === "all" || site.category === state.category;
      const matchesSearch = !query || `${site.name.fa} ${site.name.en}`.toLocaleLowerCase(state.language).includes(query);
      return matchesEra && matchesCategory && matchesSearch;
    });
  }

  function renderList(filtered) {
    const text = translations[state.language];
    const count = document.getElementById("result-count");
    count.textContent = state.language === "fa"
      ? `${new Intl.NumberFormat("fa-IR").format(filtered.length)} ${text.count}`
      : `${filtered.length} ${filtered.length === 1 ? "site" : text.count}`;
    const list = document.getElementById("site-list");
    document.getElementById("site-empty").hidden = filtered.length !== 0;
    list.innerHTML = filtered.map((site, index) => `
      <li>
        <button class="site-list-item${state.selectedId === site.id ? " is-selected" : ""}" type="button" data-site-id="${site.id}" aria-pressed="${state.selectedId === site.id}">
          <span class="site-index marker-${site.category}" aria-hidden="true">${state.language === "fa" ? new Intl.NumberFormat("fa-IR").format(index + 1) : index + 1}</span>
          <span class="site-list-copy"><strong>${escapeHtml(site.name[state.language])}</strong><span>${text.eras[site.era]} · ${text.categories[site.category]}</span></span>
        </button>
      </li>`).join("");
  }

  function renderDetails() {
    const panel = document.getElementById("site-detail");
    const site = sites.find((item) => item.id === state.selectedId);
    if (!site) {
      panel.hidden = true;
      panel.innerHTML = "";
      return;
    }
    const text = translations[state.language];
    panel.hidden = false;
    panel.innerHTML = `
      <div class="detail-heading-row">
        <div><p class="detail-eyebrow">${text.eras[site.era]} · ${text.categories[site.category]}</p><h2 id="detail-heading">${escapeHtml(site.name[state.language])}</h2></div>
        <button class="detail-close" type="button" data-close-detail aria-label="${text.close}">×</button>
      </div>
      <h3>${text.description}</h3>
      <p class="site-description">${escapeHtml(site.description[state.language])}</p>
      <p class="verify-flag">${text.verify}</p>
      <fieldset class="site-comparison">
        <legend>${text.gallery}</legend>
        <div class="compare-frame" style="--split: 50%">
          ${site.images.length > 1 ? `<img class="compare-after" src="${escapeHtml(site.images[1].src)}" alt="${escapeHtml(site.images[1].alt[state.language])}" loading="lazy">` : ""}
          <img class="compare-before" src="${escapeHtml(site.images[0].src)}" alt="${escapeHtml(site.images[0].alt[state.language])}" loading="lazy">
        </div>
        ${site.images.length > 1 ? `<div class="compare-controls"><span>${text.viewOne}</span><input class="compare-slider" type="range" min="0" max="100" value="50" aria-label="${text.slider}"><span>${text.viewTwo}</span></div>` : ""}
      </fieldset>
      <div class="site-photo-credits"><strong>${text.photoCredit}:</strong>${site.images.map((image) => `<a href="${escapeHtml(image.source)}" target="_blank" rel="noreferrer">${escapeHtml(image.credit)}</a>`).join("")}</div>
      <div class="site-sources"><strong>${text.sources}:</strong> ${site.sources.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>`).join("، ")}</div>
      <button class="zoom-site" type="button" data-zoom-site="${site.id}"${map ? "" : " disabled"}>${text.zoom}</button>`;
    const slider = panel.querySelector(".compare-slider");
    if (slider) slider.addEventListener("input", () => panel.querySelector(".compare-frame").style.setProperty("--split", `${slider.value}%`));
  }

  function updateMapAndList() {
    const filtered = visibleSites();
    renderList(filtered);
    renderDetails();
    if (!map || !markerLayer) return;
    markerLayer.clearLayers();
    filtered.forEach((site, index) => {
      const name = site.name[state.language];
      const icon = L.divIcon({
        className: `heritage-marker marker-${site.category}`,
        html: `<span aria-hidden="true"><b>${state.language === "fa" ? new Intl.NumberFormat("fa-IR").format(index + 1) : index + 1}</b></span>`,
        iconSize: [34, 40],
        iconAnchor: [17, 36]
      });
      const marker = L.marker(site.coordinates, {
        icon, title: name, alt: name, keyboard: true, riseOnHover: true
      });
      marker.on("click", () => selectSite(site.id));
      marker.addTo(markerLayer);
    });
    if (state.selectedId && !filtered.some((site) => site.id === state.selectedId)) {
      state.selectedId = null;
      renderDetails();
    }
  }

  function selectSite(id) {
    state.selectedId = id;
    updateMapAndList();
    const panel = document.getElementById("site-detail");
    if (!panel.hidden) {
      panel.focus({ preventScroll: true });
      if (window.matchMedia("(max-width: 760px)").matches) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function setMapError(message) {
    const error = document.getElementById("map-error");
    if (error) {
      error.textContent = message || translations[state.language].mapError;
      error.hidden = false;
    }
    const resetButton = document.getElementById("reset-map");
    if (resetButton && !map) resetButton.disabled = true;
  }

  function initMap(view = defaultView) {
    if (!window.L || !document.getElementById("heritage-map")) {
      setMapError(translations[state.language].mapError);
      return;
    }
    try {
      map = L.map("heritage-map", { scrollWheelZoom: true, zoomControl: true }).setView(view.center, view.zoom);
      markerLayer = L.layerGroup().addTo(map);
      tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
      });
      tileLayer.on("tileload", () => {
        firstTileLoaded = true;
        tileErrorCount = 0;
        window.clearTimeout(tileTimeout);
        const error = document.getElementById("map-error");
        if (error) error.hidden = true;
      });
      tileLayer.on("tileerror", () => {
        tileErrorCount += 1;
        if (tileErrorCount >= 3) setMapError(translations[state.language].mapError);
      });
      tileLayer.addTo(map);
      tileTimeout = window.setTimeout(() => {
        if (!firstTileLoaded) setMapError(translations[state.language].mapError);
      }, 8000);
      updateMapAndList();
    } catch (error) {
      setMapError(translations[state.language].mapError);
    }
  }

  function bindControls() {
    if (controlsBound) return;
    controlsBound = true;
    app.addEventListener("input", (event) => {
      if (event.target.id === "map-search") {
        state.search = event.target.value;
        updateMapAndList();
      }
    });
    app.addEventListener("submit", (event) => event.preventDefault());
    app.addEventListener("change", (event) => {
      if (event.target.id === "era-filter") state.era = event.target.value;
      if (event.target.id === "category-filter") state.category = event.target.value;
      if (event.target.id === "era-filter" || event.target.id === "category-filter") updateMapAndList();
    });
    app.addEventListener("click", (event) => {
      const listItem = event.target.closest("[data-site-id]");
      if (listItem) { selectSite(listItem.dataset.siteId); return; }
      if (event.target.closest("[data-close-detail]")) {
        state.selectedId = null;
        updateMapAndList();
        return;
      }
      const zoomButton = event.target.closest("[data-zoom-site]");
      if (zoomButton && map) {
        const site = sites.find((item) => item.id === zoomButton.dataset.zoomSite);
        if (site) map.flyTo(site.coordinates, 10, { duration: .6 });
        return;
      }
      if (event.target.closest("#reset-map") && map) map.setView(defaultView.center, defaultView.zoom);
    });
  }

  function updateLanguage(language) {
    state.language = language === "en" ? "en" : "fa";
    const view = map ? { center: map.getCenter(), zoom: map.getZoom() } : defaultView;
    if (map) map.remove();
    map = null;
    markerLayer = null;
    tileLayer = null;
    firstTileLoaded = false;
    tileErrorCount = 0;
    window.clearTimeout(tileTimeout);
    renderShell();
    renderFilterOptions();
    bindControls();
    renderList(visibleSites());
    initMap(view);
    if (map) {
      map.invalidateSize();
    } else {
      renderDetails();
    }
  }

  renderShell();
  renderFilterOptions();
  bindControls();
  renderList(visibleSites());
  initMap();
  window.addEventListener("pars:languagechange", (event) => updateLanguage(event.detail.language));
})();
