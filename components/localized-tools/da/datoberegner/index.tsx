
"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { datoberegnerFaqs } from "./faq";

type CalculationResult =
  | {
      valid: false;
      error: string;
    }
  | {
      valid: true;
      diffDays: number;
      absDays: number;
      weeks: number;
      remDays: number;
      ymd: {
        years: number;
        months: number;
        days: number;
      };
      newDateFormatted: string;
    };

function parseIsoDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const [y, m, d] = value.split("-").map(Number);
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

function formatDanishDate(dt: Date): string {
  return new Intl.DateTimeFormat("da-DK", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

function diffYearsMonthsDays(
  start: Date,
  end: Date
): { years: number; months: number; days: number } {
  let a = start;
  let b = end;

  if (a.getTime() > b.getTime()) {
    [a, b] = [b, a];
  }

  let years = b.getUTCFullYear() - a.getUTCFullYear();
  let months = b.getUTCMonth() - a.getUTCMonth();
  let days = b.getUTCDate() - a.getUTCDate();

  if (days < 0) {
    months -= 1;

    const prevMonthLastDay = new Date(
      Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)
    ).getUTCDate();

    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

export default function DatoberegnerTool() {
  const [startDateStr, setStartDateStr] = useState<string>("2026-01-01");
  const [endDateStr, setEndDateStr] = useState<string>("2026-12-31");
  const [dayOffsetStr, setDayOffsetStr] = useState<string>("30");
  const [operation, setOperation] = useState<"add" | "subtract">("add");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const calculation: CalculationResult = useMemo(() => {
    const startDt = parseIsoDate(startDateStr);
    const endDt = parseIsoDate(endDateStr);
    const offsetNum = Number(dayOffsetStr);

    if (!startDt || !endDt) {
      return {
        valid: false,
        error:
          "Udfyld venligst både en gyldig startdato og slutdato for at se beregningen.",
      };
    }

    if (
      dayOffsetStr.trim() === "" ||
      Number.isNaN(offsetNum) ||
      !Number.isFinite(offsetNum) ||
      !Number.isInteger(offsetNum)
    ) {
      return {
        valid: false,
        error:
          "Indtast venligst et gyldigt helt tal for dage, der skal lægges til eller trækkes fra.",
      };
    }

    const msPerDay = 86_400_000;

    const diffDays = Math.round(
      (endDt.getTime() - startDt.getTime()) / msPerDay
    );

    const absDays = Math.abs(diffDays);
    const weeks = Math.floor(absDays / 7);
    const remDays = absDays % 7;

    const ymd = diffYearsMonthsDays(startDt, endDt);

    const signedOffset =
      operation === "add" ? offsetNum : -offsetNum;

    const newDate = new Date(
      startDt.getTime() + signedOffset * msPerDay
    );

    return {
      valid: true,
      diffDays,
      absDays,
      weeks,
      remDays,
      ymd,
      newDateFormatted: formatDanishDate(newDate),
    };
  }, [startDateStr, endDateStr, dayOffsetStr, operation]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <article className="datoberegner-1">
      <h1 className="datoberegner-2">
        Datoberegner og dato kalkulator – beregn dage og datoer automatisk
      </h1>

      <section
        className="datoberegner-3"
        aria-label="Automatisk datoberegner"
      >
        <div className="datoberegner-4">
          <div className="datoberegner-5">
            <label htmlFor="dato-start" className="datoberegner-6">
              Startdato
            </label>
            <input
              id="dato-start"
              type="date"
              className="datoberegner-7"
              value={startDateStr}
              onChange={(e) => setStartDateStr(e.target.value)}
            />
          </div>

          <div className="datoberegner-5">
            <label htmlFor="dato-slut" className="datoberegner-6">
              Slutdato
            </label>
            <input
              id="dato-slut"
              type="date"
              className="datoberegner-7"
              value={endDateStr}
              onChange={(e) => setEndDateStr(e.target.value)}
            />
          </div>

          <div className="datoberegner-5">
            <label htmlFor="dato-dage" className="datoberegner-6">
              Antal dage (tilføj eller træk fra startdato)
            </label>
            <input
              id="dato-dage"
              type="number"
              step="1"
              className="datoberegner-8"
              value={dayOffsetStr}
              onChange={(e) => setDayOffsetStr(e.target.value)}
            />
          </div>
        </div>

        <div
          className="datoberegner-10"
          role="group"
          aria-label="Vælg plus eller minus for dage"
        >
          <button
            type="button"
            className="datoberegner-9"
            aria-pressed={operation === "add"}
            onClick={() => setOperation("add")}
          >
            Læg dage til (+)
          </button>

          <button
            type="button"
            className="datoberegner-9"
            aria-pressed={operation === "subtract"}
            onClick={() => setOperation("subtract")}
          >
            Træk dage fra (-)
          </button>
        </div>

        {!calculation.valid ? (
          <div
            role="alert"
            className="datoberegner-11"
            style={{ marginTop: "14px" }}
          >
            {calculation.error}
          </div>
        ) : (
          <div className="datoberegner-12" aria-live="polite">
            <div className="datoberegner-13">
              <span className="datoberegner-14">
                Samlet antal dage mellem datoer
              </span>
              <span className="datoberegner-15">
                {calculation.absDays} dage{" "}
                {calculation.diffDays < 0
                  ? "(slutdato før startdato)"
                  : ""}
              </span>
            </div>

            <div className="datoberegner-13">
              <span className="datoberegner-14">
                Uger og dage
              </span>
              <span className="datoberegner-15">
                {calculation.weeks} uger og {calculation.remDays} dage
              </span>
            </div>

            <div className="datoberegner-13">
              <span className="datoberegner-14">
                Måneder og år (forskel)
              </span>
              <span className="datoberegner-15">
                {calculation.ymd.years} år,{" "}
                {calculation.ymd.months} måneder,{" "}
                {calculation.ymd.days} dage
              </span>
            </div>

            <div className="datoberegner-13">
              <span className="datoberegner-14">
                Ny beregnet dato
              </span>
              <span className="datoberegner-15">
                {calculation.newDateFormatted}
              </span>
            </div>
          </div>
        )}
      </section>

      <p className="datoberegner-16">
        Denne <strong>datoberegner</strong> og{" "}
        <strong>dato kalkulator</strong> giver dig hurtige, nøjagtige
        og automatiske resultater uden knapper eller ventetid.
        Indtast din startdato og slutdato for at se det samlede antal
        dage, uger og dage samt måneder og år mellem to tidspunkter.
      </p>

      <p className="datoberegner-16">
        Derudover kan du bruge samme <strong>datoberegner</strong> til
        at finde en ny dato ved at lægge dage til eller trække dage
        fra startdatoen, hvilket er oplagt til frister, kontrakter
        og rejseplanlægning.
      </p>

      <p className="datoberegner-16">
        Hvis et nødvendigt felt mangler eller indeholder en ugyldig
        værdi, viser denne <strong>dato kalkulator</strong> straks en
        tydelig advarsel, indtil alle oplysninger er udfyldt korrekt.
      </p>

      <div className="datoberegner-17">
        <svg
          width="100%"
          height="130"
          viewBox="0 0 640 130"
          role="img"
          aria-label="Illustration af automatisk datoberegning mellem startdato, varighed og ny dato"
        >
          <rect
            x="10"
            y="20"
            width="180"
            height="86"
            rx="8"
            fill="#ffffff"
            stroke="#c8102e"
            strokeWidth="2"
          />

          <text
            x="100"
            y="54"
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#111827"
          >
            Startdato &amp; Slutdato
          </text>

          <text
            x="100"
            y="78"
            textAnchor="middle"
            fontSize="12"
            fill="#374151"
          >
            Automatisk tidsforskel
          </text>

          <line
            x1="196"
            y1="63"
            x2="234"
            y2="63"
            stroke="#c8102e"
            strokeWidth="2.5"
          />

          <polygon
            points="234,58 244,63 234,68"
            fill="#c8102e"
          />

          <rect
            x="250"
            y="20"
            width="180"
            height="86"
            rx="8"
            fill="#ffffff"
            stroke="#111827"
            strokeWidth="2"
          />

          <text
            x="340"
            y="54"
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#111827"
          >
            Dage, Uger &amp; År
          </text>

          <text
            x="340"
            y="78"
            textAnchor="middle"
            fontSize="12"
            fill="#374151"
          >
            Plus eller minus dage
          </text>

          <line
            x1="436"
            y1="63"
            x2="474"
            y2="63"
            stroke="#c8102e"
            strokeWidth="2.5"
          />

          <polygon
            points="474,58 484,63 474,68"
            fill="#c8102e"
          />

          <rect
            x="490"
            y="20"
            width="140"
            height="86"
            rx="8"
            fill="#fef2f2"
            stroke="#c8102e"
            strokeWidth="2"
          />

          <text
            x="560"
            y="54"
            textAnchor="middle"
            fontSize="14"
            fontWeight="700"
            fill="#111827"
          >
            Ny Dato
          </text>

          <text
            x="560"
            y="78"
            textAnchor="middle"
            fontSize="12"
            fill="#374151"
          >
            Klar på et øjeblik
          </text>
        </svg>
      </div>

      <h2 className="datoberegner-19">
        Sådan bruger du en datoberegner til daglige opgaver
      </h2>

      <p className="datoberegner-16">
        At finde ud af, hvor mange dage der er mellem to datoer,
        sker automatisk i denne datoberegner, så snart du vælger
        startdato og slutdato.
      </p>

      <p className="datoberegner-16">
        Du kan også angive et antal dage og vælge tilføj eller
        træk fra for at beregne en ny dato til for eksempel
        fakturaer, aftaler eller opsigelsesvarsler.
      </p>

      <h2 className="datoberegner-19">
        Vigtige funktioner i vores dato kalkulator
      </h2>

      <p className="datoberegner-16">
        Denne dato kalkulator viser både det samlede antal dage
        og en overskuelig opdeling i uger og dage samt år og måneder.
      </p>

      <p className="datoberegner-16">
        Alle beregninger kører direkte i browseren uden ventetid
        og giver en klar advarsel, hvis et nødvendigt felt mangler.
      </p>

      <h2 className="datoberegner-19">
        Eksempler på brug af datoberegner i hverdagen
      </h2>

      <p className="datoberegner-16">
        Ved ferieplanlægning eller projektstyring giver en
        datoberegner hurtigt svar på, hvor langt et forløb
        strækker sig i både uger og dage.
      </p>

      <p className="datoberegner-16">
        Ligeledes kan du hurtigt se, hvilken dato der ligger
        14, 30 eller 90 dage frem eller tilbage fra en given startdato.
      </p>

      <h2 className="datoberegner-19">
        Nøjagtighed og brugervenlighed i enhver dato kalkulator
      </h2>

      <p className="datoberegner-16">
        Vores dato kalkulator tager højde for kalenderens opbygning
        og opdaterer resultaterne løbende, mens du indtaster dine oplysninger.
      </p>

      <p className="datoberegner-16">
        Det gør det enkelt at få pålidelige tal uden manuel
        optælling og uden at skulle klikke på en særskilt beregningsknap.
      </p>

      <div className="maintenance-1">
        <p>
          Disse beregnere og værktøjer kan også være nyttige:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/da/tidsberegner">
                Tidsberegner
              </a>
              <a href="/da/kalorieberegner">
                Kalorieberegner
              </a>
              <a href="/da/terminsberegner-uge-for-uge">
                Terminsberegner uge for uge
              </a>
            `),
          }}
        />
      </div>

      <section
        className="datoberegner-20"
        aria-label="Ofte stillede spørgsmål"
      >
        {datoberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;

          return (
            <div key={faq.question} className="datoberegner-21">
              <h3 className="datoberegner-23">
                <button
                  type="button"
                  className="datoberegner-18"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>

              {isOpen && (
                <div className="datoberegner-22">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </article>
  );
}
