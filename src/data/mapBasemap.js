// Offline basemap: Natural Earth boundaries bundled with the site.
// No third-party tile server is contacted, so the map works even when public
// tile services are blocked or rate-limited.
import iranMap from "./iranMap.json";

const placeLabels = {
  neighbours: [
    { coordinates: [39.0, 35.2], fa: "ترکیه", en: "Türkiye" },
    { coordinates: [33.2, 43.7], fa: "عراق", en: "Iraq" },
    { coordinates: [40.3, 47.6], fa: "آذربایجان", en: "Azerbaijan" },
    { coordinates: [40.2, 45.0], fa: "ارمنستان", en: "Armenia" },
    { coordinates: [39.2, 59.0], fa: "ترکمنستان", en: "Turkmenistan" },
    { coordinates: [34.2, 66.0], fa: "افغانستان", en: "Afghanistan" },
    { coordinates: [29.5, 68.5], fa: "پاکستان", en: "Pakistan" },
    { coordinates: [24.2, 45.5], fa: "عربستان", en: "Saudi Arabia" }
  ],
  water: [
    { coordinates: [37.4, 51.2], fa: `دریای خزر`, en: "Caspian Sea" },
    { coordinates: [27.4, 52.2], fa: `خلیج فارس`, en: "Persian Gulf" },
    { coordinates: [24.6, 59.5], fa: `دریای عمان`, en: "Gulf of Oman" }
  ]
};

function addLabel(L, map, { coordinates, fa, en }, language, className) {
  L.marker(coordinates, {
    interactive: false,
    keyboard: false,
    icon: L.divIcon({
      className: `map-basemap-label ${className}`,
      html: `<span>${language === "fa" ? fa : en}</span>`,
      iconSize: [150, 24],
      iconAnchor: [75, 12]
    })
  }).addTo(map);
}

export function attachBasemap(L, map, { language = "fa" } = {}) {
  const layers = [];
  const neighbours = L.geoJSON(iranMap.neighbours, {
    interactive: false,
    style: { className: "map-country", fillOpacity: 1, stroke: true, weight: 1 }
  }).addTo(map);
  const provinces = L.geoJSON(iranMap.provinces, {
    interactive: false,
    style: { className: "map-province", fillOpacity: 1, stroke: true, weight: 1 }
  }).addTo(map);
  layers.push(neighbours, provinces);

  const labels = L.layerGroup().addTo(map);
  layers.push(labels);
  placeLabels.neighbours.forEach((label) => addLabel(L, labels, label, language, "is-country"));
  placeLabels.water.forEach((label) => addLabel(L, labels, label, language, "is-water"));

  map.attributionControl.addAttribution(
    `<a href="https://www.naturalearthdata.com/" target="_blank" rel="noreferrer">Natural Earth</a> · ${language === "fa" ? "مرزها" : "boundaries"}`
  );

  map.setMaxBounds([[23.5, 40], [43, 70]]);
  map.setMinZoom(4);
  map.setMaxZoom(9);
  map.options.maxBoundsViscosity = 0.8;

  return {
    layers,
    dispose: () => {
      layers.forEach((layer) => map.removeLayer(layer));
    }
  };
}
