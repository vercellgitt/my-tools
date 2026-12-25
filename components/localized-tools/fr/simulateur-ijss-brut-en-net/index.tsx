"use client";
import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frSimulateurIjssBrutNetFaqs } from "./faq";
import "./style.css";

export default function ToolComponent() {
  const [ijssBrute, set_ijssBrute] = useState("");
  const [jours, set_jours] = useState("");
  const [csg, set_csg] = useState("");
  const [crds, set_crds] = useState("");
  const [pas, set_pas] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => ({
    ijssBrute: !ijssBrute || Number(ijssBrute) <= 0 ? "Veuillez saisir une IJSS brute valide." : "",
    jours: !jours || Number(jours) <= 0 ? "Veuillez saisir le nombre de jours." : "",
    csg: csg === "" || Number(csg) < 0 ? "Veuillez saisir le taux CSG." : "",
    crds: crds === "" || Number(crds) < 0 ? "Veuillez saisir le taux CRDS." : "",
    pas: pas === "" || Number(pas) < 0 ? "Veuillez saisir le taux PAS (0 ou plus)." : "",
  }), [ijssBrute, jours, csg, crds, pas]);

  const isValid = Object.values(errors).every((e) => e === "");

  const result = useMemo(() => {
    if (!isValid) return null;
    const b = Number(ijssBrute);
    const j = Number(jours);
    const tauxCsg = Number(csg) / 100;
    const tauxCrds = Number(crds) / 100;
    const tauxPas = Number(pas) / 100;
    const mCsg = b * j * tauxCsg;
    const mCrds = b * j * tauxCrds;
    const mPas = b * j * tauxPas;
    const totalBrut = b * j;
    const totalNet = Math.max(0, totalBrut - mCsg - mCrds - mPas);
    const netJour = totalNet / j;
    return { netJour, mCsg, mCrds, mPas, totalNet, diff: totalBrut - totalNet };
  }, [isValid, ijssBrute, jours, csg, crds, pas]);

  const handleReset = () => {
    set_ijssBrute("");
    set_jours("");
    set_csg("");
    set_crds("");
    set_pas("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ijss-brut-net-1">
      <h1 className="ijss-brut-net-2">Simulateur IJSS Brut en Net – Conversion et détail des retenues</h1>

      <div className="ijss-brut-net-3">
        <div className="ijss-brut-net-4">
          <label className="ijss-brut-net-5" htmlFor="ijss-brut-net-ijssBrute">IJSS brute journalière (€)</label>
          <input id="ijss-brut-net-ijssBrute" type="number" className="ijss-brut-net-6" value={ijssBrute} onChange={(e) => set_ijssBrute(e.target.value)} placeholder="Ex: 35" />
          {errors.ijssBrute && <p className="ijss-brut-net-7">{errors.ijssBrute}</p>}
        </div>
        <div className="ijss-brut-net-4">
          <label className="ijss-brut-net-5" htmlFor="ijss-brut-net-jours">Nombre de jours</label>
          <input id="ijss-brut-net-jours" type="number" className="ijss-brut-net-6" value={jours} onChange={(e) => set_jours(e.target.value)} placeholder="Ex: 15" />
          {errors.jours && <p className="ijss-brut-net-7">{errors.jours}</p>}
        </div>
        <div className="ijss-brut-net-4">
          <label className="ijss-brut-net-5" htmlFor="ijss-brut-net-csg">Taux CSG (%)</label>
          <input id="ijss-brut-net-csg" type="number" className="ijss-brut-net-6" value={csg} onChange={(e) => set_csg(e.target.value)} placeholder="Ex: 6.2" />
          {errors.csg && <p className="ijss-brut-net-7">{errors.csg}</p>}
        </div>
        <div className="ijss-brut-net-4">
          <label className="ijss-brut-net-5" htmlFor="ijss-brut-net-crds">Taux CRDS (%)</label>
          <input id="ijss-brut-net-crds" type="number" className="ijss-brut-net-6" value={crds} onChange={(e) => set_crds(e.target.value)} placeholder="Ex: 0.5" />
          {errors.crds && <p className="ijss-brut-net-7">{errors.crds}</p>}
        </div>
        <div className="ijss-brut-net-4">
          <label className="ijss-brut-net-5" htmlFor="ijss-brut-net-pas">Prélèvement à la source (%)</label>
          <input id="ijss-brut-net-pas" type="number" className="ijss-brut-net-6" value={pas} onChange={(e) => set_pas(e.target.value)} placeholder="Ex: 0" />
          {errors.pas && <p className="ijss-brut-net-7">{errors.pas}</p>}
        </div>
      </div>

      {result && (
        <div className="ijss-brut-net-8" role="region" aria-label="Résultats de la simulation">
          <p className="ijss-brut-net-9">Résultats estimés</p>
          <div className="ijss-brut-net-10">
            <div className="ijss-brut-net-11"><span className="ijss-brut-net-12">IJSS nette / jour</span><span className="ijss-brut-net-13">{result.netJour.toFixed(2)} €</span></div>
            <div className="ijss-brut-net-11"><span className="ijss-brut-net-12">CSG déduite</span><span className="ijss-brut-net-13">{result.mCsg.toFixed(2)} €</span></div>
            <div className="ijss-brut-net-11"><span className="ijss-brut-net-12">CRDS déduite</span><span className="ijss-brut-net-13">{result.mCrds.toFixed(2)} €</span></div>
            <div className="ijss-brut-net-11"><span className="ijss-brut-net-12">Impôt (PAS)</span><span className="ijss-brut-net-13">{result.mPas.toFixed(2)} €</span></div>
            <div className="ijss-brut-net-11"><span className="ijss-brut-net-12">Montant net total</span><span className="ijss-brut-net-13">{result.totalNet.toFixed(2)} €</span></div>
            <div className="ijss-brut-net-11"><span className="ijss-brut-net-12">Différence brut / net</span><span className="ijss-brut-net-13">{result.diff.toFixed(2)} €</span></div>
          </div>
          <div className="ijss-brut-net-14">
            <button type="button" className="ijss-brut-net-15" onClick={handleCopy}>{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" className="ijss-brut-net-15" onClick={() => window.print()}>Imprimer</button>
            <button type="button" className="ijss-brut-net-16" onClick={handleReset}>Réinitialiser</button>
          </div>
        </div>
      )}

      <div className="ijss-brut-net-17">
        <p className="ijss-brut-net-19">Le simulateur calcul ijss brut en net convertit vos indemnités brutes en nettes en tenant compte de la CSG, de la CRDS et de votre taux de prélèvement à la source.</p>
        <h2 className="ijss-brut-net-18">Retenues sur les IJSS</h2>
        <p className="ijss-brut-net-19">Les indemnités journalières sont soumises par défaut à 6,2 % de CSG et 0,5 % de CRDS avant éventuel prélèvement à la source.</p>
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
        <a href="/fr/calcul-indemnites-journalieres-msa">
          Calcul Indemnités Journalières MSA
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

      <div className="ijss-brut-net-26">
        <h2 className="ijss-brut-net-18">Questions fréquentes (FAQ)</h2>
        {frSimulateurIjssBrutNetFaqs.map((faq, idx) => (
          <div key={idx} className="ijss-brut-net-27">
            <h3 className="ijss-brut-net-28">
              <button type="button" className="ijss-brut-net-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="ijss-brut-net-30">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
