 "use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { kalenderMedUkenummerFaqs } from "./faq";

type ViewMode = "month" | "year";

const MONTHS_NO = [
  "Januar",
  "Februar",
  "Mars",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function getIsoWeekNumber(dt: Date): number {
  const temp = new Date(
    Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate())
  );
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  return Math.ceil(
    ((temp.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7
  );
}

interface CalendarDayCell {
  day: number | null;
  iso: string | null;
  isToday: boolean;
}

interface CalendarWeekRow {
  weekNumber: number;
  days: CalendarDayCell[];
}

function buildMonthWeeks(
  year: number,
  monthIndex: number,
  todayIso: string
): CalendarWeekRow[] {
  const firstDay = new Date(Date.UTC(year, monthIndex, 1));
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const startDow = firstDay.getUTCDay() || 7; // Mon=1 .. Sun=7

  const cells: CalendarDayCell[] = [];
  for (let i = 1; i < startDow; i++) {
    cells.push({ day: null, iso: null, isToday: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const mStr = String(monthIndex + 1).padStart(2, "0");
    const dStr = String(d).padStart(2, "0");
    const iso = `${year}-${mStr}-${dStr}`;
    cells.push({ day: d, iso, isToday: iso === todayIso });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, iso: null, isToday: false });
  }

  const weeks: CalendarWeekRow[] = [];
  for (let i = 0; i < cells.length; i += 7) {
    const slice = cells.slice(i, i + 7);
    const firstValid = slice.find((c) => c.iso !== null);
    let weekNumber = 1;
    if (firstValid && firstValid.iso) {
      const [y, m, d] = firstValid.iso.split("-").map(Number);
      weekNumber = getIsoWeekNumber(new Date(Date.UTC(y, m - 1, d)));
    }
    weeks.push({ weekNumber, days: slice });
  }
  return weeks;
}

export default function KalenderMedUkenummerTool() {
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [yearStr, setYearStr] = useState<string>("2026");
  const [monthStr, setMonthStr] = useState<string>("12");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const todayIso = "2026-12-14";

  const calendarState = useMemo(() => {
    const yTrim = yearStr.trim();
    if (!/^\d{4}$/.test(yTrim)) {
      return {
        error:
          "Ugyldig eller ufullstendig årstall. Skriv inn et firesifret år (f.eks. 2026) for å vise kalenderen automatisk.",
        year: null,
        monthIndex: null,
        weeks: [] as CalendarWeekRow[],
        allMonths: [] as { monthIndex: number; name: string; weeks: CalendarWeekRow[] }[],
      };
    }

    const year = Number(yTrim);
    if (year < 1900 || year > 9999) {
      return {
        error: "Årstallet må være mellom 1900 og 9999.",
        year: null,
        monthIndex: null,
        weeks: [] as CalendarWeekRow[],
        allMonths: [] as { monthIndex: number; name: string; weeks: CalendarWeekRow[] }[],
      };
    }

    if (viewMode === "month") {
      const mNum = Number(monthStr);
      if (!Number.isInteger(mNum) || mNum < 1 || mNum > 12) {
        return {
          error:
            "Måned mangler eller er ugyldig. Velg en måned fra 1 til 12 for å oppdatere kalenderen.",
          year,
          monthIndex: null,
          weeks: [] as CalendarWeekRow[],
          allMonths: [] as { monthIndex: number; name: string; weeks: CalendarWeekRow[] }[],
        };
      }
      const monthIndex = mNum - 1;
      return {
        error: null,
        year,
        monthIndex,
        weeks: buildMonthWeeks(year, monthIndex, todayIso),
        allMonths: [],
      };
    }

    const allMonths = MONTHS_NO.map((name, idx) => ({
      monthIndex: idx,
      name,
      weeks: buildMonthWeeks(year, idx, todayIso),
    }));

    return {
      error: null,
      year,
      monthIndex: null,
      weeks: [] as CalendarWeekRow[],
      allMonths,
    };
  }, [viewMode, yearStr, monthStr]);

  return (
    <article className="kalender-med-ukenummer-4-1">
      <h1 className="kalender-med-ukenummer-4-2">
        Kalender med Ukenummer – Måned og år med norsk ukenr (Man–Søn)
      </h1>

      <section
        className="kalender-med-ukenummer-4-3"
        aria-label="Automatisk kalender med ukenummer"
      >
        <div className="kalender-med-ukenummer-4-4" role="group" aria-label="Velg kalendervisning">
          <button
            type="button"
            className={`kalender-med-ukenummer-4-5 ${viewMode === "month" ? "kalender-med-ukenummer-4-6" : ""}`}
            aria-pressed={viewMode === "month"}
            onClick={() => setViewMode("month")}
          >
            Månedskalender
          </button>
          <button
            type="button"
            className={`kalender-med-ukenummer-4-5 ${viewMode === "year" ? "kalender-med-ukenummer-4-6" : ""}`}
            aria-pressed={viewMode === "year"}
            onClick={() => setViewMode("year")}
          >
            Årskalender
          </button>
        </div>

        <div className="kalender-med-ukenummer-4-7">
          <div>
            <label htmlFor="kal-year-input" className="kalender-med-ukenummer-4-9">
              År
            </label>
            <input
              id="kal-year-input"
              type="number"
              min={1900}
              max={9999}
              className="kalender-med-ukenummer-4-8"
              value={yearStr}
              onChange={(e) => setYearStr(e.target.value)}
            />
          </div>

          {viewMode === "month" && (
            <div>
              <label htmlFor="kal-month-select" className="kalender-med-ukenummer-4-9">
                Måned
              </label>
              <select
                id="kal-month-select"
                className="kalender-med-ukenummer-4-8"
                value={monthStr}
                onChange={(e) => setMonthStr(e.target.value)}
              >
                {MONTHS_NO.map((mName, idx) => (
                  <option key={mName} value={String(idx + 1)}>
                    {idx + 1} – {mName}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {calendarState.error ? (
          <div role="alert" className="kalender-med-ukenummer-4-12">
            {calendarState.error}
          </div>
        ) : viewMode === "month" && calendarState.year !== null && calendarState.monthIndex !== null ? (
          <div aria-live="polite">
            <p className="kalender-med-ukenummer-4-9">
              {MONTHS_NO[calendarState.monthIndex]} {calendarState.year}
            </p>
            <table className="kalender-med-ukenummer-4-13">
              <thead>
                <tr>
                  <th scope="col">Uke</th>
                  <th scope="col">Man</th>
                  <th scope="col">Tir</th>
                  <th scope="col">Ons</th>
                  <th scope="col">Tor</th>
                  <th scope="col">Fre</th>
                  <th scope="col">Lør</th>
                  <th scope="col">Søn</th>
                </tr>
              </thead>
              <tbody>
                {calendarState.weeks.map((row) => (
                  <tr key={`${row.weekNumber}-${row.days.map((d) => d.day ?? "x").join("-")}`}>
                    <td className="kalender-med-ukenummer-4-14">Uke {row.weekNumber}</td>
                    {row.days.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={cell.isToday ? "kalender-med-ukenummer-4-today" : undefined}
                        aria-current={cell.isToday ? "date" : undefined}
                      >
                        {cell.day ?? ""}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          calendarState.year !== null && (
            <div className="kalender-med-ukenummer-4-yeargrid" aria-live="polite">
              {calendarState.allMonths.map((m) => (
                <div key={m.name} className="kalender-med-ukenummer-4-monthcard">
                  <h3>
                    {m.name} {calendarState.year}
                  </h3>
                  <table className="kalender-med-ukenummer-4-13">
                    <thead>
                      <tr>
                        <th scope="col">Uke</th>
                        <th scope="col">M</th>
                        <th scope="col">T</th>
                        <th scope="col">O</th>
                        <th scope="col">T</th>
                        <th scope="col">F</th>
                        <th scope="col">L</th>
                        <th scope="col">S</th>
                      </tr>
                    </thead>
                    <tbody>
                      {m.weeks.map((row) => (
                        <tr key={`${m.name}-${row.weekNumber}`}>
                          <td className="kalender-med-ukenummer-4-14">{row.weekNumber}</td>
                          {row.days.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={
                                cell.isToday ? "kalender-med-ukenummer-4-today" : undefined
                              }
                            >
                              {cell.day ?? ""}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )
        )}
      </section>

      <p className="kalender-med-ukenummer-4-17">
        Denne <strong>kalender med ukenummer</strong> gir deg en komplett{" "}
        <strong>kalender med ukenr</strong> og <strong>kalender med ukenumre</strong> etter norsk
        standard (mandag til søndag). Du kan enkelt bytte mellom måned og år, og se{" "}
        <strong>kalender ukenr</strong> og <strong>kalender ukenummer</strong> oppdateres
        automatisk uten knapp.
      </p>
      <p className="kalender-med-ukenummer-4-17">
        Enten du ser etter en <strong>ukenr kalender</strong> eller{" "}
        <strong>ukenummer kalender</strong> for planlegging av ferier, turnus eller prosjekter,
        markeres dagens dato tydelig og ufullstendig input fanges opp med en klar varselmelding.
      </p>

      <figure className="kalender-med-ukenummer-4-20">
        <svg
          width="100%"
          height="110"
          viewBox="0 0 640 110"
          role="img"
          aria-label="Kalender med ukenummer fra mandag til søndag med markert dato"
        >
          <rect x="10" y="15" width="180" height="80" rx="10" fill="#0f2942" />
          <text x="100" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            År &amp; Måned
          </text>
          <text x="100" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="12">
            Måned eller hele året
          </text>
          <line x1="195" y1="55" x2="230" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="235" y="15" width="170" height="80" rx="10" fill="#f8fafc" stroke="#0f2942" strokeWidth="2" />
          <text x="320" y="50" textAnchor="middle" fill="#0f2942" fontSize="14" fontWeight="700">
            Uke 1–53 (Man–Søn)
          </text>
          <text x="320" y="72" textAnchor="middle" fill="#334155" fontSize="12">
            Norsk ISO-standard
          </text>
          <line x1="410" y1="55" x2="445" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="450" y="15" width="180" height="80" rx="10" fill="#ba0c2f" />
          <text x="540" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            Dagens Dato Uthevet
          </text>
          <text x="540" y="72" textAnchor="middle" fill="#fff5f5" fontSize="12">
            Automatisk visning
          </text>
        </svg>
        <figcaption className="kalender-med-ukenummer-4-9">
          Kalender med ukenummer som viser ukerader fra mandag til søndag.
        </figcaption>
      </figure>

      <h2 className="kalender-med-ukenummer-4-18">Månedlig og årlig kalender med ukenummer</h2>
      <p className="kalender-med-ukenummer-4-17">
        Bytt mellom månedsvisning og årsvisning for å få enten en detaljert månedstabell eller
        oversikt over alle tolv månedene i en kalender med ukenumre.
      </p>
      <p className="kalender-med-ukenummer-4-17">
        Hver ukerad viser ukenummeret sammen med ukedagene fra mandag til søndag.
      </p>

      <h2 className="kalender-med-ukenummer-4-18">Norsk ukestart på mandag og uthevet dato</h2>
      <p className="kalender-med-ukenummer-4-17">
        Kalenderen følger norsk praksis med mandag som første ukedag og søndag som siste, noe som
        gjør det enkelt å koble kalender ukenr med arbeidstid og avtaler.
      </p>
      <p className="kalender-med-ukenummer-4-17">
        Dagens dato markeres tydelig slik at du alltid ser hvor i måneden og uken du befinner deg.
      </p>

      <h2 className="kalender-med-ukenummer-4-18">Bruk av ukenr kalender og ukenummer kalender</h2>
      <p className="kalender-med-ukenummer-4-17">
        Enten du trenger en ukenr kalender til ukentlige leveranser eller en ukenummer kalender
        til ferie- og turnusplanlegging, oppdateres alt automatisk når du endrer år eller måned.
      </p>
      <p className="kalender-med-ukenummer-4-17">
        Slik slipper du å bla i fysiske kalendere eller regne ut ukenummer på egen hånd.
      </p>

      <h2 className="kalender-med-ukenummer-4-18">Varsel ved manglende input og høy tilgjengelighet</h2>
      <p className="kalender-med-ukenummer-4-17">
        Hvis årstall eller måned mangler eller er ugyldig, gis en tydelig varselmelding på skjermen
        før tabellen vises.
      </p>
      <p className="kalender-med-ukenummer-4-17">
        Rent CSS-design gir høy kontrast, rask lastetid og god tilgjengelighet på alle enheter.
      </p>

      <div className="maintenance-1">
        <p>Disse kalkulatorene og verktøyene kan også være nyttige:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/no/datokalkulator">Datokalkulator</a>
              <a href="/no/tidskalkulator">Tidskalkulator</a>
              <a href="/no/ukenummer-kalkulator">Ukenummer Kalkulator</a>
            `),
          }}
        />
      </div>

      <section aria-label="Ofte stilte spørsmål om kalender med ukenummer">
        <h2 className="kalender-med-ukenummer-4-18">Ofte stilte spørsmål (FAQ)</h2>
        {kalenderMedUkenummerFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="kalender-med-ukenummer-4-16">
              <h3>
                <button
                  type="button"
                  className="kalender-med-ukenummer-4-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="kalender-med-ukenummer-4-19">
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
