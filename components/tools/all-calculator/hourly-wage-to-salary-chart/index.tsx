"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { hourlyWageToSalaryChartFaqs } from "./faq";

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

export default function HourlyWageToSalaryChart() {
  const [currency, setCurrency] = useState("USD");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sym = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  const fmt = (n: number) =>
    `${sym}${Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;

  const [startRate, setStartRate] = useState("");
  const [endRate, setEndRate] = useState("");
  const [increment, setIncrement] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [weeksPerYear, setWeeksPerYear] = useState("");

  const vStart = startRate.trim() !== "" && Number(startRate) > 0;
  const vEnd = endRate.trim() !== "" && Number(endRate) >= Number(startRate || 0);
  const vInc = increment.trim() !== "" && Number(increment) > 0;
  const vHpw = hoursPerWeek.trim() !== "" && Number(hoursPerWeek) > 0;
  const vWpy = weeksPerYear.trim() !== "" && Number(weeksPerYear) > 0 && Number(weeksPerYear) <= 52;
  const isValid = vStart && vEnd && vInc && vHpw && vWpy;

  const rows = useMemo(() => {
    if (!isValid) return [];
    const list = [];
    const s = Number(startRate);
    const e = Number(endRate);
    const step = Number(increment);
    const hpw = Number(hoursPerWeek);
    const wpy = Number(weeksPerYear);
    let count = 0;
    for (let r = s; r <= e + 0.0001 && count < 100; r += step) {
      const weekly = r * hpw;
      const daily = weekly / 5;
      const biweekly = weekly * 2;
      const annual = weekly * wpy;
      const monthly = annual / 12;
      list.push({ rate: r, daily, weekly, biweekly, monthly, annual });
      count++;
    }
    return list;
  }, [isValid, startRate, endRate, increment, hoursPerWeek, weeksPerYear]);

  const copyText = rows.length
    ? ["Hourly,Daily,Weekly,Biweekly,Monthly,Annual", ...rows.map((x) => `${x.rate.toFixed(2)},${x.daily.toFixed(2)},${x.weekly.toFixed(2)},${x.biweekly.toFixed(2)},${x.monthly.toFixed(2)},${x.annual.toFixed(2)}`)].join("\n")
    : "";

  const handleDownloadCsv = () => {
    if (!copyText) return;
    const blob = new Blob([copyText], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hourly-wage-to-salary-chart.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setStartRate(""); setEndRate(""); setIncrement(""); setHoursPerWeek(""); setWeeksPerYear("");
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
    <main className="hourly-wage-to-salary-chart-1">
      <h1 className="hourly-wage-to-salary-chart-2">Hourly Wage to Salary Chart</h1>

      <section className="hourly-wage-to-salary-chart-3" aria-label="Hourly Wage to Salary Chart Inputs">
        <div className="hourly-wage-to-salary-chart-4">
          <div className="hourly-wage-to-salary-chart-5">
            <label htmlFor="hsc-start" className="hourly-wage-to-salary-chart-6">Starting Hourly Rate</label>
            <input id="hsc-start" type="number" step="any" className="hourly-wage-to-salary-chart-7" value={startRate} onChange={(e) => setStartRate(e.target.value)} placeholder="e.g. 15" />
            <p className="hourly-wage-to-salary-chart-8">{!vStart ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-wage-to-salary-chart-5">
            <label htmlFor="hsc-end" className="hourly-wage-to-salary-chart-6">Ending Hourly Rate</label>
            <input id="hsc-end" type="number" step="any" className="hourly-wage-to-salary-chart-7" value={endRate} onChange={(e) => setEndRate(e.target.value)} placeholder="e.g. 30" />
            <p className="hourly-wage-to-salary-chart-8">{!vEnd ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-wage-to-salary-chart-5">
            <label htmlFor="hsc-inc" className="hourly-wage-to-salary-chart-6">Rate Increment</label>
            <input id="hsc-inc" type="number" step="any" className="hourly-wage-to-salary-chart-7" value={increment} onChange={(e) => setIncrement(e.target.value)} placeholder="e.g. 1" />
            <p className="hourly-wage-to-salary-chart-8">{!vInc ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-wage-to-salary-chart-5">
            <label htmlFor="hsc-hpw" className="hourly-wage-to-salary-chart-6">Hours Per Week</label>
            <input id="hsc-hpw" type="number" step="any" className="hourly-wage-to-salary-chart-7" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} placeholder="e.g. 40" />
            <p className="hourly-wage-to-salary-chart-8">{!vHpw ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-wage-to-salary-chart-5">
            <label htmlFor="hsc-wpy" className="hourly-wage-to-salary-chart-6">Weeks Per Year</label>
            <input id="hsc-wpy" type="number" step="any" className="hourly-wage-to-salary-chart-7" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} placeholder="e.g. 52" />
            <p className="hourly-wage-to-salary-chart-8">{!vWpy ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-wage-to-salary-chart-5">
            <label htmlFor="hsc-cur" className="hourly-wage-to-salary-chart-6">Currency</label>
            <select id="hsc-cur" className="hourly-wage-to-salary-chart-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>)}
            </select>
          </div>
        </div>

        {isValid && (
          <div className="hourly-wage-to-salary-chart-9" aria-live="polite">
            <div className="hourly-wage-to-salary-chart-27">
              <table className="hourly-wage-to-salary-chart-17">
                <thead>
                  <tr>
                    <th>Hourly</th><th>Daily</th><th>Weekly</th><th>Biweekly</th><th>Monthly</th><th>Annual</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, idx) => (
                    <tr key={idx}>
                      <td>{fmt(row.rate)}</td>
                      <td>{fmt(row.daily)}</td>
                      <td>{fmt(row.weekly)}</td>
                      <td>{fmt(row.biweekly)}</td>
                      <td>{fmt(row.monthly)}</td>
                      <td>{fmt(row.annual)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="hourly-wage-to-salary-chart-14">
              <button type="button" className="hourly-wage-to-salary-chart-15" onClick={handleCopy}>
                Copy Results
              </button>
              <button type="button" className="hourly-wage-to-salary-chart-16" onClick={handlePrint}>
                Print
              </button>
              <button type="button" className="hourly-wage-to-salary-chart-16" onClick={handleDownloadCsv}>Download CSV</button>
              <button type="button" className="hourly-wage-to-salary-chart-16" onClick={handleReset}>
                Reset
              </button>
              {copied && <span className="hourly-wage-to-salary-chart-28">Copied!</span>}
            </div>
          </div>
        )}
      </section>

      <article className="hourly-wage-to-salary-chart-18">
        <p>
          Our free online Hourly Wage to Salary Chart provides instant, accurate calculations for hourly rate to salary chart, hourly to salary chart, comparison table, and CSV download directly in your browser.
          Enter your own figures in every required field above to view automatic results without clicking a calculate button.
        </p>
        <p>
          Every input includes clear inline validation so incomplete fields display a helpful warning message until corrected.
          As soon as your values are valid, the full earnings breakdown, tables, and action controls appear immediately.
        </p>
        <p>
          Because all processing runs client-side with zero external API calls, your compensation data stays completely private and the tool loads in under a second on both desktop and mobile devices.
        </p>


        <h2>How to Use the Hourly Wage to Salary Chart</h2>
        <p>
          Start by selecting your preferred currency from the dropdown menu. Every monetary input accepts decimals so you can enter exact rates, schedules, hours, or deductions.
        </p>
        <p>
          Leave no required field empty. If an input is missing or invalid, a red warning message stating &quot;Please complete your input&quot; appears directly beneath that field and disappears once a valid number is entered.
        </p>

        <h2>Calculation Formula Used</h2>
        <div className="hourly-wage-to-salary-chart-26">Annual Salary = Hourly Rate × Hours/Week × Weeks/Year (generated across custom range & increment)</div>
        <p>
          This standardized payroll formula ensures transparent, repeatable results when comparing job offers, auditing paychecks, or planning your annual budget.
        </p>

        <h2>Key Features of This Hourly Wage to Salary Chart</h2>
        <p>
          Built for speed, accessibility, and clarity, this calculator updates automatically as you type, supports multiple international currencies, and formats figures cleanly for quick reading.
        </p>
        <p>
          Once valid results are generated, you can copy the full breakdown to your clipboard, print a clean copy for records, or reset all fields with a single click.
        </p>

        <h2>Practical Examples and Use Cases</h2>
        <p>
          Employees, HR professionals, freelancers, and small business owners use the Hourly Wage to Salary Chart to verify weekly wages, convert compensation between hourly and salaried structures, and adjust for unpaid breaks, leave, overtime, or taxes.
        </p>
        <p>
          Explore the related calculators below to cross-check taxes, working hours, date durations, and other everyday financial metrics.
        </p>
      </article>

   {/* Internal and External Links */}
<div className="maintenance-1">
  <p>These calculators and tools may also be helpful:</p>
  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
        <a href="/online-age-calculator-age-calculator-online">Online Age Calculator</a>
        <a href="/daily-water-intake-calculator">Daily Water Intake Calculator</a>
        <a href="/maintenance-calorie-calculator">Maintenance Calorie Calculator</a>
        <a href="/sale-discount-value-calculator-with-tax-percentage">Sale Discount Value Calculator with Tax Percentage</a>
        <a href="/body-mass-index-calculator-bmi">Body Mass Index Calculator (BMI)</a>
        <a href="/volume-density-mass-calculator">Volume Density Mass Calculator</a>
        <a href="/calculating-density-formula">Calculating Density Formula</a>
        <a href="/conception-date-calculator">Conception Date Calculator</a>
        <a href="/days-until-calculator">Days Until Calculator</a>
        <a href="/pregnancy-due-date-calculator">Pregnancy Due Date Calculator</a>
        <a href="/cubic-feet-per-minute-calculator">Cubic Feet Per Minute Calculator</a>
        <a href="/calculate-cubic-feet">Calculate Cubic Feet</a>
        <a href="/date-duration-calculator">Date Duration Calculator</a>
        <a href="/arabic-to-gregorian-date-converter">Arabic to Gregorian Date Converter</a>
        <a href="/date-to-date-calculator">Date to Date Calculator</a>
        <a href="/date-range-calculator">Date Range Calculator</a>
        <a href="/cubic-feet-to-cubic-yard">Cubic Feet to Cubic Yard Converter</a>
        <a href="/body-mass-index-calculator-for-female">Body Mass Index Calculator for Female</a>
        <a href="/how-to-calculate-percentage-of-difference">How to Calculate Percentage of Difference</a>
        <a href="/percent-of-difference-formula">Percent of Difference Formula</a>
        <a href="/date-and-time-calculator-duration">Date and Time Calculator Duration</a>
        <a href="/date-difference-calculator">Date Difference Calculator</a>
        <a href="/percent-to-change-formula">Percent to Change Formula</a>
        <a href="/date-and-time-calculator-between-two-dates">Date and Time Calculator Between Two Dates</a>
        <a href="/calculate-the-date-between-two-dates">Calculate the Date Between Two Dates</a>
        <a href="/date-and-time-duration-calculator">Date and Time Duration Calculator</a>
        <a href="/body-mass-index-calculator-kg-cm">Body Mass Index Calculator kg cm</a>
        <a href="/uk-tax-rate-calculator">UK Tax Rate Calculator</a>
        <a href="/us-tax-rate-calculator">US Tax Rate Calculator</a>
        <a href="/canada-tax-rate-calculator">Canada Tax Rate Calculator</a>
        <a href="/tax-rate-calculator-ontario">Ontario Tax Rate Calculator</a>
        <a href="/tax-rate-calculator-federal">Federal Tax Rate Calculator</a>
        <a href="/tax-rate-calculator-australia">Australia Tax Rate Calculator</a>
        <a href="/tax-rate-calculator-california">California Tax Rate Calculator</a>
        <a href="/after-tax-payment-calculator">After Tax Payment Calculator</a>
        <a href="/hourly-pay-calculator">Hourly Pay Calculator</a>
        <a href="/hourly-to-salary-calculator">Hourly to Salary Calculator</a>
        <a href="/salary-to-hourly-calculator">Salary to Hourly Calculator</a>
        <a href="/overtime-pay-calculator">Overtime Pay Calculator</a>
        <a href="/payroll-hours-calculator">Payroll Hours Calculator</a>
        <a href="/hourly-pay-tax-calculator">Hourly Pay Tax Calculator</a>
        <a href="/weekly-wage-calculator">Weekly Wage Calculator</a>
        <a href="/minimum-wage-calculator">Minimum Wage Calculator</a>
        <a href="/prorated-salary-calculator">Prorated Salary Calculator</a>
        <a href="/hourly-rate-calculator">Hourly Rate Calculator</a>
        <a href="/daily-pay-rate-calculator">Daily Pay Rate Calculator</a>
        <a href="/hourly-wage-to-salary-chart">Hourly Wage to Salary Chart</a>
      `),
    }}
  />
</div>
      

      <section className="hourly-wage-to-salary-chart-21" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {hourlyWageToSalaryChartFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="hourly-wage-to-salary-chart-22">
              <h3 className="hourly-wage-to-salary-chart-23">
                <button
                  type="button"
                  className="hourly-wage-to-salary-chart-24"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="hourly-wage-to-salary-chart-25">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
