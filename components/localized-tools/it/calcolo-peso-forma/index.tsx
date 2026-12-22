"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcoloPesoFormaFaqs } from "./faq";
import "./style.css";

export default function CalcoloPesoFormaTool() {

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("uomo");
  const [waist, setWaist] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);


  const h = parseFloat(height);
  const w = parseFloat(weight);
  const a = parseFloat(age);
  const waistNum = parseFloat(waist);
  const isHeightValid = Number.isFinite(h) && h >= 120 && h <= 230;
  const isWeightValid = Number.isFinite(w) && w > 20 && w < 300;
  const isAgeValid = Number.isFinite(a) && a >= 18 && a <= 120;
  const isComplete = isHeightValid && isWeightValid && isAgeValid;
  const hM = h / 100;
  const bmi = isComplete ? w / (hM * hM) : null;
  const ageAdj = isComplete ? (a > 50 ? 1.02 : a < 30 ? 0.98 : 1) : 1;
  const shapeWeight = isComplete ? (sex === "donna" ? (h - 100) * 0.85 : (h - 100) * 0.9) * ageAdj : null;
  const whtr = isComplete && Number.isFinite(waistNum) && waistNum > 30 ? waistNum / h : null;
  const diffShape = shapeWeight !== null ? w - shapeWeight : null;


  const handleReset = () => {
    setHeight("");
    setWeight("");
    setAge("");
    
    setWaist("");
    
    
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = shapeWeight !== null ? `Peso forma: ${shapeWeight.toFixed(1)} kg` : "";
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <section className="calcolo-peso-forma-1" aria-label="Calcolo Peso Forma">
      <h1 className="calcolo-peso-forma-2">Calcolo Peso Forma e Intervallo Sano per Età</h1>

      <div className="calcolo-peso-forma-3">
        <div className="calcolo-peso-forma-4">

          <div className="calcolo-peso-forma-5"><label className="calcolo-peso-forma-6" htmlFor="calcolo-peso-forma-h">Altezza (cm)</label><input id="calcolo-peso-forma-h" className="calcolo-peso-forma-7" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="es. 172" />{!isHeightValid && <span className="calcolo-peso-forma-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolo-peso-forma-5"><label className="calcolo-peso-forma-6" htmlFor="calcolo-peso-forma-w">Peso attuale (kg)</label><input id="calcolo-peso-forma-w" className="calcolo-peso-forma-7" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="es. 71" />{!isWeightValid && <span className="calcolo-peso-forma-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolo-peso-forma-5"><label className="calcolo-peso-forma-6" htmlFor="calcolo-peso-forma-a">Età</label><input id="calcolo-peso-forma-a" className="calcolo-peso-forma-7" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="es. 35" />{!isAgeValid && <span className="calcolo-peso-forma-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolo-peso-forma-5"><label className="calcolo-peso-forma-6" htmlFor="calcolo-peso-forma-s">Sesso</label><select id="calcolo-peso-forma-s" className="calcolo-peso-forma-8" value={sex} onChange={(e) => setSex(e.target.value)}><option value="uomo">Uomo</option><option value="donna">Donna</option></select></div>
          <div className="calcolo-peso-forma-5"><label className="calcolo-peso-forma-6" htmlFor="calcolo-peso-forma-v">Circonferenza vita (cm, opzionale)</label><input id="calcolo-peso-forma-v" className="calcolo-peso-forma-7" type="number" value={waist} onChange={(e) => setWaist(e.target.value)} placeholder="es. 80" /></div>

        </div>

        {!isComplete && (
          <div className="calcolo-peso-forma-9" role="alert">
            Per favore completa il tuo input
          </div>
        )}

        {isComplete && (
          <div className="calcolo-peso-forma-10" aria-live="polite">

          <p><strong>Peso forma stimato:</strong> {shapeWeight?.toFixed(1)} kg (Differenza: {diffShape !== null && diffShape > 0 ? `+${diffShape.toFixed(1)}` : diffShape?.toFixed(1)} kg)</p>
          <p><strong>BMI:</strong> {bmi?.toFixed(1)} — <strong>Intervallo sano:</strong> {(18.5 * hM * hM).toFixed(1)} – {(24.9 * hM * hM).toFixed(1)} kg</p>
          {whtr !== null && <p><strong>Rapporto vita/altezza:</strong> {whtr.toFixed(2)}</p>}

            <div className="calcolo-peso-forma-11">
              <button type="button" className="calcolo-peso-forma-12" onClick={handleCopy}>
                {copied ? "Copiato" : "Copia"}
              </button>
              <button type="button" className="calcolo-peso-forma-12" onClick={() => window.print()}>
                Stampa
              </button>
              <button type="button" className="calcolo-peso-forma-12" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="calcolo-peso-forma-17">
        Questo strumento per calcolo peso forma, peso forma calcolo, peso forma donna e calcolare il peso forma elabora i dati in tempo reale.
      </p>
      <p className="calcolo-peso-forma-17">
        Tutti i calcoli avvengono localmente nel browser con supporto completo all'accessibilità e nessun valore numerico preimpostato.
      </p>

      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='180' viewBox='0 0 800 180'%3E%3Crect width='266' height='180' fill='%23008c45'/%3E%3Crect x='266' width='268' height='180' fill='%23f8fafc'/%3E%3Crect x='534' width='266' height='180' fill='%23cd212a'/%3E%3Ctext x='400' y='102' font-family='Arial,sans-serif' font-size='32' font-weight='bold' text-anchor='middle' fill='%230f172a'%3EGuida Salute e Benessere%3C/text%3E%3C/svg%3E"
        alt="Calcolo Peso Forma - illustrazione informativa"
        className="calcolo-peso-forma-18"
        loading="lazy"
      />

      <div className="calcolo-peso-forma-15">
        <h2 className="calcolo-peso-forma-16">Guida pratica: calcolo peso forma</h2>
        <p className="calcolo-peso-forma-17">L'utilizzo di calcolo peso forma permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-forma-17">Confrontare peso forma calcolo con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolo-peso-forma-16">Guida pratica: peso forma calcolo</h2>
        <p className="calcolo-peso-forma-17">L'utilizzo di peso forma calcolo permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-forma-17">Confrontare peso forma donna con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolo-peso-forma-16">Guida pratica: peso forma donna</h2>
        <p className="calcolo-peso-forma-17">L'utilizzo di peso forma donna permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-forma-17">Confrontare calcolare il peso forma con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolo-peso-forma-16">Guida pratica: calcolare il peso forma</h2>
        <p className="calcolo-peso-forma-17">L'utilizzo di calcolare il peso forma permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-forma-17">Confrontare peso forma uomo con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
      </div>

{/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Anche questi calcolatori potrebbero esserti utili:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolatore-bmi">Calcolatore BMI</a>
        <a href="/it/calcolo-peso-ideale">Calcolo Peso Ideale</a>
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

      <div className="calcolo-peso-forma-19">
        {calcoloPesoFormaFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="calcolo-peso-forma-20">
              <h3>
                <button
                  type="button"
                  className="calcolo-peso-forma-21"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="calcolo-peso-forma-22">{item.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
