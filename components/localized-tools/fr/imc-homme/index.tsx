"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { frImcHommeFaqs } from "./faq";

export default function ImcHommeTool() {
  const [poids, setPoids] = useState<string>("");
  const [taille, setTaille] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [tourTaille, setTourTaille] = useState<string>("");
  const [activite, setActivite] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const poidsNum = parseFloat(poids);
  const tailleCmNum = parseFloat(taille);
  const ageNum = parseFloat(age);
  const tourTailleNum = parseFloat(tourTaille);

  const poidsError = poids !== "" && (Number.isNaN(poidsNum) || poidsNum <= 0) ? "Veuillez saisir un poids valide supérieur à 0 kg." : "";
  const tailleError = taille !== "" && (Number.isNaN(tailleCmNum) || tailleCmNum <= 0) ? "Veuillez saisir une taille valide supérieure à 0 cm." : "";
  const ageError = age !== "" && (Number.isNaN(ageNum) || ageNum <= 0) ? "Veuillez saisir un âge valide supérieur à 0 an." : "";
  const tourTailleError = tourTaille !== "" && (Number.isNaN(tourTailleNum) || tourTailleNum <= 0) ? "Veuillez saisir un tour de taille valide supérieur à 0 cm." : "";
  const activiteError = activite === "" && (poids !== "" || taille !== "" || age !== "" || tourTaille !== "") ? "Veuillez sélectionner un niveau d'activité." : "";

  const result = useMemo(() => {
    if (Number.isNaN(poidsNum) || poidsNum <= 0 || Number.isNaN(tailleCmNum) || tailleCmNum <= 0 || Number.isNaN(ageNum) || ageNum <= 0 || Number.isNaN(tourTailleNum) || tourTailleNum <= 0 || activite === "") {
      return null;
    }
    const tailleM = tailleCmNum / 100;
    const imc = poidsNum / (tailleM * tailleM);
    const imcStr = imc.toFixed(1);
    const pMin = 18.5 * tailleM * tailleM;
    const pMax = 24.9 * tailleM * tailleM;
    const idealIndicatif = ((pMin + pMax) / 2).toFixed(1);

    let categorie = "Corpulence normale";
    let interpretation = "IMC dans la plage normale chez l'adulte.";
    if (imc < 18.5) { categorie = "Insuffisance pondérale"; interpretation = "IMC inférieur au seuil de 18,5."; }
    else if (imc >= 25 && imc < 30) { categorie = "Surpoids"; interpretation = "IMC compris entre 25,0 et 29,9."; }
    else if (imc >= 30) { categorie = "Obésité"; interpretation = "IMC égal ou supérieur à 30,0."; }

    let indicateurAbdominal = "Tour de taille ≤ 94 cm (repère modéré).";
    if (tourTailleNum > 102) indicateurAbdominal = "Tour de taille > 102 cm (vigilance élevée).";
    else if (tourTailleNum > 94) indicateurAbdominal = "Tour de taille entre 95 cm et 102 cm (vigilance modérée).";

    const ajustement = imc > 24.9 ? `Écart indicatif : +${(poidsNum - pMax).toFixed(1)} kg au-dessus de 24,9.` : imc < 18.5 ? `Écart indicatif : -${(pMin - poidsNum).toFixed(1)} kg sous 18,5.` : "Poids dans la plage normale.";
    const conseils = activite === "actif" ? "Veillez à l'hydratation, aux protéines et à la récupération." : activite === "modere" ? "Maintenez une activité régulière et une alimentation variée." : "Intégrez progressivement des déplacements actifs et de l'exercice.";

    return {
      imc: imcStr,
      categorie,
      poidsIdealIndicatif: `${idealIndicatif} kg`,
      poidsNormal: `${pMin.toFixed(1)} kg – ${pMax.toFixed(1)} kg`,
      poidsMin: `${pMin.toFixed(1)} kg`,
      poidsMax: `${pMax.toFixed(1)} kg`,
      interpretation: `${interpretation} ${ajustement}`,
      indicateurAbdominal,
      conseils,
    };
  }, [poidsNum, tailleCmNum, ageNum, tourTailleNum, activite]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(
      `IMC: ${result.imc}\nCatégorie: ${result.categorie}\nPoids idéal indicatif: ${result.poidsIdealIndicatif}\nPoids normal: ${result.poidsNormal}\nPoids minimum: ${result.poidsMin}\nPoids maximum: ${result.poidsMax}\nInterprétation: ${result.interpretation}\nIndicateur abdominal: ${result.indicateurAbdominal}\nConseils: ${result.conseils}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setPoids(""); setTaille(""); setAge(""); setTourTaille(""); setActivite(""); setCopied(false);
  };

  return (
    <section className="imc-homme-1" aria-label="Calculateur IMC Homme">
      <div className="imc-homme-2">
        <h1 className="imc-homme-3">IMC Homme : Calculateur Gratuit et Analyse pour Homme Adulte</h1>
        <p className="imc-homme-4">
          Réalisez votre calcul imc homme rapidement avec cet outil dédié à l'imc homme, incluant le tour de taille et le niveau d'activité. Que vous cherchiez calculer imc homme, imc pour homme ou imc pour les hommes, le calcul s'effectue automatiquement.
        </p>
        <p className="imc-homme-4">
          Visualisez immédiatement votre score, votre catégorie, votre poids normal et votre repère abdominal.
        </p>
        <div className="imc-homme-5" role="alert">
          <strong>Avertissement important :</strong> La classification standard de l'IMC concerne les adultes. Elle ne s'applique pas aux enfants et adolescents ni aux femmes enceintes.
        </div>
        <div className="imc-homme-6">
          <div className="imc-homme-7">
            <div className="imc-homme-8">
              <label htmlFor="homme-poids" className="imc-homme-9">Poids (kg)</label>
              <input id="homme-poids" type="number" step="any" min="1" placeholder="Ex. : 78" value={poids} onChange={(e) => setPoids(e.target.value)} className="imc-homme-10" />
              {poidsError && <p className="imc-homme-12">{poidsError}</p>}
            </div>
            <div className="imc-homme-8">
              <label htmlFor="homme-taille" className="imc-homme-9">Taille (cm)</label>
              <input id="homme-taille" type="number" step="any" min="1" placeholder="Ex. : 178" value={taille} onChange={(e) => setTaille(e.target.value)} className="imc-homme-10" />
              {tailleError && <p className="imc-homme-12">{tailleError}</p>}
            </div>
            <div className="imc-homme-8">
              <label htmlFor="homme-age" className="imc-homme-9">Âge (années)</label>
              <input id="homme-age" type="number" step="1" min="1" placeholder="Ex. : 35" value={age} onChange={(e) => setAge(e.target.value)} className="imc-homme-10" />
              {ageError && <p className="imc-homme-12">{ageError}</p>}
            </div>
            <div className="imc-homme-8">
              <label htmlFor="homme-tour-taille" className="imc-homme-9">Tour de taille (cm)</label>
              <input id="homme-tour-taille" type="number" step="any" min="1" placeholder="Ex. : 88" value={tourTaille} onChange={(e) => setTourTaille(e.target.value)} className="imc-homme-10" />
              {tourTailleError && <p className="imc-homme-12">{tourTailleError}</p>}
            </div>
            <div className="imc-homme-8">
              <label htmlFor="homme-activite" className="imc-homme-9">Niveau d'activité</label>
              <select id="homme-activite" value={activite} onChange={(e) => setActivite(e.target.value)} className="imc-homme-11">
                <option value="">Sélectionner</option>
                <option value="sedentaire">Sédentaire</option>
                <option value="modere">Activité modérée</option>
                <option value="actif">Actif / Sportif</option>
              </select>
              {activiteError && <p className="imc-homme-12">{activiteError}</p>}
            </div>
          </div>
          {result && (
            <div className="imc-homme-13" aria-live="polite">
              <div className="imc-homme-14">
                <div className="imc-homme-15"><p className="imc-homme-16">IMC</p><p className="imc-homme-17">{result.imc}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Catégorie</p><p className="imc-homme-17">{result.categorie}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Poids idéal indicatif</p><p className="imc-homme-17">{result.poidsIdealIndicatif}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Poids normal</p><p className="imc-homme-17">{result.poidsNormal}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Poids minimum</p><p className="imc-homme-17">{result.poidsMin}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Poids maximum</p><p className="imc-homme-17">{result.poidsMax}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Interprétation</p><p className="imc-homme-17">{result.interpretation}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Indicateur abdominal</p><p className="imc-homme-17">{result.indicateurAbdominal}</p></div>
                <div className="imc-homme-15"><p className="imc-homme-16">Conseils</p><p className="imc-homme-17">{result.conseils}</p></div>
              </div>
              <div className="imc-homme-18">
                <button type="button" onClick={handleCopy} className="imc-homme-19">Copier le résultat</button>
                <button type="button" onClick={handleReset} className="imc-homme-20">Réinitialiser</button>
                {copied && <span className="imc-homme-21">Résultat copié.</span>}
              </div>
            </div>
          )}
        </div>
        <div className="imc-homme-22">
          <svg width="520" height="80" viewBox="0 0 520 80" role="img" aria-label="Repères du tour de taille chez l'homme adulte" style={{ maxWidth: "100%", height: "auto" }}>
            <rect x="20" y="18" width="160" height="22" fill="#15803d" />
            <rect x="180" y="18" width="160" height="22" fill="#d97706" />
            <rect x="340" y="18" width="160" height="22" fill="#b91c1c" />
            <text x="260" y="58" fill="#0f172a" fontSize="11" textAnchor="middle">Tour de taille homme : &le; 94 cm | 95–102 cm | &gt; 102 cm</text>
          </svg>
        </div>
        <h2 className="imc-homme-23">Comment fonctionne le calcul imc homme ?</h2>
        <p className="imc-homme-4">Le calcul imc homme, imc homme calcul, imc calculer homme et imchomme appliquent la formule standard poids divisé par la taille en mètres au carré.</p>
        <p className="imc-homme-4">L'ajout du tour de taille et du niveau d'activité aide à contextualiser le chiffre.</p>
        <h2 className="imc-homme-23">Masse musculaire et tour de taille</h2>
        <p className="imc-homme-4">Chez l'homme, une masse musculaire importante peut élever l'IMC sans excès de graisse.</p>
        <p className="imc-homme-4">Consultez un professionnel de santé pour toute interprétation médicale.</p>
        <h2 className="imc-homme-23">Seuils de référence chez l'adulte</h2>
        <p className="imc-homme-4">Un IMC entre 18,5 et 24,9 correspond à la fourchette normale adulte.</p>
        <p className="imc-homme-4">Les ajustements progressifs sont préférables aux changements brusques.</p>
        <h2 className="imc-homme-23">Outil gratuit et instantané</h2>
        <p className="imc-homme-4">Saisissez vos mesures pour afficher votre récapitulatif et le copier facilement.</p>
        <p className="imc-homme-4">Ce calculateur est conçu pour une lecture claire sur mobile et ordinateur.</p>


        <div className="maintenance-1">
          <p>Outils et guides complémentaires :</p>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/indice-de-masse-corporelle">Indice de Masse Corporelle (IMC)</a>
                <a href="/fr/imc-femme">IMC Femme et Indicateur Abdominal</a>
                <a href="/fr/imc-enfant-adolescent">IMC Enfant et Courbe de Croissance</a>
                <a href="/fr/calculateur-poids-ideal">Calculateur Poids Idéal par Formules</a>
                <a href="/fr/tableau-imc-normes">Tableau IMC et Normes de Référence</a>
                <a href="/fr/formule-calcul-imc">Formule et Calcul Détaillé de l'IMC</a>
              `),
            }}
          />
        </div>
        <div className="imc-homme-24">
          <h2 className="imc-homme-25">Questions fréquentes (FAQ)</h2>
          {frImcHommeFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="imc-homme-26">
                <h3 className="imc-homme-27">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="imc-homme-28"
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="imc-homme-29">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

