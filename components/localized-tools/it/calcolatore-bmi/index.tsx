"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcolatoreBmiFaqs } from "./faq";
import "./style.css";

export default function CalcolatoreBmiTool() {

  const [height, setHeight] = useState("");
  const [heightUnit, setHeightUnit] = useState<"cm" | "m">("cm");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);


  const heightM = heightUnit === "m" ? parseFloat(height) : parseFloat(height) / 100;
  const weightNum = parseFloat(weight);
  const ageNum = parseFloat(age);
  const isHeightValid = Number.isFinite(heightM) && heightM > 0.5 && heightM < 2.6;
  const isWeightValid = Number.isFinite(weightNum) && weightNum > 15 && weightNum < 350;
  const isAgeValid = Number.isFinite(ageNum) && ageNum >= 1 && ageNum <= 120;
  const isComplete = isHeightValid && isWeightValid && isAgeValid;
  const bmi = isComplete ? weightNum / (heightM * heightM) : null;
  const minHealthy = isComplete ? 18.5 * heightM * heightM : null;
  const maxHealthy = isComplete ? 24.9 * heightM * heightM : null;
  const classification = bmi === null ? "" : bmi < 18.5 ? "Sottopeso" : bmi < 25 ? "Normopeso" : bmi < 30 ? "Sovrappeso" : "Obesità";


  const handleReset = () => {
    setHeight("");
    setWeight("");
    setAge("");
    setSex("");
    
    
    
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = bmi !== null ? `BMI: ${bmi.toFixed(1)} (${classification})` : "";
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <section className="calcolatore-bmi-1" aria-label="Calcolatore BMI">
      <h1 className="calcolatore-bmi-2">Calcolatore BMI e Indice di Massa Corporea (IMC)</h1>

      <div className="calcolatore-bmi-3">
        <div className="calcolatore-bmi-4">

          <div className="calcolatore-bmi-5">
            <label className="calcolatore-bmi-6" htmlFor="calcolatore-bmi-h">Altezza ({heightUnit})</label>
            <input id="calcolatore-bmi-h" className="calcolatore-bmi-7" type="number" step="any" value={height} onChange={(e) => setHeight(e.target.value)} placeholder={heightUnit === "cm" ? "es. 175" : "es. 1.75"} />
            {!isHeightValid && <span className="calcolatore-bmi-warn" role="alert">Per favore completa il tuo input</span>}
          </div>
          <div className="calcolatore-bmi-5">
            <label className="calcolatore-bmi-6" htmlFor="calcolatore-bmi-u">Unità altezza</label>
            <select id="calcolatore-bmi-u" className="calcolatore-bmi-8" value={heightUnit} onChange={(e) => setHeightUnit(e.target.value as "cm" | "m")}>
              <option value="cm">cm</option>
              <option value="m">m</option>
            </select>
          </div>
          <div className="calcolatore-bmi-5">
            <label className="calcolatore-bmi-6" htmlFor="calcolatore-bmi-w">Peso (kg)</label>
            <input id="calcolatore-bmi-w" className="calcolatore-bmi-7" type="number" step="any" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="es. 70" />
            {!isWeightValid && <span className="calcolatore-bmi-warn" role="alert">Per favore completa il tuo input</span>}
          </div>
          <div className="calcolatore-bmi-5">
            <label className="calcolatore-bmi-6" htmlFor="calcolatore-bmi-a">Età</label>
            <input id="calcolatore-bmi-a" className="calcolatore-bmi-7" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="es. 30" />
            {!isAgeValid && <span className="calcolatore-bmi-warn" role="alert">Per favore completa il tuo input</span>}
          </div>
          <div className="calcolatore-bmi-5">
            <label className="calcolatore-bmi-6" htmlFor="calcolatore-bmi-s">Sesso (opzionale)</label>
            <select id="calcolatore-bmi-s" className="calcolatore-bmi-8" value={sex} onChange={(e) => setSex(e.target.value)}>
              <option value="">Seleziona</option>
              <option value="uomo">Uomo</option>
              <option value="donna">Donna</option>
            </select>
          </div>

        </div>

        {!isComplete && (
          <div className="calcolatore-bmi-9" role="alert">
            Per favore completa il tuo input
          </div>
        )}

        {isComplete && bmi !== null && (
          <div className="calcolatore-bmi-10" aria-live="polite">

          <p><strong>BMI / IMC:</strong> {bmi.toFixed(1)} — <strong>{classification}</strong></p>
          <p><strong>Intervallo peso sano:</strong> {minHealthy?.toFixed(1)} kg – {maxHealthy?.toFixed(1)} kg</p>
          <p><strong>Formula BMI:</strong> Peso (kg) / Altezza (m)²</p>
          <div className="calcolatore-bmi-13" role="img" aria-label="Scala BMI interattiva" />
          <table className="calcolatore-bmi-14"><thead><tr><th>Categoria</th><th>Intervallo BMI</th></tr></thead><tbody><tr><td>Sottopeso</td><td>&lt; 18.5</td></tr><tr><td>Normopeso</td><td>18.5 – 24.9</td></tr><tr><td>Sovrappeso</td><td>25.0 – 29.9</td></tr><tr><td>Obesità</td><td>&ge; 30.0</td></tr></tbody></table>

            <div className="calcolatore-bmi-11">
              <button type="button" className="calcolatore-bmi-12" onClick={handleCopy}>
                {copied ? "Copiato" : "Copia"}
              </button>
              <button type="button" className="calcolatore-bmi-12" onClick={() => window.print()}>
                Stampa
              </button>
              <button type="button" className="calcolatore-bmi-12" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="calcolatore-bmi-17">
        Questo strumento per calcolo bmi, calcolatore imc, calcolatore bmi e indice di massa corporea elabora i dati in tempo reale.
      </p>
      <p className="calcolatore-bmi-17">
        Tutti i calcoli avvengono localmente nel browser con supporto completo all'accessibilità e nessun valore numerico preimpostato.
      </p>

      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='180' viewBox='0 0 800 180'%3E%3Crect width='266' height='180' fill='%23008c45'/%3E%3Crect x='266' width='268' height='180' fill='%23f8fafc'/%3E%3Crect x='534' width='266' height='180' fill='%23cd212a'/%3E%3Ctext x='400' y='102' font-family='Arial,sans-serif' font-size='32' font-weight='bold' text-anchor='middle' fill='%230f172a'%3EGuida Salute e Benessere%3C/text%3E%3C/svg%3E"
        alt="Calcolatore BMI - illustrazione informativa"
        className="calcolatore-bmi-18"
        loading="lazy"
      />

      <div className="calcolatore-bmi-15">
        <h2 className="calcolatore-bmi-16">Guida pratica: calcolo bmi</h2>
        <p className="calcolatore-bmi-17">L'utilizzo di calcolo bmi permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-bmi-17">Confrontare calcolatore imc con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolatore-bmi-16">Guida pratica: calcolatore imc</h2>
        <p className="calcolatore-bmi-17">L'utilizzo di calcolatore imc permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-bmi-17">Confrontare calcolatore bmi con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolatore-bmi-16">Guida pratica: calcolatore bmi</h2>
        <p className="calcolatore-bmi-17">L'utilizzo di calcolatore bmi permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-bmi-17">Confrontare indice di massa corporea con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolatore-bmi-16">Guida pratica: indice di massa corporea</h2>
        <p className="calcolatore-bmi-17">L'utilizzo di indice di massa corporea permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-bmi-17">Confrontare imc calcolo con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
      </div>

{/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Anche questi calcolatori potrebbero esserti utili:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolo-peso-ideale">Calcolo Peso Ideale</a>
        <a href="/it/calcolo-peso-forma">Calcolo Peso Forma</a>
        <a href="/it/calcolatore-massa-grassa">Calcolatore Massa Grassa</a>
        <a href="/it/calcolare-deficit-calorico">Calcolatore Deficit Calorico</a>
        <a href="/it/calcolatore-stipendio">Calcolatore Stipendio</a>
        <a href="/it/calcolo-busta-paga">Calcolo Busta Paga</a>
        <a href="/it/calcolo-busta-paga-colf">Calcolo Busta Paga Colf</a>
        <a href="/it/calcola-tfr-netto-da-lordo">Calcola TFR Netto da Lordo</a>
        <a href="/it/busta-paga-calcolo-ferie">Busta Paga Calcolo Ferie</a>
        <a href="/it/calcolare-paga-oraria">Calcolare Paga Oraria</a>
        <a href="/it/calcolo-della-tredicesima-mensilita">Calcolo della Tredicesima Mensilità</a>
      `)
          }}
        />
      </div>

      <div className="calcolatore-bmi-19">
        {calcolatoreBmiFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="calcolatore-bmi-20">
              <h3>
                <button
                  type="button"
                  className="calcolatore-bmi-21"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="calcolatore-bmi-22">{item.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
