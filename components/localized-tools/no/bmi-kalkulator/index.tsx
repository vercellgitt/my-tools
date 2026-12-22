"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noBmiKalkulatorFaqs } from "./faq";
import "./style.css";

export default function BmiKalkulator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [targetBmi, setTargetBmi] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const hVal = parseFloat(height.replace(",", "."));
  const wVal = parseFloat(weight.replace(",", "."));
  const tVal = parseFloat(targetBmi.replace(",", "."));

  const heightValid = height.trim() !== "" && !Number.isNaN(hVal) && hVal > 0;
  const weightValid = weight.trim() !== "" && !Number.isNaN(wVal) && wVal > 0;
  const hasCoreResult = heightValid && weightValid;

  const heightMeters = heightValid
    ? unit === "metric"
      ? hVal / 100
      : hVal * 0.0254
    : 0;
  const weightKg = weightValid
    ? unit === "metric"
      ? wVal
      : wVal * 0.45359237
    : 0;

  const bmi = hasCoreResult ? weightKg / (heightMeters * heightMeters) : 0;

  const getCategory = (val: number) => {
    if (val < 18.5) return { label: "Undervekt", color: "#3b82f6" };
    if (val < 25) return { label: "Normalvekt", color: "#10b981" };
    if (val < 30) return { label: "Overvekt", color: "#f59e0b" };
    return { label: "Fedme", color: "#ba0c2f" };
  };

  const category = getCategory(bmi);
  const minHealthyKg = hasCoreResult ? 18.5 * heightMeters * heightMeters : 0;
  const maxHealthyKg = hasCoreResult ? 24.9 * heightMeters * heightMeters : 0;

  const diffToHealthy = hasCoreResult
    ? weightKg < minHealthyKg
      ? weightKg - minHealthyKg
      : weightKg > maxHealthyKg
      ? weightKg - maxHealthyKg
      : 0
    : 0;

  const targetValid = targetBmi.trim() !== "" && !Number.isNaN(tVal) && tVal > 0;
  const targetWeightKg = hasCoreResult && targetValid ? tVal * heightMeters * heightMeters : null;

  const scalePos = hasCoreResult ? Math.min(98, Math.max(2, ((bmi - 12) / 30) * 100)) : 0;

  const handleReset = () => {
    setHeight("");
    setWeight("");
    setTargetBmi("");
  };

  const formatUnitWeight = (kg: number) =>
    unit === "metric" ? `${kg.toFixed(1)} kg` : `${(kg / 0.45359237).toFixed(1)} lb`;

  return (
    <main className="bmi-kalkulator-1">
      <h1 className="bmi-kalkulator-2">
        BMI kalkulator – Gratis KMI og body mass indeks kalkulator
      </h1>

      <section className="bmi-kalkulator-3" aria-label="BMI kalkulator">
        <div className="bmi-kalkulator-9" role="group" aria-label="Velg måleenhet">
          <button
            type="button"
            className={`bmi-kalkulator-10 ${unit === "metric" ? "bmi-kalkulator-10-active" : ""}`}
            onClick={() => setUnit("metric")}
            aria-pressed={unit === "metric"}
          >
            Metrisk (cm / kg)
          </button>
          <button
            type="button"
            className={`bmi-kalkulator-10 ${unit === "imperial" ? "bmi-kalkulator-10-active" : ""}`}
            onClick={() => setUnit("imperial")}
            aria-pressed={unit === "imperial"}
          >
            Imperial (tommer / lb)
          </button>
        </div>

        <div className="bmi-kalkulator-4">
          <div className="bmi-kalkulator-5">
            <label htmlFor="bmi-height" className="bmi-kalkulator-6">
              Høyde ({unit === "metric" ? "cm" : "tommer"})
            </label>
            <input
              id="bmi-height"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-7"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === "metric" ? "F.eks. 175" : "F.eks. 69"}
              aria-invalid={!heightValid}
            />
            {!heightValid && (
              <p className="bmi-kalkulator-8" role="alert">
                Vennligst fyll ut gyldig høyde.
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-5">
            <label htmlFor="bmi-weight" className="bmi-kalkulator-6">
              Vekt ({unit === "metric" ? "kg" : "lb"})
            </label>
            <input
              id="bmi-weight"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-7"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unit === "metric" ? "F.eks. 72.5" : "F.eks. 160"}
              aria-invalid={!weightValid}
            />
            {!weightValid && (
              <p className="bmi-kalkulator-8" role="alert">
                Vennligst fyll ut gyldig vekt.
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-5">
            <label htmlFor="bmi-target" className="bmi-kalkulator-6">
              Ønsket mål-BMI (valgfri)
            </label>
            <input
              id="bmi-target"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-7"
              value={targetBmi}
              onChange={(e) => setTargetBmi(e.target.value)}
              placeholder="F.eks. 22"
            />
            <p className="bmi-kalkulator-8" aria-live="polite" />
          </div>
        </div>

        {hasCoreResult && (
          <div className="bmi-kalkulator-11" aria-live="polite">
            <div className="bmi-kalkulator-12">
              <div className="bmi-kalkulator-13">
                <p className="bmi-kalkulator-14">Din BMI / KMI</p>
                <p className="bmi-kalkulator-15">{bmi.toFixed(1)}</p>
              </div>
              <div className="bmi-kalkulator-13">
                <p className="bmi-kalkulator-14">BMI-kategori</p>
                <p className="bmi-kalkulator-15" style={{ color: category.color }}>
                  {category.label}
                </p>
              </div>
              <div className="bmi-kalkulator-13">
                <p className="bmi-kalkulator-14">Sunt vektområde</p>
                <p className="bmi-kalkulator-15">
                  {formatUnitWeight(minHealthyKg)} – {formatUnitWeight(maxHealthyKg)}
                </p>
              </div>
              <div className="bmi-kalkulator-13">
                <p className="bmi-kalkulator-14">Vektforskjell til normal</p>
                <p className="bmi-kalkulator-15">
                  {diffToHealthy === 0
                    ? "Innenfor normal"
                    : `${diffToHealthy > 0 ? "+" : ""}${formatUnitWeight(diffToHealthy)}`}
                </p>
              </div>
            </div>

            <div className="bmi-kalkulator-16" aria-label="Interaktiv BMI skala">
              <div className="bmi-kalkulator-17" style={{ left: `${scalePos}%` }} />
            </div>
            <div className="bmi-kalkulator-18">
              <span>Undervekt (&lt;18,5)</span>
              <span>Normal (18,5–24,9)</span>
              <span>Overvekt (25–29,9)</span>
              <span>Fedme (30+)</span>
            </div>

            {targetWeightKg !== null && (
              <div className="bmi-kalkulator-28">
                Ved mål-BMI <strong>{tVal.toFixed(1)}</strong> er målvekten din 
                <strong>{formatUnitWeight(targetWeightKg)}</strong> (forskjell: 
                <strong>
                  {targetWeightKg - weightKg > 0 ? "+" : ""}
                  {formatUnitWeight(targetWeightKg - weightKg)}
                </strong>
                ).
              </div>
            )}

            <div className="bmi-kalkulator-28">
              <strong>BMI-formel:</strong> {weightKg.toFixed(1)} kg ÷ ({heightMeters.toFixed(2)} m × 
              {heightMeters.toFixed(2)} m) = <strong>{bmi.toFixed(1)}</strong>
            </div>

            <button type="button" className="bmi-kalkulator-20" onClick={handleReset}>
              Nullstill kalkulator
            </button>
          </div>
        )}
      </section>

      <article className="bmi-kalkulator-21">
        <p>
          Med vår automatiske <strong>BMI kalkulator</strong> får du en lynrask og presis beregning av kroppsmasseindeks
          uten å trykke på noen knapp. Enten du leter etter en <strong>BMI index kalkulator</strong>, en 
          <strong>body mass indeks kalkulator</strong> eller en norsk <strong>KMI kalkulator</strong>, oppdateres
          resultatet og den fargekodede <strong>BMI skala</strong> umiddelbart når du skriver inn høyde og vekt.
        </p>
        <p>
          Verktøyet støtter både metriske og britiske måleenheter, desimaltall, sunt vektområde, vektforskjell til
          normalvekt og en egen mål-BMI kalkulator slik at du kan planlegge realistiske helsemål.
        </p>

        <figure className="bmi-kalkulator-22">
          <svg
            viewBox="0 0 640 120"
            width="100%"
            role="img"
            aria-label="Illustrasjon av BMI skala fra undervekt til fedme"
          >
            <rect x="20" y="36" width="120" height="28" rx="6" fill="#3b82f6" />
            <rect x="142" y="36" width="190" height="28" rx="6" fill="#10b981" />
            <rect x="334" y="36" width="140" height="28" rx="6" fill="#f59e0b" />
            <rect x="476" y="36" width="144" height="28" rx="6" fill="#ba0c2f" />
            <text x="80" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              &lt; 18,5 Undervekt
            </text>
            <text x="237" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              18,5–24,9 Normal
            </text>
            <text x="404" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              25–29,9 Overvekt
            </text>
            <text x="548" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              30+ Fedme
            </text>
          </svg>
        </figure>

        <h2>Hvordan bruke vår BMI index kalkulator i hverdagen</h2>
        <p>
          Start med å velge om du vil bruke metriske mål (centimeter og kilogram) eller imperiale mål (tommer og pund).
          Skriv deretter inn din nåværende høyde og vekt. Hvis et felt mangler, vises en tydelig rød advarsel rett under
          feltet til en gyldig verdi er oppgitt.
        </p>
        <p>
          Så snart begge feltene er utfylt, viser vår KMI kalkulator din nøyaktige verdi, kategori og hvor mye du
          eventuelt ligger over eller under normalområdet.
        </p>

        <h2>Viktige funksjoner i denne body mass indeks kalkulator</h2>
        <p>
          I tillegg til selve BMI-tallet beregner verktøyet anbefalt sunt vektområde for høyden din og viser den exacte
          BMI-formelen som er brukt. Dette gjør det enkelt å verifisere utregningen.
        </p>
        <p>
          Du kan også skrive inn en ønsket mål-BMI for å se nøyaktig hvilken kroppsvekt som tilsvarer målet ditt i
          sanntid.
        </p>

        <h2>Slik forstår du BMI skala og KMI-kategorier</h2>
        <p>
          En BMI skala deler resultatene inn i fire hovedområder: undervekt (under 18,5), normalvekt (18,5–24,9),
          overvekt (25–29,9) og fedme (30 eller høyere). Disse grensene brukes internasjonalt som et første
          screeningverktøy for voksne.
        </p>
        <p>
          Husk at høy muskelmasse kan gi høyere KMI uten økt helserisiko, så vurder alltid tallet sammen med livvidde og
          generell fysisk form.
        </p>

        <h2>Praktiske eksempler på bruk av BMI kalkulator</h2>
        <p>
          En person som er 175 cm høy og veier 72 kg får en BMI på 23,5, som ligger trygt innenfor normalvekt. For denne
          høyden ligger det sunne vektområdet mellom omtrent 56,7 kg og 76,3 kg.
        </p>
        <p>
          Dersom den samme personen legger inn en mål-BMI på 22, vil kalkulatoren umiddelbart vise en målvekt på 67,4 kg.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Disse kalkulatorene og verktøyene kan også være nyttige:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/no/bmi-kalkulator-kvinne">
          BMI kalkulator kvinne
        </a>
        <a href="/no/bmi-kalkulator-mann">
          BMI kalkulator mann
        </a>
        <a href="/no/bmi-kalkulator-barn">
          BMI kalkulator barn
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

      <section className="bmi-kalkulator-23" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om BMI kalkulator</h2>
        {noBmiKalkulatorFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="bmi-kalkulator-24">
              <h3 className="bmi-kalkulator-25">
                <button
                  type="button"
                  className="bmi-kalkulator-26"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <p className="bmi-kalkulator-27">{item.answer}</p>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
