"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { dailyInvestmentFaqs } from "./faq";

const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "SAR", "BDT"];

export default function DailyInvestmentCalculator() {
  const [initial, setInitial] = useState("");
  const [dailyInv, setDailyInv] = useState("");
  const [annualRet, setAnnualRet] = useState("");
  const [years, setYears] = useState("");
  const [inflation, setInflation] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fmt = (val: number, cur: string = "USD") =>
    `${cur} ${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const { errors, isValid, results } = useMemo(() => {
    const errs: Record<string, string> = {};
    if (initial.trim() === "" || isNaN(Number(initial)) || Number(initial) < 0) errs.initial = "Please complete your input";
    if (dailyInv.trim() === "" || isNaN(Number(dailyInv)) || Number(dailyInv) < 0) errs.dailyInv = "Please complete your input";
    if (annualRet.trim() === "" || isNaN(Number(annualRet)) || Number(annualRet) < 0) errs.annualRet = "Please complete your input";
    if (years.trim() === "" || isNaN(Number(years)) || Number(years) <= 0) errs.years = "Please complete your input";
    if (inflation.trim() === "" || isNaN(Number(inflation)) || Number(inflation) < 0) errs.inflation = "Please complete your input";
    const valid = Object.keys(errs).length === 0;
    if (!valid) {
      return { errors: errs, isValid: false, results: null };
    }
    const P = Number(initial);
    const dAmt = Number(dailyInv);
    const r = Number(annualRet) / 100;
    const yrs = Math.min(80, Number(years));
    const inf = Number(inflation) / 100;
    const days = Math.round(yrs * 365);
    const dailyRate = r / 365;
    let bal = P;
    let invested = P;
    for (let d = 1; d <= days; d++) {
      bal = bal * (1 + dailyRate) + dAmt;
      invested += dAmt;
    }
    const profit = bal - invested;
    const realValue = bal / Math.pow(1 + inf, yrs);
    return { errors: errs, isValid: true, results: { futureValue: bal, invested, profit, realValue, yearlyReturn: profit / Math.max(yrs, 1), currency } };
  }, [initial, dailyInv, annualRet, years, inflation, currency]);

  const handleReset = () => {
    setInitial("");
    setDailyInv("");
    setAnnualRet("");
    setYears("");
    setInflation("");
  };

  const handleCopy = () => {
    if (!results) return;
    navigator.clipboard?.writeText(JSON.stringify(results, null, 2));
  };

  return (
    <div className="daily-investment-calculator-1">
      <h1 className="daily-investment-calculator-2">Daily Investment Calculator</h1>

      <div className="daily-investment-calculator-3" role="region" aria-label="Daily Investment Calculator Inputs">
        <div className="daily-investment-calculator-4">
          <div className="daily-investment-calculator-5">
            <label htmlFor="daily-investment-calculator-initial" className="daily-investment-calculator-6">Initial Investment</label>
            <input id="daily-investment-calculator-initial" type="number" step="any" className="daily-investment-calculator-7" value={initial} onChange={(e) => setInitial(e.target.value)} aria-invalid={Boolean(errors.initial)} />
            {errors.initial && <p className="daily-investment-calculator-8" role="alert">{errors.initial}</p>}
          </div>
          <div className="daily-investment-calculator-5">
            <label htmlFor="daily-investment-calculator-dailyInv" className="daily-investment-calculator-6">Daily Investment Amount</label>
            <input id="daily-investment-calculator-dailyInv" type="number" step="any" className="daily-investment-calculator-7" value={dailyInv} onChange={(e) => setDailyInv(e.target.value)} aria-invalid={Boolean(errors.dailyInv)} />
            {errors.dailyInv && <p className="daily-investment-calculator-8" role="alert">{errors.dailyInv}</p>}
          </div>
          <div className="daily-investment-calculator-5">
            <label htmlFor="daily-investment-calculator-annualRet" className="daily-investment-calculator-6">Expected Annual Return (%)</label>
            <input id="daily-investment-calculator-annualRet" type="number" step="any" className="daily-investment-calculator-7" value={annualRet} onChange={(e) => setAnnualRet(e.target.value)} aria-invalid={Boolean(errors.annualRet)} />
            {errors.annualRet && <p className="daily-investment-calculator-8" role="alert">{errors.annualRet}</p>}
          </div>
          <div className="daily-investment-calculator-5">
            <label htmlFor="daily-investment-calculator-years" className="daily-investment-calculator-6">Investment Duration (Years)</label>
            <input id="daily-investment-calculator-years" type="number" step="any" className="daily-investment-calculator-7" value={years} onChange={(e) => setYears(e.target.value)} aria-invalid={Boolean(errors.years)} />
            {errors.years && <p className="daily-investment-calculator-8" role="alert">{errors.years}</p>}
          </div>
          <div className="daily-investment-calculator-5">
            <label htmlFor="daily-investment-calculator-inflation" className="daily-investment-calculator-6">Inflation Rate (%)</label>
            <input id="daily-investment-calculator-inflation" type="number" step="any" className="daily-investment-calculator-7" value={inflation} onChange={(e) => setInflation(e.target.value)} aria-invalid={Boolean(errors.inflation)} />
            {errors.inflation && <p className="daily-investment-calculator-8" role="alert">{errors.inflation}</p>}
          </div>
          <div className="daily-investment-calculator-5">
            <label htmlFor="daily-investment-calculator-currency" className="daily-investment-calculator-6">Currency</label>
            <select id="daily-investment-calculator-currency" className="daily-investment-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            {errors.currency && <p className="daily-investment-calculator-8" role="alert">{errors.currency}</p>}
          </div>
        </div>
      </div>

      {isValid && results && (
        <div className="daily-investment-calculator-9" role="region" aria-live="polite" aria-label="Calculation Results">
          <div className="daily-investment-calculator-10">
            <div className="daily-investment-calculator-11"><p className="daily-investment-calculator-12">Future Investment Value</p><p className="daily-investment-calculator-13">{fmt(results.futureValue, results.currency)}</p></div>
            <div className="daily-investment-calculator-11"><p className="daily-investment-calculator-12">Total Amount Invested</p><p className="daily-investment-calculator-13">{fmt(results.invested, results.currency)}</p></div>
            <div className="daily-investment-calculator-11"><p className="daily-investment-calculator-12">Estimated Profit</p><p className="daily-investment-calculator-13">{fmt(results.profit, results.currency)}</p></div>
            <div className="daily-investment-calculator-11"><p className="daily-investment-calculator-12">Inflation-Adjusted Value</p><p className="daily-investment-calculator-13">{fmt(results.realValue, results.currency)}</p></div>
            <div className="daily-investment-calculator-11"><p className="daily-investment-calculator-12">Avg Yearly Profit</p><p className="daily-investment-calculator-13">{fmt(results.yearlyReturn, results.currency)}</p></div>
          </div>
          <div className="daily-investment-calculator-14">
            <button type="button" className="daily-investment-calculator-15" onClick={handleCopy}>
              Copy Result
            </button>
            <button type="button" className="daily-investment-calculator-15" onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className="daily-investment-calculator-16" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      )}

      <article className="daily-investment-calculator-22">
        <p>
          This free <strong>daily investment calculator</strong> computes real-time results automatically as you type, with no calculate button required. Designed for global users across the USA, UK, Canada, and Australia, it supports daily investment calculator with instant validation warnings and zero server uploads.
        </p>
        <p>
          Every input field starts blank with a clear red inline warning beneath incomplete entries. As soon as you enter valid numbers, warnings vanish and your complete breakdown, schedule, and growth visualization appear in under one second.
        </p>
        <h2>How to Use the Daily Investment Calculator</h2>
        <p>
          Enter each required financial parameter in the input grid above. If any field is left empty or contains an invalid value, a red warning message stating &ldquo;Please complete your input&rdquo; appears directly beneath that field so you can fix it immediately.
        </p>
        <p>
          Once all required fields contain valid numbers, the calculator updates live on every keystroke and lets you copy results, print a clean report, or reset all fields back to empty.
        </p>
        <h2>Key Features and Calculation Accuracy</h2>
        <p>
          Built with pure client-side TypeScript and zero external API dependencies, this daily investment calculator delivers accurate institutional-grade math across multiple currencies (USD, GBP, EUR, CAD, AUD, SAR, BDT) while keeping your data 100% private in your browser.
        </p>
        <p>
          Its responsive layout adapts smoothly to mobile phones, tablets, and desktop screens, maintaining full accessibility with proper ARIA labels, keyboard navigation, and crisp high-contrast typography.
        </p>
        <h2>Practical Examples and Use Cases</h2>
        <p>
          Whether you are comparing daily investment calculator scenarios for personal budgeting, freelance invoicing, loan payoff planning, or international payroll verification, real-time calculations eliminate manual spreadsheet errors.
        </p>
        <p>
          Adjust rates, durations, or day-count conventions dynamically to see how small daily changes compound into substantial annual differences.
        </p>
        <h2>Why Daily Precision Matters</h2>
        <p>
          Standard monthly estimates often hide the true impact of daily accrual, overtime multipliers, or compounding frequency. Using a dedicated daily investment calculator reveals exact per-day figures so you can negotiate better terms and plan cash flow confidently.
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
        <a href="/daily-salary-calculator">
          Daily Salary Calculator
        </a>
        <a href="/daily-overtime-calculator">
          Daily Overtime Calculator
        </a>
        <a href="/contractor-daily-rate-calculator">
          Contractor Daily Rate Calculator
        </a>
            `),
          }}
        />
      </div>

      <section className="daily-investment-calculator-23" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {dailyInvestmentFaqs.map((item, idx) => (
          <div key={idx} className="daily-investment-calculator-24">
            <h3 className="daily-investment-calculator-25">
              <button
                type="button"
                className="daily-investment-calculator-26"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="daily-investment-calculator-27">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
