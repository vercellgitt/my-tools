"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlLeeftijdBerekenenOpDatumFaqs } from "./faq";
import "./style.css";

export default function LeeftijdBerekenenOpDatumTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlLeeftijdBerekenenOpDatumFaqs[0]?.id ?? null);

  const [birthDate, setBirthDate] = useState<string>("1995-05-15");
  const [targetDate, setTargetDate] = useState<string>("2026-12-14");

  const ageInfo = useMemo(() => {
    const birth = new Date(birthDate + "T12:00:00");
    const target = new Date(targetDate + "T12:00:00");
    if (Number.isNaN(birth.getTime()) || Number.isNaN(target.getTime()) || target < birth) return null;

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonthLastDay;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.round((target.getTime() - birth.getTime()) / 86400000);
    const weekdayBorn = birth.toLocaleDateString("nl-NL", { weekday: "long" });
    return { years, months, days, totalDays, weekdayBorn };
  }, [birthDate, targetDate]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Leeftijd berekenen op datum – Exacte leeftijd op een gekozen datum</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-age-birth" className="uitgerekende-datum-berekenen-4">Geboortedatum</label>
            <input id="nl-age-birth" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-age-target" className="uitgerekende-datum-berekenen-4">Peildatum</label>
            <input id="nl-age-target" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="uitgerekende-datum-berekenen-5" />
          </div>
        </div>
        {ageInfo && (
          <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
            <p className="uitgerekende-datum-berekenen-7">Leeftijd op gekozen datum: <strong>{ageInfo.years} jaar, {ageInfo.months} maanden en {ageInfo.days} dagen</strong></p>
            <p className="uitgerekende-datum-berekenen-8">Totaal aantal dagen: <strong>{ageInfo.totalDays.toLocaleString("nl-NL")} dagen</strong> • Geboortedag: <strong>{ageInfo.weekdayBorn}</strong></p>
          </div>
        )}

      </div>

      <p className="uitgerekende-datum-berekenen-10">Met deze tool kun je eenvoudig leeftijd berekenen op datum door een geboortedatum en een gewenste peildatum in te vullen. Standaard staat de peildatum op vandaag, maar je kunt ook elke andere datum uit het verleden of de toekomst kiezen.</p>
      <p className="uitgerekende-datum-berekenen-10">Dit is bijzonder handig wanneer je wilt weten hoe oud iemand is op een specifieke startdatum, verjaardag, jubileum, examen, verzekeringsmoment of historische gebeurtenis.</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Leeftijd berekenen op datum"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Leeftijd berekenen op datum</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van leeftijd berekenen op datum met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Nauwkeurig leeftijd berekenen op datum voor elke peildatum</h2>
        <p className="uitgerekende-datum-berekenen-10">Met deze tool kun je eenvoudig leeftijd berekenen op datum door een geboortedatum en een gewenste peildatum in te vullen. Standaard staat de peildatum op vandaag, maar je kunt ook elke andere datum uit het verleden of de toekomst kiezen.</p>
        <p className="uitgerekende-datum-berekenen-10">Dit is bijzonder handig wanneer je wilt weten hoe oud iemand is op een specifieke startdatum, verjaardag, jubileum, examen, verzekeringsmoment of historische gebeurtenis.</p>
        <p className="uitgerekende-datum-berekenen-10">De berekening toont de leeftijd opgedeeld in volledige jaren, maanden en dagen, zodat je meteen een compleet beeld krijgt.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Extra details: totale dagen, weken en geboortedag</h2>
        <p className="uitgerekende-datum-berekenen-10">Naast jaren, maanden en dagen laat leeftijd berekenen op datum ook zien hoeveel totale dagen, weken of uren er tussen de geboortedatum en de gekozen peildatum liggen.</p>
        <p className="uitgerekende-datum-berekenen-10">Bovendien zie je op welke dag van de week de geboortedatum viel en hoeveel dagen het nog duurt tot de eerstvolgende verjaardag gerekend vanaf de gekozen datum.</p>
        <p className="uitgerekende-datum-berekenen-10">Dankzij de kalenderberekening wordt ook rekening gehouden met schrikkeljaren en verschillende maandlengtes.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Praktische toepassingen in het dagelijks leven en administratie</h2>
        <p className="uitgerekende-datum-berekenen-10">Bij inschrijvingen, leeftijdsgrenzen, sportcategorieën of het invullen van formulieren kan het nodig zijn om exact te weten hoe oud iemand op een bepaalde dag is of was.</p>
        <p className="uitgerekende-datum-berekenen-10">Met leeftijd berekenen op datum hoef je niet zelf te tellen hoeveel maanden en dagen er tussen twee data zitten.</p>
        <p className="uitgerekende-datum-berekenen-10">Vul de data in en bekijk direct alle berekende waarden op één overzichtelijk scherm.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Snel, privacyvriendelijk en eenvoudig te gebruiken</h2>
        <p className="uitgerekende-datum-berekenen-10">Alle berekeningen vinden lokaal plaats in je browser, zonder dat gegevens worden opgeslagen of verzonden.</p>
        <p className="uitgerekende-datum-berekenen-10">Het ontwerp is overzichtelijk, contrastrijk en geschikt voor zowel desktop als mobiel.</p>
        <p className="uitgerekende-datum-berekenen-10">Gebruik deze tool wanneer je snel en betrouwbaar een leeftijd op een specifieke datum wilt vaststellen.</p>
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
        <a href="/nl/tijd-berekenen-met-afstand-en-snelheid">Afstand snelheid tijd calculator</a>
      `)
          }}
        />
      </div>

      <section className="uitgerekende-datum-berekenen-17" aria-label="Veelgestelde vragen">
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over leeftijd berekenen op datum</h2>
        {nlLeeftijdBerekenenOpDatumFaqs.map((item) => {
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
