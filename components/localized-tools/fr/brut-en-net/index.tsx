"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { brutEnNetFaqs } from "./faq";
import "./style.css";

interface SavedSimulation {
  id: string;
  label: string;
  grossMonthly: number;
  grossAnnual: number;
  netBeforeTaxMonthly: number;
  netAfterTaxMonthly: number;
  employerCostMonthly: number;
}

const WARNING_MSG = "Veuillez compléter votre saisie";

export default function BrutEnNetCalculator() {
  const [grossInput, setGrossInput] = useState<string>("");
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");
  const [status, setStatus] = useState<"non-cadre" | "cadre">("non-cadre");
  const [sector, setSector] = useState<"prive" | "public">("prive");
  const [contract, setContract] = useState<"CDI" | "CDD">("CDI");
  const [workTime, setWorkTime] = useState<"temps-plein" | "temps-partiel">("temps-plein");
  const [partTimeRatioInput, setPartTimeRatioInput] = useState<string>("");
  const [overtimeInput, setOvertimeInput] = useState<string>("");
  const [bonusInput, setBonusInput] = useState<string>("");
  const [taxRateInput, setTaxRateInput] = useState<string>("");
  const [compareGrossInput, setCompareGrossInput] = useState<string>("");
  const [history, setHistory] = useState<SavedSimulation[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const parsedGross = Number(grossInput);
  const isGrossValid = grossInput.trim() !== "" && !Number.isNaN(parsedGross) && parsedGross > 0;

  const isPartTimeValid =
    workTime === "temps-plein" ||
    (partTimeRatioInput.trim() !== "" &&
      !Number.isNaN(Number(partTimeRatioInput)) &&
      Number(partTimeRatioInput) > 0 &&
      Number(partTimeRatioInput) <= 100);

  const isOvertimeValid =
    overtimeInput.trim() === "" || (!Number.isNaN(Number(overtimeInput)) && Number(overtimeInput) >= 0);

  const isBonusValid =
    bonusInput.trim() === "" || (!Number.isNaN(Number(bonusInput)) && Number(bonusInput) >= 0);

  const isTaxValid =
    taxRateInput.trim() === "" ||
    (!Number.isNaN(Number(taxRateInput)) && Number(taxRateInput) >= 0 && Number(taxRateInput) <= 60);

  const calculation = useMemo(() => {
    if (!isGrossValid || !isPartTimeValid || !isOvertimeValid || !isBonusValid || !isTaxValid) {
      return null;
    }

    const baseMonthly = period === "monthly" ? parsedGross : parsedGross / 12;
    const ratio = workTime === "temps-plein" ? 1 : Number(partTimeRatioInput) / 100;
    const adjustedBase = baseMonthly * ratio;
    const overtime = overtimeInput.trim() === "" ? 0 : Number(overtimeInput);
    const bonusMonthly = bonusInput.trim() === "" ? 0 : Number(bonusInput) / 12;
    const grossMonthly = adjustedBase + overtime + bonusMonthly;
    const grossAnnual = grossMonthly * 12;

    const employeeRate =
      sector === "public"
        ? status === "cadre"
          ? 0.17
          : 0.15
        : status === "cadre"
          ? 0.25
          : 0.22;

    const socialContributionsMonthly = grossMonthly * employeeRate;
    const netBeforeTaxMonthly = grossMonthly - socialContributionsMonthly;
    const netBeforeTaxAnnual = netBeforeTaxMonthly * 12;

    const taxRate = taxRateInput.trim() === "" ? 0 : Number(taxRateInput) / 100;
    const incomeTaxMonthly = netBeforeTaxMonthly * taxRate;
    const netAfterTaxMonthly = netBeforeTaxMonthly - incomeTaxMonthly;
    const netAfterTaxAnnual = netAfterTaxMonthly * 12;

    const employerRate =
      sector === "public"
        ? 0.34
        : status === "cadre"
          ? 0.45
          : 0.42;
    const employerContributionsMonthly = grossMonthly * employerRate;
    const employerCostMonthly = grossMonthly + employerContributionsMonthly;
    const employerCostAnnual = employerCostMonthly * 12;

    return {
      grossMonthly,
      grossAnnual,
      socialContributionsMonthly,
      netBeforeTaxMonthly,
      netBeforeTaxAnnual,
      incomeTaxMonthly,
      netAfterTaxMonthly,
      netAfterTaxAnnual,
      employerContributionsMonthly,
      employerCostMonthly,
      employerCostAnnual,
    };
  }, [
    isGrossValid,
    isPartTimeValid,
    isOvertimeValid,
    isBonusValid,
    isTaxValid,
    period,
    parsedGross,
    workTime,
    partTimeRatioInput,
    overtimeInput,
    bonusInput,
    sector,
    status,
    taxRateInput,
  ]);

  const compareResult = useMemo(() => {
    if (!calculation || compareGrossInput.trim() === "") return null;
    const val = Number(compareGrossInput);
    if (Number.isNaN(val) || val <= 0) return null;
    const altMonthly = period === "monthly" ? val : val / 12;
    const rate = sector === "public" ? (status === "cadre" ? 0.17 : 0.15) : status === "cadre" ? 0.25 : 0.22;
    const altNetBefore = altMonthly * (1 - rate);
    const taxRate = taxRateInput.trim() === "" ? 0 : Number(taxRateInput) / 100;
    const altNetAfter = altNetBefore * (1 - taxRate);
    return {
      altMonthly,
      altNetBefore,
      altNetAfter,
      diffNetAfter: altNetAfter - calculation.netAfterTaxMonthly,
    };
  }, [calculation, compareGrossInput, period, sector, status, taxRateInput]);

  const handleSaveHistory = () => {
    if (!calculation) return;
    const entry: SavedSimulation = {
      id: `${Date.now()}`,
      label: `${status.toUpperCase()} · ${sector.toUpperCase()} · ${contract} · ${workTime}`,
      grossMonthly: calculation.grossMonthly,
      grossAnnual: calculation.grossAnnual,
      netBeforeTaxMonthly: calculation.netBeforeTaxMonthly,
      netAfterTaxMonthly: calculation.netAfterTaxMonthly,
      employerCostMonthly: calculation.employerCostMonthly,
    };
    setHistory((prev) => [entry, ...prev].slice(0, 6));
  };

  const handleReset = () => {
    setGrossInput("");
    setPeriod("monthly");
    setStatus("non-cadre");
    setSector("prive");
    setContract("CDI");
    setWorkTime("temps-plein");
    setPartTimeRatioInput("");
    setOvertimeInput("");
    setBonusInput("");
    setTaxRateInput("");
    setCompareGrossInput("");
  };

  const fmt = (n: number) =>
    n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

  return (
    <div className="brut-en-net-1">
      <div className="brut-en-net-2">
        <h1 className="brut-en-net-3">
          Calculateur de salaire brut en net – Conversion brut net rapide et précise
        </h1>

        <div className="brut-en-net-4">
          <div className="brut-en-net-5">
            <div className="brut-en-net-6">
              <label htmlFor="brut-input" className="brut-en-net-7">
                Salaire brut ({period === "monthly" ? "mensuel en €" : "annuel en €"})
              </label>
              <input
                id="brut-input"
                type="number"
                min="0"
                step="any"
                value={grossInput}
                onChange={(e) => setGrossInput(e.target.value)}
                aria-label="Salaire brut"
                className="brut-en-net-8"
              />
              {!isGrossValid && <span className="brut-en-net-10">{WARNING_MSG}</span>}
            </div>

            <div className="brut-en-net-6">
              <label htmlFor="period-select" className="brut-en-net-7">
                Périodicité du salaire brut
              </label>
              <select
                id="period-select"
                value={period}
                onChange={(e) => setPeriod(e.target.value as "monthly" | "annual")}
                className="brut-en-net-9"
              >
                <option value="monthly">Salaire brut mensuel</option>
                <option value="annual">Salaire brut annuel</option>
              </select>
            </div>

            <div className="brut-en-net-6">
              <label htmlFor="status-select" className="brut-en-net-7">
                Statut professionnel
              </label>
              <select
                id="status-select"
                value={status}
                onChange={(e) => setStatus(e.target.value as "non-cadre" | "cadre")}
                className="brut-en-net-9"
              >
                <option value="non-cadre">Non-cadre</option>
                <option value="cadre">Cadre</option>
              </select>
            </div>

            <div className="brut-en-net-6">
              <label htmlFor="sector-select" className="brut-en-net-7">
                Secteur d&apos;activité
              </label>
              <select
                id="sector-select"
                value={sector}
                onChange={(e) => setSector(e.target.value as "prive" | "public")}
                className="brut-en-net-9"
              >
                <option value="prive">Secteur privé</option>
                <option value="public">Secteur public</option>
              </select>
            </div>
          </div>

          <div className="brut-en-net-5">
            <div className="brut-en-net-6">
              <label htmlFor="contract-select" className="brut-en-net-7">
                Type de contrat
              </label>
              <select
                id="contract-select"
                value={contract}
                onChange={(e) => setContract(e.target.value as "CDI" | "CDD")}
                className="brut-en-net-9"
              >
                <option value="CDI">CDI</option>
                <option value="CDD">CDD</option>
              </select>
            </div>

            <div className="brut-en-net-6">
              <label htmlFor="worktime-select" className="brut-en-net-7">
                Temps de travail
              </label>
              <select
                id="worktime-select"
                value={workTime}
                onChange={(e) => setWorkTime(e.target.value as "temps-plein" | "temps-partiel")}
                className="brut-en-net-9"
              >
                <option value="temps-plein">Temps plein</option>
                <option value="temps-partiel">Temps partiel</option>
              </select>
            </div>

            {workTime === "temps-partiel" && (
              <div className="brut-en-net-6">
                <label htmlFor="parttime-input" className="brut-en-net-7">
                  Quotité temps partiel (%)
                </label>
                <input
                  id="parttime-input"
                  type="number"
                  min="1"
                  max="100"
                  value={partTimeRatioInput}
                  onChange={(e) => setPartTimeRatioInput(e.target.value)}
                  className="brut-en-net-8"
                />
                {!isPartTimeValid && <span className="brut-en-net-10">{WARNING_MSG}</span>}
              </div>
            )}

            <div className="brut-en-net-6">
              <label htmlFor="overtime-input" className="brut-en-net-7">
                Heures supplémentaires mensuelles (€)
              </label>
              <input
                id="overtime-input"
                type="number"
                min="0"
                step="any"
                value={overtimeInput}
                onChange={(e) => setOvertimeInput(e.target.value)}
                className="brut-en-net-8"
              />
              {!isOvertimeValid && <span className="brut-en-net-10">{WARNING_MSG}</span>}
            </div>
          </div>

          <div className="brut-en-net-5">
            <div className="brut-en-net-6">
              <label htmlFor="bonus-input" className="brut-en-net-7">
                Primes et bonus annuels (€)
              </label>
              <input
                id="bonus-input"
                type="number"
                min="0"
                step="any"
                value={bonusInput}
                onChange={(e) => setBonusInput(e.target.value)}
                className="brut-en-net-8"
              />
              {!isBonusValid && <span className="brut-en-net-10">{WARNING_MSG}</span>}
            </div>

            <div className="brut-en-net-6">
              <label htmlFor="tax-input" className="brut-en-net-7">
                Taux de prélèvement à la source (%)
              </label>
              <input
                id="tax-input"
                type="number"
                min="0"
                max="60"
                step="any"
                value={taxRateInput}
                onChange={(e) => setTaxRateInput(e.target.value)}
                className="brut-en-net-8"
              />
              {!isTaxValid && <span className="brut-en-net-10">{WARNING_MSG}</span>}
            </div>

            <div className="brut-en-net-6">
              <label htmlFor="compare-input" className="brut-en-net-7">
                Comparaison de salaires (autre brut {period === "monthly" ? "mensuel" : "annuel"} en €)
              </label>
              <input
                id="compare-input"
                type="number"
                min="0"
                step="any"
                value={compareGrossInput}
                onChange={(e) => setCompareGrossInput(e.target.value)}
                className="brut-en-net-8"
              />
            </div>
          </div>

          {calculation && (
            <div className="brut-en-net-11">
              <div className="brut-en-net-12">
                <div className="brut-en-net-13">
                  <p className="brut-en-net-14">Salaire brut mensuel / annuel</p>
                  <p className="brut-en-net-15">
                    {fmt(calculation.grossMonthly)} / {fmt(calculation.grossAnnual)}
                  </p>
                </div>

                <div className="brut-en-net-13">
                  <p className="brut-en-net-14">Salaire net avant impôt (mensuel / annuel)</p>
                  <p className="brut-en-net-15">
                    {fmt(calculation.netBeforeTaxMonthly)} / {fmt(calculation.netBeforeTaxAnnual)}
                  </p>
                </div>

                <div className="brut-en-net-13">
                  <p className="brut-en-net-14">Salaire net après impôt (mensuel / annuel)</p>
                  <p className="brut-en-net-15">
                    {fmt(calculation.netAfterTaxMonthly)} / {fmt(calculation.netAfterTaxAnnual)}
                  </p>
                </div>

                <div className="brut-en-net-13">
                  <p className="brut-en-net-14">Coût total employeur (mensuel / annuel)</p>
                  <p className="brut-en-net-15">
                    {fmt(calculation.employerCostMonthly)} / {fmt(calculation.employerCostAnnual)}
                  </p>
                </div>
              </div>

              <table className="brut-en-net-17">
                <thead>
                  <tr>
                    <th>Poste de rémunération / Cotisations sociales détaillées</th>
                    <th>Mensuel</th>
                    <th>Annuel</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Cotisations sociales estimées (salarié)</td>
                    <td>-{fmt(calculation.socialContributionsMonthly)}</td>
                    <td>-{fmt(calculation.socialContributionsMonthly * 12)}</td>
                  </tr>
                  <tr>
                    <td>Prélèvement à la source estimé</td>
                    <td>-{fmt(calculation.incomeTaxMonthly)}</td>
                    <td>-{fmt(calculation.incomeTaxMonthly * 12)}</td>
                  </tr>
                  <tr>
                    <td>Cotisations patronales estimées (coût total employeur)</td>
                    <td>+{fmt(calculation.employerContributionsMonthly)}</td>
                    <td>+{fmt(calculation.employerContributionsMonthly * 12)}</td>
                  </tr>
                </tbody>
              </table>

              {compareResult && (
                <p className="brut-en-net-16">
                  Comparaison de salaires : un salaire brut mensuel de {fmt(compareResult.altMonthly)}{" "}
                  donne environ {fmt(compareResult.altNetBefore)} net avant impôt et{" "}
                  {fmt(compareResult.altNetAfter)} net après impôt (écart net après impôt :{" "}
                  {compareResult.diffNetAfter >= 0 ? "+" : ""}
                  {fmt(compareResult.diffNetAfter)} par mois).
                </p>
              )}

              <div className="brut-en-net-18">
                <button type="button" onClick={handleSaveHistory} className="brut-en-net-19">
                  Enregistrer dans l&apos;historique des calculs
                </button>
                <button type="button" onClick={handleReset} className="brut-en-net-20">
                  Réinitialiser
                </button>
              </div>

              {history.length > 0 && (
                <div className="brut-en-net-21">
                  <h2 className="brut-en-net-22">Historique des calculs</h2>
                  <ul className="brut-en-net-23">
                    {history.map((item) => (
                      <li key={item.id}>
                        {item.label} — Brut : {fmt(item.grossMonthly)} | Net avant impôt :{" "}
                        {fmt(item.netBeforeTaxMonthly)} | Net après impôt :{" "}
                        {fmt(item.netAfterTaxMonthly)} | Coût employeur :{" "}
                        {fmt(item.employerCostMonthly)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <p className="brut-en-net-24">
          Ce calculateur de salaire brut en net permet d&apos;effectuer la conversion brut net et
          de convertir brut en net en quelques secondes sans bouton de validation. Il prend en
          charge le calcul salaire brut en net, le calcul du brut au net et l&apos;estimation du
          salaire brut net selon votre situation professionnelle en France.
        </p>

        <p className="brut-en-net-24">
          Que vous souhaitiez calculer salaire brut en net ou analyser un repère comme 1800 brut en
          net, 2000 brut en net, 2500 brut en net ou 3000 brut en net, cet outil affiche
          automatiquement le salaire net avant impôt, le salaire net après impôt, les cotisations
          sociales détaillées et le coût total employeur.
        </p>

        <p className="brut-en-net-24">
          Pensé comme un simulateur salaire complet et une calculatrice salaire brut net claire, il
          intègre le statut cadre ou non-cadre, le secteur privé ou public, le contrat CDI ou CDD,
          le temps plein ou temps partiel, les heures supplémentaires, les primes et bonus, le taux
          de prélèvement à la source, l&apos;historique des calculs et la comparaison de salaires.
        </p>

        <div className="brut-en-net-25">
          <img
            src="/images/fr/calculateur-salaire-brut-en-net.svg"
            alt="Schéma de conversion du salaire brut en net et coût total employeur"
            width={800}
            height={360}
          />
        </div>

        <h2 className="brut-en-net-26">
          Fonctionnement du calcul salaire brut en net et conversion salaire brut net
        </h2>
        <p className="brut-en-net-24">
          Le calcul salaire brut net repose sur la déduction des cotisations sociales de la
          rémunération brute afin d&apos;obtenir le salaire net avant impôt, puis sur l&apos;application
          du taux de prélèvement à la source pour déterminer le salaire net après impôt. Avec ce
          convertisseur brut net et convertisseur brut au net, chaque modification de saisie met à
          jour instantanément les montants mensuels et annuels.
        </p>
        <p className="brut-en-net-24">
          Que vous utilisiez une calculatrice brut net, un brut net calculateur ou une brut net
          calculatrice, la distinction entre cadre et non-cadre ainsi qu&apos;entre secteur privé et
          secteur public influence directement le montant net perçu. Le contrat CDI ou CDD et le
          temps plein ou temps partiel complètent cette analyse pour refléter fidèlement votre
          situation.
        </p>

        <h2 className="brut-en-net-26">
          Repères courants : 1800 brut en net, 2000 brut en net, 2400 brut en net et 3000 brut en net
        </h2>
        <p className="brut-en-net-24">
          De nombreux utilisateurs recherchent des repères concrets comme 1800 brut en net, 1900 brut
          en net, 2000 brut en net, 2100 brut en net ou 2200 brut en net pour évaluer un premier
          salaire ou un poste à temps partiel. D&apos;autres comparent 2300 brut en net, 2400 brut en
          net, 2500 brut en net et 3000 brut en net lors d&apos;une évolution professionnelle ou
          d&apos;un changement d&apos;entreprise.
        </p>
        <p className="brut-en-net-24">
          En intégrant les heures supplémentaires et les primes et bonus dans le calcul du salaire
          brut en net et le calcul de salaire brut en net, vous visualisez l&apos;impact réel de
          chaque complément de rémunération. Cela facilite le passage du brut à net ou du calcul du
          brut au net sans approximation.
        </p>

        <h2 className="brut-en-net-26">
          Prélèvement à la source, cotisations sociales détaillées et coût total employeur
        </h2>
        <p className="brut-en-net-24">
          Un bon calculateur de brut en net et calculateur de salaire net doit distinguer clairement
          le salaire net avant impôt du salaire net après impôt. Grâce au champ dédié au taux de
          prélèvement à la source, vous pouvez simuler votre reste à vivre net après impôt tout en
          conservant le détail des cotisations sociales.
        </p>
        <p className="brut-en-net-24">
          Parallèlement, l&apos;estimation du coût total employeur aide à comprendre la charge globale
          liée à un poste, incluant le salaire brut, les cotisations patronales estimées, les heures
          supplémentaires et les primes et bonus. C&apos;est un repère précieux pour les salariés,
          les indépendants en transition et les employeurs.
        </p>

        <h2 className="brut-en-net-26">
          Comparaison de salaires, historique des calculs et conversion salaire brut en net
        </h2>
        <p className="brut-en-net-24">
          Lorsqu&apos;il faut convertir salaire brut en net ou comparer plusieurs offres, consulter
          l&apos;historique des calculs et activer la comparaison de salaires permet de gagner du
          temps. Vous pouvez tester différents scénarios de salaire brut mensuel ou annuel et
          observer immédiatement l&apos;écart net.
        </p>
        <p className="brut-en-net-24">
          Cette approche structurée rend la conversion salaire brut net plus lisible et aide à
          négocier une rémunération en connaissance de cause, qu&apos;il s&apos;agisse d&apos;un
          poste en CDI ou CDD, à temps plein ou temps partiel.
        </p>

        {/* Internal Links */}
        <div className="maintenance-1">
          <p>Ces calculatrices et outils peuvent également vous être utiles :</p>

          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/calculateur-de-salaire-net-en-brut">
                  Calculateur de salaire net en brut
                </a>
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
              `),
            }}
          />
        </div>

        {/* Toggleable FAQ Section */}
        <div className="brut-en-net-27">
          <h2 className="brut-en-net-26">Questions fréquentes (FAQ)</h2>
          {brutEnNetFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question} className="brut-en-net-28">
                <h3 className="brut-en-net-29">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="brut-en-net-30"
                  >
                    <span>{faq.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="brut-en-net-31">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}