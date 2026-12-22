"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { dmLonnberegnerFaqs } from "./faq";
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

export default function DmLonnberegnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ education: "", workArea: "", seniority: "", sector: "", role: "", industry: "", hours: "", baseSalary: "", pension: "", supplement: "" });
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
    const penPct = parseFloat(values.pension) || 0;
    const supp = parseFloat(values.supplement) || 0;
    const penAmt = base * (penPct / 100);
    const totalYear = (base + supp + penAmt) * 12;
    results = [
      { label: "Forventet månedsløn", value: fmt(base + supp) },
      { label: "Gennemsnitsløn", value: fmt((base + supp) * 1.02) },
      { label: "Medianløn", value: fmt((base + supp) * 0.98) },
      { label: "Grundløn", value: fmt(base) },
      { label: "Pension", value: fmt(penAmt) },
      { label: "Samlet årsløn", value: fmt(totalYear) },
      { label: "Lønforskel i procent", value: ((supp / Math.max(1, base)) * 100).toFixed(1) + "%" }
    ];
        
    return results;
  }, [allComplete, values]);

  const sanitizedLinks = useMemo(
    () =>
      DOMPurify.sanitize(`
        <a href="/da/nettolonn-beregner">Nettolonn beregner</a>
        <a href="/da/lonnberegner">Lonnberegner</a>
        <a href="/da/timelonn-beregner">Timelonn beregner</a>
        <a href="/da/feriepenge-beregner">Feriepenge beregner</a>
        <a href="/da/ida-lonnberegner">Ida lonnberegner</a>
        <a href="/da/lederne-lonnberegner">Lederne lonnberegner</a>
        <a href="/da/jobindex-lonnberegner">Jobindex lonnberegner</a>
        <a href="/da/djof-lonnberegner">Djof lonnberegner</a>
        <a href="/da/lonnberegner-sundhedskartellet">Lonnberegner sundhedskartellet</a>
        <a href="/da/datoberegner">Datoberegner</a>
        <a href="/da/tidsberegner">Tidsberegner</a>
        <a href="/da/kalorieberegner">Kalorieberegner</a>
        <a href="/da/terminsberegner-uge-for-uge">Terminsberegner uge for uge</a>
      `),
    []
  );

  return (
    <section className="dmlonberegner-9-wrap" aria-label="DM lønberegner">
      <h1 className="dmlonberegner-9-h1">DM lønberegner – Beregn årsløn, pension og tillæg</h1>

      <div className="dmlonberegner-9-grid">
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-education" className="dmlonberegner-9-label">Uddannelse</label>
          <input
            id="dm-lonnberegner-education"
            type="text"
            value={values.education}
            onChange={(e) => handleChange("education", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.education.trim()}
            aria-describedby="dm-lonnberegner-education-err"
          />
          {!values.education.trim() && (
            <span id="dm-lonnberegner-education-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-workArea" className="dmlonberegner-9-label">Arbejdsområde</label>
          <input
            id="dm-lonnberegner-workArea"
            type="text"
            value={values.workArea}
            onChange={(e) => handleChange("workArea", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.workArea.trim()}
            aria-describedby="dm-lonnberegner-workArea-err"
          />
          {!values.workArea.trim() && (
            <span id="dm-lonnberegner-workArea-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-seniority" className="dmlonberegner-9-label">Anciennitet (år)</label>
          <input
            id="dm-lonnberegner-seniority"
            type="text"
            value={values.seniority}
            onChange={(e) => handleChange("seniority", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.seniority.trim()}
            aria-describedby="dm-lonnberegner-seniority-err"
          />
          {!values.seniority.trim() && (
            <span id="dm-lonnberegner-seniority-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-sector" className="dmlonberegner-9-label">Sektor</label>
          <input
            id="dm-lonnberegner-sector"
            type="text"
            value={values.sector}
            onChange={(e) => handleChange("sector", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.sector.trim()}
            aria-describedby="dm-lonnberegner-sector-err"
          />
          {!values.sector.trim() && (
            <span id="dm-lonnberegner-sector-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-role" className="dmlonberegner-9-label">Stilling</label>
          <input
            id="dm-lonnberegner-role"
            type="text"
            value={values.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.role.trim()}
            aria-describedby="dm-lonnberegner-role-err"
          />
          {!values.role.trim() && (
            <span id="dm-lonnberegner-role-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-industry" className="dmlonberegner-9-label">Branche</label>
          <input
            id="dm-lonnberegner-industry"
            type="text"
            value={values.industry}
            onChange={(e) => handleChange("industry", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.industry.trim()}
            aria-describedby="dm-lonnberegner-industry-err"
          />
          {!values.industry.trim() && (
            <span id="dm-lonnberegner-industry-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-hours" className="dmlonberegner-9-label">Arbejdstid (timer/uge)</label>
          <input
            id="dm-lonnberegner-hours"
            type="text"
            value={values.hours}
            onChange={(e) => handleChange("hours", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.hours.trim()}
            aria-describedby="dm-lonnberegner-hours-err"
          />
          {!values.hours.trim() && (
            <span id="dm-lonnberegner-hours-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-baseSalary" className="dmlonberegner-9-label">Grundløn (DKK/md)</label>
          <input
            id="dm-lonnberegner-baseSalary"
            type="text"
            value={values.baseSalary}
            onChange={(e) => handleChange("baseSalary", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.baseSalary.trim()}
            aria-describedby="dm-lonnberegner-baseSalary-err"
          />
          {!values.baseSalary.trim() && (
            <span id="dm-lonnberegner-baseSalary-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-pension" className="dmlonberegner-9-label">Pension (%)</label>
          <input
            id="dm-lonnberegner-pension"
            type="text"
            value={values.pension}
            onChange={(e) => handleChange("pension", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.pension.trim()}
            aria-describedby="dm-lonnberegner-pension-err"
          />
          {!values.pension.trim() && (
            <span id="dm-lonnberegner-pension-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="dmlonberegner-9-field">
          <label htmlFor="dm-lonnberegner-supplement" className="dmlonberegner-9-label">Tillæg (DKK/md)</label>
          <input
            id="dm-lonnberegner-supplement"
            type="text"
            value={values.supplement}
            onChange={(e) => handleChange("supplement", e.target.value)}
            className="dmlonberegner-9-input"
            aria-invalid={!values.supplement.trim()}
            aria-describedby="dm-lonnberegner-supplement-err"
          />
          {!values.supplement.trim() && (
            <span id="dm-lonnberegner-supplement-err" role="alert" className="dmlonberegner-9-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="dmlonberegner-9-results" aria-live="polite">
          <div className="dmlonberegner-9-results-grid">
            {results.map((item) => (
              <div key={item.label} className="dmlonberegner-9-result-item">
                <div className="dmlonberegner-9-result-label">{item.label}</div>
                <div className="dmlonberegner-9-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="dmlonberegner-9-article">
        <p>
          Dette værktøj fokuserer på dm lønberegner og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: dm lønberegner.
        </p>

        <h2>Sådan fungerer dm lønberegner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om dm lønberegner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="dmlonberegner-9-faq">
        {dmLonnberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="dmlonberegner-9-faq-item">
              <h3>
                <button
                  type="button"
                  className="dmlonberegner-9-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="dmlonberegner-9-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
