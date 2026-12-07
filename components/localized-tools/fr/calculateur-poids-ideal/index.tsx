"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { frCalculateurPoidsIdealFaqs } from "./faq";

export default function CalculateurPoidsIdealTool() {
  const [sexe, setSexe] = useState<string>("");
  const [taille, setTaille] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [poidsActuel, setPoidsActuel] = useState<string>("");
  const [morphologie, setMorphologie] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const tailleCm = parseFloat(taille);
  const ageNum = parseFloat(age);
  const poidsActuelNum = parseFloat(poidsActuel);

  const sexeError = sexe === "" && (taille !== "" || age !== "" || poidsActuel !== "" || morphologie !== "") ? "Veuillez sélectionner le sexe." : "";
  const tailleError = taille !== "" && (Number.isNaN(tailleCm) || tailleCm <= 0) ? "Veuillez saisir une taille valide supérieure à 0 cm." : "";
  const ageError = age !== "" && (Number.isNaN(ageNum) || ageNum <= 0) ? "Veuillez saisir un âge valide supérieur à 0 an." : "";
  const poidsActuelError = poidsActuel !== "" && (Number.isNaN(poidsActuelNum) || poidsActuelNum <= 0) ? "Veuillez saisir un poids actuel valide supérieur à 0 kg." : "";
  const morphologieError = morphologie === "" && (sexe !== "" || taille !== "" || age !== "" || poidsActuel !== "") ? "Veuillez sélectionner la morphologie." : "";

  const result = useMemo(() => {
    if (sexe === "" || Number.isNaN(tailleCm) || tailleCm <= 0 || Number.isNaN(ageNum) || ageNum <= 0 || Number.isNaN(poidsActuelNum) || poidsActuelNum <= 0 || morphologie === "") {
      return null;
    }
    const morphoFactor = morphologie === "fine" ? 0.9 : morphologie === "large" ? 1.1 : 1.0;
    const lorentz = sexe === "femme" ? tailleCm - 100 - (tailleCm - 150) / 2.5 : tailleCm - 100 - (tailleCm - 150) / 4;
    const devine = (sexe === "femme" ? 45.5 : 50) + 2.3 * (tailleCm / 2.54 - 60);
    const hamwi = (sexe === "femme" ? 45.5 : 48) + (sexe === "femme" ? 2.2 : 2.7) * (tailleCm / 2.54 - 60);
    const robinson = (sexe === "femme" ? 49 : 52) + (sexe === "femme" ? 1.7 : 1.9) * (tailleCm / 2.54 - 60);
    const creff = (tailleCm - 100 + ageNum / 10) * 0.9 * morphoFactor;
    const vals = [lorentz, devine, hamwi, robinson, creff].filter((v) => Number.isFinite(v) && v > 0);
    const minVal = Math.min(...vals);
    const maxVal = Math.max(...vals);
    const moy = vals.reduce((a, b) => a + b, 0) / vals.length;
    const diff = poidsActuelNum - moy;

    return {
      lorentz: `${lorentz.toFixed(1)} kg`,
      devine: `${devine.toFixed(1)} kg`,
      hamwi: `${hamwi.toFixed(1)} kg`,
      robinson: `${robinson.toFixed(1)} kg`,
      creff: `${creff.toFixed(1)} kg`,
      fourchette: `${minVal.toFixed(1)} kg – ${maxVal.toFixed(1)} kg`,
      difference: `${diff >= 0 ? "+" : ""}${diff.toFixed(1)} kg (moyenne ${moy.toFixed(1)} kg)`,
    };
  }, [sexe, tailleCm, ageNum, poidsActuelNum, morphologie]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(
      `Lorentz: ${result.lorentz}\nDevine: ${result.devine}\nHamwi: ${result.hamwi}\nRobinson: ${result.robinson}\nCreff: ${result.creff}\nFourchette de poids: ${result.fourchette}\nDifférence avec poids actuel: ${result.difference}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setSexe(""); setTaille(""); setAge(""); setPoidsActuel(""); setMorphologie(""); setCopied(false);
  };

  return (
    <section className="poids-ideal-1" aria-label="Calculateur de poids idéal">
      <div className="poids-ideal-2">
        <h1 className="poids-ideal-3">Calcul Poids Idéal : Comparatif Gratuit par Formules et Morphologie</h1>
        <p className="poids-ideal-4">
          Estimez votre calcul poids ideal en ligne gratuitement selon cinq formules : Lorentz, Devine, Hamwi, Robinson et Creff. Que vous cherchiez calcul poid ideal, calcul du poids idéal, calculer le poids idéal ou poid et taille, les résultats s'affichent automatiquement.
        </p>
        <p className="poids-ideal-4">
          Comparez la fourchette obtenue et la différence avec votre poids actuel instantanément.
        </p>
        <div className="poids-ideal-5" role="alert">
          <strong>Avertissement important :</strong> La classification standard de l'IMC et ces formules théoriques concernent les adultes. Elles ne s'appliquent pas aux enfants et adolescents ni aux femmes enceintes.
        </div>
        <div className="poids-ideal-6">
          <div className="poids-ideal-7">
            <div className="poids-ideal-8">
              <label htmlFor="ideal-sexe" className="poids-ideal-9">Sexe</label>
              <select id="ideal-sexe" value={sexe} onChange={(e) => setSexe(e.target.value)} className="poids-ideal-11">
                <option value="">Sélectionner</option>
                <option value="femme">Femme</option>
                <option value="homme">Homme</option>
              </select>
              {sexeError && <p className="poids-ideal-12">{sexeError}</p>}
            </div>
            <div className="poids-ideal-8">
              <label htmlFor="ideal-taille" className="poids-ideal-9">Taille (cm)</label>
              <input id="ideal-taille" type="number" step="any" min="1" placeholder="Ex. : 172" value={taille} onChange={(e) => setTaille(e.target.value)} className="poids-ideal-10" />
              {tailleError && <p className="poids-ideal-12">{tailleError}</p>}
            </div>
            <div className="poids-ideal-8">
              <label htmlFor="ideal-age" className="poids-ideal-9">Âge (années)</label>
              <input id="ideal-age" type="number" step="1" min="1" placeholder="Ex. : 34" value={age} onChange={(e) => setAge(e.target.value)} className="poids-ideal-10" />
              {ageError && <p className="poids-ideal-12">{ageError}</p>}
            </div>
            <div className="poids-ideal-8">
              <label htmlFor="ideal-poids-actuel" className="poids-ideal-9">Poids actuel (kg)</label>
              <input id="ideal-poids-actuel" type="number" step="any" min="1" placeholder="Ex. : 74" value={poidsActuel} onChange={(e) => setPoidsActuel(e.target.value)} className="poids-ideal-10" />
              {poidsActuelError && <p className="poids-ideal-12">{poidsActuelError}</p>}
            </div>
            <div className="poids-ideal-8">
              <label htmlFor="ideal-morphologie" className="poids-ideal-9">Morphologie</label>
              <select id="ideal-morphologie" value={morphologie} onChange={(e) => setMorphologie(e.target.value)} className="poids-ideal-11">
                <option value="">Sélectionner</option>
                <option value="fine">Morphologie fine</option>
                <option value="moyenne">Morphologie moyenne</option>
                <option value="large">Morphologie large</option>
              </select>
              {morphologieError && <p className="poids-ideal-12">{morphologieError}</p>}
            </div>
          </div>
          {result && (
            <div className="poids-ideal-13" aria-live="polite">
              <div className="poids-ideal-14">
                <div className="poids-ideal-15"><p className="poids-ideal-16">Lorentz</p><p className="poids-ideal-17">{result.lorentz}</p></div>
                <div className="poids-ideal-15"><p className="poids-ideal-16">Devine</p><p className="poids-ideal-17">{result.devine}</p></div>
                <div className="poids-ideal-15"><p className="poids-ideal-16">Hamwi</p><p className="poids-ideal-17">{result.hamwi}</p></div>
                <div className="poids-ideal-15"><p className="poids-ideal-16">Robinson</p><p className="poids-ideal-17">{result.robinson}</p></div>
                <div className="poids-ideal-15"><p className="poids-ideal-16">Creff</p><p className="poids-ideal-17">{result.creff}</p></div>
                <div className="poids-ideal-15"><p className="poids-ideal-16">Fourchette de poids</p><p className="poids-ideal-17">{result.fourchette}</p></div>
                <div className="poids-ideal-15"><p className="poids-ideal-16">Différence avec poids actuel</p><p className="poids-ideal-17">{result.difference}</p></div>
              </div>
              <div className="poids-ideal-18">
                <button type="button" onClick={handleCopy} className="poids-ideal-19">Copier le résultat</button>
                <button type="button" onClick={handleReset} className="poids-ideal-20">Réinitialiser</button>
                {copied && <span className="poids-ideal-21">Résultat copié.</span>}
              </div>
            </div>
          )}
        </div>
        <div className="poids-ideal-22">
          <svg width="520" height="78" viewBox="0 0 520 78" role="img" aria-label="Repères comparatifs des formules Lorentz, Devine, Hamwi, Robinson et Creff" style={{ maxWidth: "100%", height: "auto" }}>
            <rect x="20" y="16" width="480" height="24" fill="#eff6ff" stroke="#93c5fd" />
            <text x="260" y="32" fill="#002395" fontSize="11" fontWeight="700" textAnchor="middle">Lorentz • Devine • Hamwi • Robinson • Creff</text>
            <text x="260" y="58" fill="#0f172a" fontSize="11" textAnchor="middle">Repères théoriques comparatifs selon sexe, taille, âge et morphologie</text>
          </svg>
        </div>
        <h2 className="poids-ideal-23">Comparer plusieurs formules théoriques</h2>
        <p className="poids-ideal-4">Calcul poids ideal, calcul poid ideal, calcul du poids idéal et calculer le poids idéal offrent des repères indicatifs à comparer.</p>
        <p className="poids-ideal-4">La fourchette montre l'amplitude entre les différentes équations.</p>
        <h2 className="poids-ideal-23">Poids et taille et morphologie</h2>
        <p className="poids-ideal-4">Poid et taille, poid pour la taille, poid pour taille, poids par taille, poids sur taille et poids taille influencent l'estimation.</p>
        <p className="poids-ideal-4">La formule de Creff intègre également l'âge et la morphologie.</p>
        <h2 className="poids-ideal-23">Poids idéal femme et homme poids ideal</h2>
        <p className="poids-ideal-4">Poids idéal femme, poid ideal femme, poid ideal pour femme, homme poids ideal, poid ideal homme et poids idéal homme adaptent les coefficients selon le sexe.</p>
        <p className="poids-ideal-4">Un professionnel de santé reste la référence pour toute démarche personnalisée.</p>
        <h2 className="poids-ideal-23">Lecture mesurée de l'écart actuel</h2>
        <p className="poids-ideal-4">La différence par rapport au poids actuel est un repère informatif.</p>
        <p className="poids-ideal-4">Privilégiez des changements progressifs et durables.</p>


        <div className="maintenance-1">
          <p>Outils et guides complémentaires :</p>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/indice-de-masse-corporelle">Indice de Masse Corporelle (IMC)</a>
                <a href="/fr/imc-femme">IMC Femme et Indicateur Abdominal</a>
                <a href="/fr/imc-homme">IMC Homme et Analyse Adulte</a>
                <a href="/fr/imc-enfant-adolescent">IMC Enfant et Courbe de Croissance</a>
                <a href="/fr/tableau-imc-normes">Tableau IMC et Normes de Référence</a>
                <a href="/fr/formule-calcul-imc">Formule et Calcul Détaillé de l'IMC</a>
              `),
            }}
          />
        </div>
        <div className="poids-ideal-24">
          <h2 className="poids-ideal-25">Questions fréquentes (FAQ)</h2>
          {frCalculateurPoidsIdealFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="poids-ideal-26">
                <h3 className="poids-ideal-27">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="poids-ideal-28"
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="poids-ideal-29">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

