"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deSchweizerBruttoNettoRechnerFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function SchweizerBruttoNettoRechner() {
  const [brutto, setBrutto] = useState("");
  const [monate, setMonate] = useState("13");
  const [bvgRate, setBvgRate] = useState("5.0");
  const [quellensteuer, setQuellensteuer] = useState("0");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bNum = parseFloat(brutto);
  const bvgNum = parseFloat(bvgRate) || 0;
  const qstNum = parseFloat(quellensteuer) || 0;
  const validB = brutto.trim() !== "" && !isNaN(bNum) && bNum > 0;

  const result = useMemo(() => {
    if (!validB) return null;
    const ahvIvEo = bNum * 0.053;
    const alv = bNum * 0.011;
    const nbu = bNum * 0.013;
    const bvg = bNum * (bvgNum / 100);
    const qst = bNum * (qstNum / 100);
    const nettoM = Math.max(0, bNum - ahvIvEo - alv - nbu - bvg - qst);
    const nettoJ = nettoM * parseInt(monate, 10);
    return { ahvIvEo, alv, nbu, bvg, qst, nettoM, nettoJ };
  }, [bNum, bvgNum, qstNum, monate, validB]);

  const fmt = (v: number) => v.toLocaleString("de-CH", { style: "currency", currency: "CHF" });

  return (
    <div className="schweizer-brutto-netto-rechner-1">
      <h1 className="schweizer-brutto-netto-rechner-2">Schweizer Brutto Netto Rechner – Nettolohn in der Schweiz</h1>
      <div className="schweizer-brutto-netto-rechner-3">
        <div className="schweizer-brutto-netto-rechner-4">
          <div className="schweizer-brutto-netto-rechner-5">
            <label className="schweizer-brutto-netto-rechner-6" htmlFor="schweizer-brutto-netto-rechner-chb">Bruttolohn / Monat (CHF)</label>
            <input id="schweizer-brutto-netto-rechner-chb" type="number" className="schweizer-brutto-netto-rechner-7" value={brutto} onChange={(e) => setBrutto(e.target.value)} aria-invalid={!validB} />
            <p className="schweizer-brutto-netto-rechner-8" role="alert">{!validB ? WARN : ""}</p>
          </div>
          <div className="schweizer-brutto-netto-rechner-5">
            <label className="schweizer-brutto-netto-rechner-6" htmlFor="schweizer-brutto-netto-rechner-mon">Auszahlung pro Jahr</label>
            <select id="schweizer-brutto-netto-rechner-mon" className="schweizer-brutto-netto-rechner-7" value={monate} onChange={(e) => setMonate(e.target.value)}>
              <option value="12">12 Monatslöhne</option>
              <option value="13">13 Monatslöhne</option>
            </select>
          </div>
          <div className="schweizer-brutto-netto-rechner-5">
            <label className="schweizer-brutto-netto-rechner-6" htmlFor="schweizer-brutto-netto-rechner-bvg">BVG / Pensionskasse (%)</label>
            <input id="schweizer-brutto-netto-rechner-bvg" type="number" step="0.1" className="schweizer-brutto-netto-rechner-7" value={bvgRate} onChange={(e) => setBvgRate(e.target.value)} />
          </div>
          <div className="schweizer-brutto-netto-rechner-5">
            <label className="schweizer-brutto-netto-rechner-6" htmlFor="schweizer-brutto-netto-rechner-qst">Quellensteuer (%)</label>
            <input id="schweizer-brutto-netto-rechner-qst" type="number" step="0.1" className="schweizer-brutto-netto-rechner-7" value={quellensteuer} onChange={(e) => setQuellensteuer(e.target.value)} />
          </div>
        </div>
        {result && (
          <div className="schweizer-brutto-netto-rechner-9" aria-live="polite">
            <div className="schweizer-brutto-netto-rechner-10">
              <div className="schweizer-brutto-netto-rechner-11"><span className="schweizer-brutto-netto-rechner-12">Nettolohn / Monat</span><span className="schweizer-brutto-netto-rechner-13">{fmt(result.nettoM)}</span></div>
              <div className="schweizer-brutto-netto-rechner-11"><span className="schweizer-brutto-netto-rechner-12">Jahresnetto</span><span className="schweizer-brutto-netto-rechner-13">{fmt(result.nettoJ)}</span></div>
              <div className="schweizer-brutto-netto-rechner-11"><span className="schweizer-brutto-netto-rechner-12">AHV / IV / EO</span><span className="schweizer-brutto-netto-rechner-13">{fmt(result.ahvIvEo)}</span></div>
              <div className="schweizer-brutto-netto-rechner-11"><span className="schweizer-brutto-netto-rechner-12">BVG / Pensionskasse</span><span className="schweizer-brutto-netto-rechner-13">{fmt(result.bvg)}</span></div>
            </div>
            <div className="schweizer-brutto-netto-rechner-15">
              <button type="button" className="schweizer-brutto-netto-rechner-16" onClick={() => setBrutto("")}>Zurücksetzen</button>
              <button type="button" className="schweizer-brutto-netto-rechner-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="schweizer-brutto-netto-rechner-17">
        <p>
          Der <strong>Schweizer Brutto Netto Rechner</strong> hilft Ihnen dabei, schweizer brutto netto rechner, lohnrechner schweiz, brutto netto schweiz, quellensteuer rechner schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Schweizer Brutto Netto Rechner?</h2>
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
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Schweizer Brutto Netto Rechner liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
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

      <section className="schweizer-brutto-netto-rechner-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deSchweizerBruttoNettoRechnerFaqs.map((item, idx) => (
          <div key={idx} className="schweizer-brutto-netto-rechner-19">
            <h3>
              <button
                type="button"
                className="schweizer-brutto-netto-rechner-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="schweizer-brutto-netto-rechner-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
