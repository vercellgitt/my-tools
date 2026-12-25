"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { dailySalaryFaqs } from "./faq";

const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "SAR", "BDT"];

export default function DailySalaryCalculator() {
  const [salary, setSalary] = useState("");
  const [freq, setFreq] = useState("monthly");
  const [workDays, setWorkDays] = useState("");
  const [workHours, setWorkHours] = useState("");
  const [otHours, setOtHours] = useState("");
  const [otMult, setOtMult] = useState("");
  const [bonus, setBonus] = useState("");
  const [deductions, setDeductions] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fmt = (val: number, cur: string = "USD") =>
    `${cur} ${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const { errors, isValid, results } = useMemo(() => {
    const errs: Record<string, string> = {};
    if (salary.trim() === "" || isNaN(Number(salary)) || Number(salary) <= 0) errs.salary = "Please complete your input";
    if (workDays.trim() === "" || isNaN(Number(workDays)) || Number(workDays) <= 0) errs.workDays = "Please complete your input";
    if (workHours.trim() === "" || isNaN(Number(workHours)) || Number(workHours) <= 0) errs.workHours = "Please complete your input";
    if (otHours.trim() === "" || isNaN(Number(otHours)) || Number(otHours) < 0) errs.otHours = "Please complete your input";
    if (otMult.trim() === "" || isNaN(Number(otMult)) || Number(otMult) < 1) errs.otMult = "Please complete your input";
    if (bonus.trim() === "" || isNaN(Number(bonus)) || Number(bonus) < 0) errs.bonus = "Please complete your input";
    if (deductions.trim() === "" || isNaN(Number(deductions)) || Number(deductions) < 0) errs.deductions = "Please complete your input";
    const valid = Object.keys(errs).length === 0;
    if (!valid) {
      return { errors: errs, isValid: false, results: null };
    }
    const sal = Number(salary);
    const wd = Number(workDays);
    const wh = Number(workHours);
    const otH = Number(otHours);
    const otM = Number(otMult);
    const bon = Number(bonus);
    const ded = Number(deductions);
    let monthly = sal;
    if (freq === "yearly") monthly = sal / 12;
    else if (freq === "weekly") monthly = (sal * 52) / 12;
    else if (freq === "hourly") monthly = sal * wh * wd;
    const daily = monthly / wd;
    const hourly = daily / wh;
    const weekly = (monthly * 12) / 52;
    const annual = monthly * 12;
    const otEarnings = hourly * otH * otM;
    const gross = monthly + otEarnings + bon;
    const net = Math.max(0, gross - ded);
    return { errors: errs, isValid: true, results: { daily, hourly, weekly, monthly, annual, otEarnings, gross, net, currency } };
  }, [salary, freq, workDays, workHours, otHours, otMult, bonus, deductions, currency]);

  const handleReset = () => {
    setSalary("");
    setWorkDays("");
    setWorkHours("");
    setOtHours("");
    setOtMult("");
    setBonus("");
    setDeductions("");
  };

  const handleCopy = () => {
    if (!results) return;
    navigator.clipboard?.writeText(JSON.stringify(results, null, 2));
  };

  return (
    <div className="daily-salary-calculator-1">
      <h1 className="daily-salary-calculator-2">Daily Salary Calculator</h1>

      <div className="daily-salary-calculator-3" role="region" aria-label="Daily Salary Calculator Inputs">
        <div className="daily-salary-calculator-4">
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-salary" className="daily-salary-calculator-6">Salary Amount</label>
            <input id="daily-salary-calculator-salary" type="number" step="any" className="daily-salary-calculator-7" value={salary} onChange={(e) => setSalary(e.target.value)} aria-invalid={Boolean(errors.salary)} />
            {errors.salary && <p className="daily-salary-calculator-8" role="alert">{errors.salary}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-freq" className="daily-salary-calculator-6">Salary Frequency</label>
            <select id="daily-salary-calculator-freq" className="daily-salary-calculator-7" value={freq} onChange={(e) => setFreq(e.target.value)}><option value="monthly">Monthly</option><option value="yearly">Yearly</option><option value="weekly">Weekly</option><option value="hourly">Hourly</option></select>
            {errors.freq && <p className="daily-salary-calculator-8" role="alert">{errors.freq}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-workDays" className="daily-salary-calculator-6">Working Days Per Month</label>
            <input id="daily-salary-calculator-workDays" type="number" step="any" className="daily-salary-calculator-7" value={workDays} onChange={(e) => setWorkDays(e.target.value)} aria-invalid={Boolean(errors.workDays)} />
            {errors.workDays && <p className="daily-salary-calculator-8" role="alert">{errors.workDays}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-workHours" className="daily-salary-calculator-6">Working Hours Per Day</label>
            <input id="daily-salary-calculator-workHours" type="number" step="any" className="daily-salary-calculator-7" value={workHours} onChange={(e) => setWorkHours(e.target.value)} aria-invalid={Boolean(errors.workHours)} />
            {errors.workHours && <p className="daily-salary-calculator-8" role="alert">{errors.workHours}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-otHours" className="daily-salary-calculator-6">Overtime Hours</label>
            <input id="daily-salary-calculator-otHours" type="number" step="any" className="daily-salary-calculator-7" value={otHours} onChange={(e) => setOtHours(e.target.value)} aria-invalid={Boolean(errors.otHours)} />
            {errors.otHours && <p className="daily-salary-calculator-8" role="alert">{errors.otHours}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-otMult" className="daily-salary-calculator-6">Overtime Multiplier</label>
            <input id="daily-salary-calculator-otMult" type="number" step="any" className="daily-salary-calculator-7" value={otMult} onChange={(e) => setOtMult(e.target.value)} aria-invalid={Boolean(errors.otMult)} />
            {errors.otMult && <p className="daily-salary-calculator-8" role="alert">{errors.otMult}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-bonus" className="daily-salary-calculator-6">Bonus Amount</label>
            <input id="daily-salary-calculator-bonus" type="number" step="any" className="daily-salary-calculator-7" value={bonus} onChange={(e) => setBonus(e.target.value)} aria-invalid={Boolean(errors.bonus)} />
            {errors.bonus && <p className="daily-salary-calculator-8" role="alert">{errors.bonus}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-deductions" className="daily-salary-calculator-6">Deductions</label>
            <input id="daily-salary-calculator-deductions" type="number" step="any" className="daily-salary-calculator-7" value={deductions} onChange={(e) => setDeductions(e.target.value)} aria-invalid={Boolean(errors.deductions)} />
            {errors.deductions && <p className="daily-salary-calculator-8" role="alert">{errors.deductions}</p>}
          </div>
          <div className="daily-salary-calculator-5">
            <label htmlFor="daily-salary-calculator-currency" className="daily-salary-calculator-6">Currency</label>
            <select id="daily-salary-calculator-currency" className="daily-salary-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            {errors.currency && <p className="daily-salary-calculator-8" role="alert">{errors.currency}</p>}
          </div>
        </div>
      </div>

      {isValid && results && (
        <div className="daily-salary-calculator-9" role="region" aria-live="polite" aria-label="Calculation Results">
          <div className="daily-salary-calculator-10">
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Daily Salary</p><p className="daily-salary-calculator-13">{fmt(results.daily, results.currency)}</p></div>
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Hourly Salary</p><p className="daily-salary-calculator-13">{fmt(results.hourly, results.currency)}</p></div>
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Weekly Salary</p><p className="daily-salary-calculator-13">{fmt(results.weekly, results.currency)}</p></div>
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Monthly Salary</p><p className="daily-salary-calculator-13">{fmt(results.monthly, results.currency)}</p></div>
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Annual Salary</p><p className="daily-salary-calculator-13">{fmt(results.annual, results.currency)}</p></div>
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Overtime Earnings</p><p className="daily-salary-calculator-13">{fmt(results.otEarnings, results.currency)}</p></div>
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Gross Earnings</p><p className="daily-salary-calculator-13">{fmt(results.gross, results.currency)}</p></div>
            <div className="daily-salary-calculator-11"><p className="daily-salary-calculator-12">Net Pay</p><p className="daily-salary-calculator-13">{fmt(results.net, results.currency)}</p></div>
          </div>
          <div className="daily-salary-calculator-14">
            <button type="button" className="daily-salary-calculator-15" onClick={handleCopy}>
              Copy Result
            </button>
            <button type="button" className="daily-salary-calculator-15" onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className="daily-salary-calculator-16" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      )}

      <article className="daily-salary-calculator-22">
        <p>
          This free <strong>daily salary calculator</strong> computes real-time results automatically as you type, with no calculate button required. Designed for global users across the USA, UK, Canada, and Australia, it supports daily salary calculator, how to compute salary per day, how to count salary per day, daily pay calculator, daily wage calculator, per day salary calculator, daily rate calculator, how to calculate salary per day, how to calculate monthly salary per day, how to calculate daily salary with instant validation warnings and zero server uploads.
        </p>
        <p>
          Every input field starts blank with a clear red inline warning beneath incomplete entries. As soon as you enter valid numbers, warnings vanish and your complete breakdown, schedule, and growth visualization appear in under one second.
        </p>
        <h2>How to Use the Daily Salary Calculator</h2>
        <p>
          Enter each required financial parameter in the input grid above. If any field is left empty or contains an invalid value, a red warning message stating &ldquo;Please complete your input&rdquo; appears directly beneath that field so you can fix it immediately.
        </p>
        <p>
          Once all required fields contain valid numbers, the calculator updates live on every keystroke and lets you copy results, print a clean report, or reset all fields back to empty.
        </p>
        <h2>Key Features and Calculation Accuracy</h2>
        <p>
          Built with pure client-side TypeScript and zero external API dependencies, this daily salary calculator delivers accurate institutional-grade math across multiple currencies (USD, GBP, EUR, CAD, AUD, SAR, BDT) while keeping your data 100% private in your browser.
        </p>
        <p>
          Its responsive layout adapts smoothly to mobile phones, tablets, and desktop screens, maintaining full accessibility with proper ARIA labels, keyboard navigation, and crisp high-contrast typography.
        </p>
        <h2>Practical Examples and Use Cases</h2>
        <p>
          Whether you are comparing daily salary calculator scenarios for personal budgeting, freelance invoicing, loan payoff planning, or international payroll verification, real-time calculations eliminate manual spreadsheet errors.
        </p>
        <p>
          Adjust rates, durations, or day-count conventions dynamically to see how small daily changes compound into substantial annual differences.
        </p>
        <h2>Why Daily Precision Matters</h2>
        <p>
          Standard monthly estimates often hide the true impact of daily accrual, overtime multipliers, or compounding frequency. Using a dedicated daily salary calculator reveals exact per-day figures so you can negotiate better terms and plan cash flow confidently.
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

      <section className="daily-salary-calculator-23" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {dailySalaryFaqs.map((item, idx) => (
          <div key={idx} className="daily-salary-calculator-24">
            <h3 className="daily-salary-calculator-25">
              <button
                type="button"
                className="daily-salary-calculator-26"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="daily-salary-calculator-27">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
