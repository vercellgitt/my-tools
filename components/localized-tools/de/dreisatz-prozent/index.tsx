"use client";

import { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { deDreisatzProzentFaqs } from "./faq";

const MODE = "dreisatz" as const;

const fmt = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 }).format(n);
const num = (s: string) => s.trim() === "" ? NaN : Number(s.replace(",", "."));

export default function DeDreisatzProzentTool() {
  const [a, setA] = useState("150");
  const [b, setB] = useState("20");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const result = useMemo(() => {
    const x = num(a), y = num(b);
    if ([x, y].some(v => !Number.isFinite(v))) return null;
    if (x === 0) return { error: "Der Grundwert darf nicht 0 sein." };
    return {
      lines: [
        `100 % = ${fmt(x)}`,
        `1 % = ${fmt(x / 100)}`,
        `${fmt(y)} % = ${fmt(x * y / 100)}`
      ]
    };
  }, [a, b]);

  const filteredFaqs = deDreisatzProzentFaqs.filter((item: { question: string; answer: string }) =>
    item.question.toLocaleLowerCase("de").includes(faqSearch.toLocaleLowerCase("de"))
  );

  return (
    <main className="de-percent-tool dreisatz-prozent">
      <header className="de-percent-hero">
        <h1>Dreisatz Prozentrechner – Prozentrechnung mit Dreisatz</h1>
      </header>

      <section className="de-percent-calculator" aria-labelledby="calculator-title">
        <div className="de-percent-card-heading">
          <div><span className="de-percent-kicker">ONLINE-RECHNER</span><h2 id="calculator-title">Prozentrechnung mit Dreisatz</h2></div>
          <span className="de-percent-symbol" aria-hidden="true">%</span>
        </div>
        <div className="de-percent-input-grid">
          <label>Grundwert (100 %)<input inputMode="decimal" type="text" value={a} onChange={e => setA(e.target.value)} aria-label="Grundwert (100 %)" /></label>
          <label>Gesuchter Prozentsatz (%)<input inputMode="decimal" type="text" value={b} onChange={e => setB(e.target.value)} aria-label="Gesuchter Prozentsatz (%)" /></label>
          <p className="de-percent-hint">Der Grundwert entspricht 100 Prozent. Der Zwischenschritt über 1 % wird automatisch ermittelt.</p>
        </div>
        <div className="de-percent-result" aria-live="polite" aria-atomic="true">
          <h3>Dein Ergebnis</h3>
          {result && "error" in result ? <p className="de-percent-error" role="alert">{result.error}</p> :
            result && "lines" in result ? <ul>{result.lines.map((line: string, i: number) => <li key={i}>{line}</li>)}</ul> :
              <p>Gib gültige Zahlen ein, um das Ergebnis zu sehen.</p>}
        </div>
        <button type="button" className="de-percent-reset" onClick={() => { setA("150"); setB("20"); }}>Beispielwerte zurücksetzen</button>
      </section>

      <section className="de-percent-copy">
        <p>Mit diesem kostenlosen <strong>dreisatz prozentrechner</strong> gelingt dir das <strong>prozentrechnen dreisatz</strong> in wenigen Sekunden. Das Verfahren <strong>dreisatz prozent</strong> zeigt dir jeden Rechenschritt übersichtlich an, sodass du deine <strong>dreisatz prozentrechnung</strong> jederzeit leicht nachvollziehen kannst.</p>
        <p>Egal ob in der Schule, bei der Prüfungsvorbereitung oder beim Einkaufen: Wenn du <strong>dreisatz mit prozent</strong> löst, rechnest du zuerst auf 1 Prozent herunter und multiplizierst anschließend mit dem gesuchten Zielwert.</p>

        <h2>Prozent Dreisatz in drei einfachen Schritten</h2>
        <p>Ein klassischer <strong>prozent dreisatz</strong> folgt immer derselben logischen Struktur. Im ersten Schritt setzt du den bekannten Grundwert mit 100 Prozent gleich.</p>
        <p>Im zweiten Schritt teilst du beide Seiten durch 100, um den genauen Wert für 1 Prozent zu erhalten. Im dritten Schritt multiplizierst du dieses Zwischenergebnis mit dem gewünschten Prozentsatz.</p>

        <h2>Warum der Prozentrechner Dreisatz so beliebt ist</h2>
        <p>Unser <strong>prozentrechner dreisatz</strong> nimmt dir das manuelle Rechnen ab und zeigt dennoch alle drei Rechenzeilen transparent an. Dadurch eignet sich das Werkzeug sowohl zur schnellen Ergebniskontrolle als auch zum Lernen des Lösungswegs.</p>
        <p>Gerade bei ungeraden Kommazahlen verhindert der automatische Zwischenschritt Rundungsfehler auf dem Papier.</p>

        <h2>Prozentrechnung mit Dreisatz bei Rabatten und Aufschlägen</h2>
        <p>Die <strong>prozentrechnung mit dreisatz</strong> ist ideal, wenn du Preisnachlässe, Preiserhöhungen oder Steueranteile berechnen möchtest. Kostet ein Produkt beispielsweise 150 Euro (100 %), entspricht 1 Prozent genau 1,50 Euro und 20 Prozent ergeben 30 Euro.</p>
        <p>Diesen Betrag kannst du je nach Aufgabenstellung direkt vom Ausgangspreis abziehen oder hinzurechnen.</p>

        <h2>Wichtige Tipps für proportionale Prozentaufgaben</h2>
        <p>Damit der Dreisatz bei Prozentaufgaben funktioniert, müssen die betrachteten Größen proportional zueinander sein. Prüfe vor der Eingabe immer, welche Zahl den vollständigen Ausgangswert (100 %) darstellt.</p>
        <p>Bei Geldbeträgen empfiehlt sich am Ende eine kaufmännische Rundung auf zwei Nachkommastellen.</p>
      </section>

   {/* Internal Links */}
<div className="maintenance-1">
  <p>Weitere nützliche Prozentrechner:</p>
  <p>
    <a href="/de/prozentrechner">Prozentrechner</a>{" "}
    <a href="/de/prozentwert-grundwert-prozentsatz">Prozentwert, Grundwert und Prozentsatz berechnen</a>{" "}
    <a href="/de/taschenrechner-prozentrechnung">Taschenrechner Prozentrechnung</a>{" "}
    <a href="/de/kirchensteuer-prozent">Kirchensteuer Rechner</a>{" "}
    <a href="/de/grad-prozent-umrechner">Grad in Prozent umrechnen</a>{" "}
    <a href="/de/marktanteil-rechner">Marktanteil Rechner</a>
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