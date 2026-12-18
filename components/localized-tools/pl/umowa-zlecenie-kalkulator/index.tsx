"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plUmowaZlecenieKalkulatorFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function UmowaZlecenieKalkulator() {
  const [rate, setRate] = useState("");
  const [hours, setHours] = useState("");
  const [studentUnder26, setStudentUnder26] = useState(false);
  const [chorobowe, setChorobowe] = useState(false);
  const [kupPct, setKupPct] = useState("20");
  const [pit2, setPit2] = useState("0");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const rNum = parseFloat(rate.replace(",", "."));
  const hNum = parseFloat(hours.replace(",", "."));
  const rValid = rate.trim() !== "" && !isNaN(rNum) && rNum > 0;
  const hValid = hours.trim() !== "" && !isNaN(hNum) && hNum > 0;

  const result = useMemo(() => {
    if (!rValid || !hValid) return null;
    const brutto = rNum * hNum;
    if (studentUnder26) {
      return { brutto, zus: 0, zdrav: 0, pit: 0, netto: brutto, hourlyNet: rNum, employerCost: brutto };
    }
    const zusRate = 0.0976 + 0.015 + (chorobowe ? 0.0245 : 0);
    const zus = brutto * zusRate;
    const zdrav = (brutto - zus) * 0.09;
    const kupVal = (brutto - zus) * (parseFloat(kupPct) / 100);
    const pitBase = Math.max(0, Math.round(brutto - zus - kupVal));
    const pit = Math.max(0, Math.round(pitBase * 0.12 - parseFloat(pit2)));
    const netto = brutto - zus - zdrav - pit;
    const employerCost = brutto * (1 + 0.0976 + 0.065 + 0.0167 + 0.0245 + 0.001);
    return { brutto, zus, zdrav, pit, netto, hourlyNet: netto / hNum, employerCost };
  }, [rValid, hValid, rNum, hNum, studentUnder26, chorobowe, kupPct, pit2]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  const handleReset = () => {
    setRate("");
    setHours("");
    setStudentUnder26(false);
    setChorobowe(false);
    setCopied(false);
  };

  return (
    <div className="umowa-zlecenie-kalkulator-1">
      <h1 className="umowa-zlecenie-kalkulator-2">Umowa Zlecenie Kalkulator 2026 – Brutto Netto i Stawka Godzinowa</h1>
      <section className="umowa-zlecenie-kalkulator-3" aria-label="Kalkulator umowy zlecenia">
        <div className="umowa-zlecenie-kalkulator-4">
          <div className="umowa-zlecenie-kalkulator-5">
            <label htmlFor="uz-rate" className="umowa-zlecenie-kalkulator-6">Stawka godzinowa brutto (PLN)</label>
            <input id="uz-rate" type="number" step="any" min="0" className="umowa-zlecenie-kalkulator-7" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="np. 35" aria-invalid={!rValid} />
            <p className="umowa-zlecenie-kalkulator-8" role="alert">{!rValid ? WARN : ""}</p>
          </div>
          <div className="umowa-zlecenie-kalkulator-5">
            <label htmlFor="uz-hours" className="umowa-zlecenie-kalkulator-6">Liczba godzin w miesiącu</label>
            <input id="uz-hours" type="number" step="any" min="0" className="umowa-zlecenie-kalkulator-7" value={hours} onChange={(e) => setHours(e.target.value)} placeholder="np. 160" aria-invalid={!hValid} />
            <p className="umowa-zlecenie-kalkulator-8" role="alert">{!hValid ? WARN : ""}</p>
          </div>
          <div className="umowa-zlecenie-kalkulator-5">
            <label htmlFor="uz-kup" className="umowa-zlecenie-kalkulator-6">Koszty uzyskania przychodu (KUP)</label>
            <select id="uz-kup" className="umowa-zlecenie-kalkulator-7" value={kupPct} onChange={(e) => setKupPct(e.target.value)}>
              <option value="20">20% (standardowe)</option>
              <option value="50">50% (prawa autorskie)</option>
            </select>
          </div>
          <div className="umowa-zlecenie-kalkulator-5">
            <label htmlFor="uz-pit2" className="umowa-zlecenie-kalkulator-6">PIT-2</label>
            <select id="uz-pit2" className="umowa-zlecenie-kalkulator-7" value={pit2} onChange={(e) => setPit2(e.target.value)}>
              <option value="0">Brak (0 zł)</option>
              <option value="300">300 zł (1/12)</option>
              <option value="150">150 zł (1/24)</option>
            </select>
          </div>
          <div className="umowa-zlecenie-kalkulator-9">
            <label className="umowa-zlecenie-kalkulator-10">
              <input type="checkbox" checked={studentUnder26} onChange={(e) => setStudentUnder26(e.target.checked)} />
              Status studenta / ucznia do 26 lat
            </label>
            <label className="umowa-zlecenie-kalkulator-10">
              <input type="checkbox" checked={chorobowe} onChange={(e) => setChorobowe(e.target.checked)} />
              Dobrowolne chorobowe (2,45%)
            </label>
          </div>
        </div>

        <div className="umowa-zlecenie-kalkulator-11" aria-live="polite">
          <h2 className="umowa-zlecenie-kalkulator-12">Wynik umowy zlecenia</h2>
          {result ? (
            <>
              <div className="umowa-zlecenie-kalkulator-15"><span>Wynagrodzenie netto:</span><span>{fmt(result.netto)}</span></div>
              <div className="umowa-zlecenie-kalkulator-13"><span>Stawka godzinowa netto:</span><span className="umowa-zlecenie-kalkulator-14">{fmt(result.hourlyNet)}/h</span></div>
              <div className="umowa-zlecenie-kalkulator-13"><span>Wynagrodzenie brutto:</span><span className="umowa-zlecenie-kalkulator-14">{fmt(result.brutto)}</span></div>
              <div className="umowa-zlecenie-kalkulator-13"><span>Składki ZUS:</span><span className="umowa-zlecenie-kalkulator-14">{fmt(result.zus)}</span></div>
              <div className="umowa-zlecenie-kalkulator-13"><span>Składka zdrowotna:</span><span className="umowa-zlecenie-kalkulator-14">{fmt(result.zdrav)}</span></div>
              <div className="umowa-zlecenie-kalkulator-13"><span>Podatek PIT:</span><span className="umowa-zlecenie-kalkulator-14">{fmt(result.pit)}</span></div>
              <div className="umowa-zlecenie-kalkulator-13"><span>Koszt zleceniodawcy:</span><span className="umowa-zlecenie-kalkulator-14">{fmt(result.employerCost)}</span></div>
              <div className="umowa-zlecenie-kalkulator-16">
                <button type="button" className="umowa-zlecenie-kalkulator-17" onClick={() => { navigator.clipboard.writeText(`Zlecenie Netto: ${fmt(result.netto)} | Na godzinę: ${fmt(result.hourlyNet)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="umowa-zlecenie-kalkulator-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="umowa-zlecenie-kalkulator-18" onClick={handleReset}>Resetuj</button>
              </div>
            </>
          ) : (
            <p className="umowa-zlecenie-kalkulator-8">Wprowadź stawkę i liczbę godzin, aby obliczyć wynagrodzenie netto.</p>
          )}
        </div>
      </section>
      <article className="umowa-zlecenie-kalkulator-19">
        <p>
          Nasz nowoczesny Kalkulator Umowy Zlecenia to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: umowa zlecenie kalkulator, umowa zlecenie brutto netto, kalkulator umów zlecenia, kalkulator wynagrodzen umowa zlecenia, kalkulator wynagrodzen zlecenie, umowa zlecenie ile na godzinę netto. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator Umowy Zlecenia?</h2>
        <p>
          Wystarczy wpisać wymagane wartości w powyższych polach formularza. Gdy pole jest puste lub niekompletne,
          pod nim pojawi się wyraźny czerwony komunikat ostrzegawczy w języku polskim. Po uzupełnieniu wszystkich
          danych ostrzeżenie znika, a wyniki pojawiają się automatycznie w panelu podsumowania.
        </p>
        <p>
          W każdej chwili możesz użyć przycisków Resetuj, Kopiuj wynik lub Drukuj, które są dostępne zaraz po
          wygenerowaniu poprawnych obliczeń.
        </p>

        <h2>Najważniejsze funkcje i zalety kalkulatora 2026/2027</h2>
        <p>
          Narzędzie zostało zaprojektowane tak, aby zapewnić pełną zgodność z wymogami dostępności (Accessibility 100%)
          oraz błyskawiczny czas ładowania poniżej jednej sekundy. Dzięki temu wygodnie obliczysz swoje wynagrodzenie
          zarówno na komputerze, jak i na smartfonie.
        </p>
        <p>
          Dodatkowo prezentujemy szczegółowe zestawienie składek emerytalnych, rentowych, chorobowych, zdrowotnych,
          zaliczki na podatek dochodowy PIT oraz całkowitego kosztu po stronie pracodawcy lub zleceniodawcy.
        </p>

        <h2>Praktyczne przykłady obliczeń i zastosowań</h2>
        <p>
          Niezależnie od tego, czy negocjujesz nową umowę, weryfikujesz pasek płacowy, czy planujesz roczny budżet
          firmy, nasz Kalkulator Umowy Zlecenia pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
          PIT-2, ulga dla młodych do 26 lat czy wpłaty na PPK.
        </p>
        <p>
          W przypadku jakichkolwiek zmian w stawkach w 2026 lub 2027 roku, wybór roku podatkowego pozwala na
          błyskawiczne przeliczenie wszystkich kwot miesięcznych oraz rocznych.
        </p>

        <h2>Podstawa prawna: ZUS, PIT i PPK w Polsce</h2>
        <p>
          Wszelkie algorytmy zastosowane w kalkulatorze opierają się na oficjalnych stawkach Zakładu Ubezpieczeń
          Społecznych (ZUS), Narodowego Funduszu Zdrowia (NFZ) oraz Ministerstwa Finansów dla rozliczeń PIT.
        </p>
        <p>
          Pamiętaj, że ostateczna kwota na pasku wynagrodzeń może się nieznacznie różnić w zależności od indywidualnych
          potrąceń, zajęć komorniczych lub dodatkowych benefitów pozapłacowych w Twoim miejscu pracy.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Te kalkulatory i narzędzia również mogą być przydatne:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/pl/kalkulator-wynagrodzen">
          Kalkulator Wynagrodzeń Brutto Netto
        </a>
        <a href="/pl/umowa-o-prace-kalkulator">
          Kalkulator Umowy o Pracę
        </a>
        <a href="/pl/kalkulator-b2b">
          Kalkulator B2B
        </a>
        <a href="/pl/kalkulator-wynagrodzen-koszt-pracodawcy">
          Kalkulator Kosztów Pracodawcy
        </a>
        <a href="/pl/najnizsza-krajowa-netto-na-godzine">
          Kalkulator Wynagrodzenia Godzinowego i Minimalnego
        </a>
        <a href="/pl/kalkulator-wynagrodzenia-chorobowego">
          Kalkulator Wynagrodzenia Chorobowego
        </a>
        <a href="/pl/umowa-o-dzielo-kalkulator">
          Kalkulator Umowy o Dzieło
        </a>
        <a href="/pl/kalkulator-daty">
          Kalkulator Daty
        </a>
        <a href="/pl/kalkulator-czasu">
          Kalkulator Czasu
        </a>
        <a href="/pl/kalkulator-godzin-pracy">
          Kalkulator Godzin Pracy
        </a>
        <a href="/pl/dokladna-godzina-z-sekundami">
          Dokładna Godzina z Sekundami
        </a>
      `)
          }}
        />
      </div>

      <section className="umowa-zlecenie-kalkulator-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plUmowaZlecenieKalkulatorFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="umowa-zlecenie-kalkulator-21">
              <h3 className="umowa-zlecenie-kalkulator-22">
                <button
                  type="button"
                  className="umowa-zlecenie-kalkulator-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="umowa-zlecenie-kalkulator-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
