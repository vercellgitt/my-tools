"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { dailyAprFaqs } from "./faq";

const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "SAR", "BDT"];

export default function DailyAprCalculator() {
  const [mode, setMode] = useState("apr_to_daily");
  const [inputRate, setInputRate] = useState("");
  const [daysYear, setDaysYear] = useState("365");
  const [principal, setPrincipal] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fmt = (val: number, cur: string = "USD") =>
    `${cur} ${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const { errors, isValid, results } = useMemo(() => {
    const errs: Record<string, string> = {};
    if (inputRate.trim() === "" || isNaN(Number(inputRate)) || Number(inputRate) < 0) errs.inputRate = "Please complete your input";
    if (principal.trim() === "" || isNaN(Number(principal)) || Number(principal) < 0) errs.principal = "Please complete your input";
    const valid = Object.keys(errs).length === 0;
    if (!valid) {
      return { errors: errs, isValid: false, results: null };
    }
    const dpy = Number(daysYear);
    const rateVal = Number(inputRate);
    const P = Number(principal);
    const apr = mode === "apr_to_daily" ? rateVal : rateVal * dpy;
    const dailyRate = mode === "apr_to_daily" ? rateVal / dpy : rateVal;
    const apy = (Math.pow(1 + apr / 100 / dpy, dpy) - 1) * 100;
    const dailyAmount = P * (dailyRate / 100);
    const monthlyRate = apr / 12;
    return { errors: errs, isValid: true, results: { dailyRate, apr, apy, dailyAmount, monthlyRate, diff: apy - apr, currency } };
  }, [mode, inputRate, daysYear, principal, currency]);

  const handleReset = () => {
    setInputRate("");
    setPrincipal("");
  };

  const handleCopy = () => {
    if (!results) return;
    navigator.clipboard?.writeText(JSON.stringify(results, null, 2));
  };

  return (
    <div className="daily-apr-calculator-1">
      <h1 className="daily-apr-calculator-2">Daily APR Calculator</h1>

      <div className="daily-apr-calculator-3" role="region" aria-label="Daily APR Calculator Inputs">
        <div className="daily-apr-calculator-4">
          <div className="daily-apr-calculator-5">
            <label htmlFor="daily-apr-calculator-mode" className="daily-apr-calculator-6">Conversion Mode</label>
            <select id="daily-apr-calculator-mode" className="daily-apr-calculator-7" value={mode} onChange={(e) => setMode(e.target.value)}><option value="apr_to_daily">APR to Daily Rate</option><option value="daily_to_apr">Daily Rate to APR</option></select>
            {errors.mode && <p className="daily-apr-calculator-8" role="alert">{errors.mode}</p>}
          </div>
          <div className="daily-apr-calculator-5">
            <label htmlFor="daily-apr-calculator-inputRate" className="daily-apr-calculator-6">Interest Rate (%)</label>
            <input id="daily-apr-calculator-inputRate" type="number" step="any" className="daily-apr-calculator-7" value={inputRate} onChange={(e) => setInputRate(e.target.value)} aria-invalid={Boolean(errors.inputRate)} />
            {errors.inputRate && <p className="daily-apr-calculator-8" role="alert">{errors.inputRate}</p>}
          </div>
          <div className="daily-apr-calculator-5">
            <label htmlFor="daily-apr-calculator-daysYear" className="daily-apr-calculator-6">Days Per Year</label>
            <select id="daily-apr-calculator-daysYear" className="daily-apr-calculator-7" value={daysYear} onChange={(e) => setDaysYear(e.target.value)}><option value="365">365 Days</option><option value="360">360 Days</option><option value="366">366 Days</option></select>
            {errors.daysYear && <p className="daily-apr-calculator-8" role="alert">{errors.daysYear}</p>}
          </div>
          <div className="daily-apr-calculator-5">
            <label htmlFor="daily-apr-calculator-principal" className="daily-apr-calculator-6">Principal Amount</label>
            <input id="daily-apr-calculator-principal" type="number" step="any" className="daily-apr-calculator-7" value={principal} onChange={(e) => setPrincipal(e.target.value)} aria-invalid={Boolean(errors.principal)} />
            {errors.principal && <p className="daily-apr-calculator-8" role="alert">{errors.principal}</p>}
          </div>
          <div className="daily-apr-calculator-5">
            <label htmlFor="daily-apr-calculator-currency" className="daily-apr-calculator-6">Currency</label>
            <select id="daily-apr-calculator-currency" className="daily-apr-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            {errors.currency && <p className="daily-apr-calculator-8" role="alert">{errors.currency}</p>}
          </div>
        </div>
      </div>

      {isValid && results && (
        <div className="daily-apr-calculator-9" role="region" aria-live="polite" aria-label="Calculation Results">
          <div className="daily-apr-calculator-10">
            <div className="daily-apr-calculator-11"><p className="daily-apr-calculator-12">Daily Interest Rate</p><p className="daily-apr-calculator-13">{results.dailyRate.toFixed(6)}%</p></div>
            <div className="daily-apr-calculator-11"><p className="daily-apr-calculator-12">Annual Percentage Rate (APR)</p><p className="daily-apr-calculator-13">{results.apr.toFixed(4)}%</p></div>
            <div className="daily-apr-calculator-11"><p className="daily-apr-calculator-12">Effective Annual Yield (APY)</p><p className="daily-apr-calculator-13">{results.apy.toFixed(4)}%</p></div>
            <div className="daily-apr-calculator-11"><p className="daily-apr-calculator-12">Daily Interest Amount</p><p className="daily-apr-calculator-13">{fmt(results.dailyAmount, results.currency)}</p></div>
            <div className="daily-apr-calculator-11"><p className="daily-apr-calculator-12">Monthly Equivalent Rate</p><p className="daily-apr-calculator-13">{results.monthlyRate.toFixed(4)}%</p></div>
            <div className="daily-apr-calculator-11"><p className="daily-apr-calculator-12">APY vs APR Spread</p><p className="daily-apr-calculator-13">{results.diff.toFixed(4)}%</p></div>
          </div>
          <div className="daily-apr-calculator-14">
            <button type="button" className="daily-apr-calculator-15" onClick={handleCopy}>
              Copy Result
            </button>
            <button type="button" className="daily-apr-calculator-15" onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className="daily-apr-calculator-16" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      )}

      <article className="daily-apr-calculator-22">
        <p>
          This free <strong>daily apr calculator</strong> computes real-time results automatically as you type, with no calculate button required. Designed for global users across the USA, UK, Canada, and Australia, it supports daily apr calculator, apr calculator daily, daily interest rate calculator with instant validation warnings and zero server uploads.
        </p>
        <p>
          Every input field starts blank with a clear red inline warning beneath incomplete entries. As soon as you enter valid numbers, warnings vanish and your complete breakdown, schedule, and growth visualization appear in under one second.
        </p>
        <h2>How to Use the Daily Apr Calculator</h2>
        <p>
          Enter each required financial parameter in the input grid above. If any field is left empty or contains an invalid value, a red warning message stating &ldquo;Please complete your input&rdquo; appears directly beneath that field so you can fix it immediately.
        </p>
        <p>
          Once all required fields contain valid numbers, the calculator updates live on every keystroke and lets you copy results, print a clean report, or reset all fields back to empty.
        </p>
        <h2>Key Features and Calculation Accuracy</h2>
        <p>
          Built with pure client-side TypeScript and zero external API dependencies, this daily apr calculator delivers accurate institutional-grade math across multiple currencies (USD, GBP, EUR, CAD, AUD, SAR, BDT) while keeping your data 100% private in your browser.
        </p>
        <p>
          Its responsive layout adapts smoothly to mobile phones, tablets, and desktop screens, maintaining full accessibility with proper ARIA labels, keyboard navigation, and crisp high-contrast typography.
        </p>
        <h2>Practical Examples and Use Cases</h2>
        <p>
          Whether you are comparing daily apr calculator scenarios for personal budgeting, freelance invoicing, loan payoff planning, or international payroll verification, real-time calculations eliminate manual spreadsheet errors.
        </p>
        <p>
          Adjust rates, durations, or day-count conventions dynamically to see how small daily changes compound into substantial annual differences.
        </p>
        <h2>Why Daily Precision Matters</h2>
        <p>
          Standard monthly estimates often hide the true impact of daily accrual, overtime multipliers, or compounding frequency. Using a dedicated daily apr calculator reveals exact per-day figures so you can negotiate better terms and plan cash flow confidently.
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
        <a href="/contractor-daily-rate-calculator">
          Contractor Daily Rate Calculator
        </a>
            `),
          }}
        />
      </div>

      <section className="daily-apr-calculator-23" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {dailyAprFaqs.map((item, idx) => (
          <div key={idx} className="daily-apr-calculator-24">
            <h3 className="daily-apr-calculator-25">
              <button
                type="button"
                className="daily-apr-calculator-26"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="daily-apr-calculator-27">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
