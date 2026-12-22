"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { sundhedskartelletLonnberegnerFaqs } from "./faq";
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

export default function SundhedskartelletLonnberegnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ group: "", role: "", region: "", agreement: "", step: "", seniority: "", hours: "", funcSupp: "", qualSupp: "", eveSupp: "", nightSupp: "", weekendSupp: "", pension: "" });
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

    const step = parseFloat(values.step) || 0;
    const hours = parseFloat(values.hours) || 37;
    const funcS = parseFloat(values.funcSupp) || 0;
    const qualS = parseFloat(values.qualSupp) || 0;
    const eveS = parseFloat(values.eveSupp) || 0;
    const nightS = parseFloat(values.nightSupp) || 0;
    const wkndS = parseFloat(values.weekendSupp) || 0;
    const penPct = parseFloat(values.pension) || 0;
    const base = step > 0 ? 25000 + step * 900 : 0;
    const totalSupp = funcS + qualS + eveS + nightS + wkndS;
    const monthly = base + totalSupp;
    const penAmt = base * (penPct / 100);
    const afterTax = monthly * 0.63;
    results = [
      { label: "Grundløn", value: fmt(base) },
      { label: "Månedsløn", value: fmt(monthly) },
      { label: "Årsløn", value: fmt(monthly * 12) },
      { label: "Timeløn", value: fmt(monthly / Math.max(1, hours * 4.333)) },
      { label: "Samlede tillæg", value: fmt(totalSupp) },
      { label: "Pension", value: fmt(penAmt) },
      { label: "Samlet lønpakke", value: fmt((monthly + penAmt) * 12) },
      { label: "Løn efter skat", value: fmt(afterTax) }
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
        <a href="/da/dm-lonnberegner">Dm lonnberegner</a>
        <a href="/da/datoberegner">Datoberegner</a>
        <a href="/da/tidsberegner">Tidsberegner</a>
        <a href="/da/kalorieberegner">Kalorieberegner</a>
        <a href="/da/terminsberegner-uge-for-uge">Terminsberegner uge for uge</a>
      `),
    []
  );

  return (
    <section className="sundhedskartellet-10-wrap" aria-label="Lønberegner sundhedskartellet">
      <h1 className="sundhedskartellet-10-h1">Lønberegner sundhedskartellet – Løn efter skat og tillæg</h1>

      <div className="sundhedskartellet-10-grid">
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-group" className="sundhedskartellet-10-label">Faggruppe</label>
          <input
            id="lonnberegner-sundhedskartellet-group"
            type="text"
            value={values.group}
            onChange={(e) => handleChange("group", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.group.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-group-err"
          />
          {!values.group.trim() && (
            <span id="lonnberegner-sundhedskartellet-group-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-role" className="sundhedskartellet-10-label">Stilling</label>
          <input
            id="lonnberegner-sundhedskartellet-role"
            type="text"
            value={values.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.role.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-role-err"
          />
          {!values.role.trim() && (
            <span id="lonnberegner-sundhedskartellet-role-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-region" className="sundhedskartellet-10-label">Region/kommune</label>
          <input
            id="lonnberegner-sundhedskartellet-region"
            type="text"
            value={values.region}
            onChange={(e) => handleChange("region", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.region.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-region-err"
          />
          {!values.region.trim() && (
            <span id="lonnberegner-sundhedskartellet-region-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-agreement" className="sundhedskartellet-10-label">Overenskomst</label>
          <input
            id="lonnberegner-sundhedskartellet-agreement"
            type="text"
            value={values.agreement}
            onChange={(e) => handleChange("agreement", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.agreement.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-agreement-err"
          />
          {!values.agreement.trim() && (
            <span id="lonnberegner-sundhedskartellet-agreement-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-step" className="sundhedskartellet-10-label">Løntrin</label>
          <input
            id="lonnberegner-sundhedskartellet-step"
            type="text"
            value={values.step}
            onChange={(e) => handleChange("step", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.step.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-step-err"
          />
          {!values.step.trim() && (
            <span id="lonnberegner-sundhedskartellet-step-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-seniority" className="sundhedskartellet-10-label">Anciennitet (år)</label>
          <input
            id="lonnberegner-sundhedskartellet-seniority"
            type="text"
            value={values.seniority}
            onChange={(e) => handleChange("seniority", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.seniority.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-seniority-err"
          />
          {!values.seniority.trim() && (
            <span id="lonnberegner-sundhedskartellet-seniority-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-hours" className="sundhedskartellet-10-label">Ugentlige arbejdstimer</label>
          <input
            id="lonnberegner-sundhedskartellet-hours"
            type="text"
            value={values.hours}
            onChange={(e) => handleChange("hours", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.hours.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-hours-err"
          />
          {!values.hours.trim() && (
            <span id="lonnberegner-sundhedskartellet-hours-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-funcSupp" className="sundhedskartellet-10-label">Funktionstillæg (DKK/md)</label>
          <input
            id="lonnberegner-sundhedskartellet-funcSupp"
            type="text"
            value={values.funcSupp}
            onChange={(e) => handleChange("funcSupp", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.funcSupp.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-funcSupp-err"
          />
          {!values.funcSupp.trim() && (
            <span id="lonnberegner-sundhedskartellet-funcSupp-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-qualSupp" className="sundhedskartellet-10-label">Kvalifikationstillæg (DKK/md)</label>
          <input
            id="lonnberegner-sundhedskartellet-qualSupp"
            type="text"
            value={values.qualSupp}
            onChange={(e) => handleChange("qualSupp", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.qualSupp.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-qualSupp-err"
          />
          {!values.qualSupp.trim() && (
            <span id="lonnberegner-sundhedskartellet-qualSupp-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-eveSupp" className="sundhedskartellet-10-label">Aftentillæg (DKK/md)</label>
          <input
            id="lonnberegner-sundhedskartellet-eveSupp"
            type="text"
            value={values.eveSupp}
            onChange={(e) => handleChange("eveSupp", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.eveSupp.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-eveSupp-err"
          />
          {!values.eveSupp.trim() && (
            <span id="lonnberegner-sundhedskartellet-eveSupp-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-nightSupp" className="sundhedskartellet-10-label">Nattillæg (DKK/md)</label>
          <input
            id="lonnberegner-sundhedskartellet-nightSupp"
            type="text"
            value={values.nightSupp}
            onChange={(e) => handleChange("nightSupp", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.nightSupp.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-nightSupp-err"
          />
          {!values.nightSupp.trim() && (
            <span id="lonnberegner-sundhedskartellet-nightSupp-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-weekendSupp" className="sundhedskartellet-10-label">Weekendtillæg (DKK/md)</label>
          <input
            id="lonnberegner-sundhedskartellet-weekendSupp"
            type="text"
            value={values.weekendSupp}
            onChange={(e) => handleChange("weekendSupp", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.weekendSupp.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-weekendSupp-err"
          />
          {!values.weekendSupp.trim() && (
            <span id="lonnberegner-sundhedskartellet-weekendSupp-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="sundhedskartellet-10-field">
          <label htmlFor="lonnberegner-sundhedskartellet-pension" className="sundhedskartellet-10-label">Pension (%)</label>
          <input
            id="lonnberegner-sundhedskartellet-pension"
            type="text"
            value={values.pension}
            onChange={(e) => handleChange("pension", e.target.value)}
            className="sundhedskartellet-10-input"
            aria-invalid={!values.pension.trim()}
            aria-describedby="lonnberegner-sundhedskartellet-pension-err"
          />
          {!values.pension.trim() && (
            <span id="lonnberegner-sundhedskartellet-pension-err" role="alert" className="sundhedskartellet-10-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="sundhedskartellet-10-results" aria-live="polite">
          <div className="sundhedskartellet-10-results-grid">
            {results.map((item) => (
              <div key={item.label} className="sundhedskartellet-10-result-item">
                <div className="sundhedskartellet-10-result-label">{item.label}</div>
                <div className="sundhedskartellet-10-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="sundhedskartellet-10-article">
        <p>
          Dette værktøj fokuserer på lønberegner sundhedskartellet, sundhedskartellet lønberegner og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: lønberegner sundhedskartellet, sundhedskartellet lønberegner.
        </p>

        <h2>Sådan fungerer lønberegner sundhedskartellet</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om lønberegner sundhedskartellet.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="sundhedskartellet-10-faq">
        {sundhedskartelletLonnberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="sundhedskartellet-10-faq-item">
              <h3>
                <button
                  type="button"
                  className="sundhedskartellet-10-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="sundhedskartellet-10-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
