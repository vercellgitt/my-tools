"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plKalkulatorCzasuFaqs } from "./faq";
import "./style.css";

interface TimeRow {
  id: number;
  sign: 1 | -1;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function KalkulatorCzasuTool() {
  const [mode, setMode] = useState<"multi" | "between" | "convert">("multi");
  const [rows, setRows] = useState<TimeRow[]>([
    { id: 1, sign: 1, days: 0, hours: 2, minutes: 45, seconds: 0 },
    { id: 2, sign: 1, days: 0, hours: 1, minutes: 35, seconds: 30 }
  ]);

  const [startTime, setStartTime] = useState<string>("08:15:00");
  const [endTime, setEndTime] = useState<string>("16:45:00");

  const [convUnit, setConvUnit] = useState<"minutes" | "hours" | "seconds">("minutes");
  const [convValue, setConvValue] = useState<number>(150);

  const [copied, setCopied] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const updateRow = (id: number, field: keyof TimeRow, val: number) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: val } : r))
    );
  };

  const addRow = () => {
    setRows((prev) => [
      ...prev,
      { id: Date.now(), sign: 1, days: 0, hours: 0, minutes: 0, seconds: 0 }
    ]);
  };

  const removeRow = (id: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const totalSeconds = useMemo(() => {
    if (mode === "multi") {
      return rows.reduce((acc, r) => {
        const rowSec =
          (Number(r.days) || 0) * 86400 +
          (Number(r.hours) || 0) * 3600 +
          (Number(r.minutes) || 0) * 60 +
          (Number(r.seconds) || 0);
        return acc + r.sign * rowSec;
      }, 0);
    }
    if (mode === "between") {
      const parseT = (str: string) => {
        const parts = str.split(":").map(Number);
        return (parts[0] || 0) * 3600 + (parts[1] || 0) * 60 + (parts[2] || 0);
      };
      const s = parseT(startTime);
      const e = parseT(endTime);
      return e >= s ? e - s : 86400 - s + e;
    }
    const v = Number(convValue) || 0;
    if (convUnit === "minutes") return Math.round(v * 60);
    if (convUnit === "hours") return Math.round(v * 3600);
    return Math.round(v);
  }, [mode, rows, startTime, endTime, convUnit, convValue]);

  const formatted = useMemo(() => {
    const isNeg = totalSeconds < 0;
    const abs = Math.abs(totalSeconds);
    const d = Math.floor(abs / 86400);
    const hTotal = Math.floor(abs / 3600);
    const hRem = Math.floor((abs % 86400) / 3600);
    const m = Math.floor((abs % 3600) / 60);
    const s = abs % 60;
    const pad = (n: number) => String(n).padStart(2, "0");

    const prefix = isNeg ? "-" : "";
    return {
      hhmmss: `${prefix}${pad(hTotal)}:${pad(m)}:${pad(s)}`,
      daysBreakdown: `${prefix}${d} d ${hRem} godz. ${m} min. ${s} sek.`,
      decimalHours: `${prefix}${(abs / 3600).toFixed(2)} godz.`,
      totalMinutes: `${prefix}${(abs / 60).toFixed(1)} min.`,
      totalSecondsStr: `${prefix}${abs} sek.`,
      percentOfDay: `${((abs / 86400) * 100).toFixed(1)}% doby`
    };
  }, [totalSeconds]);

  const handleCopy = () => {
    const txt = `Wynik czasu: ${formatted.hhmmss} (${formatted.decimalHours})`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(txt);
      setCopied("Skopiowano wynik!");
      setTimeout(() => setCopied(""), 2200);
    }
  };

  return (
    <div className="kalkulator-czasu-1">
      <h1 className="kalkulator-czasu-2">Kalkulator czasu i godzin – przelicznik minut na godziny</h1>

      <section className="kalkulator-czasu-3" aria-label="Kalkulator czasu i godzin">
        <div className="kalkulator-czasu-4" role="group" aria-label="Tryb obliczeń czasu">
          <button
            type="button"
            className="kalkulator-czasu-5"
            aria-pressed={mode === "multi"}
            onClick={() => setMode("multi")}
          >
            Dodaj / Odejmij wiele czasów
          </button>
          <button
            type="button"
            className="kalkulator-czasu-5"
            aria-pressed={mode === "between"}
            onClick={() => setMode("between")}
          >
            Czas między godzinami
          </button>
          <button
            type="button"
            className="kalkulator-czasu-5"
            aria-pressed={mode === "convert"}
            onClick={() => setMode("convert")}
          >
            Przelicznik minut na godziny
          </button>
        </div>

        {mode === "multi" && (
          <div>
            {rows.map((row, idx) => (
              <div key={row.id} className="kalkulator-czasu-6">
                <div className="kalkulator-czasu-7">
                  <label htmlFor={`kalkulator-czasu-sign-${row.id}`} className="kalkulator-czasu-8">Wiersz #{idx + 1}</label>
                  <select
                    id={`kalkulator-czasu-sign-${row.id}`}
                    className="kalkulator-czasu-9"
                    value={row.sign}
                    onChange={(e) => updateRow(row.id, "sign", Number(e.target.value) as 1 | -1)}
                  >
                    <option value={1}>+ Dodaj</option>
                    <option value={-1}>- Odejmij</option>
                  </select>
                </div>
                <div className="kalkulator-czasu-7">
                  <label htmlFor={`kalkulator-czasu-d-${row.id}`} className="kalkulator-czasu-8">Dni</label>
                  <input
                    id={`kalkulator-czasu-d-${row.id}`}
                    type="number"
                    min="0"
                    className="kalkulator-czasu-9"
                    value={row.days}
                    onChange={(e) => updateRow(row.id, "days", Number(e.target.value))}
                  />
                </div>
                <div className="kalkulator-czasu-7">
                  <label htmlFor={`kalkulator-czasu-h-${row.id}`} className="kalkulator-czasu-8">Godziny</label>
                  <input
                    id={`kalkulator-czasu-h-${row.id}`}
                    type="number"
                    min="0"
                    className="kalkulator-czasu-9"
                    value={row.hours}
                    onChange={(e) => updateRow(row.id, "hours", Number(e.target.value))}
                  />
                </div>
                <div className="kalkulator-czasu-7">
                  <label htmlFor={`kalkulator-czasu-m-${row.id}`} className="kalkulator-czasu-8">Minuty</label>
                  <input
                    id={`kalkulator-czasu-m-${row.id}`}
                    type="number"
                    min="0"
                    className="kalkulator-czasu-9"
                    value={row.minutes}
                    onChange={(e) => updateRow(row.id, "minutes", Number(e.target.value))}
                  />
                </div>
                <div className="kalkulator-czasu-7">
                  <label htmlFor={`kalkulator-czasu-s-${row.id}`} className="kalkulator-czasu-8">Sekundy</label>
                  <input
                    id={`kalkulator-czasu-s-${row.id}`}
                    type="number"
                    min="0"
                    className="kalkulator-czasu-9"
                    value={row.seconds}
                    onChange={(e) => updateRow(row.id, "seconds", Number(e.target.value))}
                  />
                </div>
                {rows.length > 1 && (
                  <div className="kalkulator-czasu-7">
                    <span className="kalkulator-czasu-8">Akcja</span>
                    <button
                      type="button"
                      className="kalkulator-czasu-15"
                      onClick={() => removeRow(row.id)}
                      aria-label={`Usuń wiersz ${idx + 1}`}
                    >
                      Usuń
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div className="kalkulator-czasu-13">
              <button type="button" className="kalkulator-czasu-14" onClick={addRow}>
                + Dodaj kolejny czas
              </button>
            </div>
          </div>
        )}

        {mode === "between" && (
          <div className="kalkulator-czasu-6">
            <div className="kalkulator-czasu-7">
              <label htmlFor="kalkulator-czasu-tstart" className="kalkulator-czasu-8">Godzina początkowa (HH:MM:SS)</label>
              <input
                id="kalkulator-czasu-tstart"
                type="time"
                step="1"
                className="kalkulator-czasu-9"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>
            <div className="kalkulator-czasu-7">
              <label htmlFor="kalkulator-czasu-tend" className="kalkulator-czasu-8">Godzina końcowa (HH:MM:SS)</label>
              <input
                id="kalkulator-czasu-tend"
                type="time"
                step="1"
                className="kalkulator-czasu-9"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>
        )}

        {mode === "convert" && (
          <div className="kalkulator-czasu-6">
            <div className="kalkulator-czasu-7">
              <label htmlFor="kalkulator-czasu-cunit" className="kalkulator-czasu-8">Jednostka wejściowa</label>
              <select
                id="kalkulator-czasu-cunit"
                className="kalkulator-czasu-9"
                value={convUnit}
                onChange={(e) => setConvUnit(e.target.value as "minutes" | "hours" | "seconds")}
              >
                <option value="minutes">Minuty na godziny</option>
                <option value="hours">Godziny dziesiętne na HH:MM:SS</option>
                <option value="seconds">Sekundy na godziny i minuty</option>
              </select>
            </div>
            <div className="kalkulator-czasu-7">
              <label htmlFor="kalkulator-czasu-cval" className="kalkulator-czasu-8">Wartość do przeliczenia</label>
              <input
                id="kalkulator-czasu-cval"
                type="number"
                step="any"
                className="kalkulator-czasu-9"
                value={convValue}
                onChange={(e) => setConvValue(Number(e.target.value))}
              />
            </div>
          </div>
        )}

        <div className="kalkulator-czasu-13">
          <button type="button" className="kalkulator-czasu-15" onClick={handleCopy}>
            Kopiuj wynik
          </button>
          {copied && <span role="status" className="kalkulator-czasu-8">{copied}</span>}
        </div>

        <div className="kalkulator-czasu-16" aria-live="polite">
          <div className="kalkulator-czasu-17">
            <div className="kalkulator-czasu-18">
              <span className="kalkulator-czasu-19">Łączny czas (HH:MM:SS)</span>
              <span className="kalkulator-czasu-21">{formatted.hhmmss}</span>
            </div>
            <div className="kalkulator-czasu-18">
              <span className="kalkulator-czasu-19">Godziny dziesiętne</span>
              <span className="kalkulator-czasu-20">{formatted.decimalHours}</span>
            </div>
            <div className="kalkulator-czasu-18">
              <span className="kalkulator-czasu-19">Dni i godziny</span>
              <span className="kalkulator-czasu-20">{formatted.daysBreakdown}</span>
            </div>
            <div className="kalkulator-czasu-18">
              <span className="kalkulator-czasu-19">Suma minut / Udział doby</span>
              <span className="kalkulator-czasu-20">{formatted.totalMinutes} ({formatted.percentOfDay})</span>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Article Content Below Tool */}
      <article className="kalkulator-czasu-22">
        <p className="kalkulator-czasu-23">Nowoczesny <strong>kalkulator czasu</strong> to wszechstronne narzędzie przeznaczone do błyskawicznego dodawania, odejmowania oraz przeliczania jednostek czasowych. Niezależnie od tego, czy interesuje Cię klasyczny <strong>kalkulator godzin</strong> do podsumowania zadań, czy rozbudowany <strong>kalkulator godzin i minut</strong> do sumowania wielu przedziałów naraz, aplikacja wykonuje wszystkie operacje w systemie sześćdziesiątkowym bez pomyłek.</p>
        <p className="kalkulator-czasu-23">Zwykłe kalkulatory biurowe operują w układzie dziesiętnym, co często prowadzi do błędów przy sumowaniu czasu. Nasz <strong>licznik godziny</strong> automatycznie przelicza każde sześćdziesiąt sekund na minutę oraz każde sześćdziesiąt minut na pełną godzinę, prezentując jednocześnie wygodny zapis dziesiętny wykorzystywany w rozliczeniach.</p>
        <p className="kalkulator-czasu-23">Dzięki przejrzystym zakładkom narzędzie łączy w sobie trzy praktyczne moduły: sumowanie wielu wierszy czasowych, obliczanie różnicy między dwiema godzinami oraz błyskawiczny konwerter jednostek dla osób wpisujących w wyszukiwarkę hasło <strong>kalkulator minut na godziny</strong>.</p>

        <figure className="kalkulator-czasu-24">
          <svg
            width="100%"
            height="140"
            viewBox="0 0 640 140"
            role="img"
            aria-label="Schemat przeliczania godzin, minut i sekund w kalkulatorze czasu"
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

        <h2 className="kalkulator-czasu-25">Dodawanie i odejmowanie wielu odcinków w kalkulatorze godzin i minut</h2>
          <p className="kalkulator-czasu-23">W pierwszym trybie pracy <strong>obliczanie godzin</strong> odbywa się za pomocą dynamicznej listy wierszy, do której możesz dodawać kolejne pozycje jednym kliknięciem. Każdy wiersz pozwala określić znak operacji (dodawanie lub odejmowanie) oraz wpisać dowolną wartość w polach dni, godzin, minut i sekund.</p>
          <p className="kalkulator-czasu-23">Takie rozwiązanie sprawia, że <strong>kalkulator dni i godzin</strong> doskonale radzi sobie z długimi zestawieniami obejmującymi dziesiątki wpisów, automatycznie sumując je do przejrzystego wyniku końcowego.</p>
        <h2 className="kalkulator-czasu-25">Precyzyjny licznik godziny pomiędzy czasem rozpoczęcia a zakończenia</h2>
          <p className="kalkulator-czasu-23">Drugi moduł narzędzia działa jako dokładny <strong>licznik godziny</strong> między dwoma punktami na tarczy zegara. Po wprowadzeniu godziny początkowej oraz godziny końcowej wraz z sekundami system natychmiast wylicza dokładny czas trwania danego zdarzenia.</p>
          <p className="kalkulator-czasu-23">Algorytm bezbłędnie obsługuje także sytuacje, w których czas zakończenia przypada po północy następnego dnia, co jest szczególnie przydatne przy analizie zmian nocnych, podróży oraz procesów produkcyjnych.</p>
        <h2 className="kalkulator-czasu-25">Błyskawiczny kalkulator minut na godziny i zapis dziesiętny</h2>
          <p className="kalkulator-czasu-23">Trzecia zakładka została stworzona specjalnie z myślą o użytkownikach poszukujących funkcji <strong>kalkulator minut na godziny</strong>. Wystarczy wpisać dowolną liczbę minut lub sekund, aby w czasie rzeczywistym otrzymać przeliczenie na pełne godziny, minuty, sekundy oraz ułamek dziesiętny godziny.</p>
          <p className="kalkulator-czasu-23">Dodatkowo panel podsumowania prezentuje, jaki dokładny procent dwudziestoczterogodzinnej doby stanowi wyliczony przedział czasowy, ułatwiając analizę efektywności pracy i planowanie harmonogramów.</p>
        <h2 className="kalkulator-czasu-25">Zastosowanie kalkulatora czasu w pracy, nauce i sporcie</h2>
          <p className="kalkulator-czasu-23">Wszechstronny <strong>kalkulator czasu</strong> znajduje zastosowanie w montażu materiałów wideo i audio, sporcie przy sumowaniu czasów okrążeń, lotnictwie przy ewidencji nalotu oraz w rozliczeniach usług rozliczanych za minutę lub godzinę.</p>
          <p className="kalkulator-czasu-23">Wszystkie obliczenia realizowane są natychmiastowo w przeglądarce bez przeładowywania strony, a jednym kliknięciem można skopiować zarówno wynik w formacie zegarowym, jak i dziesiętnym.</p>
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
        <a href="/pl/kalkulator-godzin-pracy">Kalkulator godzin pracy i wymiaru czasu pracy</a>
        <a href="/pl/dokladna-godzina-z-sekundami">Dokładna godzina z sekundami i licznik czasu online</a>
      `)
          }}
        />
      </div>

      {/* Accessible Accordion FAQ Section */}
      <section className="kalkulator-czasu-26" aria-labelledby="kalkulator-czasu-faq-heading">
        <h2 id="kalkulator-czasu-faq-heading" className="kalkulator-czasu-27">Najczęściej zadawane pytania (FAQ)</h2>
        {plKalkulatorCzasuFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="kalkulator-czasu-28">
              <h3 className="kalkulator-czasu-29">
                <button
                  type="button"
                  className="kalkulator-czasu-30"
                  aria-expanded={isOpen}
                  aria-controls={`kalkulator-czasu-faq-panel-${idx}`}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={`kalkulator-czasu-faq-panel-${idx}`} className="kalkulator-czasu-31">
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
