"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deIdealgewichtRechnerFaqs } from "./faq";
import "./style.css";

export default function IdealgewichtRechnerTool() {
  const [heightCm, setHeightCm] = useState<string>("");
  const [gender, setGender] = useState<string>("female");
  const [ageYears, setAgeYears] = useState<string>("");
  const [currentWeightKg, setCurrentWeightKg] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState<boolean>(false);

  const calculation = useMemo(() => {
    const h = parseFloat(heightCm);
    if (!Number.isFinite(h) || h <= 100 || h > 250) {
      return null;
    }
    const brocaBase = h - 100;
    const idealKg =
      gender === "female"
        ? Number((brocaBase * 0.85).toFixed(1))
        : Number((brocaBase * 0.9).toFixed(1));

    const heightM = h / 100;
    const normalMin = Number((18.5 * heightM * heightM).toFixed(1));
    const normalMax = Number((24.9 * heightM * heightM).toFixed(1));

    const age = parseFloat(ageYears);
    const ageAdjustedKg =
      Number.isFinite(age) && age > 30
        ? Number((idealKg + Math.min((age - 30) * 0.12, 4.5)).toFixed(1))
        : idealKg;

    const w = parseFloat(currentWeightKg);
    const diffText =
      Number.isFinite(w) && w > 20
        ? `Differenz zum aktuellen Gewicht (${w} kg): ${Number((w - ageAdjustedKg).toFixed(1))} kg`
        : "Optional: Tragen Sie Ihr aktuelles Gewicht ein, um die Differenz direkt zu sehen.";

    return { idealKg, ageAdjustedKg, normalMin, normalMax, diffText };
  }, [heightCm, gender, ageYears, currentWeightKg]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `Idealgewicht Rechner | Richtwert Idealgewicht: ${calculation.idealKg} kg | Altersangepasst: ${calculation.ageAdjustedKg} kg | Normalgewicht: ${calculation.normalMin}–${calculation.normalMax} kg`;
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
    setAgeYears("");
    setCurrentWeightKg("");
    setCopiedNotice(false);
  };

  return (
    <article className="idealgewicht-1" aria-label="Idealgewicht Rechner: Idealgewicht berechnen & Richtwerte prüfen">
      <h1 className="idealgewicht-2">Idealgewicht Rechner: Idealgewicht berechnen &amp; Richtwerte prüfen</h1>

      <section className="idealgewicht-4" aria-label="Idealgewicht Rechner Eingabebereich">
        <div className="idealgewicht-5">
          <label htmlFor="idealgewicht-height">Körpergröße (in cm)</label>
          <input
            id="idealgewicht-height"
            type="number"
            inputMode="decimal"
            min="101"
            max="250"
            step="0.1"
            placeholder="z. B. 170"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="idealgewicht-5">
          <label htmlFor="idealgewicht-gender">Geschlecht</label>
          <select
            id="idealgewicht-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="female">Frau</option>
            <option value="male">Mann</option>
          </select>
        </div>

        <div className="idealgewicht-5">
          <label htmlFor="idealgewicht-age">Alter in Jahren (optional)</label>
          <input
            id="idealgewicht-age"
            type="number"
            inputMode="numeric"
            min="18"
            max="120"
            placeholder="z. B. 38"
            value={ageYears}
            onChange={(e) => setAgeYears(e.target.value)}
          />
        </div>

        <div className="idealgewicht-5">
          <label htmlFor="idealgewicht-current">Aktuelles Gewicht in kg (optional)</label>
          <input
            id="idealgewicht-current"
            type="number"
            inputMode="decimal"
            min="25"
            max="400"
            step="0.1"
            placeholder="Optional zum Vergleichen"
            value={currentWeightKg}
            onChange={(e) => setCurrentWeightKg(e.target.value)}
          />
        </div>

        {calculation && (
          <div className="idealgewicht-8" role="status" aria-live="polite">
            <div>Klassischer Richtwert (Broca-Formel): <strong>{calculation.idealKg} kg</strong></div>
            <div className="idealgewicht-9">Altersangepasster Richtwert: ca. {calculation.ageAdjustedKg} kg</div>
            <p className="idealgewicht-7">
              Gesunder Normalgewichtsbereich für Ihre Größe: <strong>{calculation.normalMin} kg – {calculation.normalMax} kg</strong>
            </p>
            <p className="idealgewicht-7">{calculation.diffText}</p>

            <div className="idealgewicht-10">
              <button type="button" className="idealgewicht-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="idealgewicht-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="idealgewicht-3">
        Dieser kostenlose idealgewicht rechner zeigt Ihnen sofort, welches Körpergewicht für Ihre Statur als realistischer Richtwert gilt. Ganz gleich, ob Sie das idealgewicht frau, das idealgewicht mann, Ihr persönliches optimalgewicht berechnen oder eine verlässliche berechnung idealgewicht durchführen möchten – bereits nach Eingabe Ihrer Körpergröße erscheinen alle Werte automatisch.
      </p>
      <p className="idealgewicht-3">
        Zusätzlich zum klassischen Formelwert zeigen wir Ihnen den gesamten gesunden Normalgewichtsbereich in Kilogramm an, damit Sie sich nicht an einer einzigen Zahl festklammern müssen.
      </p>
      <p className="idealgewicht-3">
        Alle Berechnungen erfolgen lokal im Browser, sind kostenlos und lassen sich bei Bedarf um Alter und aktuelles Gewicht ergänzen.
      </p>

      <h2 className="idealgewicht-6">Berechnung des Idealgewichts für Frau und Mann</h2>
      <p className="idealgewicht-7">
        Bei der berechnung des idealgewichts greift unser rechner idealgewicht auf die bewährte modifizierte Broca-Formel zurück. Dabei wird zunächst die Körpergröße in Zentimetern minus 100 gerechnet.
      </p>
      <p className="idealgewicht-7">
        Für das ideal gewicht frau beziehungsweise frau idealgewicht wird dieser Wert mit 0,85 multipliziert, während für das ideal gewicht mann der Faktor 0,90 gilt. So lassen sich ideal gewicht berechnen und ideal gewicht rechner transparent nachvollziehen.
      </p>
      <p className="idealgewicht-7">
        Gleichzeitig ordnet das Tool das Ergebnis in die medizinisch empfohlene BMI-Spanne ein.
      </p>

      <h2 className="idealgewicht-6">Idealgewicht Frau Tabelle und Richtwerte nach Alter und Größe</h2>
      <p className="idealgewicht-7">
        Viele Nutzerinnen orientieren sich an einer idealgewicht frau tabelle oder einer idealgewicht tabelle frau, um typische Werte für idealgewicht bei frauen zu vergleichen.
      </p>
      <p className="idealgewicht-7">
        In einer modernen idealgewicht bei frauen tabelle sowie einer idealgewicht tabelle nach alter und größe zeigt sich, dass mit steigendem Lebensalter ein leicht höheres Gewicht völlig normal ist. Unser Rechner bildet genau dieses optimales gewicht nach alter frau über die optionale Alterseingabe ab.
      </p>
      <p className="idealgewicht-7">
        So erhalten Sie eine deutlich realistischere Einschätzung als mit starren Standardtabellen.
      </p>

      <h2 className="idealgewicht-6">Praxisbeispiele für Optimalgewicht berechnen</h2>
      <p className="idealgewicht-7">
        Bei einer Frau mit 168 cm Körpergröße ergibt die Formel (168 − 100) × 0,85 ein klassisches Idealgewicht von 57,8 kg, während der gesunde Normalgewichtsbereich von 52,2 kg bis 70,3 kg reicht.
      </p>
      <p className="idealgewicht-7">
        Für einen Mann mit 182 cm Körpergröße berechnet der Rechner (182 − 100) × 0,90 = 73,8 kg bei einer Normalgewichtsspanne von 61,3 kg bis 82,5 kg.
      </p>
      <p className="idealgewicht-7">
        Tragen Sie zusätzlich Ihr aktuelles Gewicht ein, sehen Sie sofort die Differenz in Kilogramm.
      </p>

      <h2 className="idealgewicht-6">Wohlfühlgewicht statt starrer Zahlen</h2>
      <p className="idealgewicht-7">
        Das persönliche Wohlfühlgewicht hängt stark von Knochenbau, Muskelanteil, Alltag und Lebensqualität ab. Ein rechnerisches Idealgewicht ist daher stets als unverbindlicher Orientierungspunkt gedacht.
      </p>
      <p className="idealgewicht-7">
        Solange sich Ihr Gewicht innerhalb des gesunden Normalbereichs bewegt und Sie sich leistungsfähig fühlen, besteht meist kein Grund für strenge Diäten.
      </p>
      <p className="idealgewicht-7">
        Besprechen Sie größere Gewichtsziele am besten schrittweise und bei Bedarf mit ärztlicher Unterstützung.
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
              <a href="/de/normalgewicht-rechner">Normalgewicht Rechner</a>
              <a href="/de/uebergewicht-rechner">Übergewicht Rechner</a>
            `)
          }}
        />
      </div>

      <section className="idealgewicht-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="idealgewicht-6">Häufig gestellte Fragen (FAQ)</h2>
        {deIdealgewichtRechnerFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="idealgewicht-13">
              <h3 className="idealgewicht-14">
                <button
                  type="button"
                  className="idealgewicht-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="idealgewicht-16">
                  <p className="idealgewicht-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="idealgewicht-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}