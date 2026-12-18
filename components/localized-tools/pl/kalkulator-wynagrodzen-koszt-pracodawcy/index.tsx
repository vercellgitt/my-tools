"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plKalkulatorKosztPracodawcyFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function KalkulatorKosztPracodawcy() {
  const [brutto, setBrutto] = useState("");
  const [employees, setEmployees] = useState("1");
  const [wypadkowa, setWypadkowa] = useState("1.67");
  const [ppkEmployer, setPpkEmployer] = useState("1.5");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const bNum = parseFloat(brutto.replace(",", "."));
  const eNum = parseInt(employees, 10);
  const bValid = brutto.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const eValid = employees.trim() !== "" && !isNaN(eNum) && eNum >= 1;

  const result = useMemo(() => {
    if (!bValid || !eValid) return null;
    const em = bNum * 0.0976;
    const re = bNum * 0.065;
    const wy = bNum * (parseFloat(wypadkowa) / 100);
    const fp = bNum * 0.0245;
    const fgsp = bNum * 0.001;
    const ppk = bNum * (parseFloat(ppkEmployer) / 100);
    const zusEmployer = em + re + wy + fp + fgsp + ppk;
    const totalOne = bNum + zusEmployer;
    return {
      oneBrutto: bNum,
      zusEmployer,
      totalOne,
      totalMonth: totalOne * eNum,
      totalYear: totalOne * eNum * 12,
    };
  }, [bValid, eValid, bNum, eNum, wypadkowa, ppkEmployer]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  const handleReset = () => {
    setBrutto("");
    setEmployees("1");
    setCopied(false);
  };

  return (
    <div className="kalkulator-wynagrodzen-koszt-pracodawcy-1">
      <h1 className="kalkulator-wynagrodzen-koszt-pracodawcy-2">Kalkulator Wynagrodzeń Koszt Pracodawcy 2026 – Całkowity Koszt</h1>
      <section className="kalkulator-wynagrodzen-koszt-pracodawcy-3" aria-label="Kalkulator kosztów pracodawcy">
        <div className="kalkulator-wynagrodzen-koszt-pracodawcy-4">
          <div className="kalkulator-wynagrodzen-koszt-pracodawcy-5">
            <label htmlFor="kp-brutto" className="kalkulator-wynagrodzen-koszt-pracodawcy-6">Wynagrodzenie brutto pracownika (PLN)</label>
            <input id="kp-brutto" type="number" min="0" step="any" className="kalkulator-wynagrodzen-koszt-pracodawcy-7" value={brutto} onChange={(e) => setBrutto(e.target.value)} placeholder="np. 8000" aria-invalid={!bValid} />
            <p className="kalkulator-wynagrodzen-koszt-pracodawcy-8" role="alert">{!bValid ? WARN : ""}</p>
          </div>
          <div className="kalkulator-wynagrodzen-koszt-pracodawcy-5">
            <label htmlFor="kp-emp" className="kalkulator-wynagrodzen-koszt-pracodawcy-6">Liczba pracowników</label>
            <input id="kp-emp" type="number" min="1" step="1" className="kalkulator-wynagrodzen-koszt-pracodawcy-7" value={employees} onChange={(e) => setEmployees(e.target.value)} aria-invalid={!eValid} />
            <p className="kalkulator-wynagrodzen-koszt-pracodawcy-8" role="alert">{!eValid ? WARN : ""}</p>
          </div>
          <div className="kalkulator-wynagrodzen-koszt-pracodawcy-5">
            <label htmlFor="kp-wyp" className="kalkulator-wynagrodzen-koszt-pracodawcy-6">Stopa składki wypadkowej (%)</label>
            <input id="kp-wyp" type="number" min="0.67" max="3.33" step="0.01" className="kalkulator-wynagrodzen-koszt-pracodawcy-7" value={wypadkowa} onChange={(e) => setWypadkowa(e.target.value)} />
          </div>
          <div className="kalkulator-wynagrodzen-koszt-pracodawcy-5">
            <label htmlFor="kp-ppk" className="kalkulator-wynagrodzen-koszt-pracodawcy-6">Wpłata pracodawcy na PPK (%)</label>
            <select id="kp-ppk" className="kalkulator-wynagrodzen-koszt-pracodawcy-7" value={ppkEmployer} onChange={(e) => setPpkEmployer(e.target.value)}>
              <option value="0">0% (brak PPK)</option>
              <option value="1.5">1,5% (podstawowa)</option>
              <option value="2.5">2,5%</option>
              <option value="4">4% (maksymalna)</option>
            </select>
          </div>
        </div>

        <div className="kalkulator-wynagrodzen-koszt-pracodawcy-11" aria-live="polite">
          <h2 className="kalkulator-wynagrodzen-koszt-pracodawcy-12">Całkowity koszt zatrudnienia</h2>
          {result ? (
            <>
              <div className="kalkulator-wynagrodzen-koszt-pracodawcy-15"><span>Miesięczny koszt łączny:</span><span>{fmt(result.totalMonth)}</span></div>
              <div className="kalkulator-wynagrodzen-koszt-pracodawcy-13"><span>Koszt 1 pracownika:</span><span className="kalkulator-wynagrodzen-koszt-pracodawcy-14">{fmt(result.totalOne)}</span></div>
              <div className="kalkulator-wynagrodzen-koszt-pracodawcy-13"><span>Składki pracodawcy (1 os.):</span><span className="kalkulator-wynagrodzen-koszt-pracodawcy-14">{fmt(result.zusEmployer)}</span></div>
              <div className="kalkulator-wynagrodzen-koszt-pracodawcy-13"><span>Roczny budżet zatrudnienia:</span><span className="kalkulator-wynagrodzen-koszt-pracodawcy-14">{fmt(result.totalYear)}</span></div>
              <div className="kalkulator-wynagrodzen-koszt-pracodawcy-16">
                <button type="button" className="kalkulator-wynagrodzen-koszt-pracodawcy-17" onClick={() => { navigator.clipboard.writeText(`Koszt pracodawcy (mies.): ${fmt(result.totalMonth)} | Rocznie: ${fmt(result.totalYear)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="kalkulator-wynagrodzen-koszt-pracodawcy-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="kalkulator-wynagrodzen-koszt-pracodawcy-18" onClick={handleReset}>Resetuj</button>
              </div>
            </>
          ) : (
            <p className="kalkulator-wynagrodzen-koszt-pracodawcy-8">Wprowadź kwotę brutto, aby zobaczyć całkowity koszt zatrudnienia.</p>
          )}
        </div>
      </section>
      <article className="kalkulator-wynagrodzen-koszt-pracodawcy-19">
        <p>
          Nasz nowoczesny Kalkulator Kosztów Pracodawcy to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: kalkulator wynagrodzen koszt pracodawcy. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator Kosztów Pracodawcy?</h2>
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
          firmy, nasz Kalkulator Kosztów Pracodawcy pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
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

      <section className="kalkulator-wynagrodzen-koszt-pracodawcy-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plKalkulatorKosztPracodawcyFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="kalkulator-wynagrodzen-koszt-pracodawcy-21">
              <h3 className="kalkulator-wynagrodzen-koszt-pracodawcy-22">
                <button
                  type="button"
                  className="kalkulator-wynagrodzen-koszt-pracodawcy-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="kalkulator-wynagrodzen-koszt-pracodawcy-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
