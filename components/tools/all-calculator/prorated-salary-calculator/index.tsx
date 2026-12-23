"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { proratedSalaryCalculatorFaqs } from "./faq";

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

export default function ProratedSalaryCalculator() {
  const [currency, setCurrency] = useState("USD");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sym = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  const fmt = (n: number) =>
    `${sym}${Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;

  const [annualSalary, setAnnualSalary] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [paidDays, setPaidDays] = useState("");
  const [unpaidDays, setUnpaidDays] = useState("");

  const vAnn = annualSalary.trim() !== "" && Number(annualSalary) > 0;
  const vDpw = daysPerWeek.trim() !== "" && Number(daysPerWeek) > 0 && Number(daysPerWeek) <= 7;
  const vPaid = paidDays.trim() !== "" && Number(paidDays) >= 0;
  const vUnp = unpaidDays.trim() !== "" && Number(unpaidDays) >= 0;
  const isValid = vAnn && vDpw && vPaid && vUnp;

  const calc = useMemo(() => {
    if (!isValid) return null;
    const annualWorkDays = Number(daysPerWeek) * 52;
    const daily = Number(annualSalary) / annualWorkDays;
    const weekly = daily * Number(daysPerWeek);
    const unpaidDed = daily * Number(unpaidDays);
    const prorated = Math.max(0, daily * Number(paidDays) - unpaidDed);
    return { daily, weekly, unpaidDed, prorated };
  }, [isValid, annualSalary, daysPerWeek, paidDays, unpaidDays]);

  const copyText = calc
    ? `Daily: ${fmt(calc.daily)}\nWeekly: ${fmt(calc.weekly)}\nUnpaid Leave Deduction: ${fmt(calc.unpaidDed)}\nTotal Payable Prorated: ${fmt(calc.prorated)}`
    : "";

  const handleReset = () => {
    setAnnualSalary(""); setDaysPerWeek(""); setPaidDays(""); setUnpaidDays("");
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
    <main className="prorated-salary-calculator-1">
      <h1 className="prorated-salary-calculator-2">Prorated Salary Calculator</h1>

      <section className="prorated-salary-calculator-3" aria-label="Prorated Salary Calculator Inputs">
        <div className="prorated-salary-calculator-4">
          <div className="prorated-salary-calculator-5">
            <label htmlFor="psc-ann" className="prorated-salary-calculator-6">Annual Salary</label>
            <input id="psc-ann" type="number" step="any" className="prorated-salary-calculator-7" value={annualSalary} onChange={(e) => setAnnualSalary(e.target.value)} placeholder="e.g. 60000" />
            <p className="prorated-salary-calculator-8">{!vAnn ? "Please complete your input" : ""}</p>
          </div>
          <div className="prorated-salary-calculator-5">
            <label htmlFor="psc-dpw" className="prorated-salary-calculator-6">Working Days Per Week</label>
            <input id="psc-dpw" type="number" step="any" className="prorated-salary-calculator-7" value={daysPerWeek} onChange={(e) => setDaysPerWeek(e.target.value)} placeholder="e.g. 5" />
            <p className="prorated-salary-calculator-8">{!vDpw ? "Please complete your input" : ""}</p>
          </div>
          <div className="prorated-salary-calculator-5">
            <label htmlFor="psc-paid" className="prorated-salary-calculator-6">Paid Working Days</label>
            <input id="psc-paid" type="number" step="any" className="prorated-salary-calculator-7" value={paidDays} onChange={(e) => setPaidDays(e.target.value)} placeholder="e.g. 15" />
            <p className="prorated-salary-calculator-8">{!vPaid ? "Please complete your input" : ""}</p>
          </div>
          <div className="prorated-salary-calculator-5">
            <label htmlFor="psc-unp" className="prorated-salary-calculator-6">Unpaid Leave Days</label>
            <input id="psc-unp" type="number" step="any" className="prorated-salary-calculator-7" value={unpaidDays} onChange={(e) => setUnpaidDays(e.target.value)} placeholder="e.g. 2" />
            <p className="prorated-salary-calculator-8">{!vUnp ? "Please complete your input" : ""}</p>
          </div>
          <div className="prorated-salary-calculator-5">
            <label htmlFor="psc-cur" className="prorated-salary-calculator-6">Currency</label>
            <select id="psc-cur" className="prorated-salary-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>)}
            </select>
          </div>
        </div>

        {isValid && (
          <div className="prorated-salary-calculator-9" aria-live="polite">
            <div className="prorated-salary-calculator-10">
              <div className="prorated-salary-calculator-11"><span className="prorated-salary-calculator-12">Prorated Payable Salary</span><p className="prorated-salary-calculator-13">{fmt(calc!.prorated)}</p></div>
              <div className="prorated-salary-calculator-11"><span className="prorated-salary-calculator-12">Daily Salary</span><p className="prorated-salary-calculator-13">{fmt(calc!.daily)}</p></div>
              <div className="prorated-salary-calculator-11"><span className="prorated-salary-calculator-12">Weekly Salary</span><p className="prorated-salary-calculator-13">{fmt(calc!.weekly)}</p></div>
              <div className="prorated-salary-calculator-11"><span className="prorated-salary-calculator-12">Unpaid Leave Deduction</span><p className="prorated-salary-calculator-13">{fmt(calc!.unpaidDed)}</p></div>
            </div>
            <div className="prorated-salary-calculator-14">
              <button type="button" className="prorated-salary-calculator-15" onClick={handleCopy}>
                Copy Results
              </button>
              <button type="button" className="prorated-salary-calculator-16" onClick={handlePrint}>
                Print
              </button>
              
              <button type="button" className="prorated-salary-calculator-16" onClick={handleReset}>
                Reset
              </button>
              {copied && <span className="prorated-salary-calculator-28">Copied!</span>}
            </div>
          </div>
        )}
      </section>

      <article className="prorated-salary-calculator-18">
        <p>
          Our free online Prorated Salary Calculator provides instant, accurate calculations for calculate prorated salary, pay calculator pro rata, partial month salary, and unpaid leave deduction directly in your browser.
          Enter your own figures in every required field above to view automatic results without clicking a calculate button.
        </p>
        <p>
          Every input includes clear inline validation so incomplete fields display a helpful warning message until corrected.
          As soon as your values are valid, the full earnings breakdown, tables, and action controls appear immediately.
        </p>
        <p>
          Because all processing runs client-side with zero external API calls, your compensation data stays completely private and the tool loads in under a second on both desktop and mobile devices.
        </p>


        <h2>How to Use the Prorated Salary Calculator</h2>
        <p>
          Start by selecting your preferred currency from the dropdown menu. Every monetary input accepts decimals so you can enter exact rates, schedules, hours, or deductions.
        </p>
        <p>
          Leave no required field empty. If an input is missing or invalid, a red warning message stating &quot;Please complete your input&quot; appears directly beneath that field and disappears once a valid number is entered.
        </p>

        <h2>Calculation Formula Used</h2>
        <div className="prorated-salary-calculator-26">Prorated Salary = (Annual Salary ÷ Total Annual Workdays) × (Paid Days − Unpaid Leave Days)</div>
        <p>
          This standardized payroll formula ensures transparent, repeatable results when comparing job offers, auditing paychecks, or planning your annual budget.
        </p>

        <h2>Key Features of This Prorated Salary Calculator</h2>
        <p>
          Built for speed, accessibility, and clarity, this calculator updates automatically as you type, supports multiple international currencies, and formats figures cleanly for quick reading.
        </p>
        <p>
          Once valid results are generated, you can copy the full breakdown to your clipboard, print a clean copy for records, or reset all fields with a single click.
        </p>

        <h2>Practical Examples and Use Cases</h2>
        <p>
          Employees, HR professionals, freelancers, and small business owners use the Prorated Salary Calculator to verify weekly wages, convert compensation between hourly and salaried structures, and adjust for unpaid breaks, leave, overtime, or taxes.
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

        <a href="/hourly-pay-tax-calculator">
          Hourly Pay Tax Calculator
        </a>

        <a href="/weekly-wage-calculator">
          Weekly Wage Calculator
        </a>

        <a href="/minimum-wage-calculator">
          Minimum Wage Calculator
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

      <section className="prorated-salary-calculator-21" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {proratedSalaryCalculatorFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="prorated-salary-calculator-22">
              <h3 className="prorated-salary-calculator-23">
                <button
                  type="button"
                  className="prorated-salary-calculator-24"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="prorated-salary-calculator-25">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
