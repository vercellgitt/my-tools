"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcolatoreDeficitCaloricoFaqs } from "./faq";
import "./style.css";

export default function CalcolatoreDeficitCaloricoTool() {

  const [age, setAge] = useState("");
  const [sex, setSex] = useState("uomo");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [targetWeight, setTargetWeight] = useState("");
  const [activity, setActivity] = useState("1.55");
  const [weeklyLoss, setWeeklyLoss] = useState("0.5");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);


  const a = parseFloat(age);
  const h = parseFloat(height);
  const w = parseFloat(weight);
  const tw = parseFloat(targetWeight);
  const act = parseFloat(activity);
  const loss = parseFloat(weeklyLoss);
  const isAgeValid = Number.isFinite(a) && a >= 18;
  const isHeightValid = Number.isFinite(h) && h > 100;
  const isWeightValid = Number.isFinite(w) && w > 30;
  const isTargetWeightValid = Number.isFinite(tw) && tw > 30;
  const isComplete = isAgeValid && isHeightValid && isWeightValid && isTargetWeightValid && Number.isFinite(loss) && loss > 0;
  const bmr = isComplete ? 10 * w + 6.25 * h - 5 * a + (sex === "uomo" ? 5 : -161) : null;
  const tdee = bmr !== null ? bmr * act : null;
  const dailyDeficit = loss * (7700 / 7);
  const targetKcal = tdee !== null ? Math.max(1200, tdee - dailyDeficit) : null;
  const weeks = isComplete && w > tw ? (w - tw) / loss : null;


  const handleReset = () => {
    setHeight("");
    setWeight("");
    setAge("");
    
    
    
    setTargetWeight("");
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = targetKcal !== null ? `Target: ${targetKcal.toFixed(0)} kcal/giorno` : "";
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <section className="calcolare-deficit-calorico-1" aria-label="Calcolatore Deficit Calorico">
      <h1 className="calcolare-deficit-calorico-2">Calcolatore Deficit Calorico, BMR e TDEE Giornaliero</h1>

      <div className="calcolare-deficit-calorico-3">
        <div className="calcolare-deficit-calorico-4">

          <div className="calcolare-deficit-calorico-5"><label className="calcolare-deficit-calorico-6" htmlFor="calcolare-deficit-calorico-a">Età</label><input id="calcolare-deficit-calorico-a" className="calcolare-deficit-calorico-7" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="es. 30" />{!isAgeValid && <span className="calcolare-deficit-calorico-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolare-deficit-calorico-5"><label className="calcolare-deficit-calorico-6" htmlFor="calcolare-deficit-calorico-s">Sesso</label><select id="calcolare-deficit-calorico-s" className="calcolare-deficit-calorico-8" value={sex} onChange={(e) => setSex(e.target.value)}><option value="uomo">Uomo</option><option value="donna">Donna</option></select></div>
          <div className="calcolare-deficit-calorico-5"><label className="calcolare-deficit-calorico-6" htmlFor="calcolare-deficit-calorico-h">Altezza (cm)</label><input id="calcolare-deficit-calorico-h" className="calcolare-deficit-calorico-7" type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="es. 175" />{!isHeightValid && <span className="calcolare-deficit-calorico-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolare-deficit-calorico-5"><label className="calcolare-deficit-calorico-6" htmlFor="calcolare-deficit-calorico-w">Peso attuale (kg)</label><input id="calcolare-deficit-calorico-w" className="calcolare-deficit-calorico-7" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="es. 80" />{!isWeightValid && <span className="calcolare-deficit-calorico-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolare-deficit-calorico-5"><label className="calcolare-deficit-calorico-6" htmlFor="calcolare-deficit-calorico-t">Peso obiettivo (kg)</label><input id="calcolare-deficit-calorico-t" className="calcolare-deficit-calorico-7" type="number" value={targetWeight} onChange={(e) => setTargetWeight(e.target.value)} placeholder="es. 72" />{!isTargetWeightValid && <span className="calcolare-deficit-calorico-warn" role="alert">Per favore completa il tuo input</span>}</div>
          <div className="calcolare-deficit-calorico-5"><label className="calcolare-deficit-calorico-6" htmlFor="calcolare-deficit-calorico-l">Attività fisica</label><select id="calcolare-deficit-calorico-l" className="calcolare-deficit-calorico-8" value={activity} onChange={(e) => setActivity(e.target.value)}><option value="1.2">Sedentario</option><option value="1.375">Leggero</option><option value="1.55">Moderato</option><option value="1.725">Intenso</option></select></div>
          <div className="calcolare-deficit-calorico-5"><label className="calcolare-deficit-calorico-6" htmlFor="calcolare-deficit-calorico-o">Obiettivo settimanale (kg)</label><select id="calcolare-deficit-calorico-o" className="calcolare-deficit-calorico-8" value={weeklyLoss} onChange={(e) => setWeeklyLoss(e.target.value)}><option value="0.25">0.25 kg/sett</option><option value="0.5">0.5 kg/sett</option><option value="0.75">0.75 kg/sett</option></select></div>

        </div>

        {!isComplete && (
          <div className="calcolare-deficit-calorico-9" role="alert">
            Per favore completa il tuo input
          </div>
        )}

        {isComplete && (
          <div className="calcolare-deficit-calorico-10" aria-live="polite">

          <p><strong>BMR:</strong> {bmr?.toFixed(0)} kcal | <strong>TDEE (Mantenimento):</strong> {tdee?.toFixed(0)} kcal</p>
          <p><strong>Calorie giornaliere consigliate:</strong> {targetKcal?.toFixed(0)} kcal (Deficit: {dailyDeficit.toFixed(0)} kcal/giorno)</p>
          {weeks !== null && <p><strong>Durata stimata:</strong> {weeks.toFixed(1)} settimane</p>}

            <div className="calcolare-deficit-calorico-11">
              <button type="button" className="calcolare-deficit-calorico-12" onClick={handleCopy}>
                {copied ? "Copiato" : "Copia"}
              </button>
              <button type="button" className="calcolare-deficit-calorico-12" onClick={() => window.print()}>
                Stampa
              </button>
              <button type="button" className="calcolare-deficit-calorico-12" onClick={handleReset}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="calcolare-deficit-calorico-17">
        Questo strumento per calcolare deficit calorico, deficit calorico, calcolo bmr e calcolo tdee elabora i dati in tempo reale.
      </p>
      <p className="calcolare-deficit-calorico-17">
        Tutti i calcoli avvengono localmente nel browser con supporto completo all'accessibilità e nessun valore numerico preimpostato.
      </p>

      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='180' viewBox='0 0 800 180'%3E%3Crect width='266' height='180' fill='%23008c45'/%3E%3Crect x='266' width='268' height='180' fill='%23f8fafc'/%3E%3Crect x='534' width='266' height='180' fill='%23cd212a'/%3E%3Ctext x='400' y='102' font-family='Arial,sans-serif' font-size='32' font-weight='bold' text-anchor='middle' fill='%230f172a'%3EGuida Salute e Benessere%3C/text%3E%3C/svg%3E"
        alt="Calcolatore Deficit Calorico - illustrazione informativa"
        className="calcolare-deficit-calorico-18"
        loading="lazy"
      />

      <div className="calcolare-deficit-calorico-15">
        <h2 className="calcolare-deficit-calorico-16">Guida pratica: calcolare deficit calorico</h2>
        <p className="calcolare-deficit-calorico-17">L'utilizzo di calcolare deficit calorico permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolare-deficit-calorico-17">Confrontare deficit calorico con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolare-deficit-calorico-16">Guida pratica: deficit calorico</h2>
        <p className="calcolare-deficit-calorico-17">L'utilizzo di deficit calorico permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolare-deficit-calorico-17">Confrontare calcolo bmr con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolare-deficit-calorico-16">Guida pratica: calcolo bmr</h2>
        <p className="calcolare-deficit-calorico-17">L'utilizzo di calcolo bmr permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolare-deficit-calorico-17">Confrontare calcolo tdee con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
        <h2 className="calcolare-deficit-calorico-16">Guida pratica: calcolo tdee</h2>
        <p className="calcolare-deficit-calorico-17">L'utilizzo di calcolo tdee permette di ottenere una stima immediata senza ricorrere a calcoli manuali complessi o pulsanti di invio.</p>
        <p className="calcolare-deficit-calorico-17">Confrontare fabbisogno calorico giornaliero con le proprie abitudini quotidiane aiuta a individuare margini di miglioramento realistici e sostenibili.</p>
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
        <a href="/it/calcolatore-massa-grassa">Calcolatore Massa Grassa</a>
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

      <div className="calcolare-deficit-calorico-19">
        {calcolatoreDeficitCaloricoFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="calcolare-deficit-calorico-20">
              <h3>
                <button
                  type="button"
                  className="calcolare-deficit-calorico-21"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="calcolare-deficit-calorico-22">{item.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
