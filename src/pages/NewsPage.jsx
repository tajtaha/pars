import React, { useEffect, useMemo, useState } from "react";
import { newsPosts } from "../../js/data/news.js";
import PageHero from "../components/PageHero.jsx";
import { getImageDimensions } from "../data/imageDimensions.js";
import "../../css/news.css";

const localImages = import.meta.glob("../../img/*.webp", {
  eager: true,
  import: "default",
  query: "?url"
});

const labels = {
  fa: {
    title: "تازه‌ها", intro: "یادداشت‌های نمونه درباره فرهنگ و میراث؛ این صفحه خبر زنده منتشر نمی‌کند.",
    notice: "همه نوشته‌ها نمونه‌اند و هنوز با منابع مستقل راستی‌آزمایی نشده‌اند.",
    search: "جست‌وجو در نوشته‌ها", placeholder: "عنوان یا خلاصه را جست‌وجو کن…",
    category: "دسته", all: "همه دسته‌ها", empty: "نوشته‌ای با این جست‌وجو پیدا نشد.",
    rss: "دریافت خوراک RSS", sample: "نمونه · در انتظار راستی‌آزمایی",
    author: "نویسنده", sources: "منابع", back: "بازگشت به تازه‌ها",
    missing: "این نوشته پیدا نشد یا شناسه آن معتبر نیست.", read: "خواندن نوشته",
    latest: "تازه‌ترین نوشته‌ها", more: "همه نوشته‌ها", imageNote: "تصویر نمونه؛ شرح و ارتباط آن هنوز بررسی نشده است.",
    categories: { traditions: "آیین‌ها", literature: "ادبیات", heritage: "میراث" }
  },
  en: {
    title: "News & stories", intro: "Sample cultural and heritage posts; this is not a live news feed.",
    notice: "All posts are samples and have not yet been verified against sources.",
    search: "Search posts", placeholder: "Search a title or summary…",
    category: "Category", all: "All categories", empty: "No posts match this search.",
    rss: "Subscribe to RSS", sample: "Sample · awaiting verification",
    author: "Author", sources: "Sources", back: "Back to news",
    missing: "This article could not be found or has an invalid id.", read: "Read story",
    latest: "Latest stories", more: "All stories", imageNote: "Sample image; its caption and relevance have not yet been verified.",
    categories: { traditions: "Traditions", literature: "Literature", heritage: "Heritage" }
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
  return (
    <section className="latest-news section-wrap" aria-labelledby="latest-news-title">
      <div className="news-section-heading">
        <div><p className="section-kicker">{language === "en" ? "From the Pars journal" : "از دفتر پارس"}</p><h2 id="latest-news-title">{text.latest}</h2></div>
        <a href={pageId === "home" ? "pages/news.html" : "./news.html"}>{text.more} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="news-card-grid latest-news-grid">
        {newsPosts.slice(0, 3).map((post) => (
          <article className="news-card" key={post.id}>
            <a className="news-card-image" href={articleHref(post, pageId)} aria-label={`${text.read}: ${post.title[language]}${post.sample ? ` — ${text.sample}` : ""}`}>
              <img {...getImageDimensions(post.image)} src={postImage(post)} alt={post.imageAlt[language]} loading="lazy" decoding="async" />
              <span>{text.sample}</span>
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
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(language);
    return newsPosts.filter((post) => {
      const inCategory = category === "all" || post.category === category;
      const searchable = `${post.title.fa} ${post.title.en} ${post.summary.fa} ${post.summary.en}`.toLocaleLowerCase(language);
      return inCategory && (!normalized || searchable.includes(normalized));
    });
  }, [category, language, query]);

  useEffect(() => {
    if (!isArticle) return;
    const title = article ? article.title[language] : text.title;
    document.title = `${title} | Pars`;
    const description = document.querySelector('meta[name="description"]');
    const socialTitle = document.querySelector('meta[property="og:title"]');
    const socialDescription = document.querySelector('meta[property="og:description"]');
    const summary = article ? article.summary[language] : text.missing;
    if (description) description.content = summary;
    if (socialTitle) socialTitle.content = `${title} | Pars`;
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
          <p className="news-sample-badge">{text.sample}</p>
          <div className="news-article-meta">
            <time dateTime={article.date}>{formatDate(article.date, language)}</time>
            <span>{text.author}: {article.author[language]}</span>
            <span>{text.categories[article.category]}</span>
          </div>
          <figure className="news-article-figure">
            <img {...getImageDimensions(article.image)} src={postImage(article)} alt={article.imageAlt[language]} loading="lazy" decoding="async" />
            <figcaption>{text.imageNote} · <a href={article.imageSource} target="_blank" rel="noreferrer">{article.imageCredit}</a></figcaption>
          </figure>
          <div className="news-article-body" lang={language} dir={isEnglish ? "ltr" : "rtl"}>
            {article.body[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <section className="news-references">
            <h2>{text.sources}</h2>
            <ul>{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}</ul>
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
          <a className="news-rss-link" href="../feed.xml" type="application/rss+xml">{text.rss} <span aria-hidden="true">↗</span></a>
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
                <a className="news-card-image" href={articleHref(post, pageId)} aria-label={`${text.read}: ${post.title[language]}${post.sample ? ` — ${text.sample}` : ""}`}>
                  <img {...getImageDimensions(post.image)} src={postImage(post)} alt={post.imageAlt[language]} loading="lazy" decoding="async" />
                  <span>{text.sample}</span>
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
      </section>
    </>
  );
}
