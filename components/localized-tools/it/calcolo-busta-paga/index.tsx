'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcoloBustaPagaFaqs } from "./faq";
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

export default function CalcoloBustaPagaTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [retribuzioneLorda, setRetribuzioneLorda] = useState("");
  const [periodoPaga, setPeriodoPaga] = useState("");
  const [ccnl, setCcnl] = useState("");
  const [regioneComune, setRegioneComune] = useState("");
  const [giorniLavorati, setGiorniLavorati] = useState("");
  const [oreLavorate, setOreLavorate] = useState("");
  const [contributiInpsInput, setContributiInpsInput] = useState("");
  const [detrazioniInput, setDetrazioniInput] = useState("");
  const [bonusInput, setBonusInput] = useState("");
  const [ferieInput, setFerieInput] = useState("");
  const [conguaglioIrpef, setConguaglioIrpef] = useState("");
  const [mensilitaExtra, setMensilitaExtra] = useState("");

  const calc = useMemo(() => {
    const lordo = parseNum(retribuzioneLorda);
    const gg = parseNum(giorniLavorati);
    const ore = parseNum(oreLavorate);
    if (!lordo || lordo <= 0 || !periodoPaga || !ccnl || !regioneComune.trim() || !gg || gg <= 0 || !ore || ore <= 0) {
      return {
        valid: false,
        message: "Compila retribuzione lorda, periodo paga, CCNL, regione/comune, giorni lavorati e ore lavorate per visualizzare automaticamente la simulazione della busta paga.",
      };
    }
    const bonus = parseNum(bonusInput) ?? 0;
    const ferieVal = (parseNum(ferieInput) ?? 0) * (lordo / Math.max(1, gg));
    const extraRateo = mensilitaExtra === "13" ? lordo / 12 : mensilitaExtra === "14" ? (lordo * 2) / 12 : 0;
    const totaleCompetenze = lordo + bonus + ferieVal + extraRateo;
    const contributi = parseNum(contributiInpsInput) ?? totaleCompetenze * 0.0919;
    const imponibile = Math.max(0, totaleCompetenze - contributi);
    const detrazioni = parseNum(detrazioniInput) ?? 115;
    const conguaglio = parseNum(conguaglioIrpef) ?? 0;
    const irpef = Math.max(0, imponibile * 0.25 - detrazioni + conguaglio);
    const totaleTrattenute = contributi + irpef;
    const netta = Math.max(0, totaleCompetenze - totaleTrattenute);

    return {
      valid: true,
      netta,
      lordo,
      irpef,
      contributi,
      detrazioni,
      totaleCompetenze,
      totaleTrattenute,
    };
  }, [retribuzioneLorda, periodoPaga, ccnl, regioneComune, giorniLavorati, oreLavorate, contributiInpsInput, detrazioniInput, bonusInput, ferieInput, conguaglioIrpef, mensilitaExtra]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="calcolo-busta-paga-1" aria-label="Simulatore Busta Paga Online">
      <h1 className="calcolo-busta-paga-2">Simulatore Busta Paga Online: Calcolo Netto, IRPEF e Trattenute</h1>

      <div className="calcolo-busta-paga-3">
        <div>
          <div className="calcolo-busta-paga-4">
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-rl" className="calcolo-busta-paga-6">Retribuzione lorda (€)</label><input id="calcolo-busta-paga-rl" type="number" min="0" step="10" value={retribuzioneLorda} onChange={(e) => setRetribuzioneLorda(e.target.value)} placeholder="Es. 2200" className="calcolo-busta-paga-7" /></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-pp" className="calcolo-busta-paga-6">Periodo paga</label><select id="calcolo-busta-paga-pp" value={periodoPaga} onChange={(e) => setPeriodoPaga(e.target.value)} className="calcolo-busta-paga-8"><option value="">Seleziona periodo</option><option value="Mensile">Mensile</option><option value="Settimanale">Settimanale</option></select></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-cc" className="calcolo-busta-paga-6">CCNL</label><select id="calcolo-busta-paga-cc" value={ccnl} onChange={(e) => setCcnl(e.target.value)} className="calcolo-busta-paga-8"><option value="">Seleziona CCNL</option><option value="Commercio">Commercio</option><option value="Metalmeccanico">Metalmeccanico</option><option value="Terziario">Terziario</option></select></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-rc" className="calcolo-busta-paga-6">Regione e Comune</label><input id="calcolo-busta-paga-rc" type="text" value={regioneComune} onChange={(e) => setRegioneComune(e.target.value)} placeholder="Es. Lombardia - Bergamo" className="calcolo-busta-paga-7" /></div>
          </div>
          <div className="calcolo-busta-paga-4">
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-gl" className="calcolo-busta-paga-6">Giorni lavorati</label><input id="calcolo-busta-paga-gl" type="number" min="1" max="31" value={giorniLavorati} onChange={(e) => setGiorniLavorati(e.target.value)} placeholder="Es. 22" className="calcolo-busta-paga-7" /></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-ol" className="calcolo-busta-paga-6">Ore lavorate</label><input id="calcolo-busta-paga-ol" type="number" min="1" max="300" value={oreLavorate} onChange={(e) => setOreLavorate(e.target.value)} placeholder="Es. 176" className="calcolo-busta-paga-7" /></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-ci" className="calcolo-busta-paga-6">Contributi INPS (€)</label><input id="calcolo-busta-paga-ci" type="number" min="0" step="5" value={contributiInpsInput} onChange={(e) => setContributiInpsInput(e.target.value)} placeholder="Auto se vuoto" className="calcolo-busta-paga-7" /></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-dt" className="calcolo-busta-paga-6">Detrazioni (€)</label><input id="calcolo-busta-paga-dt" type="number" min="0" step="5" value={detrazioniInput} onChange={(e) => setDetrazioniInput(e.target.value)} placeholder="Es. 115" className="calcolo-busta-paga-7" /></div>
          </div>
          <div className="calcolo-busta-paga-4">
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-bn" className="calcolo-busta-paga-6">Bonus (€)</label><input id="calcolo-busta-paga-bn" type="number" min="0" step="10" value={bonusInput} onChange={(e) => setBonusInput(e.target.value)} placeholder="Es. 100" className="calcolo-busta-paga-7" /></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-fr" className="calcolo-busta-paga-6">Ferie (giorni/ore)</label><input id="calcolo-busta-paga-fr" type="number" min="0" step="0.5" value={ferieInput} onChange={(e) => setFerieInput(e.target.value)} placeholder="Es. 2" className="calcolo-busta-paga-7" /></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-cg" className="calcolo-busta-paga-6">Conguaglio IRPEF (€)</label><input id="calcolo-busta-paga-cg" type="number" step="5" value={conguaglioIrpef} onChange={(e) => setConguaglioIrpef(e.target.value)} placeholder="Es. 0 o -50" className="calcolo-busta-paga-7" /></div>
            <div className="calcolo-busta-paga-5"><label htmlFor="calcolo-busta-paga-me" className="calcolo-busta-paga-6">Tredicesima / Quattordicesima</label><select id="calcolo-busta-paga-me" value={mensilitaExtra} onChange={(e) => setMensilitaExtra(e.target.value)} className="calcolo-busta-paga-8"><option value="">Nessuna quota extra</option><option value="13">Rateo Tredicesima</option><option value="14">Ratei 13ª e 14ª</option></select></div>
          </div>
        </div>

          {!calc.valid ? (
            <div role="alert" className="calcolo-busta-paga-9">{calc.message}</div>
          ) : (
            <div className="calcolo-busta-paga-10" aria-live="polite">
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Busta paga simulata (Netto)</p><p className="calcolo-busta-paga-13">{fmtEur(calc.netta!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Retribuzione netta</p><p className="calcolo-busta-paga-13">{fmtEur(calc.netta!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Retribuzione lorda</p><p className="calcolo-busta-paga-13">{fmtEur(calc.lordo!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">IRPEF</p><p className="calcolo-busta-paga-13">{fmtEur(calc.irpef!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Contributi</p><p className="calcolo-busta-paga-13">{fmtEur(calc.contributi!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Trattenute</p><p className="calcolo-busta-paga-13">{fmtEur(calc.totaleTrattenute!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Detrazioni</p><p className="calcolo-busta-paga-13">{fmtEur(calc.detrazioni!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Totale competenze</p><p className="calcolo-busta-paga-13">{fmtEur(calc.totaleCompetenze!)}</p></div>
              <div className="calcolo-busta-paga-11"><p className="calcolo-busta-paga-12">Totale trattenute</p><p className="calcolo-busta-paga-13">{fmtEur(calc.totaleTrattenute!)}</p></div>
            </div>
          )}
      </div>

      <p className="calcolo-busta-paga-16">
        Questo strumento di <strong>calcolo busta paga</strong> e <strong>simulazione busta paga gratis</strong> calcola i risultati automaticamente mentre digiti, senza alcun pulsante di invio e senza numeri preimpostati nei campi iniziali. Ideale per chi cerca <strong>simulazione busta paga mensile</strong>, <strong>simulazione busta paga online</strong> o <strong>simulazione busta paga</strong> in modo rapido, gratuito e accessibile.
      </p>
      <p className="calcolo-busta-paga-16">
        Tutti i calcoli avvengono in locale nel browser con caricamento istantaneo, offrendo una stima chiara e strutturata per orientarti tra importi lordi, netti, contributi, detrazioni e riepiloghi mensili o annuali.
      </p>

      <div className="calcolo-busta-paga-17">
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

      <h2 className="calcolo-busta-paga-18">Guida Pratica: Come Funziona Simulatore Busta Paga Online (Calcolo Busta Paga)</h2>
      <p className="calcolo-busta-paga-16">Nell'ambito di Guida Pratica: Come Funziona Simulatore Busta Paga Online (Calcolo Busta Paga), questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: trattenute busta paga, calcolo trattenute busta paga, busta paga irpef, busta paga netta, busta paga dal netto al lordo, calcola busta paga dal lordo al netto, calcola netto in busta.</p>
      <p className="calcolo-busta-paga-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolare detrazioni lavoro dipendente, calcolare il netto in busta paga, calcolo busta netta, calcolo busta paga netta dal lordo, calcolo della busta paga dal lordo al netto, calcolo delle trattenute in busta paga, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-busta-paga-18">Funzionalità Avanzate, Imposte, INPS e Voci di Simulazione Busta Paga Gratis</h2>
      <p className="calcolo-busta-paga-16">Nell'ambito di Funzionalità Avanzate, Imposte, INPS e Voci di Simulazione Busta Paga Gratis, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo busta paga online, irpef busta paga, busta paga lorda, busta paga trattenute, busta paga ferie, calcola busta paga netta, calcola netto in busta paga.</p>
      <p className="calcolo-busta-paga-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolare irpef busta paga, calcolare una busta paga, calcolo busta paga dal lordo al netto, calcolo buste paghe, calcolo della busta paga netta, trattenute in busta paga, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-busta-paga-18">Esempi Concreti e Casi d'Uso Reali per Simulazione Busta Paga Mensile</h2>
      <p className="calcolo-busta-paga-16">Nell'ambito di Esempi Concreti e Casi d'Uso Reali per Simulazione Busta Paga Mensile, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: busta paga calcolo, busta paga calcolo irpef, busta paga lorda e netta, busta paga da lordo a netto, busta paga ferie godute, calcola la busta paga, calcola tasse stipendio.</p>
      <p className="calcolo-busta-paga-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolare le trattenute in busta paga, calcolatore busta paga, calcolo busta paga dal netto al lordo, calcolo dal lordo al netto busta paga, calcolo della busta paga online, trattenute su busta paga, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-busta-paga-18">Consigli Utili per Evitare Errori su Simulazione Busta Paga Online e Simulazione Busta Paga</h2>
      <p className="calcolo-busta-paga-16">Nell'ambito di Consigli Utili per Evitare Errori su Simulazione Busta Paga Online e Simulazione Busta Paga, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo della busta paga, busta paga conguaglio irpef, busta paga lordo netto, busta paga dal lordo al netto, busta paga ferie maturate, calcola la busta paga online, calcola trattenute busta paga.</p>
      <p className="calcolo-busta-paga-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolare il netto della busta paga, calcolatore busta paga online, calcolo busta paga lordo netto, calcolo del netto in busta paga, calcolo delle detrazioni da lavoro dipendente, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>

      <div className="maintenance-1">
        <p>
          Questi calcolatori e strumenti potrebbero esserti utili:
        </p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolatore-stipendio">Calcolatore Stipendio Netto e Lordo</a>
        <a href="/it/calcolo-busta-paga-colf">Simulatore Busta Paga Colf e Badante</a>
        <a href="/it/calcola-tfr-netto-da-lordo">Calcolatore TFR Netto e Lordo</a>
        <a href="/it/busta-paga-calcolo-ferie">Calcolatore Ferie e Permessi</a>
        <a href="/it/calcolare-paga-oraria">Calcolatore Paga Oraria</a>
        <a href="/it/calcolo-della-tredicesima-mensilita">Calcolatore Tredicesima</a>
            `),
          }}
        />
      </div>

      <div className="calcolo-busta-paga-19">
        <h2 className="calcolo-busta-paga-20">Domande Frequenti (FAQ)</h2>
        {calcoloBustaPagaFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `calcolo-busta-paga-faq-panel-${idx}`;
          return (
            <div key={item.question} className="calcolo-busta-paga-21">
              <h3 className="calcolo-busta-paga-22">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="calcolo-busta-paga-23"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="calcolo-busta-paga-24">
                  <p className="calcolo-busta-paga-16">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
