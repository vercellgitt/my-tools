"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { salaryToHourlyCalculatorFaqs } from "./faq";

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

export default function SalaryToHourlyCalculator() {
  const [currency, setCurrency] = useState("USD");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sym = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  const fmt = (n: number) =>
    `${sym}${Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;

  const [salaryAmount, setSalaryAmount] = useState("");
  const [period, setPeriod] = useState("yearly");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [paidWeeks, setPaidWeeks] = useState("");

  const vSal = salaryAmount.trim() !== "" && Number(salaryAmount) > 0;
  const vHpw = hoursPerWeek.trim() !== "" && Number(hoursPerWeek) > 0;
  const vDpw = daysPerWeek.trim() !== "" && Number(daysPerWeek) > 0 && Number(daysPerWeek) <= 7;
  const vPw = paidWeeks.trim() !== "" && Number(paidWeeks) > 0 && Number(paidWeeks) <= 52;
  const isValid = vSal && vHpw && vDpw && vPw;

  const calc = useMemo(() => {
    if (!isValid) return null;
    const amt = Number(salaryAmount);
    const pw = Number(paidWeeks);
    let annual = amt;
    if (period === "monthly") annual = amt * 12;
    else if (period === "weekly") annual = amt * pw;
    const weekly = annual / pw;
    const biweekly = weekly * 2;
    const monthly = annual / 12;
    const daily = weekly / Number(daysPerWeek);
    const hourly = weekly / Number(hoursPerWeek);
    return { hourly, daily, weekly, biweekly, monthly, annual };
  }, [isValid, salaryAmount, period, hoursPerWeek, daysPerWeek, paidWeeks]);

  const copyText = calc
    ? `Hourly Wage: ${fmt(calc.hourly)}\nDaily Wage: ${fmt(calc.daily)}\nWeekly: ${fmt(calc.weekly)}\nBiweekly: ${fmt(calc.biweekly)}\nMonthly: ${fmt(calc.monthly)}\nAnnual: ${fmt(calc.annual)}`
    : "";

  const handleReset = () => {
    setSalaryAmount(""); setHoursPerWeek(""); setDaysPerWeek(""); setPaidWeeks("");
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
    <main className="salary-to-hourly-calculator-1">
      <h1 className="salary-to-hourly-calculator-2">Salary to Hourly Calculator</h1>

      <section className="salary-to-hourly-calculator-3" aria-label="Salary to Hourly Calculator Inputs">
        <div className="salary-to-hourly-calculator-4">
          <div className="salary-to-hourly-calculator-5">
            <label htmlFor="sth-sal" className="salary-to-hourly-calculator-6">Salary Amount</label>
            <input id="sth-sal" type="number" step="any" className="salary-to-hourly-calculator-7" value={salaryAmount} onChange={(e) => setSalaryAmount(e.target.value)} placeholder="e.g. 80000" />
            <p className="salary-to-hourly-calculator-8">{!vSal ? "Please complete your input" : ""}</p>
          </div>
          <div className="salary-to-hourly-calculator-5">
            <label htmlFor="sth-period" className="salary-to-hourly-calculator-6">Salary Period</label>
            <select id="sth-period" className="salary-to-hourly-calculator-7" value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option value="yearly">Yearly</option>
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>
          <div className="salary-to-hourly-calculator-5">
            <label htmlFor="sth-hpw" className="salary-to-hourly-calculator-6">Hours Per Week</label>
            <input id="sth-hpw" type="number" step="any" className="salary-to-hourly-calculator-7" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} placeholder="e.g. 40" />
            <p className="salary-to-hourly-calculator-8">{!vHpw ? "Please complete your input" : ""}</p>
          </div>
          <div className="salary-to-hourly-calculator-5">
            <label htmlFor="sth-dpw" className="salary-to-hourly-calculator-6">Days Per Week</label>
            <input id="sth-dpw" type="number" step="any" className="salary-to-hourly-calculator-7" value={daysPerWeek} onChange={(e) => setDaysPerWeek(e.target.value)} placeholder="e.g. 5" />
            <p className="salary-to-hourly-calculator-8">{!vDpw ? "Please complete your input" : ""}</p>
          </div>
          <div className="salary-to-hourly-calculator-5">
            <label htmlFor="sth-pw" className="salary-to-hourly-calculator-6">Paid Weeks Per Year</label>
            <input id="sth-pw" type="number" step="any" className="salary-to-hourly-calculator-7" value={paidWeeks} onChange={(e) => setPaidWeeks(e.target.value)} placeholder="e.g. 52" />
            <p className="salary-to-salary-calculator-8">{!vPw ? "Please complete your input" : ""}</p>
          </div>
          <div className="salary-to-hourly-calculator-5">
            <label htmlFor="sth-cur" className="salary-to-hourly-calculator-6">Currency</label>
            <select id="sth-cur" className="salary-to-hourly-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>)}
            </select>
          </div>
        </div>

        {isValid && (
          <div className="salary-to-hourly-calculator-9" aria-live="polite">
            <div className="salary-to-hourly-calculator-10">
              <div className="salary-to-hourly-calculator-11"><span className="salary-to-hourly-calculator-12">Hourly Wage</span><p className="salary-to-hourly-calculator-13">{fmt(calc!.hourly)}</p></div>
              <div className="salary-to-hourly-calculator-11"><span className="salary-to-hourly-calculator-12">Daily Wage</span><p className="salary-to-hourly-calculator-13">{fmt(calc!.daily)}</p></div>
              <div className="salary-to-hourly-calculator-11"><span className="salary-to-hourly-calculator-12">Weekly Salary</span><p className="salary-to-hourly-calculator-13">{fmt(calc!.weekly)}</p></div>
              <div className="salary-to-hourly-calculator-11"><span className="salary-to-hourly-calculator-12">Biweekly Salary</span><p className="salary-to-hourly-calculator-13">{fmt(calc!.biweekly)}</p></div>
              <div className="salary-to-hourly-calculator-11"><span className="salary-to-hourly-calculator-12">Monthly Salary</span><p className="salary-to-hourly-calculator-13">{fmt(calc!.monthly)}</p></div>
              <div className="salary-to-hourly-calculator-11"><span className="salary-to-hourly-calculator-12">Annual Salary</span><p className="salary-to-hourly-calculator-13">{fmt(calc!.annual)}</p></div>
            </div>
            <div className="salary-to-hourly-calculator-14">
              <button type="button" className="salary-to-hourly-calculator-15" onClick={handleCopy}>
                Copy Results
              </button>
              <button type="button" className="salary-to-hourly-calculator-16" onClick={handlePrint}>
                Print
              </button>
              
              <button type="button" className="salary-to-hourly-calculator-16" onClick={handleReset}>
                Reset
              </button>
              {copied && <span className="salary-to-hourly-calculator-28">Copied!</span>}
            </div>
          </div>
        )}
      </section>

      <article className="salary-to-hourly-calculator-18">
        <p>
          Our free online Salary to Hourly Calculator provides instant, accurate calculations for salary into hourly, annual salary to hourly, convert salary to hourly, and monthly salary to hourly calculator directly in your browser.
          Enter your own figures in every required field above to view automatic results without clicking a calculate button.
        </p>
        <p>
          Every input includes clear inline validation so incomplete fields display a helpful warning message until corrected.
          As soon as your values are valid, the full earnings breakdown, tables, and action controls appear immediately.
        </p>
        <p>
          Because all processing runs client-side with zero external API calls, your compensation data stays completely private and the tool loads in under a second on both desktop and mobile devices.
        </p>


        <h2>How to Use the Salary to Hourly Calculator</h2>
        <p>
          Start by selecting your preferred currency from the dropdown menu. Every monetary input accepts decimals so you can enter exact rates, schedules, hours, or deductions.
        </p>
        <p>
          Leave no required field empty. If an input is missing or invalid, a red warning message stating &quot;Please complete your input&quot; appears directly beneath that field and disappears once a valid number is entered.
        </p>

        <h2>Calculation Formula Used</h2>
        <div className="salary-to-hourly-calculator-26">Hourly Wage = Annual Salary ÷ (Hours/Week × Paid Weeks/Year)</div>
        <p>
          This standardized payroll formula ensures transparent, repeatable results when comparing job offers, auditing paychecks, or planning your annual budget.
        </p>

        <h2>Key Features of This Salary to Hourly Calculator</h2>
        <p>
          Built for speed, accessibility, and clarity, this calculator updates automatically as you type, supports multiple international currencies, and formats figures cleanly for quick reading.
        </p>
        <p>
          Once valid results are generated, you can copy the full breakdown to your clipboard, print a clean copy for records, or reset all fields with a single click.
        </p>

        <h2>Practical Examples and Use Cases</h2>
        <p>
          Employees, HR professionals, freelancers, and small business owners use the Salary to Hourly Calculator to verify weekly wages, convert compensation between hourly and salaried structures, and adjust for unpaid breaks, leave, overtime, or taxes.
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

      <section className="salary-to-hourly-calculator-21" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {salaryToHourlyCalculatorFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="salary-to-hourly-calculator-22">
              <h3 className="salary-to-hourly-calculator-23">
                <button
                  type="button"
                  className="salary-to-hourly-calculator-24"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="salary-to-hourly-calculator-25">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
