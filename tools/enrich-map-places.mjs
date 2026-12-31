/**
 * Build-time helper: enriches js/data/map-places.json with longer Wikipedia
 * summaries and a licensed Commons photograph (with credit) for each place.
 *
 * Not part of the shipped site. Run it once per data refresh:
 *   node tools/enrich-map-places.mjs
 *
 * It reads the QIDs already stored in map-places.json, asks Wikidata for the
 * fa/en Wikipedia sitelinks and the P18 image, asks the Wikipedia summary API
 * for the paragraph, then downloads a 960 px Commons thumbnail (converted to
 * WebP with Python Pillow) and writes img/places/<qid>.webp.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dataPath = resolve(root, "js/data/map-places.json");
const photoDir = resolve(root, "img/places");
const UA = "IranNegasht/1.0 (school heritage project)";
const strip = (value) => String(value || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

function sleep(ms) { return new Promise((done) => setTimeout(done, ms)); }

async function getJson(url) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const text = await response.text();
      try {
        return JSON.parse(text);
      } catch {
        throw new Error(`Non-JSON response: ${text.slice(0, 60)}`);
      }
    } catch (error) {
      if (attempt === 3) throw error;
      await sleep(4000 * (attempt + 1));
    }
  }
  return null;
}

async function getBuffer(url) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { "User-Agent": UA } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      if (attempt === 3) throw error;
      await sleep(500 * (attempt + 1));
    }
  }
  return null;
}

function trimToSentences(text, limit = 520) {
  const clean = strip(text);
  if (clean.length <= limit) return clean;
  const slice = clean.slice(0, limit);
  const cut = Math.max(slice.lastIndexOf("。"), slice.lastIndexOf(". "), slice.lastIndexOf("؟"), slice.lastIndexOf("? "));
  return `${(cut > 120 ? slice.slice(0, cut + 1) : slice).trim()}…`;
}

async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;
  async function run() {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: limit }, run));
  return results;
}

function commonsUrl(fileName) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileName.replace(/ /g, "_"))}`;
}

async function main() {
  const places = JSON.parse(readFileSync(dataPath, "utf8"));
  mkdirSync(photoDir, { recursive: true });
  const workDir = mkdtempSync(resolve(tmpdir(), "irannegasht-places-"));

  const qids = [...new Set(places.map((place) => place.id.replace(/^wikidata-/, "")).filter((id) => id.startsWith("Q")))];
  const wdInfo = new Map();
  for (let index = 0; index < qids.length; index += 40) {
    const chunk = qids.slice(index, index + 40);
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${chunk.join("|")}&props=sitelinks|claims&sitefilter=fawiki|enwiki&format=json`;
    const data = await getJson(url);
    for (const [qid, entity] of Object.entries(data?.entities || {})) {
      const imageClaim = entity.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
      wdInfo.set(qid, {
        faTitle: entity.sitelinks?.fawiki?.title || "",
        enTitle: entity.sitelinks?.enwiki?.title || "",
        imageName: typeof imageClaim === "string" ? imageClaim : ""
      });
    }
    await sleep(250);
  }

  const downloads = [];
  const changed = [];

  function convertAll() {
    if (!downloads.length) return;
    const script = `import sys, json
from PIL import Image
items = json.loads(sys.argv[1])
for item in items:
    im = Image.open(item["jpgPath"]).convert("RGB")
    im.thumbnail((960, 960))
    im.save(item["target"], "WEBP", quality=78, method=6)
print("converted", len(items))`;
    execFileSync("python", ["-c", script, JSON.stringify(downloads)], { stdio: "inherit" });
    downloads.length = 0;
  }

  async function process(place) {
    const qid = place.id.replace(/^wikidata-/, "");
    const info = wdInfo.get(qid);
    if (!info) return;
    let touched = false;
    for (const [lang, title] of [["fa", info.faTitle], ["en", info.enTitle]]) {
      if (!title) continue;
      if (place.description[lang].length > 120) continue;
      const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}?redirect=true`;
      const summary = await getJson(url).catch(() => null);
      const extract = summary?.extract ? trimToSentences(summary.extract) : "";
      if (extract.length > 60) {
        place.description[lang] = extract;
        touched = true;
      }
      const sourceUrl = `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
      if (!place.sources.some((item) => item.url === sourceUrl)) {
        place.sources.push({ label: lang === "fa" ? "ویکی‌پدیای فارسی" : "Wikipedia (English)", url: sourceUrl });
        touched = true;
      }
    }
    const target = resolve(photoDir, `${qid}.webp`);
    if (info.imageName && !existsSync(target) && !(place.images || []).length) {
      const details = await getJson(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(`File:${info.imageName}`)}&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=960&format=json`).catch(() => null);
      const page = Object.values(details?.query?.pages || {})[0];
      const imageInfo = page?.imageinfo?.[0];
      if (imageInfo?.thumburl) {
        const meta = imageInfo.extmetadata || {};
        const bytes = await getBuffer(imageInfo.thumburl).catch(() => null);
        if (bytes && bytes.length > 2000) {
          const jpgPath = resolve(workDir, `${qid}.jpg`);
          writeFileSync(jpgPath, bytes);
          place.images = [{
            src: `../img/places/${qid}.webp`,
            alt: { fa: `تصویر ${place.name.fa}`, en: `Photograph of ${place.name.en}` },
            credit: [strip(meta.Artist?.value), strip(meta.LicenseShortName?.value)].filter(Boolean).join(" · ") || "Wikimedia Commons",
            source: commonsUrl(info.imageName)
          }];
          downloads.push({ qid, jpgPath, target });
          touched = true;
        }
      }
    }
    if (touched) changed.push(qid);
  }

  let done = 0;
  for (const place of places) {
    try {
      await process(place);
    } catch (error) {
      console.warn("Skipped", place.id, error.message);
    }
    done += 1;
    if (done % 10 === 0) {
      convertAll();
      writeFileSync(dataPath, `${JSON.stringify(places, null, 2)}\n`, "utf8");
      console.log(`  ${done}/${places.length} places, ${changed.filter(Boolean).length} changed`);
    }
    await sleep(700);
  }
  convertAll();
  writeFileSync(dataPath, `${JSON.stringify(places, null, 2)}\n`, "utf8");
  console.log(`Updated places: ${changed.length} changed, ${existsSync(photoDir) ? readdirSync(photoDir).length : 0} photos in img/places.`);
  rmSync(workDir, { recursive: true, force: true });
}

await main();
