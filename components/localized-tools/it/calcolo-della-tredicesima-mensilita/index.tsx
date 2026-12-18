'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcoloDellaTredicesimaMensilitaFaqs } from "./faq";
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

export default function CalcoloDellaTredicesimaMensilitaTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [retribuzioneLordaMensile, setRetribuzioneLordaMensile] = useState("");
  const [mesiLavorati, setMesiLavorati] = useState("");
  const [dataAssunzione, setDataAssunzione] = useState("");
  const [tipoContratto, setTipoContratto] = useState("");
  const [ccnl, setCcnl] = useState("");
  const [detrazioniApplicabili, setDetrazioniApplicabili] = useState("");

  const calc = useMemo(() => {
    const lordoM = parseNum(retribuzioneLordaMensile);
    const mesi = parseNum(mesiLavorati);
    if (!lordoM || lordoM <= 0 || !mesi || mesi <= 0 || mesi > 12 || !dataAssunzione || !tipoContratto || !ccnl) {
      return {
        valid: false,
        message: "Inserisci retribuzione lorda mensile, mesi lavorati (1-12), data di assunzione, tipo contratto e CCNL per il calcolo automatico della tredicesima.",
      };
    }
    const tredicesimaLorda = (lordoM * mesi) / 12;
    const contributi = tredicesimaLorda * 0.0919;
    const imponibile = Math.max(0, tredicesimaLorda - contributi);
    const detrazioni = parseNum(detrazioniApplicabili) ?? 0;
    const trattenuteIrpef = Math.max(0, imponibile * 0.25 - detrazioni);
    const trattenuteTotali = contributi + trattenuteIrpef;
    const importoDaRicevere = Math.max(0, tredicesimaLorda - trattenuteTotali);

    return {
      valid: true,
      tredicesimaLorda,
      importoDaRicevere,
      contributi,
      trattenuteTotali,
    };
  }, [retribuzioneLordaMensile, mesiLavorati, dataAssunzione, tipoContratto, ccnl, detrazioniApplicabili]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="calcolo-della-tredicesima-mensilita-1" aria-label="Calcolatore Tredicesima">
      <h1 className="calcolo-della-tredicesima-mensilita-2">Calcolatore Tredicesima: Calcolo della Tredicesima Mensilità Netta e Lorda</h1>

      <div className="calcolo-della-tredicesima-mensilita-3">
        <div>
          <div className="calcolo-della-tredicesima-mensilita-4">
            <div className="calcolo-della-tredicesima-mensilita-5"><label htmlFor="calcolo-della-tredicesima-mensilita-rlm" className="calcolo-della-tredicesima-mensilita-6">Retribuzione lorda mensile (€)</label><input id="calcolo-della-tredicesima-mensilita-rlm" type="number" min="0" step="20" value={retribuzioneLordaMensile} onChange={(e) => setRetribuzioneLordaMensile(e.target.value)} placeholder="Es. 2200" className="calcolo-della-tredicesima-mensilita-7" /></div>
            <div className="calcolo-della-tredicesima-mensilita-5"><label htmlFor="calcolo-della-tredicesima-mensilita-ml" className="calcolo-della-tredicesima-mensilita-6">Mesi lavorati (1-12)</label><input id="calcolo-della-tredicesima-mensilita-ml" type="number" min="1" max="12" step="1" value={mesiLavorati} onChange={(e) => setMesiLavorati(e.target.value)} placeholder="Es. 12" className="calcolo-della-tredicesima-mensilita-7" /></div>
            <div className="calcolo-della-tredicesima-mensilita-5"><label htmlFor="calcolo-della-tredicesima-mensilita-da" className="calcolo-della-tredicesima-mensilita-6">Data assunzione</label><input id="calcolo-della-tredicesima-mensilita-da" type="date" value={dataAssunzione} onChange={(e) => setDataAssunzione(e.target.value)} className="calcolo-della-tredicesima-mensilita-7" /></div>
            <div className="calcolo-della-tredicesima-mensilita-5"><label htmlFor="calcolo-della-tredicesima-mensilita-tc" className="calcolo-della-tredicesima-mensilita-6">Tipo contratto</label><select id="calcolo-della-tredicesima-mensilita-tc" value={tipoContratto} onChange={(e) => setTipoContratto(e.target.value)} className="calcolo-della-tredicesima-mensilita-8"><option value="">Seleziona contratto</option><option value="Tempo indeterminato">Tempo indeterminato</option><option value="Tempo determinato">Tempo determinato</option><option value="Part-time">Part-time</option></select></div>
          </div>
          <div className="calcolo-della-tredicesima-mensilita-4">
            <div className="calcolo-della-tredicesima-mensilita-5"><label htmlFor="calcolo-della-tredicesima-mensilita-cc" className="calcolo-della-tredicesima-mensilita-6">CCNL</label><select id="calcolo-della-tredicesima-mensilita-cc" value={ccnl} onChange={(e) => setCcnl(e.target.value)} className="calcolo-della-tredicesima-mensilita-8"><option value="">Seleziona CCNL</option><option value="Commercio">Commercio</option><option value="Metalmeccanico">Metalmeccanico</option><option value="Altro CCNL">Altro CCNL</option></select></div>
            <div className="calcolo-della-tredicesima-mensilita-5"><label htmlFor="calcolo-della-tredicesima-mensilita-da2" className="calcolo-della-tredicesima-mensilita-6">Detrazioni applicabili (€)</label><input id="calcolo-della-tredicesima-mensilita-da2" type="number" min="0" step="10" value={detrazioniApplicabili} onChange={(e) => setDetrazioniApplicabili(e.target.value)} placeholder="Es. 0" className="calcolo-della-tredicesima-mensilita-7" /></div>
          </div>
        </div>

          {!calc.valid ? (
            <div role="alert" className="calcolo-della-tredicesima-mensilita-9">{calc.message}</div>
          ) : (
            <div className="calcolo-della-tredicesima-mensilita-10" aria-live="polite">
              <div className="calcolo-della-tredicesima-mensilita-11"><p className="calcolo-della-tredicesima-mensilita-12">Tredicesima lorda</p><p className="calcolo-della-tredicesima-mensilita-13">{fmtEur(calc.tredicesimaLorda!)}</p></div>
              <div className="calcolo-della-tredicesima-mensilita-11"><p className="calcolo-della-tredicesima-mensilita-12">Tredicesima netta stimata</p><p className="calcolo-della-tredicesima-mensilita-13">{fmtEur(calc.importoDaRicevere!)}</p></div>
              <div className="calcolo-della-tredicesima-mensilita-11"><p className="calcolo-della-tredicesima-mensilita-12">Contributi</p><p className="calcolo-della-tredicesima-mensilita-13">{fmtEur(calc.contributi!)}</p></div>
              <div className="calcolo-della-tredicesima-mensilita-11"><p className="calcolo-della-tredicesima-mensilita-12">Trattenute</p><p className="calcolo-della-tredicesima-mensilita-13">{fmtEur(calc.trattenuteTotali!)}</p></div>
              <div className="calcolo-della-tredicesima-mensilita-11"><p className="calcolo-della-tredicesima-mensilita-12">Importo da ricevere</p><p className="calcolo-della-tredicesima-mensilita-13">{fmtEur(calc.importoDaRicevere!)}</p></div>
            </div>
          )}
      </div>

      <p className="calcolo-della-tredicesima-mensilita-16">
        Questo strumento di <strong>calcolo della tredicesima mensilita</strong> e <strong>calcolo della tredicesima mensilita</strong> calcola i risultati automaticamente mentre digiti, senza alcun pulsante di invio e senza numeri preimpostati nei campi iniziali. Ideale per chi cerca <strong>calcolo della tredicesima mensilita</strong>, <strong>calcolo della tredicesima mensilita</strong> o <strong>calcolo della tredicesima mensilita</strong> in modo rapido, gratuito e accessibile.
      </p>
      <p className="calcolo-della-tredicesima-mensilita-16">
        Tutti i calcoli avvengono in locale nel browser con caricamento istantaneo, offrendo una stima chiara e strutturata per orientarti tra importi lordi, netti, contributi, detrazioni e riepiloghi mensili o annuali.
      </p>

      <div className="calcolo-della-tredicesima-mensilita-17">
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

      <h2 className="calcolo-della-tredicesima-mensilita-18">Guida Pratica: Come Funziona Calcolatore Tredicesima (Calcolo Della Tredicesima Mensilita)</h2>
      <p className="calcolo-della-tredicesima-mensilita-16">Nell'ambito di Guida Pratica: Come Funziona Calcolatore Tredicesima (Calcolo Della Tredicesima Mensilita), questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo della tredicesima mensilita.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo della tredicesima mensilita, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-della-tredicesima-mensilita-18">Funzionalità Avanzate, Imposte, INPS e Voci di Calcolo Della Tredicesima Mensilita</h2>
      <p className="calcolo-della-tredicesima-mensilita-16">Nell'ambito di Funzionalità Avanzate, Imposte, INPS e Voci di Calcolo Della Tredicesima Mensilita, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo della tredicesima mensilita.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo della tredicesima mensilita, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-della-tredicesima-mensilita-18">Esempi Concreti e Casi d'Uso Reali per Calcolo Della Tredicesima Mensilita</h2>
      <p className="calcolo-della-tredicesima-mensilita-16">Nell'ambito di Esempi Concreti e Casi d'Uso Reali per Calcolo Della Tredicesima Mensilita, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo della tredicesima mensilita.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo della tredicesima mensilita, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-della-tredicesima-mensilita-18">Consigli Utili per Evitare Errori su Calcolo Della Tredicesima Mensilita e Calcolo Della Tredicesima Mensilita</h2>
      <p className="calcolo-della-tredicesima-mensilita-16">Nell'ambito di Consigli Utili per Evitare Errori su Calcolo Della Tredicesima Mensilita e Calcolo Della Tredicesima Mensilita, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo della tredicesima mensilita.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo della tredicesima mensilita, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-della-tredicesima-mensilita-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>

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
        <a href="/it/busta-paga-calcolo-ferie">Calcolatore Ferie e Permessi</a>
        <a href="/it/calcolare-paga-oraria">Calcolatore Paga Oraria</a>
            `),
          }}
        />
      </div>

      <div className="calcolo-della-tredicesima-mensilita-19">
        <h2 className="calcolo-della-tredicesima-mensilita-20">Domande Frequenti (FAQ)</h2>
        {calcoloDellaTredicesimaMensilitaFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `calcolo-della-tredicesima-mensilita-faq-panel-${idx}`;
          return (
            <div key={item.question} className="calcolo-della-tredicesima-mensilita-21">
              <h3 className="calcolo-della-tredicesima-mensilita-22">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="calcolo-della-tredicesima-mensilita-23"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="calcolo-della-tredicesima-mensilita-24">
                  <p className="calcolo-della-tredicesima-mensilita-16">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
