"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frTauxHoraireBrutEnNetFaqs } from "./faq";
import "./style.css";

const WARN = "Veuillez compléter votre saisie.";

export default function TauxHoraireBrutEnNet() {
  const [tauxBrut, setTauxBrut] = useState("");
  const [statut, setStatut] = useState("non-cadre");
  const [secteur, setSecteur] = useState("prive");
  const [heuresSem, setHeuresSem] = useState("");
  const [temps, setTemps] = useState("plein");
  const [mutuelle, setMutuelle] = useState("");
  const [heuresSup, setHeuresSup] = useState("");
  const [primes, setPrimes] = useState("");
  const [pas, setPas] = useState("");
  const [alsace, setAlsace] = useState("non");
  const [annee, setAnnee] = useState("2026");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const isValid =
    tauxBrut.trim() !== "" && Number(tauxBrut) > 0 &&
    heuresSem.trim() !== "" && Number(heuresSem) > 0 &&
    mutuelle.trim() !== "" && Number(mutuelle) >= 0 &&
    heuresSup.trim() !== "" && Number(heuresSup) >= 0 &&
    primes.trim() !== "" && Number(primes) >= 0 &&
    pas.trim() !== "" && Number(pas) >= 0;

  const res = useMemo(() => {
    if (!isValid) return null;
    const tb = Number(tauxBrut);
    const hs = Number(heuresSem);
    const mut = Number(mutuelle);
    const hsup = Number(heuresSup);
    const prm = Number(primes);
    const tauxPas = Number(pas) / 100;

    let rate = secteur === "public" ? 0.15 : statut === "cadre" ? 0.25 : 0.22;
    if (alsace === "oui") rate += 0.013;
    const empRate = secteur === "public" ? 0.30 : statut === "cadre" ? 0.42 : 0.36;

    const baseHeuresMois = hs * 52 / 12;
    const brutMoisBase = tb * baseHeuresMois;
    const brutHeuresSup = hsup * tb * 1.25;
    const brutMoisTotal = brutMoisBase + brutHeuresSup + prm;
    const totalHeuresMois = baseHeuresMois + hsup;

    const cotisationsMois = brutMoisTotal * rate;
    const netAvantImpotMois = brutMoisTotal - cotisationsMois - mut;
    const netImposableMois = brutMoisTotal * (1 - rate + 0.029);
    const impotMois = netImposableMois * tauxPas;
    const netApresImpotMois = netAvantImpotMois - impotMois;
    const coutEmployeurMois = brutMoisTotal * (1 + empRate);

    const hNetAvant = totalHeuresMois > 0 ? netAvantImpotMois / totalHeuresMois : 0;
    const hNetApres = totalHeuresMois > 0 ? netApresImpotMois / totalHeuresMois : 0;

    return {
      hBrut: tb,
      hNetAvant,
      hNetApres,
      jBrut: (brutMoisTotal * 12) / 260,
      jNet: (netApresImpotMois * 12) / 260,
      hebdoBrut: (brutMoisTotal * 12) / 52,
      hebdoNet: (netApresImpotMois * 12) / 52,
      moisBrut: brutMoisTotal,
      moisNetAvant: netAvantImpotMois,
      moisNetApres: netApresImpotMois,
      anBrut: brutMoisTotal * 12,
      anNet: netApresImpotMois * 12,
      cotisationsMois,
      netImposableMois,
      coutEmployeurMois,
      pctNet: brutMoisTotal > 0 ? Math.max(0, Math.min(100, (netApresImpotMois / brutMoisTotal) * 100)) : 0,
      pctCot: brutMoisTotal > 0 ? Math.max(0, Math.min(100, ((cotisationsMois + impotMois + mut) / brutMoisTotal) * 100)) : 0,
    };
  }, [isValid, tauxBrut, statut, secteur, heuresSem, mutuelle, heuresSup, primes, pas, alsace]);

  const fmt = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

  const handleReset = () => {
    setTauxBrut(""); setHeuresSem(""); setMutuelle(""); setHeuresSup(""); setPrimes(""); setPas("");
    setStatut("non-cadre"); setSecteur("prive"); setTemps("plein"); setAlsace("non"); setAnnee("2026"); setCopied(false);
  };

  const handleCopy = () => {
    if (!res) return;
    navigator.clipboard.writeText(
      `Taux horaire brut : ${fmt(res.hBrut)} | Net avant impôt : ${fmt(res.hNetAvant)} | Net après impôt : ${fmt(res.hNetApres)} | Mensuel net : ${fmt(res.moisNetApres)}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="taux-horaire-brut-en-net-1">
      <h1 className="taux-horaire-brut-en-net-2">
        Taux Horaire Brut en Net – Calculateur Gratuit France ({annee})
      </h1>

      <section className="taux-horaire-brut-en-net-3" aria-label="Formulaire de calcul taux horaire brut en net">
        <div className="taux-horaire-brut-en-net-4">
          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-brut" className="taux-horaire-brut-en-net-6">Taux horaire brut (€)</label>
            <input id="t1-brut" type="number" step="0.01" min="0" value={tauxBrut} onChange={(e) => setTauxBrut(e.target.value)} placeholder="Ex : 15.50" className="taux-horaire-brut-en-net-7" />
            {(tauxBrut.trim() === "" || Number(tauxBrut) <= 0) && <p className="taux-horaire-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-statut" className="taux-horaire-brut-en-net-6">Statut</label>
            <select id="t1-statut" value={statut} onChange={(e) => setStatut(e.target.value)} className="taux-horaire-brut-en-net-7">
              <option value="non-cadre">Non-cadre</option>
              <option value="cadre">Cadre</option>
            </select>
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-secteur" className="taux-horaire-brut-en-net-6">Secteur</label>
            <select id="t1-secteur" value={secteur} onChange={(e) => setSecteur(e.target.value)} className="taux-horaire-brut-en-net-7">
              <option value="prive">Privé</option>
              <option value="public">Public</option>
            </select>
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-heures" className="taux-horaire-brut-en-net-6">Heures de travail par semaine</label>
            <input id="t1-heures" type="number" step="0.5" min="1" value={heuresSem} onChange={(e) => setHeuresSem(e.target.value)} placeholder="Ex : 35" className="taux-horaire-brut-en-net-7" />
            {(heuresSem.trim() === "" || Number(heuresSem) <= 0) && <p className="taux-horaire-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-temps" className="taux-horaire-brut-en-net-6">Temps de travail</label>
            <select id="t1-temps" value={temps} onChange={(e) => setTemps(e.target.value)} className="taux-horaire-brut-en-net-7">
              <option value="plein">Temps plein</option>
              <option value="partiel">Temps partiel</option>
            </select>
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-mutuelle" className="taux-horaire-brut-en-net-6">Mutuelle mensuelle (€)</label>
            <input id="t1-mutuelle" type="number" step="1" min="0" value={mutuelle} onChange={(e) => setMutuelle(e.target.value)} placeholder="Ex : 30" className="taux-horaire-brut-en-net-7" />
            {(mutuelle.trim() === "" || Number(mutuelle) < 0) && <p className="taux-horaire-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-hsup" className="taux-horaire-brut-en-net-6">Heures supplémentaires / mois</label>
            <input id="t1-hsup" type="number" step="0.5" min="0" value={heuresSup} onChange={(e) => setHeuresSup(e.target.value)} placeholder="Ex : 0" className="taux-horaire-brut-en-net-7" />
            {(heuresSup.trim() === "" || Number(heuresSup) < 0) && <p className="taux-horaire-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-primes" className="taux-horaire-brut-en-net-6">Primes mensuelles (€)</label>
            <input id="t1-primes" type="number" step="1" min="0" value={primes} onChange={(e) => setPrimes(e.target.value)} placeholder="Ex : 0" className="taux-horaire-brut-en-net-7" />
            {(primes.trim() === "" || Number(primes) < 0) && <p className="taux-horaire-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-pas" className="taux-horaire-brut-en-net-6">Taux de prélèvement à la source (%)</label>
            <input id="t1-pas" type="number" step="0.1" min="0" value={pas} onChange={(e) => setPas(e.target.value)} placeholder="Ex : 7.5" className="taux-horaire-brut-en-net-7" />
            {(pas.trim() === "" || Number(pas) < 0) && <p className="taux-horaire-brut-en-net-8" role="alert">{WARN}</p>}
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-alsace" className="taux-horaire-brut-en-net-6">Régime Alsace-Moselle</label>
            <select id="t1-alsace" value={alsace} onChange={(e) => setAlsace(e.target.value)} className="taux-horaire-brut-en-net-7">
              <option value="non">Non (régime général)</option>
              <option value="oui">Oui (+1,30 %)</option>
            </select>
          </div>

          <div className="taux-horaire-brut-en-net-5">
            <label htmlFor="t1-annee" className="taux-horaire-brut-en-net-6">Année de référence</label>
            <select id="t1-annee" value={annee} onChange={(e) => setAnnee(e.target.value)} className="taux-horaire-brut-en-net-7">
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
          </div>
        </div>

        {res && (
          <div className="taux-horaire-brut-en-net-9">
            <button type="button" onClick={handleReset} className="taux-horaire-brut-en-net-10 taux-horaire-brut-en-net-11">Réinitialiser</button>
            <button type="button" onClick={handleCopy} className="taux-horaire-brut-en-net-10">{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" onClick={() => window.print()} className="taux-horaire-brut-en-net-10 taux-horaire-brut-en-net-12">Imprimer</button>
          </div>
        )}
      </section>

      {res && (
        <section className="taux-horaire-brut-en-net-13" aria-live="polite">
          <h2 className="taux-horaire-brut-en-net-14">Résultats automatiques de conversion</h2>
          <div className="taux-horaire-brut-en-net-15">
            <div className="taux-horaire-brut-en-net-16"><p className="taux-horaire-brut-en-net-17">Horaire net avant impôt</p><p className="taux-horaire-brut-en-net-18">{fmt(res.hNetAvant)}</p></div>
            <div className="taux-horaire-brut-en-net-16"><p className="taux-horaire-brut-en-net-17">Horaire net après impôt</p><p className="taux-horaire-brut-en-net-18">{fmt(res.hNetApres)}</p></div>
            <div className="taux-horaire-brut-en-net-16"><p className="taux-horaire-brut-en-net-17">Cotisations salariales / mois</p><p className="taux-horaire-brut-en-net-18">{fmt(res.cotisationsMois)}</p></div>
            <div className="taux-horaire-brut-en-net-16"><p className="taux-horaire-brut-en-net-17">Net imposable / mois</p><p className="taux-horaire-brut-en-net-18">{fmt(res.netImposableMois)}</p></div>
            <div className="taux-horaire-brut-en-net-16"><p className="taux-horaire-brut-en-net-17">Coût employeur estimé / mois</p><p className="taux-horaire-brut-en-net-18">{fmt(res.coutEmployeurMois)}</p></div>
          </div>

          <div className="taux-horaire-brut-en-net-19">
            <div className="taux-horaire-brut-en-net-20" role="img" aria-label="Graphique de répartition brut et net">
              <div className="taux-horaire-brut-en-net-21" style={{ width: `${res.pctNet}%` }} />
              <div className="taux-horaire-brut-en-net-22" style={{ width: `${res.pctCot}%` }} />
            </div>
            <div className="taux-horaire-brut-en-net-23">
              <span>Net après impôt : {res.pctNet.toFixed(1)} %</span>
              <span>Cotisations & impôt : {res.pctCot.toFixed(1)} %</span>
            </div>
          </div>

          <table className="taux-horaire-brut-en-net-24">
            <thead>
              <tr><th>Période</th><th>Brut (€)</th><th>Net après impôt (€)</th></tr>
            </thead>
            <tbody>
              <tr><td>Horaire</td><td>{fmt(res.hBrut)}</td><td>{fmt(res.hNetApres)}</td></tr>
              <tr><td>Journalier</td><td>{fmt(res.jBrut)}</td><td>{fmt(res.jNet)}</td></tr>
              <tr><td>Hebdomadaire</td><td>{fmt(res.hebdoBrut)}</td><td>{fmt(res.hebdoNet)}</td></tr>
              <tr><td>Mensuel</td><td>{fmt(res.moisBrut)}</td><td>{fmt(res.moisNetApres)}</td></tr>
              <tr><td>Annuel</td><td>{fmt(res.anBrut)}</td><td>{fmt(res.anNet)}</td></tr>
            </tbody>
          </table>
        </section>
      )}

      <article className="taux-horaire-brut-en-net-25">
        <p>Notre outil de conversion de <strong>taux horaire brut en net</strong> permet d’obtenir immédiatement le salaire horaire brut et net réellement perçu en France. Que vous recherchiez un calcul taux horaire brut net, une heure brut en net ou un brut en net horaire, les résultats s’actualisent automatiquement sans bouton.</p>
        <p>Le calcul du taux horaire brut en net intègre votre statut cadre ou non-cadre, votre secteur privé ou public, la mutuelle mensuelle, les primes mensuelles, le régime Alsace-Moselle ainsi que le prélèvement à la source pour une estimation fiable.</p>

        <h2>Comment utiliser le calcul taux horaire brut en net</h2>
        <p>Saisissez simplement votre taux horaire brut en euros, votre nombre d’heures de travail par semaine, votre mutuelle mensuelle, vos heures supplémentaires, vos primes et votre taux de prélèvement à la source. Chaque champ vide affiche une alerte rouge qui disparaît dès que la valeur est valide.</p>
        <p>Dès que toutes les données sont complétées, le calculateur affiche instantanément le brut en net taux horaire, le salaire horaire brut et net journalier, hebdomadaire, mensuel et annuel.</p>

        <h2>Différence entre salaire horaire brut et net en France</h2>
        <p>Le salaire horaire brut correspond au montant figurant sur votre contrat de travail avant déduction des charges sociales. Pour passer d’une heure brute en net ou d’un horaire brut en net, il faut déduire environ 22 % pour un non-cadre du privé, 25 % pour un cadre et 15 % dans la fonction publique.</p>
        <p>Le calcul brut net horaire permet aussi de visualiser le net imposable, les cotisations salariales détaillées et le coût employeur estimé afin de mieux comprendre la répartition de la rémunération.</p>

        <h2>Exemples de conversion taux horaire brut en net</h2>
        <p>Par exemple, pour calculer le taux horaire brut en net d’un salarié non-cadre rémunéré 15 € de l’heure sur 35 heures hebdomadaires sans prime ni mutuelle, le taux horaire brut et net passe d’environ 15,00 € brut à près de 11,70 € net avant impôt.</p>
        <p>Que vous ayez besoin de calculer un taux horaire brut en net pour un contrat temporaire ou de comparer plusieurs taux horaires brut en net lors d’un entretien, ce tableau comparatif vous accompagne au quotidien.</p>

        <h2>Avantages du calculateur horaire brut net</h2>
        <p>Ce simulateur regroupe le brut en net heure, le brut horaire en net, le brut net horaire et le salaire horaire brut net dans une interface rapide, accessible sur mobile et conforme aux règles françaises.</p>
        <p>Le graphique de répartition brut/net offre une lecture visuelle claire entre votre pouvoir d’achat réel et les prélèvements obligatoires.</p>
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
        <a href="/fr/taux-horaire-net-en-brut">
          Taux horaire net en brut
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

      <section className="taux-horaire-brut-en-net-26">
        <h2>Questions fréquentes sur le taux horaire brut en net</h2>
        {frTauxHoraireBrutEnNetFaqs.map((item, idx) => (
          <div key={idx} className="taux-horaire-brut-en-net-27">
            <h3 className="taux-horaire-brut-en-net-28">
              <button
                type="button"
                className="taux-horaire-brut-en-net-29"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="taux-horaire-brut-en-net-30">{item.answer}</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
