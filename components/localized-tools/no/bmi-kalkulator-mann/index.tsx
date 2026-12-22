"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noBmiKalkulatorMannFaqs } from "./faq";
import "./style.css";

export default function BmiKalkulatorMann() {
  const [age, setAge] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [waist, setWaist] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const aVal = parseFloat(age.replace(",", "."));
  const hVal = parseFloat(height.replace(",", "."));
  const wVal = parseFloat(weight.replace(",", "."));
  const waistVal = parseFloat(waist.replace(",", "."));

  const ageValid = age.trim() !== "" && !Number.isNaN(aVal) && aVal >= 18 && aVal <= 120;
  const heightValid = height.trim() !== "" && !Number.isNaN(hVal) && hVal > 0;
  const weightValid = weight.trim() !== "" && !Number.isNaN(wVal) && wVal > 0;
  const waistValid = waist.trim() !== "" && !Number.isNaN(waistVal) && waistVal > 0;
  const hasResult = ageValid && heightValid && weightValid;

  const heightM = heightValid ? hVal / 100 : 0;
  const bmi = hasResult ? wVal / (heightM * heightM) : 0;
  const minHealthy = hasResult ? 18.5 * heightM * heightM : 0;
  const maxHealthy = hasResult ? 24.9 * heightM * heightM : 0;
  const diff = hasResult
    ? wVal < minHealthy
      ? wVal - minHealthy
      : wVal > maxHealthy
      ? wVal - maxHealthy
      : 0
    : 0;

  const whtr = hasResult && waistValid ? waistVal / hVal : null;
  const whtrStatus =
    whtr === null
      ? ""
      : whtr < 0.5
      ? "Lav risiko (under 0,5)"
      : whtr < 0.6
      ? "Økt risiko (0,5–0,59)"
      : "Høy risiko (0,6 eller over)";

  const getCategory = (val: number) => {
    if (val < 18.5) return { label: "Undervekt", color: "#3b82f6" };
    if (val < 25) return { label: "Normalvekt", color: "#10b981" };
    if (val < 30) return { label: "Overvekt", color: "#f59e0b" };
    return { label: "Fedme", color: "#ba0c2f" };
  };

  const category = getCategory(bmi);
  const scalePos = hasResult ? Math.min(98, Math.max(2, ((bmi - 12) / 30) * 100)) : 0;

  const handleReset = () => {
    setAge("");
    setHeight("");
    setWeight("");
    setWaist("");
  };

  return (
    <main className="bmi-kalkulator-mann-1">
      <h1 className="bmi-kalkulator-mann-2">
        BMI kalkulator mann – KMI og livvidde-til-høyde-ratio
      </h1>

      <section className="bmi-kalkulator-mann-3" aria-label="BMI kalkulator mann">
        <div className="bmi-kalkulator-mann-4">
          <div className="bmi-kalkulator-mann-5">
            <label htmlFor="mann-age" className="bmi-kalkulator-mann-6">
              Alder (år, 18+)
            </label>
            <input
              id="mann-age"
              type="number"
              inputMode="numeric"
              className="bmi-kalkulator-mann-7"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="F.eks. 35"
              aria-invalid={!ageValid}
            />
            {!ageValid && (
              <p className="bmi-kalkulator-mann-8" role="alert">
                Vennligst fyll ut gyldig alder (18–120 år).
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-mann-5">
            <label htmlFor="mann-height" className="bmi-kalkulator-mann-6">
              Høyde (cm)
            </label>
            <input
              id="mann-height"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-mann-7"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="F.eks. 180"
              aria-invalid={!heightValid}
            />
            {!heightValid && (
              <p className="bmi-kalkulator-mann-8" role="alert">
                Vennligst fyll ut gyldig høyde.
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-mann-5">
            <label htmlFor="mann-weight" className="bmi-kalkulator-mann-6">
              Vekt (kg)
            </label>
            <input
              id="mann-weight"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-mann-7"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="F.eks. 80"
              aria-invalid={!weightValid}
            />
            {!weightValid && (
              <p className="bmi-kalkulator-mann-8" role="alert">
                Vennligst fyll ut gyldig vekt.
              </p>
            )}
          </div>

          <div className="bmi-kalkulator-mann-5">
            <label htmlFor="mann-waist" className="bmi-kalkulator-mann-6">
              Livvidde (cm, valgfri)
            </label>
            <input
              id="mann-waist"
              type="number"
              inputMode="decimal"
              step="any"
              className="bmi-kalkulator-mann-7"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              placeholder="F.eks. 86"
            />
            <p className="bmi-kalkulator-mann-8" aria-live="polite" />
          </div>
        </div>

        {hasResult && (
          <div className="bmi-kalkulator-mann-11" aria-live="polite">
            <div className="bmi-kalkulator-mann-12">
              <div className="bmi-kalkulator-mann-13">
                <p className="bmi-kalkulator-mann-14">Din BMI</p>
                <p className="bmi-kalkulator-mann-15">{bmi.toFixed(1)}</p>
              </div>
              <div className="bmi-kalkulator-mann-13">
                <p className="bmi-kalkulator-mann-14">BMI-kategori</p>
                <p className="bmi-kalkulator-mann-15" style={{ color: category.color }}>
                  {category.label}
                </p>
              </div>
              <div className="bmi-kalkulator-mann-13">
                <p className="bmi-kalkulator-mann-14">Sunt vektområde</p>
                <p className="bmi-kalkulator-mann-15">
                  {minHealthy.toFixed(1)} – {maxHealthy.toFixed(1)} kg
                </p>
              </div>
              <div className="bmi-kalkulator-mann-13">
                <p className="bmi-kalkulator-mann-14">Vektforskjell</p>
                <p className="bmi-kalkulator-mann-15">
                  {diff === 0 ? "Innenfor normal" : `${diff > 0 ? "+" : ""}${diff.toFixed(1)} kg`}
                </p>
              </div>
            </div>

            {whtr !== null && (
              <div className="bmi-kalkulator-mann-28">
                <strong>Livvidde-til-høyde-ratio:</strong> {whtr.toFixed(2)} – {whtrStatus}
              </div>
            )}

            <div className="bmi-kalkulator-mann-16" aria-label="Interaktiv BMI skala for menn">
              <div className="bmi-kalkulator-mann-17" style={{ left: `${scalePos}%` }} />
            </div>
            <div className="bmi-kalkulator-mann-18">
              <span>Undervekt</span>
              <span>Normal</span>
              <span>Overvekt</span>
              <span>Fedme</span>
            </div>

            <div className="bmi-kalkulator-mann-19">
              <strong>Merk om muskelmasse:</strong> BMI skiller ikke mellom muskler og fett. Veltrente menn kan ha
              BMI over 25 uten å ha økt helserisiko. Fyll gjerne inn livvidde for en mer nøyaktig vurdering.
            </div>

            <button type="button" className="bmi-kalkulator-mann-20" onClick={handleReset}>
              Nullstill kalkulator
            </button>
          </div>
        )}
      </section>

      <article className="bmi-kalkulator-mann-21">
        <p>
          Bruk vår automatiske <strong>BMI kalkulator mann</strong> for å finne din kroppsmasseindeks på sekunder.
          Ved å legge inn alder, høyde og vekt – samt valgfri livvidde – får du både BMI-kategori, sunt vektområde og
          livvidde-til-høyde-ratio uten å trykke på noen knapp.
        </p>
        <p>
          Siden menn ofte har mer muskelmasse enn kvinner, gir kombinasjonen av BMI og livvidde et langt mer presist
          bilde av reell helserisiko og magefett.
        </p>

        <figure className="bmi-kalkulator-mann-22">
          <svg
            viewBox="0 0 640 120"
            width="100%"
            role="img"
            aria-label="Illustrasjon av BMI skala for menn"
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

        <h2>Hvordan bruke BMI kalkulator mann med livvidde</h2>
        <p>
          Fyll inn alder, høyde i centimeter og vekt i kilogram. Ønsker du ekstra presisjon, måler du livvidden midt
          mellom nedre ribbein og hoftekam og skriver tallet inn i det valgfrie feltet.
        </p>
        <p>
          Alle resultater oppdateres øyeblikkelig mens du skriver.
        </p>

        <h2>Hvorfor livvidde-til-høyde-ratio er nyttig for menn</h2>
        <p>
          En enkel tommelfingerregel sier at livvidden bør være mindre enn halvparten av høyden din. En ratio under 0,5
          regnes som et godt tegn for hjerte- og karhelse.
        </p>
        <p>
          Dette gjør BMI kalkulator mann spesielt nyttig for deg som trener styrke og har høy muskelmasse.
        </p>

        <h2>Muskelmasse og begrensninger i BMI</h2>
        <p>
          Muskelvev veier mer per kubikkcentimeter enn fettvev. En mann som driver med styrketrening kan derfor havne i
          kategorien overvekt på en enkel BMI-skala selv med lav fettprosent.
        </p>
        <p>
          Kombiner alltid KMI med livvidde og generell fysisk form.
        </p>

        <h2>Eksempel på beregning for menn</h2>
        <p>
          En mann på 35 år, 180 cm høy og 80 kg får en BMI på 24,7 (normalvekt). Med en livvidde på 86 cm blir
          livvidde-til-høyde-ratio 0,48, som indikerer lav helserisiko.
        </p>
        <p>
          Det sunne vektområdet for denne høyden er mellom 59,9 kg og 80,7 kg.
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

      <section className="bmi-kalkulator-mann-23" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om BMI kalkulator mann</h2>
        {noBmiKalkulatorMannFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="bmi-kalkulator-mann-24">
              <h3 className="bmi-kalkulator-mann-25">
                <button
                  type="button"
                  className="bmi-kalkulator-mann-26"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <p className="bmi-kalkulator-mann-27">{item.answer}</p>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
