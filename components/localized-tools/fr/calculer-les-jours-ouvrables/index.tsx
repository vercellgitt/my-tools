"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculerLesJoursOuvrablesFaqs } from "./faq";
import "./style.css";

interface BusinessDaysResult {
  totalCalendarDays: number;
  businessDays: number; // Mon-Sat excluding Sunday & holidays (jours ouvrables)
  workdays: number; // Mon-Fri excluding Sat, Sun & holidays (jours ouvrés)
  sundaysCount: number;
  saturdaysCount: number;
  holidaysExcludedCount: number;
  startWeekday: string;
  endWeekday: string;
  projectedEndDateStr: string | null;
}

function parseDateUTC(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return dt;
}

function toISO(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatFR(dateStr: string): string {
  const dt = parseDateUTC(dateStr);
  if (!dt) return dateStr;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

function formatLongFR(dt: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

// Compute Easter Sunday in Gregorian calendar (Anonymous algorithm)
function getEasterDateUTC(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month, day));
}

function getFrenchHolidaysSet(startYear: number, endYear: number): Set<string> {
  const set = new Set<string>();
  for (let y = startYear; y <= endYear; y++) {
    // Fixed French public holidays
    set.add(`${y}-01-01`); // Jour de l'an
    set.add(`${y}-05-01`); // Fête du Travail
    set.add(`${y}-05-08`); // Victoire 1945
    set.add(`${y}-07-14`); // Fête nationale
    set.add(`${y}-08-15`); // Assomption
    set.add(`${y}-11-01`); // Toussaint
    set.add(`${y}-11-11`); // Armistice 1918
    set.add(`${y}-12-25`); // Noël

    // Movable holidays based on Easter
    const easter = getEasterDateUTC(y);
    const easterMonday = new Date(easter.getTime() + 1 * 86400000);
    const ascension = new Date(easter.getTime() + 39 * 86400000);
    const whitMonday = new Date(easter.getTime() + 50 * 86400000);

    set.add(toISO(easterMonday));
    set.add(toISO(ascension));
    set.add(toISO(whitMonday));
  }
  return set;
}

export default function CalculerLesJoursOuvrablesTool() {
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [includeEndDate, setIncludeEndDate] = useState<boolean>(false);
  const [useFrenchHolidays, setUseFrenchHolidays] = useState<boolean>(true);
  const [customHolidayInput, setCustomHolidayInput] = useState<string>("");
  const [customHolidays, setCustomHolidays] = useState<string[]>([]);
  const [targetBusinessDaysInput, setTargetBusinessDaysInput] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const parsedStart = useMemo(() => parseDateUTC(startDate), [startDate]);
  const parsedEnd = useMemo(() => parseDateUTC(endDate), [endDate]);

  const applyPreset = (target: "start" | "end", mode: string) => {
    const now = new Date();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    let base = today;
    if (target === "end" && parsedStart && ["+7", "+30", "eom", "eoy"].includes(mode)) {
      base = parsedStart;
    }
    let next = new Date(base.getTime());
    if (mode === "today") next = today;
    if (mode === "tomorrow") next = new Date(today.getTime() + 86400000);
    if (mode === "+7") next = new Date(base.getTime() + 7 * 86400000);
    if (mode === "+30") next = new Date(base.getTime() + 30 * 86400000);
    if (mode === "eom") next = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, 0));
    if (mode === "eoy") next = new Date(Date.UTC(base.getUTCFullYear(), 11, 31));

    const iso = toISO(next);
    if (target === "start") setStartDate(iso);
    else setEndDate(iso);
  };

  const handleSwap = () => {
    const temp = startDate;
    setStartDate(endDate);
    setEndDate(temp);
  };

  const handleAddCustomHoliday = () => {
    if (!customHolidayInput || !parseDateUTC(customHolidayInput)) return;
    if (!customHolidays.includes(customHolidayInput)) {
      setCustomHolidays((prev) => [...prev, customHolidayInput].sort());
    }
    setCustomHolidayInput("");
  };

  const handleRemoveCustomHoliday = (iso: string) => {
    setCustomHolidays((prev) => prev.filter((d) => d !== iso));
  };

  const result: BusinessDaysResult | null = useMemo(() => {
    if (!parsedStart || !parsedEnd) return null;

    const reversed = parsedEnd.getTime() < parsedStart.getTime();
    const d1 = reversed ? parsedEnd : parsedStart;
    const d2 = reversed ? parsedStart : parsedEnd;

    const lastDay = includeEndDate ? d2 : new Date(d2.getTime() - 86400000);
    const totalCalendarDays = includeEndDate
      ? Math.round((d2.getTime() - d1.getTime()) / 86400000) + 1
      : Math.max(0, Math.round((d2.getTime() - d1.getTime()) / 86400000));

    const minYear = d1.getUTCFullYear();
    const maxYear = lastDay.getUTCFullYear();
    const holidaySet = new Set<string>(customHolidays);

    if (useFrenchHolidays && minYear <= maxYear) {
      const frHolidays = getFrenchHolidaysSet(minYear, maxYear);
      frHolidays.forEach((h) => holidaySet.add(h));
    }

    let businessDays = 0;
    let workdays = 0;
    let sundaysCount = 0;
    let saturdaysCount = 0;
    let holidaysExcludedCount = 0;

    for (let i = 0; i < totalCalendarDays; i++) {
      const cur = new Date(d1.getTime() + i * 86400000);
      const dow = cur.getUTCDay(); // 0=Sun, 6=Sat
      const iso = toISO(cur);
      const isHoliday = holidaySet.has(iso);

      if (dow === 0) sundaysCount++;
      if (dow === 6) saturdaysCount++;

      if (isHoliday) {
        holidaysExcludedCount++;
        continue;
      }

      if (dow !== 0) {
        businessDays++;
      }
      if (dow !== 0 && dow !== 6) {
        workdays++;
      }
    }

    // Optional target business days projection from startDate
    let projectedEndDateStr: string | null = null;
    const targetNum = parseInt(targetBusinessDaysInput, 10);
    if (!Number.isNaN(targetNum) && targetNum > 0 && targetNum <= 3650) {
      let counted = 0;
      let cursor = new Date(parsedStart.getTime());
      let safety = 0;
      while (counted < targetNum && safety < 15000) {
        const dow = cursor.getUTCDay();
        const iso = toISO(cursor);
        if (dow !== 0 && !holidaySet.has(iso)) {
          counted++;
        }
        if (counted < targetNum) {
          cursor = new Date(cursor.getTime() + 86400000);
        }
        safety++;
      }
      projectedEndDateStr = formatLongFR(cursor);
    }

    return {
      totalCalendarDays,
      businessDays,
      workdays,
      sundaysCount,
      saturdaysCount,
      holidaysExcludedCount,
      startWeekday: formatLongFR(parsedStart),
      endWeekday: formatLongFR(parsedEnd),
      projectedEndDateStr,
    };
  }, [
    parsedStart,
    parsedEnd,
    includeEndDate,
    useFrenchHolidays,
    customHolidays,
    targetBusinessDaysInput,
  ]);

  const handleCopy = async () => {
    if (!result) return;
    const text = [
      `Calcul jours ouvrables : ${formatFR(startDate)} au ${formatFR(endDate)}`,
      `Jours ouvrables : ${result.businessDays}`,
      `Jours ouvrés : ${result.workdays}`,
      `Jours calendaires : ${result.totalCalendarDays}`,
      `Jours fériés exclus : ${result.holidaysExcludedCount}`,
      `Samedis : ${result.saturdaysCount} | Dimanches : ${result.sundaysCount}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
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
    setUseFrenchHolidays(true);
    setCustomHolidayInput("");
    setCustomHolidays([]);
    setTargetBusinessDaysInput("");
    setCopied(false);
  };

  const svgIllustration = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 220" width="880" height="220" role="img" aria-label="Schéma du calcul des jours ouvrables et jours ouvrés">
      <rect width="880" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="36" y="34" width="240" height="152" rx="10" fill="#ffffff" stroke="#002395" stroke-width="2"/>
      <rect x="36" y="34" width="240" height="36" rx="10" fill="#002395"/>
      <text x="156" y="57" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">JOURS OUVRABLES</text>
      <text x="156" y="108" text-anchor="middle" fill="#002395" font-family="sans-serif" font-size="20" font-weight="bold">LUNDI → SAMEDI</text>
      <text x="156" y="142" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Hors dimanches &amp; fériés</text>
      <rect x="320" y="34" width="240" height="152" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <rect x="320" y="34" width="240" height="36" rx="10" fill="#1e293b"/>
      <text x="440" y="57" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">JOURS OUVRÉS</text>
      <text x="440" y="108" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="20" font-weight="bold">LUNDI → VENDREDI</text>
      <text x="440" y="142" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Hors week-ends &amp; fériés</text>
      <rect x="604" y="34" width="240" height="152" rx="10" fill="#ffffff" stroke="#ed2939" stroke-width="2"/>
      <rect x="604" y="34" width="240" height="36" rx="10" fill="#ed2939"/>
      <text x="724" y="57" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">JOURS FÉRIÉS</text>
      <text x="724" y="108" text-anchor="middle" fill="#ed2939" font-family="sans-serif" font-size="20" font-weight="bold">FRANCE &amp; PERSO</text>
      <text x="724" y="142" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Déduction automatique</text>
    </svg>
  `.trim();

  const imgSrc = `data:image/svg+xml;utf8,${encodeURIComponent(svgIllustration)}`;

  return (
    <main className="calcul-ouvrables-1">
      <header className="calcul-ouvrables-2">
        <h1 className="calcul-ouvrables-3">
          Calculer les Jours Ouvrables et Jours Ouvrés – Calculateur Gratuit
        </h1>
      </header>

      <section className="calcul-ouvrables-4" aria-label="Calculateur de jours ouvrables">
        <div className="calcul-ouvrables-5">
          <div className="calcul-ouvrables-6">
            <div className="calcul-ouvrables-7">
              <label htmlFor="ouv-start-date" className="calcul-ouvrables-8">
                Date de début (JJ/MM/AAAA)
              </label>
              <input
                id="ouv-start-date"
                type="date"
                className="calcul-ouvrables-9"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                aria-invalid={!parsedStart}
                aria-describedby={!parsedStart ? "ouv-alert-start" : undefined}
              />
              {!parsedStart && (
                <p id="ouv-alert-start" className="calcul-ouvrables-10" role="alert">
                  Veuillez compléter la date de début pour calculer les jours ouvrables.
                </p>
              )}
              <div className="calcul-ouvrables-11">
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("start", "today")}>
                  Aujourd&apos;hui
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("start", "tomorrow")}>
                  Demain
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("start", "+7")}>
                  +7 jours
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("start", "+30")}>
                  +30 jours
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("start", "eom")}>
                  Fin du mois
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("start", "eoy")}>
                  Fin d&apos;année
                </button>
              </div>
            </div>

            <div className="calcul-ouvrables-13">
              <button
                type="button"
                className="calcul-ouvrables-14"
                onClick={handleSwap}
                aria-label="Inverser la date de début et la date de fin"
              >
                ⇄ Inverser
              </button>
            </div>

            <div className="calcul-ouvrables-7">
              <label htmlFor="ouv-end-date" className="calcul-ouvrables-8">
                Date de fin (JJ/MM/AAAA)
              </label>
              <input
                id="ouv-end-date"
                type="date"
                className="calcul-ouvrables-9"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                aria-invalid={!parsedEnd}
                aria-describedby={!parsedEnd ? "ouv-alert-end" : undefined}
              />
              {!parsedEnd && (
                <p id="ouv-alert-end" className="calcul-ouvrables-10" role="alert">
                  Veuillez compléter la date de fin pour afficher le résultat.
                </p>
              )}
              <div className="calcul-ouvrables-11">
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("end", "today")}>
                  Aujourd&apos;hui
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("end", "tomorrow")}>
                  Demain
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("end", "+7")}>
                  +7 jours
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("end", "+30")}>
                  +30 jours
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("end", "eom")}>
                  Fin du mois
                </button>
                <button type="button" className="calcul-ouvrables-12" onClick={() => applyPreset("end", "eoy")}>
                  Fin d&apos;année
                </button>
              </div>
            </div>
          </div>

          <div className="calcul-ouvrables-15">
            <div className="calcul-ouvrables-16">
              <label className="calcul-ouvrables-17">
                <input
                  type="checkbox"
                  className="calcul-ouvrables-18"
                  checked={useFrenchHolidays}
                  onChange={(e) => setUseFrenchHolidays(e.target.checked)}
                />
                <span>Déduire les jours fériés légaux de France</span>
              </label>

              <label className="calcul-ouvrables-17">
                <input
                  type="checkbox"
                  className="calcul-ouvrables-18"
                  checked={includeEndDate}
                  onChange={(e) => setIncludeEndDate(e.target.checked)}
                />
                <span>Inclure la date de fin</span>
              </label>
            </div>

            <div className="calcul-ouvrables-19">
              <label htmlFor="target-business-days" className="calcul-ouvrables-8">
                Estimer une date d&apos;arrivée après X jours ouvrables (optionnel) :
              </label>
              <input
                id="target-business-days"
                type="number"
                min={1}
                max={3650}
                placeholder="Ex: 15"
                className="calcul-ouvrables-20"
                value={targetBusinessDaysInput}
                onChange={(e) => setTargetBusinessDaysInput(e.target.value)}
              />
            </div>

            <div className="calcul-ouvrables-21">
              <div className="calcul-ouvrables-22">
                <label htmlFor="custom-holiday-input" className="calcul-ouvrables-8">
                  Ajouter un jour férié ou pont personnalisé :
                </label>
                <input
                  id="custom-holiday-input"
                  type="date"
                  className="calcul-ouvrables-23"
                  value={customHolidayInput}
                  onChange={(e) => setCustomHolidayInput(e.target.value)}
                />
                <button type="button" className="calcul-ouvrables-24" onClick={handleAddCustomHoliday}>
                  Ajouter
                </button>
              </div>
              {customHolidays.length > 0 && (
                <div className="calcul-ouvrables-25">
                  {customHolidays.map((h) => (
                    <span key={h} className="calcul-ouvrables-26">
                      {formatFR(h)}
                      <button
                        type="button"
                        className="calcul-ouvrables-27"
                        onClick={() => handleRemoveCustomHoliday(h)}
                        aria-label={`Supprimer ${formatFR(h)}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {result && (
            <div className="calcul-ouvrables-28" aria-live="polite">
              <div className="calcul-ouvrables-29">
                <span className="calcul-ouvrables-30">Nombre de jours ouvrables</span>
                <div className="calcul-ouvrables-31">
                  {result.businessDays.toLocaleString("fr-FR")}{" "}
                  {result.businessDays > 1 ? "jours ouvrables" : "jour ouvrable"}
                </div>
                <div className="calcul-ouvrables-32">
                  Jours ouvrés (lun–ven) : {result.workdays.toLocaleString("fr-FR")} | Jours calendaires :{" "}
                  {result.totalCalendarDays.toLocaleString("fr-FR")}
                </div>
                {result.projectedEndDateStr && (
                  <div className="calcul-ouvrables-33">
                    Échéance estimée pour {targetBusinessDaysInput} jour(s) ouvrable(s) dès le début :{" "}
                    {result.projectedEndDateStr}
                  </div>
                )}
              </div>

              <div className="calcul-ouvrables-34">
                <div className="calcul-ouvrables-35">
                  <span className="calcul-ouvrables-36">Jours ouvrés (Lundi–Vendredi)</span>
                  <span className="calcul-ouvrables-37">{result.workdays.toLocaleString("fr-FR")}</span>
                </div>
                <div className="calcul-ouvrables-35">
                  <span className="calcul-ouvrables-36">Jours fériés exclus</span>
                  <span className="calcul-ouvrables-37">{result.holidaysExcludedCount.toLocaleString("fr-FR")}</span>
                </div>
                <div className="calcul-ouvrables-35">
                  <span className="calcul-ouvrables-36">Samedis dans la période</span>
                  <span className="calcul-ouvrables-37">{result.saturdaysCount.toLocaleString("fr-FR")}</span>
                </div>
                <div className="calcul-ouvrables-35">
                  <span className="calcul-ouvrables-36">Dimanches dans la période</span>
                  <span className="calcul-ouvrables-37">{result.sundaysCount.toLocaleString("fr-FR")}</span>
                </div>
              </div>

              <div className="calcul-ouvrables-38">
                <div className="calcul-ouvrables-39">
                  <span className="calcul-ouvrables-40">Date de début</span>
                  <span className="calcul-ouvrables-41">{result.startWeekday}</span>
                </div>
                <div className="calcul-ouvrables-39">
                  <span className="calcul-ouvrables-40">Date de fin</span>
                  <span className="calcul-ouvrables-41">{result.endWeekday}</span>
                </div>
              </div>

              <div className="calcul-ouvrables-42">
                <button type="button" className="calcul-ouvrables-43" onClick={handleCopy}>
                  {copied ? "Résultat copié !" : "Copier le résultat"}
                </button>
                <button type="button" className="calcul-ouvrables-44" onClick={handleReset}>
                  Réinitialiser
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <article className="calcul-ouvrables-45">
        <p className="calcul-ouvrables-46">
          Cet outil de <strong>calcul jours ouvrables</strong> et de <strong>calcul jours ouvrés</strong> vous permet d&apos;obtenir immédiatement un <strong>calcul jours ouvres</strong> fiable en ligne. Conçue comme une <strong>calculatrice jours ouvrés</strong> complète, cette page aide à <strong>calculer les jours ouvrables</strong> tout en distinguant clairement chaque <strong>jour ouvrable jour ouvré</strong>, la méthode <strong>jours ouvrables calcul</strong> et le <strong>nombre de jours ouvrables</strong> réel.
        </p>

        <p className="calcul-ouvrables-46">
          Dès que vous renseignez vos deux dates, le décompte s&apos;affiche automatiquement avec la prise en charge des jours fériés de France, des jours personnalisés et de l&apos;estimation d&apos;échéance ouvrable.
        </p>

        <figure className="calcul-ouvrables-47">
          <img
            src={imgSrc}
            alt="Comparatif entre jours ouvrables, jours ouvrés et jours fériés"
            className="calcul-ouvrables-48"
            width={880}
            height={220}
            loading="lazy"
          />
          <figcaption className="calcul-ouvrables-49">
            Répartition entre jours ouvrables, jours ouvrés et jours fériés dans le calcul
          </figcaption>
        </figure>

        <h2 className="calcul-ouvrables-50">
          Comment fonctionne le calcul jours ouvrables et jours ouvrés
        </h2>
        <p className="calcul-ouvrables-46">
          Le <strong>calcul jours ouvrables</strong> compte six jours par semaine du lundi au samedi inclus, en retirant les dimanches et les jours fériés légaux. En parallèle, le <strong>calcul jours ouvrés</strong> et le <strong>calcul jours ouvres</strong> retiennent uniquement les jours du lundi au vendredi hors week-ends et jours fériés.
        </p>
        <p className="calcul-ouvrables-46">
          Grâce à notre <strong>calculatrice jours ouvrés</strong>, vous n&apos;avez pas à vérifier manuellement les années bissextiles ou les dates mobiles de Pâques et de l&apos;Ascension : tout est pris en compte automatiquement.
        </p>

        <h2 className="calcul-ouvrables-50">
          Déterminer le nombre de jours ouvrables pour vos délais
        </h2>
        <p className="calcul-ouvrables-46">
          Pour <strong>calculer les jours ouvrables</strong> d&apos;une commande, d&apos;un préavis ou d&apos;une démarche administrative, choisissez simplement votre date de départ et votre date d&apos;arrivée. L&apos;outil met à jour le <strong>nombre de jours ouvrables</strong> et les jours ouvrés instantanément.
        </p>
        <p className="calcul-ouvrables-46">
          La logique <strong>jours ouvrables calcul</strong> s&apos;adapte également aux ponts et fermetures exceptionnelles grâce à l&apos;ajout de dates personnalisées.
        </p>

        <h2 className="calcul-ouvrables-50">
          Maîtriser la distinction jour ouvrable jour ouvré au quotidien
        </h2>
        <p className="calcul-ouvrables-46">
          Dans les échanges commerciaux et les contrats en France, la formule <strong>jour ouvrable jour ouvré</strong> prête parfois à confusion. Un samedi non férié est un jour ouvrable, mais pas un jour ouvré dans une entreprise ouverte du lundi au vendredi.
        </p>
        <p className="calcul-ouvrables-46">
          Notre affichage côte à côte facilite la lecture de chaque période et évite les erreurs de calcul d&apos;échéance.
        </p>

        <h2 className="calcul-ouvrables-50">
          Planification avancée et projection des échéances ouvrables
        </h2>
        <p className="calcul-ouvrables-46">
          En plus du décompte entre deux dates, vous pouvez saisir un nombre de jours ouvrables souhaité à partir de la date de début pour connaître la date calendaire d&apos;arrivée correspondante.
        </p>
        <p className="calcul-ouvrables-46">
          Cette fonction aide les équipes logistiques, juridiques et financières à organiser leurs calendriers avec précision.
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

        <section className="calcul-ouvrables-51" aria-labelledby="faq-ouvrables-heading">
          <h2 id="faq-ouvrables-heading" className="calcul-ouvrables-52">
            Questions fréquentes sur les jours ouvrables et jours ouvrés
          </h2>
          <div className="calcul-ouvrables-53">
            {frCalculerLesJoursOuvrablesFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              const btnId = `faq-ouvr-btn-${idx}`;
              const pnlId = `faq-ouvr-pnl-${idx}`;
              return (
                <div key={idx} className="calcul-ouvrables-54">
                  <h3 className="calcul-ouvrables-55">
                    <button
                      id={btnId}
                      type="button"
                      className="calcul-ouvrables-56"
                      aria-expanded={isOpen}
                      aria-controls={pnlId}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span className="calcul-ouvrables-57" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={pnlId} role="region" aria-labelledby={btnId} className="calcul-ouvrables-58">
                      {item.answer}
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