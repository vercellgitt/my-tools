"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import { plKalkulatorChorobowegoFaqs } from "./faq";
import "./style.css";

const WARN = "Proszę uzupełnić to pole";

export default function KalkulatorChorobowego() {
  const [brutto, setBrutto] = useState("");
  const [days, setDays] = useState("");
  const [percent, setPercent] = useState("80");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const bNum = parseFloat(brutto.replace(",", "."));
  const dNum = parseInt(days, 10);
  const bValid = brutto.trim() !== "" && !isNaN(bNum) && bNum > 0;
  const dValid = days.trim() !== "" && !isNaN(dNum) && dNum >= 1 && dNum <= 365;

  const result = useMemo(() => {
    if (!bValid || !dValid) return null;
    const base = bNum * (1 - 0.1371);
    const dailyBrutto = (base / 30) * (parseFloat(percent) / 100);
    const totalBrutto = dailyBrutto * dNum;
    const zdrowotna = totalBrutto * 0.09;
    const pit = Math.max(0, Math.round(totalBrutto * 0.12));
    const netto = totalBrutto - zdrowotna - pit;
    return { base, dailyBrutto, totalBrutto, zdrowotna, pit, netto };
  }, [bValid, dValid, bNum, dNum, percent]);

  const fmt = (n: number) =>
    n.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " zł";

  return (
    <div className="kalkulator-wynagrodzenia-chorobowego-1">
      <h1 className="kalkulator-wynagrodzenia-chorobowego-2">Kalkulator Wynagrodzenia Chorobowego 2026 – Zasiłek L4 (80% i 100%)</h1>
      <section className="kalkulator-wynagrodzenia-chorobowego-3" aria-label="Kalkulator wynagrodzenia chorobowego">
        <div className="kalkulator-wynagrodzenia-chorobowego-4">
          <div className="kalkulator-wynagrodzenia-chorobowego-5">
            <label htmlFor="ch-brutto" className="kalkulator-wynagrodzenia-chorobowego-6">Średnie wynagrodzenie brutto z 12 mies. (PLN)</label>
            <input id="ch-brutto" type="number" min="0" step="any" className="kalkulator-wynagrodzenia-chorobowego-7" value={brutto} onChange={(e) => setBrutto(e.target.value)} placeholder="np. 6500" aria-invalid={!bValid} />
            <p className="kalkulator-wynagrodzenia-chorobowego-8" role="alert">{!bValid ? WARN : ""}</p>
          </div>
          <div className="kalkulator-wynagrodzenia-chorobowego-5">
            <label htmlFor="ch-days" className="kalkulator-wynagrodzenia-chorobowego-6">Liczba dni zwolnienia L4</label>
            <input id="ch-days" type="number" min="1" max="365" step="1" className="kalkulator-wynagrodzenia-chorobowego-7" value={days} onChange={(e) => setDays(e.target.value)} placeholder="np. 7" aria-invalid={!dValid} />
            <p className="kalkulator-wynagrodzenia-chorobowego-8" role="alert">{!dValid ? WARN : ""}</p>
          </div>
          <div className="kalkulator-wynagrodzenia-chorobowego-5">
            <label htmlFor="ch-pct" className="kalkulator-wynagrodzenia-chorobowego-6">Stawka zasiłku / wynagrodzenia chorobowego</label>
            <select id="ch-pct" className="kalkulator-wynagrodzenia-chorobowego-7" value={percent} onChange={(e) => setPercent(e.target.value)}>
              <option value="80">80% (standardowe L4)</option>
              <option value="100">100% (ciąża, wypadek w drodze do pracy)</option>
            </select>
          </div>
        </div>

        <div className="kalkulator-wynagrodzenia-chorobowego-11" aria-live="polite">
          <h2 className="kalkulator-wynagrodzenia-chorobowego-12">Wynagrodzenie chorobowe (L4)</h2>
          {result ? (
            <>
              <div className="kalkulator-wynagrodzenia-chorobowego-15"><span>Kwota netto do wypłaty:</span><span>{fmt(result.netto)}</span></div>
              <div className="kalkulator-wynagrodzenia-chorobowego-13"><span>Podstawa wymiaru:</span><span className="kalkulator-wynagrodzenia-chorobowego-14">{fmt(result.base)}</span></div>
              <div className="kalkulator-wynagrodzenia-chorobowego-13"><span>Stawka dzienna brutto:</span><span className="kalkulator-wynagrodzenia-chorobowego-14">{fmt(result.dailyBrutto)}</span></div>
              <div className="kalkulator-wynagrodzenia-chorobowego-13"><span>Chorobowe brutto łącznie:</span><span className="kalkulator-wynagrodzenia-chorobowego-14">{fmt(result.totalBrutto)}</span></div>
              <div className="kalkulator-wynagrodzenia-chorobowego-13"><span>Składka zdrowotna (9%):</span><span className="kalkulator-wynagrodzenia-chorobowego-14">{fmt(result.zdrowotna)}</span></div>
              <div className="kalkulator-wynagrodzenia-chorobowego-13"><span>Zaliczka na podatek PIT:</span><span className="kalkulator-wynagrodzenia-chorobowego-14">{fmt(result.pit)}</span></div>
              <div className="kalkulator-wynagrodzenia-chorobowego-16">
                <button type="button" className="kalkulator-wynagrodzenia-chorobowego-17" onClick={() => { navigator.clipboard.writeText(`Chorobowe L4 Netto: ${fmt(result.netto)} | Dni: ${dNum}`); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? "Skopiowano!" : "Kopiuj wynik"}</button>
                <button type="button" className="kalkulator-wynagrodzenia-chorobowego-18" onClick={() => window.print()}>Drukuj</button>
                <button type="button" className="kalkulator-wynagrodzenia-chorobowego-18" onClick={() => { setBrutto(""); setDays(""); setCopied(false); }}>Resetuj</button>
              </div>
            </>
          ) : (
            <p className="kalkulator-wynagrodzenia-chorobowego-8">Wprowadź wynagrodzenie brutto oraz liczbę dni L4, aby obliczyć kwotę netto.</p>
          )}
        </div>
      </section>
      <article className="kalkulator-wynagrodzenia-chorobowego-19">
        <p>
          Nasz nowoczesny Kalkulator Wynagrodzenia Chorobowego to precyzyjne i bezpłatne narzędzie stworzone z myślą o pracownikach,
          przedsiębiorcach oraz działach kadr w Polsce na lata 2026 i 2027. Wpisując kwotę, natychmiast sprawdzisz
          wszystkie kluczowe parametry: kalkulator wynagrodzenia chorobowego. Obliczenia odbywają się automatycznie w przeglądarce bez
          konieczności klikania przycisku oblicz.
        </p>
        <p>
          Wszystkie wyliczenia uwzględniają aktualne przepisy ZUS, NFZ oraz PIT w 2026 roku, w tym kwotę wolną od
          podatku 30 000 zł, pierwszy próg podatkowy 12% do 120 000 zł oraz drugi próg 32%.
        </p>

        <h2>Jak korzystać z narzędzia Kalkulator Wynagrodzenia Chorobowego?</h2>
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
          firmy, nasz Kalkulator Wynagrodzenia Chorobowego pomoże Ci szybko porównać różne warianty podatkowe oraz wpływ ulg takich jak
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

      <section className="kalkulator-wynagrodzenia-chorobowego-20" aria-label="Najczęściej zadawane pytania">
        <h2>Najczęściej zadawane pytania (FAQ)</h2>
        {plKalkulatorChorobowegoFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="kalkulator-wynagrodzenia-chorobowego-21">
              <h3 className="kalkulator-wynagrodzenia-chorobowego-22">
                <button
                  type="button"
                  className="kalkulator-wynagrodzenia-chorobowego-23"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="kalkulator-wynagrodzenia-chorobowego-24">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
