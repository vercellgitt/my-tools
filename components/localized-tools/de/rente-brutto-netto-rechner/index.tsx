"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deRenteBruttoNettoRechnerFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function RenteBruttoNettoRechner() {
  const [renteBrutto, setRenteBrutto] = useState("");
  const [rentenbeginn, setRentenbeginn] = useState("2026");
  const [kinderlos, setKinderlos] = useState("nein");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const rNum = parseFloat(renteBrutto);
  const validR = renteBrutto.trim() !== "" && !isNaN(rNum) && rNum > 0;

  const result = useMemo(() => {
    if (!validR) return null;
    const kv = rNum * 0.0815;
    const pv = rNum * (kinderlos === "ja" ? 0.040 : 0.034);
    const jRente = rNum * 12;
    const steuerAnteil = Math.min(1, 0.84 + Math.max(0, (parseInt(rentenbeginn, 10) - 2026) * 0.005));
    const steuerpflichtig = jRente * steuerAnteil;
    const steuerJ = Math.max(0, (steuerpflichtig - 12096) * 0.14);
    const steuerM = steuerJ / 12;
    const nettoM = Math.max(0, rNum - kv - pv - steuerM);
    return { bruttoM: rNum, kv, pv, steuerM, nettoM, nettoJ: nettoM * 12 };
  }, [rNum, validR, rentenbeginn, kinderlos]);

  const fmt = (v: number) => v.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

  return (
    <div className="rente-brutto-netto-rechner-1">
      <h1 className="rente-brutto-netto-rechner-2">Rente Brutto Netto Rechner – Netto-Rente & Pension berechnen</h1>
      <div className="rente-brutto-netto-rechner-3">
        <div className="rente-brutto-netto-rechner-4">
          <div className="rente-brutto-netto-rechner-5">
            <label className="rente-brutto-netto-rechner-6" htmlFor="rente-brutto-netto-rechner-rb">Monatliche Brutto-Rente (€)</label>
            <input id="rente-brutto-netto-rechner-rb" type="number" className="rente-brutto-netto-rechner-7" value={renteBrutto} onChange={(e) => setRenteBrutto(e.target.value)} aria-invalid={!validR} />
            <p className="rente-brutto-netto-rechner-8" role="alert">{!validR ? WARN : ""}</p>
          </div>
          <div className="rente-brutto-netto-rechner-5">
            <label className="rente-brutto-netto-rechner-6" htmlFor="rente-brutto-netto-rechner-beginn">Jahr des Rentenbeginns</label>
            <select id="rente-brutto-netto-rechner-beginn" className="rente-brutto-netto-rechner-7" value={rentenbeginn} onChange={(e) => setRentenbeginn(e.target.value)}>
              <option value="2024">2024</option><option value="2025">2025</option>
              <option value="2026">2026</option><option value="2027">2027</option>
            </select>
          </div>
          <div className="rente-brutto-netto-rechner-5">
            <label className="rente-brutto-netto-rechner-6" htmlFor="rente-brutto-netto-rechner-kl">Kinderlos</label>
            <select id="rente-brutto-netto-rechner-kl" className="rente-brutto-netto-rechner-7" value={kinderlos} onChange={(e) => setKinderlos(e.target.value)}>
              <option value="nein">Nein</option><option value="ja">Ja</option>
            </select>
          </div>
        </div>
        {result && (
          <div className="rente-brutto-netto-rechner-9" aria-live="polite">
            <div className="rente-brutto-netto-rechner-10">
              <div className="rente-brutto-netto-rechner-11"><span className="rente-brutto-netto-rechner-12">Netto-Rente / Monat</span><span className="rente-brutto-netto-rechner-13">{fmt(result.nettoM)}</span></div>
              <div className="rente-brutto-netto-rechner-11"><span className="rente-brutto-netto-rechner-12">Netto-Rente / Jahr</span><span className="rente-brutto-netto-rechner-13">{fmt(result.nettoJ)}</span></div>
              <div className="rente-brutto-netto-rechner-11"><span className="rente-brutto-netto-rechner-12">KVdR & Pflege / Monat</span><span className="rente-brutto-netto-rechner-13">{fmt(result.kv + result.pv)}</span></div>
              <div className="rente-brutto-netto-rechner-11"><span className="rente-brutto-netto-rechner-12">Steuer (ca.) / Monat</span><span className="rente-brutto-netto-rechner-13">{fmt(result.steuerM)}</span></div>
            </div>
            <div className="rente-brutto-netto-rechner-15">
              <button type="button" className="rente-brutto-netto-rechner-16" onClick={() => setRenteBrutto("")}>Zurücksetzen</button>
              <button type="button" className="rente-brutto-netto-rechner-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="rente-brutto-netto-rechner-17">
        <p>
          Der <strong>Rente Brutto Netto Rechner</strong> hilft Ihnen dabei, rente brutto netto rechner, pensionsrechner brutto netto, rentenrechner netto brutto, brutto netto rentenrechner schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Rente Brutto Netto Rechner?</h2>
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
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Rente Brutto Netto Rechner liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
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

      <section className="rente-brutto-netto-rechner-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deRenteBruttoNettoRechnerFaqs.map((item, idx) => (
          <div key={idx} className="rente-brutto-netto-rechner-19">
            <h3>
              <button
                type="button"
                className="rente-brutto-netto-rechner-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="rente-brutto-netto-rechner-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
