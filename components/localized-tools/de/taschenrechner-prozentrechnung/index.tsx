"use client";

import { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { deTaschenrechnerProzentrechnungFaqs } from "./faq";

const MODE = "calculator" as const;

const fmt = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 }).format(n);
const num = (s: string) => s.trim() === "" ? NaN : Number(s.replace(",", "."));

export default function DeTaschenrechnerProzentrechnungTool() {
  const [a, setA] = useState("150");
  const [b, setB] = useState("20");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const result = useMemo(() => {
    const x = num(a), y = num(b);
    if ([x, y].some(v => !Number.isFinite(v))) return null;
    return {
      lines: [
        `${fmt(x)} + ${fmt(y)} = ${fmt(x + y)}`,
        `${fmt(x)} − ${fmt(y)} = ${fmt(x - y)}`,
        `${fmt(x)} × ${fmt(y)} = ${fmt(x * y)}`,
        `${fmt(x)} ÷ ${fmt(y)} = ${y === 0 ? "nicht möglich" : fmt(x / y)}`,
        `${fmt(y)} % von ${fmt(x)} = ${fmt(x * y / 100)}`
      ]
    };
  }, [a, b]);

  const filteredFaqs = deTaschenrechnerProzentrechnungFaqs.filter((item: { question: string; answer: string }) =>
    item.question.toLocaleLowerCase("de").includes(faqSearch.toLocaleLowerCase("de"))
  );

  return (
    <main className="de-percent-tool taschenrechner-prozentrechnung">
      <header className="de-percent-hero">
        <h1>Taschenrechner mit Prozentrechnung Online</h1>
      </header>

      <section className="de-percent-calculator" aria-labelledby="calculator-title">
        <div className="de-percent-card-heading">
          <div><span className="de-percent-kicker">ONLINE-RECHNER</span><h2 id="calculator-title">Prozent-Taschenrechner</h2></div>
          <span className="de-percent-symbol" aria-hidden="true">%</span>
        </div>
        <div className="de-percent-input-grid">
          <label>Erste Zahl (Grundwert)<input inputMode="decimal" type="text" value={a} onChange={e => setA(e.target.value)} aria-label="Erste Zahl" /></label>
          <label>Zweite Zahl / Prozentsatz (%)<input inputMode="decimal" type="text" value={b} onChange={e => setB(e.target.value)} aria-label="Zweite Zahl" /></label>
        </div>
        <div className="de-percent-result" aria-live="polite" aria-atomic="true">
          <h3>Dein Ergebnis</h3>
          {result && "lines" in result ? <ul>{result.lines.map((line: string, i: number) => <li key={i}>{line}</li>)}</ul> :
            <p>Gib gültige Zahlen ein, um das Ergebnis zu sehen.</p>}
        </div>
        <button type="button" className="de-percent-reset" onClick={() => { setA("150"); setB("20"); }}>Beispielwerte zurücksetzen</button>
      </section>

      <section className="de-percent-copy">
        <p>Unser praktischer <strong>taschenrechner mit prozentrechnung</strong> vereint die vier klassischen Grundrechenarten mit einer direkten Prozentfunktion. Damit gelingt dir das <strong>prozentrechnen am taschenrechner</strong> sowie das schnelle <strong>prozentrechnen mit taschenrechner</strong> ohne verwirrende Tastenfolgen.</p>
        <p>Während herkömmliche Geräte die Prozenttaste oft unterschiedlich interpretieren, zeigt dir dieser <strong>prozentrechnen taschenrechner</strong> Addition, Subtraktion, Multiplikation, Division und den Prozentanteil gleichzeitig auf einem Blick.</p>

        <h2>Prozentrechner Taschenrechner – Alle Rechenarten kombiniert</h2>
        <p>Als moderner <strong>prozentrechner taschenrechner</strong> spart dir das Werkzeug das ständige Umschalten zwischen verschiedenen Apps. Du gibst einmal zwei Zahlen ein und erhältst sofort alle fünf Resultate übersichtlich untereinander.</p>
        <p>Das macht den Rechner besonders wertvoll für Kassenabrechnungen, Preisvergleiche, Haushaltsbücher und schnelle Überschlagsrechnungen.</p>

        <h2>Taschenrechner Prozentrechnen bei Rabatt und Aufschlag</h2>
        <p>Im Bereich <strong>taschenrechner prozentrechnen</strong> gehört das Bestimmen von Rabatten und Mehrwertsteuer zu den häufigsten Aufgaben. Wenn du den Prozentanteil von einer Zahl kennst, kannst du ihn direkt abziehen oder aufschlagen.</p>
        <p>Beispiel: Bei einem Preis von 150 Euro und 20 Prozent Rabatt zeigt dir das Ergebnis sofort den Nachlass von 30 Euro an.</p>

        <h2>Warum ein Online Taschenrechner Prozentrechner genauer ist</h2>
        <p>Auf physischen Taschenrechnern führt ein falscher Tastendruck bei <code>+ 19 %</code> oft zu unerwarteten Ergebnissen. Unser digitaler <strong>taschenrechner prozentrechner</strong> trennt Grundrechenarten und Prozentberechnung sauber voneinander.</p>
        <p>Dadurch vermeidest du Bedienungsfehler und behältst jederzeit die volle Kontrolle über deine Eingabewerte.</p>

        <h2>Tipps für die Eingabe von Dezimalzahlen</h2>
        <p>Du kannst in beide Felder sowohl ganze Zahlen als auch Kommazahlen eingeben. Bei einer Division durch null weist dich der Rechner automatisch darauf hin, dass diese Rechenoperation mathematisch nicht definiert ist.</p>
        <p>Für finanzielle Beträge empfiehlt es sich, das angezeigte Ergebnis abschließend auf zwei Nachkommastellen zu runden.</p>
      </section>

  {/* Internal Links */}
<div className="maintenance-1">
  <p>Weitere nützliche Prozentrechner:</p>
  <p>
    <a href="/de/prozentrechner">Prozentrechner</a>{" "}
    <a href="/de/prozentwert-grundwert-prozentsatz">Prozentwert, Grundwert und Prozentsatz berechnen</a>{" "}
    <a href="/de/dreisatz-prozent">Dreisatz Prozent Rechner</a>{" "}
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