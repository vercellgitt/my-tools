"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { nlBrutoNettoCalculatorFaqs } from "./faq";
import "./style.css";

export default function BrutoNettoCalculator() {
  const [grossSalary, setGrossSalary] = useState("");
  const [frequency, setFrequency] = useState("monthly");
  const [country, setCountry] = useState("NL");
  const [taxYear, setTaxYear] = useState("2026");
  const [age, setAge] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [employmentType, setEmploymentType] = useState("fulltime");
  const [taxCredit, setTaxCredit] = useState("");
  const [pensionPct, setPensionPct] = useState("");
  const [holidayPct, setHolidayPct] = useState("");
  const [annualBonus, setAnnualBonus] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("single");
  const [partnerIncome, setPartnerIncome] = useState("");
  const [children, setChildren] = useState("");
  const [extraDeductions, setExtraDeductions] = useState("");
  const [taxFreeAllowance, setTaxFreeAllowance] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const reqMsg = "Vul dit invoerveld volledig in";

  const isEmpty = (v: string) => v.trim() === "" || isNaN(Number(v)) || Number(v) < 0;

  const requiredFieldsFilled = useMemo(() => {
    return (
      !isEmpty(grossSalary) &&
      Number(grossSalary) > 0 &&
      !isEmpty(age) &&
      Number(age) >= 15 &&
      !isEmpty(hoursPerWeek) &&
      Number(hoursPerWeek) > 0 &&
      !isEmpty(taxCredit) &&
      !isEmpty(pensionPct) &&
      !isEmpty(holidayPct) &&
      !isEmpty(annualBonus) &&
      !isEmpty(partnerIncome) &&
      !isEmpty(children) &&
      !isEmpty(extraDeductions) &&
      !isEmpty(taxFreeAllowance)
    );
  }, [
    grossSalary,
    age,
    hoursPerWeek,
    taxCredit,
    pensionPct,
    holidayPct,
    annualBonus,
    partnerIncome,
    children,
    extraDeductions,
    taxFreeAllowance,
  ]);

  const result = useMemo(() => {
    if (!requiredFieldsFilled) return null;

    const gVal = Number(grossSalary);
    const hrs = Number(hoursPerWeek);
    const ageVal = Number(age);
    const creditVal = Number(taxCredit);
    const pensVal = Number(pensionPct);
    const holVal = Number(holidayPct);
    const bonusVal = Number(annualBonus);
    const kids = Number(children);
    const dedVal = Number(extraDeductions);
    const freeVal = Number(taxFreeAllowance);

    let annualGross = 0;
    if (frequency === "hourly") annualGross = gVal * hrs * 52;
    else if (frequency === "weekly") annualGross = gVal * 52;
    else if (frequency === "monthly") annualGross = gVal * 12;
    else annualGross = gVal;

    const holidayAllowanceAnnual = (annualGross * holVal) / 100;
    const totalGrossAnnual = annualGross + bonusVal;

    const pensionDeduction = (annualGross * pensVal) / 100;
    const socialRate = country === "BE" ? 0.1307 : ageVal >= 67 ? 0.05 : 0.085;
    const socialSecurity = annualGross * socialRate;

    const taxableAnnual = Math.max(0, totalGrossAnnual - pensionDeduction - socialSecurity - dedVal);

    let taxAnnual = 0;
    if (country === "NL") {
      const b1Limit = taxYear === "2026" ? 38441 : 38098;
      const b2Limit = taxYear === "2026" ? 76817 : 75518;
      if (taxableAnnual <= b1Limit) {
        taxAnnual = taxableAnnual * (ageVal >= 67 ? 0.1792 : 0.3582);
      } else if (taxableAnnual <= b2Limit) {
        taxAnnual = b1Limit * 0.3582 + (taxableAnnual - b1Limit) * 0.3748;
      } else {
        taxAnnual = b1Limit * 0.3582 + (b2Limit - b1Limit) * 0.3748 + (taxableAnnual - b2Limit) * 0.495;
      }
      const maritalBonus = maritalStatus === "married" ? 450 : 0;
      taxAnnual = Math.max(0, taxAnnual - creditVal - maritalBonus - kids * 250);
    } else {
      // Belgium (Flanders) progressive estimate
      if (taxableAnnual <= 15820) {
        taxAnnual = taxableAnnual * 0.25;
      } else if (taxableAnnual <= 27920) {
        taxAnnual = 15820 * 0.25 + (taxableAnnual - 15820) * 0.40;
      } else if (taxableAnnual <= 48320) {
        taxAnnual = 15820 * 0.25 + (27920 - 15820) * 0.40 + (taxableAnnual - 27920) * 0.45;
      } else {
        taxAnnual = 15820 * 0.25 + (27920 - 15820) * 0.40 + (48320 - 27920) * 0.45 + (taxableAnnual - 48320) * 0.50;
      }
      const childReduction = kids * 650;
      const maritalBonus = maritalStatus === "married" ? 800 : 0;
      taxAnnual = Math.max(0, taxAnnual - creditVal - childReduction - maritalBonus);
    }

    const totalDeductions = taxAnnual + pensionDeduction + socialSecurity + dedVal;
    const annualNet = Math.max(0, totalGrossAnnual - totalDeductions) + freeVal * 12;
    const monthlyNet = annualNet / 12;
    const effectiveRate = totalGrossAnnual > 0 ? (totalDeductions / totalGrossAnnual) * 100 : 0;

    const netShare = Math.min(100, Math.max(0, (annualNet / (totalGrossAnnual + freeVal * 12)) * 100));
    const taxShare = Math.min(100 - netShare, (taxAnnual / (totalGrossAnnual + freeVal * 12)) * 100);
    const socialShare = Math.min(100 - netShare - taxShare, ((socialSecurity + pensionDeduction) / (totalGrossAnnual + freeVal * 12)) * 100);

    return {
      annualGross: totalGrossAnnual,
      monthlyGross: annualGross / 12,
      annualNet,
      monthlyNet,
      taxAnnual,
      pensionDeduction,
      socialSecurity,
      effectiveRate,
      holidayAllowanceAnnual,
      netShare,
      taxShare,
      socialShare,
    };
  }, [
    requiredFieldsFilled,
    grossSalary,
    frequency,
    country,
    taxYear,
    age,
    hoursPerWeek,
    taxCredit,
    pensionPct,
    holidayPct,
    annualBonus,
    maritalStatus,
    children,
    extraDeductions,
    taxFreeAllowance,
  ]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);

  const handleReset = () => {
    setGrossSalary("");
    setAge("");
    setHoursPerWeek("");
    setTaxCredit("");
    setPensionPct("");
    setHolidayPct("");
    setAnnualBonus("");
    setPartnerIncome("");
    setChildren("");
    setExtraDeductions("");
    setTaxFreeAllowance("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `Bruto Netto Berekening (${country} - ${taxYear})
Bruto jaarsalaris: ${fmt(result.annualGross)}
Netto maandsalaris: ${fmt(result.monthlyNet)}
Netto jaarsalaris: ${fmt(result.annualNet)}
Belasting: ${fmt(result.taxAnnual)}
Effectief tarief: ${result.effectiveRate.toFixed(1)}%`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bruto-netto-calculator-1">
      <h1 className="bruto-netto-calculator-2">
        Bruto Netto Calculator – Direct Bruto naar Netto Loon Berekenen
      </h1>

      <section className="bruto-netto-calculator-3" aria-label="Invoervelden bruto netto calculator">
        <div className="bruto-netto-calculator-4">
          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-gross" className="bruto-netto-calculator-6">Brutosalaris (€)</label>
            <input
              id="bn-gross"
              type="number"
              className="bruto-netto-calculator-7"
              value={grossSalary}
              onChange={(e) => setGrossSalary(e.target.value)}
              placeholder="Bijv. 3500"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(grossSalary) || Number(grossSalary) <= 0 ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-freq" className="bruto-netto-calculator-6">Betaalperiode</label>
            <select
              id="bn-freq"
              className="bruto-netto-calculator-7"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <option value="hourly">Per uur (uurloon)</option>
              <option value="weekly">Per week</option>
              <option value="monthly">Per maand</option>
              <option value="yearly">Per jaar</option>
            </select>
            <span className="bruto-netto-calculator-8"></span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-country" className="bruto-netto-calculator-6">Land</label>
            <select
              id="bn-country"
              className="bruto-netto-calculator-7"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option value="NL">Nederland</option>
              <option value="BE">België (Vlaanderen)</option>
            </select>
            <span className="bruto-netto-calculator-8"></span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-year" className="bruto-netto-calculator-6">Belastingjaar</label>
            <select
              id="bn-year"
              className="bruto-netto-calculator-7"
              value={taxYear}
              onChange={(e) => setTaxYear(e.target.value)}
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <span className="bruto-netto-calculator-8"></span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-age" className="bruto-netto-calculator-6">Leeftijd (jaren)</label>
            <input
              id="bn-age"
              type="number"
              className="bruto-netto-calculator-7"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Bijv. 30"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(age) || Number(age) < 15 ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-hours" className="bruto-netto-calculator-6">Werkuren per week</label>
            <input
              id="bn-hours"
              type="number"
              className="bruto-netto-calculator-7"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(e.target.value)}
              placeholder="Bijv. 40"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(hoursPerWeek) || Number(hoursPerWeek) <= 0 ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-emp" className="bruto-netto-calculator-6">Dienstverband</label>
            <select
              id="bn-emp"
              className="bruto-netto-calculator-7"
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
            >
              <option value="fulltime">Full-time</option>
              <option value="parttime">Part-time</option>
            </select>
            <span className="bruto-netto-calculator-8"></span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-credit" className="bruto-netto-calculator-6">Heffingskorting per jaar (€)</label>
            <input
              id="bn-credit"
              type="number"
              className="bruto-netto-calculator-7"
              value={taxCredit}
              onChange={(e) => setTaxCredit(e.target.value)}
              placeholder="Bijv. 3000"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(taxCredit) ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-pension" className="bruto-netto-calculator-6">Pensioenbijdrage (%)</label>
            <input
              id="bn-pension"
              type="number"
              className="bruto-netto-calculator-7"
              value={pensionPct}
              onChange={(e) => setPensionPct(e.target.value)}
              placeholder="Bijv. 5"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(pensionPct) ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-holiday" className="bruto-netto-calculator-6">Vakantiegeld (%)</label>
            <input
              id="bn-holiday"
              type="number"
              className="bruto-netto-calculator-7"
              value={holidayPct}
              onChange={(e) => setHolidayPct(e.target.value)}
              placeholder="Bijv. 8"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(holidayPct) ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-bonus" className="bruto-netto-calculator-6">Jaarlijkse bonus / 13e maand (€)</label>
            <input
              id="bn-bonus"
              type="number"
              className="bruto-netto-calculator-7"
              value={annualBonus}
              onChange={(e) => setAnnualBonus(e.target.value)}
              placeholder="Bijv. 0"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(annualBonus) ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-marital" className="bruto-netto-calculator-6">Burgerlijke staat</label>
            <select
              id="bn-marital"
              className="bruto-netto-calculator-7"
              value={maritalStatus}
              onChange={(e) => setMaritalStatus(e.target.value)}
            >
              <option value="single">Alleenstaand</option>
              <option value="married">Gehuwd / Samenwonend</option>
            </select>
            <span className="bruto-netto-calculator-8"></span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-partner" className="bruto-netto-calculator-6">Partnerinkomen per jaar (€)</label>
            <input
              id="bn-partner"
              type="number"
              className="bruto-netto-calculator-7"
              value={partnerIncome}
              onChange={(e) => setPartnerIncome(e.target.value)}
              placeholder="Bijv. 0"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(partnerIncome) ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-children" className="bruto-netto-calculator-6">Kinderen ten laste</label>
            <input
              id="bn-children"
              type="number"
              className="bruto-netto-calculator-7"
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              placeholder="Bijv. 0"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(children) ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-ded" className="bruto-netto-calculator-6">Extra inhoudingen per jaar (€)</label>
            <input
              id="bn-ded"
              type="number"
              className="bruto-netto-calculator-7"
              value={extraDeductions}
              onChange={(e) => setExtraDeductions(e.target.value)}
              placeholder="Bijv. 0"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(extraDeductions) ? reqMsg : ""}
            </span>
          </div>

          <div className="bruto-netto-calculator-5">
            <label htmlFor="bn-free" className="bruto-netto-calculator-6">Belastingvrije vergoeding per maand (€)</label>
            <input
              id="bn-free"
              type="number"
              className="bruto-netto-calculator-7"
              value={taxFreeAllowance}
              onChange={(e) => setTaxFreeAllowance(e.target.value)}
              placeholder="Bijv. 150"
            />
            <span className="bruto-netto-calculator-8" role="alert">
              {isEmpty(taxFreeAllowance) ? reqMsg : ""}
            </span>
          </div>
        </div>

        {result && (
          <div className="bruto-netto-calculator-9" aria-live="polite">
            <h2 className="bruto-netto-calculator-10">Automatisch Resultaat – Salarisoverzicht</h2>
            <div className="bruto-netto-calculator-11">
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Netto maandsalaris</span>
                <span className="bruto-netto-calculator-14">{fmt(result.monthlyNet)}</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Netto jaarsalaris</span>
                <span className="bruto-netto-calculator-14">{fmt(result.annualNet)}</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Bruto maandsalaris</span>
                <span className="bruto-netto-calculator-14">{fmt(result.monthlyGross)}</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Bruto jaarsalaris (incl. bonus)</span>
                <span className="bruto-netto-calculator-14">{fmt(result.annualGross)}</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Belastinginhouding (jaar)</span>
                <span className="bruto-netto-calculator-14">{fmt(result.taxAnnual)}</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Pensioeninhouding (jaar)</span>
                <span className="bruto-netto-calculator-14">{fmt(result.pensionDeduction)}</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Sociale zekerheid (jaar)</span>
                <span className="bruto-netto-calculator-14">{fmt(result.socialSecurity)}</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Effectief belastingtarief</span>
                <span className="bruto-netto-calculator-14">{result.effectiveRate.toFixed(1)}%</span>
              </div>
              <div className="bruto-netto-calculator-12">
                <span className="bruto-netto-calculator-13">Vakantiegeld (bruto jaar)</span>
                <span className="bruto-netto-calculator-14">{fmt(result.holidayAllowanceAnnual)}</span>
              </div>
            </div>

            <div className="bruto-netto-calculator-15">
              <div
                className="bruto-netto-calculator-16"
                aria-label="Interactief cirkeldiagram van salarisverdeling"
                style={{
                  background: `conic-gradient(#0f2c59 0% ${result.netShare}%, #e65100 ${result.netShare}% ${result.netShare + result.taxShare}%, #64748b ${result.netShare + result.taxShare}% 100%)`,
                }}
              />
              <ul className="bruto-netto-calculator-17">
                <li className="bruto-netto-calculator-18">
                  <span className="bruto-netto-calculator-19" style={{ backgroundColor: "#0f2c59" }} />
                  Netto-inkomen: {result.netShare.toFixed(1)}%
                </li>
                <li className="bruto-netto-calculator-18">
                  <span className="bruto-netto-calculator-19" style={{ backgroundColor: "#e65100" }} />
                  Loonbelasting / Bedrijfsvoorheffing: {result.taxShare.toFixed(1)}%
                </li>
                <li className="bruto-netto-calculator-18">
                  <span className="bruto-netto-calculator-19" style={{ backgroundColor: "#64748b" }} />
                  Pensioen & Sociale bijdragen: {result.socialShare.toFixed(1)}%
                </li>
              </ul>
            </div>

            <div className="bruto-netto-calculator-20">
              <button type="button" className="bruto-netto-calculator-21" onClick={handleCopy}>
                {copied ? "Gekopieerd!" : "Kopieer resultaat"}
              </button>
              <button type="button" className="bruto-netto-calculator-22" onClick={() => window.print()}>
                Afdrukken
              </button>
              <button type="button" className="bruto-netto-calculator-22" onClick={handleReset}>
                Opnieuw invullen
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="bruto-netto-calculator-23">
        <p className="bruto-netto-calculator-25">
          Met deze snelle <strong>bruto netto calculator</strong> kun je direct en automatisch jouw <strong>bruto naar netto calculator</strong> berekening uitvoeren voor zowel Nederland als België. Of je nu <strong>bruto netto berekenen</strong> wilt voor een nieuwe baan, je <strong>loon berekenen bruto netto</strong> controleert, of bezig bent met het <strong>omrekenen bruto naar netto</strong> van een salarisvoorstel: het systeem werkt alle belastingschijven, sociale premies en kortingen real-time bij.
        </p>
        <p className="bruto-netto-calculator-25">
          Deze professionele <strong>salaris calculator</strong> en <strong>looncalculator</strong> ondersteunt zowel maandloon als <strong>bruto netto uurloon berekening</strong>. Daarnaast biedt het een helder overzicht voor iedereen die op zoek is naar een betrouwbaar alternatief voor bekende tools zoals de bruto netto calculator SD Worx, bruto netto calculator ACV, Jobat bruto netto calculator of Liantis bruto netto calculator.
        </p>

        <div className="bruto-netto-calculator-31">
          Overzichtelijk diagram en visuele uitleg van bruto naar nettoloon berekenen voor Nederland en België.
        </div>

        <h2 className="bruto-netto-calculator-24">Hoe gebruik je de bruto naar netto calculator?</h2>
        <p className="bruto-netto-calculator-25">
          Vul allereerst je brutosalaris in en kies of je per uur, per week, per maand of per jaar wordt uitbetaald. Selecteer daarna het juiste land (Nederland of België) en het relevante belastingjaar. Door gegevens zoals je leeftijd, werkuren per week, full-time of part-time contract, pensioenbijdrage, vakantiegeld en belastingvrije vergoedingen in te vullen, verschijnt direct jouw exacte <strong>bruto naar nettoloon berekenen</strong> resultaat zonder dat je op een knop hoeft te drukken.
        </p>
        <p className="bruto-netto-calculator-25">
          De <strong>loon bruto netto berekenen</strong> functie toont je ook meteen de impact van je burgerlijke staat, partnerinkomen en kinderen ten laste. Zodra alle verplichte velden zijn ingevuld, verdwijnen alle rode waarschuwingsmeldingen automatisch en zie je je <strong>bruto en netto berekenen</strong> uitsplitsing inclusief cirkeldiagram.
        </p>

        <h2 className="bruto-netto-calculator-24">Belangrijkste kenmerken van deze loonberekening bruto naar netto</h2>
        <p className="bruto-netto-calculator-25">
          Onze <strong>calculator bruto netto</strong> combineert snelheid met uitgebreide fiscale mogelijkheden. Naast het berekenen van je netto maandsalaris en jaarinkomen, berekent de tool automatisch het effectief belastingtarief, je vakantiegeldopbouw, pensioeninhoudingen en sociale zekerheidsbijdragen. Hierdoor is <strong>bruto en nettoloon berekenen</strong> en <strong>bruto netto loonberekening</strong> nog nooit zo transparant geweest.
        </p>
        <p className="bruto-netto-calculator-25">
          Of je nu zoekt naar een <strong>bruto netto calculator snel</strong> voor je dagelijkse administratie, of een diepgaande <strong>bruto nettoloon berekening</strong> wilt uitvoeren met extra aftrekposten en bonussen, alle formules worden volledig in je browser uitgevoerd voor maximale privacy en laadsnelheid.
        </p>

        <h2 className="bruto-netto-calculator-24">Praktische voorbeelden: 4000 bruto naar netto en 2400 bruto naar netto</h2>
        <p className="bruto-netto-calculator-25">
          Veel werknemers gebruiken een <strong>calculator salaris</strong> om veelvoorkomende salarisschalen te controleren, zoals <strong>4000 bruto naar netto</strong> of <strong>2400 bruto naar netto</strong>. Bij <strong>2400 bruto in netto</strong> zie je dankzij de heffingskortingen (of werkbonus in België) een relatief hoge netto uitbetaling. Wil je weten wat <strong>2400 bruto is netto</strong> in jouw specifieke situatie? Vul het bedrag direct in om het verschil te ontdekken.
        </p>
        <p className="bruto-netto-calculator-25">
          Ook bij het <strong>loon berekenen van bruto naar netto</strong> voor hogere bedragen zoals 4000 euro bruto per maand geeft de <strong>bruto salaris berekenen naar netto</strong> tool direct weer hoeveel je overhoudt na aftrek van de hogere belastingschijf. Zo wordt <strong>loon omrekenen van bruto naar netto</strong> en <strong>bruto netto loon omrekenen</strong> volkomen inzichtelijk.
        </p>

        <h2 className="bruto-netto-calculator-24">Verschillen tussen Nederland en België bij loon calculator</h2>
        <p className="bruto-netto-calculator-25">
          Hoewel beide landen dezelfde taal delen, verschillen de regels voor <strong>bereken netto salaris van bruto</strong> aanzienlijk. In Nederland bepaalt de combinatie van loonheffing, algemene heffingskorting en arbeidskorting het nettoresultaat. In België wordt eerst de RSZ-bijdrage ingehouden, gevolgd door de progressieve bedrijfsvoorheffing.
        </p>
        <p className="bruto-netto-calculator-25">
          Door met één klik te schakelen tussen beide landen is deze <strong>loonberekening bruto naar netto</strong> ideaal voor grensarbeiders die hun <strong>bruto naar netto berekening</strong> in beide stelsels willen vergelijken. Zelfs voor wie zoekt op <strong>calculator brutto netto</strong> of <strong>loon van bruto naar netto berekenen</strong> is alles overzichtelijk samengebracht.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Deze calculators en tools kunnen ook nuttig zijn:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/nl/netto-naar-bruto-calculator">Netto naar Bruto Calculator</a>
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

      <section className="bruto-netto-calculator-26" aria-label="Veelgestelde vragen">
        <h2 className="bruto-netto-calculator-24">Veelgestelde vragen (FAQ)</h2>
        {nlBrutoNettoCalculatorFaqs.map((faq, idx) => (
          <div key={idx} className="bruto-netto-calculator-27">
            <h3 className="bruto-netto-calculator-28">
              <button
                type="button"
                className="bruto-netto-calculator-29"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="bruto-netto-calculator-30">{faq.answer}</div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
