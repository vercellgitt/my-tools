"use client";

import React, { useState, useMemo, useEffect } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plKalkulatorDatyFaqs } from "./faq";
import "./style.css";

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

function isPolishHoliday(date: Date): boolean {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();

  const fixed = [
    "1-1", "1-6", "5-1", "5-3", "8-15", "11-1", "11-11", "12-25", "12-26"
  ];
  if (fixed.includes(`${m}-${d}`)) return true;

  const easter = getEasterSunday(y);
  const easterMs = easter.getTime();
  const dayMs = 86400000;
  const checkMs = new Date(y, date.getMonth(), d).getTime();

  const easterMonday = easterMs + dayMs;
  const pentecost = easterMs + 49 * dayMs;
  const corpusChristi = easterMs + 60 * dayMs;

  return (
    checkMs === easterMs ||
    checkMs === easterMonday ||
    checkMs === pentecost ||
    checkMs === corpusChristi
  );
}

const DAYS_PL = [
  "Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"
];

export default function KalkulatorDatyTool() {
  const todayStr = useMemo(() => new Date().toISOString().split("T")[0], []);
  const nextMonthStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split("T")[0];
  }, []);

  const [mode, setMode] = useState<"diff" | "addsub" | "countdown">("diff");
  const [startDate, setStartDate] = useState<string>(todayStr);
  const [endDate, setEndDate] = useState<string>(nextMonthStr);
  const [includeStart, setIncludeStart] = useState<boolean>(false);
  const [excludeHolidays, setExcludeHolidays] = useState<boolean>(true);

  const [operation, setOperation] = useState<"add" | "sub">("add");
  const [years, setYears] = useState<number>(0);
  const [months, setMonths] = useState<number>(0);
  const [weeks, setWeeks] = useState<number>(0);
  const [days, setDays] = useState<number>(14);

  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const [copiedMsg, setCopiedMsg] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (mode !== "countdown") return;
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [mode]);

  const diffResult = useMemo(() => {
    const s = new Date(startDate + "T00:00:00");
    const e = new Date(endDate + "T00:00:00");
    if (isNaN(s.getTime()) || isNaN(e.getTime())) return null;

    const forward = e >= s;
    const d1 = forward ? s : e;
    const d2 = forward ? e : s;

    let totalDays = Math.round((d2.getTime() - d1.getTime()) / 86400000);
    if (includeStart) totalDays += 1;

    let workingDays = 0;
    let weekendDays = 0;
    let holidayCount = 0;

    const iter = new Date(d1);
    const endIter = new Date(d2);
    if (!includeStart) {
      iter.setDate(iter.getDate() + 1);
    }

    while (iter <= endIter) {
      const dow = iter.getDay();
      const isWeekend = dow === 0 || dow === 6;
      const isHol = isPolishHoliday(iter);
      if (isWeekend) {
        weekendDays++;
      } else if (excludeHolidays && isHol) {
        holidayCount++;
      } else {
        workingDays++;
      }
      iter.setDate(iter.getDate() + 1);
    }

    let y = d2.getFullYear() - d1.getFullYear();
    let m = d2.getMonth() - d1.getMonth();
    let d = d2.getDate() - d1.getDate() + (includeStart ? 1 : 0);
    if (d < 0) {
      m -= 1;
      const prevMonthDays = new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
      d += prevMonthDays;
    }
    if (m < 0) {
      y -= 1;
      m += 12;
    }

    return {
      totalDays,
      workingDays,
      weekendDays,
      holidayCount,
      breakdown: `${y} lat, ${m} mies., ${d} dni`,
      targetDayName: DAYS_PL[e.getDay()]
    };
  }, [startDate, endDate, includeStart, excludeHolidays]);

  const addSubResult = useMemo(() => {
    const base = new Date(startDate + "T00:00:00");
    if (isNaN(base.getTime())) return null;
    const sign = operation === "add" ? 1 : -1;
    const res = new Date(base);
    res.setFullYear(res.getFullYear() + sign * (Number(years) || 0));
    res.setMonth(res.getMonth() + sign * (Number(months) || 0));
    res.setDate(res.getDate() + sign * ((Number(weeks) || 0) * 7 + (Number(days) || 0)));

    return {
      formatted: res.toLocaleDateString("pl-PL", {
        year: "numeric",
        month: "long",
        day: "numeric"
      }),
      iso: res.toISOString().split("T")[0],
      dayOfWeek: DAYS_PL[res.getDay()],
      isHoliday: isPolishHoliday(res)
    };
  }, [startDate, operation, years, months, weeks, days]);

  const countdownResult = useMemo(() => {
    const target = new Date(endDate + "T00:00:00").getTime();
    const diff = target - nowTick;
    const abs = Math.abs(diff);
    const d = Math.floor(abs / 86400000);
    const h = Math.floor((abs % 86400000) / 3600000);
    const m = Math.floor((abs % 3600000) / 60000);
    const s = Math.floor((abs % 60000) / 1000);
    return { isPast: diff < 0, d, h, m, s };
  }, [endDate, nowTick]);

  const handleCopyShare = () => {
    const summary =
      mode === "diff" && diffResult
        ? `Kalkulator daty (${startDate} – ${endDate}): Łącznie ${diffResult.totalDays} dni, Dni robocze: ${diffResult.workingDays}.`
        : mode === "addsub" && addSubResult
        ? `Wyliczona data: ${addSubResult.formatted} (${addSubResult.dayOfWeek}).`
        : `Odliczanie do ${endDate}: ${countdownResult.d} dni, ${countdownResult.h} godz., ${countdownResult.m} min.`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(summary);
      setCopiedMsg("Skopiowano wynik do schowka!");
      setTimeout(() => setCopiedMsg(""), 2500);
    }
  };

  return (
    <div className="kalkulator-daty-1">
      <h1 className="kalkulator-daty-2">Kalkulator daty online – licznik dni od daty i odliczanie</h1>

      <section className="kalkulator-daty-3" aria-label="Kalkulator daty">
        <div className="kalkulator-daty-4" role="group" aria-label="Tryb kalkulatora dat">
          <button
            type="button"
            className="kalkulator-daty-5"
            aria-pressed={mode === "diff"}
            onClick={() => setMode("diff")}
          >
            Różnica między datami (Od – Do)
          </button>
          <button
            type="button"
            className="kalkulator-daty-5"
            aria-pressed={mode === "addsub"}
            onClick={() => setMode("addsub")}
          >
            Dodaj / Odejmij dni (Wstecz)
          </button>
          <button
            type="button"
            className="kalkulator-daty-5"
            aria-pressed={mode === "countdown"}
            onClick={() => setMode("countdown")}
          >
            Odliczanie na żywo do daty
          </button>
        </div>

        {mode === "diff" && (
          <>
            <div className="kalkulator-daty-6">
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-start" className="kalkulator-daty-8">Data początkowa</label>
                <input
                  id="kalkulator-daty-start"
                  type="date"
                  className="kalkulator-daty-9"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-end" className="kalkulator-daty-8">Data końcowa</label>
                <input
                  id="kalkulator-daty-end"
                  type="date"
                  className="kalkulator-daty-9"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <div className="kalkulator-daty-10">
              <label className="kalkulator-daty-11">
                <input
                  type="checkbox"
                  className="kalkulator-daty-12"
                  checked={includeStart}
                  onChange={(e) => setIncludeStart(e.target.checked)}
                />
                Uwzględnij datę początkową (+1 dzień)
              </label>
              <label className="kalkulator-daty-11">
                <input
                  type="checkbox"
                  className="kalkulator-daty-12"
                  checked={excludeHolidays}
                  onChange={(e) => setExcludeHolidays(e.target.checked)}
                />
                Odejmij polskie święta ustawowe w dni robocze
              </label>
            </div>
          </>
        )}

        {mode === "addsub" && (
          <>
            <div className="kalkulator-daty-6">
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-base" className="kalkulator-daty-8">Data wyjściowa</label>
                <input
                  id="kalkulator-daty-base"
                  type="date"
                  className="kalkulator-daty-9"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-op" className="kalkulator-daty-8">Operacja</label>
                <select
                  id="kalkulator-daty-op"
                  className="kalkulator-daty-9"
                  value={operation}
                  onChange={(e) => setOperation(e.target.value as "add" | "sub")}
                >
                  <option value="add">Dodaj (+ do przodu)</option>
                  <option value="sub">Odejmij (- wstecz)</option>
                </select>
              </div>
            </div>

            <div className="kalkulator-daty-6">
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-y" className="kalkulator-daty-8">Lata</label>
                <input id="kalkulator-daty-y" type="number" min="0" className="kalkulator-daty-9" value={years} onChange={(e) => setYears(Number(e.target.value))} />
              </div>
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-m" className="kalkulator-daty-8">Miesiące</label>
                <input id="kalkulator-daty-m" type="number" min="0" className="kalkulator-daty-9" value={months} onChange={(e) => setMonths(Number(e.target.value))} />
              </div>
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-w" className="kalkulator-daty-8">Tygodnie</label>
                <input id="kalkulator-daty-w" type="number" min="0" className="kalkulator-daty-9" value={weeks} onChange={(e) => setWeeks(Number(e.target.value))} />
              </div>
              <div className="kalkulator-daty-7">
                <label htmlFor="kalkulator-daty-d" className="kalkulator-daty-8">Dni</label>
                <input id="kalkulator-daty-d" type="number" min="0" className="kalkulator-daty-9" value={days} onChange={(e) => setDays(Number(e.target.value))} />
              </div>
            </div>
          </>
        )}

        {mode === "countdown" && (
          <div className="kalkulator-daty-6">
            <div className="kalkulator-daty-7">
              <label htmlFor="kalkulator-daty-target" className="kalkulator-daty-8">Data docelowa odliczania</label>
              <input
                id="kalkulator-daty-target"
                type="date"
                className="kalkulator-daty-9"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="kalkulator-daty-13">
          <button type="button" className="kalkulator-daty-14" onClick={handleCopyShare}>
            Kopiuj i udostępnij wynik
          </button>
          <button
            type="button"
            className="kalkulator-daty-15"
            onClick={() => {
              setStartDate(todayStr);
              setEndDate(nextMonthStr);
              setYears(0);
              setMonths(0);
              setWeeks(0);
              setDays(14);
            }}
          >
            Resetuj
          </button>
          {copiedMsg && <span role="status" className="kalkulator-daty-8">{copiedMsg}</span>}
        </div>

        <div className="kalkulator-daty-16" aria-live="polite">
          {mode === "diff" && diffResult && (
            <div className="kalkulator-daty-17">
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Łączna liczba dni</span>
                <span className="kalkulator-daty-21">{diffResult.totalDays} dni</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Dni robocze (PL)</span>
                <span className="kalkulator-daty-20">{diffResult.workingDays} dni</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Weekendy i święta</span>
                <span className="kalkulator-daty-20">{diffResult.weekendDays} wknd / {diffResult.holidayCount} św.</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Dokładny rozkład</span>
                <span className="kalkulator-daty-20">{diffResult.breakdown}</span>
              </div>
            </div>
          )}

          {mode === "addsub" && addSubResult && (
            <div className="kalkulator-daty-17">
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Wyliczona data</span>
                <span className="kalkulator-daty-21">{addSubResult.formatted}</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Dzień tygodnia</span>
                <span className="kalkulator-daty-20">{addSubResult.dayOfWeek}</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Status dnia (PL)</span>
                <span className="kalkulator-daty-20">{addSubResult.isHoliday ? "Święto ustawowe" : "Dzień zwykły"}</span>
              </div>
            </div>
          )}

          {mode === "countdown" && (
            <div className="kalkulator-daty-17">
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">{countdownResult.isPast ? "Minęło dni" : "Pozostało dni"}</span>
                <span className="kalkulator-daty-21">{countdownResult.d} dni</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Godziny</span>
                <span className="kalkulator-daty-20">{countdownResult.h} godz.</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Minuty</span>
                <span className="kalkulator-daty-20">{countdownResult.m} min.</span>
              </div>
              <div className="kalkulator-daty-18">
                <span className="kalkulator-daty-19">Sekundy</span>
                <span className="kalkulator-daty-20">{countdownResult.s} sek.</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Educational Article Content Below Tool */}
      <article className="kalkulator-daty-22">
        <p className="kalkulator-daty-23">Nasz internetowy <strong>kalkulator daty</strong> to szybkie i niezawodne narzędzie stworzone do precyzyjnych obliczeń kalendarzowych. Niezależnie od tego, czy potrzebujesz sprawdzić różnicę między dwoma terminami jako <strong>kalkulator dat od do</strong>, czy interesuje Cię prosty <strong>licznik dni od daty</strong>, aplikacja dostarcza wynik w ułamku sekundy. Profesjonalne <strong>obliczanie dat</strong> w przeglądarce eliminuje ryzyko błędów wynikających z ręcznego liczenia dni w miesiącach o różnej długości oraz w latach przestępnych.</p>
        <p className="kalkulator-daty-23">W codziennej pracy biurowej oraz w życiu prywatnym często pojawia się potrzeba, aby szybko odpowiedzieć na pytanie: <strong>oblicz ile dni od daty</strong> minęło lub ile pozostało do ważnego wydarzenia. Funkcja <strong>oblicz dni od daty</strong> pozwala jednym kliknięciem uzyskać pełne zestawienie obejmujące zarówno dni kalendarzowe, jak i dni robocze w Polsce. Dzięki temu precyzyjne <strong>obliczanie daty</strong> staje się intuicyjne dla każdego użytkownika bez względu na stopień zaawansowania.</p>
        <p className="kalkulator-daty-23">Narzędzie zostało zoptymalizowane pod kątem maksymalnej wydajności, przejrzystości oraz pełnej dostępności. Zaawansowane <strong>obliczanie daty od do</strong> wspiera planowanie urlopów, terminów płatności oraz harmonogramów projektowych, oferując jednocześnie wbudowany podgląd polskich świąt państwowych i funkcję udostępniania licznika.</p>

        <figure className="kalkulator-daty-24">
          <svg
            width="100%"
            height="140"
            viewBox="0 0 640 140"
            role="img"
            aria-label="Schemat działania kalkulatora daty i obliczania dni roboczych w Polsce"
          >
            <rect x="8" y="10" width="624" height="120" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="28" y="34" width="165" height="72" rx="8" fill="#fff1f2" stroke="#dc143c" strokeWidth="2" />
            <text x="110" y="66" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">1. Dane wejściowe</text>
            <text x="110" y="86" textAnchor="middle" fill="#475569" fontSize="11">Szybki formularz PL</text>
            <line x1="200" y1="70" x2="232" y2="70" stroke="#dc143c" strokeWidth="2.5" />
            <rect x="238" y="34" width="165" height="72" rx="8" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <text x="320" y="66" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="700">2. Algorytm PL</text>
            <text x="320" y="86" textAnchor="middle" fill="#475569" fontSize="11">Kalendarz i normy</text>
            <line x1="410" y1="70" x2="442" y2="70" stroke="#dc143c" strokeWidth="2.5" />
            <rect x="448" y="34" width="165" height="72" rx="8" fill="#dc143c" />
            <text x="530" y="66" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">3. Gotowy wynik</text>
            <text x="530" y="86" textAnchor="middle" fill="#ffe4e6" fontSize="11">Kopiuj lub eksportuj</text>
          </svg>
        </figure>

        <h2 className="kalkulator-daty-25">Jak działa obliczanie dat i licznik dni od daty krok po kroku?</h2>
          <p className="kalkulator-daty-23">Korzystanie z narzędzia rozpoczyna się od wyboru trybu pracy w górnym panelu sterowania. W pierwszym trybie możesz wykonać dokładne <strong>obliczenie dni od daty</strong> początkowej do daty końcowej, zaznaczając opcjonalnie pole uwzględniające dzień startowy w końcowym bilansie. Algorytm natychmiast analizuje wybrany przedział w kalendarzu gregoriańskim i prezentuje łączną liczbę dób, pełnych tygodni oraz rozbicie na lata, miesiące i dni.</p>
          <p className="kalkulator-daty-23">Drugi tryb umożliwia szybkie <strong>wyliczenie daty</strong> poprzez dodanie lub odjęcie określonej liczby lat, miesięcy, tygodni i dni od wybranego punktu w czasie. Jeżeli potrzebujesz cofnąć się w kalendarzu, funkcja działa jak precyzyjny <strong>kalkulator daty wstecz</strong>, wskazując nie tylko dokładny dzień miesiąca, ale również nazwę dnia tygodnia.</p>
        <h2 className="kalkulator-daty-25">Odliczanie dni do daty oraz automatyczne wykluczanie polskich świąt</h2>
          <p className="kalkulator-daty-23">Wbudowane <strong>odliczanie dni do daty</strong> pozwala śledzić na żywo czas pozostały do wakacji, ślubu, premiery produktu lub ważnego egzaminu. Zegar odliczający aktualizuje się co sekundę, a wygenerowany link z zapisaną datą docelową można jednym kliknięciem skopiować i przesłać znajomym lub współpracownikom.</p>
          <p className="kalkulator-daty-23">Wyróżnikiem naszego narzędzia na tle standardowych rozwiązań, jakie oferują zwykłe <strong>kalkulatory dat</strong>, jest pełna integracja z polskim kalendarzem dni ustawowo wolnych od pracy. Po zaznaczeniu odpowiedniej opcji system automatycznie rozpoznaje święta stałe oraz ruchome, takie jak Wielkanoc czy Boże Ciało, prezentując czystą liczbę dni roboczych.</p>
        <h2 className="kalkulator-daty-25">Praktyczne zastosowania: liczenie dni od daty w biznesie i urzędach</h2>
          <p className="kalkulator-daty-23">Precyzyjne <strong>liczenie dni od daty</strong> jest kluczowe przy ustalaniu terminów wymagalności faktur, okresów gwarancyjnych, terminów składania odwołań administracyjnych oraz okresów wypowiedzenia umów. Dzięki przejrzystemu podziałowi na dni kalendarzowe i weekendy unikniesz kosztownych pomyłek w dokumentacji prawnej i księgowej.</p>
          <p className="kalkulator-daty-23">Każdy <strong>licznik daty</strong> dostępny w naszym serwisie działa w stu procentach lokalnie po stronie przeglądarki. Oznacza to natychmiastową reakcję na zmianę parametrów oraz pełną ochronę prywatności, ponieważ wprowadzane terminy nie są nigdzie zapisywane.</p>
        <h2 className="kalkulator-daty-25">Dlaczego warto wybrać nasz internetowy kalkulator daty?</h2>
          <p className="kalkulator-daty-23">Narzędzie zostało zaprojektowane zgodnie z najwyższymi standardami użyteczności oraz dostępności cyfrowej. Wysoki kontrast typografii, wyraźne etykiety pól formularza oraz pełna obsługa klawiatury sprawiają, że <strong>kalkulator daty</strong> jest wygodny w obsłudze zarówno na komputerach stacjonarnych, jak i na smartfonach.</p>
          <p className="kalkulator-daty-23">Brak zbędnych skryptów śledzących gwarantuje błyskawiczne ładowanie strony poniżej jednej sekundy, co pozwala skupić się wyłącznie na szybkim i bezbłędnym wykonaniu potrzebnych obliczeń kalendarzowych.</p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Te kalkulatory i narzędzia online mogą być również pomocne:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/pl/kalkulator-czasu">Kalkulator czasu i godzin</a>
        <a href="/pl/kalkulator-godzin-pracy">Kalkulator godzin pracy i wymiaru czasu pracy</a>
        <a href="/pl/dokladna-godzina-z-sekundami">Dokładna godzina z sekundami i licznik czasu online</a>
      `)
          }}
        />
      </div>

      {/* Accessible Accordion FAQ Section */}
      <section className="kalkulator-daty-26" aria-labelledby="kalkulator-daty-faq-heading">
        <h2 id="kalkulator-daty-faq-heading" className="kalkulator-daty-27">Najczęściej zadawane pytania (FAQ)</h2>
        {plKalkulatorDatyFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="kalkulator-daty-28">
              <h3 className="kalkulator-daty-29">
                <button
                  type="button"
                  className="kalkulator-daty-30"
                  aria-expanded={isOpen}
                  aria-controls={`kalkulator-daty-faq-panel-${idx}`}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={`kalkulator-daty-faq-panel-${idx}`} className="kalkulator-daty-31">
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
