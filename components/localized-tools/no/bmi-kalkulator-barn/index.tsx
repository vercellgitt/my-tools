"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noBmiKalkulatorBarnFaqs } from "./faq";
import "./style.css";

// Forenklet IOTF / Iso-KMI referansetabell (norske retningslinjer for barn 2-18 år)
type RefPoint = { age: number; boyUnder: number; boy25: number; boy30: number; girlUnder: number; girl25: number; girl30: number };

const ISO_REF: RefPoint[] = [
  { age: 2, boyUnder: 14.4, boy25: 18.4, boy30: 20.1, girlUnder: 14.1, girl25: 18.0, girl30: 19.8 },
  { age: 4, boyUnder: 14.0, boy25: 17.6, boy30: 19.3, girlUnder: 13.7, girl25: 17.3, girl30: 19.1 },
  { age: 6, boyUnder: 13.8, boy25: 17.6, boy30: 19.8, girlUnder: 13.6, girl25: 17.3, girl30: 19.7 },
  { age: 8, boyUnder: 14.0, boy25: 18.4, boy30: 21.6, girlUnder: 13.9, girl25: 18.3, girl30: 21.6 },
  { age: 10, boyUnder: 14.4, boy25: 19.8, boy30: 24.0, girlUnder: 14.4, girl25: 19.9, girl30: 24.1 },
  { age: 12, boyUnder: 15.1, boy25: 21.2, boy30: 26.0, girlUnder: 15.4, girl25: 21.7, girl30: 26.7 },
  { age: 14, boyUnder: 16.0, boy25: 22.6, boy30: 27.6, girlUnder: 16.5, girl25: 23.3, girl30: 28.6 },
  { age: 16, boyUnder: 17.1, boy25: 23.9, boy30: 28.9, girlUnder: 17.3, girl25: 24.4, girl30: 29.4 },
  { age: 18, boyUnder: 18.5, boy25: 25.0, boy30: 30.0, girlUnder: 18.5, girl25: 25.0, girl30: 30.0 },
];

function interpolate(ageYrs: number, sex: "gutt" | "jente") {
  const clamped = Math.max(2, Math.min(18, ageYrs));
  let low = ISO_REF[0];
  let high = ISO_REF[ISO_REF.length - 1];
  for (let i = 0; i < ISO_REF.length - 1; i++) {
    if (clamped >= ISO_REF[i].age && clamped <= ISO_REF[i + 1].age) {
      low = ISO_REF[i];
      high = ISO_REF[i + 1];
      break;
    }
  }
  const t = high.age === low.age ? 0 : (clamped - low.age) / (high.age - low.age);
  if (sex === "gutt") {
    return {
      under: low.boyUnder + t * (high.boyUnder - low.boyUnder),
      over: low.boy25 + t * (high.boy25 - low.boy25),
      obese: low.boy30 + t * (high.boy30 - low.boy30),
    };
  }
  return {
    under: low.girlUnder + t * (high.girlUnder - low.girlUnder),
    over: low.girl25 + t * (high.girl25 - low.girl25),
    obese: low.girl30 + t * (high.girl30 - low.girl30),
  };
}

export default function BmiKalkulatorBarn() {
  const [years, setYears] = useState<string>("");
  const [months, setMonths] = useState<string>("");
  const [sex, setSex] = useState<"jente" | "gutt">("jente");
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const yVal = parseFloat(years.replace(",", "."));
  const mVal = months.trim() === "" ? 0 : parseFloat(months.replace(",", "."));
  const hVal = parseFloat(height.replace(",", "."));
  const wVal = parseFloat(weight.replace(",", "."));

  const yearsValid = years.trim() !== "" && !Number.isNaN(yVal) && yVal >= 2 && yVal <= 18;
  const monthsValid = months.trim() === "" || (!Number.isNaN(mVal) && mVal >= 0 && mVal <= 11);
  const heightValid = height.trim() !== "" && !Number.isNaN(hVal) && hVal > 0;
  const weightValid = weight.trim() !== "" && !Number.isNaN(wVal) && wVal > 0;
  const hasResult = yearsValid && monthsValid && heightValid && weightValid;

  const totalAge = hasResult ? yVal + mVal / 12 : 0;
  const heightM = heightValid ? hVal / 100 : 0;
  const bmi = hasResult ? wVal / (heightM * heightM) : 0;

  const ref = hasResult ? interpolate(totalAge, sex) : { under: 14, over: 18, obese: 21 };

  const getStatus = () => {
    if (bmi < ref.under) return { label: "Undervekt (Iso-KMI)", iso: "Under Iso-KMI 18,5", color: "#3b82f6", pct: "5.–15. percentil (estimat)" };
    if (bmi < ref.over) return { label: "Normalvekt (Iso-KMI)", iso: "Iso-KMI 18,5–24,9", color: "#10b981", pct: "25.–80. percentil (estimat)" };
    if (bmi < ref.obese) return { label: "Overvekt (Iso-KMI)", iso: "Iso-KMI 25–29,9", color: "#f59e0b", pct: "85.–95. percentil (estimat)" };
    return { label: "Fedme (Iso-KMI)", iso: "Iso-KMI 30+", color: "#ba0c2f", pct: "Over 95. percentil (estimat)" };
  };

  const status = getStatus();
  const scalePos = hasResult
    ? Math.min(98, Math.max(2, ((bmi - (ref.under - 2)) / (ref.obese + 4 - (ref.under - 2))) * 100))
    : 0;

  const handleReset = () => {
    setYears("");
    setMonths("");
    setHeight("");
    setWeight("");
  };

  const chartX = (age: number) => 40 + ((age - 2) / 16) * 560;
  const chartY = (val: number) => 170 - ((val - 12) / 20) * 140;

  const pathFor = (key: "under" | "over" | "obese") =>
    ISO_REF.map((pt, i) => {
      const v =
        sex === "gutt"
          ? key === "under"
            ? pt.boyUnder
            : key === "over"
            ? pt.boy25
            : pt.boy30
          : key === "under"
          ? pt.girlUnder
          : key === "over"
          ? pt.girl25
          : pt.girl30;
      return `${i === 0 ? "M" : "L"} ${chartX(pt.age)} ${chartY(v)}`;
    }).join(" ");

  return (
    <main className="bmi-kalkulator-barn-1">
      <h1 className="bmi-kalkulator-barn-2">
        BMI kalkulator barn – Iso-KMI og vekstkurve for barn
      </h1>

      <section className="bmi-kalkulator-barn-3" aria-label="BMI kalkulator barn">
        <div className="bmi-kalkulator-barn-9" role="group" aria-label="Velg kjønn">
          <button
            type="button"
            className={`bmi-kalkulator-barn-10 ${sex === "jente" ? "bmi-kalkulator-barn-10-active" : ""}`}
            onClick={() => setSex("jente")}
            aria-pressed={sex === "jente"}
          >
            Jente
          </button>
          <button
            type="button"
            className={`bmi-kalkulator-barn-10 ${sex === "gutt" ? "bmi-kalkulator-barn-10-active" : ""}`}
            onClick={() => setSex("gutt")}
            aria-pressed={sex === "gutt"}
          >
            Gutt
          </button>
        </div>

        <div className="bmi-kalkulator-barn-4">
          <div className="bmi-kalkulator-barn-5">
            <label htmlFor="barn-years" className="bmi-kalkulator-barn-6">
              Alder (år, 2–18)
            </label>
            <input
              id="barn-years"
              type="number"
              inputMode="numeric"
              className="bmi-kalkulator-barn-7"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="F.eks. 8"
              aria-invalid={!yearsValid}
            />
            {!yearsValid && (
              <p className="bmi-kalkulator-barn-8" role="alert">
                Vennligst fyll ut gyldig alder (2–18 år).
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-barn-5">
            <label htmlFor="barn-months" className="bmi-kalkulator-barn-6">
              Måneder (0–11, valgfri)
            </label>
            <input
              id="barn-months"
              type="number"
              inputMode="numeric"
              className="bmi-kalkulator-barn-7"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
              placeholder="F.eks. 6"
              aria-invalid={!monthsValid}
            />
            {!monthsValid && (
              <p className="bmi-kalkulator-barn-8" role="alert">
                Vennligst fyll ut måneder mellom 0 og 11.
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-barn-5">
            <label htmlFor="barn-height" className="bmi-kalkulator-barn-6">
              Høyde (cm)
            </label>
            <input
              id="barn-height"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-barn-7"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="F.eks. 128"
              aria-invalid={!heightValid}
            />
            {!heightValid && (
              <p className="bmi-kalkulator-barn-8" role="alert">
                Vennligst fyll ut gyldig høyde.
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-barn-5">
            <label htmlFor="barn-weight" className="bmi-kalkulator-barn-6">
              Vekt (kg)
            </label>
            <input
              id="barn-weight"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-barn-7"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="F.eks. 26.5"
              aria-invalid={!weightValid}
            />
            {!weightValid && (
              <p className="bmi-kalkulator-barn-8" role="alert">
                Vennligst fyll ut gyldig vekt.
              </p>
            )}
          </div>
        </div>

        {hasResult && (
          <div className="bmi-kalkulator-barn-11" aria-live="polite">
            <div className="bmi-kalkulator-barn-12">
              <div className="bmi-kalkulator-barn-13">
                <p className="bmi-kalkulator-barn-14">Barnets BMI</p>
                <p className="bmi-kalkulator-barn-15">{bmi.toFixed(1)}</p>
              </div>
              <div className="bmi-kalkulator-barn-13">
                <p className="bmi-kalkulator-barn-14">Iso-KMI klassifisering</p>
                <p className="bmi-kalkulator-barn-15" style={{ color: status.color }}>
                  {status.label}
                </p>
              </div>
              <div className="bmi-kalkulator-barn-13">
                <p className="bmi-kalkulator-barn-14">Iso-KMI område</p>
                <p className="bmi-kalkulator-barn-15">{status.iso}</p>
              </div>
              <div className="bmi-kalkulator-barn-13">
                <p className="bmi-kalkulator-barn-14">Percentil (estimat)</p>
                <p className="bmi-kalkulator-barn-15" style={{ fontSize: "1.05rem" }}>
                  {status.pct}
                </p>
              </div>
            </div>

            <div className="bmi-kalkulator-barn-16" aria-label="Iso-KMI skala">
              <div className="bmi-kalkulator-barn-17" style={{ left: `${scalePos}%` }} />
            </div>
            <div className="bmi-kalkulator-barn-18">
              <span>Undervekt</span>
              <span>Normalvekt</span>
              <span>Iso-KMI 25+</span>
              <span>Iso-KMI 30+</span>
            </div>

            <div className="bmi-kalkulator-barn-22">
              <svg viewBox="0 0 640 200" width="100%" role="img" aria-label="Interaktiv Iso-KMI vekstkurve">
                <line x1="40" y1="170" x2="600" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
                <line x1="40" y1="20" x2="40" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
                <path d={pathFor("under")} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                <path d={pathFor("over")} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                <path d={pathFor("obese")} fill="none" stroke="#ba0c2f" strokeWidth="2.5" />
                <circle
                  cx={chartX(Math.max(2, Math.min(18, totalAge)))}
                  cy={Math.max(20, Math.min(170, chartY(bmi)))}
                  r="6"
                  fill="#00205b"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text x="40" y="190" fontSize="11" fill="#334155">2 år</text>
                <text x="320" y="190" textAnchor="middle" fontSize="11" fill="#334155">10 år</text>
                <text x="600" y="190" textAnchor="end" fontSize="11" fill="#334155">18 år</text>
              </svg>
            </div>

            <div className="bmi-kalkulator-barn-28">
              <strong>Grenseverdier for {sex === "jente" ? "jente" : "gutt"} ({totalAge.toFixed(1)} år):</strong> 
              Normalvekt mellom <strong>{ref.under.toFixed(1)}</strong> og <strong>{ref.over.toFixed(1)}</strong> 
              BMI.
            </div>

            <button type="button" className="bmi-kalkulator-barn-20" onClick={handleReset}>
              Nullstill kalkulator
            </button>
          </div>
        )}
      </section>

      <article className="bmi-kalkulator-barn-21">
        <p>
          Vår <strong>BMI kalkulator barn</strong> (også kjent som <strong>bmi barn kalkulator</strong>) er laget for
          foreldre og foresatte som ønsker å følge barnets vekst med norske <strong>Iso-KMI</strong>-referanser.
          Velg kjønn og fyll inn alder, høyde og vekt for å se resultatet og vekstkurven umiddelbart.
        </p>
        <p>
          Barn mellom 2 og 18 år vokser i ulikt tempo, og derfor brukes alders- og kjønnsspesifikke grenser fremfor
          vanlige voksentall.
        </p>

        <h2>Hvordan bruke BMI kalkulator barn med Iso-KMI</h2>
        <p>
          Velg først jente eller gutt, oppgi alder i år og eventuelt måneder, og legg inn høyde og vekt. Kalkulatoren
          beregner automatisk både barnets BMI og plasseringen på Iso-KMI-kurven.
        </p>
        <p>
          Det er ingen beregningsknapp – alt oppdateres i sanntid med tydelige røde advarsler hvis et felt mangler.
        </p>

        <h2>Hvorfor bruker Norge Iso-KMI for barn og ungdom?</h2>
        <p>
          Iso-KMI er basert på internasjonale IOTF-referanser tilpasset norske helsestasjoner og skolehelsetjenesten.
          Målet er å gjøre det enklere å oppdage både undervekt og overvekt tidlig.
        </p>
        <p>
          Et enkelt tall er likevel aldri nok alene; det viktigste er barnets egen vekstkurve over tid.
        </p>

        <h2>Slik tolker du percentil og vekstkurve</h2>
        <p>
          Den interaktive kurven viser hvordan barnets BMI ligger i forhold til Iso-KMI-grensene for alderen. Den blå
          linjen markerer nedre grense for normalvekt, den gule markerer Iso-KMI 25, og den røde markerer Iso-KMI 30.
        </p>
        <p>
          Ta kontakt med helsesykepleier eller fastlege hvis du er usikker på barnets vekstutvikling.
        </p>

        <h2>Eksempel på beregning med bmi barn kalkulator</h2>
        <p>
          En jente på 8 år og 6 måneder som er 128 cm høy og veier 26,5 kg får en BMI på 16,2, som ligger trygt i
          normalområdet for alderen.
        </p>
        <p>
          Den svarte prikken på grafen viser nøyaktig hvor barnet plasserer seg mellom linjene.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Disse kalkulatorene og verktøyene kan også være nyttige:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/no/bmi-kalkulator">
          BMI kalkulator
        </a>
        <a href="/no/bmi-kalkulator-kvinne">
          BMI kalkulator kvinne
        </a>
        <a href="/no/bmi-kalkulator-mann">
          BMI kalkulator mann
        </a>
        <a href="/no/datokalkulator">
          Datokalkulator
        </a>
        <a href="/no/tidskalkulator">
          Tidskalkulator
        </a>
        <a href="/no/ukenummer-kalkulator">
          Ukenummer kalkulator
        </a>
        <a href="/no/kalender-med-ukenummer">
          Kalender med ukenummer
        </a>
        <a href="/no/lonnskalkulator">
          Lønnskalkulator
        </a>
        <a href="/no/timelonn-kalkulator">
          Timelønn kalkulator
        </a>
        <a href="/no/arslonn-kalkulator">
          Årslønn kalkulator
        </a>
        <a href="/no/manedslonn-kalkulator">
          Månedslønn kalkulator
        </a>
        <a href="/no/netto-lonn-kalkulator">
          Netto lønn kalkulator
        </a>
        <a href="/no/lonn-ved-permittering">
          Lønn ved permittering
        </a>
        <a href="/no/skattekalkulator-pensjon">
          Skattekalkulator pensjon
        </a>
        <a href="/no/finansforbundet-lonnskalkulator">
          Finansforbundet lønnskalkulator
        </a>
        <a href="/no/lonnskalkulator-ks">
          Lønnskalkulator KS
        </a>
        <a href="/no/lonnskalkulator-utdanningsforbundet">
          Lønnskalkulator Utdanningsforbundet
        </a>
        <a href="/no/nsf-lonnskalkulator">
          NSF lønnskalkulator
        </a>
        <a href="/no/tekna-lonnskalkulator">
          Tekna lønnskalkulator
        </a>
        <a href="/no/nito-lonnskalkulator">
          NITO lønnskalkulator
        </a>
            `),
          }}
        />
      </div>

      <section className="bmi-kalkulator-barn-23" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om BMI kalkulator barn</h2>
        {noBmiKalkulatorBarnFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="bmi-kalkulator-barn-24">
              <h3 className="bmi-kalkulator-barn-25">
                <button
                  type="button"
                  className="bmi-kalkulator-barn-26"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <p className="bmi-kalkulator-barn-27">{item.answer}</p>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
