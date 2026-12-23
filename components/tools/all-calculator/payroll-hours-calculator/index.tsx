"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { payrollHoursCalculatorFaqs } from "./faq";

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

export default function PayrollHoursCalculator() {
  const [currency, setCurrency] = useState("USD");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const sym = CURRENCIES.find((c) => c.code === currency)?.symbol ?? "$";

  const fmt = (n: number) =>
    `${sym}${Number.isFinite(n) ? n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}`;

  const [clockIn, setClockIn] = useState("");
  const [clockOut, setClockOut] = useState("");
  const [breakMin, setBreakMin] = useState("");
  const [wage, setWage] = useState("");
  const [otThreshold, setOtThreshold] = useState("");
  const [otMult, setOtMult] = useState("");

  const vIn = clockIn.trim() !== "";
  const vOut = clockOut.trim() !== "";
  const vBrk = breakMin.trim() !== "" && Number(breakMin) >= 0;
  const vWage = wage.trim() !== "" && Number(wage) > 0;
  const vThr = otThreshold.trim() !== "" && Number(otThreshold) >= 0;
  const vMult = otMult.trim() !== "" && Number(otMult) >= 1;
  const isValid = vIn && vOut && vBrk && vWage && vThr && vMult;

  const calc = useMemo(() => {
    if (!isValid) return null;
    const [ih, im] = clockIn.split(":").map(Number);
    const [oh, om] = clockOut.split(":").map(Number);
    let diff = (oh * 60 + om) - (ih * 60 + im);
    if (diff < 0) diff += 24 * 60;
    const netMin = Math.max(0, diff - Number(breakMin));
    const hrs = Math.floor(netMin / 60);
    const mins = Math.round(netMin % 60);
    const decHours = netMin / 60;
    const regHours = Math.min(decHours, Number(otThreshold));
    const otHours = Math.max(0, decHours - Number(otThreshold));
    const gross = regHours * Number(wage) + otHours * Number(wage) * Number(otMult);
    return { hrs, mins, decHours, regHours, otHours, gross };
  }, [isValid, clockIn, clockOut, breakMin, wage, otThreshold, otMult]);

  const copyText = calc
    ? `Total: ${calc.hrs}h ${calc.mins}m (${calc.decHours.toFixed(2)} hrs)\nRegular: ${calc.regHours.toFixed(2)} hrs\nOvertime: ${calc.otHours.toFixed(2)} hrs\nGross Payroll: ${fmt(calc.gross)}`
    : "";

  const handleReset = () => {
    setClockIn(""); setClockOut(""); setBreakMin(""); setWage(""); setOtThreshold(""); setOtMult("");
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
    <main className="payroll-hours-calculator-1">
      <h1 className="payroll-hours-calculator-2">Payroll Hours Calculator</h1>

      <section className="payroll-hours-calculator-3" aria-label="Payroll Hours Calculator Inputs">
        <div className="payroll-hours-calculator-4">
          <div className="payroll-hours-calculator-5">
            <label htmlFor="phc-in" className="payroll-hours-calculator-6">Clock-In Time</label>
            <input id="phc-in" type="time" className="payroll-hours-calculator-7" value={clockIn} onChange={(e) => setClockIn(e.target.value)} />
            <p className="payroll-hours-calculator-8">{!vIn ? "Please complete your input" : ""}</p>
          </div>
          <div className="payroll-hours-calculator-5">
            <label htmlFor="phc-out" className="payroll-hours-calculator-6">Clock-Out Time</label>
            <input id="phc-out" type="time" className="payroll-hours-calculator-7" value={clockOut} onChange={(e) => setClockOut(e.target.value)} />
            <p className="payroll-hours-calculator-8">{!vOut ? "Please complete your input" : ""}</p>
          </div>
          <div className="payroll-hours-calculator-5">
            <label htmlFor="phc-brk" className="payroll-hours-calculator-6">Break Duration (minutes)</label>
            <input id="phc-brk" type="number" step="any" className="payroll-hours-calculator-7" value={breakMin} onChange={(e) => setBreakMin(e.target.value)} placeholder="e.g. 30" />
            <p className="payroll-hours-calculator-8">{!vBrk ? "Please complete your input" : ""}</p>
          </div>
          <div className="payroll-hours-calculator-5">
            <label htmlFor="phc-wage" className="payroll-hours-calculator-6">Hourly Wage</label>
            <input id="phc-wage" type="number" step="any" className="payroll-hours-calculator-7" value={wage} onChange={(e) => setWage(e.target.value)} placeholder="e.g. 22" />
            <p className="payroll-hours-calculator-8">{!vWage ? "Please complete your input" : ""}</p>
          </div>
          <div className="payroll-hours-calculator-5">
            <label htmlFor="phc-thr" className="payroll-hours-calculator-6">Overtime Threshold (hours)</label>
            <input id="phc-thr" type="number" step="any" className="payroll-hours-calculator-7" value={otThreshold} onChange={(e) => setOtThreshold(e.target.value)} placeholder="e.g. 8" />
            <p className="payroll-hours-calculator-8">{!vThr ? "Please complete your input" : ""}</p>
          </div>
          <div className="payroll-hours-calculator-5">
            <label htmlFor="phc-mult" className="payroll-hours-calculator-6">Overtime Multiplier</label>
            <input id="phc-mult" type="number" step="any" className="payroll-hours-calculator-7" value={otMult} onChange={(e) => setOtMult(e.target.value)} placeholder="e.g. 1.5" />
            <p className="payroll-hours-calculator-8">{!vMult ? "Please complete your input" : ""}</p>
          </div>
          <div className="payroll-hours-calculator-5">
            <label htmlFor="phc-cur" className="payroll-hours-calculator-6">Currency</label>
            <select id="phc-cur" className="payroll-hours-calculator-7" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} ({c.symbol.trim()})</option>)}
            </select>
          </div>
        </div>

        {isValid && (
          <div className="payroll-hours-calculator-9" aria-live="polite">
            <div className="payroll-hours-calculator-10">
              <div className="payroll-hours-calculator-11"><span className="payroll-hours-calculator-12">Total Hours &amp; Minutes</span><p className="payroll-hours-calculator-13">{calc!.hrs}h {calc!.mins}m</p></div>
              <div className="payroll-hours-calculator-11"><span className="payroll-hours-calculator-12">Decimal Working Hours</span><p className="payroll-hours-calculator-13">{calc!.decHours.toFixed(2)}</p></div>
              <div className="payroll-hours-calculator-11"><span className="payroll-hours-calculator-12">Regular Hours</span><p className="payroll-hours-calculator-13">{calc!.regHours.toFixed(2)}</p></div>
              <div className="payroll-hours-calculator-11"><span className="payroll-hours-calculator-12">Overtime Hours</span><p className="payroll-hours-calculator-13">{calc!.otHours.toFixed(2)}</p></div>
              <div className="payroll-hours-calculator-11"><span className="payroll-hours-calculator-12">Gross Payroll</span><p className="payroll-hours-calculator-13">{fmt(calc!.gross)}</p></div>
            </div>
            <div className="payroll-hours-calculator-14">
              <button type="button" className="payroll-hours-calculator-15" onClick={handleCopy}>
                Copy Results
              </button>
              <button type="button" className="payroll-hours-calculator-16" onClick={handlePrint}>
                Print
              </button>
              
              <button type="button" className="payroll-hours-calculator-16" onClick={handleReset}>
                Reset
              </button>
              {copied && <span className="payroll-hours-calculator-28">Copied!</span>}
            </div>
          </div>
        )}
      </section>

      <article className="payroll-hours-calculator-18">
        <p>
          Our free online Payroll Hours Calculator provides instant, accurate calculations for time calculator for payroll, pay time calculator, time card payroll calculator, and hour and wage calculator directly in your browser.
          Enter your own figures in every required field above to view automatic results without clicking a calculate button.
        </p>
        <p>
          Every input includes clear inline validation so incomplete fields display a helpful warning message until corrected.
          As soon as your values are valid, the full earnings breakdown, tables, and action controls appear immediately.
        </p>
        <p>
          Because all processing runs client-side with zero external API calls, your compensation data stays completely private and the tool loads in under a second on both desktop and mobile devices.
        </p>


        <h2>How to Use the Payroll Hours Calculator</h2>
        <p>
          Start by selecting your preferred currency from the dropdown menu. Every monetary input accepts decimals so you can enter exact rates, schedules, hours, or deductions.
        </p>
        <p>
          Leave no required field empty. If an input is missing or invalid, a red warning message stating &quot;Please complete your input&quot; appears directly beneath that field and disappears once a valid number is entered.
        </p>

        <h2>Calculation Formula Used</h2>
        <div className="payroll-hours-calculator-26">Decimal Hours = (Clock-Out Minutes − Clock-In Minutes − Unpaid Break Minutes) ÷ 60</div>
        <p>
          This standardized payroll formula ensures transparent, repeatable results when comparing job offers, auditing paychecks, or planning your annual budget.
        </p>

        <h2>Key Features of This Payroll Hours Calculator</h2>
        <p>
          Built for speed, accessibility, and clarity, this calculator updates automatically as you type, supports multiple international currencies, and formats figures cleanly for quick reading.
        </p>
        <p>
          Once valid results are generated, you can copy the full breakdown to your clipboard, print a clean copy for records, or reset all fields with a single click.
        </p>

        <h2>Practical Examples and Use Cases</h2>
        <p>
          Employees, HR professionals, freelancers, and small business owners use the Payroll Hours Calculator to verify weekly wages, convert compensation between hourly and salaried structures, and adjust for unpaid breaks, leave, overtime, or taxes.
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

      <section className="payroll-hours-calculator-21" aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions</h2>
        {payrollHoursCalculatorFaqs.map((item, index) => {
          const isOpen = openFaq === index;
          return (
            <div key={index} className="payroll-hours-calculator-22">
              <h3 className="payroll-hours-calculator-23">
                <button
                  type="button"
                  className="payroll-hours-calculator-24"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="payroll-hours-calculator-25">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
