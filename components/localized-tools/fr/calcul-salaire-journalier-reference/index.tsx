"use client";
import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculSjrMaladieFaqs } from "./faq";
import "./style.css";

export default function ToolComponent() {
  const [salaires, set_salaires] = useState("");
  const [primes, set_primes] = useState("");
  const [periode, set_periode] = useState("");
  const [activite, set_activite] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => ({
    salaires: !salaires || Number(salaires) <= 0 ? "Veuillez saisir les salaires bruts." : "",
    primes: primes === "" || Number(primes) < 0 ? "Veuillez saisir le montant des primes (0 ou plus)." : "",
    periode: !periode ? "Veuillez choisir une période de référence." : "",
    activite: !activite ? "Veuillez sélectionner le type d'activité." : "",
  }), [salaires, primes, periode, activite]);

  const isValid = Object.values(errors).every((e) => e === "");

  const result = useMemo(() => {
    if (!isValid) return null;
    const totalBrut = Number(salaires) + Number(primes);
    const diviseur = periode === "12" ? 365 : 91.25;
    const sjr = totalBrut / diviseur;
    const plafondJour = (1801.8 * 1.8 * 3) / 91.25;
    const sjrPlafonne = Math.min(sjr, plafondJour);
    const ijssEstimee = sjrPlafonne * 0.5;
    return { totalBrut, sjr, sjrPlafonne, ijssEstimee, plafondJour };
  }, [isValid, salaires, primes, periode, activite]);

  const handleReset = () => {
    set_salaires("");
    set_primes("");
    set_periode("");
    set_activite("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="sjr-maladie-1">
      <h1 className="sjr-maladie-2">Calcul du Salaire Journalier de Référence – Simulateur SJR Maladie</h1>

      <div className="sjr-maladie-3">
        <div className="sjr-maladie-4">
          <label className="sjr-maladie-5" htmlFor="sjr-maladie-salaires">Salaires bruts mensuels cumulés (€)</label>
          <input id="sjr-maladie-salaires" type="number" className="sjr-maladie-6" value={salaires} onChange={(e) => set_salaires(e.target.value)} placeholder="Ex: 6000" />
          {errors.salaires && <p className="sjr-maladie-7">{errors.salaires}</p>}
        </div>
        <div className="sjr-maladie-4">
          <label className="sjr-maladie-5" htmlFor="sjr-maladie-primes">Primes incluses (€)</label>
          <input id="sjr-maladie-primes" type="number" className="sjr-maladie-6" value={primes} onChange={(e) => set_primes(e.target.value)} placeholder="Ex: 0" />
          {errors.primes && <p className="sjr-maladie-7">{errors.primes}</p>}
        </div>
        <div className="sjr-maladie-4">
          <label className="sjr-maladie-5" htmlFor="sjr-maladie-periode">Période de référence</label>
          <select id="sjr-maladie-periode" className="sjr-maladie-6" value={periode} onChange={(e) => set_periode(e.target.value)}>
            <option value="">Sélectionner...</option>
            <option value="3">3 mois (91,25 jours)</option>
            <option value="12">12 mois (365 jours)</option>
          </select>
          {errors.periode && <p className="sjr-maladie-7">{errors.periode}</p>}
        </div>
        <div className="sjr-maladie-4">
          <label className="sjr-maladie-5" htmlFor="sjr-maladie-activite">Type d'activité</label>
          <select id="sjr-maladie-activite" className="sjr-maladie-6" value={activite} onChange={(e) => set_activite(e.target.value)}>
            <option value="">Sélectionner...</option>
            <option value="continue">Continue</option>
            <option value="saisonniere">Saisonnière</option>
          </select>
          {errors.activite && <p className="sjr-maladie-7">{errors.activite}</p>}
        </div>
      </div>

      {result && (
        <div className="sjr-maladie-8" role="region" aria-label="Résultats de la simulation">
          <p className="sjr-maladie-9">Résultats estimés</p>
          <div className="sjr-maladie-10">
            <div className="sjr-maladie-11"><span className="sjr-maladie-12">Salaire brut de référence</span><span className="sjr-maladie-13">{result.totalBrut.toFixed(2)} €</span></div>
            <div className="sjr-maladie-11"><span className="sjr-maladie-12">SJR (sans plafond)</span><span className="sjr-maladie-13">{result.sjr.toFixed(2)} €</span></div>
            <div className="sjr-maladie-11"><span className="sjr-maladie-12">SJR plafonné</span><span className="sjr-maladie-13">{result.sjrPlafonne.toFixed(2)} €</span></div>
            <div className="sjr-maladie-11"><span className="sjr-maladie-12">IJSS brute estimée / jour</span><span className="sjr-maladie-13">{result.ijssEstimee.toFixed(2)} €</span></div>
          </div>
          <div className="sjr-maladie-14">
            <button type="button" className="sjr-maladie-15" onClick={handleCopy}>{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" className="sjr-maladie-15" onClick={() => window.print()}>Imprimer</button>
            <button type="button" className="sjr-maladie-16" onClick={handleReset}>Réinitialiser</button>
          </div>
        </div>
      )}

      <div className="sjr-maladie-17">
        <p className="sjr-maladie-19">Le calcul du salaire journalier de référence permet de déterminer la base exacte utilisée par la CPAM pour vos indemnités journalières.</p>
        <h2 className="sjr-maladie-18">Comment calculer le SJR ?</h2>
        <p className="sjr-maladie-19">Divisez le total des salaires bruts et primes soumises à cotisations par 91,25 pour une période de 3 mois ou par 365 pour 12 mois.</p>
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
        <a href="/fr/simulateur-ijss-brut-en-net">
          Simulateur IJSS Brut en Net
        </a>
        <a href="/fr/calcul-indemnites-journalieres-msa">
          Calcul Indemnités Journalières MSA
        </a>
        <a href="/fr/calcul-sjr-chomage">
          Calcul SJR Chômage
        </a>
        <a href="/fr/calcul-tjm">
          Calcul TJM en Salaire
        </a>
        <a href="/fr/calcul-aah-indemnites-journalieres">
          Calcul AAH et Indemnités Journalières
        </a>
        `) }} />
      </div>

      <div className="sjr-maladie-26">
        <h2 className="sjr-maladie-18">Questions fréquentes (FAQ)</h2>
        {frCalculSjrMaladieFaqs.map((faq, idx) => (
          <div key={idx} className="sjr-maladie-27">
            <h3 className="sjr-maladie-28">
              <button type="button" className="sjr-maladie-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="sjr-maladie-30">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
