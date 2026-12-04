import React from "react";
import PageHero from "../components/PageHero.jsx";
import TodayInHistory from "../components/TodayInHistory.jsx";

export default function TodayPage({ language }) {
  const isEnglish = language === "en";
  const title = isEnglish ? "Today in History" : "امروز در تاریخ";
  const description = isEnglish
    ? "Browse a date in the Persian calendar, with source-linked entries and clearly marked content placeholders."
    : "تاریخی را در گاه‌شمار شمسی ببین؛ مدخل‌های نمونه و جای‌نگهدارها برای بررسی مشخص شده‌اند.";
  return (
    <>
      <PageHero language={language} pageId="today" title={title} description={description} />
      <TodayInHistory language={language} />
    </>
  );
}
