import React, { useEffect, useState } from "react";
import { pageHref, pageTitle, pages } from "../data/pages.js";

const seasonLabels = {
  fa: { label: "فصل", auto: "خودکار", spring: "بهار", summer: "تابستان", autumn: "پاییز", winter: "زمستان", nowruz: "نوروز", yalda: "یلدا", error: "ذخیرهٔ انتخاب فصل ممکن نیست." },
  en: { label: "Season", auto: "Automatic", spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter", nowruz: "Nowruz", yalda: "Yalda", error: "The season preference could not be saved." }
};

export default function SiteFooter({ language, pageId, seasonOverride, onSeasonChange, seasonSaveError }) {
  const [showTop, setShowTop] = useState(false);
  const isEnglish = language === "en";
  const seasonText = seasonLabels[language];
  const popular = pages.slice(0, 6);
  const project = pages.slice(6);

  useEffect(() => {
    let frame = 0;
    function update() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const journey = document.getElementById("journey");
        const insideJourney = journey && window.scrollY >= journey.offsetTop && window.scrollY < journey.offsetTop + journey.offsetHeight;
        setShowTop(window.scrollY > 420 && !insideJourney);
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pageId]);

  return (
    <>
      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <a className="footer-brand" href={pageId === "home" ? "#main-content" : pageId === "not-found" ? "./index.html" : "../index.html"}>{isEnglish ? "Iran Negasht" : "ایران نگاشت"} <span aria-hidden="true">✺</span></a>
            <p>{isEnglish ? "Stories of Iran, a bridge to the world." : "روایتی از ایران، پلی به جهان."}</p>
          </div>
          <div className="footer-column">
            <strong>{isEnglish ? "Explore" : "کاوش"}</strong>
            {popular.map((page) => <a key={page.id} href={pageHref(page, pageId)}>{pageTitle(page, language)}</a>)}
          </div>
          <div className="footer-column">
            <strong>{isEnglish ? "Iran Negasht" : "ایران نگاشت"}</strong>
            {project.map((page) => <a key={page.id} href={pageHref(page, pageId)}>{pageTitle(page, language)}</a>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Iran Negasht</span>
          <span>{isEnglish ? "Last updated: 8 December 2026" : "آخرین به‌روزرسانی: ۱۷ آذر ۱۴۰۵"}</span>
          <span>{isEnglish ? "Student project · Manager & designer: Taha · Supervisor: Abbas Ashofteh" : "پروژهٔ دانش‌آموزی · مدیر و طراح: طاها · ناظر: عباس آشفته"}</span>
          <a href="mailto:tajprogram710@gmail.com">tajprogram710@gmail.com</a>
          <a href="https://github.com/tajtaha/pars" target="_blank" rel="noreferrer">{isEnglish ? "Source code" : "کد منبع"}</a>
          <label className="footer-season-control" htmlFor="season-override">
            {seasonText.label}
            <select id="season-override" value={seasonOverride} onChange={(event) => onSeasonChange(event.target.value)}>
              {["auto", "spring", "summer", "autumn", "winter", "nowruz", "yalda"].map((season) => <option value={season} key={season}>{seasonText[season]}</option>)}
            </select>
          </label>
          {seasonSaveError && <span className="footer-season-error" role="status">{seasonText.error}</span>}
        </div>
      </footer>
      <button
        className={`back-to-top${showTop ? " is-visible" : ""}`}
        type="button"
        aria-label={isEnglish ? "Back to top" : "بازگشت به بالا"}
        title={isEnglish ? "Back to top" : "بازگشت به بالا"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <span className="back-to-top-icon" aria-hidden="true">↑</span>
      </button>
    </>
  );
}
