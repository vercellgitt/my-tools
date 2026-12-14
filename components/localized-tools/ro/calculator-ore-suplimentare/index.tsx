"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { roCalculatorOreSuplimentareFaqs } from "./faq";
import "./style.css";

export default function RoCalculatorOreSuplimentareComponent() {

  const [hourlyRate, setHourlyRate] = useState("");
  const [overtimeHours, setOvertimeHours] = useState("");
  const [bonusPercent, setBonusPercent] = useState("75");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    basePay: string;
    bonusPay: string;
    totalOvertimePay: string;
    effectiveHourly: string;
  }>(null);

  const handleCalculate = () => {
    if (!hourlyRate || !overtimeHours || !bonusPercent) {
      setError("Completați toate câmpurile: Tariful orar (RON), Numărul de ore suplimentare și Procentul de spor (%).");
      setResult(null);
      return;
    }
    const rate = Number(hourlyRate);
    const hrs = Number(overtimeHours);
    const bonus = Number(bonusPercent);
    if (rate <= 0 || hrs <= 0 || bonus < 0) {
      setError("Introduceți valori numerice valide mai mari decât zero.");
      setResult(null);
      return;
    }
    setError("");
    const base = rate * hrs;
    const extra = base * (bonus / 100);
    const total = base + extra;
    const eff = rate * (1 + bonus / 100);
    setResult({
      basePay: `${base.toFixed(2)} RON`,
      bonusPay: `${extra.toFixed(2)} RON`,
      totalOvertimePay: `${total.toFixed(2)} RON`,
      effectiveHourly: `${eff.toFixed(2)} RON/oră`,
    });
  };

  const handleReset = () => {
    setHourlyRate("");
    setOvertimeHours("");
    setBonusPercent("75");
    setError("");
    setResult(null);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="calculator-ore-suplimentare-1">
      <h1 className="calculator-ore-suplimentare-2">Calculator Ore Suplimentare – Calculează Plata și Sporul pentru Orele Extra</h1>

      <section className="calculator-ore-suplimentare-3" aria-label="Calculator Ore Suplimentare">

        <div className="calculator-ore-suplimentare-4">
          <div className="calculator-ore-suplimentare-5">
            <label htmlFor="calculator-ore-suplimentare-rate" className="calculator-ore-suplimentare-6">Tarif orar de bază (RON) *</label>
            <input id="calculator-ore-suplimentare-rate" type="number" min="1" step="0.01" placeholder="Ex: 35" className="calculator-ore-suplimentare-7" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} aria-required="true" />
          </div>
          <div className="calculator-ore-suplimentare-5">
            <label htmlFor="calculator-ore-suplimentare-hrs" className="calculator-ore-suplimentare-6">Număr ore suplimentare *</label>
            <input id="calculator-ore-suplimentare-hrs" type="number" min="0.5" step="0.5" placeholder="Ex: 8" className="calculator-ore-suplimentare-7" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} aria-required="true" />
          </div>
          <div className="calculator-ore-suplimentare-5">
            <label htmlFor="calculator-ore-suplimentare-bon" className="calculator-ore-suplimentare-6">Spor ore suplimentare (%) *</label>
            <select id="calculator-ore-suplimentare-bon" className="calculator-ore-suplimentare-7" value={bonusPercent} onChange={(e) => setBonusPercent(e.target.value)}>
              <option value="75">75% (Minim legal Codul Muncii)</option>
              <option value="100">100% (Weekend / Sărbători legale)</option>
              <option value="50">50% (Acord colectiv)</option>
            </select>
          </div>
        </div>

        <div className="calculator-ore-suplimentare-8">
          <button type="button" className="calculator-ore-suplimentare-9" onClick={handleCalculate}>
            Calculează Acum
          </button>
          <button type="button" className="calculator-ore-suplimentare-10" onClick={handleReset}>
            Resetează Câmpurile
          </button>
        </div>

        {error && (
          <div className="calculator-ore-suplimentare-11" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className="calculator-ore-suplimentare-12" role="region" aria-live="polite">
            <h2 className="calculator-ore-suplimentare-13">Rezultat Calculator Ore Suplimentare</h2>
            <div className="calculator-ore-suplimentare-14">
              <div className="calculator-ore-suplimentare-15"><span className="calculator-ore-suplimentare-16">Total Plată Ore Extra</span><span className="calculator-ore-suplimentare-17">{result.totalOvertimePay}</span></div>
              <div className="calculator-ore-suplimentare-15"><span className="calculator-ore-suplimentare-16">Valoare Spor Acordat</span><span className="calculator-ore-suplimentare-17">{result.bonusPay}</span></div>
              <div className="calculator-ore-suplimentare-15"><span className="calculator-ore-suplimentare-16">Tarif Orar Majorat</span><span className="calculator-ore-suplimentare-17">{result.effectiveHourly}</span></div>
            </div>
          </div>
        )}

      </section>

      <article className="calculator-ore-suplimentare-18">
        <p className="calculator-ore-suplimentare-20">
          Acest <strong>calculator ore suplimentare</strong> este conceput pentru a oferi utilizatorilor din România o soluție rapidă, gratuită și extrem de precisă. Fie că ai nevoie de un <strong>calcul ore suplimentare</strong> pentru activități profesionale sau cauți cel mai bun <strong>plata ore suplimentare</strong> pentru planificarea personală, platforma noastră îți pune la dispoziție funcții avansate de <strong>spor ore suplimentare</strong> și <strong>calculator munca suplimentara</strong> fără niciun cost ascuns.
        </p>
        <p className="calculator-ore-suplimentare-20">
          Algoritmul din spatele acestui instrument verifică automat fiecare câmp introdus și afișează rezultate instantanee direct în browser. Spre deosebire de metodele clasice, utilizarea unui sistem digital elimină complet erorile umane și economisește timp prețios în fiecare zi.
        </p>

        <div className="calculator-ore-suplimentare-21">
          <img
            src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='220' viewBox='0 0 800 220'><rect width='800' height='220' rx='12' fill='%23f8fafc' stroke='%23002B7F' stroke-width='2'/><rect x='0' y='0' width='800' height='12' fill='%23002B7F'/><rect x='0' y='12' width='800' height='6' fill='%23FCD116'/><rect x='0' y='18' width='800' height='6' fill='%23CE1126'/><text x='400' y='105' font-family='sans-serif' font-size='26' font-weight='bold' fill='%23002B7F' text-anchor='middle'>Calculator Ore Suplimentare</text><text x='400' y='145' font-family='sans-serif' font-size='16' fill='%23334155' text-anchor='middle'>Instrument Online Gratuit, Rapid și Precis pentru România</text></svg>"
            alt="Calculator Ore Suplimentare – Calculează Plata și Sporul pentru Orele Extra"
            width={800}
            height={220}
            className="calculator-ore-suplimentare-22"
            loading="lazy"
          />
        </div>

        <h2 className="calculator-ore-suplimentare-19">Cum se utilizează Calculator Ore Suplimentare pas cu pas</h2>
        <p className="calculator-ore-suplimentare-20">
          Pentru a folosi acest <strong>calculator ore suplimentare</strong>, introdu toate valorile necesare în câmpurile marcate cu asterisc din panoul de control de mai sus. Sistemul validează datele în timp real și te avertizează clar dacă lipsește vreo informație esențială înainte de generarea rezultatului.
        </p>
        <p className="calculator-ore-suplimentare-20">
          După completarea corectă a formularului, apasă butonul de calcul pentru a obține defalcarea completă. Poți utiliza acest <strong>calcul ore suplimentare</strong> ori de câte ori ai nevoie, iar butonul de resetare îți permite să reiei procesul de la zero printr-un singur clic.
        </p>

        <h2 className="calculator-ore-suplimentare-19">Funcții avansate și avantaje pentru utilizatori</h2>
        <p className="calculator-ore-suplimentare-20">
          Am integrat cele mai utile funcționalități pentru ca acest <strong>plata ore suplimentare</strong> să depășească așteptările oricărui utilizator. Pe lângă rezultatul principal, primești indicatori suplimentari care te ajută să înțelegi mai bine contextul fiecărui calcul, fie că este vorba despre <strong>spor ore suplimentare</strong> sau <strong>calculator munca suplimentara</strong>.
        </p>
        <p className="calculator-ore-suplimentare-20">
          Toate calculele se execută local pe dispozitivul tău, ceea ce asigură o viteză de încărcare sub o secundă și protecția totală a datelor introduse. Designul curat și contrastul ridicat respectă cele mai stricte standarde de accesibilitate web.
        </p>

        <h2 className="calculator-ore-suplimentare-19">Exemple practice și cazuri de utilizare în România</h2>
        <p className="calculator-ore-suplimentare-20">
          În viața de zi cu zi, un <strong>calculator ore suplimentare</strong> devine indispensabil atât pentru angajați și antreprenori, cât și pentru studenți sau familii. Poți verifica rapid termene contractuale, perioade de concediu, ore lucrate sau planificări importante folosind acest <strong>calcul ore suplimentare</strong>.
        </p>
        <p className="calculator-ore-suplimentare-20">
          De asemenea, specialiștii în resurse umane și contabilitate apelează frecvent la un <strong>spor ore suplimentare</strong> și <strong>calculator munca suplimentara</strong> pentru a valida rapoartele lunare și a evita neconcordanțele administrative.
        </p>

        <h2 className="calculator-ore-suplimentare-19">De ce să alegi acest instrument online gratuit</h2>
        <p className="calculator-ore-suplimentare-20">
          Spre deosebire de aplicațiile complexe care necesită instalare sau abonamente plătite, acest <strong>plata ore suplimentare</strong> funcționează direct din orice browser modern. Ai acces permanent la toate opțiunile de calcul (calculator ore suplimentare, calcul ore suplimentare, plata ore suplimentare, spor ore suplimentare, calculator munca suplimentara) fără reclame intruzive și fără limitări zilnice.
        </p>
        <p className="calculator-ore-suplimentare-20">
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

      <section className="calculator-ore-suplimentare-23" aria-label="Întrebări frecvente">
        <h2 className="calculator-ore-suplimentare-19">Întrebări Frecvente (FAQ) – Calculator Ore Suplimentare</h2>
        {roCalculatorOreSuplimentareFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="calculator-ore-suplimentare-24">
              <h3 className="calculator-ore-suplimentare-25">
                <button
                  type="button"
                  className="calculator-ore-suplimentare-26"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="calculator-ore-suplimentare-27">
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
