"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { svCalculatorFaqs } from "./faq";
import "./style.css";

export default function svDatumraknareTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [startDate, setStartDate] = useState<string>("2026-01-01");
  const [endDate, setEndDate] = useState<string>("2026-12-31");
  const [includeEndDay, setIncludeEndDay] = useState<boolean>(true);
  const [deltaDays, setDeltaDays] = useState<string>("14");
  const [deltaMode, setDeltaMode] = useState<"add" | "subtract">("add");

  const calculation = useMemo(() => {
    if (!startDate.trim() || !endDate.trim() || deltaDays.trim() === "") {
      return { error: "Varning: Välj både startdatum och slutdatum samt ange antal dagar.", data: null };
    }
    const dStart = new Date(`${startDate}T00:00:00`);
    const dEnd = new Date(`${endDate}T00:00:00`);
    const dNum = Number(deltaDays);
    if (Number.isNaN(dStart.getTime()) || Number.isNaN(dEnd.getTime())) {
      return { error: "Varning: Ange giltiga kalenderdatum.", data: null };
    }
    if (!Number.isFinite(dNum) || dNum < 0) {
      return { error: "Varning: Antal dagar att lägga till eller dra ifrån måste vara 0 eller högre.", data: null };
    }
    const msPerDay = 86400000;
    const rawDiff = Math.round((dEnd.getTime() - dStart.getTime()) / msPerDay);
    if (rawDiff < 0) {
      return { error: "Varning: Slutdatumet får inte vara tidigare än startdatumet.", data: null };
    }
    const totalDays = includeEndDay ? rawDiff + 1 : rawDiff;
    const weeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;
    const years = Math.floor(totalDays / 365.2425);
    const months = Math.floor((totalDays % 365.2425) / 30.4375);

    const signedDelta = deltaMode === "add" ? Math.floor(dNum) : -Math.floor(dNum);
    const shifted = new Date(dStart.getTime() + signedDelta * msPerDay);
    const shiftedDate = shifted.toISOString().slice(0, 10);

    return {
      error: null,
      data: { totalDays, weeks, remDays, years, months, shiftedDate },
    };
  }, [startDate, endDate, includeEndDay, deltaDays, deltaMode]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="datumraknare-1" aria-label="Datumräknare">
      <h1 className="datumraknare-2">Datumräknare – Räkna dagar och antal dagar mellan datum</h1>

      <div className="datumraknare-3">
          <div className="datumraknare-controls-grid">
            <div className="datumraknare-fields-2">
              <label className="datumraknare-field">
                <span className="datumraknare-label">Startdatum</span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="datumraknare-input"
                />
              </label>
              <label className="datumraknare-field">
                <span className="datumraknare-label">Slutdatum</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="datumraknare-input"
                />
              </label>
            </div>

            <label className="datumraknare-checkbox-row">
              <input
                type="checkbox"
                checked={includeEndDay}
                onChange={(e) => setIncludeEndDay(e.target.checked)}
              />
              <span>Inkludera slutdagen i beräkningen</span>
            </label>

            <div className="datumraknare-fields-2">
              <label className="datumraknare-field">
                <span className="datumraknare-label">Lägg till eller dra ifrån dagar</span>
                <input
                  type="number"
                  step="1"
                  value={deltaDays}
                  onChange={(e) => setDeltaDays(e.target.value)}
                  className="datumraknare-input"
                />
              </label>
              <label className="datumraknare-field">
                <span className="datumraknare-label">Räknesätt för dagar</span>
                <select
                  value={deltaMode}
                  onChange={(e) => setDeltaMode(e.target.value as "add" | "subtract")}
                  className="datumraknare-input"
                >
                  <option value="add">Lägg till dagar (+)</option>
                  <option value="subtract">Dra ifrån dagar (-)</option>
                </select>
              </label>
            </div>
          </div>

          {calculation.error ? (
            <div className="datumraknare-warning" role="alert">
              {calculation.error}
            </div>
          ) : calculation.data ? (
            <div className="datumraknare-results" aria-live="polite">
              <div className="datumraknare-result-card datumraknare-result-card--primary">
                <span className="datumraknare-result-label">Totalt kalenderdagar</span>
                <strong className="datumraknare-result-value">{calculation.data.totalDays} dagar</strong>
              </div>
              <div className="datumraknare-result-card">
                <span className="datumraknare-result-label">Veckor och dagar</span>
                <strong className="datumraknare-result-value">{calculation.data.weeks} v, {calculation.data.remDays} d</strong>
              </div>
              <div className="datumraknare-result-card">
                <span className="datumraknare-result-label">Ungefärliga år och månader</span>
                <strong className="datumraknare-result-value">{calculation.data.years} år, {calculation.data.months} mån</strong>
              </div>
              <div className="datumraknare-result-card">
                <span className="datumraknare-result-label">Nytt beräknat datum</span>
                <strong className="datumraknare-result-value">{calculation.data.shiftedDate}</strong>
              </div>
            </div>
          ) : null}
      </div>

      <article className="datumraknare-4">
        <p className="datumraknare-5">Denna räkna dagar låter dig hantera antal dagar mellan datum och datumräknare helt automatiskt utan att du behöver klicka på någon knapp. Varje ändring i fälten uppdaterar resultatet direkt och visar tydliga varningar om inmatningen är ofullständig eller felaktig.</p>
        <p className="datumraknare-5">Oavsett om du söker efter räkna dagar, antal dagar mellan datum, datumräknare för daglig planering, arbete eller personliga mål ger verktyget dig exakta siffror på ett ögonblick. Gränssnittet är byggt i nordisk stil med tydlig kontrast, snabb prestanda och full tillgänglighet.</p>
        <p className="datumraknare-5">Genom att kombinera automatisk validering med överskådliga resultatkort blir det enkelt att kontrollera värden innan du använder dem i scheman, rapporter eller anteckningar.</p>

        <figure className="datumraknare-diagram-wrap">
          <svg
            className="datumraknare-diagram-svg"
            viewBox="0 0 720 140"
            role="img"
            aria-label="Datumräknare tidsaxel mellan startdatum och slutdatum"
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
            <text x="610" y="88" textAnchor="middle" fill="#fff8eb" fontSize="12">Automatisk datumräknare & </text>
          </svg>
          <figcaption className="datumraknare-diagram-caption">Automatisk datumräknare & dagintervall</figcaption>
        </figure>

        <h2 className="datumraknare-6">Så använder du Datumräknare steg för steg</h2>
          <p className="datumraknare-5">Börja med att fylla i alla obligatoriska fält i räkna dagar. Så snart värdena är giltiga beräknar verktyget utfallet automatiskt utan fördröjning.</p>
          <p className="datumraknare-5">Om något fält saknas eller innehåller ett ogiltigt värde visas en tydlig varningstext så att du ser exakt vad som behöver kompletteras för antal dagar mellan datum.</p>
          <p className="datumraknare-5">När du justerar ett tal eller ett datum uppdateras alla utdata direkt, inklusive datumräknare.</p>

        <h2 className="datumraknare-6">Viktiga funktioner för räkna dagar, antal dagar mellan datum, datumräknare</h2>
          <p className="datumraknare-5">Verktyget är skapat för att ge maximal noggrannhet vid räkna dagar, antal dagar mellan datum, datumräknare med omedelbar respons i webbläsaren.</p>
          <p className="datumraknare-5">Istället för att gömma resultat bakom en knapp visas beräkningen löpande och rensar otydliga utslag när villkor inte är uppfyllda.</p>
          <p className="datumraknare-5">Det gör det enkelt att arbeta snabbt och säkert oavsett om du använder dator eller mobil.</p>

        <h2 className="datumraknare-6">Praktiska exempel och vanliga användningsområden</h2>
          <p className="datumraknare-5">I vardagen används räkna dagar ofta för att planera tidsåtgång, stämma av intervall eller följa upp viktiga datum där räkna dagar, antal dagar mellan datum, datumräknare spelar roll.</p>
          <p className="datumraknare-5">Genom att testa olika värden i realtid kan du snabbt jämföra alternativ och undvika manuella räknefel.</p>
          <p className="datumraknare-5">Tydliga sammanfattningar hjälper dig att direkt se både helheten och de enskilda delarna.</p>

        <h2 className="datumraknare-6">Kvalitet, hastighet och tillgänglighet i fokus</h2>
          <p className="datumraknare-5">Varje del av sidan är uppbyggd med ren kod och anpassad CSS för snabb laddningstid och hög kontrast utan onödiga störningsmoment.</p>
          <p className="datumraknare-5">Tydliga rubriker, semantiska element och begripliga felmeddelanden gör verktyget lättanvänt för alla besökare som söker räkna dagar, antal dagar mellan datum, datumräknare.</p>
      </article>

      <div className="maintenance-1">
        <p>
          Dessa kalkylatorer och verktyg på svenska kan också vara användbara:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/sv/tidkalkylator">Tidkalkylator – Räkna timmar och minuter</a>
        <a href="/sv/rakna-arbetstimmar">Arbetstid Kalkylator – Räkna arbetstimmar</a>
        <a href="/sv/vecko-nummer">Veckonummer Kalkylator – Hitta ISO-vecka</a>
        <a href="/sv/kalender-med-veckonummer">Kalender med Veckonummer – Månadskalender</a>
        <a href="/sv/rakna-ut-gravid-vecka">Graviditetsvecka Kalkylator – Räkna ut gravid vecka</a>
      `),
          }}
        />
      </div>

      <section className="datumraknare-7" aria-label="Vanliga frågor">
        <h2 className="datumraknare-8">Vanliga frågor (FAQ)</h2>
        {svCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="datumraknare-9">
              <h3 className="datumraknare-10">
                <button
                  type="button"
                  className="datumraknare-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen ? (
                <p className="datumraknare-faq-answer">{item.answer}</p>
              ) : null}
            </div>
          );
        })}
      </section>
    </section>
  );
}
