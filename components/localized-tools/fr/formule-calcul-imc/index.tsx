"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { frFormuleCalculImcFaqs } from "./faq";

export default function FormuleCalculImcTool() {
  const [poids, setPoids] = useState<string>("");
  const [taille, setTaille] = useState<string>("");
  const [unite, setUnite] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const poidsNum = parseFloat(poids);
  const tailleNum = parseFloat(taille);

  const poidsError = poids !== "" && (Number.isNaN(poidsNum) || poidsNum <= 0) ? "Veuillez saisir un poids valide supérieur à 0." : "";
  const tailleError = taille !== "" && (Number.isNaN(tailleNum) || tailleNum <= 0) ? "Veuillez saisir une taille valide supérieure à 0." : "";
  const uniteError = unite === "" && (poids !== "" || taille !== "") ? "Veuillez sélectionner l'unité de mesure." : "";

  const result = useMemo(() => {
    if (unite === "" || Number.isNaN(poidsNum) || poidsNum <= 0 || Number.isNaN(tailleNum) || tailleNum <= 0) {
      return null;
    }
    let imc = 0;
    let formuleImc = "";
    let calculDetaille = "";
    let exempleCalcul = "";
    if (unite === "metrique") {
      const m = tailleNum / 100;
      const sq = m * m;
      imc = poidsNum / sq;
      formuleImc = "IMC = Poids (kg) / [Taille (m)]²";
      calculDetaille = `Taille en m : ${tailleNum} / 100 = ${m.toFixed(2)} m ; carré : ${sq.toFixed(4)} ; ${poidsNum} / ${sq.toFixed(4)} = ${imc.toFixed(2)}`;
      exempleCalcul = "Exemple : 70 kg / (1,75 m)² = 70 / 3,0625 = 22,86";
    } else {
      const sqIn = tailleNum * tailleNum;
      imc = (poidsNum * 703) / sqIn;
      formuleImc = "IMC = [Poids (lb) × 703] / [Taille (po)]²";
      calculDetaille = `${poidsNum} × 703 = ${(poidsNum * 703).toFixed(1)} ; ${tailleNum}² = ${sqIn.toFixed(2)} ; résultat = ${imc.toFixed(2)}`;
      exempleCalcul = "Exemple : (154 lb × 703) / (69 po)² = 108262 / 4761 = 22,74";
    }
    const imcArr = imc.toFixed(1);
    const categorie = imc < 18.5 ? "Insuffisance pondérale (< 18,5)" : imc < 25 ? "Corpulence normale (18,5 – 24,9)" : imc < 30 ? "Surpoids (25,0 – 29,9)" : "Obésité (≥ 30,0)";

    return {
      imc: imcArr,
      formuleImc,
      calculDetaille,
      resultat: `${imcArr} (précision : ${imc.toFixed(2)})`,
      categorie,
      exempleCalcul,
    };
  }, [poidsNum, tailleNum, unite]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(
      `IMC: ${result.imc}\nFormule IMC: ${result.formuleImc}\nCalcul détaillé: ${result.calculDetaille}\nRésultat: ${result.resultat}\nCatégorie: ${result.categorie}\nExemple de calcul: ${result.exempleCalcul}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setPoids(""); setTaille(""); setUnite(""); setCopied(false);
  };

  return (
    <section className="formule-imc-1" aria-label="Formule et calcul détaillé de l'IMC">
      <div className="formule-imc-2">
        <h1 className="formule-imc-3">Indice de Masse Corporelle Formule : Explication et Calcul Pas à Pas</h1>
        <p className="formule-imc-4">
          Découvrez la indice de masse corporelle formule et le calcul indice de masse corporelle formule étape par étape. Que vous cherchiez formule calcule imc, formule imc, formule imc calcul ou formule pour imc, les étapes s'affichent automatiquement.
        </p>
        <p className="formule-imc-4">
          Vérifiez le calcul détaillé, le résultat et un exemple concret dès que vos saisies sont complètes.
        </p>
        <div className="formule-imc-5" role="alert">
          <strong>Avertissement important :</strong> La classification standard de l'IMC concerne les adultes. Elle ne s'applique pas aux enfants et adolescents ni aux femmes enceintes.
        </div>
        <div className="formule-imc-6">
          <div className="formule-imc-7">
            <div className="formule-imc-8">
              <label htmlFor="form-poids" className="formule-imc-9">{unite === "imperial" ? "Poids (lb)" : "Poids (kg)"}</label>
              <input id="form-poids" type="number" step="any" min="1" placeholder={unite === "imperial" ? "Ex. : 154" : "Ex. : 70"} value={poids} onChange={(e) => setPoids(e.target.value)} className="formule-imc-10" />
              {poidsError && <p className="formule-imc-12">{poidsError}</p>}
            </div>
            <div className="formule-imc-8">
              <label htmlFor="form-taille" className="formule-imc-9">{unite === "imperial" ? "Taille (pouces / in)" : "Taille (cm)"}</label>
              <input id="form-taille" type="number" step="any" min="1" placeholder={unite === "imperial" ? "Ex. : 69" : "Ex. : 175"} value={taille} onChange={(e) => setTaille(e.target.value)} className="formule-imc-10" />
              {tailleError && <p className="formule-imc-12">{tailleError}</p>}
            </div>
            <div className="formule-imc-8">
              <label htmlFor="form-unite" className="formule-imc-9">Unité de mesure</label>
              <select id="form-unite" value={unite} onChange={(e) => setUnite(e.target.value)} className="formule-imc-11">
                <option value="">Sélectionner</option>
                <option value="metrique">Métrique (kg / cm)</option>
                <option value="imperial">Impérial (lb / pouces)</option>
              </select>
              {uniteError && <p className="formule-imc-12">{uniteError}</p>}
            </div>
          </div>
          {result && (
            <div className="formule-imc-13" aria-live="polite">
              <div className="formule-imc-14">
                <div className="formule-imc-15"><p className="formule-imc-16">IMC</p><p className="formule-imc-17">{result.imc}</p></div>
                <div className="formule-imc-15"><p className="formule-imc-16">Formule IMC</p><p className="formule-imc-17">{result.formuleImc}</p></div>
                <div className="formule-imc-15"><p className="formule-imc-16">Calcul détaillé</p><p className="formule-imc-17">{result.calculDetaille}</p></div>
                <div className="formule-imc-15"><p className="formule-imc-16">Résultat</p><p className="formule-imc-17">{result.resultat}</p></div>
                <div className="formule-imc-15"><p className="formule-imc-16">Catégorie</p><p className="formule-imc-17">{result.categorie}</p></div>
                <div className="formule-imc-15"><p className="formule-imc-16">Exemple de calcul</p><p className="formule-imc-17">{result.exempleCalcul}</p></div>
              </div>
              <div className="formule-imc-18">
                <button type="button" onClick={handleCopy} className="formule-imc-19">Copier le résultat</button>
                <button type="button" onClick={handleReset} className="formule-imc-20">Réinitialiser</button>
                {copied && <span className="formule-imc-21">Résultat copié.</span>}
              </div>
            </div>
          )}
        </div>
        <div className="formule-imc-22">
          <svg width="520" height="76" viewBox="0 0 520 76" role="img" aria-label="Étapes de calcul de la formule IMC" style={{ maxWidth: "100%", height: "auto" }}>
            <rect x="20" y="16" width="145" height="24" fill="#eff6ff" stroke="#002395" />
            <text x="92" y="32" fill="#002395" fontSize="11" fontWeight="700" textAnchor="middle">1. Poids</text>
            <rect x="187" y="16" width="145" height="24" fill="#eff6ff" stroke="#002395" />
            <text x="260" y="32" fill="#002395" fontSize="11" fontWeight="700" textAnchor="middle">2. Taille²</text>
            <rect x="355" y="16" width="145" height="24" fill="#002395" />
            <text x="427" y="32" fill="#ffffff" fontSize="11" fontWeight="700" textAnchor="middle">3. Résultat IMC</text>
          </svg>
        </div>
        <h2 className="formule-imc-23">Comprendre imc calcul comment et imc calcul formule</h2>
        <p className="formule-imc-4">Imc calcul comment, imc calcul formule, imc formule calcul, calcul imc formule, calcul imc comment et bmi comment calculer expliquent la méthode pas à pas.</p>
        <p className="formule-imc-4">Chaque étape apparaît clairement dans le bloc de sortie.</p>
        <h2 className="formule-imc-23">Conversion de la taille</h2>
        <p className="formule-imc-4">Convertissez les centimètres en mètres (ex. : 170 cm = 1,70 m) avant d'élever au carré.</p>
        <p className="formule-imc-4">En système impérial, le facteur 703 ajuste les livres et pouces.</p>
        <h2 className="formule-imc-23">Interprétation éducative</h2>
        <p className="formule-imc-4">Le score est ensuite comparé aux seuils adultes à titre indicatif.</p>
        <p className="formule-imc-4">Consultez un professionnel de santé pour tout avis médical.</p>
        <h2 className="formule-imc-23">Calcul rapide et léger</h2>
        <p className="formule-imc-4">Tout s'exécute directement dans le navigateur sans dépendance externe.</p>
        <p className="formule-imc-4">Utilisez Copier le résultat ou Réinitialiser à tout moment.</p>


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
                <a href="/fr/tableau-imc-normes">Tableau IMC et Normes de Référence</a>
              `),
            }}
          />
        </div>
        <div className="formule-imc-24">
          <h2 className="formule-imc-25">Questions fréquentes (FAQ)</h2>
          {frFormuleCalculImcFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="formule-imc-26">
                <h3 className="formule-imc-27">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="formule-imc-28"
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="formule-imc-29">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

