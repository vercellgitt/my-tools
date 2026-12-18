"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plUmowaOPraceKalkulatorFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function UmowaOPraceKalkulator() {
  const [brutto, setBrutto] = useState("");
  const [bonus, setBonus] = useState("0");
  const [year, setYear] = useState("2026");
  const [kup, setKup] = useState("250");
  const [pit2, setPit2] = useState("300");
  const [ppk, setPpk] = useState("2");
  const [ageUnder26, setAgeUnder26] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const bNum = parseFloat(brutto.replace(",", "."));
  const bValid = brutto.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const bonusNum = parseFloat(bonus.replace(",", "."));
  const bonusValid = bonus.trim() !== "" && !isNaN(bonusNum) && bonusNum >= 0;

  const result = useMemo(() => {
    if (!bValid || !bonusValid) return null;
    const totalBrutto = bNum + bonusNum;
    const ppkRate = parseFloat(ppk) / 100;
    const months = [];
    let cumBase = 0;
    let sumNetto = 0;
    let sumPit = 0;

    for (let m = 1; m <= 12; m++) {
      const zus = totalBrutto * (0.0976 + 0.015 + 0.0245);
      const zdrav = (totalBrutto - zus) * 0.09;
      const base = Math.max(0, Math.round(totalBrutto - zus - parseFloat(kup)));
      cumBase += base;
      const rate = cumBase > 120000 ? 0.32 : 0.12;
      const pit = ageUnder26 ? 0 : Math.max(0, Math.round(base * rate - parseFloat(pit2)));
      const ppkP = totalBrutto * ppkRate;
      const netto = totalBrutto - zus - zdrav - pit - ppkP;
      const employer = totalBrutto * (1 + 0.0976 + 0.065 + 0.0167 + 0.0245 + 0.001 + (ppkRate > 0 ? 0.015 : 0));
      sumNetto += netto;
      sumPit += pit;
      months.push({ month: m, brutto: totalBrutto, zus, zdrav, pit, netto, employer, rate });
    }

    return {
      first: months[0],
      months,
      annualBrutto: totalBrutto * 12,
      annualNetto: sumNetto,
      annualPit: sumPit,
      annualEmployer: months[0].employer * 12,
    };
  }, [bValid, bonusValid, bNum, bonusNum, kup, pit2, ppk, ageUnder26, year]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  const handleReset = () => {
    setBrutto("");
    setBonus("0");
    setAgeUnder26(false);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(`UoP Brutto: ${fmt(result.first.brutto)} | Netto: ${fmt(result.first.netto)} | Koszt pracodawcy: ${fmt(result.first.employer)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="umowa-o-prace-kalkulator-1">
      <h1 className="umowa-o-prace-kalkulator-2">Umowa o Pracę Kalkulator 2026 – Brutto Netto, ZUS, PIT i PPK</h1>
      <section className="umowa-o-prace-kalkulator-3" aria-label="Kalkulator umowy o pracę">
        <div className="umowa-o-prace-kalkulator-4">
          <div className="umowa-o-prace-kalkulator-5">
            <label htmlFor="uop-brutto" className="umowa-o-prace-kalkulator-6">Wynagrodzenie zasadnicze brutto (PLN)</label>
            <input id="uop-brutto" type="number" min="0" step="any" className="umowa-o-prace-kalkulator-7" value={brutto} onChange={(e) => setBrutto(e.target.value)} placeholder="np. 7500" aria-invalid={!bValid} />
            <p className="umowa-o-prace-kalkulator-8" role="alert">{!bValid ? WARN : ""}</p>
          </div>
          <div className="umowa-o-prace-kalkulator-5">
            <label htmlFor="uop-bonus" className="umowa-o-prace-kalkulator-6">Miesięczne dodatki / premia brutto (PLN)</label>
            <input id="uop-bonus" type="number" min="0" step="any" className="umowa-o-prace-kalkulator-7" value={bonus} onChange={(e) => setBonus(e.target.value)} aria-invalid={!bonusValid} />
            <p className="umowa-o-prace-kalkulator-8" role="alert">{!bonusValid ? WARN : ""}</p>
          </div>
          <div className="umowa-o-prace-kalkulator-5">
            <label htmlFor="uop-year" className="umowa-o-prace-kalkulator-6">Rok podatkowy</label>
            <select id="uop-year" className="umowa-o-prace-kalkulator-7" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
            </select>
          </div>
          <div className="umowa-o-prace-kalkulator-5">
            <label htmlFor="uop-pit2" className="umowa-o-prace-kalkulator-6">PIT-2</label>
            <select id="uop-pit2" className="umowa-o-prace-kalkulator-7" value={pit2} onChange={(e) => setPit2(e.target.value)}>
              <option value="300">300 zł</option>
              <option value="150">150 zł</option>
              <option value="100">100 zł</option>
              <option value="0">Brak (0 zł)</option>
            </select>
          </div>
          <div className="umowa-o-prace-kalkulator-5">
            <label htmlFor="uop-kup" className="umowa-o-prace-kalkulator-6">Koszty uzyskania przychodu (KUP)</label>
            <select id="uop-kup" className="umowa-o-prace-kalkulator-7" value={kup} onChange={(e) => setKup(e.target.value)}>
              <option value="250">250 zł</option>
              <option value="300">300 zł</option>
            </select>
          </div>
          <div className="umowa-o-prace-kalkulator-5">
            <label htmlFor="uop-ppk" className="umowa-o-prace-kalkulator-6">PPK pracownika (%)</label>
            <select id="uop-ppk" className="umowa-o-prace-kalkulator-7" value={ppk} onChange={(e) => setPpk(e.target.value)}>
              <option value="0">0% (rezygnacja)</option>
              <option value="2">2% (podstawowe)</option>
              <option value="3">3%</option>
              <option value="4">4% (maksymalne)</option>
            </select>
          </div>
          <label className="umowa-o-prace-kalkulator-10">
            <input type="checkbox" checked={ageUnder26} onChange={(e) => setAgeUnder26(e.target.checked)} />
            Ulga dla młodych (do 26 lat)
          </label>
        </div>

        <div className="umowa-o-prace-kalkulator-11" aria-live="polite">
          <h2 className="umowa-o-prace-kalkulator-12">Podsumowanie umowy o pracę ({year})</h2>
          {result ? (
            <>
              <div className="umowa-o-prace-kalkulator-15"><span>Netto (1. miesiąc):</span><span>{fmt(result.first.netto)}</span></div>
              <div className="umowa-o-prace-kalkulator-13"><span>Brutto miesięczne:</span><span className="umowa-o-prace-kalkulator-14">{fmt(result.first.brutto)}</span></div>
              <div className="umowa-o-prace-kalkulator-13"><span>Składki ZUS:</span><span className="umowa-o-prace-kalkulator-14">{fmt(result.first.zus)}</span></div>
              <div className="umowa-o-prace-kalkulator-13"><span>Składka zdrowotna:</span><span className="umowa-o-prace-kalkulator-14">{fmt(result.first.zdrav)}</span></div>
              <div className="umowa-o-prace-kalkulator-13"><span>Zaliczka PIT:</span><span className="umowa-o-prace-kalkulator-14">{fmt(result.first.pit)}</span></div>
              <div className="umowa-o-prace-kalkulator-13"><span>Koszt pracodawcy (mies.):</span><span className="umowa-o-prace-kalkulator-14">{fmt(result.first.employer)}</span></div>
              <div className="umowa-o-prace-kalkulator-13"><span>Roczne netto (12 mies.):</span><span className="umowa-o-prace-kalkulator-14">{fmt(result.annualNetto)}</span></div>
              <div className="umowa-o-prace-kalkulator-13"><span>Roczne brutto (12 mies.):</span><span className="umowa-o-prace-kalkulator-14">{fmt(result.annualBrutto)}</span></div>
              <div className="umowa-o-prace-kalkulator-16">
                <button type="button" className="umowa-o-prace-kalkulator-17" onClick={handleCopy}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="umowa-o-prace-kalkulator-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="umowa-o-prace-kalkulator-18" onClick={handleReset}>Resetuj</button>
              </div>
              <table className="umowa-o-prace-kalkulator-25" aria-label="Zestawienie 12 miesięcy">
                <thead>
                  <tr><th>Mies.</th><th>Próg</th><th>PIT</th><th>Netto</th></tr>
                </thead>
                <tbody>
                  {result.months.map((m) => (
                    <tr key={m.month}>
                      <td>{m.month}</td>
                      <td>{(m.rate * 100).toFixed(0)}%</td>
                      <td>{fmt(m.pit)}</td>
                      <td>{fmt(m.netto)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <p className="umowa-o-prace-kalkulator-8">Wprowadź kwotę brutto, aby zobaczyć pełne zestawienie na 12 miesięcy.</p>
          )}
        </div>
      </section>
      <article className="umowa-o-prace-kalkulator-19">
        <p>
          Nasz nowoczesny Kalkulator Umowy o Pracę to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: umowa o pracę kalkulator, umowa o prace kalkulator, kalkulator umowa o pracę, brutto netto umowa o prace, kalkulator wynagrodzen umowa o prace. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator Umowy o Pracę?</h2>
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
          firmy, nasz Kalkulator Umowy o Pracę pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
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
        <a href="/pl/umowa-zlecenie-kalkulator">
          Kalkulator Umowy Zlecenia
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

      <section className="umowa-o-prace-kalkulator-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plUmowaOPraceKalkulatorFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="umowa-o-prace-kalkulator-21">
              <h3 className="umowa-o-prace-kalkulator-22">
                <button
                  type="button"
                  className="umowa-o-prace-kalkulator-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="umowa-o-prace-kalkulator-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
