"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { svCalculatorFaqs } from "./faq";
import "./style.css";

export default function svVeckoNummerTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [selectedDate, setSelectedDate] = useState<string>("2026-12-14");
  const [yearInput, setYearInput] = useState<string>("2026");

  const calculation = useMemo(() => {
    if (!selectedDate.trim() || yearInput.trim() === "") {
      return { error: "Varning: Välj både ett datum och ett år för att se veckonummer.", data: null };
    }
    const yrNum = Number(yearInput);
    if (!Number.isInteger(yrNum) || yrNum < 1900 || yrNum > 2100) {
      return { error: "Varning: Ange ett giltigt årtal mellan 1900 och 2100.", data: null };
    }
    const base = new Date(`${selectedDate}T00:00:00`);
    if (Number.isNaN(base.getTime())) {
      return { error: "Varning: Ogiltigt datumformat.", data: null };
    }
    const adjusted = new Date(Date.UTC(yrNum, base.getMonth(), base.getDate()));
    if (adjusted.getUTCMonth() !== base.getMonth()) {
      return { error: "Varning: Det valda datumet finns inte under det angivna året (till exempel 29 februari).", data: null };
    }
    const dayNum = adjusted.getUTCDay() || 7;
    const thursday = new Date(adjusted);
    thursday.setUTCDate(adjusted.getUTCDate() + 4 - dayNum);
    const isoYear = thursday.getUTCFullYear();
    const yearStart = new Date(Date.UTC(isoYear, 0, 1));
    const week = Math.ceil((((thursday.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);

    const monday = new Date(adjusted);
    monday.setUTCDate(adjusted.getUTCDate() - (dayNum - 1));
    const sunday = new Date(monday);
    sunday.setUTCDate(monday.getUTCDate() + 6);

    return {
      error: null,
      data: {
        week,
        isoYear,
        chosenYear: yrNum,
        weekStart: monday.toISOString().slice(0, 10),
        weekEnd: sunday.toISOString().slice(0, 10),
      },
    };
  }, [selectedDate, yearInput]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="veckonummer-1" aria-label="Veckonummer Kalkylator">
      <h1 className="veckonummer-2">Veckonummer Kalkylator – Kontrollera veckonummer och vecko nummer</h1>

      <div className="veckonummer-3">
          <div className="veckonummer-controls-grid">
            <div className="veckonummer-fields-2">
              <label className="veckonummer-field">
                <span className="veckonummer-label">Välj datum</span>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="veckonummer-input"
                />
              </label>
              <label className="veckonummer-field">
                <span className="veckonummer-label">Kontrollår (ISO-år)</span>
                <input
                  type="number"
                  min="1900"
                  max="2100"
                  step="1"
                  value={yearInput}
                  onChange={(e) => setYearInput(e.target.value)}
                  className="veckonummer-input"
                />
              </label>
            </div>
          </div>

          {calculation.error ? (
            <div className="veckonummer-warning" role="alert">
              {calculation.error}
            </div>
          ) : calculation.data ? (
            <div className="veckonummer-results" aria-live="polite">
              <div className="veckonummer-result-card veckonummer-result-card--primary">
                <span className="veckonummer-result-label">ISO Veckonummer</span>
                <strong className="veckonummer-result-value">Vecka {calculation.data.week}</strong>
              </div>
              <div className="veckonummer-result-card">
                <span className="veckonummer-result-label">Veckostart (Måndag)</span>
                <strong className="veckonummer-result-value">{calculation.data.weekStart}</strong>
              </div>
              <div className="veckonummer-result-card">
                <span className="veckonummer-result-label">Veckoslut (Söndag)</span>
                <strong className="veckonummer-result-value">{calculation.data.weekEnd}</strong>
              </div>
              <div className="veckonummer-result-card">
                <span className="veckonummer-result-label">ISO-år &amp; valt år</span>
                <strong className="veckonummer-result-value">{calculation.data.isoYear} (vald: {calculation.data.chosenYear})</strong>
              </div>
            </div>
          ) : null}
      </div>

      <article className="veckonummer-4">
        <p className="veckonummer-5">Denna veckonummer låter dig hantera vecko nummer och vecko nummer helt automatiskt utan att du behöver klicka på någon knapp. Varje ändring i fälten uppdaterar resultatet direkt och visar tydliga varningar om inmatningen är ofullständig eller felaktig.</p>
        <p className="veckonummer-5">Oavsett om du söker efter veckonummer, vecko nummer för daglig planering, arbete eller personliga mål ger verktyget dig exakta siffror på ett ögonblick. Gränssnittet är byggt i nordisk stil med tydlig kontrast, snabb prestanda och full tillgänglighet.</p>
        <p className="veckonummer-5">Genom att kombinera automatisk validering med överskådliga resultatkort blir det enkelt att kontrollera värden innan du använder dem i scheman, rapporter eller anteckningar.</p>

        <figure className="veckonummer-diagram-wrap">
          <svg
            className="veckonummer-diagram-svg"
            viewBox="0 0 720 140"
            role="img"
            aria-label="ISO-8601 veckonummer struktur från måndag till söndag"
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
            <text x="610" y="88" textAnchor="middle" fill="#fff8eb" fontSize="12">Svenskt ISO-veckonummer & </text>
          </svg>
          <figcaption className="veckonummer-diagram-caption">Svenskt ISO-veckonummer & veckointervall</figcaption>
        </figure>

        <h2 className="veckonummer-6">Så använder du Veckonummer Kalkylator steg för steg</h2>
          <p className="veckonummer-5">Börja med att fylla i alla obligatoriska fält i veckonummer. Så snart värdena är giltiga beräknar verktyget utfallet automatiskt utan fördröjning.</p>
          <p className="veckonummer-5">Om något fält saknas eller innehåller ett ogiltigt värde visas en tydlig varningstext så att du ser exakt vad som behöver kompletteras för vecko nummer.</p>
          <p className="veckonummer-5">När du justerar ett tal eller ett datum uppdateras alla utdata direkt, inklusive vecko nummer.</p>

        <h2 className="veckonummer-6">Viktiga funktioner för veckonummer, vecko nummer</h2>
          <p className="veckonummer-5">Verktyget är skapat för att ge maximal noggrannhet vid veckonummer, vecko nummer med omedelbar respons i webbläsaren.</p>
          <p className="veckonummer-5">Istället för att gömma resultat bakom en knapp visas beräkningen löpande och rensar otydliga utslag när villkor inte är uppfyllda.</p>
          <p className="veckonummer-5">Det gör det enkelt att arbeta snabbt och säkert oavsett om du använder dator eller mobil.</p>

        <h2 className="veckonummer-6">Praktiska exempel och vanliga användningsområden</h2>
          <p className="veckonummer-5">I vardagen används veckonummer ofta för att planera tidsåtgång, stämma av intervall eller följa upp viktiga datum där veckonummer, vecko nummer spelar roll.</p>
          <p className="veckonummer-5">Genom att testa olika värden i realtid kan du snabbt jämföra alternativ och undvika manuella räknefel.</p>
          <p className="veckonummer-5">Tydliga sammanfattningar hjälper dig att direkt se både helheten och de enskilda delarna.</p>

        <h2 className="veckonummer-6">Kvalitet, hastighet och tillgänglighet i fokus</h2>
          <p className="veckonummer-5">Varje del av sidan är uppbyggd med ren kod och anpassad CSS för snabb laddningstid och hög kontrast utan onödiga störningsmoment.</p>
          <p className="veckonummer-5">Tydliga rubriker, semantiska element och begripliga felmeddelanden gör verktyget lättanvänt för alla besökare som söker veckonummer, vecko nummer.</p>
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
        <a href="/sv/rakna-arbetstimmar">Arbetstid Kalkylator – Räkna arbetstimmar</a>
        <a href="/sv/kalender-med-veckonummer">Kalender med Veckonummer – Månadskalender</a>
        <a href="/sv/rakna-ut-gravid-vecka">Graviditetsvecka Kalkylator – Räkna ut gravid vecka</a>
      `),
          }}
        />
      </div>

      <section className="veckonummer-7" aria-label="Vanliga frågor">
        <h2 className="veckonummer-8">Vanliga frågor (FAQ)</h2>
        {svCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="veckonummer-9">
              <h3 className="veckonummer-10">
                <button
                  type="button"
                  className="veckonummer-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen ? (
                <p className="veckonummer-faq-answer">{item.answer}</p>
              ) : null}
            </div>
          );
        })}
      </section>
    </section>
  );
}
