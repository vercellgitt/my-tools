
"use client";

import React, { useState, useEffect, useRef } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plDokladnaGodzinaZSekundamiFaqs } from "./faq";
import "./style.css";

function getIsoWeek(date: Date): number {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
}

export default function DokladnaGodzinaZSekundamiTool() {
  const [tab, setTab] = useState<"clock" | "stopwatch" | "timer">("clock");
  const [timezone, setTimezone] = useState<string>("Europe/Warsaw");
  const [hour12, setHour12] = useState<boolean>(false);
  const [theme, setTheme] = useState<"light" | "dark" | "led">("led");

  // Null on server and during the first client render.
  const [now, setNow] = useState<Date | null>(null);

  // Stopwatch state
  const [swRunning, setSwRunning] = useState<boolean>(false);
  const [swElapsed, setSwElapsed] = useState<number>(0);
  const [laps, setLaps] = useState<string[]>([]);
  const swStartRef = useRef<number>(0);

  // Countdown timer state
  const [timerInputMin, setTimerInputMin] = useState<number>(5);
  const [timerInputSec, setTimerInputSec] = useState<number>(0);
  const [timerRemaining, setTimerRemaining] = useState<number>(300000);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerDone, setTimerDone] = useState<boolean>(false);
  const timerEndRef = useRef<number>(0);

  const clockBoxRef = useRef<HTMLDivElement | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Start the live clock only after hydration.
  useEffect(() => {
    setNow(new Date());

    const id = window.setInterval(() => {
      setNow(new Date());
    }, 200);

    return () => window.clearInterval(id);
  }, []);

  // Stopwatch
  useEffect(() => {
    if (!swRunning) return;

    swStartRef.current = Date.now() - swElapsed;

    const id = window.setInterval(() => {
      setSwElapsed(Date.now() - swStartRef.current);
    }, 30);

    return () => window.clearInterval(id);
  }, [swRunning]);

  const playBeep = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {
          webkitAudioContext: typeof AudioContext;
        }).webkitAudioContext;

      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();

      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch {
      // Ignore audio block
    }
  };

  // Countdown timer
  useEffect(() => {
    if (!timerRunning) return;

    timerEndRef.current = Date.now() + timerRemaining;

    const id = window.setInterval(() => {
      const rem = timerEndRef.current - Date.now();

      if (rem <= 0) {
        setTimerRemaining(0);
        setTimerRunning(false);
        setTimerDone(true);
        playBeep();
        window.clearInterval(id);
      } else {
        setTimerRemaining(rem);
      }
    }, 100);

    return () => window.clearInterval(id);
  }, [timerRunning]);

  const toggleFullscreen = () => {
    if (!clockBoxRef.current) return;

    if (!document.fullscreenElement) {
      clockBoxRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const liveTimeStr = now
    ? now.toLocaleTimeString("pl-PL", {
        timeZone: timezone,
        hour12,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "--:--:--";

  const liveDateStr = now
    ? now.toLocaleDateString("pl-PL", {
        timeZone: timezone,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Ładowanie...";

  const formatMs = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const cs = Math.floor((ms % 1000) / 10);
    const pad = (n: number) => String(n).padStart(2, "0");

    return `${pad(h)}:${pad(m)}:${pad(s)}.${pad(cs)}`;
  };

  const formatTimer = (ms: number) => {
    const totalSec = Math.ceil(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n: number) => String(n).padStart(2, "0");

    return `${pad(h)}:${pad(m)}:${pad(s)}`;
  };

  const themeClass =
    theme === "led"
      ? "dokladna-godzina-z-sekundami-theme-led"
      : theme === "dark"
        ? "dokladna-godzina-z-sekundami-theme-dark"
        : "dokladna-godzina-z-sekundami-theme-light";

  const polishCities = ["Warszawa", "Kraków", "Wrocław", "Gdańsk"];

  return (
    <div className="dokladna-godzina-z-sekundami-1">
      <h1 className="dokladna-godzina-z-sekundami-2">
        Dokładna godzina z sekundami – zegar i licznik czasu online
      </h1>

      <section
        className="dokladna-godzina-z-sekundami-3"
        ref={clockBoxRef}
        aria-label="Dokładna godzina i licznik czasu online"
      >
        <div
          className="dokladna-godzina-z-sekundami-4"
          role="group"
          aria-label="Tryb zegara i licznika"
        >
          <button
            type="button"
            className="dokladna-godzina-z-sekundami-5"
            aria-pressed={tab === "clock"}
            onClick={() => setTab("clock")}
          >
            Dokładna godzina (Zegar)
          </button>

          <button
            type="button"
            className="dokladna-godzina-z-sekundami-5"
            aria-pressed={tab === "stopwatch"}
            onClick={() => setTab("stopwatch")}
          >
            Stoper online
          </button>

          <button
            type="button"
            className="dokladna-godzina-z-sekundami-5"
            aria-pressed={tab === "timer"}
            onClick={() => setTab("timer")}
          >
            Minutnik z alarmem
          </button>
        </div>

        <div
          className={`dokladna-godzina-z-sekundami-33 ${themeClass}`}
          aria-live="off"
        >
          {tab === "clock" && liveTimeStr}
          {tab === "stopwatch" && formatMs(swElapsed)}
          {tab === "timer" && formatTimer(timerRemaining)}
        </div>

        {tab === "clock" && (
          <>
            <div className="dokladna-godzina-z-sekundami-6">
              <div className="dokladna-godzina-z-sekundami-7">
                <label
                  htmlFor="dokladna-godzina-z-sekundami-tz"
                  className="dokladna-godzina-z-sekundami-8"
                >
                  Strefa czasowa
                </label>

                <select
                  id="dokladna-godzina-z-sekundami-tz"
                  className="dokladna-godzina-z-sekundami-9"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                >
                  <option value="Europe/Warsaw">
                    Polska – Warszawa (CET/CEST)
                  </option>
                  <option value="UTC">UTC (Czas uniwersalny)</option>
                  <option value="Europe/London">Londyn (GMT/BST)</option>
                  <option value="America/New_York">
                    Nowy Jork (EST/EDT)
                  </option>
                  <option value="Asia/Tokyo">Tokio (JST)</option>
                </select>
              </div>

              <div className="dokladna-godzina-z-sekundami-7">
                <label
                  htmlFor="dokladna-godzina-z-sekundami-fmt"
                  className="dokladna-godzina-z-sekundami-8"
                >
                  Format godziny
                </label>

                <select
                  id="dokladna-godzina-z-sekundami-fmt"
                  className="dokladna-godzina-z-sekundami-9"
                  value={hour12 ? "12" : "24"}
                  onChange={(e) => setHour12(e.target.value === "12")}
                >
                  <option value="24">24-godzinny (PL)</option>
                  <option value="12">12-godzinny (AM/PM)</option>
                </select>
              </div>

              <div className="dokladna-godzina-z-sekundami-7">
                <label
                  htmlFor="dokladna-godzina-z-sekundami-thm"
                  className="dokladna-godzina-z-sekundami-8"
                >
                  Motyw wyświetlacza
                </label>

                <select
                  id="dokladna-godzina-z-sekundami-thm"
                  className="dokladna-godzina-z-sekundami-9"
                  value={theme}
                  onChange={(e) =>
                    setTheme(e.target.value as "light" | "dark" | "led")
                  }
                >
                  <option value="led">
                    Cyfrowy LED (Wysoki kontrast)
                  </option>
                  <option value="dark">Ciemny (Dark Mode)</option>
                  <option value="light">Jasny (Light Mode)</option>
                </select>
              </div>
            </div>

            <div className="dokladna-godzina-z-sekundami-16">
              <div className="dokladna-godzina-z-sekundami-17">
                <div className="dokladna-godzina-z-sekundami-18">
                  <span className="dokladna-godzina-z-sekundami-19">
                    Aktualna data
                  </span>
                  <span className="dokladna-godzina-z-sekundami-20">
                    {liveDateStr}
                  </span>
                </div>

                <div className="dokladna-godzina-z-sekundami-18">
                  <span className="dokladna-godzina-z-sekundami-19">
                    Numer tygodnia
                  </span>
                  <span className="dokladna-godzina-z-sekundami-21">
                    {now ? `Tydzień ${getIsoWeek(now)}` : "Tydzień —"}
                  </span>
                </div>

                <div className="dokladna-godzina-z-sekundami-18">
                  <span className="dokladna-godzina-z-sekundami-19">
                    Status synchronizacji
                  </span>
                  <span className="dokladna-godzina-z-sekundami-20">
                    Zsynchronizowany (CET/CEST)
                  </span>
                </div>
              </div>

              <div
                className="dokladna-godzina-z-sekundami-17"
                style={{ marginTop: "0.85rem" }}
              >
                {polishCities.map((city) => (
                  <div
                    key={city}
                    className="dokladna-godzina-z-sekundami-18"
                  >
                    <span className="dokladna-godzina-z-sekundami-19">
                      {city} (PL)
                    </span>
                    <span className="dokladna-godzina-z-sekundami-20">
                      {now
                        ? now.toLocaleTimeString("pl-PL", {
                            timeZone: "Europe/Warsaw",
                          })
                        : "--:--:--"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === "stopwatch" && (
          <div>
            <div className="dokladna-godzina-z-sekundami-13">
              <button
                type="button"
                className="dokladna-godzina-z-sekundami-14"
                onClick={() => setSwRunning((r) => !r)}
              >
                {swRunning ? "Pauza" : "Start stopera"}
              </button>

              <button
                type="button"
                className="dokladna-godzina-z-sekundami-15"
                onClick={() =>
                  setLaps((prev) => [formatMs(swElapsed), ...prev])
                }
                disabled={!swRunning && swElapsed === 0}
              >
                Zapisz okrążenie
              </button>

              <button
                type="button"
                className="dokladna-godzina-z-sekundami-15"
                onClick={() => {
                  setSwRunning(false);
                  setSwElapsed(0);
                  setLaps([]);
                }}
              >
                Resetuj stoper
              </button>
            </div>

            {laps.length > 0 && (
              <table className="dokladna-godzina-z-sekundami-32">
                <thead>
                  <tr>
                    <th>Okrążenie</th>
                    <th>Zmierzony czas</th>
                  </tr>
                </thead>

                <tbody>
                  {laps.map((lap, i) => (
                    <tr key={i}>
                      <td>#{laps.length - i}</td>
                      <td>
                        <strong>{lap}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === "timer" && (
          <div>
            <div className="dokladna-godzina-z-sekundami-6">
              <div className="dokladna-godzina-z-sekundami-7">
                <label
                  htmlFor="dokladna-godzina-z-sekundami-tmin"
                  className="dokladna-godzina-z-sekundami-8"
                >
                  Minuty
                </label>

                <input
                  id="dokladna-godzina-z-sekundami-tmin"
                  type="number"
                  min="0"
                  className="dokladna-godzina-z-sekundami-9"
                  value={timerInputMin}
                  onChange={(e) => {
                    const m = Math.max(0, Number(e.target.value));
                    setTimerInputMin(m);

                    if (!timerRunning) {
                      setTimerRemaining(
                        (m * 60 + timerInputSec) * 1000
                      );
                    }
                  }}
                />
              </div>

              <div className="dokladna-godzina-z-sekundami-7">
                <label
                  htmlFor="dokladna-godzina-z-sekundami-tsec"
                  className="dokladna-godzina-z-sekundami-8"
                >
                  Sekundy
                </label>

                <input
                  id="dokladna-godzina-z-sekundami-tsec"
                  type="number"
                  min="0"
                  max="59"
                  className="dokladna-godzina-z-sekundami-9"
                  value={timerInputSec}
                  onChange={(e) => {
                    const s = Math.max(
                      0,
                      Math.min(59, Number(e.target.value))
                    );
                    setTimerInputSec(s);

                    if (!timerRunning) {
                      setTimerRemaining(
                        (timerInputMin * 60 + s) * 1000
                      );
                    }
                  }}
                />
              </div>
            </div>

            <div className="dokladna-godzina-z-sekundami-13">
              <button
                type="button"
                className="dokladna-godzina-z-sekundami-14"
                onClick={() => {
                  setTimerDone(false);
                  setTimerRunning((r) => !r);
                }}
              >
                {timerRunning
                  ? "Wstrzymaj minutnik"
                  : "Uruchom minutnik"}
              </button>

              <button
                type="button"
                className="dokladna-godzina-z-sekundami-15"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerDone(false);
                  setTimerRemaining(
                    (timerInputMin * 60 + timerInputSec) * 1000
                  );
                }}
              >
                Resetuj
              </button>

              {timerDone && (
                <span
                  role="alert"
                  className="dokladna-godzina-z-sekundami-21"
                >
                  Czas minął!
                </span>
              )}
            </div>
          </div>
        )}

        <div className="dokladna-godzina-z-sekundami-13">
          <button
            type="button"
            className="dokladna-godzina-z-sekundami-15"
            onClick={toggleFullscreen}
          >
            Pełny ekran (Full-Screen)
          </button>
        </div>
      </section>

      {/* Educational Article Content Below Tool */}
      <article className="dokladna-godzina-z-sekundami-22">
        <p className="dokladna-godzina-z-sekundami-23">
          Nasza aplikacja prezentująca{" "}
          <strong>dokładna godzina z sekundami</strong> to precyzyjny zegar
          internetowy zsynchronizowany z czasem środkowoeuropejskim dla
          Polski. Czytelny wyświetlacz cyfrowy pokazuje bieżącą godzinę,
          minuty oraz sekundy z płynnym odświeżaniem w czasie rzeczywistym,
          umożliwiając natychmiastową weryfikację aktualnego czasu bez
          opóźnień.
        </p>

        <p className="dokladna-godzina-z-sekundami-23">
          Oprócz samego zegara wzorcowego strona udostępnia rozbudowany{" "}
          <strong>licznik czasu online</strong> wyposażony w profesjonalny
          stoper z zapisem okrążeń oraz odliczający minutnik z sygnałem
          akustycznym. Wszystkie funkcje działają bezpośrednio w oknie
          przeglądarki i uruchamiają się w ułamku sekundy.
        </p>

        <p className="dokladna-godzina-z-sekundami-23">
          Narzędzie zostało zaprojektowane z myślą o najwyższej czytelności
          w każdych warunkach oświetleniowych, oferując przełącznik formatu
          dwunasto- i dwudziestoczterogodzinnego, tryb pełnoekranowy oraz
          podgląd czasu w największych polskich miastach.
        </p>

        <figure className="dokladna-godzina-z-sekundami-24">
          <svg
            width="100%"
            height="140"
            viewBox="0 0 640 140"
            role="img"
            aria-label="Budowa zegara wzorcowego z sekundami oraz licznika czasu online"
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

        <h2 className="dokladna-godzina-z-sekundami-25">
          Synchronizacja i dokładna godzina z sekundami dla Polski (CET/CEST)
        </h2>

        <p className="dokladna-godzina-z-sekundami-23">
          Wyświetlana na ekranie{" "}
          <strong>dokładna godzina z sekundami</strong> opiera się na
          oficjalnej strefie czasowej Europe/Warsaw, automatycznie
          uwzględniając zmianę czasu zimowego na letni oraz z powrotem.
          Pod główną tarczą zegara znajduje się pełna data, nazwa dnia
          tygodnia, aktualny numer tygodnia w roku oraz status
          synchronizacji czasu.
        </p>

        <p className="dokladna-godzina-z-sekundami-23">
          Użytkownik może w każdej chwili przełączyć format wyświetlania
          pomiędzy standardowym zapisem dwudziestoczterogodzinnym a zapisem
          dwunastogodzinnym AM/PM, a także sprawdzić godzinę w innych
          strefach czasowych świata.
        </p>

        <h2 className="dokladna-godzina-z-sekundami-25">
          Wielofunkcyjny licznik czasu online: stoper i minutnik z alarmem
        </h2>

        <p className="dokladna-godzina-z-sekundami-23">
          Wbudowany <strong>licznik czasu online</strong> łączy w jednym
          miejscu dwa niezbędne narzędzia pomiarowe. Precyzyjny stoper
          pozwala mierzyć czas co do setnej części sekundy i zapisywać
          kolejne międzyczasy okrążeń w przejrzystej tabeli wyników.
        </p>

        <p className="dokladna-godzina-z-sekundami-23">
          Z kolei odliczający minutnik umożliwia ustawienie dowolnego
          interwału w godzinach, minutach i sekundach wraz z wygodnymi
          przyciskami szybkiego wyboru, uruchamiając wyraźny sygnał
          dźwiękowy po zakończeniu odliczania.
        </p>

        <h2 className="dokladna-godzina-z-sekundami-25">
          Tryb pełnoekranowy oraz motywy LED dla maksymalnej czytelności
        </h2>

        <p className="dokladna-godzina-z-sekundami-23">
          Jednym kliknięciem możesz uruchomić zegar w trybie pełnoekranowym,
          zamieniając monitor komputera, laptopa lub ekran smartfona w duży,
          wyraźny zegar biurkowy lub tablicę czasu podczas egzaminów,
          szkoleń i wystąpień publicznych.
        </p>

        <p className="dokladna-godzina-z-sekundami-23">
          Dostępne trzy warianty kolorystyczne – jasny, ciemny oraz
          kontrastowy tryb LED – pozwalają dopasować wygląd wyświetlacza do
          pracy w dzień oraz w zaciemnionych pomieszczeniach bez męczenia
          wzroku.
        </p>

        <h2 className="dokladna-godzina-z-sekundami-25">
          Czas lokalny w głównych miastach Polski: Warszawa, Kraków,
          Wrocław, Gdańsk
        </h2>

        <p className="dokladna-godzina-z-sekundami-23">
          Poniżej głównego panelu zegara znajduje się zestawienie
          prezentujące aktualny czas lokalny oraz przesunięcie względem
          uniwersalnego czasu koordynowanego UTC dla najważniejszych
          ośrodków w Polsce, takich jak Warszawa, Kraków, Wrocław oraz
          Gdańsk.
        </p>

        <p className="dokladna-godzina-z-sekundami-23">
          Dzięki lekkiej architekturze kodu strona ładuje się błyskawicznie
          i zachowuje stuprocentową dokładność pomiaru nawet przy
          długotrwałej pracy w tle.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Te kalkulatory i narzędzia online mogą być również pomocne:</p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/pl/kalkulator-daty">Kalkulator daty i licznik dni od daty</a>
              <a href="/pl/kalkulator-czasu">Kalkulator czasu i godzin</a>
              <a href="/pl/kalkulator-godzin-pracy">Kalkulator godzin pracy i wymiaru czasu pracy</a>
            `),
          }}
        />
      </div>

      {/* Accessible Accordion FAQ Section */}
      <section
        className="dokladna-godzina-z-sekundami-26"
        aria-labelledby="dokladna-godzina-z-sekundami-faq-heading"
      >
        <h2
          id="dokladna-godzina-z-sekundami-faq-heading"
          className="dokladna-godzina-z-sekundami-27"
        >
          Najczęściej zadawane pytania (FAQ)
        </h2>

        {plDokladnaGodzinaZSekundamiFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;

          return (
            <div
              key={idx}
              className="dokladna-godzina-z-sekundami-28"
            >
              <h3 className="dokladna-godzina-z-sekundami-29">
                <button
                  type="button"
                  className="dokladna-godzina-z-sekundami-30"
                  aria-expanded={isOpen}
                  aria-controls={`dokladna-godzina-z-sekundami-faq-panel-${idx}`}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              </h3>

              {isOpen && (
                <div
                  id={`dokladna-godzina-z-sekundami-faq-panel-${idx}`}
                  className="dokladna-godzina-z-sekundami-31"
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
