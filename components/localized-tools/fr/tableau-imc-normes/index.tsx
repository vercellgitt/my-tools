"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { frTableauImcNormesFaqs } from "./faq";

const NORMES_ROWS = [
  { seuil: "< 18,5", categorie: "Insuffisance pondérale" },
  { seuil: "18,5 – 24,9", categorie: "Corpulence normale" },
  { seuil: "25,0 – 29,9", categorie: "Surpoids" },
  { seuil: "30,0 et plus", categorie: "Obésité" },
];

export default function TableauImcNormesTool() {
  const [taille, setTaille] = useState<string>("");
  const [poids, setPoids] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const tailleCm = parseFloat(taille);
  const poidsNum = parseFloat(poids);

  const tailleError = taille !== "" && (Number.isNaN(tailleCm) || tailleCm <= 0) ? "Veuillez saisir une taille valide supérieure à 0 cm." : "";
  const poidsError = poids !== "" && (Number.isNaN(poidsNum) || poidsNum <= 0) ? "Veuillez saisir un poids valide supérieur à 0 kg." : "";

  const result = useMemo(() => {
    if (Number.isNaN(tailleCm) || tailleCm <= 0 || Number.isNaN(poidsNum) || poidsNum <= 0) {
      return null;
    }
    const tailleM = tailleCm / 100;
    const imc = poidsNum / (tailleM * tailleM);
    const imcStr = imc.toFixed(1);
    const pMin = (18.5 * tailleM * tailleM).toFixed(1);
    const pMax = (24.9 * tailleM * tailleM).toFixed(1);

    let categorie = "Corpulence normale";
    let echelle = "Échelle : 18,5 – 24,9 (zone normale)";
    let interpretation = "Votre score se situe dans la zone normale adulte.";
    if (imc < 18.5) {
      categorie = "Insuffisance pondérale";
      echelle = "Échelle : < 18,5 (zone basse)";
      interpretation = "Votre score est inférieur au seuil de 18,5.";
    } else if (imc >= 25 && imc < 30) {
      categorie = "Surpoids";
      echelle = "Échelle : 25,0 – 29,9 (zone surpoids)";
      interpretation = "Votre score correspond à la zone de surpoids.";
    } else if (imc >= 30) {
      categorie = "Obésité";
      echelle = "Échelle : ≥ 30,0 (zone élevée)";
      interpretation = "Votre score est égal ou supérieur à 30,0.";
    }

    return {
      imc: imcStr,
      categorie,
      normesImc: "Normes adultes : < 18,5 | 18,5–24,9 | 25,0–29,9 | ≥ 30,0",
      echelleImc: echelle,
      poidsMinNormal: `${pMin} kg`,
      poidsMaxNormal: `${pMax} kg`,
      interpretation,
    };
  }, [tailleCm, poidsNum]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(
      `IMC: ${result.imc}\nCatégorie: ${result.categorie}\nNormes IMC: ${result.normesImc}\nÉchelle IMC: ${result.echelleImc}\nPoids minimum normal: ${result.poidsMinNormal}\nPoids maximum normal: ${result.poidsMaxNormal}\nInterprétation: ${result.interpretation}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setTaille(""); setPoids(""); setCopied(false);
  };

  return (
    <section className="tableau-imc-1" aria-label="Tableau IMC et normes">
      <div className="tableau-imc-2">
        <h1 className="tableau-imc-3">Tableau IMC : Normes, Échelle de Référence et Seuils de Poids</h1>
        <p className="tableau-imc-4">
          Consultez le tableau imc et les normes de référence à partir de votre taille et de votre poids. Que vous cherchiez tableau indice masse corporelle, indice de masse corporelle normal ou normes imc, l'outil calcule automatiquement votre score.
        </p>
        <p className="tableau-imc-4">
          Visualisez immédiatement votre catégorie, l'échelle imc et votre plage de poids normal.
        </p>
        <div className="tableau-imc-5" role="alert">
          <strong>Avertissement important :</strong> La classification standard de l'IMC concerne les adultes. Elle ne s'applique pas aux enfants et adolescents ni aux femmes enceintes.
        </div>
        <div className="tableau-imc-6">
          <div className="tableau-imc-7">
            <div className="tableau-imc-8">
              <label htmlFor="tab-taille" className="tableau-imc-9">Taille (cm)</label>
              <input id="tab-taille" type="number" step="any" min="1" placeholder="Ex. : 170" value={taille} onChange={(e) => setTaille(e.target.value)} className="tableau-imc-10" />
              {tailleError && <p className="tableau-imc-12">{tailleError}</p>}
            </div>
            <div className="tableau-imc-8">
              <label htmlFor="tab-poids" className="tableau-imc-9">Poids (kg)</label>
              <input id="tab-poids" type="number" step="any" min="1" placeholder="Ex. : 68" value={poids} onChange={(e) => setPoids(e.target.value)} className="tableau-imc-10" />
              {poidsError && <p className="tableau-imc-12">{poidsError}</p>}
            </div>
          </div>
          {result && (
            <div className="tableau-imc-13" aria-live="polite">
              <div className="tableau-imc-14">
                <div className="tableau-imc-15"><p className="tableau-imc-16">IMC</p><p className="tableau-imc-17">{result.imc}</p></div>
                <div className="tableau-imc-15"><p className="tableau-imc-16">Catégorie</p><p className="tableau-imc-17">{result.categorie}</p></div>
                <div className="tableau-imc-15"><p className="tableau-imc-16">Normes IMC</p><p className="tableau-imc-17">{result.normesImc}</p></div>
                <div className="tableau-imc-15"><p className="tableau-imc-16">Échelle IMC</p><p className="tableau-imc-17">{result.echelleImc}</p></div>
                <div className="tableau-imc-15"><p className="tableau-imc-16">Poids minimum normal</p><p className="tableau-imc-17">{result.poidsMinNormal}</p></div>
                <div className="tableau-imc-15"><p className="tableau-imc-16">Poids maximum normal</p><p className="tableau-imc-17">{result.poidsMaxNormal}</p></div>
                <div className="tableau-imc-15"><p className="tableau-imc-16">Interprétation</p><p className="tableau-imc-17">{result.interpretation}</p></div>
              </div>
              <div className="tableau-imc-15">
                <p className="tableau-imc-16">Tableau IMC</p>
                <table className="tableau-imc-30">
                  <thead>
                    <tr><th>Seuils IMC</th><th>Catégorie</th></tr>
                  </thead>
                  <tbody>
                    {NORMES_ROWS.map((r) => (
                      <tr key={r.categorie}><td>{r.seuil}</td><td>{r.categorie}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="tableau-imc-18">
                <button type="button" onClick={handleCopy} className="tableau-imc-19">Copier le résultat</button>
                <button type="button" onClick={handleReset} className="tableau-imc-20">Réinitialiser</button>
                {copied && <span className="tableau-imc-21">Résultat copié.</span>}
              </div>
            </div>
          )}
        </div>
        <div className="tableau-imc-22">
          <svg width="520" height="78" viewBox="0 0 520 78" role="img" aria-label="Échelle visuelle des normes IMC chez l'adulte" style={{ maxWidth: "100%", height: "auto" }}>
            <rect x="20" y="16" width="120" height="22" fill="#2563eb" />
            <rect x="140" y="16" width="130" height="22" fill="#15803d" />
            <rect x="270" y="16" width="120" height="22" fill="#d97706" />
            <rect x="390" y="16" width="110" height="22" fill="#b91c1c" />
            <text x="260" y="58" fill="#0f172a" fontSize="11" textAnchor="middle">Tableau et échelle de référence adulte</text>
          </svg>
        </div>
        <h2 className="tableau-imc-23">Tableau imc et normes imc</h2>
        <p className="tableau-imc-4">Tableau imc, tableau indice masse corporelle, normes imc, norme imc, imc norme et imc normale classent les scores adultes.</p>
        <p className="tableau-imc-4">Les termes tableau imc femme, tableau imc homme, imc femme tableau et imc homme tableau sont fréquents.</p>
        <h2 className="tableau-imc-23">Surpoids et obésité : imc et surpoids et imc obésité</h2>
        <p className="tableau-imc-4">Imc et surpoids, imc surpoid, surpoids indice masse corporelle, imc obésité et imc et obesite désignent les seuils supérieurs.</p>
        <p className="tableau-imc-4">Un avis médical aide à contextualiser tout écart.</p>
        <h2 className="tableau-imc-23">Échelle imc et bornes normales</h2>
        <p className="tableau-imc-4">Échelle imc ou echelle imc aide à situer votre score et votre plage de poids normal.</p>
        <p className="tableau-imc-4">La régularité des habitudes reste essentielle.</p>
        <h2 className="tableau-imc-23">Accès rapide et gratuit</h2>
        <p className="tableau-imc-4">Saisissez taille et poids pour afficher le tableau et copier votre résumé.</p>
        <p className="tableau-imc-4">Outil informatif sans stockage de données.</p>


        <div className="maintenance-1">
          <p>Outils et guides complémentaires :</p>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/indice-de-masse-corporelle">Indice de Masse Corporelle (IMC)</a>
                <a href="/fr/imc-femme">IMC Femme et Indicateur Abdominal</a>
                <a href="/fr/imc-homme">IMC Homme et Analyse Adulte</a>
                <a href="/fr/imc-enfant-adolescent">IMC Enfant et Courbe de Croissance</a>
                <a href="/fr/calculateur-poids-ideal">Calculateur Poids Idéal par Formules</a>
                <a href="/fr/formule-calcul-imc">Formule et Calcul Détaillé de l'IMC</a>
              `),
            }}
          />
        </div>
        <div className="tableau-imc-24">
          <h2 className="tableau-imc-25">Questions fréquentes (FAQ)</h2>
          {frTableauImcNormesFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="tableau-imc-26">
                <h3 className="tableau-imc-27">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="tableau-imc-28"
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="tableau-imc-29">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

