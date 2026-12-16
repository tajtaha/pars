/**
 * Jalali/Gregorian conversion helpers used by Today and Ceremonies.
 */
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
  const eligibleFacts = todayFallbackFacts.filter((fact) => fact.source);
  return eligibleFacts[Math.floor(Math.random() * eligibleFacts.length)];
}

const dayInMs = 86400000;
const monthStartCache = new Map();

export function jalaliToGregorianDate(year, month, day) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1 || day > 31) {
    throw new RangeError("Invalid Jalali date.");
  }
  const elapsedDays = month <= 6 ? (month - 1) * 31 + day - 1 : 6 * 31 + (month - 7) * 30 + day - 1;
  const estimate = new Date(year + 621, 2, 20 + elapsedDays, 12);
  for (let offset = -4; offset <= 4; offset += 1) {
    const candidate = new Date(estimate);
    candidate.setDate(candidate.getDate() + offset);
    const parts = getJalaliDateParts(candidate);
    if (parts.year === year && parts.month === month && parts.day === day) return candidate;
  }
  throw new RangeError("The Jalali date does not exist in this year.");
}

export function getJalaliMonthStart(year, month) {
  const key = `${year}-${month}`;
  const cached = monthStartCache.get(key);
  if (cached) return new Date(cached);
  const start = jalaliToGregorianDate(year, month, 1);
  monthStartCache.set(key, start.getTime());
  return start;
}

export function getJalaliMonthLength(year, month) {
  const start = getJalaliMonthStart(year, month);
  const next = month === 12 ? getJalaliMonthStart(year + 1, 1) : getJalaliMonthStart(year, month + 1);
  return Math.round((next.getTime() - start.getTime()) / dayInMs);
}

export function getJalaliMonthDays(year, month) {
  const start = getJalaliMonthStart(year, month);
  const length = getJalaliMonthLength(year, month);
  const offset = (start.getDay() + 1) % 7;
  const days = Array.from({ length }, (_, index) => {
    const day = new Date(start);
    day.setDate(day.getDate() + index);
    return day;
  });
  return { start, length, offset, days };
}

export function getJalaliMonthLabel(year, month, language) {
  const locale = language === "fa" ? "fa-IR-u-ca-persian" : "en-US-u-ca-persian";
  const start = getJalaliMonthStart(year, month);
  const monthName = new Intl.DateTimeFormat(locale, { month: "long" }).format(start);
  const yearNumber = new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US", { useGrouping: false }).format(year);
  return `${monthName} ${yearNumber}`;
}

export function shiftJalaliMonth(year, month, amount) {
  const index = year * 12 + (month - 1) + amount;
  return { year: Math.floor(index / 12), month: ((index % 12) + 12) % 12 + 1 };
}

export function formatJalaliDate(date, language) {
  const locale = language === "fa" ? "fa-IR-u-ca-persian" : "en-US-u-ca-persian";
  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  if (language !== "fa") return formatter.format(date);
  const parts = Object.fromEntries(formatter.formatToParts(date).map((part) => [part.type, part.value]));
  return `${parts.weekday} ${parts.day} ${parts.month} ${parts.year}`;
}

export function formatGregorianDate(date, language) {
  const locale = language === "fa" ? "fa-IR-u-ca-gregory" : "en-US-u-ca-gregory";
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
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
