"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { calculTempsTravailFaqs } from "./faq";

type TimeFormatMode = "24h" | "12h";
type PeriodAmPm = "" | "AM" | "PM";

interface TimeEntryRow {
  id: string;
  dayLabel: string;
  startHour: string;
  startMinute: string;
  startPeriod: PeriodAmPm;
  endHour: string;
  endMinute: string;
  endPeriod: PeriodAmPm;
  breakMinutes: string;
  isExtraRow: boolean;
}

const DEFAULT_DAYS: { label: string; key: string }[] = [
  { label: "Lundi", key: "lundi" },
  { label: "Mardi", key: "mardi" },
  { label: "Mercredi", key: "mercredi" },
  { label: "Jeudi", key: "jeudi" },
  { label: "Vendredi", key: "vendredi" },
  { label: "Samedi", key: "samedi" },
  { label: "Dimanche", key: "dimanche" },
];

function createEmptyRows(): TimeEntryRow[] {
  return DEFAULT_DAYS.map((d) => ({
    id: d.key,
    dayLabel: d.label,
    startHour: "",
    startMinute: "",
    startPeriod: "",
    endHour: "",
    endMinute: "",
    endPeriod: "",
    breakMinutes: "",
    isExtraRow: false,
  }));
}

function parseTimeToMinutes(
  hourStr: string,
  minuteStr: string,
  format: TimeFormatMode,
  period: PeriodAmPm
): { minutes: number | null; warning: string | null } {
  const hasHour = hourStr.trim() !== "";
  const hasMinute = minuteStr.trim() !== "";

  if (!hasHour && !hasMinute && (format === "24h" || period === "")) {
    return { minutes: null, warning: null };
  }

  if (!hasHour || !hasMinute) {
    return {
      minutes: null,
      warning: "Veuillez compléter l'heure et les minutes.",
    };
  }

  const h = Number(hourStr);
  const m = Number(minuteStr);

  if (!Number.isInteger(h) || !Number.isInteger(m) || m < 0 || m > 59) {
    return {
      minutes: null,
      warning: "Saisissez des minutes valides entre 00 et 59.",
    };
  }

  if (format === "24h") {
    if (h < 0 || h > 23) {
      return {
        minutes: null,
        warning: "En format 24h, l'heure doit être entre 00 et 23.",
      };
    }
    return { minutes: h * 60 + m, warning: null };
  }

  if (h < 1 || h > 12) {
    return {
      minutes: null,
      warning: "En format 12h, l'heure doit être entre 01 et 12.",
    };
  }

  if (period !== "AM" && period !== "PM") {
    return {
      minutes: null,
      warning: "Veuillez sélectionner AM ou PM.",
    };
  }

  let normalizedHour = h % 12;
  if (period === "PM") {
    normalizedHour += 12;
  }

  return { minutes: normalizedHour * 60 + m, warning: null };
}

function formatDurationHm(totalMinutes: number): string {
  const safeMinutes = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;
  return `${hours}h ${String(mins).padStart(2, "0")}m`;
}

function formatDurationDecimal(totalMinutes: number): string {
  const safeMinutes = Math.max(0, totalMinutes);
  return `${(safeMinutes / 60).toFixed(2)} h`;
}

export default function CalculDeTempsDeTravailTool() {
  const [timeFormat, setTimeFormat] = useState<TimeFormatMode>("24h");
  const [weeklyLimitInput, setWeeklyLimitInput] = useState<string>("");
  const [hourlyRateInput, setHourlyRateInput] = useState<string>("");
  const [overtimeRateInput, setOvertimeRateInput] = useState<string>("");
  const [rows, setRows] = useState<TimeEntryRow[]>(() => createEmptyRows());
  const [extraCounter, setExtraCounter] = useState<number>(1);
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([]);
  const [copyStatus, setCopyStatus] = useState<string>("");

  const handleAddRow = () => {
    const newId = `jour-sup-${extraCounter}-${Date.now()}`;
    setRows((prev) => [
      ...prev,
      {
        id: newId,
        dayLabel: `Jour supplémentaire ${extraCounter}`,
        startHour: "",
        startMinute: "",
        startPeriod: "",
        endHour: "",
        endMinute: "",
        endPeriod: "",
        breakMinutes: "",
        isExtraRow: true,
      },
    ]);
    setExtraCounter((c) => c + 1);
  };

  const handleRemoveRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const updateRowField = (
    id: string,
    field: keyof TimeEntryRow,
    value: string
  ) => {
    setCopyStatus("");
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleResetAll = () => {
    setWeeklyLimitInput("");
    setHourlyRateInput("");
    setOvertimeRateInput("");
    setRows(createEmptyRows());
    setExtraCounter(1);
    setCopyStatus("");
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const calculation = useMemo(() => {
    let totalWorkedMinutes = 0;
    let totalBreakMinutes = 0;
    let validRowCount = 0;

    const rowResults = rows.map((row) => {
      const startRes = parseTimeToMinutes(
        row.startHour,
        row.startMinute,
        timeFormat,
        row.startPeriod
      );
      const endRes = parseTimeToMinutes(
        row.endHour,
        row.endMinute,
        timeFormat,
        row.endPeriod
      );

      let breakMins = 0;
      let breakWarning: string | null = null;
      if (row.breakMinutes.trim() !== "") {
        const parsedBreak = Number(row.breakMinutes);
        if (Number.isNaN(parsedBreak) || parsedBreak < 0) {
          breakWarning = "Pause invalide (doit être >= 0 min).";
        } else {
          breakMins = parsedBreak;
        }
      }

      const startStarted =
        row.startHour.trim() !== "" ||
        row.startMinute.trim() !== "" ||
        (timeFormat === "12h" && row.startPeriod !== "");
      const endStarted =
        row.endHour.trim() !== "" ||
        row.endMinute.trim() !== "" ||
        (timeFormat === "12h" && row.endPeriod !== "");

      let startWarning = startRes.warning;
      let endWarning = endRes.warning;

      if (endStarted && !startStarted) {
        startWarning = "Saisissez d'abord l'heure de début.";
      }
      if (startStarted && !endStarted) {
        endWarning = "Saisissez l'heure de fin.";
      }

      let netMinutes: number | null = null;
      let pairWarning: string | null = null;

      if (
        startRes.minutes !== null &&
        endRes.minutes !== null &&
        !startWarning &&
        !endWarning &&
        !breakWarning
      ) {
        let adjustedEnd = endRes.minutes;
        if (adjustedEnd < startRes.minutes) {
          adjustedEnd += 24 * 60;
        }
        const grossMinutes = adjustedEnd - startRes.minutes;
        if (breakMins > grossMinutes) {
          pairWarning = "La pause dépasse la durée totale du créneau.";
        } else {
          netMinutes = grossMinutes - breakMins;
          totalWorkedMinutes += netMinutes;
          totalBreakMinutes += breakMins;
          validRowCount += 1;
        }
      }

      return {
        id: row.id,
        netMinutes,
        startWarning,
        endWarning,
        breakWarning,
        pairWarning,
      };
    });

    const parsedWeeklyLimit =
      weeklyLimitInput.trim() !== "" ? Number(weeklyLimitInput) : null;
    const hasValidWeeklyLimit =
      parsedWeeklyLimit !== null &&
      !Number.isNaN(parsedWeeklyLimit) &&
      parsedWeeklyLimit >= 0;

    const weeklyLimitMinutes = hasValidWeeklyLimit
      ? parsedWeeklyLimit * 60
      : 0;

    const regularMinutes = hasValidWeeklyLimit
      ? Math.min(totalWorkedMinutes, weeklyLimitMinutes)
      : totalWorkedMinutes;

    const overtimeMinutes = hasValidWeeklyLimit
      ? Math.max(0, totalWorkedMinutes - weeklyLimitMinutes)
      : 0;

    const parsedRate =
      hourlyRateInput.trim() !== "" ? Number(hourlyRateInput) : null;
    const hasRate = parsedRate !== null && !Number.isNaN(parsedRate) && parsedRate >= 0;

    const parsedOvertimeMarkup =
      overtimeRateInput.trim() !== "" ? Number(overtimeRateInput) : 0;
    const safeMarkup =
      !Number.isNaN(parsedOvertimeMarkup) && parsedOvertimeMarkup >= 0
        ? parsedOvertimeMarkup
        : 0;

    let estimatedGrossPay: number | null = null;
    if (hasRate && parsedRate !== null) {
      const regularPay = (regularMinutes / 60) * parsedRate;
      const overtimePay =
        (overtimeMinutes / 60) * parsedRate * (1 + safeMarkup / 100);
      estimatedGrossPay = regularPay + overtimePay;
    }

    return {
      rowResults,
      validRowCount,
      totalWorkedMinutes,
      totalBreakMinutes,
      regularMinutes,
      overtimeMinutes,
      hasValidWeeklyLimit,
      estimatedGrossPay,
    };
  }, [
    rows,
    timeFormat,
    weeklyLimitInput,
    hourlyRateInput,
    overtimeRateInput,
  ]);

  const hasValidResult = calculation.validRowCount > 0;

  const buildSummaryText = () => {
    const lines: string[] = [
      "Récapitulatif des heures de travail",
      `Total travaillé : ${formatDurationHm(calculation.totalWorkedMinutes)} (${formatDurationDecimal(calculation.totalWorkedMinutes)})`,
      `Total pauses déduites : ${formatDurationHm(calculation.totalBreakMinutes)} (${formatDurationDecimal(calculation.totalBreakMinutes)})`,
    ];

    if (calculation.hasValidWeeklyLimit) {
      lines.push(
        `Heures normales : ${formatDurationHm(calculation.regularMinutes)} (${formatDurationDecimal(calculation.regularMinutes)})`,
        `Heures supplémentaires : ${formatDurationHm(calculation.overtimeMinutes)} (${formatDurationDecimal(calculation.overtimeMinutes)})`
      );
    }

    if (calculation.estimatedGrossPay !== null) {
      lines.push(
        `Estimation salaire brut : ${calculation.estimatedGrossPay.toFixed(2)}`
      );
    }

    return lines.join("\n");
  };

  const handleCopyResult = async () => {
    const text = buildSummaryText();
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Résultat copié dans le presse-papiers.");
    } catch {
      setCopyStatus("Copie indisponible dans ce navigateur.");
    }
  };

  const handleDownloadCsv = () => {
    const csvRows = [
      [
        "Jour",
        "Debut",
        "Fin",
        "Pause_minutes",
        "Total_jour_HH_MM",
        "Total_jour_decimal",
      ].join(";"),
    ];

    rows.forEach((row, index) => {
      const res = calculation.rowResults[index];
      if (res && res.netMinutes !== null) {
        const startStr = `${row.startHour}:${row.startMinute}${
          timeFormat === "12h" ? ` ${row.startPeriod}` : ""
        }`;
        const endStr = `${row.endHour}:${row.endMinute}${
          timeFormat === "12h" ? ` ${row.endPeriod}` : ""
        }`;
        csvRows.push(
          [
            row.dayLabel,
            startStr,
            endStr,
            row.breakMinutes || "0",
            formatDurationHm(res.netMinutes),
            (res.netMinutes / 60).toFixed(2),
          ].join(";")
        );
      }
    });

    csvRows.push("");
    csvRows.push(
      [
        "Total semaine",
        "",
        "",
        String(calculation.totalBreakMinutes),
        formatDurationHm(calculation.totalWorkedMinutes),
        (calculation.totalWorkedMinutes / 60).toFixed(2),
      ].join(";")
    );

    const blob = new Blob([csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "calcul-temps-de-travail.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const relatedLinksHtml = DOMPurify.sanitize(`
    <a href="/fr/calculateur-de-date">
      Calculateur de date
    </a>
    <a href="/fr/calcul-jours-ouvrables">
      Calculateur de jours ouvrables
    </a>
    <a href="/fr/calcul-entre-deux-dates">
      Calcul entre deux dates
    </a>
    <a href="/fr/calcul-du-temps">
      Calcul du temps et des heures
    </a>
    <a href="/fr/numero-de-semaine-calendrier">
      Numéro de semaine calendrier
    </a>
  `);

  return (
    <main className="calcul-temps-1">
      <h1 className="calcul-temps-2">
        Calcul de temps de travail et calcul heure de travail en ligne
      </h1>

      <section
        className="calcul-temps-3"
        aria-label="Calculateur de temps de travail"
      >
        <div className="calcul-temps-4">
          <div className="calcul-temps-5">
            <span className="calcul-temps-6">Format d&apos;heure</span>
            <div className="calcul-temps-7" role="group" aria-label="Format d'heure">
              <button
                type="button"
                className="calcul-temps-8"
                aria-pressed={timeFormat === "24h"}
                onClick={() => setTimeFormat("24h")}
              >
                24h
              </button>
              <button
                type="button"
                className="calcul-temps-8"
                aria-pressed={timeFormat === "12h"}
                onClick={() => setTimeFormat("12h")}
              >
                12h (AM/PM)
              </button>
            </div>
          </div>

          <div className="calcul-temps-5">
            <label htmlFor="weekly-limit-input" className="calcul-temps-6">
              Limite hebdomadaire (heures)
            </label>
            <input
              id="weekly-limit-input"
              type="number"
              min="0"
              step="0.5"
              className="calcul-temps-9"
              value={weeklyLimitInput}
              onChange={(e) => setWeeklyLimitInput(e.target.value)}
              placeholder="Ex. 35"
            />
          </div>

          <div className="calcul-temps-5">
            <label htmlFor="hourly-rate-input" className="calcul-temps-6">
              Taux horaire (optionnel)
            </label>
            <input
              id="hourly-rate-input"
              type="number"
              min="0"
              step="0.01"
              className="calcul-temps-9"
              value={hourlyRateInput}
              onChange={(e) => setHourlyRateInput(e.target.value)}
              placeholder="Ex. 15.00"
            />
          </div>

          <div className="calcul-temps-5">
            <label htmlFor="overtime-rate-input" className="calcul-temps-6">
              Majoration heures sup (%)
            </label>
            <input
              id="overtime-rate-input"
              type="number"
              min="0"
              step="1"
              className="calcul-temps-9"
              value={overtimeRateInput}
              onChange={(e) => setOvertimeRateInput(e.target.value)}
              placeholder="Ex. 25"
            />
          </div>
        </div>

        <div className="calcul-temps-11">
          <table className="calcul-temps-12">
            <thead>
              <tr>
                <th scope="col">Jour</th>
                <th scope="col">Heure de début</th>
                <th scope="col">Heure de fin</th>
                <th scope="col">Pause (min)</th>
                <th scope="col">Total du jour</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => {
                const res = calculation.rowResults[idx];
                const rowError =
                  res?.startWarning ||
                  res?.endWarning ||
                  res?.breakWarning ||
                  res?.pairWarning ||
                  null;

                return (
                  <tr key={row.id}>
                    <td className="calcul-temps-13">{row.dayLabel}</td>

                    <td>
                      <div className="calcul-temps-14">
                        <input
                          type="number"
                          min={timeFormat === "24h" ? 0 : 1}
                          max={timeFormat === "24h" ? 23 : 12}
                          aria-label={`${row.dayLabel} heure de début`}
                          className="calcul-temps-15"
                          value={row.startHour}
                          onChange={(e) =>
                            updateRowField(row.id, "startHour", e.target.value)
                          }
                          placeholder="HH"
                        />
                        <span aria-hidden="true">:</span>
                        <input
                          type="number"
                          min={0}
                          max={59}
                          aria-label={`${row.dayLabel} minutes de début`}
                          className="calcul-temps-15"
                          value={row.startMinute}
                          onChange={(e) =>
                            updateRowField(
                              row.id,
                              "startMinute",
                              e.target.value
                            )
                          }
                          placeholder="MM"
                        />
                        {timeFormat === "12h" && (
                          <select
                            aria-label={`${row.dayLabel} période de début`}
                            className="calcul-temps-10"
                            value={row.startPeriod}
                            onChange={(e) =>
                              updateRowField(
                                row.id,
                                "startPeriod",
                                e.target.value as PeriodAmPm
                              )
                            }
                          >
                            <option value="">--</option>
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                          </select>
                        )}
                      </div>
                      {res?.startWarning && (
                        <span className="calcul-temps-16" role="alert">
                          {res.startWarning}
                        </span>
                      )}
                    </td>

                    <td>
                      <div className="calcul-temps-14">
                        <input
                          type="number"
                          min={timeFormat === "24h" ? 0 : 1}
                          max={timeFormat === "24h" ? 23 : 12}
                          aria-label={`${row.dayLabel} heure de fin`}
                          className="calcul-temps-15"
                          value={row.endHour}
                          onChange={(e) =>
                            updateRowField(row.id, "endHour", e.target.value)
                          }
                          placeholder="HH"
                        />
                        <span aria-hidden="true">:</span>
                        <input
                          type="number"
                          min={0}
                          max={59}
                          aria-label={`${row.dayLabel} minutes de fin`}
                          className="calcul-temps-15"
                          value={row.endMinute}
                          onChange={(e) =>
                            updateRowField(row.id, "endMinute", e.target.value)
                          }
                          placeholder="MM"
                        />
                        {timeFormat === "12h" && (
                          <select
                            aria-label={`${row.dayLabel} période de fin`}
                            className="calcul-temps-10"
                            value={row.endPeriod}
                            onChange={(e) =>
                              updateRowField(
                                row.id,
                                "endPeriod",
                                e.target.value as PeriodAmPm
                              )
                            }
                          >
                            <option value="">--</option>
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                          </select>
                        )}
                      </div>
                      {res?.endWarning && (
                        <span className="calcul-temps-16" role="alert">
                          {res.endWarning}
                        </span>
                      )}
                    </td>

                    <td>
                      <input
                        type="number"
                        min={0}
                        aria-label={`${row.dayLabel} pause non payée en minutes`}
                        className="calcul-temps-15"
                        value={row.breakMinutes}
                        onChange={(e) =>
                          updateRowField(
                            row.id,
                            "breakMinutes",
                            e.target.value
                          )
                        }
                        placeholder="Min"
                      />
                      {res?.breakWarning && (
                        <span className="calcul-temps-16" role="alert">
                          {res.breakWarning}
                        </span>
                      )}
                    </td>

                    <td>
                      {res?.netMinutes !== null && res?.netMinutes !== undefined ? (
                        <span className="calcul-temps-17">
                          {formatDurationHm(res.netMinutes)}
                          <span className="calcul-temps-18">
                            {formatDurationDecimal(res.netMinutes)}
                          </span>
                        </span>
                      ) : (
                        <span className="calcul-temps-18">—</span>
                      )}
                      {res?.pairWarning && (
                        <span className="calcul-temps-16" role="alert">
                          {res.pairWarning}
                        </span>
                      )}
                    </td>

                    <td>
                      {row.isExtraRow ? (
                        <button
                          type="button"
                          className="calcul-temps-19"
                          onClick={() => handleRemoveRow(row.id)}
                          aria-label={`Supprimer ${row.dayLabel}`}
                        >
                          Supprimer
                        </button>
                      ) : (
                        <span className="calcul-temps-18">
                          {rowError ? "À vérifier" : "Standard"}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          className="calcul-temps-20"
          onClick={handleAddRow}
        >
          + Ajouter un jour
        </button>

        {hasValidResult && (
          <div className="calcul-temps-21" aria-live="polite">
            <h2 className="calcul-temps-22">
              Résultat automatique du temps de travail
            </h2>

            <div className="calcul-temps-23">
              <div className="calcul-temps-24">
                <span className="calcul-temps-25">
                  Total heures travaillées (HH:MM)
                </span>
                <span className="calcul-temps-26">
                  {formatDurationHm(calculation.totalWorkedMinutes)}
                </span>
              </div>

              <div className="calcul-temps-24">
                <span className="calcul-temps-25">
                  Total heures (format décimal)
                </span>
                <span className="calcul-temps-26">
                  {formatDurationDecimal(calculation.totalWorkedMinutes)}
                </span>
              </div>

              <div className="calcul-temps-24">
                <span className="calcul-temps-25">Total pauses déduites</span>
                <span className="calcul-temps-26">
                  {formatDurationHm(calculation.totalBreakMinutes)} (
                  {formatDurationDecimal(calculation.totalBreakMinutes)})
                </span>
              </div>

              {calculation.hasValidWeeklyLimit && (
                <>
                  <div className="calcul-temps-24">
                    <span className="calcul-temps-25">Heures normales</span>
                    <span className="calcul-temps-26">
                      {formatDurationHm(calculation.regularMinutes)} (
                      {formatDurationDecimal(calculation.regularMinutes)})
                    </span>
                  </div>

                  <div className="calcul-temps-24">
                    <span className="calcul-temps-25">
                      Heures supplémentaires
                    </span>
                    <span className="calcul-temps-26">
                      {formatDurationHm(calculation.overtimeMinutes)} (
                      {formatDurationDecimal(calculation.overtimeMinutes)})
                    </span>
                  </div>
                </>
              )}

              {calculation.estimatedGrossPay !== null && (
                <div className="calcul-temps-24">
                  <span className="calcul-temps-25">
                    Estimation salaire brut
                  </span>
                  <span className="calcul-temps-26">
                    {calculation.estimatedGrossPay.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            <div className="calcul-temps-27">
              <button
                type="button"
                className="calcul-temps-28"
                onClick={handleCopyResult}
              >
                Copier le résultat
              </button>
              <button
                type="button"
                className="calcul-temps-28"
                onClick={handleDownloadCsv}
              >
                Télécharger CSV
              </button>
              <button
                type="button"
                className="calcul-temps-28"
                onClick={handlePrint}
              >
                Imprimer la fiche
              </button>
              <button
                type="button"
                className="calcul-temps-29"
                onClick={handleResetAll}
              >
                Réinitialiser
              </button>
              {copyStatus && (
                <span className="calcul-temps-30" role="status">
                  {copyStatus}
                </span>
              )}
            </div>
          </div>
        )}
      </section>

      <article>
        <p className="calcul-temps-31">
          Ce module de calcul de temps de travail et de calcul heure de travail
          permet de convertir facilement vos plages horaires quotidiennes en
          durées nettes, tout en servant de calculateur de temps de travail et
          de calculatrice heure de travail adaptée au suivi hebdomadaire.
        </p>
        <p className="calcul-temps-31">
          Que vous ayez besoin d&apos;une calculatrice temps de travail pour
          une activité régulière ou d&apos;un calculateur temps de travail pour
          consolider plusieurs jours, l&apos;outil met à jour vos totaux
          instantanément dès qu&apos;une journée est saisie. Il intègre
          également la logique d&apos;une calculatrice des heures de travail avec
          déduction des pauses et prise en charge des passages après minuit.
        </p>
        <p className="calcul-temps-31">
          Utilisez ce outil comme un calcul d heure fiable, un calculateur
          heure travail pratique, un calculateur horaire de travail, une
          calculatrice horaire travail, un calculateur heures travail ou une
          calculatrice temps travail sans installation ni inscription.
        </p>

        <figure className="calcul-temps-32">
          <svg
            className="calcul-temps-33"
            viewBox="0 0 800 220"
            role="img"
            aria-label="Schéma du calcul de temps de travail : heure de début, heure de fin, déduction des pauses et heures supplémentaires"
          >
            <rect x="0" y="0" width="800" height="220" fill="#f8fafc" />
            <rect
              x="24"
              y="36"
              width="160"
              height="148"
              rx="8"
              fill="#002654"
            />
            <text
              x="104"
              y="76"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="16"
              fontWeight="700"
            >
              1. Horaires
            </text>
            <text
              x="104"
              y="108"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="13"
            >
              Début &amp; Fin
            </text>
            <text
              x="104"
              y="132"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="13"
            >
              (24h ou 12h)
            </text>

            <line
              x1="196"
              y1="110"
              x2="232"
              y2="110"
              stroke="#ce1126"
              strokeWidth="3"
            />

            <rect
              x="244"
              y="36"
              width="160"
              height="148"
              rx="8"
              fill="#ffffff"
              stroke="#002654"
              strokeWidth="2"
            />
            <text
              x="324"
              y="76"
              textAnchor="middle"
              fill="#002654"
              fontSize="16"
              fontWeight="700"
            >
              2. Pauses
            </text>
            <text
              x="324"
              y="108"
              textAnchor="middle"
              fill="#334155"
              fontSize="13"
            >
              Soustraction
            </text>
            <text
              x="324"
              y="132"
              textAnchor="middle"
              fill="#334155"
              fontSize="13"
            >
              en minutes
            </text>

            <line
              x1="416"
              y1="110"
              x2="452"
              y2="110"
              stroke="#ce1126"
              strokeWidth="3"
            />

            <rect
              x="464"
              y="36"
              width="140"
              height="148"
              rx="8"
              fill="#ffffff"
              stroke="#002654"
              strokeWidth="2"
            />
            <text
              x="534"
              y="76"
              textAnchor="middle"
              fill="#002654"
              fontSize="16"
              fontWeight="700"
            >
              3. Seuils
            </text>
            <text
              x="534"
              y="108"
              textAnchor="middle"
              fill="#334155"
              fontSize="13"
            >
              Normal &amp; Sup
            </text>
            <text
              x="534"
              y="132"
              textAnchor="middle"
              fill="#334155"
              fontSize="13"
            >
              HH:MM &amp; Décimal
            </text>

            <line
              x1="616"
              y1="110"
              x2="646"
              y2="110"
              stroke="#ce1126"
              strokeWidth="3"
            />

            <rect
              x="656"
              y="36"
              width="120"
              height="148"
              rx="8"
              fill="#ce1126"
            />
            <text
              x="716"
              y="80"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="15"
              fontWeight="700"
            >
              4. Export
            </text>
            <text
              x="716"
              y="112"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13"
            >
              Copie, CSV
            </text>
            <text
              x="716"
              y="134"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13"
            >
              &amp; Impression
            </text>
          </svg>
        </figure>

        <h2 className="calcul-temps-34">
          Comment fonctionne ce calculateur de temps de travail au quotidien
        </h2>
        <p className="calcul-temps-35">
          Le principe d&apos;un calculateur de temps de travail consiste à
          transformer chaque créneau horaire en minutes afin d&apos;éviter les
          erreurs liées au passage d&apos;une heure à l&apos;autre. En choisissant
          le format 24h ou 12h, vous saisissez l&apos;heure de début et
          l&apos;heure de fin sur chaque ligne, puis la durée des pauses non
          rémunérées en minutes.
        </p>
        <p className="calcul-temps-35">
          Lorsqu&apos;un poste s&apos;étend sur deux journées civiles, comme un
          horaire démarrant le soir et s&apos;achevant le lendemain matin, le
          calcul de temps de travail ajuste automatiquement la borne de fin en
          ajoutant vingt-quatre heures. Le résultat net s&apos;affiche alors en
          heures et minutes ainsi qu&apos;en valeur décimale.
        </p>
        <p className="calcul-temps-35">
          Si une donnée manque sur un créneau entamé, un message
          d&apos;avertissement apparaît sous le champ concerné pour vous guider
          sans afficher de chiffre trompeur.
        </p>

        <h2 className="calcul-temps-34">
          Calcul heure de travail, pauses et heures supplémentaires
        </h2>
        <p className="calcul-temps-35">
          Pour obtenir un calcul heure de travail cohérent sur l&apos;ensemble de
          la semaine, il est essentiel de renseigner les pauses non payées sur
          chaque journée concernée. Chaque pause saisie en minutes est déduite
          de la durée brute du jour avant d&apos;alimenter le cumul
          hebdomadaire.
        </p>
        <p className="calcul-temps-35">
          Lorsque vous indiquez une limite hebdomadaire, la calculatrice heure
          de travail sépare automatiquement les heures normales et les heures
          supplémentaires dès que le total dépasse le seuil défini. Vous pouvez
          aussi saisir un taux horaire et un pourcentage de majoration pour
          obtenir une estimation rapide du salaire brut.
        </p>

        <h2 className="calcul-temps-34">
          Formats d&apos;affichage et précision pour la paie et le suivi
        </h2>
        <p className="calcul-temps-35">
          Les professionnels et particuliers ont souvent besoin de deux
          représentations complémentaires : l&apos;écriture en heures et minutes
          pour la lecture courante, et l&apos;écriture décimale pour les
          tableurs, devis et récapitulatifs de paie. Cette calculatrice des
          heures de travail et calculatrice temps travail affiche ces deux
          valeurs côte à côte sans calcul manuel.
        </p>
        <p className="calcul-temps-35">
          Grâce au calculateur horaire de travail et à la calculatrice horaire
          travail intégrés dans la même interface, vous gardez une vue claire
          sur chaque journée du lundi au dimanche et pouvez ajouter des lignes
          supplémentaires si votre planning comporte plusieurs plages.
        </p>

        <h2 className="calcul-temps-34">
          Cas d&apos;usage pratiques et exportation des données
        </h2>
        <p className="calcul-temps-35">
          Un calculateur heure travail et un calculateur heures travail sont
          utiles aussi bien pour vérifier un relevé d&apos;heures salarié que
          pour suivre le temps passé sur un projet indépendant. Chaque jour
          affiche son total net dès que la saisie est complète, sans bouton de
          validation superflu.
        </p>
        <p className="calcul-temps-35">
          Dès qu&apos;au moins un résultat valide est calculé, vous pouvez
          copier le résumé, télécharger un fichier CSV ou imprimer votre fiche
          horaire. Pour repartir de zéro, le bouton de réinitialisation efface
          toutes les entrées en un instant.
        </p>
      </article>

     {/* Internal and External Links */}
<div className="maintenance-1">
  <p>
    Vous pourriez également trouver ces outils et guides utiles :
  </p>

  <p
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(`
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
      `)
    }}
  />
</div>

      <section
        className="calcul-temps-36"
        aria-label="Questions fréquentes"
      >
        <h2 className="calcul-temps-37">
          Questions fréquentes sur le calcul du temps de travail
        </h2>

        {calculTempsTravailFaqs.map((faq, index) => {
          const isOpen = openFaqIndices.includes(index);
          const panelId = `calcul-temps-faq-panel-${index}`;
          return (
            <div key={faq.question} className="calcul-temps-38">
              <h3 className="calcul-temps-39">
                <button
                  type="button"
                  className="calcul-temps-40"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.question}</span>
                  <span className="calcul-temps-41" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className="calcul-temps-42">
                  <p className="calcul-temps-43">{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </main>
  );
}
