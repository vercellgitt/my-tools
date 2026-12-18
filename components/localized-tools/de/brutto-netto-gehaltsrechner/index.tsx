"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBruttoNettoGehaltsrechnerFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function BruttoNettoGehaltsrechner() {
  const [brutto, setBrutto] = useState("");
  const [jahr, setJahr] = useState("2026");
  const [steuerklasse, setSteuerklasse] = useState("1");
  const [zeitraum, setZeitraum] = useState("monat");
  const [kirchensteuer, setKirchensteuer] = useState("0");
  const [zusatzbeitrag, setZusatzbeitrag] = useState("1.7");
  const [kinderlos, setKinderlos] = useState("ja");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const bruttoNum = parseFloat(brutto);
  const zusatzNum = parseFloat(zusatzbeitrag);
  const isBruttoValid = brutto.trim() !== "" && !isNaN(bruttoNum) && bruttoNum > 0;
  const isZusatzValid = zusatzbeitrag.trim() !== "" && !isNaN(zusatzNum) && zusatzNum >= 0;

  const result = useMemo(() => {
    if (!isBruttoValid || !isZusatzValid) return null;
    const mBrutto = zeitraum === "jahr" ? bruttoNum / 12 : bruttoNum;
    const jBrutto = mBrutto * 12;

    const skFactor: Record<string, number> = {
      "1": 1.0, "2": 0.9, "3": 0.65, "4": 1.0, "5": 1.38, "6": 1.48,
    };
    const baseTaxRate = Math.min(0.42, Math.max(0, (jBrutto - 12096) / 160000));
    const lohnsteuerM = mBrutto * baseTaxRate * (skFactor[steuerklasse] || 1);
    const soliM = lohnsteuerM > 1510 ? lohnsteuerM * 0.055 : 0;
    const kircheM = kirchensteuer !== "0" ? lohnsteuerM * (parseFloat(kirchensteuer) / 100) : 0;

    const kvM = mBrutto * ((14.6 + zusatzNum) / 2 / 100);
    const pvRate = kinderlos === "ja" ? 2.4 : 1.8;
    const pvM = mBrutto * (pvRate / 100);
    const rvM = mBrutto * 0.093;
    const avM = mBrutto * 0.013;

    const steuernM = lohnsteuerM + soliM + kircheM;
    const sozialM = kvM + pvM + rvM + avM;
    const nettoM = Math.max(0, mBrutto - steuernM - sozialM);

    return {
      mBrutto, jBrutto,
      lohnsteuerM, soliM, kircheM, steuernM,
      kvM, pvM, rvM, avM, sozialM,
      nettoM, nettoJ: nettoM * 12,
      agAnteilM: kvM + rvM + avM + mBrutto * 0.018,
    };
  }, [bruttoNum, zusatzNum, isBruttoValid, isZusatzValid, zeitraum, steuerklasse, kirchensteuer, kinderlos]);

  const fmt = (v: number) => v.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

  const handleReset = () => {
    setBrutto("");
    setSteuerklasse("1");
    setZeitraum("monat");
    setKirchensteuer("0");
    setZusatzbeitrag("1.7");
    setKinderlos("ja");
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(`Brutto: ${fmt(result.mBrutto)} | Netto (Monat): ${fmt(result.nettoM)} | Netto (Jahr): ${fmt(result.nettoJ)}`);
  };

  return (
    <div className="brutto-netto-gehaltsrechner-1">
      <h1 className="brutto-netto-gehaltsrechner-2">Brutto Netto Gehaltsrechner – Nettogehalt sofort berechnen</h1>
      <div className="brutto-netto-gehaltsrechner-3">
        <div className="brutto-netto-gehaltsrechner-4">
          <div className="brutto-netto-gehaltsrechner-5">
            <label className="brutto-netto-gehaltsrechner-6" htmlFor="brutto-netto-gehaltsrechner-brutto">Bruttogehalt (€)</label>
            <input
              id="brutto-netto-gehaltsrechner-brutto"
              type="number"
              className="brutto-netto-gehaltsrechner-7"
              value={brutto}
              onChange={(e) => setBrutto(e.target.value)}
              aria-invalid={!isBruttoValid}
            />
            <p className="brutto-netto-gehaltsrechner-8" role="alert">{!isBruttoValid ? WARN : ""}</p>
          </div>

          <div className="brutto-netto-gehaltsrechner-5">
            <label className="brutto-netto-gehaltsrechner-6" htmlFor="brutto-netto-gehaltsrechner-zeitraum">Abrechnungszeitraum</label>
            <select id="brutto-netto-gehaltsrechner-zeitraum" className="brutto-netto-gehaltsrechner-7" value={zeitraum} onChange={(e) => setZeitraum(e.target.value)}>
              <option value="monat">Monatlich</option>
              <option value="jahr">Jährlich</option>
            </select>
          </div>

          <div className="brutto-netto-gehaltsrechner-5">
            <label className="brutto-netto-gehaltsrechner-6" htmlFor="brutto-netto-gehaltsrechner-jahr">Steuerjahr</label>
            <select id="brutto-netto-gehaltsrechner-jahr" className="brutto-netto-gehaltsrechner-7" value={jahr} onChange={(e) => setJahr(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
            </select>
          </div>

          <div className="brutto-netto-gehaltsrechner-5">
            <label className="brutto-netto-gehaltsrechner-6" htmlFor="brutto-netto-gehaltsrechner-sk">Steuerklasse</label>
            <select id="brutto-netto-gehaltsrechner-sk" className="brutto-netto-gehaltsrechner-7" value={steuerklasse} onChange={(e) => setSteuerklasse(e.target.value)}>
              <option value="1">Klasse I</option>
              <option value="2">Klasse II</option>
              <option value="3">Klasse III</option>
              <option value="4">Klasse IV</option>
              <option value="5">Klasse V</option>
              <option value="6">Klasse VI</option>
            </select>
          </div>

          <div className="brutto-netto-gehaltsrechner-5">
            <label className="brutto-netto-gehaltsrechner-6" htmlFor="brutto-netto-gehaltsrechner-kirche">Kirchensteuer</label>
            <select id="brutto-netto-gehaltsrechner-kirche" className="brutto-netto-gehaltsrechner-7" value={kirchensteuer} onChange={(e) => setKirchensteuer(e.target.value)}>
              <option value="0">Keine</option>
              <option value="8">8 % (BY / BW)</option>
              <option value="9">9 % (übrige Bundesländer)</option>
            </select>
          </div>

          <div className="brutto-netto-gehaltsrechner-5">
            <label className="brutto-netto-gehaltsrechner-6" htmlFor="brutto-netto-gehaltsrechner-zusatz">KV-Zusatzbeitrag (%)</label>
            <input
              id="brutto-netto-gehaltsrechner-zusatz"
              type="number"
              step="0.1"
              className="brutto-netto-gehaltsrechner-7"
              value={zusatzbeitrag}
              onChange={(e) => setZusatzbeitrag(e.target.value)}
              aria-invalid={!isZusatzValid}
            />
            <p className="brutto-netto-gehaltsrechner-8" role="alert">{!isZusatzValid ? WARN : ""}</p>
          </div>

          <div className="brutto-netto-gehaltsrechner-5">
            <label className="brutto-netto-gehaltsrechner-6" htmlFor="brutto-netto-gehaltsrechner-kinder">Kinderlos (ab 23 J.)</label>
            <select id="brutto-netto-gehaltsrechner-kinder" className="brutto-netto-gehaltsrechner-7" value={kinderlos} onChange={(e) => setKinderlos(e.target.value)}>
              <option value="ja">Ja (Kinderlosenzuschlag)</option>
              <option value="nein">Nein (mit Kindern)</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="brutto-netto-gehaltsrechner-9" aria-live="polite">
            <div className="brutto-netto-gehaltsrechner-10">
              <div className="brutto-netto-gehaltsrechner-11">
                <span className="brutto-netto-gehaltsrechner-12">Nettogehalt / Monat</span>
                <span className="brutto-netto-gehaltsrechner-13">{fmt(result.nettoM)}</span>
              </div>
              <div className="brutto-netto-gehaltsrechner-11">
                <span className="brutto-netto-gehaltsrechner-12">Nettogehalt / Jahr</span>
                <span className="brutto-netto-gehaltsrechner-13">{fmt(result.nettoJ)}</span>
              </div>
              <div className="brutto-netto-gehaltsrechner-11">
                <span className="brutto-netto-gehaltsrechner-12">Steuern / Monat</span>
                <span className="brutto-netto-gehaltsrechner-13">{fmt(result.steuernM)}</span>
              </div>
              <div className="brutto-netto-gehaltsrechner-11">
                <span className="brutto-netto-gehaltsrechner-12">Sozialabgaben / Monat</span>
                <span className="brutto-netto-gehaltsrechner-13">{fmt(result.sozialM)}</span>
              </div>
            </div>
            <table className="brutto-netto-gehaltsrechner-14">
              <thead>
                <tr><th>Position</th><th>Monatlich</th><th>Jährlich</th></tr>
              </thead>
              <tbody>
                <tr><td>Bruttogehalt</td><td>{fmt(result.mBrutto)}</td><td>{fmt(result.jBrutto)}</td></tr>
                <tr><td>Lohnsteuer</td><td>{fmt(result.lohnsteuerM)}</td><td>{fmt(result.lohnsteuerM * 12)}</td></tr>
                <tr><td>Solidaritätszuschlag</td><td>{fmt(result.soliM)}</td><td>{fmt(result.soliM * 12)}</td></tr>
                <tr><td>Kirchensteuer</td><td>{fmt(result.kircheM)}</td><td>{fmt(result.kircheM * 12)}</td></tr>
                <tr><td>Krankenversicherung</td><td>{fmt(result.kvM)}</td><td>{fmt(result.kvM * 12)}</td></tr>
                <tr><td>Pflegeversicherung</td><td>{fmt(result.pvM)}</td><td>{fmt(result.pvM * 12)}</td></tr>
                <tr><td>Rentenversicherung</td><td>{fmt(result.rvM)}</td><td>{fmt(result.rvM * 12)}</td></tr>
                <tr><td>Arbeitslosenversicherung</td><td>{fmt(result.avM)}</td><td>{fmt(result.avM * 12)}</td></tr>
                <tr><td>Arbeitgeberanteil (ca.)</td><td>{fmt(result.agAnteilM)}</td><td>{fmt(result.agAnteilM * 12)}</td></tr>
              </tbody>
            </table>
            <div className="brutto-netto-gehaltsrechner-15">
              <button type="button" className="brutto-netto-gehaltsrechner-16" onClick={handleReset}>Zurücksetzen</button>
              <button type="button" className="brutto-netto-gehaltsrechner-16" onClick={handleCopy}>Ergebnis kopieren</button>
              <button type="button" className="brutto-netto-gehaltsrechner-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="brutto-netto-gehaltsrechner-17">
        <p>
          Der <strong>Brutto Netto Gehaltsrechner</strong> hilft Ihnen dabei, brutto netto rechner, netto brutto rechner, gehaltsrechner, lohnrechner, brutto zu netto rechner, nettolohnrechner schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Brutto Netto Gehaltsrechner?</h2>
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
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Brutto Netto Gehaltsrechner liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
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

      <section className="brutto-netto-gehaltsrechner-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deBruttoNettoGehaltsrechnerFaqs.map((item, idx) => (
          <div key={idx} className="brutto-netto-gehaltsrechner-19">
            <h3>
              <button
                type="button"
                className="brutto-netto-gehaltsrechner-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="brutto-netto-gehaltsrechner-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
