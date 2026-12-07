"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBmiFormelFaqs } from "./faq";
import "./style.css";

export default function BmiFormelTool() {
  const [heightCm, setHeightCm] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const calculation = useMemo(() => {
    const h = parseFloat(heightCm);
    const w = parseFloat(weightKg);
    if (!Number.isFinite(h) || !Number.isFinite(w) || h <= 40 || h > 260 || w <= 2 || w > 400) {
      return null;
    }
    const heightM = Number((h / 100).toFixed(3));
    const heightSquared = Number((heightM * heightM).toFixed(4));
    const bmi = Number((w / heightSquared).toFixed(1));

    let category = "Normalgewicht";
    if (bmi < 18.5) category = "Untergewicht";
    else if (bmi < 25) category = "Normalgewicht";
    else if (bmi < 30) category = "Übergewicht";
    else category = "Adipositas";

    return { heightM, heightSquared, bmi, category, weightKg: w };
  }, [heightCm, weightKg]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `BMI Formel Berechnung | ${calculation.weightKg} kg / (${calculation.heightM} m)² = ${calculation.bmi} (${calculation.category})`;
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
    <article className="bmi-formel-1" aria-label="BMI Formel Rechner: Body Maß Index ausrechnen & Formel verstehen">
      <h1 className="bmi-formel-2">BMI Formel Rechner: Body Maß Index ausrechnen &amp; Formel verstehen</h1>

      <section className="bmi-formel-4" aria-label="BMI Formel Rechner Eingabebereich">
        <div className="bmi-formel-5">
          <label htmlFor="bmi-formel-height">Körpergröße (in cm)</label>
          <input
            id="bmi-formel-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="260"
            step="0.1"
            placeholder="z. B. 176"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="bmi-formel-5">
          <label htmlFor="bmi-formel-weight">Körpergewicht (in kg)</label>
          <input
            id="bmi-formel-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="400"
            step="0.1"
            placeholder="z. B. 72"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        {calculation && (
          <div className="bmi-formel-8" role="status" aria-live="polite">
            <div>Rechenweg: <strong>{calculation.weightKg} kg ÷ ({calculation.heightM} m × {calculation.heightM} m) = {calculation.weightKg} ÷ {calculation.heightSquared}</strong></div>
            <div className="bmi-formel-9">Ergebnis BMI: {calculation.bmi} ({calculation.category})</div>

            <div className="bmi-formel-10">
              <button type="button" className="bmi-formel-11" onClick={handleCopyResult}>
                Rechenweg kopieren
              </button>
              <button type="button" className="bmi-formel-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="bmi-formel-3">
        Mit diesem transparenten Rechner können Sie jederzeit Ihren body maß index ausrechnen und jeden einzelnen Rechenschritt sofort nachvollziehen. Ob es um eine schnelle bmi berechnung, die exakte berechnung des bmi, das unkomplizierte berechnen bmi oder ein verlässliches bmi bemessen geht – das Ergebnis erscheint automatisch nach der Eingabe.
      </p>
      <p className="bmi-formel-3">
        Anders als reine Ergebnisrechner zeigt Ihnen dieses Tool zusätzlich die Umrechnung der Körpergröße in Meter sowie das Quadrat der Körpergröße an.
      </p>
      <p className="bmi-formel-3">
        So verstehen Sie genau, wie die klassische mathematische Formel funktioniert und wie sich Gewichtsveränderungen auswirken.
      </p>

      <h2 className="bmi-formel-6">Wie lautet die offizielle BMI Formel genau?</h2>
      <p className="bmi-formel-7">
        Die klassische bmi formel lautet: Körpergewicht in Kilogramm geteilt durch die Körpergröße in Metern zum Quadrat (kg / m²). Wer die formel bmi oder die formel des bmi anwendet, rechnet also zunächst die Zentimeter-Angabe durch 100 in Meter um.
      </p>
      <p className="bmi-formel-7">
        Wenn Sie den body mass index berechnen oder nach bmi berechnen formel suchen, sehen Sie hier sofort den vollständigen Zwischenschritt. Sowohl die berechnung bmi formel als auch die berechnung von bmi formel folgen weltweit demselben Standard.
      </p>
      <p className="bmi-formel-7">
        Auch wenn jemand umgangssprachlich bmi berechne oder berechnung der bmi eingibt, steckt dahinter immer diese bewährte Verhältnisgleichung.
      </p>

      <h2 className="bmi-formel-6">Schritt für Schritt den Body Maß Index ausrechnen</h2>
      <p className="bmi-formel-7">
        Möchten Sie das ausrechnen von bmi oder das berechnen von bmi per Hand durchführen, nehmen Sie zuerst Ihre Körpergröße in Metern mit sich selbst mal. Anschließend teilen Sie Ihr Körpergewicht durch diese Quadratzahl.
      </p>
      <p className="bmi-formel-7">
        Mit unserem body maß index rechner sparen Sie sich den Taschenrechner und erhalten die berechnung body maß index fehlerfrei auf eine Nachkommastelle gerundet.
      </p>
      <p className="bmi-formel-7">
        Egal ob Sie bodymass berechnen, body index berechnen, body index ausrechnen oder body masse berechnen möchten – der Rechenweg bleibt stets identisch.
      </p>

      <h2 className="bmi-formel-6">Rechenbeispiele für die Berechnung des BMI Wertes</h2>
      <p className="bmi-formel-7">
        Ein anschauliches Beispiel verdeutlicht die formel berechnung bmi: Bei 180 cm (1,80 m) beträgt das Quadrat 3,24 m². Bei einem Gewicht von 75 kg ergibt die berechnung von bmi wert genau 75 ÷ 3,24 = 23,1.
      </p>
      <p className="bmi-formel-7">
        Auch beim bodyindex ausrechnen für 165 cm (1,65 m → 2,7225 m²) und 62 kg führt die berechnung bmi wert sowie die berechnung des bmi wertes exakt zu 22,8.
      </p>
      <p className="bmi-formel-7">
        Mit der Kopierfunktion übernehmen Sie den kompletten Rechenweg inklusive Ergebnis direkt in Ihre Notizen.
      </p>

      <h2 className="bmi-formel-6">Hintergrund und Aussagekraft der BMI Formel</h2>
      <p className="bmi-formel-7">
        Entwickelt wurde die Formel bereits im 19. Jahrhundert von dem Mathematiker Adolphe Quetelet, weshalb sie in der Fachwelt auch als Quetelet-Index bekannt ist.
      </p>
      <p className="bmi-formel-7">
        Da sie nur Größe und Gewicht benötigt, lässt sich der Wert überall schnell bestimmen. Für eine umfassende Gesundheitsbewertung sollten jedoch auch Muskelanteil, Alter und Körperfettverteilung berücksichtigt werden.
      </p>
      <p className="bmi-formel-7">
        Nutzen Sie den BMI Formel Rechner als verständliches Werkzeug, um Zahlen und Richtwerte souverän einzuordnen.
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
              <a href="/de/bmi-tabelle">BMI Tabelle Übersicht</a>
              <a href="/de/idealgewicht-rechner">Idealgewicht Rechner</a>
              <a href="/de/normalgewicht-rechner">Normalgewicht Rechner</a>
              <a href="/de/uebergewicht-rechner">Übergewicht Rechner</a>
            `)
          }}
        />
      </div>

      <section className="bmi-formel-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="bmi-formel-6">Häufig gestellte Fragen (FAQ)</h2>
        {deBmiFormelFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="bmi-formel-13">
              <h3 className="bmi-formel-14">
                <button
                  type="button"
                  className="bmi-formel-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-formel-16">
                  <p className="bmi-formel-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="bmi-formel-18" role="status" aria-live="polite">
          Rechenweg in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}