"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { roCalculatorAniLuniZileFaqs } from "./faq";
import "./style.css";

export default function RoCalculatorAniLuniZileComponent() {

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    years: number;
    months: number;
    days: number;
    totalMonths: number;
    totalDays: number;
  }>(null);

  const handleCalculate = () => {
    if (!startDate || !endDate) {
      setError("Completați obligatoriu atât Data de început, cât și Data de sfârșit pentru a afișa rezultatul în ani, luni și zile.");
      setResult(null);
      return;
    }
    let d1 = new Date(startDate);
    let d2 = new Date(endDate);
    if (d1 > d2) [d1, d2] = [d2, d1];
    setError("");

    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    const totalMonths = years * 12 + months;
    setResult({ years, months, days, totalMonths, totalDays });
  };

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setError("");
    setResult(null);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="calculator-ani-luni-zile-1">
      <h1 className="calculator-ani-luni-zile-2">Calculator Ani, Luni și Zile – Calculează Durata Exactă Online</h1>

      <section className="calculator-ani-luni-zile-3" aria-label="Calculator Ani, Luni și Zile">

        <div className="calculator-ani-luni-zile-4">
          <div className="calculator-ani-luni-zile-5">
            <label htmlFor="calculator-ani-luni-zile-start" className="calculator-ani-luni-zile-6">Data inițială *</label>
            <input id="calculator-ani-luni-zile-start" type="date" className="calculator-ani-luni-zile-7" value={startDate} onChange={(e) => setStartDate(e.target.value)} aria-required="true" />
          </div>
          <div className="calculator-ani-luni-zile-5">
            <label htmlFor="calculator-ani-luni-zile-end" className="calculator-ani-luni-zile-6">Data finală *</label>
            <input id="calculator-ani-luni-zile-end" type="date" className="calculator-ani-luni-zile-7" value={endDate} onChange={(e) => setEndDate(e.target.value)} aria-required="true" />
          </div>
        </div>

        <div className="calculator-ani-luni-zile-8">
          <button type="button" className="calculator-ani-luni-zile-9" onClick={handleCalculate}>
            Calculează Acum
          </button>
          <button type="button" className="calculator-ani-luni-zile-10" onClick={handleReset}>
            Resetează Câmpurile
          </button>
        </div>

        {error && (
          <div className="calculator-ani-luni-zile-11" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className="calculator-ani-luni-zile-12" role="region" aria-live="polite">
            <h2 className="calculator-ani-luni-zile-13">Rezultat Calculator Ani, Luni și Zile</h2>
            <div className="calculator-ani-luni-zile-14">
              <div className="calculator-ani-luni-zile-15"><span className="calculator-ani-luni-zile-16">Durată Exactă</span><span className="calculator-ani-luni-zile-17">{result.years} ani, {result.months} luni, {result.days} zile</span></div>
              <div className="calculator-ani-luni-zile-15"><span className="calculator-ani-luni-zile-16">Total Luni</span><span className="calculator-ani-luni-zile-17">{result.totalMonths} luni</span></div>
              <div className="calculator-ani-luni-zile-15"><span className="calculator-ani-luni-zile-16">Total Zile</span><span className="calculator-ani-luni-zile-17">{result.totalDays} zile</span></div>
            </div>
          </div>
        )}

      </section>

      <article className="calculator-ani-luni-zile-18">
        <p className="calculator-ani-luni-zile-20">
          Acest <strong>calculator ani luni zile</strong> este conceput pentru a oferi utilizatorilor din România o soluție rapidă, gratuită și extrem de precisă. Fie că ai nevoie de un <strong>calcul ani luni zile</strong> pentru activități profesionale sau cauți cel mai bun <strong>diferenta date ani luni zile</strong> pentru planificarea personală, platforma noastră îți pune la dispoziție funcții avansate de <strong>calculator vechime ani luni zile</strong> și <strong>durata exacta ani luni zile</strong> fără niciun cost ascuns.
        </p>
        <p className="calculator-ani-luni-zile-20">
          Algoritmul din spatele acestui instrument verifică automat fiecare câmp introdus și afișează rezultate instantanee direct în browser. Spre deosebire de metodele clasice, utilizarea unui sistem digital elimină complet erorile umane și economisește timp prețios în fiecare zi.
        </p>

        <div className="calculator-ani-luni-zile-21">
          <img
            src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='220' viewBox='0 0 800 220'><rect width='800' height='220' rx='12' fill='%23f8fafc' stroke='%23002B7F' stroke-width='2'/><rect x='0' y='0' width='800' height='12' fill='%23002B7F'/><rect x='0' y='12' width='800' height='6' fill='%23FCD116'/><rect x='0' y='18' width='800' height='6' fill='%23CE1126'/><text x='400' y='105' font-family='sans-serif' font-size='26' font-weight='bold' fill='%23002B7F' text-anchor='middle'>Calculator Ani, Luni și Zile</text><text x='400' y='145' font-family='sans-serif' font-size='16' fill='%23334155' text-anchor='middle'>Instrument Online Gratuit, Rapid și Precis pentru România</text></svg>"
            alt="Calculator Ani, Luni și Zile – Calculează Durata Exactă Online"
            width={800}
            height={220}
            className="calculator-ani-luni-zile-22"
            loading="lazy"
          />
        </div>

        <h2 className="calculator-ani-luni-zile-19">Cum se utilizează Calculator Ani, Luni și Zile pas cu pas</h2>
        <p className="calculator-ani-luni-zile-20">
          Pentru a folosi acest <strong>calculator ani luni zile</strong>, introdu toate valorile necesare în câmpurile marcate cu asterisc din panoul de control de mai sus. Sistemul validează datele în timp real și te avertizează clar dacă lipsește vreo informație esențială înainte de generarea rezultatului.
        </p>
        <p className="calculator-ani-luni-zile-20">
          După completarea corectă a formularului, apasă butonul de calcul pentru a obține defalcarea completă. Poți utiliza acest <strong>calcul ani luni zile</strong> ori de câte ori ai nevoie, iar butonul de resetare îți permite să reiei procesul de la zero printr-un singur clic.
        </p>

        <h2 className="calculator-ani-luni-zile-19">Funcții avansate și avantaje pentru utilizatori</h2>
        <p className="calculator-ani-luni-zile-20">
          Am integrat cele mai utile funcționalități pentru ca acest <strong>diferenta date ani luni zile</strong> să depășească așteptările oricărui utilizator. Pe lângă rezultatul principal, primești indicatori suplimentari care te ajută să înțelegi mai bine contextul fiecărui calcul, fie că este vorba despre <strong>calculator vechime ani luni zile</strong> sau <strong>durata exacta ani luni zile</strong>.
        </p>
        <p className="calculator-ani-luni-zile-20">
          Toate calculele se execută local pe dispozitivul tău, ceea ce asigură o viteză de încărcare sub o secundă și protecția totală a datelor introduse. Designul curat și contrastul ridicat respectă cele mai stricte standarde de accesibilitate web.
        </p>

        <h2 className="calculator-ani-luni-zile-19">Exemple practice și cazuri de utilizare în România</h2>
        <p className="calculator-ani-luni-zile-20">
          În viața de zi cu zi, un <strong>calculator ani luni zile</strong> devine indispensabil atât pentru angajați și antreprenori, cât și pentru studenți sau familii. Poți verifica rapid termene contractuale, perioade de concediu, ore lucrate sau planificări importante folosind acest <strong>calcul ani luni zile</strong>.
        </p>
        <p className="calculator-ani-luni-zile-20">
          De asemenea, specialiștii în resurse umane și contabilitate apelează frecvent la un <strong>calculator vechime ani luni zile</strong> și <strong>durata exacta ani luni zile</strong> pentru a valida rapoartele lunare și a evita neconcordanțele administrative.
        </p>

        <h2 className="calculator-ani-luni-zile-19">De ce să alegi acest instrument online gratuit</h2>
        <p className="calculator-ani-luni-zile-20">
          Spre deosebire de aplicațiile complexe care necesită instalare sau abonamente plătite, acest <strong>diferenta date ani luni zile</strong> funcționează direct din orice browser modern. Ai acces permanent la toate opțiunile de calcul (calculator ani luni zile, calcul ani luni zile, diferenta date ani luni zile, calculator vechime ani luni zile, durata exacta ani luni zile) fără reclame intruzive și fără limitări zilnice.
        </p>
        <p className="calculator-ani-luni-zile-20">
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
        <a href="/ro/calculator-zile-calendaristice">
          Calculator Zile Calendaristice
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

      <section className="calculator-ani-luni-zile-23" aria-label="Întrebări frecvente">
        <h2 className="calculator-ani-luni-zile-19">Întrebări Frecvente (FAQ) – Calculator Ani, Luni și Zile</h2>
        {roCalculatorAniLuniZileFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="calculator-ani-luni-zile-24">
              <h3 className="calculator-ani-luni-zile-25">
                <button
                  type="button"
                  className="calculator-ani-luni-zile-26"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="calculator-ani-luni-zile-27">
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
