"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { lonnberegnerFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: string;
}

const fmt = (n: number) =>
  new Intl.NumberFormat("da-DK", {
    style: "currency",
    currency: "DKK",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);

export default function LonnberegnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ baseSalary: "", payPeriod: "", hoursPerWeek: "", workDays: "", pension: "", bonus: "", supplement: "", taxRate: "", holidayPay: "", freeChoice: "" });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const allComplete = useMemo(
    () => Object.values(values).every((v) => v.trim().length > 0),
    [values]
  );

  const results = useMemo<ResultItem[]>(() => {
    if (!allComplete) return [];
    let results: ResultItem[] = [];

    const base = parseFloat(values.baseSalary) || 0;
    const hours = parseFloat(values.hoursPerWeek) || 37;
    const days = parseFloat(values.workDays) || 20;
    const pensionPct = parseFloat(values.pension) || 0;
    const bonus = parseFloat(values.bonus) || 0;
    const supp = parseFloat(values.supplement) || 0;
    const taxPct = parseFloat(values.taxRate) || 37;
    const holPct = parseFloat(values.holidayPay) || 12.5;
    const freePct = parseFloat(values.freeChoice) || 0;
    const monthlyGross = base + bonus + supp + (base * freePct) / 100;
    const annualGross = monthlyGross * 12;
    const hourly = monthlyGross / (hours * 4.333);
    const daily = monthlyGross / Math.max(1, days);
    const weekly = hourly * hours;
    const biweekly = weekly * 2;
    const pensionAmt = (base * pensionPct) / 100;
    const netMonthly = monthlyGross * (1 - taxPct / 100);
    const packageTotal = annualGross + (base * 12 * (holPct / 100)) + (pensionAmt * 12);
    results = [
      { label: "Timeløn", value: fmt(hourly) },
      { label: "Dagløn", value: fmt(daily) },
      { label: "Ugeløn", value: fmt(weekly) },
      { label: "14-dages løn", value: fmt(biweekly) },
      { label: "Månedsløn", value: fmt(monthlyGross) },
      { label: "Årsløn", value: fmt(annualGross) },
      { label: "Nettoløn", value: fmt(netMonthly) },
      { label: "Samlet lønpakke", value: fmt(packageTotal) }
    ];
        
    return results;
  }, [allComplete, values]);

  const sanitizedLinks = useMemo(
    () =>
      DOMPurify.sanitize(`
        <a href="/da/nettolonn-beregner">Nettolonn beregner</a>
        <a href="/da/timelonn-beregner">Timelonn beregner</a>
        <a href="/da/feriepenge-beregner">Feriepenge beregner</a>
        <a href="/da/ida-lonnberegner">Ida lonnberegner</a>
        <a href="/da/lederne-lonnberegner">Lederne lonnberegner</a>
        <a href="/da/jobindex-lonnberegner">Jobindex lonnberegner</a>
        <a href="/da/djof-lonnberegner">Djof lonnberegner</a>
        <a href="/da/dm-lonnberegner">Dm lonnberegner</a>
        <a href="/da/lonnberegner-sundhedskartellet">Lonnberegner sundhedskartellet</a>
        <a href="/da/datoberegner">Datoberegner</a>
        <a href="/da/tidsberegner">Tidsberegner</a>
        <a href="/da/kalorieberegner">Kalorieberegner</a>
        <a href="/da/terminsberegner-uge-for-uge">Terminsberegner uge for uge</a>
      `),
    []
  );

  return (
    <section className="lonberegner-2-wrap" aria-label="Lønberegner">
      <h1 className="lonberegner-2-h1">Lønberegner – Beregn løn og samlet lønpakke</h1>

      <div className="lonberegner-2-grid">
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-baseSalary" className="lonberegner-2-label">Grundløn (DKK)</label>
          <input
            id="lonnberegner-baseSalary"
            type="text"
            value={values.baseSalary}
            onChange={(e) => handleChange("baseSalary", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.baseSalary.trim()}
            aria-describedby="lonnberegner-baseSalary-err"
          />
          {!values.baseSalary.trim() && (
            <span id="lonnberegner-baseSalary-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-payPeriod" className="lonberegner-2-label">Lønperiode (Måned/År)</label>
          <input
            id="lonnberegner-payPeriod"
            type="text"
            value={values.payPeriod}
            onChange={(e) => handleChange("payPeriod", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.payPeriod.trim()}
            aria-describedby="lonnberegner-payPeriod-err"
          />
          {!values.payPeriod.trim() && (
            <span id="lonnberegner-payPeriod-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-hoursPerWeek" className="lonberegner-2-label">Arbejdstimer pr. uge</label>
          <input
            id="lonnberegner-hoursPerWeek"
            type="text"
            value={values.hoursPerWeek}
            onChange={(e) => handleChange("hoursPerWeek", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.hoursPerWeek.trim()}
            aria-describedby="lonnberegner-hoursPerWeek-err"
          />
          {!values.hoursPerWeek.trim() && (
            <span id="lonnberegner-hoursPerWeek-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-workDays" className="lonberegner-2-label">Arbejdsdage pr. måned</label>
          <input
            id="lonnberegner-workDays"
            type="text"
            value={values.workDays}
            onChange={(e) => handleChange("workDays", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.workDays.trim()}
            aria-describedby="lonnberegner-workDays-err"
          />
          {!values.workDays.trim() && (
            <span id="lonnberegner-workDays-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-pension" className="lonberegner-2-label">Pension (%)</label>
          <input
            id="lonnberegner-pension"
            type="text"
            value={values.pension}
            onChange={(e) => handleChange("pension", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.pension.trim()}
            aria-describedby="lonnberegner-pension-err"
          />
          {!values.pension.trim() && (
            <span id="lonnberegner-pension-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-bonus" className="lonberegner-2-label">Bonus (DKK)</label>
          <input
            id="lonnberegner-bonus"
            type="text"
            value={values.bonus}
            onChange={(e) => handleChange("bonus", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.bonus.trim()}
            aria-describedby="lonnberegner-bonus-err"
          />
          {!values.bonus.trim() && (
            <span id="lonnberegner-bonus-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-supplement" className="lonberegner-2-label">Tillæg (DKK)</label>
          <input
            id="lonnberegner-supplement"
            type="text"
            value={values.supplement}
            onChange={(e) => handleChange("supplement", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.supplement.trim()}
            aria-describedby="lonnberegner-supplement-err"
          />
          {!values.supplement.trim() && (
            <span id="lonnberegner-supplement-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-taxRate" className="lonberegner-2-label">Skatteprocent (%)</label>
          <input
            id="lonnberegner-taxRate"
            type="text"
            value={values.taxRate}
            onChange={(e) => handleChange("taxRate", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.taxRate.trim()}
            aria-describedby="lonnberegner-taxRate-err"
          />
          {!values.taxRate.trim() && (
            <span id="lonnberegner-taxRate-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-holidayPay" className="lonberegner-2-label">Feriepenge (%)</label>
          <input
            id="lonnberegner-holidayPay"
            type="text"
            value={values.holidayPay}
            onChange={(e) => handleChange("holidayPay", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.holidayPay.trim()}
            aria-describedby="lonnberegner-holidayPay-err"
          />
          {!values.holidayPay.trim() && (
            <span id="lonnberegner-holidayPay-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="lonberegner-2-field">
          <label htmlFor="lonnberegner-freeChoice" className="lonberegner-2-label">Fritvalgskonto (%)</label>
          <input
            id="lonnberegner-freeChoice"
            type="text"
            value={values.freeChoice}
            onChange={(e) => handleChange("freeChoice", e.target.value)}
            className="lonberegner-2-input"
            aria-invalid={!values.freeChoice.trim()}
            aria-describedby="lonnberegner-freeChoice-err"
          />
          {!values.freeChoice.trim() && (
            <span id="lonnberegner-freeChoice-err" role="alert" className="lonberegner-2-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="lonberegner-2-results" aria-live="polite">
          <div className="lonberegner-2-results-grid">
            {results.map((item) => (
              <div key={item.label} className="lonberegner-2-result-item">
                <div className="lonberegner-2-result-label">{item.label}</div>
                <div className="lonberegner-2-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="lonberegner-2-article">
        <p>
          Dette værktøj fokuserer på lønberegner, beregn løn, beregn din løn, beregning af løn, lønberegner gratis og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: lønberegner, beregn løn, beregn din løn, beregning af løn, lønberegner gratis, beregn min løn, udregning af løn, beregne løn, beregning løn, beregnløn.
        </p>

        <h2>Sådan fungerer lønberegner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om lønberegner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="lonberegner-2-faq">
        {lonnberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="lonberegner-2-faq-item">
              <h3>
                <button
                  type="button"
                  className="lonberegner-2-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="lonberegner-2-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
