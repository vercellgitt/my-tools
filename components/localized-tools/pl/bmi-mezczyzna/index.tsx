'use client';

import React, { useEffect, useMemo, useState } from 'react';
import DOMPurify from 'isomorphic-dompurify';
import { plBmiMezczyznaFaqs } from './faq';
import './style.css';

type Sex = '' | 'female' | 'male';

interface HistoryEntry {
  date: string;
  bmi: string;
  category: string;
}

const WARNING_MSG = 'Proszę uzupełnić swoje dane wejściowe';

export default function plBmiMezczyznaTool() {
  const [age, setAge] = useState<string>('');
  const [sex, setSex] = useState<Sex>('');
  const [heightCm, setHeightCm] = useState<string>('');
  const [weightKg, setWeightKg] = useState<string>('');
  const [waistCm, setWaistCm] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const storageKey = 'pl_bmi_history_bmi-mezczyzna';

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as HistoryEntry[];
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, [storageKey]);

  const ageNum = Number(age);
  const heightNum = Number(heightCm);
  const weightNum = Number(weightKg);
  const waistNum = Number(waistCm);

  const ageValid = age.trim() !== '' && Number.isFinite(ageNum) && ageNum >= 2 && ageNum <= 120;
  const sexValid = sex === 'female' || sex === 'male';
  const heightValid = heightCm.trim() !== '' && Number.isFinite(heightNum) && heightNum >= 50 && heightNum <= 250;
  const weightValid = weightKg.trim() !== '' && Number.isFinite(weightNum) && weightNum >= 5 && weightNum <= 350;

  const isComplete = ageValid && sexValid && heightValid && weightValid;

  const calculation = useMemo(() => {
    if (!isComplete) return null;
    const hMeters = heightNum / 100;
    const bmi = weightNum / (hMeters * hMeters);
    const minIdeal = 18.5 * hMeters * hMeters;
    const maxIdeal = 24.9 * hMeters * hMeters;
    const devine =
      sex === 'male'
        ? 50 + 2.3 * Math.max(0, (heightNum - 152.4) / 2.54)
        : 45.5 + 2.3 * Math.max(0, (heightNum - 152.4) / 2.54);
    const robinson =
      sex === 'male'
        ? 52 + 1.9 * Math.max(0, (heightNum - 152.4) / 2.54)
        : 49 + 1.7 * Math.max(0, (heightNum - 152.4) / 2.54);

    let category = 'Prawidłowa masa ciała';
    if (bmi < 18.5) category = 'Niedowaga';
    else if (bmi >= 25 && bmi < 30) category = 'Nadwaga';
    else if (bmi >= 30) category = 'Otyłość';

    const whtr =
      waistCm.trim() !== '' && Number.isFinite(waistNum) && waistNum > 0
        ? waistNum / heightNum
        : null;

    const deltaKg =
      weightNum > maxIdeal
        ? -(weightNum - maxIdeal)
        : weightNum < minIdeal
          ? minIdeal - weightNum
          : 0;

    const estWeeks = Math.ceil(Math.abs(deltaKg) / 0.5);

    return {
      bmi,
      category,
      minIdeal,
      maxIdeal,
      devine,
      robinson,
      whtr,
      deltaKg,
      estWeeks,
    };
  }, [isComplete, ageNum, heightNum, weightNum, waistCm, waistNum, sex]);

  useEffect(() => {
    if (!calculation) return;
    const entry: HistoryEntry = {
      date: new Date().toLocaleDateString('pl-PL'),
      bmi: calculation.bmi.toFixed(1),
      category: calculation.category,
    };
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 5);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, [calculation, storageKey]);

  const handleReset = () => {
    setAge('');
    setSex('');
    setHeightCm('');
    setWeightKg('');
    setWaistCm('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!calculation) return;
    const text = `BMI: ${calculation.bmi.toFixed(1)} (${calculation.category}), zakres: ${calculation.minIdeal.toFixed(1)}–${calculation.maxIdeal.toFixed(1)} kg`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const sanitizedLinks = DOMPurify.sanitize(`
    <a href="/pl/kalkulator-daty">Kalkulator Daty</a>
        <a href="/pl/kalkulator-czasu">Kalkulator Czasu</a>
        <a href="/pl/kalkulator-godzin-pracy">Kalkulator Godzin Pracy</a>
        <a href="/pl/kalkulator-wynagrodzen">Kalkulator Wynagrodzeń</a>
        <a href="/pl/umowa-o-prace-kalkulator">Umowa o Pracę – Kalkulator</a>
        <a href="/pl/umowa-zlecenie-kalkulator">Umowa Zlecenie – Kalkulator</a>
        <a href="/pl/kalkulator-b2b">Kalkulator B2B</a>
        <a href="/pl/kalkulator-wynagrodzen-koszt-pracodawcy">Kalkulator Wynagrodzeń – Koszt Pracodawcy</a>
        <a href="/pl/kalkulator-wynagrodzenia-chorobowego">Kalkulator Wynagrodzenia Chorobowego</a>
        <a href="/pl/umowa-o-dzielo-kalkulator">Umowa o Dzieło – Kalkulator</a>
        <a href="/pl/kalkulator-bmi">Kalkulator BMI – Oblicz wskaźnik masy ciała online</a>
        <a href="/pl/kalkulator-bmi-dla-dzieci">Kalkulator BMI dla dzieci i młodzieży – Siatki centylowe</a>
        <a href="/pl/kalkulator-bmi-dla-kobiet">Kalkulator BMI dla kobiet – Normy i proporcje ciała</a>
        <a href="/pl/prawidlowa-waga-do-wzrostu-i-wieku-kalkulator">Prawidłowa waga do wzrostu i wieku kalkulator</a>
  `);

  return (
    <section className="bmi-mezczyzna-1" aria-label="BMI mężczyzna – Kalkulator BMI dla mężczyzn">
      <h1 className="bmi-mezczyzna-2">BMI mężczyzna – Kalkulator BMI dla mężczyzn</h1>

      <div className="bmi-mezczyzna-3">
        <div className="bmi-mezczyzna-4">
          <div className="bmi-mezczyzna-5">
            <label htmlFor="bmi-mezczyzna-age" className="bmi-mezczyzna-6">
              Wiek (lata)
            </label>
            <input
              id="bmi-mezczyzna-age"
              type="number"
              min={2}
              max={120}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="bmi-mezczyzna-7"
              aria-invalid={!ageValid}
              aria-describedby="bmi-mezczyzna-age-err"
            />
            {!ageValid && (
              <p id="bmi-mezczyzna-age-err" role="alert" className="bmi-mezczyzna-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="bmi-mezczyzna-5">
            <label htmlFor="bmi-mezczyzna-sex" className="bmi-mezczyzna-6">
              Płeć
            </label>
            <select
              id="bmi-mezczyzna-sex"
              value={sex}
              onChange={(e) => setSex(e.target.value as Sex)}
              className="bmi-mezczyzna-8"
              aria-invalid={!sexValid}
              aria-describedby="bmi-mezczyzna-sex-err"
            >
              <option value="">Wybierz</option>
              <option value="female">Kobieta</option>
              <option value="male">Mężczyzna</option>
            </select>
            {!sexValid && (
              <p id="bmi-mezczyzna-sex-err" role="alert" className="bmi-mezczyzna-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="bmi-mezczyzna-5">
            <label htmlFor="bmi-mezczyzna-height" className="bmi-mezczyzna-6">
              Wzrost (cm)
            </label>
            <input
              id="bmi-mezczyzna-height"
              type="number"
              min={50}
              max={250}
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className="bmi-mezczyzna-7"
              aria-invalid={!heightValid}
              aria-describedby="bmi-mezczyzna-height-err"
            />
            {!heightValid && (
              <p id="bmi-mezczyzna-height-err" role="alert" className="bmi-mezczyzna-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="bmi-mezczyzna-5">
            <label htmlFor="bmi-mezczyzna-weight" className="bmi-mezczyzna-6">
              Masa ciała (kg)
            </label>
            <input
              id="bmi-mezczyzna-weight"
              type="number"
              min={5}
              max={350}
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="bmi-mezczyzna-7"
              aria-invalid={!weightValid}
              aria-describedby="bmi-mezczyzna-weight-err"
            />
            {!weightValid && (
              <p id="bmi-mezczyzna-weight-err" role="alert" className="bmi-mezczyzna-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="bmi-mezczyzna-5">
            <label htmlFor="bmi-mezczyzna-waist" className="bmi-mezczyzna-6">
              Obwód talii (cm, opcjonalnie)
            </label>
            <input
              id="bmi-mezczyzna-waist"
              type="number"
              min={30}
              max={220}
              value={waistCm}
              onChange={(e) => setWaistCm(e.target.value)}
              className="bmi-mezczyzna-7"
            />
          </div>
        </div>

        {calculation && (
          <div className="bmi-mezczyzna-10" aria-live="polite">
            <p>
              <strong>BMI:</strong> {calculation.bmi.toFixed(1)} — <strong>{calculation.category}</strong>
            </p>
            <p>
              <strong>Zakres referencyjny masy ciała:</strong> {calculation.minIdeal.toFixed(1)}–{calculation.maxIdeal.toFixed(1)} kg
            </p>
            <p>
              <strong>Formuły porównawcze:</strong> Devine {calculation.devine.toFixed(1)} kg | Robinson {calculation.robinson.toFixed(1)} kg
            </p>
            {calculation.whtr !== null && (
              <p>
                <strong>WHtR:</strong> {calculation.whtr.toFixed(2)} ({calculation.whtr >= 0.5 ? 'Podwyższone ryzyko centralne' : 'W normie'})
              </p>
            )}
            <p>
              <strong>Szacowany cel i czas (0,5 kg/tydzień):</strong> {calculation.deltaKg.toFixed(1)} kg (~{calculation.estWeeks} tyg.)
            </p>

            <div className="bmi-mezczyzna-11">
              <button type="button" onClick={handleCopy} className="bmi-mezczyzna-12">
                {copied ? 'Skopiowano' : 'Kopiuj wynik'}
              </button>
              <button type="button" onClick={() => window.print()} className="bmi-mezczyzna-12">
                Drukuj podsumowanie
              </button>
              <button type="button" onClick={handleReset} className="bmi-mezczyzna-12">
                Wyczyść
              </button>
            </div>

            {history.length > 0 && (
              <p>
                <strong>Ostatnie pomiary (lokalnie):</strong> {history.map((h) => `${h.date}: ${h.bmi}`).join(' | ')}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="bmi-mezczyzna-13">
        <p className="bmi-mezczyzna-15">
          BMI mężczyzna, kalkulator BMI mężczyzn, kalkulator BMI mezczyzn, oblicz BMI mężczyzny, wskaźnik WHtR mężczyzn — automatyczne narzędzie online działające bez przycisku obliczania. Wpisz wzrost, masę ciała, wiek oraz płeć, aby natychmiast zobaczyć wynik i zakres referencyjny.
        </p>
        <p className="bmi-mezczyzna-15">
          Zawiera również orientacyjne porównanie z formułami Devine i Robinsona, wskaźnik WHtR po podaniu talii oraz lokalną historię w przeglądarce.
        </p>

        <img
          src="/images/pl-bmi-chart.svg"
          alt="Schemat zakresu wskaźnika BMI i proporcji ciała"
          className="bmi-mezczyzna-16"
        />

        <h2 className="bmi-mezczyzna-14">Jak korzystać z narzędzia: BMI mężczyzna</h2>
        <p className="bmi-mezczyzna-15">
          Uzupełnij kolejno wiek, płeć, wzrost oraz masę ciała. Dopóki dane są niepełne, pod każdym polem widnieje komunikat: Proszę uzupełnić swoje dane wejściowe.
        </p>
        <p className="bmi-mezczyzna-15">
          Po wpisaniu poprawnych wartości wynik przelicza się automatycznie, a ostrzeżenia znikają.
        </p>

        <h2 className="bmi-mezczyzna-14">Kluczowe funkcje i słowa kluczowe</h2>
        <p className="bmi-mezczyzna-15">
          Obsługiwane frazy: BMI mężczyzna, kalkulator BMI mężczyzn, kalkulator BMI mezczyzn, oblicz BMI mężczyzny, wskaźnik WHtR mężczyzn, normy BMI mężczyzn.
        </p>
        <p className="bmi-mezczyzna-15">
          Wbudowane funkcje wspierają kopiowanie podsumowania, drukowanie oraz kontrolę dostępności.
        </p>

        <h2 className="bmi-mezczyzna-14">Przykłady zastosowania w praktyce</h2>
        <p className="bmi-mezczyzna-15">
          Sprawdź punkt wyjścia przed rozpoczęciem treningu siłowego, redukcji lub konsultacji dietetycznej.
        </p>
        <p className="bmi-mezczyzna-15">
          Porównuj trendy co kilka tygodni zamiast pojedynczego pomiaru dziennego.
        </p>

        <h2 className="bmi-mezczyzna-14">Ograniczenia i bezpieczeństwo zdrowotne</h2>
        <p className="bmi-mezczyzna-15">
          Wskaźnik nie uwzględnia bezpośrednio gęstości kości ani tkanki mięśniowej, dlatego traktuj go jako materiał informacyjny.
        </p>
        <p className="bmi-mezczyzna-15">
          W razie dolegliwości lub wątpliwości skonsultuj się z lekarzem.
        </p>
      </div>

      <div className="maintenance-1">
        <p>Te kalkulatory również mogą być przydatne:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="bmi-mezczyzna-17">
        {plBmiMezczyznaFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="bmi-mezczyzna-18">
              <h3 className="bmi-mezczyzna-19">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="bmi-mezczyzna-20"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="bmi-mezczyzna-21">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
