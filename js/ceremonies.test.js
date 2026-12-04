import test from "node:test";
import assert from "node:assert/strict";
import { ceremonies } from "./data/ceremonies.js";
import { createCeremonyIcs, getNextCeremonyDate, jalaliToGregorian } from "./ceremonies.js";

test("Jalali conversion round-trips a known date", () => {
  const converted = jalaliToGregorian(1405, 9, 13);
  assert.equal(converted.getFullYear(), 2026);
  assert.equal(converted.getMonth(), 11);
  assert.equal(converted.getDate(), 4);
});

test("Jalali conversion rejects impossible dates", () => {
  assert.throws(() => jalaliToGregorian(1405, 13, 1), RangeError);
  assert.throws(() => jalaliToGregorian(1405, 12, 31), RangeError);
});

test("ceremony dates are upcoming and produce all-day calendar entries", () => {
  const now = new Date(2026, 11, 4, 12);
  const nowruz = ceremonies.find((event) => event.id === "nowruz");
  const nextDate = getNextCeremonyDate(nowruz, now);
  assert.ok(nextDate >= now);
  const calendarEntry = createCeremonyIcs(nowruz, new Date(2026, 11, 4));
  assert.match(calendarEntry, /DTSTART;VALUE=DATE:20261204/);
  assert.match(calendarEntry, /DTEND;VALUE=DATE:20261205/);
});
