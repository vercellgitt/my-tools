"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { svCalculatorFaqs } from "./faq";
import "./style.css";

export default function svGravidVeckaTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [basis, setBasis] = useState<"lmp" | "due" | "ultrasound">("lmp");
  const [anchorDate, setAnchorDate] = useState<string>("2026-08-01");
  const [ultrasoundDate, setUltrasoundDate] = useState<string>("2026-10-15");
  const [usWeeks, setUsWeeks] = useState<string>("10");
  const [usDays, setUsDays] = useState<string>("4");

  const calculation = useMemo(() => {
    if (!anchorDate.trim()) {
      return { error: "Varning: Välj ett giltigt datum för att räkna ut graviditetsveckan.", data: null };
    }
    const anchor = new Date(`${anchorDate}T00:00:00`);
    if (Number.isNaN(anchor.getTime())) {
      return { error: "Varning: Ogiltigt datumformat.", data: null };
    }
    const msPerDay = 86400000;
    const totalGestationDays = 280;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let dueDate: Date;
    if (basis === "lmp") {
      dueDate = new Date(anchor.getTime() + totalGestationDays * msPerDay);
    } else if (basis === "due") {
      dueDate = anchor;
    } else {
      if (!ultrasoundDate.trim() || usWeeks.trim() === "" || usDays.trim() === "") {
        return { error: "Varning: Fyll i ultraljudsdatum samt veckor och dagar vid ultraljud.", data: null };
      }
      const usDate = new Date(`${ultrasoundDate}T00:00:00`);
      const wNum = Number(usWeeks);
      const dNum = Number(usDays);
      if (Number.isNaN(usDate.getTime()) || !Number.isFinite(wNum) || !Number.isFinite(dNum) || wNum < 0 || wNum > 42 || dNum < 0 || dNum > 6) {
        return { error: "Varning: Ange giltiga värden (veckor 0–42 och dagar 0–6) för ultraljudet.", data: null };
      }
      const elapsedAtUs = wNum * 7 + dNum;
      dueDate = new Date(usDate.getTime() + (totalGestationDays - elapsedAtUs) * msPerDay);
    }

    const elapsedDays = totalGestationDays - Math.round((dueDate.getTime() - today.getTime()) / msPerDay);
    if (elapsedDays < 0) {
      return { error: "Varning: Det valda datumet ger ännu inte påbörjad graviditetsvecka i förhållande till idag.", data: null };
    }
    if (elapsedDays > 301) {
      return { error: "Varning: Det valda datumet ligger mer än 43 veckor bakåt och behöver kontrolleras.", data: null };
    }

    const weeks = Math.floor(elapsedDays / 7);
    const days = elapsedDays % 7;
    const daysRemaining = Math.max(0, Math.round((dueDate.getTime() - today.getTime()) / msPerDay));
    const trimester = weeks < 13 ? "Första trimestern" : weeks < 27 ? "Andra trimestern" : "Tredje trimestern";
    const progressPct = Math.min(100, Math.max(0, Math.round((elapsedDays / totalGestationDays) * 100)));

    return {
      error: null,
      data: {
        weeks,
        days,
        dueDateStr: dueDate.toISOString().slice(0, 10),
        trimester,
        daysRemaining,
        progressPct,
      },
    };
  }, [basis, anchorDate, ultrasoundDate, usWeeks, usDays]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="gravidvecka-1" aria-label="Graviditetsvecka Kalkylator">
      <h1 className="gravidvecka-2">Räkna ut gravid vecka – Gravid vecka räkna ut automatiskt</h1>

      <div className="gravidvecka-3">
          <div className="gravidvecka-controls-grid">
            <div className="gravidvecka-mode-group" role="group" aria-label="Beräkningsunderlag">
              <button
                type="button"
                className={`gravidvecka-mode-btn ${basis === "lmp" ? "gravidvecka-mode-btn--active" : ""}`}
                aria-pressed={basis === "lmp"}
                onClick={() => setBasis("lmp")}
              >
                Senaste mens (LMP)
              </button>
              <button
                type="button"
                className={`gravidvecka-mode-btn ${basis === "due" ? "gravidvecka-mode-btn--active" : ""}`}
                aria-pressed={basis === "due"}
                onClick={() => setBasis("due")}
              >
                Beräknad förlossning
              </button>
              <button
                type="button"
                className={`gravidvecka-mode-btn ${basis === "ultrasound" ? "gravidvecka-mode-btn--active" : ""}`}
                aria-pressed={basis === "ultrasound"}
                onClick={() => setBasis("ultrasound")}
              >
                Ultraljud (valfritt)
              </button>
            </div>

            <div className="gravidvecka-fields-2">
              <label className="gravidvecka-field">
                <span className="gravidvecka-label">
                  {basis === "due" ? "Beräknat förlossningsdatum" : "Första dagen i senaste mens (LMP)"}
                </span>
                <input
                  type="date"
                  value={anchorDate}
                  onChange={(e) => setAnchorDate(e.target.value)}
                  className="gravidvecka-input"
                />
              </label>
              {basis === "ultrasound" ? (
                <label className="gravidvecka-field">
                  <span className="gravidvecka-label">Ultraljudsdatum</span>
                  <input
                    type="date"
                    value={ultrasoundDate}
                    onChange={(e) => setUltrasoundDate(e.target.value)}
                    className="gravidvecka-input"
                  />
                </label>
              ) : (
                <div className="gravidvecka-field">
                  <span className="gravidvecka-label">Standardgraviditet</span>
                  <div className="gravidvecka-info-pill">280 dagar (40 veckor + 0 dagar)</div>
                </div>
              )}
            </div>

            {basis === "ultrasound" ? (
              <div className="gravidvecka-fields-2">
                <label className="gravidvecka-field">
                  <span className="gravidvecka-label">Graviditetsveckor vid ultraljud</span>
                  <input
                    type="number"
                    min="0"
                    max="42"
                    step="1"
                    value={usWeeks}
                    onChange={(e) => setUsWeeks(e.target.value)}
                    className="gravidvecka-input"
                  />
                </label>
                <label className="gravidvecka-field">
                  <span className="gravidvecka-label">Dagar vid ultraljud (0–6)</span>
                  <input
                    type="number"
                    min="0"
                    max="6"
                    step="1"
                    value={usDays}
                    onChange={(e) => setUsDays(e.target.value)}
                    className="gravidvecka-input"
                  />
                </label>
              </div>
            ) : null}
          </div>

          {calculation.error ? (
            <div className="gravidvecka-warning" role="alert">
              {calculation.error}
            </div>
          ) : calculation.data ? (
            <div className="gravidvecka-results" aria-live="polite">
              <div className="gravidvecka-result-card gravidvecka-result-card--primary">
                <span className="gravidvecka-result-label">Aktuell graviditetsvecka</span>
                <strong className="gravidvecka-result-value">Vecka {calculation.data.weeks} + {calculation.data.days} d</strong>
              </div>
              <div className="gravidvecka-result-card">
                <span className="gravidvecka-result-label">Beräknat förlossningsdatum</span>
                <strong className="gravidvecka-result-value">{calculation.data.dueDateStr}</strong>
              </div>
              <div className="gravidvecka-result-card">
                <span className="gravidvecka-result-label">Trimester</span>
                <strong className="gravidvecka-result-value">{calculation.data.trimester}</strong>
              </div>
              <div className="gravidvecka-result-card">
                <span className="gravidvecka-result-label">Uppskattade dagar kvar</span>
                <strong className="gravidvecka-result-value">{calculation.data.daysRemaining} dagar</strong>
              </div>
              <div className="gravidvecka-result-card">
                <span className="gravidvecka-result-label">Veckoframsteg</span>
                <strong className="gravidvecka-result-value">{calculation.data.progressPct}%</strong>
              </div>
            </div>
          ) : null}
      </div>

      <article className="gravidvecka-4">
        <p className="gravidvecka-5">Denna räkna ut gravid vecka låter dig hantera räkna ut vecka gravid och gravid vecka räkna ut helt automatiskt utan att du behöver klicka på någon knapp. Varje ändring i fälten uppdaterar resultatet direkt och visar tydliga varningar om inmatningen är ofullständig eller felaktig.</p>
        <p className="gravidvecka-5">Oavsett om du söker efter räkna ut gravid vecka, räkna ut vecka gravid, gravid vecka räkna ut för daglig planering, arbete eller personliga mål ger verktyget dig exakta siffror på ett ögonblick. Gränssnittet är byggt i nordisk stil med tydlig kontrast, snabb prestanda och full tillgänglighet.</p>
        <p className="gravidvecka-5">Genom att kombinera automatisk validering med överskådliga resultatkort blir det enkelt att kontrollera värden innan du använder dem i scheman, rapporter eller anteckningar.</p>

        <figure className="gravidvecka-diagram-wrap">
          <svg
            className="gravidvecka-diagram-svg"
            viewBox="0 0 720 140"
            role="img"
            aria-label="Graviditetsförlopp uppdelat i tre trimestrar och 40 veckor"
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
            <text x="610" y="88" textAnchor="middle" fill="#fff8eb" fontSize="12">Graviditetsveckor, trimest</text>
          </svg>
          <figcaption className="gravidvecka-diagram-caption">Graviditetsveckor, trimester & beräknat datum</figcaption>
        </figure>

        <h2 className="gravidvecka-6">Så använder du Graviditetsvecka Kalkylator steg för steg</h2>
          <p className="gravidvecka-5">Börja med att fylla i alla obligatoriska fält i räkna ut gravid vecka. Så snart värdena är giltiga beräknar verktyget utfallet automatiskt utan fördröjning.</p>
          <p className="gravidvecka-5">Om något fält saknas eller innehåller ett ogiltigt värde visas en tydlig varningstext så att du ser exakt vad som behöver kompletteras för räkna ut vecka gravid.</p>
          <p className="gravidvecka-5">När du justerar ett tal eller ett datum uppdateras alla utdata direkt, inklusive gravid vecka räkna ut.</p>

        <h2 className="gravidvecka-6">Viktiga funktioner för räkna ut gravid vecka, räkna ut vecka gravid, gravid vecka räkna ut</h2>
          <p className="gravidvecka-5">Verktyget är skapat för att ge maximal noggrannhet vid räkna ut gravid vecka, räkna ut vecka gravid, gravid vecka räkna ut med omedelbar respons i webbläsaren.</p>
          <p className="gravidvecka-5">Istället för att gömma resultat bakom en knapp visas beräkningen löpande och rensar otydliga utslag när villkor inte är uppfyllda.</p>
          <p className="gravidvecka-5">Det gör det enkelt att arbeta snabbt och säkert oavsett om du använder dator eller mobil.</p>

        <h2 className="gravidvecka-6">Praktiska exempel och vanliga användningsområden</h2>
          <p className="gravidvecka-5">I vardagen används räkna ut gravid vecka ofta för att planera tidsåtgång, stämma av intervall eller följa upp viktiga datum där räkna ut gravid vecka, räkna ut vecka gravid, gravid vecka räkna ut spelar roll.</p>
          <p className="gravidvecka-5">Genom att testa olika värden i realtid kan du snabbt jämföra alternativ och undvika manuella räknefel.</p>
          <p className="gravidvecka-5">Tydliga sammanfattningar hjälper dig att direkt se både helheten och de enskilda delarna.</p>

        <h2 className="gravidvecka-6">Kvalitet, hastighet och tillgänglighet i fokus</h2>
          <p className="gravidvecka-5">Varje del av sidan är uppbyggd med ren kod och anpassad CSS för snabb laddningstid och hög kontrast utan onödiga störningsmoment.</p>
          <p className="gravidvecka-5">Tydliga rubriker, semantiska element och begripliga felmeddelanden gör verktyget lättanvänt för alla besökare som söker räkna ut gravid vecka, räkna ut vecka gravid, gravid vecka räkna ut.</p>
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
        <a href="/sv/vecko-nummer">Veckonummer Kalkylator – Hitta ISO-vecka</a>
        <a href="/sv/kalender-med-veckonummer">Kalender med Veckonummer – Månadskalender</a>
      `),
          }}
        />
      </div>

      <section className="gravidvecka-7" aria-label="Vanliga frågor">
        <h2 className="gravidvecka-8">Vanliga frågor (FAQ)</h2>
        {svCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="gravidvecka-9">
              <h3 className="gravidvecka-10">
                <button
                  type="button"
                  className="gravidvecka-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen ? (
                <p className="gravidvecka-faq-answer">{item.answer}</p>
              ) : null}
            </div>
          );
        })}
      </section>
    </section>
  );
}
