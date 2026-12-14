"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frNombreDeJourEntreDeuxDatesFaqs } from "./faq";
import "./style.css";

type WeekendPattern = "sat-sun" | "fri-sat";

interface CalculationResult {
  totalDays: number;
  years: number;
  months: number;
  days: number;
  weeks: number;
  remainingWeekDays: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  workdays: number;
  weekendDays: number;
  excludedHolidaysCount: number;
  startDayName: string;
  endDayName: string;
  isReversed: boolean;
}

function parseLocalDate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

function formatDateISO(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatFrenchDateDisplay(dateStr: string): string {
  const parsed = parseLocalDate(dateStr);
  if (!parsed) return dateStr;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function getFrenchWeekday(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function calculateExactYMD(start: Date, end: Date): { years: number; months: number; days: number } {
  let years = end.getUTCFullYear() - start.getUTCFullYear();
  let months = end.getUTCMonth() - start.getUTCMonth();
  let days = end.getUTCDate() - start.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(
      Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)
    ).getUTCDate();
    const startDay = Math.min(start.getUTCDate(), prevMonthLastDay);
    days = prevMonthLastDay - startDay + end.getUTCDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

export default function NombreDeJourEntreDeuxDatesCalculator() {
  // Empty by default as required
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);
  const [excludeWeekends, setExcludeWeekends] = useState<boolean>(false);
  const [weekendPattern, setWeekendPattern] = useState<WeekendPattern>("sat-sun");
  const [excludeHolidays, setExcludeHolidays] = useState<boolean>(false);
  const [holidayInput, setHolidayInput] = useState<string>("");
  const [customHolidays, setCustomHolidays] = useState<string[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const parsedStart = useMemo(() => parseLocalDate(startDate), [startDate]);
  const parsedEnd = useMemo(() => parseLocalDate(endDate), [endDate]);

  const applyPreset = (target: "start" | "end", preset: string) => {
    const now = new Date();
    const todayUTC = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    let baseDate = todayUTC;

    if (target === "end" && parsedStart && ["+7", "+30", "eom", "eoy"].includes(preset)) {
      baseDate = parsedStart;
    } else if (target === "start" && parsedEnd && ["+7", "+30", "eom", "eoy"].includes(preset)) {
      baseDate = parsedEnd;
    }

    let resultDate = new Date(baseDate.getTime());

    switch (preset) {
      case "today":
        resultDate = todayUTC;
        break;
      case "tomorrow":
        resultDate = new Date(todayUTC.getTime() + 86400000);
        break;
      case "+7":
        resultDate = new Date(baseDate.getTime() + 7 * 86400000);
        break;
      case "+30":
        resultDate = new Date(baseDate.getTime() + 30 * 86400000);
        break;
      case "eom":
        resultDate = new Date(Date.UTC(baseDate.getUTCFullYear(), baseDate.getUTCMonth() + 1, 0));
        break;
      case "eoy":
        resultDate = new Date(Date.UTC(baseDate.getUTCFullYear(), 11, 31));
        break;
      default:
        break;
    }

    const formatted = formatDateISO(resultDate);
    if (target === "start") {
      setStartDate(formatted);
    } else {
      setEndDate(formatted);
    }
  };

  const handleSwapDates = () => {
    const temp = startDate;
    setStartDate(endDate);
    setEndDate(temp);
  };

  const handleAddHoliday = () => {
    if (!holidayInput || !parseLocalDate(holidayInput)) return;
    if (!customHolidays.includes(holidayInput)) {
      setCustomHolidays((prev) => [...prev, holidayInput].sort());
    }
    setHolidayInput("");
  };

  const handleRemoveHoliday = (dateToRemove: string) => {
    setCustomHolidays((prev) => prev.filter((item) => item !== dateToRemove));
  };

  const result: CalculationResult | null = useMemo(() => {
    if (!parsedStart || !parsedEnd) return null;

    const isReversed = parsedEnd.getTime() < parsedStart.getTime();
    const chronoStart = isReversed ? parsedEnd : parsedStart;
    const chronoEnd = isReversed ? parsedStart : parsedEnd;

    const effectiveEnd = includeEndDate
      ? new Date(chronoEnd.getTime() + 86400000)
      : chronoEnd;

    const diffMs = effectiveEnd.getTime() - chronoStart.getTime();
    const totalDays = Math.round(diffMs / 86400000);

    const { years, months, days } = calculateExactYMD(chronoStart, effectiveEnd);

    const weeks = Math.floor(totalDays / 7);
    const remainingWeekDays = totalDays % 7;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;

    let weekendDays = 0;
    let excludedHolidaysCount = 0;
    const holidaySet = new Set(excludeHolidays ? customHolidays : []);

    for (let i = 0; i < totalDays; i++) {
      const currentDay = new Date(chronoStart.getTime() + i * 86400000);
      const dayOfWeek = currentDay.getUTCDay();
      const isoStr = formatDateISO(currentDay);

      const isWeekend =
        weekendPattern === "sat-sun"
          ? dayOfWeek === 6 || dayOfWeek === 0
          : dayOfWeek === 5 || dayOfWeek === 6;

      if (isWeekend) {
        weekendDays++;
      } else if (excludeHolidays && holidaySet.has(isoStr)) {
        excludedHolidaysCount++;
      }
    }

    const workdays =
      totalDays -
      (excludeWeekends ? weekendDays : 0) -
      (excludeHolidays ? excludedHolidaysCount : 0);

    return {
      totalDays,
      years,
      months,
      days,
      weeks,
      remainingWeekDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      workdays: Math.max(0, workdays),
      weekendDays,
      excludedHolidaysCount,
      startDayName: getFrenchWeekday(parsedStart),
      endDayName: getFrenchWeekday(parsedEnd),
      isReversed,
    };
  }, [
    parsedStart,
    parsedEnd,
    includeEndDate,
    excludeWeekends,
    weekendPattern,
    excludeHolidays,
    customHolidays,
  ]);

  const handleCopyResult = async () => {
    if (!result) return;
    const lines = [
      `Calcul entre deux dates : ${formatFrenchDateDisplay(startDate)} au ${formatFrenchDateDisplay(endDate)}`,
      `Nombre total de jours : ${result.totalDays.toLocaleString("fr-FR")} jour${result.totalDays > 1 ? "s" : ""}`,
      `Durée détaillée : ${result.years} an(s), ${result.months} mois, ${result.days} jour(s)`,
      `Semaines : ${result.weeks} semaine(s) et ${result.remainingWeekDays} jour(s)`,
      `Heures : ${result.totalHours.toLocaleString("fr-FR")} h`,
    ];
    if (excludeWeekends || excludeHolidays) {
      lines.push(`Jours ouvrés : ${result.workdays.toLocaleString("fr-FR")} jour(s)`);
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setIncludeEndDate(false);
    setExcludeWeekends(false);
    setWeekendPattern("sat-sun");
    setExcludeHolidays(false);
    setHolidayInput("");
    setCustomHolidays([]);
    setCopied(false);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const illustrationSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 230" width="880" height="230" role="img" aria-label="Illustration du calcul du nombre de jours entre deux dates">
      <rect width="880" height="230" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="40" y="38" width="220" height="154" rx="10" fill="#ffffff" stroke="#002395" stroke-width="2"/>
      <rect x="40" y="38" width="220" height="38" rx="10" fill="#002395"/>
      <text x="150" y="62" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="bold">DATE DE DÉBUT</text>
      <text x="150" y="122" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="24" font-weight="bold">JJ / MM / AAAA</text>
      <text x="150" y="156" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Jour initial sélectionné</text>
      <line x1="275" y1="115" x2="345" y2="115" stroke="#002395" stroke-width="3"/>
      <polygon points="345,109 357,115 345,121" fill="#002395"/>
      <rect x="368" y="38" width="144" height="154" rx="10" fill="#ffffff" stroke="#ed2939" stroke-width="2"/>
      <text x="440" y="88" text-anchor="middle" fill="#ed2939" font-family="sans-serif" font-size="15" font-weight="bold">DÉCOMPTE</text>
      <text x="440" y="122" text-anchor="middle" fill="#002395" font-family="sans-serif" font-size="22" font-weight="bold">N JOURS</text>
      <text x="440" y="152" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="12">Semaines &amp; Heures</text>
      <line x1="523" y1="115" x2="593" y2="115" stroke="#ed2939" stroke-width="3"/>
      <polygon points="593,109 605,115 593,121" fill="#ed2939"/>
      <rect x="620" y="38" width="220" height="154" rx="10" fill="#ffffff" stroke="#ed2939" stroke-width="2"/>
      <rect x="620" y="38" width="220" height="38" rx="10" fill="#ed2939"/>
      <text x="730" y="62" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="bold">DATE DE FIN</text>
      <text x="730" y="122" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="24" font-weight="bold">JJ / MM / AAAA</text>
      <text x="730" y="156" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Échéance ciblée</text>
    </svg>
  `.trim();

  const illustrationDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(illustrationSvg)}`;

  return (
    <main className="calculateur-dates-1">
      {/* H1 Main Heading - Directly above tool with zero paragraphs above */}
      <header className="calculateur-dates-2">
        <h1 className="calculateur-dates-3">
          Calculateur de Nombre de Jours entre Deux Dates – Calcul de Date Gratuit
        </h1>
      </header>

      {/* Interactive Calculator Section */}
      <section className="calculateur-dates-4" aria-label="Calculateur de jours entre deux dates">
        <div className="calculateur-dates-5">
          <div className="calculateur-dates-6">
            {/* Start Date Input */}
            <div className="calculateur-dates-7">
              <label htmlFor="calculateur-date-debut" className="calculateur-dates-8">
                <span>Date de début (JJ/MM/AAAA)</span>
              </label>
              <input
                id="calculateur-date-debut"
                type="date"
                className="calculateur-dates-9"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                aria-invalid={!parsedStart}
                aria-describedby={!parsedStart ? "alerte-date-debut" : undefined}
              />
              {!parsedStart && (
                <p id="alerte-date-debut" className="calculateur-dates-10" role="alert">
                  Veuillez compléter la date de début pour lancer le calcul.
                </p>
              )}
              <div className="calculateur-dates-11" role="group" aria-label="Raccourcis date de début">
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("start", "today")}
                >
                  Aujourd&apos;hui
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("start", "tomorrow")}
                >
                  Demain
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("start", "+7")}
                >
                  +7 jours
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("start", "+30")}
                >
                  +30 jours
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("start", "eom")}
                >
                  Fin du mois
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("start", "eoy")}
                >
                  Fin d&apos;année
                </button>
              </div>
            </div>

            {/* Swap Button */}
            <div className="calculateur-dates-13">
              <button
                type="button"
                className="calculateur-dates-14"
                onClick={handleSwapDates}
                aria-label="Inverser la date de début et la date de fin"
              >
                ⇄ Inverser
              </button>
            </div>

            {/* End Date Input */}
            <div className="calculateur-dates-7">
              <label htmlFor="calculateur-date-fin" className="calculateur-dates-8">
                <span>Date de fin (JJ/MM/AAAA)</span>
              </label>
              <input
                id="calculateur-date-fin"
                type="date"
                className="calculateur-dates-9"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                aria-invalid={!parsedEnd}
                aria-describedby={!parsedEnd ? "alerte-date-fin" : undefined}
              />
              {!parsedEnd && (
                <p id="alerte-date-fin" className="calculateur-dates-10" role="alert">
                  Veuillez compléter la date de fin pour afficher le résultat.
                </p>
              )}
              <div className="calculateur-dates-11" role="group" aria-label="Raccourcis date de fin">
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("end", "today")}
                >
                  Aujourd&apos;hui
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("end", "tomorrow")}
                >
                  Demain
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("end", "+7")}
                >
                  +7 jours
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("end", "+30")}
                >
                  +30 jours
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("end", "eom")}
                >
                  Fin du mois
                </button>
                <button
                  type="button"
                  className="calculateur-dates-12"
                  onClick={() => applyPreset("end", "eoy")}
                >
                  Fin d&apos;année
                </button>
              </div>
            </div>
          </div>

          {/* Options & Toggles */}
          <div className="calculateur-dates-15">
            <div className="calculateur-dates-16">
              <label className="calculateur-dates-17">
                <input
                  type="checkbox"
                  className="calculateur-dates-18"
                  checked={includeEndDate}
                  onChange={(e) => setIncludeEndDate(e.target.checked)}
                />
                <span>Inclure la date de fin (+1 jour)</span>
              </label>

              <label className="calculateur-dates-17">
                <input
                  type="checkbox"
                  className="calculateur-dates-18"
                  checked={excludeWeekends}
                  onChange={(e) => setExcludeWeekends(e.target.checked)}
                />
                <span>Exclure les week-ends</span>
              </label>

              {excludeWeekends && (
                <select
                  aria-label="Choisir les jours de week-end à exclure"
                  className="calculateur-dates-19"
                  value={weekendPattern}
                  onChange={(e) => setWeekendPattern(e.target.value as WeekendPattern)}
                >
                  <option value="sat-sun">Samedi – Dimanche</option>
                  <option value="fri-sat">Vendredi – Samedi</option>
                </select>
              )}

              <label className="calculateur-dates-17">
                <input
                  type="checkbox"
                  className="calculateur-dates-18"
                  checked={excludeHolidays}
                  onChange={(e) => setExcludeHolidays(e.target.checked)}
                />
                <span>Exclure des jours fériés</span>
              </label>
            </div>

            {excludeHolidays && (
              <div className="calculateur-dates-20">
                <div className="calculateur-dates-21">
                  <label htmlFor="ajout-jour-ferie" className="calculateur-dates-8">
                    Ajouter une date fériée :
                  </label>
                  <input
                    id="ajout-jour-ferie"
                    type="date"
                    className="calculateur-dates-22"
                    value={holidayInput}
                    onChange={(e) => setHolidayInput(e.target.value)}
                  />
                  <button
                    type="button"
                    className="calculateur-dates-23"
                    onClick={handleAddHoliday}
                  >
                    Ajouter
                  </button>
                </div>

                {customHolidays.length > 0 && (
                  <div className="calculateur-dates-24">
                    {customHolidays.map((hDate) => (
                      <span key={hDate} className="calculateur-dates-25">
                        {formatFrenchDateDisplay(hDate)}
                        <button
                          type="button"
                          className="calculateur-dates-26"
                          onClick={() => handleRemoveHoliday(hDate)}
                          aria-label={`Supprimer le jour férié ${formatFrenchDateDisplay(hDate)}`}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Automatic Output Section (Hidden until both dates are completed) */}
          {result && (
            <div className="calculateur-dates-27" aria-live="polite">
              <div className="calculateur-dates-28">
                <span className="calculateur-dates-29">Résultat du calcul entre deux dates</span>
                <div className="calculateur-dates-30">
                  {result.totalDays.toLocaleString("fr-FR")}{" "}
                  {result.totalDays > 1 ? "jours" : "jour"}
                </div>
                <div className="calculateur-dates-31">
                  Soit {result.years} {result.years > 1 ? "ans" : "an"}, {result.months} mois et{" "}
                  {result.days} {result.days > 1 ? "jours" : "jour"}
                </div>
                {result.isReversed && (
                  <div className="calculateur-dates-32">
                    Remarque : la date de fin sélectionnée est antérieure à la date de début (écart absolu affiché).
                  </div>
                )}
              </div>

              {/* Alternative Time Units */}
              <div className="calculateur-dates-33">
                <div className="calculateur-dates-34">
                  <span className="calculateur-dates-35">Semaines et jours</span>
                  <span className="calculateur-dates-36">
                    {result.weeks.toLocaleString("fr-FR")}{" "}
                    {result.weeks > 1 ? "semaines" : "semaine"} et {result.remainingWeekDays}{" "}
                    {result.remainingWeekDays > 1 ? "jours" : "jour"}
                  </span>
                </div>

                <div className="calculateur-dates-34">
                  <span className="calculateur-dates-35">Total en heures</span>
                  <span className="calculateur-dates-36">
                    {result.totalHours.toLocaleString("fr-FR")} heures
                  </span>
                </div>

                <div className="calculateur-dates-34">
                  <span className="calculateur-dates-35">Total en minutes</span>
                  <span className="calculateur-dates-36">
                    {result.totalMinutes.toLocaleString("fr-FR")} minutes
                  </span>
                </div>

                <div className="calculateur-dates-34">
                  <span className="calculateur-dates-35">Total en secondes</span>
                  <span className="calculateur-dates-36">
                    {result.totalSeconds.toLocaleString("fr-FR")} secondes
                  </span>
                </div>
              </div>

              {/* Working Days vs Non-Working Days & Weekday Details */}
              <div className="calculateur-dates-37">
                {(excludeWeekends || excludeHolidays) && (
                  <>
                    <div className="calculateur-dates-38">
                      <span className="calculateur-dates-39">Jours ouvrés (travaillés)</span>
                      <span className="calculateur-dates-40">
                        {result.workdays.toLocaleString("fr-FR")}{" "}
                        {result.workdays > 1 ? "jours" : "jour"}
                      </span>
                    </div>

                    {excludeWeekends && (
                      <div className="calculateur-dates-38">
                        <span className="calculateur-dates-39">Jours de week-end exclus</span>
                        <span className="calculateur-dates-40">
                          {result.weekendDays.toLocaleString("fr-FR")}{" "}
                          {result.weekendDays > 1 ? "jours" : "jour"}
                        </span>
                      </div>
                    )}

                    {excludeHolidays && (
                      <div className="calculateur-dates-38">
                        <span className="calculateur-dates-39">Jours fériés exclus</span>
                        <span className="calculateur-dates-40">
                          {result.excludedHolidaysCount.toLocaleString("fr-FR")}{" "}
                          {result.excludedHolidaysCount > 1 ? "jours" : "jour"}
                        </span>
                      </div>
                    )}
                  </>
                )}

                <div className="calculateur-dates-38">
                  <span className="calculateur-dates-39">Jour de début</span>
                  <span className="calculateur-dates-40">{result.startDayName}</span>
                </div>

                <div className="calculateur-dates-38">
                  <span className="calculateur-dates-39">Jour de fin</span>
                  <span className="calculateur-dates-40">{result.endDayName}</span>
                </div>
              </div>

              {/* Action Buttons - Only displayed after valid calculation */}
              <div className="calculateur-dates-41">
                <button
                  type="button"
                  className="calculateur-dates-42"
                  onClick={handleCopyResult}
                >
                  {copied ? "Résultat copié !" : "Copier le résultat"}
                </button>
                <button
                  type="button"
                  className="calculateur-dates-43"
                  onClick={handleReset}
                >
                  Réinitialiser
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Educational & SEO Content Section */}
      <article className="calculateur-dates-44">
        <p className="calculateur-dates-45">
          Notre outil de <strong>calcul date</strong> et de <strong>calcul date nombre de jours</strong> vous permet d&apos;effectuer instantanément tout <strong>calcul des dates</strong> avec une précision absolue. Conçu comme une véritable <strong>calculatrice entre deux dates</strong> moderne, ce service gratuit simplifie chaque <strong>calcul entre deux dates</strong> pour connaître le <strong>nombre de jour entre deux dates</strong> ou le <strong>nombre de jours entre deux dates</strong> sans formule complexe ni erreur calendaire.
        </p>

        <p className="calculateur-dates-45">
          Que vous souhaitiez <strong>calculer entre deux dates</strong> pour organiser vos congés, vérifier un délai contractuel ou préparer un événement personnel, ce <strong>calculateur de date</strong> affiche automatiquement vos résultats dès la saisie terminée. Il suffit de choisir vos deux repères temporels pour obtenir en direct la durée totale en jours calendaires, en semaines, en heures, en minutes et en secondes.
        </p>

        <figure className="calculateur-dates-46">
          <img
            src={illustrationDataUri}
            alt="Schéma explicatif du calculateur de jours entre deux dates"
            className="calculateur-dates-47"
            width={880}
            height={230}
            loading="lazy"
          />
          <figcaption className="calculateur-dates-48">
            Illustration du décompte automatique entre une date de début et une date de fin
          </figcaption>
        </figure>

        {/* H2 Heading 1 */}
        <h2 className="calculateur-dates-49">
          Comment utiliser notre calculateur de jours entre deux dates en ligne
        </h2>
        <p className="calculateur-dates-45">
          Pour exploiter pleinement ce <strong>calculateur de jours entre deux dates</strong>, commencez par renseigner la date initiale dans le premier champ puis la date cible dans le second. Dès que les deux sélections sont complètes, notre <strong>calculateur de jours</strong> lance le <strong>calcul de jours</strong> automatiquement sans aucun clic de validation. Si l&apos;un des champs reste vide, un avertissement clair vous invite à finaliser votre saisie.
        </p>
        <p className="calculateur-dates-45">
          Vous pouvez également utiliser les boutons de raccourcis intelligents pour réaliser un <strong>decompte jours</strong> immédiat à partir d&apos;aujourd&apos;hui, de demain ou jusqu&apos;à la fin du mois et la fin de l&apos;année. Pour chaque <strong>calcul de jours entre deux dates</strong>, le bouton d&apos;inversion permet de permuter instantanément vos deux repères si vous avez saisi la date finale avant la date de départ.
        </p>

        {/* H2 Heading 2 */}
        <h2 className="calculateur-dates-49">
          Fonctionnalités avancées pour le calcul des jours et jours ouvrés
        </h2>
        <p className="calculateur-dates-45">
          Contrairement aux outils basiques, notre plateforme de <strong>calcul des jours</strong> intègre des réglages professionnels adaptés aux exigences administratives et juridiques françaises. Vous pouvez activer l&apos;inclusion de la date de fin afin d&apos;ajouter une journée supplémentaire lors du <strong>calcul du nombre de jours entre deux dates</strong>, ce qui est indispensable pour les réservations, les locations et les séjours complets.
        </p>
        <p className="calculateur-dates-45">
          Lorsque vous effectuez un <strong>calcul durée entre deux dates</strong> dans un cadre professionnel, cochez l&apos;option d&apos;exclusion des week-ends (samedi-dimanche ou vendredi-samedi) ainsi que l&apos;exclusion des jours fériés personnalisés. Le moteur isole alors les jours ouvrés effectifs tout en conservant le détail complet des jours non travaillés pour chaque <strong>calcul jour</strong> réalisé.
        </p>

        {/* H2 Heading 3 */}
        <h2 className="calculateur-dates-49">
          Exemples pratiques de calcul jour entre deux dates et gestion de planning
        </h2>
        <p className="calculateur-dates-45">
          Au quotidien, un <strong>calcul jour entre deux dates</strong> s&apos;avère précieux pour calculer un préavis de location immobilière, estimer la durée d&apos;un stage étudiant ou vérifier le solde de vos congés payés. Grâce à notre système de <strong>calcul jours entre deux dates</strong>, chaque mois de vingt-huit, trente ou trente et un jours ainsi que chaque année bissextile sont automatiquement pris en compte dans le <strong>calcul nombre de jours</strong>.
        </p>
        <p className="calculateur-dates-45">
          Les professionnels des ressources humaines, de la finance et de la logistique utilisent quotidiennement ce <strong>calcul nombre de jours entre deux dates</strong> pour piloter leurs rétroplannings et calculer des proratas temporis. Ce <strong>calculateur de jour</strong> agit ainsi comme une <strong>calculatrice des jours</strong> et une <strong>calculatrice jours</strong> polyvalente, capable de transformer n&apos;importe quelle <strong>calcule de date</strong> en données exploitables.
        </p>

        {/* H2 Heading 4 */}
        <h2 className="calculateur-dates-49">
          Pourquoi compter les jours avec précision grâce à notre outil gratuit
        </h2>
        <p className="calculateur-dates-45">
          Savoir <strong>calculer jours entre deux dates</strong> et <strong>calculer le nombre de jours entre deux dates</strong> sans approximation évite les retards administratifs et les erreurs de facturation. Que vous cherchiez à <strong>calculer les jours</strong> restants avant un examen ou à vérifier <strong>combien de jour entre deux dates</strong> séparent deux échéances fiscales, l&apos;affichage multi-unités répond à tous vos besoins.
        </p>
        <p className="calculateur-dates-45">
          Vous visualisez en un instant <strong>combien de jours entre 2 dates</strong> ou <strong>combien de jours entre deux dates</strong> s&apos;écoulent exactement, avec une ventilation claire en années, mois et jours. Que vous ayez besoin de <strong>compter les jours</strong>, de suivre un <strong>décompte de jours</strong> ou un <strong>décompte jour</strong> avant un événement majeur, l&apos;intervalle <strong>entre deux dates</strong> et les <strong>jours entre deux dates</strong> sont toujours exacts.
        </p>

        {/* Internal and External Links */}
        <div className="maintenance-1">
          <p>
            Vous pourriez également trouver ces outils et guides utiles :
          </p>

          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/calculatrice-age">
                  Calculatrice d'âge
                </a>
                <a href="/fr/indice-de-masse-corporelle">
                  Indice de masse corporelle
                </a>
                <a href="/fr/imc-femme">
                  IMC femme
                </a>
                <a href="/fr/imc-homme">
                  IMC homme
                </a>
                <a href="/fr/imc-enfant-adolescent">
                  IMC enfant et adolescent
                </a>
                <a href="/fr/calculateur-poids-ideal">
                  Calculateur poids idéal
                </a>
                <a href="/fr/tableau-imc-normes">
                  Tableau IMC et normes
                </a>
                <a href="/fr/formule-calcul-imc">
                  Formule calcul IMC
                </a>
              `)
            }}
          />
        </div>

        {/* FAQ Section with H3 Headings & Interactive Accordion */}
        <section className="calculateur-dates-50" aria-labelledby="faq-section-title">
          <h2 id="faq-section-title" className="calculateur-dates-51">
            Questions fréquentes sur le calcul du nombre de jours entre deux dates
          </h2>

          <div className="calculateur-dates-52">
            {frNombreDeJourEntreDeuxDatesFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={index} className="calculateur-dates-53">
                  <h3 className="calculateur-dates-54">
                    <button
                      id={buttonId}
                      type="button"
                      className="calculateur-dates-55"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(index)}
                    >
                      <span>{faq.question}</span>
                      <span className="calculateur-dates-56" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="calculateur-dates-57"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </article>
    </main>
  );
}