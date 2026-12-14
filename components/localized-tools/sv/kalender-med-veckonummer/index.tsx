"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { svCalculatorFaqs } from "./faq";
import "./style.css";

export default function svKalenderVeckonummerTool() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const MONTH_NAMES = [
    "Januari", "Februari", "Mars", "April", "Maj", "Juni",
    "Juli", "Augusti", "September", "Oktober", "November", "December",
  ];
  const [year, setYear] = useState<string>("2026");
  const [month, setMonth] = useState<string>("11");

  const prevMonth = () => {
    const y = Number(year) || 2026;
    const m = Number(month) || 0;
    if (m === 0) {
      setMonth("11");
      setYear(String(y - 1));
    } else {
      setMonth(String(m - 1));
    }
  };

  const nextMonth = () => {
    const y = Number(year) || 2026;
    const m = Number(month) || 0;
    if (m === 11) {
      setMonth("0");
      setYear(String(y + 1));
    } else {
      setMonth(String(m + 1));
    }
  };

  const calculation = useMemo(() => {
    const yNum = Number(year);
    const mNum = Number(month);
    if (year.trim() === "" || month.trim() === "" || !Number.isInteger(yNum) || yNum < 1900 || yNum > 2100 || !Number.isInteger(mNum) || mNum < 0 || mNum > 11) {
      return { error: "Varning: Ange ett giltigt år (1900–2100) och en giltig månad.", data: null };
    }
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    const firstOfMonth = new Date(Date.UTC(yNum, mNum, 1));
    const startWeekday = firstOfMonth.getUTCDay() || 7;
    const gridStart = new Date(firstOfMonth);
    gridStart.setUTCDate(firstOfMonth.getUTCDate() - (startWeekday - 1));

    const weeks: Array<{
      weekNum: number;
      days: Array<{ dayNum: number; iso: string; inMonth: boolean; isToday: boolean }>;
    }> = [];

    for (let w = 0; w < 6; w += 1) {
      const rowDays = [];
      const rowMonday = new Date(gridStart);
      rowMonday.setUTCDate(gridStart.getUTCDate() + w * 7);
      const thursday = new Date(rowMonday);
      thursday.setUTCDate(rowMonday.getUTCDate() + 3);
      const isoYear = thursday.getUTCFullYear();
      const yearStart = new Date(Date.UTC(isoYear, 0, 1));
      const weekNum = Math.ceil((((thursday.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);

      let anyInMonth = false;
      for (let d = 0; d < 7; d += 1) {
        const cur = new Date(rowMonday);
        cur.setUTCDate(rowMonday.getUTCDate() + d);
        const inMonth = cur.getUTCMonth() === mNum;
        if (inMonth) anyInMonth = true;
        const iso = cur.toISOString().slice(0, 10);
        rowDays.push({
          dayNum: cur.getUTCDate(),
          iso,
          inMonth,
          isToday: iso === todayIso,
        });
      }
      if (anyInMonth || w < 4) {
        weeks.push({ weekNum, days: rowDays });
      }
    }

    return {
      error: null,
      data: { monthLabel: MONTH_NAMES[mNum], yearNum: yNum, weeks },
    };
  }, [year, month]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="kalendervecka-1" aria-label="Kalender med Veckonummer">
      <h1 className="kalendervecka-2">Kalender med veckonummer – Månadskalender med vecko nummer</h1>

      <div className="kalendervecka-3">
          <div className="kalendervecka-controls-grid">
            <div className="kalendervecka-cal-toolbar">
              <button
                type="button"
                className="kalendervecka-nav-btn"
                onClick={prevMonth}
              >
                ← Föregående månad
              </button>
              <div className="kalendervecka-fields-2 kalendervecka-fields-2--inline">
                <label className="kalendervecka-field">
                  <span className="kalendervecka-label">År</span>
                  <input
                    type="number"
                    min="1900"
                    max="2100"
                    step="1"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="kalendervecka-input"
                  />
                </label>
                <label className="kalendervecka-field">
                  <span className="kalendervecka-label">Månad</span>
                  <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="kalendervecka-input"
                  >
                    {MONTH_NAMES.map((mName, idx) => (
                      <option key={mName} value={String(idx)}>
                        {mName}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <button
                type="button"
                className="kalendervecka-nav-btn"
                onClick={nextMonth}
              >
                Nästa månad →
              </button>
            </div>
          </div>

          {calculation.error ? (
            <div className="kalendervecka-warning" role="alert">
              {calculation.error}
            </div>
          ) : calculation.data ? (
            <div className="kalendervecka-calendar-wrap" aria-live="polite">
              <h2 className="kalendervecka-cal-heading">
                {calculation.data.monthLabel} {calculation.data.yearNum}
              </h2>
              <div className="kalendervecka-table-scroll">
                <table className="kalendervecka-table">
                  <thead>
                    <tr>
                      <th scope="col">V.</th>
                      <th scope="col">Mån</th>
                      <th scope="col">Tis</th>
                      <th scope="col">Ons</th>
                      <th scope="col">Tor</th>
                      <th scope="col">Fre</th>
                      <th scope="col">Lör</th>
                      <th scope="col">Sön</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calculation.data.weeks.map((wk) => (
                      <tr key={`${wk.weekNum}-${wk.days[0]?.iso || "row"}`}>
                        <td className="kalendervecka-week-cell">v.{wk.weekNum}</td>
                        {wk.days.map((d, dIdx) => (
                          <td
                            key={dIdx}
                            className={`kalendervecka-day-cell ${d.inMonth ? "" : "kalendervecka-day-cell--muted"} ${d.isToday ? "kalendervecka-day-cell--today" : ""}`}
                          >
                            {d ? d.dayNum : ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
      </div>

      <article className="kalendervecka-4">
        <p className="kalendervecka-5">Denna kalender med veckonummer låter dig hantera kalender med vecko nummer och veckonummer kalender helt automatiskt utan att du behöver klicka på någon knapp. Varje ändring i fälten uppdaterar resultatet direkt och visar tydliga varningar om inmatningen är ofullständig eller felaktig.</p>
        <p className="kalendervecka-5">Oavsett om du söker efter kalender med veckonummer, kalender med vecko nummer, kalender veckonummer, veckonummer kalender för daglig planering, arbete eller personliga mål ger verktyget dig exakta siffror på ett ögonblick. Gränssnittet är byggt i nordisk stil med tydlig kontrast, snabb prestanda och full tillgänglighet.</p>
        <p className="kalendervecka-5">Genom att kombinera automatisk validering med överskådliga resultatkort blir det enkelt att kontrollera värden innan du använder dem i scheman, rapporter eller anteckningar.</p>

        <figure className="kalendervecka-diagram-wrap">
          <svg
            className="kalendervecka-diagram-svg"
            viewBox="0 0 720 140"
            role="img"
            aria-label="Månadskalender med veckonummer kolumn måndag till söndag"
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
            <text x="610" y="88" textAnchor="middle" fill="#fff8eb" fontSize="12">Kalender med veckonummer (</text>
          </svg>
          <figcaption className="kalendervecka-diagram-caption">Kalender med veckonummer (Mån–Sön)</figcaption>
        </figure>

        <h2 className="kalendervecka-6">Så använder du Kalender med Veckonummer steg för steg</h2>
          <p className="kalendervecka-5">Börja med att fylla i alla obligatoriska fält i kalender med veckonummer. Så snart värdena är giltiga beräknar verktyget utfallet automatiskt utan fördröjning.</p>
          <p className="kalendervecka-5">Om något fält saknas eller innehåller ett ogiltigt värde visas en tydlig varningstext så att du ser exakt vad som behöver kompletteras för kalender med vecko nummer.</p>
          <p className="kalendervecka-5">När du justerar ett tal eller ett datum uppdateras alla utdata direkt, inklusive veckonummer kalender.</p>

        <h2 className="kalendervecka-6">Viktiga funktioner för kalender med veckonummer, kalender med vecko nummer, kalender veckonummer, veckonummer kalender</h2>
          <p className="kalendervecka-5">Verktyget är skapat för att ge maximal noggrannhet vid kalender med veckonummer, kalender med vecko nummer, kalender veckonummer, veckonummer kalender med omedelbar respons i webbläsaren.</p>
          <p className="kalendervecka-5">Istället för att gömma resultat bakom en knapp visas beräkningen löpande och rensar otydliga utslag när villkor inte är uppfyllda.</p>
          <p className="kalendervecka-5">Det gör det enkelt att arbeta snabbt och säkert oavsett om du använder dator eller mobil.</p>

        <h2 className="kalendervecka-6">Praktiska exempel och vanliga användningsområden</h2>
          <p className="kalendervecka-5">I vardagen används kalender med veckonummer ofta för att planera tidsåtgång, stämma av intervall eller följa upp viktiga datum där kalender med veckonummer, kalender med vecko nummer, kalender veckonummer, veckonummer kalender spelar roll.</p>
          <p className="kalendervecka-5">Genom att testa olika värden i realtid kan du snabbt jämföra alternativ och undvika manuella räknefel.</p>
          <p className="kalendervecka-5">Tydliga sammanfattningar hjälper dig att direkt se både helheten och de enskilda delarna.</p>

        <h2 className="kalendervecka-6">Kvalitet, hastighet och tillgänglighet i fokus</h2>
          <p className="kalendervecka-5">Varje del av sidan är uppbyggd med ren kod och anpassad CSS för snabb laddningstid och hög kontrast utan onödiga störningsmoment.</p>
          <p className="kalendervecka-5">Tydliga rubriker, semantiska element och begripliga felmeddelanden gör verktyget lättanvänt för alla besökare som söker kalender med veckonummer, kalender med vecko nummer, kalender veckonummer, veckonummer kalender.</p>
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
        <a href="/sv/rakna-ut-gravid-vecka">Graviditetsvecka Kalkylator – Räkna ut gravid vecka</a>
      `),
          }}
        />
      </div>

      <section className="kalendervecka-7" aria-label="Vanliga frågor">
        <h2 className="kalendervecka-8">Vanliga frågor (FAQ)</h2>
        {svCalculatorFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question} className="kalendervecka-9">
              <h3 className="kalendervecka-10">
                <button
                  type="button"
                  className="kalendervecka-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen ? (
                <p className="kalendervecka-faq-answer">{item.answer}</p>
              ) : null}
            </div>
          );
        })}
      </section>
    </section>
  );
}
