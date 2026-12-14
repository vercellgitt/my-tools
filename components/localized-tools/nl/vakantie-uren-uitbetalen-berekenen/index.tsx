"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlVakantieUrenUitbetalenBerekenenFaqs } from "./faq";
import "./style.css";

export default function VakantieUrenUitbetalenBerekenenTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlVakantieUrenUitbetalenBerekenenFaqs[0]?.id ?? null);

  const [hoursCount, setHoursCount] = useState<number>(24);
  const [hourlyRate, setHourlyRate] = useState<number>(22.5);
  const [holidayAllowancePct, setHolidayAllowancePct] = useState<number>(8);

  const payout = useMemo(() => {
    const baseAmount = Math.max(0, hoursCount) * Math.max(0, hourlyRate);
    const allowance = baseAmount * (Math.max(0, holidayAllowancePct) / 100);
    const total = baseAmount + allowance;
    return {
      baseFormatted: baseAmount.toFixed(2),
      allowanceFormatted: allowance.toFixed(2),
      totalFormatted: total.toFixed(2)
    };
  }, [hoursCount, hourlyRate, holidayAllowancePct]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Vakantieuren en verlofuren calculator – Verlofuren & vakantie uren uitbetalen</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-v-hours" className="uitgerekende-datum-berekenen-4">Aantal vakantie- / verlofuren</label>
            <input id="nl-v-hours" type="number" step="0.5" min={0} value={hoursCount} onChange={(e) => setHoursCount(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-v-rate" className="uitgerekende-datum-berekenen-4">Bruto uurloon (€)</label>
            <input id="nl-v-rate" type="number" step="0.25" min={0} value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-v-pct" className="uitgerekende-datum-berekenen-4">Vakantietoeslag (%)</label>
            <input id="nl-v-pct" type="number" step="0.5" min={0} value={holidayAllowancePct} onChange={(e) => setHolidayAllowancePct(Number(e.target.value) || 0)} className="uitgerekende-datum-berekenen-5" />
          </div>
        </div>
        <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
          <p className="uitgerekende-datum-berekenen-7">Indicatie bruto uitbetaling: <strong>€ {payout.totalFormatted}</strong></p>
          <p className="uitgerekende-datum-berekenen-8">Basiswaarde uren: <strong>€ {payout.baseFormatted}</strong> • Vakantietoeslag: <strong>€ {payout.allowanceFormatted}</strong></p>
        </div>

      </div>

      <p className="uitgerekende-datum-berekenen-10">Met deze calculator kun je eenvoudig vakantieuren berekenen en verlofuren berekenen op basis van je contracturen, werkdagen per week of openstaande verlofsaldo.</p>
      <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op bereken vakantieuren of berekenen verlofuren: de tool helpt je om snel inzicht te krijgen in je opgebouwde of resterende uren en de bijbehorende waarde.</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Vakantieuren en verlofuren calculator"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Vakantieuren en verlofuren calculator</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van vakantieuren en verlofuren calculator met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Overzichtelijk vakantieuren berekenen en verlofuren berekenen</h2>
        <p className="uitgerekende-datum-berekenen-10">Met deze calculator kun je eenvoudig vakantieuren berekenen en verlofuren berekenen op basis van je contracturen, werkdagen per week of openstaande verlofsaldo.</p>
        <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op bereken vakantieuren of berekenen verlofuren: de tool helpt je om snel inzicht te krijgen in je opgebouwde of resterende uren en de bijbehorende waarde.</p>
        <p className="uitgerekende-datum-berekenen-10">Zo houd je grip op je vrije tijd en voorkom je verrassingen bij verlofaanvragen of de jaarafsluiting.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Vakantie uren uitbetalen berekenen met uurloon en toeslag</h2>
        <p className="uitgerekende-datum-berekenen-10">Bij uitdiensttreding of volgens afspraken in cao of arbeidsovereenkomst kan het voorkomen dat openstaande uren worden uitbetaald. Met vakantie uren uitbetalen berekenen vul je het aantal uren, je bruto uurloon en eventueel vakantiegeld (bijvoorbeeld 8%) in.</p>
        <p className="uitgerekende-datum-berekenen-10">De calculator toont direct het bruto uitbetalingsbedrag per onderdeel en het totaal, zodat je snel een heldere inschatting hebt.</p>
        <p className="uitgerekende-datum-berekenen-10">Let op: definitieve loonheffingen en specifieke cao-regels worden door de salarisadministratie vastgesteld.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Parttime, fulltime en wisselende roosters meenemen</h2>
        <p className="uitgerekende-datum-berekenen-10">Wanneer je parttime werkt of een wisselend rooster hebt, is het extra belangrijk om verlofuren berekenen en vakantieuren berekenen zorgvuldig te doen.</p>
        <p className="uitgerekende-datum-berekenen-10">Door je gemiddelde uren per dag of week te gebruiken zie je exact hoeveel verlofuren overeenkomen met een vrije dag of vakantieperiode.</p>
        <p className="uitgerekende-datum-berekenen-10">Met bereken vakantieuren en berekenen verlofuren heb je altijd een actueel overzicht.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Heldere en snelle berekeningen voor werknemers en HR</h2>
        <p className="uitgerekende-datum-berekenen-10">Deze tool combineert gebruiksgemak met duidelijke labels en direct zichtbare resultaten.</p>
        <p className="uitgerekende-datum-berekenen-10">Alle invoer en berekeningen verlopen lokaal in je browser voor snelle respons en privacy.</p>
        <p className="uitgerekende-datum-berekenen-10">Een praktisch hulpmiddel voor iedereen die vakantieuren berekenen en uitbetaling wil doorrekenen.</p>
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
        <a href="/nl/tijd-berekenen-met-afstand-en-snelheid">Afstand snelheid tijd calculator</a>
        <a href="/nl/leeftijd-berekenen-op-datum">Leeftijd berekenen op datum</a>
      `)
          }}
        />
      </div>

      <section className="uitgerekende-datum-berekenen-17" aria-label="Veelgestelde vragen">
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over vakantieuren berekenen</h2>
        {nlVakantieUrenUitbetalenBerekenenFaqs.map((item) => {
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
