"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frTauxHoraireNetEnBrutFaqs } from "./faq";
import "./style.css";

const WARN = "Veuillez compléter votre saisie.";

export default function TauxHoraireNetEnBrut() {
  const [tauxNet, setTauxNet] = useState("");
  const [typeNet, setTypeNet] = useState("avant");
  const [statut, setStatut] = useState("non-cadre");
  const [secteur, setSecteur] = useState("prive");
  const [heuresSem, setHeuresSem] = useState("");
  const [temps, setTemps] = useState("plein");
  const [mutuelle, setMutuelle] = useState("");
  const [primes, setPrimes] = useState("");
  const [pas, setPas] = useState("");
  const [alsace, setAlsace] = useState("non");
  const [annee, setAnnee] = useState("2026");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const isValid =
    tauxNet.trim() !== "" && Number(tauxNet) > 0 &&
    heuresSem.trim() !== "" && Number(heuresSem) > 0 &&
    mutuelle.trim() !== "" && Number(mutuelle) >= 0 &&
    primes.trim() !== "" && Number(primes) >= 0 &&
    pas.trim() !== "" && Number(pas) >= 0;

  const res = useMemo(() => {
    if (!isValid) return null;
    const tn = Number(tauxNet);
    const hs = Number(heuresSem);
    const mut = Number(mutuelle);
    const prm = Number(primes);
    const tauxPas = Number(pas) / 100;

    let rate = secteur === "public" ? 0.15 : statut === "cadre" ? 0.25 : 0.22;
    if (alsace === "oui") rate += 0.013;
    const empRate = secteur === "public" ? 0.30 : statut === "cadre" ? 0.42 : 0.36;

    const netAvantH = typeNet === "apres" ? tn / Math.max(0.5, 1 - tauxPas) : tn;
    const heuresMois = (hs * 52) / 12;
    const hBrut = (netAvantH + (heuresMois > 0 ? mut / heuresMois : 0)) / (1 - rate);
    const brutMois = hBrut * heuresMois + prm;
    const cotisationsMois = brutMois * rate;
    const diffEur = brutMois - (netAvantH * heuresMois + prm * (1 - rate));
    const diffPct = brutMois > 0 ? (diffEur / brutMois) * 100 : 0;
    const coutEmployeurMois = brutMois * (1 + empRate);

    return {
      hBrut,
      hNet: tn,
      jBrut: (brutMois * 12) / 260,
      hebdoBrut: (brutMois * 12) / 52,
      moisBrut: brutMois,
      anBrut: brutMois * 12,
      cotisationsMois,
      diffEur,
      diffPct,
      coutEmployeurMois,
      pctNet: Math.max(0, Math.min(100, 100 - diffPct)),
      pctDiff: Math.max(0, Math.min(100, diffPct)),
    };
  }, [isValid, tauxNet, typeNet, statut, secteur, heuresSem, mutuelle, primes, pas, alsace]);

  const fmt = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

  const handleReset = () => {
    setTauxNet(""); setHeuresSem(""); setMutuelle(""); setPrimes(""); setPas("");
    setTypeNet("avant"); setStatut("non-cadre"); setSecteur("prive"); setTemps("plein"); setAlsace("non"); setAnnee("2026"); setCopied(false);
  };

  const handleCopy = () => {
    if (!res) return;
    navigator.clipboard.writeText(
      `Taux horaire brut estimé : ${fmt(res.hBrut)} | Mensuel brut : ${fmt(res.moisBrut)} | Annuel brut : ${fmt(res.anBrut)}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="taux-horaire-net-en-brut-1">
      <h1 className="taux-horaire-net-en-brut-2">
        Taux Horaire Net en Brut – Convertisseur Gratuit France ({annee})
      </h1>

      <section className="taux-horaire-net-en-brut-3" aria-label="Formulaire de calcul taux horaire net en brut">
        <div className="taux-horaire-net-en-brut-4">
          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-net" className="taux-horaire-net-en-brut-6">Taux horaire net (€)</label>
            <input id="t2-net" type="number" step="0.01" min="0" value={tauxNet} onChange={(e) => setTauxNet(e.target.value)} placeholder="Ex : 12.00" className="taux-horaire-net-en-brut-7" />
            {(tauxNet.trim() === "" || Number(tauxNet) <= 0) && <p className="taux-horaire-net-en-brut-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-type" className="taux-horaire-net-en-brut-6">Type de net</label>
            <select id="t2-type" value={typeNet} onChange={(e) => setTypeNet(e.target.value)} className="taux-horaire-net-en-brut-7">
              <option value="avant">Net avant impôt</option>
              <option value="apres">Net après impôt</option>
            </select>
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-statut" className="taux-horaire-net-en-brut-6">Statut</label>
            <select id="t2-statut" value={statut} onChange={(e) => setStatut(e.target.value)} className="taux-horaire-net-en-brut-7">
              <option value="non-cadre">Non-cadre</option>
              <option value="cadre">Cadre</option>
            </select>
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-secteur" className="taux-horaire-net-en-brut-6">Secteur</label>
            <select id="t2-secteur" value={secteur} onChange={(e) => setSecteur(e.target.value)} className="taux-horaire-net-en-brut-7">
              <option value="prive">Privé</option>
              <option value="public">Public</option>
            </select>
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-heures" className="taux-horaire-net-en-brut-6">Heures de travail par semaine</label>
            <input id="t2-heures" type="number" step="0.5" min="1" value={heuresSem} onChange={(e) => setHeuresSem(e.target.value)} placeholder="Ex : 35" className="taux-horaire-net-en-brut-7" />
            {(heuresSem.trim() === "" || Number(heuresSem) <= 0) && <p className="taux-horaire-net-en-brut-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-temps" className="taux-horaire-net-en-brut-6">Temps de travail</label>
            <select id="t2-temps" value={temps} onChange={(e) => setTemps(e.target.value)} className="taux-horaire-net-en-brut-7">
              <option value="plein">Temps plein</option>
              <option value="partiel">Temps partiel</option>
            </select>
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-mutuelle" className="taux-horaire-net-en-brut-6">Mutuelle mensuelle (€)</label>
            <input id="t2-mutuelle" type="number" step="1" min="0" value={mutuelle} onChange={(e) => setMutuelle(e.target.value)} placeholder="Ex : 30" className="taux-horaire-net-en-brut-7" />
            {(mutuelle.trim() === "" || Number(mutuelle) < 0) && <p className="taux-horaire-net-en-brut-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-primes" className="taux-horaire-net-en-brut-6">Primes mensuelles (€)</label>
            <input id="t2-primes" type="number" step="1" min="0" value={primes} onChange={(e) => setPrimes(e.target.value)} placeholder="Ex : 0" className="taux-horaire-net-en-brut-7" />
            {(primes.trim() === "" || Number(primes) < 0) && <p className="taux-horaire-net-en-brut-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-pas" className="taux-horaire-net-en-brut-6">Taux de prélèvement à la source (%)</label>
            <input id="t2-pas" type="number" step="0.1" min="0" value={pas} onChange={(e) => setPas(e.target.value)} placeholder="Ex : 7.5" className="taux-horaire-net-en-brut-7" />
            {(pas.trim() === "" || Number(pas) < 0) && <p className="taux-horaire-net-en-brut-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-alsace" className="taux-horaire-net-en-brut-6">Régime Alsace-Moselle</label>
            <select id="t2-alsace" value={alsace} onChange={(e) => setAlsace(e.target.value)} className="taux-horaire-net-en-brut-7">
              <option value="non">Non</option>
              <option value="oui">Oui (+1,30 %)</option>
            </select>
          </div>

          <div className="taux-horaire-net-en-brut-5">
            <label htmlFor="t2-annee" className="taux-horaire-net-en-brut-6">Année de référence</label>
            <select id="t2-annee" value={annee} onChange={(e) => setAnnee(e.target.value)} className="taux-horaire-net-en-brut-7">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>
        </div>

        {res && (
          <div className="taux-horaire-net-en-brut-9">
            <button type="button" onClick={handleReset} className="taux-horaire-net-en-brut-10 taux-horaire-net-en-brut-11">Réinitialiser</button>
            <button type="button" onClick={handleCopy} className="taux-horaire-net-en-brut-10">{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" onClick={() => window.print()} className="taux-horaire-net-en-brut-10 taux-horaire-net-en-brut-12">Imprimer</button>
          </div>
        )}
      </section>

      {res && (
        <section className="taux-horaire-net-en-brut-13" aria-live="polite">
          <h2 className="taux-horaire-net-en-brut-14">Résultats estimés (Net vers Brut)</h2>
          <div className="taux-horaire-net-en-brut-15">
            <div className="taux-horaire-net-en-brut-16"><p className="taux-horaire-net-en-brut-17">Taux horaire brut estimé</p><p className="taux-horaire-net-en-brut-18">{fmt(res.hBrut)}</p></div>
            <div className="taux-horaire-net-en-brut-16"><p className="taux-horaire-net-en-brut-17">Cotisations salariales / mois</p><p className="taux-horaire-net-en-brut-18">{fmt(res.cotisationsMois)}</p></div>
            <div className="taux-horaire-net-en-brut-16"><p className="taux-horaire-net-en-brut-17">Différence brut/net (€ / mois)</p><p className="taux-horaire-net-en-brut-18">{fmt(res.diffEur)} ({res.diffPct.toFixed(1)} %)</p></div>
            <div className="taux-horaire-net-en-brut-16"><p className="taux-horaire-net-en-brut-17">Coût employeur estimé / mois</p><p className="taux-horaire-net-en-brut-18">{fmt(res.coutEmployeurMois)}</p></div>
          </div>

          <div className="taux-horaire-net-en-brut-19">
            <div className="taux-horaire-net-en-brut-20" role="img" aria-label="Graphique comparatif net et brut">
              <div className="taux-horaire-net-en-brut-21" style={{ width: `${res.pctNet}%` }} />
              <div className="taux-horaire-net-en-brut-22" style={{ width: `${res.pctDiff}%` }} />
            </div>
            <div className="taux-horaire-net-en-brut-23">
              <span>Part nette : {res.pctNet.toFixed(1)} %</span>
              <span>Écart brut/net : {res.pctDiff.toFixed(1)} %</span>
            </div>
          </div>

          <table className="taux-horaire-net-en-brut-24">
            <thead>
              <tr><th>Période</th><th>Salaire brut estimé (€)</th></tr>
            </thead>
            <tbody>
              <tr><td>Horaire</td><td>{fmt(res.hBrut)}</td></tr>
              <tr><td>Journalier</td><td>{fmt(res.jBrut)}</td></tr>
              <tr><td>Hebdomadaire</td><td>{fmt(res.hebdoBrut)}</td></tr>
              <tr><td>Mensuel</td><td>{fmt(res.moisBrut)}</td></tr>
              <tr><td>Annuel</td><td>{fmt(res.anBrut)}</td></tr>
            </tbody>
          </table>
        </section>
      )}

      <article className="taux-horaire-net-en-brut-25">
        <p>Ce convertisseur de <strong>taux horaire net en brut</strong> permet de réaliser une conversion taux horaire net en brut instantanée en France. Il est idéal pour négocier un salaire horaire net brut en sachant quel brut demander à votre employeur.</p>
        <p>Le calcul taux horaire net en brut est automatique : chaque champ obligatoire affiche un message d’alerte rouge tant qu’il reste vide, puis le salaire horaire net en brut s’actualise en temps réel.</p>

        <h2>Comment utiliser le calcul taux horaire net en brut</h2>
        <p>Indiquez le taux horaire net souhaité, précisez s’il s’agit d’un net avant ou après impôt, choisissez votre statut et renseignez vos heures hebdomadaires, mutuelle, primes et taux de prélèvement à la source.</p>

        <h2>Conversion taux horaire net en brut pour négocier</h2>
        <p>Lors d’un entretien d’embauche en France, les offres sont généralement exprimées en brut. Connaître l’équivalence salaire horaire net brut vous permet de formuler une prétention salariale précise.</p>

        <h2>Exemples pratiques de salaire horaire net en brut</h2>
        <p>Pour un salarié non-cadre visant 12 € net avant impôt sur 35 heures par semaine, le brut horaire estimé se situe autour de 15,38 € hors mutuelle et primes.</p>

        <h2>Comprendre le coût employeur et les cotisations</h2>
        <p>Au-delà du salaire brut, le tableau récapitule l’écart brut/net en euros et en pourcentage ainsi que le coût employeur estimé pour l’entreprise.</p>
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
        <a href="/fr/calcul-taux-horaire">
          Calcul taux horaire
        </a>
        <a href="/fr/calcul-smic-brut-en-net">
          Calcul SMIC brut en net
        </a>
            `),
          }}
        />
      </div>

      <section className="taux-horaire-net-en-brut-26">
        <h2>Questions fréquentes sur le taux horaire net en brut</h2>
        {frTauxHoraireNetEnBrutFaqs.map((item, idx) => (
          <div key={idx} className="taux-horaire-net-en-brut-27">
            <h3 className="taux-horaire-net-en-brut-28">
              <button
                type="button"
                className="taux-horaire-net-en-brut-29"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="taux-horaire-net-en-brut-30">{item.answer}</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
