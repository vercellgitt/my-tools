"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frNumeroDeSemaineCalendrierFaqs } from "./faq";
import "./style.css";

interface WeekInfoResult {
  weekNumber: number;
  isoYear: number;
  weeksInIsoYear: number;
  mondayDateStr: string;
  sundayDateStr: string;
  weekdayLabel: string;
  dayOfYear: number;
  daysRemainingInYear: number;
  isLeapYear: boolean;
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

function formatMediumFR(dt: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

function formatFullFR(dt: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

function isLeapYearUTC(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

// ISO 8601 week number & ISO week-year
function getISOWeekAndYear(date: Date): { weekNumber: number; isoYear: number } {
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = target.getUTCDay() || 7; // Mon=1 .. Sun=7
  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const isoYear = target.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const weekNumber = Math.ceil(((target.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return { weekNumber, isoYear };
}

function getWeeksInISOYear(isoYear: number): number {
  const dec28 = new Date(Date.UTC(isoYear, 11, 28));
  return getISOWeekAndYear(dec28).weekNumber;
}

// Get Monday (UTC) of a given ISO week & isoYear
function getMondayOfISOWeek(isoYear: number, weekNumber: number): Date {
  const jan4 = new Date(Date.UTC(isoYear, 0, 4));
  const jan4Day = jan4.getUTCDay() || 7;
  const week1Monday = new Date(jan4.getTime() - (jan4Day - 1) * 86400000);
  return new Date(week1Monday.getTime() + (weekNumber - 1) * 7 * 86400000);
}

export default function NumeroDeSemaineCalendrierTool() {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [lookupYear, setLookupYear] = useState<string>("2026");
  const [lookupWeek, setLookupWeek] = useState<string>("1");
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const parsedDate = useMemo(() => parseDateUTC(selectedDate), [selectedDate]);

  const applyPreset = (mode: "today" | "tomorrow" | "eom" | "eoy") => {
    const now = new Date();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    let next = today;
    if (mode === "tomorrow") next = new Date(today.getTime() + 86400000);
    if (mode === "eom") next = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 0));
    if (mode === "eoy") next = new Date(Date.UTC(today.getUTCFullYear(), 11, 31));
    setSelectedDate(toISO(next));
  };

  const handleApplyWeekLookup = () => {
    const y = parseInt(lookupYear, 10);
    const w = parseInt(lookupWeek, 10);
    if (Number.isNaN(y) || y < 1900 || y > 2100) return;
    const maxW = getWeeksInISOYear(y);
    const clampedW = Math.min(Math.max(1, Number.isNaN(w) ? 1 : w), maxW);
    const monday = getMondayOfISOWeek(y, clampedW);
    setSelectedDate(toISO(monday));
  };

  const result: WeekInfoResult | null = useMemo(() => {
    if (!parsedDate) return null;

    const { weekNumber, isoYear } = getISOWeekAndYear(parsedDate);
    const weeksInIsoYear = getWeeksInISOYear(isoYear);

    const dow = parsedDate.getUTCDay() || 7;
    const monday = new Date(parsedDate.getTime() - (dow - 1) * 86400000);
    const sunday = new Date(monday.getTime() + 6 * 86400000);

    const year = parsedDate.getUTCFullYear();
    const startOfYear = new Date(Date.UTC(year, 0, 1));
    const endOfYear = new Date(Date.UTC(year, 11, 31));
    const dayOfYear = Math.round((parsedDate.getTime() - startOfYear.getTime()) / 86400000) + 1;
    const totalDaysInYear = Math.round((endOfYear.getTime() - startOfYear.getTime()) / 86400000) + 1;
    const daysRemainingInYear = totalDaysInYear - dayOfYear;

    return {
      weekNumber,
      isoYear,
      weeksInIsoYear,
      mondayDateStr: formatMediumFR(monday),
      sundayDateStr: formatMediumFR(sunday),
      weekdayLabel: formatFullFR(parsedDate),
      dayOfYear,
      daysRemainingInYear,
      isLeapYear: isLeapYearUTC(year),
    };
  }, [parsedDate]);

  const handleCopy = async () => {
    if (!result) return;
    const lines = [
      `Date : ${result.weekdayLabel}`,
      `Numéro de semaine calendrier (ISO) : Semaine ${String(result.weekNumber).padStart(2, "0")} (${result.isoYear})`,
      `Début de semaine (lundi) : ${result.mondayDateStr}`,
      `Fin de semaine (dimanche) : ${result.sundayDateStr}`,
      `Jour de l'année : ${result.dayOfYear} (${result.daysRemainingInYear} jours restants)`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSelectedDate("");
    setCopied(false);
  };

  const svgIllustration = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 220" width="880" height="220" role="img" aria-label="Schéma du numéro de semaine calendrier ISO 8601">
      <rect width="880" height="220" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="40" y="34" width="240" height="152" rx="10" fill="#ffffff" stroke="#002395" stroke-width="2"/>
      <rect x="40" y="34" width="240" height="36" rx="10" fill="#002395"/>
      <text x="160" y="57" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">DATE CHOISIE</text>
      <text x="160" y="108" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="20" font-weight="bold">JJ / MM / AAAA</text>
      <text x="160" y="142" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Jour du calendrier</text>
      <rect x="320" y="34" width="240" height="152" rx="10" fill="#ffffff" stroke="#ed2939" stroke-width="2"/>
      <rect x="320" y="34" width="240" height="36" rx="10" fill="#ed2939"/>
      <text x="440" y="57" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">NORME ISO 8601</text>
      <text x="440" y="108" text-anchor="middle" fill="#002395" font-family="sans-serif" font-size="20" font-weight="bold">SEMAINE W01–W53</text>
      <text x="440" y="142" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Lundi → Dimanche</text>
      <rect x="600" y="34" width="240" height="152" rx="10" fill="#ffffff" stroke="#002395" stroke-width="2"/>
      <rect x="600" y="34" width="240" height="36" rx="10" fill="#002395"/>
      <text x="720" y="57" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">REPÈRES ANNUELS</text>
      <text x="720" y="108" text-anchor="middle" fill="#0f172a" font-family="sans-serif" font-size="20" font-weight="bold">JOUR N / 365</text>
      <text x="720" y="142" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="13">Début &amp; fin de semaine</text>
    </svg>
  `.trim();

  const imgSrc = `data:image/svg+xml;utf8,${encodeURIComponent(svgIllustration)}`;

  return (
    <main className="num-semaine-1">
      <header className="num-semaine-2">
        <h1 className="num-semaine-3">
          Numéro de Semaine Calendrier – Calculateur de Semaine ISO en Ligne
        </h1>
      </header>

      <section className="num-semaine-4" aria-label="Outil numéro de semaine calendrier">
        <div className="num-semaine-5">
          <div className="num-semaine-6">
            <div className="num-semaine-7">
              <label htmlFor="semaine-date-input" className="num-semaine-8">
                Choisir une date (JJ/MM/AAAA)
              </label>
              <input
                id="semaine-date-input"
                type="date"
                className="num-semaine-9"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                aria-invalid={!parsedDate}
                aria-describedby={!parsedDate ? "semaine-alert-input" : undefined}
              />
              {!parsedDate && (
                <p id="semaine-alert-input" className="num-semaine-10" role="alert">
                  Veuillez compléter la date pour afficher le numéro de semaine calendrier.
                </p>
              )}
              <div className="num-semaine-11">
                <button type="button" className="num-semaine-12" onClick={() => applyPreset("today")}>
                  Aujourd&apos;hui
                </button>
                <button type="button" className="num-semaine-12" onClick={() => applyPreset("tomorrow")}>
                  Demain
                </button>
                <button type="button" className="num-semaine-12" onClick={() => applyPreset("eom")}>
                  Fin du mois
                </button>
                <button type="button" className="num-semaine-12" onClick={() => applyPreset("eoy")}>
                  Fin d&apos;année
                </button>
              </div>
            </div>

            <div className="num-semaine-7">
              <span className="num-semaine-8">Rechercher par année et numéro de semaine :</span>
              <div className="num-semaine-13">
                <input
                  type="number"
                  aria-label="Année ISO"
                  min={1900}
                  max={2100}
                  className="num-semaine-14"
                  value={lookupYear}
                  onChange={(e) => setLookupYear(e.target.value)}
                />
                <input
                  type="number"
                  aria-label="Numéro de semaine"
                  min={1}
                  max={53}
                  className="num-semaine-14"
                  value={lookupWeek}
                  onChange={(e) => setLookupWeek(e.target.value)}
                />
                <button type="button" className="num-semaine-15" onClick={handleApplyWeekLookup}>
                  Voir la semaine
                </button>
              </div>
            </div>
          </div>

          {result && (
            <div className="num-semaine-16" aria-live="polite">
              <div className="num-semaine-17">
                <span className="num-semaine-18">Numéro de semaine calendrier</span>
                <div className="num-semaine-19">
                  Semaine {String(result.weekNumber).padStart(2, "0")} ({result.isoYear})
                </div>
                <div className="num-semaine-20">
                  {result.weekdayLabel} • Année ISO à {result.weeksInIsoYear} semaines
                </div>
              </div>

              <div className="num-semaine-21">
                <div className="num-semaine-22">
                  <span className="num-semaine-23">Début de semaine (Lundi)</span>
                  <span className="num-semaine-24">{result.mondayDateStr}</span>
                </div>
                <div className="num-semaine-22">
                  <span className="num-semaine-23">Fin de semaine (Dimanche)</span>
                  <span className="num-semaine-24">{result.sundayDateStr}</span>
                </div>
                <div className="num-semaine-22">
                  <span className="num-semaine-23">Jour de l&apos;année</span>
                  <span className="num-semaine-24">
                    Jour {result.dayOfYear} ({result.daysRemainingInYear} restants)
                  </span>
                </div>
                <div className="num-semaine-22">
                  <span className="num-semaine-23">Type d&apos;année</span>
                  <span className="num-semaine-24">
                    {result.isLeapYear ? "Année bissextile (366 j)" : "Année commune (365 j)"}
                  </span>
                </div>
              </div>

              <div className="num-semaine-25">
                <button type="button" className="num-semaine-26" onClick={handleCopy}>
                  {copied ? "Résultat copié !" : "Copier le résultat"}
                </button>
                <button type="button" className="num-semaine-27" onClick={handleReset}>
                  Réinitialiser
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <article className="num-semaine-28">
        <p className="num-semaine-29">
          Cet outil de <strong>numéro de semaine calendrier</strong> vous permet d&apos;identifier instantanément le numéro de semaine correspondant à n&apos;importe quelle date selon la norme européenne ISO 8601. Dès que la date est renseignée, le <strong>numéro de semaine calendrier</strong> apparaît automatiquement avec les dates du lundi au dimanche de la semaine concernée.
        </p>

        <p className="num-semaine-29">
          Vous pouvez également sélectionner une année et un numéro de semaine pour retrouver les jours exacts correspondants dans le calendrier, sans aucun clic sur un bouton de validation pour la date.
        </p>

        <figure className="num-semaine-30">
          <img
            src={imgSrc}
            alt="Schéma explicatif du numéro de semaine calendrier ISO 8601"
            className="num-semaine-31"
            width={880}
            height={220}
            loading="lazy"
          />
          <figcaption className="num-semaine-32">
            Fonctionnement du numéro de semaine calendrier selon la norme ISO 8601
          </figcaption>
        </figure>

        <h2 className="num-semaine-33">
          Comment lire le numéro de semaine calendrier en France
        </h2>
        <p className="num-semaine-29">
          En France, le <strong>numéro de semaine calendrier</strong> suit la norme internationale ISO 8601 : chaque semaine débute le lundi et s&apos;achève le dimanche, et la première semaine de l&apos;année est celle qui renferme le premier jeudi de janvier.
        </p>
        <p className="num-semaine-29">
          Cette règle assure une cohérence uniforme dans les entreprises, les administrations et les plannings européens.
        </p>

        <h2 className="num-semaine-33">
          Retrouver les dates d&apos;une semaine donnée rapidement
        </h2>
        <p className="num-semaine-29">
          Lorsque vous devez planifier une livraison, un rendez-vous ou un sprint à partir d&apos;un <strong>numéro de semaine calendrier</strong>, la recherche inverse affiche directement le lundi et le dimanche associés.
        </p>
        <p className="num-semaine-29">
          Vous évitez ainsi les erreurs de décalage lors du passage d&apos;un mois ou d&apos;une année à l&apos;autre.
        </p>

        <h2 className="num-semaine-33">
          Années à 52 ou 53 semaines et cas particuliers
        </h2>
        <p className="num-semaine-29">
          Certaines années affichent un <strong>numéro de semaine calendrier</strong> allant jusqu&apos;à 53. Notre calculateur indique automatiquement si l&apos;année ISO compte 52 ou 53 semaines et signale les années bissextiles.
        </p>
        <p className="num-semaine-29">
          Les transitions de fin décembre et début janvier sont gérées avec exactitude selon la norme ISO.
        </p>

        <h2 className="num-semaine-33">
          Utilisation pratique pour le suivi annuel et les plannings
        </h2>
        <p className="num-semaine-29">
          Pour chaque date sélectionnée, l&apos;outil affiche également le numéro du jour dans l&apos;année et le nombre de jours restants jusqu&apos;au 31 décembre.
        </p>
        <p className="num-semaine-29">
          La copie en un clic permet de transférer facilement ces repères vers vos documents de travail.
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

        <section className="num-semaine-34" aria-labelledby="faq-semaine-heading">
          <h2 id="faq-semaine-heading" className="num-semaine-35">
            Questions fréquentes sur le numéro de semaine calendrier
          </h2>
          <div className="num-semaine-36">
            {frNumeroDeSemaineCalendrierFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              const btnId = `faq-sem-btn-${idx}`;
              const pnlId = `faq-sem-pnl-${idx}`;
              return (
                <div key={idx} className="num-semaine-37">
                  <h3 className="num-semaine-38">
                    <button
                      id={btnId}
                      type="button"
                      className="num-semaine-39"
                      aria-expanded={isOpen}
                      aria-controls={pnlId}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      <span className="num-semaine-40" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={pnlId} role="region" aria-labelledby={btnId} className="num-semaine-41">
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