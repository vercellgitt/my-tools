'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcolarePagaOrariaFaqs } from "./faq";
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

export default function CalcolarePagaOrariaTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [stipendioLordoInput, setStipendioLordoInput] = useState("");
  const [stipendioNettoInput, setStipendioNettoInput] = useState("");
  const [oreSettimanali, setOreSettimanali] = useState("");
  const [oreMensiliInput, setOreMensiliInput] = useState("");
  const [giorniLavorativi, setGiorniLavorativi] = useState("");
  const [tipoContratto, setTipoContratto] = useState("");
  const [mensilitaAnnuali, setMensilitaAnnuali] = useState("");

  const calc = useMemo(() => {
    const lordoM = parseNum(stipendioLordoInput);
    const nettoM = parseNum(stipendioNettoInput);
    const oreS = parseNum(oreSettimanali);
    const ggL = parseNum(giorniLavorativi);
    const mens = parseNum(mensilitaAnnuali);
    if ((!lordoM && !nettoM) || !oreS || oreS <= 0 || !ggL || ggL <= 0 || !mens || mens <= 0 || !tipoContratto) {
      return {
        valid: false,
        message: "Inserisci stipendio lordo o netto, ore settimanali, giorni lavorativi, tipo contratto e mensilità annuali per il calcolo automatico della paga oraria.",
      };
    }
    const oreM = parseNum(oreMensiliInput) ?? oreS * 4.333;
    const lordoMensile = lordoM ?? nettoM! / 0.74;
    const nettoMensile = nettoM ?? lordoMensile * 0.74;
    const pagaOrariaLorda = lordoMensile / oreM;
    const pagaOrariaNetta = nettoMensile / oreM;
    const pagaGiornaliera = lordoMensile / ggL;
    const pagaSettimanale = pagaOrariaLorda * oreS;
    const pagaAnnuale = lordoMensile * mens;

    return {
      valid: true,
      pagaOrariaLorda,
      pagaOrariaNetta,
      pagaGiornaliera,
      pagaSettimanale,
      lordoMensile,
      pagaAnnuale,
    };
  }, [stipendioLordoInput, stipendioNettoInput, oreSettimanali, oreMensiliInput, giorniLavorativi, tipoContratto, mensilitaAnnuali]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="calcolare-paga-oraria-1" aria-label="Calcolatore Paga Oraria">
      <h1 className="calcolare-paga-oraria-2">Calcolatore Paga Oraria: Paga Oraria Lorda e Netta da Stipendio</h1>

      <div className="calcolare-paga-oraria-3">
        <div>
          <div className="calcolare-paga-oraria-4">
            <div className="calcolare-paga-oraria-5"><label htmlFor="calcolare-paga-oraria-sl" className="calcolare-paga-oraria-6">Stipendio lordo mensile (€)</label><input id="calcolare-paga-oraria-sl" type="number" min="0" step="20" value={stipendioLordoInput} onChange={(e) => setStipendioLordoInput(e.target.value)} placeholder="Es. 2100" className="calcolare-paga-oraria-7" /></div>
            <div className="calcolare-paga-oraria-5"><label htmlFor="calcolare-paga-oraria-sn" className="calcolare-paga-oraria-6">Stipendio netto mensile (€)</label><input id="calcolare-paga-oraria-sn" type="number" min="0" step="20" value={stipendioNettoInput} onChange={(e) => setStipendioNettoInput(e.target.value)} placeholder="Opzionale" className="calcolare-paga-oraria-7" /></div>
            <div className="calcolare-paga-oraria-5"><label htmlFor="calcolare-paga-oraria-os" className="calcolare-paga-oraria-6">Ore settimanali</label><input id="calcolare-paga-oraria-os" type="number" min="1" max="60" step="0.5" value={oreSettimanali} onChange={(e) => setOreSettimanali(e.target.value)} placeholder="Es. 40" className="calcolare-paga-oraria-7" /></div>
            <div className="calcolare-paga-oraria-5"><label htmlFor="calcolare-paga-oraria-om" className="calcolare-paga-oraria-6">Ore mensili</label><input id="calcolare-paga-oraria-om" type="number" min="1" max="300" value={oreMensiliInput} onChange={(e) => setOreMensiliInput(e.target.value)} placeholder="Auto se vuoto" className="calcolare-paga-oraria-7" /></div>
          </div>
          <div className="calcolare-paga-oraria-4">
            <div className="calcolare-paga-oraria-5"><label htmlFor="calcolare-paga-oraria-gl" className="calcolare-paga-oraria-6">Giorni lavorativi mensili</label><input id="calcolare-paga-oraria-gl" type="number" min="1" max="31" value={giorniLavorativi} onChange={(e) => setGiorniLavorativi(e.target.value)} placeholder="Es. 22" className="calcolare-paga-oraria-7" /></div>
            <div className="calcolare-paga-oraria-5"><label htmlFor="calcolare-paga-oraria-tc" className="calcolare-paga-oraria-6">Tipo contratto</label><select id="calcolare-paga-oraria-tc" value={tipoContratto} onChange={(e) => setTipoContratto(e.target.value)} className="calcolare-paga-oraria-8"><option value="">Seleziona contratto</option><option value="Full-time">Full-time</option><option value="Part-time">Part-time</option><option value="A chiamata / Orario">A chiamata / Orario</option></select></div>
            <div className="calcolare-paga-oraria-5"><label htmlFor="calcolare-paga-oraria-ma" className="calcolare-paga-oraria-6">Mensilità annuali</label><select id="calcolare-paga-oraria-ma" value={mensilitaAnnuali} onChange={(e) => setMensilitaAnnuali(e.target.value)} className="calcolare-paga-oraria-8"><option value="">Seleziona mensilità</option><option value="12">12</option><option value="13">13</option><option value="14">14</option></select></div>
          </div>
        </div>

          {!calc.valid ? (
            <div role="alert" className="calcolare-paga-oraria-9">{calc.message}</div>
          ) : (
            <div className="calcolare-paga-oraria-10" aria-live="polite">
              <div className="calcolare-paga-oraria-11"><p className="calcolare-paga-oraria-12">Paga oraria lorda</p><p className="calcolare-paga-oraria-13">{fmtEur(calc.pagaOrariaLorda!)}</p></div>
              <div className="calcolare-paga-oraria-11"><p className="calcolare-paga-oraria-12">Paga oraria netta</p><p className="calcolare-paga-oraria-13">{fmtEur(calc.pagaOrariaNetta!)}</p></div>
              <div className="calcolare-paga-oraria-11"><p className="calcolare-paga-oraria-12">Paga giornaliera</p><p className="calcolare-paga-oraria-13">{fmtEur(calc.pagaGiornaliera!)}</p></div>
              <div className="calcolare-paga-oraria-11"><p className="calcolare-paga-oraria-12">Paga settimanale</p><p className="calcolare-paga-oraria-13">{fmtEur(calc.pagaSettimanale!)}</p></div>
              <div className="calcolare-paga-oraria-11"><p className="calcolare-paga-oraria-12">Paga mensile</p><p className="calcolare-paga-oraria-13">{fmtEur(calc.lordoMensile!)}</p></div>
              <div className="calcolare-paga-oraria-11"><p className="calcolare-paga-oraria-12">Paga annuale</p><p className="calcolare-paga-oraria-13">{fmtEur(calc.pagaAnnuale!)}</p></div>
            </div>
          )}
      </div>

      <p className="calcolare-paga-oraria-16">
        Questo strumento di <strong>calcolare paga oraria</strong> e <strong>calcolatore paga oraria netta</strong> calcola i risultati automaticamente mentre digiti, senza alcun pulsante di invio e senza numeri preimpostati nei campi iniziali. Ideale per chi cerca <strong>calcolare paga oraria</strong>, <strong>calcolare paga oraria</strong> o <strong>calcolare paga oraria</strong> in modo rapido, gratuito e accessibile.
      </p>
      <p className="calcolare-paga-oraria-16">
        Tutti i calcoli avvengono in locale nel browser con caricamento istantaneo, offrendo una stima chiara e strutturata per orientarti tra importi lordi, netti, contributi, detrazioni e riepiloghi mensili o annuali.
      </p>

      <div className="calcolare-paga-oraria-17">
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

      <h2 className="calcolare-paga-oraria-18">Guida Pratica: Come Funziona Calcolatore Paga Oraria (Calcolare Paga Oraria)</h2>
      <p className="calcolare-paga-oraria-16">Nell'ambito di Guida Pratica: Come Funziona Calcolatore Paga Oraria (Calcolare Paga Oraria), questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare paga oraria.</p>
      <p className="calcolare-paga-oraria-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolatore paga oraria netta, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolare-paga-oraria-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolare-paga-oraria-18">Funzionalità Avanzate, Imposte, INPS e Voci di Calcolatore Paga Oraria Netta</h2>
      <p className="calcolare-paga-oraria-16">Nell'ambito di Funzionalità Avanzate, Imposte, INPS e Voci di Calcolatore Paga Oraria Netta, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare paga oraria.</p>
      <p className="calcolare-paga-oraria-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolatore paga oraria netta, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolare-paga-oraria-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolare-paga-oraria-18">Esempi Concreti e Casi d'Uso Reali per Calcolare Paga Oraria</h2>
      <p className="calcolare-paga-oraria-16">Nell'ambito di Esempi Concreti e Casi d'Uso Reali per Calcolare Paga Oraria, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare paga oraria.</p>
      <p className="calcolare-paga-oraria-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolatore paga oraria netta, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolare-paga-oraria-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolare-paga-oraria-18">Consigli Utili per Evitare Errori su Calcolare Paga Oraria e Calcolare Paga Oraria</h2>
      <p className="calcolare-paga-oraria-16">Nell'ambito di Consigli Utili per Evitare Errori su Calcolare Paga Oraria e Calcolare Paga Oraria, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolare paga oraria.</p>
      <p className="calcolare-paga-oraria-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolatore paga oraria netta, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolare-paga-oraria-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>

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
        <a href="/it/calcolo-della-tredicesima-mensilita">Calcolatore Tredicesima</a>
            `),
          }}
        />
      </div>

      <div className="calcolare-paga-oraria-19">
        <h2 className="calcolare-paga-oraria-20">Domande Frequenti (FAQ)</h2>
        {calcolarePagaOrariaFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `calcolare-paga-oraria-faq-panel-${idx}`;
          return (
            <div key={item.question} className="calcolare-paga-oraria-21">
              <h3 className="calcolare-paga-oraria-22">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="calcolare-paga-oraria-23"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="calcolare-paga-oraria-24">
                  <p className="calcolare-paga-oraria-16">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
