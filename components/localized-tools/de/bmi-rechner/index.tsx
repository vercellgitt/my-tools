"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBmiRechnerFaqs } from "./faq";
import "./style.css";

export default function BmiRechnerTool() {
  const [heightCm, setHeightCm] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [ageYears, setAgeYears] = useState<string>("");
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
    let category = "Normalgewicht";
    if (bmi < 18.5) {
      category = "Untergewicht";
    } else if (bmi < 25) {
      category = "Normalgewicht";
    } else if (bmi < 30) {
      category = "Übergewicht";
    } else {
      category = "Adipositas";
    }

    const normalMinKg = Number((18.5 * heightM * heightM).toFixed(1));
    const normalMaxKg = Number((24.9 * heightM * heightM).toFixed(1));
    const idealKg =
      gender === "female"
        ? Number(((h - 100) * 0.85).toFixed(1))
        : gender === "male"
        ? Number(((h - 100) * 0.9).toFixed(1))
        : Number(((h - 100) * 0.875).toFixed(1));

    const parsedAge = parseFloat(ageYears);
    const ageNote =
      Number.isFinite(parsedAge) && parsedAge > 0 && parsedAge < 18
        ? "Hinweis: Bei Kindern und Jugendlichen unter 18 Jahren dienen alters- und geschlechtsspezifische Perzentilen zur Einordnung."
        : "Hinweis: Richtwert für Erwachsene gemäß allgemeiner WHO-Klassifikation.";

    return { bmi, category, normalMinKg, normalMaxKg, idealKg, ageNote };
  }, [heightCm, weightKg, ageYears, gender]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `BMI Rechner | BMI: ${calculation.bmi} (${calculation.category}) | Normalgewicht: ${calculation.normalMinKg}–${calculation.normalMaxKg} kg | Idealgewicht: ca. ${calculation.idealKg} kg`;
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
    <article className="bmi-rechner-1" aria-label="BMI Rechner: Body-Mass-Index kostenlos und online berechnen">
      <h1 className="bmi-rechner-2">BMI Rechner: Body-Mass-Index kostenlos und online berechnen</h1>

      <section className="bmi-rechner-4" aria-label="BMI Rechner Eingabebereich">
        <div className="bmi-rechner-5">
          <label htmlFor="bmi-rechner-height">Körpergröße (in cm)</label>
          <input
            id="bmi-rechner-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="260"
            step="0.1"
            placeholder="z. B. 175"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="bmi-rechner-5">
          <label htmlFor="bmi-rechner-weight">Körpergewicht (in kg)</label>
          <input
            id="bmi-rechner-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="400"
            step="0.1"
            placeholder="z. B. 70"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="bmi-rechner-5">
          <label htmlFor="bmi-rechner-age">Alter in Jahren (optional)</label>
          <input
            id="bmi-rechner-age"
            type="number"
            inputMode="numeric"
            min="1"
            max="120"
            placeholder="Optional"
            value={ageYears}
            onChange={(e) => setAgeYears(e.target.value)}
          />
        </div>

        <div className="bmi-rechner-5">
          <label htmlFor="bmi-rechner-gender">Geschlecht zur Orientierung</label>
          <select
            id="bmi-rechner-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="neutral">Allgemein / Neutral</option>
            <option value="female">Weiblich</option>
            <option value="male">Männlich</option>
          </select>
        </div>

        {calculation && (
          <div className="bmi-rechner-8" role="status" aria-live="polite">
            <div>Einordnung: <strong>{calculation.category}</strong></div>
            <div className="bmi-rechner-9">BMI: {calculation.bmi}</div>
            <p className="bmi-rechner-7">
              Normalgewichtsbereich: <strong>{calculation.normalMinKg} kg – {calculation.normalMaxKg} kg</strong> | Richtwert Idealgewicht: <strong>ca. {calculation.idealKg} kg</strong>
            </p>
            <p className="bmi-rechner-7">{calculation.ageNote}</p>

            <div className="bmi-rechner-10">
              <button type="button" className="bmi-rechner-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="bmi-rechner-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="bmi-rechner-3">
        Dieser moderne BMI Rechner hilft Ihnen dabei, Ihr Körpergewicht im Verhältnis zur Körpergröße präzise einzuordnen. Egal ob Sie nach einem zuverlässigen rechner bmi, einem schnellen bmi re chner für zwischendurch, einem vielseitigen rechner für bmi oder einem geprüften body mass index rechner suchen – hier erhalten Sie Ihr Ergebnis sofort.
      </p>
      <p className="bmi-rechner-3">
        Sobald Sie Ihre Körpergröße und Ihr Gewicht eintragen, berechnet das Tool Ihren individuellen Wert automatisch ohne Wartezeit und ohne voreingestellte Zahlen.
      </p>
      <p className="bmi-rechner-3">
        Alle Auswertungen laufen direkt in Ihrem Browser ab und bieten Ihnen eine sachliche Grundlage für Ernährung, Bewegung und Gesundheit im Alltag.
      </p>

      <h2 className="bmi-rechner-6">So funktioniert der BMI Rechner kostenlos im Alltag</h2>
      <p className="bmi-rechner-7">
        Ein bmi rechner kostenlos ermöglicht Ihnen eine unkomplizierte Selbstkontrolle ohne Anmeldung. Wenn Sie Ihren aktuellen bmi wert prüfen oder Ihren bmi wert berechnen möchten, genügen bereits zwei Angaben: Ihre Größe in Zentimetern und Ihr Gewicht in Kilogramm.
      </p>
      <p className="bmi-rechner-7">
        Im Vergleich zu einem physischen bmi messer arbeitet unser digitaler body mass index rechner auf eine Nachkommastelle genau und zeigt zusätzlich den empfohlenen Normalgewichtsbereich in Kilogramm an.
      </p>
      <p className="bmi-rechner-7">
        Dadurch eignet sich der rechner für bmi sowohl für einen schnellen Gesundheitscheck zu Hause als auch zur langfristigen Beobachtung von Gewichtsveränderungen.
      </p>

      <h2 className="bmi-rechner-6">BMI messen und wichtige Werte BMI richtig verstehen</h2>
      <p className="bmi-rechner-7">
        Wer regelmäßig seinen bmi messen möchte, sollte das Wiegen stets unter vergleichbaren Bedingungen durchführen – idealerweise morgens nach dem Aufstehen. Ein kostenloser bmi rechner hilft Ihnen dabei, Schwankungen realistisch einzuordnen.
      </p>
      <p className="bmi-rechner-7">
        Für Erwachsene gelten verschiedene werte bmi als Orientierung: Ein bmiwert unter 18,5 weist auf Untergewicht hin, während werte bmi zwischen 18,5 und 24,9 als Normalgewicht eingestuft werden.
      </p>
      <p className="bmi-rechner-7">
        Ab einem bmi wert von 25,0 spricht die Weltgesundheitsorganisation von Übergewicht, ab 30,0 von Adipositas. Mit unserem bmi rechner kostenlos erkennen Sie sofort, in welchem Bereich Sie liegen.
      </p>

      <h2 className="bmi-rechner-6">Praxisbeispiele für die Berechnung mit dem Rechner BMI</h2>
      <p className="bmi-rechner-7">
        Ein konkretes Beispiel zeigt, wie übersichtlich der rechner bmi arbeitet: Bei einer Körpergröße von 175 cm und einem Gewicht von 70 kg ergibt sich beim bmi wert berechnen ein Ergebnis von 22,9 – also klares Normalgewicht.
      </p>
      <p className="bmi-rechner-7">
        Liegt das Gewicht bei derselben Größe bei 82 kg, zeigt der bmi re chner einen bmiwert von 26,8 an. In diesem Fall liefert der body mass index rechner zugleich die Spanne des Normalgewichts von 56,7 kg bis 76,3 kg.
      </p>
      <p className="bmi-rechner-7">
        Mit der praktischen Kopierfunktion können Sie Ihren ermittelten bmi wert inklusive Richtwerten direkt sichern oder für ein Arztgespräch notieren.
      </p>

      <h2 className="bmi-rechner-6">Grenzen beim BMI messen und medizinische Einordnung</h2>
      <p className="bmi-rechner-7">
        Obwohl ein kostenloser bmi rechner und ein klassischer bmi messer weltweit als Standardwerkzeug genutzt werden, unterscheidet die Formel nicht zwischen Muskelmasse und Körperfett.
      </p>
      <p className="bmi-rechner-7">
        Sportlich aktive Menschen mit hoher Muskelmasse können daher trotz geringem Körperfettanteil erhöhte werte bmi aufweisen. Auch Alter, Geschlecht und Körperbau beeinflussen die Aussagekraft beim bmi messen.
      </p>
      <p className="bmi-rechner-7">
        Nutzen Sie den bmi rechner daher als fundierten ersten Richtwert und besprechen Sie persönliche Gesundheitsziele bei Bedarf mit einer Ärztin oder einem Arzt.
      </p>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Weitere hilfreiche Rechner und Übersichten auf Deutsch:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/de/bmi-rechner-frau">BMI Rechner für Frauen</a>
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

      <section className="bmi-rechner-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="bmi-rechner-6">Häufig gestellte Fragen (FAQ)</h2>
        {deBmiRechnerFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="bmi-rechner-13">
              <h3 className="bmi-rechner-14">
                <button
                  type="button"
                  className="bmi-rechner-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-rechner-16">
                  <p className="bmi-rechner-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="bmi-rechner-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}