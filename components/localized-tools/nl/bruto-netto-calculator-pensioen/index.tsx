"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlBrutoNettoCalculatorPensioenFaqs } from "./faq";
import "./style.css";

export default function BrutoNettoCalculatorPensioen() {
  const [grossPension, setGrossPension] = useState("");
  const [frequency, setFrequency] = useState("monthly");
  const [age, setAge] = useState("");
  const [retirementAge, setRetirementAge] = useState("");
  const [country, setCountry] = useState("NL");
  const [taxYear, setTaxYear] = useState("2026");
  const [statePension, setStatePension] = useState("");
  const [occupationalPension, setOccupationalPension] = useState("");
  const [extraPension, setExtraPension] = useState("");
  const [taxCredits, setTaxCredits] = useState("");
  const [healthInsurance, setHealthInsurance] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const reqMsg = "Vul dit invoerveld volledig in";
  const isEmpty = (v: string) => v.trim() === "" || isNaN(Number(v)) || Number(v) < 0;

  const allValid = useMemo(() => {
    return (
      !isEmpty(grossPension) &&
      !isEmpty(age) &&
      !isEmpty(retirementAge) &&
      !isEmpty(statePension) &&
      !isEmpty(occupationalPension) &&
      !isEmpty(extraPension) &&
      !isEmpty(taxCredits) &&
      !isEmpty(healthInsurance)
    );
  }, [grossPension, age, retirementAge, statePension, occupationalPension, extraPension, taxCredits, healthInsurance]);

  const result = useMemo(() => {
    if (!allValid) return null;
    const gp = Number(grossPension);
    const mult = frequency === "monthly" ? 12 : 1;
    const totalAnnualGross =
      gp * mult +
      Number(statePension) * 12 +
      Number(occupationalPension) * 12 +
      Number(extraPension) * 12;

    const socialRate = country === "NL" ? 0.0526 : 0.0555;
    const socialDeductions = totalAnnualGross * socialRate;
    const taxRate = country === "NL" ? 0.19 : 0.24;
    const taxDeductions = Math.max(0, totalAnnualGross * taxRate - Number(taxCredits));
    const annualHealth = Number(healthInsurance) * 12;

    const totalNetAnnual = Math.max(0, totalAnnualGross - socialDeductions - taxDeductions - annualHealth);
    const monthlyNet = totalNetAnnual / 12;
    const effectiveRate = totalAnnualGross > 0 ? ((socialDeductions + taxDeductions) / totalAnnualGross) * 100 : 0;

    const netShare = totalAnnualGross > 0 ? (totalNetAnnual / totalAnnualGross) * 100 : 0;
    const taxShare = totalAnnualGross > 0 ? (taxDeductions / totalAnnualGross) * 100 : 0;

    return {
      totalAnnualGross,
      totalNetAnnual,
      monthlyNet,
      taxDeductions,
      socialDeductions,
      effectiveRate,
      netShare,
      taxShare,
    };
  }, [allValid, grossPension, frequency, country, statePension, occupationalPension, extraPension, taxCredits, healthInsurance]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);

  const handleReset = () => {
    setGrossPension("");
    setAge("");
    setRetirementAge("");
    setStatePension("");
    setOccupationalPension("");
    setExtraPension("");
    setTaxCredits("");
    setHealthInsurance("");
    setCopied(false);
  };

  return (
    <div className="bruto-netto-calculator-pensioen-1">
      <h1 className="bruto-netto-calculator-pensioen-2">
        Bruto Netto Calculator Pensioen – Direct Netto Pensioen Berekenen
      </h1>

      <section className="bruto-netto-calculator-pensioen-3" aria-label="Invoervelden pensioen calculator">
        <div className="bruto-netto-calculator-pensioen-4">
          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-gp" className="bruto-netto-calculator-pensioen-6">Bruto pensioen (€)</label>
            <input id="pen-gp" type="number" className="bruto-netto-calculator-pensioen-7" value={grossPension} onChange={(e) => setGrossPension(e.target.value)} placeholder="Bijv. 1800" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(grossPension) ? reqMsg : ""}</span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-freq" className="bruto-netto-calculator-pensioen-6">Periode</label>
            <select id="pen-freq" className="bruto-netto-calculator-pensioen-7" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
              <option value="monthly">Per maand</option>
              <option value="yearly">Per jaar</option>
            </select>
            <span className="bruto-netto-calculator-pensioen-8"></span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-age" className="bruto-netto-calculator-pensioen-6">Huidige leeftijd</label>
            <input id="pen-age" type="number" className="bruto-netto-calculator-pensioen-7" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Bijv. 67" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(age) ? reqMsg : ""}</span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-rage" className="bruto-netto-calculator-pensioen-6">Pensioenleeftijd</label>
            <input id="pen-rage" type="number" className="bruto-netto-calculator-pensioen-7" value={retirementAge} onChange={(e) => setRetirementAge(e.target.value)} placeholder="Bijv. 67" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(retirementAge) ? reqMsg : ""}</span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-country" className="bruto-netto-calculator-pensioen-6">Land</label>
            <select id="pen-country" className="bruto-netto-calculator-pensioen-7" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="NL">Nederland</option>
              <option value="BE">België</option>
            </select>
            <span className="bruto-netto-calculator-pensioen-8"></span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-year" className="bruto-netto-calculator-pensioen-6">Belastingjaar</label>
            <select id="pen-year" className="bruto-netto-calculator-pensioen-7" value={taxYear} onChange={(e) => setTaxYear(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <span className="bruto-netto-calculator-pensioen-8"></span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-aow" className="bruto-netto-calculator-pensioen-6">AOW / Wettelijk pensioen p/m (€)</label>
            <input id="pen-aow" type="number" className="bruto-netto-calculator-pensioen-7" value={statePension} onChange={(e) => setStatePension(e.target.value)} placeholder="Bijv. 1400" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(statePension) ? reqMsg : ""}</span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-occ" className="bruto-netto-calculator-pensioen-6">Aanvullend bedrijfspensioen p/m (€)</label>
            <input id="pen-occ" type="number" className="bruto-netto-calculator-pensioen-7" value={occupationalPension} onChange={(e) => setOccupationalPension(e.target.value)} placeholder="Bijv. 600" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(occupationalPension) ? reqMsg : ""}</span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-ext" className="bruto-netto-calculator-pensioen-6">Extra pensioeninkomen p/m (€)</label>
            <input id="pen-ext" type="number" className="bruto-netto-calculator-pensioen-7" value={extraPension} onChange={(e) => setExtraPension(e.target.value)} placeholder="Bijv. 0" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(extraPension) ? reqMsg : ""}</span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-cred" className="bruto-netto-calculator-pensioen-6">Heffingskortingen per jaar (€)</label>
            <input id="pen-cred" type="number" className="bruto-netto-calculator-pensioen-7" value={taxCredits} onChange={(e) => setTaxCredits(e.target.value)} placeholder="Bijv. 1600" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(taxCredits) ? reqMsg : ""}</span>
          </div>

          <div className="bruto-netto-calculator-pensioen-5">
            <label htmlFor="pen-health" className="bruto-netto-calculator-pensioen-6">Zorgverzekering inhouding p/m (€)</label>
            <input id="pen-health" type="number" className="bruto-netto-calculator-pensioen-7" value={healthInsurance} onChange={(e) => setHealthInsurance(e.target.value)} placeholder="Bijv. 145" />
            <span className="bruto-netto-calculator-pensioen-8" role="alert">{isEmpty(healthInsurance) ? reqMsg : ""}</span>
          </div>
        </div>

        {result && (
          <div className="bruto-netto-calculator-pensioen-9" aria-live="polite">
            <h2 className="bruto-netto-calculator-pensioen-10">Automatisch Resultaat – Pensioen Overzicht</h2>
            <div className="bruto-netto-calculator-pensioen-11">
              <div className="bruto-netto-calculator-pensioen-12">
                <span className="bruto-netto-calculator-pensioen-13">Netto maandpensioen</span>
                <span className="bruto-netto-calculator-pensioen-14">{fmt(result.monthlyNet)}</span>
              </div>
              <div className="bruto-netto-calculator-pensioen-12">
                <span className="bruto-netto-calculator-pensioen-13">Netto jaarpensioen</span>
                <span className="bruto-netto-calculator-pensioen-14">{fmt(result.totalNetAnnual)}</span>
              </div>
              <div className="bruto-netto-calculator-pensioen-12">
                <span className="bruto-netto-calculator-pensioen-13">Bruto jaarpensioen</span>
                <span className="bruto-netto-calculator-pensioen-14">{fmt(result.totalAnnualGross)}</span>
              </div>
              <div className="bruto-netto-calculator-pensioen-12">
                <span className="bruto-netto-calculator-pensioen-13">Pensioenbelasting (jaar)</span>
                <span className="bruto-netto-calculator-pensioen-14">{fmt(result.taxDeductions)}</span>
              </div>
              <div className="bruto-netto-calculator-pensioen-12">
                <span className="bruto-netto-calculator-pensioen-13">Sociale bijdragen (jaar)</span>
                <span className="bruto-netto-calculator-pensioen-14">{fmt(result.socialDeductions)}</span>
              </div>
              <div className="bruto-netto-calculator-pensioen-12">
                <span className="bruto-netto-calculator-pensioen-13">Effectief tarief</span>
                <span className="bruto-netto-calculator-pensioen-14">{result.effectiveRate.toFixed(1)}%</span>
              </div>
            </div>

            <div className="bruto-netto-calculator-pensioen-15">
              <div
                className="bruto-netto-calculator-pensioen-16"
                aria-label="Pensioen verdelingsdiagram"
                style={{
                  background: `conic-gradient(#0f2c59 0% ${result.netShare}%, #e65100 ${result.netShare}% ${result.netShare + result.taxShare}%, #64748b ${result.netShare + result.taxShare}% 100%)`,
                }}
              />
              <ul className="bruto-netto-calculator-pensioen-17">
                <li className="bruto-netto-calculator-pensioen-18">
                  <span className="bruto-netto-calculator-pensioen-19" style={{ backgroundColor: "#0f2c59" }} />
                  Netto pensioen: {result.netShare.toFixed(1)}%
                </li>
                <li className="bruto-netto-calculator-pensioen-18">
                  <span className="bruto-netto-calculator-pensioen-19" style={{ backgroundColor: "#e65100" }} />
                  Belasting: {result.taxShare.toFixed(1)}%
                </li>
              </ul>
            </div>

            <div className="bruto-netto-calculator-pensioen-20">
              <button type="button" className="bruto-netto-calculator-pensioen-21" onClick={() => { navigator.clipboard.writeText(`Netto maandpensioen: ${fmt(result.monthlyNet)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
                {copied ? "Gekopieerd!" : "Kopieer resultaat"}
              </button>
              <button type="button" className="bruto-netto-calculator-pensioen-22" onClick={() => window.print()}>Afdrukken</button>
              <button type="button" className="bruto-netto-calculator-pensioen-22" onClick={handleReset}>Opnieuw invullen</button>
            </div>
          </div>
        )}
      </section>

      <article className="bruto-netto-calculator-pensioen-23">
        <p className="bruto-netto-calculator-pensioen-25">
          Met de <strong>bruto netto calculator pensioen</strong> bereken je snel en nauwkeurig wat je maandelijks en jaarlijks netto overhoudt van je pensioeninkomen. Of je nu AOW ontvangt in Nederland of een wettelijk pensioen in België, deze <strong>calculator bruto netto pensioen</strong> geeft direct overzicht.
        </p>

        <div className="bruto-netto-calculator-pensioen-31">
          Duidelijke grafiek en uitsplitsing van je totale pensioeninkomen.
        </div>

        <h2 className="bruto-netto-calculator-pensioen-24">Hoe werkt bruto netto pensioen berekenen?</h2>
        <p className="bruto-netto-calculator-pensioen-25">
          Vul je bruto pensioen, AOW of wettelijk pensioen, bedrijfspensioen en eventuele aanvullende inkomsten in. Zodra alle velden compleet zijn, zie je automatisch jouw netto maandpensioen en jaarpensioen.
        </p>

        <h2 className="bruto-netto-calculator-pensioen-24">Belasting en Zvw-bijdrage na pensioen</h2>
        <p className="bruto-netto-calculator-pensioen-25">
          Na het bereiken van de pensioenleeftijd gelden aangepaste belastingtarieven, maar blijf je rekening houden met zorgbijdragen en eventuele solidariteitsinhoudingen.
        </p>

        <h2 className="bruto-netto-calculator-pensioen-24">Meerdere pensioenpijlers combineren</h2>
        <p className="bruto-netto-calculator-pensioen-25">
          Door staatspensioen, bedrijfspensioen en extra lijfrentes apart op te geven krijg je een compleet beeld van jouw totale besteedbare inkomen na je loopbaan.
        </p>

        <h2 className="bruto-netto-calculator-pensioen-24">Financiële rust door vooraf plannen</h2>
        <p className="bruto-netto-calculator-pensioen-25">
          Met een betrouwbaar overzicht voorkom je financiële verrassingen na je pensioendatum en kun je tijdig bijsturen met aanvullend sparen of beleggen.
        </p>
      </article>

      <div className="maintenance-1">
        <p>Deze calculators en tools kunnen ook nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/nl/bruto-netto-calculator">Bruto Netto Calculator</a>
              <a href="/nl/netto-naar-bruto-calculator">Netto naar Bruto Calculator</a>
              <a href="/nl/vakantiegeld-calculator">Vakantiegeld Calculator</a>
              <a href="/nl/salaris-calculator-bouw">Salaris Calculator Bouw</a>
              <a href="/nl/datum-calculator">Datum Calculator</a>
              <a href="/nl/tijd-calculator">Tijd Calculator</a>
              <a href="/nl/werkuren-calculator">Werkuren Calculator</a>
              <a href="/nl/exacte-tijd-met-seconden">Exacte Tijd met Seconden</a>
            `),
          }}
        />
      </div>

      <section className="bruto-netto-calculator-pensioen-26" aria-label="Veelgestelde vragen">
        <h2 className="bruto-netto-calculator-pensioen-24">Veelgestelde vragen (FAQ)</h2>
        {nlBrutoNettoCalculatorPensioenFaqs.map((faq, idx) => (
          <div key={idx} className="bruto-netto-calculator-pensioen-27">
            <h3 className="bruto-netto-calculator-pensioen-28">
              <button type="button" className="bruto-netto-calculator-pensioen-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="bruto-netto-calculator-pensioen-30">{faq.answer}</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
