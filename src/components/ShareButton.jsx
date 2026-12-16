/**
 * Web Share button with a copy-link fallback.
 */
import React, { useState } from "react";
import Icon from "./Icon.jsx";

export default function ShareButton({ language, title, text = "", url, className = "" }) {
  const isEnglish = language === "en";
  const [status, setStatus] = useState("");

  async function share() {
    const shareUrl = url || window.location.href;
    const data = { title, text, url: shareUrl };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus(isEnglish ? "Link copied." : "پیوند رونوشت شد.");
    } catch {
      setStatus(isEnglish ? "Copy the address from the browser." : "نشانی را از نوار مرورگر رونوشت کن.");
    }
  }

  return (
    <span className={`share-wrap ${className}`.trim()}>
      <button className="button button-outline share-button" type="button" onClick={share}>
        <Icon name="share" size={17} />
        {isEnglish ? "Share" : "اشتراک‌گذاری"}
      </button>
      <span className="share-status" role="status" aria-live="polite">{status}</span>
    </span>
  );
}
