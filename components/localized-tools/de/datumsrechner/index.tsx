"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deDatumsrechnerFaqs } from "./faq";
import "./style.css";

type ModeType = "addSub" | "diff";
type OperationType = "add" | "sub";

function parseIsoDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

function formatGermanDate(dt: Date): string {
  const day = String(dt.getUTCDate()).padStart(2, "0");
  const month = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const year = dt.getUTCFullYear();
  return `${day}.${month}.${year}`;
}

function getGermanWeekday(dt: Date): string {
  const days = [
    "Sonntag",
    "Montag",
    "Dienstag",
    "Mittwoch",
    "Donnerstag",
    "Freitag",
    "Samstag",
  ];
  return days[dt.getUTCDay()];
}

function getIsoWeek(dt: Date): number {
  const temp = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  return Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

function shiftMonths(dt: Date, monthsDelta: number): Date {
  const year = dt.getUTCFullYear();
  const month = dt.getUTCMonth() + monthsDelta;
  const day = dt.getUTCDate();
  const lastDayOfTargetMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const safeDay = Math.min(day, lastDayOfTargetMonth);
  return new Date(Date.UTC(year, month, safeDay));
}

export default function Datumsrechner() {
  const [mode, setMode] = useState<ModeType>("addSub");
  const [operation, setOperation] = useState<OperationType>("add");

  // Keine Standardwerte in den Eingabefeldern
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [daysInput, setDaysInput] = useState<string>("");
  const [weeksInput, setWeeksInput] = useState<string>("");
  const [monthsInput, setMonthsInput] = useState<string>("");

  const [copied, setCopied] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const startWarning = useMemo(() => {
    if (!startDate.trim()) return "Bitte gib ein gültiges Startdatum ein.";
    if (!parseIsoDate(startDate)) return "Ungültiges Startdatum. Bitte prüfe deine Eingabe.";
    return "";
  }, [startDate]);

  const endWarning = useMemo(() => {
    if (mode !== "diff") return "";
    if (!endDate.trim()) return "Bitte gib ein gültiges Enddatum ein.";
    if (!parseIsoDate(endDate)) return "Ungültiges Enddatum. Bitte prüfe deine Eingabe.";
    return "";
  }, [mode, endDate]);

  const intervalWarning = useMemo(() => {
    if (mode !== "addSub") return "";
    const hasDays = daysInput.trim() !== "";
    const hasWeeks = weeksInput.trim() !== "";
    const hasMonths = monthsInput.trim() !== "";
    if (!hasDays && !hasWeeks && !hasMonths) {
      return "Bitte gib mindestens Tage, Wochen oder Monate ein.";
    }
    const dVal = hasDays ? Number(daysInput) : 0;
    const wVal = hasWeeks ? Number(weeksInput) : 0;
    const mVal = hasMonths ? Number(monthsInput) : 0;
    if (
      !Number.isFinite(dVal) ||
      !Number.isFinite(wVal) ||
      !Number.isFinite(mVal) ||
      dVal < 0 ||
      wVal < 0 ||
      mVal < 0
    ) {
      return "Bitte nur gültige Zahlen ab 0 eingeben.";
    }
    if (dVal === 0 && wVal === 0 && mVal === 0) {
      return "Bitte einen Wert größer als 0 für Tage, Wochen oder Monate eingeben.";
    }
    return "";
  }, [mode, daysInput, weeksInput, monthsInput]);

  const calculation = useMemo(() => {
    if (startWarning) return null;
    const parsedStart = parseIsoDate(startDate);
    if (!parsedStart) return null;

    if (mode === "addSub") {
      if (intervalWarning) return null;
      const sign = operation === "add" ? 1 : -1;
      const monthsDelta = (monthsInput.trim() ? Number(monthsInput) : 0) * sign;
      const totalDaysDelta =
        ((daysInput.trim() ? Number(daysInput) : 0) +
          (weeksInput.trim() ? Number(weeksInput) : 0) * 7) *
        sign;

      let resultDate = shiftMonths(parsedStart, monthsDelta);
      resultDate = new Date(
        Date.UTC(
          resultDate.getUTCFullYear(),
          resultDate.getUTCMonth(),
          resultDate.getUTCDate() + totalDaysDelta
        )
      );

      const diffMs = Math.abs(resultDate.getTime() - parsedStart.getTime());
      const diffDays = Math.round(diffMs / 86400000);
      const diffWeeks = (diffDays / 7).toFixed(2).replace(".", ",");

      return {
        summaryTitle: "Berechnetes Datum",
        primaryValue: formatGermanDate(resultDate),
        weekday: getGermanWeekday(resultDate),
        weekNumber: `KW ${getIsoWeek(resultDate)}`,
        extraInfo: `${diffDays} Tage (${diffWeeks} Wochen)`,
        copyText: `Datum: ${formatGermanDate(resultDate)} (${getGermanWeekday(resultDate)}, KW ${getIsoWeek(resultDate)})`,
      };
    } else {
      if (endWarning) return null;
      const parsedEnd = parseIsoDate(endDate);
      if (!parsedEnd) return null;

      const diffMs = parsedEnd.getTime() - parsedStart.getTime();
      const absDays = Math.round(Math.abs(diffMs) / 86400000);
      const weeks = (absDays / 7).toFixed(2).replace(".", ",");
      const approxMonths = (absDays / 30.4375).toFixed(1).replace(".", ",");

      return {
        summaryTitle: "Zeitdifferenz zwischen den Daten",
        primaryValue: `${absDays} Tage`,
        weekday: getGermanWeekday(parsedEnd),
        weekNumber: `KW ${getIsoWeek(parsedEnd)}`,
        extraInfo: `${weeks} Wochen / ca. ${approxMonths} Monate`,
        copyText: `Differenz: ${absDays} Tage (${weeks} Wochen) zwischen ${formatGermanDate(parsedStart)} und ${formatGermanDate(parsedEnd)}`,
      };
    }
  }, [
    mode,
    operation,
    startDate,
    endDate,
    daysInput,
    weeksInput,
    monthsInput,
    startWarning,
    endWarning,
    intervalWarning,
  ]);

  const handleReset = () => {
    setStartDate("");
    setEndDate("");
    setDaysInput("");
    setWeeksInput("");
    setMonthsInput("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!calculation) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(calculation.copyText).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="Datumsrechner-1">
      <h1>Datumsrechner – Datum berechnen, Tage, Wochen und Monate prüfen</h1>

      <div className="Datumsrechner-2" role="region" aria-label="Datumsrechner">
        <div className="Datumsrechner-3">
          <button
            type="button"
            className="Datumsrechner-4"
            aria-pressed={mode === "addSub"}
            onClick={() => {
              setMode("addSub");
              setCopied(false);
            }}
          >
            Datum berechnen (+ / -)
          </button>
          <button
            type="button"
            className="Datumsrechner-4"
            aria-pressed={mode === "diff"}
            onClick={() => {
              setMode("diff");
              setCopied(false);
            }}
          >
            Tage berechnen zwischen Daten
          </button>
          {mode === "addSub" && (
            <>
              <button
                type="button"
                className="Datumsrechner-4"
                aria-pressed={operation === "add"}
                onClick={() => setOperation("add")}
              >
                Addieren (+)
              </button>
              <button
                type="button"
                className="Datumsrechner-4"
                aria-pressed={operation === "sub"}
                onClick={() => setOperation("sub")}
              >
                Subtrahieren (-)
              </button>
            </>
          )}
        </div>

        <div className="Datumsrechner-5">
          <div className="Datumsrechner-6">
            <label htmlFor="dr-start-date" className="Datumsrechner-7">
              Startdatum
            </label>
            <input
              id="dr-start-date"
              type="date"
              className="Datumsrechner-8"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setCopied(false);
              }}
            />
            <span className="Datumsrechner-9" role="alert">
              {startWarning}
            </span>
          </div>

          {mode === "addSub" ? (
            <>
              <div className="Datumsrechner-6">
                <label htmlFor="dr-days" className="Datumsrechner-7">
                  Tage
                </label>
                <input
                  id="dr-days"
                  type="number"
                  min={0}
                  step={1}
                  className="Datumsrechner-8"
                  value={daysInput}
                  onChange={(e) => {
                    setDaysInput(e.target.value);
                    setCopied(false);
                  }}
                />
                <span className="Datumsrechner-9" role="alert">
                  {intervalWarning}
                </span>
              </div>

              <div className="Datumsrechner-6">
                <label htmlFor="dr-weeks" className="Datumsrechner-7">
                  Wochen
                </label>
                <input
                  id="dr-weeks"
                  type="number"
                  min={0}
                  step={1}
                  className="Datumsrechner-8"
                  value={weeksInput}
                  onChange={(e) => {
                    setWeeksInput(e.target.value);
                    setCopied(false);
                  }}
                />
                <span className="Datumsrechner-9" />
              </div>

              <div className="Datumsrechner-6">
                <label htmlFor="dr-months" className="Datumsrechner-7">
                  Monate
                </label>
                <input
                  id="dr-months"
                  type="number"
                  min={0}
                  step={1}
                  className="Datumsrechner-8"
                  value={monthsInput}
                  onChange={(e) => {
                    setMonthsInput(e.target.value);
                    setCopied(false);
                  }}
                />
                <span className="Datumsrechner-9" />
              </div>
            </>
          ) : (
            <div className="Datumsrechner-6">
              <label htmlFor="dr-end-date" className="Datumsrechner-7">
                Enddatum
              </label>
              <input
                id="dr-end-date"
                type="date"
                className="Datumsrechner-8"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Datumsrechner-9" role="alert">
                {endWarning}
              </span>
            </div>
          )}
        </div>

        {calculation && (
          <div className="Datumsrechner-10" aria-live="polite">
            <h2 className="Datumsrechner-11">{calculation.summaryTitle}</h2>
            <div className="Datumsrechner-12">
              <div className="Datumsrechner-13">
                <span className="Datumsrechner-14">Ergebnis</span>
                <span className="Datumsrechner-15">{calculation.primaryValue}</span>
              </div>
              <div className="Datumsrechner-13">
                <span className="Datumsrechner-14">Wochentag</span>
                <span className="Datumsrechner-15">{calculation.weekday}</span>
              </div>
              <div className="Datumsrechner-13">
                <span className="Datumsrechner-14">Kalenderwoche</span>
                <span className="Datumsrechner-15">{calculation.weekNumber}</span>
              </div>
              <div className="Datumsrechner-13">
                <span className="Datumsrechner-14">Zusatzangabe</span>
                <span className="Datumsrechner-15">{calculation.extraInfo}</span>
              </div>
            </div>

            <div className="Datumsrechner-16">
              <button type="button" className="Datumsrechner-17" onClick={handleCopy}>
                {copied ? "Kopiert" : "Ergebnis kopieren"}
              </button>
              <button type="button" className="Datumsrechner-17" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="Datumsrechner-20">
        Mit diesem kostenlosen <strong>datumsrechner</strong> und <strong>datum rechner</strong> kannst du
        schnell ein <strong>datum berechnen</strong>, indem du Tage, Wochen oder Monate zu einem
        Startdatum addierst oder subtrahierst. Ebenso lässt sich die genaue Anzahl der Tage zwischen
        zwei Terminen ermitteln, ohne selbst im Kalender zählen zu müssen.
      </p>
      <p className="Datumsrechner-20">
        Alle Berechnungen erfolgen automatisch und direkt im Browser, sobald deine Eingaben
        vollständig sind. Dadurch eignen sich <strong>datumsrechner monate</strong>,{" "}
        <strong>datumsrechner tage</strong> und <strong>datumsrechner wochen</strong> ideal für
        Fristen, Projektpläne, Verträge und alltägliche Terminvereinbarungen.
      </p>
      <p className="Datumsrechner-20">
        Zusätzlich unterstützt dich die Funktion <strong>tage berechnen datum</strong> dabei,
        Abstände zwischen zwei Kalendertagen exakt zu erfassen. So behältst du Wochentage,
        Kalenderwochen und Zeitspannen jederzeit zuverlässig im Griff.
      </p>

      <div className="Datumsrechner-18">
        <svg
          width="100%"
          height="140"
          viewBox="0 0 600 140"
          role="img"
          aria-label="Übersicht der Datumsberechnung mit Startdatum, Zeitraum und Ergebnis"
        >
          <rect x="10" y="20" width="170" height="100" fill="#ffffff" stroke="#000000" strokeWidth="3" />
          <rect x="10" y="20" width="170" height="24" fill="#000000" />
          <text x="95" y="36" fill="#ffce00" fontSize="13" fontWeight="bold" textAnchor="middle">
            Startdatum
          </text>
          <text x="95" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Ausgangstag wählen
          </text>

          <line x1="185" y1="70" x2="215" y2="70" stroke="#dd0000" strokeWidth="4" />

          <rect x="220" y="20" width="170" height="100" fill="#ffffff" stroke="#dd0000" strokeWidth="3" />
          <rect x="220" y="20" width="170" height="24" fill="#dd0000" />
          <text x="305" y="36" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">
            Zeitraum / Ziel
          </text>
          <text x="305" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Tage, Wochen, Monate
          </text>

          <line x1="395" y1="70" x2="425" y2="70" stroke="#000000" strokeWidth="4" />

          <rect x="430" y="20" width="160" height="100" fill="#ffffff" stroke="#000000" strokeWidth="3" />
          <rect x="430" y="20" width="160" height="24" fill="#ffce00" />
          <text x="510" y="36" fill="#000000" fontSize="13" fontWeight="bold" textAnchor="middle">
            Ergebnis &amp; KW
          </text>
          <text x="510" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Sofort automatisch
          </text>
        </svg>
      </div>

      <h2 className="Datumsrechner-19">So nutzt du den Datumsrechner Schritt für Schritt</h2>
      <p className="Datumsrechner-20">
        Wähle zunächst aus, ob du ein neues Datum berechnen möchtest oder die Anzahl der Tage
        zwischen zwei Daten bestimmen willst. Bei der Berechnung eines Zieldatums legst du fest, ob
        der Zeitraum addiert oder subtrahiert werden soll.
      </p>
      <p className="Datumsrechner-20">
        Trage danach das Startdatum ein und ergänze die gewünschten Werte für Tage, Wochen oder
        Monate. Sobald die erforderlichen Felder ausgefüllt sind, erscheint das Ergebnis automatisch
        inklusive Wochentag und Kalenderwoche.
      </p>

      <h2 className="Datumsrechner-19">Tage, Wochen und Monate präzise berechnen</h2>
      <p className="Datumsrechner-20">
        Ein zuverlässiger datumsrechner tage hilft dir bei kurzen Fristen wie Widerrufsrechten,
        Zahlungszielen oder Versandzeiten. Mit datumsrechner wochen planst du wiederkehrende
        Termine im 7-Tage-Rhythmus besonders übersichtlich.
      </p>
      <p className="Datumsrechner-20">
        Für längere Laufzeiten wie Mietverträge, Abonnements oder Projektphasen bietet datumsrechner
        monate eine saubere kalendarische Fortführung. Unterschiedliche Monatslängen werden dabei
        passend berücksichtigt.
      </p>

      <h2 className="Datumsrechner-19">Typische Anwendungsfälle für datum berechnen</h2>
      <p className="Datumsrechner-20">
        Im geschäftlichen Umfeld erleichtert datum berechnen die Planung von Abgabefristen,
        Lieferterminen und Meilensteinen. Mit tage berechnen datum erkennst du sofort, wie viele
        Tage bis zu einem wichtigen Termin verbleiben oder seit einem Stichtag vergangen sind.
      </p>
      <p className="Datumsrechner-20">
        Auch im privaten Bereich leistet ein datum rechner gute Dienste, etwa bei Urlaubsreisen,
        Geburtstagen oder persönlichen Zielen. Du erhältst klare Kennzahlen ohne manuelles
        Nachschlagen im Kalender.
      </p>

      <h2 className="Datumsrechner-19">Geschwindigkeit, Klarheit und Barrierefreiheit</h2>
      <p className="Datumsrechner-20">
        Dieses Werkzeug ist auf schnelle Ladezeiten, klare Kontraste und eine übersichtliche
        Bedienung ausgelegt. Alle Felder sind eindeutig beschriftet und Hinweise erscheinen direkt
        unter den jeweiligen Eingaben.
      </p>
      <p className="Datumsrechner-20">
        Durch den Verzicht auf unnötigen Ballast bleibt die Oberfläche auf das Wesentliche
        konzentriert. So findest du schnell die gesuchte Datumsangabe auf Desktop- und
        Mobilgeräten.
      </p>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Diese Rechner und Werkzeuge könnten ebenfalls hilfreich sein:</p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/de/altersrechner">
                Altersrechner
              </a>
              <a href="/de/prozentrechner">
                Prozentrechner
              </a>
              <a href="/de/prozentwert-grundwert-prozentsatz">
                Prozentwert, Grundwert und Prozentsatz
              </a>
              <a href="/de/dreisatz-prozent">
                Dreisatz Prozent
              </a>
              <a href="/de/taschenrechner-prozentrechnung">
                Taschenrechner Prozentrechnung
              </a>
              <a href="/de/kirchensteuer-prozent">
                Kirchensteuer Prozent
              </a>
              <a href="/de/grad-prozent-umrechner">
                Grad-Prozent-Umrechner
              </a>
              <a href="/de/marktanteil-rechner">
                Marktanteil-Rechner
              </a>
              <a href="/de/bmi-rechner">
                BMI-Rechner
              </a>
              <a href="/de/bmi-rechner-frau">
                BMI-Rechner Frau
              </a>
              <a href="/de/bmi-rechner-mann">
                BMI-Rechner Mann
              </a>
              <a href="/de/bmi-rechner-kinder">
                BMI-Rechner Kinder
              </a>
              <a href="/de/bmi-rechner-jugendliche">
                BMI-Rechner Jugendliche
              </a>
              <a href="/de/bmi-tabelle">
                BMI-Tabelle
              </a>
              <a href="/de/bmi-formel">
                BMI-Formel
              </a>
              <a href="/de/idealgewicht-rechner">
                Idealgewicht-Rechner
              </a>
              <a href="/de/normalgewicht-rechner">
                Normalgewicht-Rechner
              </a>
              <a href="/de/uebergewicht-rechner">
                Übergewicht-Rechner
              </a>
            `),
          }}
        />
      </div>

      <section className="Datumsrechner-21" aria-label="Häufig gestellte Fragen">
        <h2 className="Datumsrechner-19">Häufig gestellte Fragen (FAQ)</h2>
        {deDatumsrechnerFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question}>
              <h3 className="Datumsrechner-22">
                <button
                  type="button"
                  className="Datumsrechner-23"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="Datumsrechner-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}