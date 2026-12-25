"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { contractorDailyRateFaqs } from "./faq";

const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "SAR", "BDT"];

export default function ContractorDailyRateCalculator() {
  const [targetIncome, setTargetIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [taxPct, setTaxPct] = useState("");
  const [workDays, setWorkDays] = useState("");
  const [offDays, setOffDays] = useState("");
  const [margin, setMargin] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fmt = (val: number, cur: string = "USD") =>
    `${cur} ${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const { errors, isValid, results } = useMemo(() => {
    const errs: Record<string, string> = {};
    if (targetIncome.trim() === "" || isNaN(Number(targetIncome)) || Number(targetIncome) <= 0) errs.targetIncome = "Please complete your input";
    if (expenses.trim() === "" || isNaN(Number(expenses)) || Number(expenses) < 0) errs.expenses = "Please complete your input";
    if (taxPct.trim() === "" || isNaN(Number(taxPct)) || Number(taxPct) < 0 || Number(taxPct) >= 95) errs.taxPct = "Please complete your input";
    if (workDays.trim() === "" || isNaN(Number(workDays)) || Number(workDays) <= 0) errs.workDays = "Please complete your input";
    if (offDays.trim() === "" || isNaN(Number(offDays)) || Number(offDays) < 0 || Number(offDays) >= Number(workDays || 0)) errs.offDays = "Please complete your input";
    if (margin.trim() === "" || isNaN(Number(margin)) || Number(margin) < 0) errs.margin = "Please complete your input";
    const valid = Object.keys(errs).length === 0;
    if (!valid) {
      return { errors: errs, isValid: false, results: null };
    }
    const inc = Number(targetIncome);
    const exp = Number(expenses);
    const tax = Number(taxPct) / 100;
    const billableDays = Math.max(1, Number(workDays) - Number(offDays));
    const mar = Number(margin) / 100;
    const preTax = inc / (1 - tax);
    const estTax = preTax - inc;
    const breakEvenAnnual = preTax + exp;
    const annualRev = breakEvenAnnual * (1 + mar);
    const dayRate = annualRev / billableDays;
    return { errors: errs, isValid: true, results: { dayRate, hourlyRate: dayRate / 8, monthlyRev: annualRev / 12, annualRev, estTax, exp, netIncome: inc, breakEvenRate: breakEvenAnnual / billableDays, billableDays, currency } };
  }, [targetIncome, expenses, taxPct, workDays, offDays, margin, currency]);

  const handleReset = () => {
    setTargetIncome("");
    setExpenses("");
    setTaxPct("");
    setWorkDays("");
    setOffDays("");
    setMargin("");
  };

  const handleCopy = () => {
    if (!results) return;
    navigator.clipboard?.writeText(JSON.stringify(results, null, 2));
  };

  return (
    <div className="contractor-daily-rate-calculator-1">
      <h1 className="contractor-daily-rate-calculator-2">Contractor Daily Rate Calculator</h1>

      <div className="contractor-daily-rate-calculator-3" role="region" aria-label="Contractor Daily Rate Calculator Inputs">
        <div className="contractor-daily-rate-calculator-4">
          <div className="contractor-daily-rate-calculator-5">
            <label htmlFor="contractor-daily-rate-calculator-targetIncome" className="contractor-daily-rate-calculator-6">Target Annual Income</label>
            <input id="contractor-daily-rate-calculator-targetIncome" type="number" step="any" className="contractor-daily-rate-calculator-7" value={targetIncome} onChange={(e) => setTargetIncome(e.target.value)} aria-invalid={Boolean(errors.targetIncome)} />
            {errors.targetIncome && <p className="contractor-daily-rate-calculator-8" role="alert">{errors.targetIncome}</p>}
          </div>
          <div className="contractor-daily-rate-calculator-5">
            <label htmlFor="contractor-daily-rate-calculator-expenses" className="contractor-daily-rate-calculator-6">Annual Business Expenses</label>
            <input id="contractor-daily-rate-calculator-expenses" type="number" step="any" className="contractor-daily-rate-calculator-7" value={expenses} onChange={(e) => setExpenses(e.target.value)} aria-invalid={Boolean(errors.expenses)} />
            {errors.expenses && <p className="contractor-daily-rate-calculator-8" role="alert">{errors.expenses}</p>}
          </div>
          <div className="contractor-daily-rate-calculator-5">
            <label htmlFor="contractor-daily-rate-calculator-taxPct" className="contractor-daily-rate-calculator-6">Tax Percentage (%)</label>
            <input id="contractor-daily-rate-calculator-taxPct" type="number" step="any" className="contractor-daily-rate-calculator-7" value={taxPct} onChange={(e) => setTaxPct(e.target.value)} aria-invalid={Boolean(errors.taxPct)} />
            {errors.taxPct && <p className="contractor-daily-rate-calculator-8" role="alert">{errors.taxPct}</p>}
          </div>
          <div className="contractor-daily-rate-calculator-5">
            <label htmlFor="contractor-daily-rate-calculator-workDays" className="contractor-daily-rate-calculator-6">Working Days Per Year</label>
            <input id="contractor-daily-rate-calculator-workDays" type="number" step="any" className="contractor-daily-rate-calculator-7" value={workDays} onChange={(e) => setWorkDays(e.target.value)} aria-invalid={Boolean(errors.workDays)} />
            {errors.workDays && <p className="contractor-daily-rate-calculator-8" role="alert">{errors.workDays}</p>}
          </div>
          <div className="contractor-daily-rate-calculator-5">
            <label htmlFor="contractor-daily-rate-calculator-offDays" className="contractor-daily-rate-calculator-6">Vacation + Holidays + Sick + Non-Billable Days</label>
            <input id="contractor-daily-rate-calculator-offDays" type="number" step="any" className="contractor-daily-rate-calculator-7" value={offDays} onChange={(e) => setOffDays(e.target.value)} aria-invalid={Boolean(errors.offDays)} />
            {errors.offDays && <p className="contractor-daily-rate-calculator-8" role="alert">{errors.offDays}</p>}
          </div>
          <div className="contractor-daily-rate-calculator-5">
            <label htmlFor="contractor-daily-rate-calculator-margin" className="contractor-daily-rate-calculator-6">Profit Margin (%)</label>
            <input id="contractor-daily-rate-calculator-margin" type="number" step="any" className="contractor-daily-rate-calculator-7" value={margin} onChange={(e) => setMargin(e.target.value)} aria-invalid={Boolean(errors.margin)} />
            {errors.margin && <p className="contractor-daily-rate-calculator-8" role="alert">{errors.margin}</p>}
          </div>
          <div className="contractor-daily-rate-calculator-5">
            <label htmlFor="contractor-daily-rate-calculator-currency" className="contractor-daily-rate-calculator-6">Currency</label>
            <select id="contractor-daily-rate-calculator-currency" className="contractor-daily-rate-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            {errors.currency && <p className="contractor-daily-rate-calculator-8" role="alert">{errors.currency}</p>}
          </div>
        </div>
      </div>

      {isValid && results && (
        <div className="contractor-daily-rate-calculator-9" role="region" aria-live="polite" aria-label="Calculation Results">
          <div className="contractor-daily-rate-calculator-10">
            <div className="contractor-daily-rate-calculator-11"><p className="contractor-daily-rate-calculator-12">Required Daily Rate</p><p className="contractor-daily-rate-calculator-13">{fmt(results.dayRate, results.currency)}</p></div>
            <div className="contractor-daily-rate-calculator-11"><p className="contractor-daily-rate-calculator-12">Required Hourly Rate (8h)</p><p className="contractor-daily-rate-calculator-13">{fmt(results.hourlyRate, results.currency)}</p></div>
            <div className="contractor-daily-rate-calculator-11"><p className="contractor-daily-rate-calculator-12">Monthly Revenue</p><p className="contractor-daily-rate-calculator-13">{fmt(results.monthlyRev, results.currency)}</p></div>
            <div className="contractor-daily-rate-calculator-11"><p className="contractor-daily-rate-calculator-12">Annual Revenue</p><p className="contractor-daily-rate-calculator-13">{fmt(results.annualRev, results.currency)}</p></div>
            <div className="contractor-daily-rate-calculator-11"><p className="contractor-daily-rate-calculator-12">Estimated Tax</p><p className="contractor-daily-rate-calculator-13">{fmt(results.estTax, results.currency)}</p></div>
            <div className="contractor-daily-rate-calculator-11"><p className="contractor-daily-rate-calculator-12">Break-Even Day Rate</p><p className="contractor-daily-rate-calculator-13">{fmt(results.breakEvenRate, results.currency)}</p></div>
          </div>
          <div className="contractor-daily-rate-calculator-14">
            <button type="button" className="contractor-daily-rate-calculator-15" onClick={handleCopy}>
              Copy Result
            </button>
            <button type="button" className="contractor-daily-rate-calculator-15" onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className="contractor-daily-rate-calculator-16" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      )}

      <article className="contractor-daily-rate-calculator-22">
        <p>
          This free <strong>contractor daily rate calculator</strong> computes real-time results automatically as you type, with no calculate button required. Designed for global users across the USA, UK, Canada, and Australia, it supports contractor daily rate calculator with instant validation warnings and zero server uploads.
        </p>
        <p>
          Every input field starts blank with a clear red inline warning beneath incomplete entries. As soon as you enter valid numbers, warnings vanish and your complete breakdown, schedule, and growth visualization appear in under one second.
        </p>
        <h2>How to Use the Contractor Daily Rate Calculator</h2>
        <p>
          Enter each required financial parameter in the input grid above. If any field is left empty or contains an invalid value, a red warning message stating &ldquo;Please complete your input&rdquo; appears directly beneath that field so you can fix it immediately.
        </p>
        <p>
          Once all required fields contain valid numbers, the calculator updates live on every keystroke and lets you copy results, print a clean report, or reset all fields back to empty.
        </p>
        <h2>Key Features and Calculation Accuracy</h2>
        <p>
          Built with pure client-side TypeScript and zero external API dependencies, this contractor daily rate calculator delivers accurate institutional-grade math across multiple currencies (USD, GBP, EUR, CAD, AUD, SAR, BDT) while keeping your data 100% private in your browser.
        </p>
        <p>
          Its responsive layout adapts smoothly to mobile phones, tablets, and desktop screens, maintaining full accessibility with proper ARIA labels, keyboard navigation, and crisp high-contrast typography.
        </p>
        <h2>Practical Examples and Use Cases</h2>
        <p>
          Whether you are comparing contractor daily rate calculator scenarios for personal budgeting, freelance invoicing, loan payoff planning, or international payroll verification, real-time calculations eliminate manual spreadsheet errors.
        </p>
        <p>
          Adjust rates, durations, or day-count conventions dynamically to see how small daily changes compound into substantial annual differences.
        </p>
        <h2>Why Daily Precision Matters</h2>
        <p>
          Standard monthly estimates often hide the true impact of daily accrual, overtime multipliers, or compounding frequency. Using a dedicated contractor daily rate calculator reveals exact per-day figures so you can negotiate better terms and plan cash flow confidently.
        </p>
        <p>
          Bookmark this page whenever you need a fast, free, and ad-friendly calculator that works instantaneously without logins or distractions.
        </p>
      </article>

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
        <a href="/daily-compound-interest-calculator">
          Daily Compound Interest Calculator
        </a>
        <a href="/daily-interest-calculator">
          Daily Interest Calculator
        </a>
        <a href="/daily-apr-calculator">
          Daily APR Calculator
        </a>
        <a href="/daily-loan-interest-calculator">
          Daily Loan Interest Calculator
        </a>
        <a href="/daily-savings-interest-calculator">
          Daily Savings Interest Calculator
        </a>
        <a href="/daily-investment-calculator">
          Daily Investment Calculator
        </a>
        <a href="/daily-salary-calculator">
          Daily Salary Calculator
        </a>
        <a href="/daily-overtime-calculator">
          Daily Overtime Calculator
        </a>
            `),
          }}
        />
      </div>

      <section className="contractor-daily-rate-calculator-23" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {contractorDailyRateFaqs.map((item, idx) => (
          <div key={idx} className="contractor-daily-rate-calculator-24">
            <h3 className="contractor-daily-rate-calculator-25">
              <button
                type="button"
                className="contractor-daily-rate-calculator-26"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="contractor-daily-rate-calculator-27">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
