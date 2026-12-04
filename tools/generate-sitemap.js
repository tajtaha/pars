import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { newsPosts } from "../js/data/news.js";
import { recipes } from "../js/data/recipes.js";
import { pages } from "../src/data/pages.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = (process.env.PARS_SITE_URL || "https://pars.example").replace(/\/+$/, "");
const routes = [
  "/",
  ...pages.map((page) => `/pages/${page.route}`),
  ...recipes.map((recipe) => `/pages/recipe.html?id=${encodeURIComponent(recipe.id)}`),
  ...newsPosts.map((post) => `/pages/news-article.html?id=${encodeURIComponent(post.id)}`)
];
const locations = [...new Set(routes)].map((route) => `${siteUrl}${route}`);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${locations.map((location) => `  <url><loc>${location.replace(/&/g, "&amp;")}</loc></url>`).join("\n")}\n</urlset>\n`;
const publicDirectory = resolve(root, "public");
mkdirSync(publicDirectory, { recursive: true });
const output = resolve(root, "public", "sitemap.xml");
writeFileSync(output, xml, "utf8");
writeFileSync(resolve(publicDirectory, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`, "utf8");
console.log(`Wrote ${locations.length} sitemap URLs to ${output}.`);
