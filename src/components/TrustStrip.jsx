/**
 * Short credibility strip on the home page: sources, bilingual access, privacy links.
 */
import React from "react";
import { pages, pageHref } from "../data/pages.js";

export default function TrustStrip({ language }) {
  const en = language === "en";
  const link = (id) => pageHref(pages.find((page) => page.id === id), "home");
  const items = en
    ? [
      ["Sourced, not invented", "Every fact and article links to a public reference.", "credits", "Sources & credits"],
      ["Truly bilingual", "Persian and English in step across the site.", "guide", "Site guide"],
      ["Private by design", "Bookmarks and progress stay in your browser.", "privacy", "Privacy"],
      ["Open code", "Built by a student team; code on GitHub.", "about", "About"]
    ]
    : [
      ["منبع‌دار، نه ساختگی", "هر نکته و نوشته به یک منبع عمومی پیوند دارد.", "credits", "منابع و ارجاع‌ها"],
      ["واقعاً دوزبانه", "فارسی و انگلیسی در سراسر سایت هم‌گام‌اند.", "guide", "راهنمای سایت"],
      ["حریم خصوصی", "نشانک‌ها و پیشرفت فقط در مرورگر خودت می‌مانند.", "privacy", "حریم خصوصی"],
      ["کد باز", "ساختهٔ یک تیم دانش‌آموزی؛ کد روی گیت‌هاب.", "about", "دربارهٔ ما"]
    ];
  return (
    <section className="trust-strip section-wrap" aria-label={en ? "Why trust Iran Negasht" : "چرا ایران نگاشت"}>
      <div className="trust-grid">
        {items.map(([title, copy, id, linkLabel]) => (
          <article className="trust-card" key={title}>
            <h3>{title}</h3>
            <p>{copy}</p>
            <a className="text-link" href={link(id)}>{linkLabel}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
