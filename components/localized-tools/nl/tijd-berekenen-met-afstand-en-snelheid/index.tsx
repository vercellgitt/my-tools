"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlTijdBerekenenMetAfstandEnSnelheidFaqs } from "./faq";
import "./style.css";

export default function TijdBerekenenMetAfstandEnSnelheidTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlTijdBerekenenMetAfstandEnSnelheidFaqs[0]?.id ?? null);

  const [distanceKm, setDistanceKm] = useState<number>(120);
  const [speedKmh, setSpeedKmh] = useState<number>(80);

  const travelCalc = useMemo(() => {
    if (distanceKm <= 0 || speedKmh <= 0) return null;
    const hoursDecimal = distanceKm / speedKmh;
    const totalMinutes = Math.round(hoursDecimal * 60);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return {
      h,
      m,
      decimal: hoursDecimal.toFixed(2),
      totalMinutes
    };
  }, [distanceKm, speedKmh]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Afstand snelheid tijd calculator – Afstand, snelheid en tijd berekenen</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-dst-km" className="uitgerekende-datum-berekenen-4">Afstand (km)</label>
            <input id="nl-dst-km" type="number" step="0.1" min={0} value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-dst-spd" className="uitgerekende-datum-berekenen-4">Gemiddelde snelheid (km/u)</label>
            <input id="nl-dst-spd" type="number" step="0.1" min={0} value={speedKmh} onChange={(e) => setSpeedKmh(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
        </div>
        {travelCalc && (
          <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
            <p className="uitgerekende-datum-berekenen-7">Berekende reistijd: <strong>{travelCalc.h} uur en {travelCalc.m} minuten</strong></p>
            <p className="uitgerekende-datum-berekenen-8">Decimale uren: <strong>{travelCalc.decimal} uur</strong> ({travelCalc.totalMinutes} minuten)</p>
          </div>
        )}

      </div>

      <p className="uitgerekende-datum-berekenen-10">Met deze afstand snelheid tijd calculator kun je moeiteloos snelheid afstand tijd berekenen voor zowel dagelijkse ritten als studie- en rekenopdrachten. Kies welke waarde je wilt berekenen—tijd, snelheid of afstand—en vul de twee bekende waarden in.</p>
      <p className="uitgerekende-datum-berekenen-10">Voor tijd berekenen met afstand en snelheid of tijd berekenen km per uur deelt de tool de afstand (in kilometers) door de snelheid (in km/u) en toont de uitkomst direct in uren, minuten, seconden én decimale uren.</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Afstand snelheid tijd calculator"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Afstand snelheid tijd calculator</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van afstand snelheid tijd calculator met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Snelheid afstand tijd berekenen met één duidelijke tool</h2>
        <p className="uitgerekende-datum-berekenen-10">Met deze afstand snelheid tijd calculator kun je moeiteloos snelheid afstand tijd berekenen voor zowel dagelijkse ritten als studie- en rekenopdrachten. Kies welke waarde je wilt berekenen—tijd, snelheid of afstand—en vul de twee bekende waarden in.</p>
        <p className="uitgerekende-datum-berekenen-10">Voor tijd berekenen met afstand en snelheid of tijd berekenen km per uur deelt de tool de afstand (in kilometers) door de snelheid (in km/u) en toont de uitkomst direct in uren, minuten, seconden én decimale uren.</p>
        <p className="uitgerekende-datum-berekenen-10">Ook voor afstand en tijd berekenen, afstand tijd berekenen en tijd berekenen afstand krijg je direct een helder en nauwkeurig antwoord.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Reistijd, gemiddelde snelheid en afstand omrekenen</h2>
        <p className="uitgerekende-datum-berekenen-10">Wil je weten hoe lang een autorit van 180 km duurt bij gemiddeld 90 km/u, of wat je gemiddelde snelheid was als je 42 km in 2 uur hebt afgelegd? De calculator berekent het direct.</p>
        <p className="uitgerekende-datum-berekenen-10">Daarnaast kun je bij bekende snelheid en tijdsduur de afgelegde afstand bepalen in kilometers of meters.</p>
        <p className="uitgerekende-datum-berekenen-10">De omrekening van decimale uren naar uren en minuten voorkomt misverstanden, zoals het verwarren van 1,5 uur met 1 uur en 50 minuten (in werkelijkheid is dat 1 uur en 30 minuten).</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Praktisch voor verkeer, sport en opleiding</h2>
        <p className="uitgerekende-datum-berekenen-10">Of je nu een route plant, een fietstocht of hardlooptraining analyseert of een natuurkundevraagstuk controleert: afstand en tijd berekenen en afstand tijd berekenen maken het rekenwerk eenvoudig.</p>
        <p className="uitgerekende-datum-berekenen-10">Houd in de praktijk bij reizen rekening met verkeer, stoplichten en pauzes, omdat de berekening uitgaat van een opgegeven gemiddelde snelheid.</p>
        <p className="uitgerekende-datum-berekenen-10">Alle resultaten worden direct weergegeven zonder laadtijd via externe servers.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Toegankelijk en snel op elk apparaat</h2>
        <p className="uitgerekende-datum-berekenen-10">De calculator heeft duidelijke invoervelden, ondersteunt decimalen en toont het resultaat in meerdere handige formaten tegelijk.</p>
        <p className="uitgerekende-datum-berekenen-10">Gebruik de tool op desktop of mobiel wanneer je snel een berekening wilt uitvoeren.</p>
        <p className="uitgerekende-datum-berekenen-10">Een betrouwbare rekenhulp voor iedereen die met snelheid, afstand en tijd werkt.</p>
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
        <a href="/nl/uren-uitreken">Uren calculator</a>
        <a href="/nl/vakantie-uren-uitbetalen-berekenen">Vakantieuren en verlofuren calculator</a>
        <a href="/nl/leeftijd-berekenen-op-datum">Leeftijd berekenen op datum</a>
      `)
          }}
        />
      </div>

      <section className="uitgerekende-datum-berekenen-17" aria-label="Veelgestelde vragen">
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over snelheid afstand tijd berekenen</h2>
        {nlTijdBerekenenMetAfstandEnSnelheidFaqs.map((item) => {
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
