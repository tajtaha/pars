/**
 * Dated changelog rendered from src/data/siteUpdates.js.
 */
import React from "react";
import PageHero from "../components/PageHero.jsx";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import { latestUpdateDate, siteUpdates } from "../data/siteUpdates.js";
import "../../css/updates.css";

const labels = {
  fa: {
    title: "به‌روزرسانی‌ها",
    intro: "هر تغییر دیده‌شدنی در ایران نگاشت، با تاریخ و پیوند به بخش مربوط ثبت می‌شود.",
    latest: "تازه‌ترین",
    note: "تاریخ‌ها بر پایهٔ تاریخ commitهای پروژه و کارهای منتشرشده‌اند.",
    related: "پیوندهای این به‌روزرسانی",
    total: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} به‌روزرسانی ثبت شده است.`
  },
  en: {
    title: "Site Updates",
    intro: "Every visible change to Iran Negasht is recorded here with its date and links to the affected pages.",
    latest: "Latest",
    note: "Dates follow the project's commit history and the work as published.",
    related: "Links from this update",
    total: (count) => `${count} updates recorded.`
  }
};

function formatDate(date, language) {
  return new Intl.DateTimeFormat(
    language === "fa" ? "fa-IR-u-ca-persian" : "en-GB",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  ).format(new Date(`${date}T12:00:00Z`));
}

export default function UpdatesPage({ language }) {
  const text = labels[language];
  const isEnglish = language === "en";

  return (
    <>
      <PageHero language={language} pageId="updates" title={text.title} description={text.intro} />
      <section className="updates-main">
        <div className="updates-summary">
          <p className="section-kicker">{isEnglish ? "A public changelog" : "دفتر تغییرهای عمومی"}</p>
          <h2>{isEnglish ? "What changed, and when" : "چه چیزی، کِی تغییر کرد"}</h2>
          <p>{text.total(siteUpdates.length)} <time dateTime={latestUpdateDate}>{formatDate(latestUpdateDate, language)}</time></p>
          <p className="updates-note">{text.note}</p>
        </div>
        <ol className="updates-list">
          {siteUpdates.map((update, index) => (
            <li className="update-item" key={update.id} id={update.id}>
              <div className="update-date">
                <time dateTime={update.date}>{formatDate(update.date, language)}</time>
                {index === 0 && <span className="update-latest">{text.latest}</span>}
              </div>
              <div className="update-copy">
                <h3>{update.title[language]}</h3>
                <p>{update.summary[language]}</p>
                <nav className="update-links" aria-label={text.related}>
                  {update.links.map((id) => {
                    const page = pages.find((item) => item.id === id);
                    return page ? <a key={id} href={pageHref(page, "updates")}>{pageTitle(page, language)} ↗</a> : null;
                  })}
                </nav>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
