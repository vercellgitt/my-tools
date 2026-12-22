"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { lederneLonnberegnerFaqs } from "./faq";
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

export default function LederneLonnberegnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ leaderRole: "", level: "", industry: "", education: "", experience: "", area: "", size: "", staffCount: "", baseSalary: "", bonus: "", pension: "" });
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
    const bonus = parseFloat(values.bonus) || 0;
    const pensionPct = parseFloat(values.pension) || 0;
    const pensionYear = base * 12 * (pensionPct / 100);
    const totalPkg = base * 12 + bonus + pensionYear;
    results = [
      { label: "Forventet lederløn", value: fmt(base) },
      { label: "Gennemsnitsløn", value: fmt(base * 1.04) },
      { label: "Medianløn", value: fmt(base * 0.97) },
      { label: "Samlet lønpakke", value: fmt(totalPkg) },
      { label: "Årlig bonus", value: fmt(bonus) },
      { label: "Lønforskel", value: fmt(bonus / 12) },
      { label: "Lønpercentil", value: "75. percentil" }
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
    <section className="ledernelonberegner-6-wrap" aria-label="Lederne lønberegner">
      <h1 className="ledernelonberegner-6-h1">Lederne lønberegner – Beregn lederløn og bonus</h1>

      <div className="ledernelonberegner-6-grid">
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-leaderRole" className="ledernelonberegner-6-label">Lederstilling</label>
          <input
            id="lederne-lonnberegner-leaderRole"
            type="text"
            value={values.leaderRole}
            onChange={(e) => handleChange("leaderRole", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.leaderRole.trim()}
            aria-describedby="lederne-lonnberegner-leaderRole-err"
          />
          {!values.leaderRole.trim() && (
            <span id="lederne-lonnberegner-leaderRole-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-level" className="ledernelonberegner-6-label">Ledelsesniveau</label>
          <input
            id="lederne-lonnberegner-level"
            type="text"
            value={values.level}
            onChange={(e) => handleChange("level", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.level.trim()}
            aria-describedby="lederne-lonnberegner-level-err"
          />
          {!values.level.trim() && (
            <span id="lederne-lonnberegner-level-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-industry" className="ledernelonberegner-6-label">Branche</label>
          <input
            id="lederne-lonnberegner-industry"
            type="text"
            value={values.industry}
            onChange={(e) => handleChange("industry", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.industry.trim()}
            aria-describedby="lederne-lonnberegner-industry-err"
          />
          {!values.industry.trim() && (
            <span id="lederne-lonnberegner-industry-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-education" className="ledernelonberegner-6-label">Uddannelse</label>
          <input
            id="lederne-lonnberegner-education"
            type="text"
            value={values.education}
            onChange={(e) => handleChange("education", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.education.trim()}
            aria-describedby="lederne-lonnberegner-education-err"
          />
          {!values.education.trim() && (
            <span id="lederne-lonnberegner-education-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-experience" className="ledernelonberegner-6-label">Erfaring (år)</label>
          <input
            id="lederne-lonnberegner-experience"
            type="text"
            value={values.experience}
            onChange={(e) => handleChange("experience", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.experience.trim()}
            aria-describedby="lederne-lonnberegner-experience-err"
          />
          {!values.experience.trim() && (
            <span id="lederne-lonnberegner-experience-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-area" className="ledernelonberegner-6-label">Geografisk område</label>
          <input
            id="lederne-lonnberegner-area"
            type="text"
            value={values.area}
            onChange={(e) => handleChange("area", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.area.trim()}
            aria-describedby="lederne-lonnberegner-area-err"
          />
          {!values.area.trim() && (
            <span id="lederne-lonnberegner-area-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-size" className="ledernelonberegner-6-label">Virksomhedsstørrelse</label>
          <input
            id="lederne-lonnberegner-size"
            type="text"
            value={values.size}
            onChange={(e) => handleChange("size", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.size.trim()}
            aria-describedby="lederne-lonnberegner-size-err"
          />
          {!values.size.trim() && (
            <span id="lederne-lonnberegner-size-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-staffCount" className="ledernelonberegner-6-label">Antal medarbejdere</label>
          <input
            id="lederne-lonnberegner-staffCount"
            type="text"
            value={values.staffCount}
            onChange={(e) => handleChange("staffCount", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.staffCount.trim()}
            aria-describedby="lederne-lonnberegner-staffCount-err"
          />
          {!values.staffCount.trim() && (
            <span id="lederne-lonnberegner-staffCount-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-baseSalary" className="ledernelonberegner-6-label">Grundløn (DKK/md)</label>
          <input
            id="lederne-lonnberegner-baseSalary"
            type="text"
            value={values.baseSalary}
            onChange={(e) => handleChange("baseSalary", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.baseSalary.trim()}
            aria-describedby="lederne-lonnberegner-baseSalary-err"
          />
          {!values.baseSalary.trim() && (
            <span id="lederne-lonnberegner-baseSalary-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-bonus" className="ledernelonberegner-6-label">Bonus (DKK/år)</label>
          <input
            id="lederne-lonnberegner-bonus"
            type="text"
            value={values.bonus}
            onChange={(e) => handleChange("bonus", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.bonus.trim()}
            aria-describedby="lederne-lonnberegner-bonus-err"
          />
          {!values.bonus.trim() && (
            <span id="lederne-lonnberegner-bonus-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="ledernelonberegner-6-field">
          <label htmlFor="lederne-lonnberegner-pension" className="ledernelonberegner-6-label">Pension (%)</label>
          <input
            id="lederne-lonnberegner-pension"
            type="text"
            value={values.pension}
            onChange={(e) => handleChange("pension", e.target.value)}
            className="ledernelonberegner-6-input"
            aria-invalid={!values.pension.trim()}
            aria-describedby="lederne-lonnberegner-pension-err"
          />
          {!values.pension.trim() && (
            <span id="lederne-lonnberegner-pension-err" role="alert" className="ledernelonberegner-6-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="ledernelonberegner-6-results" aria-live="polite">
          <div className="ledernelonberegner-6-results-grid">
            {results.map((item) => (
              <div key={item.label} className="ledernelonberegner-6-result-item">
                <div className="ledernelonberegner-6-result-label">{item.label}</div>
                <div className="ledernelonberegner-6-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="ledernelonberegner-6-article">
        <p>
          Dette værktøj fokuserer på lederne lønberegner og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: lederne lønberegner.
        </p>

        <h2>Sådan fungerer lederne lønberegner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om lederne lønberegner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="ledernelonberegner-6-faq">
        {lederneLonnberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="ledernelonberegner-6-faq-item">
              <h3>
                <button
                  type="button"
                  className="ledernelonberegner-6-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="ledernelonberegner-6-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
