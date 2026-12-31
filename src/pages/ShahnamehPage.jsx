/**
 * Branching Shahnameh retellings with clearly labelled fictional paths and keyboard controls.
 */
import React, { useEffect, useMemo, useState } from "react";
import { Input, Segmented, Tag, Timeline } from "antd";
import PageHero from "../components/PageHero.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { readShahnamehProgress, saveShahnamehProgress } from "../../js/shahnameh.js";
import { shahnamehCatalog, shahnamehStories } from "../../js/data/shahnameh.js";
import { shahnamehPhotos } from "../data/shahnamehPhotos.js";
import { shahnamehExtras } from "../data/shahnamehExtras.js";
import "../../css/shahnameh.css";

const words = {
  fa: {
    title: "نمایشگاه داستان‌های شاهنامه",
    intro: "در مسیرهای انتخابی قدم بزن؛ راه اصلی روایت را دنبال کن و شاخه‌های «چه می‌شد اگر» را جداگانه ببین.",
    choose: "داستانی را برای آغاز برگزین",
    begin: "آغاز داستان", resume: "ادامه از آخرین صحنه", restart: "شروع دوباره",
    back: "بازگشت به داستان‌ها", progress: "پیشرفت داستان", map: "نقشهٔ داستان",
    visited: "دیده‌شده", notVisited: "هنوز دیده نشده", traditional: "مسیر روایت اصلی",
    whatIf: "چه می‌شد اگر؟", original: "روایت اصلی می‌گوید",
    verify: "منبع",
    retelling: "روایت نمایشی",
    lesson: "برداشت پایانی", sources: "منابع برای بررسی",
    saved: "آخرین صحنه روی همین دستگاه ذخیره شد.",
    saveError: "ذخیرهٔ پیشرفت در این مرورگر ممکن نشد؛ می‌توانی بدون ذخیره ادامه بدهی.",
    continueStory: "ادامهٔ داستان", nextScene: "صحنهٔ بعد", artwork: "نگارهٔ تاریخی",
    noStory: "این صحنه پیدا نشد.",
    catalogTitle: "فهرست داستان‌ها و نبردها", catalogIntro: "چرخه‌های شاهنامه را یک‌جا ببین؛ هر مدخلی که روایت تعاملی دارد، مستقیم باز می‌شود.",
    catalogOpen: "باز کردن روایت", catalogStory: "روایت تعاملی", catalogNote: "در فهرست",
    catalogSearch: "جست‌وجو در نام و خلاصهٔ مدخل‌ها", catalogAll: "همه", catalogEmpty: "مدخلی با این جست‌وجو پیدا نشد.",
    catalogResults: "مدخل", relatedTitle: "بیشتر در این بخش"
  },
  en: {
    title: "Shahnameh Story Theater",
    intro: "Explore branching paths: follow the traditional account or try clearly marked what-if alternatives.",
    choose: "Choose a story to begin",
    begin: "Begin story", resume: "Resume last scene", restart: "Restart story",
    back: "Back to stories", progress: "Story progress", map: "Story map",
    visited: "Visited", notVisited: "Not visited yet", traditional: "Traditional account",
    whatIf: "What if?", original: "What the traditional account tells",
    verify: "Source",
    retelling: "Story theatre",
    lesson: "Closing thought", sources: "References",
    saved: "Your last scene was saved on this device.",
    saveError: "Progress could not be saved in this browser; you can continue without saving.",
    continueStory: "Continue the story", nextScene: "Next scene", artwork: "Historical painting",
    noStory: "This scene could not be found.",
    catalogTitle: "Stories and battles index", catalogIntro: "Browse the Shahnameh cycles in one place; entries with a story theatre open directly.",
    catalogOpen: "Open story", catalogStory: "Story theatre", catalogNote: "Index entry",
    catalogSearch: "Search entry names and summaries", catalogAll: "All", catalogEmpty: "No entry matches this search.",
    catalogResults: "entries", relatedTitle: "More in this section"
  }
};

function localizedNumber(value, language) {
  return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(value);
}

function normalizeCatalog(value) {
  return String(value ?? "")
    .toLocaleLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[\u064A\u0649]/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function SceneIllustration({ sceneId, motif: motifName }) {
  const sceneKind = motifName || {
    meeting: "gate",
    token: "relic",
    growing: "traveler",
    march: "armies",
    duel: "duel",
    recognition: "relic",
    "what-if-departure": "road",
    "what-if-token": "relic",
    "what-if-names": "traveler",
    "what-if-truce": "shields",
    rise: "palace",
    hardship: "forge",
    protest: "apron",
    banner: "banner",
    alliance: "companions",
    ending: "mountain",
    "what-if-gathering": "town",
    "what-if-alone": "forge",
    "what-if-wait": "road"
  }[sceneId] || "mountain";

  let motif;
  if (sceneKind === "gate") motif = <>
    <path d="M206 236V143a114 114 0 0 1 228 0v93" className="art-gold-outline" />
    <path d="M244 236v-83a76 76 0 0 1 152 0v83" className="art-arch-inner" />
    <path d="M182 237h276M280 237l54-60 54 60" className="art-road" />
    <circle cx="334" cy="118" r="8" className="art-star" />
  </>;
  else if (sceneKind === "relic") motif = <>
    <path d="M204 224c40-47 221-47 261 0l-28 35H232z" className="art-cloth" />
    <ellipse cx="334" cy="174" rx="50" ry="66" className="art-relic" />
    <ellipse cx="334" cy="174" rx="31" ry="45" className="art-relic-hole" />
    <path d="M334 107v-25m0 184v-22m-80-48h25m112 0h25" className="art-gold-outline" />
  </>;
  else if (sceneKind === "traveler" || sceneKind === "companions") motif = <>
    <path d="m105 238 122-111 72 69 84-100 151 142z" className="art-mountain-back" />
    <path d="m308 238 99-92 128 92z" className="art-mountain-front" />
    <path d="M132 250c91-45 147-7 214-24 47-12 81-47 161-25" className="art-road" />
    {[sceneKind === "companions" ? 279 : 333, ...(sceneKind === "companions" ? [365, 407] : [])].map((x, index) => (
      <g className="art-figure" key={x} transform={`translate(${x} ${index === 0 ? 0 : 4})`}>
        <circle cx="0" cy="170" r="12" /><path d="M-14 186q14-12 28 0v43h-28z" />
      </g>
    ))}
  </>;
  else if (sceneKind === "armies" || sceneKind === "shields") motif = <>
    <path d="M105 235h458" className="art-road" />
    {[0, 1, 2, 3].map((index) => (
      <g key={`left-${index}`} transform={`translate(${150 + index * 36} ${170 + (index % 2) * 28})`}>
        <path d="M0-27q25-4 30 3v23q-2 23-15 30Q1 20 0-1z" className="art-shield-left" />
        <path d="M15-20v40" className="art-shield-line" />
      </g>
    ))}
    {[0, 1, 2, 3].map((index) => (
      <g key={`right-${index}`} transform={`translate(${389 + index * 36} ${170 + (index % 2) * 28})`}>
        <path d="M0-27q25-4 30 3v23q-2 23-15 30Q1 20 0-1z" className="art-shield-right" />
        <path d="M15-20v40" className="art-shield-line" />
      </g>
    ))}
    {sceneKind === "shields" && <path d="M220 125 452 245M452 125 220 245" className="art-sword" />}
  </>;
  else if (sceneKind === "duel") motif = <>
    <path d="M205 102 456 237M456 102 205 237" className="art-sword" />
    <path d="m260 179 36-26 34 27-4 50q-28 28-61 0zM338 179l36-26 34 27-4 50q-28 28-61 0z" className="art-duel-shield" />
    <circle cx="335" cy="164" r="9" className="art-star" />
  </>;
  else if (sceneKind === "road") motif = <>
    <path d="M334 251 277 151 214 85M334 251l48-101 82-66" className="art-road art-road-glow" />
    <path d="M334 251 317 146l17-68" className="art-road" />
    <circle cx="215" cy="84" r="7" className="art-star" />
    <circle cx="445" cy="85" r="7" className="art-star" />
    <circle cx="334" cy="77" r="7" className="art-star" />
  </>;
  else if (sceneKind === "palace") motif = <>
    <path d="M170 230V135l164-82 164 82v95z" className="art-palace" />
    <path d="M195 137h278M215 228V148m54 80V148m54 80V148m54 80V148m54 80V148" className="art-column" />
    <path d="M218 135h236l-120-61z" className="art-roof" />
    <path d="M303 230v-49a31 31 0 0 1 62 0v49" className="art-door" />
    <path d="M234 101c-15-20 1-30 10-38 2 15 16 24 0 38m180 0c-15-20 1-30 10-38 2 15 16 24 0 38" className="art-serpent" />
  </>;
  else if (sceneKind === "forge") motif = <>
    <path d="M224 220h222l-25 26H251z" className="art-anvil" />
    <path d="M256 218v-29h158v29" className="art-anvil-top" />
    <path d="m284 117 45 45m-9-53 28 8-11 27" className="art-hammer" />
    <path d="M335 167v22m-23-18 9 14m39-11-9 13" className="art-spark" />
  </>;
  else if (sceneKind === "apron") motif = <>
    <path d="M286 104h96l-11 36 51 24-19 83H265l-19-83 51-24z" className="art-apron" />
    <path d="M286 105c-2-29 94-29 96 0m-48 38v96m-54-65h108" className="art-gold-outline" />
    <path d="m217 224 26-40m-23 27 44 14" className="art-hammer" />
  </>;
  else if (sceneKind === "banner") motif = <>
    <path d="M251 239V73" className="art-banner-pole" />
    <path d="M253 79h159l-30 36 30 36H253z" className="art-banner-cloth" />
    <path d="M279 98h90m-90 18h63m-63 18h80" className="art-gold-outline" />
    <path d="M218 241h70" className="art-road" />
  </>;
  else if (sceneKind === "town") motif = <>
    <path d="M125 231V160l61-45 61 45v71zm215 0v-85l75-54 75 54v85z" className="art-town" />
    <path d="M152 230v-45h25v45m155 0v-53h33v53m66 0v-47h30v47" className="art-door" />
    {[230, 279, 386, 443].map((x, index) => <circle key={x} cx={x} cy={index % 2 ? 193 : 201} r="8" className="art-figure-head" />)}
    <path d="M110 240h418" className="art-road" />
  </>;
  else motif = <>
    <path d="m80 244 145-116 74 68 89-99 174 147z" className="art-mountain-back" />
    <path d="m271 245 95-95 122 95z" className="art-mountain-front" />
    <circle cx="461" cy="91" r="35" className="art-sun" />
    <path d="M117 245h410" className="art-road" />
  </>;

  return (
    <svg className="shahnameh-artwork" viewBox="0 0 640 300" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="story-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d3437" />
          <stop offset=".58" stopColor="#234d5a" />
          <stop offset="1" stopColor="#182c49" />
        </linearGradient>
        <radialGradient id="story-glow" cx=".5" cy="1" r=".8">
          <stop offset="0" stopColor="#dba85a" stopOpacity=".36" />
          <stop offset="1" stopColor="#dba85a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="300" fill="url(#story-sky)" />
      <rect width="640" height="300" fill="url(#story-glow)" />
      <path d="M45 47h550M45 253h550" className="art-frame" />
      <path d="m58 47 16 16m492-16-16 16m-492 190 16-16m492 16-16-16" className="art-frame" />
      <g className={`art-motif art-${sceneKind}`}>{motif}</g>
      <g className="art-stars" aria-hidden="true">
        <path d="M110 90v10m-5-5h10M528 93v10m-5-5h10" />
      </g>
    </svg>
  );
}

export default function ShahnamehPage({ language }) {
  const text = words[language];
  const [storedProgress, setStoredProgress] = useState(() => readShahnamehProgress(shahnamehStories));
  const [storyId, setStoryId] = useState("");
  const [sceneId, setSceneId] = useState("");
  const [visited, setVisited] = useState([]);
  const [status, setStatus] = useState("");
  const [catalogQuery, setCatalogQuery] = useState("");
  const [catalogGroup, setCatalogGroup] = useState("all");
  const story = shahnamehStories.find((item) => item.id === storyId);
  const scene = story?.scenes.find((item) => item.id === sceneId);
  const storyPhoto = story ? shahnamehPhotos[story.id] : null;
  const visitedSet = useMemo(() => new Set(visited), [visited]);
  const catalogNeedle = normalizeCatalog(catalogQuery);
  const filteredCatalog = useMemo(() => shahnamehCatalog
    .filter((group) => catalogGroup === "all" || group.id === catalogGroup)
    .map((group) => ({
      ...group,
      entries: group.items
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => !catalogNeedle || normalizeCatalog(`${item.title.fa} ${item.title.en} ${item.note.fa} ${item.note.en}`).includes(catalogNeedle))
    }))
    .filter((group) => group.entries.length), [catalogGroup, catalogNeedle]);
  const catalogTotal = filteredCatalog.reduce((sum, group) => sum + group.entries.length, 0);

  function persistProgress(activeStory, activeSceneId, nextVisited) {
    const saved = saveShahnamehProgress(activeStory.id, activeSceneId, nextVisited);
    setStoredProgress((current) => ({
      records: {
        ...current.records,
        ...(saved ? { [activeStory.id]: { sceneId: activeSceneId, visited: nextVisited } } : {})
      },
      failed: !saved
    }));
    setStatus(saved ? "saved" : "saveError");
  }

  function openStory(activeStory, resume = true) {
    const saved = resume ? storedProgress.records[activeStory.id] : null;
    const nextSceneId = saved?.sceneId || activeStory.startSceneId;
    const nextVisited = saved?.visited?.length ? saved.visited : [activeStory.startSceneId];
    setStoryId(activeStory.id);
    setSceneId(nextSceneId);
    setVisited(nextVisited);
    persistProgress(activeStory, nextSceneId, nextVisited);
    const url = new URL(window.location.href);
    url.searchParams.set("story", activeStory.id);
    window.history.replaceState({}, "", url);
  }

  function visitScene(nextSceneId) {
    if (!story?.scenes.some((item) => item.id === nextSceneId)) {
      setStatus("noStory");
      return;
    }
    const nextVisited = [...new Set([...visited, nextSceneId])];
    setSceneId(nextSceneId);
    setVisited(nextVisited);
    persistProgress(story, nextSceneId, nextVisited);
  }

  function restartStory() {
    if (!story) return;
    const nextVisited = [story.startSceneId];
    setSceneId(story.startSceneId);
    setVisited(nextVisited);
    persistProgress(story, story.startSceneId, nextVisited);
  }

  function returnToStories() {
    setStoryId("");
    setSceneId("");
    setVisited([]);
    setStatus("");
    const url = new URL(window.location.href);
    url.searchParams.delete("story");
    window.history.replaceState({}, "", url);
  }

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("story");
    const found = shahnamehStories.find((item) => item.id === requested);
    if (found) openStory(found);
    // The requested story is read once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <PageHero language={language} pageId="shahnameh" title={text.title} description={text.intro} />
      <section className="shahnameh-main" aria-label={text.title}>
        {!story && (
          <section aria-labelledby="shahnameh-choose">
            <h2 id="shahnameh-choose">{text.choose}</h2>
            <div className="shahnameh-story-grid">
              {shahnamehStories.map((item) => {
                const hasSaved = Boolean(storedProgress.records[item.id]);
                const photo = shahnamehPhotos[item.id];
                return (
                  <article className="shahnameh-story-card" key={item.id}>
                    {photo && (
                      <figure className="shahnameh-story-card-art">
                        <img src={photo.src} alt={photo.alt[language]} loading="lazy" decoding="async" />
                        <figcaption><a href={photo.source} target="_blank" rel="noreferrer">{photo.credit} · {photo.license} ↗</a></figcaption>
                      </figure>
                    )}
                    <span className="shahnameh-card-mark" aria-hidden="true">✦</span>
                    <p className="section-kicker">{text.retelling}</p>
                    <h3>{item.title[language]}</h3>
                    <p>{item.intro[language]}</p>
                    <span className="shahnameh-scene-count">
                      {localizedNumber(item.scenes.length, language)} {language === "fa" ? "صحنهٔ انتخابی" : "branching scenes"}
                    </span>
                    <div className="shahnameh-actions">
                      <button className="button button-gold" type="button" onClick={() => openStory(item)}>
                        {hasSaved ? text.resume : text.begin}
                      </button>
                      {hasSaved && <button className="button button-secondary" type="button" onClick={() => openStory(item, false)}>{text.restart}</button>}
                    </div>
                  </article>
                );
              })}
            </div>

            <section className="shahnameh-catalog" aria-labelledby="shahnameh-catalog-heading">
              <div className="shahnameh-catalog-heading">
                <p className="section-kicker">{language === "fa" ? "از اسطوره تا حماسه" : "From myth to epic"}</p>
                <h2 id="shahnameh-catalog-heading">{text.catalogTitle}</h2>
                <p>{text.catalogIntro}</p>
              </div>
              <div className="shahnameh-catalog-controls">
                <Input
                  allowClear
                  className="shahnameh-catalog-search"
                  value={catalogQuery}
                  onChange={(event) => setCatalogQuery(event.target.value)}
                  placeholder={text.catalogSearch}
                  aria-label={text.catalogSearch}
                />
                <Segmented
                  className="shahnameh-catalog-segments"
                  value={catalogGroup}
                  onChange={(value) => setCatalogGroup(value)}
                  options={[
                    { label: text.catalogAll, value: "all" },
                    ...shahnamehCatalog.map((group) => ({ label: group.title[language], value: group.id }))
                  ]}
                />
                <output className="shahnameh-catalog-count" aria-live="polite">
                  {localizedNumber(catalogTotal, language)} {text.catalogResults}
                </output>
              </div>
              {catalogTotal === 0
                ? <p className="shahnameh-catalog-empty">{text.catalogEmpty}</p>
                : <div className="shahnameh-catalog-grid">
                  {filteredCatalog.map((group) => (
                    <article className="shahnameh-catalog-group" key={group.id}>
                      <div className="shahnameh-catalog-group-heading">
                        <h3>{group.title[language]}</h3>
                        <span>{localizedNumber(group.entries.length, language)}</span>
                      </div>
                      <Timeline
                        items={group.entries.map(({ item, index }) => {
                          const linkedStory = item.storyId
                            ? shahnamehStories.find((candidate) => candidate.id === item.storyId)
                            : null;
                          return {
                            key: `${group.id}-${index}`,
                            color: linkedStory ? "green" : "gray",
                            content: (
                              <div className="shahnameh-catalog-item" id={`catalog-${group.id}-${index}`}>
                                <div className="shahnameh-catalog-item-heading">
                                  <h4>{item.title[language]}</h4>
                                  <Tag color={linkedStory ? "gold" : undefined}>
                                    {linkedStory ? text.catalogStory : text.catalogNote}
                                  </Tag>
                                </div>
                                <p>{item.note[language]}</p>
                                {linkedStory && (
                                  <button type="button" className="shahnameh-catalog-open" onClick={() => openStory(linkedStory)}>
                                    {text.catalogOpen} <span aria-hidden="true">{language === "fa" ? "←" : "→"}</span>
                                  </button>
                                )}
                              </div>
                            )
                          };
                        })}
                      />
                    </article>
                  ))}
                </div>}
            </section>
          </section>
        )}

        {story && scene && (
          <>
            <div className="shahnameh-reading-heading">
              <button className="shahnameh-back" type="button" onClick={returnToStories}>← {text.back}</button>
              <h2>{story.title[language]}</h2>
              <button className="shahnameh-restart" type="button" onClick={restartStory}>{text.restart}</button>
            </div>

            <section className="shahnameh-progress-card" aria-label={text.progress}>
              <div className="shahnameh-progress-label">
                <span>{text.progress}</span>
                <output dir="ltr">{localizedNumber(visitedSet.size, language)} / {localizedNumber(story.scenes.length, language)}</output>
              </div>
              <progress max={story.scenes.length} value={visitedSet.size} aria-label={text.progress}>
                {Math.round((visitedSet.size / story.scenes.length) * 100)}%
              </progress>
            </section>

            {storyPhoto && (
              <figure className="shahnameh-story-banner">
                <img src={storyPhoto.src} alt={storyPhoto.alt[language]} loading="lazy" decoding="async" />
                <figcaption>
                  <span>{text.artwork}</span>
                  <strong>{storyPhoto.title[language]}</strong>
                  <a href={storyPhoto.source} target="_blank" rel="noreferrer">{storyPhoto.credit} · {storyPhoto.license} ↗</a>
                </figcaption>
              </figure>
            )}
            {shahnamehExtras[story.id] && (
              <figure className="shahnameh-story-banner shahnameh-story-extra">
                <img src={shahnamehExtras[story.id].src} alt={`${text.artwork}: ${story.title[language]}`} loading="lazy" decoding="async" />
                <figcaption>
                  <span>{text.artwork}</span>
                  <a href={shahnamehExtras[story.id].source} target="_blank" rel="noreferrer">{shahnamehExtras[story.id].credit} ↗</a>
                </figcaption>
              </figure>
            )}

            <div className="shahnameh-reading-layout">
              <article className={`shahnameh-scene${scene.whatIf ? " is-what-if" : ""}`}>
                <div className="shahnameh-scene-top">
                  <span>{scene.whatIf ? text.whatIf : text.traditional}</span>
                  <span>{text.retelling}</span>
                </div>
                <figure className="shahnameh-illustration" key={scene.id}>
                  <div className={`shahnameh-illustration-art${scene.whatIf ? " is-what-if" : ""}`}>
                    <SceneIllustration sceneId={scene.id} motif={scene.motif} />
                  </div>
                  <figcaption>{scene.illustration[language]}</figcaption>
                </figure>
                <div className="shahnameh-scene-copy">
                  <h3>{scene.title[language]}</h3>
                  <p>{scene.text[language]}</p>
                  <aside className="shahnameh-original-note">
                    <h4>{text.original}</h4>
                    <p>{scene.originalNote[language]}</p>
                  </aside>
                  {scene.ending && (
                    <section className="shahnameh-ending">
                      <h4>{text.lesson}</h4>
                      <p>{story.lesson[language]}</p>
                      <h4>{text.sources}</h4>
                      <ul>
                        {story.sources.map((source) => (
                          <li key={source.url}>
                            <a href={source.url} target="_blank" rel="noreferrer">{source.title[language]} ↗</a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {scene.choices.length > 0 && (
                    <div className="shahnameh-choices" aria-label={language === "fa" ? "انتخاب مسیر بعدی" : "Choose the next path"}>
                      {scene.choices.map((choice, index) => (
                        <button
                          className={`shahnameh-choice${choice.type === "what-if" ? " is-what-if" : " is-continue"}`}
                          type="button"
                          key={`${choice.targetId}-${index}`}
                          onClick={() => visitScene(choice.targetId)}
                        >
                          <span>{choice.type === "what-if" ? text.whatIf : `${text.continueStory} · ${text.nextScene}`}</span>
                          <strong>{choice.label[language]}</strong>
                          <i aria-hidden="true">{choice.type === "what-if" ? "↗" : language === "fa" ? "←" : "→"}</i>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>

              <aside className="shahnameh-story-map" aria-labelledby="shahnameh-map-heading">
                <h3 id="shahnameh-map-heading">{text.map}</h3>
                <ol>
                  {story.scenes.map((item, index) => (
                    <li className={`${visitedSet.has(item.id) ? "is-visited" : ""}${item.id === scene.id ? " is-current" : ""}${item.whatIf ? " is-what-if" : ""}`} key={item.id}>
                      <button
                        type="button"
                        disabled={!visitedSet.has(item.id)}
                        aria-label={`${item.title[language]}${item.whatIf ? ` — ${text.whatIf}` : ""} — ${visitedSet.has(item.id) ? text.visited : text.notVisited}`}
                        aria-current={item.id === scene.id ? "step" : undefined}
                        onClick={() => visitScene(item.id)}
                      >
                        <span>{localizedNumber(index + 1, language)}</span>
                        <span>{item.title[language]}</span>
                        {item.whatIf && <span className="shahnameh-node-tag">{text.whatIf}</span>}
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="shahnameh-status" role="status" aria-live="polite">
                  {storedProgress.failed ? text.saveError : status ? text[status] : ""}
                </p>
              </aside>
            </div>
          </>
        )}
        <section className="shahnameh-related" aria-labelledby="shahnameh-related-title">
          <h2 id="shahnameh-related-title">{text.relatedTitle}</h2>
          <RelatedLinks language={language} pageId="shahnameh" ids={["map", "poetry", "culture", "quiz"]} />
        </section>
      </section>
    </>
  );
}
