/**
 * Build-time generator for the printable recipe and Shahnameh collections.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sites } from "../js/data/sites.js";
import { recipes } from "../js/data/recipes.js";
import { ceremonies } from "../js/data/ceremonies.js";
import { shahnamehCatalog, shahnamehStories } from "../js/data/shahnameh.js";
import { getUpcomingCeremonies } from "../js/ceremonies.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = resolve(root, "public/downloads");
mkdirSync(outputDirectory, { recursive: true });

const mapPlaces = JSON.parse(readFileSync(resolve(root, "js/data/map-places.json"), "utf8"));
const allPlaces = [...sites, ...mapPlaces];

function escapeCsv(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function firstSource(place) {
  return place.sources?.[0]?.url || place.images?.[0]?.source || "";
}

const mapRecords = allPlaces.map((place) => ({
  id: place.id,
  name_fa: place.name.fa,
  name_en: place.name.en,
  latitude: place.coordinates[0],
  longitude: place.coordinates[1],
  era: place.era,
  category: place.category,
  featured: sites.some((site) => site.id === place.id),
  description_fa: place.description.fa,
  description_en: place.description.en,
  source_url: firstSource(place)
}));

writeFileSync(
  resolve(outputDirectory, "map-sites.json"),
  `${JSON.stringify({ generated: new Date().toISOString().slice(0, 10), count: mapRecords.length, records: mapRecords }, null, 2)}\n`,
  "utf8"
);

const columns = ["id", "name_fa", "name_en", "latitude", "longitude", "era", "category", "featured", "description_fa", "description_en", "source_url"];
const csvRows = [
  columns.join(","),
  ...mapRecords.map((record) => columns.map((column) => escapeCsv(record[column])).join(","))
];
writeFileSync(resolve(outputDirectory, "map-sites.csv"), `\uFEFF${csvRows.join("\r\n")}\r\n`, "utf8");

function icsDate(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
}

function icsEscape(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
const upcoming = getUpcomingCeremonies(new Date());
const icsEvents = upcoming.map(({ event, date }) => {
  const nextDay = new Date(date);
  nextDay.setDate(nextDay.getDate() + 1);
  return [
    "BEGIN:VEVENT",
    `UID:${event.id}-${icsDate(date)}@irannegasht.ir`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${icsDate(date)}`,
    `DTEND;VALUE=DATE:${icsDate(nextDay)}`,
    `SUMMARY:${icsEscape(`${event.name.en} / ${event.name.fa}`)}`,
    `DESCRIPTION:${icsEscape(`${event.description.en} / ${event.description.fa} (Calendar date; exact astronomical timing varies by year. / تاریخ تقویمی؛ زمان دقیق نجومی هر سال متفاوت است.)`)}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT"
  ].join("\r\n");
});
writeFileSync(
  resolve(outputDirectory, "ceremonies.ics"),
  [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Iran Negasht//Ceremony dates//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Iran Negasht ceremonies / آیین‌های ایران نگاشت",
    ...icsEvents,
    "END:VCALENDAR",
    ""
  ].join("\r\n"),
  "utf8"
);
console.log(`Ceremony calendar uses ${ceremonies.length} events (${upcoming.length} upcoming dates).`);

const htmlEscape = (value) => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

function pageShell({ language, title, intro, body }) {
  const direction = language === "fa" ? "rtl" : "ltr";
  const printLabel = language === "fa" ? "چاپ این مجموعه" : "Print this collection";
  return `<!doctype html>
<html lang="${language}" dir="${direction}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${htmlEscape(title)} | Iran Negasht</title>
<meta name="robots" content="noindex">
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { max-width: 900px; margin: 0 auto; padding: 32px 22px 64px; color: #232323; background: #fffdf8; font-family: "Vazirmatn", Tahoma, sans-serif; line-height: 1.85; }
  header { padding-bottom: 18px; margin-bottom: 28px; border-bottom: 2px solid #b58a3a; }
  h1 { margin: 0 0 8px; font-size: 1.9rem; }
  h2 { margin: 32px 0 10px; padding-bottom: 6px; border-bottom: 1px solid #ddd4c3; font-size: 1.35rem; }
  h3 { margin: 22px 0 6px; font-size: 1.1rem; }
  p { margin: 6px 0; }
  ul, ol { margin: 8px 0 14px; padding-inline-start: 26px; }
  .intro { color: #5d5a52; }
  .meta { color: #5d5a52; font-size: .9rem; }
  .note { padding: 12px 14px; background: #f6f2e9; border-inline-start: 3px solid #b58a3a; font-size: .9rem; }
  .print-button { position: sticky; top: 10px; float: inline-end; padding: 8px 16px; color: #fffdf8; background: #0e4544; border: 0; border-radius: 6px; font: inherit; cursor: pointer; }
  a { color: #805711; }
  @media print {
    body { max-width: none; padding: 0; background: #fff; font-size: 11pt; }
    .print-button { display: none; }
    a { color: #111; text-decoration: none; }
    h2, h3 { break-after: avoid; }
    article, li { break-inside: avoid; }
  }
</style>
</head>
<body>
<button class="print-button" type="button" onclick="window.print()">${printLabel}</button>
<header><h1>${htmlEscape(title)}</h1><p class="intro">${htmlEscape(intro)}</p></header>
${body}
</body>
</html>
`;
}

function recipeDocument(language) {
  const isFarsi = language === "fa";
  const body = recipes.map((recipe) => {
    const ingredients = recipe.ingredients
      .map((item) => `<li>${htmlEscape(item.name[language])} — ${htmlEscape(item.amount)} ${htmlEscape(item.unit[language])}</li>`)
      .join("");
    const steps = recipe.steps.map((step) => `<li>${htmlEscape(step[language])}</li>`).join("");
    return `<article>
<h2>${htmlEscape(recipe.name[language])}</h2>
<p class="meta">${htmlEscape(recipe.region[language])} · ${recipe.prepMinutes + recipe.cookMinutes} ${isFarsi ? "دقیقه" : "minutes"}</p>
<p>${htmlEscape(recipe.historyNote[language])}</p>
<h3>${isFarsi ? "مواد لازم" : "Ingredients"}</h3>
<ul>${ingredients}</ul>
<h3>${isFarsi ? "روش پخت" : "Method"}</h3>
<ol>${steps}</ol>
</article>`;
  }).join("\n");

  return pageShell({
    language,
    title: isFarsi ? "دفتر خوراک ایران نگاشت" : "Iran Negasht recipe collection",
    intro: isFarsi
      ? `${recipes.length} خوراک خانگی از منطقه‌های گوناگون ایران؛ برگرفته از صفحه‌های خوراک ایران نگاشت.`
      : `${recipes.length} home dishes from across Iran, collected from the Iran Negasht cuisine pages.`,
    body: `<p class="note">${isFarsi
      ? "این مجموعه برای چاپ و استفادهٔ خانگی است. دستورها مقدماتی‌اند و مقدارها و روش‌ها در خانواده‌ها و شهرها تفاوت دارد."
      : "This collection is meant for printing and home use. Recipes are introductory summaries; quantities and methods vary between families and cities."}</p>
${body}`
  });
}

function shahnamehDocument(language) {
  const isFarsi = language === "fa";
  const stories = shahnamehStories.map((story) => {
    const scenes = story.scenes.map((scene) => `<section>
<h3>${htmlEscape(scene.title[language])}</h3>
<p>${htmlEscape(scene.text[language])}</p>
<p class="meta">${htmlEscape(scene.originalNote[language])}</p>
</section>`).join("");
    const sources = (story.sources || []).map((source) => `<li><a href="${htmlEscape(source.url)}">${htmlEscape(source.title[language])}</a></li>`).join("");
    return `<article>
<h2>${htmlEscape(story.title[language])}</h2>
<p>${htmlEscape(story.intro[language])}</p>
${scenes}
<p class="note">${htmlEscape(story.lesson[language])}</p>
${sources ? `<h3>${isFarsi ? "منابع" : "Sources"}</h3><ul>${sources}</ul>` : ""}
</article>`;
  }).join("\n");

  const catalog = shahnamehCatalog.map((group) => `<section>
<h2>${htmlEscape(group.title[language])}</h2>
<ol>${group.items.map((item) => `<li><strong>${htmlEscape(item.title[language])}</strong> — ${htmlEscape(item.note[language])}</li>`).join("")}</ol>
</section>`).join("");

  return pageShell({
    language,
    title: isFarsi ? "دفتر شاهنامهٔ ایران نگاشت" : "Iran Negasht Shahnameh collection",
    intro: isFarsi
      ? `${shahnamehStories.length} روایت تعاملی و ${shahnamehCatalog.reduce((sum, group) => sum + group.items.length, 0)} مدخل در فهرست داستان‌ها و نبردها.`
      : `${shahnamehStories.length} story theaters and ${shahnamehCatalog.reduce((sum, group) => sum + group.items.length, 0)} entries in the stories and battles index.`,
    body: `<p class="note">${isFarsi
      ? "روایت‌ها بازنویسی کوتاه و امروزی برای معرفی شاهنامه‌اند و ترجمهٔ بیت‌به‌بیت نیستند. برای متن اصلی به پیوندهای گنجور در هر روایت مراجعه کنید."
      : "These are short, modern retellings meant as an introduction to the Shahnameh, not line-by-line translations. Follow each story's Ganjoor source link for the original text."}</p>
<section><h2>${isFarsi ? "روایت‌های نمایشی" : "Story theaters"}</h2></section>
${stories}
<section><h2>${isFarsi ? "فهرست داستان‌ها و نبردها" : "Stories and battles index"}</h2></section>
${catalog}`
  });
}

writeFileSync(resolve(outputDirectory, "recipes-fa.html"), recipeDocument("fa"), "utf8");
writeFileSync(resolve(outputDirectory, "recipes-en.html"), recipeDocument("en"), "utf8");
writeFileSync(resolve(outputDirectory, "shahnameh-fa.html"), shahnamehDocument("fa"), "utf8");
writeFileSync(resolve(outputDirectory, "shahnameh-en.html"), shahnamehDocument("en"), "utf8");

console.log(`Wrote downloads hub data to ${outputDirectory}.`);
