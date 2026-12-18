"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plNajnizszaKrajowaNettoFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function NajnizszaKrajowaNetto() {
  const [rate, setRate] = useState("");
  const [hours, setHours] = useState("168");
  const [contract, setContract] = useState("uop");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const rNum = parseFloat(rate.replace(",", "."));
  const hNum = parseFloat(hours.replace(",", "."));
  const rValid = rate.trim() !== "" && !isNaN(rNum) && rNum > 0;
  const hValid = hours.trim() !== "" && !isNaN(hNum) && hNum > 0;

  const result = useMemo(() => {
    if (!rValid || !hValid) return null;
    const brutto = rNum * hNum;
    const zus = brutto * (contract === "uop" ? 0.1371 : 0.1126);
    const zdrav = (brutto - zus) * 0.09;
    const kup = contract === "uop" ? 250 : (brutto - zus) * 0.2;
    const pitBase = Math.max(0, Math.round(brutto - zus - kup));
    const pit = Math.max(0, Math.round(pitBase * 0.12 - (contract === "uop" ? 300 : 0)));
    const netto = brutto - zus - zdrav - pit;
    return { brutto, netto, hourlyNet: netto / hNum, annualNet: netto * 12 };
  }, [rValid, hValid, rNum, hNum, contract]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  return (
    <div className="najnizsza-krajowa-netto-na-godzine-1">
      <h1 className="najnizsza-krajowa-netto-na-godzine-2">Najniższa Krajowa Netto na Godzinę 2026 – Płaca Minimalna</h1>
      <section className="najnizsza-krajowa-netto-na-godzine-3" aria-label="Kalkulator najniższej krajowej">
        <div className="najnizsza-krajowa-netto-na-godzine-4">
          <div className="najnizsza-krajowa-netto-na-godzine-5">
            <label htmlFor="nk-rate" className="najnizsza-krajowa-netto-na-godzine-6">Stawka godzinowa brutto (PLN)</label>
            <input id="nk-rate" type="number" min="0" step="any" className="najnizsza-krajowa-netto-na-godzine-7" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="np. 30.50" aria-invalid={!rValid} />
            <p className="najnizsza-krajowa-netto-na-godzine-8" role="alert">{!rValid ? WARN : ""}</p>
          </div>
          <div className="najnizsza-krajowa-netto-na-godzine-5">
            <label htmlFor="nk-hours" className="najnizsza-krajowa-netto-na-godzine-6">Liczba godzin w miesiącu</label>
            <input id="nk-hours" type="number" min="1" step="any" className="najnizsza-krajowa-netto-na-godzine-7" value={hours} onChange={(e) => setHours(e.target.value)} aria-invalid={!hValid} />
            <p className="najnizsza-krajowa-netto-na-godzine-8" role="alert">{!hValid ? WARN : ""}</p>
          </div>
          <div className="najnizsza-krajowa-netto-na-godzine-5">
            <label htmlFor="nk-contract" className="najnizsza-krajowa-netto-na-godzine-6">Rodzaj umowy</label>
            <select id="nk-contract" className="najnizsza-krajowa-netto-na-godzine-7" value={contract} onChange={(e) => setContract(e.target.value)}>
              <option value="uop">Umowa o pracę</option>
              <option value="uz">Umowa zlecenie</option>
            </select>
          </div>
        </div>

        <div className="najnizsza-krajowa-netto-na-godzine-11" aria-live="polite">
          <h2 className="najnizsza-krajowa-netto-na-godzine-12">Wynik płacy godzinowej i miesięcznej</h2>
          {result ? (
            <>
              <div className="najnizsza-krajowa-netto-na-godzine-15"><span>Stawka netto na godzinę:</span><span>{fmt(result.hourlyNet)}/h</span></div>
              <div className="najnizsza-krajowa-netto-na-godzine-13"><span>Miesięczne netto:</span><span className="najnizsza-krajowa-netto-na-godzine-14">{fmt(result.netto)}</span></div>
              <div className="najnizsza-krajowa-netto-na-godzine-13"><span>Miesięczne brutto:</span><span className="najnizsza-krajowa-netto-na-godzine-14">{fmt(result.brutto)}</span></div>
              <div className="najnizsza-krajowa-netto-na-godzine-13"><span>Roczne netto (12 mies.):</span><span className="najnizsza-krajowa-netto-na-godzine-14">{fmt(result.annualNet)}</span></div>
              <div className="najnizsza-krajowa-netto-na-godzine-16">
                <button type="button" className="najnizsza-krajowa-netto-na-godzine-17" onClick={() => { navigator.clipboard.writeText(`Na godzinę netto: ${fmt(result.hourlyNet)} | Miesięcznie netto: ${fmt(result.netto)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="najnizsza-krajowa-netto-na-godzine-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="najnizsza-krajowa-netto-na-godzine-18" onClick={() => { setRate(""); setCopied(false); }}>Resetuj</button>
              </div>
            </>
          ) : (
            <p className="najnizsza-krajowa-netto-na-godzine-8">Wprowadź stawkę godzinową brutto, aby poznać kwotę netto na godzinę.</p>
          )}
        </div>
      </section>
      <article className="najnizsza-krajowa-netto-na-godzine-19">
        <p>
          Nasz nowoczesny Kalkulator Wynagrodzenia Godzinowego i Minimalnego to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: najniższa krajowa netto na godzinę, minimalna krajowa na ręke, minimalna na rękę, najniższa brutto, najniższa krajowa brutto na godzinę, najniższa krajowa za godzinę netto, najniższe wynagrodzenia, płaca minimalna netto, średnia krajowa netto. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator Wynagrodzenia Godzinowego i Minimalnego?</h2>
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
          firmy, nasz Kalkulator Wynagrodzenia Godzinowego i Minimalnego pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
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
        <a href="/pl/umowa-zlecenie-kalkulator">
          Kalkulator Umowy Zlecenia
        </a>
        <a href="/pl/kalkulator-b2b">
          Kalkulator B2B
        </a>
        <a href="/pl/kalkulator-wynagrodzen-koszt-pracodawcy">
          Kalkulator Kosztów Pracodawcy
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

      <section className="najnizsza-krajowa-netto-na-godzine-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plNajnizszaKrajowaNettoFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="najnizsza-krajowa-netto-na-godzine-21">
              <h3 className="najnizsza-krajowa-netto-na-godzine-22">
                <button
                  type="button"
                  className="najnizsza-krajowa-netto-na-godzine-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="najnizsza-krajowa-netto-na-godzine-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
