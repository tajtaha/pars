import React from "react";
import { sites } from "../../js/data/sites.js";
import { hafezEntries } from "../../js/data/hafez.js";
import { haftsinItems } from "../../js/data/haftsin.js";
import { eraPhotoCredits } from "./HomePage.jsx";
import PageHero from "../components/PageHero.jsx";
import { pageHref, pageTitle, pages } from "../data/pages.js";

const sourceLinks = {
  iranica: { fa: "دانشنامه ایرانیکا", en: "Encyclopaedia Iranica", href: "https://iranicaonline.org/" },
  unesco: { fa: "مرکز میراث جهانی یونسکو", en: "UNESCO World Heritage Centre", href: "https://whc.unesco.org/" }
};

function RelatedLinks({ language, pageId, ids }) {
  return (
    <div className="page-link-grid">
      {ids.map((id) => {
        const page = pages.find((item) => item.id === id);
        return <a key={id} href={pageHref(page, pageId)}>{pageTitle(page, language)} ↗</a>;
      })}
    </div>
  );
}

function CreditList({ language }) {
  const entries = [
    ...eraPhotoCredits.map((item) => ({
      title: language === "fa" ? item.captionFa : item.captionEn,
      source: item.source,
      credit: item.credit
    })),
    ...sites.flatMap((site) => site.images.map((image) => ({
      title: `${site.name[language]} · ${image.alt[language]}`,
      source: image.source,
      credit: image.credit
    })))
  ].filter((item, index, list) => list.findIndex((other) => other.source === item.source) === index);
  return (
    <section className="page-card photo-credits">
      <h2>{language === "fa" ? "اعتبار تصاویر واقعی" : "Photo credits"}</h2>
      <p>{language === "fa" ? "تصاویر از ویکی‌مدیا کامنز دریافت شده‌اند؛ اندازه‌گذاری یا برش داده شده‌اند. صفحهٔ هر منبع، نویسنده و مجوز را نشان می‌دهد." : "Images are from Wikimedia Commons and have been resized or cropped. Each source page identifies its author and license."}</p>
      <ul>{entries.map((item) => <li key={item.source}><a href={item.source} target="_blank" rel="noreferrer">{item.title}</a><span>{item.credit}</span></li>)}</ul>
    </section>
  );
}

export default function GenericPage({ page, language, pageId }) {
  const isEnglish = language === "en";
  const title = pageTitle(page, language);
  const description = isEnglish ? page.descEn : page.descFa;
  const related = pageId === "sitemap"
    ? pages.map((item) => item.id)
    : pages.filter((item) => item.id !== pageId).slice(0, 6).map((item) => item.id);

  let content;
  if (pageId === "about") {
    content = isEnglish
      ? "Pars is a student web-design project exploring Iranian history and culture through accessible, bilingual storytelling and interactive tools."
      : "پارس پروژه‌ای دانشجویی در طراحی وب است که تاریخ و فرهنگ ایران را با روایت دوزبانه و ابزارهای تعاملی در دسترس قرار می‌دهد.";
  } else if (pageId === "contact") {
    content = isEnglish
      ? "No public email address or contact form has been provided for this student project. Contact details should be added only after the team approves them."
      : "برای این پروژهٔ دانشجویی هنوز نشانی ایمیل یا فرم تماس عمومی تعیین نشده است. راه ارتباطی پس از تأیید گروه افزوده می‌شود.";
  } else if (pageId === "culture") {
    content = isEnglish
      ? "Iranian cultural life includes diverse literary, musical, architectural, and craft traditions. This introduction links to a map of historic places, a Persian-pattern generator, a Haft-Sin table builder, and a Hafez reading."
      : "زندگی فرهنگی ایران، روایت‌های گوناگون ادبی، موسیقایی، معماری و هنرهای دستی را در بر می‌گیرد. از اینجا می‌توانی به نقشهٔ مکان‌های تاریخی، سازندهٔ نقش هندسی، چیدمان هفت‌سین و خوانش شعر حافظ بروی.";
  } else if (pageId === "news") {
    content = isEnglish
      ? "Explore the current Pars tools: an eleven-site heritage map, a sourced Hafez reading, a Persian-name calligraphy canvas, a procedural pattern studio, and a Haft-Sin table builder. This page does not claim to be a live news feed."
      : "ابزارهای کنونی پارس را ببین: نقشهٔ یازده مکان میراثی، فال حافظ با ارجاع، بوم خوش‌نویسی نام فارسی، استودیو نقش هندسی و سازندهٔ سفرهٔ هفت‌سین. این صفحه خبر زنده منتشر نمی‌کند.";
  } else if (pageId === "quiz") {
    content = isEnglish
      ? "The quiz section is not available yet. No questions or scores are shown until a sourced quiz is added."
      : "بخش آزمون هنوز آماده نیست. تا زمان افزودن پرسش‌های مستند، پرسش یا امتیاز ساختگی نمایش داده نمی‌شود.";
  } else if (pageId === "guide") {
    content = isEnglish
      ? "Use the site menu to open a page, the search field to find a tool, and the language and theme controls to adjust the display. On the map, use filters or the accessible place list; in the pattern and Haft-Sin tools, controls and keyboard alternatives are available."
      : "از منوی سایت برای رفتن به صفحه‌ها و از جست‌وجو برای یافتن ابزارها استفاده کن. دکمه‌های زبان و پوسته نمایش را تغییر می‌دهند. در نقشه از فیلترها یا فهرست دسترس‌پذیر مکان‌ها کمک بگیر؛ ابزارهای نقش و هفت‌سین نیز کنترل‌های صفحه‌کلید دارند.";
  } else if (pageId === "faq") {
    content = isEnglish
      ? "Historical descriptions are marked for verification. Map photographs link to their Wikimedia Commons source and license. The map uses OpenStreetMap tiles and needs an internet connection; the pattern and Haft-Sin tools work locally in the browser."
      : "توضیحات تاریخی با نشان نیازمند راستی‌آزمایی مشخص شده‌اند. عکس‌های نقشه به منبع و مجوزشان در ویکی‌مدیا کامنز پیوند دارند. نقشه از کاشی‌های OpenStreetMap استفاده می‌کند و به اینترنت نیاز دارد؛ استودیو نقش و سازندهٔ هفت‌سین در مرورگر اجرا می‌شوند.";
  } else if (pageId === "credits") {
    content = isEnglish
      ? "Text and image references used by this site are listed below. Verify individual entries before publication."
      : "منابع متن‌ها و تصویرهای استفاده‌شده در سایت در زیر آمده‌اند. هر مورد را پیش از انتشار بررسی کن.";
  } else if (pageId === "sitemap") {
    content = isEnglish ? "Browse every page in Pars." : "همهٔ صفحه‌های پارس را ببین.";
  } else {
    content = isEnglish
      ? "This page introduces the Pars project and links to the site's interactive features."
      : "این صفحه به معرفی پروژهٔ پارس و پیوند ابزارهای تعاملی آن می‌پردازد.";
  }

  return (
    <>
      <PageHero language={language} pageId={pageId} title={title} description={description} />
      <section className="page-main">
        <div className="page-content-intro">
          <h2>{isEnglish ? "About this page" : "دربارهٔ این بخش"}</h2>
          <p>{content}</p>
          {pageId === "credits" && <p className="source-list"><a href={sourceLinks.iranica.href} target="_blank" rel="noreferrer">{sourceLinks.iranica[language]}</a> · <a href={sourceLinks.unesco.href} target="_blank" rel="noreferrer">{sourceLinks.unesco[language]}</a> · <a href="https://ganjoor.net/hafez/ghazal" target="_blank" rel="noreferrer">Ganjoor · Hafez</a></p>}
        </div>
        {pageId === "credits" && <CreditList language={language} />}
        {pageId === "faq" && (
          <section className="page-card faq-list">
            <details><summary>{isEnglish ? "Can I use the map offline?" : "آیا نقشه بدون اینترنت کار می‌کند؟"}</summary><p>{isEnglish ? "No. OpenStreetMap tiles and Leaflet are loaded online." : "خیر. کاشی‌های OpenStreetMap و Leaflet به‌صورت آنلاین بارگذاری می‌شوند."}</p></details>
            <details><summary>{isEnglish ? "Are the Hafez verses real?" : "بیت‌های حافظ واقعی‌اند؟"}</summary><p>{isEnglish ? "The Persian couplets link to Ganjoor ghazal pages. Their text and references should still be checked before publication." : "بیت‌های فارسی به صفحهٔ غزل در گنجور پیوند دارند؛ بااین‌حال متن و ارجاع را پیش از انتشار بررسی کن."}</p></details>
            <details><summary>{isEnglish ? "Can I download my pattern or name?" : "می‌توانم نقش یا نامم را بارگیری کنم؟"}</summary><p>{isEnglish ? "Yes. The Pattern Studio exports SVG and PNG; the name canvas exports PNG." : "بله. استودیو نقش فایل SVG و PNG می‌سازد و بوم نام خروجی PNG دارد."}</p></details>
          </section>
        )}
        {pageId === "credits" && (
          <section className="page-card source-list">
            <h2>{isEnglish ? "Text references" : "منابع متن"}</h2>
            <ul>
              {hafezEntries.map((entry) => <li key={entry.id}><a href={entry.source} target="_blank" rel="noreferrer">{entry.reference[language]}</a></li>)}
              <li><a href={haftsinItems[0].source} target="_blank" rel="noreferrer">{isEnglish ? "Encyclopaedia Iranica · Haft Sin" : "دانشنامهٔ ایرانیکا · هفت‌سین"}</a></li>
              <li><a href="https://whc.unesco.org/" target="_blank" rel="noreferrer">{sourceLinks.unesco[language]}</a></li>
            </ul>
          </section>
        )}
        {pageId === "sitemap" && <section className="page-card"><h2>{isEnglish ? "All pages" : "همهٔ صفحه‌ها"}</h2><RelatedLinks language={language} pageId={pageId} ids={related} /></section>}
        {pageId !== "sitemap" && pageId !== "credits" && (
          <section className="page-card">
            <h2>{isEnglish ? "Explore more" : "بیشتر کاوش کن"}</h2>
            <RelatedLinks language={language} pageId={pageId} ids={related} />
          </section>
        )}
      </section>
    </>
  );
}
