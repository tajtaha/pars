import { todayHistoryEntries, todayFallbackFacts } from "./data/today.js";

export function getJalaliDateParts(date) {
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
    year: "numeric",
    month: "numeric",
    day: "numeric"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    year: Number.parseInt(values.year, 10),
    month: Number.parseInt(values.month, 10),
    day: Number.parseInt(values.day, 10)
  };
}

export function getHistoryEntry(date) {
  const { month, day } = getJalaliDateParts(date);
  return todayHistoryEntries[`${month}-${day}`] || null;
}

export function getRandomFallbackFact() {
  const eligibleFacts = todayFallbackFacts.filter((fact) => fact.needsVerification && fact.source);
  return eligibleFacts[Math.floor(Math.random() * eligibleFacts.length)];
}

export function formatJalaliDate(date, language) {
  const locale = language === "fa" ? "fa-IR-u-ca-persian" : "en-US-u-ca-persian";
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

export function formatGregorianDate(date, language) {
  const locale = language === "fa" ? "fa-IR-u-ca-gregory" : "en-US-u-ca-gregory";
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);
}

export function toDateInputValue(date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function fromDateInputValue(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day, 12);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
    ? date
    : null;
}

export function shiftCalendarDate(date, days) {
  const shifted = new Date(date);
  shifted.setDate(shifted.getDate() + days);
  return shifted;
}
