"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deZeitspannenrechnerFaqs } from "./faq";
import "./style.css";

function parseDateTime(dateStr: string, timeStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  if (!/^\d{2}:\d{2}$/.test(timeStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = timeStr.split(":").map(Number);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
  const dt = new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export default function Zeitspannenrechner() {
  // Keine Standardwerte in den Eingabefeldern
  const [startDate, setStartDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");

  const [copied, setCopied] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const startWarning = useMemo(() => {
    if (!startDate.trim() || !startTime.trim()) {
      return "Bitte Startdatum und Startuhrzeit vollständig eingeben.";
    }
    if (!parseDateTime(startDate, startTime)) {
      return "Bitte ein gültiges Startdatum und eine gültige Startzeit eingeben.";
    }
    return "";
  }, [startDate, startTime]);

  const endWarning = useMemo(() => {
    if (!endDate.trim() || !endTime.trim()) {
      return "Bitte Enddatum und Enduhrzeit vollständig eingeben.";
    }
    const parsedEnd = parseDateTime(endDate, endTime);
    if (!parsedEnd) {
      return "Bitte ein gültiges Enddatum und eine gültige Endzeit eingeben.";
    }
    const parsedStart = parseDateTime(startDate, startTime);
    if (parsedStart && parsedEnd.getTime() < parsedStart.getTime()) {
      return "Das Ende darf nicht vor dem Startzeitpunkt liegen.";
    }
    return "";
  }, [endDate, endTime, startDate, startTime]);

  const spanResult = useMemo(() => {
    if (startWarning || endWarning) return null;
    const s = parseDateTime(startDate, startTime);
    const e = parseDateTime(endDate, endTime);
    if (!s || !e) return null;

    const diffMs = e.getTime() - s.getTime();
    if (diffMs < 0) return null;

    const totalMinutes = Math.floor(diffMs / 60000);
    const totalHours = (totalMinutes / 60).toFixed(2).replace(".", ",");
    const days = Math.floor(totalMinutes / (24 * 60));
    const remAfterDays = totalMinutes % (24 * 60);
    const hours = Math.floor(remAfterDays / 60);
    const minutes = remAfterDays % 60;

    const formattedSpan = `${days} T., ${hours} Std., ${minutes} Min.`;
    return {
      formattedSpan,
      totalHours: `${totalHours} Std.`,
      totalMinutes: `${totalMinutes} Min.`,
      copyText: `Zeitspanne: ${formattedSpan} (${totalHours} Std. / ${totalMinutes} Min.)`,
    };
  }, [startDate, startTime, endDate, endTime, startWarning, endWarning]);

  const handleReset = () => {
    setStartDate("");
    setStartTime("");
    setEndDate("");
    setEndTime("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!spanResult) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(spanResult.copyText).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="Zeitspannenrechner-1">
      <h1>Zeitspannenrechner – Dauer zwischen Datum und Uhrzeit berechnen</h1>

      <div className="Zeitspannenrechner-2" role="region" aria-label="Zeitspannenrechner">
        <div className="Zeitspannenrechner-3">
          <div className="Zeitspannenrechner-4">
            <label htmlFor="zsr-start-date" className="Zeitspannenrechner-5">
              Startdatum
            </label>
            <input
              id="zsr-start-date"
              type="date"
              className="Zeitspannenrechner-6"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setCopied(false);
              }}
            />
            <span className="Zeitspannenrechner-7" role="alert">
              {startWarning}
            </span>
          </div>

          <div className="Zeitspannenrechner-4">
            <label htmlFor="zsr-start-time" className="Zeitspannenrechner-5">
              Startuhrzeit
            </label>
            <input
              id="zsr-start-time"
              type="time"
              className="Zeitspannenrechner-6"
              value={startTime}
              onChange={(e) => {
                setStartTime(e.target.value);
                setCopied(false);
              }}
            />
            <span className="Zeitspannenrechner-7" />
          </div>

          <div className="Zeitspannenrechner-4">
            <label htmlFor="zsr-end-date" className="Zeitspannenrechner-5">
              Enddatum
            </label>
            <input
              id="zsr-end-date"
              type="date"
              className="Zeitspannenrechner-6"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setCopied(false);
              }}
            />
            <span className="Zeitspannenrechner-7" role="alert">
              {endWarning}
            </span>
          </div>

          <div className="Zeitspannenrechner-4">
            <label htmlFor="zsr-end-time" className="Zeitspannenrechner-5">
              Enduhrzeit
            </label>
            <input
              id="zsr-end-time"
              type="time"
              className="Zeitspannenrechner-6"
              value={endTime}
              onChange={(e) => {
                setEndTime(e.target.value);
                setCopied(false);
              }}
            />
            <span className="Zeitspannenrechner-7" />
          </div>
        </div>

        {spanResult && (
          <div className="Zeitspannenrechner-8" aria-live="polite">
            <h2 className="Zeitspannenrechner-9">Berechnete Zeitspanne</h2>
            <div className="Zeitspannenrechner-10">
              <div className="Zeitspannenrechner-11">
                <span className="Zeitspannenrechner-12">Exakte Dauer</span>
                <span className="Zeitspannenrechner-13">{spanResult.formattedSpan}</span>
              </div>
              <div className="Zeitspannenrechner-11">
                <span className="Zeitspannenrechner-12">Gesamtstunden</span>
                <span className="Zeitspannenrechner-13">{spanResult.totalHours}</span>
              </div>
              <div className="Zeitspannenrechner-11">
                <span className="Zeitspannenrechner-12">Gesamtminuten</span>
                <span className="Zeitspannenrechner-13">{spanResult.totalMinutes}</span>
              </div>
            </div>

            <div className="Zeitspannenrechner-14">
              <button type="button" className="Zeitspannenrechner-15" onClick={handleCopy}>
                {copied ? "Kopiert" : "Ergebnis kopieren"}
              </button>
              <button type="button" className="Zeitspannenrechner-15" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="Zeitspannenrechner-18">
        Mit diesem kostenlosen <strong>zeitspannenrechner</strong> und{" "}
        <strong>zeitspannen rechner</strong> berechnest du die exakte Dauer zwischen zwei
        Zeitpunkten aus Datum und Uhrzeit. Sobald Start und Ende vollständig eingegeben sind,
        erscheint das Ergebnis automatisch in Tagen, Stunden und Minuten.
      </p>
      <p className="Zeitspannenrechner-18">
        Zusätzlich zeigt der <strong>zeitspannenrechner</strong> die gesamte Dauer in Stunden und
        Minuten an, damit du Zeitabschnitte für Projekte, Veranstaltungen, Reisen oder
        Betriebsabläufe sofort weiterverwenden kannst.
      </p>

      <div className="Zeitspannenrechner-16">
        <svg
          width="100%"
          height="140"
          viewBox="0 0 600 140"
          role="img"
          aria-label="Darstellung der Zeitspanne von Startzeitpunkt über Endzeitpunkt zur Gesamtdauer"
        >
          <rect x="10" y="20" width="170" height="100" fill="#ffffff" stroke="#000000" strokeWidth="3" />
          <rect x="10" y="20" width="170" height="24" fill="#000000" />
          <text x="95" y="36" fill="#ffce00" fontSize="13" fontWeight="bold" textAnchor="middle">
            Startzeitpunkt
          </text>
          <text x="95" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Datum &amp; Uhrzeit
          </text>

          <line x1="185" y1="70" x2="215" y2="70" stroke="#dd0000" strokeWidth="4" />

          <rect x="220" y="20" width="170" height="100" fill="#ffffff" stroke="#dd0000" strokeWidth="3" />
          <rect x="220" y="20" width="170" height="24" fill="#dd0000" />
          <text x="305" y="36" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">
            Endzeitpunkt
          </text>
          <text x="305" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Datum &amp; Uhrzeit
          </text>

          <line x1="395" y1="70" x2="425" y2="70" stroke="#000000" strokeWidth="4" />

          <rect x="430" y="20" width="160" height="100" fill="#ffffff" stroke="#000000" strokeWidth="3" />
          <rect x="430" y="20" width="160" height="24" fill="#ffce00" />
          <text x="510" y="36" fill="#000000" fontSize="13" fontWeight="bold" textAnchor="middle">
            Zeitspanne
          </text>
          <text x="510" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Tage, Std., Min.
          </text>
        </svg>
      </div>

      <h2 className="Zeitspannenrechner-17">So berechnest du eine Zeitspanne präzise</h2>
      <p className="Zeitspannenrechner-18">
        Trage Startdatum und Startuhrzeit sowie Enddatum und Enduhrzeit in die vorgesehenen Felder
        ein. Sobald beide Zeitpunkte gültig sind, berechnet der Rechner die Spanne automatisch ohne
        weiteren Klick.
      </p>
      <p className="Zeitspannenrechner-18">
        Liegt das Ende vor dem Beginn, weist ein Hinweis direkt unter dem Feld auf den
        Zeitkonflikt hin, damit du die Eingabe sofort korrigieren kannst.
      </p>

      <h2 className="Zeitspannenrechner-17">Tage, Stunden und Minuten im direkten Vergleich</h2>
      <p className="Zeitspannenrechner-18">
        Der zeitspannen rechner gliedert das Ergebnis in Tage, Stunden und Minuten und ergänzt
        zusätzlich die Umrechnung in Gesamtstunden und Gesamtminuten.
      </p>
      <p className="Zeitspannenrechner-18">
        Dadurch eignet sich die Anzeige sowohl für grobe Zeitabschnitte als auch für exakte
        Minuten- und Stundenwerte.
      </p>

      <h2 className="Zeitspannenrechner-17">Anwendungsfälle im Alltag, Beruf und Projekt</h2>
      <p className="Zeitspannenrechner-18">
        Nutze das Tool für Projektlaufzeiten, Reisedauer, Veranstaltungszeiten oder technische
        Tests. Überall dort, wo Anfang und Ende genau feststehen, liefert die Berechnung sofort
        Klarheit.
      </p>
      <p className="Zeitspannenrechner-18">
        Da keine Standardwerte vorgegeben sind, startest du jede Auswertung mit sauberen, leeren
        Eingabefeldern.
      </p>

      <h2 className="Zeitspannenrechner-17">Geschwindigkeit, Klarheit und Barrierefreiheit</h2>
      <p className="Zeitspannenrechner-18">
        Ein klarer Aufbau, kontrastreiche Farben und saubere Labels sorgen für eine schnelle
        Orientierung und hohe Barrierefreiheit. Die lokale Verarbeitung im Browser gewährleistet
        kurze Ladezeiten.
      </p>
      <p className="Zeitspannenrechner-18">
        So bleibt das Werkzeug übersichtlich, zuverlässig und angenehm in der täglichen Nutzung.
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

      <section className="Zeitspannenrechner-19" aria-label="Häufig gestellte Fragen">
        <h2 className="Zeitspannenrechner-17">Häufig gestellte Fragen (FAQ)</h2>
        {deZeitspannenrechnerFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question}>
              <h3 className="Zeitspannenrechner-20">
                <button
                  type="button"
                  className="Zeitspannenrechner-21"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="Zeitspannenrechner-22">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}