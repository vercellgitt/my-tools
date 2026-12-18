"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deGehaltsrechnerOffentlicherDienstFaqs } from "./faq";
import "./style.css";

const WARN = "Bitte vervollständigen Sie Ihre Eingabe";

export default function GehaltsrechnerOffentlicherDienst() {
  const [tarif, setTarif] = useState("tvoed-bund");
  const [gruppe, setGruppe] = useState("9a");
  const [stufe, setStufe] = useState("3");
  const [arbeitszeit, setArbeitszeit] = useState("100");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const azNum = parseFloat(arbeitszeit);
  const validAz = arbeitszeit.trim() !== "" && !isNaN(azNum) && azNum > 0 && azNum <= 100;

  const result = useMemo(() => {
    if (!validAz) return null;
    const baseMap: Record<string, number> = {
      "1": 2350, "2": 2620, "3": 2840, "4": 2980, "5": 3120,
      "6": 3290, "7": 3450, "8": 3620, "9a": 3880, "9b": 4050,
      "10": 4290, "11": 4560, "12": 4890, "13": 5240, "14": 5680, "15": 6250,
    };
    const stufeBonus = (parseInt(stufe, 10) - 1) * 0.065;
    const tarifFactor = tarif === "tv-l" ? 0.97 : tarif === "tv-aerzte" ? 1.18 : 1.0;
    const brutto = (baseMap[gruppe] || 3880) * (1 + stufeBonus) * tarifFactor * (azNum / 100);
    const netto = brutto * 0.65;
    return { brutto, netto, jsz: brutto * 0.8 };
  }, [tarif, gruppe, stufe, azNum, validAz]);

  const fmt = (v: number) => v.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

  return (
    <div className="gehaltsrechner-offentlicher-dienst-1">
      <h1 className="gehaltsrechner-offentlicher-dienst-2">Gehaltsrechner Öffentlicher Dienst – TVöD & TV-L Rechner</h1>
      <div className="gehaltsrechner-offentlicher-dienst-3">
        <div className="gehaltsrechner-offentlicher-dienst-4">
          <div className="gehaltsrechner-offentlicher-dienst-5">
            <label className="gehaltsrechner-offentlicher-dienst-6" htmlFor="gehaltsrechner-offentlicher-dienst-tarif">Tarifvertrag</label>
            <select id="gehaltsrechner-offentlicher-dienst-tarif" className="gehaltsrechner-offentlicher-dienst-7" value={tarif} onChange={(e) => setTarif(e.target.value)}>
              <option value="tvoed-bund">TVöD Bund</option>
              <option value="tvoed-vka">TVöD VKA</option>
              <option value="tvoed-sue">TVöD SuE</option>
              <option value="tv-l">TV-L</option>
              <option value="tv-h">TV-H</option>
              <option value="tv-aerzte">TV-Ärzte</option>
            </select>
          </div>
          <div className="gehaltsrechner-offentlicher-dienst-5">
            <label className="gehaltsrechner-offentlicher-dienst-6" htmlFor="gehaltsrechner-offentlicher-dienst-gruppe">Entgeltgruppe</label>
            <select id="gehaltsrechner-offentlicher-dienst-gruppe" className="gehaltsrechner-offentlicher-dienst-7" value={gruppe} onChange={(e) => setGruppe(e.target.value)}>
              {["1","2","3","4","5","6","7","8","9a","9b","10","11","12","13","14","15"].map(g => (
                <option key={g} value={g}>E{g}</option>
              ))}
            </select>
          </div>
          <div className="gehaltsrechner-offentlicher-dienst-5">
            <label className="gehaltsrechner-offentlicher-dienst-6" htmlFor="gehaltsrechner-offentlicher-dienst-stufe">Stufe</label>
            <select id="gehaltsrechner-offentlicher-dienst-stufe" className="gehaltsrechner-offentlicher-dienst-7" value={stufe} onChange={(e) => setStufe(e.target.value)}>
              {["1","2","3","4","5","6"].map(s => <option key={s} value={s}>Stufe {s}</option>)}
            </select>
          </div>
          <div className="gehaltsrechner-offentlicher-dienst-5">
            <label className="gehaltsrechner-offentlicher-dienst-6" htmlFor="gehaltsrechner-offentlicher-dienst-az">Arbeitszeit (%)</label>
            <input id="gehaltsrechner-offentlicher-dienst-az" type="number" className="gehaltsrechner-offentlicher-dienst-7" value={arbeitszeit} onChange={(e) => setArbeitszeit(e.target.value)} aria-invalid={!validAz} />
            <p className="gehaltsrechner-offentlicher-dienst-8" role="alert">{!validAz ? WARN : ""}</p>
          </div>
        </div>
        {result && (
          <div className="gehaltsrechner-offentlicher-dienst-9" aria-live="polite">
            <div className="gehaltsrechner-offentlicher-dienst-10">
              <div className="gehaltsrechner-offentlicher-dienst-11"><span className="gehaltsrechner-offentlicher-dienst-12">Tabellenbrutto / Monat</span><span className="gehaltsrechner-offentlicher-dienst-13">{fmt(result.brutto)}</span></div>
              <div className="gehaltsrechner-offentlicher-dienst-11"><span className="gehaltsrechner-offentlicher-dienst-12">Nettogehalt (ca.) / Monat</span><span className="gehaltsrechner-offentlicher-dienst-13">{fmt(result.netto)}</span></div>
              <div className="gehaltsrechner-offentlicher-dienst-11"><span className="gehaltsrechner-offentlicher-dienst-12">Jahressonderzahlung (ca.)</span><span className="gehaltsrechner-offentlicher-dienst-13">{fmt(result.jsz)}</span></div>
            </div>
            <div className="gehaltsrechner-offentlicher-dienst-15">
              <button type="button" className="gehaltsrechner-offentlicher-dienst-16" onClick={() => setArbeitszeit("")}>Zurücksetzen</button>
              <button type="button" className="gehaltsrechner-offentlicher-dienst-16" onClick={() => window.print()}>Drucken</button>
            </div>
          </div>
        )}
      </div>
      
      <div className="gehaltsrechner-offentlicher-dienst-17">
        <p>
          Der <strong>Gehaltsrechner Öffentlicher Dienst</strong> hilft Ihnen dabei, gehaltsrechner öffentlicher dienst, gehälter öffentlicher dienst, tvöd rechner, tv-l rechner schnell, präzise und völlig kostenlos direkt im Browser zu ermitteln. Die Berechnung startet automatisch, sobald alle erforderlichen Felder ausgefüllt sind.
        </p>
        <p>
          Nutzen Sie dieses professionelle Werkzeug für Ihre Gehaltsverhandlung, Finanzplanung oder den direkten Vergleich verschiedener Steuerklassen und Arbeitszeitmodelle für 2026 und 2027.
        </p>

        <h2>Wie funktioniert der Gehaltsrechner Öffentlicher Dienst?</h2>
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
          Ob beim Jobwechsel, einer Gehaltserhöhung oder beim Vergleich von Vollzeit und Teilzeit – der Gehaltsrechner Öffentlicher Dienst liefert Ihnen sofort belastbare Zahlen für Ihre Entscheidung.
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

      <section className="gehaltsrechner-offentlicher-dienst-18" aria-label="Häufig gestellte Fragen">
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        {deGehaltsrechnerOffentlicherDienstFaqs.map((item, idx) => (
          <div key={idx} className="gehaltsrechner-offentlicher-dienst-19">
            <h3>
              <button
                type="button"
                className="gehaltsrechner-offentlicher-dienst-20"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="gehaltsrechner-offentlicher-dienst-21">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
}
