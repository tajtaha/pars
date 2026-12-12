import React from "react";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import RelatedLinks from "../components/RelatedLinks.jsx";
import { videos } from "../data/videos.js";
import { sites } from "../../js/data/sites.js";
import mapPlaces from "../../js/data/map-places.json";
import { recipes } from "../../js/data/recipes.js";
import { ceremonies } from "../../js/data/ceremonies.js";
import { shahnamehCatalog, shahnamehStories } from "../../js/data/shahnameh.js";
import "../../css/downloads.css";

const localMedia = import.meta.glob("../../media/*.{mp4,webp}", {
  eager: true,
  import: "default",
  query: "?url"
});

const localImages = import.meta.glob("../../img/*.{webp,png,svg}", {
  eager: true,
  import: "default",
  query: "?url"
});

function mediaUrl(file) {
  return localMedia[`../../media/${file}`] || `../media/${file}`;
}

function imageUrl(file) {
  return localImages[`../../img/${file}`] || `../img/${file}`;
}

const catalogEntries = shahnamehCatalog.reduce((sum, group) => sum + group.items.length, 0);

const labels = {
  fa: {
    title: "مرکز بارگیری",
    intro: "ویدیوهای دارای مجوز، دادهٔ باز نقشه، تقویم آیین‌ها و مجموعه‌های آمادهٔ چاپ را از یک‌جا بردار.",
    contents: "در این صفحه",
    videos: "ویدیوها",
    videosNote: "چهار ویدیو از ویکی‌مدیا کامانز با مجوز آزاد؛ نام سازنده و پیوند منبع زیر هر ویدیو آمده است.",
    downloadVideo: "بارگیری MP4",
    datasets: "داده‌های باز",
    datasetsNote: "دادهٔ نقشه و تقویم برای استفادهٔ شخصی، آموزشی و پژوهشی؛ نام‌ها و توضیح‌ها دوزبانه‌اند.",
    print: "مجموعه‌های چاپی",
    printNote: "صفحه‌های آمادهٔ چاپ با CSS چاپ؛ در مرورگر باز کن و با Ctrl+P یا دکمهٔ چاپ ذخیره کن.",
    wallpapers: "نقش‌ها و پس‌زمینه‌ها",
    wallpapersNote: "طرح‌های اصلی پروژه برای پس‌زمینهٔ رومیزی و چاپ؛ استفادهٔ آزاد با ذکر ایران نگاشت.",
    download: "بارگیری",
    open: "باز کردن و چاپ",
    records: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} رکورد`,
    recipes: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} خوراک`,
    stories: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} روایت و ${new Intl.NumberFormat("fa-IR").format(catalogEntries)} مدخل فهرست`,
    ceremonies: (count) => `${new Intl.NumberFormat("fa-IR").format(count)} آیین`,
    license: "مجوز و اعتبار",
    licenseText: "دادهٔ نقشه ترکیبی از رکوردهای پروژه و ویکی‌داده است و در هر رکورد پیوند منبع آمده؛ ویدیوها با مجوز Creative Commons و نام سازنده ارائه می‌شوند. طرح‌های گرافیکی ساختهٔ همین پروژه‌اند.",
    source: "منبع",
    relatedTitle: "بیشتر در ایران نگاشت",
    jsonDesc: "همهٔ رکوردهای نقشه با نام دوزبانه، مختصات، دوره و دسته.",
    csvDesc: "همان داده برای صفحه‌گسترده؛ با UTF-8 و سازگار با Excel.",
    icsDesc: "تاریخ آیین‌های پیش‌رو برای افزودن به تقویم؛ تاریخ تقویمی، نه لحظهٔ نجومی.",
    recipeFa: "دفتر خوراک، فارسی",
    recipeEn: "دفتر خوراک، انگلیسی",
    shahnamehFa: "دفتر شاهنامه، فارسی",
    shahnamehEn: "دفتر شاهنامه، انگلیسی",
    recipeDesc: "همهٔ دستورها با مواد، روش و یادداشت تاریخی، در یک سند چاپی.",
    shahnamehDesc: "روایت‌های نمایشی، متن صحنه‌ها و فهرست کامل داستان‌ها و نبردها.",
    wallpaperSeamless: "پس‌زمینهٔ هندسی تکرارشونده",
    wallpaperPattern: "نقش هندسی (PNG)",
    wallpaperSvg: "نقش هندسی (SVG برداری)",
    originalArt: "طرح اصلی · پروژهٔ ایران نگاشت"
  },
  en: {
    title: "Downloads",
    intro: "Licensed videos, open map data, a ceremony calendar, and print-ready collections in one place.",
    contents: "On this page",
    videos: "Videos",
    videosNote: "Four videos from Wikimedia Commons under free licences; each caption names the author and links to its source.",
    downloadVideo: "Download MP4",
    datasets: "Open data",
    datasetsNote: "Map and calendar data for personal, educational, and research use; names and descriptions are bilingual.",
    print: "Printable collections",
    printNote: "Print-ready pages with print CSS; open one in the browser and use Ctrl+P or the page's print button.",
    wallpapers: "Patterns and wallpapers",
    wallpapersNote: "Original project artwork for desktops and printing; free to use with credit to Iran Negasht.",
    download: "Download",
    open: "Open and print",
    records: (count) => `${count} records`,
    recipes: (count) => `${count} recipes`,
    stories: (count) => `${count} story theaters and ${catalogEntries} index entries`,
    ceremonies: (count) => `${count} ceremonies`,
    license: "Licence and credit",
    licenseText: "The map data combines project records and Wikidata, with a source link in every record; videos are provided under Creative Commons licences with author credit. Graphic patterns are original work made for this project.",
    source: "Source",
    relatedTitle: "More from Iran Negasht",
    jsonDesc: "Every map record with bilingual name, coordinates, era, and category.",
    csvDesc: "The same data for spreadsheets; UTF-8 and Excel-friendly.",
    icsDesc: "Upcoming ceremony dates for your calendar; calendar dates, not astronomical moments.",
    recipeFa: "Recipe collection, Persian",
    recipeEn: "Recipe collection, English",
    shahnamehFa: "Shahnameh collection, Persian",
    shahnamehEn: "Shahnameh collection, English",
    recipeDesc: "Every recipe with ingredients, method, and historical note in one printable document.",
    shahnamehDesc: "Story theaters, scene texts, and the complete stories and battles index.",
    wallpaperSeamless: "Repeating geometric wallpaper",
    wallpaperPattern: "Geometric pattern (PNG)",
    wallpaperSvg: "Geometric pattern (SVG vector)",
    originalArt: "Original artwork · Iran Negasht project"
  }
};

const wallpapers = [
  { file: "irannegasht-seamless-wallpaper.png", key: "wallpaperSeamless", width: 2400, height: 2400 },
  { file: "irannegasht-geometric-pattern.png", key: "wallpaperPattern", width: 1200, height: 1200 },
  { file: "irannegasht-geometric-pattern.svg", key: "wallpaperSvg", width: 200, height: 200 }
];

export default function DownloadsPage({ language }) {
  const text = labels[language];
  const mapCount = sites.length + mapPlaces.length;

  const toc = [
    { href: "#videos", label: text.videos },
    { href: "#datasets", label: text.datasets },
    { href: "#print", label: text.print },
    { href: "#wallpapers", label: text.wallpapers }
  ];

  const datasets = [
    {
      id: "map-json",
      title: "map-sites.json",
      href: "../downloads/map-sites.json",
      format: "JSON",
      meta: text.records(mapCount),
      description: text.jsonDesc
    },
    {
      id: "map-csv",
      title: "map-sites.csv",
      href: "../downloads/map-sites.csv",
      format: "CSV",
      meta: text.records(mapCount),
      description: text.csvDesc
    },
    {
      id: "ceremonies-ics",
      title: "ceremonies.ics",
      href: "../downloads/ceremonies.ics",
      format: "ICS",
      meta: text.ceremonies(ceremonies.length),
      description: text.icsDesc
    }
  ];

  const printables = [
    { id: "recipes-fa", href: "../downloads/recipes-fa.html", title: text.recipeFa, meta: text.recipes(recipes.length), description: text.recipeDesc },
    { id: "recipes-en", href: "../downloads/recipes-en.html", title: text.recipeEn, meta: text.recipes(recipes.length), description: text.recipeDesc },
    { id: "shahnameh-fa", href: "../downloads/shahnameh-fa.html", title: text.shahnamehFa, meta: text.stories(shahnamehStories.length), description: text.shahnamehDesc },
    { id: "shahnameh-en", href: "../downloads/shahnameh-en.html", title: text.shahnamehEn, meta: text.stories(shahnamehStories.length), description: text.shahnamehDesc }
  ];

  return (
    <>
      <PageHero language={language} pageId="downloads" title={text.title} description={text.intro} />
      <div className="downloads-main">
        <nav className="page-toc" aria-label={text.contents}>
          <span className="page-toc-title">{text.contents}</span>
          <ol>{toc.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ol>
        </nav>

        <section id="videos" aria-labelledby="downloads-videos-title">
          <h2 id="downloads-videos-title">{text.videos}</h2>
          <p className="downloads-note">{text.videosNote}</p>
          <div className="downloads-video-grid">
            {videos.map((video) => (
              <article className="downloads-video-card" key={video.id}>
                <img src={mediaUrl(video.poster)} alt="" width={video.width} height={video.height} loading="lazy" decoding="async" />
                <div>
                  <h3>{video.title[language]}</h3>
                  <p>{video.caption[language]}</p>
                  <a className="download-link" href={mediaUrl(video.file)} download={video.file}>
                    <Icon name="download" size={16} className="btn-icon" />{text.downloadVideo}
                  </a>
                  <small>{text.source}: <a href={video.source} target="_blank" rel="noreferrer">{video.credit}</a></small>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="datasets" aria-labelledby="downloads-datasets-title">
          <h2 id="downloads-datasets-title">{text.datasets}</h2>
          <p className="downloads-note">{text.datasetsNote}</p>
          <div className="downloads-data-grid">
            {datasets.map((dataset) => (
              <article className="downloads-data-card" key={dataset.id}>
                <span className="downloads-format">{dataset.format}</span>
                <h3><bdi dir="ltr">{dataset.title}</bdi></h3>
                <p>{dataset.description}</p>
                <span className="downloads-meta">{dataset.meta}</span>
                <a className="download-link" href={dataset.href} download={dataset.title}>
                  <Icon name="download" size={16} className="btn-icon" />{text.download}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="print" aria-labelledby="downloads-print-title">
          <h2 id="downloads-print-title">{text.print}</h2>
          <p className="downloads-note">{text.printNote}</p>
          <div className="downloads-print-grid">
            {printables.map((item) => (
              <article className="downloads-print-card" key={item.id}>
                <Icon name="print" size={22} className="downloads-print-icon" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="downloads-meta">{item.meta}</span>
                <a className="download-link" href={item.href} target="_blank" rel="noreferrer">
                  {text.open} <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="wallpapers" aria-labelledby="downloads-wallpapers-title">
          <h2 id="downloads-wallpapers-title">{text.wallpapers}</h2>
          <p className="downloads-note">{text.wallpapersNote}</p>
          <div className="downloads-wallpaper-grid">
            {wallpapers.map((wallpaper) => (
              <figure className="downloads-wallpaper-card" key={wallpaper.file}>
                <img
                  width={wallpaper.width}
                  height={wallpaper.height}
                  src={imageUrl(wallpaper.file)}
                  alt={text[wallpaper.key]}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <strong>{text[wallpaper.key]}</strong>
                  <small>{text.originalArt}</small>
                  <a className="download-link" href={imageUrl(wallpaper.file)} download={wallpaper.file}>
                    <Icon name="download" size={16} className="btn-icon" />{text.download}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="downloads-license" aria-labelledby="downloads-license-title">
          <h2 id="downloads-license-title">{text.license}</h2>
          <p>{text.licenseText}</p>
        </section>

        <section className="downloads-related" aria-labelledby="downloads-related-title">
          <h2 id="downloads-related-title">{text.relatedTitle}</h2>
          <RelatedLinks language={language} pageId="downloads" ids={["updates", "credits", "map", "shahnameh"]} />
        </section>
      </div>
    </>
  );
}
