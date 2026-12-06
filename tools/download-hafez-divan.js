#!/usr/bin/env node
/**
 * Download the complete Hafez Divan from the public Ganjoor API and store it
 * locally so the Fal-e Hafez page does not need a network request at runtime.
 *
 * Output: public/data/hafez-divan.json
 * The file is normally only a few megabytes, far below the 5 GB budget.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const base = "https://api.ganjoor.net/api/ganjoor";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "public", "data", "hafez-divan.json");
const concurrency = 4;
const retries = 5;

function sleep(ms) {
  return new Promise((done) => setTimeout(done, ms));
}

async function json(path) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(`${base}${path}`, { headers: { accept: "application/json" } });
      if (!response.ok) throw new Error(`${path} -> HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      lastError = error;
      if (attempt === retries) break;
      await sleep(400 * attempt);
    }
  }
  throw lastError;
}

function firstCouplet(text) {
  return String(text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(" / ")
    .slice(0, 160);
}

function compactPoem(poem, sectionTitle) {
  return {
    id: poem.id,
    title: poem.title,
    fullTitle: poem.fullTitle,
    fullUrl: poem.fullUrl,
    urlSlug: poem.urlSlug,
    plainText: poem.plainText,
    poemSummary: poem.poemSummary || "",
    coupletsCount: poem.coupletsCount || 0,
    sectionTitle
  };
}

async function pool(items, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function run() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, run));
  return results;
}

async function main() {
  console.log("Fetching the Hafez catalog…");
  const rootData = await json("/cat?url=%2Fhafez");
  const sections = [];
  for (const child of rootData.cat.children || []) {
    const section = await json(`/cat?url=${encodeURIComponent(child.fullUrl)}`);
    sections.push({
      title: child.title,
      url: child.fullUrl,
      poems: (section.cat.poems || []).map((poem) => ({
        ...poem,
        apiPath: `${child.fullUrl}/${poem.urlSlug}`,
        sectionTitle: child.title
      }))
    });
  }
  const opening = (rootData.cat.poems || []).map((poem) => ({
    ...poem,
    apiPath: `${rootData.cat.fullUrl}/${poem.urlSlug}`,
    sectionTitle: rootData.cat.title
  }));
  const catalog = [...opening, ...sections.flatMap((section) => section.poems)];
  console.log(`Catalog contains ${catalog.length} poems. Downloading texts…`);

  const poems = {};
  let done = 0;
  await pool(catalog, async (poem) => {
    try {
      const data = await json(`/poem?url=${encodeURIComponent(poem.apiPath)}`);
      poems[poem.id] = compactPoem(data, poem.sectionTitle);
    } catch (error) {
      console.error(`Skipped ${poem.apiPath}: ${error.message}`);
    }
    done += 1;
    if (done % 50 === 0 || done === catalog.length) console.log(`  ${done}/${catalog.length}`);
  });

  const payload = {
    generatedAt: new Date().toISOString(),
    source: "Ganjoor (https://ganjoor.net/hafez)",
    sections: sections.map(({ title, url, poems: list }) => ({ title, url, count: list.length })),
    catalog: catalog.map((poem) => ({
      id: poem.id,
      title: poem.title,
      urlSlug: poem.urlSlug,
      apiPath: poem.apiPath,
      sectionTitle: poem.sectionTitle,
      excerpt: firstCouplet(poems[poem.id]?.plainText)
    })),
    poems
  };

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(payload), "utf8");
  const size = Buffer.byteLength(JSON.stringify(payload));
  console.log(`Wrote ${output}`);
  console.log(`Poems stored: ${Object.keys(poems).length}`);
  console.log(`Approximate size: ${(size / 1024 / 1024).toFixed(2)} MB`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
