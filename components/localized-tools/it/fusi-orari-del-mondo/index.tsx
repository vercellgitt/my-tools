"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { itFusiOrariDelMondoFaqs } from "./faq";
import "./style.css";

const MESI_IT = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
];

const GIORNI_IT = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];

function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function getIsoWeek(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

export default function ItFusiOrariDelMondoTool() {
  const [year, setYear] = useState<number>(2027);
  const [month, setMonth] = useState<number>(0);
  const [startDate, setStartDate] = useState<string>("2027-01-01");
  const [endDate, setEndDate] = useState<string>("2027-12-31");
  const [cityOffset, setCityOffset] = useState<number>(-4);
  const [customNote, setCustomNote] = useState<string>("Evento / Nota in agenda");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [statusMessage, setStatusMessage] = useState<string>("Pronto per il calcolo.");

  const summaryStats = useMemo(() => {
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const totalDays = isLeap ? 366 : 365;
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const startOffset = (firstDayOfMonth + 6) % 7;
    const daysInCurrentMonth = getDaysInMonth(year, month);

    const d1 = new Date(startDate + "T00:00:00");
    const d2 = new Date(endDate + "T00:00:00");
    let workdaysCount = 0;
    let totalRangeDays = 0;
    if (!Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime()) && d2 >= d1) {
      const cur = new Date(d1.getTime());
      while (cur <= d2) {
        totalRangeDays += 1;
        const wd = cur.getDay();
        if (wd !== 0 && wd !== 6) workdaysCount += 1;
        cur.setDate(cur.getDate() + 1);
      }
    }

    const nowMs = Date.now();
    const targetMs = Number.isNaN(d2.getTime()) ? new Date(year, 11, 31).getTime() : d2.getTime();
    const diffDays = Math.max(0, Math.ceil((targetMs - nowMs) / 86400000));

    const romeHour = new Date().getUTCHours() + 1;
    const targetHour = (((romeHour + cityOffset) % 24) + 24) % 24;
    const formattedTargetHour = String(targetHour).padStart(2, "0") + ":00";

    const weekNum = getIsoWeek(new Date(year, month, 10));
    const moonPhaseIndex = Math.abs((year * 12 + month) % 8);
    const moonPhases = [
      "Luna Nuova", "Luna Crescente", "Primo Quarto", "Gibbosa Crescente",
      "Luna Piena", "Gibbosa Calante", "Ultimo Quarto", "Luna Calante"
    ];

    return {
      totalDays,
      startOffset,
      daysInCurrentMonth,
      workdaysCount,
      totalRangeDays,
      diffDays,
      formattedTargetHour,
      weekNum,
      moonPhase: moonPhases[moonPhaseIndex]
    };
  }, [year, month, startDate, endDate, cityOffset]);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(
      `Aggiornato: ${'fuso orario'} per ${MESI_IT[month]} ${year} — Settimana ISO ${summaryStats.weekNum}, Giorni lavorativi nell'intervallo: ${summaryStats.workdaysCount}.`
    );
  };

  const handleReset = () => {
    setYear(2027);
    setMonth(0);
    setStartDate("2027-01-01");
    setEndDate("2027-12-31");
    setCityOffset(-4);
    setCustomNote("Evento / Nota in agenda");
    setStatusMessage("Valori ripristinati ai parametri predefiniti.");
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="fusi-orari-del-mondo-1">
      <h1 className="fusi-orari-del-mondo-2">Fusi Orari del Mondo – Fuso Orario Globale e Città</h1>

      <section className="fusi-orari-del-mondo-3" aria-label="Fusi Orari del Mondo e Conversione Ora">
        <form onSubmit={handleCalculate}>
          <div className="fusi-orari-del-mondo-4">
            <div className="fusi-orari-del-mondo-5">
              <label htmlFor="fusi-orari-del-mondo-year" className="fusi-orari-del-mondo-6">Anno di riferimento</label>
              <input
                id="fusi-orari-del-mondo-year"
                type="number"
                min={1900}
                max={2100}
                value={year}
                onChange={(e) => setYear(Number(e.target.value) || 2027)}
                className="fusi-orari-del-mondo-7"
              />
            </div>

            <div className="fusi-orari-del-mondo-5">
              <label htmlFor="fusi-orari-del-mondo-month" className="fusi-orari-del-mondo-6">Mese</label>
              <select
                id="fusi-orari-del-mondo-month"
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="fusi-orari-del-mondo-8"
              >
                {MESI_IT.map((mName, idx) => (
                  <option key={mName} value={idx}>{mName}</option>
                ))}
              </select>
            </div>

            <div className="fusi-orari-del-mondo-5">
              <label htmlFor="fusi-orari-del-mondo-start" className="fusi-orari-del-mondo-6">Data iniziale</label>
              <input
                id="fusi-orari-del-mondo-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="fusi-orari-del-mondo-7"
              />
            </div>

            <div className="fusi-orari-del-mondo-5">
              <label htmlFor="fusi-orari-del-mondo-end" className="fusi-orari-del-mondo-6">Data finale / target</label>
              <input
                id="fusi-orari-del-mondo-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="fusi-orari-del-mondo-7"
              />
            </div>

            <div className="fusi-orari-del-mondo-5">
              <label htmlFor="fusi-orari-del-mondo-offset" className="fusi-orari-del-mondo-6">Differenza fuso orario (ore)</label>
              <input
                id="fusi-orari-del-mondo-offset"
                type="number"
                min={-12}
                max={14}
                value={cityOffset}
                onChange={(e) => setCityOffset(Number(e.target.value) || 0)}
                className="fusi-orari-del-mondo-7"
              />
            </div>

            <div className="fusi-orari-del-mondo-5">
              <label htmlFor="fusi-orari-del-mondo-note" className="fusi-orari-del-mondo-6">Etichetta / Promemoria</label>
              <input
                id="fusi-orari-del-mondo-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                className="fusi-orari-del-mondo-7"
              />
            </div>
          </div>

          <div className="fusi-orari-del-mondo-11">
            <button type="submit" className="fusi-orari-del-mondo-9">Calcola e aggiorna</button>
            <button type="button" onClick={handleReset} className="fusi-orari-del-mondo-10">Reimposta</button>
          </div>
        </form>

        <div className="fusi-orari-del-mondo-12" role="status" aria-live="polite">
          <p className="fusi-orari-del-mondo-13">Risultati calcolati — {customNote}</p>
          <p>{statusMessage}</p>
          <p>
            Anno: <strong>{year}</strong> ({summaryStats.totalDays} giorni) | Settimana ISO: <strong>W{summaryStats.weekNum}</strong> |
            Giorni lavorativi nell&apos;intervallo: <strong>{summaryStats.workdaysCount}</strong> su {summaryStats.totalRangeDays} giorni |
            Giorni mancanti alla data finale: <strong>{summaryStats.diffDays}</strong> |
            Ora stimata con offset: <strong>{summaryStats.formattedTargetHour}</strong> |
            Fase lunare indicativa: <strong>{summaryStats.moonPhase}</strong>
          </p>

          <table className="fusi-orari-del-mondo-14">
            <thead>
              <tr>
                {GIORNI_IT.map((g) => (
                  <th key={g} scope="col">{g}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {GIORNI_IT.map((g, idx) => {
                  const dayVal = idx + 1 - summaryStats.startOffset;
                  return (
                    <td key={g}>
                      {dayVal > 0 && dayVal <= summaryStats.daysInCurrentMonth ? dayVal : "—"}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="fusi-orari-del-mondo-15">
        <p>
          Questo strumento dedicato a fuso orario (fuso orario, fusi orari, fusi orari del mondo, fusi orari mondo, mondo fusi orari, fuso orario santo domingo, fuso orario zanzibar) ti consente di consultare date, mesi, settimane e
          intervalli temporali in modo immediato, gratuito e accessibile. Pensato per chi cerca fusi orari o fusi orari del mondo,
          unisce chiarezza visiva e rapidità di esecuzione direttamente nel browser senza attese.
        </p>
        <p>
          Che tu stia organizzando impegni annuali, verificando fusi orari mondo o confrontando scadenze operative, l&apos;interfaccia
          restituisce dati ordinati con elevato contrasto e piena compatibilità con lettori di schermo e tastiera.
        </p>
        <p>
          Ogni parametro impostato aggiorna istantaneamente il riepilogo, permettendoti di pianificare con precisione senza
          dipendere da servizi esterni lenti o configurazioni complesse.
        </p>

        <div className="fusi-orari-del-mondo-19">
          <svg
            width="100%"
            height="72"
            viewBox="0 0 640 72"
            role="img"
            aria-label="Schema visivo di pianificazione temporale per Fusi Orari del Mondo e Conversione Ora"
          >
            <rect x="0" y="0" width="210" height="72" rx="8" fill="#0f5132" />
            <text x="105" y="42" fill="#ffffff" fontSize="16" fontWeight="700" textAnchor="middle">
              Pianificazione
            </text>
            <rect x="215" y="0" width="210" height="72" rx="8" fill="#f1f5f9" stroke="#cbd5e1" />
            <text x="320" y="42" fill="#111827" fontSize="16" fontWeight="700" textAnchor="middle">
              Verifica Date
            </text>
            <rect x="430" y="0" width="210" height="72" rx="8" fill="#b91c1c" />
            <text x="535" y="42" fill="#ffffff" fontSize="16" fontWeight="700" textAnchor="middle">
              Organizzazione
            </text>
          </svg>
        </div>

        <h2>Come utilizzare fuso orario passo dopo passo</h2>
        <p>
          Per iniziare con fuso orario, inserisci l&apos;anno desiderato, seleziona il mese e imposta data iniziale, data
          finale ed eventuale scostamento orario. In pochi istanti otterrai una panoramica chiara per fusi orari e
          tutte le voci correlate come fusi orari del mondo.
        </p>
        <p>
          Puoi modificare i campi in qualsiasi momento per confrontare periodi diversi, verificare la durata di un
          progetto o annotare promemoria rapidi legati a fusi orari mondo.
        </p>
        <p>
          L&apos;uso del pulsante di reimpostazione riporta subito i valori allo stato iniziale, facilitando prove ripetute
          senza ricaricare l&apos;intera pagina.
        </p>

        <h2>Funzionalità principali di Fusi Orari del Mondo e Conversione Ora</h2>
        <p>
          La struttura del tool integra calcoli rapidi sul calendario gregoriano, conteggio dei giorni lavorativi e
          confronto temporale, risultando ideale per chi approfondisce fuso orario, fusi orari, fusi orari del mondo, fusi orari mondo, mondo fusi orari, fuso orario santo domingo, fuso orario zanzibar.
        </p>
        <p>
          Il contrasto cromatico bilanciato, l&apos;assenza di distrazioni superflue e le etichette accessibili garantiscono
          una consultazione fluida in ogni contesto.
        </p>

        <h2>Esempi pratici e casi d&apos;uso quotidiani</h2>
        <p>
          In ambito lavorativo e personale, fuso orario aiuta a stimare finestre operative, preparare riunioni o
          allineare scadenze tra team in diverse aree geografiche, includendo riferimenti a fusi orari e fusi orari del mondo.
        </p>
        <p>
          Anche per chi studia la storia dei calendari o pianifica eventi stagionali, avere sott&apos;occhio le parole chiave
          come fusi orari mondo rende la ricerca più rapida e ordinata.
        </p>
        <p>
          Ogni risultato è pensato per essere comprensibile a colpo d&apos;occhio, riducendo i margini di errore nella gestione
          quotidiana del tempo.
        </p>

        <h2>Consigli per una pianificazione accurata</h2>
        <p>
          Controlla sempre l&apos;anno selezionato e l&apos;intervallo di date prima di confermare scadenze importanti, soprattutto
          quando operi su fuso orario o su fuso orario, fusi orari, fusi orari del mondo, fusi orari mondo, mondo fusi orari, fuso orario santo domingo, fuso orario zanzibar.
        </p>
        <p>
          Combina questo strumento con gli altri calcolatori dedicati al tempo per ottenere una visione completa di
          settimane, mesi, fusi orari e ricorrenze.
        </p>
      </div>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Questi calcolatori e strumenti potrebbero risultare utili:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/it/calendario-2027">Calendario 2027 e Storico Annuale</a>
        <a href="/it/calendario-online-gratis">Calendario Online Mensile</a>
        <a href="/it/calendario-week">Calendario Settimanale e Numero Settimana</a>
        <a href="/it/calendario-mensile-da-stampare">Calendario Stampabile e Foglio Mensile</a>
        <a href="/it/conto-alla-rovescia">Conto alla Rovescia e Countdown Eventi</a>
        <a href="/it/giorni-di-lavoro">Calcolatore Giorni Lavorativi e Festività</a>
        <a href="/it/calendario-della-luna">Calendario Lunare e Fasi della Luna</a>
            `)
          }}
        />
      </div>

      <section aria-label="Domande frequenti">
        <h2>Domande frequenti (FAQ)</h2>
        {itFusiOrariDelMondoFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="fusi-orari-del-mondo-17">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                  className="fusi-orari-del-mondo-16"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="fusi-orari-del-mondo-18">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
