"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBmiTabelleFaqs } from "./faq";
import "./style.css";

export default function BmiTabelleTool() {
  const [heightCm, setHeightCm] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [gender, setGender] = useState<string>("neutral");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const calculation = useMemo(() => {
    const h = parseFloat(heightCm);
    const w = parseFloat(weightKg);
    if (!Number.isFinite(h) || !Number.isFinite(w) || h <= 40 || h > 260 || w <= 2 || w > 400) {
      return null;
    }
    const heightM = h / 100;
    const bmi = Number((w / (heightM * heightM)).toFixed(1));
    let tableRow = "Normalgewicht (18,5 – 24,9)";
    if (bmi < 18.5) tableRow = "Untergewicht (< 18,5)";
    else if (bmi < 25) tableRow = "Normalgewicht (18,5 – 24,9)";
    else if (bmi < 30) tableRow = "Übergewicht / Präadipositas (25,0 – 29,9)";
    else if (bmi < 35) tableRow = "Adipositas Grad I (30,0 – 34,9)";
    else if (bmi < 40) tableRow = "Adipositas Grad II (35,0 – 39,9)";
    else tableRow = "Adipositas Grad III (≥ 40,0)";

    const minKg = Number((18.5 * heightM * heightM).toFixed(1));
    const maxKg = Number((24.9 * heightM * heightM).toFixed(1));

    return { bmi, tableRow, minKg, maxKg };
  }, [heightCm, weightKg]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `BMI Tabelle Auswertung | BMI: ${calculation.bmi} | Tabellenbereich: ${calculation.tableRow} | Normalgewicht: ${calculation.minKg}–${calculation.maxKg} kg`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      setCopiedNotice(false);
    }
  };

  const handleReset = () => {
    setHeightCm("");
    setWeightKg("");
    setCopiedNotice(false);
  };

  return (
    <article className="bmi-tabelle-1" aria-label="BMI Tabelle: Richtwerte, Bereiche & Übersicht online prüfen">
      <h1 className="bmi-tabelle-2">BMI Tabelle: Richtwerte, Bereiche &amp; Übersicht online prüfen</h1>

      <section className="bmi-tabelle-4" aria-label="Eigenen Wert in der BMI Tabelle prüfen">
        <div className="bmi-tabelle-5">
          <label htmlFor="bmi-tabelle-height">Körpergröße (in cm)</label>
          <input
            id="bmi-tabelle-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="260"
            step="0.1"
            placeholder="z. B. 172"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="bmi-tabelle-5">
          <label htmlFor="bmi-tabelle-weight">Körpergewicht (in kg)</label>
          <input
            id="bmi-tabelle-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="400"
            step="0.1"
            placeholder="z. B. 68"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="bmi-tabelle-5">
          <label htmlFor="bmi-tabelle-gender">Tabellenansicht hervorheben</label>
          <select
            id="bmi-tabelle-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="neutral">Allgemeine WHO-Tabelle</option>
            <option value="female">Frauen nach Alter</option>
            <option value="male">Männer nach Alter</option>
          </select>
        </div>

        {calculation && (
          <div className="bmi-tabelle-8" role="status" aria-live="polite">
            <div>Passende Tabellenzeile: <strong>{calculation.tableRow}</strong></div>
            <div className="bmi-tabelle-9">Ihr BMI: {calculation.bmi}</div>
            <p className="bmi-tabelle-7">
              Normalgewicht laut Tabelle für Ihre Größe: <strong>{calculation.minKg} kg – {calculation.maxKg} kg</strong>
            </p>

            <div className="bmi-tabelle-10">
              <button type="button" className="bmi-tabelle-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="bmi-tabelle-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="bmi-tabelle-3">
        Diese interaktive bmi tabelle verbindet eine direkte Berechnung mit allen wichtigen Referenzbereichen für Erwachsene. Egal ob Sie nach übersichtlichen bmi tabellen, einer kompakten bmitabelle, einer schnellen tabelle bmi oder einer verlässlichen tabelle für bmi suchen – hier finden Sie Ihren Bereich auf einen Blick.
      </p>
      <p className="bmi-tabelle-3">
        Geben Sie oben einfach Ihre Körpergröße und Ihr Gewicht ein, um sofort zu sehen, in welche Kategorie der Body-Mass-Index-Übersicht Ihr Wert fällt.
      </p>
      <p className="bmi-tabelle-3">
        Darüber hinaus erklären wir Ihnen die Unterschiede zwischen allgemeinen WHO-Grenzwerten sowie geschlechts- und altersspezifischen Tabellen.
      </p>

      <h2 className="bmi-tabelle-6">Aufbau der klassischen Body Mass Index Tabelle</h2>
      <p className="bmi-tabelle-7">
        Eine standardisierte body mass index tabelle beziehungsweise tabelle für body mass index gliedert das Körpergewicht in klare Stufen: Untergewicht beginnt unterhalb von 18,5, während der Bereich von 18,5 bis 24,9 als Normalgewicht definiert ist.
      </p>
      <p className="bmi-tabelle-7">
        Ab einem Wert von 25,0 bis 29,9 spricht die Tabelle von Übergewicht (Präadipositas), ab 30,0 folgen die Stufen I bis III der Adipositas.
      </p>
      <p className="bmi-tabelle-7">
        Diese einheitliche Struktur macht internationale Vergleiche und ärztliche Vorsorgeuntersuchungen besonders transparent.
      </p>

      <h2 className="bmi-tabelle-6">BMI Tabelle Frauen und BMI Tabelle Mann im Vergleich</h2>
      <p className="bmi-tabelle-7">
        In der Praxis unterscheiden Fachgesellschaften häufig zwischen einer bmi tabelle frauen und einer bmi tabelle mann. Während bei Frauen der empfohlene Ausgangsbereich oft bei 19 bis 24 liegt, startet die bmi tabelle mann meist bei 20 bis 25.
      </p>
      <p className="bmi-tabelle-7">
        Ob Sie eine bmi frauen tabelle, eine bmi bei frauen tabelle, eine bmi tabelle für frauen oder eine tabelle bmi frauen heranziehen – der Grund für diese leichte Abstufung liegt in der unterschiedlichen Muskel- und Fettverteilung.
      </p>
      <p className="bmi-tabelle-7">
        Über das Auswahlfeld oben können Sie die gewünschte Perspektive direkt für Ihre Einordnung auswählen.
      </p>

      <h2 className="bmi-tabelle-6">BMI Tabelle Frauen nach Alter, Männer nach Alter und Kinder</h2>
      <p className="bmi-tabelle-7">
        Mit zunehmendem Lebensalter steigt der empfohlene Korridor leicht an: Sowohl die bmi tabelle frauen nach alter als auch die bmi tabelle männer nach alter sowie die bmi tabelle mann nach alter erhöhen den Richtwert etwa alle zehn Lebensjahre um rund einen Punkt.
      </p>
      <p className="bmi-tabelle-7">
        So liegt der empfohlene Wert ab 55 Jahren bei Frauen meist zwischen 23 und 28 und bei Männern zwischen 24 und 29.
      </p>
      <p className="bmi-tabelle-7">
        Für Heranwachsende gilt hingegen eine eigene bmi bei kindern tabelle, die das genaue Alter in Jahren und Monaten über Perzentilen abbildet.
      </p>

      <h2 className="bmi-tabelle-6">Tipps zur richtigen Nutzung der BMI Tabellen</h2>
      <p className="bmi-tabelle-7">
        Nutzen Sie eine bmi tabelle stets als Orientierungsrahmen und nicht als starres Urteil. Eine Abweichung von wenigen Zehntelpunkten hat medizinisch selten eine eigenständige Bedeutung.
      </p>
      <p className="bmi-tabelle-7">
        Ergänzen Sie den Tabellenwert bei Bedarf durch den Taillenumfang und achten Sie auf langfristige Trends statt auf tägliche Gewichtsschwankungen.
      </p>
      <p className="bmi-tabelle-7">
        Bei Fragen zu persönlichen Zielwerten unterstützt Sie Ihre Hausarztpraxis gerne mit einer individuellen Beratung.
      </p>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Weitere hilfreiche Rechner und Übersichten auf Deutsch:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/de/bmi-rechner">BMI Rechner Allgemein</a>
              <a href="/de/bmi-rechner-frau">BMI Rechner für Frauen</a>
              <a href="/de/bmi-rechner-mann">BMI Rechner für Männer</a>
              <a href="/de/bmi-rechner-kinder">BMI Rechner für Kinder</a>
              <a href="/de/bmi-rechner-jugendliche">BMI Rechner für Jugendliche</a>
              <a href="/de/bmi-formel">BMI Formel Rechner</a>
              <a href="/de/idealgewicht-rechner">Idealgewicht Rechner</a>
              <a href="/de/normalgewicht-rechner">Normalgewicht Rechner</a>
              <a href="/de/uebergewicht-rechner">Übergewicht Rechner</a>
            `)
          }}
        />
      </div>

      <section className="bmi-tabelle-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="bmi-tabelle-6">Häufig gestellte Fragen (FAQ)</h2>
        {deBmiTabelleFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="bmi-tabelle-13">
              <h3 className="bmi-tabelle-14">
                <button
                  type="button"
                  className="bmi-tabelle-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-tabelle-16">
                  <p className="bmi-tabelle-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="bmi-tabelle-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}