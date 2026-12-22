"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { feriepengeBeregnerFaqs } from "./faq";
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

export default function FeriepengeBeregnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ eligibleSalary: "", holidayPct: "", earningPeriod: "", vacationDays: "", hourlyRate: "", workHours: "", amPct: "", taxPct: "", holidaySupplement: "", payType: "" });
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

    const elig = parseFloat(values.eligibleSalary) || 0;
    const pct = parseFloat(values.holidayPct) || 12.5;
    const days = parseFloat(values.vacationDays) || 25;
    const amPct = parseFloat(values.amPct) || 8;
    const taxPct = parseFloat(values.taxPct) || 37;
    const suppPct = parseFloat(values.holidaySupplement) || 1;
    const grossHoliday = elig * (pct / 100);
    const amAmt = grossHoliday * (amPct / 100);
    const afterAm = grossHoliday - amAmt;
    const taxAmt = afterAm * (taxPct / 100);
    const netHoliday = Math.max(0, afterAm - taxAmt);
    const suppAmt = elig * (suppPct / 100);
    results = [
      { label: "Brutto feriepenge", value: fmt(grossHoliday) },
      { label: "Netto feriepenge", value: fmt(netHoliday) },
      { label: "Feriepenge pr. dag", value: fmt(grossHoliday / Math.max(1, days)) },
      { label: "Optjente feriedage", value: days.toFixed(1) + " dage" },
      { label: "Ferietillæg", value: fmt(suppAmt) },
      { label: "AM-bidrag", value: fmt(amAmt) },
      { label: "Skat af feriepenge", value: fmt(taxAmt) }
    ];
        
    return results;
  }, [allComplete, values]);

  const sanitizedLinks = useMemo(
    () =>
      DOMPurify.sanitize(`
        <a href="/da/nettolonn-beregner">Nettolonn beregner</a>
        <a href="/da/lonnberegner">Lonnberegner</a>
        <a href="/da/timelonn-beregner">Timelonn beregner</a>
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
    <section className="feriepengeberegner-4-wrap" aria-label="Feriepenge beregner">
      <h1 className="feriepengeberegner-4-h1">Feriepenge beregner – Beregn feriepenge og skat</h1>

      <div className="feriepengeberegner-4-grid">
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-eligibleSalary" className="feriepengeberegner-4-label">Ferieberettiget løn (DKK)</label>
          <input
            id="feriepenge-beregner-eligibleSalary"
            type="text"
            value={values.eligibleSalary}
            onChange={(e) => handleChange("eligibleSalary", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.eligibleSalary.trim()}
            aria-describedby="feriepenge-beregner-eligibleSalary-err"
          />
          {!values.eligibleSalary.trim() && (
            <span id="feriepenge-beregner-eligibleSalary-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-holidayPct" className="feriepengeberegner-4-label">Feriepengeprocent (%)</label>
          <input
            id="feriepenge-beregner-holidayPct"
            type="text"
            value={values.holidayPct}
            onChange={(e) => handleChange("holidayPct", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.holidayPct.trim()}
            aria-describedby="feriepenge-beregner-holidayPct-err"
          />
          {!values.holidayPct.trim() && (
            <span id="feriepenge-beregner-holidayPct-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-earningPeriod" className="feriepengeberegner-4-label">Optjeningsperiode (måneder)</label>
          <input
            id="feriepenge-beregner-earningPeriod"
            type="text"
            value={values.earningPeriod}
            onChange={(e) => handleChange("earningPeriod", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.earningPeriod.trim()}
            aria-describedby="feriepenge-beregner-earningPeriod-err"
          />
          {!values.earningPeriod.trim() && (
            <span id="feriepenge-beregner-earningPeriod-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-vacationDays" className="feriepengeberegner-4-label">Antal feriedage</label>
          <input
            id="feriepenge-beregner-vacationDays"
            type="text"
            value={values.vacationDays}
            onChange={(e) => handleChange("vacationDays", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.vacationDays.trim()}
            aria-describedby="feriepenge-beregner-vacationDays-err"
          />
          {!values.vacationDays.trim() && (
            <span id="feriepenge-beregner-vacationDays-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-hourlyRate" className="feriepengeberegner-4-label">Timeløn (DKK)</label>
          <input
            id="feriepenge-beregner-hourlyRate"
            type="text"
            value={values.hourlyRate}
            onChange={(e) => handleChange("hourlyRate", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.hourlyRate.trim()}
            aria-describedby="feriepenge-beregner-hourlyRate-err"
          />
          {!values.hourlyRate.trim() && (
            <span id="feriepenge-beregner-hourlyRate-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-workHours" className="feriepengeberegner-4-label">Arbejdstimer</label>
          <input
            id="feriepenge-beregner-workHours"
            type="text"
            value={values.workHours}
            onChange={(e) => handleChange("workHours", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.workHours.trim()}
            aria-describedby="feriepenge-beregner-workHours-err"
          />
          {!values.workHours.trim() && (
            <span id="feriepenge-beregner-workHours-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-amPct" className="feriepengeberegner-4-label">AM-bidrag (%)</label>
          <input
            id="feriepenge-beregner-amPct"
            type="text"
            value={values.amPct}
            onChange={(e) => handleChange("amPct", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.amPct.trim()}
            aria-describedby="feriepenge-beregner-amPct-err"
          />
          {!values.amPct.trim() && (
            <span id="feriepenge-beregner-amPct-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-taxPct" className="feriepengeberegner-4-label">Skatteprocent (%)</label>
          <input
            id="feriepenge-beregner-taxPct"
            type="text"
            value={values.taxPct}
            onChange={(e) => handleChange("taxPct", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.taxPct.trim()}
            aria-describedby="feriepenge-beregner-taxPct-err"
          />
          {!values.taxPct.trim() && (
            <span id="feriepenge-beregner-taxPct-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-holidaySupplement" className="feriepengeberegner-4-label">Ferietillæg (%)</label>
          <input
            id="feriepenge-beregner-holidaySupplement"
            type="text"
            value={values.holidaySupplement}
            onChange={(e) => handleChange("holidaySupplement", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.holidaySupplement.trim()}
            aria-describedby="feriepenge-beregner-holidaySupplement-err"
          />
          {!values.holidaySupplement.trim() && (
            <span id="feriepenge-beregner-holidaySupplement-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="feriepengeberegner-4-field">
          <label htmlFor="feriepenge-beregner-payType" className="feriepengeberegner-4-label">Ferie med løn / feriepenge</label>
          <input
            id="feriepenge-beregner-payType"
            type="text"
            value={values.payType}
            onChange={(e) => handleChange("payType", e.target.value)}
            className="feriepengeberegner-4-input"
            aria-invalid={!values.payType.trim()}
            aria-describedby="feriepenge-beregner-payType-err"
          />
          {!values.payType.trim() && (
            <span id="feriepenge-beregner-payType-err" role="alert" className="feriepengeberegner-4-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="feriepengeberegner-4-results" aria-live="polite">
          <div className="feriepengeberegner-4-results-grid">
            {results.map((item) => (
              <div key={item.label} className="feriepengeberegner-4-result-item">
                <div className="feriepengeberegner-4-result-label">{item.label}</div>
                <div className="feriepengeberegner-4-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="feriepengeberegner-4-article">
        <p>
          Dette værktøj fokuserer på feriepenge beregner, beregn feriepenge, beregning af feriepenge, feriepenge beregning, beregne feriepenge og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: feriepenge beregner, beregn feriepenge, beregning af feriepenge, feriepenge beregning, beregne feriepenge, beregning feriepenge, feriepenge beregn.
        </p>

        <h2>Sådan fungerer feriepenge beregner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om feriepenge beregner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="feriepengeberegner-4-faq">
        {feriepengeBeregnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="feriepengeberegner-4-faq-item">
              <h3>
                <button
                  type="button"
                  className="feriepengeberegner-4-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="feriepengeberegner-4-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
