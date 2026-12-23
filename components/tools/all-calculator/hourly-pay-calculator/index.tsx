"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { hourlyPayCalculatorFaqs } from "./faq";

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

export default function HourlyPayCalculator() {
  const [currency, setCurrency] = useState("USD");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sym = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  const fmt = (n: number) =>
    `${sym}${Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;

  const [hourlyWage, setHourlyWage] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [weeksPerYear, setWeeksPerYear] = useState("");
  const [unpaidBreaks, setUnpaidBreaks] = useState("");
  const [unpaidLeave, setUnpaidLeave] = useState("");

  const vWage = hourlyWage.trim() !== "" && Number(hourlyWage) > 0;
  const vHours = hoursPerDay.trim() !== "" && Number(hoursPerDay) > 0;
  const vDays = daysPerWeek.trim() !== "" && Number(daysPerWeek) > 0 && Number(daysPerWeek) <= 7;
  const vWeeks = weeksPerYear.trim() !== "" && Number(weeksPerYear) > 0 && Number(weeksPerYear) <= 52;
  const vBreaks = unpaidBreaks.trim() !== "" && Number(unpaidBreaks) >= 0;
  const vLeave = unpaidLeave.trim() !== "" && Number(unpaidLeave) >= 0;
  const isValid = vWage && vHours && vDays && vWeeks && vBreaks && vLeave;

  const calc = useMemo(() => {
    if (!isValid) return null;
    const netDailyHours = Math.max(0, Number(hoursPerDay) - Number(unpaidBreaks) / 60);
    const paidWeeks = Math.max(0, Number(weeksPerYear) - Number(unpaidLeave));
    const daily = Number(hourlyWage) * netDailyHours;
    const weekly = daily * Number(daysPerWeek);
    const biweekly = weekly * 2;
    const annual = weekly * paidWeeks;
    const monthly = annual / 12;
    const quarterly = annual / 4;
    const totalHours = netDailyHours * Number(daysPerWeek) * paidWeeks;
    return { daily, weekly, biweekly, monthly, quarterly, annual, totalHours };
  }, [isValid, hourlyWage, hoursPerDay, daysPerWeek, weeksPerYear, unpaidBreaks, unpaidLeave]);

  const copyText = calc
    ? `Daily: ${fmt(calc.daily)}\nWeekly: ${fmt(calc.weekly)}\nBiweekly: ${fmt(calc.biweekly)}\nMonthly: ${fmt(calc.monthly)}\nQuarterly: ${fmt(calc.quarterly)}\nAnnual: ${fmt(calc.annual)}\nTotal Hours: ${calc.totalHours.toFixed(2)}`
    : "";

  const handleReset = () => {
    setHourlyWage(""); setHoursPerDay(""); setDaysPerWeek("");
    setWeeksPerYear(""); setUnpaidBreaks(""); setUnpaidLeave("");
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
    <main className="hourly-pay-calculator-1">
      <h1 className="hourly-pay-calculator-2">Hourly Pay Calculator</h1>

      <section className="hourly-pay-calculator-3" aria-label="Hourly Pay Calculator Inputs">
        <div className="hourly-pay-calculator-4">
          <div className="hourly-pay-calculator-5">
            <label htmlFor="hpc-wage" className="hourly-pay-calculator-6">Hourly Wage</label>
            <input id="hpc-wage" type="number" step="any" className="hourly-pay-calculator-7" value={hourlyWage} onChange={(e) => setHourlyWage(e.target.value)} placeholder="e.g. 25" />
            <p className="hourly-pay-calculator-8">{!vWage ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-calculator-5">
            <label htmlFor="hpc-hours" className="hourly-pay-calculator-6">Hours Per Day</label>
            <input id="hpc-hours" type="number" step="any" className="hourly-pay-calculator-7" value={hoursPerDay} onChange={(e) => setHoursPerDay(e.target.value)} placeholder="e.g. 8" />
            <p className="hourly-pay-calculator-8">{!vHours ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-calculator-5">
            <label htmlFor="hpc-days" className="hourly-pay-calculator-6">Days Per Week</label>
            <input id="hpc-days" type="number" step="any" className="hourly-pay-calculator-7" value={daysPerWeek} onChange={(e) => setDaysPerWeek(e.target.value)} placeholder="e.g. 5" />
            <p className="hourly-pay-calculator-8">{!vDays ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-calculator-5">
            <label htmlFor="hpc-weeks" className="hourly-pay-calculator-6">Weeks Per Year</label>
            <input id="hpc-weeks" type="number" step="any" className="hourly-pay-calculator-7" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} placeholder="e.g. 52" />
            <p className="hourly-pay-calculator-8">{!vWeeks ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-calculator-5">
            <label htmlFor="hpc-breaks" className="hourly-pay-calculator-6">Unpaid Breaks (minutes/day)</label>
            <input id="hpc-breaks" type="number" step="any" className="hourly-pay-calculator-7" value={unpaidBreaks} onChange={(e) => setUnpaidBreaks(e.target.value)} placeholder="e.g. 30" />
            <p className="hourly-pay-calculator-8">{!vBreaks ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-calculator-5">
            <label htmlFor="hpc-leave" className="hourly-pay-calculator-6">Unpaid Leave (weeks/year)</label>
            <input id="hpc-leave" type="number" step="any" className="hourly-pay-calculator-7" value={unpaidLeave} onChange={(e) => setUnpaidLeave(e.target.value)} placeholder="e.g. 2" />
            <p className="hourly-pay-calculator-8">{!vLeave ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-pay-calculator-5">
            <label htmlFor="hpc-cur" className="hourly-pay-calculator-6">Currency</label>
            <select id="hpc-cur" className="hourly-pay-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>)}
            </select>
          </div>
        </div>

        {isValid && (
          <div className="hourly-pay-calculator-9" aria-live="polite">
            <div className="hourly-pay-calculator-10">
              <div className="hourly-pay-calculator-11"><span className="hourly-pay-calculator-12">Daily Pay</span><p className="hourly-pay-calculator-13">{fmt(calc!.daily)}</p></div>
              <div className="hourly-pay-calculator-11"><span className="hourly-pay-calculator-12">Weekly Pay</span><p className="hourly-pay-calculator-13">{fmt(calc!.weekly)}</p></div>
              <div className="hourly-pay-calculator-11"><span className="hourly-pay-calculator-12">Biweekly Pay</span><p className="hourly-pay-calculator-13">{fmt(calc!.biweekly)}</p></div>
              <div className="hourly-pay-calculator-11"><span className="hourly-pay-calculator-12">Monthly Pay</span><p className="hourly-pay-calculator-13">{fmt(calc!.monthly)}</p></div>
              <div className="hourly-pay-calculator-11"><span className="hourly-pay-calculator-12">Quarterly Pay</span><p className="hourly-pay-calculator-13">{fmt(calc!.quarterly)}</p></div>
              <div className="hourly-pay-calculator-11"><span className="hourly-pay-calculator-12">Annual Salary</span><p className="hourly-pay-calculator-13">{fmt(calc!.annual)}</p></div>
              <div className="hourly-pay-calculator-11"><span className="hourly-pay-calculator-12">Total Working Hours</span><p className="hourly-pay-calculator-13">{calc!.totalHours.toFixed(2)} hrs</p></div>
            </div>
            <div className="hourly-pay-calculator-14">
              <button type="button" className="hourly-pay-calculator-15" onClick={handleCopy}>
                Copy Results
              </button>
              <button type="button" className="hourly-pay-calculator-16" onClick={handlePrint}>
                Print
              </button>
              
              <button type="button" className="hourly-pay-calculator-16" onClick={handleReset}>
                Reset
              </button>
              {copied && <span className="hourly-pay-calculator-28">Copied!</span>}
            </div>
          </div>
        )}
      </section>

      <article className="hourly-pay-calculator-18">
        <p>
          Our free online Hourly Pay Calculator provides instant, accurate calculations for hourly payroll calculator, hourly rate calculator, hourly wage calculator, and pay per hour calculator directly in your browser.
          Enter your own figures in every required field above to view automatic results without clicking a calculate button.
        </p>
        <p>
          Every input includes clear inline validation so incomplete fields display a helpful warning message until corrected.
          As soon as your values are valid, the full earnings breakdown, tables, and action controls appear immediately.
        </p>
        <p>
          Because all processing runs client-side with zero external API calls, your compensation data stays completely private and the tool loads in under a second on both desktop and mobile devices.
        </p>

        <h2>How to Use the Hourly Pay Calculator</h2>
        <p>
          Start by selecting your preferred currency from the dropdown menu. Every monetary input accepts decimals so you can enter exact rates, schedules, hours, or deductions.
        </p>
        <p>
          Leave no required field empty. If an input is missing or invalid, a red warning message stating &quot;Please complete your input&quot; appears directly beneath that field and disappears once a valid number is entered.
        </p>

        <h2>Calculation Formula Used</h2>
        <div className="hourly-pay-calculator-26">Annual Salary = Hourly Wage × Net Hours/Day × Days/Week × Paid Weeks/Year</div>
        <p>
          This standardized payroll formula ensures transparent, repeatable results when comparing job offers, auditing paychecks, or planning your annual budget.
        </p>

        <h2>Key Features of This Hourly Pay Calculator</h2>
        <p>
          Built for speed, accessibility, and clarity, this calculator updates automatically as you type, supports multiple international currencies, and formats figures cleanly for quick reading.
        </p>
        <p>
          Once valid results are generated, you can copy the full breakdown to your clipboard, print a clean copy for records, or reset all fields with a single click.
        </p>

        <h2>Practical Examples and Use Cases</h2>
        <p>
          Employees, HR professionals, freelancers, and small business owners use the Hourly Pay Calculator to verify weekly wages, convert compensation between hourly and salaried structures, and adjust for unpaid breaks, leave, overtime, or taxes.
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

      <section className="hourly-pay-calculator-21" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {hourlyPayCalculatorFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="hourly-pay-calculator-22">
              <h3 className="hourly-pay-calculator-23">
                <button
                  type="button"
                  className="hourly-pay-calculator-24"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="hourly-pay-calculator-25">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
