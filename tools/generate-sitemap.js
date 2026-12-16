/**
 * Build-time generator for sitemap.xml and robots.txt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { newsPosts } from "../js/data/news.js";
import { recipes } from "../js/data/recipes.js";
import { pages } from "../src/data/pages.js";
import { eras } from "../src/data/eras.js";
import { latestUpdateDate } from "../src/data/siteUpdates.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = (process.env.IRAN_NEGASHT_SITE_URL || process.env.PARS_SITE_URL || "https://irannegasht.ir").replace(/\/+$/, "");
const routes = [
  "/",
  ...pages.map((page) => `/pages/${page.route}`),
  ...eras.map((era) => `/pages/era.html?id=${encodeURIComponent(era.id)}`),
  ...recipes.map((recipe) => `/pages/recipe.html?id=${encodeURIComponent(recipe.id)}`),
  ...newsPosts.map((post) => `/pages/news-article.html?id=${encodeURIComponent(post.id)}`)
];
const locations = [...new Set(routes)].map((route) => `${siteUrl}${route}`);
const updated = latestUpdateDate;
const articleDates = new Map(newsPosts.map((post) => [`/pages/news-article.html?id=${encodeURIComponent(post.id)}`, post.date.slice(0, 10)]));
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.map((location) => {
  const route = location.slice(siteUrl.length);
  return `  <url><loc>${location.replace(/&/g, "&amp;")}</loc><lastmod>${articleDates.get(route) || updated}</lastmod></url>`;
}).join("\n")}\n</urlset>\n`;
const publicDirectory = resolve(root, "public");
mkdirSync(publicDirectory, { recursive: true });
const output = resolve(root, "public", "sitemap.xml");
const crlf = (text) => text.replace(/\r?\n/g, "\r\n");
writeFileSync(output, crlf(xml), "utf8");
writeFileSync(resolve(publicDirectory, "robots.txt"), crlf(`User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`), "utf8");
console.log(`Wrote ${locations.length} sitemap URLs to ${output}.`);
