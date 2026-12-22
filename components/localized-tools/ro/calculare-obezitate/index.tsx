"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { roCalculareObezitateFaqs } from "./faq";

function getObesityClass(bmi: number) {
  if (bmi < 18.5) return { label: "Subponderal", color: "#0284c7" };
  if (bmi < 25) return { label: "Greutate normală", color: "#16a34a" };
  if (bmi < 30) return { label: "Supraponderal (Pre-obezitate)", color: "#ca8a04" };
  if (bmi < 35) return { label: "Obezitate Gradul I", color: "#ea580c" };
  if (bmi < 40) return { label: "Obezitate Gradul II", color: "#dc2626" };
  return { label: "Obezitate Gradul III (Morbidă)", color: "#991b1b" };
}

function getWaistRisk(waistCm: number, sex: "male" | "female") {
  if (sex === "male") {
    if (waistCm < 94) return { label: "Risc scăzut", color: "#16a34a" };
    if (waistCm <= 102) return { label: "Risc crescut", color: "#ca8a04" };
    return { label: "Risc substanțial crescut", color: "#CE1126" };
  }
  if (waistCm < 80) return { label: "Risc scăzut", color: "#16a34a" };
  if (waistCm <= 88) return { label: "Risc crescut", color: "#ca8a04" };
  return { label: "Risc substanțial crescut", color: "#CE1126" };
}

export default function CalculareObezitate() {
  const [sex, setSex] = useState<"male" | "female">("male");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [waist, setWaist] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const wVal = parseFloat(weight);
  const hVal = parseFloat(height);
  const tVal = parseFloat(waist);

  const weightError = weight.trim() === "" ? "Te rugăm să completezi greutatea." : isNaN(wVal) || wVal <= 0 ? "Introdu o greutate validă." : "";
  const heightError = height.trim() === "" ? "Te rugăm să completezi înălțimea." : isNaN(hVal) || hVal <= 0 ? "Introdu o înălțime validă." : "";
  const waistError = waist.trim() === "" ? "Te rugăm să completezi circumferința taliei." : isNaN(tVal) || tVal <= 0 ? "Introdu o valoare validă pentru talie." : "";

  const isValid = !weightError && !heightError && !waistError;
  const heightM = hVal / 100;
  const bmi = isValid ? wVal / (heightM * heightM) : null;
  const cls = bmi !== null ? getObesityClass(bmi) : null;
  const whtr = isValid ? tVal / hVal : 0;
  const waistRisk = isValid ? getWaistRisk(tVal, sex) : null;
  const minHealthy = isValid ? 18.5 * heightM * heightM : 0;
  const maxHealthy = isValid ? 24.9 * heightM * heightM : 0;
  const diffKg = isValid && bmi !== null ? (bmi > 24.9 ? wVal - maxHealthy : bmi < 18.5 ? minHealthy - wVal : 0) : 0;

  return (
    <main className="calculare-obezitate-1">
      <h1 className="calculare-obezitate-2">
        Calculare Obezitate – Clasificare Gradul I, II, III și Raport Talie-Înălțime
      </h1>

      <section className="calculare-obezitate-3" aria-label="Calculator Obezitate">
        <div className="calculare-obezitate-4" role="group" aria-label="Sex">
          <button
            type="button"
            className={`calculare-obezitate-5 ${sex === "male" ? "calculare-obezitate-5-active" : ""}`}
            onClick={() => setSex("male")}
            aria-pressed={sex === "male"}
          >
            Masculin
          </button>
          <button
            type="button"
            className={`calculare-obezitate-5 ${sex === "female" ? "calculare-obezitate-5-active" : ""}`}
            onClick={() => setSex("female")}
            aria-pressed={sex === "female"}
          >
            Feminin
          </button>
        </div>

        <div className="calculare-obezitate-6">
          <div className="calculare-obezitate-7">
            <label htmlFor="obez-weight" className="calculare-obezitate-8">Greutate (kg)</label>
            <input
              id="obez-weight"
              type="number"
              step="any"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={`calculare-obezitate-9 ${weightError ? "calculare-obezitate-9-error" : ""}`}
              aria-invalid={!!weightError}
              placeholder="ex: 95"
            />
            <p className="calculare-obezitate-10" role="alert">{weightError}</p>
          </div>

          <div className="calculare-obezitate-7">
            <label htmlFor="obez-height" className="calculare-obezitate-8">Înălțime (cm)</label>
            <input
              id="obez-height"
              type="number"
              step="any"
              inputMode="decimal"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className={`calculare-obezitate-9 ${heightError ? "calculare-obezitate-9-error" : ""}`}
              aria-invalid={!!heightError}
              placeholder="ex: 175"
            />
            <p className="calculare-obezitate-10" role="alert">{heightError}</p>
          </div>

          <div className="calculare-obezitate-7">
            <label htmlFor="obez-waist" className="calculare-obezitate-8">Circumferința taliei (cm)</label>
            <input
              id="obez-waist"
              type="number"
              step="any"
              inputMode="decimal"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              className={`calculare-obezitate-9 ${waistError ? "calculare-obezitate-9-error" : ""}`}
              aria-invalid={!!waistError}
              placeholder="ex: 98"
            />
            <p className="calculare-obezitate-10" role="alert">{waistError}</p>
          </div>
        </div>

        {isValid && bmi !== null && cls && waistRisk && (
          <div className="calculare-obezitate-11" aria-live="polite">
            <p className="calculare-obezitate-12">{bmi.toFixed(1)} kg/m²</p>
            <span className="calculare-obezitate-13" style={{ backgroundColor: cls.color }}>
              {cls.label}
            </span>

            <div className="calculare-obezitate-16">
              <div className="calculare-obezitate-17">
                <p className="calculare-obezitate-18">Raport talie-înălțime</p>
                <p className="calculare-obezitate-19">{whtr.toFixed(2)}</p>
              </div>
              <div className="calculare-obezitate-17">
                <p className="calculare-obezitate-18">Risc abdominal (talie)</p>
                <p className="calculare-obezitate-19" style={{ color: waistRisk.color }}>
                  {waistRisk.label}
                </p>
              </div>
              <div className="calculare-obezitate-17">
                <p className="calculare-obezitate-18">Interval greutate sănătoasă</p>
                <p className="calculare-obezitate-19">{minHealthy.toFixed(1)} – {maxHealthy.toFixed(1)} kg</p>
              </div>
              <div className="calculare-obezitate-17">
                <p className="calculare-obezitate-18">Diferență recomandată</p>
                <p className="calculare-obezitate-19">
                  {diffKg === 0 ? "Greutate optimă" : bmi > 24.9 ? `-${diffKg.toFixed(1)} kg` : `+${diffKg.toFixed(1)} kg`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { setWeight(""); setHeight(""); setWaist(""); }}
              className="calculare-obezitate-21"
            >
              Resetează
            </button>
          </div>
        )}
      </section>

      <div className="calculare-obezitate-22">
        <p>
          Acest instrument pentru <strong>calculare obezitate</strong> combină calculul IMC cu
          circumferința taliei și raportul talie-înălțime pentru a oferi o evaluare clară a
          gradului de obezitate și a riscului cardiometabolic.
        </p>
        <p>
          Primești automat clasificarea Gradul I, II sau III, alături de intervalul recomandat de
          greutate sănătoasă.
        </p>

        <h2>Clasificarea gradelor de obezitate (OMS)</h2>
        <p>
          Conform Organizației Mondiale a Sănătății, obezitatea începe de la IMC 30: Gradul I
          (30–34.9), Gradul II (35–39.9) și Gradul III (40 sau peste).
        </p>
        <p>
          Fiecare treaptă este marcată cu o culoare distinctă pentru o înțelegere imediată.
        </p>

        <h2>Rolul circumferinței taliei</h2>
        <p>
          Grăsimea abdominală viscerală are un impact mai puternic asupra sănătății decât greutatea
          totală. Valorile peste 94 cm (bărbați) sau 80 cm (femei) semnalează risc crescut.
        </p>
        <p>
          Măsurarea periodică a taliei completează perfect evaluarea IMC.
        </p>

        <h2>Raportul talie-înălțime (WHtR)</h2>
        <p>
          Ca regulă generală, un raport talie-înălțime sub 0,50 este considerat optim pentru
          majoritatea adulților.
        </p>
        <p>
          Un raport peste 0,50 sugerează necesitatea unor măsuri de reducere a țesutului adipos
          abdominal.
        </p>

        <h2>Pași practici pentru sănătate</h2>
        <p>
          Reducerea treptată a greutății cu 5–10% aduce beneficii semnificative tensiunii arteriale,
          glicemiei și nivelului de energie.
        </p>
        <p>
          Consultă medicul specialist pentru un program sigur și adaptat nevoilor tale.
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
        <a href="/ro/calculare-greutatea-ideala">
          Calculator Greutate Ideală
        </a>
            `),
          }}
        />
      </div>

      <section className="calculare-obezitate-24" aria-label="Întrebări frecvente">
        <h2>Întrebări frecvente despre Calcularea Obezității</h2>
        {roCalculareObezitateFaqs.map((faq, idx) => (
          <div key={idx} className="calculare-obezitate-25">
            <h3 className="calculare-obezitate-26">
              <button
                type="button"
                className="calculare-obezitate-27"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <p className="calculare-obezitate-28">{faq.answer}</p>}
          </div>
        ))}
      </section>
    </main>
  );
}
