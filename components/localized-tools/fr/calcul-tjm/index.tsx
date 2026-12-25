"use client";
import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculTjmFaqs } from "./faq";
import "./style.css";

export default function ToolComponent() {
  const [tjm, set_tjm] = useState("");
  const [jours, set_jours] = useState("");
  const [fraisPro, set_fraisPro] = useState("");
  const [fraisGestion, set_fraisGestion] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => ({
    tjm: !tjm || Number(tjm) <= 0 ? "Veuillez saisir un TJM HT valide." : "",
    jours: !jours || Number(jours) <= 0 ? "Veuillez saisir le nombre de jours." : "",
    fraisPro: fraisPro === "" || Number(fraisPro) < 0 ? "Veuillez saisir les frais pro (0 ou plus)." : "",
    fraisGestion: fraisGestion === "" || Number(fraisGestion) < 0 ? "Veuillez saisir les frais de gestion." : "",
  }), [tjm, jours, fraisPro, fraisGestion]);

  const isValid = Object.values(errors).every((e) => e === "");

  const result = useMemo(() => {
    if (!isValid) return null;
    const caMensuel = Number(tjm) * Number(jours);
    const caAnnuel = caMensuel * 12;
    const gestion = caMensuel * (Number(fraisGestion) / 100);
    const resteDispo = Math.max(0, caMensuel - gestion - Number(fraisPro));
    const brut = resteDispo / 1.45;
    const net = brut * 0.78;
    const netAnnuel = net * 12;
    const cotisations = resteDispo - net;
    return { caMensuel, caAnnuel, brut, net, netAnnuel, cotisations };
  }, [isValid, tjm, jours, fraisPro, fraisGestion]);

  const handleReset = () => {
    set_tjm("");
    set_jours("");
    set_fraisPro("");
    set_fraisGestion("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="calcul-tjm-1">
      <h1 className="calcul-tjm-2">Calcul TJM en Salaire – Simulateur HT vers Salaire Net</h1>

      <div className="calcul-tjm-3">
        <div className="calcul-tjm-4">
          <label className="calcul-tjm-5" htmlFor="calcul-tjm-tjm">TJM HT (€)</label>
          <input id="calcul-tjm-tjm" type="number" className="calcul-tjm-6" value={tjm} onChange={(e) => set_tjm(e.target.value)} placeholder="Ex: 500" />
          {errors.tjm && <p className="calcul-tjm-7">{errors.tjm}</p>}
        </div>
        <div className="calcul-tjm-4">
          <label className="calcul-tjm-5" htmlFor="calcul-tjm-jours">Nombre de jours facturés / mois</label>
          <input id="calcul-tjm-jours" type="number" className="calcul-tjm-6" value={jours} onChange={(e) => set_jours(e.target.value)} placeholder="Ex: 18" />
          {errors.jours && <p className="calcul-tjm-7">{errors.jours}</p>}
        </div>
        <div className="calcul-tjm-4">
          <label className="calcul-tjm-5" htmlFor="calcul-tjm-fraisPro">Frais professionnels / mois (€)</label>
          <input id="calcul-tjm-fraisPro" type="number" className="calcul-tjm-6" value={fraisPro} onChange={(e) => set_fraisPro(e.target.value)} placeholder="Ex: 200" />
          {errors.fraisPro && <p className="calcul-tjm-7">{errors.fraisPro}</p>}
        </div>
        <div className="calcul-tjm-4">
          <label className="calcul-tjm-5" htmlFor="calcul-tjm-fraisGestion">Frais de gestion (%)</label>
          <input id="calcul-tjm-fraisGestion" type="number" className="calcul-tjm-6" value={fraisGestion} onChange={(e) => set_fraisGestion(e.target.value)} placeholder="Ex: 5" />
          {errors.fraisGestion && <p className="calcul-tjm-7">{errors.fraisGestion}</p>}
        </div>
      </div>

      {result && (
        <div className="calcul-tjm-8" role="region" aria-label="Résultats de la simulation">
          <p className="calcul-tjm-9">Résultats estimés</p>
          <div className="calcul-tjm-10">
            <div className="calcul-tjm-11"><span className="calcul-tjm-12">CA Mensuel HT</span><span className="calcul-tjm-13">{result.caMensuel.toFixed(2)} €</span></div>
            <div className="calcul-tjm-11"><span className="calcul-tjm-12">CA Annuel HT</span><span className="calcul-tjm-13">{result.caAnnuel.toFixed(2)} €</span></div>
            <div className="calcul-tjm-11"><span className="calcul-tjm-12">Salaire brut estimé</span><span className="calcul-tjm-13">{result.brut.toFixed(2)} €</span></div>
            <div className="calcul-tjm-11"><span className="calcul-tjm-12">Salaire net estimé / mois</span><span className="calcul-tjm-13">{result.net.toFixed(2)} €</span></div>
            <div className="calcul-tjm-11"><span className="calcul-tjm-12">Revenu net annuel</span><span className="calcul-tjm-13">{result.netAnnuel.toFixed(2)} €</span></div>
            <div className="calcul-tjm-11"><span className="calcul-tjm-12">Cotisations totales</span><span className="calcul-tjm-13">{result.cotisations.toFixed(2)} €</span></div>
          </div>
          <div className="calcul-tjm-14">
            <button type="button" className="calcul-tjm-15" onClick={handleCopy}>{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" className="calcul-tjm-15" onClick={() => window.print()}>Imprimer</button>
            <button type="button" className="calcul-tjm-16" onClick={handleReset}>Réinitialiser</button>
          </div>
        </div>
      )}

      <div className="calcul-tjm-17">
        <p className="calcul-tjm-19">Notre simulateur de calcul tjm convertit instantanément votre tarif journalier moyen HT en salaire net estimé en portage salarial.</p>
        <h2 className="calcul-tjm-18">Du chiffre d'affaires au salaire net</h2>
        <p className="calcul-tjm-19">Déduisez les frais de gestion et frais professionnels pour obtenir votre masse salariale disponible puis votre salaire net mensuel et annuel.</p>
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
        <a href="/fr/calcul-aah-indemnites-journalieres">
          Calcul AAH et Indemnités Journalières
        </a>
        `) }} />
      </div>

      <div className="calcul-tjm-26">
        <h2 className="calcul-tjm-18">Questions fréquentes (FAQ)</h2>
        {frCalculTjmFaqs.map((faq, idx) => (
          <div key={idx} className="calcul-tjm-27">
            <h3 className="calcul-tjm-28">
              <button type="button" className="calcul-tjm-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="calcul-tjm-30">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
