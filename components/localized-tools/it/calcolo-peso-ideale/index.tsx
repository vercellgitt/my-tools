"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcoloPesoIdealeFaqs } from "./faq";
import "./style.css";

export default function CalcoloPesoIdealeTool() {

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("uomo");
  const [frame, setFrame] = useState("media");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);


  const h = parseFloat(height);
  const w = parseFloat(weight);
  const a = parseFloat(age);
  const isHeightValid = Number.isFinite(h) && h >= 120 && h <= 230;
  const isWeightValid = Number.isFinite(w) && w > 20 && w < 300;
  const isAgeValid = Number.isFinite(a) && a >= 18 && a <= 120;
  const isComplete = isHeightValid && isWeightValid && isAgeValid;
  const hIn = h / 2.54;
  const overIn = Math.max(0, hIn - 60);
  const devine = isComplete ? (sex === "donna" ? 45.5 + 2.3 * overIn : 50 + 2.3 * overIn) : null;
  const robinson = isComplete ? (sex === "donna" ? 49 + 1.7 * overIn : 52 + 1.9 * overIn) : null;
  const miller = isComplete ? (sex === "donna" ? 53.1 + 1.36 * overIn : 56.2 + 1.41 * overIn) : null;
  const lorentz = isComplete ? (sex === "donna" ? h - 100 - (h - 150) / 2.5 : h - 100 - (h - 150) / 4) : null;
  const factor = frame === "piccola" ? 0.95 : frame === "grande" ? 1.05 : 1;
  const ideal = lorentz !== null ? lorentz * factor : null;
  const diff = ideal !== null ? w - ideal : null;


  const handleReset = () => {
    setHeight("");
    setWeight("");
    setAge("");
    
    
    
    
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = ideal !== null ? `Peso ideale: ${ideal.toFixed(1)} kg` : "";
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <section className="calcolo-peso-ideale-1" aria-label="Calcolo Peso Ideale">
      <h1 className="calcolo-peso-ideale-2">Calcolo Peso Ideale Online con Formule Mediche</h1>

      <div className="calcolo-peso-ideale-3">
        <div className="calcolo-peso-ideale-4">

          <div className="calcolo-peso-ideale-5"><label className="calcolo-peso-ideale-6" htmlFor="calcolo-peso-ideale-h">Altezza (cm)</label><input id="calcolo-peso-ideale-h" className="calcolo-peso-ideale-7" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="es. 175" />{!isHeightValid && <span className="calcolo-peso-ideale-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolo-peso-ideale-5"><label className="calcolo-peso-ideale-6" htmlFor="calcolo-peso-ideale-w">Peso attuale (kg)</label><input id="calcolo-peso-ideale-w" className="calcolo-peso-ideale-7" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="es. 78" />{!isWeightValid && <span className="calcolo-peso-ideale-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolo-peso-ideale-5"><label className="calcolo-peso-ideale-6" htmlFor="calcolo-peso-ideale-a">Età</label><input id="calcolo-peso-ideale-a" className="calcolo-peso-ideale-7" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="es. 32" />{!isAgeValid && <span className="calcolo-peso-ideale-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolo-peso-ideale-5"><label className="calcolo-peso-ideale-6" htmlFor="calcolo-peso-ideale-s">Sesso</label><select id="calcolo-peso-ideale-s" className="calcolo-peso-ideale-8" value={sex} onChange={(e) => setSex(e.target.value)}><option value="uomo">Uomo</option><option value="donna">Donna</option></select></div>
          <div className="calcolo-peso-ideale-5"><label className="calcolo-peso-ideale-6" htmlFor="calcolo-peso-ideale-f">Corporatura (opzionale)</label><select id="calcolo-peso-ideale-f" className="calcolo-peso-ideale-8" value={frame} onChange={(e) => setFrame(e.target.value)}><option value="piccola">Piccola</option><option value="media">Media</option><option value="grande">Grande</option></select></div>

        </div>

        {!isComplete && (
          <div className="calcolo-peso-ideale-9" role="alert">
            Per favore completa il tuo input
          </div>
        )}

        {isComplete && (
          <div className="calcolo-peso-ideale-10" aria-live="polite">

          <p><strong>Peso ideale stimato:</strong> {ideal?.toFixed(1)} kg (Differenza: {diff !== null && diff > 0 ? `+${diff.toFixed(1)}` : diff?.toFixed(1)} kg)</p>
          <table className="calcolo-peso-ideale-14"><thead><tr><th>Formula</th><th>Peso stimato (kg)</th></tr></thead><tbody><tr><td>Lorentz</td><td>{lorentz?.toFixed(1)}</td></tr><tr><td>Devine</td><td>{devine?.toFixed(1)}</td></tr><tr><td>Robinson</td><td>{robinson?.toFixed(1)}</td></tr><tr><td>Miller</td><td>{miller?.toFixed(1)}</td></tr></tbody></table>

            <div className="calcolo-peso-ideale-11">
              <button type="button" className="calcolo-peso-ideale-12" onClick={handleCopy}>
                {copied ? "Copiato" : "Copia"}
              </button>
              <button type="button" className="calcolo-peso-ideale-12" onClick={() => window.print()}>
                Stampa
              </button>
              <button type="button" className="calcolo-peso-ideale-12" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="calcolo-peso-ideale-17">
        Questo strumento per calcolo peso ideale, calcola peso ideale, calcolo del peso ideale e calcolare il peso ideale elabora i dati in tempo reale.
      </p>
      <p className="calcolo-peso-ideale-17">
        Tutti i calcoli avvengono localmente nel browser con supporto completo all'accessibilità e nessun valore numerico preimpostato.
      </p>

      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='180' viewBox='0 0 800 180'%3E%3Crect width='266' height='180' fill='%23008c45'/%3E%3Crect x='266' width='268' height='180' fill='%23f8fafc'/%3E%3Crect x='534' width='266' height='180' fill='%23cd212a'/%3E%3Ctext x='400' y='102' font-family='Arial,sans-serif' font-size='32' font-weight='bold' text-anchor='middle' fill='%230f172a'%3EGuida Salute e Benessere%3C/text%3E%3C/svg%3E"
        alt="Calcolo Peso Ideale - illustrazione informativa"
        className="calcolo-peso-ideale-18"
        loading="lazy"
      />

      <div className="calcolo-peso-ideale-15">
        <h2 className="calcolo-peso-ideale-16">Guida pratica: calcolo peso ideale</h2>
        <p className="calcolo-peso-ideale-17">L'utilizzo di calcolo peso ideale permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-ideale-17">Confrontare calcola peso ideale con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolo-peso-ideale-16">Guida pratica: calcola peso ideale</h2>
        <p className="calcolo-peso-ideale-17">L'utilizzo di calcola peso ideale permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-ideale-17">Confrontare calcolo del peso ideale con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolo-peso-ideale-16">Guida pratica: calcolo del peso ideale</h2>
        <p className="calcolo-peso-ideale-17">L'utilizzo di calcolo del peso ideale permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-ideale-17">Confrontare calcolare il peso ideale con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolo-peso-ideale-16">Guida pratica: calcolare il peso ideale</h2>
        <p className="calcolo-peso-ideale-17">L'utilizzo di calcolare il peso ideale permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolo-peso-ideale-17">Confrontare calcolatore di peso ideale con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
      </div>

{/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Anche questi calcolatori potrebbero esserti utili:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolatore-bmi">Calcolatore BMI</a>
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

      <div className="calcolo-peso-ideale-19">
        {calcoloPesoIdealeFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="calcolo-peso-ideale-20">
              <h3>
                <button
                  type="button"
                  className="calcolo-peso-ideale-21"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="calcolo-peso-ideale-22">{item.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
