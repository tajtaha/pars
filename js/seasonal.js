/**
 * Season detection used by the theme and greeting.
 */
import { getJalaliDateParts } from "./today.js";

// The site follows the real season and the two seasonal festivals. There is no
// manual override: the greeting and accent colour match the date a visitor is
// actually browsing, so the page cannot show a misleading season.
export function getSeasonForDate(date = new Date()) {
  const { month, day } = getJalaliDateParts(date);
  if (month === 1 && day <= 13) return "nowruz";
  if (month === 9 && day >= 29) return "yalda";
  if (month <= 3) return "spring";
  if (month <= 6) return "summer";
  if (month <= 9) return "autumn";
  return "winter";
}
