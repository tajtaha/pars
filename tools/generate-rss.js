/**
 * Build-time generator for feed.xml from the news and update records.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { newsPosts } from "../js/data/news.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const configuredSiteUrl = process.env.IRAN_NEGASHT_SITE_URL || process.env.PARS_SITE_URL || "https://irannegasht.ir/";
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
const sortedPosts = [...newsPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
const items = sortedPosts.map((post) => {
  const link = new URL(`pages/news-article.html?id=${encodeURIComponent(post.id)}`, siteUrl).href;
  const description = post.summary.en;
  const pubDate = new Date(post.date).toUTCString();
  return `  <item>
    <title>${escapeXml(post.title.en)}</title>
    <link>${escapeXml(link)}</link>
    <guid isPermaLink="false">${escapeXml(`irannegasht-news-${post.id}`)}</guid>
    <pubDate>${escapeXml(pubDate)}</pubDate>
    <description>${escapeXml(description)}</description>
    <category>${escapeXml(post.category)}</category>
  </item>`;
}).join("\n");

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Iran Negasht — News &amp; Stories</title>
  <link>${escapeXml(newsUrl)}</link>
  <description>Sourced cultural and heritage features from Iran Negasht.</description>
  <language>en</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>
`;

const publicDirectory = resolve(root, "public");
mkdirSync(publicDirectory, { recursive: true });
const output = feed.replace(/\r?\n/g, "\r\n");
writeFileSync(resolve(root, "feed.xml"), output, "utf8");
writeFileSync(resolve(publicDirectory, "feed.xml"), output, "utf8");
console.log(`Generated RSS feed with ${newsPosts.length} posts.`);
