/**
 * Shared page title, intro, and optional action area.
 */
import React from "react";

export default function PageHero({ language, pageId, title, description }) {
  const isEnglish = language === "en";
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <nav className="breadcrumbs" aria-label={isEnglish ? "Breadcrumb" : "مسیر صفحه"}>
          <a href={pageId === "not-found" ? "./index.html" : "../index.html"}>{isEnglish ? "Home" : "خانه"}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
