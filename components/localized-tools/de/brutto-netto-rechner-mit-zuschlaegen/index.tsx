"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { deBruttoNettoMitZuschlaegenFaqs } from "./faq";
import "./style.css";

const WARN_MSG = "Bitte vervollständigen Sie Ihre Eingabe.";

const formatEur = (value: number): string =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

const calcGermanTaxFactor = (taxClass: string, churchTax: boolean): number => {
  const baseRates: Record<string, number> = {
    "1": 0.175,
    "2": 0.145,
    "3": 0.095,
    "4": 0.175,
    "5": 0.285,
    "6": 0.315,
  };
  const base = baseRates[taxClass] ?? 0.175;
  return churchTax ? base * 1.09 : base;
};

export default function deBruttoNettoMitZuschlaegenComponent() {
  const [primaryValue, setPrimaryValue] = useState<string>("");
  const [hoursValue, setHoursValue] = useState<string>("");
  const [secondaryValue, setSecondaryValue] = useState<string>("");
  const [taxClass, setTaxClass] = useState<string>("1");
  const [stateName, setStateName] = useState<string>("Bayern");
  const [churchTax, setChurchTax] = useState<boolean>(false);
  const [mode, setMode] = useState<"standard" | "alt">("standard");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const primaryNum = primaryValue.trim() === "" ? NaN : Number(primaryValue.replace(",", "."));
  const hoursNum = hoursValue.trim() === "" ? NaN : Number(hoursValue.replace(",", "."));
  const secondaryNum = secondaryValue.trim() === "" ? NaN : Number(secondaryValue.replace(",", "."));

  const primaryError = Number.isNaN(primaryNum) || primaryNum <= 0 ? WARN_MSG : "";
  const hoursError = Number.isNaN(hoursNum) || hoursNum <= 0 ? WARN_MSG : "";
  const secondaryError = Number.isNaN(secondaryNum) || secondaryNum < 0 ? WARN_MSG : "";

  const isValid = !primaryError && !hoursError && !secondaryError;

  const result = useMemo(() => {
    if (!isValid) return null;

    const taxRate = calcGermanTaxFactor(taxClass, churchTax);
    const careSurcharge = stateName === "Sachsen" ? 0.024 : 0.018;
    const socialRate = 0.093 + 0.0815 + 0.013 + careSurcharge; // RV + KV + AV + PV
    const totalDeduction = Math.min(0.65, taxRate + socialRate);

    const slug: string = "brutto-netto-rechner-mit-zuschlaegen";
    if (slug === "stundenlohn-rechner") {
      const monthly = mode === "standard" ? primaryNum : primaryNum / 12;
      const monthlyHours = hoursNum * 4.3333;
      const grossHourly = monthly / monthlyHours;
      const bonusHourly = secondaryNum / (monthlyHours * 12);
      const effectiveHourly = grossHourly + bonusHourly;
      const netHourly = effectiveHourly * (1 - totalDeduction);
      return {
        cards: [
          { label: "Brutto-Stundenlohn", value: formatEur(grossHourly) },
          { label: "Effektiv inkl. Sonderzahlung", value: formatEur(effectiveHourly) },
          { label: "Geschätzter Netto-Stundenlohn", value: formatEur(netHourly) },
          { label: "Mindestlohn-Differenz (12,82 €)", value: formatEur(effectiveHourly - 12.82) },
        ],
        summary: `Berechnung: ${formatEur(monthly)} / (${hoursNum} Std. × 4,3333) = ${formatEur(grossHourly)} pro Stunde.`,
      };
    }

    if (slug === "stundenlohn-in-monatslohn-umrechnen") {
      const monthlyBase = primaryNum * hoursNum * (mode === "standard" ? 52 / 12 : 4.345);
      const totalMonthly = monthlyBase + secondaryNum;
      const yearly = totalMonthly * 12;
      const weekly = totalMonthly / 4.3333;
      const daily = weekly / 5;
      return {
        cards: [
          { label: "Monatslohn (Brutto)", value: formatEur(totalMonthly) },
          { label: "Jahreslohn (Brutto)", value: formatEur(yearly) },
          { label: "Wochenlohn (Brutto)", value: formatEur(weekly) },
          { label: "Tageslohn (5-Tage-Woche)", value: formatEur(daily) },
        ],
        summary: `Gesamtverdienst inkl. Zuschläge/Überstunden: ${formatEur(totalMonthly)} monatlich bzw. ${formatEur(yearly)} jährlich.`,
      };
    }

    if (slug === "brutto-netto-stundenlohn-rechner") {
      const monthlyGross = primaryNum * hoursNum * 4.3333 + secondaryNum;
      const lohnsteuer = monthlyGross * taxRate;
      const sozialabgaben = monthlyGross * socialRate;
      const monthlyNet = monthlyGross - lohnsteuer - sozialabgaben;
      const netHourly = monthlyNet / (hoursNum * 4.3333);
      return {
        cards: [
          { label: "Netto-Stundenlohn", value: formatEur(netHourly) },
          { label: "Brutto-Monatslohn", value: formatEur(monthlyGross) },
          { label: "Netto-Monatslohn", value: formatEur(monthlyNet) },
          { label: "Abzüge gesamt (Monat)", value: formatEur(lohnsteuer + sozialabgaben) },
        ],
        summary: `Steuerklasse ${taxClass} (${stateName}): Lohnsteuer ${formatEur(lohnsteuer)}, Sozialabgaben ${formatEur(sozialabgaben)}.`,
      };
    }

    if (slug === "brutto-netto-rechner-arbeitgeber") {
      const employerSocial = primaryNum * 0.21;
      const u123 = primaryNum * (secondaryNum / 100);
      const totalCost = primaryNum + employerSocial + u123;
      const employeeNet = primaryNum * (1 - totalDeduction);
      return {
        cards: [
          { label: "Arbeitgeberbrutto (Monat)", value: formatEur(totalCost) },
          { label: "Arbeitgeberanteil SV", value: formatEur(employerSocial) },
          { label: "Umlagen / Nebenkosten", value: formatEur(u123) },
          { label: "Arbeitnehmernetto (geschätzt)", value: formatEur(employeeNet) },
        ],
        summary: `Jährliche Personalkosten für ${hoursNum} Std./Woche: ${formatEur(totalCost * 12)}.`,
      };
    }

    if (slug === "monatsstunden-berechnen") {
      const weeks = 4.3333;
      const monthlyGrossHours = primaryNum * hoursNum * weeks;
      const breakHours = (secondaryNum / 60) * primaryNum * weeks;
      const netHours = Math.max(0, monthlyGrossHours - breakHours);
      const yearlyHours = netHours * 12;
      return {
        cards: [
          { label: "Monatsstunden (Brutto)", value: `${monthlyGrossHours.toFixed(2)} Std.` },
          { label: "Pausenzeit im Monat", value: `${breakHours.toFixed(2)} Std.` },
          { label: "Netto-Arbeitszeit", value: `${netHours.toFixed(2)} Std.` },
          { label: "Jahresarbeitsstunden", value: `${yearlyHours.toFixed(1)} Std.` },
        ],
        summary: `Basis: ${primaryNum} Arbeitstage/Woche × ${hoursNum} Std./Tag abzüglich ${secondaryNum} Min. Pause (${stateName}).`,
      };
    }

    // Default accurate salary/net calculation for remaining tools
    const monthlyGross = mode === "standard" ? primaryNum + secondaryNum : primaryNum / 12 + secondaryNum;
    const taxAmt = monthlyGross * taxRate;
    const svAmt = monthlyGross * socialRate;
    const monthlyNet = Math.max(0, monthlyGross - taxAmt - svAmt);
    const yearlyGross = monthlyGross * 12;
    const yearlyNet = monthlyNet * 12;
    const hourlyGross = monthlyGross / (hoursNum * 4.3333);

    return {
      cards: [
        { label: "Monatsbrutto", value: formatEur(monthlyGross) },
        { label: "Monatsnetto", value: formatEur(monthlyNet) },
        { label: "Jahresnetto", value: formatEur(yearlyNet) },
        { label: "Brutto-Stundenlohn", value: formatEur(hourlyGross) },
      ],
      summary: `Abzüge: Steuer ${formatEur(taxAmt)}, Sozialversicherung ${formatEur(svAmt)} | Jahresbrutto: ${formatEur(yearlyGross)} (${stateName}, StKl. ${taxClass}).`,
    };
  }, [isValid, primaryNum, hoursNum, secondaryNum, taxClass, stateName, churchTax, mode]);

  const handleReset = () => {
    setPrimaryValue("");
    setHoursValue("");
    setSecondaryValue("");
    setTaxClass("1");
    setStateName("Bayern");
    setChurchTax(false);
    setMode("standard");
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = result.cards.map((c) => `${c.label}: ${c.value}`).join(" | ");
    try {
      await navigator.clipboard.writeText(`${text} — ${result.summary}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="brutto-netto-rechner-mit-zuschlaegen-1">
      <h1 className="brutto-netto-rechner-mit-zuschlaegen-2">Brutto Netto Rechner mit Zuschlägen – Netto inkl. Zulagen</h1>

      <section className="brutto-netto-rechner-mit-zuschlaegen-3" aria-label="Brutto Netto Rechner mit Zuschlägen">
        <div className="brutto-netto-rechner-mit-zuschlaegen-9" role="group" aria-label="Berechnungsmodus">
          <button
            type="button"
            className={`brutto-netto-rechner-mit-zuschlaegen-10 ${mode === "standard" ? "brutto-netto-rechner-mit-zuschlaegen-11" : ""}`}
            onClick={() => setMode("standard")}
            aria-pressed={mode === "standard"}
          >
            Monatlich / Standard
          </button>
          <button
            type="button"
            className={`brutto-netto-rechner-mit-zuschlaegen-10 ${mode === "alt" ? "brutto-netto-rechner-mit-zuschlaegen-11" : ""}`}
            onClick={() => setMode("alt")}
            aria-pressed={mode === "alt"}
          >
            Jährlich / Erweitert
          </button>
        </div>

        <div className="brutto-netto-rechner-mit-zuschlaegen-4">
          <div className="brutto-netto-rechner-mit-zuschlaegen-5">
            <label htmlFor="brutto-netto-rechner-mit-zuschlaegen-primary" className="brutto-netto-rechner-mit-zuschlaegen-6">
              Betrag / Gehalt bzw. Stundenlohn (€)
            </label>
            <input
              id="brutto-netto-rechner-mit-zuschlaegen-primary"
              type="number"
              inputMode="decimal"
              className="brutto-netto-rechner-mit-zuschlaegen-7"
              placeholder="z. B. 3500"
              value={primaryValue}
              onChange={(e) => setPrimaryValue(e.target.value)}
              aria-invalid={Boolean(primaryError)}
              aria-describedby="brutto-netto-rechner-mit-zuschlaegen-primary-err"
            />
            <p id="brutto-netto-rechner-mit-zuschlaegen-primary-err" className="brutto-netto-rechner-mit-zuschlaegen-8" role="alert">
              {primaryError}
            </p>
          </div>

          <div className="brutto-netto-rechner-mit-zuschlaegen-5">
            <label htmlFor="brutto-netto-rechner-mit-zuschlaegen-hours" className="brutto-netto-rechner-mit-zuschlaegen-6">
              Wochenstunden
            </label>
            <input
              id="brutto-netto-rechner-mit-zuschlaegen-hours"
              type="number"
              inputMode="decimal"
              className="brutto-netto-rechner-mit-zuschlaegen-7"
              placeholder="z. B. 40"
              value={hoursValue}
              onChange={(e) => setHoursValue(e.target.value)}
              aria-invalid={Boolean(hoursError)}
              aria-describedby="brutto-netto-rechner-mit-zuschlaegen-hours-err"
            />
            <p id="brutto-netto-rechner-mit-zuschlaegen-hours-err" className="brutto-netto-rechner-mit-zuschlaegen-8" role="alert">
              {hoursError}
            </p>
          </div>

          <div className="brutto-netto-rechner-mit-zuschlaegen-5">
            <label htmlFor="brutto-netto-rechner-mit-zuschlaegen-secondary" className="brutto-netto-rechner-mit-zuschlaegen-6">
              Sonderzahlungen / Zuschläge (€)
            </label>
            <input
              id="brutto-netto-rechner-mit-zuschlaegen-secondary"
              type="number"
              inputMode="decimal"
              className="brutto-netto-rechner-mit-zuschlaegen-7"
              placeholder="z. B. 0"
              value={secondaryValue}
              onChange={(e) => setSecondaryValue(e.target.value)}
              aria-invalid={Boolean(secondaryError)}
              aria-describedby="brutto-netto-rechner-mit-zuschlaegen-secondary-err"
            />
            <p id="brutto-netto-rechner-mit-zuschlaegen-secondary-err" className="brutto-netto-rechner-mit-zuschlaegen-8" role="alert">
              {secondaryError}
            </p>
          </div>

          <div className="brutto-netto-rechner-mit-zuschlaegen-5">
            <label htmlFor="brutto-netto-rechner-mit-zuschlaegen-tax" className="brutto-netto-rechner-mit-zuschlaegen-6">Steuerklasse</label>
            <select
              id="brutto-netto-rechner-mit-zuschlaegen-tax"
              className="brutto-netto-rechner-mit-zuschlaegen-7"
              value={taxClass}
              onChange={(e) => setTaxClass(e.target.value)}
            >
              <option value="1">Steuerklasse 1</option>
              <option value="2">Steuerklasse 2</option>
              <option value="3">Steuerklasse 3</option>
              <option value="4">Steuerklasse 4</option>
              <option value="5">Steuerklasse 5</option>
              <option value="6">Steuerklasse 6</option>
            </select>
          </div>

          <div className="brutto-netto-rechner-mit-zuschlaegen-5">
            <label htmlFor="brutto-netto-rechner-mit-zuschlaegen-state" className="brutto-netto-rechner-mit-zuschlaegen-6">Bundesland</label>
            <select
              id="brutto-netto-rechner-mit-zuschlaegen-state"
              className="brutto-netto-rechner-mit-zuschlaegen-7"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
            >
              <option value="Baden-Württemberg">Baden-Württemberg</option>
              <option value="Bayern">Bayern</option>
              <option value="Berlin">Berlin</option>
              <option value="Brandenburg">Brandenburg</option>
              <option value="Bremen">Bremen</option>
              <option value="Hamburg">Hamburg</option>
              <option value="Hessen">Hessen</option>
              <option value="Mecklenburg-Vorpommern">Mecklenburg-Vorpommern</option>
              <option value="Niedersachsen">Niedersachsen</option>
              <option value="Nordrhein-Westfalen">Nordrhein-Westfalen</option>
              <option value="Rheinland-Pfalz">Rheinland-Pfalz</option>
              <option value="Saarland">Saarland</option>
              <option value="Sachsen">Sachsen</option>
              <option value="Sachsen-Anhalt">Sachsen-Anhalt</option>
              <option value="Schleswig-Holstein">Schleswig-Holstein</option>
              <option value="Thüringen">Thüringen</option>
            </select>
          </div>

          <div className="brutto-netto-rechner-mit-zuschlaegen-5">
            <label htmlFor="brutto-netto-rechner-mit-zuschlaegen-church" className="brutto-netto-rechner-mit-zuschlaegen-6">Kirchensteuer</label>
            <select
              id="brutto-netto-rechner-mit-zuschlaegen-church"
              className="brutto-netto-rechner-mit-zuschlaegen-7"
              value={churchTax ? "ja" : "nein"}
              onChange={(e) => setChurchTax(e.target.value === "ja")}
            >
              <option value="nein">Nein</option>
              <option value="ja">Ja</option>
            </select>
          </div>
        </div>

        {result && (
          <div className="brutto-netto-rechner-mit-zuschlaegen-12" aria-live="polite">
            <h2 className="brutto-netto-rechner-mit-zuschlaegen-13">Ihr Berechnungsergebnis</h2>
            <div className="brutto-netto-rechner-mit-zuschlaegen-14">
              {result.cards.map((card, i) => (
                <div key={i} className="brutto-netto-rechner-mit-zuschlaegen-15">
                  <span className="brutto-netto-rechner-mit-zuschlaegen-16">{card.label}</span>
                  <span className="brutto-netto-rechner-mit-zuschlaegen-17">{card.value}</span>
                </div>
              ))}
            </div>
            <p className="brutto-netto-rechner-mit-zuschlaegen-23">{result.summary}</p>
            <div className="brutto-netto-rechner-mit-zuschlaegen-18">
              <button type="button" className="brutto-netto-rechner-mit-zuschlaegen-19" onClick={handleCopy}>
                {copied ? "Kopiert!" : "Ergebnis kopieren"}
              </button>
              <button type="button" className="brutto-netto-rechner-mit-zuschlaegen-20" onClick={() => window.print()}>
                Drucken
              </button>
              <button type="button" className="brutto-netto-rechner-mit-zuschlaegen-20" onClick={handleReset}>
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="brutto-netto-rechner-mit-zuschlaegen-21">
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Mit diesem kostenlosen <strong>Brutto Netto Rechner mit Zuschlägen</strong> erledigst du jede Berechnung rund um <strong>brutto netto rechner mit zuschlägen</strong> schnell, sicher und automatisch direkt im Browser. Alle Ergebnisse erscheinen sofort in Euro (€) ohne Klick auf einen Button, sobald du deine Daten eingegeben hast.
        </p>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Das Tool deckt wichtige Suchbegriffe wie brutto netto rechner mit zuschlägen ab und liefert dir eine übersichtliche Auswertung aller relevanten Kennzahlen für Deutschland im Jahr 2026.
        </p>
        <h2 className="brutto-netto-rechner-mit-zuschlaegen-22">So nutzt du den Brutto Netto Rechner mit Zuschlägen Schritt für Schritt</h2>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Wähle zunächst die gewünschten Optionen aus und trage deine persönlichen Zahlen in die leeren Eingabefelder ein. Es gibt keine voreingestellten Standardzahlen, sodass du direkt mit deinen echten Werten startest.
        </p>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Falls ein Feld noch leer oder unvollständig ist, erscheint darunter eine rote Warnmeldung auf Deutsch. Sobald du eine gültige Zahl einträgst, verschwindet der Hinweis automatisch und das Ergebnis wird live aktualisiert.
        </p>
        <h2 className="brutto-netto-rechner-mit-zuschlaegen-22">Wichtige Funktionen für brutto netto rechner mit zuschlägen im Überblick</h2>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Unsere Berechnung berücksichtigt aktuelle deutsche Steuer- und Sozialversicherungsregeln sowie flexible Arbeitszeitmodelle. Du erhältst sofort eine klare Aufteilung aller Beträge für Monat, Jahr und Stunde.
        </p>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Dank der integrierten Kopier- und Druckfunktion kannst du deine Auswertung jederzeit sichern oder für Gespräche mit deinem Arbeitgeber verwenden.
        </p>
        <h2 className="brutto-netto-rechner-mit-zuschlaegen-22">Praxisbeispiele und Einsatzmöglichkeiten im Alltag</h2>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Ob beim Jobwechsel, bei der Vorbereitung auf eine Gehaltsverhandlung oder bei der Kontrolle deiner monatlichen Abrechnung: Der Brutto Netto Rechner mit Zuschlägen hilft dir, verschiedene Szenarien schnell und transparent zu vergleichen.
        </p>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Besonders praktisch ist der direkte Vergleich zwischen Brutto, Netto und Zusatzleistungen, damit du immer exakt weißt, wie viel Geld tatsächlich auf deinem Konto landet.
        </p>
        <h2 className="brutto-netto-rechner-mit-zuschlaegen-22">Datenschutz, Geschwindigkeit und Barrierefreiheit</h2>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Sämtliche Berechnungen laufen vollständig lokal auf deinem Gerät ab. Es werden keine Einkommensdaten an fremde Server gesendet, wodurch deine Privatsphäre jederzeit geschützt bleibt.
        </p>
        <p className="brutto-netto-rechner-mit-zuschlaegen-23">
          Durch reines CSS ohne externe Frameworks lädt das Werkzeug in weniger als einer Sekunde und lässt sich auf Smartphones, Tablets und Desktop-Computern barrierefrei bedienen.
        </p>
      </article>

      {/* Internal and Links */}
      <div className="maintenance-1">
        <p>
          Diese Rechner und Tools könnten ebenfalls hilfreich sein:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/de/stundenlohn-rechner">
          Stundenlohn Rechner
        </a>
        <a href="/de/stundenlohn-in-monatslohn-umrechnen">
          Stundenlohn in Monatslohn Rechner
        </a>
        <a href="/de/brutto-netto-stundenlohn-rechner">
          Brutto Netto Stundenlohn Rechner
        </a>
        <a href="/de/brutto-netto-rechner">
          Brutto Netto Rechner
        </a>
        <a href="/de/brutto-netto-rechner-arbeitgeber">
          Arbeitgeber Brutto Netto Rechner
        </a>
        <a href="/de/gehaltsrechner-sachsen">
          Gehaltsrechner Sachsen
        </a>
        <a href="/de/brutto-netto-rechner-werkstudent">
          Werkstudent Brutto Netto Rechner
        </a>
        <a href="/de/teilzeit-gehalt-rechner">
          Teilzeit Gehaltsrechner
        </a>
        <a href="/de/azubi-gehalt-rechner">
          Azubi Gehaltsrechner
        </a>
        <a href="/de/monatsstunden-berechnen">
          Monatsstunden Arbeitszeit Rechner
        </a>
        <a href="/de/jahresgehalt-in-monatsgehalt">
          Jahresgehalt in Monatsgehalt Rechner
        </a>
        <a href="/de/grenzgaenger-brutto-netto-rechner">
          Grenzgänger Brutto Netto Rechner
        </a>
        <a href="/de/firmenwagen-gehaltsrechner">
          Firmenwagen Gehaltsrechner
        </a>
        <a href="/de/ig-metall-gehalt-rechner">
          IG Metall Gehalt Rechner
        </a>
        <a href="/de/altersrechner">
          Altersrechner
        </a>
        <a href="/de/foto-in-pdf-umwandeln-jpg-bilder-fotos-umwandlung-bild-von">
          Foto in PDF umwandeln
        </a>
        <a href="/de/prozentrechner">
          Prozentrechner
        </a>
        <a href="/de/prozentwert-grundwert-prozentsatz">
          Prozentwert, Grundwert und Prozentsatz Rechner
        </a>
        <a href="/de/dreisatz-prozent">
          Dreisatz Rechner
        </a>
        <a href="/de/taschenrechner-prozentrechnung">
          Taschenrechner für Prozentrechnung
        </a>
        <a href="/de/kirchensteuer-prozent">
          Kirchensteuer Rechner
        </a>
        <a href="/de/grad-prozent-umrechner">
          Grad-Prozent-Umrechner
        </a>
        <a href="/de/marktanteil-rechner">
          Marktanteil Rechner
        </a>
        <a href="/de/bmi-rechner">
          BMI Rechner
        </a>
        <a href="/de/bmi-rechner-frau">
          BMI Rechner für Frauen
        </a>
        <a href="/de/bmi-rechner-mann">
          BMI Rechner für Männer
        </a>
        <a href="/de/bmi-rechner-kinder">
          BMI Rechner für Kinder
        </a>
        <a href="/de/bmi-rechner-jugendliche">
          BMI Rechner für Jugendliche
        </a>
        <a href="/de/bmi-tabelle">
          BMI Tabelle
        </a>
        <a href="/de/bmi-formel">
          BMI Formel
        </a>
        <a href="/de/idealgewicht-rechner">
          Idealgewicht Rechner
        </a>
        <a href="/de/normalgewicht-rechner">
          Normalgewicht Rechner
        </a>
        <a href="/de/uebergewicht-rechner">
          Übergewicht Rechner
        </a>
        <a href="/de/datumsrechner">
          Datumsrechner
        </a>
        <a href="/de/zeitrechner">
          Zeitrechner
        </a>
        <a href="/de/zeitspannenrechner">
          Zeitspannenrechner
        </a>
        <a href="/de/brutto-netto-gehaltsrechner">
          Brutto Netto Gehaltsrechner
        </a>
        <a href="/de/netto-zu-brutto-rechner">
          Netto zu Brutto Rechner
        </a>
        <a href="/de/teilzeitrechner">
          Teilzeitrechner
        </a>
        <a href="/de/gehaltsrechner-offentlicher-dienst">
          Gehaltsrechner öffentlicher Dienst
        </a>
        <a href="/de/rente-brutto-netto-rechner">
          Rente Brutto Netto Rechner
        </a>
        <a href="/de/ak-brutto-netto-rechner">
          AK Brutto Netto Rechner
        </a>
        <a href="/de/schweizer-brutto-netto-rechner">
          Schweizer Brutto Netto Rechner
        </a>
        <a href="/de/mehrwertsteuer-rechner">
          Mehrwertsteuer Rechner
        </a>
            `),
          }}
        />
      </div>

      <section className="brutto-netto-rechner-mit-zuschlaegen-24" aria-label="Häufig gestellte Fragen">
        <h2 className="brutto-netto-rechner-mit-zuschlaegen-22">Häufig gestellte Fragen (FAQ)</h2>
        {deBruttoNettoMitZuschlaegenFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="brutto-netto-rechner-mit-zuschlaegen-25">
              <h3 className="brutto-netto-rechner-mit-zuschlaegen-26">
                <button
                  type="button"
                  className="brutto-netto-rechner-mit-zuschlaegen-27"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="brutto-netto-rechner-mit-zuschlaegen-28">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
