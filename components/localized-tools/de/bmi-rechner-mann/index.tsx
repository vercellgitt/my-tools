"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBmiRechnerMannFaqs } from "./faq";
import "./style.css";

export default function BmiRechnerMannTool() {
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
    } else if (bmi < 25.5) {
      category = "Normalgewicht";
    } else if (bmi < 30) {
      category = "Übergewicht";
    } else {
      category = "Adipositas";
    }

    const normalMinKg = Number((19.0 * heightM * heightM).toFixed(1));
    const normalMaxKg = Number((25.0 * heightM * heightM).toFixed(1));
    const idealKg = Number(((h - 100) * 0.9).toFixed(1));

    const parsedAge = parseFloat(ageYears);
    let ageRangeText = "Empfohlener Richtwert für erwachsene Männer: BMI 20 bis 25.";
    if (Number.isFinite(parsedAge) && parsedAge >= 18) {
      if (parsedAge < 25) ageRangeText = "Altersgruppe 19–24 Jahre (Männer): Richtwert BMI 20–25.";
      else if (parsedAge < 35) ageRangeText = "Altersgruppe 25–34 Jahre (Männer): Richtwert BMI 21–26.";
      else if (parsedAge < 45) ageRangeText = "Altersgruppe 35–44 Jahre (Männer): Richtwert BMI 22–27.";
      else if (parsedAge < 55) ageRangeText = "Altersgruppe 45–54 Jahre (Männer): Richtwert BMI 23–28.";
      else if (parsedAge < 65) ageRangeText = "Altersgruppe 55–64 Jahre (Mann ab 60): Richtwert BMI 24–29.";
      else ageRangeText = "Altersgruppe ab 65 Jahre (Männer): Richtwert BMI 25–30.";
    }

    return { bmi, category, normalMinKg, normalMaxKg, idealKg, ageRangeText };
  }, [heightCm, weightKg, ageYears]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `BMI Rechner für Männer | BMI: ${calculation.bmi} (${calculation.category}) | Normalgewicht: ${calculation.normalMinKg}–${calculation.normalMaxKg} kg | Idealgewicht Mann: ca. ${calculation.idealKg} kg`;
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
    <article className="bmi-mann-1" aria-label="BMI Rechner für Männer: Body-Mass-Index bei Männern online berechnen">
      <h1 className="bmi-mann-2">BMI Rechner für Männer: Body-Mass-Index bei Männern online berechnen</h1>

      <section className="bmi-mann-4" aria-label="BMI Rechner für Männer Eingabebereich">
        <div className="bmi-mann-5">
          <label htmlFor="bmi-mann-height">Körpergröße des Mannes (in cm)</label>
          <input
            id="bmi-mann-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="260"
            step="0.1"
            placeholder="z. B. 180"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="bmi-mann-5">
          <label htmlFor="bmi-mann-weight">Körpergewicht (in kg)</label>
          <input
            id="bmi-mann-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="400"
            step="0.1"
            placeholder="z. B. 78"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="bmi-mann-5">
          <label htmlFor="bmi-mann-age">Alter in Jahren (optional, z. B. ab 60)</label>
          <input
            id="bmi-mann-age"
            type="number"
            inputMode="numeric"
            min="18"
            max="120"
            placeholder="z. B. 42 oder 62"
            value={ageYears}
            onChange={(e) => setAgeYears(e.target.value)}
          />
        </div>

        {calculation && (
          <div className="bmi-mann-8" role="status" aria-live="polite">
            <div>Einordnung für Männer: <strong>{calculation.category}</strong></div>
            <div className="bmi-mann-9">BMI Mann: {calculation.bmi}</div>
            <p className="bmi-mann-7">
              Normalgewicht für Männer: <strong>{calculation.normalMinKg} kg – {calculation.normalMaxKg} kg</strong> | Richtwert Idealgewicht: <strong>ca. {calculation.idealKg} kg</strong>
            </p>
            <p className="bmi-mann-7">{calculation.ageRangeText}</p>

            <div className="bmi-mann-10">
              <button type="button" className="bmi-mann-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="bmi-mann-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="bmi-mann-3">
        Mit diesem präzisen bmi rechner mann ermitteln Sie Ihren persönlichen Gewichtswert schnell und zuverlässig. Egal ob Sie einen kostenlosen bmi rechner für männer, einen praktischen mann bmi rechner oder klare Richtwerte für bmi männer suchen – sobald Sie Größe und Gewicht eintragen, berechnet das Tool Ihr Ergebnis automatisch.
      </p>
      <p className="bmi-mann-3">
        Da Männer im Durchschnitt über einen höheren Muskelanteil verfügen als Frauen, liegen die typischen Referenzwerte in der Männer-Tabelle meist etwas höher.
      </p>
      <p className="bmi-mann-3">
        Durch die optionale Altersangabe erhalten Sie zusätzlich eine passende Einordnung für jede Lebensphase.
      </p>

      <h2 className="bmi-mann-6">BMI Tabelle Mann und BMI Tabelle Männer nach Alter verstehen</h2>
      <p className="bmi-mann-7">
        Eine klassische bmi tabelle mann zeigt die allgemeinen Grenzwerte für Erwachsene, während eine bmi tabelle männer nach alter sowie eine bmi tabelle mann nach alter den natürlichen Veränderungen des Körpers Rechnung tragen.
      </p>
      <p className="bmi-mann-7">
        In der bmi tabelle männer gilt für junge Männer meist ein Bereich von 20 bis 25 als ideal. Wer einen bmi rechner mann ab 60 nutzt, stellt fest, dass im höheren Lebensalter Werte zwischen 24 und 29 als völlig unauffällig gelten.
      </p>
      <p className="bmi-mann-7">
        So hilft der Vergleich zwischen dem aktuellen bmi bei mann und dem altersgerechten Korridor dabei, unnötige Sorgen zu vermeiden.
      </p>

      <h2 className="bmi-mann-6">Mann BMI berechnen und Ergebnisse im Alltag nutzen</h2>
      <p className="bmi-mann-7">
        Wenn Sie den mann bmi berechnen oder gezielt den bmi berechnen mann möchten, werden Körpergewicht und Körpergröße ins Verhältnis gesetzt. Diese berechnung bmi männer funktioniert komplett ohne Registrierung.
      </p>
      <p className="bmi-mann-7">
        Ob Sie nach bmi beim mann, bmi maenner oder bmi für mann suchen – die Formel liefert stets eine objektive Kennzahl zur Selbstkontrolle bei Sport, Ernährung oder Gesundheitsvorsorge.
      </p>
      <p className="bmi-mann-7">
        Zusätzlich zeigt Ihnen unser Rechner sofort den empfohlenen Kilogramm-Bereich sowie einen Richtwert für das männliche Idealgewicht an.
      </p>

      <h2 className="bmi-mann-6">Praxisbeispiele für die Berechnung BMI Männer</h2>
      <p className="bmi-mann-7">
        Möchten Sie den bmi bei männern berechnen, zeigt ein typisches Beispiel bei 180 cm Körpergröße und 78 kg Gewicht einen Wert von 24,1. Damit liegt der bmi beim mann exakt im gesunden Normalbereich.
      </p>
      <p className="bmi-mann-7">
        Beim berechnen bmi männer sowie beim bmi berechnen für männer und bmi für männer berechnen empfiehlt es sich, das Gewicht stets morgens unter gleichen Bedingungen zu messen.
      </p>
      <p className="bmi-mann-7">
        Mit der Kopierfunktion lassen sich alle berechneten Daten für bmi mann berechnen bequem speichern.
      </p>

      <h2 className="bmi-mann-6">Muskelmasse und Grenzen beim BMI bei Männern</h2>
      <p className="bmi-mann-7">
        Gerade beim bmi bei männern spielt Krafttraining eine wichtige Rolle: Da Muskelgewebe schwerer ist als Fettgewebe, kann der Wert bei durchtrainierten Männern leicht über 25 liegen, ohne dass gesundheitliches Übergewicht besteht.
      </p>
      <p className="bmi-mann-7">
        Als sinnvolle Ergänzung zum mann bmi rechner empfiehlt sich daher die Messung des Taillenumfangs, der bei Männern idealerweise unter 94 cm liegen sollte.
      </p>
      <p className="bmi-mann-7">
        Bei deutlichen Abweichungen oder gesundheitlichen Fragen bietet eine ärztliche Beratung die beste individuelle Einschätzung.
      </p>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Weitere hilfreiche Rechner und Übersichten auf Deutsch:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/de/bmi-rechner">BMI Rechner Allgemein</a>
              <a href="/de/bmi-rechner-frau">BMI Rechner für Frauen</a>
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

      <section className="bmi-mann-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="bmi-mann-6">Häufig gestellte Fragen (FAQ)</h2>
        {deBmiRechnerMannFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="bmi-mann-13">
              <h3 className="bmi-mann-14">
                <button
                  type="button"
                  className="bmi-mann-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-mann-16">
                  <p className="bmi-mann-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="bmi-mann-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}