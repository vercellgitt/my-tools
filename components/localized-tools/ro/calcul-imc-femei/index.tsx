"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { roCalculImcFemeiFaqs } from "./faq";

function getCategory(bmi: number) {
  if (bmi < 18.5) return { label: "Subponderal", color: "#0284c7" };
  if (bmi < 25) return { label: "Greutate normală", color: "#16a34a" };
  if (bmi < 30) return { label: "Supraponderal", color: "#ca8a04" };
  if (bmi < 35) return { label: "Obezitate Gradul I", color: "#ea580c" };
  if (bmi < 40) return { label: "Obezitate Gradul II", color: "#dc2626" };
  return { label: "Obezitate Gradul III", color: "#991b1b" };
}

export default function CalculImcFemei() {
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
  const idealWeight = isValid ? 45.5 + 2.3 * Math.max(0, heightIn - 60) : 0;
  const diffKg = isValid ? wVal - idealWeight : 0;
  const markerPos = bmi !== null ? Math.min(98, Math.max(2, ((bmi - 12) / 30) * 100)) : 50;

  return (
    <main className="calcul-imc-femei-1">
      <h1 className="calcul-imc-femei-2">
        Calcul IMC Femei – Calculator IMC și Greutate Ideală pentru Femei
      </h1>

      <section className="calcul-imc-femei-3" aria-label="Calculator IMC Femei">
        <div className="calcul-imc-femei-6">
          <div className="calcul-imc-femei-7">
            <label htmlFor="femei-age" className="calcul-imc-femei-8">Vârstă (ani)</label>
            <input
              id="femei-age"
              type="number"
              step="any"
              inputMode="decimal"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className={`calcul-imc-femei-9 ${ageError ? "calcul-imc-femei-9-error" : ""}`}
              aria-invalid={!!ageError}
              aria-describedby="femei-age-error"
              placeholder="ex: 29"
            />
            <p id="femei-age-error" className="calcul-imc-femei-10" role="alert">{ageError}</p>
          </div>
          <div className="calcul-imc-femei-7">
            <label htmlFor="femei-weight" className="calcul-imc-femei-8">Greutate (kg)</label>
            <input
              id="femei-weight"
              type="number"
              step="any"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={`calcul-imc-femei-9 ${weightError ? "calcul-imc-femei-9-error" : ""}`}
              aria-invalid={!!weightError}
              aria-describedby="femei-weight-error"
              placeholder="ex: 60.5"
            />
            <p id="femei-weight-error" className="calcul-imc-femei-10" role="alert">{weightError}</p>
          </div>
          <div className="calcul-imc-femei-7">
            <label htmlFor="femei-height" className="calcul-imc-femei-8">Înălțime (cm)</label>
            <input
              id="femei-height"
              type="number"
              step="any"
              inputMode="decimal"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className={`calcul-imc-femei-9 ${heightError ? "calcul-imc-femei-9-error" : ""}`}
              aria-invalid={!!heightError}
              aria-describedby="femei-height-error"
              placeholder="ex: 165"
            />
            <p id="femei-height-error" className="calcul-imc-femei-10" role="alert">{heightError}</p>
          </div>
        </div>

        {isValid && bmi !== null && category && (
          <div className="calcul-imc-femei-11" aria-live="polite">
            <p className="calcul-imc-femei-12">{bmi.toFixed(1)} kg/m²</p>
            <span className="calcul-imc-femei-13" style={{ backgroundColor: category.color }}>
              {category.label}
            </span>
            <div className="calcul-imc-femei-14" aria-hidden="true">
              <div className="calcul-imc-femei-15" style={{ left: `${markerPos}%` }} />
            </div>
            <div className="calcul-imc-femei-16">
              <div className="calcul-imc-femei-17">
                <p className="calcul-imc-femei-18">Interval sănătos</p>
                <p className="calcul-imc-femei-19">{minHealthy.toFixed(1)} – {maxHealthy.toFixed(1)} kg</p>
              </div>
              <div className="calcul-imc-femei-17">
                <p className="calcul-imc-femei-18">Greutate ideală estimată</p>
                <p className="calcul-imc-femei-19">{idealWeight.toFixed(1)} kg</p>
              </div>
              <div className="calcul-imc-femei-17">
                <p className="calcul-imc-femei-18">Diferență față de ideal</p>
                <p className="calcul-imc-femei-19">
                  {diffKg === 0 ? "Exact greutatea ideală" : diffKg > 0 ? `+${diffKg.toFixed(1)} kg` : `${diffKg.toFixed(1)} kg`}
                </p>
              </div>
            </div>
            <div className="calcul-imc-femei-20">
              <strong>Notă privind sarcina:</strong> Valorile IMC nu se aplică în mod standard femeilor
              însărcinate sau celor care alăptează. Consultă medicul obstetrician pentru monitorizarea
              adecvată a greutății în sarcină.
            </div>
            <button type="button" onClick={() => { setAge(""); setWeight(""); setHeight(""); }} className="calcul-imc-femei-21">
              Resetează
            </button>
          </div>
        )}
      </section>

      <div className="calcul-imc-femei-22">
        <p>
          Acest instrument de <strong>calcul IMC femei</strong> oferă o evaluare automată și rapidă
          a greutății corporale. Indiferent dacă folosești un <strong>calculator imc femei</strong> 
          sau cauți <strong>calcul bmi femei</strong>, vei obține imediat rezultatul exact,
          greutatea ideală estimată și diferența recomandată.
        </p>
        <p>
          Poți folosi funcția <strong>calculeaza bmi femei</strong> și 
          <strong>calculeaza imc femei</strong> oricând fără apăsarea unui buton suplimentar.
        </p>

        <h2>Cum se interpretează rezultatele din calculator IMC femei</h2>
        <p>
          Indicele de masă corporală pentru femei urmează aceleași praguri internaționale OMS:
          sub 18.5 semnifică subponderalitate, iar 18.5–24.9 reprezintă intervalul normal.
        </p>
        <p>
          În plus, estimarea greutății ideale folosește formula Devine adaptată pentru constituția
          feminină, oferind un reper practic pentru obiectivele de sănătate.
        </p>

        <h2>Diferențele fiziologice în calcul BMI femei</h2>
        <p>
          În general, femeile au un procent natural de țesut adipos mai ridicat față de bărbați
          la aceeași valoare IMC, datorită factorilor hormonali și reproductivi.
        </p>
        <p>
          De aceea, pe lângă IMC, este util să urmărești și circumferința taliei și nivelul de
          energie zilnic.
        </p>

        <h2>Limitări ale IMC în sarcină și alăptare</h2>
        <p>
          Pe durata sarcinii, creșterea în greutate este un proces fiziologic normal și necesar.
          Un <strong>calcul imc femei</strong> standard nu reflectă dezvoltarea fătului.
        </p>
        <p>
          Pentru recomandări personalizate, discută întotdeauna cu medicul specialist.
        </p>

        <h2>Sfaturi pentru menținerea greutății ideale la femei</h2>
        <p>
          Combină exercițiile aerobice cu antrenamentele de rezistență ușoare și o dietă bogată
          în proteine, fibre și micronutrienți esențiali.
        </p>
        <p>
          Monitorizează evoluția lunar și folosește instrumentul nostru gratuit ori de câte ori
          ai nevoie de o verificare rapidă.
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

      <section className="calcul-imc-femei-24" aria-label="Întrebări frecvente">
        <h2>Întrebări frecvente despre Calcul IMC Femei</h2>
        {roCalculImcFemeiFaqs.map((faq, idx) => (
          <div key={idx} className="calcul-imc-femei-25">
            <h3 className="calcul-imc-femei-26">
              <button
                type="button"
                className="calcul-imc-femei-27"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <p className="calcul-imc-femei-28">{faq.answer}</p>}
          </div>
        ))}
      </section>
    </main>
  );
}
