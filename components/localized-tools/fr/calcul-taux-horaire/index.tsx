"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { frCalculTauxHoraireFaqs } from "./faq";
import "./style.css";

const WARN = "Veuillez compléter votre saisie.";

export default function CalculTauxHoraire() {
  const [montant, setMontant] = useState("");
  const [typeSal, setTypeSal] = useState("net");
  const [periode, setPeriode] = useState("mois");
  const [hJour, setHJour] = useState("");
  const [hSem, setHSem] = useState("");
  const [jSem, setJSem] = useState("");
  const [sAn, setSAn] = useState("");
  const [nbMois, setNbMois] = useState("12");
  const [temps, setTemps] = useState("plein");
  const [primesAn, setPrimesAn] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const isValid =
    montant.trim() !== "" && Number(montant) > 0 &&
    hJour.trim() !== "" && Number(hJour) > 0 &&
    hSem.trim() !== "" && Number(hSem) > 0 &&
    jSem.trim() !== "" && Number(jSem) > 0 &&
    sAn.trim() !== "" && Number(sAn) > 0 &&
    primesAn.trim() !== "" && Number(primesAn) >= 0;

  const res = useMemo(() => {
    if (!isValid) return null;
    const m = Number(montant);
    const hj = Number(hJour);
    const hs = Number(hSem);
    const js = Number(jSem);
    const sa = Number(sAn);
    const nm = Number(nbMois);
    const prm = Number(primesAn);

    const heuresAn = hs * sa;
    const heuresMois = heuresAn / 12;

    let salaireAnBase = 0;
    if (periode === "heure") salaireAnBase = m * heuresAn;
    else if (periode === "jour") salaireAnBase = m * js * sa;
    else if (periode === "semaine") salaireAnBase = m * sa;
    else if (periode === "mois") salaireAnBase = m * nm;
    else salaireAnBase = m;

    const salaireAnTotal = salaireAnBase + prm;
    const tauxHoraire = heuresAn > 0 ? salaireAnTotal / heuresAn : 0;
    const salJour = tauxHoraire * hj;
    const salSem = tauxHoraire * hs;
    const salMois = salaireAnTotal / 12;
    const etp = hs / 35;
    const salMoisTempsPlein = etp > 0 ? salMois / etp : 0;

    return {
      tauxHoraire,
      salJour,
      salSem,
      salMois,
      salAn: salaireAnTotal,
      heuresMois,
      heuresAn,
      etp,
      salMoisTempsPlein,
      pctPartiel: Math.min(100, (hs / 35) * 100),
      pctReste: Math.max(0, 100 - Math.min(100, (hs / 35) * 100)),
    };
  }, [isValid, montant, periode, hJour, hSem, jSem, sAn, nbMois, primesAn]);

  const fmt = (n: number) => n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

  const handleReset = () => {
    setMontant(""); setHJour(""); setHSem(""); setJSem(""); setSAn(""); setPrimesAn("");
    setTypeSal("net"); setPeriode("mois"); setNbMois("12"); setTemps("plein"); setCopied(false);
  };

  const handleCopy = () => {
    if (!res) return;
    navigator.clipboard.writeText(
      `Taux horaire (${typeSal}) : ${fmt(res.tauxHoraire)} | Mensuel : ${fmt(res.salMois)} | Annuel : ${fmt(res.salAn)}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="calcul-taux-horaire-1">
      <h1 className="calcul-taux-horaire-2">
        Calcul Taux Horaire – Calculatrice Salaire par Heure
      </h1>

      <section className="calcul-taux-horaire-3" aria-label="Formulaire de calcul taux horaire">
        <div className="calcul-taux-horaire-4">
          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-montant" className="calcul-taux-horaire-6">Montant du salaire (€)</label>
            <input id="t3-montant" type="number" step="0.01" min="0" value={montant} onChange={(e) => setMontant(e.target.value)} placeholder="Ex : 2000" className="calcul-taux-horaire-7" />
            {(montant.trim() === "" || Number(montant) <= 0) && <p className="calcul-taux-horaire-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-type" className="calcul-taux-horaire-6">Type de salaire</label>
            <select id="t3-type" value={typeSal} onChange={(e) => setTypeSal(e.target.value)} className="calcul-taux-horaire-7">
              <option value="net">Net</option>
              <option value="brut">Brut</option>
            </select>
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-periode" className="calcul-taux-horaire-6">Période</label>
            <select id="t3-periode" value={periode} onChange={(e) => setPeriode(e.target.value)} className="calcul-taux-horaire-7">
              <option value="heure">Heure</option>
              <option value="jour">Jour</option>
              <option value="semaine">Semaine</option>
              <option value="mois">Mois</option>
              <option value="annee">Année</option>
            </select>
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-hjour" className="calcul-taux-horaire-6">Heures de travail par jour</label>
            <input id="t3-hjour" type="number" step="0.5" min="0.5" value={hJour} onChange={(e) => setHJour(e.target.value)} placeholder="Ex : 7" className="calcul-taux-horaire-7" />
            {(hJour.trim() === "" || Number(hJour) <= 0) && <p className="calcul-taux-horaire-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-hsem" className="calcul-taux-horaire-6">Heures de travail par semaine</label>
            <input id="t3-hsem" type="number" step="0.5" min="1" value={hSem} onChange={(e) => setHSem(e.target.value)} placeholder="Ex : 35" className="calcul-taux-horaire-7" />
            {(hSem.trim() === "" || Number(hSem) <= 0) && <p className="calcul-taux-horaire-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-jsem" className="calcul-taux-horaire-6">Jours travaillés par semaine</label>
            <input id="t3-jsem" type="number" step="0.5" min="1" value={jSem} onChange={(e) => setJSem(e.target.value)} placeholder="Ex : 5" className="calcul-taux-horaire-7" />
            {(jSem.trim() === "" || Number(jSem) <= 0) && <p className="calcul-taux-horaire-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-san" className="calcul-taux-horaire-6">Semaines travaillées par an</label>
            <input id="t3-san" type="number" step="1" min="1" value={sAn} onChange={(e) => setSAn(e.target.value)} placeholder="Ex : 52" className="calcul-taux-horaire-7" />
            {(sAn.trim() === "" || Number(sAn) <= 0) && <p className="calcul-taux-horaire-8" role="alert">{WARN}</p>}
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-nbmois" className="calcul-taux-horaire-6">Nombre de mois de salaire</label>
            <select id="t3-nbmois" value={nbMois} onChange={(e) => setNbMois(e.target.value)} className="calcul-taux-horaire-7">
              <option value="12">12 mois</option>
              <option value="13">13 mois</option>
              <option value="14">14 mois</option>
            </select>
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-temps" className="calcul-taux-horaire-6">Temps de travail</label>
            <select id="t3-temps" value={temps} onChange={(e) => setTemps(e.target.value)} className="calcul-taux-horaire-7">
              <option value="plein">Temps plein</option>
              <option value="partiel">Temps partiel</option>
            </select>
          </div>

          <div className="calcul-taux-horaire-5">
            <label htmlFor="t3-primes" className="calcul-taux-horaire-6">Primes annuelles (€)</label>
            <input id="t3-primes" type="number" step="1" min="0" value={primesAn} onChange={(e) => setPrimesAn(e.target.value)} placeholder="Ex : 0" className="calcul-taux-horaire-7" />
            {(primesAn.trim() === "" || Number(primesAn) < 0) && <p className="calcul-taux-horaire-8" role="alert">{WARN}</p>}
          </div>
        </div>

        {res && (
          <div className="calcul-taux-horaire-9">
            <button type="button" onClick={handleReset} className="calcul-taux-horaire-10 calcul-taux-horaire-11">Réinitialiser</button>
            <button type="button" onClick={handleCopy} className="calcul-taux-horaire-10">{copied ? "Copié !" : "Copier le résultat"}</button>
            <button type="button" onClick={() => window.print()} className="calcul-taux-horaire-10 calcul-taux-horaire-12">Imprimer</button>
          </div>
        )}
      </section>

      {res && (
        <section className="calcul-taux-horaire-13" aria-live="polite">
          <h2 className="calcul-taux-horaire-14">Résultats automatiques du taux horaire</h2>
          <div className="calcul-taux-horaire-15">
            <div className="calcul-taux-horaire-16"><p className="calcul-taux-horaire-17">Taux horaire ({typeSal})</p><p className="calcul-taux-horaire-18">{fmt(res.tauxHoraire)}</p></div>
            <div className="calcul-taux-horaire-16"><p className="calcul-taux-horaire-17">Heures travaillées / mois</p><p className="calcul-taux-horaire-18">{res.heuresMois.toFixed(2)} h</p></div>
            <div className="calcul-taux-horaire-16"><p className="calcul-taux-horaire-17">Heures travaillées / an</p><p className="calcul-taux-horaire-18">{res.heuresAn.toFixed(0)} h</p></div>
            <div className="calcul-taux-horaire-16"><p className="calcul-taux-horaire-17">Équivalent temps plein</p><p className="calcul-taux-horaire-18">{(res.etp * 100).toFixed(1)} %</p></div>
            <div className="calcul-taux-horaire-16"><p className="calcul-taux-horaire-17">Mensuel équivalent 35h</p><p className="calcul-taux-horaire-18">{fmt(res.salMoisTempsPlein)}</p></div>
          </div>

          <div className="calcul-taux-horaire-19">
            <div className="calcul-taux-horaire-20" role="img" aria-label="Comparaison temps plein et temps partiel">
              <div className="calcul-taux-horaire-21" style={{ width: `${res.pctPartiel}%` }} />
              <div className="calcul-taux-horaire-22" style={{ width: `${res.pctReste}%` }} />
            </div>
            <div className="calcul-taux-horaire-23">
              <span>Votre temps : {res.pctPartiel.toFixed(1)} % du 35h</span>
              <span>Écart avec 35h : {res.pctReste.toFixed(1)} %</span>
            </div>
          </div>

          <table className="calcul-taux-horaire-24">
            <thead>
              <tr><th>Période</th><th>Montant ({typeSal})</th></tr>
            </thead>
            <tbody>
              <tr><td>Horaire</td><td>{fmt(res.tauxHoraire)}</td></tr>
              <tr><td>Journalier</td><td>{fmt(res.salJour)}</td></tr>
              <tr><td>Hebdomadaire</td><td>{fmt(res.salSem)}</td></tr>
              <tr><td>Mensuel (12 mois)</td><td>{fmt(res.salMois)}</td></tr>
              <tr><td>Annuel (primes incluses)</td><td>{fmt(res.salAn)}</td></tr>
            </tbody>
          </table>
        </section>
      )}

      <article className="calcul-taux-horaire-25">
        <p>Notre outil de <strong>calcul taux horaire</strong> permet de réaliser instantanément un calcul salaire horaire, un calcul du taux horaire ou un calcul salaire par heure. Cette calculatrice taux horaire gratuite fonctionne sans bouton.</p>
        <p>Que vous souhaitiez calculer le salaire horaire, calculer un taux horaire ou connaître votre salaire horaire net et votre salaire net heure, toutes les conversions s’affichent en temps réel.</p>

        <h2>Comment fonctionne le calculateur taux horaire</h2>
        <p>Renseignez le montant de votre rémunération, sa période (heure, jour, semaine, mois ou année), le nombre d’heures par jour et par semaine, ainsi que vos primes annuelles. Le taux horaire calcul s’affiche dès que les champs sont remplis.</p>

        <h2>Calculer le taux horaire net ou brut</h2>
        <p>Le calcul du salaire horaire et le salaire net par heure permettent d’évaluer précisément la rentabilité d’un poste ou d’une mission en comparant le temps plein et le temps partiel.</p>

        <h2>Exemples de calcul heure salaire</h2>
        <p>Pour un salaire horaire calcul sur 12, 13 ou 14 mois, diviser la rémunération annuelle totale par le nombre d’heures travaillées par an donne le taux horaire net réel.</p>

        <h2>Avantages de la conversion des salaires</h2>
        <p>Ce tableau complet regroupe taux horaire net, salaire journalier, hebdomadaire, mensuel, annuel et équivalent temps plein pour faciliter toutes vos décisions professionnelles.</p>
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
        <a href="/fr/calcul-smic-brut-en-net">
          Calcul SMIC brut en net
        </a>
            `),
          }}
        />
      </div>

      <section className="calcul-taux-horaire-26">
        <h2>Questions fréquentes sur le calcul taux horaire</h2>
        {frCalculTauxHoraireFaqs.map((item, idx) => (
          <div key={idx} className="calcul-taux-horaire-27">
            <h3 className="calcul-taux-horaire-28">
              <button
                type="button"
                className="calcul-taux-horaire-29"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{item.question}</span>
                <span>{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && <div className="calcul-taux-horaire-30">{item.answer}</div>}
          </div>
        ))}
      </section>
    </div>
  );
}
