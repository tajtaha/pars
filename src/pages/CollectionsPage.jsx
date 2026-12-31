/**
 * Curated collections page: short editorial routes that link existing sections together.
 */
import React from "react";
import PageHero from "../components/PageHero.jsx";
import SaveButton from "../components/SaveButton.jsx";
import { collections } from "../data/collections.js";
import { getImageDimensions } from "../data/imageDimensions.js";
import "../../css/collections.css";

const localImages = import.meta.glob("../../img/**/*.{webp,jpg,jpeg,png}", { eager: true, import: "default", query: "?url" });

const labels = {
  fa: { title: "مجموعه‌ها", intro: "مسیرهای کوتاه و دست‌چین‌شده برای گشتن در ایران؛ هر مجموعه چند ایستگاه دارد.", stop: "ایستگاه" },
  en: { title: "Collections", intro: "Short curated routes for exploring Iran; each collection has a few stops.", stop: "Stop" }
};

export default function CollectionsPage({ language }) {
  const text = labels[language];
  return (
    <>
      <PageHero language={language} pageId="collections" title={text.title} description={text.intro} />
      <div className="collections-main section-wrap">
        {collections.map((collection) => (
          <section className="collection" key={collection.id} aria-labelledby={`collection-${collection.id}`}>
            <h2 id={`collection-${collection.id}`}>{collection.title[language]}</h2>
            <p className="collection-intro">{collection.intro[language]}</p>
            <ol className="collection-stops">
              {collection.stops.map((stop, index) => (
                <li className="collection-stop" key={stop.href + stop.title[language]}>
                  <SaveButton item={{ id: `collection:${collection.id}:${stop.title.en}`, title: stop.title[language], note: collection.title[language], href: stop.href }} language={language} />
                  <a className="collection-stop-image" href={stop.href}>
                    <img {...getImageDimensions(stop.image.split("/").pop())} src={localImages[`../../img/${stop.image}`] || `../img/${stop.image}`} alt={stop.title[language]} loading="lazy" decoding="async" />
                  </a>
                  <div className="collection-stop-copy">
                    <span className="collection-stop-number">{text.stop} {new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US").format(index + 1)}</span>
                    <h3>{stop.title[language]}</h3>
                    <p>{stop.text[language]}</p>
                    <a className="text-link" href={stop.href}>{stop.link[language]}</a>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
