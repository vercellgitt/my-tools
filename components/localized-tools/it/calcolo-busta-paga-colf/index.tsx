'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcoloBustaPagaColfFaqs } from "./faq";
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

export default function CalcoloBustaPagaColfTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [tipoLavoratore, setTipoLavoratore] = useState("");
  const [livelloCcnl, setLivelloCcnl] = useState("");
  const [retribuzioneOraria, setRetribuzioneOraria] = useState("");
  const [oreLavoro, setOreLavoro] = useState("");
  const [giorniLavorati, setGiorniLavorati] = useState("");
  const [vittoAlloggio, setVittoAlloggio] = useState("");
  const [contributiInput, setContributiInput] = useState("");
  const [ferieMaturateInput, setFerieMaturateInput] = useState("");
  const [tredicesimaInput, setTredicesimaInput] = useState("");
  const [tfrInput, setTfrInput] = useState("");
  const [dataAssunzione, setDataAssunzione] = useState("");

  const calc = useMemo(() => {
    const pagaOra = parseNum(retribuzioneOraria);
    const ore = parseNum(oreLavoro);
    const gg = parseNum(giorniLavorati);
    if (!tipoLavoratore || !livelloCcnl || !pagaOra || pagaOra <= 0 || !ore || ore <= 0 || !gg || gg <= 0 || !vittoAlloggio || !dataAssunzione) {
      return {
        valid: false,
        message: "Inserisci tipo lavoratore (Colf/Badante), livello CCNL, retribuzione oraria, ore, giorni lavorati, vitto e alloggio e data di assunzione per il calcolo automatico.",
      };
    }
    const vittoMensile = vittoAlloggio === "convivente" ? 190 : vittoAlloggio === "parziale" ? 95 : 0;
    const retribuzioneMensile = pagaOra * ore + vittoMensile;
    const contributiInps = parseNum(contributiInput) ?? ore * 1.45;
    const tredicesima = parseNum(tredicesimaInput) ?? retribuzioneMensile / 12;
    const ferie = parseNum(ferieMaturateInput) ?? (ore / 12) * 0.085;
    const tfrMaturato = parseNum(tfrInput) ?? retribuzioneMensile / 13.5;
    const stipendioNetto = Math.max(0, retribuzioneMensile - contributiInps * 0.25);
    const costoDatore = retribuzioneMensile + contributiInps + tredicesima / 12 + tfrMaturato;

    return {
      valid: true,
      retribuzioneMensile,
      pagaOra,
      contributiInps,
      stipendioNetto,
      tredicesima,
      ferie,
      tfrMaturato,
      costoDatore,
    };
  }, [tipoLavoratore, livelloCcnl, retribuzioneOraria, oreLavoro, giorniLavorati, vittoAlloggio, contributiInput, ferieMaturateInput, tredicesimaInput, tfrInput, dataAssunzione]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="calcolo-busta-paga-colf-1" aria-label="Simulatore Busta Paga Colf e Badante">
      <h1 className="calcolo-busta-paga-colf-2">Simulatore Busta Paga Colf e Badante: Calcolo Netto, INPS e TFR</h1>

      <div className="calcolo-busta-paga-colf-3">
        <div>
          <div className="calcolo-busta-paga-colf-4">
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-tl" className="calcolo-busta-paga-colf-6">Tipo lavoratore (Colf / Badante)</label><select id="calcolo-busta-paga-colf-tl" value={tipoLavoratore} onChange={(e) => setTipoLavoratore(e.target.value)} className="calcolo-busta-paga-colf-8"><option value="">Seleziona</option><option value="Colf">Colf</option><option value="Badante">Badante</option></select></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-lc" className="calcolo-busta-paga-colf-6">Livello CCNL</label><select id="calcolo-busta-paga-colf-lc" value={livelloCcnl} onChange={(e) => setLivelloCcnl(e.target.value)} className="calcolo-busta-paga-colf-8"><option value="">Seleziona livello</option><option value="B">Livello B</option><option value="CS">Livello CS</option><option value="BS">Livello BS</option></select></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-ro" className="calcolo-busta-paga-colf-6">Retribuzione oraria (€)</label><input id="calcolo-busta-paga-colf-ro" type="number" min="0" step="0.5" value={retribuzioneOraria} onChange={(e) => setRetribuzioneOraria(e.target.value)} placeholder="Es. 9.50" className="calcolo-busta-paga-colf-7" /></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-ol" className="calcolo-busta-paga-colf-6">Ore di lavoro mensili</label><input id="calcolo-busta-paga-colf-ol" type="number" min="1" max="300" value={oreLavoro} onChange={(e) => setOreLavoro(e.target.value)} placeholder="Es. 80" className="calcolo-busta-paga-colf-7" /></div>
          </div>
          <div className="calcolo-busta-paga-colf-4">
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-gl" className="calcolo-busta-paga-colf-6">Giorni lavorati</label><input id="calcolo-busta-paga-colf-gl" type="number" min="1" max="31" value={giorniLavorati} onChange={(e) => setGiorniLavorati(e.target.value)} placeholder="Es. 16" className="calcolo-busta-paga-colf-7" /></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-va" className="calcolo-busta-paga-colf-6">Vitto e alloggio</label><select id="calcolo-busta-paga-colf-va" value={vittoAlloggio} onChange={(e) => setVittoAlloggio(e.target.value)} className="calcolo-busta-paga-colf-8"><option value="">Seleziona opzione</option><option value="non-convivente">Non convivente</option><option value="parziale">Vitto parziale</option><option value="convivente">Convivente (vitto e alloggio)</option></select></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-da" className="calcolo-busta-paga-colf-6">Data assunzione</label><input id="calcolo-busta-paga-colf-da" type="date" value={dataAssunzione} onChange={(e) => setDataAssunzione(e.target.value)} className="calcolo-busta-paga-colf-7" /></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-ci" className="calcolo-busta-paga-colf-6">Contributi INPS (€)</label><input id="calcolo-busta-paga-colf-ci" type="number" min="0" step="5" value={contributiInput} onChange={(e) => setContributiInput(e.target.value)} placeholder="Auto se vuoto" className="calcolo-busta-paga-colf-7" /></div>
          </div>
          <div className="calcolo-busta-paga-colf-4">
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-fm" className="calcolo-busta-paga-colf-6">Ferie maturate (ore)</label><input id="calcolo-busta-paga-colf-fm" type="number" min="0" step="0.5" value={ferieMaturateInput} onChange={(e) => setFerieMaturateInput(e.target.value)} placeholder="Auto se vuoto" className="calcolo-busta-paga-colf-7" /></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-td" className="calcolo-busta-paga-colf-6">Tredicesima maturata (€)</label><input id="calcolo-busta-paga-colf-td" type="number" min="0" step="10" value={tredicesimaInput} onChange={(e) => setTredicesimaInput(e.target.value)} placeholder="Auto se vuoto" className="calcolo-busta-paga-colf-7" /></div>
            <div className="calcolo-busta-paga-colf-5"><label htmlFor="calcolo-busta-paga-colf-tf" className="calcolo-busta-paga-colf-6">TFR maturato (€)</label><input id="calcolo-busta-paga-colf-tf" type="number" min="0" step="10" value={tfrInput} onChange={(e) => setTfrInput(e.target.value)} placeholder="Auto se vuoto" className="calcolo-busta-paga-colf-7" /></div>
          </div>
        </div>

          {!calc.valid ? (
            <div role="alert" className="calcolo-busta-paga-colf-9">{calc.message}</div>
          ) : (
            <div className="calcolo-busta-paga-colf-10" aria-live="polite">
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Retribuzione mensile</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.retribuzioneMensile!)}</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Retribuzione oraria</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.pagaOra!)}</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Contributi INPS</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.contributiInps!)}</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Stipendio netto</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.stipendioNetto!)}</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Tredicesima</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.tredicesima!)}</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Ferie</p><p className="calcolo-busta-paga-colf-13">{calc.ferie!.toFixed(2)} ore</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">TFR maturato</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.tfrMaturato!)}</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Prospetto busta paga</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.stipendioNetto!)} / {fmtEur(calc.retribuzioneMensile!)}</p></div>
              <div className="calcolo-busta-paga-colf-11"><p className="calcolo-busta-paga-colf-12">Costo totale datore di lavoro</p><p className="calcolo-busta-paga-colf-13">{fmtEur(calc.costoDatore!)}</p></div>
            </div>
          )}
      </div>

      <p className="calcolo-busta-paga-colf-16">
        Questo strumento di <strong>simulazione busta paga badante gratis</strong> e <strong>simulazione busta paga colf gratis</strong> calcola i risultati automaticamente mentre digiti, senza alcun pulsante di invio e senza numeri preimpostati nei campi iniziali. Ideale per chi cerca <strong>simulazione busta paga colf</strong>, <strong>calcolo busta paga colf</strong> o <strong>calcolo delle ferie per colf a ore</strong> in modo rapido, gratuito e accessibile.
      </p>
      <p className="calcolo-busta-paga-colf-16">
        Tutti i calcoli avvengono in locale nel browser con caricamento istantaneo, offrendo una stima chiara e strutturata per orientarti tra importi lordi, netti, contributi, detrazioni e riepiloghi mensili o annuali.
      </p>

      <div className="calcolo-busta-paga-colf-17">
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

      <h2 className="calcolo-busta-paga-colf-18">Guida Pratica: Come Funziona Simulatore Busta Paga Colf e Badante (Simulazione Busta Paga Badante Gratis)</h2>
      <p className="calcolo-busta-paga-colf-16">Nell'ambito di Guida Pratica: Come Funziona Simulatore Busta Paga Colf e Badante (Simulazione Busta Paga Badante Gratis), questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo trattamento di fine rapporto colf.</p>
      <p className="calcolo-busta-paga-colf-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come simulazione busta paga colf gratis, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-colf-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-busta-paga-colf-18">Funzionalità Avanzate, Imposte, INPS e Voci di Simulazione Busta Paga Colf Gratis</h2>
      <p className="calcolo-busta-paga-colf-16">Nell'ambito di Funzionalità Avanzate, Imposte, INPS e Voci di Simulazione Busta Paga Colf Gratis, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: simulazione busta paga badante gratis.</p>
      <p className="calcolo-busta-paga-colf-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come simulazione busta paga colf gratis, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-colf-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-busta-paga-colf-18">Esempi Concreti e Casi d'Uso Reali per Simulazione Busta Paga Colf</h2>
      <p className="calcolo-busta-paga-colf-16">Nell'ambito di Esempi Concreti e Casi d'Uso Reali per Simulazione Busta Paga Colf, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: simulazione busta paga badante gratis.</p>
      <p className="calcolo-busta-paga-colf-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come simulazione busta paga colf gratis, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-colf-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolo-busta-paga-colf-18">Consigli Utili per Evitare Errori su Calcolo Busta Paga Colf e Calcolo Delle Ferie Per Colf A Ore</h2>
      <p className="calcolo-busta-paga-colf-16">Nell'ambito di Consigli Utili per Evitare Errori su Calcolo Busta Paga Colf e Calcolo Delle Ferie Per Colf A Ore, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: simulazione busta paga badante gratis.</p>
      <p className="calcolo-busta-paga-colf-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come simulazione busta paga colf gratis, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolo-busta-paga-colf-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>

      <div className="maintenance-1">
        <p>
          Questi calcolatori e strumenti potrebbero esserti utili:
        </p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolatore-stipendio">Calcolatore Stipendio Netto e Lordo</a>
        <a href="/it/calcolo-busta-paga">Simulatore Busta Paga Online</a>
        <a href="/it/calcola-tfr-netto-da-lordo">Calcolatore TFR Netto e Lordo</a>
        <a href="/it/busta-paga-calcolo-ferie">Calcolatore Ferie e Permessi</a>
        <a href="/it/calcolare-paga-oraria">Calcolatore Paga Oraria</a>
        <a href="/it/calcolo-della-tredicesima-mensilita">Calcolatore Tredicesima</a>
            `),
          }}
        />
      </div>

      <div className="calcolo-busta-paga-colf-19">
        <h2 className="calcolo-busta-paga-colf-20">Domande Frequenti (FAQ)</h2>
        {calcoloBustaPagaColfFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `calcolo-busta-paga-colf-faq-panel-${idx}`;
          return (
            <div key={item.question} className="calcolo-busta-paga-colf-21">
              <h3 className="calcolo-busta-paga-colf-22">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="calcolo-busta-paga-colf-23"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="calcolo-busta-paga-colf-24">
                  <p className="calcolo-busta-paga-colf-16">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
