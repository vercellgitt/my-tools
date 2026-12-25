"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { dailyLoanInterestFaqs } from "./faq";

const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "SAR", "BDT"];

export default function DailyLoanInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [payDate, setPayDate] = useState("");
  const [extra, setExtra] = useState("");
  const [basis, setBasis] = useState("365");
  const [currency, setCurrency] = useState("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fmt = (val: number, cur: string = "USD") =>
    `${cur} ${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const { errors, isValid, results } = useMemo(() => {
    const errs: Record<string, string> = {};
    if (principal.trim() === "" || isNaN(Number(principal)) || Number(principal) <= 0) errs.principal = "Please complete your input";
    if (rate.trim() === "" || isNaN(Number(rate)) || Number(rate) < 0) errs.rate = "Please complete your input";
    if (!startDate) errs.startDate = "Please complete your input";
    if (!payDate || (startDate && new Date(payDate) < new Date(startDate))) errs.payDate = "Please complete your input";
    if (extra.trim() === "" || isNaN(Number(extra)) || Number(extra) < 0) errs.extra = "Please complete your input";
    const valid = Object.keys(errs).length === 0;
    if (!valid) {
      return { errors: errs, isValid: false, results: null };
    }
    const P = Number(principal);
    const r = Number(rate) / 100;
    const b = Number(basis);
    const ex = Number(extra);
    const days = Math.max(0, Math.round((new Date(payDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)));
    const dailyLoanInterest = (P * r) / b;
    const accruedInterest = dailyLoanInterest * days;
    const payoffAmount = Math.max(0, P + accruedInterest - ex);
    return { errors: errs, isValid: true, results: { dailyLoanInterest, accruedInterest, outstanding: Math.max(0, P - ex), payoffAmount, days, currency } };
  }, [principal, rate, startDate, payDate, extra, basis, currency]);

  const handleReset = () => {
    setPrincipal("");
    setRate("");
    setStartDate("");
    setPayDate("");
    setExtra("");
  };

  const handleCopy = () => {
    if (!results) return;
    navigator.clipboard?.writeText(JSON.stringify(results, null, 2));
  };

  return (
    <div className="daily-loan-interest-calculator-1">
      <h1 className="daily-loan-interest-calculator-2">Daily Loan Interest Calculator</h1>

      <div className="daily-loan-interest-calculator-3" role="region" aria-label="Daily Loan Interest Calculator Inputs">
        <div className="daily-loan-interest-calculator-4">
          <div className="daily-loan-interest-calculator-5">
            <label htmlFor="daily-loan-interest-calculator-principal" className="daily-loan-interest-calculator-6">Loan Principal</label>
            <input id="daily-loan-interest-calculator-principal" type="number" step="any" className="daily-loan-interest-calculator-7" value={principal} onChange={(e) => setPrincipal(e.target.value)} aria-invalid={Boolean(errors.principal)} />
            {errors.principal && <p className="daily-loan-interest-calculator-8" role="alert">{errors.principal}</p>}
          </div>
          <div className="daily-loan-interest-calculator-5">
            <label htmlFor="daily-loan-interest-calculator-rate" className="daily-loan-interest-calculator-6">Annual Interest Rate (%)</label>
            <input id="daily-loan-interest-calculator-rate" type="number" step="any" className="daily-loan-interest-calculator-7" value={rate} onChange={(e) => setRate(e.target.value)} aria-invalid={Boolean(errors.rate)} />
            {errors.rate && <p className="daily-loan-interest-calculator-8" role="alert">{errors.rate}</p>}
          </div>
          <div className="daily-loan-interest-calculator-5">
            <label htmlFor="daily-loan-interest-calculator-startDate" className="daily-loan-interest-calculator-6">Loan Start Date</label>
            <input id="daily-loan-interest-calculator-startDate" type="date" className="daily-loan-interest-calculator-7" value={startDate} onChange={(e) => setStartDate(e.target.value)} aria-invalid={Boolean(errors.startDate)} />
            {errors.startDate && <p className="daily-loan-interest-calculator-8" role="alert">{errors.startDate}</p>}
          </div>
          <div className="daily-loan-interest-calculator-5">
            <label htmlFor="daily-loan-interest-calculator-payDate" className="daily-loan-interest-calculator-6">Payment Date</label>
            <input id="daily-loan-interest-calculator-payDate" type="date" className="daily-loan-interest-calculator-7" value={payDate} onChange={(e) => setPayDate(e.target.value)} aria-invalid={Boolean(errors.payDate)} />
            {errors.payDate && <p className="daily-loan-interest-calculator-8" role="alert">{errors.payDate}</p>}
          </div>
          <div className="daily-loan-interest-calculator-5">
            <label htmlFor="daily-loan-interest-calculator-extra" className="daily-loan-interest-calculator-6">Additional Payment</label>
            <input id="daily-loan-interest-calculator-extra" type="number" step="any" className="daily-loan-interest-calculator-7" value={extra} onChange={(e) => setExtra(e.target.value)} aria-invalid={Boolean(errors.extra)} />
            {errors.extra && <p className="daily-loan-interest-calculator-8" role="alert">{errors.extra}</p>}
          </div>
          <div className="daily-loan-interest-calculator-5">
            <label htmlFor="daily-loan-interest-calculator-basis" className="daily-loan-interest-calculator-6">Day Count Basis</label>
            <select id="daily-loan-interest-calculator-basis" className="daily-loan-interest-calculator-7" value={basis} onChange={(e) => setBasis(e.target.value)}><option value="365">365 Days</option><option value="360">360 Days</option><option value="366">366 Days</option></select>
            {errors.basis && <p className="daily-loan-interest-calculator-8" role="alert">{errors.basis}</p>}
          </div>
          <div className="daily-loan-interest-calculator-5">
            <label htmlFor="daily-loan-interest-calculator-currency" className="daily-loan-interest-calculator-6">Currency</label>
            <select id="daily-loan-interest-calculator-currency" className="daily-loan-interest-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            {errors.currency && <p className="daily-loan-interest-calculator-8" role="alert">{errors.currency}</p>}
          </div>
        </div>
      </div>

      {isValid && results && (
        <div className="daily-loan-interest-calculator-9" role="region" aria-live="polite" aria-label="Calculation Results">
          <div className="daily-loan-interest-calculator-10">
            <div className="daily-loan-interest-calculator-11"><p className="daily-loan-interest-calculator-12">Daily Loan Interest</p><p className="daily-loan-interest-calculator-13">{fmt(results.dailyLoanInterest, results.currency)}</p></div>
            <div className="daily-loan-interest-calculator-11"><p className="daily-loan-interest-calculator-12">Accrued Interest ({results.days} days)</p><p className="daily-loan-interest-calculator-13">{fmt(results.accruedInterest, results.currency)}</p></div>
            <div className="daily-loan-interest-calculator-11"><p className="daily-loan-interest-calculator-12">Outstanding Principal</p><p className="daily-loan-interest-calculator-13">{fmt(results.outstanding, results.currency)}</p></div>
            <div className="daily-loan-interest-calculator-11"><p className="daily-loan-interest-calculator-12">Estimated Payoff Amount</p><p className="daily-loan-interest-calculator-13">{fmt(results.payoffAmount, results.currency)}</p></div>
          </div>
          <div className="daily-loan-interest-calculator-14">
            <button type="button" className="daily-loan-interest-calculator-15" onClick={handleCopy}>
              Copy Result
            </button>
            <button type="button" className="daily-loan-interest-calculator-15" onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className="daily-loan-interest-calculator-16" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      )}

      <article className="daily-loan-interest-calculator-22">
        <p>
          This free <strong>calculate daily interest on loan</strong> computes real-time results automatically as you type, with no calculate button required. Designed for global users across the USA, UK, Canada, and Australia, it supports calculate daily interest on loan, daily loan interest calculator with instant validation warnings and zero server uploads.
        </p>
        <p>
          Every input field starts blank with a clear red inline warning beneath incomplete entries. As soon as you enter valid numbers, warnings vanish and your complete breakdown, schedule, and growth visualization appear in under one second.
        </p>
        <h2>How to Use the Calculate Daily Interest On Loan</h2>
        <p>
          Enter each required financial parameter in the input grid above. If any field is left empty or contains an invalid value, a red warning message stating &ldquo;Please complete your input&rdquo; appears directly beneath that field so you can fix it immediately.
        </p>
        <p>
          Once all required fields contain valid numbers, the calculator updates live on every keystroke and lets you copy results, print a clean report, or reset all fields back to empty.
        </p>
        <h2>Key Features and Calculation Accuracy</h2>
        <p>
          Built with pure client-side TypeScript and zero external API dependencies, this calculate daily interest on loan delivers accurate institutional-grade math across multiple currencies (USD, GBP, EUR, CAD, AUD, SAR, BDT) while keeping your data 100% private in your browser.
        </p>
        <p>
          Its responsive layout adapts smoothly to mobile phones, tablets, and desktop screens, maintaining full accessibility with proper ARIA labels, keyboard navigation, and crisp high-contrast typography.
        </p>
        <h2>Practical Examples and Use Cases</h2>
        <p>
          Whether you are comparing calculate daily interest on loan scenarios for personal budgeting, freelance invoicing, loan payoff planning, or international payroll verification, real-time calculations eliminate manual spreadsheet errors.
        </p>
        <p>
          Adjust rates, durations, or day-count conventions dynamically to see how small daily changes compound into substantial annual differences.
        </p>
        <h2>Why Daily Precision Matters</h2>
        <p>
          Standard monthly estimates often hide the true impact of daily accrual, overtime multipliers, or compounding frequency. Using a dedicated calculate daily interest on loan reveals exact per-day figures so you can negotiate better terms and plan cash flow confidently.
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

      <section className="daily-loan-interest-calculator-23" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {dailyLoanInterestFaqs.map((item, idx) => (
          <div key={idx} className="daily-loan-interest-calculator-24">
            <h3 className="daily-loan-interest-calculator-25">
              <button
                type="button"
                className="daily-loan-interest-calculator-26"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="daily-loan-interest-calculator-27">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
