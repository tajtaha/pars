/**
 * Sourced feature index and article view with in-text citation markers.
 */
import React, { useEffect, useMemo, useState } from "react";
import { newsPosts } from "../../js/data/news.js";
import PageHero from "../components/PageHero.jsx";
import Icon from "../components/Icon.jsx";
import ShareButton from "../components/ShareButton.jsx";
import { getImageDimensions } from "../data/imageDimensions.js";
import "../../css/news.css";

const localImages = import.meta.glob("../../img/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

const labels = {
  fa: {
    title: "تازه‌ها", intro: "یادداشت‌های مستند درباره فرهنگ و میراث ایران، همراه با پیوند منابع.",
    notice: "هر نوشته بر پایهٔ منابع عمومی و پیوندشده نوشته شده است؛ این صفحه خبر زنده منتشر نمی‌کند.",
    search: "جست‌وجو در نوشته‌ها", placeholder: "عنوان یا خلاصه را جست‌وجو کن…",
    category: "دسته", all: "همه دسته‌ها", empty: "نوشته‌ای با این جست‌وجو پیدا نشد.",
    rss: "دریافت خوراک RSS",
    author: "نویسنده", sources: "منابع", back: "بازگشت به تازه‌ها",
    citation: "ارجاع", citeTitle: "نقل این نوشته", citeNote: "برای پژوهش، این نوشته را با تاریخ و نشانی آن نقل کن.",
    contactAuthor: "تماس با تحریریه دربارهٔ این نوشته", share: "اشتراک‌گذاری این نوشته",
    missing: "این نوشته پیدا نشد یا شناسه آن معتبر نیست.", read: "خواندن نوشته",
    latest: "تازه‌ترین نوشته‌ها", more: "همه نوشته‌ها", imageNote: "عکس از ویکی‌مدیا کامانز؛ پیوند نویسنده و مجوز:",
    categories: { traditions: "آیین‌ها", literature: "ادبیات", heritage: "میراث" },
    externalTitle: "از رسانه‌های دیگر", externalIntro: "تازه‌ترین تیترهای فرهنگ و میراث از خبرگزاری‌های ایرانی؛ هر تیتر به گزارش اصلی همان رسانه پیوند دارد و متن آن در این سایت بازنشر نمی‌شود.",
    externalUpdated: "آخرین به‌روزرسانی", externalSource: "منبع", externalOpen: "خواندن در منبع اصلی",
    externalEmpty: "در این لحظه تیتری از رسانه‌ها در دسترس نیست."
  },
  en: {
    title: "News & stories", intro: "Sourced features on Iranian culture and heritage, with references.",
    notice: "Each article is written from public, linked references; this is not a live news feed.",
    search: "Search posts", placeholder: "Search a title or summary…",
    category: "Category", all: "All categories", empty: "No posts match this search.",
    rss: "Subscribe to RSS",
    author: "Author", sources: "Sources", back: "Back to news",
    citation: "Citation", citeTitle: "Cite this article", citeNote: "For research, cite this article with its date and address.",
    contactAuthor: "Contact the editorial team about this article", share: "Share this article",
    missing: "This article could not be found or has an invalid id.", read: "Read story",
    latest: "Latest stories", more: "All stories", imageNote: "Photograph from Wikimedia Commons; author and licence:",
    categories: { traditions: "Traditions", literature: "Literature", heritage: "Heritage" },
    externalTitle: "From other outlets", externalIntro: "Recent culture and heritage headlines from Iranian news agencies; each headline links to the original report and its text is not republished here.",
    externalUpdated: "Last updated", externalSource: "Source", externalOpen: "Read at the source",
    externalEmpty: "No headlines from other outlets are available right now."
  }
};

function formatDate(value, language) {
  const locale = language === "fa" ? "fa-IR-u-ca-persian" : "en-GB";
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(new Date(value));
}

function articleHref(post, pageId) {
  const route = `news-article.html?id=${encodeURIComponent(post.id)}`;
  return pageId === "home" ? `pages/${route}` : `./${route}`;
}

function postImage(post) {
  return localImages[`../../img/${post.image}`] || `../img/${post.image}`;
}

export function LatestNews({ language, pageId = "home" }) {
  const text = labels[language];
  const latest = [...newsPosts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
  return (
    <section className="latest-news section-wrap" aria-labelledby="latest-news-title">
      <div className="news-section-heading">
        <div><p className="section-kicker">{language === "en" ? "From the Iran Negasht journal" : "از دفتر ایران نگاشت"}</p><h2 id="latest-news-title">{text.latest}</h2></div>
        <a href={pageId === "home" ? "pages/news.html" : "./news.html"}>{text.more} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="news-card-grid latest-news-grid">
        {latest.map((post) => (
          <article className="news-card" key={post.id}>
            <a className="news-card-image" href={articleHref(post, pageId)} aria-label={`${text.read}: ${post.title[language]}`}>
              <img {...getImageDimensions(post.image)} src={postImage(post)} alt={post.imageAlt[language]} loading="lazy" decoding="async" />
            </a>
            <div className="news-card-copy">
              <time dateTime={post.date}>{formatDate(post.date, language)}</time>
              <h3><a href={articleHref(post, pageId)}>{post.title[language]}</a></h3>
              <p>{post.summary[language]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function NewsPage({ language, pageId }) {
  const text = labels[language];
  const isEnglish = language === "en";
  const isArticle = pageId === "news-article";
  const articleId = new URLSearchParams(window.location.search).get("id");
  const article = newsPosts.find((post) => post.id === articleId);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [external, setExternal] = useState(null);
  useEffect(() => {
    if (isArticle) return undefined;
    let alive = true;
    fetch("../data/external-headlines.json", { headers: { Accept: "application/json" } })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => { if (alive && data?.items?.length) setExternal(data); })
      .catch(() => { if (alive) setExternal(null); });
    return () => { alive = false; };
  }, [isArticle]);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(language);
    return [...newsPosts].sort((a, b) => new Date(b.date) - new Date(a.date)).filter((post) => {
      const inCategory = category === "all" || post.category === category;
      const searchable = `${post.title.fa} ${post.title.en} ${post.summary.fa} ${post.summary.en}`.toLocaleLowerCase(language);
      return inCategory && (!normalized || searchable.includes(normalized));
    });
  }, [category, language, query]);

  useEffect(() => {
    if (!isArticle) return;
    const title = article ? article.title[language] : text.title;
    document.title = `${title} | Iran Negasht`;
    const description = document.querySelector('meta[name="description"]');
    const socialTitle = document.querySelector('meta[property="og:title"]');
    const socialDescription = document.querySelector('meta[property="og:description"]');
    const summary = article ? article.summary[language] : text.missing;
    if (description) description.content = summary;
    if (socialTitle) socialTitle.content = `${title} | Iran Negasht`;
    if (socialDescription) socialDescription.content = summary;
  }, [article, isArticle, language, text]);

  if (isArticle) {
    if (!article) {
      return (
        <section className="news-article-missing" role="status">
          <PageHero language={language} pageId="news" title={text.title} description={text.missing} />
          <a className="news-back" href="./news.html">{text.back}</a>
        </section>
      );
    }
    return (
      <>
        <PageHero language={language} pageId="news" title={article.title[language]} description={article.summary[language]} />
        <article className="news-article">
          <a className="news-back" href="./news.html">← {text.back}</a>
          <div className="news-article-meta">
            <time dateTime={article.date}>{formatDate(article.date, language)}</time>
            <span>{text.author}: <a href={`mailto:tajprogram710@gmail.com?subject=${encodeURIComponent(`${text.contactAuthor}: ${article.title.en}`)}`}>{article.author[language]}</a></span>
            <span>{text.categories[article.category]}</span>
            <ShareButton language={language} title={article.title[language]} text={article.summary[language]} />
          </div>
          <figure className="news-article-figure">
            <img {...getImageDimensions(article.image)} src={postImage(article)} alt={article.imageAlt[language]} loading="lazy" decoding="async" />
            <figcaption>{text.imageNote} · <a href={article.imageSource} target="_blank" rel="noreferrer">{article.imageCredit}</a></figcaption>
          </figure>
          <div className="news-article-body" lang={language} dir={isEnglish ? "ltr" : "rtl"}>
            {article.body[language].map((paragraph, index) => (
              <p key={paragraph}>
                {paragraph}
                {(article.citations?.[index] || []).map((number) => (
                  <sup className="news-citation-marker" key={number}>
                    <a href={`#news-source-${number}`} aria-label={`${text.citation} ${number}`}>[{number}]</a>
                  </sup>
                ))}
              </p>
            ))}
          </div>
          <section className="news-references">
            <h2>{text.sources}</h2>
            <ul>{article.sources.map((source, index) => <li id={`news-source-${index + 1}`} key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul>
          </section>
          <section className="news-citation">
            <h2>{text.citeTitle}</h2>
            <p className="news-cite-note">{text.citeNote}</p>
            <p className="news-cite-text" dir={isEnglish ? "ltr" : "rtl"}>
              Iran Negasht. ({new Date(article.date).getFullYear()}). “{article.title[language]}.” <span dir="ltr">{window.location.href}</span>
            </p>
          </section>
        </article>
      </>
    );
  }

  return (
    <>
      <PageHero language={language} pageId="news" title={text.title} description={text.intro} />
      <section className="news-main">
        <div className="news-toolbar">
          <p className="news-notice" role="note">{text.notice}</p>
          <a className="news-rss-link" href="../feed.xml" type="application/rss+xml"><Icon name="rss" size={15} className="btn-icon" />{text.rss}</a>
        </div>
        <form className="news-filters" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="news-search">{text.search}</label>
          <input id="news-search" type="search" value={query} placeholder={text.placeholder} onChange={(event) => setQuery(event.target.value)} />
          <label htmlFor="news-category">{text.category}</label>
          <select id="news-category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">{text.all}</option>
            {Object.entries(text.categories).map(([id, name]) => <option value={id} key={id}>{name}</option>)}
          </select>
        </form>
        {filtered.length
          ? <div className="news-card-grid">
            {filtered.map((post) => (
              <article className="news-card" key={post.id}>
                <a className="news-card-image" href={articleHref(post, pageId)} aria-label={`${text.read}: ${post.title[language]}`}>
                  <img {...getImageDimensions(post.image)} src={postImage(post)} alt={post.imageAlt[language]} loading="lazy" decoding="async" />
                </a>
                <div className="news-card-copy">
                  <div className="news-card-meta"><time dateTime={post.date}>{formatDate(post.date, language)}</time><span>{text.categories[post.category]}</span></div>
                  <h2><a href={articleHref(post, pageId)}>{post.title[language]}</a></h2>
                  <p>{post.summary[language]}</p>
                  <a className="news-read-more" href={articleHref(post, pageId)}>{text.read} ↗</a>
                </div>
              </article>
            ))}
          </div>
          : <p className="news-empty" role="status">{text.empty}</p>}
        <section className="news-external" aria-labelledby="news-external-title">
          <h2 id="news-external-title">{text.externalTitle}</h2>
          <p className="news-external-intro">{text.externalIntro}</p>
          {external?.items?.length
            ? <>
              <ul className="news-external-list">
                {external.items.map((item) => (
                  <li key={item.link}>
                    <a href={item.link} target="_blank" rel="noreferrer noopener">{item.title}</a>
                    <span className="news-external-meta">
                      {text.externalSource}: {item.source?.[language] || item.source?.en}
                      {item.publishedAt ? ` · ${formatDate(item.publishedAt, language)}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="news-external-updated">{text.externalUpdated}: {formatDate(external.updatedAt, language)}</p>
            </>
            : <p className="news-external-empty" role="status">{text.externalEmpty}</p>}
        </section>
      </section>
    </>
  );
}
