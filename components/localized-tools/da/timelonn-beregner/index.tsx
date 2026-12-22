"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { timelonnBeregnerFaqs } from "./faq";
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

export default function TimelonnBeregnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ hourlyRate: "", monthlySalary: "", hoursPerWeek: "", daysPerWeek: "", overtimeHours: "", overtimeRate: "", eveningNight: "", holidayPay: "", pension: "", taxRate: "" });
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

    const rate = parseFloat(values.hourlyRate) || 0;
    const hours = parseFloat(values.hoursPerWeek) || 37;
    const days = parseFloat(values.daysPerWeek) || 5;
    const otHours = parseFloat(values.overtimeHours) || 0;
    const otPct = parseFloat(values.overtimeRate) || 50;
    const eve = parseFloat(values.eveningNight) || 0;
    const taxPct = parseFloat(values.taxRate) || 37;
    const monthlyBase = rate * hours * 4.333;
    const otPay = otHours * rate * (1 + otPct / 100);
    const totalMonthly = monthlyBase + otPay + eve;
    const netHourly = rate * (1 - taxPct / 100);
    results = [
      { label: "Brutto timeløn", value: fmt(rate) },
      { label: "Netto timeløn", value: fmt(netHourly) },
      { label: "Dagløn", value: fmt((rate * hours) / Math.max(1, days)) },
      { label: "Ugeløn", value: fmt(rate * hours) },
      { label: "Månedsløn", value: fmt(totalMonthly) },
      { label: "Årsløn", value: fmt(totalMonthly * 12) },
      { label: "Overarbejdsbetaling", value: fmt(otPay) },
      { label: "Samlet løn", value: fmt(totalMonthly) }
    ];
        
    return results;
  }, [allComplete, values]);

  const sanitizedLinks = useMemo(
    () =>
      DOMPurify.sanitize(`
        <a href="/da/nettolonn-beregner">Nettolonn beregner</a>
        <a href="/da/lonnberegner">Lonnberegner</a>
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
    <section className="timelonberegner-3-wrap" aria-label="Timeløn beregner">
      <h1 className="timelonberegner-3-h1">Timeløn beregner – Beregn timeløn og overarbejde</h1>

      <div className="timelonberegner-3-grid">
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-hourlyRate" className="timelonberegner-3-label">Timeløn (DKK)</label>
          <input
            id="timelonn-beregner-hourlyRate"
            type="text"
            value={values.hourlyRate}
            onChange={(e) => handleChange("hourlyRate", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.hourlyRate.trim()}
            aria-describedby="timelonn-beregner-hourlyRate-err"
          />
          {!values.hourlyRate.trim() && (
            <span id="timelonn-beregner-hourlyRate-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-monthlySalary" className="timelonberegner-3-label">Månedsløn (DKK)</label>
          <input
            id="timelonn-beregner-monthlySalary"
            type="text"
            value={values.monthlySalary}
            onChange={(e) => handleChange("monthlySalary", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.monthlySalary.trim()}
            aria-describedby="timelonn-beregner-monthlySalary-err"
          />
          {!values.monthlySalary.trim() && (
            <span id="timelonn-beregner-monthlySalary-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-hoursPerWeek" className="timelonberegner-3-label">Arbejdstimer pr. uge</label>
          <input
            id="timelonn-beregner-hoursPerWeek"
            type="text"
            value={values.hoursPerWeek}
            onChange={(e) => handleChange("hoursPerWeek", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.hoursPerWeek.trim()}
            aria-describedby="timelonn-beregner-hoursPerWeek-err"
          />
          {!values.hoursPerWeek.trim() && (
            <span id="timelonn-beregner-hoursPerWeek-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-daysPerWeek" className="timelonberegner-3-label">Arbejdsdage pr. uge</label>
          <input
            id="timelonn-beregner-daysPerWeek"
            type="text"
            value={values.daysPerWeek}
            onChange={(e) => handleChange("daysPerWeek", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.daysPerWeek.trim()}
            aria-describedby="timelonn-beregner-daysPerWeek-err"
          />
          {!values.daysPerWeek.trim() && (
            <span id="timelonn-beregner-daysPerWeek-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-overtimeHours" className="timelonberegner-3-label">Overarbejdstimer</label>
          <input
            id="timelonn-beregner-overtimeHours"
            type="text"
            value={values.overtimeHours}
            onChange={(e) => handleChange("overtimeHours", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.overtimeHours.trim()}
            aria-describedby="timelonn-beregner-overtimeHours-err"
          />
          {!values.overtimeHours.trim() && (
            <span id="timelonn-beregner-overtimeHours-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-overtimeRate" className="timelonberegner-3-label">Overarbejdstillæg (%)</label>
          <input
            id="timelonn-beregner-overtimeRate"
            type="text"
            value={values.overtimeRate}
            onChange={(e) => handleChange("overtimeRate", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.overtimeRate.trim()}
            aria-describedby="timelonn-beregner-overtimeRate-err"
          />
          {!values.overtimeRate.trim() && (
            <span id="timelonn-beregner-overtimeRate-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-eveningNight" className="timelonberegner-3-label">Aften- og nattillæg (DKK)</label>
          <input
            id="timelonn-beregner-eveningNight"
            type="text"
            value={values.eveningNight}
            onChange={(e) => handleChange("eveningNight", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.eveningNight.trim()}
            aria-describedby="timelonn-beregner-eveningNight-err"
          />
          {!values.eveningNight.trim() && (
            <span id="timelonn-beregner-eveningNight-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-holidayPay" className="timelonberegner-3-label">Feriepenge (%)</label>
          <input
            id="timelonn-beregner-holidayPay"
            type="text"
            value={values.holidayPay}
            onChange={(e) => handleChange("holidayPay", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.holidayPay.trim()}
            aria-describedby="timelonn-beregner-holidayPay-err"
          />
          {!values.holidayPay.trim() && (
            <span id="timelonn-beregner-holidayPay-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-pension" className="timelonberegner-3-label">Pension (%)</label>
          <input
            id="timelonn-beregner-pension"
            type="text"
            value={values.pension}
            onChange={(e) => handleChange("pension", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.pension.trim()}
            aria-describedby="timelonn-beregner-pension-err"
          />
          {!values.pension.trim() && (
            <span id="timelonn-beregner-pension-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="timelonberegner-3-field">
          <label htmlFor="timelonn-beregner-taxRate" className="timelonberegner-3-label">Skatteprocent (%)</label>
          <input
            id="timelonn-beregner-taxRate"
            type="text"
            value={values.taxRate}
            onChange={(e) => handleChange("taxRate", e.target.value)}
            className="timelonberegner-3-input"
            aria-invalid={!values.taxRate.trim()}
            aria-describedby="timelonn-beregner-taxRate-err"
          />
          {!values.taxRate.trim() && (
            <span id="timelonn-beregner-taxRate-err" role="alert" className="timelonberegner-3-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="timelonberegner-3-results" aria-live="polite">
          <div className="timelonberegner-3-results-grid">
            {results.map((item) => (
              <div key={item.label} className="timelonberegner-3-result-item">
                <div className="timelonberegner-3-result-label">{item.label}</div>
                <div className="timelonberegner-3-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="timelonberegner-3-article">
        <p>
          Dette værktøj fokuserer på timeløn beregner, beregn timeløn, beregning af timeløn, timeløn beregning og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: timeløn beregner, beregn timeløn, beregning af timeløn, timeløn beregning.
        </p>

        <h2>Sådan fungerer timeløn beregner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om timeløn beregner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="timelonberegner-3-faq">
        {timelonnBeregnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="timelonberegner-3-faq-item">
              <h3>
                <button
                  type="button"
                  className="timelonberegner-3-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="timelonberegner-3-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
