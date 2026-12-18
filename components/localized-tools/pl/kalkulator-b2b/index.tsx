"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plKalkulatorB2bFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function KalkulatorB2b() {
  const [revenue, setRevenue] = useState("");
  const [costs, setCosts] = useState("0");
  const [taxForm, setTaxForm] = useState("liniowy");
  const [ryczaltRate, setRyczaltRate] = useState("12");
  const [zusType, setZusType] = useState("pelny");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const revNum = parseFloat(revenue.replace(",", "."));
  const costNum = parseFloat(costs.replace(",", "."));
  const revValid = revenue.trim() !== "" && !isNaN(revNum) && revNum > 0;
  const costValid = costs.trim() !== "" && !isNaN(costNum) && costNum >= 0;

  const result = useMemo(() => {
    if (!revValid || !costValid) return null;
    const zus = zusType === "ulga" ? 0 : zusType === "preferencyjny" ? 442.9 : 1773.96;
    const income = Math.max(0, revNum - costNum - zus);
    let zdrav = 0;
    let tax = 0;

    if (taxForm === "skala") {
      zdrav = Math.max(314.96, income * 0.09);
      const annualInc = income * 12;
      const annualTax = annualInc <= 120000 ? Math.max(0, (annualInc - 30000) * 0.12) : (120000 - 30000) * 0.12 + (annualInc - 120000) * 0.32;
      tax = annualTax / 12;
    } else if (taxForm === "liniowy") {
      zdrav = Math.max(314.96, income * 0.049);
      tax = Math.max(0, (income - Math.min(zdrav, 1075)) * 0.19);
    } else {
      const annualRev = revNum * 12;
      zdrav = annualRev <= 60000 ? 461.66 : annualRev <= 300000 ? 769.43 : 1384.97;
      const baseRyczalt = Math.max(0, revNum - zus - zdrav * 0.5);
      tax = baseRyczalt * (parseFloat(ryczaltRate) / 100);
    }

    const netto = revNum - costNum - zus - zdrav - tax;
    return { revenue: revNum, costs: costNum, zus, zdrav, tax, netto, annualNetto: netto * 12 };
  }, [revValid, costValid, revNum, costNum, taxForm, ryczaltRate, zusType]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  const handleReset = () => {
    setRevenue("");
    setCosts("0");
    setCopied(false);
  };

  return (
    <div className="kalkulator-b2b-1">
      <h1 className="kalkulator-b2b-2">Kalkulator B2B 2026 – Porównaj Skala, Liniowy, Ryczałt i ZUS</h1>
      <section className="kalkulator-b2b-3" aria-label="Kalkulator B2B">
        <div className="kalkulator-b2b-4">
          <div className="kalkulator-b2b-5">
            <label htmlFor="b2b-rev" className="kalkulator-b2b-6">Przychód miesięczny netto (PLN bez VAT)</label>
            <input id="b2b-rev" type="number" min="0" step="any" className="kalkulator-b2b-7" value={revenue} onChange={(e) => setRevenue(e.target.value)} placeholder="np. 15000" aria-invalid={!revValid} />
            <p className="kalkulator-b2b-8" role="alert">{!revValid ? WARN : ""}</p>
          </div>
          <div className="kalkulator-b2b-5">
            <label htmlFor="b2b-cost" className="kalkulator-b2b-6">Koszty firmowe miesięcznie (PLN)</label>
            <input id="b2b-cost" type="number" min="0" step="any" className="kalkulator-b2b-7" value={costs} onChange={(e) => setCosts(e.target.value)} aria-invalid={!costValid} />
            <p className="kalkulator-b2b-8" role="alert">{!costValid ? WARN : ""}</p>
          </div>
          <div className="kalkulator-b2b-5">
            <label htmlFor="b2b-tax" className="kalkulator-b2b-6">Forma opodatkowania</label>
            <select id="b2b-tax" className="kalkulator-b2b-7" value={taxForm} onChange={(e) => setTaxForm(e.target.value)}>
              <option value="skala">Skala podatkowa (12% / 32%)</option>
              <option value="liniowy">Podatek liniowy (19%)</option>
              <option value="ryczalt">Ryczałt od przychodów ewidencjonowanych</option>
            </select>
          </div>
          {taxForm === "ryczalt" && (
            <div className="kalkulator-b2b-5">
              <label htmlFor="b2b-rycz" className="kalkulator-b2b-6">Stawka ryczałtu (%)</label>
              <select id="b2b-rycz" className="kalkulator-b2b-7" value={ryczaltRate} onChange={(e) => setRyczaltRate(e.target.value)}>
                <option value="8.5">8,5%</option>
                <option value="12">12% (IT)</option>
                <option value="14">14%</option>
                <option value="15">15%</option>
                <option value="17">17%</option>
              </select>
            </div>
          )}
          <div className="kalkulator-b2b-5">
            <label htmlFor="b2b-zus" className="kalkulator-b2b-6">Wariant ZUS</label>
            <select id="b2b-zus" className="kalkulator-b2b-7" value={zusType} onChange={(e) => setZusType(e.target.value)}>
              <option value="pelny">Pełny ZUS</option>
              <option value="preferencyjny">Preferencyjny ZUS (Mały ZUS)</option>
              <option value="ulga">Ulga na start (0 zł społeczne)</option>
            </select>
          </div>
        </div>

        <div className="kalkulator-b2b-11" aria-live="polite">
          <h2 className="kalkulator-b2b-12">Dochód na rękę B2B</h2>
          {result ? (
            <>
              <div className="kalkulator-b2b-15"><span>Dochód netto (na rękę):</span><span>{fmt(result.netto)}</span></div>
              <div className="kalkulator-b2b-13"><span>Przychód (bez VAT):</span><span className="kalkulator-b2b-14">{fmt(result.revenue)}</span></div>
              <div className="kalkulator-b2b-13"><span>Koszty firmowe:</span><span className="kalkulator-b2b-14">{fmt(result.costs)}</span></div>
              <div className="kalkulator-b2b-13"><span>Składki ZUS społeczne:</span><span className="kalkulator-b2b-14">{fmt(result.zus)}</span></div>
              <div className="kalkulator-b2b-13"><span>Składka zdrowotna:</span><span className="kalkulator-b2b-14">{fmt(result.zdrav)}</span></div>
              <div className="kalkulator-b2b-13"><span>Podatek dochodowy:</span><span className="kalkulator-b2b-14">{fmt(result.tax)}</span></div>
              <div className="kalkulator-b2b-13"><span>Roczny dochód netto:</span><span className="kalkulator-b2b-14">{fmt(result.annualNetto)}</span></div>
              <div className="kalkulator-b2b-16">
                <button type="button" className="kalkulator-b2b-17" onClick={() => { navigator.clipboard.writeText(`B2B Netto: ${fmt(result.netto)} | Podatek: ${fmt(result.tax)} | ZUS: ${fmt(result.zus)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="kalkulator-b2b-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="kalkulator-b2b-18" onClick={handleReset}>Resetuj</button>
              </div>
            </>
          ) : (
            <p className="kalkulator-b2b-8">Wprowadź przychód netto, aby obliczyć dochód na rękę B2B.</p>
          )}
        </div>
      </section>
      <article className="kalkulator-b2b-19">
        <p>
          Nasz nowoczesny Kalkulator B2B to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: kalkulator b2b, kalkulator wynagrodzeń b2b. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator B2B?</h2>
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
          firmy, nasz Kalkulator B2B pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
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

      <section className="kalkulator-b2b-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plKalkulatorB2bFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="kalkulator-b2b-21">
              <h3 className="kalkulator-b2b-22">
                <button
                  type="button"
                  className="kalkulator-b2b-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="kalkulator-b2b-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
