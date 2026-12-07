"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { frBmiCalculatorFaqs } from "./faq";

export default function BmiCalculatorTool() {
  const [poids, setPoids] = useState<string>("");
  const [taille, setTaille] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [sexe, setSexe] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const poidsNum = parseFloat(poids);
  const tailleCmNum = parseFloat(taille);
  const ageNum = parseFloat(age);

  const poidsError = poids !== "" && (Number.isNaN(poidsNum) || poidsNum <= 0) ? "Veuillez saisir un poids valide supérieur à 0 kg." : "";
  const tailleError = taille !== "" && (Number.isNaN(tailleCmNum) || tailleCmNum <= 0) ? "Veuillez saisir une taille valide supérieure à 0 cm." : "";
  const ageError = age !== "" && (Number.isNaN(ageNum) || ageNum <= 0) ? "Veuillez saisir un âge valide supérieur à 0 an." : "";
  const sexeError = sexe === "" && (poids !== "" || taille !== "" || age !== "") ? "Veuillez sélectionner le sexe." : "";

  const result = useMemo(() => {
    if (Number.isNaN(poidsNum) || poidsNum <= 0 || Number.isNaN(tailleCmNum) || tailleCmNum <= 0 || Number.isNaN(ageNum) || ageNum <= 0 || sexe === "") {
      return null;
    }
    const tailleM = tailleCmNum / 100;
    const imc = poidsNum / (tailleM * tailleM);
    const imcStr = imc.toFixed(1);
    const poidsMin = (18.5 * tailleM * tailleM).toFixed(1);
    const poidsMax = (24.9 * tailleM * tailleM).toFixed(1);
    let categorie = "Corpulence normale";
    let interpretation = "Votre score se situe entre 18,5 et 24,9 chez l'adulte.";
    let indicateurSante = "Repère équilibré à maintenir.";
    let ajustementPoids = "Poids déjà dans la plage normale.";
    if (imc < 18.5) {
      categorie = "Insuffisance pondérale";
      interpretation = "Score inférieur au seuil normal de 18,5 chez l'adulte.";
      indicateurSante = "Vigilance nutritionnelle conseillée.";
      ajustementPoids = `Gain indicatif d'au moins ${(18.5 * tailleM * tailleM - poidsNum).toFixed(1)} kg pour atteindre 18,5.`;
    } else if (imc >= 25 && imc < 30) {
      categorie = "Surpoids";
      interpretation = "Score compris entre 25,0 et 29,9 chez l'adulte.";
      indicateurSante = "Ajustement progressif conseillé.";
      ajustementPoids = `Réduction indicative d'environ ${(poidsNum - 24.9 * tailleM * tailleM).toFixed(1)} kg pour atteindre 24,9.`;
    } else if (imc >= 30) {
      categorie = "Obésité";
      interpretation = "Score égal ou supérieur à 30,0 chez l'adulte.";
      indicateurSante = "Avis médical ou nutritionnel recommandé.";
      ajustementPoids = `Réduction indicative d'environ ${(poidsNum - 24.9 * tailleM * tailleM).toFixed(1)} kg pour atteindre 24,9.`;
    }
    return {
      imc: imcStr,
      categorie,
      poidsNormal: `${poidsMin} kg – ${poidsMax} kg`,
      poidsMin: `${poidsMin} kg`,
      poidsMax: `${poidsMax} kg`,
      interpretation,
      formule: `${poidsNum} / (${tailleM.toFixed(2)})² = ${imcStr}`,
      indicateurSante,
      ajustementPoids,
    };
  }, [poidsNum, tailleCmNum, ageNum, sexe]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(
      `IMC: ${result.imc}\nCatégorie: ${result.categorie}\nPoids normal: ${result.poidsNormal}\nPoids minimum: ${result.poidsMin}\nPoids maximum: ${result.poidsMax}\nInterprétation: ${result.interpretation}\nFormule: ${result.formule}\nIndicateur de santé: ${result.indicateurSante}\nAjustement: ${result.ajustementPoids}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setPoids(""); setTaille(""); setAge(""); setSexe(""); setCopied(false);
  };

  return (
    <section className="bmi-calc-1" aria-label="Calculateur d'indice de masse corporelle">
      <div className="bmi-calc-2">
        <h1 className="bmi-calc-3">Indice de Masse Corporelle : Calcul IMC Gratuit et Instantané</h1>
        <p className="bmi-calc-4">
          Réalisez votre calcul imc facilement avec notre outil consacré à l'indice de masse corporelle. Que vous recherchiez indice masse corporelle, indice de masse corporel, indice masse corporelle calcul ou imc comment le calculer, les résultats s'affichent automatiquement dès que vos données sont saisies.
        </p>
        <p className="bmi-calc-4">
          Obtenez immédiatement votre score, votre catégorie, votre fourchette de poids normal et l'ajustement indicatif sans inscription.
        </p>
        <div className="bmi-calc-5" role="alert">
          <strong>Avertissement important :</strong> La classification standard de l'IMC concerne les adultes. Elle ne s'applique pas aux enfants et adolescents ni aux femmes enceintes.
        </div>
        <div className="bmi-calc-6">
          <div className="bmi-calc-7">
            <div className="bmi-calc-8">
              <label htmlFor="bmi-poids" className="bmi-calc-9">Poids (kg)</label>
              <input id="bmi-poids" type="number" step="any" min="1" placeholder="Ex. : 70" value={poids} onChange={(e) => setPoids(e.target.value)} className="bmi-calc-10" />
              {poidsError && <p className="bmi-calc-12">{poidsError}</p>}
            </div>
            <div className="bmi-calc-8">
              <label htmlFor="bmi-taille" className="bmi-calc-9">Taille (cm)</label>
              <input id="bmi-taille" type="number" step="any" min="1" placeholder="Ex. : 175" value={taille} onChange={(e) => setTaille(e.target.value)} className="bmi-calc-10" />
              {tailleError && <p className="bmi-calc-12">{tailleError}</p>}
            </div>
            <div className="bmi-calc-8">
              <label htmlFor="bmi-age" className="bmi-calc-9">Âge (années)</label>
              <input id="bmi-age" type="number" step="1" min="1" placeholder="Ex. : 30" value={age} onChange={(e) => setAge(e.target.value)} className="bmi-calc-10" />
              {ageError && <p className="bmi-calc-12">{ageError}</p>}
            </div>
            <div className="bmi-calc-8">
              <label htmlFor="bmi-sexe" className="bmi-calc-9">Sexe</label>
              <select id="bmi-sexe" value={sexe} onChange={(e) => setSexe(e.target.value)} className="bmi-calc-11">
                <option value="">Sélectionner</option>
                <option value="femme">Femme</option>
                <option value="homme">Homme</option>
              </select>
              {sexeError && <p className="bmi-calc-12">{sexeError}</p>}
            </div>
          </div>
          {result && (
            <div className="bmi-calc-13" aria-live="polite">
              <div className="bmi-calc-14">
                <div className="bmi-calc-15"><p className="bmi-calc-16">BMI Score / IMC</p><p className="bmi-calc-17">{result.imc}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">Weight Category / Catégorie</p><p className="bmi-calc-17">{result.categorie}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">Healthy Weight Range / Poids normal</p><p className="bmi-calc-17">{result.poidsNormal}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">Poids minimum</p><p className="bmi-calc-17">{result.poidsMin}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">Poids maximum</p><p className="bmi-calc-17">{result.poidsMax}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">BMI Classification / Interprétation</p><p className="bmi-calc-17">{result.interpretation}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">Formule</p><p className="bmi-calc-17">{result.formule}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">Indicateur de santé</p><p className="bmi-calc-17">{result.indicateurSante}</p></div>
                <div className="bmi-calc-15"><p className="bmi-calc-16">Ajustement de poids</p><p className="bmi-calc-17">{result.ajustementPoids}</p></div>
              </div>
              <div className="bmi-calc-18">
                <button type="button" onClick={handleCopy} className="bmi-calc-19">Copier le résultat</button>
                <button type="button" onClick={handleReset} className="bmi-calc-20">Réinitialiser</button>
                {copied && <span className="bmi-calc-21">Résultat copié.</span>}
              </div>
            </div>
          )}
        </div>
        <div className="bmi-calc-22">
          <svg width="520" height="80" viewBox="0 0 520 80" role="img" aria-label="Repères de l'indice de masse corporelle pour adultes" style={{ maxWidth: "100%", height: "auto" }}>
            <rect x="20" y="18" width="120" height="22" fill="#2563eb" />
            <rect x="140" y="18" width="130" height="22" fill="#15803d" />
            <rect x="270" y="18" width="120" height="22" fill="#d97706" />
            <rect x="390" y="18" width="110" height="22" fill="#b91c1c" />
            <text x="260" y="58" fill="#0f172a" fontSize="11" textAnchor="middle">Seuils adultes : &lt; 18,5 | 18,5–24,9 | 25,0–29,9 | &ge; 30,0</text>
          </svg>
        </div>
        <h2 className="bmi-calc-23">Comment fonctionne un calculateur imc et l'indice corporel ?</h2>
        <p className="bmi-calc-4">Un calculateur imc, imc calculateur, calculateur de l imc ou calculateur d imc calcule le rapport entre le poids en kilogrammes et la taille en mètres au carré pour situer votre indice corporel et votre indice imc.</p>
        <p className="bmi-calc-4">Vous pouvez aussi calculer son imc, calculer mon imc, calculer un imc ou calculer le imc instantanément.</p>
        <h2 className="bmi-calc-23">Équivalences entre calcul imc, calcul du bmi et masse corporelle</h2>
        <p className="bmi-calc-4">Les requêtes calcul du bmi, calculer le bmi, bmi calculateur, calculbmi, calcule du bmi et calculer un bmi correspondent au même principe que calculatrice masse corporelle, calcul masse corporelle et masse corporelle calcul.</p>
        <p className="bmi-calc-4">L'indicateur imc, imc indicateur, imc indice, indice d imc et imc masse corporelle aident à structurer un premier repère.</p>
        <h2 className="bmi-calc-23">Interpréter un résultat imc adulte avec mesure</h2>
        <p className="bmi-calc-4">Pour un imc adulte ou imc pour adulte, l'indice reste un indicateur global qui ne distingue pas la masse musculaire de la masse grasse.</p>
        <p className="bmi-calc-4">Demandez l'avis d'un professionnel de santé pour toute interprétation médicale.</p>
        <h2 className="bmi-calc-23">Calcul imc gratuit et suivi régulier</h2>
        <p className="bmi-calc-4">Un calcul imc gratuit, imc calcul gratuit, calcul gratuit imc ou calculette imc gratuite est utile pour suivre une tendance sur plusieurs semaines.</p>
        <p className="bmi-calc-4">Privilégiez des habitudes équilibrées et durables au quotidien.</p>


        <div className="maintenance-1">
          <p>Outils et guides complémentaires :</p>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/imc-femme">IMC Femme et Indicateur Abdominal</a>
                <a href="/fr/imc-homme">IMC Homme et Analyse Adulte</a>
                <a href="/fr/imc-enfant-adolescent">IMC Enfant et Courbe de Croissance</a>
                <a href="/fr/calculateur-poids-ideal">Calculateur Poids Idéal par Formules</a>
                <a href="/fr/tableau-imc-normes">Tableau IMC et Normes de Référence</a>
                <a href="/fr/formule-calcul-imc">Formule et Calcul Détaillé de l'IMC</a>
              `),
            }}
          />
        </div>
        <div className="bmi-calc-24">
          <h2 className="bmi-calc-25">Questions fréquentes (FAQ)</h2>
          {frBmiCalculatorFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="bmi-calc-26">
                <h3 className="bmi-calc-27">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="bmi-calc-28"
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="bmi-calc-29">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

