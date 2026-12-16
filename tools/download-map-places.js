/**
 * Build-time helper that downloads and normalises map place data. Not part of the shipped site.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sites } from "../js/data/sites.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outputPath = resolve(root, "js/data/map-places.json");
const typeDefinitions = [
  { id: "Q839954", color: "#23756f", description: { fa: "محوطه باستانی", en: "archaeological site" } },
  { id: "Q9259", color: "#3e6cb1", description: { fa: "محوطه میراث جهانی", en: "World Heritage site" } },
  { id: "Q684740", color: "#a06b1f", description: { fa: "دژ یا کاخ", en: "castle or palace" } },
  { id: "Q33506", color: "#a75372", description: { fa: "موزه", en: "museum" } },
  { id: "Q16560", color: "#43815f", description: { fa: "مسجد", en: "mosque" } }
];
const iranBounds = { south: 25, north: 40.5, west: 44, east: 63.5 };
const curatedCoordinates = sites.map((site) => site.coordinates);
const outsideIranDescription = /\b(?:Iraq|Pakistan|Afghanistan|Azerbaijan|Armenia|Turkey|Turkmenistan|Kuwait)\b/i;

function wait(milliseconds) {
  return new Promise((resolveWait) => setTimeout(resolveWait, milliseconds));
}

function sparqlFor(typeId) {
  return `SELECT DISTINCT ?item ?nameFa ?nameEn ?descriptionFa ?descriptionEn ?coord ?type WHERE {
    ?item wdt:P17 wd:Q794; wdt:P625 ?coord; wdt:P31 wd:${typeId}.
    BIND(wd:${typeId} AS ?type)
    OPTIONAL { ?item rdfs:label ?nameFa. FILTER(lang(?nameFa) = "fa") }
    OPTIONAL { ?item rdfs:label ?nameEn. FILTER(lang(?nameEn) = "en") }
    OPTIONAL { ?item schema:description ?descriptionFa. FILTER(lang(?descriptionFa) = "fa") }
    OPTIONAL { ?item schema:description ?descriptionEn. FILTER(lang(?descriptionEn) = "en") }
  } LIMIT 100`;
}

async function loadType(typeId) {
  const query = encodeURIComponent(sparqlFor(typeId));
  const url = `https://query.wikidata.org/sparql?query=${query}&format=json`;
  let lastError;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 40000);
    try {
      const response = await fetch(url, {
        headers: {
          Accept: "application/sparql-results+json",
          "User-Agent": "ParsCultureWebsite/1.0 (educational heritage map)"
        },
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`Wikidata request ${typeId} failed with HTTP ${response.status}.`);
      const data = await response.json();
      if (!Array.isArray(data.results?.bindings)) throw new Error(`Wikidata returned no result rows for ${typeId}.`);
      return data.results.bindings;
    } catch (error) {
      lastError = error;
      if (attempt === 3) break;
      await wait(1000 * (attempt + 1));
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError;
}

function localizedDescription(value, language, name, typeDefinition) {
  if (value) return value;
  return language === "fa"
    ? `${name} در ویکی‌داده به‌عنوان ${typeDefinition.description.fa} ثبت شده است. جزئیات این رکورد را پیش از انتشار با منبع اصلی بررسی کنید.`
    : `${name} is listed in Wikidata as a ${typeDefinition.description.en}. Verify this record against its linked source before publication.`;
}

function makePlace(binding, typeDefinition) {
  const entityUrl = binding.item?.value;
  const point = binding.coord?.value?.match(/^Point\(([-\d.]+)\s+([-\d.]+)\)$/);
  if (!entityUrl || !point) return null;

  const longitude = Number(point[1]);
  const latitude = Number(point[2]);
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < iranBounds.south ||
    latitude > iranBounds.north ||
    longitude < iranBounds.west ||
    longitude > iranBounds.east
  ) return null;
  if (outsideIranDescription.test(binding.descriptionEn?.value || "")) return null;
  if (curatedCoordinates.some(([lat, lon]) => Math.abs(lat - latitude) < .004 && Math.abs(lon - longitude) < .004)) return null;

  const qid = entityUrl.split("/").pop();
  const nameFa = binding.nameFa?.value || binding.nameEn?.value;
  const nameEn = binding.nameEn?.value || binding.nameFa?.value;
  if (!qid || !nameFa || !nameEn) return null;

  return {
    id: `wikidata-${qid}`,
    name: { fa: nameFa, en: nameEn },
    coordinates: [latitude, longitude],
    era: "unknown",
    category: typeDefinition.id === "Q684740" ? "palace" : "monument",
    markerColor: typeDefinition.color,
    description: {
      fa: localizedDescription(binding.descriptionFa?.value, "fa", nameFa, typeDefinition),
      en: localizedDescription(binding.descriptionEn?.value, "en", nameEn, typeDefinition)
    },
    images: [],
    sources: [{ label: "Wikidata", url: entityUrl }],
    needsVerification: true
  };
}

const downloaded = [];
for (const definition of typeDefinitions) {
  const rows = await loadType(definition.id);
  downloaded.push(...rows.map((row) => makePlace(row, definition)).filter(Boolean));
  await wait(1000);
}

const unique = [...new Map(downloaded.map((place) => [place.id, place])).values()];
if (unique.length < 100) {
  throw new Error(`Only ${unique.length} valid places were downloaded; refusing to replace the local dataset.`);
}

writeFileSync(outputPath, `${JSON.stringify(unique, null, 2)}\n`, "utf8");
console.log(`Downloaded ${unique.length} place records with bilingual descriptions to ${outputPath}.`);
