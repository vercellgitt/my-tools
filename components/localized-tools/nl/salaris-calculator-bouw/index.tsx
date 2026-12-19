"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlSalarisCalculatorBouwFaqs } from "./faq";
import "./style.css";

export default function SalarisCalculatorBouw() {
  const [country, setCountry] = useState("BE");
  const [hourlyWage, setHourlyWage] = useState("");
  const [category, setCategory] = useState("cat2");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [overtimeHours, setOvertimeHours] = useState("");
  const [overtimePct, setOvertimePct] = useState("");
  const [experience, setExperience] = useState("");
  const [age, setAge] = useState("");
  const [holidayPct, setHolidayPct] = useState("");
  const [travelAllowance, setTravelAllowance] = useState("");
  const [mobilityAllowance, setMobilityAllowance] = useState("");
  const [mealVouchers, setMealVouchers] = useState("");
  const [pensionPct, setPensionPct] = useState("");
  const [taxYear, setTaxYear] = useState("2026");
  const [workerType, setWorkerType] = useState("arbeider");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const reqMsg = "Vul dit invoerveld volledig in";
  const isEmpty = (v: string) => v.trim() === "" || isNaN(Number(v)) || Number(v) < 0;

  const allValid = useMemo(() => {
    return (
      !isEmpty(hourlyWage) &&
      Number(hourlyWage) > 0 &&
      !isEmpty(hoursPerWeek) &&
      Number(hoursPerWeek) > 0 &&
      !isEmpty(overtimeHours) &&
      !isEmpty(overtimePct) &&
      !isEmpty(experience) &&
      !isEmpty(age) &&
      !isEmpty(holidayPct) &&
      !isEmpty(travelAllowance) &&
      !isEmpty(mobilityAllowance) &&
      !isEmpty(mealVouchers) &&
      !isEmpty(pensionPct)
    );
  }, [hourlyWage, hoursPerWeek, overtimeHours, overtimePct, experience, age, holidayPct, travelAllowance, mobilityAllowance, mealVouchers, pensionPct]);

  const result = useMemo(() => {
    if (!allValid) return null;

    const hw = Number(hourlyWage);
    const hrs = Number(hoursPerWeek);
    const otHrs = Number(overtimeHours);
    const otPct = Number(overtimePct);
    const holPct = Number(holidayPct);
    const trav = Number(travelAllowance);
    const mob = Number(mobilityAllowance);
    const meal = Number(mealVouchers);
    const pensPct = Number(pensionPct);

    const weeklyBase = hw * hrs;
    const overtimeEarnings = hw * otHrs * (otPct / 100);
    const weeklyGross = weeklyBase + overtimeEarnings;
    const monthlyGross = (weeklyGross * 52) / 12;
    const annualGross = weeklyGross * 52;
    const holidayAnnual = (annualGross * holPct) / 100;

    const taxRate = country === "BE" ? 0.34 : 0.27;
    const pensionDed = (annualGross * pensPct) / 100;
    const taxDed = Math.max(0, (annualGross - pensionDed) * taxRate);

    const allowancesMonthly = trav + mob + meal;
    const netAnnual = Math.max(0, annualGross - taxDed - pensionDed) + allowancesMonthly * 12;
    const netMonthly = netAnnual / 12;
    const netWeekly = netAnnual / 52;
    const totalHoursWeekly = hrs + otHrs;
    const netHourly = totalHoursWeekly > 0 ? netWeekly / totalHoursWeekly : 0;

    const minWagePC124 = category === "cat1" ? 17.85 : category === "cat2" ? 19.35 : category === "cat3" ? 20.95 : 22.40;
    const diffMin = hw - minWagePC124;

    return {
      grossHourly: hw,
      netHourly,
      weeklyGross,
      monthlyGross,
      annualGross,
      overtimeEarnings,
      holidayAnnual,
      allowancesMonthly,
      taxDed,
      netMonthly,
      minWagePC124,
      diffMin,
    };
  }, [allValid, country, hourlyWage, category, hoursPerWeek, overtimeHours, overtimePct, holidayPct, travelAllowance, mobilityAllowance, mealVouchers, pensionPct]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);

  const handleReset = () => {
    setHourlyWage("");
    setHoursPerWeek("");
    setOvertimeHours("");
    setOvertimePct("");
    setExperience("");
    setAge("");
    setHolidayPct("");
    setTravelAllowance("");
    setMobilityAllowance("");
    setMealVouchers("");
    setPensionPct("");
    setCopied(false);
  };

  return (
    <div className="salaris-calculator-bouw-1">
      <h1 className="salaris-calculator-bouw-2">
        Salaris Calculator Bouw – Bouwloon, PC 124 & Overuren Berekenen
      </h1>

      <section className="salaris-calculator-bouw-3" aria-label="Invoervelden salaris calculator bouw">
        <div className="salaris-calculator-bouw-4">
          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-country" className="salaris-calculator-bouw-6">Land</label>
            <select id="bw-country" className="salaris-calculator-bouw-7" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="BE">België (PC 124)</option>
              <option value="NL">Nederland (CAO Bouw & Infra)</option>
            </select>
            <span className="salaris-calculator-bouw-8"></span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-hw" className="salaris-calculator-bouw-6">Bruto uurloon (€)</label>
            <input id="bw-hw" type="number" className="salaris-calculator-bouw-7" value={hourlyWage} onChange={(e) => setHourlyWage(e.target.value)} placeholder="Bijv. 20.50" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(hourlyWage) || Number(hourlyWage) <= 0 ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-cat" className="salaris-calculator-bouw-6">Categorie / Loonschaal (PC 124)</label>
            <select id="bw-cat" className="salaris-calculator-bouw-7" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="cat1">Categorie I (Starter)</option>
              <option value="cat2">Categorie II (Geschoold)</option>
              <option value="cat3">Categorie III (Specialist)</option>
              <option value="cat4">Categorie IV / Meestergast</option>
            </select>
            <span className="salaris-calculator-bouw-8"></span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-hrs" className="salaris-calculator-bouw-6">Werkuren per week</label>
            <input id="bw-hrs" type="number" className="salaris-calculator-bouw-7" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} placeholder="Bijv. 40" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(hoursPerWeek) || Number(hoursPerWeek) <= 0 ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-ot" className="salaris-calculator-bouw-6">Overuren per week</label>
            <input id="bw-ot" type="number" className="salaris-calculator-bouw-7" value={overtimeHours} onChange={(e) => setOvertimeHours(e.target.value)} placeholder="Bijv. 4" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(overtimeHours) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-otpct" className="salaris-calculator-bouw-6">Overwerkpercentage (%)</label>
            <input id="bw-otpct" type="number" className="salaris-calculator-bouw-7" value={overtimePct} onChange={(e) => setOvertimePct(e.target.value)} placeholder="Bijv. 150" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(overtimePct) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-exp" className="salaris-calculator-bouw-6">Ervaringsjaren</label>
            <input id="bw-exp" type="number" className="salaris-calculator-bouw-7" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="Bijv. 5" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(experience) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-age" className="salaris-calculator-bouw-6">Leeftijd</label>
            <input id="bw-age" type="number" className="salaris-calculator-bouw-7" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Bijv. 28" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(age) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-hol" className="salaris-calculator-bouw-6">Vakantiegeld (%)</label>
            <input id="bw-hol" type="number" className="salaris-calculator-bouw-7" value={holidayPct} onChange={(e) => setHolidayPct(e.target.value)} placeholder="Bijv. 8" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(holidayPct) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-trav" className="salaris-calculator-bouw-6">Reiskostenvergoeding p/m (€)</label>
            <input id="bw-trav" type="number" className="salaris-calculator-bouw-7" value={travelAllowance} onChange={(e) => setTravelAllowance(e.target.value)} placeholder="Bijv. 120" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(travelAllowance) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-mob" className="salaris-calculator-bouw-6">Mobiliteitsvergoeding p/m (€)</label>
            <input id="bw-mob" type="number" className="salaris-calculator-bouw-7" value={mobilityAllowance} onChange={(e) => setMobilityAllowance(e.target.value)} placeholder="Bijv. 80" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(mobilityAllowance) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-meal" className="salaris-calculator-bouw-6">Maaltijdcheques p/m (€)</label>
            <input id="bw-meal" type="number" className="salaris-calculator-bouw-7" value={mealVouchers} onChange={(e) => setMealVouchers(e.target.value)} placeholder="Bijv. 140" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(mealVouchers) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-pens" className="salaris-calculator-bouw-6">Pensioenbijdrage (%)</label>
            <input id="bw-pens" type="number" className="salaris-calculator-bouw-7" value={pensionPct} onChange={(e) => setPensionPct(e.target.value)} placeholder="Bijv. 4" />
            <span className="salaris-calculator-bouw-8" role="alert">{isEmpty(pensionPct) ? reqMsg : ""}</span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-year" className="salaris-calculator-bouw-6">Belastingjaar</label>
            <select id="bw-year" className="salaris-calculator-bouw-7" value={taxYear} onChange={(e) => setTaxYear(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <span className="salaris-calculator-bouw-8"></span>
          </div>

          <div className="salaris-calculator-bouw-5">
            <label htmlFor="bw-type" className="salaris-calculator-bouw-6">Statuut</label>
            <select id="bw-type" className="salaris-calculator-bouw-7" value={workerType} onChange={(e) => setWorkerType(e.target.value)}>
              <option value="arbeider">Arbeider</option>
              <option value="bediende">Bediende / Werknemer</option>
            </select>
            <span className="salaris-calculator-bouw-8"></span>
          </div>
        </div>

        {result && (
          <div className="salaris-calculator-bouw-9" aria-live="polite">
            <h2 className="salaris-calculator-bouw-10">Automatisch Resultaat – Bouw Salarisoverzicht</h2>
            <div className="salaris-calculator-bouw-11">
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Bruto uurloon</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.grossHourly)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Netto uurloon</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.netHourly)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Bruto weekloon</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.weeklyGross)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Bruto maandsalaris</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.monthlyGross)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Totaal netto maandsalaris</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.netMonthly)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Overwerkvergoeding (week)</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.overtimeEarnings)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Vakantiegeld (bruto jaar)</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.holidayAnnual)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Vergoedingen (reis/mob/maaltijd)</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.allowancesMonthly)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Belastinginhouding (jaar)</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.taxDed)}</span>
              </div>
              <div className="salaris-calculator-bouw-12">
                <span className="salaris-calculator-bouw-13">Sector minimum (PC 124)</span>
                <span className="salaris-calculator-bouw-14">{fmt(result.minWagePC124)} ({result.diffMin >= 0 ? `+${result.diffMin.toFixed(2)}` : result.diffMin.toFixed(2)} €)</span>
              </div>
            </div>

            <div className="salaris-calculator-bouw-20">
              <button type="button" className="salaris-calculator-bouw-21" onClick={() => { navigator.clipboard.writeText(`Netto maandsalaris bouw: ${fmt(result.netMonthly)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
                {copied ? "Gekopieerd!" : "Kopieer resultaat"}
              </button>
              <button type="button" className="salaris-calculator-bouw-22" onClick={() => window.print()}>Afdrukken</button>
              <button type="button" className="salaris-calculator-bouw-22" onClick={handleReset}>Opnieuw invullen</button>
            </div>
          </div>
        )}
      </section>

      <article className="salaris-calculator-bouw-23">
        <p className="salaris-calculator-bouw-25">
          Met de <strong>salaris calculator bouw</strong> bereken je eenvoudig en automatisch jouw bouwloon inclusief overuren, reiskosten, mobiliteitsvergoeding en maaltijdcheques. Deze <strong>calculator bouw salaris</strong> is afgestemd op zowel Nederland (CAO Bouw & Infra) als België (PC 124).
        </p>

        <div className="salaris-calculator-bouw-31">
          Vergelijking tussen jouw uurloon en de geldende sectorale loonschaal PC 124.
        </div>

        <h2 className="salaris-calculator-bouw-24">Hoe werkt salaris calculator bouw voor PC 124?</h2>
        <p className="salaris-calculator-bouw-25">
          Selecteer je categorie binnen PC 124 en vul je bruto uurloon in. De tool vergelijkt direct jouw loon met het sectorale minimum uurloon en berekent je totale netto week- en maandinkomen.
        </p>

        <h2 className="salaris-calculator-bouw-24">Overuren en toeslagen in de bouwsector</h2>
        <p className="salaris-calculator-bouw-25">
          Overwerk is in de bouw heel gebruikelijk. Door het aantal overuren en het overwerkpercentage in te vullen, zie je precies wat extra uren je bruto en netto opleveren.
        </p>

        <h2 className="salaris-calculator-bouw-24">Mobiliteitsvergoeding en maaltijdcheques</h2>
        <p className="salaris-calculator-bouw-25">
          Naast het basisuurloon spelen vergoedingen een grote rol in je totale bouwinkomen. Alle vergoedingen worden netjes meegenomen in het maandelijkse totaaloverzicht.
        </p>

        <h2 className="salaris-calculator-bouw-24">Arbeider versus bediende in de bouw</h2>
        <p className="salaris-calculator-bouw-25">
          Kies je statuut zodat het overzicht direct aansluit op jouw contractvorm en loonberekening.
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
              <a href="/nl/bruto-netto-calculator-pensioen">Bruto Netto Calculator Pensioen</a>
              <a href="/nl/datum-calculator">Datum Calculator</a>
              <a href="/nl/tijd-calculator">Tijd Calculator</a>
              <a href="/nl/werkuren-calculator">Werkuren Calculator</a>
              <a href="/nl/exacte-tijd-met-seconden">Exacte Tijd met Seconden</a>
            `),
          }}
        />
      </div>

      <section className="salaris-calculator-bouw-26" aria-label="Veelgestelde vragen">
        <h2 className="salaris-calculator-bouw-24">Veelgestelde vragen (FAQ)</h2>
        {nlSalarisCalculatorBouwFaqs.map((faq, idx) => (
          <div key={idx} className="salaris-calculator-bouw-27">
            <h3 className="salaris-calculator-bouw-28">
              <button type="button" className="salaris-calculator-bouw-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="salaris-calculator-bouw-30">{faq.answer}</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
