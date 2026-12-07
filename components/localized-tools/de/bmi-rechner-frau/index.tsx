"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBmiRechnerFrauFaqs } from "./faq";
import "./style.css";

export default function BmiRechnerFrauTool() {
  const [heightCm, setHeightCm] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [ageYears, setAgeYears] = useState<string>("");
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
    let category = "Normalgewicht";
    if (bmi < 18.5) {
      category = "Untergewicht";
    } else if (bmi < 24.5) {
      category = "Normalgewicht";
    } else if (bmi < 30) {
      category = "Übergewicht";
    } else {
      category = "Adipositas";
    }

    const normalMinKg = Number((18.5 * heightM * heightM).toFixed(1));
    const normalMaxKg = Number((24.0 * heightM * heightM).toFixed(1));
    const idealKg = Number(((h - 100) * 0.85).toFixed(1));

    const parsedAge = parseFloat(ageYears);
    let ageRangeText = "Empfohlener Richtwert für erwachsene Frauen: BMI 19 bis 24.";
    if (Number.isFinite(parsedAge) && parsedAge >= 18) {
      if (parsedAge < 25) ageRangeText = "Altersgruppe 19–24 Jahre (Frauen): Richtwert BMI 19–24.";
      else if (parsedAge < 35) ageRangeText = "Altersgruppe 25–34 Jahre (Frauen): Richtwert BMI 20–25.";
      else if (parsedAge < 45) ageRangeText = "Altersgruppe 35–44 Jahre (Frauen): Richtwert BMI 21–26.";
      else if (parsedAge < 55) ageRangeText = "Altersgruppe 45–54 Jahre (Frauen): Richtwert BMI 22–27.";
      else if (parsedAge < 65) ageRangeText = "Altersgruppe 55–64 Jahre (Frauen ab 50): Richtwert BMI 23–28.";
      else ageRangeText = "Altersgruppe ab 65 Jahre (Frauen): Richtwert BMI 24–29.";
    }

    return { bmi, category, normalMinKg, normalMaxKg, idealKg, ageRangeText };
  }, [heightCm, weightKg, ageYears]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `BMI Rechner für Frauen | BMI: ${calculation.bmi} (${calculation.category}) | Normalgewicht: ${calculation.normalMinKg}–${calculation.normalMaxKg} kg | Idealgewicht Frau: ca. ${calculation.idealKg} kg`;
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
    <article className="bmi-frau-1" aria-label="BMI Rechner für Frauen: Body Mass Index bei Frauen online berechnen">
      <h1 className="bmi-frau-2">BMI Rechner für Frauen: Body Mass Index bei Frauen online berechnen</h1>

      <section className="bmi-frau-4" aria-label="BMI Rechner für Frauen Eingabebereich">
        <div className="bmi-frau-5">
          <label htmlFor="bmi-frau-height">Körpergröße der Frau (in cm)</label>
          <input
            id="bmi-frau-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="260"
            step="0.1"
            placeholder="z. B. 168"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="bmi-frau-5">
          <label htmlFor="bmi-frau-weight">Körpergewicht (in kg)</label>
          <input
            id="bmi-frau-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="400"
            step="0.1"
            placeholder="z. B. 62"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="bmi-frau-5">
          <label htmlFor="bmi-frau-age">Alter in Jahren (für altersgerechte Frauen-Richtwerte)</label>
          <input
            id="bmi-frau-age"
            type="number"
            inputMode="numeric"
            min="18"
            max="120"
            placeholder="z. B. 35 oder 52"
            value={ageYears}
            onChange={(e) => setAgeYears(e.target.value)}
          />
        </div>

        {calculation && (
          <div className="bmi-frau-8" role="status" aria-live="polite">
            <div>Einordnung für Frauen: <strong>{calculation.category}</strong></div>
            <div className="bmi-frau-9">BMI Frau: {calculation.bmi}</div>
            <p className="bmi-frau-7">
              Normalgewicht für Frauen: <strong>{calculation.normalMinKg} kg – {calculation.normalMaxKg} kg</strong> | Richtwert Idealgewicht: <strong>ca. {calculation.idealKg} kg</strong>
            </p>
            <p className="bmi-frau-7">{calculation.ageRangeText}</p>

            <div className="bmi-frau-10">
              <button type="button" className="bmi-frau-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="bmi-frau-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="bmi-frau-3">
        Dieser speziell abgestimmte bmi rechner frau unterstützt Sie dabei, den eigenen Gewichtsbereich realistisch und altersgerecht zu prüfen. Ob Sie einen übersichtlichen bmi frauen rechner, einen präzisen bmi rechner für frauen, einen zuverlässigen frauen bmi rechner oder einen schnellen rechner bmi frau nutzen möchten – alle Ergebnisse erscheinen sofort nach Ihrer Eingabe.
      </p>
      <p className="bmi-frau-3">
        Weil weibliche Körperzusammensetzung, Hormonhaushalt und Lebensphasen eine wichtige Rolle spielen, berücksichtigt unsere Auswertung sowohl allgemeine Standards als auch altersbezogene Orientierungswerte.
      </p>
      <p className="bmi-frau-3">
        Alle Eingabefelder sind bewusst leer, damit Sie ohne verfälschende Vorgaben direkt Ihre persönlichen Maße eintragen können.
      </p>

      <h2 className="bmi-frau-6">Wie Sie den BMI berechnen Frau und richtig einordnen</h2>
      <p className="bmi-frau-7">
        Wenn Sie den bmi berechnen frau oder allgemein den bmi frau berechnen möchten, teilt die Formel das Körpergewicht in Kilogramm durch das Quadrat der Körpergröße in Metern. Diese berechnung bmi frau liefert einen klaren Ausgangspunkt für die Bewertung Ihrer Fitness.
      </p>
      <p className="bmi-frau-7">
        Beim bmi bei frauen berechnen sowie beim bmi für frauen berechnen lohnt sich zusätzlich der Blick auf das Alter. Der body mass index frau unterscheidet sich in der Basisformel zwar nicht vom Wert für Männer, doch liegen die empfohlenen Bereiche für body mass index frauen im Schnitt leicht niedriger.
      </p>
      <p className="bmi-frau-7">
        Mit unserem bmi rechner frau kostenlos erhalten Sie diese Einordnung ohne Umwege und können den body mass index bei frauen jederzeit bequem überprüfen.
      </p>

      <h2 className="bmi-frau-6">Body Mass Index für Frauen nach Alter und BMI Frauen Tabelle</h2>
      <p className="bmi-frau-7">
        Ein moderner bmi rechner frauen alter zeigt, wie sich der optimale Bereich im Laufe des Lebens verändert. Während für junge Erwachsene ein body mass index für frauen zwischen 19 und 24 empfohlen wird, verschiebt sich der body maß index frauen mit zunehmenden Lebensjahren leicht nach oben.
      </p>
      <p className="bmi-frau-7">
        Wer den bmi frauen in einer bmi frauen tabelle oder in einer bmi bei frauen tabelle nachschlägt, erkennt schnell: Ein bmi rechner für frauen ab 50 berücksichtigt, dass der Stoffwechsel sich verändert und ein moderater Puffer gesundheitlich vorteilhaft sein kann.
      </p>
      <p className="bmi-frau-7">
        Ganz gleich, ob Sie einen bmi rechner alter frau oder einen bmi rechner frau mit alter nutzen – hier sehen Sie sowohl Ihren aktuellen Wert als auch die passende Altersspanne auf einen Blick.
      </p>

      <h2 className="bmi-frau-6">Praxisbeispiele für Body Mass Index berechnen Frau im Alltag</h2>
      <p className="bmi-frau-7">
        Wenn Sie den body mass index berechnen frau für eine Körpergröße von 165 cm und ein Gewicht von 60 kg durchführen, liegt der bmi einer frau bei 22,0. Dieser Wert gilt beim bmi bei frauen und beim bmi für frauen als klassisches Normalgewicht.
      </p>
      <p className="bmi-frau-7">
        Auch wenn manche Nutzerinnen online nach frauen bmi oder gelegentlich nach bmi fraue suchen, bleibt das Prinzip identisch: Mit dem bmi rechner für frauen kostenlos und dem bmi rechner kostenlos frau lassen sich Fortschritte beim Sport oder einer Ernährungsumstellung objektiv begleiten.
      </p>
      <p className="bmi-frau-7">
        Der bmi von frauen wird dabei immer im Zusammenspiel mit dem individuellen Wohlfühlgewicht betrachtet, weshalb wir zusätzlich den gesunden Kilogramm-Bereich ausgeben.
      </p>

      <h2 className="bmi-frau-6">Was beim Body Mass Index berechnen für Frauen zu beachten ist</h2>
      <p className="bmi-frau-7">
        Beim body mass index berechnen frauen sowie beim body mass index berechnen für frauen sollten Lebensphasen wie Schwangerschaft, Stillzeit oder die Wechseljahre gesondert berücksichtigt werden.
      </p>
      <p className="bmi-frau-7">
        Wenn Sie Ihren body mass index frau berechnen, liefert das Ergebnis eine hilfreiche Orientierung, ersetzt jedoch keine ärztliche Diagnose. Faktoren wie Knochenbau, Muskelanteil und Taillenumfang ergänzen den reinen Zahlenwert sinnvoll.
      </p>
      <p className="bmi-frau-7">
        Nutzen Sie unseren frauen bmi rechner regelmäßig als kostenlosen Begleiter für einen ausgewogenen und gesunden Lebensstil.
      </p>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Weitere hilfreiche Rechner und Übersichten auf Deutsch:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/de/bmi-rechner">BMI Rechner Allgemein</a>
              <a href="/de/bmi-rechner-mann">BMI Rechner für Männer</a>
              <a href="/de/bmi-rechner-kinder">BMI Rechner für Kinder</a>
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

      <section className="bmi-frau-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="bmi-frau-6">Häufig gestellte Fragen (FAQ)</h2>
        {deBmiRechnerFrauFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="bmi-frau-13">
              <h3 className="bmi-frau-14">
                <button
                  type="button"
                  className="bmi-frau-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-frau-16">
                  <p className="bmi-frau-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="bmi-frau-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}