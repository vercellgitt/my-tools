"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculSmicBrutEnNetFaqs } from "./faq";
import "./style.css";

const WARN = "Veuillez compléter votre saisie.";

const SMIC_TABLE: Record<string, Record<string, number>> = {
  "2026-01": { france: 11.88, mayotte: 8.98 },
  "2024-11": { france: 11.88, mayotte: 8.98 },
  "2024-01": { france: 11.65, mayotte: 8.80 },
  "2023-05": { france: 11.52, mayotte: 8.70 },
};

export default function CalculSmicBrutEnNet() {
  const [anneeDate, setAnneeDate] = useState("2026-01");
  const [region, setRegion] = useState("france");
  const [heuresSem, setHeuresSem] = useState("");
  const [temps, setTemps] = useState("plein");
  const [age, setAge] = useState("");
  const [contrat, setContrat] = useState("classique");
  const [anneeApp, setAnneeApp] = useState("1");
  const [mutuelle, setMutuelle] = useState("");
  const [heuresSup, setHeuresSup] = useState("");
  const [pas, setPas] = useState("");
  const [primes, setPrimes] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const isValid =
    heuresSem.trim() !== "" && Number(heuresSem) > 0 &&
    age.trim() !== "" && Number(age) > 0 &&
    mutuelle.trim() !== "" && Number(mutuelle) >= 0 &&
    heuresSup.trim() !== "" && Number(heuresSup) >= 0 &&
    pas.trim() !== "" && Number(pas) >= 0 &&
    primes.trim() !== "" && Number(primes) >= 0;

  const res = useMemo(() => {
    if (!isValid) return null;
    const hs = Number(heuresSem);
    const userAge = Number(age);
    const mut = Number(mutuelle);
    const hsup = Number(heuresSup);
    const tauxPas = Number(pas) / 100;
    const prm = Number(primes);

    const legalHBrut = SMIC_TABLE[anneeDate]?.[region] ?? 11.88;
    let coeff = 1;
    if (contrat === "apprentissage") {
      const ya = Number(anneeApp);
      if (userAge < 18) coeff = ya === 1 ? 0.27 : ya === 2 ? 0.39 : 0.55;
      else if (userAge <= 20) coeff = ya === 1 ? 0.43 : ya === 2 ? 0.51 : 0.67;
      else if (userAge <= 25) coeff = ya === 1 ? 0.53 : ya === 2 ? 0.61 : 0.78;
      else coeff = 1.0;
    }

    const hBrut = legalHBrut * coeff;
    const cotRate = contrat === "apprentissage" ? 0.0 : 0.21;
    const hNet = hBrut * (1 - cotRate);

    const heuresMois = (hs * 52) / 12;
    const brutMois = hBrut * heuresMois + hsup * hBrut * 1.25 + prm;
    const cotisationsMois = brutMois * cotRate;
    const netAvantImpotMois = brutMois - cotisationsMois - mut;
    const netApresImpotMois = netAvantImpotMois * (1 - tauxPas);

    return {
      legalHBrut,
      hBrut,
      hNet,
      jBrut: (brutMois * 12) / 260,
      jNet: (netAvantImpotMois * 12) / 260,
      hebdoBrut: (brutMois * 12) / 52,
      hebdoNet: (netAvantImpotMois * 12) / 52,
      moisBrut: brutMois,
      moisNet: netAvantImpotMois,
      anBrut: brutMois * 12,
      anNet: netAvantImpotMois * 12,
      netApresImpotMois,
      cotisationsMois,
      pctNet: brutMois > 0 ? Math.max(0, Math.min(100, (netApresImpotMois / brutMois) * 100)) : 0,
      pctCot: brutMois > 0 ? Math.max(0, Math.min(100, ((cotisationsMois + mut) / brutMois) * 100)) : 0,
    };
  }, [isValid, anneeDate, region, heuresSem, age, contrat, anneeApp, mutuelle, heuresSup, pas, primes]);

  const fmt = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

  const handleReset = () => {
    setHeuresSem(""); setAge(""); setMutuelle(""); setHeuresSup(""); setPas(""); setPrimes("");
    setAnneeDate("2026-01"); setRegion("france"); setTemps("plein"); setContrat("classique"); setAnneeApp("1"); setCopied(false);
  };

  const handleCopy = () => {
    if (!res) return;
    navigator.clipboard.writeText(
      `SMIC horaire brut : ${fmt(res.hBrut)} | Net : ${fmt(res.hNet)} | Mensuel brut : ${fmt(res.moisBrut)} | Mensuel net : ${fmt(res.moisNet)}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="calcul-smic-brut-en-net-1">
      <h1 className="calcul-smic-brut-en-net-2">
        Calcul SMIC Brut en Net – Simulateur Officiel France &amp; Mayotte
      </h1>

      <section className="calcul-smic-brut-en-net-3" aria-label="Formulaire de calcul SMIC brut en net">
        <div className="calcul-smic-brut-en-net-4">
          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-date" className="calcul-smic-brut-en-net-6">Année et date du SMIC</label>
            <select id="t4-date" value={anneeDate} onChange={(e) => setAnneeDate(e.target.value)} className="calcul-smic-brut-en-net-7">
              <option value="2026-01">Janvier 2026</option>
              <option value="2024-11">Novembre 2024</option>
              <option value="2024-01">Janvier 2024</option>
              <option value="2023-05">Mai 2023</option>
            </select>
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-region" className="calcul-smic-brut-en-net-6">Région</label>
            <select id="t4-region" value={region} onChange={(e) => setRegion(e.target.value)} className="calcul-smic-brut-en-net-7">
              <option value="france">France</option>
              <option value="mayotte">Mayotte</option>
            </select>
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-heures" className="calcul-smic-brut-en-net-6">Heures de travail par semaine</label>
            <input id="t4-heures" type="number" step="0.5" min="1" value={heuresSem} onChange={(e) => setHeuresSem(e.target.value)} placeholder="Ex : 35" className="calcul-smic-brut-en-net-7" />
            {(heuresSem.trim() === "" || Number(heuresSem) <= 0) && <p className="calcul-smic-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-temps" className="calcul-smic-brut-en-net-6">Temps de travail</label>
            <select id="t4-temps" value={temps} onChange={(e) => setTemps(e.target.value)} className="calcul-smic-brut-en-net-7">
              <option value="plein">Temps plein</option>
              <option value="partiel">Temps partiel</option>
            </select>
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-age" className="calcul-smic-brut-en-net-6">Âge</label>
            <input id="t4-age" type="number" step="1" min="15" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Ex : 25" className="calcul-smic-brut-en-net-7" />
            {(age.trim() === "" || Number(age) <= 0) && <p className="calcul-smic-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-contrat" className="calcul-smic-brut-en-net-6">Type de contrat</label>
            <select id="t4-contrat" value={contrat} onChange={(e) => setContrat(e.target.value)} className="calcul-smic-brut-en-net-7">
              <option value="classique">Classique</option>
              <option value="apprentissage">Apprentissage</option>
            </select>
          </div>

          {contrat === "apprentissage" && (
            <div className="calcul-smic-brut-en-net-5">
              <label htmlFor="t4-app" className="calcul-smic-brut-en-net-6">Année d’apprentissage</label>
              <select id="t4-app" value={anneeApp} onChange={(e) => setAnneeApp(e.target.value)} className="calcul-smic-brut-en-net-7">
                <option value="1">1ère année</option>
                <option value="2">2ème année</option>
                <option value="3">3ème année</option>
              </select>
            </div>
          )}

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-mutuelle" className="calcul-smic-brut-en-net-6">Mutuelle mensuelle (€)</label>
            <input id="t4-mutuelle" type="number" step="1" min="0" value={mutuelle} onChange={(e) => setMutuelle(e.target.value)} placeholder="Ex : 30" className="calcul-smic-brut-en-net-7" />
            {(mutuelle.trim() === "" || Number(mutuelle) < 0) && <p className="calcul-smic-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-hsup" className="calcul-smic-brut-en-net-6">Heures supplémentaires / mois</label>
            <input id="t4-hsup" type="number" step="0.5" min="0" value={heuresSup} onChange={(e) => setHeuresSup(e.target.value)} placeholder="Ex : 0" className="calcul-smic-brut-en-net-7" />
            {(heuresSup.trim() === "" || Number(heuresSup) < 0) && <p className="calcul-smic-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-pas" className="calcul-smic-brut-en-net-6">Taux de prélèvement à la source (%)</label>
            <input id="t4-pas" type="number" step="0.1" min="0" value={pas} onChange={(e) => setPas(e.target.value)} placeholder="Ex : 0" className="calcul-smic-brut-en-net-7" />
            {(pas.trim() === "" || Number(pas) < 0) && <p className="calcul-smic-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-smic-brut-en-net-5">
            <label htmlFor="t4-primes" className="calcul-smic-brut-en-net-6">Primes mensuelles (€)</label>
            <input id="t4-primes" type="number" step="1" min="0" value={primes} onChange={(e) => setPrimes(e.target.value)} placeholder="Ex : 0" className="calcul-smic-brut-en-net-7" />
            {(primes.trim() === "" || Number(primes) < 0) && <p className="calcul-smic-brut-en-net-8" role="alert">{WARN}</p>}
          </div>
        </div>

        {res && (
          <div className="calcul-smic-brut-en-net-9">
            <button type="button" onClick={handleReset} className="calcul-smic-brut-en-net-10 calcul-smic-brut-en-net-11">Réinitialiser</button>
            <button type="button" onClick={handleCopy} className="calcul-smic-brut-en-net-10">{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" onClick={() => window.print()} className="calcul-smic-brut-en-net-10 calcul-smic-brut-en-net-12">Imprimer</button>
          </div>
        )}
      </section>

      {res && (
        <section className="calcul-smic-brut-en-net-13" aria-live="polite">
          <h2 className="calcul-smic-brut-en-net-14">Résultats automatiques SMIC Brut / Net</h2>
          <div className="calcul-smic-brut-en-net-15">
            <div className="calcul-smic-brut-en-net-16"><p className="calcul-smic-brut-en-net-17">SMIC horaire brut</p><p className="calcul-smic-brut-en-net-18">{fmt(res.hBrut)}</p></div>
            <div className="calcul-smic-brut-en-net-16"><p className="calcul-smic-brut-en-net-17">SMIC horaire net</p><p className="calcul-smic-brut-en-net-18">{fmt(res.hNet)}</p></div>
            <div className="calcul-smic-brut-en-net-16"><p className="calcul-smic-brut-en-net-17">Salaire net après impôt / mois</p><p className="calcul-smic-brut-en-net-18">{fmt(res.netApresImpotMois)}</p></div>
            <div className="calcul-smic-brut-en-net-16"><p className="calcul-smic-brut-en-net-17">Cotisations salariales / mois</p><p className="calcul-smic-brut-en-net-18">{fmt(res.cotisationsMois)}</p></div>
            <div className="calcul-smic-brut-en-net-16"><p className="calcul-smic-brut-en-net-17">SMIC légal de référence</p><p className="calcul-smic-brut-en-net-18">{fmt(res.legalHBrut)} / h</p></div>
          </div>

          <div className="calcul-smic-brut-en-net-19">
            <div className="calcul-smic-brut-en-net-20" role="img" aria-label="Graphique SMIC brut et net">
              <div className="calcul-smic-brut-en-net-21" style={{ width: `${res.pctNet}%` }} />
              <div className="calcul-smic-brut-en-net-22" style={{ width: `${res.pctCot}%` }} />
            </div>
            <div className="calcul-smic-brut-en-net-23">
              <span>Net perçu : {res.pctNet.toFixed(1)} %</span>
              <span>Cotisations & mutuelle : {res.pctCot.toFixed(1)} %</span>
            </div>
          </div>

          <table className="calcul-smic-brut-en-net-24">
            <thead>
              <tr><th>Période</th><th>Brut (€)</th><th>Net (€)</th></tr>
            </thead>
            <tbody>
              <tr><td>Horaire</td><td>{fmt(res.hBrut)}</td><td>{fmt(res.hNet)}</td></tr>
              <tr><td>Journalier</td><td>{fmt(res.jBrut)}</td><td>{fmt(res.jNet)}</td></tr>
              <tr><td>Hebdomadaire</td><td>{fmt(res.hebdoBrut)}</td><td>{fmt(res.hebdoNet)}</td></tr>
              <tr><td>Mensuel</td><td>{fmt(res.moisBrut)}</td><td>{fmt(res.moisNet)}</td></tr>
              <tr><td>Annuel</td><td>{fmt(res.anBrut)}</td><td>{fmt(res.anNet)}</td></tr>
            </tbody>
          </table>

          <h3 className="calcul-smic-brut-en-net-14" style={{ marginTop: "18px" }}>Historique des montants du SMIC horaire brut</h3>
          <table className="calcul-smic-brut-en-net-24">
            <thead>
              <tr><th>Date</th><th>France (€/h)</th><th>Mayotte (€/h)</th></tr>
            </thead>
            <tbody>
              <tr><td>Janvier 2026 / Nov. 2024</td><td>11,88 €</td><td>8,98 €</td></tr>
              <tr><td>Janvier 2024</td><td>11,65 €</td><td>8,80 €</td></tr>
              <tr><td>Mai 2023</td><td>11,52 €</td><td>8,70 €</td></tr>
            </tbody>
          </table>
        </section>
      )}

      <article className="calcul-smic-brut-en-net-25">
        <p>Notre simulateur de <strong>calcul smic brut en net</strong> permet de calculer le smic brut en net instantanément selon la région (France ou Mayotte) et la date d’entrée en vigueur. Le smic brut net calcul fonctionne automatiquement sans bouton.</p>
        <p>Que vous recherchiez un salaire brut et net smic, un salaire smic brut net ou le smic brut net en contrat d’apprentissage, chaque résultat s’actualise dès que les champs obligatoires sont renseignés.</p>

        <h2>Comment faire le calcul smic brut net</h2>
        <p>Sélectionnez la date du SMIC, votre région, indiquez vos heures par semaine, votre âge, le type de contrat, votre mutuelle mensuelle, les heures supplémentaires, le taux de prélèvement à la source et les primes.</p>

        <h2>SMIC brut net en contrat classique et apprentissage</h2>
        <p>Les apprentis perçoivent un pourcentage du SMIC légal selon leur âge et leur année d’apprentissage, avec une exonération totale ou partielle de cotisations salariales.</p>

        <h2>Comparaison avec le SMIC légal</h2>
        <p>Le tableau récapitule le SMIC horaire, journalier, hebdomadaire, mensuel et annuel en brut et en net afin de vérifier rapidement votre bulletin de paie.</p>

        <h2>Historique et évolution du SMIC en France</h2>
        <p>Suivez l’évolution des taux horaires du SMIC en métropole et à Mayotte grâce au tableau historique intégré.</p>
      </article>

      {/* Internal and Links */}
      <div className="maintenance-1">
        <p>Ces calculatrices et outils peuvent également vous être utiles :</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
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
        <a href="/fr/taux-horaire-brut-en-net">
          Taux horaire brut en net
        </a>
        <a href="/fr/taux-horaire-net-en-brut">
          Taux horaire net en brut
        </a>
        <a href="/fr/calcul-taux-horaire">
          Calcul taux horaire
        </a>
            `),
          }}
        />
      </div>

      <section className="calcul-smic-brut-en-net-26">
        <h2>Questions fréquentes sur le calcul SMIC brut en net</h2>
        {frCalculSmicBrutEnNetFaqs.map((item, idx) => (
          <div key={idx} className="calcul-smic-brut-en-net-27">
            <h3 className="calcul-smic-brut-en-net-28">
              <button
                type="button"
                className="calcul-smic-brut-en-net-29"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="calcul-smic-brut-en-net-30">{item.answer}</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
