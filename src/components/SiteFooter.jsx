import React, { useEffect, useState } from "react";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import { eraHref } from "../data/eras.js";
import { latestUpdateDate } from "../data/siteUpdates.js";
import brandMark from "../../img/brand/mark.svg";
import Icon from "./Icon.jsx";

const seasonLabels = {
  fa: { label: "فصل", auto: "خودکار", spring: "بهار", summer: "تابستان", autumn: "پاییز", winter: "زمستان", nowruz: "نوروز", yalda: "یلدا", error: "ذخیرهٔ انتخاب فصل ممکن نیست." },
  en: { label: "Season", auto: "Automatic", spring: "Spring", summer: "Summer", autumn: "Autumn", winter: "Winter", nowruz: "Nowruz", yalda: "Yalda", error: "The season preference could not be saved." }
};

const footerGroups = {
  en: [
    { title: "Explore", ids: ["map", "culture", "poetry", "music", "cuisine", "architecture"] },
    { title: "Discover", ids: ["festivals", "crafts", "hafez", "instruments", "ceremonies", "shahnameh"] },
    { title: "Create & Learn", ids: ["alphabet", "name", "pattern", "haftsin", "quiz", "poet-quiz"] },
    { title: "Site", ids: ["today", "news", "updates", "downloads", "about", "contact", "credits", "sitemap"] }
  ],
  fa: [
    { title: "کاوش", ids: ["map", "culture", "poetry", "music", "cuisine", "architecture"] },
    { title: "کشف", ids: ["festivals", "crafts", "hafez", "instruments", "ceremonies", "shahnameh"] },
    { title: "بساز و بیاموز", ids: ["alphabet", "name", "pattern", "haftsin", "quiz", "poet-quiz"] },
    { title: "سایت", ids: ["today", "news", "updates", "downloads", "about", "contact", "credits", "sitemap"] }
  ]
};

export default function SiteFooter({ language, pageId, seasonOverride, onSeasonChange, seasonSaveError }) {
  const [showTop, setShowTop] = useState(false);
  const isEnglish = language === "en";
  const seasonText = seasonLabels[language];
  const groups = footerGroups[language];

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
          <div className="footer-brand-block">
            <a className="footer-brand" href={pageId === "home" ? "#main-content" : pageId === "not-found" ? "./index.html" : "../index.html"}>
              <img src={brandMark} alt="" width="30" height="30" />{isEnglish ? "Iran Negasht" : "ایران نگاشت"}
            </a>
            <p>{isEnglish ? "Stories of Iran, a bridge to the world." : "روایتی از ایران، پلی به جهان."}</p>
            <div className="footer-meta-links">
              <a href={eraHref("achaemenid", pageId)}>{isEnglish ? "Historical eras" : "دوره‌های تاریخی"}</a>
              <a href={pageHref(pages.find((page) => page.id === "faq"), pageId)}>{isEnglish ? "FAQ" : "پرسش‌ها"}</a>
              <a href={pageHref(pages.find((page) => page.id === "guide"), pageId)}>{isEnglish ? "Site guide" : "راهنما"}</a>
              <a href={pageHref(pages.find((page) => page.id === "privacy"), pageId)}>{isEnglish ? "Privacy" : "حریم خصوصی"}</a>
            </div>
          </div>
          {groups.map((group) => (
            <nav className="footer-column" key={group.title} aria-label={group.title}>
              <strong>{group.title}</strong>
              {group.ids.map((id) => {
                const page = pages.find((item) => item.id === id);
                return page ? <a key={id} href={pageHref(page, pageId)}>{pageTitle(page, language)}</a> : null;
              })}
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Iran Negasht</span>
          <span>{isEnglish ? "Last updated: " : "آخرین به‌روزرسانی: "}
            <time dateTime={latestUpdateDate}>{new Intl.DateTimeFormat(isEnglish ? "en-GB" : "fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${latestUpdateDate}T12:00:00Z`))}</time>
          </span>
          <span>{isEnglish ? "Student project · Manager & designer: Taha · Supervisor: Abbas Ashofteh" : "پروژهٔ دانش‌آموزی · مدیر و طراح: طاها · ناظر: عباس آشفته"}</span>
          <a href="mailto:tajprogram710@gmail.com"><Icon name="mail" size={15} />tajprogram710@gmail.com</a>
          <a href="https://github.com/tajtaha/pars" target="_blank" rel="noreferrer"><Icon name="github" size={15} />{isEnglish ? "Source code" : "کد منبع"}</a>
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
        <Icon name="arrowUp" size={20} />
      </button>
    </>
  );
}
