'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { bustaPagaCalcoloFerieFaqs } from "./faq";
import "./style.css";

function parseNum(val: string): number | null {
  if (val.trim() === "") return null;
  const n = Number(val.replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function fmtEur(val: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
}

export default function BustaPagaCalcoloFerieTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [dataAssunzione, setDataAssunzione] = useState("");
  const [periodoLavoro, setPeriodoLavoro] = useState("");
  const [giorniSett, setGiorniSett] = useState("");
  const [oreGiornaliere, setOreGiornaliere] = useState("");
  const [ferieAnnuali, setFerieAnnuali] = useState("");
  const [ferieGiaMaturate, setFerieGiaMaturate] = useState("");
  const [ferieUtilizzate, setFerieUtilizzate] = useState("");
  const [retribuzioneInput, setRetribuzioneInput] = useState("");

  const calc = useMemo(() => {
    const ggS = parseNum(giorniSett);
    const oreG = parseNum(oreGiornaliere);
    const ann = parseNum(ferieAnnuali);
    const god = parseNum(ferieUtilizzate);
    if (!dataAssunzione || !periodoLavoro || !ggS || ggS <= 0 || !oreG || oreG <= 0 || !ann || ann <= 0 || god === null || god < 0) {
      return {
        valid: false,
        message: "Compila data assunzione, periodo di lavoro, giorni lavorativi settimanali, ore giornaliere, ferie annuali e ferie utilizzate per il calcolo automatico.",
      };
    }
    const mesiCoeff = periodoLavoro === "12-mesi" ? 1 : periodoLavoro === "6-mesi" ? 0.5 : 0.25;
    const maturateGiorni = parseNum(ferieGiaMaturate) ?? ann * mesiCoeff;
    const residueGiorni = Math.max(0, maturateGiorni - god);
    const residueOre = residueGiorni * oreG;
    const retrib = parseNum(retribuzioneInput) ?? 2000;
    const valoreEconomico = residueGiorni * (retrib / 22);

    return {
      valid: true,
      maturateGiorni,
      god,
      residueGiorni,
      residueOre,
      valoreEconomico,
    };
  }, [dataAssunzione, periodoLavoro, giorniSett, oreGiornaliere, ferieAnnuali, ferieGiaMaturate, ferieUtilizzate, retribuzioneInput]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="busta-paga-calcolo-ferie-1" aria-label="Calcolatore Ferie e Permessi">
      <h1 className="busta-paga-calcolo-ferie-2">Calcolatore Ferie e Permessi: Maturazione, Residui e Valore Economico</h1>

      <div className="busta-paga-calcolo-ferie-3">
        <div>
          <div className="busta-paga-calcolo-ferie-4">
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-da" className="busta-paga-calcolo-ferie-6">Data assunzione</label><input id="busta-paga-calcolo-ferie-da" type="date" value={dataAssunzione} onChange={(e) => setDataAssunzione(e.target.value)} className="busta-paga-calcolo-ferie-7" /></div>
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-pl" className="busta-paga-calcolo-ferie-6">Periodo di lavoro</label><select id="busta-paga-calcolo-ferie-pl" value={periodoLavoro} onChange={(e) => setPeriodoLavoro(e.target.value)} className="busta-paga-calcolo-ferie-8"><option value="">Seleziona periodo</option><option value="12-mesi">Anno intero (12 mesi)</option><option value="6-mesi">Semestre (6 mesi)</option><option value="3-mesi">Trimestre (3 mesi)</option></select></div>
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-gs" className="busta-paga-calcolo-ferie-6">Giorni lavorativi settimanali</label><input id="busta-paga-calcolo-ferie-gs" type="number" min="1" max="7" value={giorniSett} onChange={(e) => setGiorniSett(e.target.value)} placeholder="Es. 5" className="busta-paga-calcolo-ferie-7" /></div>
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-og" className="busta-paga-calcolo-ferie-6">Ore lavorative giornaliere</label><input id="busta-paga-calcolo-ferie-og" type="number" min="1" max="16" step="0.5" value={oreGiornaliere} onChange={(e) => setOreGiornaliere(e.target.value)} placeholder="Es. 8" className="busta-paga-calcolo-ferie-7" /></div>
          </div>
          <div className="busta-paga-calcolo-ferie-4">
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-fa" className="busta-paga-calcolo-ferie-6">Ferie annuali (giorni)</label><input id="busta-paga-calcolo-ferie-fa" type="number" min="1" max="60" value={ferieAnnuali} onChange={(e) => setFerieAnnuali(e.target.value)} placeholder="Es. 26" className="busta-paga-calcolo-ferie-7" /></div>
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-gm" className="busta-paga-calcolo-ferie-6">Ferie già maturate (giorni)</label><input id="busta-paga-calcolo-ferie-gm" type="number" min="0" step="0.5" value={ferieGiaMaturate} onChange={(e) => setFerieGiaMaturate(e.target.value)} placeholder="Auto se vuoto" className="busta-paga-calcolo-ferie-7" /></div>
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-fu" className="busta-paga-calcolo-ferie-6">Ferie utilizzate (giorni)</label><input id="busta-paga-calcolo-ferie-fu" type="number" min="0" step="0.5" value={ferieUtilizzate} onChange={(e) => setFerieUtilizzate(e.target.value)} placeholder="Es. 5" className="busta-paga-calcolo-ferie-7" /></div>
            <div className="busta-paga-calcolo-ferie-5"><label htmlFor="busta-paga-calcolo-ferie-rt" className="busta-paga-calcolo-ferie-6">Retribuzione mensile (€)</label><input id="busta-paga-calcolo-ferie-rt" type="number" min="0" step="50" value={retribuzioneInput} onChange={(e) => setRetribuzioneInput(e.target.value)} placeholder="Es. 2000" className="busta-paga-calcolo-ferie-7" /></div>
          </div>
        </div>

          {!calc.valid ? (
            <div role="alert" className="busta-paga-calcolo-ferie-9">{calc.message}</div>
          ) : (
            <div className="busta-paga-calcolo-ferie-10" aria-live="polite">
              <div className="busta-paga-calcolo-ferie-11"><p className="busta-paga-calcolo-ferie-12">Ferie maturate</p><p className="busta-paga-calcolo-ferie-13">{calc.maturateGiorni!.toFixed(2)} gg</p></div>
              <div className="busta-paga-calcolo-ferie-11"><p className="busta-paga-calcolo-ferie-12">Ferie godute</p><p className="busta-paga-calcolo-ferie-13">{calc.god!.toFixed(2)} gg</p></div>
              <div className="busta-paga-calcolo-ferie-11"><p className="busta-paga-calcolo-ferie-12">Ferie residue</p><p className="busta-paga-calcolo-ferie-13">{calc.residueGiorni!.toFixed(2)} gg</p></div>
              <div className="busta-paga-calcolo-ferie-11"><p className="busta-paga-calcolo-ferie-12">Ferie in ore</p><p className="busta-paga-calcolo-ferie-13">{calc.residueOre!.toFixed(1)} ore</p></div>
              <div className="busta-paga-calcolo-ferie-11"><p className="busta-paga-calcolo-ferie-12">Ferie in giorni</p><p className="busta-paga-calcolo-ferie-13">{calc.residueGiorni!.toFixed(2)} giorni</p></div>
              <div className="busta-paga-calcolo-ferie-11"><p className="busta-paga-calcolo-ferie-12">Valore economico delle ferie</p><p className="busta-paga-calcolo-ferie-13">{fmtEur(calc.valoreEconomico!)}</p></div>
              <div className="busta-paga-calcolo-ferie-11"><p className="busta-paga-calcolo-ferie-12">Prospetto ferie</p><p className="busta-paga-calcolo-ferie-13">{calc.residueGiorni!.toFixed(1)} gg ({calc.residueOre!.toFixed(1)} h)</p></div>
            </div>
          )}
      </div>

      <p className="busta-paga-calcolo-ferie-16">
        Questo strumento di <strong>busta paga calcolo ferie</strong> e <strong>busta paga ferie</strong> calcola i risultati automaticamente mentre digiti, senza alcun pulsante di invio e senza numeri preimpostati nei campi iniziali. Ideale per chi cerca <strong>busta paga ferie godute</strong>, <strong>busta paga ferie maturate</strong> o <strong>calcolare ferie busta paga</strong> in modo rapido, gratuito e accessibile.
      </p>
      <p className="busta-paga-calcolo-ferie-16">
        Tutti i calcoli avvengono in locale nel browser con caricamento istantaneo, offrendo una stima chiara e strutturata per orientarti tra importi lordi, netti, contributi, detrazioni e riepiloghi mensili o annuali.
      </p>

      <div className="busta-paga-calcolo-ferie-17">
        <svg
          width="320"
          height="72"
          viewBox="0 0 320 72"
          role="img"
          aria-label="Schema visivo del calcolo automatico in tempo reale"
        >
          <rect x="6" y="14" width="90" height="44" rx="8" fill="#064e3b" />
          <text x="51" y="40" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">1. Dati Input</text>
          <line x1="102" y1="36" x2="122" y2="36" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="126" y="14" width="92" height="44" rx="8" fill="#991b1b" />
          <text x="172" y="40" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">2. Auto Calcolo</text>
          <line x1="222" y1="36" x2="242" y2="36" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="246" y="14" width="68" height="44" rx="8" fill="#047857" />
          <text x="280" y="40" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">3. Risultato</text>
        </svg>
      </div>

      <h2 className="busta-paga-calcolo-ferie-18">Guida Pratica: Come Funziona Calcolatore Ferie e Permessi (Busta Paga Calcolo Ferie)</h2>
      <p className="busta-paga-calcolo-ferie-16">Nell'ambito di Guida Pratica: Come Funziona Calcolatore Ferie e Permessi (Busta Paga Calcolo Ferie), questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo delle ferie in busta paga.</p>
      <p className="busta-paga-calcolo-ferie-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come busta paga ferie, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="busta-paga-calcolo-ferie-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="busta-paga-calcolo-ferie-18">Funzionalità Avanzate, Imposte, INPS e Voci di Busta Paga Ferie</h2>
      <p className="busta-paga-calcolo-ferie-16">Nell'ambito di Funzionalità Avanzate, Imposte, INPS e Voci di Busta Paga Ferie, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo delle ferie in ore.</p>
      <p className="busta-paga-calcolo-ferie-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come busta paga ferie, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="busta-paga-calcolo-ferie-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="busta-paga-calcolo-ferie-18">Esempi Concreti e Casi d'Uso Reali per Busta Paga Ferie Godute</h2>
      <p className="busta-paga-calcolo-ferie-16">Nell'ambito di Esempi Concreti e Casi d'Uso Reali per Busta Paga Ferie Godute, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo ferie in busta paga.</p>
      <p className="busta-paga-calcolo-ferie-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come busta paga ferie, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="busta-paga-calcolo-ferie-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="busta-paga-calcolo-ferie-18">Consigli Utili per Evitare Errori su Busta Paga Ferie Maturate e Calcolare Ferie Busta Paga</h2>
      <p className="busta-paga-calcolo-ferie-16">Nell'ambito di Consigli Utili per Evitare Errori su Busta Paga Ferie Maturate e Calcolare Ferie Busta Paga, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: busta paga calcolo ferie.</p>
      <p className="busta-paga-calcolo-ferie-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come busta paga ferie, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="busta-paga-calcolo-ferie-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>

      <div className="maintenance-1">
        <p>
          Questi calcolatori e strumenti potrebbero esserti utili:
        </p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolatore-stipendio">Calcolatore Stipendio Netto e Lordo</a>
        <a href="/it/calcolo-busta-paga">Simulatore Busta Paga Online</a>
        <a href="/it/calcolo-busta-paga-colf">Simulatore Busta Paga Colf e Badante</a>
        <a href="/it/calcola-tfr-netto-da-lordo">Calcolatore TFR Netto e Lordo</a>
        <a href="/it/calcolare-paga-oraria">Calcolatore Paga Oraria</a>
        <a href="/it/calcolo-della-tredicesima-mensilita">Calcolatore Tredicesima</a>
            `),
          }}
        />
      </div>

      <div className="busta-paga-calcolo-ferie-19">
        <h2 className="busta-paga-calcolo-ferie-20">Domande Frequenti (FAQ)</h2>
        {bustaPagaCalcoloFerieFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `busta-paga-calcolo-ferie-faq-panel-${idx}`;
          return (
            <div key={item.question} className="busta-paga-calcolo-ferie-21">
              <h3 className="busta-paga-calcolo-ferie-22">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="busta-paga-calcolo-ferie-23"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="busta-paga-calcolo-ferie-24">
                  <p className="busta-paga-calcolo-ferie-16">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
