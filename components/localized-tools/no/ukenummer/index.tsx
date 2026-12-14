 "use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { ukenummerFaqs } from "./faq";

type Mode = "date" | "year";

function parseIsoDate(val: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return null;
  const [y, m, d] = val.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

function formatIso(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getIsoWeekInfo(dt: Date): {
  week: number;
  isoYear: number;
  weekStart: string;
  weekEnd: string;
} {
  const temp = new Date(
    Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate())
  );
  const dayNum = temp.getUTCDay() || 7; // Mon=1 .. Sun=7
  const monday = new Date(temp.getTime() - (dayNum - 1) * 86_400_000);
  const sunday = new Date(monday.getTime() + 6 * 86_400_000);

  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const isoYear = temp.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const week = Math.ceil(
    ((temp.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7
  );

  return {
    week,
    isoYear,
    weekStart: formatIso(monday),
    weekEnd: formatIso(sunday),
  };
}

function getIsoWeeksInYear(year: number): number {
  const dec28 = new Date(Date.UTC(year, 11, 28));
  return getIsoWeekInfo(dec28).week;
}

function getDateFromIsoWeek(year: number, week: number): {
  weekStart: string;
  weekEnd: string;
} {
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const jan4Day = jan4.getUTCDay() || 7;
  const week1Monday = new Date(jan4.getTime() - (jan4Day - 1) * 86_400_000);
  const monday = new Date(week1Monday.getTime() + (week - 1) * 7 * 86_400_000);
  const sunday = new Date(monday.getTime() + 6 * 86_400_000);
  return {
    weekStart: formatIso(monday),
    weekEnd: formatIso(sunday),
  };
}

export default function UkenummerKalkulatorTool() {
  const [mode, setMode] = useState<Mode>("date");
  const [dateStr, setDateStr] = useState<string>("2026-12-14");
  const [yearStr, setYearStr] = useState<string>("2026");
  const [weekStr, setWeekStr] = useState<string>("51");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const calc = useMemo(() => {
    if (mode === "date") {
      const dt = parseIsoDate(dateStr);
      if (!dt) {
        return {
          error:
            "Dato mangler eller er ugyldig. Velg en gyldig dato for å finne ISO 8601 ukenummer automatisk.",
          data: null,
        };
      }
      const info = getIsoWeekInfo(dt);
      const totalWeeksInIsoYear = getIsoWeeksInYear(info.isoYear);
      return {
        error: null,
        data: {
          mode: "date" as const,
          ...info,
          totalWeeksInIsoYear,
        },
      };
    }

    const yTrim = yearStr.trim();
    const wTrim = weekStr.trim();
    if (yTrim === "" || wTrim === "") {
      return {
        error:
          "Ufullstendig input. Fyll inn både årstall og ukenummer for å beregne start- og sluttdato.",
        data: null,
      };
    }
    if (!/^\d{4}$/.test(yTrim) || !/^\d+$/.test(wTrim)) {
      return {
        error:
          "Ugyldig format. Skriv inn et firesifret årstall (f.eks. 2026) og et gyldig ukenummer.",
        data: null,
      };
    }

    const year = Number(yTrim);
    const maxWeeks = getIsoWeeksInYear(year);
    const week = Number(wTrim);

    if (week < 1 || week > maxWeeks) {
      return {
        error: `Ukenummer må være mellom 1 og ${maxWeeks} for år ${year} (ISO 8601).`,
        data: null,
      };
    }

    const bounds = getDateFromIsoWeek(year, week);
    return {
      error: null,
      data: {
        mode: "year" as const,
        year,
        week,
        maxWeeks,
        ...bounds,
      },
    };
  }, [mode, dateStr, yearStr, weekStr]);

  return (
    <article className="ukenummer-3-1">
      <h1 className="ukenummer-3-2">
        Ukenummer Kalkulator – Finn ISO 8601 ukenummer, start og slutt automatisk
      </h1>

      <section
        className="ukenummer-3-3"
        aria-label="Automatisk ukenummer kalkulator"
      >
        <div className="ukenummer-3-4" role="group" aria-label="Velg visning">
          <button
            type="button"
            className={`ukenummer-3-5 ${mode === "date" ? "ukenummer-3-6" : ""}`}
            aria-pressed={mode === "date"}
            onClick={() => setMode("date")}
          >
            Finn ukenummer fra dato
          </button>
          <button
            type="button"
            className={`ukenummer-3-5 ${mode === "year" ? "ukenummer-3-6" : ""}`}
            aria-pressed={mode === "year"}
            onClick={() => setMode("year")}
          >
            År og ukenummer til datoer
          </button>
          <button
            type="button"
            className="ukenummer-3-5"
            onClick={() => {
              setMode("date");
              setDateStr("2026-12-14");
            }}
          >
            Bruk 2026-12-14
          </button>
        </div>

        {mode === "date" ? (
          <div className="ukenummer-3-7">
            <div>
              <label htmlFor="uk-date-input" className="ukenummer-3-9">
                Velg dato (ISO 8601)
              </label>
              <input
                id="uk-date-input"
                type="date"
                className="ukenummer-3-8"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
              />
            </div>
          </div>
        ) : (
          <div className="ukenummer-3-7">
            <div>
              <label htmlFor="uk-year-input" className="ukenummer-3-9">
                Årstall
              </label>
              <input
                id="uk-year-input"
                type="number"
                min={1900}
                max={9999}
                className="ukenummer-3-8"
                value={yearStr}
                onChange={(e) => setYearStr(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="uk-week-input" className="ukenummer-3-9">
                Ukenummer
              </label>
              <input
                id="uk-week-input"
                type="number"
                min={1}
                max={53}
                className="ukenummer-3-8"
                value={weekStr}
                onChange={(e) => setWeekStr(e.target.value)}
              />
            </div>
          </div>
        )}

        {calc.error ? (
          <div role="alert" className="ukenummer-3-12">
            {calc.error}
          </div>
        ) : calc.data?.mode === "date" ? (
          <div className="ukenummer-3-13" aria-live="polite">
            <div className="ukenummer-3-14">
              <div className="ukenummer-3-9">Ukenummer</div>
              <strong>Uke {calc.data.week}</strong>
            </div>
            <div className="ukenummer-3-14">
              <div className="ukenummer-3-9">Ukeperiode (Man–Søn)</div>
              <strong>
                {calc.data.weekStart} til {calc.data.weekEnd}
              </strong>
            </div>
            <div className="ukenummer-3-14">
              <div className="ukenummer-3-9">ISO-år og antall uker</div>
              <strong>
                {calc.data.isoYear} ({calc.data.totalWeeksInIsoYear} uker)
              </strong>
            </div>
          </div>
        ) : (
          calc.data?.mode === "year" && (
            <div className="ukenummer-3-13" aria-live="polite">
              <div className="ukenummer-3-14">
                <div className="ukenummer-3-9">Valgt uke og år</div>
                <strong>
                  Uke {calc.data.week} ({calc.data.year})
                </strong>
              </div>
              <div className="ukenummer-3-14">
                <div className="ukenummer-3-9">Ukeperiode (Man–Søn)</div>
                <strong>
                  {calc.data.weekStart} til {calc.data.weekEnd}
                </strong>
              </div>
              <div className="ukenummer-3-14">
                <div className="ukenummer-3-9">Uker i året</div>
                <strong>{calc.data.maxWeeks} uker i {calc.data.year}</strong>
              </div>
            </div>
          )
        )}
      </section>

      <p className="ukenummer-3-17">
        Denne <strong>ukenummer</strong> kalkulator-en viser raskt riktig{" "}
        <strong>uke nummer</strong> og oversikt over <strong>ukenumre</strong> etter ISO
        8601-standarden. Alt beregnes automatisk uten knapp så snart du velger dato eller år og uke,
        med tydelig startdato (mandag) og sluttdato (søndag).
      </p>
      <p className="ukenummer-3-17">
        Hvis et felt er tomt eller utenfor gyldig ukeintervall for det valgte året, vises en
        tydelig varselmelding slik at du enkelt kan fullføre inputet.
      </p>

      <figure className="ukenummer-3-20">
        <svg
          width="100%"
          height="110"
          viewBox="0 0 640 110"
          role="img"
          aria-label="ISO 8601 ukenummer fra mandag til søndag"
        >
          <rect x="10" y="15" width="180" height="80" rx="10" fill="#0f2942" />
          <text x="100" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            Dato eller År
          </text>
          <text x="100" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="12">
            Automatisk validering
          </text>
          <line x1="195" y1="55" x2="230" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="235" y="15" width="170" height="80" rx="10" fill="#f8fafc" stroke="#0f2942" strokeWidth="2" />
          <text x="320" y="50" textAnchor="middle" fill="#0f2942" fontSize="14" fontWeight="700">
            ISO 8601 Regel
          </text>
          <text x="320" y="72" textAnchor="middle" fill="#334155" fontSize="12">
            Mandag til søndag
          </text>
          <line x1="410" y1="55" x2="445" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="450" y="15" width="180" height="80" rx="10" fill="#ba0c2f" />
          <text x="540" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            Ukenummer &amp; Datoer
          </text>
          <text x="540" y="72" textAnchor="middle" fill="#fff5f5" fontSize="12">
            52 eller 53 uker i året
          </text>
        </svg>
        <figcaption className="ukenummer-3-9">
          Norsk standard (ISO 8601) for ukenummer og ukeintervaller.
        </figcaption>
      </figure>

      <h2 className="ukenummer-3-18">Hvordan beregnes ukenummer etter ISO 8601?</h2>
      <p className="ukenummer-3-17">
        Etter ISO 8601 starter uken på mandag og slutter på søndag, og uke 1 er første uke med
        minst fire dager i det nye året. Dette sikrer ensartet uke nummer-telling i Norge.
      </p>
      <p className="ukenummer-3-17">
        Noen år har 52 ukenumre mens andre har 53, avhengig av ukedagene i starten og slutten av
        året.
      </p>

      <h2 className="ukenummer-3-18">Finn ukeperiode med start- og sluttdato</h2>
      <p className="ukenummer-3-17">
        Ved å vise mandag og søndag for hvert ukenummer gjør kalkulatoren det enkelt å knytte en
        uke til konkrete kalenderdatoer i arbeid og planlegging.
      </p>
      <p className="ukenummer-3-17">
        Bytt enkelt mellom datovalg og år/uke-oppslag for å undersøke både nåværende og
        fremtidige ukenumre.
      </p>

      <h2 className="ukenummer-3-18">Årsoversikt over ukenumre i valgt år</h2>
      <p className="ukenummer-3-17">
        Når du oppgir årstall og ukenummer, kontrollerer verktøyet automatisk om uken finnes i det
        valgte året og viser datoene for uken.
      </p>
      <p className="ukenummer-3-17">
        Dette er nyttig ved årsplanlegging, turnusoppsett og leveringsfrister.
      </p>

      <h2 className="ukenummer-3-18">Tydelige varselmeldinger og rask ytelse</h2>
      <p className="ukenummer-3-17">
        Ufullstendige eller ugyldige verdier gir en direkte varselmelding på skjermen, og alt
        oppdateres automatisk straks inputet er fullført.
      </p>
      <p className="ukenummer-3-17">
        Designet er lett, raskt og tilgjengelig på alle enheter.
      </p>

      <div className="maintenance-1">
        <p>Disse kalkulatorene og verktøyene kan også være nyttige:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/no/datokalkulator">Datokalkulator</a>
              <a href="/no/tidskalkulator">Tidskalkulator</a>
              <a href="/no/kalender-med-ukenummer">Kalender med Ukenummer</a>
            `),
          }}
        />
      </div>

      <section aria-label="Ofte stilte spørsmål om ukenummer">
        <h2 className="ukenummer-3-18">Ofte stilte spørsmål (FAQ)</h2>
        {ukenummerFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="ukenummer-3-16">
              <h3>
                <button
                  type="button"
                  className="ukenummer-3-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="ukenummer-3-19">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </article>
  );
}
