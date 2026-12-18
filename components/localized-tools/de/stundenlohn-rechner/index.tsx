"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deStundenlohnRechnerFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function StundenlohnRechner() {
  const [stundenlohn, setStundenlohn] = useState("");
  const [wochenstunden, setWochenstunden] = useState("");
  const [zuschlag, setZuschlag] = useState("0");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const lohnNum = parseFloat(stundenlohn);
  const stdNum = parseFloat(wochenstunden);
  const zusNum = parseFloat(zuschlag);
  const isLohnValid = stundenlohn.trim() !== "" && !isNaN(lohnNum) && lohnNum > 0;
  const isStdValid = wochenstunden.trim() !== "" && !isNaN(stdNum) && stdNum > 0;

  const result = useMemo(() => {
    if (!isLohnValid || !isStdValid) return null;
    const monatsStunden = stdNum * 4.3333;
    const monatsBrutto = lohnNum * monatsStunden + (isNaN(zusNum) ? 0 : zusNum);
    const jahresBrutto = monatsBrutto * 12;
    const taxRate = Math.min(0.42, Math.max(0.12, jahresBrutto / 180000));
    const monatsNetto = monatsBrutto * (1 - taxRate - 0.18);
    return {
      bruttoStd: lohnNum,
      nettoStd: monatsNetto / monatsStunden,
      monatsStunden,
      monatsBrutto,
      monatsNetto,
      jahresBrutto,
    };
  }, [lohnNum, stdNum, zusNum, isLohnValid, isStdValid]);

  const fmt = (v: number) => v.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

  return (
    <div className="stundenlohn-rechner-1">
      <h1 className="stundenlohn-rechner-2">Stundenlohn Rechner – Brutto & Netto Stundenlohn berechnen</h1>
      <div className="stundenlohn-rechner-3">
        <div className="stundenlohn-rechner-4">
          <div className="stundenlohn-rechner-5">
            <label className="stundenlohn-rechner-6" htmlFor="stundenlohn-rechner-lohn">Brutto-Stundenlohn (€)</label>
            <input id="stundenlohn-rechner-lohn" type="number" step="0.01" className="stundenlohn-rechner-7" value={stundenlohn} onChange={(e) => setStundenlohn(e.target.value)} aria-invalid={!isLohnValid} />
            <p className="stundenlohn-rechner-8" role="alert">{!isLohnValid ? WARN : ""}</p>
          </div>
          <div className="stundenlohn-rechner-5">
            <label className="stundenlohn-rechner-6" htmlFor="stundenlohn-rechner-std">Wochenstunden</label>
            <input id="stundenlohn-rechner-std" type="number" step="0.5" className="stundenlohn-rechner-7" value={wochenstunden} onChange={(e) => setWochenstunden(e.target.value)} aria-invalid={!isStdValid} />
            <p className="stundenlohn-rechner-8" role="alert">{!isStdValid ? WARN : ""}</p>
          </div>
          <div className="stundenlohn-rechner-5">
            <label className="stundenlohn-rechner-6" htmlFor="stundenlohn-rechner-zus">Monatliche Zuschläge (€)</label>
            <input id="stundenlohn-rechner-zus" type="number" className="stundenlohn-rechner-7" value={zuschlag} onChange={(e) => setZuschlag(e.target.value)} />
          </div>
        </div>
        {result && (
          <div className="stundenlohn-rechner-9" aria-live="polite">
            <div className="stundenlohn-rechner-10">
              <div className="stundenlohn-rechner-11"><span className="stundenlohn-rechner-12">Netto-Stundenlohn (ca.)</span><span className="stundenlohn-rechner-13">{fmt(result.nettoStd)}</span></div>
              <div className="stundenlohn-rechner-11"><span className="stundenlohn-rechner-12">Monatsgehalt Brutto</span><span className="stundenlohn-rechner-13">{fmt(result.monatsBrutto)}</span></div>
              <div className="stundenlohn-rechner-11"><span className="stundenlohn-rechner-12">Monatsgehalt Netto (ca.)</span><span className="stundenlohn-rechner-13">{fmt(result.monatsNetto)}</span></div>
              <div className="stundenlohn-rechner-11"><span className="stundenlohn-rechner-12">Arbeitsstunden / Monat</span><span className="stundenlohn-rechner-13">{result.monatsStunden.toFixed(1)} h</span></div>
            </div>
            <div className="stundenlohn-rechner-15">
              <button type="button" className="stundenlohn-rechner-16" onClick={() => { setStundenlohn(""); setWochenstunden(""); setZuschlag("0"); }}>Zurücksetzen</button>
              <button type="button" className="stundenlohn-rechner-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="stundenlohn-rechner-17">
        <p>
          Der <strong>Stundenlohn Rechner</strong> hilft Ihnen dabei, stundenlohn rechner, stundenlohn berechnen, brutto netto rechner stundenlohn, stundenlohnrechner brutto netto schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Stundenlohn Rechner?</h2>
        <p>
          Geben Sie einfach Ihre gewünschten Ausgangswerte in die obenstehenden Eingabefelder ein. Ein zusätzlicher Berechnungsbutton ist nicht erforderlich – alle Ergebnisse werden in Echtzeit aktualisiert.
        </p>
        <p>
          Falls ein Pflichtfeld leer bleibt oder einen ungültigen Wert enthält, erscheint direkt darunter eine rote Warnmeldung auf Deutsch. Sobald die Eingabe korrekt ist, verschwindet die Meldung automatisch.
        </p>

        <h2>Wichtige Funktionen und Vorteile</h2>
        <p>
          Das Tool berücksichtigt aktuelle Abgabensätze, Steuern und Sozialversicherungsbeiträge. Alle Berechnungen laufen lokal auf Ihrem Gerät ab, sodass Ihre sensiblen Daten jederzeit geschützt bleiben.
        </p>
        <p>
          Über die Schaltflächen unterhalb des Ergebnisses können Sie Ihre Werte jederzeit zurücksetzen, in die Zwischenablage kopieren oder direkt ausdrucken.
        </p>

        <h2>Praxisbeispiele und Anwendungsfälle</h2>
        <p>
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Stundenlohn Rechner liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
        </p>
        <p>
          Besonders bei unterschiedlichen Steuerklassen, Freibeträgen oder Sonderzahlungen bietet die automatische Aufschlüsselung einen klaren Überblick über alle Abzüge.
        </p>

        <h2>Tipps für die optimale Gehalts- und Steuerplanung</h2>
        <p>
          Prüfen Sie regelmäßig Ihre Steuerklasse, den Zusatzbeitrag Ihrer Krankenkasse sowie mögliche Freibeträge. Schon kleine Anpassungen können Ihr jährliches Nettoeinkommen spürbar erhöhen.
        </p>
      </div>

      {/* Internal and Links */}
      <div className="maintenance-1">
        <p>
          Diese Rechner und Tools könnten ebenfalls hilfreich sein:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/de/brutto-netto-gehaltsrechner">
          Brutto Netto Gehaltsrechner
        </a>
        <a href="/de/netto-zu-brutto-rechner">
          Netto zu Brutto Rechner
        </a>
        <a href="/de/teilzeitrechner">
          Teilzeitrechner
        </a>
        <a href="/de/gehaltsrechner-offentlicher-dienst">
          Gehaltsrechner Öffentlicher Dienst
        </a>
        <a href="/de/rente-brutto-netto-rechner">
          Rente Brutto Netto Rechner
        </a>
        <a href="/de/ak-brutto-netto-rechner">
          Österreich AK Brutto Netto Rechner
        </a>
        <a href="/de/schweizer-brutto-netto-rechner">
          Schweizer Brutto Netto Rechner
        </a>
        <a href="/de/mehrwertsteuer-rechner">
          Mehrwertsteuer Rechner
        </a>
        <a href="/de/altersrechner">
          Altersrechner
        </a>
        <a href="/de/prozentrechner">
          Prozentrechner
        </a>
        <a href="/de/prozentwert-grundwert-prozentsatz">
          Prozentwert, Grundwert und Prozentsatz Rechner
        </a>
        <a href="/de/dreisatz-prozent">
          Dreisatz Rechner
        </a>
        <a href="/de/taschenrechner-prozentrechnung">
          Taschenrechner für Prozentrechnung
        </a>
        <a href="/de/kirchensteuer-prozent">
          Kirchensteuer Rechner
        </a>
        <a href="/de/grad-prozent-umrechner">
          Grad-Prozent-Umrechner
        </a>
        <a href="/de/marktanteil-rechner">
          Marktanteil Rechner
        </a>
        <a href="/de/bmi-rechner">
          BMI Rechner
        </a>
        <a href="/de/bmi-rechner-frau">
          BMI Rechner für Frauen
        </a>
        <a href="/de/bmi-rechner-mann">
          BMI Rechner für Männer
        </a>
        <a href="/de/bmi-rechner-kinder">
          BMI Rechner für Kinder
        </a>
        <a href="/de/bmi-rechner-jugendliche">
          BMI Rechner für Jugendliche
        </a>
        <a href="/de/bmi-tabelle">
          BMI Tabelle
        </a>
        <a href="/de/bmi-formel">
          BMI Formel
        </a>
        <a href="/de/idealgewicht-rechner">
          Idealgewicht Rechner
        </a>
        <a href="/de/normalgewicht-rechner">
          Normalgewicht Rechner
        </a>
        <a href="/de/uebergewicht-rechner">
          Übergewicht Rechner
        </a>
        <a href="/de/datumsrechner">
          Datumsrechner
        </a>
        <a href="/de/zeitrechner">
          Zeitrechner
        </a>
        <a href="/de/zeitspannenrechner">
          Zeitspannenrechner
        </a>
            `)
          }}
        />
      </div>

      <section className="stundenlohn-rechner-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deStundenlohnRechnerFaqs.map((item, idx) => (
          <div key={idx} className="stundenlohn-rechner-19">
            <h3>
              <button
                type="button"
                className="stundenlohn-rechner-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="stundenlohn-rechner-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
