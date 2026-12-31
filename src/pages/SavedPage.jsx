/**
 * My collection: everything the visitor bookmarked on this device.
 */
import React, { useEffect, useState } from "react";
import PageHero from "../components/PageHero.jsx";
import { readSaved, toggleSaved } from "../lib/saved.js";
import "../../css/saved.css";

const labels = {
  fa: { title: "مجموعهٔ من", intro: "چیزهایی که در این دستگاه ذخیره کرده‌ای؛ همه‌چیز فقط در همین مرورگر می‌ماند.", empty: "هنوز چیزی ذخیره نکرده‌ای. از کارت‌های نقشه و مجموعه‌ها روی نشانک بزن.", remove: "حذف", open: "باز کردن" },
  en: { title: "My Collection", intro: "Things you saved on this device; everything stays only in this browser.", empty: "Nothing saved yet. Tap the bookmark on map cards and collections to keep them here.", remove: "Remove", open: "Open" }
};

export default function SavedPage({ language }) {
  const text = labels[language];
  const [items, setItems] = useState([]);
  useEffect(() => {
    const sync = () => setItems(readSaved());
    sync();
    window.addEventListener("irannegasht:saved-changed", sync);
    return () => window.removeEventListener("irannegasht:saved-changed", sync);
  }, []);

  return (
    <>
      <PageHero language={language} pageId="saved" title={text.title} description={text.intro} />
      <div className="saved-main section-wrap">
        {items.length === 0 && <p className="saved-empty">{text.empty}</p>}
        <div className="saved-grid">
          {items.map((item) => (
            <article className="saved-card" key={item.id}>
              {item.image && <img src={item.image} alt="" loading="lazy" />}
              <div>
                <h2>{item.title}</h2>
                {item.note && <p>{item.note}</p>}
                {item.href && <a className="text-link" href={item.href}>{text.open}</a>}
              </div>
              <button type="button" onClick={() => toggleSaved({ id: item.id })}>{text.remove}</button>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
