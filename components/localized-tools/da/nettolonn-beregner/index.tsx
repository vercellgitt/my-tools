"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nettolonnBeregnerFaqs } from "./faq";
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

export default function NettolonnBeregnerTool() {
  const [values, setValues] = useState<Record<string, string>>({ gross: "", taxYear: "", municipality: "", churchTax: "", age: "", withholdingRate: "", monthlyDeduction: "", pension: "", atp: "", amBidrag: "", bonus: "", freeChoice: "", taxCardType: "", payPeriod: "" });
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

    const gross = parseFloat(values.gross) || 0;
    const church = parseFloat(values.churchTax) || 0;
    const pensionPct = parseFloat(values.pension) || 0;
    const atp = parseFloat(values.atp) || 0;
    const amPct = parseFloat(values.amBidrag) || 8;
    const bonus = parseFloat(values.bonus) || 0;
    const freePct = parseFloat(values.freeChoice) || 0;
    const deduction = parseFloat(values.monthlyDeduction) || 0;
    const rate = parseFloat(values.withholdingRate) || 37;
    const totalGross = gross + bonus + (gross * freePct) / 100;
    const pensionAmt = (gross * pensionPct) / 100;
    const amAmt = Math.max(0, (totalGross - pensionAmt - atp) * (amPct / 100));
    const taxable = Math.max(0, totalGross - pensionAmt - atp - amAmt - deduction);
    const aTax = taxable * ((rate + church * 0.1) / 100);
    const totalTax = amAmt + aTax;
    const netMonthly = Math.max(0, totalGross - pensionAmt - atp - totalTax);
    const effRate = totalGross > 0 ? (totalTax / totalGross) * 100 : 0;
    results = [
      { label: "Nettoløn pr. måned", value: fmt(netMonthly) },
      { label: "Nettoløn pr. år", value: fmt(netMonthly * 12) },
      { label: "AM-bidrag", value: fmt(amAmt) },
      { label: "A-skat", value: fmt(aTax) },
      { label: "Samlet skat", value: fmt(totalTax) },
      { label: "Effektiv skatteprocent", value: effRate.toFixed(1) + "%" },
      { label: "Pension", value: fmt(pensionAmt) },
      { label: "Samlede fradrag", value: fmt(deduction + atp) },
      { label: "Brutto/netto oversigt", value: fmt(totalGross) + " / " + fmt(netMonthly) }
    ];
        
    return results;
  }, [allComplete, values]);

  const sanitizedLinks = useMemo(
    () =>
      DOMPurify.sanitize(`
        <a href="/da/lonnberegner">Lonnberegner</a>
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
    <section className="nettolonberegner-1-wrap" aria-label="Nettoløn beregner">
      <h1 className="nettolonberegner-1-h1">Nettoløn beregner – Beregn løn efter skat</h1>

      <div className="nettolonberegner-1-grid">
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-gross" className="nettolonberegner-1-label">Bruttoløn (DKK)</label>
          <input
            id="nettolonn-beregner-gross"
            type="text"
            value={values.gross}
            onChange={(e) => handleChange("gross", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.gross.trim()}
            aria-describedby="nettolonn-beregner-gross-err"
          />
          {!values.gross.trim() && (
            <span id="nettolonn-beregner-gross-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-taxYear" className="nettolonberegner-1-label">Skatteår (f.eks. 2026)</label>
          <input
            id="nettolonn-beregner-taxYear"
            type="text"
            value={values.taxYear}
            onChange={(e) => handleChange("taxYear", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.taxYear.trim()}
            aria-describedby="nettolonn-beregner-taxYear-err"
          />
          {!values.taxYear.trim() && (
            <span id="nettolonn-beregner-taxYear-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-municipality" className="nettolonberegner-1-label">Kommune (skat % f.eks. 25)</label>
          <input
            id="nettolonn-beregner-municipality"
            type="text"
            value={values.municipality}
            onChange={(e) => handleChange("municipality", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.municipality.trim()}
            aria-describedby="nettolonn-beregner-municipality-err"
          />
          {!values.municipality.trim() && (
            <span id="nettolonn-beregner-municipality-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-churchTax" className="nettolonberegner-1-label">Kirkeskat (%)</label>
          <input
            id="nettolonn-beregner-churchTax"
            type="text"
            value={values.churchTax}
            onChange={(e) => handleChange("churchTax", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.churchTax.trim()}
            aria-describedby="nettolonn-beregner-churchTax-err"
          />
          {!values.churchTax.trim() && (
            <span id="nettolonn-beregner-churchTax-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-age" className="nettolonberegner-1-label">Alder</label>
          <input
            id="nettolonn-beregner-age"
            type="text"
            value={values.age}
            onChange={(e) => handleChange("age", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.age.trim()}
            aria-describedby="nettolonn-beregner-age-err"
          />
          {!values.age.trim() && (
            <span id="nettolonn-beregner-age-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-withholdingRate" className="nettolonberegner-1-label">Trækprocent (%)</label>
          <input
            id="nettolonn-beregner-withholdingRate"
            type="text"
            value={values.withholdingRate}
            onChange={(e) => handleChange("withholdingRate", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.withholdingRate.trim()}
            aria-describedby="nettolonn-beregner-withholdingRate-err"
          />
          {!values.withholdingRate.trim() && (
            <span id="nettolonn-beregner-withholdingRate-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-monthlyDeduction" className="nettolonberegner-1-label">Månedsfradrag (DKK)</label>
          <input
            id="nettolonn-beregner-monthlyDeduction"
            type="text"
            value={values.monthlyDeduction}
            onChange={(e) => handleChange("monthlyDeduction", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.monthlyDeduction.trim()}
            aria-describedby="nettolonn-beregner-monthlyDeduction-err"
          />
          {!values.monthlyDeduction.trim() && (
            <span id="nettolonn-beregner-monthlyDeduction-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-pension" className="nettolonberegner-1-label">Pension (%)</label>
          <input
            id="nettolonn-beregner-pension"
            type="text"
            value={values.pension}
            onChange={(e) => handleChange("pension", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.pension.trim()}
            aria-describedby="nettolonn-beregner-pension-err"
          />
          {!values.pension.trim() && (
            <span id="nettolonn-beregner-pension-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-atp" className="nettolonberegner-1-label">ATP-bidrag (DKK)</label>
          <input
            id="nettolonn-beregner-atp"
            type="text"
            value={values.atp}
            onChange={(e) => handleChange("atp", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.atp.trim()}
            aria-describedby="nettolonn-beregner-atp-err"
          />
          {!values.atp.trim() && (
            <span id="nettolonn-beregner-atp-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-amBidrag" className="nettolonberegner-1-label">AM-bidrag (%)</label>
          <input
            id="nettolonn-beregner-amBidrag"
            type="text"
            value={values.amBidrag}
            onChange={(e) => handleChange("amBidrag", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.amBidrag.trim()}
            aria-describedby="nettolonn-beregner-amBidrag-err"
          />
          {!values.amBidrag.trim() && (
            <span id="nettolonn-beregner-amBidrag-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-bonus" className="nettolonberegner-1-label">Bonus (DKK)</label>
          <input
            id="nettolonn-beregner-bonus"
            type="text"
            value={values.bonus}
            onChange={(e) => handleChange("bonus", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.bonus.trim()}
            aria-describedby="nettolonn-beregner-bonus-err"
          />
          {!values.bonus.trim() && (
            <span id="nettolonn-beregner-bonus-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-freeChoice" className="nettolonberegner-1-label">Fritvalgskonto (%)</label>
          <input
            id="nettolonn-beregner-freeChoice"
            type="text"
            value={values.freeChoice}
            onChange={(e) => handleChange("freeChoice", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.freeChoice.trim()}
            aria-describedby="nettolonn-beregner-freeChoice-err"
          />
          {!values.freeChoice.trim() && (
            <span id="nettolonn-beregner-freeChoice-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-taxCardType" className="nettolonberegner-1-label">Skattekort type (Hovedkort/Bikort)</label>
          <input
            id="nettolonn-beregner-taxCardType"
            type="text"
            value={values.taxCardType}
            onChange={(e) => handleChange("taxCardType", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.taxCardType.trim()}
            aria-describedby="nettolonn-beregner-taxCardType-err"
          />
          {!values.taxCardType.trim() && (
            <span id="nettolonn-beregner-taxCardType-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
        <div className="nettolonberegner-1-field">
          <label htmlFor="nettolonn-beregner-payPeriod" className="nettolonberegner-1-label">Lønperiode (Måned/År)</label>
          <input
            id="nettolonn-beregner-payPeriod"
            type="text"
            value={values.payPeriod}
            onChange={(e) => handleChange("payPeriod", e.target.value)}
            className="nettolonberegner-1-input"
            aria-invalid={!values.payPeriod.trim()}
            aria-describedby="nettolonn-beregner-payPeriod-err"
          />
          {!values.payPeriod.trim() && (
            <span id="nettolonn-beregner-payPeriod-err" role="alert" className="nettolonberegner-1-warning">
              Please complete your input
            </span>
          )}
        </div>
      </div>

      {allComplete && results.length > 0 && (
        <div className="nettolonberegner-1-results" aria-live="polite">
          <div className="nettolonberegner-1-results-grid">
            {results.map((item) => (
              <div key={item.label} className="nettolonberegner-1-result-item">
                <div className="nettolonberegner-1-result-label">{item.label}</div>
                <div className="nettolonberegner-1-result-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <article className="nettolonberegner-1-article">
        <p>
          Dette værktøj fokuserer på nettoløn beregner, beregn løn efter skat, beregn din løn efter skat, beregn løn skat, beregn min løn efter skat og giver automatiske beregninger uden knapper eller standardtal.
        </p>
        <p>
          Alle nøgleord i denne oversigt omfatter: nettoløn beregner, beregn løn efter skat, beregn din løn efter skat, beregn løn skat, beregn min løn efter skat, beregn månedsløn efter skat, beregn nettoløn, beregn skat af løn, beregn skat løn, beregn udbetaling af løn, beregn udbetaling løn, beregne løn efter skat, beregne nettoløn, beregning af løn efter skat, beregning af nettoløn, løn beregner efter skat, løn beregner skat, løn efter skat beregn, skat beregn løn, skat løn beregner, skat beregning af løn.
        </p>

        <h2>Sådan fungerer nettoløn beregner</h2>
        <p>Udfyld alle felter for at se øjeblikkelige resultater baseret på danske forhold.</p>
        <p>Manglende felter viser straks en rød advarsel under det pågældende inputfelt.</p>

        <h2>Skat, pension og lønstruktur</h2>
        <p>Beregningsmodellen tager højde for bruttoløn, fradrag, pension og eventuelle tillæg.</p>
        <p>Sammenlign din løn på tværs af perioder og overenskomster.</p>

        <h2>Fordele ved automatisk beregning</h2>
        <p>Hurtig indlæsning, høj tilgængelighed og fuld gennemsigtighed uden unødvendige trin.</p>
        <p>Ideelt til lønforhandling, budgetlægning og karriereplanlægning.</p>

        <h2>Ofte stillede spørgsmål og vejledning</h2>
        <p>Brug FAQ-sektionen herunder til at få svar på specifikke spørgsmål om nettoløn beregner.</p>
        <p>Tjek altid dine endelige tal op imod officielle satser.</p>
      </article>

      <div className="maintenance-1">
        <p>Disse beregnere og værktøjer kan også være nyttige:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="nettolonberegner-1-faq">
        {nettolonnBeregnerFaqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question} className="nettolonberegner-1-faq-item">
              <h3>
                <button
                  type="button"
                  className="nettolonberegner-1-faq-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  {faq.question}
                </button>
              </h3>
              {isOpen && <div className="nettolonberegner-1-faq-answer">{faq.answer}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
