// Builds the small, offline map bundle used by the site.
// Source: Natural Earth 1:10m admin-1 (Iran provinces) and 1:50m admin-0
// (neighbouring countries). Natural Earth data is public domain.
import { readFile, writeFile } from "node:fs/promises";

const provinceSource = JSON.parse(await readFile("tools/map/ne_10m_admin_1.geojson", "utf8"));
const countrySource = JSON.parse(await readFile("tools/map/ne_50m_admin_0.geojson", "utf8"));

const neighbours = new Set([
  "Turkey", "Iraq", "Azerbaijan", "Armenia", "Turkmenistan", "Afghanistan",
  "Pakistan", "Saudi Arabia", "Kuwait", "Qatar", "United Arab Emirates",
  "Oman", "Bahrain", "Georgia", "Tajikistan", "Uzbekistan"
]);

function squaredSegmentDistance(point, start, end) {
  let x = start[0];
  let y = start[1];
  let dx = end[0] - x;
  let dy = end[1] - y;
  if (dx !== 0 || dy !== 0) {
    const t = ((point[0] - x) * dx + (point[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) { x = end[0]; y = end[1]; }
    else if (t > 0) { x += dx * t; y += dy * t; }
  }
  dx = point[0] - x;
  dy = point[1] - y;
  return dx * dx + dy * dy;
}

function simplify(points, tolerance) {
  if (points.length <= 2) return points;
  const start = points[0];
  const end = points[points.length - 1];
  let maximum = 0;
  let farthest = 0;
  for (let index = 1; index < points.length - 1; index++) {
    const distance = squaredSegmentDistance(points[index], start, end);
    if (distance > maximum) { maximum = distance; farthest = index; }
  }
  if (maximum <= tolerance * tolerance) return [start, end];
  const before = simplify(points.slice(0, farthest + 1), tolerance);
  const after = simplify(points.slice(farthest), tolerance);
  return [...before, ...after.slice(1)];
}

const round = (ring) => ring.map(([lon, lat]) => [Math.round(lon * 1e4) / 1e4, Math.round(lat * 1e4) / 1e4]);

function simplifyGeometry(geometry, tolerance) {
  const mapRing = (ring) => round(simplify(ring, tolerance));
  if (geometry.type === "Polygon") {
    return { type: "Polygon", coordinates: geometry.coordinates.map(mapRing) };
  }
  if (geometry.type === "MultiPolygon") {
    return { type: "MultiPolygon", coordinates: geometry.coordinates.map((polygon) => polygon.map(mapRing)) };
  }
  return geometry;
}

const provinces = {
  type: "FeatureCollection",
  features: provinceSource.features
    .filter((feature) => feature.properties.adm0_a3 === "IRN")
    .map((feature) => ({
      type: "Feature",
      properties: {
        name: feature.properties.name,
        name_fa: feature.properties.name_fa,
        name_en: feature.properties.name_en || feature.properties.name
      },
      geometry: simplifyGeometry(feature.geometry, 0.012)
    }))
};

const surrounding = {
  type: "FeatureCollection",
  features: countrySource.features
    .filter((feature) => neighbours.has(feature.properties.ADMIN))
    .map((feature) => ({
      type: "Feature",
      properties: { name: feature.properties.ADMIN },
      geometry: simplifyGeometry(feature.geometry, 0.05)
    }))
};

const output = { provinces, neighbours: surrounding };
await writeFile("src/data/iranMap.json", JSON.stringify(output));
console.log("provinces", provinces.features.length, "neighbours", surrounding.features.length);
