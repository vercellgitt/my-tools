
"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plKalkulatorGodzinPracyFaqs } from "./faq";
import "./style.css";

interface ShiftRow {
  id: number;
  label: string;
  start: string;
  end: string;
  breakMin: number;
  isSundayOrHoliday: boolean;
}

function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(year, month, day);
}

function getPolishHolidayName(date: Date): string | null {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();

  const fixedMap: Record<string, string> = {
    "1-1": "Nowy Rok",
    "1-6": "Święto Trzech Króli",
    "5-1": "Święto Pracy",
    "5-3": "Święto Konstytucji 3 Maja",
    "8-15": "Wniebowzięcie NMP",
    "11-1": "Wszystkich Świętych",
    "11-11": "Narodowe Święto Niepodległości",
    "12-25": "Boże Narodzenie (1. dzień)",
    "12-26": "Boże Narodzenie (2. dzień)",
  };

  if (fixedMap[`${m}-${d}`]) {
    return fixedMap[`${m}-${d}`];
  }

  const easter = getEasterSunday(y);
  const dayMs = 86400000;
  const checkMs = new Date(y, date.getMonth(), d).getTime();

  if (checkMs === easter.getTime()) return "Wielkanoc";
  if (checkMs === easter.getTime() + dayMs) {
    return "Poniedziałek Wielkanocny";
  }
  if (checkMs === easter.getTime() + 49 * dayMs) {
    return "Zielone Świątki";
  }
  if (checkMs === easter.getTime() + 60 * dayMs) {
    return "Boże Ciało";
  }

  return null;
}

const MONTHS_PL = [
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
];

export default function KalkulatorGodzinPracyTool() {
  const [shifts, setShifts] = useState<ShiftRow[]>([
    {
      id: 1,
      label: "Poniedziałek",
      start: "08:00",
      end: "16:00",
      breakMin: 0,
      isSundayOrHoliday: false,
    },
    {
      id: 2,
      label: "Wtorek",
      start: "08:00",
      end: "16:30",
      breakMin: 15,
      isSundayOrHoliday: false,
    },
    {
      id: 3,
      label: "Środa",
      start: "08:00",
      end: "16:00",
      breakMin: 0,
      isSundayOrHoliday: false,
    },
    {
      id: 4,
      label: "Czwartek",
      start: "08:00",
      end: "17:00",
      breakMin: 0,
      isSundayOrHoliday: false,
    },
    {
      id: 5,
      label: "Piątek",
      start: "08:00",
      end: "16:00",
      breakMin: 0,
      isSundayOrHoliday: false,
    },
  ]);

  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedMonth, setSelectedMonth] = useState<number>(
    new Date().getMonth()
  );
  const [etat, setEtat] = useState<number>(1);
  const [hourlyRate, setHourlyRate] = useState<number>(35);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const updateShift = <K extends keyof ShiftRow>(
    id: number,
    key: K,
    val: ShiftRow[K]
  ) => {
    setShifts((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [key]: val } : s))
    );
  };

  const addShift = () => {
    setShifts((prev) => [
      ...prev,
      {
        id: Date.now(),
        label: `Dzień #${prev.length + 1}`,
        start: "08:00",
        end: "16:00",
        breakMin: 0,
        isSundayOrHoliday: false,
      },
    ]);
  };

  const workSummary = useMemo(() => {
    let totalNetMin = 0;
    let ot50Min = 0;
    let ot100Min = 0;
    let nightMin = 0;

    shifts.forEach((s) => {
      const [sh, sm] = s.start.split(":").map(Number);
      const [eh, em] = s.end.split(":").map(Number);

      const startM = (sh || 0) * 60 + (sm || 0);
      let endM = (eh || 0) * 60 + (em || 0);

      if (endM <= startM) endM += 1440;

      const net = Math.max(
        0,
        endM - startM - (Number(s.breakMin) || 0)
      );

      totalNetMin += net;

      // Night window: 21:00 - 07:00
      for (let m = startM; m < endM; m++) {
        const mod = m % 1440;

        if (mod >= 1260 || mod < 420) {
          nightMin++;
        }
      }

      if (s.isSundayOrHoliday) {
        ot100Min += net;
      } else if (net > 480) {
        ot50Min += net - 480;
      }
    });

    const netHoursDec = totalNetMin / 60;
    const rate = Number(hourlyRate) || 0;

    const regularMin = Math.max(
      0,
      totalNetMin - ot50Min - ot100Min
    );

    const grossPay =
      (regularMin / 60) * rate +
      (ot50Min / 60) * rate * 1.5 +
      (ot100Min / 60) * rate * 2.0 +
      (nightMin / 60) * (rate * 0.2);

    const fmt = (mins: number) => {
      const h = Math.floor(mins / 60);
      const m = Math.round(mins % 60);

      return `${h} godz. ${String(m).padStart(2, "0")} min.`;
    };

    return {
      netFormatted: fmt(totalNetMin),
      netDecimal: netHoursDec.toFixed(2),
      ot50Formatted: fmt(ot50Min),
      ot100Formatted: fmt(ot100Min),
      nightFormatted: fmt(nightMin),
      grossPay: grossPay.toFixed(2),
    };
  }, [shifts, hourlyRate]);

  // Polish Labor Code (Art. 130 KP) Monthly Norm Calculation
  const monthlyNorm = useMemo(() => {
    const daysInMonth = new Date(
      selectedYear,
      selectedMonth + 1,
      0
    ).getDate();

    const fullWeeks = Math.floor(daysInMonth / 7);
    const extraDays = daysInMonth % 7;

    let extraWorkdays = 0;

    for (let i = 0; i < extraDays; i++) {
      const d = new Date(
        selectedYear,
        selectedMonth,
        fullWeeks * 7 + 1 + i
      );

      const dow = d.getDay();

      if (dow >= 1 && dow <= 5) {
        extraWorkdays++;
      }
    }

    const holidaysList: {
      date: string;
      name: string;
      dow: string;
    }[] = [];

    const dowNames = [
      "Niedziela",
      "Poniedziałek",
      "Wtorek",
      "Środa",
      "Czwartek",
      "Piątek",
      "Sobota",
    ];

    let nonSundayHolidays = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(selectedYear, selectedMonth, day);
      const hName = getPolishHolidayName(d);

      if (hName) {
        const dow = d.getDay();

        if (dow !== 0) {
          nonSundayHolidays++;
        }

        holidaysList.push({
          date: d.toLocaleDateString("pl-PL"),
          name: hName,
          dow: dowNames[dow],
        });
      }
    }

    const baseHours =
      fullWeeks * 40 +
      extraWorkdays * 8 -
      nonSundayHolidays * 8;

    const adjustedHours = +(baseHours * etat).toFixed(2);

    const adjustedDays = Math.round(
      adjustedHours / (8 * etat || 8)
    );

    return {
      daysInMonth,
      baseHours,
      adjustedHours,
      adjustedDays,
      holidaysList,
    };
  }, [selectedYear, selectedMonth, etat]);

  // CSV Export
  const exportCsv = () => {
    const header =
      "Dzień;Start;Koniec;Przerwa (min);Niedziela/Święto\n";

    const body = shifts
      .map(
        (s) =>
          `${s.label};${s.start};${s.end};${s.breakMin};${
            s.isSundayOrHoliday ? "Tak" : "Nie"
          }`
      )
      .join("\n");

    const footer = `\nŁącznie netto (dziesiętnie);${workSummary.netDecimal} godz.;Szacowane brutto;${workSummary.grossPay} PLN`;

    const blob = new Blob(
      ["\uFEFF" + header + body + footer],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `ewidencja-czasu-pracy-${selectedYear}-${selectedMonth + 1}.csv`;

    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="kalkulator-godzin-pracy-1">
      <h1 className="kalkulator-godzin-pracy-2">
        Kalkulator godzin pracy – wymiar czasu pracy i nadgodziny
      </h1>

      <section
        className="kalkulator-godzin-pracy-3"
        aria-label="Kalkulator godzin pracy i wymiaru czasu pracy"
      >
        <div className="kalkulator-godzin-pracy-6">
          <div className="kalkulator-godzin-pracy-7">
            <label
              htmlFor="kalkulator-godzin-pracy-year"
              className="kalkulator-godzin-pracy-8"
            >
              Rok rozliczeniowy
            </label>

            <select
              id="kalkulator-godzin-pracy-year"
              className="kalkulator-godzin-pracy-9"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
            >
              <option value={2025}>2025</option>
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
            </select>
          </div>

          <div className="kalkulator-godzin-pracy-7">
            <label
              htmlFor="kalkulator-godzin-pracy-month"
              className="kalkulator-godzin-pracy-8"
            >
              Miesiąc (Wymiar czasu pracy)
            </label>

            <select
              id="kalkulator-godzin-pracy-month"
              className="kalkulator-godzin-pracy-9"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
            >
              {MONTHS_PL.map((m, idx) => (
                <option key={m} value={idx}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="kalkulator-godzin-pracy-7">
            <label
              htmlFor="kalkulator-godzin-pracy-etat"
              className="kalkulator-godzin-pracy-8"
            >
              Wymiar etatu
            </label>

            <select
              id="kalkulator-godzin-pracy-etat"
              className="kalkulator-godzin-pracy-9"
              value={etat}
              onChange={(e) => setEtat(Number(e.target.value))}
            >
              <option value={1}>Pełny etat (1/1)</option>
              <option value={0.75}>3/4 etatu</option>
              <option value={0.5}>1/2 etatu</option>
              <option value={0.25}>1/4 etatu</option>
            </select>
          </div>

          <div className="kalkulator-godzin-pracy-7">
            <label
              htmlFor="kalkulator-godzin-pracy-rate"
              className="kalkulator-godzin-pracy-8"
            >
              Stawka godzinowa brutto (PLN)
            </label>

            <input
              id="kalkulator-godzin-pracy-rate"
              type="number"
              min="0"
              step="0.5"
              className="kalkulator-godzin-pracy-9"
              value={hourlyRate}
              onChange={(e) =>
                setHourlyRate(Number(e.target.value))
              }
            />
          </div>
        </div>

        {shifts.map((s) => (
          <div key={s.id} className="kalkulator-godzin-pracy-6">
            <div className="kalkulator-godzin-pracy-7">
              <label
                htmlFor={`kalkulator-godzin-pracy-lbl-${s.id}`}
                className="kalkulator-godzin-pracy-8"
              >
                Dzień / Zmiana
              </label>

              <input
                id={`kalkulator-godzin-pracy-lbl-${s.id}`}
                type="text"
                className="kalkulator-godzin-pracy-9"
                value={s.label}
                onChange={(e) =>
                  updateShift(s.id, "label", e.target.value)
                }
              />
            </div>

            <div className="kalkulator-godzin-pracy-7">
              <label
                htmlFor={`kalkulator-godzin-pracy-st-${s.id}`}
                className="kalkulator-godzin-pracy-8"
              >
                Godzina startu
              </label>

              <input
                id={`kalkulator-godzin-pracy-st-${s.id}`}
                type="time"
                className="kalkulator-godzin-pracy-9"
                value={s.start}
                onChange={(e) =>
                  updateShift(s.id, "start", e.target.value)
                }
              />
            </div>

            <div className="kalkulator-godzin-pracy-7">
              <label
                htmlFor={`kalkulator-godzin-pracy-en-${s.id}`}
                className="kalkulator-godzin-pracy-8"
              >
                Godzina końca
              </label>

              <input
                id={`kalkulator-godzin-pracy-en-${s.id}`}
                type="time"
                className="kalkulator-godzin-pracy-9"
                value={s.end}
                onChange={(e) =>
                  updateShift(s.id, "end", e.target.value)
                }
              />
            </div>

            <div className="kalkulator-godzin-pracy-7">
              <label
                htmlFor={`kalkulator-godzin-pracy-br-${s.id}`}
                className="kalkulator-godzin-pracy-8"
              >
                Przerwa bezpłatna (min)
              </label>

              <input
                id={`kalkulator-godzin-pracy-br-${s.id}`}
                type="number"
                min="0"
                className="kalkulator-godzin-pracy-9"
                value={s.breakMin}
                onChange={(e) =>
                  updateShift(
                    s.id,
                    "breakMin",
                    Number(e.target.value)
                  )
                }
              />
            </div>

            <div className="kalkulator-godzin-pracy-7">
              <span className="kalkulator-godzin-pracy-8">
                Tryb dnia
              </span>

              <label className="kalkulator-godzin-pracy-11">
                <input
                  type="checkbox"
                  className="kalkulator-godzin-pracy-12"
                  checked={s.isSundayOrHoliday}
                  onChange={(e) =>
                    updateShift(
                      s.id,
                      "isSundayOrHoliday",
                      e.target.checked
                    )
                  }
                />
                Niedziela / Święto (100%)
              </label>
            </div>
          </div>
        ))}

        <div className="kalkulator-godzin-pracy-13">
          <button
            type="button"
            className="kalkulator-godzin-pracy-14"
            onClick={addShift}
          >
            + Dodaj kolejny dzień pracy
          </button>

          <button
            type="button"
            className="kalkulator-godzin-pracy-15"
            onClick={exportCsv}
          >
            Pobierz CSV (Excel)
          </button>

          <button
            type="button"
            className="kalkulator-godzin-pracy-15"
            onClick={() =>
              typeof window !== "undefined" && window.print()
            }
          >
            Drukuj / Zapisz PDF
          </button>
        </div>

        <div
          className="kalkulator-godzin-pracy-16"
          aria-live="polite"
        >
          <div className="kalkulator-godzin-pracy-17">
            <div className="kalkulator-godzin-pracy-18">
              <span className="kalkulator-godzin-pracy-19">
                Przepracowano netto
              </span>

              <span className="kalkulator-godzin-pracy-21">
                {workSummary.netFormatted} ({workSummary.netDecimal} h)
              </span>
            </div>

            <div className="kalkulator-godzin-pracy-18">
              <span className="kalkulator-godzin-pracy-19">
                Nadgodziny 50% / 100%
              </span>

              <span className="kalkulator-godzin-pracy-20">
                {workSummary.ot50Formatted} / {workSummary.ot100Formatted}
              </span>
            </div>

            <div className="kalkulator-godzin-pracy-18">
              <span className="kalkulator-godzin-pracy-19">
                Pora nocna (21:00–07:00)
              </span>

              <span className="kalkulator-godzin-pracy-20">
                {workSummary.nightFormatted}
              </span>
            </div>

            <div className="kalkulator-godzin-pracy-18">
              <span className="kalkulator-godzin-pracy-19">
                Szacowane brutto
              </span>

              <span className="kalkulator-godzin-pracy-21">
                {workSummary.grossPay} PLN
              </span>
            </div>
          </div>

          <table className="kalkulator-godzin-pracy-32">
            <thead>
              <tr>
                <th>Miesiąc i rok</th>
                <th>Wymiar czasu pracy (Art. 130 KP)</th>
                <th>Dni pracujące</th>
                <th>Święta w miesiącu</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  {MONTHS_PL[selectedMonth]} {selectedYear}
                </td>

                <td>
                  <strong>{monthlyNorm.adjustedHours} godz.</strong>
                </td>

                <td>{monthlyNorm.adjustedDays} dni</td>

                <td>
                  {monthlyNorm.holidaysList.length === 0
                    ? "Brak świąt ustawowych"
                    : monthlyNorm.holidaysList
                        .map(
                          (h) =>
                            `${h.date} (${h.name} – ${h.dow})`
                        )
                        .join(", ")}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Educational Article Content Below Tool */}
      <article className="kalkulator-godzin-pracy-22">
        <p className="kalkulator-godzin-pracy-23">
          Profesjonalny <strong>kalkulator godzin pracy</strong> to
          kompletne narzędzie kadrowo-płacowe opracowane zgodnie z
          obowiązującymi w Polsce przepisami Kodeksu pracy. Umożliwia
          ono szybkie i bezbłędne rozliczenie dziennego oraz
          miesięcznego czasu pracy, pełniąc jednocześnie rolę
          precyzyjnego narzędzia jako{" "}
          <strong>kalkulator czasu pracy</strong> dla pracowników,
          kadrowych oraz przedsiębiorców.
        </p>

        <p className="kalkulator-godzin-pracy-23">
          Wbudowany <strong>przelicznik czasu pracy</strong>{" "}
          automatycznie zamienia godziny i minuty przepracowane w
          danym dniu lub tygodniu na wartość dziesiętną, odliczając
          bezpłatne przerwy. Dodatkowo{" "}
          <strong>przelicznik godzin pracy</strong> pozwala
          błyskawicznie dostosować normę do wymiaru etatu, takiego
          jak pełny etat, pół etatu czy trzy czwarte etatu.
        </p>

        <p className="kalkulator-godzin-pracy-23">
          Narzędzie zawiera również rozbudowany{" "}
          <strong>kalkulator godzin pracy w miesiącu</strong>, który
          automatycznie generuje tabelę dni roboczych i świąt dla
          dowolnego miesiąca i roku, pomagając szybko ustalić
          obowiązujący wymiar godzinowy oraz oszacować należne
          wynagrodzenie brutto.
        </p>

        <figure className="kalkulator-godzin-pracy-24">
          <svg
            width="100%"
            height="140"
            viewBox="0 0 640 140"
            role="img"
            aria-label="Struktura obliczania wymiaru czasu pracy i nadgodzin według Kodeksu pracy"
          >
            <rect
              x="8"
              y="10"
              width="624"
              height="120"
              rx="10"
              fill="#ffffff"
              stroke="#cbd5e1"
              strokeWidth="2"
            />

            <rect
              x="28"
              y="34"
              width="165"
              height="72"
              rx="8"
              fill="#fff1f2"
              stroke="#dc143c"
              strokeWidth="2"
            />

            <text
              x="110"
              y="66"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="13"
              fontWeight="700"
            >
              1. Dane wejściowe
            </text>

            <text
              x="110"
              y="86"
              textAnchor="middle"
              fill="#475569"
              fontSize="11"
            >
              Szybki formularz PL
            </text>

            <line
              x1="200"
              y1="70"
              x2="232"
              y2="70"
              stroke="#dc143c"
              strokeWidth="2.5"
            />

            <rect
              x="238"
              y="34"
              width="165"
              height="72"
              rx="8"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="2"
            />

            <text
              x="320"
              y="66"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="13"
              fontWeight="700"
            >
              2. Algorytm PL
            </text>

            <text
              x="320"
              y="86"
              textAnchor="middle"
              fill="#475569"
              fontSize="11"
            >
              Kalendarz i normy
            </text>

            <line
              x1="410"
              y1="70"
              x2="442"
              y2="70"
              stroke="#dc143c"
              strokeWidth="2.5"
            />

            <rect
              x="448"
              y="34"
              width="165"
              height="72"
              rx="8"
              fill="#dc143c"
            />

            <text
              x="530"
              y="66"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="13"
              fontWeight="700"
            >
              3. Gotowy wynik
            </text>

            <text
              x="530"
              y="86"
              textAnchor="middle"
              fill="#ffe4e6"
              fontSize="11"
            >
              Kopiuj lub eksportuj
            </text>
          </svg>
        </figure>

        <h2 className="kalkulator-godzin-pracy-25">
          Jak działa nasz godziny pracy kalkulator w rozliczeniach
          dziennych i tygodniowych?
        </h2>

        <p className="kalkulator-godzin-pracy-23">
          Główny arkusz ewidencji pozwala na wprowadzenie godzin
          rozpoczęcia i zakończenia pracy dla kolejnych dni roboczych
          wraz z określeniem długości niepłatnej przerwy w minutach.
          Nasz <strong>godziny pracy kalkulator</strong> automatycznie
          wylicza czysty czas pracy netto, wyodrębniając standardowe
          godziny normatywne, nadgodziny płatne pięćdziesiąt procent,
          nadgodziny stuprocentowe oraz godziny przepracowane w porze
          nocnej.
        </p>

        <p className="kalkulator-godzin-pracy-23">
          Dzięki opcjonalnemu polu stawki godzinowej system na
          bieżąco przelicza przepracowany czas na szacowane
          wynagrodzenie brutto, uwzględniając obowiązujące w Polsce
          dodatki za pracę ponadwymiarową i nocną.
        </p>

        <h2 className="kalkulator-godzin-pracy-25">
          Miesięczny kalkulator czasu pracy gofin i tabela wymiaru
          czasu pracy
        </h2>

        <p className="kalkulator-godzin-pracy-23">
          Specjalna sekcja narzędzia funkcjonuje analogicznie jak
          ceniony w branży kadrowej{" "}
          <strong>kalkulator czasu pracy gofin</strong>, prezentując
          szczegółowe zestawienie normy godzinowej na wybrany miesiąc
          i rok. Zgodnie z artykułem sto trzydziestym Kodeksu pracy
          system oblicza wymiar czasu pracy, mnożąc pełne tygodnie
          przez czterdzieści godzin, dodając dni wystające i
          odejmując po osiem godzin za każde święto w innym dniu niż
          niedziela.
        </p>

        <p className="kalkulator-godzin-pracy-23">
          W wygenerowanej tabeli użytkownik widzi nie tylko łączną
          liczbę godzin i dni do przepracowania, ale także dokładny
          wykaz wszystkich świąt ustawowych wpływających na
          obniżenie normy w danym miesiącu.
        </p>

        <h2 className="kalkulator-godzin-pracy-25">
          Dokładny kalkulator godzin i minut pracy oraz eksport
          ewidencji
        </h2>

        <p className="kalkulator-godzin-pracy-23">
          Każdy wpis w tabeli ewidencji jest sumowany przez precyzyjny{" "}
          <strong>kalkulator godzin i minut pracy</strong>, który
          prezentuje wynik zarówno w klasycznym zapisie zegarowym,
          jak i w formacie dziesiętnym wymaganym przez systemy
          płacowe.
        </p>

        <p className="kalkulator-godzin-pracy-23">
          Gotową kartę czasu pracy można jednym kliknięciem pobrać
          w formacie pliku CSV do otwarcia w programie Excel lub
          wydrukować w czystym formacie dokumentu PDF.
        </p>

        <h2 className="kalkulator-godzin-pracy-25">
          Dlaczego warto korzystać z kalkulatora wymiaru czasu pracy
          online?
        </h2>

        <p className="kalkulator-godzin-pracy-23">
          Ręczne wyliczanie norm godzinowych w miesiącach z wieloma
          świętami, takich jak maj, listopad czy grudzień, bywa
          źródłem kosztownych pomyłek. Nasz{" "}
          <strong>kalkulator wymiaru czasu pracy</strong> automatyzuje
          ten proces w stu procentach, gwarantując pełną zgodność z
          polskim prawem pracy.
        </p>

        <p className="kalkulator-godzin-pracy-23">
          Aplikacja działa błyskawicznie w przeglądarce bez
          konieczności rejestracji, zapewniając pełną poufność
          wpisywanych stawek i danych o czasie pracy.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Te kalkulatory i narzędzia online mogą być również pomocne:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/pl/kalkulator-daty">Kalkulator daty i licznik dni od daty</a>
              <a href="/pl/kalkulator-czasu">Kalkulator czasu i godzin</a>
              <a href="/pl/dokladna-godzina-z-sekundami">Dokładna godzina z sekundami i licznik czasu online</a>
            `),
          }}
        />
      </div>

      {/* Accessible Accordion FAQ Section */}
      <section
        className="kalkulator-godzin-pracy-26"
        aria-labelledby="kalkulator-godzin-pracy-faq-heading"
      >
        <h2
          id="kalkulator-godzin-pracy-faq-heading"
          className="kalkulator-godzin-pracy-27"
        >
          Najczęściej zadawane pytania (FAQ)
        </h2>

        {plKalkulatorGodzinPracyFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;

          return (
            <div
              key={idx}
              className="kalkulator-godzin-pracy-28"
            >
              <h3 className="kalkulator-godzin-pracy-29">
                <button
                  type="button"
                  className="kalkulator-godzin-pracy-30"
                  aria-expanded={isOpen}
                  aria-controls={`kalkulator-godzin-pracy-faq-panel-${idx}`}
                  onClick={() =>
                    setOpenFaq(isOpen ? null : idx)
                  }
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>

              {isOpen && (
                <div
                  id={`kalkulator-godzin-pracy-faq-panel-${idx}`}
                  className="kalkulator-godzin-pracy-31"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
