"use client";

import React, { useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { roCalculatorTimpFaqs } from "./faq";
import "./style.css";

export default function RoCalculatorTimpComponent() {

  const [op, setOp] = useState<"add" | "sub">("add");
  const [h1, setH1] = useState("");
  const [m1, setM1] = useState("");
  const [s1, setS1] = useState("");
  const [h2, setH2] = useState("");
  const [m2, setM2] = useState("");
  const [s2, setS2] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    formatted: string;
    totalMinutes: string;
    totalSeconds: number;
    decimalHours: string;
  }>(null);

  const handleCalculate = () => {
    if (h1 === "" || m1 === "" || s1 === "" || h2 === "" || m2 === "" || s2 === "") {
      setError("Toate câmpurile de timp (Ore, Minute și Secunde pentru ambele intervale) sunt obligatorii. Introduceți 0 dacă o valoare lipsește.");
      setResult(null);
      return;
    }
    const sec1 = Number(h1) * 3600 + Number(m1) * 60 + Number(s1);
    const sec2 = Number(h2) * 3600 + Number(m2) * 60 + Number(s2);
    if (isNaN(sec1) || isNaN(sec2) || sec1 < 0 || sec2 < 0) {
      setError("Introduceți doar valori numerice pozitive valide pentru timp.");
      setResult(null);
      return;
    }
    setError("");
    const diff = op === "add" ? sec1 + sec2 : Math.abs(sec1 - sec2);
    const resH = Math.floor(diff / 3600);
    const resM = Math.floor((diff % 3600) / 60);
    const resS = diff % 60;
    setResult({
      formatted: `${resH} ore, ${resM} minute, ${resS} secunde`,
      totalMinutes: (diff / 60).toFixed(2),
      totalSeconds: diff,
      decimalHours: (diff / 3600).toFixed(4),
    });
  };

  const handleReset = () => {
    setH1(""); setM1(""); setS1("");
    setH2(""); setM2(""); setS2("");
    setError("");
    setResult(null);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <main className="calculator-timp-1">
      <h1 className="calculator-timp-2">Calculator de Timp – Adună și Scade Zile, Ore, Minute și Secunde</h1>

      <section className="calculator-timp-3" aria-label="Calculator de Timp">

        <div className="calculator-timp-4">
          <div className="calculator-timp-5">
            <label htmlFor="calculator-timp-op" className="calculator-timp-6">Operațiune *</label>
            <select id="calculator-timp-op" className="calculator-timp-7" value={op} onChange={(e) => setOp(e.target.value as "add" | "sub")}>
              <option value="add">Adunare timp (+)</option>
              <option value="sub">Scădere timp (-)</option>
            </select>
          </div>
          <div className="calculator-timp-5">
            <label htmlFor="calculator-timp-h1" className="calculator-timp-6">Interval 1: Ore *</label>
            <input id="calculator-timp-h1" type="number" min="0" placeholder="Ex: 4" className="calculator-timp-7" value={h1} onChange={(e) => setH1(e.target.value)} />
          </div>
          <div className="calculator-timp-5">
            <label htmlFor="calculator-timp-m1" className="calculator-timp-6">Interval 1: Minute *</label>
            <input id="calculator-timp-m1" type="number" min="0" max="59" placeholder="Ex: 30" className="calculator-timp-7" value={m1} onChange={(e) => setM1(e.target.value)} />
          </div>
          <div className="calculator-timp-5">
            <label htmlFor="calculator-timp-s1" className="calculator-timp-6">Interval 1: Secunde *</label>
            <input id="calculator-timp-s1" type="number" min="0" max="59" placeholder="Ex: 0" className="calculator-timp-7" value={s1} onChange={(e) => setS1(e.target.value)} />
          </div>
          <div className="calculator-timp-5">
            <label htmlFor="calculator-timp-h2" className="calculator-timp-6">Interval 2: Ore *</label>
            <input id="calculator-timp-h2" type="number" min="0" placeholder="Ex: 2" className="calculator-timp-7" value={h2} onChange={(e) => setH2(e.target.value)} />
          </div>
          <div className="calculator-timp-5">
            <label htmlFor="calculator-timp-m2" className="calculator-timp-6">Interval 2: Minute *</label>
            <input id="calculator-timp-m2" type="number" min="0" max="59" placeholder="Ex: 45" className="calculator-timp-7" value={m2} onChange={(e) => setM2(e.target.value)} />
          </div>
          <div className="calculator-timp-5">
            <label htmlFor="calculator-timp-s2" className="calculator-timp-6">Interval 2: Secunde *</label>
            <input id="calculator-timp-s2" type="number" min="0" max="59" placeholder="Ex: 15" className="calculator-timp-7" value={s2} onChange={(e) => setS2(e.target.value)} />
          </div>
        </div>

        <div className="calculator-timp-8">
          <button type="button" className="calculator-timp-9" onClick={handleCalculate}>
            Calculează Acum
          </button>
          <button type="button" className="calculator-timp-10" onClick={handleReset}>
            Resetează Câmpurile
          </button>
        </div>

        {error && (
          <div className="calculator-timp-11" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className="calculator-timp-12" role="region" aria-live="polite">
            <h2 className="calculator-timp-13">Rezultat Calculator de Timp</h2>
            <div className="calculator-timp-14">
              <div className="calculator-timp-15"><span className="calculator-timp-16">Timp Total Calculat</span><span className="calculator-timp-17">{result.formatted}</span></div>
              <div className="calculator-timp-15"><span className="calculator-timp-16">Ore Zecimale</span><span className="calculator-timp-17">{result.decimalHours} ore</span></div>
              <div className="calculator-timp-15"><span className="calculator-timp-16">Total Minute</span><span className="calculator-timp-17">{result.totalMinutes} min</span></div>
            </div>
          </div>
        )}

      </section>

      <article className="calculator-timp-18">
        <p className="calculator-timp-20">
          Acest <strong>calculator timp</strong> este conceput pentru a oferi utilizatorilor din România o soluție rapidă, gratuită și extrem de precisă. Fie că ai nevoie de un <strong>calculator de timp</strong> pentru activități profesionale sau cauți cel mai bun <strong>calculator timpi</strong> pentru planificarea personală, platforma noastră îți pune la dispoziție funcții avansate de <strong>adunare si scadere timp</strong> și <strong>calcul durata timp</strong> fără niciun cost ascuns.
        </p>
        <p className="calculator-timp-20">
          Algoritmul din spatele acestui instrument verifică automat fiecare câmp introdus și afișează rezultate instantanee direct în browser. Spre deosebire de metodele clasice, utilizarea unui sistem digital elimină complet erorile umane și economisește timp prețios în fiecare zi.
        </p>

        <div className="calculator-timp-21">
          <img
            src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='220' viewBox='0 0 800 220'><rect width='800' height='220' rx='12' fill='%23f8fafc' stroke='%23002B7F' stroke-width='2'/><rect x='0' y='0' width='800' height='12' fill='%23002B7F'/><rect x='0' y='12' width='800' height='6' fill='%23FCD116'/><rect x='0' y='18' width='800' height='6' fill='%23CE1126'/><text x='400' y='105' font-family='sans-serif' font-size='26' font-weight='bold' fill='%23002B7F' text-anchor='middle'>Calculator de Timp</text><text x='400' y='145' font-family='sans-serif' font-size='16' fill='%23334155' text-anchor='middle'>Instrument Online Gratuit, Rapid și Precis pentru România</text></svg>"
            alt="Calculator de Timp – Adună și Scade Zile, Ore, Minute și Secunde"
            width={800}
            height={220}
            className="calculator-timp-22"
            loading="lazy"
          />
        </div>

        <h2 className="calculator-timp-19">Cum se utilizează Calculator de Timp pas cu pas</h2>
        <p className="calculator-timp-20">
          Pentru a folosi acest <strong>calculator timp</strong>, introdu toate valorile necesare în câmpurile marcate cu asterisc din panoul de control de mai sus. Sistemul validează datele în timp real și te avertizează clar dacă lipsește vreo informație esențială înainte de generarea rezultatului.
        </p>
        <p className="calculator-timp-20">
          După completarea corectă a formularului, apasă butonul de calcul pentru a obține defalcarea completă. Poți utiliza acest <strong>calculator de timp</strong> ori de câte ori ai nevoie, iar butonul de resetare îți permite să reiei procesul de la zero printr-un singur clic.
        </p>

        <h2 className="calculator-timp-19">Funcții avansate și avantaje pentru utilizatori</h2>
        <p className="calculator-timp-20">
          Am integrat cele mai utile funcționalități pentru ca acest <strong>calculator timpi</strong> să depășească așteptările oricărui utilizator. Pe lângă rezultatul principal, primești indicatori suplimentari care te ajută să înțelegi mai bine contextul fiecărui calcul, fie că este vorba despre <strong>adunare si scadere timp</strong> sau <strong>calcul durata timp</strong>.
        </p>
        <p className="calculator-timp-20">
          Toate calculele se execută local pe dispozitivul tău, ceea ce asigură o viteză de încărcare sub o secundă și protecția totală a datelor introduse. Designul curat și contrastul ridicat respectă cele mai stricte standarde de accesibilitate web.
        </p>

        <h2 className="calculator-timp-19">Exemple practice și cazuri de utilizare în România</h2>
        <p className="calculator-timp-20">
          În viața de zi cu zi, un <strong>calculator timp</strong> devine indispensabil atât pentru angajați și antreprenori, cât și pentru studenți sau familii. Poți verifica rapid termene contractuale, perioade de concediu, ore lucrate sau planificări importante folosind acest <strong>calculator de timp</strong>.
        </p>
        <p className="calculator-timp-20">
          De asemenea, specialiștii în resurse umane și contabilitate apelează frecvent la un <strong>adunare si scadere timp</strong> și <strong>calcul durata timp</strong> pentru a valida rapoartele lunare și a evita neconcordanțele administrative.
        </p>

        <h2 className="calculator-timp-19">De ce să alegi acest instrument online gratuit</h2>
        <p className="calculator-timp-20">
          Spre deosebire de aplicațiile complexe care necesită instalare sau abonamente plătite, acest <strong>calculator timpi</strong> funcționează direct din orice browser modern. Ai acces permanent la toate opțiunile de calcul (calculator timp, calculator de timp, calculator timpi, adunare si scadere timp, calcul durata timp) fără reclame intruzive și fără limitări zilnice.
        </p>
        <p className="calculator-timp-20">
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

      <section className="calculator-timp-23" aria-label="Întrebări frecvente">
        <h2 className="calculator-timp-19">Întrebări Frecvente (FAQ) – Calculator de Timp</h2>
        {roCalculatorTimpFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={idx} className="calculator-timp-24">
              <h3 className="calculator-timp-25">
                <button
                  type="button"
                  className="calculator-timp-26"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{item.question}</span>
                  <span>{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="calculator-timp-27">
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
