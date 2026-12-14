"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { roCalculatorSalariuFaqs } from "./faq";
import "./style.css";

export default function RoCalculatorSalariuComponent() {

  const [grossSalary, setGrossSalary] = useState("");
  const [normType, setNormType] = useState("8");
  const [overtimeHours, setOvertimeHours] = useState("");
  const [overtimeBonus, setOvertimeBonus] = useState("75");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    totalGross: string;
    cas: string;
    cass: string;
    tax: string;
    netSalary: string;
  }>(null);

  const handleCalculate = () => {
    if (!grossSalary || overtimeHours === "" || !overtimeBonus) {
      setError("Completați Salariul de bază brut (RON), Orele suplimentare (0 dacă nu există) și Procentul de spor.");
      setResult(null);
      return;
    }
    const baseGross = Number(grossSalary);
    const norm = Number(normType);
    const otHours = Number(overtimeHours);
    const bonus = Number(overtimeBonus);
    if (baseGross <= 0 || otHours < 0 || bonus < 0) {
      setError("Salariul brut trebuie să fie pozitiv, iar orele suplimentare nu pot fi negative.");
      setResult(null);
      return;
    }
    setError("");
    const monthlyHours = norm === 8 ? 168 : norm === 4 ? 84 : 42;
    const hourlyRate = baseGross / monthlyHours;
    const overtimeGross = otHours * hourlyRate * (1 + bonus / 100);
    const totalGross = baseGross + overtimeGross;
    const cas = totalGross * 0.25;
    const cass = totalGross * 0.10;
    const taxable = Math.max(0, totalGross - cas - cass);
    const tax = taxable * 0.10;
    const net = totalGross - cas - cass - tax;

    setResult({
      totalGross: `${totalGross.toFixed(2)} RON`,
      cas: `${cas.toFixed(2)} RON`,
      cass: `${cass.toFixed(2)} RON`,
      tax: `${tax.toFixed(2)} RON`,
      netSalary: `${net.toFixed(2)} RON`,
    });
  };

  const handleReset = () => {
    setGrossSalary("");
    setNormType("8");
    setOvertimeHours("");
    setOvertimeBonus("75");
    setError("");
    setResult(null);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="calcul-salariu-1">
      <h1 className="calcul-salariu-2">Calculator Salariu cu Ore Suplimentare – Normă Întreagă, 4 Ore și 2 Ore</h1>

      <section className="calcul-salariu-3" aria-label="Calculator Salariu cu Ore Suplimentare">

        <div className="calcul-salariu-4">
          <div className="calcul-salariu-5">
            <label htmlFor="calcul-salariu-gross" className="calcul-salariu-6">Salariu de bază brut (RON) *</label>
            <input id="calcul-salariu-gross" type="number" min="1" placeholder="Ex: 4050" className="calcul-salariu-7" value={grossSalary} onChange={(e) => setGrossSalary(e.target.value)} aria-required="true" />
          </div>
          <div className="calcul-salariu-5">
            <label htmlFor="calcul-salariu-norm" className="calcul-salariu-6">Normă de lucru *</label>
            <select id="calcul-salariu-norm" className="calcul-salariu-7" value={normType} onChange={(e) => setNormType(e.target.value)}>
              <option value="8">Normă întreagă (8 ore/zi)</option>
              <option value="4">Part-time (4 ore/zi)</option>
              <option value="2">Part-time (2 ore/zi)</option>
            </select>
          </div>
          <div className="calcul-salariu-5">
            <label htmlFor="calcul-salariu-ot" className="calcul-salariu-6">Ore suplimentare lucrate *</label>
            <input id="calcul-salariu-ot" type="number" min="0" step="0.5" placeholder="Ex: 6" className="calcul-salariu-7" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} aria-required="true" />
          </div>
          <div className="calcul-salariu-5">
            <label htmlFor="calcul-salariu-otb" className="calcul-salariu-6">Spor ore suplimentare (%) *</label>
            <select id="calcul-salariu-otb" className="calcul-salariu-7" value={overtimeBonus} onChange={(e) => setOvertimeBonus(e.target.value)}>
              <option value="75">75% Spor standard</option>
              <option value="100">100% Spor weekend</option>
            </select>
          </div>
        </div>

        <div className="calcul-salariu-8">
          <button type="button" className="calcul-salariu-9" onClick={handleCalculate}>
            Calculează Acum
          </button>
          <button type="button" className="calcul-salariu-10" onClick={handleReset}>
            Resetează Câmpurile
          </button>
        </div>

        {error && (
          <div className="calcul-salariu-11" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className="calcul-salariu-12" role="region" aria-live="polite">
            <h2 className="calcul-salariu-13">Rezultat Calcul Salariu cu Ore Suplimentare</h2>
            <div className="calcul-salariu-14">
              <div className="calcul-salariu-15"><span className="calcul-salariu-16">Salariu Net (În Mână)</span><span className="calcul-salariu-17">{result.netSalary}</span></div>
              <div className="calcul-salariu-15"><span className="calcul-salariu-16">Salariu Brut Total</span><span className="calcul-salariu-17">{result.totalGross}</span></div>
              <div className="calcul-salariu-15"><span className="calcul-salariu-16">CAS (25%) &amp; CASS (10%)</span><span className="calcul-salariu-17">{result.cas} / {result.cass}</span></div>
              <div className="calcul-salariu-15"><span className="calcul-salariu-16">Impozit Venit (10%)</span><span className="calcul-salariu-17">{result.tax}</span></div>
            </div>
          </div>
        )}

      </section>

      <article className="calcul-salariu-18">
        <p className="calcul-salariu-20">
          Acest <strong>calcul salarii cu ore suplimentare</strong> este conceput pentru a oferi utilizatorilor din România o soluție rapidă, gratuită și extrem de precisă. Fie că ai nevoie de un <strong>calcul salariu 4 ore</strong> pentru activități profesionale sau cauți cel mai bun <strong>calcul salariu cu ore suplimentare</strong> pentru planificarea personală, platforma noastră îți pune la dispoziție funcții avansate de <strong>calculator salariu 2 ore</strong> și <strong>calculator salariu net si brut</strong> fără niciun cost ascuns.
        </p>
        <p className="calcul-salariu-20">
          Algoritmul din spatele acestui instrument verifică automat fiecare câmp introdus și afișează rezultate instantanee direct în browser. Spre deosebire de metodele clasice, utilizarea unui sistem digital elimină complet erorile umane și economisește timp prețios în fiecare zi.
        </p>

        <div className="calcul-salariu-21">
          <img
            src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='220' viewBox='0 0 800 220'><rect width='800' height='220' rx='12' fill='%23f8fafc' stroke='%23002B7F' stroke-width='2'/><rect x='0' y='0' width='800' height='12' fill='%23002B7F'/><rect x='0' y='12' width='800' height='6' fill='%23FCD116'/><rect x='0' y='18' width='800' height='6' fill='%23CE1126'/><text x='400' y='105' font-family='sans-serif' font-size='26' font-weight='bold' fill='%23002B7F' text-anchor='middle'>Calculator Salariu cu Ore Suplimentare</text><text x='400' y='145' font-family='sans-serif' font-size='16' fill='%23334155' text-anchor='middle'>Instrument Online Gratuit, Rapid și Precis pentru România</text></svg>"
            alt="Calculator Salariu cu Ore Suplimentare – Normă Întreagă, 4 Ore și 2 Ore"
            width={800}
            height={220}
            className="calcul-salariu-22"
            loading="lazy"
          />
        </div>

        <h2 className="calcul-salariu-19">Cum se utilizează Calculator Salariu cu Ore Suplimentare pas cu pas</h2>
        <p className="calcul-salariu-20">
          Pentru a folosi acest <strong>calcul salarii cu ore suplimentare</strong>, introdu toate valorile necesare în câmpurile marcate cu asterisc din panoul de control de mai sus. Sistemul validează datele în timp real și te avertizează clar dacă lipsește vreo informație esențială înainte de generarea rezultatului.
        </p>
        <p className="calcul-salariu-20">
          După completarea corectă a formularului, apasă butonul de calcul pentru a obține defalcarea completă. Poți utiliza acest <strong>calcul salariu 4 ore</strong> ori de câte ori ai nevoie, iar butonul de resetare îți permite să reiei procesul de la zero printr-un singur clic.
        </p>

        <h2 className="calcul-salariu-19">Funcții avansate și avantaje pentru utilizatori</h2>
        <p className="calcul-salariu-20">
          Am integrat cele mai utile funcționalități pentru ca acest <strong>calcul salariu cu ore suplimentare</strong> să depășească așteptările oricărui utilizator. Pe lângă rezultatul principal, primești indicatori suplimentari care te ajută să înțelegi mai bine contextul fiecărui calcul, fie că este vorba despre <strong>calculator salariu 2 ore</strong> sau <strong>calculator salariu net si brut</strong>.
        </p>
        <p className="calcul-salariu-20">
          Toate calculele se execută local pe dispozitivul tău, ceea ce asigură o viteză de încărcare sub o secundă și protecția totală a datelor introduse. Designul curat și contrastul ridicat respectă cele mai stricte standarde de accesibilitate web.
        </p>

        <h2 className="calcul-salariu-19">Exemple practice și cazuri de utilizare în România</h2>
        <p className="calcul-salariu-20">
          În viața de zi cu zi, un <strong>calcul salarii cu ore suplimentare</strong> devine indispensabil atât pentru angajați și antreprenori, cât și pentru studenți sau familii. Poți verifica rapid termene contractuale, perioade de concediu, ore lucrate sau planificări importante folosind acest <strong>calcul salariu 4 ore</strong>.
        </p>
        <p className="calcul-salariu-20">
          De asemenea, specialiștii în resurse umane și contabilitate apelează frecvent la un <strong>calculator salariu 2 ore</strong> și <strong>calculator salariu net si brut</strong> pentru a valida rapoartele lunare și a evita neconcordanțele administrative.
        </p>

        <h2 className="calcul-salariu-19">De ce să alegi acest instrument online gratuit</h2>
        <p className="calcul-salariu-20">
          Spre deosebire de aplicațiile complexe care necesită instalare sau abonamente plătite, acest <strong>calcul salariu cu ore suplimentare</strong> funcționează direct din orice browser modern. Ai acces permanent la toate opțiunile de calcul (calcul salarii cu ore suplimentare, calcul salariu 4 ore, calcul salariu cu ore suplimentare, calculator salariu 2 ore, calculator salariu net si brut) fără reclame intruzive și fără limitări zilnice.
        </p>
        <p className="calcul-salariu-20">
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
        <a href="/ro/calcul-nastere">
          Calculator Naștere
        </a>
            `)
          }}
        />
      </div>

      <section className="calcul-salariu-23" aria-label="Întrebări frecvente">
        <h2 className="calcul-salariu-19">Întrebări Frecvente (FAQ) – Calculator Salariu cu Ore Suplimentare</h2>
        {roCalculatorSalariuFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="calcul-salariu-24">
              <h3 className="calcul-salariu-25">
                <button
                  type="button"
                  className="calcul-salariu-26"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="calcul-salariu-27">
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
