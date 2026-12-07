"use client";

import { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { deProzentrechnerFaqs } from "./faq";

const MODE = "basic" as const;

const fmt = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 }).format(n);
const num = (s: string) => s.trim() === "" ? NaN : Number(s.replace(",", "."));

export default function DeProzentrechnerTool() {
  const [a, setA] = useState("150");
  const [b, setB] = useState("20");
  const [c, setC] = useState("30");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const result = useMemo(() => {
    const x = num(a), y = num(b), z = num(c);
    if ([x, y, z].some(v => !Number.isFinite(v))) return null;
    if (y === 0) return { error: "Der Grundwert darf nicht 0 sein." };
    return {
      lines: [
        `Prozentwert: ${fmt(x * y / 100)}`,
        `Prozentsatz aus Teilwert: ${fmt(z / x * 100)} %`,
        `Grundwert aus Teilwert und Satz: ${fmt(z * 100 / y)}`
      ]
    };
  }, [a, b, c]);

  const filteredFaqs = deProzentrechnerFaqs.filter((item: { question: string; answer: string }) =>
    item.question.toLocaleLowerCase("de").includes(faqSearch.toLocaleLowerCase("de"))
  );

  return (
    <main className="de-percent-tool prozentrechner">
      <header className="de-percent-hero">
        <h1>Prozentrechner Online – Prozentrechnung schnell berechnen</h1>
      </header>

      <section className="de-percent-calculator" aria-labelledby="calculator-title">
        <div className="de-percent-card-heading">
          <div><span className="de-percent-kicker">ONLINE-RECHNER</span><h2 id="calculator-title">Prozent direkt berechnen</h2></div>
          <span className="de-percent-symbol" aria-hidden="true">%</span>
        </div>
        <div className="de-percent-input-grid">
          <label>Grundwert<input inputMode="decimal" type="text" value={a} onChange={e => setA(e.target.value)} aria-label="Grundwert" /></label>
          <label>Prozentsatz (%)<input inputMode="decimal" type="text" value={b} onChange={e => setB(e.target.value)} aria-label="Prozentsatz (%)" /></label>
          <label>Teilwert (für Prozentsatz/Grundwert)<input inputMode="decimal" type="text" value={c} onChange={e => setC(e.target.value)} aria-label="Teilwert" /></label>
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
        <p>Mit diesem kostenlosen <strong>Prozentrechner</strong> erledigst du jede <strong>prozentrechnung</strong> und <strong>prozent rechnung</strong> sofort im Browser. Als vielseitiger <strong>rechner mit prozent</strong> unterstützt dich dieses Werkzeug dabei, <strong>prozentrechnung online</strong> ohne Formelsammlung und ohne Wartezeit durchzuführen.</p>
        <p>Egal ob du einen <strong>online prozentrechner</strong> für die Schule, einen <strong>online rechner prozent</strong> für Rabatte im Einkauf oder eine schnelle <strong>online prozentrechnung</strong> im Büro benötigst – dieser <strong>prozent rechner online</strong> berechnet <strong>prozente</strong> zuverlässig in Echtzeit.</p>
        <p>Viele Nutzer suchen nach einer unkomplizierten Hilfe zum <strong>rechnen mit prozent</strong>, zum schnellen <strong>rechnen prozent</strong> oder für eine exakte <strong>rechnung prozent</strong>. Selbst wenn du nach einer verständlichen <strong>prozentrechnung für dumme</strong> suchst, führt dich die übersichtliche Eingabe Schritt für Schritt ans Ziel.</p>

        <h2>Blitzrechner Prozent – So funktioniert die Eingabe</h2>
        <p>Unser <strong>blitzrechner prozent</strong> ist so aufgebaut, dass du ohne Vorkenntnisse sofort <strong>prozent ausrechnen</strong> und <strong>prozent rechnen</strong> kannst. Trage einfach deine bekannten Werte in die oberen Felder ein; Dezimalzahlen werden sowohl mit Komma als auch mit Punkt erkannt.</p>
        <p>Sobald du eine Zahl veränderst, aktualisiert der <strong>prozentrechner rechner</strong> alle drei Resultate parallel. Dadurch sparst du dir das manuelle Umstellen von Formeln und vermeidest typische Tippfehler bei komplexen Aufgaben.</p>

        <h2>Prozentrechner Euro (€) für Preise, Rabatte und Steuern</h2>
        <p>Im Alltag dient ein <strong>prozent rechner euro</strong> vor allem dazu, Preisnachlässe, Mehrwertsteuer oder Trinkgelder zu bestimmen. Wenn du wissen möchtest, wie viel <strong>prozent von</strong> einem Geldbetrag abgezogen oder aufgeschlagen werden, liefert dir der <strong>prozentrechner euro</strong> sofort den genauen Betrag.</p>
        <p>Auch als <strong>prozentrechner €</strong> für Gehaltserhöhungen, Zinsen oder Skonto-Abzüge eignet sich das Tool ideal. Alle Geldbeträge lassen sich übersichtlich ablesen und direkt für deine Finanzplanung übernehmen.</p>

        <h2>Rechner für Prozentrechnung im Alltag und Beruf</h2>
        <p>Ein zuverlässiger <strong>rechner für prozentrechnung</strong> hilft dir bei Statistiken, Wahlergebnissen, Mischungsverhältnissen und Preisvergleichen. Als moderner <strong>rechner prozent</strong> kombiniert das Werkzeug drei zentrale Rechenwege in einer einzigen Oberfläche.</p>
        <p>Dadurch ersetzt dieser <strong>rechner prozentrechner</strong> mehrere Einzelformulare und zeigt dir gleichzeitig den absoluten Anteil, den prozentualen Anteil sowie den ursprünglichen Ausgangswert an.</p>

        <h2>Wieviel Prozent sind es? Berechne den Prozentsatz präzise</h2>
        <p>Wenn du vor der Frage stehst, <strong>wieviel prozent sind</strong> 30 von 150, gibst du einfach beide Werte in die entsprechenden Felder ein. Mit der Funktion <strong>berechne den prozentsatz</strong> erhältst du ohne Kopfrechnen das exakte Verhältnis in Prozent.</p>
        <p>Achte bei jedem Vergleich darauf, dass Teilwert und Grundwert dieselbe Einheit besitzen. So stellst du sicher, dass deine Prozentwerte mathematisch korrekt und jederzeit nachvollziehbar bleiben.</p>
      </section>

      {/* Internal Links */}
<div className="maintenance-1">
  <p>Weitere nützliche Prozentrechner:</p>
  <p>
    <a href="/de/prozentwert-grundwert-prozentsatz">Prozentwert, Grundwert und Prozentsatz berechnen</a>{" "}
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