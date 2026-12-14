"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { roCalculatorZileFaqs } from "./faq";
import "./style.css";

export default function RoCalculatorZileComponent() {

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [includeEnd, setIncludeEnd] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    totalDays: number;
    businessDays: number;
    weekendDays: number;
    weeks: string;
    hours: number;
  }>(null);

  const handleCalculate = () => {
    if (!startDate || !endDate) {
      setError("Vă rugăm să completați ambele date calendaristice (Data de început și Data de sfârșit) înainte de a calcula.");
      setResult(null);
      return;
    }
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      setError("Datele introduse nu sunt valide. Verificați formatul calendaristic.");
      setResult(null);
      return;
    }
    setError("");
    const diffTime = Math.abs(end.getTime() - start.getTime());
    let totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    if (includeEnd) totalDays += 1;

    let businessDays = 0;
    let weekendDays = 0;
    const minD = start <= end ? new Date(start) : new Date(end);
    const maxD = start <= end ? new Date(end) : new Date(start);
    const cur = new Date(minD);
    while (cur < maxD || (includeEnd && cur.getTime() === maxD.getTime())) {
      const day = cur.getDay();
      if (day === 0 || day === 6) weekendDays++;
      else businessDays++;
      cur.setDate(cur.getDate() + 1);
    }

    setResult({
      totalDays,
      businessDays,
      weekendDays,
      weeks: (totalDays / 7).toFixed(2),
      hours: totalDays * 24,
    });
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setIncludeEnd(false);
    setError("");
    setResult(null);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="calculator-zile-1">
      <h1 className="calculator-zile-2">Calculator Zile Calendaristice – Numărător Zile Exact între Două Date</h1>

      <section className="calculator-zile-3" aria-label="Calculator Zile Calendaristice">

        <div className="calculator-zile-4">
          <div className="calculator-zile-5">
            <label htmlFor="calculator-zile-start" className="calculator-zile-6">Data de început *</label>
            <input id="calculator-zile-start" type="date" className="calculator-zile-7" value={startDate} onChange={(e) => setStartDate(e.target.value)} aria-required="true" />
          </div>
          <div className="calculator-zile-5">
            <label htmlFor="calculator-zile-end" className="calculator-zile-6">Data de sfârșit *</label>
            <input id="calculator-zile-end" type="date" className="calculator-zile-7" value={endDate} onChange={(e) => setEndDate(e.target.value)} aria-required="true" />
          </div>
          <div className="calculator-zile-5">
            <label htmlFor="calculator-zile-inc" className="calculator-zile-6">Opțiune calcul</label>
            <select id="calculator-zile-inc" className="calculator-zile-7" value={includeEnd ? "yes" : "no"} onChange={(e) => setIncludeEnd(e.target.value === "yes")}>
              <option value="no">Exclude ultima zi</option>
              <option value="yes">Include și ultima zi (+1 zi)</option>
            </select>
          </div>
        </div>

        <div className="calculator-zile-8">
          <button type="button" className="calculator-zile-9" onClick={handleCalculate}>
            Calculează Acum
          </button>
          <button type="button" className="calculator-zile-10" onClick={handleReset}>
            Resetează Câmpurile
          </button>
        </div>

        {error && (
          <div className="calculator-zile-11" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className="calculator-zile-12" role="region" aria-live="polite">
            <h2 className="calculator-zile-13">Rezultat Calculator Zile Calendaristice</h2>
            <div className="calculator-zile-14">
              <div className="calculator-zile-15"><span className="calculator-zile-16">Total Zile Calendaristice</span><span className="calculator-zile-17">{result.totalDays} zile</span></div>
              <div className="calculator-zile-15"><span className="calculator-zile-16">Zile Lucrătoare</span><span className="calculator-zile-17">{result.businessDays} zile</span></div>
              <div className="calculator-zile-15"><span className="calculator-zile-16">Zile de Weekend</span><span className="calculator-zile-17">{result.weekendDays} zile</span></div>
              <div className="calculator-zile-15"><span className="calculator-zile-16">Total Săptămâni</span><span className="calculator-zile-17">{result.weeks}</span></div>
            </div>
          </div>
        )}

      </section>

      <article className="calculator-zile-18">
        <p className="calculator-zile-20">
          Acest <strong>calculator zile</strong> este conceput pentru a oferi utilizatorilor din România o soluție rapidă, gratuită și extrem de precisă. Fie că ai nevoie de un <strong>calculator de zile</strong> pentru activități profesionale sau cauți cel mai bun <strong>calculator zi</strong> pentru planificarea personală, platforma noastră îți pune la dispoziție funcții avansate de <strong>calculator zile calendaristice</strong> și <strong>numarator zile</strong> fără niciun cost ascuns.
        </p>
        <p className="calculator-zile-20">
          Algoritmul din spatele acestui instrument verifică automat fiecare câmp introdus și afișează rezultate instantanee direct în browser. Spre deosebire de metodele clasice, utilizarea unui sistem digital elimină complet erorile umane și economisește timp prețios în fiecare zi.
        </p>

        <div className="calculator-zile-21">
          <img
            src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='220' viewBox='0 0 800 220'><rect width='800' height='220' rx='12' fill='%23f8fafc' stroke='%23002B7F' stroke-width='2'/><rect x='0' y='0' width='800' height='12' fill='%23002B7F'/><rect x='0' y='12' width='800' height='6' fill='%23FCD116'/><rect x='0' y='18' width='800' height='6' fill='%23CE1126'/><text x='400' y='105' font-family='sans-serif' font-size='26' font-weight='bold' fill='%23002B7F' text-anchor='middle'>Calculator Zile Calendaristice</text><text x='400' y='145' font-family='sans-serif' font-size='16' fill='%23334155' text-anchor='middle'>Instrument Online Gratuit, Rapid și Precis pentru România</text></svg>"
            alt="Calculator Zile Calendaristice – Numărător Zile Exact între Două Date"
            width={800}
            height={220}
            className="calculator-zile-22"
            loading="lazy"
          />
        </div>

        <h2 className="calculator-zile-19">Cum se utilizează Calculator Zile Calendaristice pas cu pas</h2>
        <p className="calculator-zile-20">
          Pentru a folosi acest <strong>calculator zile</strong>, introdu toate valorile necesare în câmpurile marcate cu asterisc din panoul de control de mai sus. Sistemul validează datele în timp real și te avertizează clar dacă lipsește vreo informație esențială înainte de generarea rezultatului.
        </p>
        <p className="calculator-zile-20">
          După completarea corectă a formularului, apasă butonul de calcul pentru a obține defalcarea completă. Poți utiliza acest <strong>calculator de zile</strong> ori de câte ori ai nevoie, iar butonul de resetare îți permite să reiei procesul de la zero printr-un singur clic.
        </p>

        <h2 className="calculator-zile-19">Funcții avansate și avantaje pentru utilizatori</h2>
        <p className="calculator-zile-20">
          Am integrat cele mai utile funcționalități pentru ca acest <strong>calculator zi</strong> să depășească așteptările oricărui utilizator. Pe lângă rezultatul principal, primești indicatori suplimentari care te ajută să înțelegi mai bine contextul fiecărui calcul, fie că este vorba despre <strong>calculator zile calendaristice</strong> sau <strong>numarator zile</strong>.
        </p>
        <p className="calculator-zile-20">
          Toate calculele se execută local pe dispozitivul tău, ceea ce asigură o viteză de încărcare sub o secundă și protecția totală a datelor introduse. Designul curat și contrastul ridicat respectă cele mai stricte standarde de accesibilitate web.
        </p>

        <h2 className="calculator-zile-19">Exemple practice și cazuri de utilizare în România</h2>
        <p className="calculator-zile-20">
          În viața de zi cu zi, un <strong>calculator zile</strong> devine indispensabil atât pentru angajați și antreprenori, cât și pentru studenți sau familii. Poți verifica rapid termene contractuale, perioade de concediu, ore lucrate sau planificări importante folosind acest <strong>calculator de zile</strong>.
        </p>
        <p className="calculator-zile-20">
          De asemenea, specialiștii în resurse umane și contabilitate apelează frecvent la un <strong>calculator zile calendaristice</strong> și <strong>numarator zile</strong> pentru a valida rapoartele lunare și a evita neconcordanțele administrative.
        </p>

        <h2 className="calculator-zile-19">De ce să alegi acest instrument online gratuit</h2>
        <p className="calculator-zile-20">
          Spre deosebire de aplicațiile complexe care necesită instalare sau abonamente plătite, acest <strong>calculator zi</strong> funcționează direct din orice browser modern. Ai acces permanent la toate opțiunile de calcul (calculator zile, calculator de zile, calculator zi, calculator zile calendaristice, numarator zile) fără reclame intruzive și fără limitări zilnice.
        </p>
        <p className="calculator-zile-20">
          Actualizăm constant logica de calcul pentru a reflecta cu exactitate normele din România, oferindu-ți un partener de încredere pentru orice evaluare numerică sau calendaristică.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Aceste calculatoare și instrumente online îți pot fi, de asemenea, de mare ajutor:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/ro/calculator-ani-luni-zile">
          Calculator Ani, Luni și Zile
        </a>
        <a href="/ro/calculator-de-timp">
          Calculator de Timp
        </a>
        <a href="/ro/calculator-ore">
          Calculator Ore
        </a>
        <a href="/ro/calculator-ore-suplimentare">
          Calculator Ore Suplimentare
        </a>
        <a href="/ro/calcul-salariu-cu-ore-suplimentare">
          Calculator Salariu cu Ore Suplimentare
        </a>
        <a href="/ro/calcul-nastere">
          Calculator Naștere
        </a>
            `)
          }}
        />
      </div>

      <section className="calculator-zile-23" aria-label="Întrebări frecvente">
        <h2 className="calculator-zile-19">Întrebări Frecvente (FAQ) – Calculator Zile Calendaristice</h2>
        {roCalculatorZileFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="calculator-zile-24">
              <h3 className="calculator-zile-25">
                <button
                  type="button"
                  className="calculator-zile-26"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="calculator-zile-27">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </main>
  );
}
