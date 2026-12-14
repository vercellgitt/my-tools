"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlUrenUitrekenFaqs } from "./faq";
import "./style.css";

export default function UrenUitrekenTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlUrenUitrekenFaqs[0]?.id ?? null);

  const [startTime, setStartTime] = useState<string>("09:00");
  const [endTime, setEndTime] = useState<string>("17:30");
  const [breakMins, setBreakMins] = useState<number>(30);

  const hoursResult = useMemo(() => {
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    if ([sh, sm, eh, em].some(Number.isNaN)) return null;
    let startTotal = sh * 60 + sm;
    let endTotal = eh * 60 + em;
    if (endTotal < startTotal) endTotal += 1440;
    const netMins = Math.max(0, endTotal - startTotal - breakMins);
    const h = Math.floor(netMins / 60);
    const m = netMins % 60;
    const decimal = (netMins / 60).toFixed(2);
    return { h, m, decimal };
  }, [startTime, endTime, breakMins]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Uren calculator – Uren berekenen, werkuren & gewerkte uren</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-u-start" className="uitgerekende-datum-berekenen-4">Begintijd</label>
            <input id="nl-u-start" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-u-end" className="uitgerekende-datum-berekenen-4">Eindtijd</label>
            <input id="nl-u-end" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-u-break" className="uitgerekende-datum-berekenen-4">Pauze (minuten)</label>
            <input id="nl-u-break" type="number" min={0} max={480} value={breakMins} onChange={(e) => setBreakMins(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
        </div>
        {hoursResult && (
          <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
            <p className="uitgerekende-datum-berekenen-7">Gewerkte uren: <strong>{hoursResult.h} uur en {hoursResult.m} minuten</strong></p>
            <p className="uitgerekende-datum-berekenen-8">Decimale uren voor urenstaat: <strong>{hoursResult.decimal} uur</strong></p>
          </div>
        )}

      </div>

      <p className="uitgerekende-datum-berekenen-10">Met deze uren calculator kun je snel en nauwkeurig uren berekenen en uren uitreken voor je werkdag, urenstaat of freelance-opdrachten. Vul simpelweg je begintijd, eindtijd en eventuele pauzetijd in om direct je netto uren te zien.</p>
      <p className="uitgerekende-datum-berekenen-10">Zowel voor wie zoekt op uren calculator of uren rekenmachine als voor wie dagelijks zijn gewerkte uren bijhoudt, biedt de tool direct inzicht in uren en minuten én in decimale uren (zoals 7,50 uur).</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Uren calculator"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Uren calculator</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van uren calculator met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Efficiënt uren berekenen en uren uitreken met de uren calculator</h2>
        <p className="uitgerekende-datum-berekenen-10">Met deze uren calculator kun je snel en nauwkeurig uren berekenen en uren uitreken voor je werkdag, urenstaat of freelance-opdrachten. Vul simpelweg je begintijd, eindtijd en eventuele pauzetijd in om direct je netto uren te zien.</p>
        <p className="uitgerekende-datum-berekenen-10">Zowel voor wie zoekt op uren calculator of uren rekenmachine als voor wie dagelijks zijn gewerkte uren bijhoudt, biedt de tool direct inzicht in uren en minuten én in decimale uren (zoals 7,50 uur).</p>
        <p className="uitgerekende-datum-berekenen-10">Decimale uren zijn bijzonder handig wanneer je urenstaten invult of gewerkte uren wilt vermenigvuldigen met een uurtarief.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Werkuren berekenen en gewerkte uren berekenen inclusief pauze</h2>
        <p className="uitgerekende-datum-berekenen-10">Bij werkuren berekenen en gewerkte uren berekenen speelt pauzetijd vaak een belangrijke rol. Daarom kun je eenvoudig een pauze in minuten invoeren die automatisch van de bruto werktijd wordt afgetrokken.</p>
        <p className="uitgerekende-datum-berekenen-10">Ook wanneer je werkt tot na middernacht (bijvoorbeeld van 22:00 tot 06:00), herkent de berekening dat de eindtijd op de volgende dag valt.</p>
        <p className="uitgerekende-datum-berekenen-10">Zo wordt gewerkte uren berekenen betrouwbaar voor kantooruren, horeca, zorg, logistiek en wisseldiensten.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Minder uren werken berekenen en contracturen vergelijken</h2>
        <p className="uitgerekende-datum-berekenen-10">Overweeg je om minder uren te gaan werken of wil je zien wat een aanpassing van je werkweek betekent? Met minder uren werken berekenen kun je je huidige contracturen of weektotaal vergelijken met een lager aantal uren.</p>
        <p className="uitgerekende-datum-berekenen-10">Je ziet direct hoeveel uren per dag of per week het verschil bedraagt en hoe dat zich verhoudt tot een standaard werkweek (bijvoorbeeld 36, 38 of 40 uur).</p>
        <p className="uitgerekende-datum-berekenen-10">Dat maakt het eenvoudiger om een weloverwogen keuze te maken over je werk-privébalans.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Duidelijke uren rekenmachine voor dagelijks gebruik</h2>
        <p className="uitgerekende-datum-berekenen-10">De uren rekenmachine is overzichtelijk ingericht zodat je zonder afleiding je tijden kunt invoeren en controleren.</p>
        <p className="uitgerekende-datum-berekenen-10">Alle berekeningen gebeuren direct in je browser en zijn gratis te gebruiken.</p>
        <p className="uitgerekende-datum-berekenen-10">Ideaal voor werknemers, zzp'ers, teamleiders en studenten die hun uren helder willen administreren.</p>
      </section>

      <div className="maintenance-1">
        <p>Deze rekenhulpmiddelen kunnen eveneens nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/nl/uitgerekende-datum-berekenen">Uitgerekende datum berekenen</a>
        <a href="/nl/datum-berekenen-calculator">Datum calculator</a>
        <a href="/nl/aantal-dagen-tussen-twee-data">Aantal dagen tussen twee data</a>
        <a href="/nl/tijd-tussen-twee-data-berekenen">Tijd calculator</a>
        <a href="/nl/vakantie-uren-uitbetalen-berekenen">Vakantieuren en verlofuren calculator</a>
        <a href="/nl/tijd-berekenen-met-afstand-en-snelheid">Afstand snelheid tijd calculator</a>
        <a href="/nl/leeftijd-berekenen-op-datum">Leeftijd berekenen op datum</a>
      `)
          }}
        />
      </div>

      <section className="uitgerekende-datum-berekenen-17" aria-label="Veelgestelde vragen">
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over uren berekenen</h2>
        {nlUrenUitrekenFaqs.map((item) => {
          const isOpen = openFaqId === item.id;
          return (
            <div key={item.id} className="uitgerekende-datum-berekenen-18">
              <h3 className="uitgerekende-datum-berekenen-19">
                <button
                  type="button"
                  className="uitgerekende-datum-berekenen-20"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => toggleFaq(item.id)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={`${item.id}-panel`} className="uitgerekende-datum-berekenen-21">
                  <p className="uitgerekende-datum-berekenen-10">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </article>
  );
}
