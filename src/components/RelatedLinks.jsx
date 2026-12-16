/**
 * Cross-links to related pages at the end of a page.
 */
import React from "react";
import { pageHref, pageTitle, pages } from "../data/pages.js";

export default function RelatedLinks({ language, pageId, ids }) {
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
