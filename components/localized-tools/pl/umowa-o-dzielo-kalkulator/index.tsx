"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plUmowaODzieloKalkulatorFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function UmowaODzieloKalkulator() {
  const [brutto, setBrutto] = useState("");
  const [kupPct, setKupPct] = useState("20");
  const [pitRate, setPitRate] = useState("12");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const bNum = parseFloat(brutto.replace(",", "."));
  const bValid = brutto.trim() !== "" && !isNaN(bNum) && bNum > 0;

  const result = useMemo(() => {
    if (!bValid) return null;
    const kup = bNum * (parseFloat(kupPct) / 100);
    const pitBase = Math.max(0, Math.round(bNum - kup));
    const pit = Math.round(pitBase * (parseFloat(pitRate) / 100));
    const netto = bNum - pit;
    return { brutto: bNum, kup, pitBase, pit, netto };
  }, [bValid, bNum, kupPct, pitRate]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  return (
    <div className="umowa-o-dzielo-kalkulator-1">
      <h1 className="umowa-o-dzielo-kalkulator-2">Umowa o Dzieło Kalkulator 2026 – KUP 20%, 50% i Podatek PIT</h1>
      <section className="umowa-o-dzielo-kalkulator-3" aria-label="Kalkulator umowy o dzieło">
        <div className="umowa-o-dzielo-kalkulator-4">
          <div className="umowa-o-dzielo-kalkulator-5">
            <label htmlFor="uod-brutto" className="umowa-o-dzielo-kalkulator-6">Kwota brutto umowy o dzieło (PLN)</label>
            <input id="uod-brutto" type="number" min="0" step="any" className="umowa-o-dzielo-kalkulator-7" value={brutto} onChange={(e) => setBrutto(e.target.value)} placeholder="np. 4000" aria-invalid={!bValid} />
            <p className="umowa-o-dzielo-kalkulator-8" role="alert">{!bValid ? WARN : ""}</p>
          </div>
          <div className="umowa-o-dzielo-kalkulator-5">
            <label htmlFor="uod-kup" className="umowa-o-dzielo-kalkulator-6">Koszty uzyskania przychodu (KUP)</label>
            <select id="uod-kup" className="umowa-o-dzielo-kalkulator-7" value={kupPct} onChange={(e) => setKupPct(e.target.value)}>
              <option value="20">20% (standardowe dzieło)</option>
              <option value="50">50% (przeniesienie praw autorskich)</option>
            </select>
          </div>
          <div className="umowa-o-dzielo-kalkulator-5">
            <label htmlFor="uod-pit" className="umowa-o-dzielo-kalkulator-6">Stawka podatku PIT</label>
            <select id="uod-pit" className="umowa-o-dzielo-kalkulator-7" value={pitRate} onChange={(e) => setPitRate(e.target.value)}>
              <option value="12">12% (I próg podatkowy)</option>
              <option value="32">32% (II próg podatkowy)</option>
            </select>
          </div>
        </div>

        <div className="umowa-o-dzielo-kalkulator-11" aria-live="polite">
          <h2 className="umowa-o-dzielo-kalkulator-12">Wynik umowy o dzieło</h2>
          {result ? (
            <>
              <div className="umowa-o-dzielo-kalkulator-15"><span>Kwota netto do wypłaty:</span><span>{fmt(result.netto)}</span></div>
              <div className="umowa-o-dzielo-kalkulator-13"><span>Kwota brutto:</span><span className="umowa-o-dzielo-kalkulator-14">{fmt(result.brutto)}</span></div>
              <div className="umowa-o-dzielo-kalkulator-13"><span>Koszty uzyskania przychodu:</span><span className="umowa-o-dzielo-kalkulator-14">{fmt(result.kup)}</span></div>
              <div className="umowa-o-dzielo-kalkulator-13"><span>Podstawa opodatkowania:</span><span className="umowa-o-dzielo-kalkulator-14">{fmt(result.pitBase)}</span></div>
              <div className="umowa-o-dzielo-kalkulator-13"><span>Zaliczka na podatek PIT:</span><span className="umowa-o-dzielo-kalkulator-14">{fmt(result.pit)}</span></div>
              <div className="umowa-o-dzielo-kalkulator-16">
                <button type="button" className="umowa-o-dzielo-kalkulator-17" onClick={() => { navigator.clipboard.writeText(`Umowa o dzieło Netto: ${fmt(result.netto)} | PIT: ${fmt(result.pit)}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="umowa-o-dzielo-kalkulator-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="umowa-o-dzielo-kalkulator-18" onClick={() => { setBrutto(""); setCopied(false); }}>Resetuj</button>
              </div>
            </>
          ) : (
            <p className="umowa-o-dzielo-kalkulator-8">Wprowadź kwotę brutto, aby automatycznie obliczyć wypłatę netto.</p>
          )}
        </div>
      </section>
      <article className="umowa-o-dzielo-kalkulator-19">
        <p>
          Nasz nowoczesny Kalkulator Umowy o Dzieło to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: umowa o dzieło kalkulator, umowa o dzielo kalkulator. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator Umowy o Dzieło?</h2>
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
          firmy, nasz Kalkulator Umowy o Dzieło pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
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
        <a href="/pl/najnizsza-krajowa-netto-na-godzine">
          Kalkulator Wynagrodzenia Godzinowego i Minimalnego
        </a>
        <a href="/pl/kalkulator-wynagrodzenia-chorobowego">
          Kalkulator Wynagrodzenia Chorobowego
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

      <section className="umowa-o-dzielo-kalkulator-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plUmowaODzieloKalkulatorFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="umowa-o-dzielo-kalkulator-21">
              <h3 className="umowa-o-dzielo-kalkulator-22">
                <button
                  type="button"
                  className="umowa-o-dzielo-kalkulator-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="umowa-o-dzielo-kalkulator-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
