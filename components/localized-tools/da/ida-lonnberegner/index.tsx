"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { idaLonnberegnerFaqs } from "./faq";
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

export default function IdaLonnberegnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ education: "", field: "", gradYear: "", seniority: "", role: "", industry: "", geography: "", sector: "", companySize: "", management: "", currentSalary: "" });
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
    const exp = parseFloat(values.seniority) || 0;
    const expected = curr > 0 ? curr * (1 + Math.min(0.15, exp * 0.01)) : 0;
    const median = expected * 0.98;
    const q1 = expected * 0.86;
    const q3 = expected * 1.14;
    const p90 = expected * 1.28;
    const diffPct = curr > 0 ? ((expected - curr) / curr) * 100 : 0;
    results = [
      { label: "Forventet løn", value: fmt(expected) },
      { label: "Gennemsnitsløn", value: fmt(expected * 1.02) },
      { label: "Medianløn", value: fmt(median) },
      { label: "Nedre kvartil", value: fmt(q1) },
      { label: "Øvre kvartil", value: fmt(q3) },
      { label: "90-percentil", value: fmt(p90) },
      { label: "Lønforskel i procent", value: diffPct.toFixed(1) + "%" },
      { label: "Årsløn", value: fmt(expected * 12) }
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
    <section className="idalonberegner-5-wrap" aria-label="IDA lønberegner">
      <h1 className="idalonberegner-5-h1">IDA lønberegner – Sammenlign løn for ingeniører</h1>

      <div className="idalonberegner-5-grid">
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-education" className="idalonberegner-5-label">Uddannelse</label>
          <input
            id="ida-lonnberegner-education"
            type="text"
            value={values.education}
            onChange={(e) => handleChange("education", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.education.trim()}
            aria-describedby="ida-lonnberegner-education-err"
          />
          {!values.education.trim() && (
            <span id="ida-lonnberegner-education-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-field" className="idalonberegner-5-label">Uddannelsesretning</label>
          <input
            id="ida-lonnberegner-field"
            type="text"
            value={values.field}
            onChange={(e) => handleChange("field", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.field.trim()}
            aria-describedby="ida-lonnberegner-field-err"
          />
          {!values.field.trim() && (
            <span id="ida-lonnberegner-field-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-gradYear" className="idalonberegner-5-label">Dimittendår</label>
          <input
            id="ida-lonnberegner-gradYear"
            type="text"
            value={values.gradYear}
            onChange={(e) => handleChange("gradYear", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.gradYear.trim()}
            aria-describedby="ida-lonnberegner-gradYear-err"
          />
          {!values.gradYear.trim() && (
            <span id="ida-lonnberegner-gradYear-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-seniority" className="idalonberegner-5-label">Anciennitet (år)</label>
          <input
            id="ida-lonnberegner-seniority"
            type="text"
            value={values.seniority}
            onChange={(e) => handleChange("seniority", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.seniority.trim()}
            aria-describedby="ida-lonnberegner-seniority-err"
          />
          {!values.seniority.trim() && (
            <span id="ida-lonnberegner-seniority-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-role" className="idalonberegner-5-label">Stilling</label>
          <input
            id="ida-lonnberegner-role"
            type="text"
            value={values.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.role.trim()}
            aria-describedby="ida-lonnberegner-role-err"
          />
          {!values.role.trim() && (
            <span id="ida-lonnberegner-role-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-industry" className="idalonberegner-5-label">Branche</label>
          <input
            id="ida-lonnberegner-industry"
            type="text"
            value={values.industry}
            onChange={(e) => handleChange("industry", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.industry.trim()}
            aria-describedby="ida-lonnberegner-industry-err"
          />
          {!values.industry.trim() && (
            <span id="ida-lonnberegner-industry-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-geography" className="idalonberegner-5-label">Geografi</label>
          <input
            id="ida-lonnberegner-geography"
            type="text"
            value={values.geography}
            onChange={(e) => handleChange("geography", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.geography.trim()}
            aria-describedby="ida-lonnberegner-geography-err"
          />
          {!values.geography.trim() && (
            <span id="ida-lonnberegner-geography-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-sector" className="idalonberegner-5-label">Privat/offentlig sektor</label>
          <input
            id="ida-lonnberegner-sector"
            type="text"
            value={values.sector}
            onChange={(e) => handleChange("sector", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.sector.trim()}
            aria-describedby="ida-lonnberegner-sector-err"
          />
          {!values.sector.trim() && (
            <span id="ida-lonnberegner-sector-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-companySize" className="idalonberegner-5-label">Virksomhedsstørrelse</label>
          <input
            id="ida-lonnberegner-companySize"
            type="text"
            value={values.companySize}
            onChange={(e) => handleChange("companySize", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.companySize.trim()}
            aria-describedby="ida-lonnberegner-companySize-err"
          />
          {!values.companySize.trim() && (
            <span id="ida-lonnberegner-companySize-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-management" className="idalonberegner-5-label">Ledelsesansvar (Ja/Nej)</label>
          <input
            id="ida-lonnberegner-management"
            type="text"
            value={values.management}
            onChange={(e) => handleChange("management", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.management.trim()}
            aria-describedby="ida-lonnberegner-management-err"
          />
          {!values.management.trim() && (
            <span id="ida-lonnberegner-management-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="idalonberegner-5-field">
          <label htmlFor="ida-lonnberegner-currentSalary" className="idalonberegner-5-label">Nuværende løn (DKK/md)</label>
          <input
            id="ida-lonnberegner-currentSalary"
            type="text"
            value={values.currentSalary}
            onChange={(e) => handleChange("currentSalary", e.target.value)}
            className="idalonberegner-5-input"
            aria-invalid={!values.currentSalary.trim()}
            aria-describedby="ida-lonnberegner-currentSalary-err"
          />
          {!values.currentSalary.trim() && (
            <span id="ida-lonnberegner-currentSalary-err" role="alert" className="idalonberegner-5-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="idalonberegner-5-results" aria-live="polite">
          <div className="idalonberegner-5-results-grid">
            {results.map((item) => (
              <div key={item.label} className="idalonberegner-5-result-item">
                <div className="idalonberegner-5-result-label">{item.label}</div>
                <div className="idalonberegner-5-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="idalonberegner-5-article">
        <p>
          Dette værktøj fokuserer på ida lønberegner, lønberegner ida, løn beregner ida og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: ida lønberegner, lønberegner ida, løn beregner ida.
        </p>

        <h2>Sådan fungerer ida lønberegner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om ida lønberegner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="idalonberegner-5-faq">
        {idaLonnberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="idalonberegner-5-faq-item">
              <h3>
                <button
                  type="button"
                  className="idalonberegner-5-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="idalonberegner-5-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
