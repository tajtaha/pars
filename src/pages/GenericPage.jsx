import React, { useEffect, useState } from "react";
import { sites } from "../../js/data/sites.js";
import { hafezEntries } from "../../js/data/hafez.js";
import { haftsinItems } from "../../js/data/haftsin.js";
import PageHero from "../components/PageHero.jsx";
import { pageHref, pageTitle, pages } from "../data/pages.js";
import { recipePhotos } from "../data/recipePhotos.js";
import { shahnamehPhotos } from "../data/shahnamehPhotos.js";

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
    question: ["آیا متن‌های تاریخی سایت راستی‌آزمایی شده‌اند؟", "Are all historical texts verified?"],
    answer: ["نه. محتوای نمونه یا نیازمند بررسی با برچسب مشخص شده و باید پیش از انتشار با منابع معتبر سنجیده شود.", "No. Sample or verification-needed content is labeled and should be checked against reliable sources before publication."]
  },
  {
    question: ["آیا نقشه بدون اینترنت کار می‌کند؟", "Does the map work offline?"],
    answer: ["اطلاعات مکان‌ها همراه سایت بارگیری می‌شود، اما کاشی‌های نقشه از OpenStreetMap می‌آیند و برای نمایش نقشه به اینترنت نیاز است.", "Place records are bundled with the site, but map tiles come from OpenStreetMap and need an internet connection."]
  },
  {
    question: ["چرا بعضی مکان‌ها توضیح نمونه دارند؟", "Why do some places have sample descriptions?"],
    answer: ["توضیحات دریافت‌شده از منابع عمومی ممکن است ناقص باشند؛ هر رکورد پرچم نیازمند راستی‌آزمایی دارد.", "Descriptions collected from public references may be incomplete; each record is flagged for verification."]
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
    answer: ["خیر. فرم فقط برنامهٔ ایمیل دستگاه را با پیام آماده باز می‌کند و چیزی به سرور پارس ارسال نمی‌کند.", "No. The form only opens your device's email app with a prepared message; it does not send anything to a Pars server."]
  }
];

function RelatedLinks({ language, pageId, ids }) {
  const sourcePage = pageId === "not-found" ? "home" : pageId;
  return (
    <div className="page-link-grid">
      {ids.map((id) => {
        const page = pages.find((item) => item.id === id);
        if (!page) return null;
        return <a key={id} href={pageHref(page, sourcePage)}>{pageTitle(page, language)} ↗</a>;
      })}
    </div>
  );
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
    }))
  ].filter((item, index, list) => list.findIndex((other) => other.source === item.source) === index);

  return (
    <section className="page-card photo-credits">
      <h2>{language === "fa" ? "اعتبار تصاویر" : "Image credits"}</h2>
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
      ["Goals", "Introduce Iranian culture and history through bilingual, accessible pages and interactive learning tools."],
      ["Audience", "Students, educators, families, and curious readers. This is a student web-design project, not an official heritage authority."],
      ["Project history", "A short, sourced timeline of the project's development has not been added yet."],
      ["Creation date", "Not recorded yet."],
      ["Project manager", "Not listed yet."],
      ["Authors and designers", "Not listed yet."],
      ["How it was built", "Pars uses React, Vite, semantic HTML, CSS, and JavaScript. Leaflet powers the map; other interactions run in the browser."]
    ]
    : [
      ["هدف‌ها", "معرفی فرهنگ و تاریخ ایران با صفحه‌های دوزبانه و دسترس‌پذیر و ابزارهای تعاملی یادگیری."],
      ["مخاطبان", "دانش‌آموزان، آموزگاران، خانواده‌ها و خوانندگان کنجکاو. پارس پروژهٔ طراحی وب دانشجویی است، نه مرجع رسمی میراث."],
      ["پیشینهٔ پروژه", "خط زمانی کوتاه و مستند از روند شکل‌گیری پروژه هنوز اضافه نشده است."],
      ["تاریخ ایجاد", "هنوز ثبت نشده است."],
      ["مدیر پروژه", "هنوز معرفی نشده است."],
      ["نویسندگان و طراحان", "هنوز معرفی نشده‌اند."],
      ["شیوهٔ ساخت", "پارس با React، Vite، HTML معنایی، CSS و JavaScript ساخته شده است. نقشه از Leaflet استفاده می‌کند و دیگر تعامل‌ها در مرورگر اجرا می‌شوند."]
    ];
  return (
    <div className="info-card-grid">
      {blocks.map(([title, text]) => <section className="page-card" key={title}><h2>{title}</h2><p>{text}</p></section>)}
    </div>
  );
}

function ContactContent({ language }) {
  const isEnglish = language === "en";
  return (
    <>
      <section className="page-card contact-details">
        <h2>{isEnglish ? "Contact details (incomplete)" : "راه‌های تماس (ناقص)"}</h2>
        <p>{isEnglish ? "Email: " : "ایمیل: "}<a href="mailto:contact@example.com">contact@example.com</a> <span>({isEnglish ? "placeholder, not active" : "جای‌نگهدار، فعال نیست"})</span></p>
        <p>{isEnglish ? "Address: no approved postal address has been added yet." : "نشانی: هنوز نشانی پستی تأییدشده‌ای اضافه نشده است."}</p>
        <p>{isEnglish ? "Phone: no approved phone number has been added yet." : "تلفن: هنوز شمارهٔ تلفن تأییدشده‌ای اضافه نشده است."}</p>
      </section>
      <section className="page-card">
        <h2>{isEnglish ? "Prepare an email" : "آماده‌سازی ایمیل"}</h2>
        <p>{isEnglish ? "This form opens the visitor's email application; it does not submit data to a server. The address below is a placeholder and has not been activated." : "این فرم برنامهٔ ایمیل بازدیدکننده را باز می‌کند و اطلاعاتی به سرور نمی‌فرستد. نشانی زیر جای‌نگهدار است و فعال نشده است."}</p>
        <form className="contact-form" action="mailto:contact@example.com?subject=Pars%20website%20message" method="post" encType="text/plain">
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
      <p className="sample-notice">{isEnglish ? "Some references and licenses may still need review." : "برخی منابع و مجوزها ممکن است هنوز نیاز به بررسی داشته باشند."}</p>
      <section className="page-card source-list">
        <h2>{isEnglish ? "Text sources" : "منابع متن"}</h2>
        <ul>
          <li><a href={sourceLinks.iranica.href} target="_blank" rel="noreferrer">{sourceLinks.iranica[language]}</a></li>
          <li><a href={sourceLinks.unesco.href} target="_blank" rel="noreferrer">{sourceLinks.unesco[language]}</a></li>
          {hafezEntries.map((entry) => <li key={entry.id}><a href={entry.source} target="_blank" rel="noreferrer">{entry.reference[language]}</a></li>)}
          <li><a href={haftsinItems[0].source} target="_blank" rel="noreferrer">{isEnglish ? "Encyclopaedia Iranica · Haft-Sin" : "دانشنامهٔ ایرانیکا · هفت‌سین"}</a></li>
        </ul>
      </section>
      <CreditList language={language} />
      <section className="page-card credits-placeholder">
        <h2>{isEnglish ? "Fonts, libraries, and tools" : "قلم‌ها، کتابخانه‌ها و ابزارها"}</h2>
        <ul>
          <li>{isEnglish ? "Vazirmatn — Google Fonts; its license and version have not been recorded yet." : "وزیرمتن — گوگل فونتس؛ مجوز و نسخهٔ آن هنوز ثبت نشده است."}</li>
          <li>{isEnglish ? "Leaflet — interactive map library; its version and license have not been recorded yet." : "Leaflet — کتابخانهٔ نقشه؛ نسخه و مجوز آن هنوز ثبت نشده است."}</li>
          <li>{isEnglish ? "React and Vite — interface and build tools; their versions and licenses have not been recorded yet." : "React و Vite — ابزارهای رابط و ساخت؛ نسخه‌ها و مجوزهای آن‌ها هنوز ثبت نشده است."}</li>
          <li>{isEnglish ? "Additional authors, tools, and reviewed licenses have not been listed yet." : "نویسندگان، ابزارها و مجوزهای بررسی‌شدهٔ دیگری هنوز ثبت نشده‌اند."}</li>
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
          <h2>{isEnglish ? "Explore Pars" : "در پارس کاوش کن"}</h2>
          <ul>{guideLinks.map((id) => {
            const item = pages.find((candidate) => candidate.id === id);
            return <li key={id}><a href={pageHref(item, pageId)}>{pageTitle(item, language)}</a></li>;
          })}</ul>
          <p>{isEnglish ? "Use the page controls and keyboard focus order to explore; map records and sample facts may need verification." : "از کنترل‌های هر صفحه و ترتیب پیمایش صفحه‌کلید استفاده کن؛ داده‌های نقشه و واقعیت‌های نمونه ممکن است به راستی‌آزمایی نیاز داشته باشند."}</p>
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
        <p>{isEnglish ? "Pars stores the selected language and theme, quiz progress, text-size preference, and optional page-feedback rating/comment in this browser's local storage. This information is not sent to a Pars server and can be removed by clearing this site's browser data." : "پارس زبان و پوستهٔ انتخاب‌شده، پیشرفت آزمون، اندازهٔ متن و امتیاز یا دیدگاه اختیاری هر صفحه را در فضای ذخیره‌سازی محلی همین مرورگر نگه می‌دارد. این اطلاعات به سرور پارس فرستاده نمی‌شوند و با پاک‌کردن داده‌های سایت از مرورگر حذف می‌شوند."}</p>
        <p>{isEnglish ? "The site does not operate an account system, analytics, public comment feed, or visitor counter. The map requests tiles from OpenStreetMap providers, the name tool loads calligraphy fonts from Google Fonts, and Hafez readings request public text from Ganjoor. Those services may receive routine connection data under their own privacy policies." : "این سایت حساب کاربری، ابزار آمارگیری، دیدگاه عمومی یا شمارندهٔ بازدید ندارد. نقشه کاشی‌ها را از ارائه‌دهندگان OpenStreetMap می‌گیرد، ابزار نام قلم‌های خوش‌نویسی را از Google Fonts بارگیری می‌کند و خوانش حافظ متن عمومی را از گنجور می‌خواند. این سرویس‌ها ممکن است طبق سیاست خود داده‌های معمول اتصال را دریافت کنند."}</p>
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
    content = <p>{isEnglish ? "This page introduces the Pars project and links to the site's interactive features." : "این صفحه به معرفی پروژهٔ پارس و پیوند ابزارهای تعاملی آن می‌پردازد."}</p>;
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
