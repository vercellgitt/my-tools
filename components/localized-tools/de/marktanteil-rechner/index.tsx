"use client";

import { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { deMarktanteilRechnerFaqs } from "./faq";

const MODE = "market" as const;

const fmt = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 }).format(n);
const num = (s: string) => s.trim() === "" ? NaN : Number(s.replace(",", "."));

export default function DeMarktanteilRechnerTool() {
  const [a, setA] = useState("250000");
  const [b, setB] = useState("1000000");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const result = useMemo(() => {
    const x = num(a), y = num(b);
    if ([x, y].some(v => !Number.isFinite(v))) return null;
    if (y <= 0 || x < 0) return { error: "Der Gesamtmarkt muss größer als 0 sein; Anbieterwert darf nicht negativ sein." };
    return {
      lines: [
        `Marktanteil: ${fmt(x / y * 100)} %`,
        `Anbieterwert: ${fmt(x)}`,
        `Gesamtmarkt: ${fmt(y)}`,
        `Übriger Markt: ${fmt(y - x)}`
      ]
    };
  }, [a, b]);

  const filteredFaqs = deMarktanteilRechnerFaqs.filter((item: { question: string; answer: string }) =>
    item.question.toLocaleLowerCase("de").includes(faqSearch.toLocaleLowerCase("de"))
  );

  return (
    <main className="de-percent-tool marktanteil-rechner">
      <header className="de-percent-hero">
        <h1>Marktanteil Rechner – Marktanteil prozentual berechnen</h1>
      </header>

      <section className="de-percent-calculator" aria-labelledby="calculator-title">
        <div className="de-percent-card-heading">
          <div><span className="de-percent-kicker">ONLINE-RECHNER</span><h2 id="calculator-title">Marktanteil berechnen</h2></div>
          <span className="de-percent-symbol" aria-hidden="true">%</span>
        </div>
        <div className="de-percent-input-grid">
          <label>Wert des Unternehmens (Umsatz/Absatz)<input inputMode="decimal" type="text" value={a} onChange={e => setA(e.target.value)} aria-label="Wert des Unternehmens" /></label>
          <label>Gesamter Marktwert (Gesamtmarkt)<input inputMode="decimal" type="text" value={b} onChange={e => setB(e.target.value)} aria-label="Gesamter Marktwert" /></label>
          <p className="de-percent-hint">Beide Werte müssen sich auf denselben Markt, dieselbe Einheit und denselben Zeitraum beziehen.</p>
        </div>
        <div className="de-percent-result" aria-live="polite" aria-atomic="true">
          <h3>Dein Ergebnis</h3>
          {result && "error" in result ? <p className="de-percent-error" role="alert">{result.error}</p> :
            result && "lines" in result ? <ul>{result.lines.map((line: string, i: number) => <li key={i}>{line}</li>)}</ul> :
              <p>Gib gültige Zahlen ein, um das Ergebnis zu sehen.</p>}
        </div>
        <button type="button" className="de-percent-reset" onClick={() => { setA("250000"); setB("1000000"); }}>Beispielwerte zurücksetzen</button>
      </section>

      <section className="de-percent-copy">
        <p>Mit diesem kostenlosen Online-Tool berechnest du den <strong>marktanteil</strong> eines Unternehmens, einer Marke oder eines einzelnen Produkts in wenigen Sekunden. Trage einfach den eigenen Umsatz oder Absatz sowie das gesamte Marktvolumen ein.</p>
        <p>Der Rechner zeigt dir sofort den prozentualen Anteil am Gesamtmarkt sowie das verbleibende Marktvolumen der Wettbewerber übersichtlich an.</p>

        <h2>Formel zur Berechnung vom Marktanteil</h2>
        <p>Der absolute <strong>marktanteil</strong> ergibt sich aus dem Verhältnis der eigenen Leistung zum gesamten Markt: <code>Marktanteil (%) = (Eigener Umsatz ÷ Gesamtmarktumsatz) × 100</code>.</p>
        <p>Erzielt dein Unternehmen beispielsweise 250.000 Euro Umsatz in einem Gesamtmarkt von 1.000.000 Euro, liegt dein Marktanteil bei exakt 25 Prozent.</p>

        <h2>Umsatzbezogener vs. absatzbezogener Marktanteil</h2>
        <p>In der Betriebswirtschaft wird zwischen dem wertmäßigen (Umsatz in Euro) und dem mengenmäßigen (Absatz in Stück oder Litern) Anteil unterschieden.</p>
        <p>Liegt der wertmäßige Anteil über dem mengenmäßigen Anteil, deutet dies darauf hin, dass dein Produkt zu einem höheren Durchschnittspreis als der Marktdurchschnitt verkauft wird.</p>

        <h2>Bedeutung für Wettbewerbsanalyse und Unternehmensstrategie</h2>
        <p>Die regelmäßige Messung der eigenen Marktposition hilft dabei, Wachstumschancen zu erkennen, Marketingbudgets zielgerichtet zu steuern und die Wirkung von Preisanpassungen zu bewerten.</p>
        <p>Steigt dein prozentualer Anteil in einem wachsenden Markt, wächst dein Unternehmen schneller als der Branchendurchschnitt.</p>

        <h2>Wichtige Voraussetzungen für verlässliche Vergleiche</h2>
        <p>Damit deine Kennzahl aussagekräftig bleibt, müssen Unternehmenswert und Gesamtmarkt exakt abgegrenzt sein – sowohl geografisch (z. B. Deutschland oder DACH-Region) als auch zeitlich (z. B. ein Geschäftsjahr oder Quartal).</p>
        <p>Verwende für Zähler und Nenner immer dieselbe Währung oder Mengeneinheit.</p>
      </section>

{/* Internal Links */}
<div className="maintenance-1">
  <p>Weitere nützliche Prozentrechner:</p>
  <p>
    <a href="/de/prozentrechner">Prozentrechner</a>{" "}
    <a href="/de/prozentwert-grundwert-prozentsatz">Prozentwert, Grundwert und Prozentsatz berechnen</a>{" "}
    <a href="/de/dreisatz-prozent">Dreisatz Prozent Rechner</a>{" "}
    <a href="/de/taschenrechner-prozentrechnung">Taschenrechner Prozentrechnung</a>{" "}
    <a href="/de/kirchensteuer-prozent">Kirchensteuer Rechner</a>{" "}
    <a href="/de/grad-prozent-umrechner">Grad in Prozent umrechnen</a>
  </p>
</div>

      <section className="de-percent-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Häufig gestellte Fragen</h2>
        <label className="de-percent-search">Fragen durchsuchen<input value={faqSearch} onChange={e => setFaqSearch(e.target.value)} placeholder="Suchbegriff eingeben" /></label>
        {filteredFaqs.map((faq: { question: string; answer: string }, i: number) => (
          <article className="de-percent-faq-item" key={faq.question}>
            <h3><button type="button" aria-expanded={openFaq === i} aria-controls={`faq-${MODE}-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>{faq.question}<span aria-hidden="true">{openFaq === i ? "−" : "+"}</span></button></h3>
            {openFaq === i && <div id={`faq-${MODE}-${i}`} className="de-percent-faq-answer"><p>{faq.answer}</p></div>}
          </article>
        ))}
        {filteredFaqs.length === 0 && <p>Keine passende Frage gefunden.</p>}
      </section>
    </main>
  );
}