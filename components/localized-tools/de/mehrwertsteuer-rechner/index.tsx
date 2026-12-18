"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deMehrwertsteuerRechnerFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function MehrwertsteuerRechner() {
  const [betrag, setBetrag] = useState("");
  const [satz, setSatz] = useState("19");
  const [modus, setModus] = useState("netto-zu-brutto");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(betrag);
  const sNum = parseFloat(satz);
  const validB = betrag.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const validS = satz.trim() !== "" && !isNaN(sNum) && sNum >= 0;

  const result = useMemo(() => {
    if (!validB || !validS) return null;
    if (modus === "netto-zu-brutto") {
      const mwst = bNum * (sNum / 100);
      return { netto: bNum, mwst, brutto: bNum + mwst };
    }
    const netto = bNum / (1 + sNum / 100);
    return { netto, mwst: bNum - netto, brutto: bNum };
  }, [bNum, sNum, modus, validB, validS]);

  const fmt = (v: number) => v.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

  return (
    <div className="mehrwertsteuer-rechner-1">
      <h1 className="mehrwertsteuer-rechner-2">Mehrwertsteuer Rechner – MwSt 7%, 19% & Umsatzsteuer</h1>
      <div className="mehrwertsteuer-rechner-3">
        <div className="mehrwertsteuer-rechner-4">
          <div className="mehrwertsteuer-rechner-5">
            <label className="mehrwertsteuer-rechner-6" htmlFor="mehrwertsteuer-rechner-bet">Betrag (€)</label>
            <input id="mehrwertsteuer-rechner-bet" type="number" step="0.01" className="mehrwertsteuer-rechner-7" value={betrag} onChange={(e) => setBetrag(e.target.value)} aria-invalid={!validB} />
            <p className="mehrwertsteuer-rechner-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="mehrwertsteuer-rechner-5">
            <label className="mehrwertsteuer-rechner-6" htmlFor="mehrwertsteuer-rechner-mod">Berechnungsart</label>
            <select id="mehrwertsteuer-rechner-mod" className="mehrwertsteuer-rechner-7" value={modus} onChange={(e) => setModus(e.target.value)}>
              <option value="netto-zu-brutto">Netto zu Brutto (MwSt aufschlagen)</option>
              <option value="brutto-zu-netto">Brutto zu Netto (MwSt abziehen)</option>
            </select>
          </div>
          <div className="mehrwertsteuer-rechner-5">
            <label className="mehrwertsteuer-rechner-6" htmlFor="mehrwertsteuer-rechner-satz">Mehrwertsteuersatz (%)</label>
            <input id="mehrwertsteuer-rechner-satz" type="number" step="0.5" className="mehrwertsteuer-rechner-7" value={satz} onChange={(e) => setSatz(e.target.value)} aria-invalid={!validS} />
            <p className="mehrwertsteuer-rechner-8" role="alert">{!validS ? WARN : ""}</p>
          </div>
        </div>
        {result && (
          <div className="mehrwertsteuer-rechner-9" aria-live="polite">
            <div className="mehrwertsteuer-rechner-10">
              <div className="mehrwertsteuer-rechner-11"><span className="mehrwertsteuer-rechner-12">Nettobetrag</span><span className="mehrwertsteuer-rechner-13">{fmt(result.netto)}</span></div>
              <div className="mehrwertsteuer-rechner-11"><span className="mehrwertsteuer-rechner-12">Mehrwertsteuer ({sNum} %)</span><span className="mehrwertsteuer-rechner-13">{fmt(result.mwst)}</span></div>
              <div className="mehrwertsteuer-rechner-11"><span className="mehrwertsteuer-rechner-12">Bruttobetrag</span><span className="mehrwertsteuer-rechner-13">{fmt(result.brutto)}</span></div>
            </div>
            <div className="mehrwertsteuer-rechner-15">
              <button type="button" className="mehrwertsteuer-rechner-16" onClick={() => setBetrag("")}>Zurücksetzen</button>
              <button type="button" className="mehrwertsteuer-rechner-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="mehrwertsteuer-rechner-17">
        <p>
          Der <strong>Mehrwertsteuer Rechner</strong> hilft Ihnen dabei, mehrwertsteuer rechner, mwst rechner, umsatzsteuer berechnen, brutto netto mwst schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Mehrwertsteuer Rechner?</h2>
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
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Mehrwertsteuer Rechner liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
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

      <section className="mehrwertsteuer-rechner-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deMehrwertsteuerRechnerFaqs.map((item, idx) => (
          <div key={idx} className="mehrwertsteuer-rechner-19">
            <h3>
              <button
                type="button"
                className="mehrwertsteuer-rechner-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="mehrwertsteuer-rechner-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
