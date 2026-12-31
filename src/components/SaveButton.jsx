/**
 * Small bookmark button backed by localStorage, used on cards and collection stops.
 */
import React, { useEffect, useState } from "react";
import { readSaved, toggleSaved } from "../lib/saved.js";

export default function SaveButton({ item, language }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const sync = () => setSaved(readSaved().some((entry) => entry.id === item.id));
    sync();
    window.addEventListener("irannegasht:saved-changed", sync);
    return () => window.removeEventListener("irannegasht:saved-changed", sync);
  }, [item.id]);

  return (
    <button
      type="button"
      className={`save-button${saved ? " is-saved" : ""}`}
      aria-pressed={saved}
      onClick={(event) => { event.preventDefault(); event.stopPropagation(); setSaved(toggleSaved(item).some((entry) => entry.id === item.id)); }}
      aria-label={saved ? (language === "en" ? "Remove from my collection" : "حذف از مجموعهٔ من") : (language === "en" ? "Save to my collection" : "ذخیره در مجموعهٔ من")}
      title={language === "en" ? "Save to my collection" : "ذخیره در مجموعهٔ من"}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3.6L6 20V5a1 1 0 0 1 1-1Z" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
    </button>
  );
}
