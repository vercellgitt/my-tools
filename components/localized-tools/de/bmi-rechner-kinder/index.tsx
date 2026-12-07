"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBmiRechnerKinderFaqs } from "./faq";
import "./style.css";

export default function BmiRechnerKinderTool() {
  const [heightCm, setHeightCm] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [ageYears, setAgeYears] = useState<string>("");
  const [gender, setGender] = useState<string>("neutral");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const calculation = useMemo(() => {
    const h = parseFloat(heightCm);
    const w = parseFloat(weightKg);
    const age = parseFloat(ageYears);
    if (!Number.isFinite(h) || !Number.isFinite(w) || h <= 40 || h > 230 || w <= 2 || w > 250) {
      return null;
    }
    const heightM = h / 100;
    const bmi = Number((w / (heightM * heightM)).toFixed(1));

    const effectiveAge = Number.isFinite(age) && age >= 2 && age <= 18 ? age : 10;
    const medianBmi = 15.2 + (effectiveAge - 5) * 0.45 + (gender === "male" ? 0.2 : 0);
    const lowThreshold = Number((medianBmi - 2.3).toFixed(1));
    const highThreshold = Number((medianBmi + 2.8).toFixed(1));

    let category = "Altersgerechtes Normalgewicht (ca. 10.–90. Perzentile)";
    if (bmi < lowThreshold) {
      category = "Unterhalb des altersüblichen Bereichs (< 10. Perzentile)";
    } else if (bmi > highThreshold) {
      category = "Oberhalb des altersüblichen Bereichs (> 90. Perzentile)";
    }

    const minKg = Number((lowThreshold * heightM * heightM).toFixed(1));
    const maxKg = Number((highThreshold * heightM * heightM).toFixed(1));

    return {
      bmi,
      category,
      minKg,
      maxKg,
      lowThreshold,
      highThreshold,
      hasAge: Number.isFinite(age) && age >= 2 && age <= 18,
    };
  }, [heightCm, weightKg, ageYears, gender]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `BMI Rechner für Kinder | BMI: ${calculation.bmi} | Einordnung: ${calculation.category} | Orientierungsbereich: ${calculation.minKg}–${calculation.maxKg} kg`;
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
    setAgeYears("");
    setCopiedNotice(false);
  };

  return (
    <article className="bmi-kinder-1" aria-label="BMI Rechner für Kinder: Perzentilen und Richtwerte online berechnen">
      <h1 className="bmi-kinder-2">BMI Rechner für Kinder: Perzentilen und Richtwerte online berechnen</h1>

      <section className="bmi-kinder-4" aria-label="BMI Rechner für Kinder Eingabebereich">
        <div className="bmi-kinder-5">
          <label htmlFor="bmi-kinder-height">Körpergröße des Kindes (in cm)</label>
          <input
            id="bmi-kinder-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="230"
            step="0.1"
            placeholder="z. B. 135"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="bmi-kinder-5">
          <label htmlFor="bmi-kinder-weight">Körpergewicht (in kg)</label>
          <input
            id="bmi-kinder-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="250"
            step="0.1"
            placeholder="z. B. 30"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="bmi-kinder-5">
          <label htmlFor="bmi-kinder-age">Alter des Kindes (2 bis 18 Jahre)</label>
          <input
            id="bmi-kinder-age"
            type="number"
            inputMode="numeric"
            min="2"
            max="18"
            placeholder="z. B. 9"
            value={ageYears}
            onChange={(e) => setAgeYears(e.target.value)}
          />
        </div>

        <div className="bmi-kinder-5">
          <label htmlFor="bmi-kinder-gender">Geschlecht</label>
          <select
            id="bmi-kinder-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="neutral">Allgemein / Neutral</option>
            <option value="female">Mädchen</option>
            <option value="male">Junge</option>
          </select>
        </div>

        {calculation && (
          <div className="bmi-kinder-8" role="status" aria-live="polite">
            <div>Einordnung: <strong>{calculation.category}</strong></div>
            <div className="bmi-kinder-9">BMI-Wert: {calculation.bmi}</div>
            <p className="bmi-kinder-7">
              Altersbezogener Orientierungsbereich (BMI {calculation.lowThreshold}–{calculation.highThreshold}): <strong>{calculation.minKg} kg – {calculation.maxKg} kg</strong>
            </p>
            <p className="bmi-kinder-7">
              {calculation.hasAge
                ? "Auswertung berücksichtigt das eingegebene Kindesalter als Perzentilen-Orientierung."
                : "Tipp: Geben Sie zusätzlich das Alter (2–18 Jahre) ein, um den altersabhängigen Perzentilenbereich genauer einzugrenzen."}
            </p>

            <div className="bmi-kinder-10">
              <button type="button" className="bmi-kinder-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="bmi-kinder-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="bmi-kinder-3">
        Unser speziell entwickelter bmi rechner kindern hilft Eltern und Familien dabei, das Wachstum von Kindern und Heranwachsenden sachlich zu verfolgen. Ob Sie einen bmi rechner jugendlich, einen bmi rechner teenager, einen bmi jugendlich rechner oder einen bmi rechner für jugendliche suchen – das Tool zeigt Ihnen sofort eine altersgerechte Orientierung.
      </p>
      <p className="bmi-kinder-3">
        Im Gegensatz zu Erwachsenen verändern sich Körperproportionen, Fettanteil und Wachstumsschübe im Kindes- und Jugendalter fortlaufend.
      </p>
      <p className="bmi-kinder-3">
        Deshalb werden Messwerte bei Kindern nicht an starren Erwachsenengrenzen gemessen, sondern anhand altersabhängiger Vergleichskurven (Perzentilen) eingeordnet.
      </p>

      <h2 className="bmi-kinder-6">Warum ein eigener BMI Rechner Kindern und Jugendlichen hilft</h2>
      <p className="bmi-kinder-7">
        Wer den bmi von kindern berechnen möchte, benötigt ein Werkzeug, das das aktuelle Lebensalter einbezieht. Ein pauschaler Erwachsenenwert würde bei einem achtjährigen Kind zu falschen Schlüssen führen.
      </p>
      <p className="bmi-kinder-7">
        Eine altersgerechte bmi bei kindern tabelle sowie eine übersichtliche bmi tabelle bei kindern zeigen, dass der typische BMI im Grundschulalter deutlich niedriger liegt als mit 16 Jahren.
      </p>
      <p className="bmi-kinder-7">
        Genau aus diesem Grund kombiniert unser Rechner die klassische Formel mit altersbezogenen Orientierungsspannen.
      </p>

      <h2 className="bmi-kinder-6">BMI bei jugendlich und im Wachstum richtig einordnen</h2>
      <p className="bmi-kinder-7">
        Während der Schulzeit und in der Pubertät wechseln sich Phasen schnellen Längenwachstums mit Phasen der Gewichtszunahme ab. Ein bmi jugendlich oder ein bmi für jugendliche sollte daher immer über mehrere Monate hinweg beobachtet werden.
      </p>
      <p className="bmi-kinder-7">
        Mit unserem bmi rechner bei jugendlichen erkennen Eltern schnell, ob sich ein kurzfristiger Sprung beim nächsten Wachstumsschub wieder ausgleicht.
      </p>
      <p className="bmi-kinder-7">
        Für ältere Schulkinder steht zudem unser spezialisierter bmi rechner für teenager und teenager bmi rechner zur Verfügung.
      </p>

      <h2 className="bmi-kinder-6">Praxisbeispiele für BMI von Kindern berechnen</h2>
      <p className="bmi-kinder-7">
        Ein neunjähriges Kind mit einer Körpergröße von 135 cm und einem Gewicht von 30 kg erreicht einen BMI von 16,5. Laut Altersorientierung liegt dieser Wert mitten im gesunden Normalbereich.
      </p>
      <p className="bmi-kinder-7">
        Nutzt ein 14-Jähriger den bmi teenager rechner bei 165 cm Größe und 54 kg Gewicht, ergibt sich ein BMI von 19,8 – ebenfalls ein völlig altersgerechter Wert.
      </p>
      <p className="bmi-kinder-7">
        Alle Ergebnisse können per Klick kopiert und für die nächste Vorsorgeuntersuchung (U-Untersuchung) notiert werden.
      </p>

      <h2 className="bmi-kinder-6">Kinderärztliche Vorsorge und gesunde Gewohnheiten</h2>
      <p className="bmi-kinder-7">
        Ein Online-Rechner ersetzt niemals die fachkundige Beurteilung durch eine Kinderärztin oder einen Kinderarzt, die im gelben Untersuchungsheft exakte Perzentilenkurven führen.
      </p>
      <p className="bmi-kinder-7">
        Viel Bewegung im Alltag, regelmäßige Mahlzeiten, ausreichend Wasser und erholsamer Schlaf fördern eine gesunde Entwicklung weit nachhaltiger als strenge Diäten.
      </p>
      <p className="bmi-kinder-7">
        Bei Unsicherheiten bezüglich Wachstum oder Gewichtsentwicklung Ihres Kindes empfiehlt sich stets ein ruhiges Gespräch in der Kinderarztpraxis.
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
              <a href="/de/bmi-rechner-jugendliche">BMI Rechner für Jugendliche</a>
              <a href="/de/bmi-tabelle">BMI Tabelle Übersicht</a>
              <a href="/de/bmi-formel">BMI Formel Rechner</a>
              <a href="/de/idealgewicht-rechner">Idealgewicht Rechner</a>
              <a href="/de/normalgewicht-rechner">Normalgewicht Rechner</a>
              <a href="/de/uebergewicht-rechner">Übergewicht Rechner</a>
            `)
          }}
        />
      </div>

      <section className="bmi-kinder-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="bmi-kinder-6">Häufig gestellte Fragen (FAQ)</h2>
        {deBmiRechnerKinderFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="bmi-kinder-13">
              <h3 className="bmi-kinder-14">
                <button
                  type="button"
                  className="bmi-kinder-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-kinder-16">
                  <p className="bmi-kinder-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="bmi-kinder-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}