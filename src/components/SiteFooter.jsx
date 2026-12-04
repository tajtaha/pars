import React, { useEffect, useState } from "react";
import { pageHref, pageTitle, pages } from "../data/pages.js";

export default function SiteFooter({ language, pageId }) {
  const [showTop, setShowTop] = useState(false);
  const isEnglish = language === "en";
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
            <a className="footer-brand" href={pageId === "home" ? "#main-content" : pageId === "not-found" ? "./index.html" : "../index.html"}>{isEnglish ? "Pars" : "پارس"} <span aria-hidden="true">✺</span></a>
            <p>{isEnglish ? "Stories of Iran, a bridge to the world." : "روایتی از ایران، پلی به جهان."}</p>
          </div>
          <div className="footer-column">
            <strong>{isEnglish ? "Explore" : "کاوش"}</strong>
            {popular.map((page) => <a key={page.id} href={pageHref(page, pageId)}>{pageTitle(page, language)}</a>)}
          </div>
          <div className="footer-column">
            <strong>{isEnglish ? "Pars" : "پارس"}</strong>
            {project.map((page) => <a key={page.id} href={pageHref(page, pageId)}>{pageTitle(page, language)}</a>)}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Pars</span>
          <span>{isEnglish ? "Student web design project · Historical descriptions need verification" : "پروژهٔ دانشجویی طراحی وب · توضیحات تاریخی نیازمند راستی‌آزمایی‌اند"}</span>
        </div>
      </footer>
      <button
        className={`back-to-top${showTop ? " is-visible" : ""}`}
        type="button"
        aria-label={isEnglish ? "Back to top" : "بازگشت به بالا"}
        title={isEnglish ? "Back to top" : "بازگشت به بالا"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >⌃</button>
    </>
  );
}
