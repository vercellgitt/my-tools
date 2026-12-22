"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { roCalculatorImcFaqs } from "./faq";

type UnitMode = "metric" | "imperial";

function getCategory(bmi: number) {
  if (bmi < 16) return { label: "Subponderalitate severă", color: "#0369a1" };
  if (bmi < 18.5) return { label: "Subponderal", color: "#0284c7" };
  if (bmi < 25) return { label: "Greutate normală", color: "#16a34a" };
  if (bmi < 30) return { label: "Supraponderal", color: "#ca8a04" };
  if (bmi < 35) return { label: "Obezitate Gradul I", color: "#ea580c" };
  if (bmi < 40) return { label: "Obezitate Gradul II", color: "#dc2626" };
  return { label: "Obezitate Gradul III", color: "#991b1b" };
}

export default function CalculatorImc() {
  const [unit, setUnit] = useState<UnitMode>("metric");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const wVal = parseFloat(weight);
  const hVal = parseFloat(height);

  const weightError =
    weight.trim() === ""
      ? "Te rugăm să completezi greutatea."
      : isNaN(wVal) || wVal <= 0
      ? "Te rugăm să introduci o greutate validă (mai mare decât 0)."
      : "";

  const heightError =
    height.trim() === ""
      ? "Te rugăm să completezi înălțimea."
      : isNaN(hVal) || hVal <= 0
      ? "Te rugăm să introduci o înălțime validă (mai mare decât 0)."
      : "";

  const isValid = !weightError && !heightError;

  const weightKg = unit === "metric" ? wVal : wVal * 0.45359237;
  const heightM = unit === "metric" ? hVal / 100 : (hVal * 30.48) / 100;
  const bmi = isValid && heightM > 0 ? weightKg / (heightM * heightM) : null;
  const category = bmi !== null ? getCategory(bmi) : null;

  const minHealthyKg = isValid ? 18.5 * heightM * heightM : 0;
  const maxHealthyKg = isValid ? 24.9 * heightM * heightM : 0;
  const diffKg =
    isValid && bmi !== null
      ? bmi < 18.5
        ? minHealthyKg - weightKg
        : bmi > 24.9
        ? weightKg - maxHealthyKg
        : 0
      : 0;

  const markerPos = bmi !== null ? Math.min(98, Math.max(2, ((bmi - 12) / 30) * 100)) : 50;

  const handleReset = () => {
    setWeight("");
    setHeight("");
  };

  return (
    <main className="calculator-imc-1">
      <h1 className="calculator-imc-2">
        Calculator IMC – Indice de Masă Corporală Online (Calcul BMI Automat)
      </h1>

      <section className="calculator-imc-3" aria-label="Calculator IMC">
        <div className="calculator-imc-4" role="group" aria-label="Unități de măsură">
          <button
            type="button"
            className={`calculator-imc-5 ${unit === "metric" ? "calculator-imc-5-active" : ""}`}
            onClick={() => setUnit("metric")}
            aria-pressed={unit === "metric"}
          >
            kg / cm
          </button>
          <button
            type="button"
            className={`calculator-imc-5 ${unit === "imperial" ? "calculator-imc-5-active" : ""}`}
            onClick={() => setUnit("imperial")}
            aria-pressed={unit === "imperial"}
          >
            lb / ft
          </button>
        </div>

        <div className="calculator-imc-6">
          <div className="calculator-imc-7">
            <label htmlFor="imc-weight" className="calculator-imc-8">
              Greutate ({unit === "metric" ? "kg" : "lb"})
            </label>
            <input
              id="imc-weight"
              type="number"
              step="any"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={`calculator-imc-9 ${weightError ? "calculator-imc-9-error" : ""}`}
              aria-invalid={!!weightError}
              aria-describedby="imc-weight-error"
              placeholder={unit === "metric" ? "ex: 72.5" : "ex: 160"}
            />
            <p id="imc-weight-error" className="calculator-imc-10" role="alert">
              {weightError}
            </p>
          </div>

          <div className="calculator-imc-7">
            <label htmlFor="imc-height" className="calculator-imc-8">
              Înălțime ({unit === "metric" ? "cm" : "ft"})
            </label>
            <input
              id="imc-height"
              type="number"
              step="any"
              inputMode="decimal"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className={`calculator-imc-9 ${heightError ? "calculator-imc-9-error" : ""}`}
              aria-invalid={!!heightError}
              aria-describedby="imc-height-error"
              placeholder={unit === "metric" ? "ex: 175" : "ex: 5.9"}
            />
            <p id="imc-height-error" className="calculator-imc-10" role="alert">
              {heightError}
            </p>
          </div>
        </div>

        {isValid && bmi !== null && category && (
          <div className="calculator-imc-11" aria-live="polite">
            <p className="calculator-imc-12">{bmi.toFixed(1)} kg/m²</p>
            <span
              className="calculator-imc-13"
              style={{ backgroundColor: category.color }}
            >
              {category.label}
            </span>

            <div className="calculator-imc-14" aria-hidden="true">
              <div
                className="calculator-imc-15"
                style={{ left: `${markerPos}%` }}
              />
            </div>

            <div className="calculator-imc-16">
              <div className="calculator-imc-17">
                <p className="calculator-imc-18">Interval greutate sănătoasă</p>
                <p className="calculator-imc-19">
                  {minHealthyKg.toFixed(1)} kg – {maxHealthyKg.toFixed(1)} kg
                </p>
              </div>
              <div className="calculator-imc-17">
                <p className="calculator-imc-18">Diferență recomandată</p>
                <p className="calculator-imc-19">
                  {diffKg === 0
                    ? "Ești în intervalul optim"
                    : bmi < 18.5
                    ? `+${diffKg.toFixed(1)} kg de câștigat`
                    : `-${diffKg.toFixed(1)} kg de redus`}
                </p>
              </div>
              <div className="calculator-imc-17">
                <p className="calculator-imc-18">Formula BMI utilizată</p>
                <p className="calculator-imc-19">
                  {weightKg.toFixed(1)} / ({heightM.toFixed(2)})² = {bmi.toFixed(1)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="calculator-imc-21"
            >
              Resetează
            </button>
          </div>
        )}
      </section>

      <div className="calculator-imc-22">
        <p>
          Acest <strong>calculator IMC</strong> îți permite să afli rapid și gratuit
          rezultatul tău de <strong>calculator BMI</strong> sau <strong>BMI online</strong>,
          calculând automat valoarea pentru <strong>indice de masă corporală</strong> imediat
          ce completezi greutatea și înălțimea. Instrumentul funcționează și ca 
          <strong>calculator indice masa corporala</strong> și <strong>calculatorimc</strong> 
          modern, afișând instant categoria în care te încadrezi.
        </p>
        <p>
          Indiferent dacă dorești să verifici valori precum <strong>bmi 13</strong>, 
          <strong>bmi 16.5</strong>, <strong>bmi 18.5</strong>, <strong>imc 25</strong>, 
          <strong>imc 28</strong>, <strong>imc 30</strong>, <strong>imc 32</strong> sau 
          <strong>imc 35</strong>, platforma noastră calculează automat fără buton de
          trimitere. Poți schimba oricând între <strong>calcul bmi kg cm</strong> și unități
          imperiale (lb/ft).
        </p>

        <div className="calculator-imc-23">
          <svg
            width="100%"
            height="110"
            viewBox="0 0 600 110"
            role="img"
            aria-label="Scala vizuală pentru indicele de masă corporală"
          >
            <rect x="20" y="30" width="120" height="28" rx="6" fill="#0284c7" />
            <rect x="145" y="30" width="145" height="28" rx="6" fill="#16a34a" />
            <rect x="295" y="30" width="110" height="28" rx="6" fill="#eab308" />
            <rect x="410" y="30" width="170" height="28" rx="6" fill="#CE1126" />
            <text x="80" y="49" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle">&lt; 18.5</text>
            <text x="217" y="49" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle">18.5 – 24.9</text>
            <text x="350" y="49" fill="#0f172a" fontSize="13" fontWeight="700" textAnchor="middle">25 – 29.9</text>
            <text x="495" y="49" fill="#ffffff" fontSize="13" fontWeight="700" textAnchor="middle">≥ 30</text>
            <text x="80" y="80" fill="#334155" fontSize="12" textAnchor="middle">Subponderal</text>
            <text x="217" y="80" fill="#334155" fontSize="12" textAnchor="middle">Normal</text>
            <text x="350" y="80" fill="#334155" fontSize="12" textAnchor="middle">Supraponderal</text>
            <text x="495" y="80" fill="#334155" fontSize="12" textAnchor="middle">Obezitate</text>
          </svg>
        </div>

        <h2>Cum funcționează calculare IMC și formula BMI kg cm</h2>
        <p>
          Procedura de <strong>calcul bmi</strong> și <strong>calculeaza bmi</strong> se
          bazează pe ecuația standard: <strong>formula bmi kg cm</strong> sau 
          <strong>calcul imc formula</strong> împarte masa corporală în kilograme la pătratul
          înălțimii exprimate în metri. Prin <strong>imc calculare</strong> automată, elimini
          erorile manuale și vezi imediat <strong>indicele de masa</strong> exact.
        </p>
        <p>
          Fie că îl cauți drept <strong>imc calculator</strong>, <strong>bodymass</strong>, 
          <strong>bmi index kalkulator</strong>, <strong>kalkolator bmi</strong> sau 
          <strong>bmi calculator 2</strong>, același principiu matematic guvernează 
          <strong>calcularea indicelui de masa corporala</strong> la nivel mondial.
        </p>

        <h2>Interpretarea valorilor pentru indicele de masa corporala</h2>
        <p>
          Atunci când efectuezi <strong>calcul indice masa corporala</strong> sau 
          <strong>calculare indice corporal</strong>, rezultatul se compară cu pragurile
          OMS. Un <strong>imc indice</strong> sub 18.5 semnalează subponderalitate, iar
          intervalul dintre 18.5 și 24.9 indică echilibru optim.
        </p>
        <p>
          Valorile <strong>imc 25</strong> – 29.9 indică supraponderabilitate, în timp ce 
          <strong>imc 30</strong>, <strong>imc 32</strong> și <strong>imc 35</strong> 
          semnalează grade crescânde de obezitate ce merită atenție medicală.
        </p>

        <h2>De ce să folosești acest calculator pentru calcul masa</h2>
        <p>
          Instrumentul oferă <strong>calculeaza imc</strong> și 
          <strong>calculeaza indice masa corporala</strong> în timp real, cu suport complet
          pentru valori zecimale și comutare rapidă între unități. Este ideal pentru 
          <strong>calculare indice masa corporala</strong>, 
          <strong>calculare masa corporala</strong> și 
          <strong>calcul indice masă corporală</strong> oriunde te-ai afla.
        </p>
        <p>
          Designul clar, optimizat pentru mobil și accesibilitate 100%, garantează o
          experiență rapidă, fără elemente inutile.
        </p>

        <h2>Sfaturi utile pentru menținerea unui IMC sănătos</h2>
        <p>
          Folosește constant acest <strong>indice masa corporala</strong> calculator pentru
          a urmări evoluția pe termen lung. Asociază alimentația echilibrată cu mișcarea
          regulată și monitorizează și circumferința taliei.
        </p>
        <p>
          Dacă valoarea obținută te îngrijorează, discută cu un specialist în nutriție pentru
          un plan adaptat stilului tău de viață.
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
        <a href="/ro/calcul-imc-femei">
          Calculator IMC Femei
        </a>
        <a href="/ro/calcul-imc-barbati">
          Calculator IMC Bărbați
        </a>
        <a href="/ro/calculator-indice-masa-corporala-in-functie-de-varsta">
          Calculator IMC în Funcție de Vârstă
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

      <section className="calculator-imc-24" aria-label="Întrebări frecvente">
        <h2>Întrebări frecvente despre Calculator IMC</h2>
        {roCalculatorImcFaqs.map((faq, idx) => (
          <div key={idx} className="calculator-imc-25">
            <h3 className="calculator-imc-26">
              <button
                type="button"
                className="calculator-imc-27"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <p className="calculator-imc-28">{faq.answer}</p>}
          </div>
        ))}
      </section>
    </main>
  );
}
