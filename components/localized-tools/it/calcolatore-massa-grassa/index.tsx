"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcolatoreMassaGrassaFaqs } from "./faq";
import "./style.css";

export default function CalcolatoreMassaGrassaTool() {

  const [sex, setSex] = useState("uomo");
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [waist, setWaist] = useState("");
  const [neck, setNeck] = useState("");
  const [hip, setHip] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);


  const h = parseFloat(height);
  const w = parseFloat(weight);
  const a = parseFloat(age);
  const waistNum = parseFloat(waist);
  const neckNum = parseFloat(neck);
  const hipNum = parseFloat(hip);
  const isAgeValid = Number.isFinite(a) && a >= 18;
  const isHeightValid = Number.isFinite(h) && h > 100;
  const isWeightValid = Number.isFinite(w) && w > 20;
  const isWaistValid = Number.isFinite(waistNum) && waistNum > 30;
  const isNeckValid = Number.isFinite(neckNum) && neckNum > 15;
  const isHipValid = Number.isFinite(hipNum) && hipNum > 40;
  const baseOk = isHeightValid && isWeightValid && isAgeValid && isWaistValid && isNeckValid;
  const isComplete = sex === "donna" ? baseOk && isHipValid : baseOk;
  const navyFat = !isComplete ? null : sex === "uomo"
    ? 86.010 * Math.log10(waistNum - neckNum) - 70.041 * Math.log10(h) + 36.76
    : 163.205 * Math.log10(waistNum + hipNum - neckNum) - 97.684 * Math.log10(h) - 78.387;
  const bmi = isComplete ? w / ((h / 100) ** 2) : null;
  const deurenbergFat = bmi !== null ? 1.2 * bmi + 0.23 * a - (sex === "uomo" ? 16.2 : 5.4) : null;
  const fatMass = navyFat !== null ? (w * navyFat) / 100 : null;
  const leanMass = fatMass !== null ? w - fatMass : null;


  const handleReset = () => {
    setHeight("");
    setWeight("");
    setAge("");
    
    setWaist("");
    setNeck(""); setHip("");
    
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = navyFat !== null ? `Massa grassa: ${navyFat.toFixed(1)}%` : "";
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <section className="calcolatore-massa-grassa-1" aria-label="Calcolatore Massa Grassa">
      <h1 className="calcolatore-massa-grassa-2">Calcolatore Massa Grassa Corporea (US Navy & Deurenberg)</h1>

      <div className="calcolatore-massa-grassa-3">
        <div className="calcolatore-massa-grassa-4">

          <div className="calcolatore-massa-grassa-5"><label className="calcolatore-massa-grassa-6" htmlFor="calcolatore-massa-grassa-s">Sesso</label><select id="calcolatore-massa-grassa-s" className="calcolatore-massa-grassa-8" value={sex} onChange={(e) => setSex(e.target.value)}><option value="uomo">Uomo</option><option value="donna">Donna</option></select></div>
          <div className="calcolatore-massa-grassa-5"><label className="calcolatore-massa-grassa-6" htmlFor="calcolatore-massa-grassa-a">Età</label><input id="calcolatore-massa-grassa-a" className="calcolatore-massa-grassa-7" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="es. 30" />{!isAgeValid && <span className="calcolatore-massa-grassa-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolatore-massa-grassa-5"><label className="calcolatore-massa-grassa-6" htmlFor="calcolatore-massa-grassa-h">Altezza (cm)</label><input id="calcolatore-massa-grassa-h" className="calcolatore-massa-grassa-7" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="es. 175" />{!isHeightValid && <span className="calcolatore-massa-grassa-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolatore-massa-grassa-5"><label className="calcolatore-massa-grassa-6" htmlFor="calcolatore-massa-grassa-w">Peso (kg)</label><input id="calcolatore-massa-grassa-w" className="calcolatore-massa-grassa-7" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="es. 75" />{!isWeightValid && <span className="calcolatore-massa-grassa-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolatore-massa-grassa-5"><label className="calcolatore-massa-grassa-6" htmlFor="calcolatore-massa-grassa-v">Circonferenza vita (cm)</label><input id="calcolatore-massa-grassa-v" className="calcolatore-massa-grassa-7" type="number" value={waist} onChange={(e) => setWaist(e.target.value)} placeholder="es. 84" />{!isWaistValid && <span className="calcolatore-massa-grassa-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolatore-massa-grassa-5"><label className="calcolatore-massa-grassa-6" htmlFor="calcolatore-massa-grassa-c">Circonferenza collo (cm)</label><input id="calcolatore-massa-grassa-c" className="calcolatore-massa-grassa-7" type="number" value={neck} onChange={(e) => setNeck(e.target.value)} placeholder="es. 39" />{!isNeckValid && <span className="calcolatore-massa-grassa-warn" role="alert">Per favore completa il tuo input</span>}</div>
          {sex === "donna" && <div className="calcolatore-massa-grassa-5"><label className="calcolatore-massa-grassa-6" htmlFor="calcolatore-massa-grassa-f">Circonferenza fianchi (cm)</label><input id="calcolatore-massa-grassa-f" className="calcolatore-massa-grassa-7" type="number" value={hip} onChange={(e) => setHip(e.target.value)} placeholder="es. 98" />{!isHipValid && <span className="calcolatore-massa-grassa-warn" role="alert">Per favore completa il tuo input</span>}</div>}

        </div>

        {!isComplete && (
          <div className="calcolatore-massa-grassa-9" role="alert">
            Per favore completa il tuo input
          </div>
        )}

        {isComplete && (
          <div className="calcolatore-massa-grassa-10" aria-live="polite">

          <p><strong>Massa grassa (US Navy):</strong> {navyFat?.toFixed(1)}% — <strong>Deurenberg:</strong> {deurenbergFat?.toFixed(1)}%</p>
          <p><strong>Massa grassa:</strong> {fatMass?.toFixed(1)} kg | <strong>Massa magra:</strong> {leanMass?.toFixed(1)} kg | <strong>BMI:</strong> {bmi?.toFixed(1)}</p>

            <div className="calcolatore-massa-grassa-11">
              <button type="button" className="calcolatore-massa-grassa-12" onClick={handleCopy}>
                {copied ? "Copiato" : "Copia"}
              </button>
              <button type="button" className="calcolatore-massa-grassa-12" onClick={() => window.print()}>
                Stampa
              </button>
              <button type="button" className="calcolatore-massa-grassa-12" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="calcolatore-massa-grassa-17">
        Questo strumento per calcolo massa grassa, calcolare massa grassa, calcola la massa grassa e calcolatore di massa grassa elabora i dati in tempo reale.
      </p>
      <p className="calcolatore-massa-grassa-17">
        Tutti i calcoli avvengono localmente nel browser con supporto completo all'accessibilità e nessun valore numerico preimpostato.
      </p>

      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='180' viewBox='0 0 800 180'%3E%3Crect width='266' height='180' fill='%23008c45'/%3E%3Crect x='266' width='268' height='180' fill='%23f8fafc'/%3E%3Crect x='534' width='266' height='180' fill='%23cd212a'/%3E%3Ctext x='400' y='102' font-family='Arial,sans-serif' font-size='32' font-weight='bold' text-anchor='middle' fill='%230f172a'%3EGuida Salute e Benessere%3C/text%3E%3C/svg%3E"
        alt="Calcolatore Massa Grassa - illustrazione informativa"
        className="calcolatore-massa-grassa-18"
        loading="lazy"
      />

      <div className="calcolatore-massa-grassa-15">
        <h2 className="calcolatore-massa-grassa-16">Guida pratica: calcolo massa grassa</h2>
        <p className="calcolatore-massa-grassa-17">L'utilizzo di calcolo massa grassa permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-massa-grassa-17">Confrontare calcolare massa grassa con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolatore-massa-grassa-16">Guida pratica: calcolare massa grassa</h2>
        <p className="calcolatore-massa-grassa-17">L'utilizzo di calcolare massa grassa permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-massa-grassa-17">Confrontare calcola la massa grassa con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolatore-massa-grassa-16">Guida pratica: calcola la massa grassa</h2>
        <p className="calcolatore-massa-grassa-17">L'utilizzo di calcola la massa grassa permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-massa-grassa-17">Confrontare calcolatore di massa grassa con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolatore-massa-grassa-16">Guida pratica: calcolatore di massa grassa</h2>
        <p className="calcolatore-massa-grassa-17">L'utilizzo di calcolatore di massa grassa permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolatore-massa-grassa-17">Confrontare calcolo della massa grassa con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
      </div>

{/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Anche questi calcolatori potrebbero esserti utili:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolatore-bmi">Calcolatore BMI</a>
        <a href="/it/calcolo-peso-ideale">Calcolo Peso Ideale</a>
        <a href="/it/calcolo-peso-forma">Calcolo Peso Forma</a>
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

      <div className="calcolatore-massa-grassa-19">
        {calcolatoreMassaGrassaFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="calcolatore-massa-grassa-20">
              <h3>
                <button
                  type="button"
                  className="calcolatore-massa-grassa-21"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="calcolatore-massa-grassa-22">{item.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
