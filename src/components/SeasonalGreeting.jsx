/**
 * Greeting that follows the current season and date.
 */
import React from "react";

const greetings = {
  fa: {
    spring: "بهار، فرصتی برای آغاز دوباره",
    summer: "تابستان، فصل روزهای بلند",
    autumn: "پاییز، فصل رنگ‌های گرم",
    winter: "زمستان، فرصتی برای گردهم‌آمدن",
    nowruz: "نوروز پیروز؛ سالی سرشار از روشنایی",
    yalda: "یلدا مبارک؛ شبی برای باهم‌بودن"
  },
  en: {
    spring: "Spring offers a moment to begin again.",
    summer: "Summer brings its long, bright days.",
    autumn: "Autumn arrives in warm colors.",
    winter: "Winter is a season for gathering.",
    nowruz: "Happy Nowruz—wishing you a bright new year.",
    yalda: "Happy Yalda—a night for sharing time together."
  }
};

export default function SeasonalGreeting({ language, season }) {
  return (
    <aside className={`seasonal-greeting is-${season}`} aria-label={language === "fa" ? "پیام فصل" : "Seasonal greeting"}>
      <span className="seasonal-greeting-mark" aria-hidden="true">✦</span>
      <p>{greetings[language][season]}</p>
    </aside>
  );
}
