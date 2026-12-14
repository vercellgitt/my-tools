"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { tidsberegnerFaqs } from "./faq";

function parseNonNegativeInt(raw: string): number | null {
  if (raw.trim() === "") return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || Number.isNaN(n) || !Number.isInteger(n) || n < 0) {
    return null;
  }
  return n;
}

function formatHms(totalSec: number): string {
  const sign = totalSec < 0 ? "-" : "";
  const absSec = Math.abs(totalSec);
  const h = Math.floor(absSec / 3600);
  const m = Math.floor((absSec % 3600) / 60);
  const s = absSec % 60;
  return `${sign}${h} t ${m} min ${s} sek`;
}

export default function TidsberegnerTool() {
  const [h1, setH1] = useState<string>("2");
  const [m1, setM1] = useState<string>("45");
  const [s1, setS1] = useState<string>("30");

  const [h2, setH2] = useState<string>("1");
  const [m2, setM2] = useState<string>("20");
  const [s2, setS2] = useState<string>("15");

  const [mode, setMode] = useState<"add" | "subtract">("add");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const result = useMemo(() => {
    const aH = parseNonNegativeInt(h1);
    const aM = parseNonNegativeInt(m1);
    const aS = parseNonNegativeInt(s1);
    const bH = parseNonNegativeInt(h2);
    const bM = parseNonNegativeInt(m2);
    const bS = parseNonNegativeInt(s2);

    if (
      aH === null ||
      aM === null ||
      aS === null ||
      bH === null ||
      bM === null ||
      bS === null
    ) {
      return {
        valid: false,
        error: "Udfyld venligst gyldige tal (0 eller højere) i alle felter for timer, minutter og sekunder.",
      };
    }

    const secA = aH * 3600 + aM * 60 + aS;
    const secB = bH * 3600 + bM * 60 + bS;
    const combinedSec = mode === "add" ? secA + secB : secA - secB;
    const diffSec = Math.abs(secA - secB);

    const totalHoursDecimal = (combinedSec / 3600).toFixed(2);
    const totalMinutesAll = Math.round(combinedSec / 60);
    const totalSecondsAll = combinedSec;

    return {
      valid: true,
      formattedResult: formatHms(combinedSec),
      totalHoursDecimal,
      totalMinutesAll,
      totalSecondsAll,
      formattedDiff: formatHms(diffSec),
    };
  }, [h1, m1, s1, h2, m2, s2, mode]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <article className="tidsberegner-1">
      <h1 className="tidsberegner-2">
        Tidsberegner og tid beregner – tidskalkulator til timer, minutter og sekunder
      </h1>

      <section className="tidsberegner-3" aria-label="Automatisk tidsberegner">
        <div className="tidsberegner-4">
          <div className="tidsberegner-5">
            <span className="tidsberegner-6">Første tidsrum</span>
            <div className="tidsberegner-7">
              <div className="tidsberegner-8">
                <label htmlFor="tid-h1" className="tidsberegner-9">Timer</label>
                <input
                  id="tid-h1"
                  type="number"
                  min="0"
                  step="1"
                  className="tidsberegner-10"
                  value={h1}
                  onChange={(e) => setH1(e.target.value)}
                />
              </div>
              <div className="tidsberegner-8">
                <label htmlFor="tid-m1" className="tidsberegner-9">Minutter</label>
                <input
                  id="tid-m1"
                  type="number"
                  min="0"
                  step="1"
                  className="tidsberegner-10"
                  value={m1}
                  onChange={(e) => setM1(e.target.value)}
                />
              </div>
              <div className="tidsberegner-8">
                <label htmlFor="tid-s1" className="tidsberegner-9">Sekunder</label>
                <input
                  id="tid-s1"
                  type="number"
                  min="0"
                  step="1"
                  className="tidsberegner-10"
                  value={s1}
                  onChange={(e) => setS1(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="tidsberegner-5">
            <span className="tidsberegner-6">Andet tidsrum</span>
            <div className="tidsberegner-7">
              <div className="tidsberegner-8">
                <label htmlFor="tid-h2" className="tidsberegner-9">Timer</label>
                <input
                  id="tid-h2"
                  type="number"
                  min="0"
                  step="1"
                  className="tidsberegner-10"
                  value={h2}
                  onChange={(e) => setH2(e.target.value)}
                />
              </div>
              <div className="tidsberegner-8">
                <label htmlFor="tid-m2" className="tidsberegner-9">Minutter</label>
                <input
                  id="tid-m2"
                  type="number"
                  min="0"
                  step="1"
                  className="tidsberegner-10"
                  value={m2}
                  onChange={(e) => setM2(e.target.value)}
                />
              </div>
              <div className="tidsberegner-8">
                <label htmlFor="tid-s2" className="tidsberegner-9">Sekunder</label>
                <input
                  id="tid-s2"
                  type="number"
                  min="0"
                  step="1"
                  className="tidsberegner-10"
                  value={s2}
                  onChange={(e) => setS2(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="tidsberegner-12" role="group" aria-label="Vælg plus eller minus for tid">
          <button
            type="button"
            className="tidsberegner-11"
            aria-pressed={mode === "add"}
            onClick={() => setMode("add")}
          >
            Læg tid sammen (+)
          </button>
          <button
            type="button"
            className="tidsberegner-11"
            aria-pressed={mode === "subtract"}
            onClick={() => setMode("subtract")}
          >
            Træk tid fra (-)
          </button>
        </div>

        {!result.valid ? (
          <div role="alert" className="tidsberegner-13">
            {result.error}
          </div>
        ) : (
          <div className="tidsberegner-14" aria-live="polite">
            <div className="tidsberegner-15">
              <span className="tidsberegner-9">Samlet resultat</span>
              <div className="tidsberegner-6" style={{ marginBottom: 0 }}>
                {result.formattedResult} ({result.totalHoursDecimal} timer)
              </div>
            </div>

            <div className="tidsberegner-15">
              <span className="tidsberegner-9">Samlede minutter (ca.)</span>
              <div className="tidsberegner-6" style={{ marginBottom: 0 }}>
                {result.totalMinutesAll} minutter
              </div>
            </div>

            <div className="tidsberegner-15">
              <span className="tidsberegner-9">Samlede sekunder</span>
              <div className="tidsberegner-6" style={{ marginBottom: 0 }}>
                {result.totalSecondsAll} sekunder
              </div>
            </div>

            <div className="tidsberegner-15">
              <span className="tidsberegner-9">Tidsforskel mellem de to tidsrum</span>
              <div className="tidsberegner-6" style={{ marginBottom: 0 }}>
                {result.formattedDiff}
              </div>
            </div>
          </div>
        )}
      </section>

      <p className="tidsberegner-16">
        Denne <strong>tidsberegner</strong>, <strong>tid beregner</strong> og <strong>tidskalkulator</strong> gør det nemt at lægge timer, minutter og sekunder sammen eller trække tid fra med automatisk opdatering.
      </p>
      <p className="tidsberegner-16">
        Du behøver ikke at trykke på nogen beregn-knap – så snart du indtaster eller ændrer dine tal, viser værktøjet samlede timer, samlede minutter, samlede sekunder og tidsforskellen.
      </p>
      <p className="tidsberegner-16">
        Hvis et felt mangler eller indeholder et ugyldigt tal, får du straks en tydelig advarsel, så du nemt kan fuldføre din indtastning.
      </p>

      <div className="tidsberegner-19">
        <svg
          width="100%"
          height="130"
          viewBox="0 0 640 130"
          role="img"
          aria-label="Illustration af tidsberegning med timer, minutter og sekunder"
        >
          <rect x="10" y="20" width="180" height="86" rx="8" fill="#ffffff" stroke="#c8102e" strokeWidth="2" />
          <text x="100" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Timer, Min &amp; Sek
          </text>
          <text x="100" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            To tidsrum indtastes
          </text>

          <line x1="196" y1="63" x2="234" y2="63" stroke="#c8102e" strokeWidth="2.5" />
          <polygon points="234,58 244,63 234,68" fill="#c8102e" />

          <rect x="250" y="20" width="180" height="86" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="2" />
          <text x="340" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Plus eller Minus
          </text>
          <text x="340" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            60-tals omregning
          </text>

          <line x1="436" y1="63" x2="474" y2="63" stroke="#c8102e" strokeWidth="2.5" />
          <polygon points="474,58 484,63 474,68" fill="#c8102e" />

          <rect x="490" y="20" width="140" height="86" rx="8" fill="#fef2f2" stroke="#c8102e" strokeWidth="2" />
          <text x="560" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Fuld Oversigt
          </text>
          <text x="560" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            Total &amp; tidsforskel
          </text>
        </svg>
      </div>

      <h2 className="tidsberegner-18">Sådan fungerer en tidsberegner i praksis</h2>
      <p className="tidsberegner-16">
        En tidsberegner omsætter automatisk sekunder til minutter og minutter til timer, så du får et præcist og overskueligt resultat.
      </p>
      <p className="tidsberegner-16">
        Vælg blot at lægge tid sammen eller trække tid fra, og se resultatet opdatere sig løbende i realtid.
      </p>

      <h2 className="tidsberegner-18">Fordele ved denne tid beregner</h2>
      <p className="tidsberegner-16">
        Med denne tid beregner ser du både samlede timer, samlede minutter og samlede sekunder uden manuel omregning.
      </p>
      <p className="tidsberegner-16">
        Værktøjet advarer tydeligt ved manglende input, så du undgår ufuldstændige eller misvisende tal.
      </p>

      <h2 className="tidsberegner-18">Typiske situationer med en tidskalkulator</h2>
      <p className="tidsberegner-16">
        En tidskalkulator er ideel til at beregne samlet arbejdstid, træningsvarighed, studietimer eller spilletid på tværs af flere sessioner.
      </p>
      <p className="tidsberegner-16">
        Du kan også hurtigt aflæse tidsforskellen mellem to tidsrum til planlægning og opfølgning.
      </p>

      <h2 className="tidsberegner-18">Hurtig adgang og nøjagtige tidsresultater</h2>
      <p className="tidsberegner-16">
        Hele beregningen foregår direkte i din browser med høj læsbarhed og tydelig kontrast på alle skærmstørrelser.
      </p>
      <p className="tidsberegner-16">
        Det giver dig et pålideligt og hurtigt overblik hver gang du arbejder med tid.
      </p>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Disse beregnere og værktøjer kan også være nyttige:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/da/datoberegner">
                Datoberegner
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

      <section className="tidsberegner-20" aria-label="Ofte stillede spørgsmål">
        {tidsberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={faq.question} className="tidsberegner-21">
              <h3 className="tidsberegner-23">
                <button
                  type="button"
                  className="tidsberegner-17"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="tidsberegner-22">{faq.answer}</div>}
            </div>
          );
        })}
      </section>
    </article>
  );
}
