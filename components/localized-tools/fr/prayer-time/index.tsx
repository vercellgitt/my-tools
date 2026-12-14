
"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { getCityById } from "@/lib/tools/localized-tools/fr/prayer-time/prayer-time-cities";
import {
  calculatePrayerTimes,
  getNextPrayer,
} from "@/lib/tools/localized-tools/fr/prayer-time/prayer-time-calculation";
import {
  buildPrayerCards,
  formatCountdown,
  formatGregorianDate,
  formatHijriDate,
  formatTime,
} from "@/lib/tools/localized-tools/fr/prayer-time/prayer-time-format";
import { generate30DaySchedule } from "@/lib/tools/localized-tools/fr/prayer-time/prayer-time-schedule";
import type {
  FaqItem,
  FormattedPrayerTime,
  DaySchedule,
} from "@/lib/tools/localized-tools/fr/prayer-time/prayer-time-types";
import "./style.css";

export interface PrayerTimeToolProps {
  cityId: string;
  h1: string;
  intro: string[];
  sections: { h2: string; paragraphs: string[] }[];
  faqs: FaqItem[];
  /** Current page slug so we can exclude self from internal links */
  currentSlug: string;
}

const ALL_LINKS: { slug: string; label: string }[] = [
  { slug: "horaire-priere", label: "Horaires de prière" },
  { slug: "horaire-priere-tunis", label: "Horaire de prière à Tunis" },
  { slug: "horaire-priere-alger", label: "Horaire de prière à Alger" },
  { slug: "horaire-priere-marrakech", label: "Horaire de prière à Marrakech" },
  { slug: "horaire-priere-tanger", label: "Horaire de prière à Tanger" },
  { slug: "horaire-priere-casablanca", label: "Horaire de prière à Casablanca" },
  { slug: "horaire-priere-lyon", label: "Horaire de prière à Lyon" },
  { slug: "horaire-priere-marseille", label: "Horaire de prière à Marseille" },
  { slug: "horaire-priere-toulouse", label: "Horaire de prière à Toulouse" },
  { slug: "horaire-priere-fes", label: "Horaire de prière à Fès" },
  { slug: "horaire-priere-agadir", label: "Horaire de prière à Agadir" },
  { slug: "horaire-priere-lille", label: "Horaire de prière à Lille" },
  { slug: "horaire-priere-montreal", label: "Horaire de prière à Montréal" },
  { slug: "horaire-priere-bruxelles", label: "Horaire de prière à Bruxelles" },
  { slug: "horaire-priere-strasbourg", label: "Horaire de prière à Strasbourg" },
  { slug: "horaire-priere-nice", label: "Horaire de prière à Nice" },
  { slug: "horaire-priere-rabat", label: "Horaire de prière à Rabat" },
  { slug: "horaire-priere-mosquee-paris", label: "Horaire de prière mosquée Paris" },
  { slug: "horaire-priere-mohammedia", label: "Horaire de prière à Mohammedia" },
  { slug: "horaire-priere-montpellier", label: "Horaire de prière à Montpellier" },
  { slug: "horaire-priere-temara", label: "Horaire de prière à Témara" },
  { slug: "horaire-priere-tizi-ouzou", label: "Horaire de prière à Tizi Ouzou" },
  { slug: "horaire-priere-el-jadida", label: "Horaire de prière à El Jadida" },
  { slug: "horaire-priere-saint-etienne", label: "Horaire de prière à Saint-Étienne" },
  { slug: "horaire-priere-reims", label: "Horaire de prière à Reims" },
  { slug: "horaire-priere-grenoble", label: "Horaire de prière à Grenoble" },
  { slug: "horaire-priere-roubaix", label: "Horaire de prière à Roubaix" },
  { slug: "priere-du-jour", label: "Prière du jour" },
  { slug: "horaire-priere-geneve", label: "Horaire de prière à Genève" },
  { slug: "horaire-priere-marseille-13015", label: "Horaire de prière Marseille 13015" },
  { slug: "horaire-priere-argenteuil", label: "Horaire de prière à Argenteuil" },
  { slug: "horaire-priere-sale", label: "Horaire de prière à Salé" },
  { slug: "horaire-priere-nimes", label: "Horaire de prière à Nîmes" },
];

export default function PrayerTimeTool({
  cityId,
  h1,
  intro,
  sections,
  faqs,
  currentSlug,
}: PrayerTimeToolProps) {
  const city = getCityById(cityId);

  // Identical initial state on server and client
  const [now, setNow] = useState<Date | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [schedule, setSchedule] = useState<DaySchedule[]>([]);

  // Generate the 30-day prayer schedule
  useEffect(() => {
    if (!city) return;

    setSchedule(generate30DaySchedule(city));
  }, [city]);

  // Start the clock only after the component mounts in the browser
  useEffect(() => {
    setNow(new Date());

    const id = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  // Calculate today's prayer times
  const times = useMemo(() => {
    if (!city || !now) return null;

    return calculatePrayerTimes(city, now);
  }, [city, now]);

  // Build prayer cards
  const cards = useMemo(() => {
    if (!city || !times || !now) return [];

    return buildPrayerCards(times, city, now);
  }, [city, times, now]);

  // Find the next prayer
  const next = useMemo(() => {
    if (!times || !now) return null;

    return getNextPrayer(times, now);
  }, [times, now]);

  // Calculate next prayer countdown
  // If all prayers have passed, calculate tomorrow's Fajr
  const nextDisplay = useMemo(() => {
    if (!city || !times || !now) return null;

    if (next) {
      return {
        name:
          next.name === "sunrise"
            ? "Lever du soleil"
            : next.name.charAt(0).toUpperCase() + next.name.slice(1),
        time: formatTime(next.time, city.timezone),
        remainingMs: next.time.getTime() - now.getTime(),
      };
    }

    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const tomorrowTimes = calculatePrayerTimes(city, tomorrow);

    return {
      name: "Fajr",
      time: formatTime(tomorrowTimes.fajr, city.timezone),
      remainingMs: tomorrowTimes.fajr.getTime() - now.getTime(),
    };
  }, [city, times, next, now]);

  const toggleFaq = useCallback((index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  }, []);

  if (!city) {
    return (
      <div className="prayer-time-1">
        <p>Ville non trouvée.</p>
      </div>
    );
  }

  // Format dates only after the browser clock is initialized
  const gregorian = now
    ? formatGregorianDate(now, city.timezone)
    : "";

  const hijri = now
    ? formatHijriDate(now, city.timezone)
    : "";

  const internalLinksHtml = ALL_LINKS.filter(
    (link) => link.slug !== currentSlug
  )
    .map(
      (link) =>
        `<a href="/fr/${link.slug}">${link.label}</a>`
    )
    .join("\n");

  return (
    <div className="prayer-time-1">
      {/* Header */}
      <header className="prayer-time-2">
        <h1>{h1}</h1>

        <p className="prayer-time-3">{gregorian}</p>

        {hijri && (
          <p className="prayer-time-4">Hijri : {hijri}</p>
        )}

        <p className="prayer-time-4">
          {city.nameFr}, {city.countryFr}
        </p>
      </header>

      {/* Next prayer + countdown */}
      {nextDisplay && (
        <section
          className="prayer-time-5"
          aria-live="polite"
          aria-atomic="true"
        >
          <h2>Prochaine prière</h2>

          <p className="prayer-time-6">{nextDisplay.name}</p>

          <p className="prayer-time-7">{nextDisplay.time}</p>

          <p className="prayer-time-8">Temps restant</p>

          <p className="prayer-time-9">
            {formatCountdown(nextDisplay.remainingMs)}
          </p>
        </section>
      )}

      {/* Prayer cards */}
      <section
        className="prayer-time-10"
        aria-label="Horaires du jour"
      >
        {cards.map((card: FormattedPrayerTime) => (
          <article
            key={card.name}
            className="prayer-time-11"
            data-status={card.status}
          >
            <p className="prayer-time-12">{card.nameFr}</p>

            <p className="prayer-time-13">{card.time}</p>

            <p className="prayer-time-14">
              {card.status === "passed" && card.minutesAgo != null
                ? `il y a ${card.minutesAgo} min`
                : card.status === "current"
                  ? "en cours"
                  : card.status === "next"
                    ? "Prochaine prière"
                    : "À venir"}
            </p>
          </article>
        ))}
      </section>

      {/* 30-day schedule */}
      <section className="prayer-time-15">
        <h2>
          Programme des horaires de prière sur 30 jours à {city.nameFr}
        </h2>

        <p className="prayer-time-16">
          Consultez les horaires complets des prières pour les 30 prochains jours
          à {city.nameFr}.
        </p>

        <div className="prayer-time-17">
          {schedule.map((day) => (
            <article
              key={day.dateStr}
              className="prayer-time-18"
            >
              <header className="prayer-time-19">
                <span className="prayer-time-20">{day.month}</span>

                <span className="prayer-time-21">
                  {day.weekday} · {day.dateStr}
                </span>
              </header>

              <div className="prayer-time-22">
                <div className="prayer-time-23">
                  <p className="prayer-time-24">Fajr</p>
                  <p className="prayer-time-25">{day.fajr}</p>
                </div>

                <div className="prayer-time-23">
                  <p className="prayer-time-24">Dhuhr</p>
                  <p className="prayer-time-25">{day.dhuhr}</p>
                </div>

                <div className="prayer-time-23">
                  <p className="prayer-time-24">Asr</p>
                  <p className="prayer-time-25">{day.asr}</p>
                </div>

                <div className="prayer-time-23">
                  <p className="prayer-time-24">Maghrib</p>
                  <p className="prayer-time-25">{day.maghrib}</p>
                </div>

                <div className="prayer-time-23">
                  <p className="prayer-time-24">Isha</p>
                  <p className="prayer-time-25">{day.isha}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SEO article content */}
      <article className="prayer-time-26">
        {intro.map((paragraph, index) => (
          <p key={`intro-${index}`}>{paragraph}</p>
        ))}

        {sections.map((section, index) => (
          <React.Fragment key={`sec-${index}`}>
            <h2>{section.h2}</h2>

            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={`sec-${index}-p-${paragraphIndex}`}>
                {paragraph}
              </p>
            ))}
          </React.Fragment>
        ))}
      </article>

      {/* Internal links */}
      <div className="maintenance-1">
        <p>
          Consultez également les horaires de prière dans d'autres villes :
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(internalLinksHtml),
          }}
        />
      </div>

      {/* FAQ */}
      <section className="prayer-time-27">
        <h2>Questions fréquentes</h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="prayer-time-28"
            data-open={openFaq === index ? "true" : "false"}
          >
            <button
              type="button"
              className="prayer-time-29"
              onClick={() => toggleFaq(index)}
              aria-expanded={openFaq === index}
              aria-controls={`faq-answer-${index}`}
              id={`faq-question-${index}`}
            >
              <span>{faq.question}</span>

              <span
                className="prayer-time-30"
                aria-hidden="true"
              >
                +
              </span>
            </button>

            <div
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-question-${index}`}
              className="prayer-time-31"
              hidden={openFaq !== index}
            >
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
