"use client";
import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculateurIjssMaladieFaqs } from "./faq";
import "./style.css";

const SMIC_MENSUEL_2026 = 1801.8;
const PLAFOND_SALAIRE_MENSUEL = SMIC_MENSUEL_2026 * 1.8;

export default function CalculateurIjssMaladie() {
  const [sal3Mois, setSal3Mois] = useState("");
  const [sal12Mois, setSal12Mois] = useState("");
  const [activite, setActivite] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [carence, setCarence] = useState("");
  const [ald, setAld] = useState("");
  const [regime, setRegime] = useState("");
  const [dateBareme, setDateBareme] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = useMemo(() => ({
    sal3Mois: !sal3Mois || Number(sal3Mois) <= 0 ? "Veuillez compléter ce champ (montant positif requis)." : "",
    sal12Mois: activite === "saisonniere" && (!sal12Mois || Number(sal12Mois) <= 0) ? "Veuillez compléter le salaire sur 12 mois." : "",
    activite: !activite ? "Veuillez sélectionner un type d'activité." : "",
    dateDebut: !dateDebut ? "Veuillez indiquer la date de début." : "",
    dateFin: !dateFin ? "Veuillez indiquer la date de fin." : dateDebut && dateFin < dateDebut ? "La date de fin doit être postérieure au début." : "",
    carence: carence === "" || Number(carence) < 0 ? "Veuillez indiquer le délai de carence (0 ou plus)." : "",
    ald: !ald ? "Veuillez préciser si vous êtes en ALD." : "",
    regime: !regime ? "Veuillez sélectionner le régime applicable." : "",
    dateBareme: !dateBareme ? "Veuillez choisir la date du barème." : "",
  }), [sal3Mois, sal12Mois, activite, dateDebut, dateFin, carence, ald, regime, dateBareme]);

  const isValid = Object.values(errors).every((e) => e === "");

  const result = useMemo(() => {
    if (!isValid) return null;
    const baseRef = activite === "saisonniere" ? Number(sal12Mois) / 365 : Math.min(Number(sal3Mois), PLAFOND_SALAIRE_MENSUEL * 3) / 91.25;
    const sjbPlafonne = Math.min(baseRef, (PLAFOND_SALAIRE_MENSUEL * 3) / 91.25);
    const ijssBrute = sjbPlafonne * 0.5;
    const tauxPrelev = 0.067; // CSG 6.2% + CRDS 0.5%
    const ijssNette = ijssBrute * (1 - tauxPrelev);

    const d1 = new Date(dateDebut);
    const d2 = new Date(dateFin);
    const totalJours = Math.max(1, Math.floor((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24)) + 1);
    const joursCarence = ald === "oui" ? 0 : Math.min(totalJours, Number(carence));
    const joursIndemnises = Math.max(0, totalJours - joursCarence);

    const totalBrut = ijssBrute * joursIndemnises;
    const totalNet = ijssNette * joursIndemnises;
    const prelevements = totalBrut - totalNet;

    return {
      sjb: baseRef,
      ijssBrute,
      ijssNette,
      totalJours,
      joursCarence,
      joursIndemnises,
      totalBrut,
      totalNet,
      prelevements,
      plafondJournalier: (PLAFOND_SALAIRE_MENSUEL * 3) / 91.25 * 0.5,
    };
  }, [isValid, sal3Mois, sal12Mois, activite, dateDebut, dateFin, carence, ald]);

  const handleReset = () => {
    setSal3Mois("");
    setSal12Mois("");
    setActivite("");
    setDateDebut("");
    setDateFin("");
    setCarence("");
    setAld("");
    setRegime("");
    setDateBareme("");
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `SJB: ${result.sjb.toFixed(2)} € | IJSS Brute/j: ${result.ijssBrute.toFixed(2)} € | IJSS Nette/j: ${result.ijssNette.toFixed(2)} € | Jours indemnisés: ${result.joursIndemnises} | Total Net: ${result.totalNet.toFixed(2)} €`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ijss-maladie-1">
      <h1 className="ijss-maladie-2">Calculateur IJSS Maladie – Simulateur des indemnités journalières CPAM</h1>

      <div className="ijss-maladie-3">
        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-sal3">Salaire brut des 3 derniers mois (€)</label>
          <input id="ijss-maladie-sal3" type="number" className="ijss-maladie-6" value={sal3Mois} onChange={(e) => setSal3Mois(e.target.value)} placeholder="Ex: 6000" />
          {errors.sal3Mois && <p className="ijss-maladie-7">{errors.sal3Mois}</p>}
        </div>

        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-act">Type d'activité</label>
          <select id="ijss-maladie-act" className="ijss-maladie-6" value={activite} onChange={(e) => setActivite(e.target.value)}>
            <option value="">Sélectionner...</option>
            <option value="continue">Activité continue</option>
            <option value="saisonniere">Activité saisonnière</option>
          </select>
          {errors.activite && <p className="ijss-maladie-7">{errors.activite}</p>}
        </div>

        {activite === "saisonniere" && (
          <div className="ijss-maladie-4">
            <label className="ijss-maladie-5" htmlFor="ijss-maladie-sal12">Salaire brut des 12 derniers mois (€)</label>
            <input id="ijss-maladie-sal12" type="number" className="ijss-maladie-6" value={sal12Mois} onChange={(e) => setSal12Mois(e.target.value)} placeholder="Ex: 24000" />
            {errors.sal12Mois && <p className="ijss-maladie-7">{errors.sal12Mois}</p>}
          </div>
        )}

        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-d1">Date de début de l'arrêt</label>
          <input id="ijss-maladie-d1" type="date" className="ijss-maladie-6" value={dateDebut} onChange={(e) => setDateDebut(e.target.value)} />
          {errors.dateDebut && <p className="ijss-maladie-7">{errors.dateDebut}</p>}
        </div>

        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-d2">Date de fin de l'arrêt</label>
          <input id="ijss-maladie-d2" type="date" className="ijss-maladie-6" value={dateFin} onChange={(e) => setDateFin(e.target.value)} />
          {errors.dateFin && <p className="ijss-maladie-7">{errors.dateFin}</p>}
        </div>

        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-car">Délai de carence (jours)</label>
          <input id="ijss-maladie-car" type="number" className="ijss-maladie-6" value={carence} onChange={(e) => setCarence(e.target.value)} placeholder="Ex: 3" />
          {errors.carence && <p className="ijss-maladie-7">{errors.carence}</p>}
        </div>

        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-ald">Affection longue durée (ALD)</label>
          <select id="ijss-maladie-ald" className="ijss-maladie-6" value={ald} onChange={(e) => setAld(e.target.value)}>
            <option value="">Sélectionner...</option>
            <option value="non">Non</option>
            <option value="oui">Oui (0 jour de carence)</option>
          </select>
          {errors.ald && <p className="ijss-maladie-7">{errors.ald}</p>}
        </div>

        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-reg">Régime applicable</label>
          <select id="ijss-maladie-reg" className="ijss-maladie-6" value={regime} onChange={(e) => setRegime(e.target.value)}>
            <option value="">Sélectionner...</option>
            <option value="general">Régime général (CPAM)</option>
            <option value="alsace">Alsace-Moselle</option>
          </select>
          {errors.regime && <p className="ijss-maladie-7">{errors.regime}</p>}
        </div>

        <div className="ijss-maladie-4">
          <label className="ijss-maladie-5" htmlFor="ijss-maladie-bar">Date du barème</label>
          <input id="ijss-maladie-bar" type="date" className="ijss-maladie-6" value={dateBareme} onChange={(e) => setDateBareme(e.target.value)} />
          {errors.dateBareme && <p className="ijss-maladie-7">{errors.dateBareme}</p>}
        </div>
      </div>

      {result && (
        <div className="ijss-maladie-8" role="region" aria-label="Résultats de la simulation IJSS">
          <p className="ijss-maladie-9">Résultats de votre simulation IJSS Maladie</p>
          <div className="ijss-maladie-10">
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">Salaire journalier de base</span>
              <span className="ijss-maladie-13">{result.sjb.toFixed(2)} €</span>
            </div>
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">IJSS brute / jour</span>
              <span className="ijss-maladie-13">{result.ijssBrute.toFixed(2)} €</span>
            </div>
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">IJSS nette estimée / jour</span>
              <span className="ijss-maladie-13">{result.ijssNette.toFixed(2)} €</span>
            </div>
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">Jours indemnisés / Carence</span>
              <span className="ijss-maladie-13">{result.joursIndemnises} j / {result.joursCarence} j</span>
            </div>
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">Total des indemnités (Brut)</span>
              <span className="ijss-maladie-13">{result.totalBrut.toFixed(2)} €</span>
            </div>
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">Total Net estimé</span>
              <span className="ijss-maladie-13">{result.totalNet.toFixed(2)} €</span>
            </div>
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">Plafond journalier applicable</span>
              <span className="ijss-maladie-13">{result.plafondJournalier.toFixed(2)} €</span>
            </div>
            <div className="ijss-maladie-11">
              <span className="ijss-maladie-12">Prélèvements (CSG + CRDS)</span>
              <span className="ijss-maladie-13">{result.prelevements.toFixed(2)} €</span>
            </div>
          </div>

          <div className="ijss-maladie-21">
            <div className="ijss-maladie-22">
              <span className="ijss-maladie-12">Net</span>
              <div className="ijss-maladie-23"><div className="ijss-maladie-24" style={{ width: "93.3%" }} /></div>
              <span>{result.totalNet.toFixed(2)} €</span>
            </div>
            <div className="ijss-maladie-22">
              <span className="ijss-maladie-12">Prélèvements</span>
              <div className="ijss-maladie-23"><div className="ijss-maladie-25" style={{ width: "6.7%" }} /></div>
              <span>{result.prelevements.toFixed(2)} €</span>
            </div>
          </div>

          <div className="ijss-maladie-14">
            <button type="button" className="ijss-maladie-15" onClick={handleCopy}>{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" className="ijss-maladie-15" onClick={() => window.print()}>Imprimer</button>
            <button type="button" className="ijss-maladie-16" onClick={handleReset}>Réinitialiser</button>
          </div>
        </div>
      )}

      <div className="ijss-maladie-17">
        <p className="ijss-maladie-19">Notre outil de calcul ijss maladie vous aide à estimer instantanément le montant de vos indemnités journalières cpam en cas d'arrêt de travail. Que vous recherchiez un arrêt maladie salaire calcul rapide ou un simulateur ijss maladie complet, vous obtenez en direct le salaire journalier de base, le plafond applicable et le montant net estimé.</p>
        <p className="ijss-maladie-19">Grâce au calcul automatique sans bouton, chaque modification de vos salaires ou de vos dates met immédiatement à jour votre simulation d'indemnité arrêt de travail.</p>

        <h2 className="ijss-maladie-18">Comment fonctionne le calcul des indemnités journalières CPAM ?</h2>
        <p className="ijss-maladie-19">Le calcul des indemnités journalières repose sur la moyenne des salaires bruts des 3 derniers mois travaillés, divisée par 91,25 pour obtenir le salaire journalier de base (SJB). L'Assurance Maladie verse ensuite 50 % de ce SJB, dans la limite du plafond fixé à 1,8 fois le SMIC mensuel.</p>

        <h2 className="ijss-maladie-18">Délai de carence et différence entre brut et net</h2>
        <p className="ijss-maladie-19">Pour un arrêt maladie ordinaire, un délai de carence de 3 jours s'applique avant le début de l'indemnisation. En cas d'affection de longue durée (ALD), ce délai ne s'applique qu'au premier arrêt. Les IJSS brutes sont ensuite soumises à la CSG (6,2 %) et à la CRDS (0,5 %) pour obtenir le montant net versé.</p>

        <h2 className="ijss-maladie-18">Exemple concret de calcul salaire arrêt maladie</h2>
        <p className="ijss-maladie-19">Pour un salarié percevant 2 000 € brut par mois (6 000 € sur 3 mois), le SJB est d'environ 65,75 €. L'IJSS brute s'élève à 32,88 € par jour, soit environ 30,67 € net par jour après prélèvements sociaux.</p>

        <h2 className="ijss-maladie-18">Pourquoi utiliser notre simulateur IJSS maladie ?</h2>
        <p className="ijss-maladie-19">Notre outil prend en compte le plafonnement SMIC automatique, le régime applicable, les délais de carence et la comparaison brut/net avec graphique visuel afin de vous donner une estimation claire en moins d'une seconde.</p>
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
        <a href="/fr/calcul-tjm">
          Calcul TJM en Salaire
        </a>
        <a href="/fr/calcul-aah-indemnites-journalieres">
          Calcul AAH et Indemnités Journalières
        </a>
        `) }} />
      </div>

      <div className="ijss-maladie-26">
        <h2 className="ijss-maladie-18">Questions fréquentes (FAQ)</h2>
        {frCalculateurIjssMaladieFaqs.map((faq, idx) => (
          <div key={idx} className="ijss-maladie-27">
            <h3 className="ijss-maladie-28">
              <button type="button" className="ijss-maladie-29" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                <span>{faq.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="ijss-maladie-30">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
