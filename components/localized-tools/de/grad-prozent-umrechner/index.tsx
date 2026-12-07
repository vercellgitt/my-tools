"use client";

import { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { deGradProzentUmrechnerFaqs } from "./faq";

const MODE = "angle" as const;

const fmt = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 }).format(n);
const num = (s: string) => s.trim() === "" ? NaN : Number(s.replace(",", "."));

export default function DeGradProzentUmrechnerTool() {
  const [a, setA] = useState("10");
  const [b, setB] = useState("12");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const result = useMemo(() => {
    const x = num(a), y = num(b);
    if ([x, y].some(v => !Number.isFinite(v))) return null;
    if (x < 0 || x >= 90 || y < 0) return { error: "Grad: 0 bis unter 90. Prozentsteigung: mindestens 0." };
    return {
      lines: [
        `${fmt(x)}° entsprechen ${fmt(Math.tan(x * Math.PI / 180) * 100)} % Steigung.`,
        `${fmt(y)} % entsprechen ${fmt(Math.atan(y / 100) * 180 / Math.PI)}°.`
      ]
    };
  }, [a, b]);

  const filteredFaqs = deGradProzentUmrechnerFaqs.filter((item: { question: string; answer: string }) =>
    item.question.toLocaleLowerCase("de").includes(faqSearch.toLocaleLowerCase("de"))
  );

  return (
    <main className="de-percent-tool grad-prozent-umrechner">
      <header className="de-percent-hero">
        <h1>Grad-Prozent-Umrechner – Grad in Prozent &amp; Prozent in Grad</h1>
      </header>

      <section className="de-percent-calculator" aria-labelledby="calculator-title">
        <div className="de-percent-card-heading">
          <div><span className="de-percent-kicker">ONLINE-RECHNER</span><h2 id="calculator-title">Steigung umrechnen</h2></div>
          <span className="de-percent-symbol" aria-hidden="true">° / %</span>
        </div>
        <div className="de-percent-input-grid">
          <label>Winkel in Grad (°)<input inputMode="decimal" type="text" value={a} onChange={e => setA(e.target.value)} aria-label="Winkel in Grad (°)" /></label>
          <label>Steigung in Prozent (%)<input inputMode="decimal" type="text" value={b} onChange={e => setB(e.target.value)} aria-label="Steigung in Prozent (%)" /></label>
          <p className="de-percent-hint">Die Umrechnung verwendet den Tangens bzw. Arkustangens des Steigungswinkels.</p>
        </div>
        <div className="de-percent-result" aria-live="polite" aria-atomic="true">
          <h3>Dein Ergebnis</h3>
          {result && "error" in result ? <p className="de-percent-error" role="alert">{result.error}</p> :
            result && "lines" in result ? <ul>{result.lines.map((line: string, i: number) => <li key={i}>{line}</li>)}</ul> :
              <p>Gib gültige Zahlen ein, um das Ergebnis zu sehen.</p>}
        </div>
        <button type="button" className="de-percent-reset" onClick={() => { setA("10"); setB("12"); }}>Beispielwerte zurücksetzen</button>
      </section>

      <section className="de-percent-copy">
        <p>Mit diesem kostenlosen Online-Tool kannst du jederzeit <strong>grad in prozent</strong> sowie umgekehrt <strong>prozent in grad</strong> umrechnen. Ob für Straßensteigungen, Rampen, Dachneigungen oder Wanderwege – der Umrechner liefert dir sofort exakte trigonometrische Werte.</p>
        <p>Gib einfach den gewünschten Neigungswinkel in Grad oder die Steigung in Prozent ein und lies beide Ergebnisse parallel ohne Wartezeit ab.</p>

        <h2>Wie rechnet man Grad in Prozent um?</h2>
        <p>Um <strong>grad in prozent</strong> umzuwandeln, wird der Tangens des Neigungswinkels mit 100 multipliziert: <code>Steigung (%) = tan(Winkel°) × 100</code>. Ein Winkel von 45 Grad entspricht beispielsweise genau 100 Prozent Steigung, weil Höhenunterschied und waagerechte Strecke gleich lang sind.</p>
        <p>Wichtig: Da der Tangens bei 90 Grad gegen unendlich strebt, sind für Steigungswinkel nur Werte zwischen 0° und unter 90° definiert.</p>

        <h2>Wie rechnet man Prozent in Grad um?</h2>
        <p>Für die Rückrechnung von <strong>prozent in grad</strong> nutzt die Mathematik die Umkehrfunktion des Tangens, den Arkustangens: <code>Winkel (°) = arctan(Prozent ÷ 100) × (180 ÷ π)</code>.</p>
        <p>Eine Straßenschild-Angabe von 12 Prozent Steigung bedeutet demnach 12 Meter Höhenunterschied auf 100 Meter horizontale Strecke und entspricht einem Winkel von rund 6,84 Grad.</p>

        <h2>Typische Vergleichswerte im Alltag und Bauwesen</h2>
        <p>Im Straßenverkehr gelten Steigungen ab 10 % (ca. 5,71°) bereits als steil, während barrierefreie Rollstuhlrampen nach DIN-Norm maximal 6 % (ca. 3,43°) Neigung aufweisen dürfen.</p>
        <p>Im Dachbau sind Dachneigungen von 30° bis 45° üblich, was Steigungen von rund 57,74 % bis 100 % entspricht.</p>

        <h2>Unterschied zwischen Steigungsprozent und Kreisanteil</h2>
        <p>Beachte, dass dieser Rechner ausschließlich für Neigungen und Gefälle konzipiert ist. Wenn du hingegen einen Kreiswinkel (Vollkreis = 360°) in Prozentanteile eines Kreisdiagramms umrechnen möchtest, teilst du den Winkel durch 360 und multiplizierst mit 100.</p>
        <p>Für technische Planungen, Architektur und Vermessung bietet dir die Tangens-Formel jedoch genau die benötigte Präzision.</p>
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