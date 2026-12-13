import React, { useEffect, useState } from "react";
import { sites } from "../../js/data/sites.js";
import { hafezEntries } from "../../js/data/hafez.js";
import { haftsinItems } from "../../js/data/haftsin.js";
import { cultureTopics } from "../../js/data/culture.js";
import { instruments } from "../../js/data/instruments.js";
import { newsPosts } from "../../js/data/news.js";
import PageHero from "../components/PageHero.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import { recipePhotos } from "../data/recipePhotos.js";
import { shahnamehPhotos } from "../data/shahnamehPhotos.js";
import { videos } from "../data/videos.js";

const timelinePhotoCredits = [
  { fa: "کاخ تَچَرَه، تخت‌جمشید", en: "Tachara Palace, Persepolis", credit: "Laurens R. Krol · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg" },
  { fa: "پیکره مرد پارتی", en: "Parthian Man statue", credit: "Arashk rp2 · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Parthian_Man_Statue.jpg" },
  { fa: "طاق کسری، تیسفون", en: "Taq Kasra, Ctesiphon", credit: "Safa Daneshvar · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:001125-TaqKasra-Iraq-IMG_7914-2.jpg" },
  { fa: "ایوان شرقی مسجد جامع اصفهان", en: "Eastern iwan, Jameh Mosque of Isfahan", credit: "Amir Pashaei · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Vault_of_the_Jameh_Mosque_of_Isfahan.jpg" },
  { fa: "میدان نقش جهان، اصفهان", en: "Naqsh-e Jahan Square, Isfahan", credit: "Ahmad Jamali Moghaddam · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Naqsh-i_Jahan_Square,_Jan._2018.jpg" },
  { fa: "تالار آینه، کاخ گلستان", en: "Mirror Hall, Golestan Palace", credit: "Diego Delso · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Palacio_de_Golest%C3%A1n,_Teher%C3%A1n,_Ir%C3%A1n,_2016-09-17,_DD_24-26_HDR.jpg" },
  { fa: "برج آزادی، تهران", en: "Azadi Tower, Tehran", credit: "Bahador Hayzadeh · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Azadi_Tower_in_the_spring.jpg" }
];

const sourceLinks = {
  iranica: { fa: "دانشنامه ایرانیکا", en: "Encyclopaedia Iranica", href: "https://iranicaonline.org/" },
  unesco: { fa: "مرکز میراث جهانی یونسکو", en: "UNESCO World Heritage Centre", href: "https://whc.unesco.org/" }
};

const faqEntries = [
  {
    question: ["آیا متن‌های تاریخی سایت بر پایهٔ منبع نوشته شده‌اند؟", "Are the historical texts based on sources?"],
    answer: ["هر بخش به منبع یا منابع خود پیوند می‌دهد؛ با این حال ایران نگاشت یک پروژهٔ دانش‌آموزی است و برای پژوهش جدی باید به منابع اصلی مراجعه کنید.", "Each section links to its source or sources. Iran Negasht is nevertheless a school project; for serious research, consult the primary references."]
  },
  {
    question: ["آیا نقشه بدون اینترنت کار می‌کند؟", "Does the map work offline?"],
    answer: ["بله. مرزها، استان‌ها و اطلاعات مکان‌ها همراه سایت بارگیری می‌شوند و نقشه به سرویس کاشی بیرونی وابسته نیست.", "Yes. Boundaries, provinces, and place records are bundled with the site, and the map does not depend on an external tile service."]
  },
  {
    question: ["توضیحات مکان‌ها از کجا آمده‌اند؟", "Where do the place descriptions come from?"],
    answer: ["توضیحات و مختصات از ویکی‌داده و OpenStreetMap گرفته شده‌اند و هر رکورد پیوند منبع خود را دارد.", "Descriptions and coordinates come from Wikidata and OpenStreetMap, and each record links to its source."]
  },
  {
    question: ["آیا شعرهای فال حافظ از منبعی آمده‌اند؟", "Are the Hafez couplets sourced?"],
    answer: ["بیت‌ها با ارجاع به صفحه‌های گنجور ارائه می‌شوند؛ متن و شمارهٔ غزل را پیش از استفادهٔ آموزشی بررسی کنید.", "Couplets link to Ganjoor references; check the text and ghazal reference before educational use."]
  },
  {
    question: ["آیا می‌توانم تصویر یا نقش دانلود کنم؟", "Can I download an image or pattern?"],
    answer: ["ابزار نام، نقش و گواهی مشارکت خروجی تصویری می‌سازند. مجوز هر عکس واقعی را در پیوند منبع همان تصویر ببینید.", "The name, pattern, and participation-certificate tools export images. Check each real photo's source page for its license."]
  },
  {
    question: ["اطلاعات آزمون و بازخورد کجا ذخیره می‌شوند؟", "Where are quiz scores and feedback stored?"],
    answer: ["امتیاز آزمون، تنظیمات نمایش و بازخورد اختیاری فقط در فضای ذخیره‌سازی مرورگر همین دستگاه می‌مانند.", "Quiz scores, display preferences, and optional feedback stay in this device's browser storage."]
  },
  {
    question: ["چطور زبان و پوسته را عوض کنم؟", "How do I change language or theme?"],
    answer: ["از کنترل‌های بالای صفحه برای زبان، پوسته و اندازهٔ متن استفاده کنید؛ انتخاب‌ها در مرورگر ذخیره می‌شوند.", "Use the header controls for language, theme, and text size; choices are stored in your browser."]
  },
  {
    question: ["نامم باید فارسی باشد؟", "Does my name have to be written in Persian?"],
    answer: ["خیر. ابزار نام ورودی لاتین را می‌پذیرد و آن را برای نمایش فارسی تبدیل می‌کند؛ نتیجه را با املای دلخواهتان مقایسه کنید.", "No. The name tool accepts Latin input and converts it for Persian display; compare the result with your preferred spelling."]
  },
  {
    question: ["آیا فرم تماس پیام را به سرور می‌فرستد؟", "Does the contact form send data to a server?"],
    answer: ["خیر. فرم فقط برنامهٔ ایمیل دستگاه را با پیام آماده باز می‌کند و چیزی به سرور ایران نگاشت ارسال نمی‌کند.", "No. The form only opens your device's email app with a prepared message; it does not send anything to an Iran Negasht server."]
  }
];

function CreditList({ language }) {
  const entries = [
    ...timelinePhotoCredits.map((item) => ({
      title: item[language],
      source: item.source,
      credit: item.credit
    })),
    ...sites.flatMap((site) => site.images.map((image) => ({
      title: `${site.name[language]} · ${image.alt[language]}`,
      source: image.source,
      credit: image.credit
    }))),
    ...Object.values(recipePhotos).map((photo) => ({
      title: photo.alt[language],
      source: photo.source,
      credit: `${photo.credit} · ${photo.license}`
    })),
    ...Object.values(shahnamehPhotos).map((photo) => ({
      title: photo.title[language],
      source: photo.source,
      credit: `${photo.credit} · ${photo.license}`
    })),
    ...cultureTopics.flatMap((topic) => topic.gallery.map((image) => ({
      title: image.alt[language],
      source: image.source,
      credit: image.credit
    }))),
    ...instruments.map((instrument) => ({
      title: instrument.photoAlt[language],
      source: instrument.credits.imageSource,
      credit: instrument.credits.image
    })),
    ...newsPosts.map((post) => ({
      title: post.imageAlt[language],
      source: post.imageSource,
      credit: post.imageCredit
    })),
    ...videos.map((video) => ({
      title: `${video.title[language]} (${language === "fa" ? "ویدیو" : "video"})`,
      source: video.source,
      credit: video.credit
    }))
  ].filter((item, index, list) => list.findIndex((other) => other.source === item.source) === index);

  return (
    <section className="page-card photo-credits">
      <h2>{language === "fa" ? "اعتبار تصاویر و ویدیوها" : "Image and video credits"}</h2>
      <p>{language === "fa" ? "پیوند هر منبع را برای دیدن نویسنده و مجوز باز کنید." : "Open each source link to review its author and license."}</p>
      <ul>{entries.map((item) => <li key={item.source}><a href={item.source} target="_blank" rel="noreferrer">{item.title}</a><span>{item.credit}</span></li>)}</ul>
    </section>
  );
}

function GuideTour({ language }) {
  const isEnglish = language === "en";
  const [activeIndex, setActiveIndex] = useState(-1);
  const steps = isEnglish
    ? [
      { title: "Main menu", text: "Open the menus to browse history, culture, learning, and information pages.", selector: window.matchMedia("(max-width: 760px)").matches ? ".mobile-toggle" : ".primary-nav" },
      { title: "Search", text: "Search the page names and descriptions from here.", selector: ".search-wrap" },
      { title: "Language", text: "Switch between Persian and English; direction changes with the language.", selector: '[data-action="language"]' },
      { title: "Theme", text: "Change between the light and dark color themes.", selector: '[data-action="theme"]' },
      { title: "Text size", text: "Increase or reduce the interface text size with the accessible slider.", selector: '[data-tour="text-size"]' }
    ]
    : [
      { title: "منوی اصلی", text: "برای دیدن بخش‌های تاریخ، فرهنگ، یادگیری و اطلاعات، منوها را باز کن.", selector: window.matchMedia("(max-width: 760px)").matches ? ".mobile-toggle" : ".primary-nav" },
      { title: "جست‌وجو", text: "نام و توضیح صفحه‌ها را از اینجا جست‌وجو کن.", selector: ".search-wrap" },
      { title: "زبان", text: "بین فارسی و انگلیسی جابه‌جا شو؛ جهت چیدمان هم تغییر می‌کند.", selector: '[data-action="language"]' },
      { title: "پوسته", text: "پوستهٔ روشن یا تیره را انتخاب کن.", selector: '[data-action="theme"]' },
      { title: "اندازهٔ متن", text: "با لغزندهٔ دسترس‌پذیر، اندازهٔ نوشته‌های رابط را تغییر بده.", selector: '[data-tour="text-size"]' }
    ];
  const step = steps[activeIndex];

  useEffect(() => {
    if (!step) return undefined;
    const target = document.querySelector(step.selector);
    if (!target) return undefined;
    target.classList.add("guide-tour-highlight");
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center"
    });
    return () => target.classList.remove("guide-tour-highlight");
  }, [step]);

  const startLabel = isEnglish ? "Start tour" : "آغاز تور";
  if (!step) {
    return <button className="button button-gold" type="button" onClick={() => setActiveIndex(0)}>{startLabel}</button>;
  }
  const nextLabel = activeIndex === steps.length - 1
    ? (isEnglish ? "Finish" : "پایان")
    : (isEnglish ? "Next" : "بعدی");
  return (
    <section className="guide-tour" aria-label={isEnglish ? "Site tour" : "تور راهنمای سایت"}>
      <p className="section-kicker" aria-live="polite">
        {isEnglish ? `Step ${activeIndex + 1} of ${steps.length}` : `گام ${new Intl.NumberFormat("fa-IR").format(activeIndex + 1)} از ${new Intl.NumberFormat("fa-IR").format(steps.length)}`}
      </p>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
      <div className="guide-tour-actions">
        <button className="button button-gold" type="button" onClick={() => setActiveIndex(activeIndex === steps.length - 1 ? -1 : activeIndex + 1)}>{nextLabel}</button>
        <button className="button button-outline" type="button" onClick={() => setActiveIndex(-1)}>{isEnglish ? "End tour" : "پایان تور"}</button>
      </div>
    </section>
  );
}

function AboutContent({ language }) {
  const isEnglish = language === "en";
  const blocks = isEnglish
    ? [
      ["Goals", "Introduce Iranian culture and history through bilingual, accessible pages, interactive learning tools, and source-linked features."],
      ["Audience", "Students, educators, families, and curious readers. Iran Negasht is a school web-design project, not an official heritage authority."],
      ["Creation date", "4 December 2026. The first project commit was recorded on that date."],
      ["Project history", "The first pages were created on 4 December 2026. Heritage records, recipe photographs, and Shahnameh illustrations were added on 6 December 2026. The site was rebranded as Iran Negasht, reviewed, and expanded through 13 December 2026; the dated record is on the Site Updates page."],
      ["How it was built", "Iran Negasht uses React 19, Vite 6, semantic HTML, CSS, and JavaScript. Leaflet 1.9 powers the heritage map, and the complete Divan of Hafez is bundled locally."],
      ["Data and sources", "Hafez's text comes from Ganjoor, place records from Wikidata and OpenStreetMap, and photographs from Wikimedia Commons. Text references include Encyclopaedia Iranica and UNESCO."]
    ]
    : [
      ["هدف‌ها", "معرفی فرهنگ و تاریخ ایران با صفحه‌های دوزبانه و دسترس‌پذیر، ابزارهای تعاملی یادگیری و نوشته‌های دارای منبع."],
      ["مخاطبان", "دانش‌آموزان، آموزگاران، خانواده‌ها و خوانندگان کنجکاو. ایران نگاشت یک پروژهٔ دانش‌آموزی طراحی وب است، نه مرجع رسمی میراث."],
      ["تاریخ ایجاد", "۴ دسامبر ۲۰۲۶. نخستین commit پروژه در همین تاریخ ثبت شد."],
      ["پیشینهٔ پروژه", "صفحه‌های نخست در ۴ دسامبر ۲۰۲۶ ساخته شدند. داده‌های میراثی، عکس‌های خوراک و نگاره‌های شاهنامه در ۶ دسامبر ۲۰۲۶ افزوده شدند. سایت با نام ایران نگاشت بازبینی و تا ۱۳ دسامبر ۲۰۲۶ گسترش یافت؛ فهرست تاریخ‌دار در صفحهٔ به‌روزرسانی‌ها آمده است."],
      ["شیوهٔ ساخت", "ایران نگاشت با React 19، Vite 6، HTML معنایی، CSS و JavaScript ساخته شده است. نقشه از Leaflet 1.9 استفاده می‌کند. متن کامل دیوان حافظ به‌صورت محلی همراه سایت عرضه می‌شود."],
      ["داده‌ها و منابع", "متن حافظ از گنجور، داده‌های مکانی از ویکی‌داده و OpenStreetMap، و عکس‌ها از ویکی‌مدیا کامانز گرفته شده‌اند. منابع متنی شامل دانشنامهٔ ایرانیکا و یونسکو است."]
    ];
  const team = isEnglish
    ? [
      ["Manager, author, and designer", "Taha Farzaneh"],
      ["Teacher and project supervisor", "Abbas Ashofteh"]
    ]
    : [
      ["مدیر، نویسنده و طراح", "طاها فرزان"],
      ["آموزگار و ناظر پروژه", "عباس آشفته"]
    ];
  return (
    <div className="info-card-grid">
      {blocks.map(([title, text]) => <section className="page-card" key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <section className="page-card">
        <h2>{isEnglish ? "Project team" : "گروه پروژه"}</h2>
        <ul className="about-team-list">
          {team.map(([role, name]) => <li key={role}><strong>{role}:</strong> {name}</li>)}
        </ul>
      </section>
      <section className="page-card">
        <h2>{isEnglish ? "Project links" : "پیوندهای پروژه"}</h2>
        <ul className="about-team-list">
          <li><a href="https://github.com/tajtaha/pars" target="_blank" rel="noreferrer">{isEnglish ? "Source code on GitHub" : "کد منبع در GitHub"}</a></li>
          <li><a href="https://github.com/tajtaha" target="_blank" rel="noreferrer">{isEnglish ? "Taha Farzaneh on GitHub (@tajtaha)" : "طاها فرزان در GitHub (@tajtaha)"}</a></li>
          <li><a href="https://irannegasht.ir" target="_blank" rel="noreferrer">{isEnglish ? "Live site: irannegasht.ir" : "سایت منتشرشده: irannegasht.ir"}</a></li>
          <li><a href="mailto:tajprogram710@gmail.com">tajprogram710@gmail.com</a></li>
        </ul>
      </section>
    </div>
  );
}

function ContactContent({ language }) {
  const isEnglish = language === "en";
  return (
    <>
      <section className="page-card contact-details">
        <h2>{isEnglish ? "Contact details" : "راه‌های تماس"}</h2>
        <p>{isEnglish ? "Email: " : "ایمیل: "}<a href="mailto:tajprogram710@gmail.com">tajprogram710@gmail.com</a></p>
        <p>{isEnglish ? "Phone: " : "تلفن: "}<a href="tel:+989387597786" dir="ltr">+98 938 759 7786</a></p>
        <p>{isEnglish ? "Location: Iran. A postal address is available on request by email." : "موقعیت: ایران. نشانی پستی در صورت نیاز از طریق ایمیل در دسترس است."}</p>
        <p>{isEnglish ? "Project manager and designer: Taha Farzaneh (" : "مدیر و طراح پروژه: طاها فرزان ("}<a href="https://github.com/tajtaha" target="_blank" rel="noreferrer">@tajtaha</a>)</p>
        <p>{isEnglish ? "Teacher and supervisor: Abbas Ashofteh" : "آموزگار و ناظر پروژه: عباس آشفته"}</p>
      </section>
      <section className="page-card">
        <h2>{isEnglish ? "Prepare an email" : "آماده‌سازی ایمیل"}</h2>
        <p>{isEnglish ? "This form opens your email application with a prepared message; it does not submit data to a server. You can also write directly to the address above." : "این فرم برنامهٔ ایمیل شما را با پیامی آماده باز می‌کند و اطلاعاتی به سرور نمی‌فرستد. می‌توانید مستقیم هم به نشانی بالا بنویسید."}</p>
        <form className="contact-form" action="mailto:tajprogram710@gmail.com?subject=Iran%20Negasht%20website%20message" method="post" encType="text/plain">
          <label htmlFor="contact-name">{isEnglish ? "Your name" : "نام شما"}<input id="contact-name" name="Name" autoComplete="name" required maxLength="100" /></label>
          <label htmlFor="contact-email">{isEnglish ? "Your email" : "ایمیل شما"}<input id="contact-email" name="Email" type="email" autoComplete="email" required maxLength="254" /></label>
          <label htmlFor="contact-message">{isEnglish ? "Message" : "پیام"}<textarea id="contact-message" name="Message" rows="5" required maxLength="3000" /></label>
          <button className="button button-gold" type="submit">{isEnglish ? "Open email app" : "بازکردن برنامهٔ ایمیل"}</button>
        </form>
      </section>
    </>
  );
}

function CreditsContent({ language }) {
  const isEnglish = language === "en";
  return (
    <>
      <p className="credits-note">{isEnglish ? "Text sources and image licences are listed below for independent checking." : "منابع متن و مجوز تصاویر برای بررسی مستقل در ادامه آمده‌اند."}</p>
      <section className="page-card source-list">
        <h2>{isEnglish ? "Text sources" : "منابع متن"}</h2>
        <ul>
          <li><a href={sourceLinks.iranica.href} target="_blank" rel="noreferrer">{sourceLinks.iranica[language]}</a></li>
          <li><a href={sourceLinks.unesco.href} target="_blank" rel="noreferrer">{sourceLinks.unesco[language]}</a></li>
          {hafezEntries.map((entry) => <li key={entry.id}><a href={entry.source} target="_blank" rel="noreferrer">{entry.reference[language]}</a></li>)}
          {cultureTopics.flatMap((topic) => topic.references).map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.label}</a></li>)}
          <li><a href={haftsinItems[0].source} target="_blank" rel="noreferrer">{isEnglish ? "Encyclopaedia Iranica · Haft-Sin" : "دانشنامهٔ ایرانیکا · هفت‌سین"}</a></li>
        </ul>
      </section>
      <CreditList language={language} />
      <section className="page-card credits-tools">
        <h2>{isEnglish ? "Artwork, fonts, libraries, and tools" : "هنر، قلم‌ها، کتابخانه‌ها و ابزارها"}</h2>
        <ul>
          <li>{isEnglish ? "Site emblem: an Achaemenid gateway and mountain, original artwork supplied for this project." : "نشان سایت: دروازه و کوه هخامنشی، اثر اصلی که برای این پروژه در اختیار قرار گرفته است."}</li>
          <li>{isEnglish ? "Vazirmatn by Saber Rastikerdar — SIL Open Font License 1.1." : "وزیرمتن، ساختهٔ صابر راستی‌کردار — مجوز SIL Open Font License 1.1."}</li>
          <li>{isEnglish ? "Leaflet 1.9.4 — BSD 2-Clause License." : "Leaflet 1.9.4 — مجوز BSD 2-Clause."}</li>
          <li>{isEnglish ? "Map boundaries: Natural Earth (public domain), bundled offline with the site. Place records: Wikidata and OpenStreetMap contributors (ODbL)." : "مرزهای نقشه: Natural Earth (مالکیت عمومی) که به‌صورت محلی همراه سایت عرضه می‌شود. داده‌های مکان: ویکی‌داده و مشارکت‌کنندگان OpenStreetMap (ODbL)."}</li>
          <li>{isEnglish ? "React and React DOM — MIT License." : "React و React DOM — مجوز MIT."}</li>
          <li>{isEnglish ? "Ant Design and Ant Design Icons — MIT License." : "Ant Design و Ant Design Icons — مجوز MIT."}</li>
          <li>{isEnglish ? "Vite — MIT License." : "Vite — مجوز MIT."}</li>
          <li>{isEnglish ? "Hafez text: Ganjoor. Place records: Wikidata and OpenStreetMap contributors (ODbL)." : "متن حافظ: گنجور. داده‌های مکان: ویکی‌داده و مشارکت‌کنندگان OpenStreetMap (ODbL)."}</li>
        </ul>
      </section>
    </>
  );
}

export default function GenericPage({ page, language, pageId }) {
  const isEnglish = language === "en";
  const title = pageTitle(page, language);
  const description = isEnglish ? page.descEn : page.descFa;
  const linkIds = pageId === "sitemap"
    ? pages.map((item) => item.id)
    : pages.filter((item) => item.id !== pageId).slice(0, 6).map((item) => item.id);

  let content;
  if (pageId === "about") {
    content = <AboutContent language={language} />;
  } else if (pageId === "contact") {
    content = <ContactContent language={language} />;
  } else if (pageId === "faq") {
    content = (
      <section className="page-card faq-list">
        {faqEntries.map((entry) => (
          <details key={entry.question[0]}>
            <summary>{entry.question[isEnglish ? 1 : 0]}</summary>
            <p>{entry.answer[isEnglish ? 1 : 0]}</p>
          </details>
        ))}
      </section>
    );
  } else if (pageId === "guide") {
    const guideLinks = ["map", "hafez", "name", "pattern", "haftsin", "quiz"];
    content = (
      <>
        <section className="page-card guide-links">
          <h2>{isEnglish ? "Explore Iran Negasht" : "در ایران نگاشت کاوش کن"}</h2>
          <ul>{guideLinks.map((id) => {
            const item = pages.find((candidate) => candidate.id === id);
            return <li key={id}><a href={pageHref(item, pageId)}>{pageTitle(item, language)}</a></li>;
          })}</ul>
          <p>{isEnglish ? "Use the page controls and keyboard focus order to explore; source links and image credits are provided on each page." : "از کنترل‌های هر صفحه و ترتیب پیمایش صفحه‌کلید استفاده کن؛ پیوند منابع و اعتبار تصاویر در هر صفحه آمده است."}</p>
        </section>
        <section className="page-card">
          <h2>{isEnglish ? "Guided tour" : "تور راهنمای سایت"}</h2>
          <p>{isEnglish ? "Take a short tour of the main interface controls." : "در یک تور کوتاه با کنترل‌های اصلی رابط آشنا شو."}</p>
          <GuideTour language={language} />
        </section>
      </>
    );
  } else if (pageId === "credits") {
    content = <CreditsContent language={language} />;
  } else if (pageId === "privacy") {
    content = (
      <section className="page-card privacy-copy">
        <h2>{isEnglish ? "Stored on this device" : "ذخیره‌شده روی همین دستگاه"}</h2>
        <p>{isEnglish ? "Iran Negasht stores the selected language and theme, quiz progress, text-size preference, and optional page-feedback rating/comment in this browser's local storage. This information is not sent to an Iran Negasht server and can be removed by clearing this site's browser data." : "ایران نگاشت زبان و پوستهٔ انتخاب‌شده، پیشرفت آزمون، اندازهٔ متن و امتیاز یا دیدگاه اختیاری هر صفحه را در فضای ذخیره‌سازی محلی همین مرورگر نگه می‌دارد. این اطلاعات به سرور ایران نگاشت فرستاده نمی‌شوند و با پاک‌کردن داده‌های سایت از مرورگر حذف می‌شوند."}</p>
        <p>{isEnglish ? "The site does not operate an account system, analytics, public comment feed, or visitor counter. The heritage map uses bundled Natural Earth boundaries and makes no tile-server requests. The name tool loads calligraphy fonts from Google Fonts, and Hafez readings request public text from Ganjoor. Those services may receive routine connection data under their own privacy policies." : "این سایت حساب کاربری، ابزار آمارگیری، دیدگاه عمومی یا شمارندهٔ بازدید ندارد. نقشهٔ میراث از مرزهای محلی Natural Earth استفاده می‌کند و درخواستی به سرویس کاشی نمی‌فرستد. ابزار نام قلم‌های خوش‌نویسی را از Google Fonts بارگیری می‌کند و خوانش حافظ متن عمومی را از گنجور می‌خواند. این سرویس‌ها ممکن است طبق سیاست خود داده‌های معمول اتصال را دریافت کنند."}</p>
      </section>
    );
  } else if (pageId === "sitemap") {
    content = <section className="page-card"><h2>{isEnglish ? "All pages" : "همهٔ صفحه‌ها"}</h2><RelatedLinks language={language} pageId={pageId} ids={linkIds} /></section>;
  } else if (pageId === "not-found") {
    content = (
      <section className="page-card not-found-content">
        <p className="section-kicker">404</p>
        <h2>{isEnglish ? "This page could not be found" : "این صفحه پیدا نشد"}</h2>
        <p>{isEnglish ? "The address may have changed, or the link may be incorrect. Try one of these pages instead." : "شاید نشانی تغییر کرده یا پیوند نادرست باشد. یکی از صفحه‌های زیر را امتحان کن."}</p>
        <RelatedLinks language={language} pageId={pageId} ids={["home", "map", "culture", "sitemap"].filter((id) => id !== "home")} />
        <a className="button button-gold" href="./index.html">{isEnglish ? "Go to home" : "رفتن به خانه"}</a>
      </section>
    );
  } else {
    content = <p>{isEnglish ? "This page introduces the Iran Negasht project and links to the site's interactive features." : "این صفحه به معرفی پروژهٔ ایران نگاشت و پیوند ابزارهای تعاملی آن می‌پردازد."}</p>;
  }

  return (
    <>
      <PageHero language={language} pageId={pageId} title={title} description={description} />
      <section className="page-main">
        {pageId !== "sitemap" && pageId !== "not-found" && (
          <div className="page-content-intro">
            <h2>{isEnglish ? "About this page" : "دربارهٔ این بخش"}</h2>
            <p>{description}</p>
          </div>
        )}
        {content}
        {pageId !== "sitemap" && pageId !== "credits" && pageId !== "not-found" && (
          <section className="page-card">
            <h2>{isEnglish ? "Explore more" : "بیشتر کاوش کن"}</h2>
            <RelatedLinks language={language} pageId={pageId} ids={linkIds} />
          </section>
        )}
      </section>
    </>
  );
}
