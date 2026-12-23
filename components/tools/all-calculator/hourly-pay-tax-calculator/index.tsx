"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { hourlyPayTaxCalculatorFaqs } from "./faq";

const CURRENCIES = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
  { code: "CAD", symbol: "CA$" },
  { code: "AUD", symbol: "A$" },
  { code: "SAR", symbol: "SAR " },
  { code: "AED", symbol: "AED " },
  { code: "BDT", symbol: "৳" },
  { code: "INR", symbol: "₹" },
];

export default function HourlyPayTaxCalculator() {
  const [currency, setCurrency] = useState("USD");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sym = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  const fmt = (n: number) =>
    `${sym}${Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;

  const [wage, setWage] = useState("");
  const [hours, setHours] = useState("");
  const [incomeTax, setIncomeTax] = useState("");
  const [otherTax, setOtherTax] = useState("");
  const [pension, setPension] = useState("");
  const [insurance, setInsurance] = useState("");

  const vWage = wage.trim() !== "" && Number(wage) > 0;
  const vHrs = hours.trim() !== "" && Number(hours) > 0;
  const vIt = incomeTax.trim() !== "" && Number(incomeTax) >= 0 && Number(incomeTax) <= 100;
  const vOt = otherTax.trim() !== "" && Number(otherTax) >= 0 && Number(otherTax) <= 100;
  const vPen = pension.trim() !== "" && Number(pension) >= 0;
  const vIns = insurance.trim() !== "" && Number(insurance) >= 0;
  const isValid = vWage && vHrs && vIt && vOt && vPen && vIns;

  const calc = useMemo(() => {
    if (!isValid) return null;
    const gross = Number(wage) * Number(hours);
    const totalTax = gross * ((Number(incomeTax) + Number(otherTax)) / 100);
    const totalDed = totalTax + Number(pension) + Number(insurance);
    const net = Math.max(0, gross - totalDed);
    const effWage = net / Number(hours);
    return { gross, totalTax, totalDed, net, effWage, annualNet: net * 52 };
  }, [isValid, wage, hours, incomeTax, otherTax, pension, insurance]);

  const copyText = calc
    ? `Gross: ${fmt(calc.gross)}\nTotal Tax: ${fmt(calc.totalTax)}\nTotal Deductions: ${fmt(calc.totalDed)}\nNet Pay: ${fmt(calc.net)}\nEffective Hourly: ${fmt(calc.effWage)}`
    : "";

  const handleReset = () => {
    setWage(""); setHours(""); setIncomeTax(""); setOtherTax(""); setPension(""); setInsurance("");
  };

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="hourly-pay-tax-calculator-1">
      <h1 className="hourly-pay-tax-calculator-2">Hourly Pay Tax Calculator</h1>

      <section className="hourly-pay-tax-calculator-3" aria-label="Hourly Pay Tax Calculator Inputs">
        <div className="hourly-pay-tax-calculator-4">
          <div className="hourly-pay-tax-calculator-5">
            <label htmlFor="hpt-wage" className="hourly-pay-tax-calculator-6">Hourly Wage</label>
            <input id="hpt-wage" type="number" step="any" className="hourly-pay-tax-calculator-7" value={wage} onChange={(e) => setWage(e.target.value)} placeholder="e.g. 28" />
            <p className="hourly-pay-tax-calculator-8">{!vWage ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-tax-calculator-5">
            <label htmlFor="hpt-hrs" className="hourly-pay-tax-calculator-6">Weekly Working Hours</label>
            <input id="hpt-hrs" type="number" step="any" className="hourly-pay-tax-calculator-7" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="e.g. 40" />
            <p className="hourly-pay-tax-calculator-8">{!vHrs ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-tax-calculator-5">
            <label htmlFor="hpt-it" className="hourly-pay-tax-calculator-6">Income Tax Rate (%)</label>
            <input id="hpt-it" type="number" step="any" className="hourly-pay-tax-calculator-7" value={incomeTax} onChange={(e) => setIncomeTax(e.target.value)} placeholder="e.g. 18" />
            <p className="hourly-pay-tax-calculator-8">{!vIt ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-tax-calculator-5">
            <label htmlFor="hpt-ot" className="hourly-pay-tax-calculator-6">Other Tax Rate (%)</label>
            <input id="hpt-ot" type="number" step="any" className="hourly-pay-tax-calculator-7" value={otherTax} onChange={(e) => setOtherTax(e.target.value)} placeholder="e.g. 5" />
            <p className="hourly-pay-tax-calculator-8">{!vOt ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-tax-calculator-5">
            <label htmlFor="hpt-pen" className="hourly-pay-tax-calculator-6">Pension Deduction</label>
            <input id="hpt-pen" type="number" step="any" className="hourly-pay-tax-calculator-7" value={pension} onChange={(e) => setPension(e.target.value)} placeholder="e.g. 40" />
            <p className="hourly-pay-tax-calculator-8">{!vPen ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-tax-calculator-5">
            <label htmlFor="hpt-ins" className="hourly-pay-tax-calculator-6">Insurance Deduction</label>
            <input id="hpt-ins" type="number" step="any" className="hourly-pay-tax-calculator-7" value={insurance} onChange={(e) => setInsurance(e.target.value)} placeholder="e.g. 25" />
            <p className="hourly-pay-tax-calculator-8">{!vIns ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-tax-calculator-5">
            <label htmlFor="hpt-cur" className="hourly-pay-tax-calculator-6">Currency</label>
            <select id="hpt-cur" className="hourly-pay-tax-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>)}
            </select>
          </div>
        </div>

        {isValid && (
          <div className="hourly-pay-tax-calculator-9" aria-live="polite">
            <div className="hourly-pay-tax-calculator-10">
              <div className="hourly-pay-tax-calculator-11"><span className="hourly-pay-tax-calculator-12">Gross Pay (Weekly)</span><p className="hourly-pay-tax-calculator-13">{fmt(calc!.gross)}</p></div>
              <div className="hourly-pay-tax-calculator-11"><span className="hourly-pay-tax-calculator-12">Total Tax</span><p className="hourly-pay-tax-calculator-13">{fmt(calc!.totalTax)}</p></div>
              <div className="hourly-pay-tax-calculator-11"><span className="hourly-pay-tax-calculator-12">Total Deductions</span><p className="hourly-pay-tax-calculator-13">{fmt(calc!.totalDed)}</p></div>
              <div className="hourly-pay-tax-calculator-11"><span className="hourly-pay-tax-calculator-12">Net Take-Home Pay</span><p className="hourly-pay-tax-calculator-13">{fmt(calc!.net)}</p></div>
              <div className="hourly-pay-tax-calculator-11"><span className="hourly-pay-tax-calculator-12">Effective Hourly Wage</span><p className="hourly-pay-tax-calculator-13">{fmt(calc!.effWage)}</p></div>
              <div className="hourly-pay-tax-calculator-11"><span className="hourly-pay-tax-calculator-12">Annual Net Income</span><p className="hourly-pay-tax-calculator-13">{fmt(calc!.annualNet)}</p></div>
            </div>
            <div className="hourly-pay-tax-calculator-14">
              <button type="button" className="hourly-pay-tax-calculator-15" onClick={handleCopy}>
                Copy Results
              </button>
              <button type="button" className="hourly-pay-tax-calculator-16" onClick={handlePrint}>
                Print
              </button>
              
              <button type="button" className="hourly-pay-tax-calculator-16" onClick={handleReset}>
                Reset
              </button>
              {copied && <span className="hourly-pay-tax-calculator-28">Copied!</span>}
            </div>
          </div>
        )}
      </section>

      <article className="hourly-pay-tax-calculator-18">
        <p>
          Our free online Hourly Pay Tax Calculator provides instant, accurate calculations for hourly wage tax calculator, pay rate after tax, payroll tax calculator hourly, and net pay salary calculator directly in your browser.
          Enter your own figures in every required field above to view automatic results without clicking a calculate button.
        </p>
        <p>
          Every input includes clear inline validation so incomplete fields display a helpful warning message until corrected.
          As soon as your values are valid, the full earnings breakdown, tables, and action controls appear immediately.
        </p>
        <p>
          Because all processing runs client-side with zero external API calls, your compensation data stays completely private and the tool loads in under a second on both desktop and mobile devices.
        </p>


        <h2>How to Use the Hourly Pay Tax Calculator</h2>
        <p>
          Start by selecting your preferred currency from the dropdown menu. Every monetary input accepts decimals so you can enter exact rates, schedules, hours, or deductions.
        </p>
        <p>
          Leave no required field empty. If an input is missing or invalid, a red warning message stating &quot;Please complete your input&quot; appears directly beneath that field and disappears once a valid number is entered.
        </p>

        <h2>Calculation Formula Used</h2>
        <div className="hourly-pay-tax-calculator-26">Net Pay = Gross Pay − (Income Tax + Other Tax + Pension + Insurance + Additional Deductions)</div>
        <p>
          This standardized payroll formula ensures transparent, repeatable results when comparing job offers, auditing paychecks, or planning your annual budget.
        </p>

        <h2>Key Features of This Hourly Pay Tax Calculator</h2>
        <p>
          Built for speed, accessibility, and clarity, this calculator updates automatically as you type, supports multiple international currencies, and formats figures cleanly for quick reading.
        </p>
        <p>
          Once valid results are generated, you can copy the full breakdown to your clipboard, print a clean copy for records, or reset all fields with a single click.
        </p>

        <h2>Practical Examples and Use Cases</h2>
        <p>
          Employees, HR professionals, freelancers, and small business owners use the Hourly Pay Tax Calculator to verify weekly wages, convert compensation between hourly and salaried structures, and adjust for unpaid breaks, leave, overtime, or taxes.
        </p>
        <p>
          Explore the related calculators below to cross-check taxes, working hours, date durations, and other everyday financial metrics.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          These calculators and tools may also be helpful:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/online-age-calculator-age-calculator-online">
          Online Age Calculator
        </a>

        <a href="/daily-water-intake-calculator">
          Daily Water Intake Calculator
        </a>

        <a href="/maintenance-calorie-calculator">
          Maintenance Calorie Calculator
        </a>

        <a href="/sale-discount-value-calculator-with-tax-percentage">
          Sale Discount Value Calculator with Tax Percentage
        </a>

        <a href="/body-mass-index-calculator-bmi">
          Body Mass Index Calculator (BMI)
        </a>

        <a href="/volume-density-mass-calculator">
          Volume Density Mass Calculator
        </a>

        <a href="/calculating-density-formula">
          Calculating Density Formula
        </a>

        <a href="/conception-date-calculator">
          Conception Date Calculator
        </a>

        <a href="/days-until-calculator">
          Days Until Calculator
        </a>

        <a href="/pregnancy-due-date-calculator">
          Pregnancy Due Date Calculator
        </a>

        <a href="/cubic-feet-per-minute-calculator">
          Cubic Feet Per Minute Calculator
        </a>

        <a href="/calculate-cubic-feet">
          Calculate Cubic Feet
        </a>

        <a href="/date-duration-calculator">
          Date Duration Calculator
        </a>

        <a href="/arabic-to-gregorian-date-converter">
          Arabic to Gregorian Date Converter
        </a>

        <a href="/date-to-date-calculator">
          Date to Date Calculator
        </a>

        <a href="/date-range-calculator">
          Date Range Calculator
        </a>

        <a href="/cubic-feet-to-cubic-yard">
          Cubic Feet to Cubic Yard Converter
        </a>

        <a href="/body-mass-index-calculator-for-female">
          Body Mass Index Calculator for Female
        </a>

        <a href="/how-to-calculate-percentage-of-difference">
          How to Calculate Percentage of Difference
        </a>

        <a href="/percent-of-difference-formula">
          Percent of Difference Formula
        </a>

        <a href="/date-and-time-calculator-duration">
          Date and Time Calculator Duration
        </a>

        <a href="/date-difference-calculator">
          Date Difference Calculator
        </a>

        <a href="/percent-to-change-formula">
          Percent to Change Formula
        </a>

        <a href="/date-and-time-calculator-between-two-dates">
          Date and Time Calculator Between Two Dates
        </a>

        <a href="/calculate-the-date-between-two-dates">
          Calculate the Date Between Two Dates
        </a>

        <a href="/date-and-time-duration-calculator">
          Date and Time Duration Calculator
        </a>

        <a href="/body-mass-index-calculator-kg-cm">
          Body Mass Index Calculator kg cm
        </a>

        <a href="/uk-tax-rate-calculator">
          UK Tax Rate Calculator
        </a>

        <a href="/us-tax-rate-calculator">
          US Tax Rate Calculator
        </a>

        <a href="/canada-tax-rate-calculator">
          Canada Tax Rate Calculator
        </a>

        <a href="/tax-rate-calculator-ontario">
          Ontario Tax Rate Calculator
        </a>

        <a href="/tax-rate-calculator-federal">
          Federal Tax Rate Calculator
        </a>

        <a href="/tax-rate-calculator-australia">
          Australia Tax Rate Calculator
        </a>

        <a href="/tax-rate-calculator-california">
          California Tax Rate Calculator
        </a>

        <a href="/after-tax-payment-calculator">
          After Tax Payment Calculator
        </a>

        <a href="/hourly-pay-calculator">
          Hourly Pay Calculator
        </a>

        <a href="/hourly-to-salary-calculator">
          Hourly to Salary Calculator
        </a>

        <a href="/salary-to-hourly-calculator">
          Salary to Hourly Calculator
        </a>

        <a href="/overtime-pay-calculator">
          Overtime Pay Calculator
        </a>

        <a href="/payroll-hours-calculator">
          Payroll Hours Calculator
        </a>

        <a href="/weekly-wage-calculator">
          Weekly Wage Calculator
        </a>

        <a href="/minimum-wage-calculator">
          Minimum Wage Calculator
        </a>

        <a href="/prorated-salary-calculator">
          Prorated Salary Calculator
        </a>

        <a href="/hourly-rate-calculator">
          Hourly Rate Calculator
        </a>

        <a href="/daily-pay-rate-calculator">
          Daily Pay Rate Calculator
        </a>

        <a href="/hourly-wage-to-salary-chart">
          Hourly Wage to Salary Chart
        </a>
      `),
          }}
        />
      </div>

      <section className="hourly-pay-tax-calculator-21" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {hourlyPayTaxCalculatorFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="hourly-pay-tax-calculator-22">
              <h3 className="hourly-pay-tax-calculator-23">
                <button
                  type="button"
                  className="hourly-pay-tax-calculator-24"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="hourly-pay-tax-calculator-25">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
