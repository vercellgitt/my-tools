import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
  CalculationParameters,
} from "adhan";
import type { CityConfig, PrayerTimesResult } from "./prayer-time-types";

function getParams(city: CityConfig): CalculationParameters {
  let params: CalculationParameters;

  switch (city.method) {
    case "MuslimWorldLeague":
      params = CalculationMethod.MuslimWorldLeague();
      break;
    case "Egyptian":
      params = CalculationMethod.Egyptian();
      break;
    case "Karachi":
      params = CalculationMethod.Karachi();
      break;
    case "UmmAlQura":
      params = CalculationMethod.UmmAlQura();
      break;
    case "Dubai":
      params = CalculationMethod.Dubai();
      break;
    case "MoonsightingCommittee":
      params = CalculationMethod.MoonsightingCommittee();
      break;
    case "NorthAmerica":
      params = CalculationMethod.NorthAmerica();
      break;
    case "Kuwait":
      params = CalculationMethod.Kuwait();
      break;
    case "Qatar":
      params = CalculationMethod.Qatar();
      break;
    case "Singapore":
      params = CalculationMethod.Singapore();
      break;
    case "Turkey":
      params = CalculationMethod.Turkey();
      break;
    case "Tehran":
      params = CalculationMethod.Tehran();
      break;
    default:
      params = CalculationMethod.MuslimWorldLeague();
  }

  params.madhab = city.asr === "Hanafi" ? Madhab.Hanafi : Madhab.Shafi;

  if (city.adjustments) {
    const adj = city.adjustments;
    if (adj.fajr) params.adjustments.fajr = (params.adjustments.fajr || 0) + adj.fajr;
    if (adj.sunrise) params.adjustments.sunrise = (params.adjustments.sunrise || 0) + adj.sunrise;
    if (adj.dhuhr) params.adjustments.dhuhr = (params.adjustments.dhuhr || 0) + adj.dhuhr;
    if (adj.asr) params.adjustments.asr = (params.adjustments.asr || 0) + adj.asr;
    if (adj.maghrib) params.adjustments.maghrib = (params.adjustments.maghrib || 0) + adj.maghrib;
    if (adj.isha) params.adjustments.isha = (params.adjustments.isha || 0) + adj.isha;
  }

  return params;
}

/**
 * Calculate prayer times for a given city and date (local to the city's timezone).
 * Returns Date objects in the local timezone representation.
 */
export function calculatePrayerTimes(
  city: CityConfig,
  date: Date = new Date()
): PrayerTimesResult {
  const coordinates = new Coordinates(city.latitude, city.longitude);
  const params = getParams(city);

  // Use the date components in the city's timezone to avoid off-by-one day issues
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: city.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = formatter.formatToParts(date);
  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);

  // adhan expects a Date whose UTC components represent the local civil date
  // We create a date at noon UTC of that civil day to stay stable
  const prayerDate = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));

  const times = new PrayerTimes(coordinates, prayerDate, params);

  return {
    fajr: times.fajr,
    sunrise: times.sunrise,
    dhuhr: times.dhuhr,
    asr: times.asr,
    maghrib: times.maghrib,
    isha: times.isha,
  };
}

/**
 * Get the next prayer after a reference time.
 */
export function getNextPrayer(
  times: PrayerTimesResult,
  now: Date = new Date()
): { name: keyof PrayerTimesResult; time: Date } | null {
  const order: (keyof PrayerTimesResult)[] = [
    "fajr",
    "sunrise",
    "dhuhr",
    "asr",
    "maghrib",
    "isha",
  ];

  for (const name of order) {
    if (times[name].getTime() > now.getTime()) {
      return { name, time: times[name] };
    }
  }
  return null;
}
