"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlNettoNaarBrutoCalculatorFaqs } from "./faq";
import "./style.css";

export default function NettoNaarBrutoCalculator() {
  const [desiredNet, setDesiredNet] = useState("");
  const [country, setCountry] = useState("NL");
  const [taxYear, setTaxYear] = useState("2026");
  const [frequency, setFrequency] = useState("monthly");
  const [age, setAge] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [taxCredit, setTaxCredit] = useState("");
  const [pensionPct, setPensionPct] = useState("");
  const [holidayPct, setHolidayPct] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("single");
  const [children, setChildren] = useState("");
  const [extraDeductions, setExtraDeductions] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const reqMsg = "Vul dit invoerveld volledig in";
  const isEmpty = (v: string) => v.trim() === "" || isNaN(Number(v)) || Number(v) < 0;

  const allValid = useMemo(() => {
    return (
      !isEmpty(desiredNet) &&
      Number(desiredNet) > 0 &&
      !isEmpty(age) &&
      Number(age) >= 15 &&
      !isEmpty(hoursPerWeek) &&
      Number(hoursPerWeek) > 0 &&
      !isEmpty(taxCredit) &&
      !isEmpty(pensionPct) &&
      !isEmpty(holidayPct) &&
      !isEmpty(children) &&
      !isEmpty(extraDeductions)
    );
  }, [desiredNet, age, hoursPerWeek, taxCredit, pensionPct, holidayPct, children, extraDeductions]);

  const result = useMemo(() => {
    if (!allValid) return null;

    const netInput = Number(desiredNet);
    const hrs = Number(hoursPerWeek);
    const ageVal = Number(age);
    const creditVal = Number(taxCredit);
    const pensVal = Number(pensionPct);
    const holVal = Number(holidayPct);
    const kids = Number(children);
    const dedVal = Number(extraDeductions);

    let targetAnnualNet = 0;
    if (frequency === "hourly") targetAnnualNet = netInput * hrs * 52;
    else if (frequency === "weekly") targetAnnualNet = netInput * 52;
    else if (frequency === "monthly") targetAnnualNet = netInput * 12;
    else targetAnnualNet = netInput;

    const calcNetFromGross = (annualGross: number) => {
      const pension = (annualGross * pensVal) / 100;
      const socialRate = country === "BE" ? 0.1307 : ageVal >= 67 ? 0.05 : 0.085;
      const social = annualGross * socialRate;
      const taxable = Math.max(0, annualGross - pension - social - dedVal);
      let tax = 0;
      if (country === "NL") {
        const b1 = taxYear === "2026" ? 38441 : 38098;
        const b2 = taxYear === "2026" ? 76817 : 75518;
        if (taxable <= b1) tax = taxable * (ageVal >= 67 ? 0.1792 : 0.3582);
        else if (taxable <= b2) tax = b1 * 0.3582 + (taxable - b1) * 0.3748;
        else tax = b1 * 0.3582 + (b2 - b1) * 0.3748 + (taxable - b2) * 0.495;
        tax = Math.max(0, tax - creditVal - (maritalStatus === "married" ? 450 : 0) - kids * 250);
      } else {
        if (taxable <= 15820) tax = taxable * 0.25;
        else if (taxable <= 27920) tax = 15820 * 0.25 + (taxable - 15820) * 0.4;
        else if (taxable <= 48320) tax = 15820 * 0.25 + 12100 * 0.4 + (taxable - 27920) * 0.45;
        else tax = 15820 * 0.25 + 12100 * 0.4 + 20400 * 0.45 + (taxable - 48320) * 0.5;
        tax = Math.max(0, tax - creditVal - (maritalStatus === "married" ? 800 : 0) - kids * 650);
      }
      const totalDed = tax + pension + social + dedVal;
      return { net: Math.max(0, annualGross - totalDed), tax, pension, social, totalDed };
    };

    // Binary search reverse calculation
    let low = targetAnnualNet;
    let high = targetAnnualNet * 2.8 + 10000;
    for (let i = 0; i < 40; i++) {
      const mid = (low + high) / 2;
      const res = calcNetFromGross(mid);
      if (res.net < targetAnnualNet) low = mid;
      else high = mid;
    }
    const reqAnnualGross = (low + high) / 2;
    const verify = calcNetFromGross(reqAnnualGross);
    const employerCost = reqAnnualGross * (country === "BE" ? 1.25 : 1.18) + (reqAnnualGross * holVal) / 100;

    return {
      reqAnnualGross,
      reqMonthlyGross: reqAnnualGross / 12,
      tax: verify.tax,
      totalDed: verify.totalDed,
      employerCost,
      verifiedNet: verify.net,
      netPct: reqAnnualGross > 0 ? (verify.net / reqAnnualGross) * 100 : 0,
      dedPct: reqAnnualGross > 0 ? (verify.totalDed / reqAnnualGross) * 100 : 0,
    };
  }, [allValid, desiredNet, country, taxYear, frequency, age, hoursPerWeek, taxCredit, pensionPct, holidayPct, maritalStatus, children, extraDeductions]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);

  const handleReset = () => {
    setDesiredNet("");
    setAge("");
    setHoursPerWeek("");
    setTaxCredit("");
    setPensionPct("");
    setHolidayPct("");
    setChildren("");
    setExtraDeductions("");
    setCopied(false);
  };

  return (
    <div className="netto-naar-bruto-calculator-1">
      <h1 className="netto-naar-bruto-calculator-2">
        Netto naar Bruto Calculator – Benodigd Brutosalaris Berekenen
      </h1>

      <section className="netto-naar-bruto-calculator-3" aria-label="Invoervelden netto naar bruto calculator">
        <div className="netto-naar-bruto-calculator-4">
          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-net" className="netto-naar-bruto-calculator-6">Gewenst nettosalaris (€)</label>
            <input id="nb-net" type="number" className="netto-naar-bruto-calculator-7" value={desiredNet} onChange={(e) => setDesiredNet(e.target.value)} placeholder="Bijv. 2800" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(desiredNet) || Number(desiredNet) <= 0 ? reqMsg : ""}</span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-country" className="netto-naar-bruto-calculator-6">Land</label>
            <select id="nb-country" className="netto-naar-bruto-calculator-7" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="NL">Nederland</option>
              <option value="BE">België (Vlaanderen)</option>
            </select>
            <span className="netto-naar-bruto-calculator-8"></span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-year" className="netto-naar-bruto-calculator-6">Belastingjaar</label>
            <select id="nb-year" className="netto-naar-bruto-calculator-7" value={taxYear} onChange={(e) => setTaxYear(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <span className="netto-naar-bruto-calculator-8"></span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-freq" className="netto-naar-bruto-calculator-6">Betaalfrequentie</label>
            <select id="nb-freq" className="netto-naar-bruto-calculator-7" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
              <option value="hourly">Per uur (uurloon)</option>
              <option value="weekly">Per week</option>
              <option value="monthly">Per maand</option>
              <option value="yearly">Per jaar</option>
            </select>
            <span className="netto-naar-bruto-calculator-8"></span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-age" className="netto-naar-bruto-calculator-6">Leeftijd (jaren)</label>
            <input id="nb-age" type="number" className="netto-naar-bruto-calculator-7" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Bijv. 32" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(age) || Number(age) < 15 ? reqMsg : ""}</span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-hours" className="netto-naar-bruto-calculator-6">Werkuren per week</label>
            <input id="nb-hours" type="number" className="netto-naar-bruto-calculator-7" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} placeholder="Bijv. 40" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(hoursPerWeek) || Number(hoursPerWeek) <= 0 ? reqMsg : ""}</span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-credit" className="netto-naar-bruto-calculator-6">Heffingskorting per jaar (€)</label>
            <input id="nb-credit" type="number" className="netto-naar-bruto-calculator-7" value={taxCredit} onChange={(e) => setTaxCredit(e.target.value)} placeholder="Bijv. 3000" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(taxCredit) ? reqMsg : ""}</span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-pension" className="netto-naar-bruto-calculator-6">Pensioenbijdrage (%)</label>
            <input id="nb-pension" type="number" className="netto-naar-bruto-calculator-7" value={pensionPct} onChange={(e) => setPensionPct(e.target.value)} placeholder="Bijv. 5" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(pensionPct) ? reqMsg : ""}</span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-holiday" className="netto-naar-bruto-calculator-6">Vakantiegeld (%)</label>
            <input id="nb-holiday" type="number" className="netto-naar-bruto-calculator-7" value={holidayPct} onChange={(e) => setHolidayPct(e.target.value)} placeholder="Bijv. 8" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(holidayPct) ? reqMsg : ""}</span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-marital" className="netto-naar-bruto-calculator-6">Burgerlijke staat</label>
            <select id="nb-marital" className="netto-naar-bruto-calculator-7" value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)}>
              <option value="single">Alleenstaand</option>
              <option value="married">Gehuwd / Samenwonend</option>
            </select>
            <span className="netto-naar-bruto-calculator-8"></span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-kids" className="netto-naar-bruto-calculator-6">Kinderen ten laste</label>
            <input id="nb-kids" type="number" className="netto-naar-bruto-calculator-7" value={children} onChange={(e) => setChildren(e.target.value)} placeholder="Bijv. 0" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(children) ? reqMsg : ""}</span>
          </div>

          <div className="netto-naar-bruto-calculator-5">
            <label htmlFor="nb-ded" className="netto-naar-bruto-calculator-6">Extra inhoudingen per jaar (€)</label>
            <input id="nb-ded" type="number" className="netto-naar-bruto-calculator-7" value={extraDeductions} onChange={(e) => setExtraDeductions(e.target.value)} placeholder="Bijv. 0" />
            <span className="netto-naar-bruto-calculator-8" role="alert">{isEmpty(extraDeductions) ? reqMsg : ""}</span>
          </div>
        </div>

        {result && (
          <div className="netto-naar-bruto-calculator-9" aria-live="polite">
            <h2 className="netto-naar-bruto-calculator-10">Automatisch Resultaat – Omgekeerde Berekening</h2>
            <div className="netto-naar-bruto-calculator-11">
              <div className="netto-naar-bruto-calculator-12">
                <span className="netto-naar-bruto-calculator-13">Benodigd bruto maandsalaris</span>
                <span className="netto-naar-bruto-calculator-14">{fmt(result.reqMonthlyGross)}</span>
              </div>
              <div className="netto-naar-bruto-calculator-12">
                <span className="netto-naar-bruto-calculator-13">Benodigd bruto jaarsalaris</span>
                <span className="netto-naar-bruto-calculator-14">{fmt(result.reqAnnualGross)}</span>
              </div>
              <div className="netto-naar-bruto-calculator-12">
                <span className="netto-naar-bruto-calculator-13">Geschatte belasting (jaar)</span>
                <span className="netto-naar-bruto-calculator-14">{fmt(result.tax)}</span>
              </div>
              <div className="netto-naar-bruto-calculator-12">
                <span className="netto-naar-bruto-calculator-13">Totale inhoudingen (jaar)</span>
                <span className="netto-naar-bruto-calculator-14">{fmt(result.totalDed)}</span>
              </div>
              <div className="netto-naar-bruto-calculator-12">
                <span className="netto-naar-bruto-calculator-13">Schatting werkgeverskosten</span>
                <span className="netto-naar-bruto-calculator-14">{fmt(result.employerCost)}</span>
              </div>
              <div className="netto-naar-bruto-calculator-12">
                <span className="netto-naar-bruto-calculator-13">Bruto-naar-netto verificatie</span>
                <span className="netto-naar-bruto-calculator-14">{fmt(result.verifiedNet)}</span>
              </div>
            </div>

            <div className="netto-naar-bruto-calculator-15">
              <div
                className="netto-naar-bruto-calculator-16"
                aria-label="Vergelijkingsdiagram bruto en netto"
                style={{
                  background: `conic-gradient(#0f2c59 0% ${result.netPct}%, #e65100 ${result.netPct}% 100%)`,
                }}
              />
              <ul className="netto-naar-bruto-calculator-17">
                <li className="netto-naar-bruto-calculator-18">
                  <span className="netto-naar-bruto-calculator-19" style={{ backgroundColor: "#0f2c59" }} />
                  Netto aandeel: {result.netPct.toFixed(1)}%
                </li>
                <li className="netto-naar-bruto-calculator-18">
                  <span className="netto-naar-bruto-calculator-19" style={{ backgroundColor: "#e65100" }} />
                  Belasting & Inhoudingen: {result.dedPct.toFixed(1)}%
                </li>
              </ul>
            </div>

            <div className="netto-naar-bruto-calculator-20">
              <button type="button" className="netto-naar-bruto-calculator-21" onClick={() => { navigator.clipboard.writeText(`Benodigd bruto per maand: ${fmt(result.reqMonthlyGross)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
                {copied ? "Gekopieerd!" : "Kopieer resultaat"}
              </button>
              <button type="button" className="netto-naar-bruto-calculator-22" onClick={() => window.print()}>Afdrukken</button>
              <button type="button" className="netto-naar-bruto-calculator-22" onClick={handleReset}>Opnieuw invullen</button>
            </div>
          </div>
        )}
      </section>

      <article className="netto-naar-bruto-calculator-23">
        <p className="netto-naar-bruto-calculator-25">
          Met onze geavanceerde <strong>netto naar bruto calculator</strong> bereken je direct vanuit je gewenste nettoloon welk brutosalaris daarvoor vereist is. Of je nu <strong>salaris netto naar bruto</strong> wilt controleren, een snelle <strong>netto bruto calculator</strong> nodig hebt, of exact wilt <strong>netto naar bruto berekenen</strong> voor een contractonderhandeling: de omgekeerde berekening geeft direct helderheid.
        </p>
        <p className="netto-naar-bruto-calculator-25">
          De tool ondersteunt zowel maandelijkse bedragen als <strong>netto bruto uurloon berekenen</strong> en is inzetbaar voor zowel Nederland als België. Dankzij de automatische verificatie weet je zeker dat het <strong>bruto berekenen uit netto</strong> resultaat nauwkeurig aansluit bij jouw persoonlijke situatie.
        </p>

        <div className="netto-naar-bruto-calculator-31">
          Automatisch reverse-calculation diagram voor omrekening netto naar bruto salaris.
        </div>

        <h2 className="netto-naar-bruto-calculator-24">Hoe werkt omrekenen van netto naar bruto?</h2>
        <p className="netto-naar-bruto-calculator-25">
          Bij het <strong>omrekenen van netto naar bruto</strong> zoekt het systeem via een slim rekenalgoritme exact het bruto bedrag waarvoor, na aftrek van belastingen, pensioen en sociale premies, jouw ingevoerde nettoloon overblijft. Dit is de snelste manier voor <strong>berekenen netto naar bruto</strong> en <strong>bereken van netto naar bruto</strong> zonder ingewikkelde tabellen te doorploegen.
        </p>

        <h2 className="netto-naar-bruto-calculator-24">Voordelen van deze loonberekening netto naar bruto</h2>
        <p className="netto-naar-bruto-calculator-25">
          Tijdens een sollicitatie helpt <strong>loonberekening netto naar bruto</strong> en <strong>netto berekenen naar bruto</strong> om gericht een realistische salariseis neer te leggen. Ook werkgevers gebruiken <strong>netto bruto loon berekenen</strong> en <strong>netto bruto salaris berekenen</strong> om een eerlijk aanbod te doen inclusief schatting van de werkgeverskosten.
        </p>

        <h2 className="netto-naar-bruto-calculator-24">Salaris berekenen netto naar bruto in de praktijk</h2>
        <p className="netto-naar-bruto-calculator-25">
          Of je nu zoekt naar <strong>omrekenen netto bruto</strong>, <strong>omrekening netto naar bruto</strong> of <strong>netto naar bruto salaris berekenen</strong>: onze calculator verwerkt zowel <strong>netto omrekenen naar bruto</strong> als <strong>netto salaris naar bruto omrekenen</strong> met één vloeiende ervaring.
        </p>

        <h2 className="netto-naar-bruto-calculator-24">Bruto salaris berekenen en verificatie</h2>
        <p className="netto-naar-bruto-calculator-25">
          Zodra alle invoervelden compleet zijn, zie je direct jouw <strong>omrekenen netto naar bruto salaris</strong> en <strong>salaris van netto naar bruto berekenen</strong> uitkomst. De ingebouwde check maakt <strong>bereken bruto salaris</strong>, <strong>bruto berekening</strong> en <strong>bruto salaris berekenen</strong> volledig betrouwbaar.
        </p>
      </article>

      <div className="maintenance-1">
        <p>Deze calculators en tools kunnen ook nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/nl/bruto-netto-calculator">Bruto Netto Calculator</a>
              <a href="/nl/vakantiegeld-calculator">Vakantiegeld Calculator</a>
              <a href="/nl/bruto-netto-calculator-pensioen">Bruto Netto Calculator Pensioen</a>
              <a href="/nl/salaris-calculator-bouw">Salaris Calculator Bouw</a>
              <a href="/nl/datum-calculator">Datum Calculator</a>
              <a href="/nl/tijd-calculator">Tijd Calculator</a>
              <a href="/nl/werkuren-calculator">Werkuren Calculator</a>
              <a href="/nl/exacte-tijd-met-seconden">Exacte Tijd met Seconden</a>
            `),
          }}
        />
      </div>

      <section className="netto-naar-bruto-calculator-26" aria-label="Veelgestelde vragen">
        <h2 className="netto-naar-bruto-calculator-24">Veelgestelde vragen (FAQ)</h2>
        {nlNettoNaarBrutoCalculatorFaqs.map((faq, idx) => (
          <div key={idx} className="netto-naar-bruto-calculator-27">
            <h3 className="netto-naar-bruto-calculator-28">
              <button
                type="button"
                className="netto-naar-bruto-calculator-29"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="netto-naar-bruto-calculator-30">{faq.answer}</div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
