"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { hourlyRateCalculatorFaqs } from "./faq";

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

export default function HourlyRateCalculator() {
  const [currency, setCurrency] = useState("USD");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sym = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  const fmt = (n: number) =>
    `${sym}${Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;

  const [totalEarnings, setTotalEarnings] = useState("");
  const [hoursWorked, setHoursWorked] = useState("");
  const [minutesWorked, setMinutesWorked] = useState("");
  const [bonuses, setBonuses] = useState("");
  const [otEarnings, setOtEarnings] = useState("");

  const vEarn = totalEarnings.trim() !== "" && Number(totalEarnings) > 0;
  const vHrs = hoursWorked.trim() !== "" && Number(hoursWorked) >= 0;
  const vMin = minutesWorked.trim() !== "" && Number(minutesWorked) >= 0;
  const vBon = bonuses.trim() !== "" && Number(bonuses) >= 0;
  const vOt = otEarnings.trim() !== "" && Number(otEarnings) >= 0;
  const totalTime = Number(hoursWorked || 0) + Number(minutesWorked || 0) / 60;
  const isValid = vEarn && vHrs && vMin && vBon && vOt && totalTime > 0;

  const calc = useMemo(() => {
    if (!isValid) return null;
    const baseRate = Number(totalEarnings) / totalTime;
    const effRate = (Number(totalEarnings) + Number(bonuses) + Number(otEarnings)) / totalTime;
    const daily = effRate * 8;
    const weekly = effRate * 40;
    const annual = weekly * 52;
    return { baseRate, effRate, daily, weekly, annual };
  }, [isValid, totalEarnings, bonuses, otEarnings, totalTime]);

  const copyText = calc
    ? `Base Hourly Rate: ${fmt(calc.baseRate)}\nEffective Hourly Rate: ${fmt(calc.effRate)}\nDaily Equiv (8h): ${fmt(calc.daily)}\nWeekly Equiv (40h): ${fmt(calc.weekly)}\nAnnual Equiv: ${fmt(calc.annual)}`
    : "";

  const handleReset = () => {
    setTotalEarnings(""); setHoursWorked(""); setMinutesWorked(""); setBonuses(""); setOtEarnings("");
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
    <main className="hourly-rate-calculator-1">
      <h1 className="hourly-rate-calculator-2">Hourly Rate Calculator</h1>

      <section className="hourly-rate-calculator-3" aria-label="Hourly Rate Calculator Inputs">
        <div className="hourly-rate-calculator-4">
          <div className="hourly-rate-calculator-5">
            <label htmlFor="hrc-earn" className="hourly-rate-calculator-6">Total Base Earnings</label>
            <input id="hrc-earn" type="number" step="any" className="hourly-rate-calculator-7" value={totalEarnings} onChange={(e) => setTotalEarnings(e.target.value)} placeholder="e.g. 1000" />
            <p className="hourly-rate-calculator-8">{!vEarn ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-rate-calculator-5">
            <label htmlFor="hrc-hrs" className="hourly-rate-calculator-6">Hours Worked</label>
            <input id="hrc-hrs" type="number" step="any" className="hourly-rate-calculator-7" value={hoursWorked} onChange={(e) => setHoursWorked(e.target.value)} placeholder="e.g. 40" />
            <p className="hourly-rate-calculator-8">{!vHrs ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-rate-calculator-5">
            <label htmlFor="hrc-min" className="hourly-rate-calculator-6">Minutes Worked</label>
            <input id="hrc-min" type="number" step="any" className="hourly-rate-calculator-7" value={minutesWorked} onChange={(e) => setMinutesWorked(e.target.value)} placeholder="e.g. 0" />
            <p className="hourly-rate-calculator-8">{!vMin ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-rate-calculator-5">
            <label htmlFor="hrc-bon" className="hourly-rate-calculator-6">Bonuses</label>
            <input id="hrc-bon" type="number" step="any" className="hourly-rate-calculator-7" value={bonuses} onChange={(e) => setBonuses(e.target.value)} placeholder="e.g. 100" />
            <p className="hourly-rate-calculator-8">{!vBon ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-rate-calculator-5">
            <label htmlFor="hrc-ot" className="hourly-rate-calculator-6">Overtime Earnings</label>
            <input id="hrc-ot" type="number" step="any" className="hourly-rate-calculator-7" value={otEarnings} onChange={(e) => setOtEarnings(e.target.value)} placeholder="e.g. 0" />
            <p className="hourly-rate-calculator-8">{!vOt ? "Please complete your input" : ""}</p>
          </div>
          <div className="hourly-rate-calculator-5">
            <label htmlFor="hrc-cur" className="hourly-rate-calculator-6">Currency</label>
            <select id="hrc-cur" className="hourly-rate-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>)}
            </select>
          </div>
        </div>

        {isValid && (
          <div className="hourly-rate-calculator-9" aria-live="polite">
            <div className="hourly-rate-calculator-10">
              <div className="hourly-rate-calculator-11"><span className="hourly-rate-calculator-12">Base Hourly Rate</span><p className="hourly-rate-calculator-13">{fmt(calc!.baseRate)}</p></div>
              <div className="hourly-rate-calculator-11"><span className="hourly-rate-calculator-12">Effective Hourly Rate</span><p className="hourly-rate-calculator-13">{fmt(calc!.effRate)}</p></div>
              <div className="hourly-rate-calculator-11"><span className="hourly-rate-calculator-12">Daily Equivalent (8h)</span><p className="hourly-rate-calculator-13">{fmt(calc!.daily)}</p></div>
              <div className="hourly-rate-calculator-11"><span className="hourly-rate-calculator-12">Weekly Equivalent (40h)</span><p className="hourly-rate-calculator-13">{fmt(calc!.weekly)}</p></div>
              <div className="hourly-rate-calculator-11"><span className="hourly-rate-calculator-12">Annual Equivalent</span><p className="hourly-rate-calculator-13">{fmt(calc!.annual)}</p></div>
            </div>
            <div className="hourly-rate-calculator-14">
              <button type="button" className="hourly-rate-calculator-15" onClick={handleCopy}>
                Copy Results
              </button>
              <button type="button" className="hourly-rate-calculator-16" onClick={handlePrint}>
                Print
              </button>
              
              <button type="button" className="hourly-rate-calculator-16" onClick={handleReset}>
                Reset
              </button>
              {copied && <span className="hourly-rate-calculator-28">Copied!</span>}
            </div>
          </div>
        )}
      </section>

      <article className="hourly-rate-calculator-18">
        <p>
          Our free online Hourly Rate Calculator provides instant, accurate calculations for calculate my pay rate, calculate wages per hour, rate of pay calculator, and figure out hourly wage directly in your browser.
          Enter your own figures in every required field above to view automatic results without clicking a calculate button.
        </p>
        <p>
          Every input includes clear inline validation so incomplete fields display a helpful warning message until corrected.
          As soon as your values are valid, the full earnings breakdown, tables, and action controls appear immediately.
        </p>
        <p>
          Because all processing runs client-side with zero external API calls, your compensation data stays completely private and the tool loads in under a second on both desktop and mobile devices.
        </p>


        <h2>How to Use the Hourly Rate Calculator</h2>
        <p>
          Start by selecting your preferred currency from the dropdown menu. Every monetary input accepts decimals so you can enter exact rates, schedules, hours, or deductions.
        </p>
        <p>
          Leave no required field empty. If an input is missing or invalid, a red warning message stating &quot;Please complete your input&quot; appears directly beneath that field and disappears once a valid number is entered.
        </p>

        <h2>Calculation Formula Used</h2>
        <div className="hourly-rate-calculator-26">Effective Hourly Rate = (Total Earnings + Overtime + Bonuses) ÷ (Hours + Minutes/60)</div>
        <p>
          This standardized payroll formula ensures transparent, repeatable results when comparing job offers, auditing paychecks, or planning your annual budget.
        </p>

        <h2>Key Features of This Hourly Rate Calculator</h2>
        <p>
          Built for speed, accessibility, and clarity, this calculator updates automatically as you type, supports multiple international currencies, and formats figures cleanly for quick reading.
        </p>
        <p>
          Once valid results are generated, you can copy the full breakdown to your clipboard, print a clean copy for records, or reset all fields with a single click.
        </p>

        <h2>Practical Examples and Use Cases</h2>
        <p>
          Employees, HR professionals, freelancers, and small business owners use the Hourly Rate Calculator to verify weekly wages, convert compensation between hourly and salaried structures, and adjust for unpaid breaks, leave, overtime, or taxes.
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

      <section className="hourly-rate-calculator-21" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {hourlyRateCalculatorFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="hourly-rate-calculator-22">
              <h3 className="hourly-rate-calculator-23">
                <button
                  type="button"
                  className="hourly-rate-calculator-24"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="hourly-rate-calculator-25">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
