"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { dailyOvertimeFaqs } from "./faq";

const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "SAR", "BDT"];

export default function DailyOvertimeCalculator() {
  const [hourlyRate, setHourlyRate] = useState("");
  const [regHours, setRegHours] = useState("");
  const [actualHours, setActualHours] = useState("");
  const [unpaidBreak, setUnpaidBreak] = useState("");
  const [otMult, setOtMult] = useState("");
  const [dtThreshold, setDtThreshold] = useState("");
  const [workDays, setWorkDays] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fmt = (val: number, cur: string = "USD") =>
    `${cur} ${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const { errors, isValid, results } = useMemo(() => {
    const errs: Record<string, string> = {};
    if (hourlyRate.trim() === "" || isNaN(Number(hourlyRate)) || Number(hourlyRate) <= 0) errs.hourlyRate = "Please complete your input";
    if (regHours.trim() === "" || isNaN(Number(regHours)) || Number(regHours) <= 0) errs.regHours = "Please complete your input";
    if (actualHours.trim() === "" || isNaN(Number(actualHours)) || Number(actualHours) <= 0) errs.actualHours = "Please complete your input";
    if (unpaidBreak.trim() === "" || isNaN(Number(unpaidBreak)) || Number(unpaidBreak) < 0) errs.unpaidBreak = "Please complete your input";
    if (otMult.trim() === "" || isNaN(Number(otMult)) || Number(otMult) < 1) errs.otMult = "Please complete your input";
    if (dtThreshold.trim() === "" || isNaN(Number(dtThreshold)) || Number(dtThreshold) <= 0) errs.dtThreshold = "Please complete your input";
    if (workDays.trim() === "" || isNaN(Number(workDays)) || Number(workDays) <= 0) errs.workDays = "Please complete your input";
    const valid = Object.keys(errs).length === 0;
    if (!valid) {
      return { errors: errs, isValid: false, results: null };
    }
    const hr = Number(hourlyRate);
    const regCap = Number(regHours);
    const netWorked = Math.max(0, Number(actualHours) - Number(unpaidBreak));
    const dtCap = Number(dtThreshold);
    const otM = Number(otMult);
    const days = Number(workDays);
    const regularHrs = Math.min(netWorked, regCap);
    const dtHrs = Math.max(0, netWorked - dtCap);
    const otHrs = Math.max(0, netWorked - regCap - dtHrs);
    const regularPay = regularHrs * hr;
    const overtimePay = otHrs * hr * otM + dtHrs * hr * 2;
    const totalDaily = regularPay + overtimePay;
    return { errors: errs, isValid: true, results: { regularHrs, otHrs, dtHrs, regularPay, overtimePay, totalDaily, monthlyOtPay: overtimePay * days, currency } };
  }, [hourlyRate, regHours, actualHours, unpaidBreak, otMult, dtThreshold, workDays, currency]);

  const handleReset = () => {
    setHourlyRate("");
    setRegHours("");
    setActualHours("");
    setUnpaidBreak("");
    setOtMult("");
    setDtThreshold("");
    setWorkDays("");
  };

  const handleCopy = () => {
    if (!results) return;
    navigator.clipboard?.writeText(JSON.stringify(results, null, 2));
  };

  return (
    <div className="daily-overtime-calculator-1">
      <h1 className="daily-overtime-calculator-2">Daily Overtime Calculator</h1>

      <div className="daily-overtime-calculator-3" role="region" aria-label="Daily Overtime Calculator Inputs">
        <div className="daily-overtime-calculator-4">
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-hourlyRate" className="daily-overtime-calculator-6">Hourly Rate</label>
            <input id="daily-overtime-calculator-hourlyRate" type="number" step="any" className="daily-overtime-calculator-7" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} aria-invalid={Boolean(errors.hourlyRate)} />
            {errors.hourlyRate && <p className="daily-overtime-calculator-8" role="alert">{errors.hourlyRate}</p>}
          </div>
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-regHours" className="daily-overtime-calculator-6">Regular Working Hours</label>
            <input id="daily-overtime-calculator-regHours" type="number" step="any" className="daily-overtime-calculator-7" value={regHours} onChange={(e) => setRegHours(e.target.value)} aria-invalid={Boolean(errors.regHours)} />
            {errors.regHours && <p className="daily-overtime-calculator-8" role="alert">{errors.regHours}</p>}
          </div>
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-actualHours" className="daily-overtime-calculator-6">Actual Working Hours</label>
            <input id="daily-overtime-calculator-actualHours" type="number" step="any" className="daily-overtime-calculator-7" value={actualHours} onChange={(e) => setActualHours(e.target.value)} aria-invalid={Boolean(errors.actualHours)} />
            {errors.actualHours && <p className="daily-overtime-calculator-8" role="alert">{errors.actualHours}</p>}
          </div>
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-unpaidBreak" className="daily-overtime-calculator-6">Unpaid Break (Hours)</label>
            <input id="daily-overtime-calculator-unpaidBreak" type="number" step="any" className="daily-overtime-calculator-7" value={unpaidBreak} onChange={(e) => setUnpaidBreak(e.target.value)} aria-invalid={Boolean(errors.unpaidBreak)} />
            {errors.unpaidBreak && <p className="daily-overtime-calculator-8" role="alert">{errors.unpaidBreak}</p>}
          </div>
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-otMult" className="daily-overtime-calculator-6">Overtime Multiplier</label>
            <input id="daily-overtime-calculator-otMult" type="number" step="any" className="daily-overtime-calculator-7" value={otMult} onChange={(e) => setOtMult(e.target.value)} aria-invalid={Boolean(errors.otMult)} />
            {errors.otMult && <p className="daily-overtime-calculator-8" role="alert">{errors.otMult}</p>}
          </div>
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-dtThreshold" className="daily-overtime-calculator-6">Double-Time Threshold (Hours)</label>
            <input id="daily-overtime-calculator-dtThreshold" type="number" step="any" className="daily-overtime-calculator-7" value={dtThreshold} onChange={(e) => setDtThreshold(e.target.value)} aria-invalid={Boolean(errors.dtThreshold)} />
            {errors.dtThreshold && <p className="daily-overtime-calculator-8" role="alert">{errors.dtThreshold}</p>}
          </div>
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-workDays" className="daily-overtime-calculator-6">Working Days Per Month</label>
            <input id="daily-overtime-calculator-workDays" type="number" step="any" className="daily-overtime-calculator-7" value={workDays} onChange={(e) => setWorkDays(e.target.value)} aria-invalid={Boolean(errors.workDays)} />
            {errors.workDays && <p className="daily-overtime-calculator-8" role="alert">{errors.workDays}</p>}
          </div>
          <div className="daily-overtime-calculator-5">
            <label htmlFor="daily-overtime-calculator-currency" className="daily-overtime-calculator-6">Currency</label>
            <select id="daily-overtime-calculator-currency" className="daily-overtime-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            {errors.currency && <p className="daily-overtime-calculator-8" role="alert">{errors.currency}</p>}
          </div>
        </div>
      </div>

      {isValid && results && (
        <div className="daily-overtime-calculator-9" role="region" aria-live="polite" aria-label="Calculation Results">
          <div className="daily-overtime-calculator-10">
            <div className="daily-overtime-calculator-11"><p className="daily-overtime-calculator-12">Regular Hours</p><p className="daily-overtime-calculator-13">{results.regularHrs.toFixed(2)} h</p></div>
            <div className="daily-overtime-calculator-11"><p className="daily-overtime-calculator-12">Overtime Hours</p><p className="daily-overtime-calculator-13">{results.otHrs.toFixed(2)} h</p></div>
            <div className="daily-overtime-calculator-11"><p className="daily-overtime-calculator-12">Double-Time Hours</p><p className="daily-overtime-calculator-13">{results.dtHrs.toFixed(2)} h</p></div>
            <div className="daily-overtime-calculator-11"><p className="daily-overtime-calculator-12">Regular Pay</p><p className="daily-overtime-calculator-13">{fmt(results.regularPay, results.currency)}</p></div>
            <div className="daily-overtime-calculator-11"><p className="daily-overtime-calculator-12">Overtime Pay</p><p className="daily-overtime-calculator-13">{fmt(results.overtimePay, results.currency)}</p></div>
            <div className="daily-overtime-calculator-11"><p className="daily-overtime-calculator-12">Total Daily Earnings</p><p className="daily-overtime-calculator-13">{fmt(results.totalDaily, results.currency)}</p></div>
            <div className="daily-overtime-calculator-11"><p className="daily-overtime-calculator-12">Monthly Overtime Pay</p><p className="daily-overtime-calculator-13">{fmt(results.monthlyOtPay, results.currency)}</p></div>
          </div>
          <div className="daily-overtime-calculator-14">
            <button type="button" className="daily-overtime-calculator-15" onClick={handleCopy}>
              Copy Result
            </button>
            <button type="button" className="daily-overtime-calculator-15" onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className="daily-overtime-calculator-16" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      )}

      <article className="daily-overtime-calculator-22">
        <p>
          This free <strong>daily overtime calculator</strong> computes real-time results automatically as you type, with no calculate button required. Designed for global users across the USA, UK, Canada, and Australia, it supports daily overtime calculator with instant validation warnings and zero server uploads.
        </p>
        <p>
          Every input field starts blank with a clear red inline warning beneath incomplete entries. As soon as you enter valid numbers, warnings vanish and your complete breakdown, schedule, and growth visualization appear in under one second.
        </p>
        <h2>How to Use the Daily Overtime Calculator</h2>
        <p>
          Enter each required financial parameter in the input grid above. If any field is left empty or contains an invalid value, a red warning message stating &ldquo;Please complete your input&rdquo; appears directly beneath that field so you can fix it immediately.
        </p>
        <p>
          Once all required fields contain valid numbers, the calculator updates live on every keystroke and lets you copy results, print a clean report, or reset all fields back to empty.
        </p>
        <h2>Key Features and Calculation Accuracy</h2>
        <p>
          Built with pure client-side TypeScript and zero external API dependencies, this daily overtime calculator delivers accurate institutional-grade math across multiple currencies (USD, GBP, EUR, CAD, AUD, SAR, BDT) while keeping your data 100% private in your browser.
        </p>
        <p>
          Its responsive layout adapts smoothly to mobile phones, tablets, and desktop screens, maintaining full accessibility with proper ARIA labels, keyboard navigation, and crisp high-contrast typography.
        </p>
        <h2>Practical Examples and Use Cases</h2>
        <p>
          Whether you are comparing daily overtime calculator scenarios for personal budgeting, freelance invoicing, loan payoff planning, or international payroll verification, real-time calculations eliminate manual spreadsheet errors.
        </p>
        <p>
          Adjust rates, durations, or day-count conventions dynamically to see how small daily changes compound into substantial annual differences.
        </p>
        <h2>Why Daily Precision Matters</h2>
        <p>
          Standard monthly estimates often hide the true impact of daily accrual, overtime multipliers, or compounding frequency. Using a dedicated daily overtime calculator reveals exact per-day figures so you can negotiate better terms and plan cash flow confidently.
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
        <a href="/contractor-daily-rate-calculator">
          Contractor Daily Rate Calculator
        </a>
            `),
          }}
        />
      </div>

      <section className="daily-overtime-calculator-23" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {dailyOvertimeFaqs.map((item, idx) => (
          <div key={idx} className="daily-overtime-calculator-24">
            <h3 className="daily-overtime-calculator-25">
              <button
                type="button"
                className="daily-overtime-calculator-26"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="daily-overtime-calculator-27">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
