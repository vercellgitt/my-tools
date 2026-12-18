'use client';

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calcolatoreStipendioFaqs } from "./faq";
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

export default function CalcolatoreStipendioTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const [ralInput, setRalInput] = useState("");
  const [lordoMensileInput, setLordoMensileInput] = useState("");
  const [nettoMensileInput, setNettoMensileInput] = useState("");
  const [regione, setRegione] = useState("");
  const [comune, setComune] = useState("");
  const [contratto, setContratto] = useState("");
  const [ccnl, setCcnl] = useState("");
  const [mensilita, setMensilita] = useState("");
  const [detrazioniInput, setDetrazioniInput] = useState("");
  const [periodoFiscale, setPeriodoFiscale] = useState("");

  const calc = useMemo(() => {
    const ralVal = parseNum(ralInput);
    const lordoMVal = parseNum(lordoMensileInput);
    const nettoMVal = parseNum(nettoMensileInput);
    const mens = parseNum(mensilita);
    const detraz = parseNum(detrazioniInput);

    const hasBase =
      (ralVal !== null && ralVal > 0) ||
      (lordoMVal !== null && lordoMVal > 0) ||
      (nettoMVal !== null && nettoMVal > 0);
    const hasMens = mens !== null && (mens === 12 || mens === 13 || mens === 14);

    if (!hasBase || !hasMens || !contratto || !ccnl || !regione || !comune.trim() || !periodoFiscale) {
      return {
        valid: false,
        message: "Inserisci almeno un importo valido (RAL, lordo mensile o netto mensile) e seleziona mensilità (12, 13 o 14), contratto, CCNL, regione, comune e periodo fiscale per visualizzare il calcolo automatico.",
      };
    }

    let ral = ralVal ?? 0;
    if (!ral && lordoMVal) {
      ral = lordoMVal * mens;
    }
    if (!ral && nettoMVal) {
      ral = (nettoMVal * mens) / 0.74;
    }

    const lordoMensile = lordoMVal ?? ral / mens;
    const inps = ral * 0.0919;
    const imponibile = Math.max(0, ral - inps);
    const irpefLorda =
      imponibile <= 28000
        ? imponibile * 0.23
        : imponibile <= 50000
        ? 6440 + (imponibile - 28000) * 0.35
        : 14140 + (imponibile - 50000) * 0.43;
    const detrazioneApplicata = detraz !== null && detraz >= 0 ? detraz : 1450;
    const irpefNetta = Math.max(0, irpefLorda - detrazioneApplicata);
    const addizionali = imponibile * 0.021;
    const trattenuteTotali = inps + irpefNetta + addizionali;
    const nettoAnnuale = Math.max(0, ral - trattenuteTotali);
    const nettoMensile = nettoMVal ?? nettoAnnuale / mens;

    return {
      valid: true,
      nettoMensile,
      nettoAnnuale,
      ral,
      lordoMensile,
      irpefNetta,
      inps,
      addizionali,
      trattenuteTotali,
      mens,
    };
  }, [ralInput, lordoMensileInput, nettoMensileInput, regione, comune, contratto, ccnl, mensilita, detrazioniInput, periodoFiscale]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="calcolatore-stipendio-1" aria-label="Calcolatore Stipendio Netto e Lordo">
      <h1 className="calcolatore-stipendio-2">Calcolatore Stipendio Netto e Lordo: Calcola RAL e Netto Online</h1>

      <div className="calcolatore-stipendio-3">
        <div>
          <div className="calcolatore-stipendio-4">
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-ral" className="calcolatore-stipendio-6">RAL annuale (€)</label>
              <input id="calcolatore-stipendio-ral" type="number" min="0" step="100" value={ralInput} onChange={(e) => setRalInput(e.target.value)} placeholder="Es. 30000" className="calcolatore-stipendio-7" />
            </div>
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-lm" className="calcolatore-stipendio-6">Stipendio lordo mensile (€)</label>
              <input id="calcolatore-stipendio-lm" type="number" min="0" step="10" value={lordoMensileInput} onChange={(e) => setLordoMensileInput(e.target.value)} placeholder="Es. 2300" className="calcolatore-stipendio-7" />
            </div>
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-nm" className="calcolatore-stipendio-6">Stipendio netto mensile (€)</label>
              <input id="calcolatore-stipendio-nm" type="number" min="0" step="10" value={nettoMensileInput} onChange={(e) => setNettoMensileInput(e.target.value)} placeholder="Opzionale" className="calcolatore-stipendio-7" />
            </div>
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-mens" className="calcolatore-stipendio-6">Numero mensilità</label>
              <select id="calcolatore-stipendio-mens" value={mensilita} onChange={(e) => setMensilita(e.target.value)} className="calcolatore-stipendio-8">
                <option value="">Seleziona mensilità</option>
                <option value="12">12 mensilità</option>
                <option value="13">13 mensilità</option>
                <option value="14">14 mensilità</option>
              </select>
            </div>
          </div>
          <div className="calcolatore-stipendio-4">
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-reg" className="calcolatore-stipendio-6">Regione</label>
              <select id="calcolatore-stipendio-reg" value={regione} onChange={(e) => setRegione(e.target.value)} className="calcolatore-stipendio-8">
                <option value="">Seleziona regione</option>
                <option value="Lombardia">Lombardia</option>
                <option value="Lazio">Lazio</option>
                <option value="Emilia-Romagna">Emilia-Romagna</option>
                <option value="Veneto">Veneto</option>
                <option value="Piemonte">Piemonte</option>
                <option value="Campania">Campania</option>
              </select>
            </div>
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-com" className="calcolatore-stipendio-6">Comune</label>
              <input id="calcolatore-stipendio-com" type="text" value={comune} onChange={(e) => setComune(e.target.value)} placeholder="Es. Milano o Roma" className="calcolatore-stipendio-7" />
            </div>
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-contr" className="calcolatore-stipendio-6">Tipo di contratto</label>
              <select id="calcolatore-stipendio-contr" value={contratto} onChange={(e) => setContratto(e.target.value)} className="calcolatore-stipendio-8">
                <option value="">Seleziona contratto</option>
                <option value="Tempo indeterminato">Tempo indeterminato</option>
                <option value="Tempo determinato">Tempo determinato</option>
                <option value="Apprendistato">Apprendistato</option>
              </select>
            </div>
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-ccnl" className="calcolatore-stipendio-6">CCNL</label>
              <select id="calcolatore-stipendio-ccnl" value={ccnl} onChange={(e) => setCcnl(e.target.value)} className="calcolatore-stipendio-8">
                <option value="">Seleziona CCNL</option>
                <option value="Commercio e Terziario">Commercio e Terziario</option>
                <option value="Metalmeccanico">Metalmeccanico</option>
                <option value="Studi Professionali">Studi Professionali</option>
                <option value="Altro CCNL">Altro CCNL</option>
              </select>
            </div>
          </div>
          <div className="calcolatore-stipendio-4">
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-det" className="calcolatore-stipendio-6">Detrazioni fiscali annue stimate (€)</label>
              <input id="calcolatore-stipendio-det" type="number" min="0" step="50" value={detrazioniInput} onChange={(e) => setDetrazioniInput(e.target.value)} placeholder="Es. 1450" className="calcolatore-stipendio-7" />
            </div>
            <div className="calcolatore-stipendio-5">
              <label htmlFor="calcolatore-stipendio-per" className="calcolatore-stipendio-6">Periodo fiscale</label>
              <select id="calcolatore-stipendio-per" value={periodoFiscale} onChange={(e) => setPeriodoFiscale(e.target.value)} className="calcolatore-stipendio-8">
                <option value="">Seleziona periodo fiscale</option>
                <option value="Anno intero (365 gg)">Anno intero (365 gg)</option>
                <option value="Semestre (182 gg)">Semestre (182 gg)</option>
                <option value="Trimestre (90 gg)">Trimestre (90 gg)</option>
              </select>
            </div>
          </div>
        </div>

          {!calc.valid ? (
            <div role="alert" className="calcolatore-stipendio-9">{calc.message}</div>
          ) : (
            <>
              <div className="calcolatore-stipendio-10" aria-live="polite">
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">Stipendio netto mensile</p><p className="calcolatore-stipendio-13">{fmtEur(calc.nettoMensile!)}</p></div>
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">Stipendio netto annuale</p><p className="calcolatore-stipendio-13">{fmtEur(calc.nettoAnnuale!)}</p></div>
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">Stipendio lordo annuale (RAL)</p><p className="calcolatore-stipendio-13">{fmtEur(calc.ral!)}</p></div>
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">Stipendio lordo mensile</p><p className="calcolatore-stipendio-13">{fmtEur(calc.lordoMensile!)}</p></div>
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">IRPEF</p><p className="calcolatore-stipendio-13">{fmtEur(calc.irpefNetta!)}</p></div>
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">Contributi INPS</p><p className="calcolatore-stipendio-13">{fmtEur(calc.inps!)}</p></div>
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">Addizionali regionali e comunali</p><p className="calcolatore-stipendio-13">{fmtEur(calc.addizionali!)}</p></div>
                <div className="calcolatore-stipendio-11"><p className="calcolatore-stipendio-12">Trattenute</p><p className="calcolatore-stipendio-13">{fmtEur(calc.trattenuteTotali!)}</p></div>
              </div>
              <div className="calcolatore-stipendio-14">
                <table className="calcolatore-stipendio-15">
                  <thead>
                    <tr><th>Voce Tabella Lordo / Netto</th><th>Importo Annuo</th><th>Quota Mensile</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Retribuzione Lorda (RAL)</td><td>{fmtEur(calc.ral!)}</td><td>{fmtEur(calc.lordoMensile!)}</td></tr>
                    <tr><td>Contributi INPS</td><td>-{fmtEur(calc.inps!)}</td><td>-{fmtEur(calc.inps! / calc.mens!)}</td></tr>
                    <tr><td>IRPEF Netta</td><td>-{fmtEur(calc.irpefNetta!)}</td><td>-{fmtEur(calc.irpefNetta! / calc.mens!)}</td></tr>
                    <tr><td>Addizionali Regionali e Comunali</td><td>-{fmtEur(calc.addizionali!)}</td><td>-{fmtEur(calc.addizionali! / calc.mens!)}</td></tr>
                    <tr><td>Retribuzione Netta</td><td><strong>{fmtEur(calc.nettoAnnuale!)}</strong></td><td><strong>{fmtEur(calc.nettoMensile!)}</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
      </div>

      <p className="calcolatore-stipendio-16">
        Questo strumento di <strong>calcolo stipendio netto</strong> e <strong>calcolatore stipendio</strong> calcola i risultati automaticamente mentre digiti, senza alcun pulsante di invio e senza numeri preimpostati nei campi iniziali. Ideale per chi cerca <strong>calcolo stipendio</strong>, <strong>calcola stipendio netto</strong> o <strong>da lordo a netto</strong> in modo rapido, gratuito e accessibile.
      </p>
      <p className="calcolatore-stipendio-16">
        Tutti i calcoli avvengono in locale nel browser con caricamento istantaneo, offrendo una stima chiara e strutturata per orientarti tra importi lordi, netti, contributi, detrazioni e riepiloghi mensili o annuali.
      </p>

      <div className="calcolatore-stipendio-17">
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

      <h2 className="calcolatore-stipendio-18">Guida Pratica: Come Funziona Calcolatore Stipendio Netto e Lordo (Calcolo Stipendio Netto)</h2>
      <p className="calcolatore-stipendio-16">Nell'ambito di Guida Pratica: Come Funziona Calcolatore Stipendio Netto e Lordo (Calcolo Stipendio Netto), questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo ral netto, calcolo stipendio lordo, calcola il netto, calcola netto da ral, calcola stipendio da lordo a netto, calcola stipendio netto da lordo, calcola stipendio online, calcolare lo stipendio, calcolare ral dal netto, calcolare stipendio netto da ral, calcolastipendionetto, calcolo da netto a lordo, calcolo dal netto al lordo, calcolo dello stipendio, calcolo lordo netto stipendio, calcolo netto ral.</p>
      <p className="calcolatore-stipendio-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo stipendio dal netto al lordo, calcolo stipendio netto lordo, lordo a netto, lordo netto, netto e lordo, netto lordo stipendio, ral a netto, ral netta, stipendio calcolo netto, stipendio lordo a netto, stipendio lordo e netto, stipendio lordo netto calcolo, stipendio netto da ral, stipendio ral, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolatore-stipendio-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolatore-stipendio-18">Funzionalità Avanzate, Imposte, INPS e Voci di Calcolatore Stipendio</h2>
      <p className="calcolatore-stipendio-16">Nell'ambito di Funzionalità Avanzate, Imposte, INPS e Voci di Calcolatore Stipendio, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolatore stipendio netto, calcolo ral online, calcola il netto dal lordo, calcola netto mensile, calcola stipendio lordo, calcola stipendio netto da lordo mensile, calcolare da lordo a netto, calcolare lo stipendio netto dal lordo, calcolare stipendio da ral, calcolare stipendio netto da lordo mensile, calcolatore netto lordo, calcolo da ral a netto, calcolo del netto dal lordo, calcolo dello stipendio netto, calcolo netto, calcolo ral netta.</p>
      <p className="calcolatore-stipendio-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo stipendio lordo da netto, da ral a netto, lordo e netto, lordo netto stipendio, netto da ral, netto stipendio, ral calcolo netto, ral stipendio, stipendio da lordo a netto, stipendio lordo calcolo netto, stipendio lordo e netto calcolo, stipendio netto calcolatore, stipendio netto dal lordo, stipendionetto, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolatore-stipendio-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolatore-stipendio-18">Esempi Concreti e Casi d'Uso Reali per Calcolo Stipendio</h2>
      <p className="calcolatore-stipendio-16">Nell'ambito di Esempi Concreti e Casi d'Uso Reali per Calcolo Stipendio, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo netto da lordo, calcolo ral, calcola il netto dal lordo mensile, calcola netto stipendio, calcola stipendio lordo da netto, calcola stipendio netto dal lordo, calcolare il lordo dal netto online, calcolare lordo dal netto, calcolare stipendio lordo dal netto, calcolare stipendio netto dal lordo, calcolatore stipendio lordo netto, calcolo da stipendio lordo a netto, calcolo del netto dal lordo mensile, calcolo dello stipendio netto dal lordo, calcolo netto da ral, calcolo stipendio da netto a lordo.</p>
      <p className="calcolatore-stipendio-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo stipendio lordo e netto, dal lordo al netto, lordo e netto calcolo, netto da lordo, netto lordo, ral 30000 stipendio netto, ral e stipendio netto, ral stipendio netto, stipendio dal lordo al netto, stipendio lordo da netto, stipendio lordo in netto, stipendio netto calcolo, stipendio netto e lordo, tabella lordo netto, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolatore-stipendio-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>
      <h2 className="calcolatore-stipendio-18">Consigli Utili per Evitare Errori su Calcola Stipendio Netto e Da Lordo A Netto</h2>
      <p className="calcolatore-stipendio-16">Nell'ambito di Consigli Utili per Evitare Errori su Calcola Stipendio Netto e Da Lordo A Netto, questo strumento automatico elabora i dati inseriti senza pulsanti di conferma e senza numeri preimpostati. Tra le ricerche più frequenti collegate a questa sezione rientrano: calcolo lordo netto, calcola netto, calcola il netto mensile, calcola stipendio, calcola stipendio mensile netto, calcola stipendio netto mensile, calcolare il netto dello stipendio, calcolare netto dal lordo, calcolare stipendio netto da lordo, calcolare stipendio netto dal lordo mensile, calcolatrice stipendio, calcolo dal lordo al netto mensile, calcolo della retribuzione netta, calcolo dello stipendio netto mensile, calcolo netto dal ral.</p>
      <p className="calcolatore-stipendio-16">Ogni modifica ai campi aggiorna immediatamente i risultati e segnala eventuali dati mancanti con un messaggio di avviso chiaro. Approfondendo il tema, troviamo anche espressioni come calcolo stipendio dal lordo al netto, calcolo stipendio netto dal ral, dal netto al lordo, lordo e netto stipendio, lordo stipendio, netto lordo calcolo, ral 35000 stipendio netto, ral lordo netto, stipendio al netto, stipendio lordo, stipendio lordo dal netto, stipendio lordo netto, stipendio netto da lordo, stipendio netto lordo, utili per orientarsi tra voci retributive, trattenute e riepiloghi.</p>
      <p className="calcolatore-stipendio-16">La struttura è progettata per caricarsi in meno di un secondo, rispettare i criteri di accessibilità e offrire contenuti chiari adatti anche alla lettura su dispositivi mobili e desktop.</p>

      <div className="maintenance-1">
        <p>
          Questi calcolatori e strumenti potrebbero esserti utili:
        </p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calcolo-busta-paga">Simulatore Busta Paga Online</a>
        <a href="/it/calcolo-busta-paga-colf">Simulatore Busta Paga Colf e Badante</a>
        <a href="/it/calcola-tfr-netto-da-lordo">Calcolatore TFR Netto e Lordo</a>
        <a href="/it/busta-paga-calcolo-ferie">Calcolatore Ferie e Permessi</a>
        <a href="/it/calcolare-paga-oraria">Calcolatore Paga Oraria</a>
        <a href="/it/calcolo-della-tredicesima-mensilita">Calcolatore Tredicesima</a>
            `),
          }}
        />
      </div>

      <div className="calcolatore-stipendio-19">
        <h2 className="calcolatore-stipendio-20">Domande Frequenti (FAQ)</h2>
        {calcolatoreStipendioFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          const panelId = `calcolatore-stipendio-faq-panel-${idx}`;
          return (
            <div key={item.question} className="calcolatore-stipendio-21">
              <h3 className="calcolatore-stipendio-22">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(idx)}
                  className="calcolatore-stipendio-23"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="calcolatore-stipendio-24">
                  <p className="calcolatore-stipendio-16">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
