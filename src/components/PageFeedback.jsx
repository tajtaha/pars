import React, { useId, useState } from "react";
import { latestUpdateDate as updatedDate } from "../data/siteUpdates.js";

export default function PageFeedback({ language, pageId }) {
  const isEnglish = language === "en";
  const id = useId();
  const articleId = pageId === "news-article"
    ? new URLSearchParams(window.location.search).get("id") || "missing"
    : "";
  const storageKey = `irannegasht-feedback:${pageId}${articleId ? `:${articleId}` : ""}`;
  const [status, setStatus] = useState("");
  const labels = isEnglish
    ? {
      updated: "Last updated", title: "Was this page useful?",
      rating: "Rate your experience", comment: "Optional comment",
      commentHint: "Your comment is saved on this device only.",
      submit: "Save feedback", success: "Thank you. Your feedback is saved on this device only.",
      error: "Feedback could not be saved in this browser. Nothing was sent.",
      options: ["1 · Not useful", "2 · A little", "3 · Somewhat", "4 · Useful", "5 · Very useful"]
    }
    : {
      updated: "آخرین به‌روزرسانی", title: "این صفحه برایت مفید بود؟",
      rating: "ارزیابی تجربه", comment: "دیدگاه اختیاری",
      commentHint: "دیدگاه فقط روی همین دستگاه ذخیره می‌شود.",
      submit: "ذخیرهٔ بازخورد", success: "سپاس. بازخورد فقط روی همین دستگاه ذخیره شد.",
      error: "ذخیرهٔ بازخورد در این مرورگر ممکن نشد؛ چیزی ارسال نشده است.",
      options: ["۱ · مفید نبود", "۲ · کم", "۳ · تاحدی", "۴ · مفید", "۵ · بسیار مفید"]
    };
  const formattedDate = new Intl.DateTimeFormat(
    isEnglish ? "en-GB" : "fa-IR-u-ca-persian",
    { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
  ).format(new Date(`${updatedDate}T12:00:00Z`));

  function saveFeedback(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const rating = form.elements.rating.value;
    const comment = form.elements.comment.value.trim();
    if (!rating) {
      setStatus("error");
      return;
    }
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({
        rating: Number(rating),
        comment,
        savedAt: new Date().toISOString()
      }));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="page-engagement" aria-labelledby={`${id}-title`}>
      <p className="page-last-updated">
        {labels.updated}: <time dateTime={updatedDate}>{formattedDate}</time>
      </p>
      <form className="page-feedback" onSubmit={saveFeedback}>
        <h2 id={`${id}-title`}>{labels.title}</h2>
        <fieldset>
          <legend>{labels.rating}</legend>
          <div className="feedback-ratings">
            {labels.options.map((label, index) => (
              <label key={index}>
                <input type="radio" name="rating" value={index + 1} required />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="feedback-comment" htmlFor={`${id}-comment`}>
          {labels.comment}
          <textarea id={`${id}-comment`} name="comment" rows="3" maxLength="500" />
          <span>{labels.commentHint}</span>
        </label>
        <button className="button button-gold" type="submit">{labels.submit}</button>
        <p className={`feedback-status${status === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
          {status ? labels[status] : ""}
        </p>
      </form>
    </section>
  );
}
