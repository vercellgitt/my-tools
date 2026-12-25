"use client";
import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculIjMsaFaqs } from "./faq";
import "./style.css";

export default function ToolComponent() {
  const [statut, set_statut] = useState("");
  const [revenu, set_revenu] = useState("");
  const [duree, set_duree] = useState("");
  const [carence, set_carence] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => ({
    statut: !statut ? "Veuillez sélectionner un régime agricole." : "",
    revenu: !revenu || Number(revenu) <= 0 ? "Veuillez saisir un montant valide." : "",
    duree: !duree || Number(duree) <= 0 ? "Veuillez saisir la durée en jours." : "",
    carence: carence === "" || Number(carence) < 0 ? "Veuillez saisir le délai de carence." : "",
  }), [statut, revenu, duree, carence]);

  const isValid = Object.values(errors).every((e) => e === "");

  const result = useMemo(() => {
    if (!isValid) return null;
    const joursIndemnises = Math.max(0, Number(duree) - Number(carence));
    const ijBrute = statut === "salarie" ? (Number(revenu) / 91.25) * 0.5 : 24.44;
    const ijNette = ijBrute * 0.933;
    const total = ijNette * joursIndemnises;
    return { ijBrute, ijNette, joursIndemnises, total };
  }, [isValid, statut, revenu, duree, carence]);

  const handleReset = () => {
    set_statut("");
    set_revenu("");
    set_duree("");
    set_carence("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ij-msa-1">
      <h1 className="ij-msa-2">Calcul Indemnités Journalières MSA – Simulateur agricole gratuit</h1>

      <div className="ij-msa-3">
        <div className="ij-msa-4">
          <label className="ij-msa-5" htmlFor="ij-msa-statut">Régime agricole</label>
          <select id="ij-msa-statut" className="ij-msa-6" value={statut} onChange={(e) => set_statut(e.target.value)}>
            <option value="">Sélectionner...</option>
            <option value="salarie">Salarié agricole</option>
            <option value="non_salarie">Non-salarié agricole (AMEXA)</option>
          </select>
          {errors.statut && <p className="ij-msa-7">{errors.statut}</p>}
        </div>
        <div className="ij-msa-4">
          <label className="ij-msa-5" htmlFor="ij-msa-revenu">Salaire 3 mois ou revenu de référence (€)</label>
          <input id="ij-msa-revenu" type="number" className="ij-msa-6" value={revenu} onChange={(e) => set_revenu(e.target.value)} placeholder="Ex: 5400" />
          {errors.revenu && <p className="ij-msa-7">{errors.revenu}</p>}
        </div>
        <div className="ij-msa-4">
          <label className="ij-msa-5" htmlFor="ij-msa-duree">Durée de l'arrêt (jours)</label>
          <input id="ij-msa-duree" type="number" className="ij-msa-6" value={duree} onChange={(e) => set_duree(e.target.value)} placeholder="Ex: 14" />
          {errors.duree && <p className="ij-msa-7">{errors.duree}</p>}
        </div>
        <div className="ij-msa-4">
          <label className="ij-msa-5" htmlFor="ij-msa-carence">Délai de carence applicable (jours)</label>
          <input id="ij-msa-carence" type="number" className="ij-msa-6" value={carence} onChange={(e) => set_carence(e.target.value)} placeholder="Ex: 3" />
          {errors.carence && <p className="ij-msa-7">{errors.carence}</p>}
        </div>
      </div>

      {result && (
        <div className="ij-msa-8" role="region" aria-label="Résultats de la simulation">
          <p className="ij-msa-9">Résultats estimés</p>
          <div className="ij-msa-10">
            <div className="ij-msa-11"><span className="ij-msa-12">IJ brute estimée / jour</span><span className="ij-msa-13">{result.ijBrute.toFixed(2)} €</span></div>
            <div className="ij-msa-11"><span className="ij-msa-12">IJ nette estimée / jour</span><span className="ij-msa-13">{result.ijNette.toFixed(2)} €</span></div>
            <div className="ij-msa-11"><span className="ij-msa-12">Jours indemnisés</span><span className="ij-msa-13">{result.joursIndemnises} j</span></div>
            <div className="ij-msa-11"><span className="ij-msa-12">Total net estimé</span><span className="ij-msa-13">{result.total.toFixed(2)} €</span></div>
          </div>
          <div className="ij-msa-14">
            <button type="button" className="ij-msa-15" onClick={handleCopy}>{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" className="ij-msa-15" onClick={() => window.print()}>Imprimer</button>
            <button type="button" className="ij-msa-16" onClick={handleReset}>Réinitialiser</button>
          </div>
        </div>
      )}

      <div className="ij-msa-17">
        <p className="ij-msa-19">Ce simulateur réalise le calcul indemnités journalières MSA pour les salariés agricoles et les exploitants non-salariés.</p>
        <h2 className="ij-msa-18">Spécificités du régime agricole</h2>
        <p className="ij-msa-19">Les règles d'indemnisation MSA varient selon votre statut : salarié agricole ou non-salarié (AMEXA).</p>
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

      <div className="ij-msa-26">
        <h2 className="ij-msa-18">Questions fréquentes (FAQ)</h2>
        {frCalculIjMsaFaqs.map((faq, idx) => (
          <div key={idx} className="ij-msa-27">
            <h3 className="ij-msa-28">
              <button type="button" className="ij-msa-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="ij-msa-30">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
