/**
 * Ceremony date calculation, countdowns, and all-day calendar generation.
 */
import { ceremonies, astronomicalMomentOverrides } from "./data/ceremonies.js";
import { getJalaliDateParts } from "./today.js";

const jalaliFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  year: "numeric", month: "numeric", day: "numeric"
});

function jalaliParts(date) {
  const parts = Object.fromEntries(jalaliFormatter.formatToParts(date).map((part) => [part.type, part.value]));
  return { year: Number(parts.year), month: Number(parts.month), day: Number(parts.day) };
}

export function jalaliToGregorian(year, month, day) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1 || day > 31) {
    throw new RangeError("Invalid Jalali date.");
  }
  const elapsedDays = month <= 6 ? (month - 1) * 31 + day - 1 : 6 * 31 + (month - 7) * 30 + day - 1;
  const estimate = new Date(year + 621, 2, 20 + elapsedDays, 12);

  for (let offset = -3; offset <= 3; offset += 1) {
    const candidate = new Date(estimate);
    candidate.setDate(candidate.getDate() + offset);
    const parts = jalaliParts(candidate);
    if (parts.year === year && parts.month === month && parts.day === day) return candidate;
  }
  throw new RangeError("The Jalali date does not exist in this year.");
}

function eventDateForYear(event, year) {
  if (event.dateRule.type === "jalali") {
    return jalaliToGregorian(year, event.dateRule.month, event.dateRule.day);
  }
  if (event.dateRule.type === "last-tuesday-of-jalali-year") {
    const lastDay = jalaliToGregorian(year, 12, 29);
    for (let offset = 0; offset < 7; offset += 1) {
      const candidate = new Date(lastDay);
      candidate.setDate(candidate.getDate() - offset);
      if (candidate.getDay() === 2) return candidate;
    }
  }
  throw new RangeError(`Unsupported ceremony date rule: ${event.dateRule.type}`);
}

export function getNextCeremonyDate(event, now = new Date()) {
  const currentYear = getJalaliDateParts(now).year;
  const override = astronomicalMomentOverrides[event.id]?.[currentYear];
  if (override) {
    const date = new Date(override);
    if (Number.isNaN(date.getTime())) throw new RangeError(`Invalid astronomical timestamp for ${event.id}.`);
    return date;
  }
  for (let year = currentYear; year <= currentYear + 2; year += 1) {
    const candidate = eventDateForYear(event, year);
    const dayStart = new Date(candidate);
    dayStart.setHours(0, 0, 0, 0);
    const todayStart = new Date(now);
    todayStart.setHours(0, 0, 0, 0);
    if (dayStart >= todayStart) return dayStart;
  }
  throw new RangeError(`No upcoming date found for ${event.id}.`);
}

export function getUpcomingCeremonies(now = new Date()) {
  return ceremonies.map((event) => ({ event, date: getNextCeremonyDate(event, now) }))
    .sort((left, right) => left.date - right.date);
}

export function isCeremonyToday(date, now = new Date()) {
  return date.getFullYear() === now.getFullYear()
    && date.getMonth() === now.getMonth()
    && date.getDate() === now.getDate();
}

export function createCeremonyIcs(event, date) {
  const pad = (value) => String(value).padStart(2, "0");
  const dateValue = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
  const endDate = new Date(date);
  endDate.setDate(endDate.getDate() + 1);
  const endValue = `${endDate.getFullYear()}${pad(endDate.getMonth() + 1)}${pad(endDate.getDate())}`;
  const escape = (value) => value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Iran Negasht//Ceremonies//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}-${dateValue}@irannegasht.ir`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z")}`,
    `DTSTART;VALUE=DATE:${dateValue}`,
    `DTEND;VALUE=DATE:${endValue}`,
    `SUMMARY:${escape(event.name.en)}`,
    `DESCRIPTION:${escape(event.description.en)} (Calendar date; exact astronomical timing varies by year.)`,
    "END:VEVENT",
    "END:VCALENDAR",
    ""
  ].join("\r\n");
}
