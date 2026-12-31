/**
 * Signature scroll-through map of Iran: a lightweight SVG projection of the
 * bundled Natural Earth provinces with six featured places that highlight as
 * the reader scrolls the list beside the map.
 */
import React, { memo, useEffect, useMemo, useRef, useState } from "react";
import iranMap from "../data/iranMap.json";
import { getImageDimensions } from "../data/imageDimensions.js";

const localImages = import.meta.glob("../../img/*.webp", { eager: true, import: "default", query: "?url" });

const places = [
  { id: "persepolis", lng: 52.891, lat: 29.935, image: "map-persepolis.webp", fa: "تخت جمشید", en: "Persepolis", regionFa: "فارس", regionEn: "Fars", lineFa: "پایتخت تشریفاتی هخامنشیان؛ سنگ‌هایی که روایت می‌کنند.", lineEn: "The ceremonial capital of the Achaemenids, told in stone." },
  { id: "naqsh-e-jahan", lng: 51.677, lat: 32.657, image: "map-naqsh-e-jahan.webp", fa: "نقش جهان", en: "Naqsh-e Jahan", regionFa: "اصفهان", regionEn: "Isfahan", lineFa: "میدانی که مسجد، کاخ و بازار را در یک قاب گرد آورده است.", lineEn: "A square that gathers a mosque, a palace, and a bazaar in one frame." },
  { id: "golestan", lng: 51.420, lat: 35.679, image: "map-golestan.webp", fa: "کاخ گلستان", en: "Golestan Palace", regionFa: "تهران", regionEn: "Tehran", lineFa: "آینه، کاشی و خاطرهٔ دورهٔ قاجار در قلب پایتخت.", lineEn: "Mirrorwork, tile, and Qajar memory at the heart of Tehran." },
  { id: "yazd", lng: 54.367, lat: 31.897, image: "map-yazd.webp", fa: "یزد", en: "Yazd", regionFa: "یزد", regionEn: "Yazd", lineFa: "شهر بادگیرها و خشت؛ معماری کویر در اوج خود.", lineEn: "A city of windcatchers and mudbrick, desert architecture at its height." },
  { id: "takht-e-soleyman", lng: 47.235, lat: 36.603, image: "map-takht-e-soleyman.webp", fa: "تخت سلیمان", en: "Takht-e Soleyman", regionFa: "آذربایجان غربی", regionEn: "West Azerbaijan", lineFa: "دریاچه‌ای آتشفشانی در میان نیایشگاه و باروی ساسانی.", lineEn: "A volcanic lake ringed by a Sasanian sanctuary and wall." },
  { id: "bam", lng: 58.357, lat: 29.107, image: "map-bam.webp", fa: "ارگ بم", en: "Bam Citadel", regionFa: "کرمان", regionEn: "Kerman", lineFa: "بزرگ‌ترین بنای خشتی جهان، نگهبان راه شرق.", lineEn: "The world's largest adobe complex, guardian of the eastern road." }
];

const BOUNDS = { minLng: 43.5, maxLng: 64.5, minLat: 24.5, maxLat: 40.5 };
const WIDTH = 420;
const HEIGHT = 500;

function project([lng, lat]) {
  const x = ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * WIDTH;
  const y = ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * HEIGHT;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

const Provinces = memo(function Provinces() {
  const paths = useMemo(() => {
    const lines = [];
    for (const feature of iranMap.provinces.features || []) {
      const geometry = feature.geometry;
      if (!geometry) continue;
      const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
      for (const polygon of polygons) {
        for (const ring of polygon) {
          if (!ring?.length) continue;
          const d = ring.map((point, index) => `${index ? "L" : "M"}${project(point).join(",")}`).join(" ") + " Z";
          lines.push(d);
        }
      }
    }
    return lines;
  }, []);
  return <g className="iran-map-provinces">{paths.map((d, index) => <path key={index} d={d} />)}</g>;
});

export default function IranScrollMap({ language }) {
  const isEnglish = language === "en";
  const [active, setActive] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const nodes = itemRefs.current.filter(Boolean);
    if (!nodes.length || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(Number(visible.target.dataset.index));
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: [0.15, 0.5] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const current = places[active];
  const imageSrc = localImages[`../../img/${current.image}`] || `../img/${current.image}`;

  return (
    <section className="iran-scroll section-wrap" aria-labelledby="iran-scroll-title">
      <div className="iran-scroll-head">
        <p className="section-kicker">{isEnglish ? "A map you can wander" : "نقشه‌ای که می‌شود در آن قدم زد"}</p>
        <h2 id="iran-scroll-title">{isEnglish ? <>Scroll across <em>Iran</em></> : <>در امتداد <em>ایران</em> بگرد</>}</h2>
      </div>
      <div className="iran-scroll-body">
        <div className="iran-scroll-map">
          <div className="iran-scroll-sticky">
            <svg className="iran-map-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={isEnglish ? "Map of Iran with featured places" : "نقشهٔ ایران با مکان‌های برگزیده"}>
              <Provinces />
              {places.map((place, index) => {
                const [x, y] = project([place.lng, place.lat]);
                return (
                  <g
                    key={place.id}
                    role="button"
                    tabIndex={0}
                    className={`iran-pin${index === active ? " is-active" : ""}`}
                    onClick={() => itemRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                    onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); itemRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" }); } }}
                    aria-label={isEnglish ? place.en : place.fa}
                  >
                    <circle cx={x} cy={y} r={index === active ? 9 : 5} />
                    <circle className="pulse" cx={x} cy={y} r={index === active ? 14 : 6} />
                  </g>
                );
              })}
            </svg>
            <div className="iran-scroll-preview">
              <img {...getImageDimensions(current.image)} src={imageSrc} alt={isEnglish ? current.en : current.fa} loading="lazy" decoding="async" />
              <div>
                <span>{isEnglish ? current.regionEn : current.regionFa}</span>
                <strong>{isEnglish ? current.en : current.fa}</strong>
              </div>
            </div>
          </div>
        </div>
        <ol className="iran-scroll-list">
          {places.map((place, index) => (
            <li
              key={place.id}
              data-index={index}
              ref={(node) => { itemRefs.current[index] = node; }}
              className={index === active ? "is-active" : ""}
            >
              <span className="iran-scroll-number">{isEnglish ? String(index + 1).padStart(2, "0") : new Intl.NumberFormat("fa-IR").format(index + 1).padStart(2, "۰")}</span>
              <div>
                <h3>{isEnglish ? place.en : place.fa}</h3>
                <p className="iran-scroll-region">{isEnglish ? place.regionEn : place.regionFa}</p>
                <p>{isEnglish ? place.lineEn : place.lineFa}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
