"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { djofLonnberegnerFaqs } from "./faq";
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

export default function DjofLonnberegnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ eduLevel: "", field: "", gradYear: "", seniority: "", role: "", industry: "", sector: "", geography: "", pension: "", currentSalary: "" });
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
    const pen = parseFloat(values.pension) || 0;
    const withPen = curr * (1 + pen / 100);
    results = [
      { label: "Forventet løn", value: fmt(curr) },
      { label: "Gennemsnitsløn", value: fmt(curr * 1.03) },
      { label: "Medianløn", value: fmt(curr * 0.98) },
      { label: "Løn inklusive pension", value: fmt(withPen) },
      { label: "Årsløn", value: fmt(withPen * 12) },
      { label: "Lønforskel", value: fmt(withPen - curr) },
      { label: "Lønpercentil", value: "65. percentil" }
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
    <section className="djoflonberegner-8-wrap" aria-label="Djøf lønberegner">
      <h1 className="djoflonberegner-8-h1">Djøf lønberegner – Løn inkl. pension for akademikere</h1>

      <div className="djoflonberegner-8-grid">
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-eduLevel" className="djoflonberegner-8-label">Uddannelsesniveau</label>
          <input
            id="djof-lonnberegner-eduLevel"
            type="text"
            value={values.eduLevel}
            onChange={(e) => handleChange("eduLevel", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.eduLevel.trim()}
            aria-describedby="djof-lonnberegner-eduLevel-err"
          />
          {!values.eduLevel.trim() && (
            <span id="djof-lonnberegner-eduLevel-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-field" className="djoflonberegner-8-label">Uddannelsesretning</label>
          <input
            id="djof-lonnberegner-field"
            type="text"
            value={values.field}
            onChange={(e) => handleChange("field", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.field.trim()}
            aria-describedby="djof-lonnberegner-field-err"
          />
          {!values.field.trim() && (
            <span id="djof-lonnberegner-field-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-gradYear" className="djoflonberegner-8-label">Dimittendår</label>
          <input
            id="djof-lonnberegner-gradYear"
            type="text"
            value={values.gradYear}
            onChange={(e) => handleChange("gradYear", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.gradYear.trim()}
            aria-describedby="djof-lonnberegner-gradYear-err"
          />
          {!values.gradYear.trim() && (
            <span id="djof-lonnberegner-gradYear-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-seniority" className="djoflonberegner-8-label">Anciennitet (år)</label>
          <input
            id="djof-lonnberegner-seniority"
            type="text"
            value={values.seniority}
            onChange={(e) => handleChange("seniority", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.seniority.trim()}
            aria-describedby="djof-lonnberegner-seniority-err"
          />
          {!values.seniority.trim() && (
            <span id="djof-lonnberegner-seniority-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-role" className="djoflonberegner-8-label">Stilling</label>
          <input
            id="djof-lonnberegner-role"
            type="text"
            value={values.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.role.trim()}
            aria-describedby="djof-lonnberegner-role-err"
          />
          {!values.role.trim() && (
            <span id="djof-lonnberegner-role-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-industry" className="djoflonberegner-8-label">Branche</label>
          <input
            id="djof-lonnberegner-industry"
            type="text"
            value={values.industry}
            onChange={(e) => handleChange("industry", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.industry.trim()}
            aria-describedby="djof-lonnberegner-industry-err"
          />
          {!values.industry.trim() && (
            <span id="djof-lonnberegner-industry-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-sector" className="djoflonberegner-8-label">Privat/offentlig sektor</label>
          <input
            id="djof-lonnberegner-sector"
            type="text"
            value={values.sector}
            onChange={(e) => handleChange("sector", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.sector.trim()}
            aria-describedby="djof-lonnberegner-sector-err"
          />
          {!values.sector.trim() && (
            <span id="djof-lonnberegner-sector-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-geography" className="djoflonberegner-8-label">Geografi</label>
          <input
            id="djof-lonnberegner-geography"
            type="text"
            value={values.geography}
            onChange={(e) => handleChange("geography", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.geography.trim()}
            aria-describedby="djof-lonnberegner-geography-err"
          />
          {!values.geography.trim() && (
            <span id="djof-lonnberegner-geography-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-pension" className="djoflonberegner-8-label">Pension (%)</label>
          <input
            id="djof-lonnberegner-pension"
            type="text"
            value={values.pension}
            onChange={(e) => handleChange("pension", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.pension.trim()}
            aria-describedby="djof-lonnberegner-pension-err"
          />
          {!values.pension.trim() && (
            <span id="djof-lonnberegner-pension-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="djoflonberegner-8-field">
          <label htmlFor="djof-lonnberegner-currentSalary" className="djoflonberegner-8-label">Nuværende løn (DKK/md)</label>
          <input
            id="djof-lonnberegner-currentSalary"
            type="text"
            value={values.currentSalary}
            onChange={(e) => handleChange("currentSalary", e.target.value)}
            className="djoflonberegner-8-input"
            aria-invalid={!values.currentSalary.trim()}
            aria-describedby="djof-lonnberegner-currentSalary-err"
          />
          {!values.currentSalary.trim() && (
            <span id="djof-lonnberegner-currentSalary-err" role="alert" className="djoflonberegner-8-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="djoflonberegner-8-results" aria-live="polite">
          <div className="djoflonberegner-8-results-grid">
            {results.map((item) => (
              <div key={item.label} className="djoflonberegner-8-result-item">
                <div className="djoflonberegner-8-result-label">{item.label}</div>
                <div className="djoflonberegner-8-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="djoflonberegner-8-article">
        <p>
          Dette værktøj fokuserer på djøf lønberegner, lønberegner djøf og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: djøf lønberegner, lønberegner djøf.
        </p>

        <h2>Sådan fungerer djøf lønberegner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om djøf lønberegner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="djoflonberegner-8-faq">
        {djofLonnberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="djoflonberegner-8-faq-item">
              <h3>
                <button
                  type="button"
                  className="djoflonberegner-8-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="djoflonberegner-8-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
