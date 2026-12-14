"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { svCalculatorFaqs } from "./faq";
import "./style.css";

export default function svRaknaArbetstimmarTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  interface ShiftItem {
    id: number;
    start: string;
    end: string;
    breakMin: string;
  }
  const [shifts, setShifts] = useState<ShiftItem[]>([
    { id: 1, start: "08:00", end: "16:30", breakMin: "30" },
  ]);
  const [daysPerWeek, setDaysPerWeek] = useState<string>("5");

  const addShift = () => {
    setShifts((prev) => [
      ...prev,
      { id: Date.now(), start: "09:00", end: "17:00", breakMin: "30" },
    ]);
  };

  const removeShift = (id: number) => {
    setShifts((prev) => (prev.length > 1 ? prev.filter((item) => item.id !== id) : prev));
  };

  const updateShift = (id: number, field: keyof Omit<ShiftItem, "id">, value: string) => {
    setShifts((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const calculation = useMemo(() => {
    const dpWeek = Number(daysPerWeek);
    if (daysPerWeek.trim() === "" || !Number.isFinite(dpWeek) || dpWeek < 1 || dpWeek > 7) {
      return { error: "Varning: Ange antal arbetsdagar per vecka mellan 1 och 7.", data: null };
    }
    let grossMinTotal = 0;
    let breakMinTotal = 0;
    let netMinTotal = 0;

    for (let i = 0; i < shifts.length; i += 1) {
      const s = shifts[i];
      if (!s.start.trim() || !s.end.trim() || s.breakMin.trim() === "") {
        return { error: `Varning: Fyll i starttid, sluttid och rast för arbetspass ${i + 1}.`, data: null };
      }
      const [sh, sm] = s.start.split(":").map(Number);
      const [eh, em] = s.end.split(":").map(Number);
      const brk = Number(s.breakMin);
      if ([sh, sm, eh, em].some((n) => Number.isNaN(n)) || !Number.isFinite(brk) || brk < 0) {
        return { error: `Varning: Ogiltiga tids- eller rastvärden i arbetspass ${i + 1}.`, data: null };
      }
      const startMins = sh * 60 + sm;
      let endMins = eh * 60 + em;
      if (endMins <= startMins) {
        endMins += 24 * 60;
      }
      const span = endMins - startMins;
      if (brk >= span) {
        return { error: `Varning: Rasten i arbetspass ${i + 1} får inte vara lika lång som eller längre än arbetspasset.`, data: null };
      }
      grossMinTotal += span;
      breakMinTotal += brk;
      netMinTotal += span - brk;
    }

    const netHours = netMinTotal / 60;
    return {
      error: null,
      data: {
        grossHours: grossMinTotal / 60,
        breakMinutes: breakMinTotal,
        netHours,
        netMinutes: netMinTotal,
        weeklyHours: netHours * dpWeek,
      },
    };
  }, [shifts, daysPerWeek]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="arbetstimmar-1" aria-label="Arbetstid Kalkylator">
      <h1 className="arbetstimmar-2">Arbetstid Kalkylator – Räkna arbetstimmar och timmar jobb</h1>

      <div className="arbetstimmar-3">
          <div className="arbetstimmar-controls-grid">
            {shifts.map((shift, idx) => (
              <div key={shift.id} className="arbetstimmar-shift-card">
                <div className="arbetstimmar-shift-header">
                  <h2 className="arbetstimmar-block-title">Arbetspass {idx + 1}</h2>
                  {shifts.length > 1 ? (
                    <button
                      type="button"
                      className="arbetstimmar-remove-btn"
                      onClick={() => removeShift(shift.id)}
                    >
                      Ta bort pass
                    </button>
                  ) : null}
                </div>
                <div className="arbetstimmar-fields-3">
                  <label className="arbetstimmar-field">
                    <span className="arbetstimmar-label">Starttid</span>
                    <input
                      type="time"
                      value={shift.start}
                      onChange={(e) => updateShift(shift.id, "start", e.target.value)}
                      className="arbetstimmar-input"
                    />
                  </label>
                  <label className="arbetstimmar-field">
                    <span className="arbetstimmar-label">Sluttid</span>
                    <input
                      type="time"
                      value={shift.end}
                      onChange={(e) => updateShift(shift.id, "end", e.target.value)}
                      className="arbetstimmar-input"
                    />
                  </label>
                  <label className="arbetstimmar-field">
                    <span className="arbetstimmar-label">Rast (minuter)</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={shift.breakMin}
                      onChange={(e) => updateShift(shift.id, "breakMin", e.target.value)}
                      className="arbetstimmar-input"
                    />
                  </label>
                </div>
              </div>
            ))}

            <div className="arbetstimmar-actions-row">
              <button
                type="button"
                className="arbetstimmar-add-btn"
                onClick={addShift}
              >
                + Lägg till arbetspass
              </button>
              <label className="arbetstimmar-field arbetstimmar-field--compact">
                <span className="arbetstimmar-label">Arbetsdagar per vecka</span>
                <input
                  type="number"
                  min="1"
                  max="7"
                  step="1"
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(e.target.value)}
                  className="arbetstimmar-input"
                />
              </label>
            </div>
          </div>

          {calculation.error ? (
            <div className="arbetstimmar-warning" role="alert">
              {calculation.error}
            </div>
          ) : calculation.data ? (
            <div className="arbetstimmar-results" aria-live="polite">
              <div className="arbetstimmar-result-card arbetstimmar-result-card--primary">
                <span className="arbetstimmar-result-label">Netto arbetstid</span>
                <strong className="arbetstimmar-result-value">{calculation.data.netHours.toFixed(2)} h</strong>
              </div>
              <div className="arbetstimmar-result-card">
                <span className="arbetstimmar-result-label">Brutto arbetstid</span>
                <strong className="arbetstimmar-result-value">{calculation.data.grossHours.toFixed(2)} h</strong>
              </div>
              <div className="arbetstimmar-result-card">
                <span className="arbetstimmar-result-label">Total rasttid</span>
                <strong className="arbetstimmar-result-value">{calculation.data.breakMinutes} min</strong>
              </div>
              <div className="arbetstimmar-result-card">
                <span className="arbetstimmar-result-label">Netto i minuter</span>
                <strong className="arbetstimmar-result-value">{calculation.data.netMinutes} min</strong>
              </div>
              <div className="arbetstimmar-result-card">
                <span className="arbetstimmar-result-label">Uppskattad veckotid</span>
                <strong className="arbetstimmar-result-value">{calculation.data.weeklyHours.toFixed(2)} h/v</strong>
              </div>
            </div>
          ) : null}
      </div>

      <article className="arbetstimmar-4">
        <p className="arbetstimmar-5">Denna räkna timmar jobb låter dig hantera räkna arbetstimmar och räkna timmar helt automatiskt utan att du behöver klicka på någon knapp. Varje ändring i fälten uppdaterar resultatet direkt och visar tydliga varningar om inmatningen är ofullständig eller felaktig.</p>
        <p className="arbetstimmar-5">Oavsett om du söker efter räkna timmar jobb, räkna arbetstimmar, räkna ut arbetstid, räkna ut timmar, räkna timmar för daglig planering, arbete eller personliga mål ger verktyget dig exakta siffror på ett ögonblick. Gränssnittet är byggt i nordisk stil med tydlig kontrast, snabb prestanda och full tillgänglighet.</p>
        <p className="arbetstimmar-5">Genom att kombinera automatisk validering med överskådliga resultatkort blir det enkelt att kontrollera värden innan du använder dem i scheman, rapporter eller anteckningar.</p>

        <figure className="arbetstimmar-diagram-wrap">
          <svg
            className="arbetstimmar-diagram-svg"
            viewBox="0 0 720 140"
            role="img"
            aria-label="Arbetstid kalkylator för arbetspass och raster"
          >
            <rect x="0" y="0" width="720" height="140" rx="12" fill="#f1f6fb" stroke="#b8cde0" strokeWidth="1.5" />
            <rect x="24" y="28" width="196" height="84" rx="8" fill="#005293" />
            <text x="122" y="64" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">1. Inmatning</text>
            <text x="122" y="88" textAnchor="middle" fill="#e6f0f8" fontSize="12">Automatisk kontroll</text>
            <line x1="220" y1="70" x2="262" y2="70" stroke="#005293" strokeWidth="2.5" />
            <polygon points="262,64 274,70 262,76" fill="#005293" />
            <rect x="274" y="28" width="196" height="84" rx="8" fill="#ffffff" stroke="#005293" strokeWidth="2" />
            <text x="372" y="64" textAnchor="middle" fill="#0f172a" fontSize="14" fontWeight="700">2. Realtidslogik</text>
            <text x="372" y="88" textAnchor="middle" fill="#334155" fontSize="12">Ingen knapp krävs</text>
            <line x1="470" y1="70" x2="512" y2="70" stroke="#9a5b13" strokeWidth="2.5" />
            <polygon points="512,64 524,70 512,76" fill="#9a5b13" />
            <rect x="524" y="28" width="172" height="84" rx="8" fill="#9a5b13" />
            <text x="610" y="64" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">3. Resultat</text>
            <text x="610" y="88" textAnchor="middle" fill="#fff8eb" fontSize="12">Automatisk beräkning av ar</text>
          </svg>
          <figcaption className="arbetstimmar-diagram-caption">Automatisk beräkning av arbetstid & raster</figcaption>
        </figure>

        <h2 className="arbetstimmar-6">Så använder du Arbetstid Kalkylator steg för steg</h2>
          <p className="arbetstimmar-5">Börja med att fylla i alla obligatoriska fält i räkna timmar jobb. Så snart värdena är giltiga beräknar verktyget utfallet automatiskt utan fördröjning.</p>
          <p className="arbetstimmar-5">Om något fält saknas eller innehåller ett ogiltigt värde visas en tydlig varningstext så att du ser exakt vad som behöver kompletteras för räkna arbetstimmar.</p>
          <p className="arbetstimmar-5">När du justerar ett tal eller ett datum uppdateras alla utdata direkt, inklusive räkna timmar.</p>

        <h2 className="arbetstimmar-6">Viktiga funktioner för räkna timmar jobb, räkna arbetstimmar, räkna ut arbetstid, räkna ut timmar, räkna timmar</h2>
          <p className="arbetstimmar-5">Verktyget är skapat för att ge maximal noggrannhet vid räkna timmar jobb, räkna arbetstimmar, räkna ut arbetstid, räkna ut timmar, räkna timmar med omedelbar respons i webbläsaren.</p>
          <p className="arbetstimmar-5">Istället för att gömma resultat bakom en knapp visas beräkningen löpande och rensar otydliga utslag när villkor inte är uppfyllda.</p>
          <p className="arbetstimmar-5">Det gör det enkelt att arbeta snabbt och säkert oavsett om du använder dator eller mobil.</p>

        <h2 className="arbetstimmar-6">Praktiska exempel och vanliga användningsområden</h2>
          <p className="arbetstimmar-5">I vardagen används räkna timmar jobb ofta för att planera tidsåtgång, stämma av intervall eller följa upp viktiga datum där räkna timmar jobb, räkna arbetstimmar, räkna ut arbetstid, räkna ut timmar, räkna timmar spelar roll.</p>
          <p className="arbetstimmar-5">Genom att testa olika värden i realtid kan du snabbt jämföra alternativ och undvika manuella räknefel.</p>
          <p className="arbetstimmar-5">Tydliga sammanfattningar hjälper dig att direkt se både helheten och de enskilda delarna.</p>

        <h2 className="arbetstimmar-6">Kvalitet, hastighet och tillgänglighet i fokus</h2>
          <p className="arbetstimmar-5">Varje del av sidan är uppbyggd med ren kod och anpassad CSS för snabb laddningstid och hög kontrast utan onödiga störningsmoment.</p>
          <p className="arbetstimmar-5">Tydliga rubriker, semantiska element och begripliga felmeddelanden gör verktyget lättanvänt för alla besökare som söker räkna timmar jobb, räkna arbetstimmar, räkna ut arbetstid, räkna ut timmar, räkna timmar.</p>
      </article>

      <div className="maintenance-1">
        <p>
          Dessa kalkylatorer och verktyg på svenska kan också vara användbara:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/sv/tidkalkylator">Tidkalkylator – Räkna timmar och minuter</a>
        <a href="/sv/datumraknare">Datumräknare – Räkna dagar mellan datum</a>
        <a href="/sv/vecko-nummer">Veckonummer Kalkylator – Hitta ISO-vecka</a>
        <a href="/sv/kalender-med-veckonummer">Kalender med Veckonummer – Månadskalender</a>
        <a href="/sv/rakna-ut-gravid-vecka">Graviditetsvecka Kalkylator – Räkna ut gravid vecka</a>
      `),
          }}
        />
      </div>

      <section className="arbetstimmar-7" aria-label="Vanliga frågor">
        <h2 className="arbetstimmar-8">Vanliga frågor (FAQ)</h2>
        {svCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="arbetstimmar-9">
              <h3 className="arbetstimmar-10">
                <button
                  type="button"
                  className="arbetstimmar-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen ? (
                <p className="arbetstimmar-faq-answer">{item.answer}</p>
              ) : null}
            </div>
          );
        })}
      </section>
    </section>
  );
}
