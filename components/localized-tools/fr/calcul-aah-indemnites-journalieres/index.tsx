"use client";
import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculAahIjFaqs } from "./faq";
import "./style.css";

export default function ToolComponent() {
  const [aahMax, set_aahMax] = useState("");
  const [ij, set_ij] = useState("");
  const [revenus, set_revenus] = useState("");
  const [periode, set_periode] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => ({
    aahMax: !aahMax || Number(aahMax) <= 0 ? "Veuillez saisir le montant de l'AAH." : "",
    ij: ij === "" || Number(ij) < 0 ? "Veuillez saisir le montant des IJ." : "",
    revenus: revenus === "" || Number(revenus) < 0 ? "Veuillez saisir les autres revenus." : "",
    periode: !periode ? "Veuillez sélectionner la période." : "",
  }), [aahMax, ij, revenus, periode]);

  const isValid = Object.values(errors).every((e) => e === "");

  const result = useMemo(() => {
    if (!isValid) return null;
    const mult = periode === "trimestrielle" ? 3 : 1;
    const totalRessources = (Number(ij) + Number(revenus)) * mult;
    const aahBase = Number(aahMax) * mult;
    const aahEstimee = Math.max(0, aahBase - totalRessources);
    const totalFinal = aahEstimee + totalRessources;
    const impact = aahBase - aahEstimee;
    return { aahEstimee, totalRessources, totalFinal, impact };
  }, [isValid, aahMax, ij, revenus, periode]);

  const handleReset = () => {
    set_aahMax("");
    set_ij("");
    set_revenus("");
    set_periode("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="aah-ij-1">
      <h1 className="aah-ij-2">Calcul AAH et Indemnités Journalières – Simulateur de cumul</h1>

      <div className="aah-ij-3">
        <div className="aah-ij-4">
          <label className="aah-ij-5" htmlFor="aah-ij-aahMax">Montant AAH à taux plein (€)</label>
          <input id="aah-ij-aahMax" type="number" className="aah-ij-6" value={aahMax} onChange={(e) => set_aahMax(e.target.value)} placeholder="Ex: 1016.05" />
          {errors.aahMax && <p className="aah-ij-7">{errors.aahMax}</p>}
        </div>
        <div className="aah-ij-4">
          <label className="aah-ij-5" htmlFor="aah-ij-ij">Indemnités journalières mensuelles (€)</label>
          <input id="aah-ij-ij" type="number" className="aah-ij-6" value={ij} onChange={(e) => set_ij(e.target.value)} placeholder="Ex: 400" />
          {errors.ij && <p className="aah-ij-7">{errors.ij}</p>}
        </div>
        <div className="aah-ij-4">
          <label className="aah-ij-5" htmlFor="aah-ij-revenus">Autres revenus mensuels (€)</label>
          <input id="aah-ij-revenus" type="number" className="aah-ij-6" value={revenus} onChange={(e) => set_revenus(e.target.value)} placeholder="Ex: 0" />
          {errors.revenus && <p className="aah-ij-7">{errors.revenus}</p>}
        </div>
        <div className="aah-ij-4">
          <label className="aah-ij-5" htmlFor="aah-ij-periode">Période de simulation</label>
          <select id="aah-ij-periode" className="aah-ij-6" value={periode} onChange={(e) => set_periode(e.target.value)}>
            <option value="">Sélectionner...</option>
            <option value="mensuelle">Mensuelle</option>
            <option value="trimestrielle">Trimestrielle</option>
          </select>
          {errors.periode && <p className="aah-ij-7">{errors.periode}</p>}
        </div>
      </div>

      {result && (
        <div className="aah-ij-8" role="region" aria-label="Résultats de la simulation">
          <p className="aah-ij-9">Résultats estimés</p>
          <div className="aah-ij-10">
            <div className="aah-ij-11"><span className="aah-ij-12">AAH estimée</span><span className="aah-ij-13">{result.aahEstimee.toFixed(2)} €</span></div>
            <div className="aah-ij-11"><span className="aah-ij-12">Ressources retenues</span><span className="aah-ij-13">{result.totalRessources.toFixed(2)} €</span></div>
            <div className="aah-ij-11"><span className="aah-ij-12">Impact sur l'AAH</span><span className="aah-ij-13">{result.impact.toFixed(2)} €</span></div>
            <div className="aah-ij-11"><span className="aah-ij-12">Total mensuel / trimestriel</span><span className="aah-ij-13">{result.totalFinal.toFixed(2)} €</span></div>
          </div>
          <div className="aah-ij-14">
            <button type="button" className="aah-ij-15" onClick={handleCopy}>{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" className="aah-ij-15" onClick={() => window.print()}>Imprimer</button>
            <button type="button" className="aah-ij-16" onClick={handleReset}>Réinitialiser</button>
          </div>
        </div>
      )}

      <div className="aah-ij-17">
        <p className="aah-ij-19">Ce simulateur réalise le calcul aah et indemnités journalières afin d'estimer l'impact de vos IJ sur le montant de votre allocation adulte handicapé.</p>
        <h2 className="aah-ij-18">Cumul AAH et IJSS</h2>
        <p className="aah-ij-19">Comparez votre simulation mensuelle et trimestrielle pour anticiper vos ressources globales retenues par la CAF.</p>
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
        <a href="/fr/calcul-sjr-chomage">
          Calcul SJR Chômage
        </a>
        <a href="/fr/calcul-tjm">
          Calcul TJM en Salaire
        </a>
        `) }} />
      </div>

      <div className="aah-ij-26">
        <h2 className="aah-ij-18">Questions fréquentes (FAQ)</h2>
        {frCalculAahIjFaqs.map((faq, idx) => (
          <div key={idx} className="aah-ij-27">
            <h3 className="aah-ij-28">
              <button type="button" className="aah-ij-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="aah-ij-30">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
