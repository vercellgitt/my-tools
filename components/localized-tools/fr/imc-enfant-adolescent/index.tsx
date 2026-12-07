"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { frImcEnfantAdolescentFaqs } from "./faq";

export default function ImcEnfantAdolescentTool() {
  const [sexe, setSexe] = useState<string>("");
  const [dateNaissance, setDateNaissance] = useState<string>("");
  const [taille, setTaille] = useState<string>("");
  const [poids, setPoids] = useState<string>("");
  const [dateMesure, setDateMesure] = useState<string>("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const tailleNum = parseFloat(taille);
  const poidsNum = parseFloat(poids);

  const sexeError = sexe === "" && (dateNaissance !== "" || taille !== "" || poids !== "" || dateMesure !== "") ? "Veuillez sélectionner le sexe." : "";
  const dateNaissanceError = dateNaissance !== "" && dateMesure !== "" && new Date(dateNaissance) > new Date(dateMesure) ? "La date de naissance doit être antérieure ou égale à la date de mesure." : "";
  const tailleError = taille !== "" && (Number.isNaN(tailleNum) || tailleNum <= 0) ? "Veuillez saisir une taille valide supérieure à 0 cm." : "";
  const poidsError = poids !== "" && (Number.isNaN(poidsNum) || poidsNum <= 0) ? "Veuillez saisir un poids valide supérieur à 0 kg." : "";

  const result = useMemo(() => {
    if (sexe === "" || !dateNaissance || !dateMesure || Number.isNaN(tailleNum) || tailleNum <= 0 || Number.isNaN(poidsNum) || poidsNum <= 0) {
      return null;
    }
    const b = new Date(dateNaissance);
    const m = new Date(dateMesure);
    if (Number.isNaN(b.getTime()) || Number.isNaN(m.getTime()) || b > m) return null;

    const ageAns = (m.getTime() - b.getTime()) / (1000 * 60 * 60 * 24 * 365.2425);
    const ageMois = Math.max(1, Math.round(ageAns * 12));
    const tailleM = tailleNum / 100;
    const imc = poidsNum / (tailleM * tailleM);
    const imcStr = imc.toFixed(1);

    const med = ageAns < 6 ? 15.8 : ageAns < 12 ? 17.5 : ageAns < 18 ? 20.5 : 21.7;
    const diff = imc - med;
    let percentile = "Autour du 50e percentile (repère médian indicatif)";
    let categorie = "Corpulence dans la zone médiane indicative";
    let courbe = "À suivre sur la courbe de croissance selon l'âge et le sexe.";
    let interp = "Estimation éducative par âge ; à confronter aux courbes pédiatriques.";
    if (diff < -2.2) {
      percentile = "Sous le 10e percentile (repère bas indicatif)";
      categorie = "Zone basse indicative selon l'âge";
      courbe = "Surveillance de la dynamique de croissance recommandée.";
      interp = "Valeur sous le repère médian indicatif ; avis médical conseillé.";
    } else if (diff > 3.2) {
      percentile = "Au-dessus du 90e percentile (repère élevé indicatif)";
      categorie = "Zone haute indicative selon l'âge";
      courbe = "Observation de la pente de la courbe conseillée.";
      interp = "Valeur au-dessus du repère médian indicatif ; à évaluer avec un médecin.";
    }

    return {
      imc: imcStr,
      percentile,
      categorie,
      courbeCroissance: courbe,
      interpretation: interp,
      referenceUtilisee: `Références pédiatriques par âge et sexe (${ageMois} mois)`,
      evolution: `Âge à la mesure : ${ageAns.toFixed(1)} ans ; écart indicatif : ${diff >= 0 ? "+" : ""}${diff.toFixed(1)} pts`,
    };
  }, [sexe, dateNaissance, dateMesure, tailleNum, poidsNum]);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(
      `IMC: ${result.imc}\nPercentile: ${result.percentile}\nCatégorie: ${result.categorie}\nCourbe de croissance: ${result.courbeCroissance}\nInterprétation: ${result.interpretation}\nRéférence utilisée: ${result.referenceUtilisee}\nÉvolution: ${result.evolution}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setSexe(""); setDateNaissance(""); setTaille(""); setPoids(""); setDateMesure(""); setCopied(false);
  };

  return (
    <section className="imc-enfant-1" aria-label="Calculateur IMC Enfant et Adolescent">
      <div className="imc-enfant-2">
        <h1 className="imc-enfant-3">IMC Enfant Calcul : Courbe de Croissance et Repères pour Enfants et Ados</h1>
        <p className="imc-enfant-4">
          Réalisez un imc enfant calcul informatif avec cet outil dédié au calcul imc enfant et à l'analyse des courbes. Que vous cherchiez calculer imc enfant, imc ados, calcul imc ado ou courbe imc, les résultats s'affichent automatiquement.
        </p>
        <p className="imc-enfant-4">
          Contrairement aux seuils adultes, l'évaluation chez l'enfant et l'adolescent repose sur l'âge à la date de mesure et la courbe imc.
        </p>
        <div className="imc-enfant-5" role="alert">
          <strong>Avertissement important :</strong> La classification standard de l'IMC concerne les adultes. Chez l'enfant et l'adolescent (ainsi que pendant la grossesse), un suivi médical est essentiel.
        </div>
        <div className="imc-enfant-6">
          <div className="imc-enfant-7">
            <div className="imc-enfant-8">
              <label htmlFor="enfant-sexe" className="imc-enfant-9">Sexe</label>
              <select id="enfant-sexe" value={sexe} onChange={(e) => setSexe(e.target.value)} className="imc-enfant-11">
                <option value="">Sélectionner</option>
                <option value="garcon">Garçon</option>
                <option value="fille">Fille</option>
              </select>
              {sexeError && <p className="imc-enfant-12">{sexeError}</p>}
            </div>
            <div className="imc-enfant-8">
              <label htmlFor="enfant-naissance" className="imc-enfant-9">Date de naissance</label>
              <input id="enfant-naissance" type="date" value={dateNaissance} onChange={(e) => setDateNaissance(e.target.value)} className="imc-enfant-10" />
              {dateNaissanceError && <p className="imc-enfant-12">{dateNaissanceError}</p>}
            </div>
            <div className="imc-enfant-8">
              <label htmlFor="enfant-taille" className="imc-enfant-9">Taille (cm)</label>
              <input id="enfant-taille" type="number" step="any" min="1" placeholder="Ex. : 135" value={taille} onChange={(e) => setTaille(e.target.value)} className="imc-enfant-10" />
              {tailleError && <p className="imc-enfant-12">{tailleError}</p>}
            </div>
            <div className="imc-enfant-8">
              <label htmlFor="enfant-poids" className="imc-enfant-9">Poids (kg)</label>
              <input id="enfant-poids" type="number" step="any" min="1" placeholder="Ex. : 30" value={poids} onChange={(e) => setPoids(e.target.value)} className="imc-enfant-10" />
              {poidsError && <p className="imc-enfant-12">{poidsError}</p>}
            </div>
            <div className="imc-enfant-8">
              <label htmlFor="enfant-mesure" className="imc-enfant-9">Date de mesure</label>
              <input id="enfant-mesure" type="date" value={dateMesure} onChange={(e) => setDateMesure(e.target.value)} className="imc-enfant-10" />
            </div>
          </div>
          {result && (
            <div className="imc-enfant-13" aria-live="polite">
              <div className="imc-enfant-14">
                <div className="imc-enfant-15"><p className="imc-enfant-16">IMC</p><p className="imc-enfant-17">{result.imc}</p></div>
                <div className="imc-enfant-15"><p className="imc-enfant-16">Percentile</p><p className="imc-enfant-17">{result.percentile}</p></div>
                <div className="imc-enfant-15"><p className="imc-enfant-16">Catégorie</p><p className="imc-enfant-17">{result.categorie}</p></div>
                <div className="imc-enfant-15"><p className="imc-enfant-16">Courbe de croissance</p><p className="imc-enfant-17">{result.courbeCroissance}</p></div>
                <div className="imc-enfant-15"><p className="imc-enfant-16">Interprétation</p><p className="imc-enfant-17">{result.interpretation}</p></div>
                <div className="imc-enfant-15"><p className="imc-enfant-16">Référence utilisée</p><p className="imc-enfant-17">{result.referenceUtilisee}</p></div>
                <div className="imc-enfant-15"><p className="imc-enfant-16">Évolution</p><p className="imc-enfant-17">{result.evolution}</p></div>
              </div>
              <div className="imc-enfant-18">
                <button type="button" onClick={handleCopy} className="imc-enfant-19">Copier le résultat</button>
                <button type="button" onClick={handleReset} className="imc-enfant-20">Réinitialiser</button>
                {copied && <span className="imc-enfant-21">Résultat copié.</span>}
              </div>
            </div>
          )}
        </div>
        <div className="imc-enfant-22">
          <svg width="520" height="86" viewBox="0 0 520 86" role="img" aria-label="Courbe schématique de croissance IMC selon l'âge" style={{ maxWidth: "100%", height: "auto" }}>
            <rect x="20" y="12" width="480" height="52" fill="#ffffff" stroke="#cbd5e1" />
            <path d="M 40 52 Q 180 34, 280 42 T 480 24" fill="none" stroke="#002395" strokeWidth="3" />
            <text x="260" y="78" fill="#0f172a" fontSize="11" textAnchor="middle">Suivi schématique de la courbe imc et imc courbe avec l'âge</text>
          </svg>
        </div>
        <h2 className="imc-enfant-23">Courbe imc et suivi pédiatrique</h2>
        <p className="imc-enfant-4">La courbe imc ou imc courbe permet d'observer la régularité de la croissance au fil des mois.</p>
        <p className="imc-enfant-4">Calcul imc enfant et calculer imc enfant nécessitent des dates exactes.</p>
        <h2 className="imc-enfant-23">Adolescence : imc ados et calcul imc ado</h2>
        <p className="imc-enfant-4">Imc ados, calcul imc ado, calcul imc ados et imc ado calcul accompagnent une période de poussées de croissance.</p>
        <p className="imc-enfant-4">Un médecin ou pédiatre reste la référence pour tout suivi.</p>
        <h2 className="imc-enfant-23">Importance de la date de mesure</h2>
        <p className="imc-enfant-4">Croiser date de naissance et date de mesure précise l'âge au moment de la pesée.</p>
        <p className="imc-enfant-4">Cela aide à comparer l'évolution de manière cohérente.</p>
        <h2 className="imc-enfant-23">Approche éducative et bienveillante</h2>
        <p className="imc-enfant-4">Privilégiez des habitudes positives sans pression sur les chiffres.</p>
        <p className="imc-enfant-4">Consultez un professionnel de santé en cas de doute.</p>


        <div className="maintenance-1">
          <p>Outils et guides complémentaires :</p>
          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/indice-de-masse-corporelle">Indice de Masse Corporelle (IMC)</a>
                <a href="/fr/imc-femme">IMC Femme et Indicateur Abdominal</a>
                <a href="/fr/imc-homme">IMC Homme et Analyse Adulte</a>
                <a href="/fr/calculateur-poids-ideal">Calculateur Poids Idéal par Formules</a>
                <a href="/fr/tableau-imc-normes">Tableau IMC et Normes de Référence</a>
                <a href="/fr/formule-calcul-imc">Formule et Calcul Détaillé de l'IMC</a>
              `),
            }}
          />
        </div>
        <div className="imc-enfant-24">
          <h2 className="imc-enfant-25">Questions fréquentes (FAQ)</h2>
          {frImcEnfantAdolescentFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={item.question} className="imc-enfant-26">
                <h3 className="imc-enfant-27">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex((prev) => (prev === idx ? null : idx))}
                    className="imc-enfant-28"
                  >
                    <span>{item.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="imc-enfant-29">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

