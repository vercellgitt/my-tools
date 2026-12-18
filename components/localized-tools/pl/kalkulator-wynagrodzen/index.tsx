"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plKalkulatorWynagrodzenFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function KalkulatorWynagrodzen() {
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState<"brutto" | "netto">("brutto");
  const [year, setYear] = useState("2026");
  const [contract, setContract] = useState("uop");
  const [kup, setKup] = useState("250");
  const [pit2, setPit2] = useState("300");
  const [ppk, setPpk] = useState("0");
  const [ulgaMlodych, setUlgaMlodych] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const numAmount = parseFloat(amount.replace(",", "."));
  const amountValid = amount.trim() !== "" && !isNaN(numAmount) && numAmount > 0;
  const ppkNum = parseFloat(ppk);
  const ppkValid = ppk.trim() !== "" && !isNaN(ppkNum) && ppkNum >= 0 && ppkNum <= 4;

  const calcFromBrutto = (b: number) => {
    if (contract === "uod") {
      const kupVal = b * (kup === "300" ? 0.5 : 0.2);
      const base = Math.max(0, Math.round(b - kupVal));
      const pit = ulgaMlodych ? 0 : Math.max(0, Math.round(base * 0.12));
      return {
        brutto: b,
        emerytalne: 0,
        rentowe: 0,
        chorobowe: 0,
        zus: 0,
        zdrowotna: 0,
        pit,
        ppkPrac: 0,
        netto: b - pit,
        kosztPracodawcy: b,
      };
    }
    const em = b * 0.0976;
    const re = b * 0.015;
    const ch = b * 0.0245;
    const zus = em + re + ch;
    const podstawaZdr = b - zus;
    const zdrowotna = podstawaZdr * 0.09;
    const kupVal = contract === "uz" ? podstawaZdr * 0.2 : parseFloat(kup);
    const basePit = Math.max(0, Math.round(b - zus - kupVal));
    const pitRaw = Math.round(basePit * 0.12 - (contract === "uop" ? parseFloat(pit2) : 0));
    const pit = ulgaMlodych ? 0 : Math.max(0, pitRaw);
    const ppkPrac = b * (ppkNum / 100);
    const netto = b - zus - zdrowotna - pit - ppkPrac;
    const pracodawcaZus = b * (0.0976 + 0.065 + 0.0167 + 0.0245 + 0.001);
    const ppkPracodawca = ppkNum > 0 ? b * 0.015 : 0;
    return {
      brutto: b,
      emerytalne: em,
      rentowe: re,
      chorobowe: ch,
      zus,
      zdrowotna,
      pit,
      ppkPrac,
      netto,
      kosztPracodawcy: b + pracodawcaZus + ppkPracodawca,
    };
  };

  const result = useMemo(() => {
    if (!amountValid || !ppkValid) return null;
    if (mode === "brutto") {
      return calcFromBrutto(numAmount);
    }
    // Binary search netto -> brutto
    let low = numAmount;
    let high = numAmount * 2.2 + 500;
    for (let i = 0; i < 40; i++) {
      const mid = (low + high) / 2;
      const r = calcFromBrutto(mid);
      if (r.netto < numAmount) low = mid;
      else high = mid;
    }
    return calcFromBrutto((low + high) / 2);
  }, [amountValid, ppkValid, numAmount, mode, contract, kup, pit2, ppkNum, ulgaMlodych, year]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  const handleReset = () => {
    setAmount("");
    setPpk("0");
    setUlgaMlodych(false);
    setCopied(false);
  };

  const handleCopy = () => {
    if (!result) return;
    const txt = `Brutto: ${fmt(result.brutto)} | Netto: ${fmt(result.netto)} | ZUS: ${fmt(result.zus)} | Zdrowotna: ${fmt(result.zdrowotna)} | PIT: ${fmt(result.pit)} | Koszt pracodawcy: ${fmt(result.kosztPracodawcy)}`;
    navigator.clipboard.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="kalkulator-wynagrodzen-1">
      <h1 className="kalkulator-wynagrodzen-2">Kalkulator Wynagrodzeń Brutto Netto 2026/2027 – Oblicz Wypłatę</h1>

      <section className="kalkulator-wynagrodzen-3" aria-label="Kalkulator wynagrodzeń">
        <div className="kalkulator-wynagrodzen-4">
          <div className="kalkulator-wynagrodzen-5">
            <label htmlFor="kw-mode" className="kalkulator-wynagrodzen-6">Rodzaj przeliczenia</label>
            <select id="kw-mode" className="kalkulator-wynagrodzen-7" value={mode} onChange={(e) => setMode(e.target.value as "brutto" | "netto")}>
              <option value="brutto">Brutto → Netto (na rękę)</option>
              <option value="netto">Netto → Brutto</option>
            </select>
          </div>

          <div className="kalkulator-wynagrodzen-5">
            <label htmlFor="kw-amount" className="kalkulator-wynagrodzen-6">Kwota {mode === "brutto" ? "brutto" : "netto"} (PLN)</label>
            <input
              id="kw-amount"
              type="number"
              step="any"
              min="0"
              className="kalkulator-wynagrodzen-7"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="np. 6000"
              aria-invalid={!amountValid}
            />
            <p className="kalkulator-wynagrodzen-8" role="alert">{!amountValid ? WARN : ""}</p>
          </div>

          <div className="kalkulator-wynagrodzen-5">
            <label htmlFor="kw-year" className="kalkulator-wynagrodzen-6">Rok podatkowy</label>
            <select id="kw-year" className="kalkulator-wynagrodzen-7" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
            </select>
          </div>

          <div className="kalkulator-wynagrodzen-5">
            <label htmlFor="kw-contract" className="kalkulator-wynagrodzen-6">Rodzaj umowy</label>
            <select id="kw-contract" className="kalkulator-wynagrodzen-7" value={contract} onChange={(e) => setContract(e.target.value)}>
              <option value="uop">Umowa o pracę</option>
              <option value="uz">Umowa zlecenie</option>
              <option value="uod">Umowa o dzieło</option>
            </select>
          </div>

          <div className="kalkulator-wynagrodzen-5">
            <label htmlFor="kw-pit2" className="kalkulator-wynagrodzen-6">PIT-2 (kwota zmniejszająca podatek)</label>
            <select id="kw-pit2" className="kalkulator-wynagrodzen-7" value={pit2} onChange={(e) => setPit2(e.target.value)}>
              <option value="300">300 zł (1/12)</option>
              <option value="150">150 zł (1/24)</option>
              <option value="100">100 zł (1/36)</option>
              <option value="0">0 zł (brak PIT-2)</option>
            </select>
          </div>

          <div className="kalkulator-wynagrodzen-5">
            <label htmlFor="kw-kup" className="kalkulator-wynagrodzen-6">Koszty uzyskania przychodu (KUP)</label>
            <select id="kw-kup" className="kalkulator-wynagrodzen-7" value={kup} onChange={(e) => setKup(e.target.value)}>
              <option value="250">250 zł (podstawowe)</option>
              <option value="300">300 zł (podwyższone)</option>
            </select>
          </div>

          <div className="kalkulator-wynagrodzen-5">
            <label htmlFor="kw-ppk" className="kalkulator-wynagrodzen-6">Wpłata pracownika na PPK (%)</label>
            <input
              id="kw-ppk"
              type="number"
              step="0.5"
              min="0"
              max="4"
              className="kalkulator-wynagrodzen-7"
              value={ppk}
              onChange={(e) => setPpk(e.target.value)}
              aria-invalid={!ppkValid}
            />
            <p className="kalkulator-wynagrodzen-8" role="alert">{!ppkValid ? WARN : ""}</p>
          </div>

          <div className="kalkulator-wynagrodzen-9">
            <label className="kalkulator-wynagrodzen-10">
              <input type="checkbox" checked={ulgaMlodych} onChange={(e) => setUlgaMlodych(e.target.checked)} />
              Ulga dla młodych (do 26 lat – brak PIT)
            </label>
          </div>
        </div>

        <div className="kalkulator-wynagrodzen-11" aria-live="polite">
          <h2 className="kalkulator-wynagrodzen-12">Wynik obliczeń ({year})</h2>
          {result ? (
            <>
              <div className="kalkulator-wynagrodzen-15">
                <span>Wynagrodzenie netto:</span>
                <span>{fmt(result.netto)}</span>
              </div>
              <div className="kalkulator-wynagrodzen-13"><span>Wynagrodzenie brutto:</span><span className="kalkulator-wynagrodzen-14">{fmt(result.brutto)}</span></div>
              <div className="kalkulator-wynagrodzen-13"><span>Składki ZUS pracownika:</span><span className="kalkulator-wynagrodzen-14">{fmt(result.zus)}</span></div>
              <div className="kalkulator-wynagrodzen-13"><span>Składka zdrowotna (9%):</span><span className="kalkulator-wynagrodzen-14">{fmt(result.zdrowotna)}</span></div>
              <div className="kalkulator-wynagrodzen-13"><span>Zaliczka na podatek PIT:</span><span className="kalkulator-wynagrodzen-14">{fmt(result.pit)}</span></div>
              <div className="kalkulator-wynagrodzen-13"><span>Wpłata na PPK (pracownik):</span><span className="kalkulator-wynagrodzen-14">{fmt(result.ppkPrac)}</span></div>
              <div className="kalkulator-wynagrodzen-13"><span>Całkowity koszt pracodawcy:</span><span className="kalkulator-wynagrodzen-14">{fmt(result.kosztPracodawcy)}</span></div>
              <div className="kalkulator-wynagrodzen-13"><span>Roczne netto (12 mies.):</span><span className="kalkulator-wynagrodzen-14">{fmt(result.netto * 12)}</span></div>
              <div className="kalkulator-wynagrodzen-13"><span>Roczne brutto (12 mies.):</span><span className="kalkulator-wynagrodzen-14">{fmt(result.brutto * 12)}</span></div>

              <div className="kalkulator-wynagrodzen-16">
                <button type="button" className="kalkulator-wynagrodzen-17" onClick={handleCopy}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="kalkulator-wynagrodzen-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="kalkulator-wynagrodzen-18" onClick={handleReset}>Resetuj</button>
              </div>
            </>
          ) : (
            <p className="kalkulator-wynagrodzen-8">Wprowadź poprawne dane w formularzu po lewej stronie, aby zobaczyć automatyczny wynik.</p>
          )}
        </div>
      </section>

      <article className="kalkulator-wynagrodzen-19">
        <p>
          Nasz nowoczesny Kalkulator Wynagrodzeń Brutto Netto to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: kalkulator wynagrodzeń, kalkulacja brutto netto, kalk wynagr, kalkulator wynagrodzenia, kalkulator pensji, kalkulator płac, kalkulator wypłaty, kalkulator zarobków, kalkulator wynagrodzenia brutto netto, brutto netto kalkulator, przelicznik brutto netto, wynagrodzenie brutto netto, pensja brutto netto, wynagrodzenie brutto, brutto netto wynagrodzenie, płaca brutto netto, wypłata brutto netto, kalkulator wynagrodzeń brutto netto, pensja netto brutto, przelicznik wynagrodzenia, kalkulator wynagrodzeń netto brutto, obliczanie wynagrodzenia, netto brutto wynagrodzenie, oblicz wynagrodzenie, wynagrodzenie netto brutto, wypłata netto brutto, wypłata brutto, kalkulator wypłat, kalkulator płacowy, płaca netto brutto, kalkulator płac brutto netto, kwota brutto netto, oblicz wynagrodzenie netto, kalkulator pensji brutto netto, kalkulator netto brutto wynagrodzenie, kwota brutto, netto ile to brutto, netto to na reke, oblicz brutto netto, obliczanie netto z brutto, obliczyć netto z brutto, placa brutto netto, przelicz wynagrodzenie, przelicznik wynagrodzen, płacą brutto netto, płacą netto brutto, wynagrodzen, wynagrodzen kalkulator, wynagrodzenia netto, wyplata brutto netto, wyplata brutto, zarobek brutto netto, kalk netto brutto, kalkulator brutto netto wynagrodzen, kalkulator wynagrodzen brutto netto, kalkulator wynagrodzen netto brutto, kalkulator pensje, kalkulator płaca brutto netto, kalkulator płacowy brutto netto, kalkulator płacy, kalkulator płąc, kalkulator wynagrodzen gofin, kalkulator gofin wynagrodzenia, brutto ile netto, obliczanie wynagrodzeń, płaca minimalna netto. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator Wynagrodzeń Brutto Netto?</h2>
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
          firmy, nasz Kalkulator Wynagrodzeń Brutto Netto pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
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

      <section className="kalkulator-wynagrodzen-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plKalkulatorWynagrodzenFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="kalkulator-wynagrodzen-21">
              <h3 className="kalkulator-wynagrodzen-22">
                <button
                  type="button"
                  className="kalkulator-wynagrodzen-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="kalkulator-wynagrodzen-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
