"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlVakantiegeldCalculatorFaqs } from "./faq";
import "./style.css";

export default function VakantiegeldCalculator() {
  const [monthlyGross, setMonthlyGross] = useState("");
  const [holidayPct, setHolidayPct] = useState("");
  const [monthsWorked, setMonthsWorked] = useState("");
  const [workingDays, setWorkingDays] = useState("");
  const [taxYear, setTaxYear] = useState("2026");
  const [country, setCountry] = useState("NL");
  const [taxRate, setTaxRate] = useState("");
  const [alreadyPaid, setAlreadyPaid] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const reqMsg = "Vul dit invoerveld volledig in";
  const isEmpty = (v: string) => v.trim() === "" || isNaN(Number(v)) || Number(v) < 0;

  const allValid = useMemo(() => {
    return (
      !isEmpty(monthlyGross) &&
      Number(monthlyGross) > 0 &&
      !isEmpty(holidayPct) &&
      Number(holidayPct) > 0 &&
      !isEmpty(monthsWorked) &&
      Number(monthsWorked) >= 0 &&
      Number(monthsWorked) <= 12 &&
      !isEmpty(workingDays) &&
      !isEmpty(taxRate) &&
      !isEmpty(alreadyPaid)
    );
  }, [monthlyGross, holidayPct, monthsWorked, workingDays, taxRate, alreadyPaid]);

  const result = useMemo(() => {
    if (!allValid) return null;
    const mg = Number(monthlyGross);
    const pct = Number(holidayPct);
    const mw = Number(monthsWorked);
    const tr = Number(taxRate);
    const paid = Number(alreadyPaid);

    const grossHoliday = (mg * mw * pct) / 100;
    const holidayTax = (grossHoliday * tr) / 100;
    const netHoliday = Math.max(0, grossHoliday - holidayTax);
    const monthlySavings = (mg * pct) / 100;
    const annualHoliday = (mg * 12 * pct) / 100;
    const remainingHoliday = Math.max(0, grossHoliday - paid);
    const totalAnnualIncome = mg * 12 + annualHoliday;

    return {
      grossHoliday,
      netHoliday,
      holidayTax,
      monthlySavings,
      annualHoliday,
      remainingHoliday,
      totalAnnualIncome,
    };
  }, [allValid, monthlyGross, holidayPct, monthsWorked, taxRate, alreadyPaid]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);

  const handleReset = () => {
    setMonthlyGross("");
    setHolidayPct("");
    setMonthsWorked("");
    setWorkingDays("");
    setTaxRate("");
    setAlreadyPaid("");
    setCopied(false);
  };

  return (
    <div className="vakantiegeld-calculator-1">
      <h1 className="vakantiegeld-calculator-2">
        Vakantiegeld Calculator – Bruto & Netto Vakantiegeld Berekenen
      </h1>

      <section className="vakantiegeld-calculator-3" aria-label="Invoervelden vakantiegeld calculator">
        <div className="vakantiegeld-calculator-4">
          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-mg" className="vakantiegeld-calculator-6">Bruto maandsalaris (€)</label>
            <input id="vg-mg" type="number" className="vakantiegeld-calculator-7" value={monthlyGross} onChange={(e) => setMonthlyGross(e.target.value)} placeholder="Bijv. 3000" />
            <span className="vakantiegeld-calculator-8" role="alert">{isEmpty(monthlyGross) || Number(monthlyGross) <= 0 ? reqMsg : ""}</span>
          </div>

          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-pct" className="vakantiegeld-calculator-6">Vakantiegeld percentage (%)</label>
            <input id="vg-pct" type="number" className="vakantiegeld-calculator-7" value={holidayPct} onChange={(e) => setHolidayPct(e.target.value)} placeholder="Bijv. 8" />
            <span className="vakantiegeld-calculator-8" role="alert">{isEmpty(holidayPct) || Number(holidayPct) <= 0 ? reqMsg : ""}</span>
          </div>

          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-mw" className="vakantiegeld-calculator-6">Gewerkte maanden (0 - 12)</label>
            <input id="vg-mw" type="number" className="vakantiegeld-calculator-7" value={monthsWorked} onChange={(e) => setMonthsWorked(e.target.value)} placeholder="Bijv. 12" />
            <span className="vakantiegeld-calculator-8" role="alert">{isEmpty(monthsWorked) || Number(monthsWorked) > 12 ? reqMsg : ""}</span>
          </div>

          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-wd" className="vakantiegeld-calculator-6">Gewerkte dagen per week</label>
            <input id="vg-wd" type="number" className="vakantiegeld-calculator-7" value={workingDays} onChange={(e) => setWorkingDays(e.target.value)} placeholder="Bijv. 5" />
            <span className="vakantiegeld-calculator-8" role="alert">{isEmpty(workingDays) ? reqMsg : ""}</span>
          </div>

          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-year" className="vakantiegeld-calculator-6">Belastingjaar</label>
            <select id="vg-year" className="vakantiegeld-calculator-7" value={taxYear} onChange={(e) => setTaxYear(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <span className="vakantiegeld-calculator-8"></span>
          </div>

          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-country" className="vakantiegeld-calculator-6">Land</label>
            <select id="vg-country" className="vakantiegeld-calculator-7" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="NL">Nederland</option>
              <option value="BE">België</option>
            </select>
            <span className="vakantiegeld-calculator-8"></span>
          </div>

          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-tax" className="vakantiegeld-calculator-6">Belastingtarief / Bijzonder tarief (%)</label>
            <input id="vg-tax" type="number" className="vakantiegeld-calculator-7" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} placeholder="Bijv. 37" />
            <span className="vakantiegeld-calculator-8" role="alert">{isEmpty(taxRate) ? reqMsg : ""}</span>
          </div>

          <div className="vakantiegeld-calculator-5">
            <label htmlFor="vg-paid" className="vakantiegeld-calculator-6">Reeds uitbetaald vakantiegeld (€)</label>
            <input id="vg-paid" type="number" className="vakantiegeld-calculator-7" value={alreadyPaid} onChange={(e) => setAlreadyPaid(e.target.value)} placeholder="Bijv. 0" />
            <span className="vakantiegeld-calculator-8" role="alert">{isEmpty(alreadyPaid) ? reqMsg : ""}</span>
          </div>
        </div>

        {result && (
          <div className="vakantiegeld-calculator-9" aria-live="polite">
            <h2 className="vakantiegeld-calculator-10">Automatisch Resultaat – Vakantiegeld Overzicht</h2>
            <div className="vakantiegeld-calculator-11">
              <div className="vakantiegeld-calculator-12">
                <span className="vakantiegeld-calculator-13">Bruto vakantiegeld</span>
                <span className="vakantiegeld-calculator-14">{fmt(result.grossHoliday)}</span>
              </div>
              <div className="vakantiegeld-calculator-12">
                <span className="vakantiegeld-calculator-13">Geschat netto vakantiegeld</span>
                <span className="vakantiegeld-calculator-14">{fmt(result.netHoliday)}</span>
              </div>
              <div className="vakantiegeld-calculator-12">
                <span className="vakantiegeld-calculator-13">Belasting op vakantiegeld</span>
                <span className="vakantiegeld-calculator-14">{fmt(result.holidayTax)}</span>
              </div>
              <div className="vakantiegeld-calculator-12">
                <span className="vakantiegeld-calculator-13">Maandelijkse opbouw</span>
                <span className="vakantiegeld-calculator-14">{fmt(result.monthlySavings)}</span>
              </div>
              <div className="vakantiegeld-calculator-12">
                <span className="vakantiegeld-calculator-13">Jaarlijkse vakantietoeslag</span>
                <span className="vakantiegeld-calculator-14">{fmt(result.annualHoliday)}</span>
              </div>
              <div className="vakantiegeld-calculator-12">
                <span className="vakantiegeld-calculator-13">Resterend vakantiegeld</span>
                <span className="vakantiegeld-calculator-14">{fmt(result.remainingHoliday)}</span>
              </div>
              <div className="vakantiegeld-calculator-12">
                <span className="vakantiegeld-calculator-13">Totaal jaarinkomen incl. vakantiegeld</span>
                <span className="vakantiegeld-calculator-14">{fmt(result.totalAnnualIncome)}</span>
              </div>
            </div>

            <div className="vakantiegeld-calculator-20">
              <button type="button" className="vakantiegeld-calculator-21" onClick={() => { navigator.clipboard.writeText(`Netto vakantiegeld: ${fmt(result.netHoliday)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
                {copied ? "Gekopieerd!" : "Kopieer resultaat"}
              </button>
              <button type="button" className="vakantiegeld-calculator-22" onClick={() => window.print()}>Afdrukken</button>
              <button type="button" className="vakantiegeld-calculator-22" onClick={handleReset}>Opnieuw invullen</button>
            </div>
          </div>
        )}
      </section>

      <article className="vakantiegeld-calculator-23">
        <p className="vakantiegeld-calculator-25">
          Met onze handige <strong>vakantiegeld calculator</strong> reken je direct en zonder moeite uit hoeveel bruto en netto vakantiegeld je dit jaar ontvangt. Of je nu in Nederland of België werkt, je krijgt meteen inzicht in de maandelijkse opbouw en de bijbehorende belastinginhouding.
        </p>

        <div className="vakantiegeld-calculator-31">
          Visualisatie van bruto vakantiegeld, belastinginhouding en netto uitbetaling.
        </div>

        <h2 className="vakantiegeld-calculator-24">Hoe bereken je vakantiegeld met deze tool?</h2>
        <p className="vakantiegeld-calculator-25">
          Vul je bruto maandsalaris, het vakantiegeldpercentage (meestal 8%), het aantal gewerkte maanden en het toepasselijke belastingtarief in. De <strong>vakantiegeld calculator</strong> verwerkt alle cijfers volautomatisch zodra elk veld correct is ingevuld.
        </p>

        <h2 className="vakantiegeld-calculator-24">Belasting op vakantiegeld uitgelegd</h2>
        <p className="vakantiegeld-calculator-25">
          Over vakantiegeld wordt vaak het bijzonder tarief of een hogere bedrijfsvoorheffing ingehouden. Door dit percentage nauwkeurig in te vullen, voorkom je verrassingen op je loonstrook in mei of juni.
        </p>

        <h2 className="vakantiegeld-calculator-24">Resterend vakantiegeld bij verandering van baan</h2>
        <p className="vakantiegeld-calculator-25">
          Wissel je halverwege het jaar van werkgever, dan wordt het opgebouwde vakantiegeld vaak bij je eindafrekening uitbetaald. Gebruik het veld reeds uitbetaald vakantiegeld om direct te zien wat je nog tegoed hebt.
        </p>

        <h2 className="vakantiegeld-calculator-24">Totaal jaarinkomen inclusief vakantietoeslag</h2>
        <p className="vakantiegeld-calculator-25">
          De tool toont je ook direct het totale bruto jaarinkomen inclusief de jaarlijkse vakantietoeslag, zodat je financiële planning voor het hele jaar direct op orde is.
        </p>
      </article>

      <div className="maintenance-1">
        <p>Deze calculators en tools kunnen ook nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/nl/bruto-netto-calculator">Bruto Netto Calculator</a>
              <a href="/nl/netto-naar-bruto-calculator">Netto naar Bruto Calculator</a>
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

      <section className="vakantiegeld-calculator-26" aria-label="Veelgestelde vragen">
        <h2 className="vakantiegeld-calculator-24">Veelgestelde vragen (FAQ)</h2>
        {nlVakantiegeldCalculatorFaqs.map((faq, idx) => (
          <div key={idx} className="vakantiegeld-calculator-27">
            <h3 className="vakantiegeld-calculator-28">
              <button type="button" className="vakantiegeld-calculator-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="vakantiegeld-calculator-30">{faq.answer}</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
