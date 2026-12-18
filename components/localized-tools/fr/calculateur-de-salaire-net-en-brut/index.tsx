"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { netEnBrutFaqs } from "./faq";
import "./style.css";

interface NetHistoryItem {
  id: string;
  summary: string;
  netMonthly: number;
  estimatedGrossMonthly: number;
  estimatedGrossAnnual: number;
  employerCostMonthly: number;
}

const WARNING_MSG = "Veuillez compléter votre saisie";

export default function NetEnBrutCalculator() {
  const [netInput, setNetInput] = useState<string>("");
  const [period, setPeriod] = useState<"monthly" | "annual">("monthly");
  const [status, setStatus] = useState<"non-cadre" | "cadre">("non-cadre");
  const [sector, setSector] = useState<"prive" | "public">("prive");
  const [contract, setContract] = useState<"CDI" | "CDD">("CDI");
  const [workTime, setWorkTime] = useState<"temps-plein" | "temps-partiel">("temps-plein");
  const [partTimeRatioInput, setPartTimeRatioInput] = useState<string>("");
  const [overtimeInput, setOvertimeInput] = useState<string>("");
  const [bonusInput, setBonusInput] = useState<string>("");
  const [taxRateInput, setTaxRateInput] = useState<string>("");
  const [compareNetInput, setCompareNetInput] = useState<string>("");
  const [history, setHistory] = useState<NetHistoryItem[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const parsedNet = Number(netInput);
  const isNetValid = netInput.trim() !== "" && !Number.isNaN(parsedNet) && parsedNet > 0;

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

  const result = useMemo(() => {
    if (!isNetValid || !isPartTimeValid || !isOvertimeValid || !isBonusValid || !isTaxValid) {
      return null;
    }

    const baseNetMonthly = period === "monthly" ? parsedNet : parsedNet / 12;
    const taxRate = taxRateInput.trim() === "" ? 0 : Number(taxRateInput) / 100;
    const netBeforeTaxMonthly = taxRate > 0 && taxRate < 1 ? baseNetMonthly / (1 - taxRate) : baseNetMonthly;

    const employeeRate =
      sector === "public"
        ? status === "cadre"
          ? 0.17
          : 0.15
        : status === "cadre"
          ? 0.25
          : 0.22;

    const grossFromNetMonthly = netBeforeTaxMonthly / (1 - employeeRate);
    const ratio = workTime === "temps-plein" ? 1 : Number(partTimeRatioInput) / 100;
    const overtime = overtimeInput.trim() === "" ? 0 : Number(overtimeInput);
    const bonusMonthly = bonusInput.trim() === "" ? 0 : Number(bonusInput) / 12;

    const estimatedGrossMonthly = grossFromNetMonthly * ratio + overtime + bonusMonthly;
    const estimatedGrossAnnual = estimatedGrossMonthly * 12;
    const estimatedContributionsMonthly = estimatedGrossMonthly * employeeRate;

    const employerRate =
      sector === "public" ? 0.34 : status === "cadre" ? 0.45 : 0.42;
    const employerContributionsMonthly = estimatedGrossMonthly * employerRate;
    const employerCostMonthly = estimatedGrossMonthly + employerContributionsMonthly;
    const employerCostAnnual = employerCostMonthly * 12;

    return {
      netMonthly: baseNetMonthly,
      netAnnual: baseNetMonthly * 12,
      netBeforeTaxMonthly,
      estimatedGrossMonthly,
      estimatedGrossAnnual,
      estimatedContributionsMonthly,
      employerCostMonthly,
      employerCostAnnual,
    };
  }, [
    isNetValid,
    isPartTimeValid,
    isOvertimeValid,
    isBonusValid,
    isTaxValid,
    period,
    parsedNet,
    taxRateInput,
    sector,
    status,
    workTime,
    partTimeRatioInput,
    overtimeInput,
    bonusInput,
  ]);

  const compareData = useMemo(() => {
    if (!result || compareNetInput.trim() === "") return null;
    const val = Number(compareNetInput);
    if (Number.isNaN(val) || val <= 0) return null;
    const altNetMonthly = period === "monthly" ? val : val / 12;
    const rate = sector === "public" ? (status === "cadre" ? 0.17 : 0.15) : status === "cadre" ? 0.25 : 0.22;
    const altGrossMonthly = altNetMonthly / (1 - rate);
    return {
      altNetMonthly,
      altGrossMonthly,
      grossDiff: altGrossMonthly - result.estimatedGrossMonthly,
    };
  }, [result, compareNetInput, period, sector, status]);

  const handleSave = () => {
    if (!result) return;
    setHistory((prev) => [
      {
        id: `${Date.now()}`,
        summary: `${status.toUpperCase()} · ${sector.toUpperCase()} · ${contract} · ${workTime}`,
        netMonthly: result.netMonthly,
        estimatedGrossMonthly: result.estimatedGrossMonthly,
        estimatedGrossAnnual: result.estimatedGrossAnnual,
        employerCostMonthly: result.employerCostMonthly,
      },
      ...prev.slice(0, 5),
    ]);
  };

  const handleReset = () => {
    setNetInput("");
    setPeriod("monthly");
    setStatus("non-cadre");
    setSector("prive");
    setContract("CDI");
    setWorkTime("temps-plein");
    setPartTimeRatioInput("");
    setOvertimeInput("");
    setBonusInput("");
    setTaxRateInput("");
    setCompareNetInput("");
  };

  const fmt = (n: number) =>
    n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

  return (
    <div className="calculateur-de-salaire-net-en-brut-1">
      <div className="calculateur-de-salaire-net-en-brut-2">
        <h1 className="calculateur-de-salaire-net-en-brut-3">
          Calculateur de salaire net en brut – Convertir net en brut facilement
        </h1>

        <div className="calculateur-de-salaire-net-en-brut-4">
          <div className="calculateur-de-salaire-net-en-brut-5">
            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-input" className="calculateur-de-salaire-net-en-brut-7">
                Salaire net ({period === "monthly" ? "mensuel en €" : "annuel en €"})
              </label>
              <input
                id="net-input"
                type="number"
                min="0"
                step="any"
                value={netInput}
                onChange={(e) => setNetInput(e.target.value)}
                aria-label="Salaire net"
                className="calculateur-de-salaire-net-en-brut-8"
              />
              {!isNetValid && <span className="calculateur-de-salaire-net-en-brut-10">{WARNING_MSG}</span>}
            </div>

            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-period" className="calculateur-de-salaire-net-en-brut-7">
                Salaire net mensuel / annuel
              </label>
              <select
                id="net-period"
                value={period}
                onChange={(e) => setPeriod(e.target.value as "monthly" | "annual")}
                className="calculateur-de-salaire-net-en-brut-9"
              >
                <option value="monthly">Salaire net mensuel</option>
                <option value="annual">Salaire net annuel</option>
              </select>
            </div>

            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-status" className="calculateur-de-salaire-net-en-brut-7">
                Statut cadre / non-cadre
              </label>
              <select
                id="net-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as "non-cadre" | "cadre")}
                className="calculateur-de-salaire-net-en-brut-9"
              >
                <option value="non-cadre">Non-cadre</option>
                <option value="cadre">Cadre</option>
              </select>
            </div>

            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-sector" className="calculateur-de-salaire-net-en-brut-7">
                Secteur privé / public
              </label>
              <select
                id="net-sector"
                value={sector}
                onChange={(e) => setSector(e.target.value as "prive" | "public")}
                className="calculateur-de-salaire-net-en-brut-9"
              >
                <option value="prive">Secteur privé</option>
                <option value="public">Secteur public</option>
              </select>
            </div>
          </div>

          <div className="calculateur-de-salaire-net-en-brut-5">
            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-contract" className="calculateur-de-salaire-net-en-brut-7">
                CDI / CDD
              </label>
              <select
                id="net-contract"
                value={contract}
                onChange={(e) => setContract(e.target.value as "CDI" | "CDD")}
                className="calculateur-de-salaire-net-en-brut-9"
              >
                <option value="CDI">CDI</option>
                <option value="CDD">CDD</option>
              </select>
            </div>

            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-worktime" className="calculateur-de-salaire-net-en-brut-7">
                Temps plein / temps partiel
              </label>
              <select
                id="net-worktime"
                value={workTime}
                onChange={(e) => setWorkTime(e.target.value as "temps-plein" | "temps-partiel")}
                className="calculateur-de-salaire-net-en-brut-9"
              >
                <option value="temps-plein">Temps plein</option>
                <option value="temps-partiel">Temps partiel</option>
              </select>
            </div>

            {workTime === "temps-partiel" && (
              <div className="calculateur-de-salaire-net-en-brut-6">
                <label htmlFor="net-parttime" className="calculateur-de-salaire-net-en-brut-7">
                  Quotité temps partiel (%)
                </label>
                <input
                  id="net-parttime"
                  type="number"
                  min="1"
                  max="100"
                  value={partTimeRatioInput}
                  onChange={(e) => setPartTimeRatioInput(e.target.value)}
                  className="calculateur-de-salaire-net-en-brut-8"
                />
                {!isPartTimeValid && (
                  <span className="calculateur-de-salaire-net-en-brut-10">{WARNING_MSG}</span>
                )}
              </div>
            )}

            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-overtime" className="calculateur-de-salaire-net-en-brut-7">
                Heures supplémentaires mensuelles (€)
              </label>
              <input
                id="net-overtime"
                type="number"
                min="0"
                step="any"
                value={overtimeInput}
                onChange={(e) => setOvertimeInput(e.target.value)}
                className="calculateur-de-salaire-net-en-brut-8"
              />
              {!isOvertimeValid && (
                <span className="calculateur-de-salaire-net-en-brut-10">{WARNING_MSG}</span>
              )}
            </div>
          </div>

          <div className="calculateur-de-salaire-net-en-brut-5">
            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-bonus" className="calculateur-de-salaire-net-en-brut-7">
                Primes et bonus annuels (€)
              </label>
              <input
                id="net-bonus"
                type="number"
                min="0"
                step="any"
                value={bonusInput}
                onChange={(e) => setBonusInput(e.target.value)}
                className="calculateur-de-salaire-net-en-brut-8"
              />
              {!isBonusValid && (
                <span className="calculateur-de-salaire-net-en-brut-10">{WARNING_MSG}</span>
              )}
            </div>

            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-tax" className="calculateur-de-salaire-net-en-brut-7">
                Taux de prélèvement à la source (%)
              </label>
              <input
                id="net-tax"
                type="number"
                min="0"
                max="60"
                step="any"
                value={taxRateInput}
                onChange={(e) => setTaxRateInput(e.target.value)}
                className="calculateur-de-salaire-net-en-brut-8"
              />
              {!isTaxValid && (
                <span className="calculateur-de-salaire-net-en-brut-10">{WARNING_MSG}</span>
              )}
            </div>

            <div className="calculateur-de-salaire-net-en-brut-6">
              <label htmlFor="net-compare" className="calculateur-de-salaire-net-en-brut-7">
                Comparaison brut/net (autre net {period === "monthly" ? "mensuel" : "annuel"} en €)
              </label>
              <input
                id="net-compare"
                type="number"
                min="0"
                step="any"
                value={compareNetInput}
                onChange={(e) => setCompareNetInput(e.target.value)}
                className="calculateur-de-salaire-net-en-brut-8"
              />
            </div>
          </div>

          {result && (
            <div className="calculateur-de-salaire-net-en-brut-11">
              <div className="calculateur-de-salaire-net-en-brut-12">
                <div className="calculateur-de-salaire-net-en-brut-13">
                  <p className="calculateur-de-salaire-net-en-brut-14">Salaire brut estimé (mensuel / annuel)</p>
                  <p className="calculateur-de-salaire-net-en-brut-15">
                    {fmt(result.estimatedGrossMonthly)} / {fmt(result.estimatedGrossAnnual)}
                  </p>
                </div>

                <div className="calculateur-de-salaire-net-en-brut-13">
                  <p className="calculateur-de-salaire-net-en-brut-14">Salaire net saisi (mensuel / annuel)</p>
                  <p className="calculateur-de-salaire-net-en-brut-15">
                    {fmt(result.netMonthly)} / {fmt(result.netAnnual)}
                  </p>
                </div>

                <div className="calculateur-de-salaire-net-en-brut-13">
                  <p className="calculateur-de-salaire-net-en-brut-14">Cotisations sociales estimées (mensuel)</p>
                  <p className="calculateur-de-salaire-net-en-brut-15">
                    {fmt(result.estimatedContributionsMonthly)}
                  </p>
                </div>

                <div className="calculateur-de-salaire-net-en-brut-13">
                  <p className="calculateur-de-salaire-net-en-brut-14">Coût total employeur estimé (mensuel / annuel)</p>
                  <p className="calculateur-de-salaire-net-en-brut-15">
                    {fmt(result.employerCostMonthly)} / {fmt(result.employerCostAnnual)}
                  </p>
                </div>
              </div>

              <table className="calculateur-de-salaire-net-en-brut-17">
                <thead>
                  <tr>
                    <th>Synthèse comparaison brut/net</th>
                    <th>Mensuel</th>
                    <th>Annuel</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Salaire brut estimé</td>
                    <td>{fmt(result.estimatedGrossMonthly)}</td>
                    <td>{fmt(result.estimatedGrossAnnual)}</td>
                  </tr>
                  <tr>
                    <td>Cotisations sociales estimées</td>
                    <td>-{fmt(result.estimatedContributionsMonthly)}</td>
                    <td>-{fmt(result.estimatedContributionsMonthly * 12)}</td>
                  </tr>
                  <tr>
                    <td>Coût total employeur estimé</td>
                    <td>{fmt(result.employerCostMonthly)}</td>
                    <td>{fmt(result.employerCostAnnual)}</td>
                  </tr>
                </tbody>
              </table>

              {compareData && (
                <p className="calculateur-de-salaire-net-en-brut-16">
                  Comparaison brut/net : pour un net mensuel de {fmt(compareData.altNetMonthly)}, le
                  salaire brut estimé est d&apos;environ {fmt(compareData.altGrossMonthly)} (écart
                  brut estimé : {compareData.grossDiff >= 0 ? "+" : ""}
                  {fmt(compareData.grossDiff)} par mois).
                </p>
              )}

              <div className="calculateur-de-salaire-net-en-brut-18">
                <button type="button" onClick={handleSave} className="calculateur-de-salaire-net-en-brut-19">
                  Ajouter à l&apos;historique des calculs
                </button>
                <button type="button" onClick={handleReset} className="calculateur-de-salaire-net-en-brut-20">
                  Réinitialiser
                </button>
              </div>

              {history.length > 0 && (
                <div className="calculateur-de-salaire-net-en-brut-21">
                  <h2 className="calculateur-de-salaire-net-en-brut-22">Historique des calculs</h2>
                  <ul className="calculateur-de-salaire-net-en-brut-23">
                    {history.map((item) => (
                      <li key={item.id}>
                        {item.summary} — Net : {fmt(item.netMonthly)} | Brut estimé :{" "}
                        {fmt(item.estimatedGrossMonthly)} ({fmt(item.estimatedGrossAnnual)}/an) |
                        Coût employeur estimé : {fmt(item.employerCostMonthly)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <p className="calculateur-de-salaire-net-en-brut-24">
          Ce calculateur de salaire net en brut permet de convertir net en brut et d&apos;estimer
          rapidement un salaire net brut selon vos critères professionnels. Il automatise le
          calcul net brut, le calcul net en brut et le calcul du net au brut sans bouton de
          validation.
        </p>

        <p className="calculateur-de-salaire-net-en-brut-24">
          Vous pouvez tester des repères courants comme 1800 net en brut, 2000 net en brut, 2400
          net en brut ou 2500 net en brut afin de connaître le salaire brut estimé mensuel et
          annuel, les cotisations sociales estimées et le coût total employeur estimé.
        </p>

        <p className="calculateur-de-salaire-net-en-brut-24">
          Avec la prise en charge du statut cadre ou non-cadre, du secteur privé ou public, du CDI
          ou CDD, du temps plein ou temps partiel, des heures supplémentaires, des primes et bonus,
          du taux de prélèvement à la source, de la comparaison brut/net et de l&apos;historique des
          calculs, cet outil facilite chaque simulation.
        </p>

        <div className="calculateur-de-salaire-net-en-brut-25">
          <img
            src="/images/fr/calculateur-salaire-net-en-brut.svg"
            alt="Illustration de la conversion du salaire net en brut et de la comparaison brut/net"
            width={800}
            height={360}
          />
        </div>

        <h2 className="calculateur-de-salaire-net-en-brut-26">
          Calcul du net en brut et calcul du net au brut en toute clarté
        </h2>
        <p className="calculateur-de-salaire-net-en-brut-24">
          Le calcul du net en brut et le calcul du net au brut permettent de déterminer quel salaire
          brut correspond à un montant net visé. Grâce à cette calculatrice net en brut et
          calculatrice salaire net brut, l&apos;estimation s&apos;ajuste en direct dès que vous
          saisissez votre net mensuel ou annuel.
        </p>
        <p className="calculateur-de-salaire-net-en-brut-24">
          Les expressions convertir le net en brut, convertir un salaire net en brut ou convertir
          salaire net brut reflètent une démarche fréquente lors de la négociation d&apos;un
          contrat CDI ou CDD, qu&apos;il soit à temps plein ou à temps partiel.
        </p>

        <h2 className="calculateur-de-salaire-net-en-brut-26">
          Repères utiles : 1800 net en brut, 2000 net en brut, 2400 net en brut et 2500 net en brut
        </h2>
        <p className="calculateur-de-salaire-net-en-brut-24">
          Tester 1800 net en brut ou 2000 net en brut aide à évaluer le salaire brut estimé d&apos;un
          poste d&apos;entrée ou d&apos;un temps partiel. À l&apos;inverse, 2400 net en brut et
          2500 net en brut correspondent à des niveaux de rémunération plus élevés où les primes et
          bonus et les heures supplémentaires pèsent davantage.
        </p>
        <p className="calculateur-de-salaire-net-en-brut-24">
          Avec ce convertisseur net en brut, convertisseur net au brut et convertisseur du net au
          brut, chaque modification du statut cadre ou non-cadre ou du secteur privé ou public
          actualise immédiatement l&apos;estimation.
        </p>

        <h2 className="calculateur-de-salaire-net-en-brut-26">
          Cotisations sociales estimées, prélèvement à la source et coût employeur
        </h2>
        <p className="calculateur-de-salaire-net-en-brut-24">
          Lors d&apos;une conversion net brut salaire ou conversion salaire net en brut, il est
          important d&apos;intégrer les cotisations sociales estimées ainsi que le taux de
          prélèvement à la source. Cela permet d&apos;éviter tout écart entre l&apos;objectif net
          recherché et la rémunération brute inscrite sur le contrat.
        </p>
        <p className="calculateur-de-salaire-net-en-brut-24">
          L&apos;affichage du coût total employeur estimé complète l&apos;analyse en montrant la
          charge globale liée au poste, utile aussi bien pour les salariés que pour les dirigeants.
        </p>

        <h2 className="calculateur-de-salaire-net-en-brut-26">
          Comparaison brut/net, calcul salaire net vers brut et suivi de l&apos;historique
        </h2>
        <p className="calculateur-de-salaire-net-en-brut-24">
          Que vous parliez de calcul salaire net vers brut, calcul salaire net à brut ou calcul de
          salaire net en brut, la comparaison brut/net vous aide à mettre deux montants en
          perspective. L&apos;historique des calculs conserve vos simulations récentes pour une
          lecture rapide.
        </p>
        <p className="calculateur-de-salaire-net-en-brut-24">
          En combinant précision, rapidité et clarté visuelle, cet outil accompagne efficacement vos
          prévisions financières et vos choix professionnels.
        </p>

        {/* Internal Links */}
        <div className="maintenance-1">
          <p>Ces calculatrices et outils peuvent également vous être utiles :</p>

          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/fr/brut-en-net">
                  Calculateur de salaire brut en net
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
        <div className="calculateur-de-salaire-net-en-brut-27">
          <h2 className="calculateur-de-salaire-net-en-brut-26">Questions fréquentes (FAQ)</h2>
          {netEnBrutFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question} className="calculateur-de-salaire-net-en-brut-28">
                <h3 className="calculateur-de-salaire-net-en-brut-29">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="calculateur-de-salaire-net-en-brut-30"
                  >
                    <span>{faq.question}</span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="calculateur-de-salaire-net-en-brut-31">{faq.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}