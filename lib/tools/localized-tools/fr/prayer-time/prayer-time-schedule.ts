import type { CityConfig, DaySchedule } from "./prayer-time-types";
import { calculatePrayerTimes } from "./prayer-time-calculation";
import { formatTime } from "./prayer-time-format";

/**
 * Generate a 30-day prayer schedule starting from today (or a given date)
 * in the city's timezone. Each day is a separate card/section.
 */
export function generate30DaySchedule(
  city: CityConfig,
  startDate: Date = new Date()
): DaySchedule[] {
  const schedule: DaySchedule[] = [];

  // Get today's civil date in the city timezone
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: city.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const weekdayFormatter = new Intl.DateTimeFormat("fr-FR", {
    timeZone: city.timezone,
    weekday: "long",
  });

  const monthFormatter = new Intl.DateTimeFormat("fr-FR", {
    timeZone: city.timezone,
    month: "long",
  });

  for (let i = 0; i < 30; i++) {
    // Advance by i days in a timezone-safe way
    const base = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
    const parts = formatter.formatToParts(base);
    const y = Number(parts.find((p) => p.type === "year")?.value);
    const m = Number(parts.find((p) => p.type === "month")?.value);
    const d = Number(parts.find((p) => p.type === "day")?.value);

    // Create a stable date object for calculation
    const civilDate = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));

    const times = calculatePrayerTimes(city, civilDate);

    const weekday = weekdayFormatter.format(civilDate);
    const month = monthFormatter.format(civilDate);
    const dateStr = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    schedule.push({
      date: civilDate,
      dateStr,
      weekday: weekday.charAt(0).toUpperCase() + weekday.slice(1),
      month: month.charAt(0).toUpperCase() + month.slice(1),
      fajr: formatTime(times.fajr, city.timezone),
      sunrise: formatTime(times.sunrise, city.timezone),
      dhuhr: formatTime(times.dhuhr, city.timezone),
      asr: formatTime(times.asr, city.timezone),
      maghrib: formatTime(times.maghrib, city.timezone),
      isha: formatTime(times.isha, city.timezone),
    });
  }

  return schedule;
}
