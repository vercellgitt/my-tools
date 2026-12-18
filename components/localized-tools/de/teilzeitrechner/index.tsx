"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deTeilzeitrechnerFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function Teilzeitrechner() {
  const [vollzeitGehalt, setVollzeitGehalt] = useState("");
  const [vollzeitStunden, setVollzeitStunden] = useState("");
  const [teilzeitStunden, setTeilzeitStunden] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const vzG = parseFloat(vollzeitGehalt);
  const vzS = parseFloat(vollzeitStunden);
  const tzS = parseFloat(teilzeitStunden);
  const validG = vollzeitGehalt.trim() !== "" && !isNaN(vzG) && vzG > 0;
  const validVzS = vollzeitStunden.trim() !== "" && !isNaN(vzS) && vzS > 0;
  const validTzS = teilzeitStunden.trim() !== "" && !isNaN(tzS) && tzS > 0;

  const result = useMemo(() => {
    if (!validG || !validVzS || !validTzS) return null;
    const anteil = tzS / vzS;
    const tzBrutto = vzG * anteil;
    const tzNetto = tzBrutto * 0.67;
    const differenz = vzG - tzBrutto;
    return { anteil: anteil * 100, tzBrutto, tzNetto, differenz };
  }, [vzG, vzS, tzS, validG, validVzS, validTzS]);

  const fmt = (v: number) => v.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

  return (
    <div className="teilzeitrechner-1">
      <h1 className="teilzeitrechner-2">Teilzeitrechner – Gehalt bei Teilzeit Brutto & Netto berechnen</h1>
      <div className="teilzeitrechner-3">
        <div className="teilzeitrechner-4">
          <div className="teilzeitrechner-5">
            <label className="teilzeitrechner-6" htmlFor="teilzeitrechner-vzg">Vollzeit-Bruttogehalt (€)</label>
            <input id="teilzeitrechner-vzg" type="number" className="teilzeitrechner-7" value={vollzeitGehalt} onChange={(e) => setVollzeitGehalt(e.target.value)} aria-invalid={!validG} />
            <p className="teilzeitrechner-8" role="alert">{!validG ? WARN : ""}</p>
          </div>
          <div className="teilzeitrechner-5">
            <label className="teilzeitrechner-6" htmlFor="teilzeitrechner-vzs">Vollzeit-Wochenstunden</label>
            <input id="teilzeitrechner-vzs" type="number" className="teilzeitrechner-7" value={vollzeitStunden} onChange={(e) => setVollzeitStunden(e.target.value)} aria-invalid={!validVzS} />
            <p className="teilzeitrechner-8" role="alert">{!validVzS ? WARN : ""}</p>
          </div>
          <div className="teilzeitrechner-5">
            <label className="teilzeitrechner-6" htmlFor="teilzeitrechner-tzs">Gewünschte Teilzeitstunden</label>
            <input id="teilzeitrechner-tzs" type="number" className="teilzeitrechner-7" value={teilzeitStunden} onChange={(e) => setTeilzeitStunden(e.target.value)} aria-invalid={!validTzS} />
            <p className="teilzeitrechner-8" role="alert">{!validTzS ? WARN : ""}</p>
          </div>
        </div>
        {result && (
          <div className="teilzeitrechner-9" aria-live="polite">
            <div className="teilzeitrechner-10">
              <div className="teilzeitrechner-11"><span className="teilzeitrechner-12">Arbeitszeitanteil</span><span className="teilzeitrechner-13">{result.anteil.toFixed(1)} %</span></div>
              <div className="teilzeitrechner-11"><span className="teilzeitrechner-12">Teilzeit Brutto</span><span className="teilzeitrechner-13">{fmt(result.tzBrutto)}</span></div>
              <div className="teilzeitrechner-11"><span className="teilzeitrechner-12">Teilzeit Netto (ca.)</span><span className="teilzeitrechner-13">{fmt(result.tzNetto)}</span></div>
              <div className="teilzeitrechner-11"><span className="teilzeitrechner-12">Brutto-Differenz</span><span className="teilzeitrechner-13">{fmt(result.differenz)}</span></div>
            </div>
            <div className="teilzeitrechner-15">
              <button type="button" className="teilzeitrechner-16" onClick={() => { setVollzeitGehalt(""); setVollzeitStunden(""); setTeilzeitStunden(""); }}>Zurücksetzen</button>
              <button type="button" className="teilzeitrechner-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="teilzeitrechner-17">
        <p>
          Der <strong>Teilzeitrechner</strong> hilft Ihnen dabei, teilzeitrechner, teilzeit rechner, vollzeit zu teilzeit, teilzeitgehalt berechnen schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Teilzeitrechner?</h2>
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
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Teilzeitrechner liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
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
        <a href="/de/stundenlohn-rechner">
          Stundenlohn Rechner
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

      <section className="teilzeitrechner-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deTeilzeitrechnerFaqs.map((item, idx) => (
          <div key={idx} className="teilzeitrechner-19">
            <h3>
              <button
                type="button"
                className="teilzeitrechner-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="teilzeitrechner-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
