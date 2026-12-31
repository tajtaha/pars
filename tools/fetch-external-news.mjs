/**
 * Build-time helper: pulls recent culture and heritage headlines from Iranian
 * news outlets' own RSS feeds and writes public/data/external-headlines.json.
 *
 * The site only shows the headline, the outlet name, and a link to the
 * original article. Nothing is copied from the outlets. Run:
 *   node tools/fetch-external-news.mjs
 * The build calls it too; if a feed is unreachable the previous file is kept.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outputPath = resolve(root, "public/data/external-headlines.json");
const UA = "IranNegasht/1.0 (school heritage project)";
const feeds = [
  { name: { fa: "خبرگزاری ایسنا", en: "ISNA" }, url: "https://www.isna.ir/rss" },
  { name: { fa: "خبرگزاری ایرنا", en: "IRNA" }, url: "https://www.irna.ir/rss" },
  { name: { fa: "خبرگزاری مهر", en: "Mehr News" }, url: "https://www.mehrnews.com/rss" },
  { name: { fa: "خبر آنلاین", en: "Khabar Online" }, url: "https://www.khabaronline.ir/rss" }
];
const keywords = ["میراث", "فرهنگ", "گردشگری", "موزه", "کتاب", "شعر", "ادبیات", "هنر", "معماری", "صنایع دستی", "خوشنویسی", "شاهنامه", "حافظ", "سینما", "تئاتر", "موسیقی", "نوروز", "یلدا", "کاروانسرا", "ثبت جهانی", "یونسکو", "باستان"];
const MAX_ITEMS = 12;

const decode = (text) => text
  .replace(/<!\[CDATA\[|\]\]>/g, "")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
  .replace(/<[^>]+>/g, "")
  .replace(/\s+/g, " ")
  .trim();

function pick(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? decode(match[1]) : "";
}

function parseFeed(xml, source) {
  const items = [];
  for (const block of xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || []) {
    const title = pick(block, "title");
    const link = pick(block, "link");
    const publishedAt = pick(block, "pubDate");
    if (!title || !link || !/^https?:\/\//.test(link)) continue;
    const haystack = `${title} ${pick(block, "description")}`;
    if (!keywords.some((word) => haystack.includes(word))) continue;
    items.push({ title, link, source: source.name, publishedAt });
  }
  return items;
}

async function loadFeed(source) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(source.url, { headers: { "User-Agent": UA, Accept: "application/rss+xml, application/xml" }, signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return parseFeed(await response.text(), source);
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const found = [];
  for (const source of feeds) {
    try {
      found.push(...await loadFeed(source));
    } catch (error) {
      console.warn(`Skipping ${source.url}: ${error.message}`);
    }
  }
  if (!found.length) {
    console.warn("No headlines fetched; keeping the existing file.");
    if (!existsSync(outputPath)) process.exitCode = 1;
    return;
  }
  const seen = new Set();
  const items = found
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .filter((item) => {
      const key = item.title.slice(0, 60);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, MAX_ITEMS);
  mkdirSync(resolve(outputPath, ".."), { recursive: true });
  writeFileSync(outputPath, `${JSON.stringify({ updatedAt: new Date().toISOString(), items }, null, 2)}\n`, "utf8");
  console.log(`Wrote ${items.length} headlines to public/data/external-headlines.json`);
}

await main();
