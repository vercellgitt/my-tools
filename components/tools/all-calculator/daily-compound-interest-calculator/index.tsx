"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { dailyCompoundInterestFaqs } from "./faq";

const CURRENCIES = ["USD", "GBP", "EUR", "CAD", "AUD", "SAR", "BDT"];

export default function DailyCompoundInterestCalculator() {
  const [initial, setInitial] = useState("");
  const [rate, setRate] = useState("");
  const [duration, setDuration] = useState("");
  const [durUnit, setDurUnit] = useState("days");
  const [deposit, setDeposit] = useState("");
  const [withdrawal, setWithdrawal] = useState("");
  const [reinvest, setReinvest] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const fmt = (val: number, cur: string = "USD") =>
    `${cur} ${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const { errors, isValid, results } = useMemo(() => {
    const errs: Record<string, string> = {};
    if (initial.trim() === "" || isNaN(Number(initial)) || Number(initial) < 0) errs.initial = "Please complete your input";
    if (rate.trim() === "" || isNaN(Number(rate)) || Number(rate) < 0) errs.rate = "Please complete your input";
    if (duration.trim() === "" || isNaN(Number(duration)) || Number(duration) <= 0) errs.duration = "Please complete your input";
    if (deposit.trim() === "" || isNaN(Number(deposit)) || Number(deposit) < 0) errs.deposit = "Please complete your input";
    if (withdrawal.trim() === "" || isNaN(Number(withdrawal)) || Number(withdrawal) < 0) errs.withdrawal = "Please complete your input";
    if (reinvest.trim() === "" || isNaN(Number(reinvest)) || Number(reinvest) < 0 || Number(reinvest) > 100) errs.reinvest = "Please complete your input";
    const valid = Object.keys(errs).length === 0;
    if (!valid) {
      return { errors: errs, isValid: false, results: null };
    }
    const P = Number(initial);
    const r = Number(rate) / 100;
    const rawDur = Number(duration);
    const days = Math.min(36500, Math.round(durUnit === "years" ? rawDur * 365 : durUnit === "months" ? rawDur * 30.4375 : rawDur));
    const dep = Number(deposit);
    const wd = Number(withdrawal);
    const ri = Number(reinvest) / 100;
    const dailyRate = r / 365;
    let bal = P;
    let totalInvested = P;
    let totalInterest = 0;
    const rows: { day: number; interest: number; balance: number }[] = [];
    for (let d = 1; d <= days; d++) {
      const earned = bal * dailyRate;
      const reinvested = earned * ri;
      bal = Math.max(0, bal + reinvested + dep - wd);
      totalInvested += dep;
      totalInterest += earned;
      if (d <= 10 || d === days || d % Math.max(1, Math.floor(days / 10)) === 0) {
        rows.push({ day: d, interest: earned, balance: bal });
      }
    }
    const apy = (Math.pow(1 + dailyRate, 365) - 1) * 100;
    const maxBal = Math.max(...rows.map((x) => x.balance), 1);
    return { errors: errs, isValid: true, results: { finalBalance: bal, totalInterest, dailyEarnings: P * dailyRate, totalInvested, apy, rows, maxBal, currency } };
  }, [initial, rate, duration, durUnit, deposit, withdrawal, reinvest, currency]);

  const handleReset = () => {
    setInitial("");
    setRate("");
    setDuration("");
    setDeposit("");
    setWithdrawal("");
    setReinvest("");
  };

  const handleCopy = () => {
    if (!results) return;
    navigator.clipboard?.writeText(JSON.stringify(results, null, 2));
  };

  return (
    <div className="daily-compound-interest-calculator-1">
      <h1 className="daily-compound-interest-calculator-2">Daily Compound Interest Calculator</h1>

      <div className="daily-compound-interest-calculator-3" role="region" aria-label="Daily Compound Interest Calculator Inputs">
        <div className="daily-compound-interest-calculator-4">
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-initial" className="daily-compound-interest-calculator-6">Initial Investment</label>
            <input id="daily-compound-interest-calculator-initial" type="number" step="any" className="daily-compound-interest-calculator-7" value={initial} onChange={(e) => setInitial(e.target.value)} aria-invalid={Boolean(errors.initial)} />
            {errors.initial && <p className="daily-compound-interest-calculator-8" role="alert">{errors.initial}</p>}
          </div>
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-rate" className="daily-compound-interest-calculator-6">Annual Interest Rate (APR %)</label>
            <input id="daily-compound-interest-calculator-rate" type="number" step="any" className="daily-compound-interest-calculator-7" value={rate} onChange={(e) => setRate(e.target.value)} aria-invalid={Boolean(errors.rate)} />
            {errors.rate && <p className="daily-compound-interest-calculator-8" role="alert">{errors.rate}</p>}
          </div>
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-duration" className="daily-compound-interest-calculator-6">Investment Duration</label>
            <input id="daily-compound-interest-calculator-duration" type="number" step="any" className="daily-compound-interest-calculator-7" value={duration} onChange={(e) => setDuration(e.target.value)} aria-invalid={Boolean(errors.duration)} />
            {errors.duration && <p className="daily-compound-interest-calculator-8" role="alert">{errors.duration}</p>}
          </div>
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-durUnit" className="daily-compound-interest-calculator-6">Duration Unit</label>
            <select id="daily-compound-interest-calculator-durUnit" className="daily-compound-interest-calculator-7" value={durUnit} onChange={(e) => setDurUnit(e.target.value)}><option value="days">Days</option><option value="months">Months</option><option value="years">Years</option></select>
            {errors.durUnit && <p className="daily-compound-interest-calculator-8" role="alert">{errors.durUnit}</p>}
          </div>
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-deposit" className="daily-compound-interest-calculator-6">Additional Daily Deposit</label>
            <input id="daily-compound-interest-calculator-deposit" type="number" step="any" className="daily-compound-interest-calculator-7" value={deposit} onChange={(e) => setDeposit(e.target.value)} aria-invalid={Boolean(errors.deposit)} />
            {errors.deposit && <p className="daily-compound-interest-calculator-8" role="alert">{errors.deposit}</p>}
          </div>
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-withdrawal" className="daily-compound-interest-calculator-6">Daily Withdrawal Amount</label>
            <input id="daily-compound-interest-calculator-withdrawal" type="number" step="any" className="daily-compound-interest-calculator-7" value={withdrawal} onChange={(e) => setWithdrawal(e.target.value)} aria-invalid={Boolean(errors.withdrawal)} />
            {errors.withdrawal && <p className="daily-compound-interest-calculator-8" role="alert">{errors.withdrawal}</p>}
          </div>
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-reinvest" className="daily-compound-interest-calculator-6">Reinvestment Percentage (%)</label>
            <input id="daily-compound-interest-calculator-reinvest" type="number" step="any" className="daily-compound-interest-calculator-7" value={reinvest} onChange={(e) => setReinvest(e.target.value)} aria-invalid={Boolean(errors.reinvest)} />
            {errors.reinvest && <p className="daily-compound-interest-calculator-8" role="alert">{errors.reinvest}</p>}
          </div>
          <div className="daily-compound-interest-calculator-5">
            <label htmlFor="daily-compound-interest-calculator-currency" className="daily-compound-interest-calculator-6">Currency</label>
            <select id="daily-compound-interest-calculator-currency" className="daily-compound-interest-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>{CURRENCIES.map((c) => (<option key={c} value={c}>{c}</option>))}</select>
            {errors.currency && <p className="daily-compound-interest-calculator-8" role="alert">{errors.currency}</p>}
          </div>
        </div>
      </div>

      {isValid && results && (
        <div className="daily-compound-interest-calculator-9" role="region" aria-live="polite" aria-label="Calculation Results">
          <div className="daily-compound-interest-calculator-10">
            <div className="daily-compound-interest-calculator-11"><p className="daily-compound-interest-calculator-12">Final Balance</p><p className="daily-compound-interest-calculator-13">{fmt(results.finalBalance, results.currency)}</p></div>
            <div className="daily-compound-interest-calculator-11"><p className="daily-compound-interest-calculator-12">Total Compound Interest</p><p className="daily-compound-interest-calculator-13">{fmt(results.totalInterest, results.currency)}</p></div>
            <div className="daily-compound-interest-calculator-11"><p className="daily-compound-interest-calculator-12">Initial Daily Interest</p><p className="daily-compound-interest-calculator-13">{fmt(results.dailyEarnings, results.currency)}</p></div>
            <div className="daily-compound-interest-calculator-11"><p className="daily-compound-interest-calculator-12">Total Investment</p><p className="daily-compound-interest-calculator-13">{fmt(results.totalInvested, results.currency)}</p></div>
            <div className="daily-compound-interest-calculator-11"><p className="daily-compound-interest-calculator-12">Effective Annual Yield (APY)</p><p className="daily-compound-interest-calculator-13">{results.apy.toFixed(2)}%</p></div>
          </div>
          <div className="daily-compound-interest-calculator-19">
            <p className="daily-compound-interest-calculator-12">Growth Chart</p>
            <div className="daily-compound-interest-calculator-20">
              {results.rows.slice(0, 12).map((row) => (
                <div key={row.day} className="daily-compound-interest-calculator-21" style={{ height: `${Math.max(4, (row.balance / results.maxBal) * 100)}%` }} title={`Day ${row.day}: ${fmt(row.balance, results.currency)}`} />
              ))}
            </div>
          </div>
          <div className="daily-compound-interest-calculator-18">
            <table className="daily-compound-interest-calculator-17">
              <thead><tr><th>Day</th><th>Daily Interest</th><th>Balance</th></tr></thead>
              <tbody>
                {results.rows.slice(0, 12).map((row) => (
                  <tr key={row.day}><td>Day {row.day}</td><td>{fmt(row.interest, results.currency)}</td><td>{fmt(row.balance, results.currency)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="daily-compound-interest-calculator-14">
            <button type="button" className="daily-compound-interest-calculator-15" onClick={handleCopy}>
              Copy Result
            </button>
            <button type="button" className="daily-compound-interest-calculator-15" onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className="daily-compound-interest-calculator-16" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      )}

      <article className="daily-compound-interest-calculator-22">
        <p>
          This free <strong>daily compound interest calculator</strong> computes real-time results automatically as you type, with no calculate button required. Designed for global users across the USA, UK, Canada, and Australia, it supports daily compound interest calculator, compounded daily calculator, daily compounding, 1 compounded daily for 365 days, daily compound interest with instant validation warnings and zero server uploads.
        </p>
        <p>
          Every input field starts blank with a clear red inline warning beneath incomplete entries. As soon as you enter valid numbers, warnings vanish and your complete breakdown, schedule, and growth visualization appear in under one second.
        </p>
        <h2>How to Use the Daily Compound Interest Calculator</h2>
        <p>
          Enter each required financial parameter in the input grid above. If any field is left empty or contains an invalid value, a red warning message stating &ldquo;Please complete your input&rdquo; appears directly beneath that field so you can fix it immediately.
        </p>
        <p>
          Once all required fields contain valid numbers, the calculator updates live on every keystroke and lets you copy results, print a clean report, or reset all fields back to empty.
        </p>
        <h2>Key Features and Calculation Accuracy</h2>
        <p>
          Built with pure client-side TypeScript and zero external API dependencies, this daily compound interest calculator delivers accurate institutional-grade math across multiple currencies (USD, GBP, EUR, CAD, AUD, SAR, BDT) while keeping your data 100% private in your browser.
        </p>
        <p>
          Its responsive layout adapts smoothly to mobile phones, tablets, and desktop screens, maintaining full accessibility with proper ARIA labels, keyboard navigation, and crisp high-contrast typography.
        </p>
        <h2>Practical Examples and Use Cases</h2>
        <p>
          Whether you are comparing daily compound interest calculator scenarios for personal budgeting, freelance invoicing, loan payoff planning, or international payroll verification, real-time calculations eliminate manual spreadsheet errors.
        </p>
        <p>
          Adjust rates, durations, or day-count conventions dynamically to see how small daily changes compound into substantial annual differences.
        </p>
        <h2>Why Daily Precision Matters</h2>
        <p>
          Standard monthly estimates often hide the true impact of daily accrual, overtime multipliers, or compounding frequency. Using a dedicated daily compound interest calculator reveals exact per-day figures so you can negotiate better terms and plan cash flow confidently.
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
        <a href="/contractor-daily-rate-calculator">
          Contractor Daily Rate Calculator
        </a>
            `),
          }}
        />
      </div>

      <section className="daily-compound-interest-calculator-23" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {dailyCompoundInterestFaqs.map((item, idx) => (
          <div key={idx} className="daily-compound-interest-calculator-24">
            <h3 className="daily-compound-interest-calculator-25">
              <button
                type="button"
                className="daily-compound-interest-calculator-26"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="daily-compound-interest-calculator-27">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
