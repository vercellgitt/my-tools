"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { roCalculareGreutateaIdealaFaqs } from "./faq";

export default function CalculareGreutateaIdeala() {
  const [sex, setSex] = useState<"male" | "female">("female");
  const [height, setHeight] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const hVal = parseFloat(height);
  const wVal = parseFloat(weight);

  const heightError = height.trim() === "" ? "Te rugăm să completezi înălțimea." : isNaN(hVal) || hVal <= 0 ? "Introdu o înălțime validă." : "";
  const weightError = weight.trim() === "" ? "Te rugăm să completezi greutatea actuală." : isNaN(wVal) || wVal <= 0 ? "Introdu o greutate validă." : "";

  const isValid = !heightError && !weightError;
  const heightIn = hVal / 2.54;
  const inchesOver60 = Math.max(0, heightIn - 60);

  const devine = isValid ? (sex === "male" ? 50 + 2.3 * inchesOver60 : 45.5 + 2.3 * inchesOver60) : 0;
  const robinson = isValid ? (sex === "male" ? 52 + 1.9 * inchesOver60 : 49 + 1.7 * inchesOver60) : 0;
  const miller = isValid ? (sex === "male" ? 56.2 + 1.41 * inchesOver60 : 53.1 + 1.36 * inchesOver60) : 0;
  const avgIdeal = isValid ? (devine + robinson + miller) / 3 : 0;

  const heightM = hVal / 100;
  const bmi = isValid ? wVal / (heightM * heightM) : 0;
  const minHealthy = isValid ? 18.5 * heightM * heightM : 0;
  const maxHealthy = isValid ? 24.9 * heightM * heightM : 0;
  const diff = isValid ? wVal - avgIdeal : 0;

  return (
    <main className="calculare-greutatea-ideala-1">
      <h1 className="calculare-greutatea-ideala-2">
        Calculare Greutatea Ideală – Formulele Devine, Robinson și Miller
      </h1>

      <section className="calculare-greutatea-ideala-3" aria-label="Calculator Greutate Ideală">
        <div className="calculare-greutatea-ideala-4" role="group" aria-label="Sex">
          <button
            type="button"
            className={`calculare-greutatea-ideala-5 ${sex === "female" ? "calculare-greutatea-ideala-5-active" : ""}`}
            onClick={() => setSex("female")}
            aria-pressed={sex === "female"}
          >
            Feminin
          </button>
          <button
            type="button"
            className={`calculare-greutatea-ideala-5 ${sex === "male" ? "calculare-greutatea-ideala-5-active" : ""}`}
            onClick={() => setSex("male")}
            aria-pressed={sex === "male"}
          >
            Masculin
          </button>
        </div>

        <div className="calculare-greutatea-ideala-6">
          <div className="calculare-greutatea-ideala-7">
            <label htmlFor="ideala-height" className="calculare-greutatea-ideala-8">Înălțime (cm)</label>
            <input
              id="ideala-height"
              type="number"
              step="any"
              inputMode="decimal"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className={`calculare-greutatea-ideala-9 ${heightError ? "calculare-greutatea-ideala-9-error" : ""}`}
              aria-invalid={!!heightError}
              placeholder="ex: 170"
            />
            <p className="calculare-greutatea-ideala-10" role="alert">{heightError}</p>
          </div>

          <div className="calculare-greutatea-ideala-7">
            <label htmlFor="ideala-weight" className="calculare-greutatea-ideala-8">Greutate actuală (kg)</label>
            <input
              id="ideala-weight"
              type="number"
              step="any"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={`calculare-greutatea-ideala-9 ${weightError ? "calculare-greutatea-ideala-9-error" : ""}`}
              aria-invalid={!!weightError}
              placeholder="ex: 68"
            />
            <p className="calculare-greutatea-ideala-10" role="alert">{weightError}</p>
          </div>
        </div>

        {isValid && (
          <div className="calculare-greutatea-ideala-11" aria-live="polite">
            <p className="calculare-greutatea-ideala-12">{avgIdeal.toFixed(1)} kg</p>
            <span className="calculare-greutatea-ideala-13" style={{ backgroundColor: "#002B7F" }}>
              Media formulelor recomandate
            </span>
            <div className="calculare-greutatea-ideala-16">
              <div className="calculare-greutatea-ideala-17">
                <p className="calculare-greutatea-ideala-18">Formula Devine</p>
                <p className="calculare-greutatea-ideala-19">{devine.toFixed(1)} kg</p>
              </div>
              <div className="calculare-greutatea-ideala-17">
                <p className="calculare-greutatea-ideala-18">Formula Robinson</p>
                <p className="calculare-greutatea-ideala-19">{robinson.toFixed(1)} kg</p>
              </div>
              <div className="calculare-greutatea-ideala-17">
                <p className="calculare-greutatea-ideala-18">Formula Miller</p>
                <p className="calculare-greutatea-ideala-19">{miller.toFixed(1)} kg</p>
              </div>
              <div className="calculare-greutatea-ideala-17">
                <p className="calculare-greutatea-ideala-18">Interval sănătos (IMC)</p>
                <p className="calculare-greutatea-ideala-19">{minHealthy.toFixed(1)} – {maxHealthy.toFixed(1)} kg</p>
              </div>
              <div className="calculare-greutatea-ideala-17">
                <p className="calculare-greutatea-ideala-18">IMC actual</p>
                <p className="calculare-greutatea-ideala-19">{bmi.toFixed(1)} kg/m²</p>
              </div>
              <div className="calculare-greutatea-ideala-17">
                <p className="calculare-greutatea-ideala-18">Diferență față de medie</p>
                <p className="calculare-greutatea-ideala-19">
                  {diff === 0 ? "Ești la media ideală" : diff > 0 ? `+${diff.toFixed(1)} kg` : `${diff.toFixed(1)} kg`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => { setHeight(""); setWeight(""); }}
              className="calculare-greutatea-ideala-21"
            >
              Resetează
            </button>
          </div>
        )}
      </section>

      <div className="calculare-greutatea-ideala-22">
        <p>
          Acest instrument pentru <strong>calculare greutatea ideala</strong> compară automat cele
          mai cunoscute trei formule științifice: Devine, Robinson și Miller, alături de intervalul
          de greutate sănătoasă bazat pe IMC.
        </p>
        <p>
          Află imediat cum se raportează greutatea actuală la valorile de referință, fără să apeși
          niciun buton de calcul.
        </p>

        <h2>Formula Devine în calcularea greutății ideale</h2>
        <p>
          Creata în 1974 pentru dozajul medical, formula Devine este una dintre cele mai utilizate
          referințe pentru estimarea rapidă a greutății ideale.
        </p>
        <p>
          Ea ia în considerare sexul și înălțimea peste 152,4 cm (60 inchi).
        </p>

        <h2>Formulele Robinson și Miller</h2>
        <p>
          Robinson (1983) și Miller (1983) rafinează estimările inițiale, oferind o perspectivă
          echilibrată pentru diferitele tipuri constituționale.
        </p>
        <p>
          Media celor trei formule îți oferă o țintă realistă și ușor de înțeles.
        </p>

        <h2>Cum folosești intervalul de greutate sănătoasă</h2>
        <p>
          Intervalul sănătos (IMC 18.5 – 24.9) arată că nu există o singură cifră magică, ci o zonă
          flexibilă în care organismul funcționează optim.
        </p>
        <p>
          Menținerea în acest interval reduce riscurile cardiovasculare și metabolice.
        </p>

        <h2>Sfaturi pentru atingerea obiectivului</h2>
        <p>
          Alege schimbări sustenabile în alimentație și activitate fizică zilnică. Evită dietele
          extreme și monitorizează progresul săptămânal.
        </p>
        <p>
          Pentru recomandări personalizate, discută cu un specialist în nutriție.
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
        <a href="/ro/calculator-indice-masa-corporala-in-functie-de-varsta">
          Calculator IMC în Funcție de Vârstă
        </a>
        <a href="/ro/calculare-obezitate">
          Calculator Obezitate
        </a>
            `),
          }}
        />
      </div>

      <section className="calculare-greutatea-ideala-24" aria-label="Întrebări frecvente">
        <h2>Întrebări frecvente despre Calcularea Greutății Ideale</h2>
        {roCalculareGreutateaIdealaFaqs.map((faq, idx) => (
          <div key={idx} className="calculare-greutatea-ideala-25">
            <h3 className="calculare-greutatea-ideala-26">
              <button
                type="button"
                className="calculare-greutatea-ideala-27"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <p className="calculare-greutatea-ideala-28">{faq.answer}</p>}
          </div>
        ))}
      </section>
    </main>
  );
}
