"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { terminsberegnerFaqs } from "./faq";

type CalcMethod = "lmp" | "ultrasound";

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

export default function TerminsberegnerUgeForUgeTool() {
  const [method, setMethod] = useState<CalcMethod>("lmp");
  const [lmpDateStr, setLmpDateStr] = useState<string>("2026-06-01");
  const [cycleLengthStr, setCycleLengthStr] = useState<string>("28");
  const [dueDateStr, setDueDateStr] = useState<string>("2027-03-08");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const calculation = useMemo(() => {
    const now = new Date();
    const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const msPerDay = 86_400_000;
    const totalPregnancyDays = 280;

    let dueDate: Date;
    let conceptionStart: Date;

    if (method === "lmp") {
      const lmp = parseIsoDate(lmpDateStr);
      const cycle = Number(cycleLengthStr);

      if (!lmp) {
        return {
          valid: false,
          error: "Indtast venligst en gyldig dato for første dag i sidste menstruation.",
        };
      }
      if (
        cycleLengthStr.trim() === "" ||
        Number.isNaN(cycle) ||
        !Number.isInteger(cycle) ||
        cycle < 20 ||
        cycle > 45
      ) {
        return {
          valid: false,
          error: "Indtast venligst en gyldig cykluslængde mellem 20 og 45 dage (standard er 28).",
        };
      }

      const cycleAdjustment = cycle - 28;
      dueDate = new Date(lmp.getTime() + (totalPregnancyDays + cycleAdjustment) * msPerDay);
      conceptionStart = new Date(lmp.getTime() + cycleAdjustment * msPerDay);
    } else {
      const due = parseIsoDate(dueDateStr);
      if (!due) {
        return {
          valid: false,
          error: "Indtast venligst en gyldig terminsdato fra ultralyd.",
        };
      }
      dueDate = due;
      conceptionStart = new Date(due.getTime() - totalPregnancyDays * msPerDay);
    }

    const elapsedDaysRaw = Math.floor((todayUtc.getTime() - conceptionStart.getTime()) / msPerDay);
    const clampedElapsed = Math.max(0, Math.min(totalPregnancyDays, elapsedDaysRaw));
    const currentWeek = Math.min(40, Math.floor(clampedElapsed / 7) + 1);
    const currentDayInWeek = clampedElapsed % 7;

    const trimester =
      currentWeek <= 12 ? "1. trimester" : currentWeek <= 27 ? "2. trimester" : "3. trimester";

    const daysRemaining = Math.max(0, Math.ceil((dueDate.getTime() - todayUtc.getTime()) / msPerDay));
    const progressPercent = Math.max(0, Math.min(100, Math.round((clampedElapsed / totalPregnancyDays) * 100)));

    return {
      valid: true,
      dueDateFormatted: formatDanishDate(dueDate),
      weekAndDayText: `Uge ${currentWeek} + ${currentDayInWeek} dage`,
      trimester,
      daysRemaining,
      progressPercent,
    };
  }, [method, lmpDateStr, cycleLengthStr, dueDateStr]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <article className="terminsberegner-1">
      <h1 className="terminsberegner-2">
        Terminsberegner uge for uge – beregn terminsdato, uge og trimester automatisk
      </h1>

      <section className="terminsberegner-3" aria-label="Automatisk terminsberegner uge for uge">
        <div className="terminsberegner-4" role="group" aria-label="Vælg beregningsgrundlag">
          <button
            type="button"
            className="terminsberegner-5"
            aria-pressed={method === "lmp"}
            onClick={() => setMethod("lmp")}
          >
            Ud fra sidste menstruation
          </button>
          <button
            type="button"
            className="terminsberegner-5"
            aria-pressed={method === "ultrasound"}
            onClick={() => setMethod("ultrasound")}
          >
            Ud fra ultralyd (terminsdato)
          </button>
        </div>

        {method === "lmp" ? (
          <div className="terminsberegner-6">
            <div className="terminsberegner-7">
              <label htmlFor="term-lmp" className="terminsberegner-9">
                Første dag i sidste menstruation
              </label>
              <input
                id="term-lmp"
                type="date"
                className="terminsberegner-8"
                value={lmpDateStr}
                onChange={(e) => setLmpDateStr(e.target.value)}
              />
            </div>

            <div className="terminsberegner-7">
              <label htmlFor="term-cycle" className="terminsberegner-9">
                Menstruationscyklus i dage (valgfri, standard 28)
              </label>
              <input
                id="term-cycle"
                type="number"
                min="20"
                max="45"
                step="1"
                className="terminsberegner-8"
                value={cycleLengthStr}
                onChange={(e) => setCycleLengthStr(e.target.value)}
              />
            </div>
          </div>
        ) : (
          <div className="terminsberegner-6">
            <div className="terminsberegner-7">
              <label htmlFor="term-due" className="terminsberegner-9">
                Terminsdato ifølge ultralyd
              </label>
              <input
                id="term-due"
                type="date"
                className="terminsberegner-8"
                value={dueDateStr}
                onChange={(e) => setDueDateStr(e.target.value)}
              />
            </div>
          </div>
        )}

        {!calculation.valid ? (
          <div role="alert" className="terminsberegner-10">
            {calculation.error}
          </div>
        ) : (
          <>
            <div className="terminsberegner-11" aria-live="polite">
              <div className="terminsberegner-12">
                <span className="terminsberegner-9" style={{ display: "block", fontSize: "0.85rem", color: "#374151" }}>
                  Forventet terminsdato
                </span>
                <strong style={{ fontSize: "1.1rem" }}>{calculation.dueDateFormatted}</strong>
              </div>

              <div className="terminsberegner-12">
                <span className="terminsberegner-9" style={{ display: "block", fontSize: "0.85rem", color: "#374151" }}>
                  Aktuel graviditetsuge og dag
                </span>
                <strong style={{ fontSize: "1.1rem" }}>{calculation.weekAndDayText}</strong>
              </div>

              <div className="terminsberegner-12">
                <span className="terminsberegner-9" style={{ display: "block", fontSize: "0.85rem", color: "#374151" }}>
                  Trimester &amp; fremdrift
                </span>
                <strong style={{ fontSize: "1.1rem" }}>
                  {calculation.trimester} ({calculation.progressPercent}%)
                </strong>
              </div>

              <div className="terminsberegner-12">
                <span className="terminsberegner-9" style={{ display: "block", fontSize: "0.85rem", color: "#374151" }}>
                  Dage tilbage til termin
                </span>
                <strong style={{ fontSize: "1.1rem" }}>{calculation.daysRemaining} dage</strong>
              </div>
            </div>

            <div
              className="terminsberegner-14"
              role="progressbar"
              aria-valuenow={calculation.progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Ugevis fremdrift frem mod termin"
            >
              <div
                style={{
                  width: `${calculation.progressPercent}%`,
                  height: "100%",
                  backgroundColor: "#c8102e",
                }}
              />
            </div>
          </>
        )}
      </section>

      <p className="terminsberegner-13">
        Denne <strong>terminsberegner uge for uge</strong> giver dig et hurtigt og automatisk overblik over forventet terminsdato, nuværende graviditetsuge og dag, trimester, ugevis fremdrift samt dage tilbage til termin.
      </p>
      <p className="terminsberegner-13">
        Du kan vælge at beregne ud fra første dag i sidste menstruation med valgfri cykluslængde eller direkte ud fra en terminsdato fastsat ved ultralyd.
      </p>
      <p className="terminsberegner-13">
        Hvis en dato eller cykluslængde mangler eller er ugyldig, vises en tydelig advarsel, så du straks kan rette oplysningen.
      </p>

      <div className="terminsberegner-17">
        <svg
          width="100%"
          height="130"
          viewBox="0 0 640 130"
          role="img"
          aria-label="Illustration af terminsberegner uge for uge fra grundlag til trimester og terminsdato"
        >
          <rect x="10" y="20" width="180" height="86" rx="8" fill="#ffffff" stroke="#c8102e" strokeWidth="2" />
          <text x="100" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Dato eller Ultralyd
          </text>
          <text x="100" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            Valgfri cykluslængde
          </text>

          <line x1="196" y1="63" x2="234" y2="63" stroke="#c8102e" strokeWidth="2.5" />
          <polygon points="234,58 244,63 234,68" fill="#c8102e" />

          <rect x="250" y="20" width="180" height="86" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="2" />
          <text x="340" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Uge, Dag &amp; Trimester
          </text>
          <text x="340" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            Automatisk fremdrift
          </text>

          <line x1="436" y1="63" x2="474" y2="63" stroke="#c8102e" strokeWidth="2.5" />
          <polygon points="474,58 484,63 474,68" fill="#c8102e" />

          <rect x="490" y="20" width="140" height="86" rx="8" fill="#fef2f2" stroke="#c8102e" strokeWidth="2" />
          <text x="560" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Termin &amp; Dage
          </text>
          <text x="560" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            Nedtelling til termin
          </text>
        </svg>
      </div>

      <h2 className="terminsberegner-16">Sådan bruger du en terminsberegner uge for uge</h2>
      <p className="terminsberegner-13">
        Med en terminsberegner uge for uge kan du nemt følge graviditetens faser fra uge til uge og se, hvor mange dage der er tilbage til termin.
      </p>
      <p className="terminsberegner-13">
        Ændringer i dato eller cykluslængde opdaterer resultatet automatisk uden at du behøver at klikke på en beregn-knap.
      </p>

      <h2 className="terminsberegner-16">Sidste menstruation og cykluslængde forklaret</h2>
      <p className="terminsberegner-13">
        Ved beregning ud fra sidste menstruation tages der udgangspunkt i første dag i seneste blødning og en justerbar cykluslængde.
      </p>
      <p className="terminsberegner-13">
        Det giver en praktisk og overskuelig beregning, indtil en eventuel ultralydstermin er fastsat.
      </p>

      <h2 className="terminsberegner-16">Trimesteroversigt og ugevis fremdrift</h2>
      <p className="terminsberegner-13">
        Værktøjet viser tydeligt, om du er i 1., 2. eller 3. trimester, sammen med en fremdriftslinje i procent.
      </p>
      <p className="terminsberegner-13">
        Det gør det nemt at danne sig et hurtigt overblik over forløbets etaper.
      </p>

      <h2 className="terminsberegner-16">Vejledende estimat og faglig opfølgning</h2>
      <p className="terminsberegner-13">
        Husk, at en beregnet terminsdato altid er vejledende og bør følges op sammen med læge eller jordemoder.
      </p>
      <p className="terminsberegner-13">
        Værktøjet kører lokalt i din browser og giver hurtig, sikker adgang til oplysningerne.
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
              <a href="/da/tidsberegner">
                Tidsberegner
              </a>
              <a href="/da/kalorieberegner">
                Kalorieberegner
              </a>
            `),
          }}
        />
      </div>

      <section className="terminsberegner-18" aria-label="Ofte stillede spørgsmål">
        {terminsberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={faq.question} className="terminsberegner-19">
              <h3 className="terminsberegner-21">
                <button
                  type="button"
                  className="terminsberegner-15"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="terminsberegner-20">{faq.answer}</div>}
            </div>
          );
        })}
      </section>
    </article>
  );
}
