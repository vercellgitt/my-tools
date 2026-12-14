"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { calculateurTempsFaqs } from "./faq";
import "./style.css";

type ModeType = "add-sub" | "between" | "convert";

interface DurationRow {
  id: number;
  sign: "+" | "-";
  hours: string;
  minutes: string;
  seconds: string;
}

interface SessionEntry {
  id: number;
  summary: string;
}

function parseNonNegativeInt(raw: string): number | null {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  if (!/^\d+$/.test(trimmed)) return null;
  const num = Number.parseInt(trimmed, 10);
  return Number.isNaN(num) ? null : num;
}

function parseTimeParts(raw: string): { hours: number; minutes: number } | null {
  const trimmed = raw.trim();
  if (!/^\d{1,2}:\d{2}$/.test(trimmed)) return null;
  const [hStr, mStr] = trimmed.split(":");
  const hours = Number.parseInt(hStr, 10);
  const minutes = Number.parseInt(mStr, 10);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return { hours, minutes };
}

function formatTotalSeconds(totalSec: number): {
  formattedHms: string;
  formattedHm: string;
  totalMinutes: number;
  totalSeconds: number;
  decimalHours: string;
  daysBreakdown: string;
} {
  const absSec = Math.abs(totalSec);
  const prefix = totalSec < 0 ? "- " : "";
  const hours = Math.floor(absSec / 3600);
  const remAfterHours = absSec % 3600;
  const minutes = Math.floor(remAfterHours / 60);
  const seconds = remAfterHours % 60;

  const days = Math.floor(hours / 24);
  const remHours = hours % 24;

  const totalMinutes = Math.round((totalSec / 60) * 100) / 100;
  const decimalHours = (totalSec / 3600).toFixed(2);

  return {
    formattedHms: `${prefix}${hours}h ${minutes}min ${seconds}s`,
    formattedHm: `${prefix}${hours}h ${minutes}min`,
    totalMinutes,
    totalSeconds: totalSec,
    decimalHours,
    daysBreakdown: `${prefix}${days}j ${remHours}h ${minutes}min`,
  };
}

export default function CalculateurTempsTool() {
  const [activeMode, setActiveMode] = useState<ModeType>("add-sub");
  const [includeSeconds, setIncludeSeconds] = useState<boolean>(false);

  const [rows, setRows] = useState<DurationRow[]>([
    { id: 1, sign: "+", hours: "", minutes: "", seconds: "" },
    { id: 2, sign: "+", hours: "", minutes: "", seconds: "" },
  ]);

  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
  const [breakMinutes, setBreakMinutes] = useState<string>("");

  const [convHours, setConvHours] = useState<string>("");
  const [convMinutes, setConvMinutes] = useState<string>("");

  const [sessionHistory, setSessionHistory] = useState<SessionEntry[]>([]);
  const [copiedNotice, setCopiedNotice] = useState<string>("");
  const [openFaqIndices, setOpenFaqIndices] = useState<Record<number, boolean>>({});

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: Date.now() + prev.length,
        sign: "+",
        hours: "",
        minutes: "",
        seconds: "",
      },
    ]);
  };

  const removeRow = (id: number) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  };

  const updateRow = (
    id: number,
    field: keyof Omit<DurationRow, "id">,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const applyQuickPreset = (presetMinutes: number) => {
    const targetRow = rows.find(
      (r) => r.hours.trim() === "" && r.minutes.trim() === ""
    );
    const hVal = Math.floor(presetMinutes / 60);
    const mVal = presetMinutes % 60;

    if (targetRow) {
      updateRow(targetRow.id, "sign", "+");
      updateRow(targetRow.id, "hours", hVal > 0 ? String(hVal) : "");
      updateRow(targetRow.id, "minutes", String(mVal));
    } else {
      setRows((prev) => [
        ...prev,
        {
          id: Date.now() + prev.length,
          sign: "+",
          hours: hVal > 0 ? String(hVal) : "",
          minutes: String(mVal),
          seconds: "",
        },
      ]);
    }
  };

  const addSubCalculation = useMemo(() => {
    let totalSec = 0;
    let hasAnyValidValue = false;
    const rowWarnings: Record<number, string> = {};

    for (const row of rows) {
      const hTrim = row.hours.trim();
      const mTrim = row.minutes.trim();
      const sTrim = row.seconds.trim();

      const hNum = hTrim === "" ? 0 : parseNonNegativeInt(hTrim);
      const mNum = mTrim === "" ? 0 : parseNonNegativeInt(mTrim);
      const sNum =
        !includeSeconds || sTrim === "" ? 0 : parseNonNegativeInt(sTrim);

      if (hNum === null || mNum === null || sNum === null) {
        rowWarnings[row.id] =
          "Veuillez compléter ce champ avec un nombre entier valide (ex. : 1 ou 30).";
        continue;
      }

      if (mNum >= 60 || sNum >= 60) {
        rowWarnings[row.id] =
          "Les minutes et les secondes doivent être inférieures à 60.";
        continue;
      }

      const rowSec = hNum * 3600 + mNum * 60 + sNum;
      if (rowSec > 0 || hTrim !== "" || mTrim !== "" || (includeSeconds && sTrim !== "")) {
        hasAnyValidValue = true;
      }

      totalSec += row.sign === "+" ? rowSec : -rowSec;
    }

    return {
      isValid: hasAnyValidValue && Object.keys(rowWarnings).length === 0,
      rowWarnings,
      stats: formatTotalSeconds(totalSec),
    };
  }, [rows, includeSeconds]);

  const betweenCalculation = useMemo(() => {
    const startTrim = startTime.trim();
    const endTrim = endTime.trim();
    const breakTrim = breakMinutes.trim();

    let startWarning = "";
    let endWarning = "";
    let breakWarning = "";

    const parsedStart = startTrim === "" ? null : parseTimeParts(startTrim);
    const parsedEnd = endTrim === "" ? null : parseTimeParts(endTrim);
    const parsedBreak = breakTrim === "" ? 0 : parseNonNegativeInt(breakTrim);

    if (startTrim !== "" && !parsedStart) {
      startWarning = "Format attendu : HH:MM (ex. : 08:30 ou 14:15).";
    }
    if (endTrim !== "" && !parsedEnd) {
      endWarning = "Format attendu : HH:MM (ex. : 17:45 ou 22:00).";
    }
    if (parsedBreak === null) {
      breakWarning = "Veuillez saisir une pause valide en minutes.";
    }

    const ready =
      parsedStart !== null &&
      parsedEnd !== null &&
      parsedBreak !== null &&
      startWarning === "" &&
      endWarning === "" &&
      breakWarning === "";

    if (!ready) {
      return {
        isValid: false,
        startWarning,
        endWarning,
        breakWarning,
        stats: null,
        overnightUsed: false,
      };
    }

    const startTotalMin = parsedStart.hours * 60 + parsedStart.minutes;
    let endTotalMin = parsedEnd.hours * 60 + parsedEnd.minutes;
    let overnightUsed = false;

    if (endTotalMin < startTotalMin) {
      endTotalMin += 24 * 60;
      overnightUsed = true;
    }

    const netMinutes = endTotalMin - startTotalMin - parsedBreak;
    return {
      isValid: true,
      startWarning,
      endWarning,
      breakWarning,
      stats: formatTotalSeconds(netMinutes * 60),
      overnightUsed,
    };
  }, [startTime, endTime, breakMinutes]);

  const convertCalculation = useMemo(() => {
    const hTrim = convHours.trim();
    const mTrim = convMinutes.trim();

    const hNum = hTrim === "" ? 0 : parseNonNegativeInt(hTrim);
    const mNum = mTrim === "" ? 0 : parseNonNegativeInt(mTrim);

    let hWarning = "";
    let mWarning = "";

    if (hNum === null) {
      hWarning = "Veuillez compléter le champ des heures avec un entier positif.";
    }
    if (mNum === null) {
      mWarning = "Veuillez compléter le champ des minutes avec un entier positif.";
    } else if (mNum >= 60) {
      mWarning = "Saisissez moins de 60 minutes (ex. : 45).";
    }

    const hasInput = hTrim !== "" || mTrim !== "";
    const valid = hasInput && hWarning === "" && mWarning === "" && hNum !== null && mNum !== null;

    if (!valid) {
      return {
        isValid: false,
        hWarning,
        mWarning,
        stats: null,
      };
    }

    const totalSec = hNum * 3600 + mNum * 60;
    return {
      isValid: true,
      hWarning,
      mWarning,
      stats: formatTotalSeconds(totalSec),
    };
  }, [convHours, convMinutes]);

  const activeResult = useMemo(() => {
    if (activeMode === "add-sub" && addSubCalculation.isValid) {
      const label = includeSeconds
        ? addSubCalculation.stats.formattedHms
        : addSubCalculation.stats.formattedHm;
      return {
        primary: label,
        summaryText: `Résultat (${label}) | Total en minutes : ${addSubCalculation.stats.totalMinutes} min | Heures décimales : ${addSubCalculation.stats.decimalHours} h | Secondes : ${addSubCalculation.stats.totalSeconds} s`,
        stats: addSubCalculation.stats,
      };
    }

    if (activeMode === "between" && betweenCalculation.isValid && betweenCalculation.stats) {
      return {
        primary: betweenCalculation.stats.formattedHm,
        summaryText: `Durée calculée (${betweenCalculation.stats.formattedHm}) | Total en minutes : ${betweenCalculation.stats.totalMinutes} min | Heures décimales : ${betweenCalculation.stats.decimalHours} h`,
        stats: betweenCalculation.stats,
      };
    }

    if (activeMode === "convert" && convertCalculation.isValid && convertCalculation.stats) {
      return {
        primary: convertCalculation.stats.formattedHm,
        summaryText: `Conversion (${convertCalculation.stats.formattedHm}) | Total en minutes : ${convertCalculation.stats.totalMinutes} min | Heures décimales : ${convertCalculation.stats.decimalHours} h | Secondes : ${convertCalculation.stats.totalSeconds} s`,
        stats: convertCalculation.stats,
      };
    }

    return null;
  }, [
    activeMode,
    includeSeconds,
    addSubCalculation,
    betweenCalculation,
    convertCalculation,
  ]);

  const handleCopyResult = async () => {
    if (!activeResult) return;
    try {
      await navigator.clipboard.writeText(activeResult.summaryText);
      setCopiedNotice("Résultat copié dans le presse-papiers.");
      setSessionHistory((prev) => [
        { id: Date.now(), summary: activeResult.summaryText },
        ...prev.slice(0, 9),
      ]);
    } catch {
      setCopiedNotice("Impossible de copier automatiquement.");
    }
  };

  const handleReset = () => {
    if (activeResult) {
      setSessionHistory((prev) => [
        { id: Date.now(), summary: activeResult.summaryText },
        ...prev.slice(0, 9),
      ]);
    }
    setRows([
      { id: 1, sign: "+", hours: "", minutes: "", seconds: "" },
      { id: 2, sign: "+", hours: "", minutes: "", seconds: "" },
    ]);
    setStartTime("");
    setEndTime("");
    setBreakMinutes("");
    setConvHours("");
    setConvMinutes("");
    setCopiedNotice("");
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const sanitizedLinksHtml = DOMPurify.sanitize(`
    <a href="/fr/calculatrice-age">
      Calculatrice d'âge
    </a>
    <a href="/fr/indice-de-masse-corporelle">
      Indice de masse corporelle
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
      Calculateur poids idéal
    </a>
    <a href="/fr/tableau-imc-normes">
      Tableau IMC et normes
    </a>
    <a href="/fr/formule-calcul-imc">
      Formule calcul IMC
    </a>
  `);

  return (
    <section className="calculateur-temps-1" aria-label="Calculateur d'heures et de temps">
      <div className="calculateur-temps-2">
        <header className="calculateur-temps-3">
          <h1 className="calculateur-temps-4">
            Calcul d&apos;heure, calculer des heures et calculatrice temps en ligne
          </h1>
        </header>

        <div className="calculateur-temps-5">
          <div className="calculateur-temps-6" role="tablist" aria-label="Modes de calcul du temps">
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "add-sub"}
              className={`calculateur-temps-7 ${
                activeMode === "add-sub" ? "calculateur-temps-8" : ""
              }`}
              onClick={() => {
                setActiveMode("add-sub");
                setCopiedNotice("");
              }}
            >
              Calculer heure et minutes (+ / -)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "between"}
              className={`calculateur-temps-7 ${
                activeMode === "between" ? "calculateur-temps-8" : ""
              }`}
              onClick={() => {
                setActiveMode("between");
                setCopiedNotice("");
              }}
            >
              Calcul entre deux heures
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "convert"}
              className={`calculateur-temps-7 ${
                activeMode === "convert" ? "calculateur-temps-8" : ""
              }`}
              onClick={() => {
                setActiveMode("convert");
                setCopiedNotice("");
              }}
            >
              Calcul des heures en minutes et décimales
            </button>
          </div>

          {activeMode === "add-sub" && (
            <div>
              <div className="calculateur-temps-9">
                <span className="calculateur-temps-10">Ajout rapide :</span>
                <button
                  type="button"
                  className="calculateur-temps-11"
                  onClick={() => applyQuickPreset(15)}
                >
                  + 15 min
                </button>
                <button
                  type="button"
                  className="calculateur-temps-11"
                  onClick={() => applyQuickPreset(30)}
                >
                  + 30 min
                </button>
                <button
                  type="button"
                  className="calculateur-temps-11"
                  onClick={() => applyQuickPreset(60)}
                >
                  + 1 h
                </button>
                <button
                  type="button"
                  className="calculateur-temps-11"
                  onClick={() => applyQuickPreset(480)}
                >
                  + 8 h
                </button>
              </div>

              <div className="calculateur-temps-12">
                {rows.map((row, index) => {
                  const rowWarning = addSubCalculation.rowWarnings[row.id];
                  return (
                    <div key={row.id} className="calculateur-temps-13">
                      <div className="calculateur-temps-14">
                        <label
                          htmlFor={`sign-select-${row.id}`}
                          className="calculateur-temps-15"
                        >
                          Opération {index + 1}
                        </label>
                        <select
                          id={`sign-select-${row.id}`}
                          className="calculateur-temps-16"
                          value={row.sign}
                          onChange={(e) =>
                            updateRow(
                              row.id,
                              "sign",
                              e.target.value === "-" ? "-" : "+"
                            )
                          }
                        >
                          <option value="+">+ Ajouter</option>
                          <option value="-">- Retirer</option>
                        </select>
                      </div>

                      <div className="calculateur-temps-14">
                        <label
                          htmlFor={`hours-input-${row.id}`}
                          className="calculateur-temps-15"
                        >
                          Heures
                        </label>
                        <input
                          id={`hours-input-${row.id}`}
                          type="number"
                          min={0}
                          inputMode="numeric"
                          placeholder="Ex. : 2"
                          className="calculateur-temps-16"
                          value={row.hours}
                          onChange={(e) =>
                            updateRow(row.id, "hours", e.target.value)
                          }
                        />
                      </div>

                      <div className="calculateur-temps-14">
                        <label
                          htmlFor={`minutes-input-${row.id}`}
                          className="calculateur-temps-15"
                        >
                          Minutes
                        </label>
                        <input
                          id={`minutes-input-${row.id}`}
                          type="number"
                          min={0}
                          max={59}
                          inputMode="numeric"
                          placeholder="Ex. : 45"
                          className="calculateur-temps-16"
                          value={row.minutes}
                          onChange={(e) =>
                            updateRow(row.id, "minutes", e.target.value)
                          }
                        />
                      </div>

                      {includeSeconds && (
                        <div className="calculateur-temps-14">
                          <label
                            htmlFor={`seconds-input-${row.id}`}
                            className="calculateur-temps-15"
                          >
                            Secondes
                          </label>
                          <input
                            id={`seconds-input-${row.id}`}
                            type="number"
                            min={0}
                            max={59}
                            inputMode="numeric"
                            placeholder="Ex. : 30"
                            className="calculateur-temps-16"
                            value={row.seconds}
                            onChange={(e) =>
                              updateRow(row.id, "seconds", e.target.value)
                            }
                          />
                        </div>
                      )}

                      {rows.length > 1 && (
                        <button
                          type="button"
                          className="calculateur-temps-20"
                          onClick={() => removeRow(row.id)}
                          aria-label={`Supprimer la ligne ${index + 1}`}
                        >
                          Supprimer
                        </button>
                      )}

                      {rowWarning && (
                        <p className="calculateur-temps-17" role="alert">
                          {rowWarning}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="calculateur-temps-18">
                <button
                  type="button"
                  className="calculateur-temps-19"
                  onClick={addRow}
                >
                  + Ajouter une ligne
                </button>
              </div>

              <label className="calculateur-temps-22" htmlFor="toggle-seconds-checkbox">
                <input
                  id="toggle-seconds-checkbox"
                  type="checkbox"
                  className="calculateur-temps-23"
                  checked={includeSeconds}
                  onChange={(e) => setIncludeSeconds(e.target.checked)}
                />
                <span>Afficher et calculer les secondes</span>
              </label>
            </div>
          )}

          {activeMode === "between" && (
            <div>
              <div className="calculateur-temps-21">
                <div className="calculateur-temps-14">
                  <label htmlFor="start-time-input" className="calculateur-temps-15">
                    Heure de début (format 24h HH:MM)
                  </label>
                  <input
                    id="start-time-input"
                    type="text"
                    inputMode="text"
                    placeholder="Ex. : 09:00"
                    className="calculateur-temps-16"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                  {betweenCalculation.startWarning && (
                    <p className="calculateur-temps-17" role="alert">
                      {betweenCalculation.startWarning}
                    </p>
                  )}
                </div>

                <div className="calculateur-temps-14">
                  <label htmlFor="end-time-input" className="calculateur-temps-15">
                    Heure de fin (format 24h HH:MM)
                  </label>
                  <input
                    id="end-time-input"
                    type="text"
                    inputMode="text"
                    placeholder="Ex. : 17:30"
                    className="calculateur-temps-16"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                  {betweenCalculation.endWarning && (
                    <p className="calculateur-temps-17" role="alert">
                      {betweenCalculation.endWarning}
                    </p>
                  )}
                </div>

                <div className="calculateur-temps-14">
                  <label htmlFor="break-minutes-input" className="calculateur-temps-15">
                    Pause à déduire (en minutes, optionnel)
                  </label>
                  <input
                    id="break-minutes-input"
                    type="number"
                    min={0}
                    inputMode="numeric"
                    placeholder="Ex. : 45"
                    className="calculateur-temps-16"
                    value={breakMinutes}
                    onChange={(e) => setBreakMinutes(e.target.value)}
                  />
                  {betweenCalculation.breakWarning && (
                    <p className="calculateur-temps-17" role="alert">
                      {betweenCalculation.breakWarning}
                    </p>
                  )}
                </div>
              </div>

              {betweenCalculation.overnightUsed && (
                <p className="calculateur-temps-34">
                  Passage après minuit détecté automatiquement (+24 heures).
                </p>
              )}
            </div>
          )}

          {activeMode === "convert" && (
            <div className="calculateur-temps-21">
              <div className="calculateur-temps-14">
                <label htmlFor="conv-hours-input" className="calculateur-temps-15">
                  Heures à convertir
                </label>
                <input
                  id="conv-hours-input"
                  type="number"
                  min={0}
                  inputMode="numeric"
                  placeholder="Ex. : 3"
                  className="calculateur-temps-16"
                  value={convHours}
                  onChange={(e) => setConvHours(e.target.value)}
                />
                {convertCalculation.hWarning && (
                  <p className="calculateur-temps-17" role="alert">
                    {convertCalculation.hWarning}
                  </p>
                )}
              </div>

              <div className="calculateur-temps-14">
                <label htmlFor="conv-minutes-input" className="calculateur-temps-15">
                  Minutes à convertir
                </label>
                <input
                  id="conv-minutes-input"
                  type="number"
                  min={0}
                  max={59}
                  inputMode="numeric"
                  placeholder="Ex. : 30"
                  className="calculateur-temps-16"
                  value={convMinutes}
                  onChange={(e) => setConvMinutes(e.target.value)}
                />
                {convertCalculation.mWarning && (
                  <p className="calculateur-temps-17" role="alert">
                    {convertCalculation.mWarning}
                  </p>
                )}
              </div>
            </div>
          )}

          {activeResult && (
            <div className="calculateur-temps-24" aria-live="polite">
              <p className="calculateur-temps-25">Résultat automatique</p>
              <p className="calculateur-temps-26">{activeResult.primary}</p>

              <div className="calculateur-temps-27">
                <div className="calculateur-temps-28">
                  <span className="calculateur-temps-29">Total en minutes</span>
                  <span className="calculateur-temps-30">
                    {activeResult.stats.totalMinutes} min
                  </span>
                </div>

                <div className="calculateur-temps-28">
                  <span className="calculateur-temps-29">Heures décimales</span>
                  <span className="calculateur-temps-30">
                    {activeResult.stats.decimalHours} h
                  </span>
                </div>

                <div className="calculateur-temps-28">
                  <span className="calculateur-temps-29">Total en secondes</span>
                  <span className="calculateur-temps-30">
                    {activeResult.stats.totalSeconds} s
                  </span>
                </div>

                <div className="calculateur-temps-28">
                  <span className="calculateur-temps-29">Jours, heures et minutes</span>
                  <span className="calculateur-temps-30">
                    {activeResult.stats.daysBreakdown}
                  </span>
                </div>
              </div>

              <div className="calculateur-temps-31">
                <button
                  type="button"
                  className="calculateur-temps-32"
                  onClick={handleCopyResult}
                >
                  Copier le résultat
                </button>
                <button
                  type="button"
                  className="calculateur-temps-33"
                  onClick={handleReset}
                >
                  Réinitialiser
                </button>
                {copiedNotice && (
                  <span className="calculateur-temps-34">{copiedNotice}</span>
                )}
              </div>
            </div>
          )}

          {sessionHistory.length > 0 && (
            <div className="calculateur-temps-35">
              <p className="calculateur-temps-36">Historique de la session</p>
              <ul className="calculateur-temps-37">
                {sessionHistory.map((item) => (
                  <li key={item.id} className="calculateur-temps-38">
                    {item.summary}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="calculateur-temps-39">
          <p className="calculateur-temps-45">
            Ce module de calcul d heure vous aide à calculer des heures, réaliser un
            calcul temps précis, utiliser un calculateur d heure fiable et maîtriser
            chaque calcul du temps au quotidien sans clic inutile.
          </p>
          <p className="calculateur-temps-45">
            Que vous ayez besoin d&apos;une calculatrice heures rapide, d&apos;un
            calcul en heure clair, d&apos;un calculateur des heures complet ou d&apos;un
            calculateur temps adapté à vos horaires, chaque saisie met à jour la
            calculatrice des heures et la calculatrice du temps immédiatement.
          </p>
          <p className="calculateur-temps-45">
            L&apos;outil prend également en charge la calculatrice en heure, la
            calculatrice pour heure, la calculatrice pour heures et la calculatrice
            pour les heures afin de simplifier chaque calcul heure et minute ainsi que
            chaque calcul entre deux heures.
          </p>
        </div>

        <div className="calculateur-temps-41">
          <svg
            className="calculateur-temps-42"
            viewBox="0 0 680 180"
            role="img"
            aria-label="Schéma illustrant le calcul d'heures, de minutes et d'heures décimales"
          >
            <rect x="0" y="0" width="680" height="180" fill="#f8fafc" />
            <rect x="24" y="28" width="180" height="124" rx="8" fill="#002654" />
            <text x="114" y="76" fill="#ffffff" fontSize="16" fontWeight="700" textAnchor="middle">
              Heures &amp; Minutes
            </text>
            <text x="114" y="106" fill="#ffffff" fontSize="14" textAnchor="middle">
              + / - et Durée
            </text>

            <line x1="204" y1="90" x2="250" y2="90" stroke="#ce1126" strokeWidth="4" />

            <rect x="250" y="28" width="180" height="124" rx="8" fill="#ffffff" stroke="#002654" strokeWidth="2" />
            <text x="340" y="76" fill="#002654" fontSize="16" fontWeight="700" textAnchor="middle">
              Calcul Automatique
            </text>
            <text x="340" y="106" fill="#0f172a" fontSize="14" textAnchor="middle">
              Base 60 &amp; Minuit
            </text>

            <line x1="430" y1="90" x2="476" y2="90" stroke="#ce1126" strokeWidth="4" />

            <rect x="476" y="28" width="180" height="124" rx="8" fill="#ce1126" />
            <text x="566" y="76" fill="#ffffff" fontSize="16" fontWeight="700" textAnchor="middle">
              Résultats Clairs
            </text>
            <text x="566" y="106" fill="#ffffff" fontSize="14" textAnchor="middle">
              Minutes &amp; Décimales
            </text>
          </svg>
          <p className="calculateur-temps-43">
            Conversion instantanée entre heures, minutes, secondes et heures décimales.
          </p>
        </div>

        <h2 className="calculateur-temps-44">
          Comment utiliser le calculateur temps et la calculatrice temps
        </h2>
        <p className="calculateur-temps-45">
          Pour utiliser efficacement ce calculateur temps et cette calculatrice temps,
          choisissez d&apos;abord l&apos;onglet correspondant à votre besoin : addition ou
          soustraction avec calculer des temps, estimation d&apos;un horaire avec
          calculer une heure, ou conversion via calculette des temps et calculette en
          heure.
        </p>
        <p className="calculateur-temps-45">
          Les expressions heures calcul et temps calcul résument l&apos;ensemble des
          opérations disponibles. Dès qu&apos;un champ reçoit une valeur valide, le
          résultat apparaît sans attendre un clic, tandis qu&apos;un champ incomplet
          affiche un avertissement précis sous la saisie.
        </p>

        <h2 className="calculateur-temps-44">
          Fonctionnalités clés du calculateur de durée et calculateur de temps
        </h2>
        <p className="calculateur-temps-45">
          Ce calculateur de durée et ce calculateur de temps permettent de calculer
          les heures rapidement, d&apos;effectuer un calcul heures fiable et de gérer
          chaque calcul de temps ou calcul de duree avec ou sans déduction de pause.
        </p>
        <p className="calculateur-temps-45">
          L&apos;outil facilite également le calcul des heures en minutes et le calcul
          des heures et minutes en affichant simultanément les minutes totales, les
          secondes et les heures décimales, ce qui le rend idéal pour les plannings et
          le suivi d&apos;activité.
        </p>

        <h2 className="calculateur-temps-44">
          Exemples concrets de calcul duree et calcul entre deux heures
        </h2>
        <p className="calculateur-temps-45">
          Pour un calcul duree ou un calcul entre deux heures, saisissez l&apos;heure
          de début et l&apos;heure de fin afin d&apos;obtenir la durée écoulée, y
          compris lorsqu&apos;un créneau s&apos;étend au-delà de minuit ou comporte une
          pause à déduire.
        </p>
        <p className="calculateur-temps-45">
          Vous pouvez aussi combiner calcul heure et minute et calcul heure minute pour
          additionner plusieurs tâches, puis vérifier la répartition en heures, minutes et
          centièmes selon vos objectifs.
        </p>

        <h2 className="calculateur-temps-44">
          Conversions rapides avec calculatrice de duree et calculatrice minutes
        </h2>
        <p className="calculateur-temps-45">
          Que vous utilisiez une calculatrice de duree, une calculatrice duree, une
          calculatrice heure et minute ou une calculatrice heure minute, l&apos;objectif
          est de gagner du temps et d&apos;éviter les erreurs d&apos;arrondi.
        </p>
        <p className="calculateur-temps-45">
          Enfin, la calculatrice minutes permet de calculer les heures en minutes et de
          calculer les minutes avec exactitude pour vos rapports, factures, révisions
          ou feuilles de temps quotidiennes.
        </p>

        {/* Internal and External Links */}
        <div className="maintenance-1">
          <p>
            Vous pourriez également trouver ces outils et guides utiles :
          </p>

          <p
            dangerouslySetInnerHTML={{
              __html: sanitizedLinksHtml,
            }}
          />
        </div>

        <section className="calculateur-temps-46" aria-label="Foire aux questions">
          <h2 className="calculateur-temps-47">
            Questions fréquentes (FAQ) sur le calcul d&apos;heure et de durée
          </h2>

          {calculateurTempsFaqs.map((faq, idx) => {
            const isOpen = !!openFaqIndices[idx];
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={faq.question} className="calculateur-temps-48">
                <h3 className="calculateur-temps-49">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="calculateur-temps-50"
                    onClick={() => toggleFaq(idx)}
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="calculateur-temps-51">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>
    </section>
  );
}
