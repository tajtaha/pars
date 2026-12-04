import React, { useEffect, useState } from "react";
import { pages, pageHref, pageTitle } from "../data/pages.js";
import { LatestNews } from "./NewsPage.jsx";

const localImages = import.meta.glob("../../img/*.jpg", {
  eager: true,
  import: "default",
  query: "?url"
});

const eraData = [
  {
    fa: "هخامنشیان", en: "Achaemenid Empire", dateFa: "دوره هخامنشی", dateEn: "Achaemenid era",
    textFa: "تخت‌جمشید و پاسارگاد از محوطه‌های برجسته این دوره‌اند. نقش‌برجسته‌ها و معماری این مکان‌ها ردپایی دیدنی از تاریخ ایران به‌جا گذاشته‌اند.",
    textEn: "Persepolis and Pasargadae are among the era's notable sites. Their architecture and reliefs offer a tangible link to Iran's past.",
    highlightFa: "تخت‌جمشید و پاسارگاد", highlightEn: "Persepolis & Pasargadae",
    captionFa: "کاخ تَچَرَه، تخت‌جمشید", captionEn: "Tachara Palace, Persepolis",
    image: "persepolis.jpg", altFa: "کاخ تَچَرَه در تخت‌جمشید", altEn: "Tachara Palace at Persepolis",
    credit: "Laurens R. Krol · CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg",
    color: "#0e4544", accent: "#e5bd70"
  },
  {
    fa: "اشکانیان", en: "Parthian Empire", dateFa: "دوره اشکانی", dateEn: "Parthian era",
    textFa: "دوره اشکانی بخشی مهم از تاریخ ایران باستان است. پیکره‌ای که با عنوان «مرد پارتی» شناخته می‌شود، در موزه ملی ایران نگهداری می‌شود.",
    textEn: "The Parthian period is an important chapter of ancient Iranian history. The statue known as the Parthian Man is held by the National Museum of Iran.",
    highlightFa: "پیکره مرد پارتی", highlightEn: "Parthian Man statue",
    captionFa: "پیکره مرد پارتی، موزه ملی ایران", captionEn: "Parthian Man statue, National Museum of Iran",
    image: "parthian-statue.jpg", altFa: "پیکره مرد پارتی", altEn: "Statue of a Parthian man",
    credit: "Arashk rp2 · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Parthian_Man_Statue.jpg",
    color: "#593b32", accent: "#e6b96b"
  },
  {
    fa: "ساسانیان", en: "Sasanian Empire", dateFa: "دوره ساسانی", dateEn: "Sasanian era",
    textFa: "طاق کسری، ایوانی بزرگ در تیسفون، از بناهای شناخته‌شده دوره ساسانی است. این اثر تاریخی در عراق امروزی قرار دارد.",
    textEn: "Taq Kasra, a monumental iwan at Ctesiphon, is a well-known Sasanian structure. The historic site is in present-day Iraq.",
    highlightFa: "طاق کسری در تیسفون", highlightEn: "Taq Kasra at Ctesiphon",
    captionFa: "طاق کسری، تیسفون", captionEn: "Taq Kasra, Ctesiphon",
    image: "taq-kasra.jpg", altFa: "طاق کسری در تیسفون", altEn: "Taq Kasra at Ctesiphon",
    credit: "Safa Daneshvar · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:001125-TaqKasra-Iraq-IMG_7914-2.jpg",
    color: "#543b52", accent: "#e6b8c2"
  },
  {
    fa: "عصر طلایی اسلام", en: "Islamic Golden Age", dateFa: "سده‌های میانه", dateEn: "Medieval centuries",
    textFa: "مسجد جامع اصفهان لایه‌های گوناگون معماری ایرانی و اسلامی را در خود جای داده است. ایوان شرقی این بنا در تصویر دیده می‌شود.",
    textEn: "The Jameh Mosque of Isfahan reflects multiple layers of Iranian and Islamic architecture. The image shows its eastern iwan.",
    highlightFa: "مسجد جامع اصفهان", highlightEn: "Jameh Mosque of Isfahan",
    captionFa: "ایوان شرقی مسجد جامع اصفهان", captionEn: "Eastern iwan, Jameh Mosque of Isfahan",
    image: "jameh-mosque.jpg", altFa: "ایوان شرقی مسجد جامع اصفهان", altEn: "Eastern iwan of Isfahan's Jameh Mosque",
    credit: "Amir Pashaei · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Vault_of_the_Jameh_Mosque_of_Isfahan.jpg",
    color: "#28554c", accent: "#d5c77d"
  },
  {
    fa: "صفویان", en: "Safavid Era", dateFa: "دوره صفوی", dateEn: "Safavid era",
    textFa: "میدان نقش جهان در مرکز تاریخی اصفهان قرار دارد. بناهای پیرامون میدان، معماری شهری دوره صفوی را به نمایش می‌گذارند.",
    textEn: "Naqsh-e Jahan Square lies in the historic center of Isfahan. Its surrounding buildings showcase Safavid-era urban architecture.",
    highlightFa: "میدان نقش جهان", highlightEn: "Naqsh-e Jahan Square",
    captionFa: "میدان نقش جهان، اصفهان", captionEn: "Naqsh-e Jahan Square, Isfahan",
    image: "naqsh-e-jahan.jpg", altFa: "نمای میدان نقش جهان اصفهان", altEn: "View across Naqsh-e Jahan Square in Isfahan",
    credit: "Ahmad Jamali Moghaddam · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Naqsh-i_Jahan_Square,_Jan._2018.jpg",
    color: "#174f66", accent: "#edc66d"
  },
  {
    fa: "قاجار", en: "Qajar Era", dateFa: "دوره قاجار", dateEn: "Qajar era",
    textFa: "کاخ گلستان در تهران، مجموعه‌ای تاریخی پیوندخورده با دوره قاجار است. تالار آینه و کاشی‌کاری‌ها از جلوه‌های شناخته‌شده این مجموعه‌اند.",
    textEn: "Golestan Palace in Tehran is a historic complex associated with the Qajar era. Its Mirror Hall and tilework are among the complex's best-known features.",
    highlightFa: "کاخ گلستان تهران", highlightEn: "Golestan Palace, Tehran",
    captionFa: "تالار آینه، کاخ گلستان", captionEn: "Mirror Hall, Golestan Palace",
    image: "golestan-palace.jpg", altFa: "تالار آینه در کاخ گلستان", altEn: "Mirror Hall inside Golestan Palace",
    credit: "Diego Delso · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Palacio_de_Golest%C3%A1n,_Teher%C3%A1n,_Ir%C3%A1n,_2016-09-17,_DD_24-26_HDR.jpg",
    color: "#68434b", accent: "#e3b18d"
  },
  {
    fa: "ایران معاصر", en: "Modern Iran", dateFa: "دوره معاصر", dateEn: "Modern era",
    textFa: "برج آزادی از نمادهای شناخته‌شده شهر تهران است. معماری آن ترکیبی از فرم‌های مدرن و ارجاع‌هایی به معماری ایرانی دارد.",
    textEn: "Azadi Tower is a well-known landmark in Tehran. Its design combines modern forms with references to Iranian architecture.",
    highlightFa: "برج آزادی تهران", highlightEn: "Azadi Tower, Tehran",
    captionFa: "برج آزادی در تهران", captionEn: "Azadi Tower in Tehran",
    image: "azadi-tower.jpg", altFa: "برج آزادی در تهران", altEn: "Azadi Tower in Tehran",
    credit: "Bahador Hayzadeh · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Azadi_Tower_in_the_spring.jpg",
    color: "#174b4d", accent: "#e5bd70"
  }
];

const photoCreditUrl = "https://commons.wikimedia.org/wiki/File:2018-09-21_Iran,_Persepolis,_Tachara_(from_the_southeast).jpg";

export const eraPhotoCredits = eraData;

export default function HomePage({ language }) {
  const [activeEra, setActiveEra] = useState(0);
  const isEnglish = language === "en";
  const era = eraData[activeEra];

  useEffect(() => {
    const steps = [...document.querySelectorAll(".era-step")];
    if (!steps.length || !("IntersectionObserver" in window)) return undefined;
    steps.forEach((step, index) => {
      step.style.top = `${index * 100}vh`;
      step.style.height = "100vh";
      step.setAttribute("aria-hidden", "true");
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveEra(Number(entry.target.dataset.era));
      });
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const asset = (filename) => localImages[`../../img/${filename}`] || `../img/${filename}`;
  const intro = isEnglish
    ? "The past lives beyond books: in a tile's pattern, a familiar melody, and traditions carried across generations."
    : "اینجا گذشته فقط در کتاب‌ها نیست؛ در نقش یک کاشی، در نغمه‌ای آشنا و در رسم‌هایی که نسل به نسل مانده‌اند، جاری است.";
  const featureIds = ["map", "pattern", "hafez"];
  const featureCopy = isEnglish
    ? [["Explore Iran on the map", "Geography, cities, and routes"], ["Discover the patterns", "Procedural pattern studio"], ["Pause with poetry", "Hafez and the world of ghazal"]]
    : [["ایران را روی نقشه ببین", "جغرافیا، شهرها و مسیرها"], ["با نقش‌ها آشنا شو", "استودیو نقش و هندسه"], ["در شعر مکث کن", "حافظ و جهان غزل"]];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-star" aria-hidden="true">✧</span>{isEnglish ? "A journey to our roots, a view to tomorrow" : "سفری به ریشه‌ها، نگاهی به فردا"}</p>
          <h1 id="hero-title">{isEnglish ? <>Iran, a land of<br /><span>a thousand stories</span></> : <>ایران، سرزمین<br /><span>هزار و یک روایت</span></>}</h1>
          <p className="hero-copy">{isEnglish ? "From the grandeur of Persepolis to the voice of Hafez, from Isfahan's tiles to living traditions — discover Iran with Pars." : "از شکوه تخت جمشید تا طنین شعر حافظ، از رنگ کاشی‌های اصفهان تا گرمای آیین‌ها؛ با پارس، ایران را دوباره کشف کن."}</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#journey">{isEnglish ? "Begin the journey" : "سفر را آغاز کن"} <span aria-hidden="true">{isEnglish ? "→" : "←"}</span></a>
            <a className="button button-glass" href={pageHref(pages.find((page) => page.id === "culture"), "home")}><span aria-hidden="true">▷</span>{isEnglish ? "A window into Iranian culture" : "دریچه‌ای به فرهنگ ایران"}</a>
          </div>
        </div>
        <a className="hero-scroll" href="#journey" aria-label={isEnglish ? "Scroll to the journey through history" : "پیمایش به بخش سفر در تاریخ"}><span /></a>
      </section>
      <div className="hero-credit-strip">
        <span>{isEnglish ? "Tachara Palace, Persepolis" : "کاخ تَچَرَه، تخت‌جمشید"}</span>
        <a href={photoCreditUrl} target="_blank" rel="noreferrer">Laurens R. Krol · CC BY 4.0</a>
      </div>
      <section className="intro section-wrap">
        <div className="section-kicker">{isEnglish ? "Pars, a window to Iran" : "پارس، پنجره‌ای به ایران"}</div>
        <h2>{isEnglish ? <>Stories that <em>live on</em></> : <>روایت‌هایی که <em>زنده‌اند</em></>}</h2>
        <p>{intro}</p>
        <div className="feature-links">
          {featureIds.map((id, index) => {
            const page = pages.find((item) => item.id === id);
            return (
              <a key={id} href={pageHref(page, "home")}>
                <span className="feature-icon" aria-hidden="true">{["⌖", "◇", "❧"][index]}</span>
                <strong>{featureCopy[index][0]}</strong><span>{featureCopy[index][1]}</span>
              </a>
            );
          })}
        </div>
      </section>
      <section className="journey" id="journey" aria-labelledby="journey-title">
        <div className="journey-sticky" id="journey-stage" style={{ "--era-color": era.color, "--era-accent": era.accent, "--era-image": `url("${asset(era.image)}")` }}>
          <div className="journey-ornament" aria-hidden="true" />
          <div className="journey-inner">
            <div className="journey-meta">
              <p className="section-kicker">{isEnglish ? "Pars timeline" : "خط زمان پارس"}</p>
              <p className="journey-count"><span>{isEnglish ? String(activeEra + 1).padStart(2, "0") : new Intl.NumberFormat("fa-IR").format(activeEra + 1).padStart(2, "۰")}</span><span className="count-divider">/</span><span>{isEnglish ? "07" : "۰۷"}</span></p>
            </div>
            <div className="journey-copy" aria-live="polite">
              <p className="era-date">{isEnglish ? era.dateEn : era.dateFa}</p>
              <h2 id="journey-title">{isEnglish ? "A journey through 2,500 years" : "سفر در ۲۵۰۰ سال"}</h2>
              <h3>{isEnglish ? era.en : era.fa}</h3>
              <p>{isEnglish ? era.textEn : era.textFa}</p>
              <p className="era-highlight"><span>{isEnglish ? "A place to explore" : "ردپایی برای کشف"}</span><strong>{isEnglish ? era.highlightEn : era.highlightFa}</strong></p>
              <a className="text-link" href={pageHref(pages.find((page) => page.id === "map"), "home")}>{isEnglish ? "Explore this era" : "بیشتر درباره این دوره"} <span aria-hidden="true">←</span></a>
            </div>
            <figure className="journey-visual">
              <img src={asset(era.image)} alt={isEnglish ? era.altEn : era.altFa} />
              <figcaption>
                <span>{isEnglish ? era.captionEn : era.captionFa}</span>
                <a href={era.source} target="_blank" rel="noreferrer">{era.credit}</a>
              </figcaption>
            </figure>
            <div className="era-progress" aria-label={isEnglish ? "Journey through time" : "سفر در زمان"}>
              <span className="progress-label">{isEnglish ? "Journey through time" : "سفر در زمان"}</span>
              <div className="progress-track"><span style={{ width: `${((activeEra + 1) / eraData.length) * 100}%` }} /></div>
            </div>
          </div>
        </div>
        <div className="era-steps" aria-label={isEnglish ? "Historical eras" : "دوره‌های تاریخی"}>
          {eraData.map((item, index) => <article className={`era-step${activeEra === index ? " is-active" : ""}`} data-era={index} key={item.en}><span>{String(index + 1).padStart(2, "0")}</span><h3>{isEnglish ? item.en : item.fa}</h3></article>)}
        </div>
      </section>
      <LatestNews language={language} />
      <section className="closing section-wrap">
        <p className="section-kicker">{isEnglish ? "The story continues" : "روایت ادامه دارد"}</p>
        <h2>{isEnglish ? <>Which path will <em>you choose?</em></> : <>کدام مسیر را <em>انتخاب می‌کنی؟</em></>}</h2>
        <div className="closing-links">
          {["haftsin", "culture", "news"].map((id, index) => {
            const page = pages.find((item) => item.id === id);
            const labels = isEnglish ? ["Build a Haft-Sin table", "Culture & arts", "Pars updates"] : ["سفره هفت‌سین را بچین", "فرهنگ و هنر", "تازه‌های پارس"];
            return <a key={id} href={pageHref(page, "home")}>{labels[index]} <span aria-hidden="true">↗</span></a>;
          })}
        </div>
      </section>
    </>
  );
}
