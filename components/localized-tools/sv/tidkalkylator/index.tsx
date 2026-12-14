"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { svCalculatorFaqs } from "./faq";
import "./style.css";

export default function svTidkalkylatorTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [operation, setOperation] = useState<"add" | "subtract">("add");
  const [h1, setH1] = useState<string>("2");
  const [m1, setM1] = useState<string>("45");
  const [s1, setS1] = useState<string>("30");
  const [h2, setH2] = useState<string>("1");
  const [m2, setM2] = useState<string>("20");
  const [s2, setS2] = useState<string>("15");

  const calculation = useMemo(() => {
    const vals = [h1, m1, s1, h2, m2, s2];
    if (vals.some((v) => v.trim() === "")) {
      return { error: "Varning: Fyll i samtliga fält för timmar, minuter och sekunder för att se resultatet.", data: null };
    }
    const nums = vals.map((v) => Number(v));
    if (nums.some((n) => !Number.isFinite(n) || n < 0)) {
      return { error: "Varning: Ange giltiga positiva tal (0 eller högre) i alla tidsfält.", data: null };
    }
    const [nh1, nm1, ns1, nh2, nm2, ns2] = nums;
    const secA = Math.floor(nh1) * 3600 + Math.floor(nm1) * 60 + Math.floor(ns1);
    const secB = Math.floor(nh2) * 3600 + Math.floor(nm2) * 60 + Math.floor(ns2);
    const diffSec = operation === "add" ? secA + secB : secA - secB;
    if (diffSec < 0) {
      return { error: "Varning: Vid subtraktion får den andra tiden inte överstiga den första tiden.", data: null };
    }
    const outHours = Math.floor(diffSec / 3600);
    const outMinutes = Math.floor((diffSec % 3600) / 60);
    const outSeconds = diffSec % 60;
    const pad = (n: number) => String(n).padStart(2, "0");
    return {
      error: null,
      data: {
        formatted: `${pad(outHours)}:${pad(outMinutes)}:${pad(outSeconds)}`,
        totalHours: diffSec / 3600,
        totalMinutes: diffSec / 60,
        totalSeconds: diffSec,
      },
    };
  }, [operation, h1, m1, s1, h2, m2, s2]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="tidkalkylator-1" aria-label="Tidkalkylator">
      <h1 className="tidkalkylator-2">Tidkalkylator – Räkna timmar och minuter automatiskt</h1>

      <div className="tidkalkylator-3">
          <div className="tidkalkylator-controls-grid">
            <div className="tidkalkylator-mode-group" role="group" aria-label="Välj räknesätt">
              <button
                type="button"
                className={`tidkalkylator-mode-btn ${operation === "add" ? "tidkalkylator-mode-btn--active" : ""}`}
                aria-pressed={operation === "add"}
                onClick={() => setOperation("add")}
              >
                Addition (+)
              </button>
              <button
                type="button"
                className={`tidkalkylator-mode-btn ${operation === "subtract" ? "tidkalkylator-mode-btn--active" : ""}`}
                aria-pressed={operation === "subtract"}
                onClick={() => setOperation("subtract")}
              >
                Subtraktion (-)
              </button>
            </div>

            <div className="tidkalkylator-block">
              <h2 className="tidkalkylator-block-title">Första tiden</h2>
              <div className="tidkalkylator-fields-3">
                <label className="tidkalkylator-field">
                  <span className="tidkalkylator-label">Timmar</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={h1}
                    onChange={(e) => setH1(e.target.value)}
                    className="tidkalkylator-input"
                  />
                </label>
                <label className="tidkalkylator-field">
                  <span className="tidkalkylator-label">Minuter</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={m1}
                    onChange={(e) => setM1(e.target.value)}
                    className="tidkalkylator-input"
                  />
                </label>
                <label className="tidkalkylator-field">
                  <span className="tidkalkylator-label">Sekunder</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={s1}
                    onChange={(e) => setS1(e.target.value)}
                    className="tidkalkylator-input"
                  />
                </label>
              </div>
            </div>

            <div className="tidkalkylator-block">
              <h2 className="tidkalkylator-block-title">Andra tiden</h2>
              <div className="tidkalkylator-fields-3">
                <label className="tidkalkylator-field">
                  <span className="tidkalkylator-label">Timmar</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={h2}
                    onChange={(e) => setH2(e.target.value)}
                    className="tidkalkylator-input"
                  />
                </label>
                <label className="tidkalkylator-field">
                  <span className="tidkalkylator-label">Minuter</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={m2}
                    onChange={(e) => setM2(e.target.value)}
                    className="tidkalkylator-input"
                  />
                </label>
                <label className="tidkalkylator-field">
                  <span className="tidkalkylator-label">Sekunder</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={s2}
                    onChange={(e) => setS2(e.target.value)}
                    className="tidkalkylator-input"
                  />
                </label>
              </div>
            </div>
          </div>

          {calculation.error ? (
            <div className="tidkalkylator-warning" role="alert">
              {calculation.error}
            </div>
          ) : calculation.data ? (
            <div className="tidkalkylator-results" aria-live="polite">
              <div className="tidkalkylator-result-card tidkalkylator-result-card--primary">
                <span className="tidkalkylator-result-label">Beräkningsresultat</span>
                <strong className="tidkalkylator-result-value">{calculation.data.formatted}</strong>
              </div>
              <div className="tidkalkylator-result-card">
                <span className="tidkalkylator-result-label">Totalt antal timmar</span>
                <strong className="tidkalkylator-result-value">{calculation.data.totalHours.toFixed(2)} h</strong>
              </div>
              <div className="tidkalkylator-result-card">
                <span className="tidkalkylator-result-label">Totalt antal minuter</span>
                <strong className="tidkalkylator-result-value">{calculation.data.totalMinutes.toFixed(2)} min</strong>
              </div>
              <div className="tidkalkylator-result-card">
                <span className="tidkalkylator-result-label">Totalt antal sekunder</span>
                <strong className="tidkalkylator-result-value">{calculation.data.totalSeconds} s</strong>
              </div>
            </div>
          ) : null}
      </div>

      <article className="tidkalkylator-4">
        <p className="tidkalkylator-5">Denna tid kalkylator låter dig hantera tidkalkylator och räkna timmar och minuter helt automatiskt utan att du behöver klicka på någon knapp. Varje ändring i fälten uppdaterar resultatet direkt och visar tydliga varningar om inmatningen är ofullständig eller felaktig.</p>
        <p className="tidkalkylator-5">Oavsett om du söker efter tid kalkylator, tidkalkylator, räkna timmar och minuter för daglig planering, arbete eller personliga mål ger verktyget dig exakta siffror på ett ögonblick. Gränssnittet är byggt i nordisk stil med tydlig kontrast, snabb prestanda och full tillgänglighet.</p>
        <p className="tidkalkylator-5">Genom att kombinera automatisk validering med överskådliga resultatkort blir det enkelt att kontrollera värden innan du använder dem i scheman, rapporter eller anteckningar.</p>

        <figure className="tidkalkylator-diagram-wrap">
          <svg
            className="tidkalkylator-diagram-svg"
            viewBox="0 0 720 140"
            role="img"
            aria-label="Tidkalkylator flöde för timmar, minuter och sekunder"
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
            <text x="610" y="88" textAnchor="middle" fill="#fff8eb" fontSize="12">Automatisk tidkalkylator (</text>
          </svg>
          <figcaption className="tidkalkylator-diagram-caption">Automatisk tidkalkylator (HH:MM:SS)</figcaption>
        </figure>

        <h2 className="tidkalkylator-6">Så använder du Tidkalkylator steg för steg</h2>
          <p className="tidkalkylator-5">Börja med att fylla i alla obligatoriska fält i tid kalkylator. Så snart värdena är giltiga beräknar verktyget utfallet automatiskt utan fördröjning.</p>
          <p className="tidkalkylator-5">Om något fält saknas eller innehåller ett ogiltigt värde visas en tydlig varningstext så att du ser exakt vad som behöver kompletteras för tidkalkylator.</p>
          <p className="tidkalkylator-5">När du justerar ett tal eller ett datum uppdateras alla utdata direkt, inklusive räkna timmar och minuter.</p>

        <h2 className="tidkalkylator-6">Viktiga funktioner för tid kalkylator, tidkalkylator, räkna timmar och minuter</h2>
          <p className="tidkalkylator-5">Verktyget är skapat för att ge maximal noggrannhet vid tid kalkylator, tidkalkylator, räkna timmar och minuter med omedelbar respons i webbläsaren.</p>
          <p className="tidkalkylator-5">Istället för att gömma resultat bakom en knapp visas beräkningen löpande och rensar otydliga utslag när villkor inte är uppfyllda.</p>
          <p className="tidkalkylator-5">Det gör det enkelt att arbeta snabbt och säkert oavsett om du använder dator eller mobil.</p>

        <h2 className="tidkalkylator-6">Praktiska exempel och vanliga användningsområden</h2>
          <p className="tidkalkylator-5">I vardagen används tid kalkylator ofta för att planera tidsåtgång, stämma av intervall eller följa upp viktiga datum där tid kalkylator, tidkalkylator, räkna timmar och minuter spelar roll.</p>
          <p className="tidkalkylator-5">Genom att testa olika värden i realtid kan du snabbt jämföra alternativ och undvika manuella räknefel.</p>
          <p className="tidkalkylator-5">Tydliga sammanfattningar hjälper dig att direkt se både helheten och de enskilda delarna.</p>

        <h2 className="tidkalkylator-6">Kvalitet, hastighet och tillgänglighet i fokus</h2>
          <p className="tidkalkylator-5">Varje del av sidan är uppbyggd med ren kod och anpassad CSS för snabb laddningstid och hög kontrast utan onödiga störningsmoment.</p>
          <p className="tidkalkylator-5">Tydliga rubriker, semantiska element och begripliga felmeddelanden gör verktyget lättanvänt för alla besökare som söker tid kalkylator, tidkalkylator, räkna timmar och minuter.</p>
      </article>

      <div className="maintenance-1">
        <p>
          Dessa kalkylatorer och verktyg på svenska kan också vara användbara:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/sv/datumräknare">Datumräknare – Räkna dagar mellan datum</a>
        <a href="/sv/rakna-arbetstimmar">Arbetstid Kalkylator – Räkna arbetstimmar</a>
        <a href="/sv/vecko-nummer">Veckonummer Kalkylator – Hitta ISO-vecka</a>
        <a href="/sv/kalender-med-veckonummer">Kalender med Veckonummer – Månadskalender</a>
        <a href="/sv/rakna-ut-gravid-vecka">Graviditetsvecka Kalkylator – Räkna ut gravid vecka</a>
      `),
          }}
        />
      </div>

      <section className="tidkalkylator-7" aria-label="Vanliga frågor">
        <h2 className="tidkalkylator-8">Vanliga frågor (FAQ)</h2>
        {svCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="tidkalkylator-9">
              <h3 className="tidkalkylator-10">
                <button
                  type="button"
                  className="tidkalkylator-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen ? (
                <p className="tidkalkylator-faq-answer">{item.answer}</p>
              ) : null}
            </div>
          );
        })}
      </section>
    </section>
  );
}
