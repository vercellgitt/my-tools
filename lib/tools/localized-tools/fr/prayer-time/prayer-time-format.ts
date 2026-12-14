
import type {
  CityConfig,
  FormattedPrayerTime,
  PrayerTimesResult,
} from "./prayer-time-types";

const PRAYER_NAMES: Record<string, { en: string; fr: string }> = {
  fajr: { en: "Fajr", fr: "Fajr" },
  sunrise: { en: "Sunrise", fr: "Lever du soleil" },
  dhuhr: { en: "Dhuhr", fr: "Dhuhr" },
  asr: { en: "Asr", fr: "Asr" },
  maghrib: { en: "Maghrib", fr: "Maghrib" },
  isha: { en: "Isha", fr: "Isha" },
};

/**
 * Format prayer time using 12-hour AM/PM format.
 */
export function formatTime(date: Date, timezone: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

/**
 * Format remaining time in French.
 */
export function formatCountdown(ms: number): string {
  if (ms <= 0) return "0 seconde";

  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} heure${hours > 1 ? "s" : ""}`);
  }

  if (minutes > 0) {
    parts.push(`${minutes} minute${minutes > 1 ? "s" : ""}`);
  }

  if (seconds > 0 || parts.length === 0) {
    parts.push(`${seconds} seconde${seconds > 1 ? "s" : ""}`);
  }

  return parts.join(" ");
}

/**
 * Build formatted prayer cards.
 */
export function buildPrayerCards(
  times: PrayerTimesResult,
  city: CityConfig,
  now: Date = new Date()
): FormattedPrayerTime[] {
  const order: (keyof PrayerTimesResult)[] = [
    "fajr",
    "sunrise",
    "dhuhr",
    "asr",
    "maghrib",
    "isha",
  ];

  const cards: FormattedPrayerTime[] = [];
  let nextFound = false;

  for (const key of order) {
    const date = times[key];
    const diffMs = date.getTime() - now.getTime();
    const minutes = Math.round(Math.abs(diffMs) / 60000);

    let status: FormattedPrayerTime["status"];

    if (diffMs < -30 * 60 * 1000) {
      status = "passed";
    } else if (diffMs < 0) {
      status = "current";
    } else if (!nextFound) {
      status = "next";
      nextFound = true;
    } else {
      status = "upcoming";
    }

    cards.push({
      name: PRAYER_NAMES[key].en,
      nameFr: PRAYER_NAMES[key].fr,
      time: formatTime(date, city.timezone),
      date,
      status,
      minutesAgo:
        status === "passed" || status === "current"
          ? minutes
          : undefined,
      minutesUntil:
        status === "next" || status === "upcoming"
          ? minutes
          : undefined,
    });
  }

  return cards;
}

/**
 * Format Hijri date.
 */
export function formatHijriDate(
  date: Date,
  timezone: string
): string {
  try {
    return new Intl.DateTimeFormat("fr-FR-u-ca-islamic", {
      timeZone: timezone,
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return "";
  }
}

/**
 * Format Gregorian date in French.
 */
export function formatGregorianDate(
  date: Date,
  timezone: string
): string {
  return new Intl.DateTimeFormat("fr-FR", {
    timeZone: timezone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
