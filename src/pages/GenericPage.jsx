/**
 * Shared content pages (about, contact, credits, FAQ, privacy) plus the validated contact form used when no API is configured.
 */
import React, { useEffect, useState } from "react";
import { sites } from "../../js/data/sites.js";
import { hafezEntries } from "../../js/data/hafez.js";
import { haftsinItems } from "../../js/data/haftsin.js";
import { cultureTopics } from "../../js/data/culture.js";
import { instruments } from "../../js/data/instruments.js";
import { newsPosts } from "../../js/data/news.js";
import PageHero from "../components/PageHero.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import SiteStats from "../components/SiteStats.jsx";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import { learningPaths } from "../data/learningPaths.js";
import { recipePhotos } from "../data/recipePhotos.js";
import { shahnamehPhotos } from "../data/shahnamehPhotos.js";
import { videos } from "../data/videos.js";
import { NAME_MAX, MESSAGE_MAX, firstErrorField, normalizeEmail, validateContact } from "../lib/validation.js";
import { isApiConfigured, submitContact } from "../lib/api.js";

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

const relatedSites = [
  { fa: "میراث فرهنگی ناملموس یونسکو", en: "UNESCO Intangible Cultural Heritage", href: "https://ich.unesco.org/", note: { fa: "پرونده‌های نوروز و یلدا", en: "Nowruz and Yalda files" } },
  { fa: "دانشنامهٔ ایرانیکا", en: "Encyclopaedia Iranica", href: "https://iranicaonline.org/", note: { fa: "پژوهش تاریخ و ادب ایران", en: "Reference works on Iranian history and literature" } },
  { fa: "گنجور", en: "Ganjoor", href: "https://ganjoor.net/", note: { fa: "متن شعر فارسی", en: "Persian poetry texts" } },
  { fa: "ویکی‌مدیا کامانز", en: "Wikimedia Commons", href: "https://commons.wikimedia.org/", note: { fa: "منبع عکس‌های دارای مجوز", en: "Source of the licensed photographs" } },
  { fa: "ویکی‌داده", en: "Wikidata", href: "https://www.wikidata.org/", note: { fa: "داده‌های باز مکان‌ها", en: "Open place data" } },
  { fa: "OpenStreetMap", en: "OpenStreetMap", href: "https://www.openstreetmap.org/", note: { fa: "داده‌های جغرافیایی مشارکتی", en: "Collaborative geographic data" } },
  { fa: "Natural Earth", en: "Natural Earth", href: "https://www.naturalearthdata.com/", note: { fa: "مرزهای عمومی نقشه", en: "Public-domain map boundaries" } }
];

function getFaqEntries() {
  const apiReady = isApiConfigured();
  return [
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
    answer: [
      apiReady
        ? "بله. پس از بررسی ورودی در مرورگر، نام، نشانی ایمیل، متن پیام و زبان رابط به سرور ایران نگاشت فرستاده و در پایگاه‌دادهٔ SQLite ذخیره می‌شوند. برای جلوگیری از ارسال پیاپی، هش نمکی نشانی IP هم برای مدتی کوتاه نگه داشته می‌شود؛ خود نشانی IP در پایگاه‌داده ذخیره نمی‌شود. پیام‌ها فقط برای پاسخ‌گویی و بررسی نگه‌داری می‌شوند و با درخواست ایمیلی حذف می‌شوند."
        : "خیر. فرم فقط برنامهٔ ایمیل دستگاه را با پیام آماده باز می‌کند و چیزی به سرور ایران نگاشت ارسال نمی‌کند.",
      apiReady
        ? "Yes. After the browser check passes, your name, email address, message, and interface language are sent to the Iran Negasht server and stored in its SQLite database. A salted hash of your IP address is also kept briefly to stop repeated submissions; the raw IP address is not stored in the database. Messages are kept only to reply and review, and are deleted on email request."
        : "No. The form only opens your device's email app with a prepared message; it does not send anything to an Iran Negasht server."
    ]
  },
  {
    question: ["فرم عضویت در یادداشت‌های به‌روزرسانی چه می‌کند؟", "What does the update-notes subscription form do?"],
    answer: [
      apiReady
        ? "اگر ایمیلت را در «ایران نگاشت من» ثبت کنی، فقط همان ایمیل، زبان رابط و زمان درخواست در پایگاه‌دادهٔ سرور ذخیره می‌شود و وضعیت آن «در انتظار تأیید» است. ایران نگاشت هنوز سرویس ارسال ایمیل خودکار ندارد؛ برای فعال‌سازی یا حذف درخواست با ایمیل پروژه تماس بگیر. عضویت محلی و نمایهٔ اختیاری همچنان فقط در مرورگر می‌مانند."
        : "در نسخهٔ ایستا عضویت فقط یک تنظیم محلی در همین مرورگر است و چیزی به سرور فرستاده نمی‌شود. برای درخواست ایمیلی از پیوند «درخواست عضویت با ایمیل» در همان صفحه استفاده کن یا خوراک RSS را دنبال کن.",
      apiReady
        ? "If you enter an email in My Iran Negasht, only that email, interface language, and request time are stored in the project server database with the status “pending”. Iran Negasht does not have an automated email service yet; contact the project by email to confirm or remove a request. The local subscription setting and optional profile still stay in your browser only."
        : "In the static build the subscription is only a local browser setting and nothing is sent to a server. Use the “Request email subscription” link on that page, or follow the RSS feed instead."
    ]
  },
  {
    question: ["آیا حساب کاربری آنلاین دارید؟", "Is there an online account?"],
    answer: ["خیر. «ایران نگاشت من» یک نمایهٔ اختیاری و محلی است که فقط در همین مرورگر می‌ماند؛ گذرواژهٔ آن با PBKDF2-SHA-256 درهم‌سازی می‌شود و به سرور نمی‌رود. برای حذف کامل، از همان صفحه «حذف نمایه و داده‌های محلی» را بزن.", "No. My Iran Negasht is an optional local profile that stays in this browser; its passphrase is hashed with PBKDF2-SHA-256 and is not sent anywhere. To remove everything, use Delete profile and local data on that page."]
  },
  {
    question: ["آمار بازدید از کجا می‌آید؟", "Where do the visit statistics come from?"],
    answer: ["شمار بازدید فقط روی همین دستگاه و در حافظهٔ مرورگر ثبت می‌شود. ایران نگاشت ابزار آمار سروری، کوکی تبلیغاتی یا شمارندهٔ مشترک ندارد.", "The visit count is recorded only on this device in browser storage. Iran Negasht has no server analytics, advertising cookies, or shared visitor counter."]
  }
  ];
}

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
    ...instruments.filter((instrument) => instrument.audioPath && instrument.credits.audio).map((instrument) => ({
      title: `${instrument.name[language]} — ${instrument.credits.audio.title[language]}`,
      source: instrument.credits.audio.source,
      credit: `${instrument.credits.audio.credit}${instrument.credits.audio.relation ? ` · ${language === "fa" ? "ساز مرتبط" : "related instrument"}: ${instrument.credits.audio.relation[language]}` : ""}`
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
      <h2>{language === "fa" ? "اعتبار تصاویر، ویدیوها و صداها" : "Image, video, and audio credits"}</h2>
      <p>{language === "fa" ? "پیوند هر منبع را برای دیدن نویسنده و مجوز باز کنید. قطعه‌های صوتی سازها برش خورده و به MP3 تبدیل شده‌اند و ضبط ساز مرتبط در همان‌جا برچسب خورده است." : "Open each source link to review its author and license. Instrument clips are trimmed and re-encoded to MP3, and related-instrument recordings are labelled."}</p>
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
      ["Project history", "The first pages were created on 4 December 2026. Heritage records, recipe photographs, and Shahnameh illustrations were added on 6 December 2026. The site was rebranded as Iran Negasht, reviewed, and expanded through 14 December 2026; the dated record is on the Site Updates page."],
      ["How it was built", "Iran Negasht uses React 19, Vite 6, semantic HTML, CSS, and JavaScript. Leaflet 1.9 powers the heritage map, and the complete Divan of Hafez is bundled locally."],
      ["Data and sources", "Hafez's text comes from Ganjoor, place records from Wikidata and OpenStreetMap, and photographs from Wikimedia Commons. Text references include Encyclopaedia Iranica and UNESCO."],
      ["Editorial standards", "Every factual page names its source. Original creative tools are labelled as original work, and the Shahnameh what-if branches are marked as fiction. Corrections are recorded on the Site Updates page, and readers can email the editorial team."],
      ["Browser support", "The site is tested in current versions of Chrome, Edge, Firefox, and Safari with JavaScript enabled. Layouts adapt from small phones to wide screens, and printing uses a dedicated print stylesheet."],
      ["Accessibility", "Pages use semantic headings, a skip link, visible keyboard focus, reduced-motion support, adjustable text size, and controls that work without a mouse."],
      ["Support and independence", "Iran Negasht is a free, non-commercial school project with no advertising or paid tier. Support is provided by email and through the public GitHub issue tracker; corrections and accessibility reports are handled first."]
    ]
    : [
      ["هدف‌ها", "معرفی فرهنگ و تاریخ ایران با صفحه‌های دوزبانه و دسترس‌پذیر، ابزارهای تعاملی یادگیری و نوشته‌های دارای منبع."],
      ["مخاطبان", "دانش‌آموزان، آموزگاران، خانواده‌ها و خوانندگان کنجکاو. ایران نگاشت یک پروژهٔ دانش‌آموزی طراحی وب است، نه مرجع رسمی میراث."],
      ["تاریخ ایجاد", "۴ دسامبر ۲۰۲۶. نخستین commit پروژه در همین تاریخ ثبت شد."],
      ["پیشینهٔ پروژه", "صفحه‌های نخست در ۴ دسامبر ۲۰۲۶ ساخته شدند. داده‌های میراثی، عکس‌های خوراک و نگاره‌های شاهنامه در ۶ دسامبر ۲۰۲۶ افزوده شدند. سایت با نام ایران نگاشت بازبینی و تا ۱۴ دسامبر ۲۰۲۶ گسترش یافت؛ فهرست تاریخ‌دار در صفحهٔ به‌روزرسانی‌ها آمده است."],
      ["شیوهٔ ساخت", "ایران نگاشت با React 19، Vite 6، HTML معنایی، CSS و JavaScript ساخته شده است. نقشه از Leaflet 1.9 استفاده می‌کند. متن کامل دیوان حافظ به‌صورت محلی همراه سایت عرضه می‌شود."],
      ["داده‌ها و منابع", "متن حافظ از گنجور، داده‌های مکانی از ویکی‌داده و OpenStreetMap، و عکس‌ها از ویکی‌مدیا کامانز گرفته شده‌اند. منابع متنی شامل دانشنامهٔ ایرانیکا و یونسکو است."],
      ["استانداردهای تحریریه", "هر صفحهٔ واقعیت‌محور منبع خود را نام می‌برد. ابزارهای خلاقانهٔ اصلی به‌عنوان اثر این پروژه معرفی می‌شوند و شاخه‌های «چه می‌شد اگر» شاهنامه آشکارا خیالی‌اند. اصلاح‌ها در صفحهٔ به‌روزرسانی‌ها ثبت می‌شوند و خواننده می‌تواند به تحریریه ایمیل بزند."],
      ["پشتیبانی مرورگر", "سایت در نسخه‌های کنونی Chrome، Edge، Firefox و Safari با JavaScript فعال آزموده می‌شود. چیدمان از گوشی کوچک تا نمایشگر پهن تغییر می‌کند و چاپ از شیوه‌نامهٔ اختصاصی چاپ استفاده می‌کند."],
      ["دسترس‌پذیری", "صفحه‌ها از سرتیترهای معنایی، پیوند پرش به محتوا، نشانگر فوکوس دیدنی، احترام به کاهش حرکت، اندازهٔ متن قابل تنظیم و کنترل‌های بدون ماوس استفاده می‌کنند."],
      ["پشتیبانی و استقلال", "ایران نگاشت پروژه‌ای دانش‌آموزی، رایگان و غیرتجاری است و آگهی یا نسخهٔ پرداختی ندارد. پشتیبانی با ایمیل و پیگیر مسائل عمومی GitHub انجام می‌شود؛ اصلاح‌ها و گزارش‌های دسترس‌پذیری اولویت دارند."]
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
    <>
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
      <SiteStats language={language} />
      <section className="page-card related-site-list">
        <h2>{isEnglish ? "Related sites and references" : "سایت‌ها و منابع مرتبط"}</h2>
        <p>{isEnglish ? "These independent organisations provide the source material and further reading behind Iran Negasht." : "این سازمان‌های مستقل مواد منبع و مطالعهٔ بیشتر پشت ایران نگاشت را فراهم می‌کنند."}</p>
        <ul>
          {relatedSites.map((site) => (
            <li key={site.href}>
              <a href={site.href} target="_blank" rel="noreferrer">{isEnglish ? site.en : site.fa} ↗</a>
              <span>{isEnglish ? site.note.en : site.note.fa}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function ContactContent({ language }) {
  const isEnglish = language === "en";
  const apiReady = isApiConfigured();
  const labels = isEnglish
    ? {
      name: "Your name", email: "Your email", message: "Message",
      messageHint: "At least 10 and at most 3,000 characters.",
      submit: "Open email app", submitApi: "Send message", sending: "Sending…",
      sent: "Your message was saved on the server. Thank you!",
      mailto: "Your email app was opened with a prepared message. If nothing happened, use this link:",
      openMail: "Open the email app",
      sendByEmail: "Send by email instead",
      failure: "The message could not be sent. Please try again.",
      invalid: "Some fields need attention. Check the messages beside each field.",
      network: "The server could not be reached. You can send the same message by email:",
      rate: "Too many messages were sent from this device. Try again in a few minutes.",
      server: "The server could not save the message. Try again later or send email.",
      fields: {
        "name-required": "Enter your name.",
        "name-short": "Use at least 2 characters for the name.",
        "name-long": "Keep the name under 80 characters.",
        "email-required": "Enter your email address.",
        "email-invalid": "That email address is not valid. Example: name@example.com",
        "email-long": "That email address is too long.",
        "message-required": "Write a message.",
        "message-short": "The message needs at least 10 characters.",
        "message-long": "Keep the message under 3,000 characters."
      }
    }
    : {
      name: "نام شما", email: "ایمیل شما", message: "پیام",
      messageHint: "دست‌کم ۱۰ و حداکثر ۳۰۰۰ نویسه.",
      submit: "بازکردن برنامهٔ ایمیل", submitApi: "ارسال پیام", sending: "در حال ارسال…",
      sent: "پیام شما در سرور ذخیره شد. سپاس!",
      mailto: "برنامهٔ ایمیل با پیامی آماده باز شد. اگر باز نشد، از این پیوند استفاده کنید:",
      openMail: "باز کردن برنامهٔ ایمیل",
      sendByEmail: "ارسال همین پیام با ایمیل",
      failure: "پیام ارسال نشد. لطفاً دوباره تلاش کنید.",
      invalid: "بعضی کادرها به اصلاح نیاز دارند؛ پیام کنار هر کادر را ببینید.",
      network: "به سرور دسترسی نبود. می‌توانید همین پیام را با ایمیل بفرستید:",
      rate: "از این دستگاه پیام‌های زیادی فرستاده شده است. چند دقیقه بعد دوباره تلاش کنید.",
      server: "سرور نتوانست پیام را ذخیره کند. بعداً تلاش کنید یا ایمیل بزنید.",
      fields: {
        "name-required": "نام را بنویسید.",
        "name-short": "نام دست‌کم ۲ نویسه باشد.",
        "name-long": "نام حداکثر ۸۰ نویسه باشد.",
        "email-required": "نشانی ایمیل را بنویسید.",
        "email-invalid": "نشانی ایمیل معتبر نیست؛ نمونه: name@example.com",
        "email-long": "نشانی ایمیل بیش از حد بلند است.",
        "message-required": "متن پیام را بنویسید.",
        "message-short": "پیام دست‌کم ۱۰ نویسه باشد.",
        "message-long": "پیام حداکثر ۳۰۰۰ نویسه باشد."
      }
    };

  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [phase, setPhase] = useState("idle");
  const [failureText, setFailureText] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  function updateField(field, value) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => (previous[field] ? { ...previous, [field]: null } : previous));
    if (phase !== "idle") {
      setPhase("idle");
      setFailureText("");
    }
  }

  function checkField(field) {
    const result = validateContact(values);
    setErrors((previous) => ({ ...previous, [field]: result[field] }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const result = validateContact(values);
    setErrors(result);
    const firstInvalid = firstErrorField(result);
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      setFailureText(labels.invalid);
      setPhase("invalid");
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: normalizeEmail(values.email),
      message: values.message.trim(),
      locale: language
    };

    // A prepared email fallback is used both for the static build and when
    // the server is unreachable, so the visitor never loses the typed message.
    const buildMailtoHref = () => `mailto:tajprogram710@gmail.com?subject=${encodeURIComponent(
      isEnglish ? "Iran Negasht website message" : "پیام وب‌سایت ایران نگاشت"
    )}&body=${encodeURIComponent(
      `${isEnglish ? "Name" : "نام"}: ${payload.name}\n${isEnglish ? "Email" : "ایمیل"}: ${payload.email}\n\n${payload.message}`
    )}`;

    if (apiReady) {
      setPhase("sending");
      setFailureText("");
      try {
        await submitContact(payload);
        setValues({ name: "", email: "", message: "" });
        setFailureText("");
        setMailtoHref("");
        setPhase("sent");
      } catch (error) {
        if (error?.fields) {
          setErrors(error.fields);
          const first = Object.keys(error.fields).find((field) => error.fields[field]);
          if (first) document.getElementById(`contact-${first}`)?.focus();
        }
        setMailtoHref(buildMailtoHref());
        if (error?.code === "offline" || error?.code === "timeout") {
          setPhase("network");
          setFailureText(labels.network);
        } else if (error?.code === "rate-limited") {
          setPhase("rate");
          setFailureText(labels.rate);
        } else if (error?.code === "server") {
          setPhase("error");
          setFailureText(labels.server);
        } else if (error?.code === "invalid") {
          setPhase("invalid");
          setFailureText(error?.fields ? labels.invalid : labels.failure);
        } else {
          setPhase("error");
          setFailureText(labels.failure);
        }
      }
      return;
    }

    // Static build: a validated message is handed to the visitor's mail app.
    const href = buildMailtoHref();
    setMailtoHref(href);
    setFailureText("");
    setPhase("mailto");
    window.location.href = href;
  }

  const errorText = (field) => (errors[field] ? labels.fields[errors[field]] : "");

  return (
    <>
      <section className="page-card contact-details">
        <h2>{isEnglish ? "Contact details" : "راه‌های تماس"}</h2>
        <p>{isEnglish ? "Email: " : "ایمیل: "}<a href="mailto:tajprogram710@gmail.com">tajprogram710@gmail.com</a></p>
        <p>{isEnglish ? "Phone: " : "تلفن: "}<a href="tel:+989387597786" dir="ltr">+98 938 759 7786</a></p>
        <p>{isEnglish ? "Location: Iran. A postal address is available on request by email." : "موقعیت: ایران. نشانی پستی در صورت نیاز از طریق ایمیل در دسترس است."}</p>
        <p>{isEnglish ? "Project manager, author, and designer: Taha Farzaneh (" : "مدیر، نویسنده و طراح پروژه: طاها فرزان ("}<a href="https://github.com/tajtaha" target="_blank" rel="noreferrer">@tajtaha</a>)</p>
        <p>{isEnglish ? "Teacher and supervisor: Abbas Ashofteh" : "آموزگار و ناظر پروژه: عباس آشفته"}</p>
      </section>

      <section className="page-card contact-channels">
        <h2>{isEnglish ? "Response and other channels" : "پاسخ‌گویی و راه‌های دیگر"}</h2>
        <p>{isEnglish ? "Iran Negasht is maintained alongside school lessons, so please allow a few school days for a reply. For a factual correction or a privacy concern, write “Correction” or “Privacy” in the subject so the message is handled first." : "ایران نگاشت در کنار درس‌های مدرسه نگه‌داری می‌شود؛ لطفاً برای پاسخ چند روز مدرسه فرصت بده. برای اصلاح یک واقعیت یا نگرانی حریم خصوصی، در موضوع ایمیل «اصلاح» یا «حریم خصوصی» بنویس تا پیام زودتر دیده شود."}</p>
        <ul className="about-team-list">
          <li><a href="https://github.com/tajtaha/pars/issues" target="_blank" rel="noreferrer">{isEnglish ? "Report a technical issue on GitHub" : "گزارش مشکل فنی در GitHub"}</a></li>
          <li><a href="../feed.xml" type="application/rss+xml">{isEnglish ? "Follow changes with the RSS feed" : "دنبال‌کردن تغییرها با خوراک RSS"}</a></li>
          <li><a href={pageHref(pages.find((page) => page.id === "updates"), "contact")}>{isEnglish ? "Read the dated changelog" : "خواندن دفتر تاریخ‌دار تغییرها"}</a></li>
          <li><a href={pageHref(pages.find((page) => page.id === "account"), "contact")}>{isEnglish ? "Manage update notes in My Iran Negasht" : "مدیریت یادداشت‌های به‌روزرسانی در ایران نگاشت من"}</a></li>
        </ul>
        <p><a href={`mailto:tajprogram710@gmail.com?subject=${encodeURIComponent(isEnglish ? "Correction request: Iran Negasht article" : "درخواست اصلاح: نوشتهٔ ایران نگاشت")}`}>{isEnglish ? "Send an article correction" : "ارسال اصلاح برای یک نوشته"}</a></p>
      </section>

      <section className="page-card">
        <h2>{isEnglish ? "Prepare a message" : "آماده‌سازی پیام"}</h2>
        <p>
          {apiReady
            ? (isEnglish
              ? "The message is checked here and then saved on the project server. Only the name, email, message, and interface language are stored; nothing else is collected."
              : "پیام نخست در همین صفحه بررسی و سپس در سرور پروژه ذخیره می‌شود. فقط نام، ایمیل، متن پیام و زبان رابط ذخیره می‌شوند و دادهٔ دیگری گردآوری نمی‌شود.")
            : (isEnglish
              ? "This form checks your message first, then opens your email application with it ready to send. Nothing is sent to a server. You can also write directly to the address above."
              : "این فرم نخست پیام را بررسی می‌کند و سپس آن را در برنامهٔ ایمیل شما آمادهٔ ارسال می‌کند. اطلاعاتی به سرور فرستاده نمی‌شود. می‌توانید مستقیم هم به نشانی بالا بنویسید.")}
        </p>
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <label htmlFor="contact-name">
            {labels.name}
            <input
              id="contact-name"
              name="Name"
              autoComplete="name"
              maxLength={NAME_MAX}
              required
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              onBlur={() => checkField("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
            />
            {errors.name ? <span className="field-error" id="contact-name-error" role="alert">{errorText("name")}</span> : null}
          </label>
          <label htmlFor="contact-email">
            {labels.email}
            <input
              id="contact-email"
              name="Email"
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={254}
              required
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              onBlur={() => checkField("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
            />
            {errors.email ? <span className="field-error" id="contact-email-error" role="alert">{errorText("email")}</span> : null}
          </label>
          <label htmlFor="contact-message">
            {labels.message}
            <textarea
              id="contact-message"
              name="Message"
              rows="5"
              maxLength={MESSAGE_MAX}
              required
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
              onBlur={() => checkField("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={`contact-message-hint${errors.message ? " contact-message-error" : ""}`}
            />
            <small className="field-hint" id="contact-message-hint">{labels.messageHint}</small>
            {errors.message ? <span className="field-error" id="contact-message-error" role="alert">{errorText("message")}</span> : null}
          </label>
          <button className="button button-gold" type="submit" disabled={phase === "sending"}>
            {phase === "sending" ? labels.sending : apiReady ? labels.submitApi : labels.submit}
          </button>
          <p
            className={`form-status${["invalid", "error", "network", "rate"].includes(phase) ? " is-error" : ""}`}
            role={["invalid", "error", "network", "rate"].includes(phase) ? "alert" : "status"}
            aria-live={["invalid", "error", "network", "rate"].includes(phase) ? "assertive" : "polite"}
          >
            {phase === "sent" ? labels.sent : null}
            {phase === "mailto" ? (
              <>
                {labels.mailto}{" "}
                <a href={mailtoHref}>{labels.openMail}</a>
              </>
            ) : null}
            {failureText || null}
            {["error", "network", "rate"].includes(phase) && mailtoHref ? (
              <>
                {" "}
                <a href={mailtoHref}>{labels.sendByEmail}</a>
              </>
            ) : null}
          </p>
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
      <section className="page-card editorial-standards">
        <h2>{isEnglish ? "Editorial standards and corrections" : "استانداردهای تحریریه و اصلاح‌ها"}</h2>
        <p>{isEnglish ? "Factual pages name the source used for each claim and link to it. Original tools are labelled as original project work, and fictional Shahnameh branches are marked in the interface. When a mistake is found, the correction is recorded on the Site Updates page and the affected page is changed." : "صفحه‌های واقعیت‌محور منبع هر ادعا را نام می‌برند و به آن پیوند می‌دهند. ابزارهای اصلی به‌عنوان اثر این پروژه معرفی می‌شوند و شاخه‌های خیالی شاهنامه در رابط مشخص‌اند. هنگام یافتن خطا، اصلاح در صفحهٔ به‌روزرسانی‌ها ثبت و صفحهٔ مربوط به‌روز می‌شود."}</p>
        <p>{isEnglish ? "To report a correction or a security concern, email tajprogram710@gmail.com. The site also publishes a security contact file at /.well-known/security.txt." : "برای گزارش اصلاح یا نگرانی امنیتی به tajprogram710@gmail.com ایمیل بزن. سایت یک پروندهٔ تماس امنیتی هم در ‎/.well-known/security.txt منتشر می‌کند."}</p>
        <h3>{isEnglish ? "How to cite this site" : "شیوهٔ ارجاع به این سایت"}</h3>
        <p dir="ltr" className="cite-example">Iran Negasht. “Page title.” https://irannegasht.ir/pages/&lt;page&gt;.html, accessed 14 December 2026.</p>
      </section>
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
        {getFaqEntries().map((entry) => (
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
        <section className="page-card learning-paths">
          <h2>{isEnglish ? "Learning paths" : "مسیرهای یادگیری"}</h2>
          <p>{isEnglish ? `${learningPaths.length} short routes connect a tool to its context and end with a simple check. They are suggestions, not a formal curriculum.` : `${new Intl.NumberFormat("fa-IR").format(learningPaths.length)} مسیر کوتاه، یک ابزار را به زمینه‌اش پیوند می‌دهد و با یک تمرین ساده پایان می‌یابد. این‌ها پیشنهادند، نه برنامهٔ درسی رسمی.`}</p>
          <p className="learning-paths-note"><a href={pageHref(pages.find((page) => page.id === "paths"), pageId)}>{isEnglish ? "Open Learning Paths to tick steps and keep local progress" : "صفحهٔ مسیرهای یادگیری را باز کنید تا گام‌ها را تیک بزنید و پیشرفت محلی را نگه دارید"}</a></p>
          <div className="learning-path-grid">
            {learningPaths.map((path) => (
              <article className="learning-path" key={path.id}>
                <h3>{path.title[language]}</h3>
                <p className="learning-path-meta">
                  <span>{path.audience[language]}</span>
                  <span>{path.time[language]}</span>
                </p>
                <p>{path.goal[language]}</p>
                <ol>
                  {path.steps.map((id) => {
                    const item = pages.find((page) => page.id === id);
                    return item ? <li key={id}><a href={pageHref(item, pageId)}>{pageTitle(item, language)}</a></li> : null;
                  })}
                </ol>
                <p className="learning-path-check"><strong>{isEnglish ? "Check:" : "تمرین:"}</strong> {path.check[language]}</p>
              </article>
            ))}
          </div>
          <p className="learning-paths-note">{isEnglish ? "For teachers and families: every path uses pages with visible sources, needs no account, and can be printed. The Downloads page also offers printable recipe and Shahnameh collections." : "برای آموزگاران و خانواده‌ها: هر مسیر از صفحه‌های دارای منبع دیدنی استفاده می‌کند، به حساب کاربری نیاز ندارد و قابل چاپ است. صفحهٔ بارگیری مجموعه‌های چاپی خوراک و شاهنامه را هم عرضه می‌کند."}</p>
        </section>
      </>
    );
  } else if (pageId === "credits") {
    content = <CreditsContent language={language} />;
  } else if (pageId === "privacy") {
    content = (
      <section className="page-card privacy-copy">
        <h2>{isEnglish ? "Stored on this device" : "ذخیره‌شده روی همین دستگاه"}</h2>
        <p>{isEnglish ? "Iran Negasht stores the selected language, theme, accent colour, text size, quiz progress, quiz scores, optional page-feedback rating/comment, an optional local profile, its update-note preference, and local page-view counts in this browser. A profile passphrase is salted and hashed with PBKDF2-SHA-256 in this browser; the passphrase itself is never stored. This information can be removed from My Iran Negasht or by clearing this site's browser data." : "ایران نگاشت زبان، پوسته، رنگ تأکید، اندازهٔ متن، پیشرفت و امتیاز آزمون، امتیاز یا دیدگاه اختیاری هر صفحه، نمایهٔ محلی اختیاری، ترجیح یادداشت‌های به‌روزرسانی و شمار بازدید صفحه‌ها را در همین مرورگر نگه می‌دارد. گذرواژهٔ نمایه با نمک و PBKDF2-SHA-256 در همین مرورگر درهم‌سازی می‌شود و خود گذرواژه ذخیره نمی‌شود. این داده‌های محلی به سرور ایران نگاشت فرستاده نمی‌شوند و از صفحهٔ «ایران نگاشت من» یا با پاک‌کردن داده‌های سایت از مرورگر حذف می‌شوند."}</p>
        <p>{isEnglish ? "The local profile is not an online account, and there is no server-side analytics, advertising cookie, public comment feed, or shared visitor counter. The heritage map uses bundled Natural Earth boundaries and makes no tile-server requests. The name tool loads calligraphy fonts from Google Fonts, and Hafez readings request public text from Ganjoor. Those services may receive routine connection data under their own privacy policies. Local feedback, ratings, and profile settings stay in the browser; only a contact message or update-notes email you explicitly submit is sent to the project server." : "نمایهٔ محلی حساب آنلاین نیست و ابزار آمار سروری، کوکی تبلیغاتی، دیدگاه عمومی یا شمارندهٔ بازدید مشترک وجود ندارد. نقشهٔ میراث از مرزهای محلی Natural Earth استفاده می‌کند و درخواستی به سرویس کاشی نمی‌فرستد. ابزار نام قلم‌های خوش‌نویسی را از Google Fonts بارگیری می‌کند و خوانش حافظ متن عمومی را از گنجور می‌خواند. این سرویس‌ها ممکن است طبق سیاست خود داده‌های معمول اتصال را دریافت کنند. بازخورد، امتیاز و تنظیم‌های نمایه در مرورگر می‌مانند؛ فقط پیام تماس یا ایمیل عضویت که خودت صریحاً می‌فرستی به سرور پروژه فرستاده می‌شود."}</p>
        {isApiConfigured() ? (
          <>
            <h2>{isEnglish ? "Stored on the project server" : "ذخیره‌شده در سرور پروژه"}</h2>
            <p>{isEnglish ? "Contact form: after the browser check passes, the name, email address, message, interface language, status, and submission time are stored in a SQLite database on the project server. A salted SHA-256 hash of the IP address is kept briefly for rate limiting; the raw IP address is not stored in that database. Messages are used only to reply and review, and are deleted on email request." : "فرم تماس: پس از بررسی در مرورگر، نام، نشانی ایمیل، متن پیام، زبان رابط، وضعیت و زمان ارسال در پایگاه‌دادهٔ SQLite روی سرور پروژه ذخیره می‌شوند. برای محدودکردن ارسال‌های پیاپی، هش نمکی SHA-256 نشانی IP برای مدتی کوتاه نگه داشته می‌شود؛ خود نشانی IP در آن پایگاه‌داده ذخیره نمی‌شود. پیام‌ها فقط برای پاسخ‌گویی و بررسی استفاده می‌شوند و با درخواست ایمیلی حذف می‌شوند."}</p>
            <p>{isEnglish ? "Update-notes form: the submitted email, interface language, request status (pending, confirmed, or unsubscribed), and request/confirmation time are stored in the same database. Iran Negasht does not have an automated email service yet, so no automatic newsletter is sent. To confirm or delete a subscription request, email the project." : "فرم یادداشت‌های به‌روزرسانی: ایمیل ثبت‌شده، زبان رابط، وضعیت درخواست (در انتظار، تأییدشده یا لغوشده) و زمان درخواست/تأیید در همان پایگاه‌داده ذخیره می‌شوند. ایران نگاشت هنوز سرویس ارسال ایمیل خودکار ندارد، پس خبرنامهٔ خودکار فرستاده نمی‌شود. برای تأیید یا حذف درخواست عضویت به ایمیل پروژه پیام بده."}</p>
            <p>{isEnglish ? "Operations: the site is hosted on a server provided by the school. Standard technical access logs kept by the hosting operator may include request times and IP addresses. No third-party analytics or advertising cookies are used. Deleting the local profile clears only this browser; to request deletion of a stored message or subscription, email tajprogram710@gmail.com." : "بهره‌برداری: سایت روی سروری که مدرسه در اختیار گذاشته میزبانی می‌شود. گزارش‌های دسترسی فنی معمول که میزبان نگه می‌دارد ممکن است زمان درخواست و نشانی IP را داشته باشد. هیچ ابزار آمارگیری شخص ثالث یا کوکی تبلیغاتی استفاده نمی‌شود. حذف نمایه فقط همین مرورگر را پاک می‌کند؛ برای حذف پیام یا عضویت ذخیره‌شده به tajprogram710@gmail.com ایمیل بزن."}</p>
          </>
        ) : null}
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
