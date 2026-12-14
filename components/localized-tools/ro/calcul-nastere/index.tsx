"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { roCalculatorNastereFaqs } from "./faq";
import "./style.css";

export default function RoCalculatorNastereComponent() {

  const [lmpDate, setLmpDate] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    dueDate: string;
    gestationalWeeks: string;
    trimester: string;
    daysRemaining: number;
  }>(null);

  const handleCalculate = () => {
    if (!lmpDate || !cycleLength) {
      setError("Selectați data ultimei menstruații și durata medie a ciclului menstrual (în zile) pentru a calcula data probabilă a nașterii.");
      setResult(null);
      return;
    }
    const lmp = new Date(lmpDate);
    const cycle = Number(cycleLength);
    if (isNaN(lmp.getTime()) || cycle < 20 || cycle > 45) {
      setError("Introduceți o dată validă și o durată a ciclului cuprinsă între 20 și 45 de zile.");
      setResult(null);
      return;
    }
    setError("");
    const due = new Date(lmp);
    due.setDate(due.getDate() + 280 + (cycle - 28));

    const today = new Date();
    const diffDays = Math.max(0, Math.floor((today.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24)));
    const weeks = Math.floor(diffDays / 7);
    const remDays = diffDays % 7;
    const trimester = weeks < 14 ? "Trimestrul 1" : weeks < 28 ? "Trimestrul 2" : "Trimestrul 3";
    const daysRemaining = Math.max(0, Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

    setResult({
      dueDate: due.toLocaleDateString("ro-RO", { day: "2-digit", month: "long", year: "numeric" }),
      gestationalWeeks: `${weeks} săptămâni și ${remDays} zile`,
      trimester,
      daysRemaining,
    });
  };

  const handleReset = () => {
    setLmpDate("");
    setCycleLength("28");
    setError("");
    setResult(null);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="calcul-nastere-1">
      <h1 className="calcul-nastere-2">Calcul Naștere – Află Data Probabilă a Nașterii și Săptămâna de Sarcină</h1>

      <section className="calcul-nastere-3" aria-label="Calculator Naștere">

        <div className="calcul-nastere-4">
          <div className="calcul-nastere-5">
            <label htmlFor="calcul-nastere-lmp" className="calcul-nastere-6">Data ultimei menstruații *</label>
            <input id="calcul-nastere-lmp" type="date" className="calcul-nastere-7" value={lmpDate} onChange={(e) => setLmpDate(e.target.value)} aria-required="true" />
          </div>
          <div className="calcul-nastere-5">
            <label htmlFor="calcul-nastere-cyc" className="calcul-nastere-6">Durata medie a ciclului (zile) *</label>
            <input id="calcul-nastere-cyc" type="number" min="20" max="45" className="calcul-nastere-7" value={cycleLength} onChange={(e) => setCycleLength(e.target.value)} aria-required="true" />
          </div>
        </div>

        <div className="calcul-nastere-8">
          <button type="button" className="calcul-nastere-9" onClick={handleCalculate}>
            Calculează Acum
          </button>
          <button type="button" className="calcul-nastere-10" onClick={handleReset}>
            Resetează Câmpurile
          </button>
        </div>

        {error && (
          <div className="calcul-nastere-11" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className="calcul-nastere-12" role="region" aria-live="polite">
            <h2 className="calcul-nastere-13">Rezultat Calcul Naștere</h2>
            <div className="calcul-nastere-14">
              <div className="calcul-nastere-15"><span className="calcul-nastere-16">Data Probabilă a Nașterii</span><span className="calcul-nastere-17">{result.dueDate}</span></div>
              <div className="calcul-nastere-15"><span className="calcul-nastere-16">Vârsta Sarcinii</span><span className="calcul-nastere-17">{result.gestationalWeeks}</span></div>
              <div className="calcul-nastere-15"><span className="calcul-nastere-16">Trimestru Actual</span><span className="calcul-nastere-17">{result.trimester}</span></div>
              <div className="calcul-nastere-15"><span className="calcul-nastere-16">Zile Rămase</span><span className="calcul-nastere-17">{result.daysRemaining} zile</span></div>
            </div>
          </div>
        )}

      </section>

      <article className="calcul-nastere-18">
        <p className="calcul-nastere-20">
          Acest <strong>calcul nastere</strong> este conceput pentru a oferi utilizatorilor din România o soluție rapidă, gratuită și extrem de precisă. Fie că ai nevoie de un <strong>calculator data probabila a nasterii</strong> pentru activități profesionale sau cauți cel mai bun <strong>calcul saptamani sarcina</strong> pentru planificarea personală, platforma noastră îți pune la dispoziție funcții avansate de <strong>calculator sarcina si nastere</strong> și <strong>data nasterii bebe</strong> fără niciun cost ascuns.
        </p>
        <p className="calcul-nastere-20">
          Algoritmul din spatele acestui instrument verifică automat fiecare câmp introdus și afișează rezultate instantanee direct în browser. Spre deosebire de metodele clasice, utilizarea unui sistem digital elimină complet erorile umane și economisește timp prețios în fiecare zi.
        </p>

        <div className="calcul-nastere-21">
          <img
            src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='220' viewBox='0 0 800 220'><rect width='800' height='220' rx='12' fill='%23f8fafc' stroke='%23002B7F' stroke-width='2'/><rect x='0' y='0' width='800' height='12' fill='%23002B7F'/><rect x='0' y='12' width='800' height='6' fill='%23FCD116'/><rect x='0' y='18' width='800' height='6' fill='%23CE1126'/><text x='400' y='105' font-family='sans-serif' font-size='26' font-weight='bold' fill='%23002B7F' text-anchor='middle'>Calculator Naștere</text><text x='400' y='145' font-family='sans-serif' font-size='16' fill='%23334155' text-anchor='middle'>Instrument Online Gratuit, Rapid și Precis pentru România</text></svg>"
            alt="Calcul Naștere – Află Data Probabilă a Nașterii și Săptămâna de Sarcină"
            width={800}
            height={220}
            className="calcul-nastere-22"
            loading="lazy"
          />
        </div>

        <h2 className="calcul-nastere-19">Cum se utilizează Calculator Naștere pas cu pas</h2>
        <p className="calcul-nastere-20">
          Pentru a folosi acest <strong>calcul nastere</strong>, introdu toate valorile necesare în câmpurile marcate cu asterisc din panoul de control de mai sus. Sistemul validează datele în timp real și te avertizează clar dacă lipsește vreo informație esențială înainte de generarea rezultatului.
        </p>
        <p className="calcul-nastere-20">
          După completarea corectă a formularului, apasă butonul de calcul pentru a obține defalcarea completă. Poți utiliza acest <strong>calculator data probabila a nasterii</strong> ori de câte ori ai nevoie, iar butonul de resetare îți permite să reiei procesul de la zero printr-un singur clic.
        </p>

        <h2 className="calcul-nastere-19">Funcții avansate și avantaje pentru utilizatori</h2>
        <p className="calcul-nastere-20">
          Am integrat cele mai utile funcționalități pentru ca acest <strong>calcul saptamani sarcina</strong> să depășească așteptările oricărui utilizator. Pe lângă rezultatul principal, primești indicatori suplimentari care te ajută să înțelegi mai bine contextul fiecărui calcul, fie că este vorba despre <strong>calculator sarcina si nastere</strong> sau <strong>data nasterii bebe</strong>.
        </p>
        <p className="calcul-nastere-20">
          Toate calculele se execută local pe dispozitivul tău, ceea ce asigură o viteză de încărcare sub o secundă și protecția totală a datelor introduse. Designul curat și contrastul ridicat respectă cele mai stricte standarde de accesibilitate web.
        </p>

        <h2 className="calcul-nastere-19">Exemple practice și cazuri de utilizare în România</h2>
        <p className="calcul-nastere-20">
          În viața de zi cu zi, un <strong>calcul nastere</strong> devine indispensabil atât pentru angajați și antreprenori, cât și pentru studenți sau familii. Poți verifica rapid termene contractuale, perioade de concediu, ore lucrate sau planificări importante folosind acest <strong>calculator data probabila a nasterii</strong>.
        </p>
        <p className="calcul-nastere-20">
          De asemenea, specialiștii în resurse umane și contabilitate apelează frecvent la un <strong>calculator sarcina si nastere</strong> și <strong>data nasterii bebe</strong> pentru a valida rapoartele lunare și a evita neconcordanțele administrative.
        </p>

        <h2 className="calcul-nastere-19">De ce să alegi acest instrument online gratuit</h2>
        <p className="calcul-nastere-20">
          Spre deosebire de aplicațiile complexe care necesită instalare sau abonamente plătite, acest <strong>calcul saptamani sarcina</strong> funcționează direct din orice browser modern. Ai acces permanent la toate opțiunile de calcul (calcul nastere, calculator data probabila a nasterii, calcul saptamani sarcina, calculator sarcina si nastere, data nasterii bebe) fără reclame intruzive și fără limitări zilnice.
        </p>
        <p className="calcul-nastere-20">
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
            `)
          }}
        />
      </div>

      <section className="calcul-nastere-23" aria-label="Întrebări frecvente">
        <h2 className="calcul-nastere-19">Întrebări Frecvente (FAQ) – Calculator Naștere</h2>
        {roCalculatorNastereFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="calcul-nastere-24">
              <h3 className="calcul-nastere-25">
                <button
                  type="button"
                  className="calcul-nastere-26"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="calcul-nastere-27">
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
