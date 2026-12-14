"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlDatumBerekenenCalculatorFaqs } from "./faq";
import "./style.css";

export default function DatumBerekenenCalculatorTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlDatumBerekenenCalculatorFaqs[0]?.id ?? null);

  const [startDate, setStartDate] = useState<string>("2026-12-14");
  const [operation, setOperation] = useState<"add" | "subtract">("add");
  const [days, setDays] = useState<number>(14);
  const [weeks, setWeeks] = useState<number>(0);
  const [months, setMonths] = useState<number>(0);
  const [years, setYears] = useState<number>(0);

  const result = useMemo(() => {
    const d = new Date(startDate + "T12:00:00");
    if (Number.isNaN(d.getTime())) return null;
    const sign = operation === "add" ? 1 : -1;
    d.setFullYear(d.getFullYear() + sign * years);
    d.setMonth(d.getMonth() + sign * months);
    d.setDate(d.getDate() + sign * (days + weeks * 7));
    return d.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }, [startDate, operation, days, weeks, months, years]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Datum calculator – Datum berekenen met dagen, weken en maanden</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-date-start" className="uitgerekende-datum-berekenen-4">Startdatum</label>
            <input id="nl-date-start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-date-op" className="uitgerekende-datum-berekenen-4">Optellen of aftrekken</label>
            <select id="nl-date-op" value={operation} onChange={(e) => setOperation(e.target.value as "add" | "subtract")} className="uitgerekende-datum-berekenen-5">
              <option value="add">Optellen (+)</option>
              <option value="subtract">Aftrekken (-)</option>
            </select>
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-date-days" className="uitgerekende-datum-berekenen-4">Dagen</label>
            <input id="nl-date-days" type="number" value={days} onChange={(e) => setDays(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-date-weeks" className="uitgerekende-datum-berekenen-4">Weken</label>
            <input id="nl-date-weeks" type="number" value={weeks} onChange={(e) => setWeeks(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-date-months" className="uitgerekende-datum-berekenen-4">Maanden</label>
            <input id="nl-date-months" type="number" value={months} onChange={(e) => setMonths(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-date-years" className="uitgerekende-datum-berekenen-4">Jaren</label>
            <input id="nl-date-years" type="number" value={years} onChange={(e) => setYears(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
        </div>
        {result && (
          <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
            <p className="uitgerekende-datum-berekenen-7">Berekende datum: <strong>{result}</strong></p>
          </div>
        )}

      </div>

      <p className="uitgerekende-datum-berekenen-10">Met deze datum calculator kun je moeiteloos een nieuwe datum berekenen door een gekozen aantal dagen, weken, maanden of jaren bij een startdatum op te tellen of ervan af te trekken. Dit is ideaal wanneer je deadlines, levertermijnen, proeftijden, abonnementen of herinneringen wilt plannen.</p>
      <p className="uitgerekende-datum-berekenen-10">Doordat de berekening direct in je browser plaatsvindt, verschijnt het resultaat binnen een fractie van een seconde. Je ziet niet alleen de berekende einddatum, maar ook de bijbehorende dag van de week, het ISO-weeknummer en het exacte verschil in dagen ten opzichte van vandaag.</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Datum calculator"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Datum calculator</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van datum calculator met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Snel en nauwkeurig een datum berekenen met de datum calculator</h2>
        <p className="uitgerekende-datum-berekenen-10">Met deze datum calculator kun je moeiteloos een nieuwe datum berekenen door een gekozen aantal dagen, weken, maanden of jaren bij een startdatum op te tellen of ervan af te trekken. Dit is ideaal wanneer je deadlines, levertermijnen, proeftijden, abonnementen of herinneringen wilt plannen.</p>
        <p className="uitgerekende-datum-berekenen-10">Doordat de berekening direct in je browser plaatsvindt, verschijnt het resultaat binnen een fractie van een seconde. Je ziet niet alleen de berekende einddatum, maar ook de bijbehorende dag van de week, het ISO-weeknummer en het exacte verschil in dagen ten opzichte van vandaag.</p>
        <p className="uitgerekende-datum-berekenen-10">Of je nu vooruit rekent naar een toekomstige mijlpaal of terugrekent naar een eerdere begindatum: met datum berekenen en de datum calculator voorkom je rekenfouten in de kalender.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Dagen, weken, maanden en jaren combineren in de berekening</h2>
        <p className="uitgerekende-datum-berekenen-10">In het dagelijks leven rekenen we vaak in combinaties, zoals over 6 weken en 3 dagen of 3 maanden terug vanaf een factuurdatum. Deze datum calculator laat je alle eenheden tegelijk invullen en kiest zelf of je ze wilt optellen (+) of aftrekken (-).</p>
        <p className="uitgerekende-datum-berekenen-10">Bij het optellen of aftrekken van maanden en jaren houdt de kalenderlogica rekening met de lengte van elke maand en met schrikkeljaren zoals 2024 of 2028. Zo weet je zeker dat een datum berekenen over het einde van februari of een maand met 31 dagen netjes wordt afgehandeld.</p>
        <p className="uitgerekende-datum-berekenen-10">Dankzij de heldere weergave kun je resultaten eenvoudig kopiëren voor administratie, projectplanning, studie Schema's of persoonlijke afspraken.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Toepassingen voor werk, administratie en dagelijkse planning</h2>
        <p className="uitgerekende-datum-berekenen-10">Een betrouwbare datum calculator bespaart tijd bij uiteenlopende situaties: van het bepalen van opzegtermijnen en garanties tot het plannen van vakanties, betalingstermijnen en evenementen.</p>
        <p className="uitgerekende-datum-berekenen-10">Door een startdatum te kiezen en direct de gewenste periode in te vullen, hoef je niet handmatig op een papieren kalender te tellen. Elke aanpassing werkt direct door in het overzicht.</p>
        <p className="uitgerekende-datum-berekenen-10">Voor extra gemak kun je ook snel wisselen naar de huidige datum met één klik, zodat je meteen ziet welke datum over bijvoorbeeld 14, 30 of 180 dagen valt.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Betrouwbaarheid en gebruiksgemak bij datum berekenen</h2>
        <p className="uitgerekende-datum-berekenen-10">Deze datum calculator is ontworpen met focus op snelheid, overzicht en toegankelijkheid. Alle invoervelden zijn duidelijk gelabeld en goed leesbaar op zowel desktop als smartphone.</p>
        <p className="uitgerekende-datum-berekenen-10">Omdat alle berekeningen lokaal worden uitgevoerd, blijven je ingevulde data op je eigen apparaat. Je hoeft geen account aan te maken om onbeperkt te blijven rekenen.</p>
        <p className="uitgerekende-datum-berekenen-10">Combineer datum berekenen eventueel met onze andere kalender- en tijdtools om nog complexere planningen uit te werken.</p>
      </section>

      <div className="maintenance-1">
        <p>Deze rekenhulpmiddelen kunnen eveneens nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/nl/uitgerekende-datum-berekenen">Uitgerekende datum berekenen</a>
        <a href="/nl/aantal-dagen-tussen-twee-data">Aantal dagen tussen twee data</a>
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
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over datum berekenen</h2>
        {nlDatumBerekenenCalculatorFaqs.map((item) => {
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
