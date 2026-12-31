/**
 * Instrument explorer with licensed recordings, credit lines, related-instrument labels, and the documented dotar gap.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { instrumentKnowledge, instruments } from "../../js/data/instruments.js";
import { getImageDimensions } from "../data/imageDimensions.js";
import "../../css/instruments.css";

const localImages = import.meta.glob("../../img/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

const localAudio = import.meta.glob("../../media/audio/*.mp3", {
  eager: true,
  import: "default",
  query: "?url"
});

function imageUrl(file) {
  return localImages[`../../img/${file}`] || `../img/${file}`;
}

function audioUrl(file) {
  return localAudio[`../../media/audio/${file}`] || `../media/audio/${file}`;
}

const words = {
  fa: {
    title: "کاوشگر سازهای ایرانی", intro: "سازها را بر پایهٔ خانواده مقایسه کن و با سرنخ‌های نوشتاری حدس بزن.",
    family: "خانواده", all: "همه", families: { string: "زهی", wind: "بادی", percussion: "کوبه‌ای" },
    play: "شیوهٔ نواختن", description: "دربارهٔ ساز", compare: "مقایسهٔ دو ساز", first: "ساز نخست", second: "ساز دوم",
    game: "حدس بزن", start: "شروع بازی", guess: "کدام ساز با این سرنخ جور است؟", check: "بررسی پاسخ",
    right: "درست حدس زدی!", wrong: "این بار نه؛ نام ساز را در کارت‌ها ببین.", next: "سرنخ بعدی",
    noAudio: "برای این ساز هنوز ضبط دارای مجوز تأییدشده‌ای پیدا نشده است؛ بازی با سرنخ نوشتاری انجام می‌شود.",
    verification: "شرح‌ها مقدماتی‌اند و شکل و شیوهٔ نوازندگی در گونه‌های مختلف تفاوت دارد.",
    diagram: "طرح نمایشی", missingAudio: "مرورگر شما این فایل صوتی را پخش نمی‌کند.",
    knowledgeTitle: "دفترچهٔ سازها", knowledgeIntro: "چند نوشتار کوتاه دربارهٔ خانواده‌ها، ردیف، موسیقی نواحی و ساخت ساز.",
    sourceLabel: "منبع", audio: "صدا", excerpt: "گزیده",
    related: "ساز مرتبط", context: "زمینه",
    relatedTitle: "بیشتر دربارهٔ موسیقی ایران",
    indexTitle: "فهرست کوتاه سازها", indexIntro: "برای دیدن کارت کامل، نام ساز را باز کن.",
    indexName: "ساز", indexFamily: "خانواده", indexRecording: "ضبط",
    recorded: "دارد", notRecorded: "ندارد",
    audioSummary: (count, total) => `برای ${new Intl.NumberFormat("fa-IR").format(count)} ساز از ${new Intl.NumberFormat("fa-IR").format(total)} ساز، ضبط دارای مجوز با نام پدیدآورنده و منبع در دسترس است؛ قطعه‌های ساز مرتبط برچسب خورده‌اند.`
  },
  en: {
    title: "Iranian Instrument Explorer", intro: "Filter by family, compare instruments, and guess from written clues.",
    family: "Family", all: "All", families: { string: "String", wind: "Wind", percussion: "Percussion" },
    play: "How it is played", description: "About the instrument", compare: "Compare two instruments", first: "First instrument", second: "Second instrument",
    game: "Guess the instrument", start: "Start game", guess: "Which instrument matches this clue?", check: "Check answer",
    right: "That is right!", wrong: "Not this time; review the instrument cards.", next: "Next clue",
    noAudio: "No verified licensed recording has been found for this instrument yet; the game uses written clues.",
    verification: "Descriptions are introductory; instrument forms and playing methods vary between traditions.",
    diagram: "Diagram", missingAudio: "Your browser cannot play this audio file.",
    knowledgeTitle: "Instrument notes", knowledgeIntro: "Short readings on families, the radif, regional music, and instrument making.",
    sourceLabel: "Source", audio: "Audio", excerpt: "excerpt",
    related: "Related instrument", context: "Context",
    relatedTitle: "More about Iranian music",
    indexTitle: "Instrument quick reference", indexIntro: "Open an instrument name to reach its full card.",
    indexName: "Instrument", indexFamily: "Family", indexRecording: "Recording",
    recorded: "Yes", notRecorded: "No",
    audioSummary: (count, total) => `${count} of ${total} instruments have a licensed recording with credit and source; related-instrument clips are labelled.`
  }
};

// Small self-drawn line diagram per instrument family. It is decorative and
// schematic, with a bilingual aria-label, so the page still works if a photo
// is slow to load or unavailable.
function InstrumentDiagram({ instrument, label, language = "en" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" };
  let shape;
  if (instrument.diagram === "trapezoid") shape = <><path d="M22 30 88 30 104 66 8 66Z" {...common} /><path d="M18 37h78M16 45h84M13 54h89" {...common} /><path d="m31 25 8-8m37 8 8-8" {...common} /></>;
  else if (instrument.diagram === "frame-drum") shape = <><circle cx="56" cy="48" r="34" {...common} /><circle cx="56" cy="48" r="26" {...common} /><path d="m36 24 6 6m14-14v8m17-2-5 8M28 48h8m48 0h8M37 69l6-6m26 7-5-7" {...common} /></>;
  else if (instrument.diagram === "goblet-drum") shape = <><path d="M40 16h32c-1 16-6 21-7 27 0 7 11 15 16 28H31c5-13 16-21 16-28-1-6-6-11-7-27Z" {...common} /><ellipse cx="56" cy="17" rx="16" ry="5" {...common} /></>;
  else if (instrument.diagram === "flute") shape = <><path d="M19 54 94 24" {...common} /><path d="m22 48 9 23m5-31 9 23m5-30 9 23m5-30 9 23m5-30 9 23m5-30 9 23" {...common} /></>;
  else if (instrument.diagram === "bowed") shape = <><path d="M45 25c-18 4-24 34-4 43 23 10 34-10 19-23-9-8-15-6-15-20Zm15 20 24 12M37 21l38 58" {...common} /><circle cx="46" cy="47" r="2" fill="currentColor" /></>;
  else if (instrument.diagram === "bagpipe") shape = <><path d="M37 47c-15 13-6 34 19 34s34-21 19-34c-4-4-9-6-19-6s-15 2-19 6Z" {...common} /><path d="M56 41V13m-7 3h14M56 23l-15-8m15 14 17-9M47 78l-7 13m18-13 7 13" {...common} /><circle cx="38" cy="53" r="2" fill="currentColor" /><circle cx="74" cy="53" r="2" fill="currentColor" /></>;
  else shape = <><path d="M56 12v72M52 17h8M52 30h8M52 43h8M52 56h8M52 69h8" {...common} /><path d="M36 81h40" {...common} />{instrument.id === "tar" && <><path d="M43 69c-15-11-14-31 0-35 7-2 12 3 13 10 1-7 6-12 13-10 14 4 15 24 0 35-8 7-18 7-26 0Z" {...common} /><path d="M56 14v68" {...common} /></>}</>;
  return <svg className="instrument-diagram" viewBox="0 0 112 96" role="img" aria-label={`${label}: ${instrument.name[language]}`} focusable="false">{shape}</svg>;
}

export default function InstrumentsPage({ language }) {
  const text = words[language];
  const [family, setFamily] = useState("all");
  const [compareIds, setCompareIds] = useState(["tar", "ney"]);
  const [gameInstrument, setGameInstrument] = useState(null);
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  // One clip at a time: starting a clip pauses whichever clip was playing.
  const playingAudio = useRef(null);
  useEffect(() => () => {
    playingAudio.current?.pause();
  }, []);
  function handleAudioPlay(event) {
    const element = event.currentTarget;
    if (playingAudio.current && playingAudio.current !== element) {
      playingAudio.current.pause();
      playingAudio.current.currentTime = 0;
    }
    playingAudio.current = element;
  }
  // Filtering and comparison derive from the bundled records; the quiz helper
  // and audio count are computed from the same list so new instruments need no edits.
  const filtered = instruments.filter((item) => family === "all" || item.family === family);
  const compareItems = compareIds.map((id) => instruments.find((item) => item.id === id)).filter(Boolean);
  const gameOptions = useMemo(() => instruments, []);
  const audioCount = instruments.filter((instrument) => instrument.audioPath).length;

  // Instrument "listen and guess" game: pick a random instrument and reset the
  // guess and feedback; the check compares the chosen id with the answer.
  function startGame() {
    const next = instruments[Math.floor(Math.random() * instruments.length)];
    setGameInstrument(next);
    setGuess("");
    setFeedback("");
  }

  return (
    <>
      <PageHero language={language} pageId="instruments" title={text.title} description={text.intro} />
      <div className="instruments-main">
        <p className="instrument-note" role="note">{text.verification}</p>
        <p className="instrument-note instrument-audio-summary" role="note">{text.audioSummary(audioCount, instruments.length)}</p>
        <section className="instrument-filter" aria-label={text.family}>
          <label htmlFor="instrument-family">{text.family}</label>
          <select id="instrument-family" value={family} onChange={(event) => setFamily(event.target.value)}>
            <option value="all">{text.all}</option>
            {Object.entries(text.families).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </section>
        <section className="instrument-table-wrap" aria-labelledby="instrument-table-title">
          <h2 id="instrument-table-title">{text.indexTitle}</h2>
          <p className="instrument-table-intro">{text.indexIntro}</p>
          <div className="instrument-table-scroll">
            <table className="instrument-table">
              <thead>
                <tr>
                  <th scope="col">{text.indexName}</th>
                  <th scope="col">{text.indexFamily}</th>
                  <th scope="col">{text.indexRecording}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((instrument) => (
                  <tr key={instrument.id}>
                    <th scope="row"><a href={`#instrument-${instrument.id}`}>{instrument.name[language]}</a></th>
                    <td>{text.families[instrument.family]}</td>
                    <td>
                      <span className={instrument.audioPath ? "is-recorded" : "is-missing"}>
                        {instrument.audioPath ? `${text.recorded} ♪` : text.notRecorded}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <div className="instrument-grid">
          {filtered.map((instrument) => (
            <article className="instrument-card" id={`instrument-${instrument.id}`} key={instrument.id}>
              <figure className="instrument-photo">
                <img {...getImageDimensions(instrument.photo)} src={imageUrl(instrument.photo)} alt={instrument.photoAlt[language]} loading="lazy" decoding="async" />
              </figure>
              <p className="instrument-family">{text.families[instrument.family]}</p>
              <h2>{instrument.name[language]}</h2>
              <h3>{text.play}</h3><p>{instrument.howPlayed[language]}</p>
              <h3>{text.description}</h3><p>{instrument.description[language]}</p>
              {instrument.audioPath
                ? <div className="instrument-audio">
                  <audio controls preload="none" src={audioUrl(instrument.audioPath)} onPlay={handleAudioPlay}>{text.missingAudio}</audio>
                  {instrument.credits.audio && (
                    <small className="instrument-audio-credit">
                      <strong>{text.audio}:</strong>{" "}
                      <a href={instrument.credits.audio.source} target="_blank" rel="noreferrer">{instrument.credits.audio.credit}</a>
                      {instrument.credits.audio.excerpt ? ` · ${text.excerpt}` : ""}
                      <span className="instrument-audio-title">{instrument.credits.audio.title[language]}</span>
                      {instrument.credits.audio.relation && (
                        <span className="instrument-audio-relation">{text.related}: {instrument.credits.audio.relation[language]}</span>
                      )}
                      {instrument.credits.audio.context && (
                        <span className="instrument-audio-context">{text.context}: {instrument.credits.audio.context[language]}</span>
                      )}
                    </small>
                  )}
                </div>
                : <p className="instrument-audio-note">{instrument.audioNote ? instrument.audioNote[language] : text.noAudio}</p>}
              <small><a href={instrument.credits.imageSource} target="_blank" rel="noreferrer">{instrument.credits.image}</a></small>
            </article>
          ))}
        </div>
        <section className="instrument-knowledge" aria-labelledby="instrument-knowledge-title">
          <h2 id="instrument-knowledge-title">{text.knowledgeTitle}</h2>
          <p className="instrument-knowledge-intro">{text.knowledgeIntro}</p>
          <div className="instrument-knowledge-grid">
            {instrumentKnowledge.map((note) => (
              <article id={`instrument-knowledge-${note.id}`} key={note.id}>
                <h3>{note.title[language]}</h3>
                {note.paragraphs[language].map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                <a href={note.source.url} target="_blank" rel="noreferrer">{text.sourceLabel}: {note.source.label} ↗</a>
              </article>
            ))}
          </div>
        </section>
        <section className="instrument-compare" aria-labelledby="instrument-compare-title">
          <h2 id="instrument-compare-title">{text.compare}</h2>
          {[0, 1].map((index) => (
            <label key={index}>{index === 0 ? text.first : text.second}
              <select value={compareIds[index]} onChange={(event) => setCompareIds((current) => current.map((id, i) => i === index ? event.target.value : id))}>
                {instruments.map((instrument) => <option key={instrument.id} value={instrument.id}>{instrument.name[language]}</option>)}
              </select>
            </label>
          ))}
          <div className="instrument-comparison">
            {compareItems.map((instrument) => <article key={instrument.id}><h3>{instrument.name[language]}</h3><p>{text.families[instrument.family]}</p><p>{instrument.howPlayed[language]}</p><p>{instrument.description[language]}</p></article>)}
          </div>
        </section>
        <section className="instrument-game" aria-labelledby="instrument-game-title">
          <div className="instrument-game-heading"><h2 id="instrument-game-title">{text.game}</h2><button type="button" onClick={startGame}>{text.start}</button></div>
          {gameInstrument && <>
            <p>{text.guess}</p>
            <InstrumentDiagram instrument={gameInstrument} label={text.diagram} language={language} />
            <p className="instrument-clue">{gameInstrument.description[language]} {gameInstrument.howPlayed[language]}</p>
            <div className="instrument-guess-options">
              {gameOptions.map((item) => <button key={item.id} type="button" aria-pressed={guess === item.id} onClick={() => { setGuess(item.id); setFeedback(item.id === gameInstrument.id ? "right" : "wrong"); }}>{item.name[language]}</button>)}
            </div>
            {feedback && <p role="status" aria-live="polite" className={feedback === "right" ? "is-correct" : "is-wrong"}>{text[feedback]}</p>}
            {feedback && <button type="button" onClick={startGame}>{text.next}</button>}
          </>}
        </section>
        <section className="instrument-related" aria-labelledby="instrument-related-title">
          <h2 id="instrument-related-title">{text.relatedTitle}</h2>
          <RelatedLinks language={language} pageId="instruments" ids={["music", "crafts", "culture", "map"]} />
        </section>
      </div>
    </>
  );
}
