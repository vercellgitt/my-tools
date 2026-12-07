"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deNormalgewichtRechnerFaqs } from "./faq";
import "./style.css";

export default function NormalgewichtRechnerTool() {
  const [heightCm, setHeightCm] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [ageYears, setAgeYears] = useState<string>("");
  const [gender, setGender] = useState<string>("female");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const calculation = useMemo(() => {
    const h = parseFloat(heightCm);
    if (!Number.isFinite(h) || h <= 100 || h > 250) {
      return null;
    }
    const heightM = h / 100;
    const minKg = Number((18.5 * heightM * heightM).toFixed(1));
    const maxKg = Number((24.9 * heightM * heightM).toFixed(1));
    const midKg = Number(((minKg + maxKg) / 2).toFixed(1));

    const w = parseFloat(weightKg);
    const age = parseFloat(ageYears);
    let statusText = "Tragen Sie optional Ihr aktuelles Gewicht ein, um Ihre Position im Normalgewichtsbereich zu prüfen.";
    if (Number.isFinite(w) && w > 20) {
      const bmi = Number((w / (heightM * heightM)).toFixed(1));
      if (w < minKg) statusText = `Aktuelles Gewicht (${w} kg, BMI ${bmi}): Unterhalb des Normalgewichts.`;
      else if (w <= maxKg) statusText = `Aktuelles Gewicht (${w} kg, BMI ${bmi}): Im gesunden Normalgewichtsbereich.`;
      else statusText = `Aktuelles Gewicht (${w} kg, BMI ${bmi}): Oberhalb des Normalgewichts.`;
    }

    const ageHint =
      Number.isFinite(age) && age >= 50
        ? `Alters-Hinweis (${age} Jahre, ${gender === "female" ? "Frau" : "Mann"}): Im höheren Erwachsenenalter gilt oft ein leicht erweiterter Korridor als gesund.`
        : `Orientierung für Erwachsene (${gender === "female" ? "Frau" : "Mann"}): Spanne zwischen BMI 18,5 und 24,9.`;

    return { minKg, maxKg, midKg, statusText, ageHint };
  }, [heightCm, weightKg, ageYears, gender]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `Normalgewicht Rechner | Normalgewichtsbereich: ${calculation.minKg}–${calculation.maxKg} kg (Mittelwert: ${calculation.midKg} kg)`;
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
    <article className="normalgewicht-1" aria-label="Normalgewicht Rechner: Normalgewicht berechnen & Bereich prüfen">
      <h1 className="normalgewicht-2">Normalgewicht Rechner: Normalgewicht berechnen &amp; Bereich prüfen</h1>

      <section className="normalgewicht-4" aria-label="Normalgewicht Rechner Eingabebereich">
        <div className="normalgewicht-5">
          <label htmlFor="normalgewicht-height">Körpergröße (in cm)</label>
          <input
            id="normalgewicht-height"
            type="number"
            inputMode="decimal"
            min="101"
            max="250"
            step="0.1"
            placeholder="z. B. 168"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="normalgewicht-5">
          <label htmlFor="normalgewicht-weight">Aktuelles Körpergewicht in kg (optional)</label>
          <input
            id="normalgewicht-weight"
            type="number"
            inputMode="decimal"
            min="25"
            max="400"
            step="0.1"
            placeholder="Optional zum Abgleich"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="normalgewicht-5">
          <label htmlFor="normalgewicht-age">Alter in Jahren (optional)</label>
          <input
            id="normalgewicht-age"
            type="number"
            inputMode="numeric"
            min="18"
            max="120"
            placeholder="z. B. 34"
            value={ageYears}
            onChange={(e) => setAgeYears(e.target.value)}
          />
        </div>

        <div className="normalgewicht-5">
          <label htmlFor="normalgewicht-gender">Geschlecht</label>
          <select
            id="normalgewicht-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="female">Frau</option>
            <option value="male">Mann</option>
          </select>
        </div>

        {calculation && (
          <div className="normalgewicht-8" role="status" aria-live="polite">
            <div>Empfohlener Normalgewichtsbereich:</div>
            <div className="normalgewicht-9">{calculation.minKg} kg – {calculation.maxKg} kg</div>
            <p className="normalgewicht-7">
              Mittelwert der Spanne: <strong>{calculation.midKg} kg</strong>
            </p>
            <p className="normalgewicht-7">{calculation.statusText}</p>
            <p className="normalgewicht-7">{calculation.ageHint}</p>

            <div className="normalgewicht-10">
              <button type="button" className="normalgewicht-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="normalgewicht-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="normalgewicht-3">
        Mit diesem übersichtlichen Rechner können Sie schnell Ihr persönliches normalgewicht berechnen und die gesamte gesunde Gewichtsspanne für Ihre Körpergröße ablesen. Egal ob es um normalgewicht frau, die berechnung des normalgewichts, eine präzise berechnung normalgewicht oder allgemeine Orientierungswerte geht – alle Zahlen erscheinen automatisch nach Eingabe der Körpergröße.
      </p>
      <p className="normalgewicht-3">
        Im Unterschied zu einem einzelnen Idealwert beschreibt das Normalgewicht einen breiten, medizinisch anerkannten Bereich von mehreren Kilogramm.
      </p>
      <p className="normalgewicht-3">
        Dadurch berücksichtigt der Rechner natürliche Unterschiede bei Muskelmasse, Körperbau und Tagesform.
      </p>

      <h2 className="normalgewicht-6">So funktioniert die Berechnung des Normalgewichts</h2>
      <p className="normalgewicht-7">
        Die berechnung des normalgewichts basiert auf den offiziellen WHO-Grenzwerten für einen Body-Mass-Index zwischen 18,5 und 24,9. Multipliziert man diese beiden Grenzwerte mit dem Quadrat der Körpergröße in Metern, erhält man die exakte Unter- und Obergrenze in Kilogramm.
      </p>
      <p className="normalgewicht-7">
        Wenn Sie Ihr normalgewicht berechnen, genügt bereits die Angabe der Körpergröße; optional lässt sich das aktuelle Gewicht direkt damit vergleichen.
      </p>
      <p className="normalgewicht-7">
        So erkennen Sie auf einen Blick, wie viel Spielraum innerhalb des gesunden Bereichs besteht.
      </p>

      <h2 className="normalgewicht-6">Normalgewicht Frau und Normalgewicht bei Frauen verstehen</h2>
      <p className="normalgewicht-7">
        Beim Thema normalgewicht frau sowie frau normalgewicht liegt der empfohlene BMI-Korridor häufig zwischen 19 und 24. Wer nach normalgewicht bei frauen oder normalgewicht für frauen sucht, findet hier sowohl die allgemeine WHO-Spanne als auch eine geschlechtsspezifische Einordnung.
      </p>
      <p className="normalgewicht-7">
        Über die Auswahl von Alter und Geschlecht arbeitet das Tool zugleich wie ein kombinierter bmi rechner mit alter und geschlecht.
      </p>
      <p className="normalgewicht-7">
        Damit lassen sich Werte für junge Erwachsene ebenso gut beurteilen wie für Frauen und Männer ab 50 Jahren.
      </p>

      <h2 className="normalgewicht-6">Praxisbeispiele für BMI mit Alter und Geschlecht</h2>
      <p className="normalgewicht-7">
        Bei einer Körpergröße von 168 cm liegt das Normalgewicht zwischen 52,2 kg und 70,3 kg, mit einem Mittelwert von 61,3 kg.
      </p>
      <p className="normalgewicht-7">
        Für eine Körpergröße von 180 cm ergibt die berechnung normalgewicht eine Spanne von 59,9 kg bis 80,7 kg. Wer zusätzlich bmi mit alter oder einen bmi rechner alter und geschlecht nutzt, sieht, wie sich die Empfehlung im Laufe der Jahrzehnte leicht nach oben verschiebt.
      </p>
      <p className="normalgewicht-7">
        Alle Ergebnisse können mit einem Klick kopiert und gespeichert werden.
      </p>

      <h2 className="normalgewicht-6">Gesundes Normalgewicht langfristig halten</h2>
      <p className="normalgewicht-7">
        Ein stabiles Normalgewicht entsteht am besten durch ausgewogene Ernährung, regelmäßige Alltagsbewegung und ausreichend Schlaf statt kurzfristiger Crash-Diäten.
      </p>
      <p className="normalgewicht-7">
        Kleine, dauerhafte Gewohnheiten wie tägliches Spazierengehen, genug Wasser trinken und vollwertige Mahlzeiten unterstützen Stoffwechsel und Wohlbefinden.
      </p>
      <p className="normalgewicht-7">
        Bei Unsicherheiten zu Ihrem persönlichen Gewichtsziel hilft eine ärztliche Beratung individuell weiter.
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
              <a href="/de/uebergewicht-rechner">Übergewicht Rechner</a>
            `)
          }}
        />
      </div>

      <section className="normalgewicht-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="normalgewicht-6">Häufig gestellte Fragen (FAQ)</h2>
        {deNormalgewichtRechnerFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="normalgewicht-13">
              <h3 className="normalgewicht-14">
                <button
                  type="button"
                  className="normalgewicht-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="normalgewicht-16">
                  <p className="normalgewicht-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="normalgewicht-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}