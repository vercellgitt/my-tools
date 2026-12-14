"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlTijdTussenTweeDataBerekenenFaqs } from "./faq";
import "./style.css";

export default function TijdTussenTweeDataBerekenenTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlTijdTussenTweeDataBerekenenFaqs[0]?.id ?? null);

  const [startDt, setStartDt] = useState<string>("2026-12-14T08:00");
  const [endDt, setEndDt] = useState<string>("2026-12-14T16:30");

  const timeSpan = useMemo(() => {
    const s = new Date(startDt);
    const e = new Date(endDt);
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return null;
    const diffMins = Math.max(0, Math.round((e.getTime() - s.getTime()) / 60000));
    const days = Math.floor(diffMins / 1440);
    const hours = Math.floor((diffMins % 1440) / 60);
    const mins = diffMins % 60;
    const totalHours = (diffMins / 60).toFixed(2);
    return { days, hours, mins, diffMins, totalHours };
  }, [startDt, endDt]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Tijd calculator – Tijd berekenen & tijd tussen twee data</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-t-start" className="uitgerekende-datum-berekenen-4">Startdatum en tijd</label>
            <input id="nl-t-start" type="datetime-local" value={startDt} onChange={(e) => setStartDt(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-t-end" className="uitgerekende-datum-berekenen-4">Einddatum en tijd</label>
            <input id="nl-t-end" type="datetime-local" value={endDt} onChange={(e) => setEndDt(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
        </div>
        {timeSpan && (
          <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
            <p className="uitgerekende-datum-berekenen-7">Totale duur: <strong>{timeSpan.days}d {timeSpan.hours}u {timeSpan.mins}m</strong></p>
            <p className="uitgerekende-datum-berekenen-8">Totaal in uren: <strong>{timeSpan.totalHours} uur</strong> ({timeSpan.diffMins} minuten)</p>
          </div>
        )}

      </div>

      <p className="uitgerekende-datum-berekenen-10">Deze tijd calculator helpt je bij elke vorm van tijd berekenen: van het optellen en aftrekken van uren, minuten en seconden tot het berekenen van tijd tussen twee data of tijdstippen.</p>
      <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op rekenmachine tijd of tijd rekenmachine, het hulpmiddel rekent nauwkeurig met het 60-tallige stelsel (60 seconden in een minuut, 60 minuten in een uur) en 24-uursblokken.</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Tijd calculator"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Tijd calculator</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van tijd calculator met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Allesomvattende tijd calculator voor tijd berekenen en rekenmachine tijd</h2>
        <p className="uitgerekende-datum-berekenen-10">Deze tijd calculator helpt je bij elke vorm van tijd berekenen: van het optellen en aftrekken van uren, minuten en seconden tot het berekenen van tijd tussen twee data of tijdstippen.</p>
        <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op rekenmachine tijd of tijd rekenmachine, het hulpmiddel rekent nauwkeurig met het 60-tallige stelsel (60 seconden in een minuut, 60 minuten in een uur) en 24-uursblokken.</p>
        <p className="uitgerekende-datum-berekenen-10">Zo zie je direct de totale duur in uren en minuten, evenals de omgerekende waarde in totale minuten of seconden.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Tijd tussen twee data en tijdstippen over meerdere dagen</h2>
        <p className="uitgerekende-datum-berekenen-10">Met de modus tijd tussen twee data kun je een begin- en einddatum inclusief tijdstip invullen om de exacte tijdsduur ertussen te bepalen. Dit is handig bij reizen, evenementen, logistiek, storingsduur of projectregistratie.</p>
        <p className="uitgerekende-datum-berekenen-10">Ook wanneer een eindtijd later op de dag of op een volgende kalenderdag valt, berekent de tool het exacte verschil zonder dat je zelf handmatig moet omrekenen.</p>
        <p className="uitgerekende-datum-berekenen-10">Je krijgt zowel de opgesplitste duur (dagen, uren, minuten) als de samengevatte totale uren en minuten.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Uren en minuten optellen of aftrekken met gemak</h2>
        <p className="uitgerekende-datum-berekenen-10">Wil je weten hoe laat een activiteit afloopt als deze om 14:35 begint en 3 uur en 50 minuten duurt? Of wil je een tijdsduur aftrekken van een starttijd? Met een paar klikken krijg je het exacte eind- of begintijdstip.</p>
        <p className="uitgerekende-datum-berekenen-10">Daarnaast kun je losse tijdsblokken bij elkaar optellen om een totale tijdsduur vast te stellen.</p>
        <p className="uitgerekende-datum-berekenen-10">Alles werkt direct en overzichtelijk zonder ingewikkelde formules.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Duidelijke weergave en toegankelijk ontwerp</h2>
        <p className="uitgerekende-datum-berekenen-10">De tijd calculator is ontworpen voor snelle invoer en directe feedback met duidelijke labels en hoge contrasten.</p>
        <p className="uitgerekende-datum-berekenen-10">Je kunt tijden eenvoudig vergelijken, kopiëren en gebruiken voor je dagelijkse planning.</p>
        <p className="uitgerekende-datum-berekenen-10">Een praktische tijd rekenmachine voor zowel thuis als op het werk.</p>
      </section>

      <div className="maintenance-1">
        <p>Deze rekenhulpmiddelen kunnen eveneens nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/nl/uitgerekende-datum-berekenen">Uitgerekende datum berekenen</a>
        <a href="/nl/datum-berekenen-calculator">Datum calculator</a>
        <a href="/nl/aantal-dagen-tussen-twee-data">Aantal dagen tussen twee data</a>
        <a href="/nl/uren-uitreken">Uren calculator</a>
        <a href="/nl/vakantie-uren-uitbetalen-berekenen">Vakantieuren en verlofuren calculator</a>
        <a href="/nl/tijd-berekenen-met-afstand-en-snelheid">Afstand snelheid tijd calculator</a>
        <a href="/nl/leeftijd-berekenen-op-datum">Leeftijd berekenen op datum</a>
      `)
          }}
        />
      </div>

      <section className="uitgerekende-datum-berekenen-17" aria-label="Veelgestelde vragen">
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over tijd calculator</h2>
        {nlTijdTussenTweeDataBerekenenFaqs.map((item) => {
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
