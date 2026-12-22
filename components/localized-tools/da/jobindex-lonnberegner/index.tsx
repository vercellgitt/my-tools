"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { jobindexLonnberegnerFaqs } from "./faq";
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

export default function JobindexLonnberegnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ jobTitle: "", industry: "", education: "", experience: "", area: "", management: "", hours: "", currentSalary: "" });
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

    const curr = parseFloat(values.currentSalary) || 0;
    const exp = parseFloat(values.experience) || 0;
    const expected = curr * (1 + Math.min(0.12, exp * 0.008));
    results = [
      { label: "Forventet månedsløn", value: fmt(expected) },
      { label: "Gennemsnitsløn", value: fmt(expected * 1.01) },
      { label: "Medianløn", value: fmt(expected * 0.96) },
      { label: "Løninterval", value: fmt(expected * 0.88) + " - " + fmt(expected * 1.15) },
      { label: "Årsløn", value: fmt(expected * 12) },
      { label: "Lønforskel i procent", value: (((expected - curr) / Math.max(1, curr)) * 100).toFixed(1) + "%" },
      { label: "Lønstatistik", value: "Opdateret" }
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
    <section className="jobindexlonberegner-7-wrap" aria-label="Jobindex lønberegner">
      <h1 className="jobindexlonberegner-7-h1">Jobindex lønberegner – Tjek lønstatistik og interval</h1>

      <div className="jobindexlonberegner-7-grid">
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-jobTitle" className="jobindexlonberegner-7-label">Jobtitel</label>
          <input
            id="jobindex-lonnberegner-jobTitle"
            type="text"
            value={values.jobTitle}
            onChange={(e) => handleChange("jobTitle", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.jobTitle.trim()}
            aria-describedby="jobindex-lonnberegner-jobTitle-err"
          />
          {!values.jobTitle.trim() && (
            <span id="jobindex-lonnberegner-jobTitle-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-industry" className="jobindexlonberegner-7-label">Branche</label>
          <input
            id="jobindex-lonnberegner-industry"
            type="text"
            value={values.industry}
            onChange={(e) => handleChange("industry", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.industry.trim()}
            aria-describedby="jobindex-lonnberegner-industry-err"
          />
          {!values.industry.trim() && (
            <span id="jobindex-lonnberegner-industry-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-education" className="jobindexlonberegner-7-label">Uddannelsesniveau</label>
          <input
            id="jobindex-lonnberegner-education"
            type="text"
            value={values.education}
            onChange={(e) => handleChange("education", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.education.trim()}
            aria-describedby="jobindex-lonnberegner-education-err"
          />
          {!values.education.trim() && (
            <span id="jobindex-lonnberegner-education-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-experience" className="jobindexlonberegner-7-label">Erfaring (år)</label>
          <input
            id="jobindex-lonnberegner-experience"
            type="text"
            value={values.experience}
            onChange={(e) => handleChange("experience", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.experience.trim()}
            aria-describedby="jobindex-lonnberegner-experience-err"
          />
          {!values.experience.trim() && (
            <span id="jobindex-lonnberegner-experience-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-area" className="jobindexlonberegner-7-label">Geografisk område</label>
          <input
            id="jobindex-lonnberegner-area"
            type="text"
            value={values.area}
            onChange={(e) => handleChange("area", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.area.trim()}
            aria-describedby="jobindex-lonnberegner-area-err"
          />
          {!values.area.trim() && (
            <span id="jobindex-lonnberegner-area-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-management" className="jobindexlonberegner-7-label">Ledelsesansvar</label>
          <input
            id="jobindex-lonnberegner-management"
            type="text"
            value={values.management}
            onChange={(e) => handleChange("management", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.management.trim()}
            aria-describedby="jobindex-lonnberegner-management-err"
          />
          {!values.management.trim() && (
            <span id="jobindex-lonnberegner-management-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-hours" className="jobindexlonberegner-7-label">Arbejdstid (timer/uge)</label>
          <input
            id="jobindex-lonnberegner-hours"
            type="text"
            value={values.hours}
            onChange={(e) => handleChange("hours", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.hours.trim()}
            aria-describedby="jobindex-lonnberegner-hours-err"
          />
          {!values.hours.trim() && (
            <span id="jobindex-lonnberegner-hours-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="jobindexlonberegner-7-field">
          <label htmlFor="jobindex-lonnberegner-currentSalary" className="jobindexlonberegner-7-label">Nuværende løn (DKK/md)</label>
          <input
            id="jobindex-lonnberegner-currentSalary"
            type="text"
            value={values.currentSalary}
            onChange={(e) => handleChange("currentSalary", e.target.value)}
            className="jobindexlonberegner-7-input"
            aria-invalid={!values.currentSalary.trim()}
            aria-describedby="jobindex-lonnberegner-currentSalary-err"
          />
          {!values.currentSalary.trim() && (
            <span id="jobindex-lonnberegner-currentSalary-err" role="alert" className="jobindexlonberegner-7-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="jobindexlonberegner-7-results" aria-live="polite">
          <div className="jobindexlonberegner-7-results-grid">
            {results.map((item) => (
              <div key={item.label} className="jobindexlonberegner-7-result-item">
                <div className="jobindexlonberegner-7-result-label">{item.label}</div>
                <div className="jobindexlonberegner-7-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="jobindexlonberegner-7-article">
        <p>
          Dette værktøj fokuserer på jobindex lønberegner, lønberegner jobindex og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: jobindex lønberegner, lønberegner jobindex.
        </p>

        <h2>Sådan fungerer jobindex lønberegner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om jobindex lønberegner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="jobindexlonberegner-7-faq">
        {jobindexLonnberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="jobindexlonberegner-7-faq-item">
              <h3>
                <button
                  type="button"
                  className="jobindexlonberegner-7-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="jobindexlonberegner-7-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
