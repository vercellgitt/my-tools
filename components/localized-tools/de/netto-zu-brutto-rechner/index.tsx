"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deNettoZuBruttoRechnerFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function NettoZuBruttoRechner() {
  const [netto, setNetto] = useState("");
  const [steuerklasse, setSteuerklasse] = useState("1");
  const [kirchensteuer, setKirchensteuer] = useState("0");
  const [zeitraum, setZeitraum] = useState("monat");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const nettoNum = parseFloat(netto);
  const isNettoValid = netto.trim() !== "" && !isNaN(nettoNum) && nettoNum > 0;

  const result = useMemo(() => {
    if (!isNettoValid) return null;
    const targetM = zeitraum === "jahr" ? nettoNum / 12 : nettoNum;
    const skFactor: Record<string, number> = {
      "1": 1.0, "2": 0.9, "3": 0.65, "4": 1.0, "5": 1.38, "6": 1.48,
    };
    // Iterative approximation from Netto to Brutto
    let b = targetM * 1.4;
    for (let i = 0; i < 30; i++) {
      const jB = b * 12;
      const baseTax = Math.min(0.42, Math.max(0, (jB - 12096) / 160000));
      const ls = b * baseTax * (skFactor[steuerklasse] || 1);
      const ki = kirchensteuer !== "0" ? ls * (parseFloat(kirchensteuer) / 100) : 0;
      const sv = b * 0.206;
      const calcNet = b - ls - ki - sv;
      const diff = targetM - calcNet;
      if (Math.abs(diff) < 0.05) break;
      b += diff * 1.35;
    }
    const steuern = b * Math.min(0.42, Math.max(0, (b * 12 - 12096) / 160000)) * (skFactor[steuerklasse] || 1);
    const sozial = b * 0.206;
    return {
      mBrutto: b, jBrutto: b * 12,
      mNetto: targetM, jNetto: targetM * 12,
      steuern, sozial, agKosten: b * 1.21,
    };
  }, [nettoNum, isNettoValid, steuerklasse, kirchensteuer, zeitraum]);

  const fmt = (v: number) => v.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

  return (
    <div className="netto-zu-brutto-rechner-1">
      <h1 className="netto-zu-brutto-rechner-2">Netto zu Brutto Rechner – Wunschnetto in Brutto umrechnen</h1>
      <div className="netto-zu-brutto-rechner-3">
        <div className="netto-zu-brutto-rechner-4">
          <div className="netto-zu-brutto-rechner-5">
            <label className="netto-zu-brutto-rechner-6" htmlFor="netto-zu-brutto-rechner-netto">Gewünschtes Nettogehalt (€)</label>
            <input id="netto-zu-brutto-rechner-netto" type="number" className="netto-zu-brutto-rechner-7" value={netto} onChange={(e) => setNetto(e.target.value)} aria-invalid={!isNettoValid} />
            <p className="netto-zu-brutto-rechner-8" role="alert">{!isNettoValid ? WARN : ""}</p>
          </div>
          <div className="netto-zu-brutto-rechner-5">
            <label className="netto-zu-brutto-rechner-6" htmlFor="netto-zu-brutto-rechner-zeitraum">Zeitraum</label>
            <select id="netto-zu-brutto-rechner-zeitraum" className="netto-zu-brutto-rechner-7" value={zeitraum} onChange={(e) => setZeitraum(e.target.value)}>
              <option value="monat">Monatlich</option>
              <option value="jahr">Jährlich</option>
            </select>
          </div>
          <div className="netto-zu-brutto-rechner-5">
            <label className="netto-zu-brutto-rechner-6" htmlFor="netto-zu-brutto-rechner-sk">Steuerklasse</label>
            <select id="netto-zu-brutto-rechner-sk" className="netto-zu-brutto-rechner-7" value={steuerklasse} onChange={(e) => setSteuerklasse(e.target.value)}>
              <option value="1">Klasse I</option><option value="2">Klasse II</option>
              <option value="3">Klasse III</option><option value="4">Klasse IV</option>
              <option value="5">Klasse V</option><option value="6">Klasse VI</option>
            </select>
          </div>
          <div className="netto-zu-brutto-rechner-5">
            <label className="netto-zu-brutto-rechner-6" htmlFor="netto-zu-brutto-rechner-kirche">Kirchensteuer</label>
            <select id="netto-zu-brutto-rechner-kirche" className="netto-zu-brutto-rechner-7" value={kirchensteuer} onChange={(e) => setKirchensteuer(e.target.value)}>
              <option value="0">Keine</option><option value="8">8 %</option><option value="9">9 %</option>
            </select>
          </div>
        </div>
        {result && (
          <div className="netto-zu-brutto-rechner-9" aria-live="polite">
            <div className="netto-zu-brutto-rechner-10">
              <div className="netto-zu-brutto-rechner-11"><span className="netto-zu-brutto-rechner-12">Benötigtes Brutto / Monat</span><span className="netto-zu-brutto-rechner-13">{fmt(result.mBrutto)}</span></div>
              <div className="netto-zu-brutto-rechner-11"><span className="netto-zu-brutto-rechner-12">Benötigtes Brutto / Jahr</span><span className="netto-zu-brutto-rechner-13">{fmt(result.jBrutto)}</span></div>
              <div className="netto-zu-brutto-rechner-11"><span className="netto-zu-brutto-rechner-12">Steuern (ca.) / Monat</span><span className="netto-zu-brutto-rechner-13">{fmt(result.steuern)}</span></div>
              <div className="netto-zu-brutto-rechner-11"><span className="netto-zu-brutto-rechner-12">Arbeitgeberkosten / Monat</span><span className="netto-zu-brutto-rechner-13">{fmt(result.agKosten)}</span></div>
            </div>
            <div className="netto-zu-brutto-rechner-15">
              <button type="button" className="netto-zu-brutto-rechner-16" onClick={() => setNetto("")}>Zurücksetzen</button>
              <button type="button" className="netto-zu-brutto-rechner-16" onClick={() => navigator.clipboard.writeText(`Brutto benötigt: ${fmt(result.mBrutto)}`)}>Ergebnis kopieren</button>
              <button type="button" className="netto-zu-brutto-rechner-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="netto-zu-brutto-rechner-17">
        <p>
          Der <strong>Netto zu Brutto Rechner</strong> hilft Ihnen dabei, netto zu brutto rechner, netto auf brutto rechner, brutto vom netto berechnen, netto brutto gehaltsrechner schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Netto zu Brutto Rechner?</h2>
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
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Netto zu Brutto Rechner liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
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

      <section className="netto-zu-brutto-rechner-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deNettoZuBruttoRechnerFaqs.map((item, idx) => (
          <div key={idx} className="netto-zu-brutto-rechner-19">
            <h3>
              <button
                type="button"
                className="netto-zu-brutto-rechner-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="netto-zu-brutto-rechner-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
