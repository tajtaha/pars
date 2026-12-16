/**
 * Build-time generator for the static search index.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { newsPosts } from "../js/data/news.js";
import { recipes } from "../js/data/recipes.js";
import { cultureTopics } from "../js/data/culture.js";
import { ceremonies } from "../js/data/ceremonies.js";
import { instruments } from "../js/data/instruments.js";
import { sites } from "../js/data/sites.js";
import { shahnamehCatalog, shahnamehStories } from "../js/data/shahnameh.js";
import { hafezEntries } from "../js/data/hafez.js";
import { haftsinItems } from "../js/data/haftsin.js";
import { pages } from "../src/data/pages.js";
import { eras } from "../src/data/eras.js";
import { videos } from "../src/data/videos.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const mapPlaces = JSON.parse(readFileSync(resolve(root, "js/data/map-places.json"), "utf8"));

const entries = [];
function add(type, id, title, text, href) {
  entries.push({
    id: `${type}:${id}`,
    type,
    title: { fa: String(title.fa || ""), en: String(title.en || "") },
    text: { fa: String(text.fa || ""), en: String(text.en || "") },
    href
  });
}
function both(value) {
  if (Array.isArray(value)) return value.join(" ");
  return value || "";
}
function titleText(item, language) {
  return item?.title?.[language] || item?.name?.[language] || "";
}

for (const page of pages) {
  add("page", page.id, { fa: page.fa, en: page.en }, { fa: page.descFa, en: page.descEn }, page.route);
}

for (const site of [...sites, ...mapPlaces]) {
  add("site", site.id, site.name, {
    fa: `${site.description.fa} ${site.era} ${site.category}`,
    en: `${site.description.en} ${site.era} ${site.category}`
  }, `map.html?site=${encodeURIComponent(site.id)}`);
}

for (const recipe of recipes) {
  const ingredient = (language) => recipe.ingredients.map((item) => item.name[language]).join("، ");
  const steps = (language) => recipe.steps.map((step) => step[language]).join(" ");
  const tips = (language) => (recipe.tips || []).map((tip) => tip[language]).join(" ");
  add("recipe", recipe.id, recipe.name, {
    fa: `${recipe.historyNote.fa} ${recipe.region.fa} ${ingredient("fa")} ${steps("fa")} ${tips("fa")}`,
    en: `${recipe.historyNote.en} ${recipe.region.en} ${ingredient("en")} ${steps("en")} ${tips("en")}`
  }, `recipe.html?id=${encodeURIComponent(recipe.id)}`);
}

for (const post of newsPosts) {
  add("news", post.id, post.title, {
    fa: [post.summary.fa, ...post.body.fa].join(" "),
    en: [post.summary.en, ...post.body.en].join(" ")
  }, `news-article.html?id=${encodeURIComponent(post.id)}`);
}

for (const era of eras) {
  add("era", era.id, { fa: era.fa, en: era.en }, {
    fa: `${era.period.fa} ${era.textFa} ${era.highlightFa}`,
    en: `${era.period.en} ${era.textEn} ${era.highlightEn}`
  }, `era.html?id=${encodeURIComponent(era.id)}`);
}

for (const topic of cultureTopics) {
  add("culture", topic.id, topic.title, { fa: topic.intro.fa, en: topic.intro.en }, `${topic.id}.html`);
  topic.sections.forEach((section, index) => {
    add("culture", `${topic.id}-section-${index + 1}`, section.title, section.text, `${topic.id}.html#section-${index + 1}`);
  });
  if (topic.facts?.length) {
    add("culture", `${topic.id}-facts`, { fa: `دانستنی‌های ${topic.title.fa}`, en: `${topic.title.en}: key facts` }, {
      fa: topic.facts.map((fact) => fact.fa).join(" "),
      en: topic.facts.map((fact) => fact.en).join(" ")
    }, `${topic.id}.html#culture-facts-title`);
  }
  if (topic.poems?.length) {
    topic.poems.forEach((poem, index) => {
      add("culture", `${topic.id}-poem-${index + 1}`, { fa: `${poem.title.fa} · ${poem.poet.fa}`, en: `${poem.title.en} · ${poem.poet.en}` }, {
        fa: poem.verses.map((verse) => verse.fa).join(" "),
        en: poem.verses.map((verse) => verse.en).join(" ")
      }, `${topic.id}.html#culture-poems-title`);
    });
  }
}

for (const story of shahnamehStories) {
  add("story", story.id, story.title, {
    fa: `${story.intro.fa} ${story.lesson.fa} ${story.scenes.map((scene) => `${scene.title.fa} ${scene.text.fa} ${scene.originalNote.fa}`).join(" ")}`,
    en: `${story.intro.en} ${story.lesson.en} ${story.scenes.map((scene) => `${scene.title.en} ${scene.text.en} ${scene.originalNote.en}`).join(" ")}`
  }, `shahnameh.html?story=${encodeURIComponent(story.id)}`);
}

for (const group of shahnamehCatalog) {
  group.items.forEach((item, index) => {
    const href = item.storyId
      ? `shahnameh.html?story=${encodeURIComponent(item.storyId)}`
      : `shahnameh.html#catalog-${group.id}-${index}`;
    add("story", `${group.id}-${index}`, item.title, item.note, href);
  });
}

for (const instrument of instruments) {
  add("instrument", instrument.id, instrument.name, {
    fa: `${instrument.description.fa} ${instrument.howPlayed.fa} ${instrument.family}`,
    en: `${instrument.description.en} ${instrument.howPlayed.en} ${instrument.family}`
  }, `instruments.html#instrument-${instrument.id}`);
}

for (const ceremony of ceremonies) {
  add("ceremony", ceremony.id, ceremony.name, {
    fa: `${ceremony.description.fa} ${both(ceremony.traditions.fa)} ${both(ceremony.notes?.fa)}`,
    en: `${ceremony.description.en} ${both(ceremony.traditions.en)} ${both(ceremony.notes?.en)}`
  }, `ceremonies.html#ceremony-${ceremony.id}`);
}

for (const entry of hafezEntries) {
  add("hafez", entry.id, entry.reference, {
    fa: `${entry.text} ${entry.explanation.fa}`,
    en: `${entry.text} ${entry.explanation.en}`
  }, "hafez.html");
}

for (const item of haftsinItems) {
  add("haftsin", item.id, item.name, item.meaning, "haftsin.html");
}

for (const video of videos) {
  add("video", video.id, video.title, { fa: video.caption.fa, en: video.caption.en }, "downloads.html#videos");
}

const payload = {
  generated: new Date().toISOString().slice(0, 10),
  entries
};
const output = resolve(root, "src/data/searchIndex.json");
writeFileSync(output, `${JSON.stringify(payload)}\n`, "utf8");
console.log(`Wrote ${entries.length} search entries to ${output}.`);
