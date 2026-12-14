"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deZeitrechnerFaqs } from "./faq";
import "./style.css";

type TimeMode = "fromTo" | "addSub";
type TimeOp = "add" | "sub";

function parseTimeToMinutes(value: string): number | null {
  if (!/^\d{2}:\d{2}$/.test(value)) return null;
  const [hh, mm] = value.split(":").map(Number);
  if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return null;
  return hh * 60 + mm;
}

function formatMinutesToHhMm(totalMinutes: number): string {
  const sign = totalMinutes < 0 ? "-" : "";
  const absMins = Math.abs(Math.round(totalMinutes));
  const hours = Math.floor(absMins / 60);
  const mins = absMins % 60;
  return `${sign}${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")} Std.`;
}

function formatDecimalHours(totalMinutes: number): string {
  const sign = totalMinutes < 0 ? "-" : "";
  const absHours = Math.abs(totalMinutes) / 60;
  return `${sign}${absHours.toFixed(2).replace(".", ",")} Std.`;
}

export default function Zeitrechner() {
  const [mode, setMode] = useState<TimeMode>("fromTo");
  const [operation, setOperation] = useState<TimeOp>("add");

  // Keine Standardwerte in den Eingabefeldern
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [pauseMinutes, setPauseMinutes] = useState<string>("");

  const [baseHours, setBaseHours] = useState<string>("");
  const [baseMinutes, setBaseMinutes] = useState<string>("");
  const [deltaHours, setDeltaHours] = useState<string>("");
  const [deltaMinutes, setDeltaMinutes] = useState<string>("");

  const [copied, setCopied] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const startWarning = useMemo(() => {
    if (mode !== "fromTo") return "";
    if (!startTime.trim()) return "Bitte gib eine Startzeit (Von) ein.";
    if (parseTimeToMinutes(startTime) === null) return "Bitte eine gültige Uhrzeit eingeben.";
    return "";
  }, [mode, startTime]);

  const endWarning = useMemo(() => {
    if (mode !== "fromTo") return "";
    if (!endTime.trim()) return "Bitte gib eine Endzeit (Bis) ein.";
    if (parseTimeToMinutes(endTime) === null) return "Bitte eine gültige Uhrzeit eingeben.";
    return "";
  }, [mode, endTime]);

  const pauseWarning = useMemo(() => {
    if (mode !== "fromTo") return "";
    if (!pauseMinutes.trim()) return "";
    const p = Number(pauseMinutes);
    if (!Number.isFinite(p) || p < 0) return "Bitte eine Pausenzeit ab 0 Minuten eingeben.";
    return "";
  }, [mode, pauseMinutes]);

  const addSubWarning = useMemo(() => {
    if (mode !== "addSub") return "";
    const hasBase = baseHours.trim() !== "" || baseMinutes.trim() !== "";
    const hasDelta = deltaHours.trim() !== "" || deltaMinutes.trim() !== "";
    if (!hasBase || !hasDelta) {
      return "Bitte Basiszeit und Zusatzzeit (Stunden oder Minuten) ausfüllen.";
    }
    const bh = baseHours.trim() ? Number(baseHours) : 0;
    const bm = baseMinutes.trim() ? Number(baseMinutes) : 0;
    const dh = deltaHours.trim() ? Number(deltaHours) : 0;
    const dm = deltaMinutes.trim() ? Number(deltaMinutes) : 0;
    if (
      [bh, bm, dh, dm].some((n) => !Number.isFinite(n) || n < 0) ||
      bm >= 60 ||
      dm >= 60
    ) {
      return "Bitte gültige Werte (Minuten unter 60, keine negativen Zahlen) eingeben.";
    }
    return "";
  }, [mode, baseHours, baseMinutes, deltaHours, deltaMinutes]);

  const resultData = useMemo(() => {
    if (mode === "fromTo") {
      if (startWarning || endWarning || pauseWarning) return null;
      const sMins = parseTimeToMinutes(startTime);
      const eMins = parseTimeToMinutes(endTime);
      if (sMins === null || eMins === null) return null;

      let diff = eMins - sMins;
      if (diff <= 0) {
        diff += 24 * 60;
      }
      const pause = pauseMinutes.trim() ? Number(pauseMinutes) : 0;
      const netMinutes = Math.max(0, diff - pause);

      return {
        title: "Berechnete Arbeitszeit",
        netHhMm: formatMinutesToHhMm(netMinutes),
        decimal: formatDecimalHours(netMinutes),
        totalMinutes: `${netMinutes} Min.`,
        copyText: `Zeit: ${formatMinutesToHhMm(netMinutes)} (${formatDecimalHours(netMinutes)})`,
      };
    } else {
      if (addSubWarning) return null;
      const bh = baseHours.trim() ? Number(baseHours) : 0;
      const bm = baseMinutes.trim() ? Number(baseMinutes) : 0;
      const dh = deltaHours.trim() ? Number(deltaHours) : 0;
      const dm = deltaMinutes.trim() ? Number(deltaMinutes) : 0;

      const baseTotal = bh * 60 + bm;
      const deltaTotal = dh * 60 + dm;
      const combined = operation === "add" ? baseTotal + deltaTotal : baseTotal - deltaTotal;

      return {
        title: "Berechnete Zeit",
        netHhMm: formatMinutesToHhMm(combined),
        decimal: formatDecimalHours(combined),
        totalMinutes: `${combined} Min.`,
        copyText: `Ergebnis: ${formatMinutesToHhMm(combined)} (${formatDecimalHours(combined)})`,
      };
    }
  }, [
    mode,
    operation,
    startTime,
    endTime,
    pauseMinutes,
    baseHours,
    baseMinutes,
    deltaHours,
    deltaMinutes,
    startWarning,
    endWarning,
    pauseWarning,
    addSubWarning,
  ]);

  const handleReset = () => {
    setStartTime("");
    setEndTime("");
    setPauseMinutes("");
    setBaseHours("");
    setBaseMinutes("");
    setDeltaHours("");
    setDeltaMinutes("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!resultData) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(resultData.copyText).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="Zeitrechner-1">
      <h1>Zeitrechner – Arbeitszeit von bis, Stunden und Pausen berechnen</h1>

      <div className="Zeitrechner-2" role="region" aria-label="Zeitrechner">
        <div className="Zeitrechner-3">
          <button
            type="button"
            className="Zeitrechner-4"
            aria-pressed={mode === "fromTo"}
            onClick={() => {
              setMode("fromTo");
              setCopied(false);
            }}
          >
            Von – Bis mit Pause
          </button>
          <button
            type="button"
            className="Zeitrechner-4"
            aria-pressed={mode === "addSub"}
            onClick={() => {
              setMode("addSub");
              setCopied(false);
            }}
          >
            Stunden &amp; Minuten (+ / -)
          </button>
          {mode === "addSub" && (
            <>
              <button
                type="button"
                className="Zeitrechner-4"
                aria-pressed={operation === "add"}
                onClick={() => setOperation("add")}
              >
                Addieren (+)
              </button>
              <button
                type="button"
                className="Zeitrechner-4"
                aria-pressed={operation === "sub"}
                onClick={() => setOperation("sub")}
              >
                Subtrahieren (-)
              </button>
            </>
          )}
        </div>

        {mode === "fromTo" ? (
          <div className="Zeitrechner-5">
            <div className="Zeitrechner-6">
              <label htmlFor="zr-start-time" className="Zeitrechner-7">
                Von (Startzeit)
              </label>
              <input
                id="zr-start-time"
                type="time"
                className="Zeitrechner-8"
                value={startTime}
                onChange={(e) => {
                  setStartTime(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Zeitrechner-9" role="alert">
                {startWarning}
              </span>
            </div>

            <div className="Zeitrechner-6">
              <label htmlFor="zr-end-time" className="Zeitrechner-7">
                Bis (Endzeit)
              </label>
              <input
                id="zr-end-time"
                type="time"
                className="Zeitrechner-8"
                value={endTime}
                onChange={(e) => {
                  setEndTime(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Zeitrechner-9" role="alert">
                {endWarning}
              </span>
            </div>

            <div className="Zeitrechner-6">
              <label htmlFor="zr-pause" className="Zeitrechner-7">
                Pause in Minuten (optional)
              </label>
              <input
                id="zr-pause"
                type="number"
                min={0}
                step={1}
                className="Zeitrechner-8"
                value={pauseMinutes}
                onChange={(e) => {
                  setPauseMinutes(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Zeitrechner-9" role="alert">
                {pauseWarning}
              </span>
            </div>
          </div>
        ) : (
          <div className="Zeitrechner-5">
            <div className="Zeitrechner-6">
              <label htmlFor="zr-base-h" className="Zeitrechner-7">
                Basis-Stunden
              </label>
              <input
                id="zr-base-h"
                type="number"
                min={0}
                step={1}
                className="Zeitrechner-8"
                value={baseHours}
                onChange={(e) => {
                  setBaseHours(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Zeitrechner-9" role="alert">
                {addSubWarning}
              </span>
            </div>

            <div className="Zeitrechner-6">
              <label htmlFor="zr-base-m" className="Zeitrechner-7">
                Basis-Minuten
              </label>
              <input
                id="zr-base-m"
                type="number"
                min={0}
                max={59}
                step={1}
                className="Zeitrechner-8"
                value={baseMinutes}
                onChange={(e) => {
                  setBaseMinutes(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Zeitrechner-9" />
            </div>

            <div className="Zeitrechner-6">
              <label htmlFor="zr-delta-h" className="Zeitrechner-7">
                Zusatz-/Abzug-Stunden
              </label>
              <input
                id="zr-delta-h"
                type="number"
                min={0}
                step={1}
                className="Zeitrechner-8"
                value={deltaHours}
                onChange={(e) => {
                  setDeltaHours(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Zeitrechner-9" />
            </div>

            <div className="Zeitrechner-6">
              <label htmlFor="zr-delta-m" className="Zeitrechner-7">
                Zusatz-/Abzug-Minuten
              </label>
              <input
                id="zr-delta-m"
                type="number"
                min={0}
                max={59}
                step={1}
                className="Zeitrechner-8"
                value={deltaMinutes}
                onChange={(e) => {
                  setDeltaMinutes(e.target.value);
                  setCopied(false);
                }}
              />
              <span className="Zeitrechner-9" />
            </div>
          </div>
        )}

        {resultData && (
          <div className="Zeitrechner-10" aria-live="polite">
            <h2 className="Zeitrechner-11">{resultData.title}</h2>
            <div className="Zeitrechner-12">
              <div className="Zeitrechner-13">
                <span className="Zeitrechner-14">Dauer (Std. : Min.)</span>
                <span className="Zeitrechner-15">{resultData.netHhMm}</span>
              </div>
              <div className="Zeitrechner-13">
                <span className="Zeitrechner-14">Dezimalstunden</span>
                <span className="Zeitrechner-15">{resultData.decimal}</span>
              </div>
              <div className="Zeitrechner-13">
                <span className="Zeitrechner-14">Gesamtminuten</span>
                <span className="Zeitrechner-15">{resultData.totalMinutes}</span>
              </div>
            </div>

            <div className="Zeitrechner-16">
              <button type="button" className="Zeitrechner-17" onClick={handleCopy}>
                {copied ? "Kopiert" : "Ergebnis kopieren"}
              </button>
              <button type="button" className="Zeitrechner-17" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="Zeitrechner-20">
        Dieser kostenlose <strong>zeitrechner</strong> und <strong>zeit rechner</strong> unterstützt
        dich dabei, Arbeitszeiten, Schichten und Zeitwerte schnell auszuwerten. Mit{" "}
        <strong>zeitrechner von bis</strong> berechnest du die Zeitspanne zwischen Start- und
        Endzeit und nutzt <strong>zeitrechner mit pausen</strong>, um Pausenminuten direkt
        abzuziehen.
      </p>
      <p className="Zeitrechner-20">
        Außerdem hilft dir <strong>zeitrechner stunden</strong> dabei, Stunden und Minuten zu
        addieren oder zu subtrahieren und gleichzeitig als Dezimalstunden darzustellen. Alle
        Ergebnisse erscheinen automatisch, sobald deine Eingaben vollständig vorliegen.
      </p>

      <div className="Zeitrechner-18">
        <svg
          width="100%"
          height="140"
          viewBox="0 0 600 140"
          role="img"
          aria-label="Ablauf der Zeitberechnung von Startzeit über Pause bis zur Nettozeit"
        >
          <rect x="10" y="20" width="170" height="100" fill="#ffffff" stroke="#000000" strokeWidth="3" />
          <rect x="10" y="20" width="170" height="24" fill="#000000" />
          <text x="95" y="36" fill="#ffce00" fontSize="13" fontWeight="bold" textAnchor="middle">
            Start &amp; Ende
          </text>
          <text x="95" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Von – Bis erfassen
          </text>

          <line x1="185" y1="70" x2="215" y2="70" stroke="#dd0000" strokeWidth="4" />

          <rect x="220" y="20" width="170" height="100" fill="#ffffff" stroke="#dd0000" strokeWidth="3" />
          <rect x="220" y="20" width="170" height="24" fill="#dd0000" />
          <text x="305" y="36" fill="#ffffff" fontSize="13" fontWeight="bold" textAnchor="middle">
            Pausenabzug
          </text>
          <text x="305" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Minuten abziehen
          </text>

          <line x1="395" y1="70" x2="425" y2="70" stroke="#000000" strokeWidth="4" />

          <rect x="430" y="20" width="160" height="100" fill="#ffffff" stroke="#000000" strokeWidth="3" />
          <rect x="430" y="20" width="160" height="24" fill="#ffce00" />
          <text x="510" y="36" fill="#000000" fontSize="13" fontWeight="bold" textAnchor="middle">
            Netto &amp; Dezimal
          </text>
          <text x="510" y="75" fill="#111111" fontSize="13" textAnchor="middle">
            Sofort angezeigt
          </text>
        </svg>
      </div>

      <h2 className="Zeitrechner-19">Arbeitszeit mit zeitrechner von bis und Pausen ermitteln</h2>
      <p className="Zeitrechner-20">
        Gib einfach die Startzeit und die Endzeit ein, um die Dauer eines Arbeitstages oder eines
        Termins zu bestimmen. Wenn du eine Pause in Minuten ergänzt, wird diese automatisch von der
        Gesamtzeit abgezogen.
      </p>
      <p className="Zeitrechner-20">
        Verläuft eine Schicht über Mitternacht hinweg, erkennt der Rechner den Übergang in den
        nächsten Tag. So erhältst du auch bei Spät- oder Nachtschichten verlässliche Werte.
      </p>

      <h2 className="Zeitrechner-19">Stunden, Minuten und Dezimalwerte im Überblick</h2>
      <p className="Zeitrechner-20">
        Neben der klassischen Darstellung in Stunden und Minuten zeigt das Tool den Wert auch als
        Dezimalstunde an. Das erleichtert die Weiterverarbeitung in Tabellenkalkulationen,
        Projektberichten und Stundennachweisen.
      </p>
      <p className="Zeitrechner-20">
        Mit der Addition und Subtraktion von Stunden und Minuten lassen sich Zeitkonten,
        Zusatzzeiten oder Abzüge schnell und fehlerfrei berechnen.
      </p>

      <h2 className="Zeitrechner-19">Einsatzbereiche im Büro, Projekt und Alltag</h2>
      <p className="Zeitrechner-20">
        Ob Zeiterfassung für Freelancer, Schichtplanung im Betrieb oder Prüfung von Terminfenstern:
        Ein präziser Zeitrechner spart Zeit und sorgt für Transparenz.
      </p>
      <p className="Zeitrechner-20">
        Durch die automatische Ausgabe ohne zusätzlichen Klick auf einen Berechnen-Button bleibt der
        Arbeitsfluss flüssig und direkt.
      </p>

      <h2 className="Zeitrechner-19">Schnelle Ladezeit und barrierefreie Struktur</h2>
      <p className="Zeitrechner-20">
        Die Benutzeroberfläche ist klar gegliedert, kontrastreich gestaltet und auf schnelle
        Reaktionszeiten optimiert. Fehlende oder unvollständige Eingaben werden direkt unter dem
        jeweiligen Feld angezeigt.
      </p>
      <p className="Zeitrechner-20">
        So lässt sich das Tool komfortabel mit Tastatur, Maus oder Touchscreen bedienen und erfüllt
        hohe Qualitätsansprüche für Nutzer und Suchmaschinen.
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

      <section className="Zeitrechner-21" aria-label="Häufig gestellte Fragen">
        <h2 className="Zeitrechner-19">Häufig gestellte Fragen (FAQ)</h2>
        {deZeitrechnerFaqs.map((item, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={item.question}>
              <h3 className="Zeitrechner-22">
                <button
                  type="button"
                  className="Zeitrechner-23"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  {item.question}
                </button>
              </h3>
              {isOpen && <div className="Zeitrechner-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}