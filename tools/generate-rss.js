import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { newsPosts } from "../js/data/news.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const configuredSiteUrl = process.env.PARS_SITE_URL || "http://localhost:5173/";
const siteUrl = new URL(configuredSiteUrl.endsWith("/") ? configuredSiteUrl : `${configuredSiteUrl}/`);

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

const newsUrl = new URL("pages/news.html", siteUrl).href;
const items = newsPosts.map((post) => {
  const link = new URL(`pages/news-article.html?id=${encodeURIComponent(post.id)}`, siteUrl).href;
  const description = `${post.sample ? "SAMPLE — replace with real content. " : ""}${post.summary.en}`;
  const pubDate = new Date(post.date).toUTCString();
  return `  <item>
    <title>${escapeXml(post.title.en)}</title>
    <link>${escapeXml(link)}</link>
    <guid isPermaLink="false">${escapeXml(`pars-news-${post.id}`)}</guid>
    <pubDate>${escapeXml(pubDate)}</pubDate>
    <description>${escapeXml(description)}</description>
    <category>${escapeXml(post.category)}</category>
  </item>`;
}).join("\n");

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Pars — News &amp; Stories</title>
  <link>${escapeXml(newsUrl)}</link>
  <description>Sample cultural and heritage posts from Pars. Replace sample posts with verified content.</description>
  <language>en</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>
`;

const publicDirectory = resolve(root, "public");
mkdirSync(publicDirectory, { recursive: true });
writeFileSync(resolve(root, "feed.xml"), feed, "utf8");
writeFileSync(resolve(publicDirectory, "feed.xml"), feed, "utf8");
console.log(`Generated RSS feed with ${newsPosts.length} sample posts.`);
