import React from "react";
import { videos } from "../data/videos.js";
import "../../css/videos.css";

const localMedia = import.meta.glob("../../media/*.{mp4,webp}", {
  eager: true,
  import: "default",
  query: "?url"
});

function mediaUrl(file) {
  return localMedia[`../../media/${file}`] || `../media/${file}`;
}

export default function VideoGallery({ language, topic, ids, heading, note, className = "" }) {
  const list = ids
    ? ids.map((id) => videos.find((video) => video.id === id)).filter(Boolean)
    : topic
      ? videos.filter((video) => video.topics.includes(topic))
      : videos;
  if (!list.length) return null;

  return (
    <section className={`video-gallery ${className}`.trim()} aria-labelledby="video-gallery-title">
      <h2 id="video-gallery-title">{heading}</h2>
      {note && <p className="video-gallery-note">{note}</p>}
      <div className="video-grid">
        {list.map((video) => (
          <figure className="video-card" key={video.id}>
            <video controls preload="metadata" playsInline width={video.width} height={video.height} poster={mediaUrl(video.poster)}>
              <source src={mediaUrl(video.file)} type="video/mp4" />
            </video>
            <figcaption>
              <strong>{video.title[language]}</strong>
              <span>
                {video.caption[language]}{" "}
                <a href={video.source} target="_blank" rel="noreferrer">{video.credit}</a>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
