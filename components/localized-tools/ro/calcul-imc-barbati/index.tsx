"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { roCalculImcBarbatiFaqs } from "./faq";

function getCategory(bmi: number) {
  if (bmi < 18.5) return { label: "Subponderal", color: "#0284c7" };
  if (bmi < 25) return { label: "Greutate normală", color: "#16a34a" };
  if (bmi < 30) return { label: "Supraponderal", color: "#ca8a04" };
  if (bmi < 35) return { label: "Obezitate Gradul I", color: "#ea580c" };
  if (bmi < 40) return { label: "Obezitate Gradul II", color: "#dc2626" };
  return { label: "Obezitate Gradul III", color: "#991b1b" };
}

export default function CalculImcBarbati() {
  const [age, setAge] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const aVal = parseFloat(age);
  const wVal = parseFloat(weight);
  const hVal = parseFloat(height);

  const ageError = age.trim() === "" ? "Te rugăm să completezi vârsta." : isNaN(aVal) || aVal < 18 ? "Te rugăm să introduci o vârstă validă (minim 18 ani)." : "";
  const weightError = weight.trim() === "" ? "Te rugăm să completezi greutatea." : isNaN(wVal) || wVal <= 0 ? "Te rugăm să introduci o greutate validă." : "";
  const heightError = height.trim() === "" ? "Te rugăm să completezi înălțimea." : isNaN(hVal) || hVal <= 0 ? "Te rugăm să introduci o înălțime validă." : "";

  const isValid = !ageError && !weightError && !heightError;
  const heightM = hVal / 100;
  const bmi = isValid ? wVal / (heightM * heightM) : null;
  const category = bmi !== null ? getCategory(bmi) : null;
  const minHealthy = isValid ? 18.5 * heightM * heightM : 0;
  const maxHealthy = isValid ? 24.9 * heightM * heightM : 0;
  const heightIn = hVal / 2.54;
  const idealWeight = isValid ? 50 + 2.3 * Math.max(0, heightIn - 60) : 0;
  const diffKg = isValid ? wVal - idealWeight : 0;
  const markerPos = bmi !== null ? Math.min(98, Math.max(2, ((bmi - 12) / 30) * 100)) : 50;

  return (
    <main className="calcul-imc-barbati-1">
      <h1 className="calcul-imc-barbati-2">
        Calcul IMC Bărbați – Calculator IMC și Greutate Ideală pentru Bărbați
      </h1>

      <section className="calcul-imc-barbati-3" aria-label="Calculator IMC Bărbați">
        <div className="calcul-imc-barbati-6">
          <div className="calcul-imc-barbati-7">
            <label htmlFor="barbati-age" className="calcul-imc-barbati-8">Vârstă (ani)</label>
            <input
              id="barbati-age"
              type="number"
              step="any"
              inputMode="decimal"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className={`calcul-imc-barbati-9 ${ageError ? "calcul-imc-barbati-9-error" : ""}`}
              aria-invalid={!!ageError}
              aria-describedby="barbati-age-error"
              placeholder="ex: 32"
            />
            <p id="barbati-age-error" className="calcul-imc-barbati-10" role="alert">{ageError}</p>
          </div>
          <div className="calcul-imc-barbati-7">
            <label htmlFor="barbati-weight" className="calcul-imc-barbati-8">Greutate (kg)</label>
            <input
              id="barbati-weight"
              type="number"
              step="any"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={`calcul-imc-barbati-9 ${weightError ? "calcul-imc-barbati-9-error" : ""}`}
              aria-invalid={!!weightError}
              aria-describedby="barbati-weight-error"
              placeholder="ex: 82"
            />
            <p id="barbati-weight-error" className="calcul-imc-barbati-10" role="alert">{weightError}</p>
          </div>
          <div className="calcul-imc-barbati-7">
            <label htmlFor="barbati-height" className="calcul-imc-barbati-8">Înălțime (cm)</label>
            <input
              id="barbati-height"
              type="number"
              step="any"
              inputMode="decimal"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className={`calcul-imc-barbati-9 ${heightError ? "calcul-imc-barbati-9-error" : ""}`}
              aria-invalid={!!heightError}
              aria-describedby="barbati-height-error"
              placeholder="ex: 180"
            />
            <p id="barbati-height-error" className="calcul-imc-barbati-10" role="alert">{heightError}</p>
          </div>
        </div>

        {isValid && bmi !== null && category && (
          <div className="calcul-imc-barbati-11" aria-live="polite">
            <p className="calcul-imc-barbati-12">{bmi.toFixed(1)} kg/m²</p>
            <span className="calcul-imc-barbati-13" style={{ backgroundColor: category.color }}>
              {category.label}
            </span>
            <div className="calcul-imc-barbati-14" aria-hidden="true">
              <div className="calcul-imc-barbati-15" style={{ left: `${markerPos}%` }} />
            </div>
            <div className="calcul-imc-barbati-16">
              <div className="calcul-imc-barbati-17">
                <p className="calcul-imc-barbati-18">Interval sănătos</p>
                <p className="calcul-imc-barbati-19">{minHealthy.toFixed(1)} – {maxHealthy.toFixed(1)} kg</p>
              </div>
              <div className="calcul-imc-barbati-17">
                <p className="calcul-imc-barbati-18">Greutate ideală estimată</p>
                <p className="calcul-imc-barbati-19">{idealWeight.toFixed(1)} kg</p>
              </div>
              <div className="calcul-imc-barbati-17">
                <p className="calcul-imc-barbati-18">Diferență față de ideal</p>
                <p className="calcul-imc-barbati-19">
                  {diffKg === 0 ? "Exact greutatea ideală" : diffKg > 0 ? `+${diffKg.toFixed(1)} kg` : `${diffKg.toFixed(1)} kg`}
                </p>
              </div>
            </div>
            <div className="calcul-imc-barbati-20">
              <strong>Notă privind masa musculară:</strong> Bărbații cu masă musculară dezvoltată
              (sportivi, antrenament cu greutăți) pot obține un IMC peste 25 fără a avea exces de
              grăsime corporală. Evaluați și circumferința taliei pentru precizie sporită.
            </div>
            <button type="button" onClick={() => { setAge(""); setWeight(""); setHeight(""); }} className="calcul-imc-barbati-21">
              Resetează
            </button>
          </div>
        )}
      </section>

      <div className="calcul-imc-barbati-22">
        <p>
          Acest instrument de <strong>calcul imc barbati</strong> oferă instantaneu rezultatul
          indicelui de masă corporală, categoria și estimarea greutății ideale pentru bărbați
          adulți. Completează vârsta, greutatea și înălțimea pentru rezultate automate.
        </p>
        <p>
          Fără butoane inutile și cu validare clară în limba română, acest 
          <strong>calculator imc barbati</strong> este ideal pentru monitorizarea sănătății.
        </p>

        <h2>Cum se interpretează valorile din calcul IMC bărbați</h2>
        <p>
          Valorile IMC între 18.5 și 24.9 indică o greutate sănătoasă, în timp ce peste 25
          sugerează supraponderabilitate. Greutatea ideală estimată este calculată cu formula
          Devine pentru bărbați.
        </p>
        <p>
          Aceasta oferă un reper util atunci când îți stabilești obiectivele de slăbire sau de
          menținere.
        </p>

        <h2>Limitarea masei musculare în IMC masculin</h2>
        <p>
          Deoarece mușchii sunt mai denși decât țesutul adipos, un sportiv poate avea un IMC
          clasificat drept supraponderal, deși procentul său de grăsime este scăzut.
        </p>
        <p>
          De aceea recomandăm corelarea rezultatului cu circumferința taliei și analiza compoziției
          corporale.
        </p>

        <h2>Importanța monitorizării periodice</h2>
        <p>
          Verificarea regulată a IMC ajută la depistarea timpurie a tendințelor de creștere
          ponderală și susține prevenția cardiovasculară.
        </p>
        <p>
          Poți reveni oricând pe această pagină pentru o evaluare rapidă și gratuită.
        </p>

        <h2>Recomandări pentru un stil de viață echilibrat</h2>
        <p>
          Alimentația echilibrată, hidratarea corectă, somnul de calitate și activitatea fizică
          regulată sunt pilonii unei greutăți sănătoase pe termen lung.
        </p>
        <p>
          Pentru un plan personalizat, consultă un medic specialist sau un nutriționist.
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

      <section className="calcul-imc-barbati-24" aria-label="Întrebări frecvente">
        <h2>Întrebări frecvente despre Calcul IMC Bărbați</h2>
        {roCalculImcBarbatiFaqs.map((faq, idx) => (
          <div key={idx} className="calcul-imc-barbati-25">
            <h3 className="calcul-imc-barbati-26">
              <button
                type="button"
                className="calcul-imc-barbati-27"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <p className="calcul-imc-barbati-28">{faq.answer}</p>}
          </div>
        ))}
      </section>
    </main>
  );
}
