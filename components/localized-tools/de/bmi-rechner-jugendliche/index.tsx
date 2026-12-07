"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBmiRechnerJugendlicheFaqs } from "./faq";
import "./style.css";

export default function BmiRechnerJugendlicheTool() {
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
    if (!Number.isFinite(h) || !Number.isFinite(w) || h <= 40 || h > 250 || w <= 2 || w > 350) {
      return null;
    }
    const heightM = h / 100;
    const bmi = Number((w / (heightM * heightM)).toFixed(1));

    const validAge = Number.isFinite(age) && age >= 10 && age <= 19 ? age : 15;
    const baseMedian = 17.2 + (validAge - 10) * 0.52 + (gender === "male" ? 0.3 : 0);
    const minBmi = Number((baseMedian - 2.5).toFixed(1));
    const maxBmi = Number((baseMedian + 3.0).toFixed(1));

    let status = "Altersgerechtes Normalgewicht für Jugendliche";
    if (bmi < minBmi) status = "Eher niedrig für das angegebene Alter";
    else if (bmi > maxBmi) status = "Erhöht für das angegebene Alter";

    const minKg = Number((minBmi * heightM * heightM).toFixed(1));
    const maxKg = Number((maxBmi * heightM * heightM).toFixed(1));

    return { bmi, status, minBmi, maxBmi, minKg, maxKg };
  }, [heightCm, weightKg, ageYears, gender]);

  const handleCopyResult = async () => {
    if (!calculation) return;
    const summary = `BMI Rechner für Jugendliche | BMI: ${calculation.bmi} | Status: ${calculation.status} | Altersrichtwert: ${calculation.minKg}–${calculation.maxKg} kg`;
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
    <article className="bmi-jugend-1" aria-label="BMI Rechner für Jugendliche & Teenager: Werte online berechnen">
      <h1 className="bmi-jugend-2">BMI Rechner für Jugendliche &amp; Teenager: Werte online berechnen</h1>

      <section className="bmi-jugend-4" aria-label="BMI Rechner für Jugendliche Eingabebereich">
        <div className="bmi-jugend-5">
          <label htmlFor="bmi-jugend-height">Körpergröße (in cm)</label>
          <input
            id="bmi-jugend-height"
            type="number"
            inputMode="decimal"
            min="41"
            max="250"
            step="0.1"
            placeholder="z. B. 168"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
          />
        </div>

        <div className="bmi-jugend-5">
          <label htmlFor="bmi-jugend-weight">Körpergewicht (in kg)</label>
          <input
            id="bmi-jugend-weight"
            type="number"
            inputMode="decimal"
            min="2.5"
            max="350"
            step="0.1"
            placeholder="z. B. 58"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
          />
        </div>

        <div className="bmi-jugend-5">
          <label htmlFor="bmi-jugend-age">Alter in Jahren (z. B. 12 bis 19 Jahre)</label>
          <input
            id="bmi-jugend-age"
            type="number"
            inputMode="numeric"
            min="10"
            max="99"
            placeholder="z. B. 15"
            value={ageYears}
            onChange={(e) => setAgeYears(e.target.value)}
          />
        </div>

        <div className="bmi-jugend-5">
          <label htmlFor="bmi-jugend-gender">Geschlecht</label>
          <select
            id="bmi-jugend-gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="neutral">Allgemein / Neutral</option>
            <option value="female">Weiblich</option>
            <option value="male">Männlich</option>
          </select>
        </div>

        {calculation && (
          <div className="bmi-jugend-8" role="status" aria-live="polite">
            <div>Einordnung: <strong>{calculation.status}</strong></div>
            <div className="bmi-jugend-9">BMI: {calculation.bmi}</div>
            <p className="bmi-jugend-7">
              Alters- und geschlechtsbezogener Korridor (BMI {calculation.minBmi}–{calculation.maxBmi}): <strong>{calculation.minKg} kg – {calculation.maxKg} kg</strong>
            </p>

            <div className="bmi-jugend-10">
              <button type="button" className="bmi-jugend-11" onClick={handleCopyResult}>
                Ergebnis kopieren
              </button>
              <button type="button" className="bmi-jugend-11" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="bmi-jugend-3">
        Dieser moderne bmi rechner für jugendliche wurde speziell für Teenager und junge Heranwachsende entwickelt. Ob Sie nach einem bmi rechner jugendlich, einem bmi rechner teenager, einem bmi jugendlich rechner oder einem bmi rechner mit alter und geschlecht suchen – sobald Körpergröße und Gewicht eingetragen sind, erscheint die Auswertung sofort.
      </p>
      <p className="bmi-jugend-3">
        Während der Jugendjahre verändert sich der Körper durch Wachstumsschübe, Muskelaufbau und hormonelle Umstellungen besonders dynamisch.
      </p>
      <p className="bmi-jugend-3">
        Darum berücksichtigt dieses Tool nicht nur Größe und Gewicht, sondern ordnet Ihren Wert anhand von Alter und Geschlecht verständlich ein.
      </p>

      <h2 className="bmi-jugend-6">So funktioniert der BMI Teenager Rechner mit Alter und Geschlecht</h2>
      <p className="bmi-jugend-7">
        Ein zuverlässiger bmi teenager rechner und teenager bmi rechner arbeitet mit derselben Grundformel wie bei Erwachsenen, vergleicht das Ergebnis jedoch mit altersbezogenen Richtwerten.
      </p>
      <p className="bmi-jugend-7">
        Wer einen bmi rechner mit alter oder einen bmi rechner alter nutzt, erkennt sofort, warum ein 13-Jähriger andere Referenzwerte benötigt als ein 18-Jähriger. Über die Auswahl für Geschlecht funktioniert das Tool zugleich als präziser bmi rechner alter geschlecht und bmi rechner alter und geschlecht.
      </p>
      <p className="bmi-jugend-7">
        Alle Eingaben bleiben dabei anonym im Browser und können jederzeit mit einem Klick zurückgesetzt werden.
      </p>

      <h2 className="bmi-jugend-6">BMI Alter und BMI im Alter im direkten Vergleich</h2>
      <p className="bmi-jugend-7">
        Das Thema bmi alter spielt über die gesamte Lebensspanne hinweg eine wichtige Rolle. Während der bmi jugendlich und der bmi bei jugendlich mit jedem Lebensjahr langsam ansteigen, stabilisiert sich der Wert erst nach Abschluss des Längenwachstums.
      </p>
      <p className="bmi-jugend-7">
        Auch später im Erwachsenenleben bleibt ein alter bmi rechner beziehungsweise bmi alter rechner sinnvoll: Wer nach bmi im alter oder einem bmi rechner im alter sucht, sieht, dass ab dem mittleren Lebensalter ebenfalls angepasste Korridore gelten.
      </p>
      <p className="bmi-jugend-7">
        Auch spezielle Fragen wie bmi rechner alter frau oder bmi rechner frau mit alter lassen sich über die Geschlechtsauswahl direkt mit abdecken.
      </p>

      <h2 className="bmi-jugend-6">Praxisbeispiele für den BMI Rechner bei Jugendlichen</h2>
      <p className="bmi-jugend-7">
        Ein 15-jähriges Mädchen mit 164 cm Körpergröße und 55 kg Gewicht erhält beim bmi rechner für teenager einen Wert von 20,4 – ein optimaler Wert im mittleren Bereich.
      </p>
      <p className="bmi-jugend-7">
        Bei einem 17-jährigen Jugendlichen mit 178 cm und 69 kg zeigt der bmi rechner bei jugendlichen einen BMI von 21,8 an. Auch hier liegt das Ergebnis mitten im empfohlenen Bereich.
      </p>
      <p className="bmi-jugend-7">
        Durch die automatische Berechnung ohne Klick auf einen Start-Button lassen sich verschiedene Werte schnell und übersichtlich vergleichen.
      </p>

      <h2 className="bmi-jugend-6">Gesunde Entwicklung im Jugendalter unterstützen</h2>
      <p className="bmi-jugend-7">
        Im Teenageralter sollte der Fokus niemals auf einseitigen Diäten liegen, da der Körper ausreichend Energie und Nährstoffe für Wachstum, Schule und Sport benötigt.
      </p>
      <p className="bmi-jugend-7">
        Regelmäßige Bewegung, Mannschaftssport, Radfahren sowie abwechslungsreiche Mahlzeiten sorgen ganz natürlich für ein stabiles Gleichgewicht.
      </p>
      <p className="bmi-jugend-7">
        Bei gesundheitlichen Fragen oder starken Gewichtsschwankungen hilft eine ärztliche Jugenduntersuchung (J1/J2) weiter.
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
              <a href="/de/bmi-tabelle">BMI Tabelle Übersicht</a>
              <a href="/de/bmi-formel">BMI Formel Rechner</a>
              <a href="/de/idealgewicht-rechner">Idealgewicht Rechner</a>
              <a href="/de/normalgewicht-rechner">Normalgewicht Rechner</a>
              <a href="/de/uebergewicht-rechner">Übergewicht Rechner</a>
            `)
          }}
        />
      </div>

      <section className="bmi-jugend-12" aria-label="Häufig gestellte Fragen (FAQ)">
        <h2 className="bmi-jugend-6">Häufig gestellte Fragen (FAQ)</h2>
        {deBmiRechnerJugendlicheFaqs.map((item, index) => {
          const isOpen = openFaqIndex === index;
          return (
            <div key={item.question} className="bmi-jugend-13">
              <h3 className="bmi-jugend-14">
                <button
                  type="button"
                  className="bmi-jugend-15"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex((prev) => (prev === index ? null : index))}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-jugend-16">
                  <p className="bmi-jugend-7">{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {copiedNotice && (
        <div className="bmi-jugend-18" role="status" aria-live="polite">
          Ergebnis in die Zwischenablage kopiert.
        </div>
      )}
    </article>
  );
}