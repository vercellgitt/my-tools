"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { roCalculatorOreFaqs } from "./faq";
import "./style.css";

export default function RoCalculatorOreComponent() {

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [breakMins, setBreakMins] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    netHoursText: string;
    decimalHours: string;
    totalMinutes: number;
  }>(null);

  const handleCalculate = () => {
    if (!startTime || !endTime || breakMins === "") {
      setError("Completați Ora de început, Ora de sfârșit și Pauza în minute (introduceți 0 dacă nu există pauză).");
      setResult(null);
      return;
    }
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    const brk = Number(breakMins);
    if (isNaN(brk) || brk < 0) {
      setError("Durata pauzei trebuie să fie un număr pozitiv.");
      setResult(null);
      return;
    }
    let startTotal = sh * 60 + sm;
    let endTotal = eh * 60 + em;
    if (endTotal < startTotal) endTotal += 24 * 60;
    const netMins = endTotal - startTotal - brk;
    if (netMins < 0) {
      setError("Durata pauzei depășește intervalul orar lucrat.");
      setResult(null);
      return;
    }
    setError("");
    const h = Math.floor(netMins / 60);
    const m = netMins % 60;
    setResult({
      netHoursText: `${h} ore și ${m} minute`,
      decimalHours: (netMins / 60).toFixed(2),
      totalMinutes: netMins,
    });
  };

  const handleReset = () => {
    setStartTime("");
    setEndTime("");
    setBreakMins("");
    setError("");
    setResult(null);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="calculator-ore-1">
      <h1 className="calculator-ore-2">Calculator Ore – Calculează Rapid Orele Lucrate și Intervalele Orare</h1>

      <section className="calculator-ore-3" aria-label="Calculator Ore">

        <div className="calculator-ore-4">
          <div className="calculator-ore-5">
            <label htmlFor="calculator-ore-st" className="calculator-ore-6">Ora de început *</label>
            <input id="calculator-ore-st" type="time" className="calculator-ore-7" value={startTime} onChange={(e) => setStartTime(e.target.value)} aria-required="true" />
          </div>
          <div className="calculator-ore-5">
            <label htmlFor="calculator-ore-et" className="calculator-ore-6">Ora de sfârșit *</label>
            <input id="calculator-ore-et" type="time" className="calculator-ore-7" value={endTime} onChange={(e) => setEndTime(e.target.value)} aria-required="true" />
          </div>
          <div className="calculator-ore-5">
            <label htmlFor="calculator-ore-brk" className="calculator-ore-6">Pauză (minute) *</label>
            <input id="calculator-ore-brk" type="number" min="0" placeholder="Ex: 30" className="calculator-ore-7" value={breakMins} onChange={(e) => setBreakMins(e.target.value)} aria-required="true" />
          </div>
        </div>

        <div className="calculator-ore-8">
          <button type="button" className="calculator-ore-9" onClick={handleCalculate}>
            Calculează Acum
          </button>
          <button type="button" className="calculator-ore-10" onClick={handleReset}>
            Resetează Câmpurile
          </button>
        </div>

        {error && (
          <div className="calculator-ore-11" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className="calculator-ore-12" role="region" aria-live="polite">
            <h2 className="calculator-ore-13">Rezultat Calculator Ore Lucrate</h2>
            <div className="calculator-ore-14">
              <div className="calculator-ore-15"><span className="calculator-ore-16">Timp Net Lucrat</span><span className="calculator-ore-17">{result.netHoursText}</span></div>
              <div className="calculator-ore-15"><span className="calculator-ore-16">Ore Zecimale (Pontaj)</span><span className="calculator-ore-17">{result.decimalHours} ore</span></div>
              <div className="calculator-ore-15"><span className="calculator-ore-16">Total Minute Lucrate</span><span className="calculator-ore-17">{result.totalMinutes} min</span></div>
            </div>
          </div>
        )}

      </section>

      <article className="calculator-ore-18">
        <p className="calculator-ore-20">
          Acest <strong>calculator ore</strong> este conceput pentru a oferi utilizatorilor din România o soluție rapidă, gratuită și extrem de precisă. Fie că ai nevoie de un <strong>calcul ore lucrate</strong> pentru activități profesionale sau cauți cel mai bun <strong>calculator interval orar</strong> pentru planificarea personală, platforma noastră îți pune la dispoziție funcții avansate de <strong>calculator pontaj ore</strong> și <strong>numarator ore lucrate</strong> fără niciun cost ascuns.
        </p>
        <p className="calculator-ore-20">
          Algoritmul din spatele acestui instrument verifică automat fiecare câmp introdus și afișează rezultate instantanee direct în browser. Spre deosebire de metodele clasice, utilizarea unui sistem digital elimină complet erorile umane și economisește timp prețios în fiecare zi.
        </p>

        <div className="calculator-ore-21">
          <img
            src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='220' viewBox='0 0 800 220'><rect width='800' height='220' rx='12' fill='%23f8fafc' stroke='%23002B7F' stroke-width='2'/><rect x='0' y='0' width='800' height='12' fill='%23002B7F'/><rect x='0' y='12' width='800' height='6' fill='%23FCD116'/><rect x='0' y='18' width='800' height='6' fill='%23CE1126'/><text x='400' y='105' font-family='sans-serif' font-size='26' font-weight='bold' fill='%23002B7F' text-anchor='middle'>Calculator Ore</text><text x='400' y='145' font-family='sans-serif' font-size='16' fill='%23334155' text-anchor='middle'>Instrument Online Gratuit, Rapid și Precis pentru România</text></svg>"
            alt="Calculator Ore – Calculează Rapid Orele Lucrate și Intervalele Orare"
            width={800}
            height={220}
            className="calculator-ore-22"
            loading="lazy"
          />
        </div>

        <h2 className="calculator-ore-19">Cum se utilizează Calculator Ore pas cu pas</h2>
        <p className="calculator-ore-20">
          Pentru a folosi acest <strong>calculator ore</strong>, introdu toate valorile necesare în câmpurile marcate cu asterisc din panoul de control de mai sus. Sistemul validează datele în timp real și te avertizează clar dacă lipsește vreo informație esențială înainte de generarea rezultatului.
        </p>
        <p className="calculator-ore-20">
          După completarea corectă a formularului, apasă butonul de calcul pentru a obține defalcarea completă. Poți utiliza acest <strong>calcul ore lucrate</strong> ori de câte ori ai nevoie, iar butonul de resetare îți permite să reiei procesul de la zero printr-un singur clic.
        </p>

        <h2 className="calculator-ore-19">Funcții avansate și avantaje pentru utilizatori</h2>
        <p className="calculator-ore-20">
          Am integrat cele mai utile funcționalități pentru ca acest <strong>calculator interval orar</strong> să depășească așteptările oricărui utilizator. Pe lângă rezultatul principal, primești indicatori suplimentari care te ajută să înțelegi mai bine contextul fiecărui calcul, fie că este vorba despre <strong>calculator pontaj ore</strong> sau <strong>numarator ore lucrate</strong>.
        </p>
        <p className="calculator-ore-20">
          Toate calculele se execută local pe dispozitivul tău, ceea ce asigură o viteză de încărcare sub o secundă și protecția totală a datelor introduse. Designul curat și contrastul ridicat respectă cele mai stricte standarde de accesibilitate web.
        </p>

        <h2 className="calculator-ore-19">Exemple practice și cazuri de utilizare în România</h2>
        <p className="calculator-ore-20">
          În viața de zi cu zi, un <strong>calculator ore</strong> devine indispensabil atât pentru angajați și antreprenori, cât și pentru studenți sau familii. Poți verifica rapid termene contractuale, perioade de concediu, ore lucrate sau planificări importante folosind acest <strong>calcul ore lucrate</strong>.
        </p>
        <p className="calculator-ore-20">
          De asemenea, specialiștii în resurse umane și contabilitate apelează frecvent la un <strong>calculator pontaj ore</strong> și <strong>numarator ore lucrate</strong> pentru a valida rapoartele lunare și a evita neconcordanțele administrative.
        </p>

        <h2 className="calculator-ore-19">De ce să alegi acest instrument online gratuit</h2>
        <p className="calculator-ore-20">
          Spre deosebire de aplicațiile complexe care necesită instalare sau abonamente plătite, acest <strong>calculator interval orar</strong> funcționează direct din orice browser modern. Ai acces permanent la toate opțiunile de calcul (calculator ore, calcul ore lucrate, calculator interval orar, calculator pontaj ore, numarator ore lucrate) fără reclame intruzive și fără limitări zilnice.
        </p>
        <p className="calculator-ore-20">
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

      <section className="calculator-ore-23" aria-label="Întrebări frecvente">
        <h2 className="calculator-ore-19">Întrebări Frecvente (FAQ) – Calculator Ore</h2>
        {roCalculatorOreFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="calculator-ore-24">
              <h3 className="calculator-ore-25">
                <button
                  type="button"
                  className="calculator-ore-26"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="calculator-ore-27">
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
