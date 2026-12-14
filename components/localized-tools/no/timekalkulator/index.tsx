 "use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { tidskalkulatorFaqs } from "./faq";

type Mode = "diff" | "math";
type Op = "add" | "sub";

interface HmsInput {
  h: string;
  m: string;
  s: string;
}

function parseHms(
  val: HmsInput,
  maxHours: number,
  label: string
): { seconds: number | null; error: string | null } {
  const hTrim = val.h.trim();
  const mTrim = val.m.trim();
  const sTrim = val.s.trim();

  if (hTrim === "" || mTrim === "" || sTrim === "") {
    return {
      seconds: null,
      error: `${label}: Fyll ut både timer, minutter og sekunder for å beregne automatisk.`,
    };
  }
  if (!/^\d+$/.test(hTrim) || !/^\d+$/.test(mTrim) || !/^\d+$/.test(sTrim)) {
    return {
      seconds: null,
      error: `${label}: Bruk kun hele, positive tall i timer, minutter og sekunder.`,
    };
  }

  const h = Number(hTrim);
  const m = Number(mTrim);
  const s = Number(sTrim);

  if (h > maxHours) {
    return {
      seconds: null,
      error: `${label}: Timer i 24-timersformat må være mellom 0 og ${maxHours}.`,
    };
  }
  if (m > 59 || s > 59) {
    return {
      seconds: null,
      error: `${label}: Minutter og sekunder må være mellom 0 og 59.`,
    };
  }

  return { seconds: h * 3600 + m * 60 + s, error: null };
}

function formatHms(totalSec: number): {
  hours: number;
  minutes: number;
  seconds: number;
  formatted: string;
} {
  const safe = Math.max(0, Math.floor(totalSec));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    hours,
    minutes,
    seconds,
    formatted: `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
  };
}

export default function TidskalkulatorTool() {
  const [mode, setMode] = useState<Mode>("diff");
  const [op, setOp] = useState<Op>("add");
  const [startT, setStartT] = useState<HmsInput>({ h: "08", m: "30", s: "00" });
  const [endT, setEndT] = useState<HmsInput>({ h: "16", m: "45", s: "30" });
  const [deltaT, setDeltaT] = useState<HmsInput>({ h: "01", m: "20", s: "15" });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const calc = useMemo(() => {
    if (mode === "diff") {
      const p1 = parseHms(startT, 23, "Starttid (24t)");
      if (p1.error || p1.seconds === null) {
        return { error: p1.error, data: null };
      }
      const p2 = parseHms(endT, 23, "Sluttid (24t)");
      if (p2.error || p2.seconds === null) {
        return { error: p2.error, data: null };
      }

      let diffSec = p2.seconds - p1.seconds;
      let nextDay = false;
      if (diffSec < 0) {
        diffSec += 24 * 3600;
        nextDay = true;
      }

      const hms = formatHms(diffSec);
      return {
        error: null,
        data: {
          mode: "diff" as const,
          ...hms,
          totalSeconds: diffSec,
          nextDay,
        },
      };
    }

    const base = parseHms(startT, 23, "Starttidspunkt (24t)");
    if (base.error || base.seconds === null) {
      return { error: base.error, data: null };
    }
    const delta = parseHms(deltaT, 999, "Tidsendring");
    if (delta.error || delta.seconds === null) {
      return { error: delta.error, data: null };
    }

    const rawSec =
      op === "add" ? base.seconds + delta.seconds : base.seconds - delta.seconds;
    const hms = formatHms(rawSec);
    const wrappedDays = Math.floor(rawSec / (24 * 3600));

    return {
      error: null,
      data: {
        mode: "math" as const,
        ...hms,
        totalSeconds: Math.max(0, rawSec),
        wrappedDays,
      },
    };
  }, [mode, op, startT, endT, deltaT]);

  return (
    <article className="timekalkulator-1">
      <h1 className="timekalkulator-2">
        Tidskalkulator – Beregn timer, minutter og sekunder i 24-timersformat
      </h1>

      <section
        className="timekalkulator-3"
        aria-label="Automatisk tidskalkulator"
      >
        <div className="timekalkulator-4" role="group" aria-label="Velg tidsmodus">
          <button
            type="button"
            className={`timekalkulator-5 ${mode === "diff" ? "timekalkulator-6" : ""}`}
            aria-pressed={mode === "diff"}
            onClick={() => setMode("diff")}
          >
            Differanse mellom to tider
          </button>
          <button
            type="button"
            className={`timekalkulator-5 ${mode === "math" ? "timekalkulator-6" : ""}`}
            aria-pressed={mode === "math"}
            onClick={() => setMode("math")}
          >
            Legg til eller trekk fra tid
          </button>
        </div>

        <div className="timekalkulator-7">
          <div>
            <span className="timekalkulator-9">
              {mode === "diff" ? "Starttid (24t: HH:MM:SS)" : "Utgangspunkt (24t: HH:MM:SS)"}
            </span>
            <div className="timekalkulator-10">
              <label className="timekalkulator-11">
                Timer
                <input
                  type="number"
                  min={0}
                  max={23}
                  className="timekalkulator-8"
                  value={startT.h}
                  onChange={(e) => setStartT({ ...startT, h: e.target.value })}
                />
              </label>
              <label className="timekalkulator-11">
                Min
                <input
                  type="number"
                  min={0}
                  max={59}
                  className="timekalkulator-8"
                  value={startT.m}
                  onChange={(e) => setStartT({ ...startT, m: e.target.value })}
                />
              </label>
              <label className="timekalkulator-11">
                Sek
                <input
                  type="number"
                  min={0}
                  max={59}
                  className="timekalkulator-8"
                  value={startT.s}
                  onChange={(e) => setStartT({ ...startT, s: e.target.value })}
                />
              </label>
            </div>
          </div>

          {mode === "diff" ? (
            <div>
              <span className="timekalkulator-9">Sluttid (24t: HH:MM:SS)</span>
              <div className="timekalkulator-10">
                <label className="timekalkulator-11">
                  Timer
                  <input
                    type="number"
                    min={0}
                    max={23}
                    className="timekalkulator-8"
                    value={endT.h}
                    onChange={(e) => setEndT({ ...endT, h: e.target.value })}
                  />
                </label>
                <label className="timekalkulator-11">
                  Min
                  <input
                    type="number"
                    min={0}
                    max={59}
                    className="timekalkulator-8"
                    value={endT.m}
                    onChange={(e) => setEndT({ ...endT, m: e.target.value })}
                  />
                </label>
                <label className="timekalkulator-11">
                  Sek
                  <input
                    type="number"
                    min={0}
                    max={59}
                    className="timekalkulator-8"
                    value={endT.s}
                    onChange={(e) => setEndT({ ...endT, s: e.target.value })}
                  />
                </label>
              </div>
            </div>
          ) : (
            <div>
              <span className="timekalkulator-9">Endring (HH:MM:SS)</span>
              <div className="timekalkulator-10">
                <label className="timekalkulator-11">
                  Operasjon
                  <select
                    className="timekalkulator-8"
                    style={{ width: "92px" }}
                    value={op}
                    onChange={(e) => setOp(e.target.value as Op)}
                  >
                    <option value="add">Legg til (+)</option>
                    <option value="sub">Trekk fra (-)</option>
                  </select>
                </label>
                <label className="timekalkulator-11">
                  Timer
                  <input
                    type="number"
                    min={0}
                    max={999}
                    className="timekalkulator-8"
                    value={deltaT.h}
                    onChange={(e) => setDeltaT({ ...deltaT, h: e.target.value })}
                  />
                </label>
                <label className="timekalkulator-11">
                  Min
                  <input
                    type="number"
                    min={0}
                    max={59}
                    className="timekalkulator-8"
                    value={deltaT.m}
                    onChange={(e) => setDeltaT({ ...deltaT, m: e.target.value })}
                  />
                </label>
                <label className="timekalkulator-11">
                  Sek
                  <input
                    type="number"
                    min={0}
                    max={59}
                    className="timekalkulator-8"
                    value={deltaT.s}
                    onChange={(e) => setDeltaT({ ...deltaT, s: e.target.value })}
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {calc.error ? (
          <div role="alert" className="timekalkulator-12">
            {calc.error}
          </div>
        ) : (
          calc.data && (
            <div className="timekalkulator-13" aria-live="polite">
              <div className="timekalkulator-14">
                <div className="timekalkulator-9">Samlet tid (TT:MM:SS)</div>
                <strong>{calc.data.formatted}</strong>
              </div>
              <div className="timekalkulator-14">
                <div className="timekalkulator-9">Timer, minutter og sekunder</div>
                <strong>
                  {calc.data.hours} t, {calc.data.minutes} m, {calc.data.seconds} s
                </strong>
              </div>
              <div className="timekalkulator-14">
                <div className="timekalkulator-9">Totalt antall sekunder</div>
                <strong>{calc.data.totalSeconds.toLocaleString("nb-NO")} sek</strong>
              </div>
              <div className="timekalkulator-14">
                <div className="timekalkulator-9">Døgnstatus</div>
                <strong>
                  {calc.data.mode === "diff"
                    ? calc.data.nextDay
                      ? "Går over til neste dag"
                      : "Samme døgn"
                    : `Dager over 24t: ${calc.data.wrappedDays}`}
                </strong>
              </div>
            </div>
          )
        )}
      </section>

      <p className="timekalkulator-17">
        Denne <strong>tidskalkulator</strong>-en og <strong>timekalkulator</strong>-løsningen lar
        deg regne ut tidsforskjeller samt legge til og trekke fra timer, minutter og sekunder i
        24-timersformat helt automatisk. Enten du leter etter en rask <strong>time kalkulator</strong>{" "}
        eller en presis <strong>timeteller</strong> for arbeidsoppgaver, oppdateres svaret i
        sanntid uten at du trenger å trykke på noen knapp.
      </p>
      <p className="timekalkulator-17">
        Når minutter eller sekunder passerer 59, overføres overskytende tid automatisk til neste
        enhet. Hvis et felt står tomt eller har et ugyldig tall, vises en tydelig varselmelding som
        hjelper deg å fullføre inputet korrekt.
      </p>

      <figure className="timekalkulator-20">
        <svg
          width="100%"
          height="110"
          viewBox="0 0 640 110"
          role="img"
          aria-label="Tidskalkulator for timer, minutter og sekunder i 24-timersformat"
        >
          <rect x="10" y="15" width="180" height="80" rx="10" fill="#0f2942" />
          <text x="100" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            24t Input (HH:MM:SS)
          </text>
          <text x="100" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="12">
            Differanse eller + / -
          </text>
          <line x1="195" y1="55" x2="230" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="235" y="15" width="170" height="80" rx="10" fill="#f8fafc" stroke="#0f2942" strokeWidth="2" />
          <text x="320" y="50" textAnchor="middle" fill="#0f2942" fontSize="14" fontWeight="700">
            Base-60 Kontroll
          </text>
          <text x="320" y="72" textAnchor="middle" fill="#334155" fontSize="12">
            60s = 1m, 60m = 1t
          </text>
          <line x1="410" y1="55" x2="445" y2="55" stroke="#ba0c2f" strokeWidth="3" />
          <rect x="450" y="15" width="180" height="80" rx="10" fill="#ba0c2f" />
          <text x="540" y="50" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
            Total Tid &amp; Sekunder
          </text>
          <text x="540" y="72" textAnchor="middle" fill="#fff5f5" fontSize="12">
            Automatisk visning
          </text>
        </svg>
        <figcaption className="timekalkulator-9">
          Automatisk tidsberegning med støtte for sekunder og 24-timersformat.
        </figcaption>
      </figure>

      <h2 className="timekalkulator-18">Slik bruker du tidskalkulator og timekalkulator</h2>
      <p className="timekalkulator-17">
        Velg først om du vil måle forskjellen mellom to tidspunkt eller legge til og trekke fra en
        tidsperiode. Skriv inn timer, minutter og sekunder i feltene over.
      </p>
      <p className="timekalkulator-17">
        Beregningen kjører automatisk straks input er gyldig, og viser en varselmelding dersom et
        felt mangler eller overstiger gyldig verdi.
      </p>

      <h2 className="timekalkulator-18">Fordeler med time kalkulator og timeteller med sekunder</h2>
      <p className="timekalkulator-17">
        Med støtte for sekunder i tillegg til timer og minutter får du høy nøyaktighet ved
        timeregnskap, intervaller og tekniske målinger. Denne time kalkulator-løsningen fungerer
        også som en rask timeteller i nettleseren.
      </p>
      <p className="timekalkulator-17">
        24-timersformatet fjerner tvetydighet i hverdagen og gjør det enkelt å lese av både korte
        og lengre tidsrom.
      </p>

      <h2 className="timekalkulator-18">Beregning over midnatt og flere døgn</h2>
      <p className="timekalkulator-17">
        Når sluttidspunktet ligger tidligere på dagen enn starttidspunktet, beregner vår
        tidskalkulator automatisk tidsrommet over til neste dag. Du slipper manuell mellomregning.
      </p>
      <p className="timekalkulator-17">
        Ved tillegg eller fratrekk av lengre tidsrom vises både normalisert tid og totalt antall
        sekunder tydelig.
      </p>

      <h2 className="timekalkulator-18">Tilgjengelighet, fart og presis inputkontroll</h2>
      <p className="timekalkulator-17">
        Verktøyet er bygget med ren CSS, tydelig kontrast og rask respons for en sømløs
        opplevelse på både mobil og PC.
      </p>
      <p className="timekalkulator-17">
        Streng validering hindrer feilberegninger når verdier mangler eller er satt utenfor
        0–59 for minutter og sekunder.
      </p>

      <div className="maintenance-1">
        <p>Disse kalkulatorene og verktøyene kan også være nyttige:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/no/datokalkulator">Datokalkulator</a>
              <a href="/no/ukenummer-kalkulator">Ukenummer Kalkulator</a>
              <a href="/no/kalender-med-ukenummer">Kalender med Ukenummer</a>
            `),
          }}
        />
      </div>

      <section aria-label="Ofte stilte spørsmål om tidskalkulator">
        <h2 className="timekalkulator-18">Ofte stilte spørsmål (FAQ)</h2>
        {tidskalkulatorFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="timekalkulator-16">
              <h3>
                <button
                  type="button"
                  className="timekalkulator-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="timekalkulator-19">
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
