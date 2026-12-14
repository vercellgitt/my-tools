"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlZwangerschapUitgerekendeDatumFaqs } from "./faq";
import "./style.css";

export default function ZwangerschapUitgerekendeDatumTool() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(nlZwangerschapUitgerekendeDatumFaqs[0]?.id ?? null);

  const [method, setMethod] = useState<"lmp" | "ovulation">("lmp");
  const [startDate, setStartDate] = useState<string>("2026-06-01");
  const [cycleLength, setCycleLength] = useState<number>(28);

  const calculation = useMemo(() => {
    const base = new Date(startDate + "T12:00:00");
    if (Number.isNaN(base.getTime())) {
      return null;
    }
    const due = new Date(base);
    if (method === "lmp") {
      const offsetDays = 280 + (cycleLength - 28);
      due.setDate(due.getDate() + offsetDays);
    } else {
      due.setDate(due.getDate() + 266);
    }
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const diffMs = today.getTime() - (method === "lmp" ? base.getTime() : new Date(base.getTime() - 14 * 86400000).getTime());
    const elapsedDays = Math.max(0, Math.floor(diffMs / 86400000));
    const weeks = Math.floor(elapsedDays / 7);
    const days = elapsedDays % 7;
    const trimester = weeks < 13 ? "1e trimester" : weeks < 27 ? "2e trimester" : "3e trimester";

    return {
      dueFormatted: due.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
      gestationText: `${weeks} weken en ${days} dagen`,
      trimester
    };
  }, [method, startDate, cycleLength]);


  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <article className="uitgerekende-datum-berekenen-1" lang="nl">
      <h1 className="uitgerekende-datum-berekenen-12">Uitgerekende datum berekenen – Zwangerschap & bevalling</h1>

      <div className="uitgerekende-datum-berekenen-13">

        <div className="uitgerekende-datum-berekenen-2">
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-preg-method" className="uitgerekende-datum-berekenen-4">Berekeningsmethode</label>
            <select
              id="nl-preg-method"
              value={method}
              onChange={(e) => setMethod(e.target.value as "lmp" | "ovulation")}
              className="uitgerekende-datum-berekenen-5"
            >
              <option value="lmp">Laatste menstruatiedag</option>
              <option value="ovulation">Ovulatie / bevruchtingsdatum</option>
            </select>
          </div>
          <div className="uitgerekende-datum-berekenen-3">
            <label htmlFor="nl-preg-date" className="uitgerekende-datum-berekenen-4">Geselecteerde datum</label>
            <input
              id="nl-preg-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="uitgerekende-datum-berekenen-5"
            />
          </div>
          {method === "lmp" && (
            <div className="uitgerekende-datum-berekenen-3">
              <label htmlFor="nl-preg-cycle" className="uitgerekende-datum-berekenen-4">Cycluslengte (dagen)</label>
              <input
                id="nl-preg-cycle"
                type="number"
                min={20}
                max={45}
                value={cycleLength}
                onChange={(e) => setCycleLength(Number(e.target.value) || 28)}
                className="uitgerekende-datum-berekenen-5"
              />
            </div>
          )}
        </div>
        {calculation && (
          <div className="uitgerekende-datum-berekenen-6" role="status" aria-live="polite">
            <p className="uitgerekende-datum-berekenen-7">Verwachte bevallingsdatum: <strong>{calculation.dueFormatted}</strong></p>
            <p className="uitgerekende-datum-berekenen-8">Geschatte zwangerschapsduur: <strong>{calculation.gestationText}</strong> ({calculation.trimester})</p>
          </div>
        )}

      </div>

      <p className="uitgerekende-datum-berekenen-10">Met deze tool kun je eenvoudig je uitgerekende datum berekenen, zwangerschap berekenen en de verwachte bevallingsdatum berekenen op basis van de eerste dag van je laatste menstruatie, je ovulatie of de datum van bevruchting. Door een standaard zwangerschapsduur van 40 weken (280 dagen) te hanteren bij een cyclus van 28 dagen zie je direct wanneer je uitgerekend bent en op welke bevallingsdag je kunt rekenen.</p>
      <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op zwangerschapberekenen, datum uitgerekend, bevallingsdatum bereken of uitgerekende datum zwangerschap: de calculator rekent live en lokaal in je browser. Zo krijg je meteen inzicht in je huidige zwangerschapsduur, het aantal voltooide weken en dagen, het huidige trimester en belangrijke mijlpalen tijdens je zwangerschap.</p>

      <figure className="uitgerekende-datum-berekenen-14">
        <svg
          className="uitgerekende-datum-berekenen-15"
          viewBox="0 0 640 160"
          role="img"
          aria-label="Visueel overzicht voor Uitgerekende datum berekenen"
        >
          <rect x="0" y="0" width="640" height="160" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
          <rect x="24" y="28" width="180" height="104" rx="8" fill="#1e3a8a" />
          <text x="114" y="72" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">Nederlandse</text>
          <text x="114" y="98" textAnchor="middle" fill="#fed7aa" fontSize="15" fontWeight="600">Rekentool</text>
          <line x1="228" y1="80" x2="278" y2="80" stroke="#ea580c" strokeWidth="4" />
          <rect x="292" y="28" width="324" height="104" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="316" y="66" fill="#0f172a" fontSize="17" fontWeight="700">Uitgerekende datum berekenen</text>
          <text x="316" y="96" fill="#334155" fontSize="14">Directe berekening • Toegankelijk • Zonder wachttijd</text>
        </svg>
        <figcaption className="uitgerekende-datum-berekenen-16">
          Overzicht van uitgerekende datum berekenen met directe berekening in uw browser.
        </figcaption>
      </figure>

      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Hoe werkt uitgerekende datum berekenen en zwangerschap berekenen?</h2>
        <p className="uitgerekende-datum-berekenen-10">Met deze tool kun je eenvoudig je uitgerekende datum berekenen, zwangerschap berekenen en de verwachte bevallingsdatum berekenen op basis van de eerste dag van je laatste menstruatie, je ovulatie of de datum van bevruchting. Door een standaard zwangerschapsduur van 40 weken (280 dagen) te hanteren bij een cyclus van 28 dagen zie je direct wanneer je uitgerekend bent en op welke bevallingsdag je kunt rekenen.</p>
        <p className="uitgerekende-datum-berekenen-10">Of je nu zoekt op zwangerschapberekenen, datum uitgerekend, bevallingsdatum bereken of uitgerekende datum zwangerschap: de calculator rekent live en lokaal in je browser. Zo krijg je meteen inzicht in je huidige zwangerschapsduur, het aantal voltooide weken en dagen, het huidige trimester en belangrijke mijlpalen tijdens je zwangerschap.</p>
        <p className="uitgerekende-datum-berekenen-10">Veel aanstaande ouders vragen zich al vroeg af: wanneer ben ik uitgerekend of wanneer uitgerekende datum? Door zowel de rekenmethode via de laatste menstruatie als via ovulatie of bevruchting te ondersteunen, geeft dit hulpmiddel een helder vertrekpunt voor gesprekken met je verloskundige of gynaecoloog.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Verschil tussen menstruatie, ovulatie en bevruchting bij bevallingsdatum berekenen</h2>
        <p className="uitgerekende-datum-berekenen-10">Bij een reguliere cyclus van 28 dagen vindt de eisprong meestal rond dag 14 plaats. Wanneer je kiest voor uitgerekende datum berekenen ovulatie of uitgerekende datum berekenen bevruchting, telt de berekening 266 dagen (38 weken) vanaf de eisprong of bevruchtingsdatum om tot de verwachte bevallingsdatum te komen.</p>
        <p className="uitgerekende-datum-berekenen-10">Wie zoekt op uitrekenen bevallingsdatum, bereken uitgerekende datum, uitrekendatum berekenen of bereken bevallingsdatum merkt dat een kortere of langere cyclus invloed heeft op het moment van bevruchting. Met de instelbare cycluslengte past de berekening zich automatisch aan zodat je zwangerschapsduur berekenen en bereken zwangerschapsduur beter aansluiten op jouw situatie.</p>
        <p className="uitgerekende-datum-berekenen-10">Ook termen als zwanger uitgerekende datum, zwanger wanneer uitgerekend, uitrekenen datum bevalling en datum bevallen uitrekenen draaien om dezelfde kernvraag: op welke datum komt de baby naar verwachting. Met één klik zie je de exacte kalenderdatum en het aantal resterende dagen.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Weken, dagen en trimesters: uitgerekende datum hoeveel weken</h2>
        <p className="uitgerekende-datum-berekenen-10">Een veelgestelde vraag is uitgerekende datum hoeveel weken of zwangerschap uitgerekende datum in weken en dagen. In de medische praktijk wordt een voldragen zwangerschap gerekend op 40 weken en 0 dagen, waarbij de periode tussen 37+0 en 41+6 weken als de normale termijn voor geboorte wordt beschouwd.</p>
        <p className="uitgerekende-datum-berekenen-10">Met zwangerschap datum berekenen, zwanger datum berekenen, datum berekenen zwanger en datum berekenen zwangerschap zie je niet alleen de einddatum, maar ook hoe ver je vandaag bent. Zo kun je eenvoudig bijhouden in welk trimester je zit en wanneer belangrijke controles of echo's doorgaans plaatsvinden.</p>
        <p className="uitgerekende-datum-berekenen-10">Daarnaast helpen zoekopdrachten als datum zwangerschap berekenen, zwanger uitgerekend, uitgerekend datum berekenen, datum zwanger berekenen en geboorte datum berekenen om tijdig vooruit te plannen. Houd er rekening mee dat slechts een klein percentage baby's exact op de uitgerekende datum wordt geboren.</p>
      </section>
      <section className="uitgerekende-datum-berekenen-9">
        <h2 className="uitgerekende-datum-berekenen-11">Praktische tips bij uitgerekende datum zwanger en zwangerschap berekenen datum</h2>
        <p className="uitgerekende-datum-berekenen-10">Wanneer je zwanger en uitgerekende datum of zwanger berekenen datum invoert, is het handig om alle data zorgvuldig te controleren. Noteer de eerste dag van je laatste ongesteldheid (niet het lichte bloedverlies bij innesteling) of de exacte dag van de ovulatietest.</p>
        <p className="uitgerekende-datum-berekenen-10">Zowel uitrekend datum zwanger, uitgerekende, zwangerschap berekenen datum als beval datum berekenen geven een betrouwbare indicatie, maar de definitieve uitgerekende datum wordt meestal vastgesteld tijdens de termijnecho rond 10 tot 12 weken zwangerschap.</p>
        <p className="uitgerekende-datum-berekenen-10">Gebruik dit overzicht als praktische gids voor je planning, zwangerschapsverlof en voorbereidingen. Raadpleeg bij twijfel, klachten of vragen over je cyclus altijd een verloskundige of arts.</p>
      </section>

      <div className="maintenance-1">
        <p>Deze rekenhulpmiddelen kunnen eveneens nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/nl/datum-berekenen-calculator">Datum calculator</a>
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
        <h2 className="uitgerekende-datum-berekenen-11">Veelgestelde vragen over uitgerekende datum berekenen</h2>
        {nlZwangerschapUitgerekendeDatumFaqs.map((item) => {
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
