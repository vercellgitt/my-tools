"use client";

import { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { deProzentwertGrundwertProzentsatzFaqs } from "./faq";

const MODE = "triple" as const;

const fmt = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 }).format(n);
const num = (s: string) => s.trim() === "" ? NaN : Number(s.replace(",", "."));

export default function DeProzentwertGrundwertProzentsatzTool() {
  const [a, setA] = useState("150");
  const [b, setB] = useState("20");
  const [c, setC] = useState("30");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const result = useMemo(() => {
    const x = num(a), y = num(b), z = num(c);
    if ([x, y, z].some(v => !Number.isFinite(v))) return null;
    if (x === 0) return { error: "Der Grundwert darf nicht 0 sein." };
    return {
      lines: [
        `Prozentwert: ${fmt(x * y / 100)}`,
        `Grundwert: ${y === 0 ? "0" : fmt(x * 100 / y)}`,
        `Prozentsatz: ${fmt(y / x * 100)} %`
      ]
    };
  }, [a, b, c]);

  const filteredFaqs = deProzentwertGrundwertProzentsatzFaqs.filter((item: { question: string; answer: string }) =>
    item.question.toLocaleLowerCase("de").includes(faqSearch.toLocaleLowerCase("de"))
  );

  return (
    <main className="de-percent-tool prozentwert-grundwert-prozentsatz">
      <header className="de-percent-hero">
        <h1>Prozentwert, Grundwert und Prozentsatz Online-Rechner</h1>
      </header>

      <section className="de-percent-calculator" aria-labelledby="calculator-title">
        <div className="de-percent-card-heading">
          <div><span className="de-percent-kicker">ONLINE-RECHNER</span><h2 id="calculator-title">Prozentwert, Grundwert und Prozentsatz</h2></div>
          <span className="de-percent-symbol" aria-hidden="true">%</span>
        </div>
        <div className="de-percent-input-grid">
          <label>Grundwert<input inputMode="decimal" type="text" value={a} onChange={e => setA(e.target.value)} aria-label="Grundwert" /></label>
          <label>Prozentsatz (%)<input inputMode="decimal" type="text" value={b} onChange={e => setB(e.target.value)} aria-label="Prozentsatz (%)" /></label>
          <label>Prozentwert<input inputMode="decimal" type="text" value={c} onChange={e => setC(e.target.value)} aria-label="Prozentwert" /></label>
        </div>
        <div className="de-percent-result" aria-live="polite" aria-atomic="true">
          <h3>Dein Ergebnis</h3>
          {result && "error" in result ? <p className="de-percent-error" role="alert">{result.error}</p> :
            result && "lines" in result ? <ul>{result.lines.map((line: string, i: number) => <li key={i}>{line}</li>)}</ul> :
              <p>Gib gültige Zahlen ein, um das Ergebnis zu sehen.</p>}
        </div>
        <button type="button" className="de-percent-reset" onClick={() => { setA("150"); setB("20"); setC("30"); }}>Beispielwerte zurücksetzen</button>
      </section>

      <section className="de-percent-copy">
        <p>Mit diesem kostenlosen Rechner kannst du <strong>prozentwert</strong>, <strong>grundwert</strong> und <strong>prozentsatz</strong> ohne Umwege bestimmen. Die Kombination <strong>prozentwert grundwert prozentsatz</strong> bildet das Fundament der gesamten Prozentrechnung in Schule, Studium und Beruf.</p>
        <p>Egal in welcher Reihenfolge dir die Begriffe <strong>prozentwert prozentsatz grundwert</strong> begegnen: Sobald zwei der drei Größen bekannt sind, ermittelt unser Online-Tool automatisch die fehlende Zahl.</p>

        <h2>Die drei Grundbegriffe: Prozentwert, Grundwert und Prozentsatz</h2>
        <p>Das Zusammenspiel von <strong>grundwert prozentsatz prozentwert</strong> lässt sich an jedem Preisnachlass leicht erkennen. Der Grundwert steht für den vollen Ausgangsbetrag (100 %), der <strong>prozentsatz</strong> gibt den Anteil in Prozent an und der <strong>prozentwert</strong> nennt den konkreten Betrag dieses Anteils.</p>
        <p>Wer die Struktur <strong>grundwert prozentwert prozentsatz</strong> sicher beherrscht, kann jede Textaufgabe und Kalkulation strukturiert lösen.</p>

        <h2>Formel zur Berechnung vom Prozentwert</h2>
        <p>Ist der Gesamtbetrag bekannt und du möchtest den konkreten Anteil ermitteln, berechnest du den <strong>prozentwert</strong> mit der Formel: Prozentwert = Grundwert × Prozentsatz ÷ 100.</p>
        <p>Beispiel: Bei einem Grundwert von 150 Euro und einem Prozentsatz von 20 % beträgt der Prozentwert exakt 30 Euro.</p>

        <h2>Formel zur Berechnung vom Grundwert</h2>
        <p>Wenn dir der Teilbetrag und der prozentuale Anteil vorliegen, findest du das Ganze über die Formel: Grundwert = Prozentwert × 100 ÷ Prozentsatz.</p>
        <p>Diese Berechnung wird im Alltag häufig genutzt, um nach einem Rabatt den ursprünglichen Listenpreis eines Artikels zu ermitteln.</p>

        <h2>Formel zur Berechnung vom Prozentsatz</h2>
        <p>Möchtest du wissen, wie viel Prozent ein bestimmter Anteil vom Ganzen ausmacht, berechnest du den <strong>prozentsatz</strong> mit: Prozentsatz = Prozentwert ÷ Grundwert × 100.</p>
        <p>Achte darauf, dass Grundwert und Prozentwert dieselbe Einheit haben, damit das Ergebnis in Prozent exakt stimmt.</p>
      </section>

     {/* Internal Links */}
<div className="maintenance-1">
  <p>Weitere nützliche Prozentrechner:</p>
  <p>
    <a href="/de/prozentrechner">Prozentrechner</a>{" "}
    <a href="/de/dreisatz-prozent">Dreisatz Prozent Rechner</a>{" "}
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