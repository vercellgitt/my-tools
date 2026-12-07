"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { frImcFemmeFaqs } from "./faq";

export default function ImcFemmeTool() {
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
    let interpretation = "IMC dans la fourchette normale chez l'adulte.";
    if (imc < 18.5) { categorie = "Insuffisance pondérale"; interpretation = "IMC inférieur au seuil de 18,5."; }
    else if (imc >= 25 && imc < 30) { categorie = "Surpoids"; interpretation = "IMC compris entre 25,0 et 29,9."; }
    else if (imc >= 30) { categorie = "Obésité"; interpretation = "IMC égal ou supérieur à 30,0."; }

    let indicateurAbdominal = "Tour de taille < 80 cm (repère modéré).";
    if (tourTailleNum > 88) indicateurAbdominal = "Tour de taille > 88 cm (vigilance élevée).";
    else if (tourTailleNum >= 80) indicateurAbdominal = "Tour de taille entre 80 cm et 88 cm (vigilance modérée).";

    const ajustement = imc > 24.9 ? `Écart indicatif : +${(poidsNum - pMax).toFixed(1)} kg au-dessus de 24,9.` : imc < 18.5 ? `Écart indicatif : -${(pMin - poidsNum).toFixed(1)} kg sous 18,5.` : "Poids dans la plage normale.";
    const conseils = activite === "actif" ? "Maintenez hydratation, apport protéique et récupération." : activite === "modere" ? "Poursuivez votre activité modérée régulière et l'équilibre alimentaire." : "Ajoutez progressivement des marches quotidiennes et du mouvement doux.";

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
    <section className="imc-femme-1" aria-label="Calculateur IMC Femme">
      <div className="imc-femme-2">
        <h1 className="imc-femme-3">IMC Femme : Calcul Gratuit, Poids Normal et Indicateur Abdominal</h1>
        <p className="imc-femme-4">
          Effectuez votre calcul imc femme gratuitement avec cet outil dédié à l'imc femme, incluant le tour de taille et le niveau d'activité. Que vous cherchiez imc femme calcul, calculer imc femme ou calcule imc femme, le résultat s'affiche automatiquement.
        </p>
        <p className="imc-femme-4">
          Consultez votre score, votre catégorie, votre plage de poids normal et l'indicateur abdominal associé.
        </p>
        <div className="imc-femme-5" role="alert">
          <strong>Avertissement important :</strong> La classification standard de l'IMC concerne les adultes. Elle ne s'applique pas aux enfants et adolescents ni aux femmes enceintes.
        </div>
        <div className="imc-femme-6">
          <div className="imc-femme-7">
            <div className="imc-femme-8">
              <label htmlFor="femme-poids" className="imc-femme-9">Poids (kg)</label>
              <input id="femme-poids" type="number" step="any" min="1" placeholder="Ex. : 62" value={poids} onChange={(e) => setPoids(e.target.value)} className="imc-femme-10" />
              {poidsError && <p className="imc-femme-12">{poidsError}</p>}
            </div>
            <div className="imc-femme-8">
              <label htmlFor="femme-taille" className="imc-femme-9">Taille (cm)</label>
              <input id="femme-taille" type="number" step="any" min="1" placeholder="Ex. : 165" value={taille} onChange={(e) => setTaille(e.target.value)} className="imc-femme-10" />
              {tailleError && <p className="imc-femme-12">{tailleError}</p>}
            </div>
            <div className="imc-femme-8">
              <label htmlFor="femme-age" className="imc-femme-9">Âge (années)</label>
              <input id="femme-age" type="number" step="1" min="1" placeholder="Ex. : 32" value={age} onChange={(e) => setAge(e.target.value)} className="imc-femme-10" />
              {ageError && <p className="imc-femme-12">{ageError}</p>}
            </div>
            <div className="imc-femme-8">
              <label htmlFor="femme-tour-taille" className="imc-femme-9">Tour de taille (cm)</label>
              <input id="femme-tour-taille" type="number" step="any" min="1" placeholder="Ex. : 76" value={tourTaille} onChange={(e) => setTourTaille(e.target.value)} className="imc-femme-10" />
              {tourTailleError && <p className="imc-femme-12">{tourTailleError}</p>}
            </div>
            <div className="imc-femme-8">
              <label htmlFor="femme-activite" className="imc-femme-9">Niveau d'activité</label>
              <select id="femme-activite" value={activite} onChange={(e) => setActivite(e.target.value)} className="imc-femme-11">
                <option value="">Sélectionner</option>
                <option value="sedentaire">Sédentaire</option>
                <option value="modere">Activité modérée</option>
                <option value="actif">Actif / Sportif</option>
              </select>
              {activiteError && <p className="imc-femme-12">{activiteError}</p>}
            </div>
          </div>
          {result && (
            <div className="imc-femme-13" aria-live="polite">
              <div className="imc-femme-14">
                <div className="imc-femme-15"><p className="imc-femme-16">IMC</p><p className="imc-femme-17">{result.imc}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Catégorie</p><p className="imc-femme-17">{result.categorie}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Poids idéal indicatif</p><p className="imc-femme-17">{result.poidsIdealIndicatif}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Poids normal</p><p className="imc-femme-17">{result.poidsNormal}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Poids minimum</p><p className="imc-femme-17">{result.poidsMin}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Poids maximum</p><p className="imc-femme-17">{result.poidsMax}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Interprétation</p><p className="imc-femme-17">{result.interpretation}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Indicateur abdominal</p><p className="imc-femme-17">{result.indicateurAbdominal}</p></div>
                <div className="imc-femme-15"><p className="imc-femme-16">Conseils</p><p className="imc-femme-17">{result.conseils}</p></div>
              </div>
              <div className="imc-femme-18">
                <button type="button" onClick={handleCopy} className="imc-femme-19">Copier le résultat</button>
                <button type="button" onClick={handleReset} className="imc-femme-20">Réinitialiser</button>
                {copied && <span className="imc-femme-21">Résultat copié.</span>}
              </div>
            </div>
          )}
        </div>
        <div className="imc-femme-22">
          <svg width="520" height="80" viewBox="0 0 520 80" role="img" aria-label="Repères du tour de taille chez la femme adulte" style={{ maxWidth: "100%", height: "auto" }}>
            <rect x="20" y="18" width="160" height="22" fill="#15803d" />
            <rect x="180" y="18" width="160" height="22" fill="#d97706" />
            <rect x="340" y="18" width="160" height="22" fill="#b91c1c" />
            <text x="260" y="58" fill="#0f172a" fontSize="11" textAnchor="middle">Tour de taille femme : &lt; 80 cm | 80–88 cm | &gt; 88 cm</text>
          </svg>
        </div>
        <h2 className="imc-femme-23">Repères pour imc pour femme et imc normal femme</h2>
        <p className="imc-femme-4">Les termes imc pour femme, imc pour les femmes, imc normal femme, imc femme normal, imc femme norme et imc normal pour une femme renvoient aux seuils standards d'IMC chez l'adulte.</p>
        <p className="imc-femme-4">Les requêtes calcul femme imc, calcul imc pour femme, calcul imc pour une femme, femme calcul imc et norme imc femme traduisent la même démarche informative.</p>
        <h2 className="imc-femme-23">Âge et tour de taille : imc femme âge</h2>
        <p className="imc-femme-4">Les recherches imc femme âge et imc femme age mettent l'accent sur l'évolution au fil du temps et la mesure abdominale.</p>
        <p className="imc-femme-4">Un professionnel de santé reste la meilleure référence pour toute analyse personnalisée.</p>
        <h2 className="imc-femme-23">Autres formulations : bmi calcul femme et calcul de l imc femme</h2>
        <p className="imc-femme-4">Calcul de l imc femme, bmi calcul femme, calcul du bmi femme, calcule bmi femme, calculer le bmi femme et calculer son imc pour une femme utilisent la même formule de base.</p>
        <p className="imc-femme-4">De même, imc femme calculeo, imc calculateur femme, imc calcule femme et imccalcul femme correspondent à l'évaluation féminine adulte.</p>
        <h2 className="imc-femme-23">Calcul imc femme gratuit en ligne</h2>
        <p className="imc-femme-4">Calcul gratuit imc femme, calcul imc femme gratuit, calcul imc gratuit femme, imc calcul femme gratuit et imc femme calcul gratuit offrent un accès libre et rapide.</p>
        <p className="imc-femme-4">Privilégiez des habitudes régulières plutôt que des régimes restrictifs.</p>


        <div className="maintenance-1">
          <p>Outils et guides complémentaires :</p>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/indice-de-masse-corporelle">Indice de Masse Corporelle (IMC)</a>
                <a href="/fr/imc-homme">IMC Homme et Analyse Adulte</a>
                <a href="/fr/imc-enfant-adolescent">IMC Enfant et Courbe de Croissance</a>
                <a href="/fr/calculateur-poids-ideal">Calculateur Poids Idéal par Formules</a>
                <a href="/fr/tableau-imc-normes">Tableau IMC et Normes de Référence</a>
                <a href="/fr/formule-calcul-imc">Formule et Calcul Détaillé de l'IMC</a>
              `),
            }}
          />
        </div>
        <div className="imc-femme-24">
          <h2 className="imc-femme-25">Questions fréquentes (FAQ)</h2>
          {frImcFemmeFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="imc-femme-26">
                <h3 className="imc-femme-27">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="imc-femme-28"
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="imc-femme-29">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

