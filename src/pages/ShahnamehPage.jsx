import React, { useMemo, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { readShahnamehProgress, saveShahnamehProgress } from "../../js/shahnameh.js";
import { shahnamehStories } from "../../js/data/shahnameh.js";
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
    verify: "نیازمند راستی‌آزمایی",
    lesson: "برداشت پایانی", sources: "منابع برای بررسی",
    saved: "آخرین صحنه روی همین دستگاه ذخیره شد.",
    saveError: "ذخیرهٔ پیشرفت در این مرورگر ممکن نشد؛ می‌توانی بدون ذخیره ادامه بدهی.",
    noStory: "این صحنه پیدا نشد."
  },
  en: {
    title: "Shahnameh Story Theater",
    intro: "Explore branching paths: follow the traditional account or try clearly marked what-if alternatives.",
    choose: "Choose a story to begin",
    begin: "Begin story", resume: "Resume last scene", restart: "Restart story",
    back: "Back to stories", progress: "Story progress", map: "Story map",
    visited: "Visited", notVisited: "Not visited yet", traditional: "Traditional account",
    whatIf: "What if?", original: "What the traditional account tells",
    verify: "Needs verification",
    lesson: "Closing thought", sources: "References to check",
    saved: "Your last scene was saved on this device.",
    saveError: "Progress could not be saved in this browser; you can continue without saving.",
    noStory: "This scene could not be found."
  }
};

function localizedNumber(value, language) {
  return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(value);
}

export default function ShahnamehPage({ language }) {
  const text = words[language];
  const [storedProgress, setStoredProgress] = useState(() => readShahnamehProgress(shahnamehStories));
  const [storyId, setStoryId] = useState("");
  const [sceneId, setSceneId] = useState("");
  const [visited, setVisited] = useState([]);
  const [status, setStatus] = useState("");
  const story = shahnamehStories.find((item) => item.id === storyId);
  const scene = story?.scenes.find((item) => item.id === sceneId);
  const visitedSet = useMemo(() => new Set(visited), [visited]);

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
  }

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
                return (
                  <article className="shahnameh-story-card" key={item.id}>
                    <span className="shahnameh-card-mark" aria-hidden="true">پ</span>
                    <p className="section-kicker">{text.verify}</p>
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
                <output>{localizedNumber(visitedSet.size, language)} / {localizedNumber(story.scenes.length, language)}</output>
              </div>
              <progress max={story.scenes.length} value={visitedSet.size} aria-label={text.progress}>
                {Math.round((visitedSet.size / story.scenes.length) * 100)}%
              </progress>
            </section>

            <div className="shahnameh-reading-layout">
              <article className={`shahnameh-scene${scene.whatIf ? " is-what-if" : ""}`}>
                <div className="shahnameh-scene-top">
                  <span>{scene.whatIf ? text.whatIf : text.traditional}</span>
                  <span>{text.verify}</span>
                </div>
                <figure className="shahnameh-illustration">
                  <div className="shahnameh-illustration-art" aria-hidden="true">
                    <span>✦</span><i /><b />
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
                            <span>{text.verify}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {scene.choices.length > 0 && (
                    <div className="shahnameh-choices" aria-label={language === "fa" ? "انتخاب مسیر بعدی" : "Choose the next path"}>
                      {scene.choices.map((choice, index) => (
                        <button
                          className={`shahnameh-choice${choice.type === "what-if" ? " is-what-if" : ""}`}
                          type="button"
                          key={`${choice.targetId}-${index}`}
                          onClick={() => visitScene(choice.targetId)}
                        >
                          <span>{choice.type === "what-if" ? text.whatIf : text.traditional}</span>
                          <strong>{choice.label[language]}</strong>
                          <i aria-hidden="true">↗</i>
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
                    <li className={`${visitedSet.has(item.id) ? "is-visited" : ""}${item.id === scene.id ? " is-current" : ""}`} key={item.id}>
                      <button
                        type="button"
                        disabled={!visitedSet.has(item.id)}
                        aria-label={`${item.title[language]} — ${visitedSet.has(item.id) ? text.visited : text.notVisited}`}
                        aria-current={item.id === scene.id ? "step" : undefined}
                        onClick={() => visitScene(item.id)}
                      >
                        <span>{localizedNumber(index + 1, language)}</span>
                        <span>{item.title[language]}</span>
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
      </section>
    </>
  );
}
