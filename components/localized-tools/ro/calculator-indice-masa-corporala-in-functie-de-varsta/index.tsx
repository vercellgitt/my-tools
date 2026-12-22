"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { roCalculatorImcVarstaFaqs } from "./faq";

// Reference CDC/WHO-inspired median (P50) & SD approximate BMI table for age 2–19
function estimateChildPercentile(bmi: number, ageYears: number, sex: "male" | "female") {
  const age = Math.max(2, Math.min(19, ageYears));
  const baseMedian = sex === "male"
    ? (age <= 5 ? 16.5 - (age - 2) * 0.3 : 15.5 + (age - 5) * 0.52)
    : (age <= 5 ? 16.2 - (age - 2) * 0.3 : 15.3 + (age - 5) * 0.50);
  const sd = age <= 5 ? 1.4 : age <= 12 ? 2.2 : 2.9;
  const z = (bmi - baseMedian) / sd;
  // Standard normal CDF approximation
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp(-z * z / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  if (z > 0) p = 1 - p;
  return Math.round(Math.min(99, Math.max(1, p * 100)));
}

function getAdultCategory(bmi: number) {
  if (bmi < 18.5) return { label: "Subponderal", color: "#0284c7" };
  if (bmi < 25) return { label: "Greutate normală", color: "#16a34a" };
  if (bmi < 30) return { label: "Supraponderal", color: "#ca8a04" };
  if (bmi < 35) return { label: "Obezitate Gradul I", color: "#ea580c" };
  if (bmi < 40) return { label: "Obezitate Gradul II", color: "#dc2626" };
  return { label: "Obezitate Gradul III", color: "#991b1b" };
}

function getChildCategory(percentile: number) {
  if (percentile < 5) return { label: "Subponderal (< P5)", color: "#0284c7" };
  if (percentile < 85) return { label: "Greutate sănătoasă (P5 – P84)", color: "#16a34a" };
  if (percentile < 95) return { label: "Risc de supraponderalitate (P85 – P94)", color: "#ca8a04" };
  return { label: "Obezitate (≥ P95)", color: "#CE1126" };
}

export default function CalculatorImcVarsta() {
  const [years, setYears] = useState<string>("");
  const [months, setMonths] = useState<string>("");
  const [sex, setSex] = useState<"male" | "female">("female");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const yVal = parseFloat(years);
  const mVal = months.trim() === "" ? 0 : parseFloat(months);
  const wVal = parseFloat(weight);
  const hVal = parseFloat(height);

  const yearsError = years.trim() === "" ? "Te rugăm să completezi anii." : isNaN(yVal) || yVal < 2 ? "Introdu o vârstă validă (minim 2 ani)." : "";
  const monthsError = months.trim() !== "" && (isNaN(mVal) || mVal < 0 || mVal > 11) ? "Lunile trebuie să fie între 0 și 11." : "";
  const weightError = weight.trim() === "" ? "Te rugăm să completezi greutatea." : isNaN(wVal) || wVal <= 0 ? "Introdu o greutate validă." : "";
  const heightError = height.trim() === "" ? "Te rugăm să completezi înălțimea." : isNaN(hVal) || hVal <= 0 ? "Introdu o înălțime validă." : "";

  const isValid = !yearsError && !monthsError && !weightError && !heightError;
  const totalAge = isValid ? yVal + mVal / 12 : 0;
  const heightM = hVal / 100;
  const bmi = isValid ? wVal / (heightM * heightM) : null;
  const isChild = isValid && totalAge < 20;
  const percentile = isValid && isChild && bmi !== null ? estimateChildPercentile(bmi, totalAge, sex) : null;
  const category = isValid && bmi !== null ? (isChild && percentile !== null ? getChildCategory(percentile) : getAdultCategory(bmi)) : null;
  const minHealthy = isValid && !isChild ? 18.5 * heightM * heightM : 0;
  const maxHealthy = isValid && !isChild ? 24.9 * heightM * heightM : 0;

  return (
    <main className="calculator-indice-masa-corporala-in-functie-de-varsta-1">
      <h1 className="calculator-indice-masa-corporala-in-functie-de-varsta-2">
        Calculator Indice Masă Corporală în Funcție de Vârstă și Sex
      </h1>

      <section className="calculator-indice-masa-corporala-in-functie-de-varsta-3" aria-label="Calculator IMC în funcție de vârstă">
        <div className="calculator-indice-masa-corporala-in-functie-de-varsta-4" role="group" aria-label="Sex">
          <button
            type="button"
            className={`calculator-indice-masa-corporala-in-functie-de-varsta-5 ${sex === "female" ? "calculator-indice-masa-corporala-in-functie-de-varsta-5-active" : ""}`}
            onClick={() => setSex("female")}
            aria-pressed={sex === "female"}
          >
            Feminin
          </button>
          <button
            type="button"
            className={`calculator-indice-masa-corporala-in-functie-de-varsta-5 ${sex === "male" ? "calculator-indice-masa-corporala-in-functie-de-varsta-5-active" : ""}`}
            onClick={() => setSex("male")}
            aria-pressed={sex === "male"}
          >
            Masculin
          </button>
        </div>

        <div className="calculator-indice-masa-corporala-in-functie-de-varsta-6">
          <div className="calculator-indice-masa-corporala-in-functie-de-varsta-7">
            <label htmlFor="varsta-ani" className="calculator-indice-masa-corporala-in-functie-de-varsta-8">Vârstă (ani)</label>
            <input
              id="varsta-ani"
              type="number"
              step="1"
              inputMode="numeric"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className={`calculator-indice-masa-corporala-in-functie-de-varsta-9 ${yearsError ? "calculator-indice-masa-corporala-in-functie-de-varsta-9-error" : ""}`}
              aria-invalid={!!yearsError}
              placeholder="ex: 12"
            />
            <p className="calculator-indice-masa-corporala-in-functie-de-varsta-10" role="alert">{yearsError}</p>
          </div>

          <div className="calculator-indice-masa-corporala-in-functie-de-varsta-7">
            <label htmlFor="varsta-luni" className="calculator-indice-masa-corporala-in-functie-de-varsta-8">Luni (opțional 0–11)</label>
            <input
              id="varsta-luni"
              type="number"
              step="1"
              inputMode="numeric"
              value={months}
              onChange={(e) => setMonths(e.target.value)}
              className={`calculator-indice-masa-corporala-in-functie-de-varsta-9 ${monthsError ? "calculator-indice-masa-corporala-in-functie-de-varsta-9-error" : ""}`}
              aria-invalid={!!monthsError}
              placeholder="ex: 6"
            />
            <p className="calculator-indice-masa-corporala-in-functie-de-varsta-10" role="alert">{monthsError}</p>
          </div>

          <div className="calculator-indice-masa-corporala-in-functie-de-varsta-7">
            <label htmlFor="varsta-weight" className="calculator-indice-masa-corporala-in-functie-de-varsta-8">Greutate (kg)</label>
            <input
              id="varsta-weight"
              type="number"
              step="any"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={`calculator-indice-masa-corporala-in-functie-de-varsta-9 ${weightError ? "calculator-indice-masa-corporala-in-functie-de-varsta-9-error" : ""}`}
              aria-invalid={!!weightError}
              placeholder="ex: 45.5"
            />
            <p className="calculator-indice-masa-corporala-in-functie-de-varsta-10" role="alert">{weightError}</p>
          </div>

          <div className="calculator-indice-masa-corporala-in-functie-de-varsta-7">
            <label htmlFor="varsta-height" className="calculator-indice-masa-corporala-in-functie-de-varsta-8">Înălțime (cm)</label>
            <input
              id="varsta-height"
              type="number"
              step="any"
              inputMode="decimal"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className={`calculator-indice-masa-corporala-in-functie-de-varsta-9 ${heightError ? "calculator-indice-masa-corporala-in-functie-de-varsta-9-error" : ""}`}
              aria-invalid={!!heightError}
              placeholder="ex: 152"
            />
            <p className="calculator-indice-masa-corporala-in-functie-de-varsta-10" role="alert">{heightError}</p>
          </div>
        </div>

        {isValid && bmi !== null && category && (
          <div className="calculator-indice-masa-corporala-in-functie-de-varsta-11" aria-live="polite">
            <p className="calculator-indice-masa-corporala-in-functie-de-varsta-12">{bmi.toFixed(1)} kg/m²</p>
            <span
              className="calculator-indice-masa-corporala-in-functie-de-varsta-13"
              style={{ backgroundColor: category.color }}
            >
              {category.label}
            </span>

            {isChild && percentile !== null ? (
              <>
                <div className="calculator-indice-masa-corporala-in-functie-de-varsta-14" aria-hidden="true">
                  <div
                    className="calculator-indice-masa-corporala-in-functie-de-varsta-15"
                    style={{ left: `${percentile}%` }}
                  />
                </div>
                <div className="calculator-indice-masa-corporala-in-functie-de-varsta-16">
                  <div className="calculator-indice-masa-corporala-in-functie-de-varsta-17">
                    <p className="calculator-indice-masa-corporala-in-functie-de-varsta-18">Percentila estimată (CDC/OMS)</p>
                    <p className="calculator-indice-masa-corporala-in-functie-de-varsta-19">P{percentile}</p>
                  </div>
                  <div className="calculator-indice-masa-corporala-in-functie-de-varsta-17">
                    <p className="calculator-indice-masa-corporala-in-functie-de-varsta-18">Clasificare</p>
                    <p className="calculator-indice-masa-corporala-in-functie-de-varsta-19">Copii și adolescenți (2–19 ani)</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="calculator-indice-masa-corporala-in-functie-de-varsta-16">
                <div className="calculator-indice-masa-corporala-in-functie-de-varsta-17">
                  <p className="calculator-indice-masa-corporala-in-functie-de-varsta-18">Clasificare</p>
                  <p className="calculator-indice-masa-corporala-in-functie-de-varsta-19">Adult (20+ ani)</p>
                </div>
                <div className="calculator-indice-masa-corporala-in-functie-de-varsta-17">
                  <p className="calculator-indice-masa-corporala-in-functie-de-varsta-18">Interval greutate sănătoasă</p>
                  <p className="calculator-indice-masa-corporala-in-functie-de-varsta-19">
                    {minHealthy.toFixed(1)} – {maxHealthy.toFixed(1)} kg
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => { setYears(""); setMonths(""); setWeight(""); setHeight(""); }}
              className="calculator-indice-masa-corporala-in-functie-de-varsta-21"
            >
              Resetează
            </button>
          </div>
        )}
      </section>

      <div className="calculator-indice-masa-corporala-in-functie-de-varsta-22">
        <p>
          Acest <strong>calculator indice masa corporala in functie de varsta</strong> calculează
          automat IMC-ul atât pentru copii și adolescenți (folosind percentile estimative bazate pe
          referințele CDC/OMS), cât și pentru adulți. Este util și drept 
          <strong>calcul imc femei varsta</strong> pentru interpretare contextualizată.
        </p>
        <p>
          Completează vârsta în ani (și luni pentru copii), selectează sexul și introdu greutatea
          și înălțimea pentru rezultate instantanee.
        </p>

        <h2>De ce contează vârsta și sexul la IMC?</h2>
        <p>
          La copii și adolescenți (2–19 ani), corpul trece prin schimbări continue de înălțime și
          compoziție. De aceea, IMC-ul se interpretează prin percentile comparativ cu alți copii de
          aceeași vârstă și sex.
        </p>
        <p>
          La adulți (20+ ani), se aplică pragurile fixe OMS, însă vârsta ajută la evaluarea riscului
          metabolic.
        </p>

        <h2>Cum se interpretează percentilele IMC</h2>
        <p>
          O percentilă sub 5 indică subponderalitate, între 5 și 84 greutate sănătoasă, între 85
          și 94 risc de supraponderalitate, iar 95 sau mai mult obezitate.
        </p>
        <p>
          Pentru o evaluare completă a creșterii copilului, discută rezultatul cu medicul pediatru.
        </p>

        <h2>Cum se interpretează rezultatele la adulți</h2>
        <p>
          Pentru persoanele de peste 20 de ani, instrumentul afișează categoria OMS și intervalul
          de greutate sănătoasă corespunzător înălțimii.
        </p>
        <p>
          Este recomandat să urmărești și circumferința taliei alături de valoarea IMC.
        </p>

        <h2>Monitorizarea evoluției în timp</h2>
        <p>
          Salvează periodic măsurătorile pentru a observa tendințele sănătoase de creștere sau
          menținere.
        </p>
        <p>
          Instrumentul este rapid, gratuit și funcționează direct în browser fără stocarea datelor
          tale personale.
        </p>
      </div>

      {/* Internal Calculator Links */}
      <div className="maintenance-1">
        <p>Aceste calculatoare și instrumente pot fi, de asemenea, utile:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/ro/calculator-zile-calendaristice">
          Calculator Zile Calendaristice
        </a>
        <a href="/ro/calculator-ani-luni-zile">
          Calculator Ani, Luni și Zile
        </a>
        <a href="/ro/calculator-de-timp">
          Calculator de Timp
        </a>
        <a href="/ro/calculator-ore">
          Calculator Ore
        </a>
        <a href="/ro/calculator-ore-suplimentare">
          Calculator Ore Suplimentare
        </a>
        <a href="/ro/calcul-salariu-cu-ore-suplimentare">
          Calcul Salariu cu Ore Suplimentare
        </a>
        <a href="/ro/calcul-nastere">
          Calcul Data Nașterii
        </a>
        <a href="/ro/calculator-salariu-brut-net">
          Calculator Salariu Brut Net
        </a>
        <a href="/ro/calculator-salariu-net-in-brut">
          Calculator Salariu Net în Brut
        </a>
        <a href="/ro/calculator-salariu-brut">
          Calculator Salariu Brut
        </a>
        <a href="/ro/calculator-taxe-salariale">
          Calculator Taxe Salariale
        </a>
        <a href="/ro/calculator-salariu-minim-pe-economie">
          Calculator Salariu Minim pe Economie
        </a>
        <a href="/ro/calculator-salariu-net-constructii">
          Calculator Salariu Net Construcții
        </a>
        <a href="/ro/calculator-salariu-part-time">
          Calculator Salariu Part Time
        </a>
        <a href="/ro/calculator-salarii-invatamant">
          Calculator Salarii Învățământ
        </a>
        <a href="/ro/calculator-salarii-medici">
          Calculator Salarii Medici
        </a>
        <a href="/ro/calculator-salarii-sanatate">
          Calculator Salarii Sănătate
        </a>
        <a href="/ro/calculator-salariu-net-it">
          Calculator Salariu Net IT
        </a>
        <a href="/ro/calculator-salariu-net-cu-bonuri-de-masa">
          Calculator Salariu Net cu Bonuri de Masă
        </a>
        <a href="/ro/calculator-salariu-avansat-cu-sporuri">
          Calculator Salariu Avansat cu Sporuri
        </a>
        <a href="/ro/calculator-deducere-personala">
          Calculator Deducere Personală
        </a>
        <a href="/ro/calculator-venit-net">
          Calculator Venit Net
        </a>
        <a href="/ro/calculator-imc">
          Calculator IMC (Indice de Masă Corporală)
        </a>
        <a href="/ro/calcul-imc-femei">
          Calculator IMC Femei
        </a>
        <a href="/ro/calcul-imc-barbati">
          Calculator IMC Bărbați
        </a>
        <a href="/ro/calculare-greutatea-ideala">
          Calculator Greutate Ideală
        </a>
        <a href="/ro/calculare-obezitate">
          Calculator Obezitate
        </a>
            `),
          }}
        />
      </div>

      <section className="calculator-indice-masa-corporala-in-functie-de-varsta-24" aria-label="Întrebări frecvente">
        <h2>Întrebări frecvente despre IMC în funcție de vârstă</h2>
        {roCalculatorImcVarstaFaqs.map((faq, idx) => (
          <div key={idx} className="calculator-indice-masa-corporala-in-functie-de-varsta-25">
            <h3 className="calculator-indice-masa-corporala-in-functie-de-varsta-26">
              <button
                type="button"
                className="calculator-indice-masa-corporala-in-functie-de-varsta-27"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <p className="calculator-indice-masa-corporala-in-functie-de-varsta-28">{faq.answer}</p>}
          </div>
        ))}
      </section>
    </main>
  );
}
