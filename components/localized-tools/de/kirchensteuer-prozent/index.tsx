"use client";

import { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { deKirchensteuerProzentFaqs } from "./faq";

const MODE = "church" as const;

const fmt = (n: number) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 6 }).format(n);
const num = (s: string) => s.trim() === "" ? NaN : Number(s.replace(",", "."));

export default function DeKirchensteuerProzentTool() {
  const [a, setA] = useState("4500");
  const [b, setB] = useState("9");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const result = useMemo(() => {
    const x = num(a), y = num(b);
    if ([x, y].some(v => !Number.isFinite(v))) return null;
    if (x < 0 || y < 0) return { error: "Bitte nur positive Werte eingeben." };
    return {
      lines: [
        `Geschätzte Kirchensteuer: ${fmt(x * y / 100)} €`,
        `Bemessungsgrundlage: ${fmt(x)} €`,
        `Angenommener Satz: ${fmt(y)} %`
      ],
      note: "Vereinfachte Schätzung auf Basis der eingegebenen Einkommensteuer, keine Steuerberatung."
    };
  }, [a, b]);

  const filteredFaqs = deKirchensteuerProzentFaqs.filter((item: { question: string; answer: string }) =>
    item.question.toLocaleLowerCase("de").includes(faqSearch.toLocaleLowerCase("de"))
  );

  return (
    <main className="de-percent-tool kirchensteuer-prozent">
      <header className="de-percent-hero">
        <h1>Kirchensteuer Prozent Rechner – Online berechnen</h1>
      </header>

      <section className="de-percent-calculator" aria-labelledby="calculator-title">
        <div className="de-percent-card-heading">
          <div><span className="de-percent-kicker">ONLINE-RECHNER</span><h2 id="calculator-title">Kirchensteuer schätzen</h2></div>
          <span className="de-percent-symbol" aria-hidden="true">%</span>
        </div>
        <div className="de-percent-input-grid">
          <label>Festgesetzte Einkommensteuer (€)<input inputMode="decimal" type="text" value={a} onChange={e => setA(e.target.value)} aria-label="Festgesetzte Einkommensteuer (€)" /></label>
          <label>Kirchensteuersatz (%)<input inputMode="decimal" type="text" value={b} onChange={e => setB(e.target.value)} aria-label="Kirchensteuersatz (%)" /></label>
          <p className="de-percent-hint">Übliche Richtwerte: 8 % in Bayern und Baden-Württemberg, sonst meist 9 %.</p>
        </div>
        <div className="de-percent-result" aria-live="polite" aria-atomic="true">
          <h3>Dein Ergebnis</h3>
          {result && "error" in result ? <p className="de-percent-error" role="alert">{result.error}</p> :
            result && "lines" in result ? <ul>{result.lines.map((line: string, i: number) => <li key={i}>{line}</li>)}</ul> :
              <p>Gib gültige Zahlen ein, um das Ergebnis zu sehen.</p>}
          {result && "note" in result && <small>{result.note}</small>}
        </div>
        <button type="button" className="de-percent-reset" onClick={() => { setA("4500"); setB("9"); }}>Beispielwerte zurücksetzen</button>
      </section>

      <section className="de-percent-copy">
        <p>Mit diesem kostenlosen Rechner kannst du deine <strong>kirchensteuer prozent</strong> schnell und unkompliziert abschätzen. Trage einfach deine festgesetzte Einkommensteuer oder Lohnsteuer sowie den geltenden Steuersatz ein, um den voraussichtlichen Betrag direkt im Browser zu ermitteln.</p>
        <p>Da die Kirchensteuer in Deutschland als Zuschlagsteuer auf die Einkommensteuer erhoben wird, liefert dir die Prozentberechnung sofort eine verlässliche Orientierung für deine Steuerplanung.</p>

        <h2>Wie hoch ist die Kirchensteuer Prozent nach Bundesland?</h2>
        <p>In Deutschland richtet sich die Höhe der <strong>kirchensteuer prozent</strong> nach deinem Wohnsitz-Bundesland. In Bayern und Baden-Württemberg gilt ein ermäßigter Steuersatz von 8 Prozent der Einkommensteuer.</p>
        <p>In allen übrigen 14 Bundesländern – darunter Nordrhein-Westfalen, Hessen, Berlin oder Niedersachsen – beträgt der reguläre Satz 9 Prozent.</p>

        <h2>Bemessungsgrundlage richtig verstehen</h2>
        <p>Ein häufiger Irrtum besteht darin, den Steuersatz direkt auf das gesamte Bruttoeinkommen anzuwenden. Tatsächlich wird die Kirchensteuer jedoch ausschließlich prozentual auf die festgesetzte Einkommensteuer beziehungsweise Lohnsteuer berechnet.</p>
        <p>Zusätzlich können Kinderfreibeträge die Bemessungsgrundlage für die Kirchensteuer weiter reduzieren, selbst wenn beim Einkommensteuerbescheid das Kindergeld günstiger war.</p>

        <h2>Kirchensteuer auf Kapitalerträge (Abgeltungsteuer)</h2>
        <p>Auch auf Zinsen, Dividenden und Kursgewinne fällt Kirchensteuer an, sofern du Mitglied einer steuererhebenden Religionsgemeinschaft bist. Hierbei reduziert sich die Abgeltungsteuer leicht durch den sogenannten Sonderausgabenabzug.</p>
        <p>Banken führen diesen Betrag bei vorliegendem Kirchensteuerabzugsmerkmal (KiStAM) automatisch ab.</p>

        <h2>Hinweise zur Kappung und Steuererklärung</h2>
        <p>In vielen Bundesländern gibt es eine sogenannte Kirchensteuerkappung, die den Betrag bei sehr hohen Einkommen auf einen bestimmten Prozentsatz des zu versteuernden Einkommens begrenzt.</p>
        <p>Zudem kannst du gezahlte Kirchensteuer in deiner Einkommensteuererklärung unbegrenzt als Sonderausgabe absetzen. Für verbindliche Berechnungen prüfe bitte deinen Steuerbescheid oder konsultiere eine Steuerberatung.</p>
      </section>

{/* Internal Links */}
<div className="maintenance-1">
  <p>Weitere nützliche Prozentrechner:</p>
  <p>
    <a href="/de/prozentrechner">Prozentrechner</a>{" "}
    <a href="/de/prozentwert-grundwert-prozentsatz">Prozentwert, Grundwert und Prozentsatz berechnen</a>{" "}
    <a href="/de/dreisatz-prozent">Dreisatz Prozent Rechner</a>{" "}
    <a href="/de/taschenrechner-prozentrechnung">Taschenrechner Prozentrechnung</a>{" "}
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