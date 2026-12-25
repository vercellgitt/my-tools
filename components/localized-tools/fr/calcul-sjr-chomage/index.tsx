"use client";
import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculSjrChomageFaqs } from "./faq";
import "./style.css";

export default function ToolComponent() {
  const [salaires, set_salaires] = useState("");
  const [primes, set_primes] = useState("");
  const [joursPeriode, set_joursPeriode] = useState("");
  const [age, set_age] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => ({
    salaires: !salaires || Number(salaires) <= 0 ? "Veuillez saisir les salaires bruts." : "",
    primes: primes === "" || Number(primes) < 0 ? "Veuillez saisir les primes (0 ou plus)." : "",
    joursPeriode: !joursPeriode || Number(joursPeriode) <= 0 ? "Veuillez saisir le nombre de jours." : "",
    age: !age || Number(age) < 16 ? "Veuillez saisir votre âge." : "",
  }), [salaires, primes, joursPeriode, age]);

  const isValid = Object.values(errors).every((e) => e === "");

  const result = useMemo(() => {
    if (!isValid) return null;
    const sjr = (Number(salaires) + Number(primes)) / Number(joursPeriode);
    const are1 = sjr * 0.404 + 13.11;
    const are2 = sjr * 0.57;
    const areBrute = Math.max(are1, are2);
    const areNette = areBrute * 0.93;
    const mensuelle = areNette * 30;
    const dureeMois = Number(age) >= 55 ? 27 : 18;
    return { sjr, areBrute, areNette, mensuelle, dureeMois };
  }, [isValid, salaires, primes, joursPeriode, age]);

  const handleReset = () => {
    set_salaires("");
    set_primes("");
    set_joursPeriode("");
    set_age("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="sjr-chomage-1">
      <h1 className="sjr-chomage-2">Calcul SJR Chômage – Simulateur Salaire Journalier et ARE</h1>

      <div className="sjr-chomage-3">
        <div className="sjr-chomage-4">
          <label className="sjr-chomage-5" htmlFor="sjr-chomage-salaires">Salaires bruts totaux sur la période (€)</label>
          <input id="sjr-chomage-salaires" type="number" className="sjr-chomage-6" value={salaires} onChange={(e) => set_salaires(e.target.value)} placeholder="Ex: 36000" />
          {errors.salaires && <p className="sjr-chomage-7">{errors.salaires}</p>}
        </div>
        <div className="sjr-chomage-4">
          <label className="sjr-chomage-5" htmlFor="sjr-chomage-primes">Primes (€)</label>
          <input id="sjr-chomage-primes" type="number" className="sjr-chomage-6" value={primes} onChange={(e) => set_primes(e.target.value)} placeholder="Ex: 0" />
          {errors.primes && <p className="sjr-chomage-7">{errors.primes}</p>}
        </div>
        <div className="sjr-chomage-4">
          <label className="sjr-chomage-5" htmlFor="sjr-chomage-joursPeriode">Nombre de jours calendaires de référence</label>
          <input id="sjr-chomage-joursPeriode" type="number" className="sjr-chomage-6" value={joursPeriode} onChange={(e) => set_joursPeriode(e.target.value)} placeholder="Ex: 365" />
          {errors.joursPeriode && <p className="sjr-chomage-7">{errors.joursPeriode}</p>}
        </div>
        <div className="sjr-chomage-4">
          <label className="sjr-chomage-5" htmlFor="sjr-chomage-age">Âge</label>
          <input id="sjr-chomage-age" type="number" className="sjr-chomage-6" value={age} onChange={(e) => set_age(e.target.value)} placeholder="Ex: 35" />
          {errors.age && <p className="sjr-chomage-7">{errors.age}</p>}
        </div>
      </div>

      {result && (
        <div className="sjr-chomage-8" role="region" aria-label="Résultats de la simulation">
          <p className="sjr-chomage-9">Résultats estimés</p>
          <div className="sjr-chomage-10">
            <div className="sjr-chomage-11"><span className="sjr-chomage-12">SJR Chômage</span><span className="sjr-chomage-13">{result.sjr.toFixed(2)} €</span></div>
            <div className="sjr-chomage-11"><span className="sjr-chomage-12">ARE brute / jour</span><span className="sjr-chomage-13">{result.areBrute.toFixed(2)} €</span></div>
            <div className="sjr-chomage-11"><span className="sjr-chomage-12">ARE nette estimée / jour</span><span className="sjr-chomage-13">{result.areNette.toFixed(2)} €</span></div>
            <div className="sjr-chomage-11"><span className="sjr-chomage-12">Allocation mensuelle nette</span><span className="sjr-chomage-13">{result.mensuelle.toFixed(2)} €</span></div>
            <div className="sjr-chomage-11"><span className="sjr-chomage-12">Durée max estimée</span><span className="sjr-chomage-13">{result.dureeMois} mois</span></div>
          </div>
          <div className="sjr-chomage-14">
            <button type="button" className="sjr-chomage-15" onClick={handleCopy}>{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" className="sjr-chomage-15" onClick={() => window.print()}>Imprimer</button>
            <button type="button" className="sjr-chomage-16" onClick={handleReset}>Réinitialiser</button>
          </div>
        </div>
      )}

      <div className="sjr-chomage-17">
        <p className="sjr-chomage-19">Le calcul sjr chômage permet d'estimer votre allocation d'aide au retour à l'emploi (ARE) selon les formules France Travail.</p>
        <h2 className="sjr-chomage-18">Formule de l'allocation ARE</h2>
        <p className="sjr-chomage-19">L'allocation journalière brute correspond au montant le plus élevé entre 40,4 % du SJR + partie fixe et 57 % du SJR.</p>
      </div>

      {/* Internal and Links */}
      <div className="maintenance-1">
        <p>Ces calculatrices et outils peuvent également vous être utiles :</p>
        <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(`
        <a href="/fr/calculatrice-age">
          Calculatrice d'âge
        </a>
        <a href="/fr/indice-de-masse-corporelle">
          Calculatrice d'indice de masse corporelle
        </a>
        <a href="/fr/imc-femme">
          IMC femme
        </a>
        <a href="/fr/imc-homme">
          IMC homme
        </a>
        <a href="/fr/imc-enfant-adolescent">
          IMC enfant et adolescent
        </a>
        <a href="/fr/calculateur-poids-ideal">
          Calculateur de poids idéal
        </a>
        <a href="/fr/formule-calcul-imc">
          Formule de calcul de l'IMC
        </a>
        <a href="/fr/calcul-de-temps-de-travail">
          Calcul de temps de travail
        </a>
        <a href="/fr/calculateur-temps">
          Calculateur de temps
        </a>
        <a href="/fr/nombre-de-jour-entre-deux-dates">
          Nombre de jours entre deux dates
        </a>
        <a href="/fr/calculer-les-jours-ouvrables">
          Calculer les jours ouvrables
        </a>
        <a href="/fr/calculateur-ijss-maladie">
          Calculateur IJSS Maladie
        </a>
        <a href="/fr/calcul-salaire-journalier-reference">
          Calcul SJR Maladie
        </a>
        <a href="/fr/simulateur-ijss-brut-en-net">
          Simulateur IJSS Brut en Net
        </a>
        <a href="/fr/calcul-indemnites-journalieres-msa">
          Calcul Indemnités Journalières MSA
        </a>
        <a href="/fr/calcul-tjm">
          Calcul TJM en Salaire
        </a>
        <a href="/fr/calcul-aah-indemnites-journalieres">
          Calcul AAH et Indemnités Journalières
        </a>
        `) }} />
      </div>

      <div className="sjr-chomage-26">
        <h2 className="sjr-chomage-18">Questions fréquentes (FAQ)</h2>
        {frCalculSjrChomageFaqs.map((faq, idx) => (
          <div key={idx} className="sjr-chomage-27">
            <h3 className="sjr-chomage-28">
              <button type="button" className="sjr-chomage-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="sjr-chomage-30">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
