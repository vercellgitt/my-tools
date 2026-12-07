"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deUebergewichtRechnerFaqs } from "./faq";
import "./style.css";

export default function UebergewichtRechnerTool() {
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
    const upperNormalKg = Number((24.9 * heightM * heightM).toFixed(1));
    const diffKg = Number((w - upperNormalKg).toFixed(1));

    let classification = "Kein Übergewicht (Normalgewicht / Untergewicht)";
    if (bmi >= 25 && bmi < 30) {
      classification = "Leichtes bis moderates Übergewicht (Präadipositas, BMI 25,0–29,9)";
    } else if (bmi >= 30 && bmi < 35) {
      classification = "Starkes Übergewicht / Adipositas Grad I (BMI 30,0–34,9)";
    } else if (bmi >= 35 && bmi < 40) {
      classification = "Adipositas Grad II (BMI 35,0–39,9)";
    } else if (bmi >= 40) {
      classification = "Adipositas Grad III (BMI ≥ 40,0)";
    }

    const genderNote =
      gender === "female"
        ? "Hinweis für Frauen: Neben dem BMI sind auch Taillenumfang (Richtwert < 80 cm) und Lebensphase wichtig."
        : gender === "male"
        ? "Hinweis für Männer: Neben dem BMI sind auch Taillenumfang (Richtwert < 94 cm) und Muskelanteil wichtig."
        : "Hinweis: Der BMI dient als erster sachlicher Richtwert und ersetzt keine ärztliche Untersuchung.";

    return { bmi, classification, upperNormalKg, diffKg, genderNote };
  }, [heightCm, weightKg, gender]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `Übergewicht Rechner | BMI: ${calculation.bmi} | Einordnung: ${calculation.classification} | Obergrenze Normalgewicht: ${calculation.upperNormalKg} kg`;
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
    <article className="uebergewicht-1" aria-label="Übergewicht Rechner: Übergewicht prüfen & Richtwerte verstehen">
      <h1 className="uebergewicht-2">Übergewicht Rechner: Übergewicht prüfen &amp; Richtwerte verstehen</h1>

      <section className="uebergewicht-4" aria-label="Übergewicht Rechner Eingabebereich">
        <div className="uebergewicht-5">
          <label htmlFor="uebergewicht-height">Körpergröße (in cm)</label>
          <input
            id="uebergewicht-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="260"
            step="0.1"
            placeholder="z. B. 170"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="uebergewicht-5">
          <label htmlFor="uebergewicht-weight">Körpergewicht (in kg)</label>
          <input
            id="uebergewicht-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="400"
            step="0.1"
            placeholder="z. B. 79"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="uebergewicht-5">
          <label htmlFor="uebergewicht-gender">Geschlecht zur Orientierung</label>
          <select
            id="uebergewicht-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="neutral">Allgemein / Neutral</option>
            <option value="female">Frau</option>
            <option value="male">Mann</option>
          </select>
        </div>

        {calculation && (
          <div className="uebergewicht-8" role="status" aria-live="polite">
            <div>Einordnung: <strong>{calculation.classification}</strong></div>
            <div className="uebergewicht-9">BMI: {calculation.bmi}</div>
            <p className="uebergewicht-7">
              Obergrenze Normalgewicht für Ihre Größe: <strong>{calculation.upperNormalKg} kg</strong>
              {calculation.diffKg > 0 ? ` (Differenz: +${calculation.diffKg} kg)` : " (Im Normalbereich)"}
            </p>
            <p className="uebergewicht-7">{calculation.genderNote}</p>

            <div className="uebergewicht-10">
              <button type="button" className="uebergewicht-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="uebergewicht-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="uebergewicht-3">
        Dieser sachliche übergewicht rechner hilft Ihnen dabei, Ihr Körpergewicht anhand anerkannter medizinischer Richtwerte realistisch einzuschätzen. Ob Sie gezielt einen rechner übergewicht nutzen, prüfen möchten, ab wann eine frau übergewichtig eingestuft wird, oder sich allgemein über übergewicht bei frauen informieren – die Auswertung erfolgt automatisch nach Ihrer Eingabe.
      </p>
      <p className="uebergewicht-3">
        Neben dem aktuellen BMI-Wert zeigt Ihnen das Tool sofort die obere Grenze des Normalgewichts in Kilogramm an.
      </p>
      <p className="uebergewicht-3">
        Alle Eingaben bleiben vollständig privat in Ihrem Browser und werden nicht gespeichert.
      </p>

      <h2 className="uebergewicht-6">Wie der Übergewicht Rechner die WHO-Stufen einordnet</h2>
      <p className="uebergewicht-7">
        Ein moderner übergewicht rechner sowie ein klassischer rechner übergewicht stützt sich auf die international gültige Einteilung der Weltgesundheitsorganisation. Danach beginnt leichtes Übergewicht (Präadipositas) ab einem BMI von 25,0 und reicht bis 29,9.
      </p>
      <p className="uebergewicht-7">
        Ab einem Wert von 30,0 spricht die Medizin von Adipositas, die wiederum in drei Schweregrade unterteilt wird. Wenn Sie Ihren bmi wert berechnen, erhalten Sie sofort eine klare Einordnung ohne komplizierte Tabellen.
      </p>
      <p className="uebergewicht-7">
        Unser bmi rechner kostenlos zeigt Ihnen dabei sachlich und ohne Wertung, wo Ihr aktueller Ausgangspunkt liegt.
      </p>

      <h2 className="uebergewicht-6">Wann gilt eine Frau übergewichtig und was ist bei Frauen wichtig?</h2>
      <p className="uebergewicht-7">
        Die Frage, ab wann eine frau übergewichtig ist, lässt sich nicht allein an einer einzelnen Zahl festmachen. Zwar liegt die allgemeine Grenze beim Thema übergewicht bei frauen ebenfalls bei einem BMI von 25,0, doch spielen Alter, Hormonhaushalt und Fettverteilung eine große Rolle.
      </p>
      <p className="uebergewicht-7">
        Besonders das sogenannte viszerale Bauchfett ist gesundheitlich relevanter als Fettpolster an Hüfte oder Oberschenkeln. Deshalb gilt bei Frauen ein Taillenumfang unter 80 cm als günstiger Richtwert.
      </p>
      <p className="uebergewicht-7">
        Mit unserem Rechner sehen Sie sowohl den BMI als auch die Kilogramm-Differenz zum Normalbereich auf einen Blick.
      </p>

      <h2 className="uebergewicht-6">Praxisbeispiele für BMI Wert berechnen im Alltag</h2>
      <p className="bmi-rechner-7">
        Bei einer Körpergröße von 170 cm liegt die Obergrenze des Normalgewichts bei 72,0 kg. Beträgt das Gewicht 79 kg, ergibt das bmi wert berechnen einen Wert von 27,3 – also moderates Übergewicht mit einer Differenz von 7,0 kg.
      </p>
      <p className="uebergewicht-7">
        Bei 180 cm Körpergröße endet der Normalbereich bei 80,7 kg; ein Gewicht von 88 kg entspricht einem BMI von 27,2.
      </p>
      <p className="uebergewicht-7">
        Solche klaren Zahlen helfen dabei, realistische Etappenziele von beispielsweise 0,5 kg pro Woche zu planen.
      </p>

      <h2 className="uebergewicht-6">Nachhaltige Schritte statt radikaler Diäten</h2>
      <p className="uebergewicht-7">
        Wer dauerhaft Gewicht reduzieren möchte, profitiert am meisten von schrittweisen Anpassungen im Alltag: mehr Gemüse und Eiweiß, weniger zuckerhaltige Getränke und regelmäßige Bewegung.
      </p>
      <p className="uebergewicht-7">
        Radikale Crash-Diäten führen häufig zum Jo-Jo-Effekt und belasten den Stoffwechsel unnötig.
      </p>
      <p className="uebergewicht-7">
        Bei stärkerem Übergewicht oder Begleiterkrankungen empfiehlt sich immer eine begleitende Beratung durch Ärztinnen, Ärzte oder zertifizierte Ernährungsfachkräfte.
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
              <a href="/de/bmi-formel">BMI Formel Rechner</a>
              <a href="/de/idealgewicht-rechner">Idealgewicht Rechner</a>
              <a href="/de/normalgewicht-rechner">Normalgewicht Rechner</a>
            `)
          }}
        />
      </div>

      <section className="uebergewicht-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="uebergewicht-6">Häufig gestellte Fragen (FAQ)</h2>
        {deUebergewichtRechnerFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="uebergewicht-13">
              <h3 className="uebergewicht-14">
                <button
                  type="button"
                  className="uebergewicht-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="uebergewicht-16">
                  <p className="uebergewicht-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="uebergewicht-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}