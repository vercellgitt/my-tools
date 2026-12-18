'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcolaTfrNettoDaLordoFaqs } from "./faq";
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

export default function CalcolaTfrNettoDaLordoTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [ralAnnua, setRalAnnua] = useState("");
  const [dataAssunzione, setDataAssunzione] = useState("");
  const [dataCessazione, setDataCessazione] = useState("");
  const [tfrGiaMaturato, setTfrGiaMaturato] = useState("");
  const [anniServizio, setAnniServizio] = useState("");
  const [rivalutazionePct, setRivalutazionePct] = useState("");
  const [anticipiTfr, setAnticipiTfr] = useState("");
  const [tipoContratto, setTipoContratto] = useState("");

  const calc = useMemo(() => {
    const ral = parseNum(ralAnnua);
    const anni = parseNum(anniServizio);
    if (!ral || ral <= 0 || !dataAssunzione || !dataCessazione || !anni || anni <= 0 || !tipoContratto) {
      return {
        valid: false,
        message: "Inserisci retribuzione lorda annuale, data di assunzione, data di cessazione, anni di servizio e tipo di contratto per calcolare automaticamente il TFR.",
      };
    }
    const tfrAnnuale = ral / 13.5;
    const tfrMensile = tfrAnnuale / 12;
    const baseAccumulata = parseNum(tfrGiaMaturato) ?? tfrAnnuale * anni;
    const coeffRiv = (parseNum(rivalutazionePct) ?? 2.8) / 100;
    const rivalutazione = baseAccumulata * coeffRiv;
    const anticipi = parseNum(anticipiTfr) ?? 0;
    const tfrLordo = Math.max(0, baseAccumulata + rivalutazione - anticipi);
    const imposta = tfrLordo * 0.23;
    const tfrNetto = Math.max(0, tfrLordo - imposta);

    return {
      valid: true,
      tfrLordo,
      tfrNetto,
      tfrAnnuale,
      tfrMensile,
      rivalutazione,
      imposta,
    };
  }, [ralAnnua, dataAssunzione, dataCessazione, tfrGiaMaturato, anniServizio, rivalutazionePct, anticipiTfr, tipoContratto]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="calcola-tfr-netto-da-lordo-1" aria-label="Calcolatore TFR Netto e Lordo">
      <h1 className="calcola-tfr-netto-da-lordo-2">Calcolatore TFR Netto e Lordo: Calcolo TFR Maturato e Liquidazione</h1>

      <div className="calcola-tfr-netto-da-lordo-3">
        <div>
          <div className="calcola-tfr-netto-da-lordo-4">
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-ral" className="calcola-tfr-netto-da-lordo-6">Retribuzione lorda annuale (€)</label><input id="calcola-tfr-netto-da-lordo-ral" type="number" min="0" step="500" value={ralAnnua} onChange={(e) => setRalAnnua(e.target.value)} placeholder="Es. 28000" className="calcola-tfr-netto-da-lordo-7" /></div>
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-da" className="calcola-tfr-netto-da-lordo-6">Data assunzione</label><input id="calcola-tfr-netto-da-lordo-da" type="date" value={dataAssunzione} onChange={(e) => setDataAssunzione(e.target.value)} className="calcola-tfr-netto-da-lordo-7" /></div>
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-dc" className="calcola-tfr-netto-da-lordo-6">Data cessazione</label><input id="calcola-tfr-netto-da-lordo-dc" type="date" value={dataCessazione} onChange={(e) => setDataCessazione(e.target.value)} className="calcola-tfr-netto-da-lordo-7" /></div>
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-as" className="calcola-tfr-netto-da-lordo-6">Anni di servizio</label><input id="calcola-tfr-netto-da-lordo-as" type="number" min="0.1" step="0.5" value={anniServizio} onChange={(e) => setAnniServizio(e.target.value)} placeholder="Es. 4" className="calcola-tfr-netto-da-lordo-7" /></div>
          </div>
          <div className="calcola-tfr-netto-da-lordo-4">
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-gm" className="calcola-tfr-netto-da-lordo-6">TFR già maturato (€)</label><input id="calcola-tfr-netto-da-lordo-gm" type="number" min="0" step="100" value={tfrGiaMaturato} onChange={(e) => setTfrGiaMaturato(e.target.value)} placeholder="Auto se vuoto" className="calcola-tfr-netto-da-lordo-7" /></div>
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-rv" className="calcola-tfr-netto-da-lordo-6">Rivalutazione (%)</label><input id="calcola-tfr-netto-da-lordo-rv" type="number" min="0" step="0.1" value={rivalutazionePct} onChange={(e) => setRivalutazionePct(e.target.value)} placeholder="Es. 2.8" className="calcola-tfr-netto-da-lordo-7" /></div>
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-at" className="calcola-tfr-netto-da-lordo-6">Anticipi TFR (€)</label><input id="calcola-tfr-netto-da-lordo-at" type="number" min="0" step="100" value={anticipiTfr} onChange={(e) => setAnticipiTfr(e.target.value)} placeholder="Es. 0" className="calcola-tfr-netto-da-lordo-7" /></div>
            <div className="calcola-tfr-netto-da-lordo-5"><label htmlFor="calcola-tfr-netto-da-lordo-tc" className="calcola-tfr-netto-da-lordo-6">Tipo contratto</label><select id="calcola-tfr-netto-da-lordo-tc" value={tipoContratto} onChange={(e) => setTipoContratto(e.target.value)} className="calcola-tfr-netto-da-lordo-8"><option value="">Seleziona contratto</option><option value="Tempo indeterminato">Tempo indeterminato</option><option value="Tempo determinato">Tempo determinato</option></select></div>
          </div>
        </div>

          {!calc.valid ? (
            <div role="alert" className="calcola-tfr-netto-da-lordo-9">{calc.message}</div>
          ) : (
            <div className="calcola-tfr-netto-da-lordo-10" aria-live="polite">
              <div className="calcola-tfr-netto-da-lordo-11"><p className="calcola-tfr-netto-da-lordo-12">TFR lordo</p><p className="calcola-tfr-netto-da-lordo-13">{fmtEur(calc.tfrLordo!)}</p></div>
              <div className="calcola-tfr-netto-da-lordo-11"><p className="calcola-tfr-netto-da-lordo-12">TFR netto stimato</p><p className="calcola-tfr-netto-da-lordo-13">{fmtEur(calc.tfrNetto!)}</p></div>
              <div className="calcola-tfr-netto-da-lordo-11"><p className="calcola-tfr-netto-da-lordo-12">TFR annuale</p><p className="calcola-tfr-netto-da-lordo-13">{fmtEur(calc.tfrAnnuale!)}</p></div>
              <div className="calcola-tfr-netto-da-lordo-11"><p className="calcola-tfr-netto-da-lordo-12">TFR mensile</p><p className="calcola-tfr-netto-da-lordo-13">{fmtEur(calc.tfrMensile!)}</p></div>
              <div className="calcola-tfr-netto-da-lordo-11"><p className="calcola-tfr-netto-da-lordo-12">Rivalutazione</p><p className="calcola-tfr-netto-da-lordo-13">{fmtEur(calc.rivalutazione!)}</p></div>
              <div className="calcola-tfr-netto-da-lordo-11"><p className="calcola-tfr-netto-da-lordo-12">Imposta</p><p className="calcola-tfr-netto-da-lordo-13">{fmtEur(calc.imposta!)}</p></div>
              <div className="calcola-tfr-netto-da-lordo-11"><p className="calcola-tfr-netto-da-lordo-12">Totale liquidazione</p><p className="calcola-tfr-netto-da-lordo-13">{fmtEur(calc.tfrNetto!)}</p></div>
            </div>
          )}
      </div>

      <p className="calcola-tfr-netto-da-lordo-16">
        Questo strumento di <strong>tfr come si calcola</strong> e <strong>calcolo tfr netto</strong> calcola i risultati automaticamente mentre digiti, senza alcun pulsante di invio e senza numeri preimpostati nei campi iniziali. Ideale per chi cerca <strong>calcola il tfr netto</strong>, <strong>calcola tfr netto da lordo</strong> o <strong>calcolare il tfr maturato</strong> in modo rapido, gratuito e accessibile.
      </p>
      <p className="calcola-tfr-netto-da-lordo-16">
        Tutti i calcoli avvengono in locale nel browser con caricamento istantaneo, offrendo una stima chiara e strutturata per orientarti tra importi lordi, netti, contributi, detrazioni e riepiloghi mensili o annuali.
      </p>

      <div className="calcola-tfr-netto-da-lordo-17">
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

      <h2 className="calcola-tfr-netto-da-lordo-18">Guida Pratica: Come Funziona Calcolatore TFR Netto e Lordo (Tfr Come Si Calcola)</h2>
      <p className="calcola-tfr-netto-da-lordo-16">Nell'ambito di Guida Pratica: Come Funziona Calcolatore TFR Netto e Lordo (Tfr Come Si Calcola), questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare netto tfr, calcolatore tfr netto dal lordo, calcolo del tfr mensile.</p>
      <p className="calcola-tfr-netto-da-lordo-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come esempio busta paga liquidazione tfr, tfr netto calcolo, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcola-tfr-netto-da-lordo-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcola-tfr-netto-da-lordo-18">Funzionalità Avanzate, Imposte, INPS e Voci di Calcolo Tfr Netto</h2>
      <p className="calcola-tfr-netto-da-lordo-16">Nell'ambito di Funzionalità Avanzate, Imposte, INPS e Voci di Calcolo Tfr Netto, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare tfr da busta paga, calcolo busta paga tfr, calcolo del tfr netto.</p>
      <p className="calcola-tfr-netto-da-lordo-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come il tfr come si calcola, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcola-tfr-netto-da-lordo-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcola-tfr-netto-da-lordo-18">Esempi Concreti e Casi d'Uso Reali per Calcola Il Tfr Netto</h2>
      <p className="calcola-tfr-netto-da-lordo-16">Nell'ambito di Esempi Concreti e Casi d'Uso Reali per Calcola Il Tfr Netto, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare tfr maturato, calcolo del tfr esempio, calcolo trattamento di fine rapporto.</p>
      <p className="calcola-tfr-netto-da-lordo-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come tfr calcolo netto, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcola-tfr-netto-da-lordo-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcola-tfr-netto-da-lordo-18">Consigli Utili per Evitare Errori su Calcola Tfr Netto Da Lordo e Calcolare Il Tfr Maturato</h2>
      <p className="calcola-tfr-netto-da-lordo-16">Nell'ambito di Consigli Utili per Evitare Errori su Calcola Tfr Netto Da Lordo e Calcolare Il Tfr Maturato, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare tfr mensile, calcolo del tfr in busta paga, calcolo trattamento fine rapporto.</p>
      <p className="calcola-tfr-netto-da-lordo-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come tfr come calcolare, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcola-tfr-netto-da-lordo-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>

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
        <a href="/it/busta-paga-calcolo-ferie">Calcolatore Ferie e Permessi</a>
        <a href="/it/calcolare-paga-oraria">Calcolatore Paga Oraria</a>
        <a href="/it/calcolo-della-tredicesima-mensilita">Calcolatore Tredicesima</a>
            `),
          }}
        />
      </div>

      <div className="calcola-tfr-netto-da-lordo-19">
        <h2 className="calcola-tfr-netto-da-lordo-20">Domande Frequenti (FAQ)</h2>
        {calcolaTfrNettoDaLordoFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `calcola-tfr-netto-da-lordo-faq-panel-${idx}`;
          return (
            <div key={item.question} className="calcola-tfr-netto-da-lordo-21">
              <h3 className="calcola-tfr-netto-da-lordo-22">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="calcola-tfr-netto-da-lordo-23"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="calcola-tfr-netto-da-lordo-24">
                  <p className="calcola-tfr-netto-da-lordo-16">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
