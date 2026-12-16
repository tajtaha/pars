/**
 * Video stills with captions, transcripts, and credits.
 */
import React from "react";
import { videos } from "../data/videos.js";
import { videoTranscripts } from "../data/videoTranscripts.js";
import "../../css/videos.css";

const localMedia = import.meta.glob("../../media/*.{mp4,webp}", {
  eager: true,
  import: "default",
  query: "?url"
});

const localCaptions = import.meta.glob("../../media/captions/*.vtt", {
  eager: true,
  import: "default",
  query: "?url&no-inline"
});

function mediaUrl(file) {
  return localMedia[`../../media/${file}`] || `../media/${file}`;
}

function captionUrl(file) {
  return localCaptions[`../../media/captions/${file}`] || `../media/captions/${file}`;
}

function formatTime(seconds) {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

const labels = {
  fa: { transcript: "شرح صحنه‌ها", download: "بارگیری ویدیو", captions: "زیرنویس صحنه‌ها" },
  en: { transcript: "Scene transcript", download: "Download video", captions: "Scene captions" }
};

export default function VideoGallery({ language, topic, ids, heading, note, className = "", id = "video-gallery" }) {
  const list = ids
    ? ids.map((videoId) => videos.find((video) => video.id === videoId)).filter(Boolean)
    : topic
      ? videos.filter((video) => video.topics.includes(topic))
      : videos;
  if (!list.length) return null;
  const isEnglish = language === "en";
  const text = labels[language];

  return (
    <section className={`video-gallery ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{heading}</h2>
      {note && <p className="video-gallery-note">{note}</p>}
      <div className="video-grid">
        {list.map((video) => (
          <figure className="video-card" key={video.id}>
            <video controls preload="none" playsInline width={video.width} height={video.height} poster={mediaUrl(video.poster)}>
              <source src={mediaUrl(video.file)} type="video/mp4" />
              {video.captions && Object.entries(video.captions).map(([languageCode, file]) => (
                <track
                  key={languageCode}
                  kind="captions"
                  src={captionUrl(file)}
                  srcLang={languageCode}
                  label={languageCode === "fa" ? "فارسی" : "English"}
                  default={languageCode === language}
                />
              ))}
            </video>
            <figcaption>
              <strong>{video.title[language]}</strong>
              <span>
                {video.caption[language]}{" "}
                <a href={video.source} target="_blank" rel="noreferrer">{video.credit}</a>
              </span>
              <div className="video-links">
                <a href={mediaUrl(video.file)} download>{text.download}</a>
                {videoTranscripts[video.id]?.[language]?.length > 0 && (
                  <details className="video-transcript">
                    <summary>{text.transcript}</summary>
                    <ol>
                      {videoTranscripts[video.id][language].map((cue) => (
                        <li key={cue.start}><time>{formatTime(cue.start)}</time><span>{cue.text}</span></li>
                      ))}
                    </ol>
                  </details>
                )}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="video-caption-note" role="note">
        {isEnglish
          ? "Captions describe the visible scenes and notable sound; they are not verbatim speech."
          : "زیرنویس‌ها صحنه‌های دیدنی و صداهای مهم را توصیف می‌کنند و رونوشت واژه‌به‌واژهٔ گفتار نیستند."}
      </p>
    </section>
  );
}
