 "use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { datokalkulatorFaqs } from "./faq";

type Mode = "diff" | "adjust";
type Direction = "add" | "sub";

const WEEKDAYS_NO = [
  "søndag",
  "mandag",
  "tirsdag",
  "onsdag",
  "torsdag",
  "fredag",
  "lørdag",
];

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

function formatIsoDate(dt: Date): string {
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function calendarYmdDiff(start: Date, end: Date): {
  years: number;
  months: number;
  days: number;
} {
  let y = end.getUTCFullYear() - start.getUTCFullYear();
  let m = end.getUTCMonth() - start.getUTCMonth();
  let d = end.getUTCDate() - start.getUTCDate();

  if (d < 0) {
    m -= 1;
    const prevMonthLastDay = new Date(
      Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0)
    ).getUTCDate();
    d += prevMonthLastDay;
  }
  if (m < 0) {
    y -= 1;
    m += 12;
  }
  return { years: Math.max(0, y), months: Math.max(0, m), days: Math.max(0, d) };
}

export default function DatokalkulatorTool() {
  const [mode, setMode] = useState<Mode>("diff");
  const [startDateStr, setStartDateStr] = useState<string>("2026-01-01");
  const [endDateStr, setEndDateStr] = useState<string>("2026-12-31");
  const [inclusive, setInclusive] = useState<boolean>(true);
  const [direction, setDirection] = useState<Direction>("add");
  const [dayDeltaStr, setDayDeltaStr] = useState<string>("30");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const calculation = useMemo(() => {
    const startDt = parseIsoDate(startDateStr);
    if (!startDt) {
      return {
        error:
          "Ufullstendig eller ugyldig startdato. Vennligst velg en gyldig startdato for å beregne automatisk.",
        data: null,
      };
    }

    if (mode === "diff") {
      const endDt = parseIsoDate(endDateStr);
      if (!endDt) {
        return {
          error:
            "Sluttdato mangler eller er ugyldig. Fullfør sluttdatoen for å se dager, uker, måneder og år.",
          data: null,
        };
      }

      const msPerDay = 86_400_000;
      const rawDiffDays = Math.round(
        (endDt.getTime() - startDt.getTime()) / msPerDay
      );

      if (rawDiffDays < 0) {
        return {
          error:
            "Sluttdatoen kan ikke være før startdatoen. Juster sluttdatoen så beregningen fullføres automatisk.",
          data: null,
        };
      }

      const totalDays = inclusive ? rawDiffDays + 1 : rawDiffDays;
      const weeks = Math.floor(totalDays / 7);
      const remDaysAfterWeeks = totalDays % 7;
      const approxMonths = (totalDays / 30.4375).toFixed(1);
      const ymd = calendarYmdDiff(
        startDt,
        inclusive ? new Date(endDt.getTime() + msPerDay) : endDt
      );

      return {
        error: null,
        data: {
          mode: "diff" as const,
          totalDays,
          weeks,
          remDaysAfterWeeks,
          approxMonths,
          ymd,
          startWeekday: WEEKDAYS_NO[startDt.getUTCDay()],
          endWeekday: WEEKDAYS_NO[endDt.getUTCDay()],
        },
      };
    }

    const trimmed = dayDeltaStr.trim();
    if (trimmed === "" || !/^\d+$/.test(trimmed)) {
      return {
        error:
          "Ufullstendig antall dager. Skriv inn et heltall (for eksempel 14 eller 45) for å beregne ny dato.",
        data: null,
      };
    }

    const numDays = Number(trimmed);
    const msPerDay = 86_400_000;
    const signedDays = direction === "add" ? numDays : -numDays;
    const resultDt = new Date(startDt.getTime() + signedDays * msPerDay);
    const weeks = Math.floor(numDays / 7);
    const remDays = numDays % 7;
    const approxMonths = (numDays / 30.4375).toFixed(1);

    return {
      error: null,
      data: {
        mode: "adjust" as const,
        numDays,
        weeks,
        remDays,
        approxMonths,
        resultIso: formatIsoDate(resultDt),
        resultWeekday: WEEKDAYS_NO[resultDt.getUTCDay()],
        startWeekday: WEEKDAYS_NO[startDt.getUTCDay()],
      },
    };
  }, [mode, startDateStr, endDateStr, inclusive, direction, dayDeltaStr]);

  return (
    <article className="datokalkulator-1">
      <h1 className="datokalkulator-2">
        Datokalkulator – Beregn dager, uker, måneder og ny dato automatisk
      </h1>

      <section
        className="datokalkulator-3"
        aria-label="Automatisk datokalkulator"
      >
        <div className="datokalkulator-4" role="group" aria-label="Velg beregningstype">
          <button
            type="button"
            className={`datokalkulator-5 ${mode === "diff" ? "datokalkulator-6" : ""}`}
            aria-pressed={mode === "diff"}
            onClick={() => setMode("diff")}
          >
            Dager mellom to datoer
          </button>
          <button
            type="button"
            className={`datokalkulator-5 ${mode === "adjust" ? "datokalkulator-6" : ""}`}
            aria-pressed={mode === "adjust"}
            onClick={() => setMode("adjust")}
          >
            Legg til / trekk fra dager
          </button>
        </div>

        <div className="datokalkulator-7">
          <div>
            <label htmlFor="dk-start-date" className="datokalkulator-9">
              Startdato
            </label>
            <input
              id="dk-start-date"
              type="date"
              className="datokalkulator-8"
              value={startDateStr}
              onChange={(e) => setStartDateStr(e.target.value)}
            />
          </div>

          {mode === "diff" ? (
            <div>
              <label htmlFor="dk-end-date" className="datokalkulator-9">
                Sluttdato
              </label>
              <input
                id="dk-end-date"
                type="date"
                className="datokalkulator-8"
                value={endDateStr}
                onChange={(e) => setEndDateStr(e.target.value)}
              />
            </div>
          ) : (
            <>
              <div>
                <label htmlFor="dk-direction" className="datokalkulator-9">
                  Handling
                </label>
                <select
                  id="dk-direction"
                  className="datokalkulator-8"
                  value={direction}
                  onChange={(e) => setDirection(e.target.value as Direction)}
                >
                  <option value="add">Legg til dager (+)</option>
                  <option value="sub">Trekk fra dager (-)</option>
                </select>
              </div>
              <div>
                <label htmlFor="dk-days-input" className="datokalkulator-9">
                  Antall dager
                </label>
                <input
                  id="dk-days-input"
                  type="number"
                  min={0}
                  step={1}
                  className="datokalkulator-8"
                  value={dayDeltaStr}
                  onChange={(e) => setDayDeltaStr(e.target.value)}
                />
              </div>
            </>
          )}
        </div>

        {mode === "diff" && (
          <div className="datokalkulator-10">
            <label className="datokalkulator-11">
              <input
                type="checkbox"
                checked={inclusive}
                onChange={(e) => setInclusive(e.target.checked)}
              />
              Inkluderende telling (tell med både start- og sluttdato)
            </label>
          </div>
        )}

        {calculation.error ? (
          <div role="alert" className="datokalkulator-12">
            {calculation.error}
          </div>
        ) : calculation.data?.mode === "diff" ? (
          <div className="datokalkulator-13" aria-live="polite">
            <div className="datokalkulator-14">
              <div className="datokalkulator-9">Totalt antall dager</div>
              <strong>{calculation.data.totalDays} dager</strong>
            </div>
            <div className="datokalkulator-14">
              <div className="datokalkulator-9">Uker og restdager</div>
              <strong>
                {calculation.data.weeks} uker, {calculation.data.remDaysAfterWeeks} dager
              </strong>
            </div>
            <div className="datokalkulator-14">
              <div className="datokalkulator-9">År, måneder og dager</div>
              <strong>
                {calculation.data.ymd.years} år, {calculation.data.ymd.months} mnd,{" "}
                {calculation.data.ymd.days} dager
              </strong>
            </div>
            <div className="datokalkulator-14">
              <div className="datokalkulator-9">Ukedager (ca. {calculation.data.approxMonths} mnd)</div>
              <strong>
                {calculation.data.startWeekday} → {calculation.data.endWeekday}
              </strong>
            </div>
          </div>
        ) : (
          calculation.data?.mode === "adjust" && (
            <div className="datokalkulator-13" aria-live="polite">
              <div className="datokalkulator-14">
                <div className="datokalkulator-9">Ny beregnet dato</div>
                <strong>
                  {calculation.data.resultIso} ({calculation.data.resultWeekday})
                </strong>
              </div>
              <div className="datokalkulator-14">
                <div className="datokalkulator-9">Antall dager justert</div>
                <strong>{calculation.data.numDays} dager</strong>
              </div>
              <div className="datokalkulator-14">
                <div className="datokalkulator-9">Uker og dager</div>
                <strong>
                  {calculation.data.weeks} uker, {calculation.data.remDays} dager
                </strong>
              </div>
              <div className="datokalkulator-14">
                <div className="datokalkulator-9">Omtrentlige måneder</div>
                <strong>~{calculation.data.approxMonths} måneder</strong>
              </div>
            </div>
          )
        )}
      </section>

      <p className="datokalkulator-17">
        Denne <strong>datokalkulator</strong>-en og <strong>dato kalkulator</strong>-løsningen gir
        deg umiddelbar oversikt over antall dager mellom to datoer samt uker, måneder og år.
        Beregningen skjer automatisk med en gang du fyller inn gyldig input, uten at du trenger å
        klikke på noen knapp. Enten du planlegger ferie, følger opp frister eller legger til og
        trekker fra dager fra en fast startdato, får du nøyaktige svar på et blunk.
      </p>
      <p className="datokalkulator-17">
        Med støtte for både inkluderende og ekskluderende telling tilpasser denne dato
        kalkulator-en seg ulike behov i arbeidsliv og privatliv. Dersom et felt er tomt eller
        datoene står i feil rekkefølge, vises en tydelig varselmelding som veileder deg til å
        fullføre inputet.
      </p>

      <figure className="datokalkulator-20">
        <svg
          width="100%"
          height="110"
          viewBox="0 0 640 110"
          role="img"
          aria-label="Oversikt over datokalkulator for dager, uker, måneder og ny dato"
        >
          <rect x="10" y="15" width="180" height="80" rx="10" fill="#0f2942" />
          <text x="100" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            Start &amp; Sluttdato
          </text>
          <text x="100" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="12">
            Eller + / - dager
          </text>
          <line x1="195" y1="55" x2="230" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="235" y="15" width="170" height="80" rx="10" fill="#f8fafc" stroke="#0f2942" strokeWidth="2" />
          <text x="320" y="50" textAnchor="middle" fill="#0f2942" fontSize="14" fontWeight="700">
            Automatisk sjekk
          </text>
          <text x="320" y="72" textAnchor="middle" fill="#334155" fontSize="12">
            Varsel ved mangler
          </text>
          <line x1="410" y1="55" x2="445" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="450" y="15" width="180" height="80" rx="10" fill="#ba0c2f" />
          <text x="540" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            Dager, uker &amp; mnd
          </text>
          <text x="540" y="72" textAnchor="middle" fill="#fff5f5" fontSize="12">
            Samt ny beregnet dato
          </text>
        </svg>
        <figcaption className="datokalkulator-9">
          Slik fungerer automatisk beregning i datokalkulator fra input til resultat.
        </figcaption>
      </figure>

      <h2 className="datokalkulator-18">Slik bruker du datokalkulator for raske beregninger</h2>
      <p className="datokalkulator-17">
        Start med å velge om du vil finne avstanden mellom to datoer eller legge til og trekke fra
        dager i vår dato kalkulator. Skriv inn startdato og sluttdato, eller angi ønsket antall
        dager og retning.
      </p>
      <p className="datokalkulator-17">
        Resultatet oppdateres automatisk i samme øyeblikk som inputet er komplett. Hvis du sletter
        en dato eller legger inn et ugyldig tall, vises en tydelig varselmelding.
      </p>

      <h2 className="datokalkulator-18">Viktige funksjoner i denne dato kalkulator-løsningen</h2>
      <p className="datokalkulator-17">
        Verktøyet beregner totalt antall dager, antall uker med restdager samt fordeling i år,
        måneder og dager i tråd med den gregorianske kalenderen. Du kan enkelt veksle mellom
        inkluderende og ekskluderende telling av dager.
      </p>
      <p className="datokalkulator-17">
        Den rene utformingen gjør datokalkulator-opplevelsen oversiktlig på både mobil og
        skrivebord, med høy kontrast og full tilgjengelighet.
      </p>

      <h2 className="datokalkulator-18">Praktiske bruksområder for dager, uker og måneder</h2>
      <p className="datokalkulator-17">
        Bruk dato kalkulator når du skal beregne varigheten på prosjekter, kontrakter, ferier eller
        studieperioder. Å se både totalt antall dager og antall uker gjør det enklere å fordele
        oppgaver over tid.
      </p>
      <p className="datokalkulator-17">
        Ved fristberegning kan du legge til eller trekke fra et bestemt antall dager fra en
        startdato og umiddelbart se både ny dato og ukedag.
      </p>

      <h2 className="datokalkulator-18">Nøyaktighet, skuddår og feilforebygging</h2>
      <p className="datokalkulator-17">
        Beregningene tar automatisk høyde for skuddår og ulikt antall dager i hver måned. Dette
        hindrer vanlige feil når du regner over lengre tidsrom med denne datokalkulator-en.
      </p>
      <p className="datokalkulator-17">
        Innebygde varselmeldinger sørger for at du blir oppmerksom på ufullstendig input før du
        bruker tallene i planlegging eller rapportering.
      </p>

      <div className="maintenance-1">
        <p>Disse kalkulatorene og verktøyene kan også være nyttige:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/no/tidskalkulator">Tidskalkulator</a>
              <a href="/no/ukenummer-kalkulator">Ukenummer Kalkulator</a>
              <a href="/no/kalender-med-ukenummer">Kalender med Ukenummer</a>
            `),
          }}
        />
      </div>

      <section aria-label="Ofte stilte spørsmål om datokalkulator">
        <h2 className="datokalkulator-18">Ofte stilte spørsmål (FAQ)</h2>
        {datokalkulatorFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="datokalkulator-16">
              <h3>
                <button
                  type="button"
                  className="datokalkulator-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="datokalkulator-19">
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
