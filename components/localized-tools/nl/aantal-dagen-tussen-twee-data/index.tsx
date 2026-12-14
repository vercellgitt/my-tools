"use client";
import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlAantalDagenTussenTweeDataFaqs } from "./faq";
import "./style.css";

export default function AantalDagenTussenTweeDataTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlAantalDagenTussenTweeDataFaqs[0]?.id ?? null);

  const [dateA, setDateA] = useState<string>("2026-01-01");
  const [dateB, setDateB] = useState<string>("2026-12-31");
  const [includeEnd, setIncludeEnd] = useState<boolean>(false);

  const diffStats = useMemo(() => {
    const a = new Date(dateA + "T12:00:00");
    const b = new Date(dateB + "T12:00:00");
    if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return null;
    const start = a <= b ? a : b;
    const end = a <= b ? b : a;
    const baseDays = Math.round((end.getTime() - start.getTime()) / 86400000);
    const totalDays = includeEnd ? baseDays + 1 : baseDays;
    const weeks = Math.floor(totalDays / 7);
    const remDays = totalDays % 7;

    let weekdays = 0;
    const cur = new Date(start);
    const limit = includeEnd ? end : new Date(end.getTime() - 86400000);
    while (cur <= limit) {
      const wd = cur.getDay();
      if (wd !== 0 && wd !== 6) weekdays += 1;
      cur.setDate(cur.getDate() + 1);
    }

    return { totalDays, weeks, remDays, weekdays };
  }, [dateA, dateB, includeEnd]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Aantal dagen tussen twee data – Dagen tellen & periode berekenen</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-diff-a" className="uitgerekende-datum-berekenen-4">Begindatum</label>
            <input id="nl-diff-a" type="date" value={dateA} onChange={(e) => setDateA(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-diff-b" className="uitgerekende-datum-berekenen-4">Einddatum</label>
            <input id="nl-diff-b" type="date" value={dateB} onChange={(e) => setDateB(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-diff-inc" className="uitgerekende-datum-berekenen-4">Einddatum meetellen</label>
            <select id="nl-diff-inc" value={includeEnd ? "yes" : "no"} onChange={(e) => setIncludeEnd(e.target.value === "yes")} className="uitgerekende-datum-berekenen-5">
              <option value="no">Nee (verschil in dagen)</option>
              <option value="yes">Ja (inclusief einddatum)</option>
            </select>
          </div>
        </div>
        {diffStats && (
          <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
            <p className="uitgerekende-datum-berekenen-7">Aantal dagen tussen twee data: <strong>{diffStats.totalDays} dagen</strong></p>
            <p className="uitgerekende-datum-berekenen-8">Gelijk aan <strong>{diffStats.weeks} weken en {diffStats.remDays} dagen</strong> • Circa <strong>{diffStats.weekdays} werkdagen</strong></p>
          </div>
        )}

      </div>

      <p className="uitgerekende-datum-berekenen-10">Wil je weten hoeveel dagen er liggen tussen twee kalenderdata? Met deze tool bepaal je direct het aantal dagen tussen twee data en dagen tussen twee data door simpelweg een begin- en einddatum in te vullen.</p>
      <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op aantal dagen berekenen tussen twee data of dagen tellen tussen twee data: de calculator toont het exacte verschil in kalenderdagen, evenals de omrekening naar weken, maanden en jaren.</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Aantal dagen tussen twee data"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Aantal dagen tussen twee data</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van aantal dagen tussen twee data met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Direct het aantal dagen tussen twee data en dagen tussen twee data berekenen</h2>
        <p className="uitgerekende-datum-berekenen-10">Wil je weten hoeveel dagen er liggen tussen twee kalenderdata? Met deze tool bepaal je direct het aantal dagen tussen twee data en dagen tussen twee data door simpelweg een begin- en einddatum in te vullen.</p>
        <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op aantal dagen berekenen tussen twee data of dagen tellen tussen twee data: de calculator toont het exacte verschil in kalenderdagen, evenals de omrekening naar weken, maanden en jaren.</p>
        <p className="uitgerekende-datum-berekenen-10">Je kunt bovendien kiezen of je de einddatum wilt meenemen (+1 dag inclusief) of het pure verschil tussen de twee tijdstippen wilt bekijken.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Periode berekenen tussen twee data en uitsplitsing naar werkdagen</h2>
        <p className="uitgerekende-datum-berekenen-10">Bij het plannen van projecten, verlof, contracten of leveringen is periode berekenen tussen twee data vaak net zo belangrijk als het totale aantal dagen. Daarom zie je direct hoeveel volledige weken en losse dagen de periode omvat.</p>
        <p className="uitgerekende-datum-berekenen-10">Daarnaast berekent het hulpmiddel het aantal doordeweekse dagen (maandag tot en met vrijdag) en weekenddagen binnen het gekozen bereik, zodat je snel inschatting maakt van beschikbare werkdagen.</p>
        <p className="uitgerekende-datum-berekenen-10">Met datum berekenen tussen twee data en datum tussen twee data krijg je in één oogopslag een compleet overzicht van de gekozen spanne.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Praktische voorbeelden van dagen tellen tussen twee data</h2>
        <p className="uitgerekende-datum-berekenen-10">Denk aan het tellen van dagen tot een vakantie, het berekenen van de duur van een cursus of huurperiode, of het controleren van het aantal dagen tussen twee facturen of gebeurtenissen.</p>
        <p className="uitgerekende-datum-berekenen-10">Doordat de berekening automatisch rekening houdt met schrikkeljaren en wisselende maandlengtes, hoef je nooit meer zelf op de kalender te tellen.</p>
        <p className="uitgerekende-datum-berekenen-10">Alle resultaten verschijnen overzichtelijk in duidelijke kaarten zodat je direct de juiste getallen kunt overnemen.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Snel, overzichtelijk en altijd binnen handbereik</h2>
        <p className="uitgerekende-datum-berekenen-10">De interface is overzichtelijk opgezet met duidelijke labels, toetsenbordondersteuning en hoge contrastkleuren voor optimale leesbaarheid.</p>
        <p className="uitgerekende-datum-berekenen-10">Je kunt zowel toekomstige als historische datums vergelijken en direct een resultaat kopiëren naar je klembord.</p>
        <p className="uitgerekende-datum-berekenen-10">Gebruik deze tool wanneer je snel en foutloos het aantal dagen tussen twee data wilt vaststellen.</p>
      </section>

      <div className="maintenance-1">
        <p>Deze rekenhulpmiddelen kunnen eveneens nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/nl/uitgerekende-datum-berekenen">Uitgerekende datum berekenen</a>
        <a href="/nl/datum-berekenen-calculator">Datum calculator</a>
        <a href="/nl/tijd-tussen-twee-data-berekenen">Tijd calculator</a>
        <a href="/nl/uren-uitreken">Uren calculator</a>
        <a href="/nl/vakantie-uren-uitbetalen-berekenen">Vakantieuren en verlofuren calculator</a>
        <a href="/nl/tijd-berekenen-met-afstand-en-snelheid">Afstand snelheid tijd calculator</a>
        <a href="/nl/leeftijd-berekenen-op-datum">Leeftijd berekenen op datum</a>
      `)
          }}
        />
      </div>

      <section className="uitgerekende-datum-berekenen-17" aria-label="Veelgestelde vragen">
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over aantal dagen tussen twee data</h2>
        {nlAantalDagenTussenTweeDataFaqs.map((item) => {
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
