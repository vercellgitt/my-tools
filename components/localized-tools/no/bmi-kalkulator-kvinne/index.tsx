"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noBmiKalkulatorKvinneFaqs } from "./faq";
import "./style.css";

export default function BmiKalkulatorKvinne() {
  const [age, setAge] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const aVal = parseFloat(age.replace(",", "."));
  const hVal = parseFloat(height.replace(",", "."));
  const wVal = parseFloat(weight.replace(",", "."));

  const ageValid = age.trim() !== "" && !Number.isNaN(aVal) && aVal >= 18 && aVal <= 120;
  const heightValid = height.trim() !== "" && !Number.isNaN(hVal) && hVal > 0;
  const weightValid = weight.trim() !== "" && !Number.isNaN(wVal) && wVal > 0;
  const hasResult = ageValid && heightValid && weightValid;

  const heightM = heightValid ? hVal / 100 : 0;
  const bmi = hasResult ? wVal / (heightM * heightM) : 0;

  const minHealthy = hasResult ? (aVal >= 65 ? 22 : 18.5) * heightM * heightM : 0;
  const maxHealthy = hasResult ? (aVal >= 65 ? 27 : 24.9) * heightM * heightM : 0;

  const getCategory = (val: number, yrs: number) => {
    if (yrs >= 65) {
      if (val < 22) return { label: "Undervekt (65+)", color: "#3b82f6" };
      if (val <= 27) return { label: "Normalvekt (65+)", color: "#10b981" };
      if (val <= 30) return { label: "Lett overvekt (65+)", color: "#f59e0b" };
      return { label: "Fedme (65+)", color: "#ba0c2f" };
    }
    if (val < 18.5) return { label: "Undervekt", color: "#3b82f6" };
    if (val < 25) return { label: "Normalvekt", color: "#10b981" };
    if (val < 30) return { label: "Overvekt", color: "#f59e0b" };
    return { label: "Fedme", color: "#ba0c2f" };
  };

  const category = getCategory(bmi, aVal);
  const diff = hasResult
    ? wVal < minHealthy
      ? wVal - minHealthy
      : wVal > maxHealthy
      ? wVal - maxHealthy
      : 0
    : 0;

  const ageNote = !hasResult
    ? ""
    : aVal >= 65
    ? "For kvinner over 65 år anbefales ofte et litt høyere normalområde (22–27) for å beskytte muskel- og skjeletthelse."
    : aVal >= 45
    ? "I og rundt overgangsalderen kan hormonelle endringer påvirke fettfordelingen. Kombiner gjerne BMI med livvidde."
    : "For voksne kvinner mellom 18 og 44 år gjelder standard normalområde på 18,5–24,9.";

  const scalePos = hasResult ? Math.min(98, Math.max(2, ((bmi - 12) / 30) * 100)) : 0;

  const handleReset = () => {
    setAge("");
    setHeight("");
    setWeight("");
  };

  return (
    <main className="bmi-kalkulator-kvinne-1">
      <h1 className="bmi-kalkulator-kvinne-2">
        BMI kalkulator kvinne – Gratis KMI-kalkulator for kvinner
      </h1>

      <section className="bmi-kalkulator-kvinne-3" aria-label="BMI kalkulator kvinne">
        <div className="bmi-kalkulator-kvinne-4">
          <div className="bmi-kalkulator-kvinne-5">
            <label htmlFor="kvinne-age" className="bmi-kalkulator-kvinne-6">
              Alder (år, 18+)
            </label>
            <input
              id="kvinne-age"
              type="number"
              inputMode="numeric"
              className="bmi-kalkulator-kvinne-7"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="F.eks. 32"
              aria-invalid={!ageValid}
            />
            {!ageValid && (
              <p className="bmi-kalkulator-kvinne-8" role="alert">
                Vennligst fyll ut gyldig alder (18–120 år).
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-kvinne-5">
            <label htmlFor="kvinne-height" className="bmi-kalkulator-kvinne-6">
              Høyde (cm)
            </label>
            <input
              id="kvinne-height"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-kvinne-7"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="F.eks. 166"
              aria-invalid={!heightValid}
            />
            {!heightValid && (
              <p className="bmi-kalkulator-kvinne-8" role="alert">
                Vennligst fyll ut gyldig høyde.
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-kvinne-5">
            <label htmlFor="kvinne-weight" className="bmi-kalkulator-kvinne-6">
              Vekt (kg)
            </label>
            <input
              id="kvinne-weight"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-kvinne-7"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="F.eks. 62.5"
              aria-invalid={!weightValid}
            />
            {!weightValid && (
              <p className="bmi-kalkulator-kvinne-8" role="alert">
                Vennligst fyll ut gyldig vekt.
              </p>
            )}
          </div>
        </div>

        {hasResult && (
          <div className="bmi-kalkulator-kvinne-11" aria-live="polite">
            <div className="bmi-kalkulator-kvinne-12">
              <div className="bmi-kalkulator-kvinne-13">
                <p className="bmi-kalkulator-kvinne-14">Din BMI</p>
                <p className="bmi-kalkulator-kvinne-15">{bmi.toFixed(1)}</p>
              </div>
              <div className="bmi-kalkulator-kvinne-13">
                <p className="bmi-kalkulator-kvinne-14">BMI-kategori</p>
                <p className="bmi-kalkulator-kvinne-15" style={{ color: category.color }}>
                  {category.label}
                </p>
              </div>
              <div className="bmi-kalkulator-kvinne-13">
                <p className="bmi-kalkulator-kvinne-14">Sunt vektområde</p>
                <p className="bmi-kalkulator-kvinne-15">
                  {minHealthy.toFixed(1)} – {maxHealthy.toFixed(1)} kg
                </p>
              </div>
              <div className="bmi-kalkulator-kvinne-13">
                <p className="bmi-kalkulator-kvinne-14">Vektforskjell</p>
                <p className="bmi-kalkulator-kvinne-15">
                  {diff === 0 ? "Innenfor normal" : `${diff > 0 ? "+" : ""}${diff.toFixed(1)} kg`}
                </p>
              </div>
            </div>

            <div className="bmi-kalkulator-kvinne-16" aria-label="Interaktiv BMI skala for kvinner">
              <div className="bmi-kalkulator-kvinne-17" style={{ left: `${scalePos}%` }} />
            </div>
            <div className="bmi-kalkulator-kvinne-18">
              <span>Undervekt</span>
              <span>Normal</span>
              <span>Overvekt</span>
              <span>Fedme</span>
            </div>

            <div className="bmi-kalkulator-kvinne-28">
              <strong>Aldersbasert tolkning:</strong> {ageNote}
            </div>

            <div className="bmi-kalkulator-kvinne-19">
              <strong>Merk om graviditet:</strong> BMI kalkulator kvinne skal ikke brukes under graviditet. Vektøkning
              i svangerskapet er naturlig og bør følges opp av jordmor eller fastlege.
            </div>

            <button type="button" className="bmi-kalkulator-kvinne-20" onClick={handleReset}>
              Nullstill kalkulator
            </button>
          </div>
        )}
      </section>

      <article className="bmi-kalkulator-kvinne-21">
        <p>
          Vår <strong>BMI kalkulator kvinne</strong> gir deg en rask, enkel og automatisk beregning av kroppsmasseindeks
          tilpasset voksne kvinner. Fyll inn alder, høyde og vekt for å se ditt resultat, ditt anbefalte sunne
          vektområde og en aldersspesifikk tolkning i sanntid.
        </p>
        <p>
          Siden kvinner naturlig har en annen kroppssammensetning enn menn, er det nyttig å kombinere resultatet med
          alder, livvidde og generell helse.
        </p>

        <figure className="bmi-kalkulator-kvinne-22">
          <svg
            viewBox="0 0 640 120"
            width="100%"
            role="img"
            aria-label="Illustrasjon av BMI skala for kvinner"
          >
            <rect x="20" y="36" width="120" height="28" rx="6" fill="#3b82f6" />
            <rect x="142" y="36" width="190" height="28" rx="6" fill="#10b981" />
            <rect x="334" y="36" width="140" height="28" rx="6" fill="#f59e0b" />
            <rect x="476" y="36" width="144" height="28" rx="6" fill="#ba0c2f" />
            <text x="80" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              Undervekt
            </text>
            <text x="237" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              Normalvekt
            </text>
            <text x="404" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              Overvekt
            </text>
            <text x="548" y="88" textAnchor="middle" fontSize="13" fill="#0f172a" fontWeight="700">
              Fedme
            </text>
          </svg>
        </figure>

        <h2>Hvordan bruke BMI kalkulator kvinne riktig</h2>
        <p>
          Oppgi alder i hele år, høyde i centimeter og vekt i kilogram. Det finnes ingen beregningsknapp – svaret vises
          automatisk så snart alle tre feltene inneholder gyldige tall.
        </p>
        <p>
          Skulle et felt være tomt eller ugyldig, vises en rød advarsel rett under feltet slik at du enkelt ser hva som
          mangler.
        </p>

        <h2>Alderstilpasset tolkning for kvinner</h2>
        <p>
          Gjennom livet endrer både hormoner og forbrenning seg. For kvinner over 65 år aksepteres ofte en litt høyere
          normal-BMI fordi ekstra reserver kan gi bedre motstandskraft.
        </p>
        <p>
          For yngre kvinner er normalområdet 18,5–24,9 det vanligste referansepunktet i norsk helsetjeneste.
        </p>

        <h2>Graviditet og viktige begrensninger</h2>
        <p>
          En vanlig BMI kalkulator kvinne tar ikke hensyn til graviditet, amming eller høy muskelmasse fra styrketrening.
          Gravide bør derfor alltid bruke svangerskapskontrollens egne kurver.
        </p>
        <p>
          Bruk alltid resultatet som en veiledende indikator fremfor en medisinsk diagnose.
        </p>

        <h2>Eksempel på beregning for kvinner</h2>
        <p>
          En kvinne på 32 år som er 166 cm høy og veier 62,5 kg får en BMI på 22,7, som ligger midt i normalområdet.
          Hennes anbefalte sunne vektområde er mellom 51,0 kg og 68,6 kg.
        </p>
        <p>
          Resultatet vises tydelig på den fargekodede skalaen slik at du raskt får oversikt.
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

      <section className="bmi-kalkulator-kvinne-23" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om BMI kalkulator kvinne</h2>
        {noBmiKalkulatorKvinneFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="bmi-kalkulator-kvinne-24">
              <h3 className="bmi-kalkulator-kvinne-25">
                <button
                  type="button"
                  className="bmi-kalkulator-kvinne-26"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <p className="bmi-kalkulator-kvinne-27">{item.answer}</p>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
