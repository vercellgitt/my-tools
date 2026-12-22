'use client';

import React, { useEffect, useMemo, useState } from 'react';
import DOMPurify from 'isomorphic-dompurify';
import { plKalkulatorBmiDlaDzieciFaqs } from './faq';
import './style.css';

type Sex = '' | 'female' | 'male';

interface HistoryEntry {
  date: string;
  bmi: string;
  category: string;
}

const WARNING_MSG = 'Proszę uzupełnić swoje dane wejściowe';

export default function plKalkulatorBmiDlaDzieciTool() {
  const [age, setAge] = useState<string>('');
  const [sex, setSex] = useState<Sex>('');
  const [heightCm, setHeightCm] = useState<string>('');
  const [weightKg, setWeightKg] = useState<string>('');
  const [waistCm, setWaistCm] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const storageKey = 'pl_bmi_history_kalkulator-bmi-dla-dzieci';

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
        <a href="/pl/kalkulator-bmi-dla-kobiet">Kalkulator BMI dla kobiet – Normy i proporcje ciała</a>
        <a href="/pl/bmi-mezczyzna">BMI mężczyzna – Kalkulator BMI dla mężczyzn</a>
        <a href="/pl/prawidlowa-waga-do-wzrostu-i-wieku-kalkulator">Prawidłowa waga do wzrostu i wieku kalkulator</a>
  `);

  return (
    <section className="kalkulator-bmi-dla-dzieci-1" aria-label="Kalkulator BMI dla dzieci i młodzieży – Siatki centylowe">
      <h1 className="kalkulator-bmi-dla-dzieci-2">Kalkulator BMI dla dzieci i młodzieży – Siatki centylowe</h1>

      <div className="kalkulator-bmi-dla-dzieci-3">
        <div className="kalkulator-bmi-dla-dzieci-4">
          <div className="kalkulator-bmi-dla-dzieci-5">
            <label htmlFor="kalkulator-bmi-dla-dzieci-age" className="kalkulator-bmi-dla-dzieci-6">
              Wiek dziecka (lata, 2–18)
            </label>
            <input
              id="kalkulator-bmi-dla-dzieci-age"
              type="number"
              min={2}
              max={120}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="kalkulator-bmi-dla-dzieci-7"
              aria-invalid={!ageValid}
              aria-describedby="kalkulator-bmi-dla-dzieci-age-err"
            />
            {!ageValid && (
              <p id="kalkulator-bmi-dla-dzieci-age-err" role="alert" className="kalkulator-bmi-dla-dzieci-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="kalkulator-bmi-dla-dzieci-5">
            <label htmlFor="kalkulator-bmi-dla-dzieci-sex" className="kalkulator-bmi-dla-dzieci-6">
              Płeć
            </label>
            <select
              id="kalkulator-bmi-dla-dzieci-sex"
              value={sex}
              onChange={(e) => setSex(e.target.value as Sex)}
              className="kalkulator-bmi-dla-dzieci-8"
              aria-invalid={!sexValid}
              aria-describedby="kalkulator-bmi-dla-dzieci-sex-err"
            >
              <option value="">Wybierz</option>
              <option value="female">Kobieta</option>
              <option value="male">Mężczyzna</option>
            </select>
            {!sexValid && (
              <p id="kalkulator-bmi-dla-dzieci-sex-err" role="alert" className="kalkulator-bmi-dla-dzieci-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="kalkulator-bmi-dla-dzieci-5">
            <label htmlFor="kalkulator-bmi-dla-dzieci-height" className="kalkulator-bmi-dla-dzieci-6">
              Wzrost (cm)
            </label>
            <input
              id="kalkulator-bmi-dla-dzieci-height"
              type="number"
              min={50}
              max={250}
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className="kalkulator-bmi-dla-dzieci-7"
              aria-invalid={!heightValid}
              aria-describedby="kalkulator-bmi-dla-dzieci-height-err"
            />
            {!heightValid && (
              <p id="kalkulator-bmi-dla-dzieci-height-err" role="alert" className="kalkulator-bmi-dla-dzieci-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="kalkulator-bmi-dla-dzieci-5">
            <label htmlFor="kalkulator-bmi-dla-dzieci-weight" className="kalkulator-bmi-dla-dzieci-6">
              Masa ciała (kg)
            </label>
            <input
              id="kalkulator-bmi-dla-dzieci-weight"
              type="number"
              min={5}
              max={350}
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="kalkulator-bmi-dla-dzieci-7"
              aria-invalid={!weightValid}
              aria-describedby="kalkulator-bmi-dla-dzieci-weight-err"
            />
            {!weightValid && (
              <p id="kalkulator-bmi-dla-dzieci-weight-err" role="alert" className="kalkulator-bmi-dla-dzieci-9">
                {WARNING_MSG}
              </p>
            )}
          </div>

          <div className="kalkulator-bmi-dla-dzieci-5">
            <label htmlFor="kalkulator-bmi-dla-dzieci-waist" className="kalkulator-bmi-dla-dzieci-6">
              Obwód talii (cm, opcjonalnie)
            </label>
            <input
              id="kalkulator-bmi-dla-dzieci-waist"
              type="number"
              min={30}
              max={220}
              value={waistCm}
              onChange={(e) => setWaistCm(e.target.value)}
              className="kalkulator-bmi-dla-dzieci-7"
            />
          </div>
        </div>

        {calculation && (
          <div className="kalkulator-bmi-dla-dzieci-10" aria-live="polite">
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

            <div className="kalkulator-bmi-dla-dzieci-11">
              <button type="button" onClick={handleCopy} className="kalkulator-bmi-dla-dzieci-12">
                {copied ? 'Skopiowano' : 'Kopiuj wynik'}
              </button>
              <button type="button" onClick={() => window.print()} className="kalkulator-bmi-dla-dzieci-12">
                Drukuj podsumowanie
              </button>
              <button type="button" onClick={handleReset} className="kalkulator-bmi-dla-dzieci-12">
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

      <div className="kalkulator-bmi-dla-dzieci-13">
        <p className="kalkulator-bmi-dla-dzieci-15">
          kalkulator BMI dla dzieci, kalkulator BMI dzieci, BMI dzieci kalkulator, kalkulator BMI dzieci i młodzieży, siatka centylowa BMI — automatyczne narzędzie online działające bez przycisku obliczania. Wpisz wzrost, masę ciała, wiek oraz płeć, aby natychmiast zobaczyć wynik i zakres referencyjny.
        </p>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Zawiera również orientacyjne porównanie z formułami Devine i Robinsona, wskaźnik WHtR po podaniu talii oraz lokalną historię w przeglądarce.
        </p>

        <img
          src="/images/pl-bmi-chart.svg"
          alt="Schemat zakresu wskaźnika BMI i proporcji ciała"
          className="kalkulator-bmi-dla-dzieci-16"
        />

        <h2 className="kalkulator-bmi-dla-dzieci-14">Jak korzystać z narzędzia: kalkulator BMI dla dzieci</h2>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Uzupełnij kolejno wiek, płeć, wzrost oraz masę ciała. Dopóki dane są niepełne, pod każdym polem widnieje komunikat: Proszę uzupełnić swoje dane wejściowe.
        </p>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Po wpisaniu poprawnych wartości wynik przelicza się automatycznie, a ostrzeżenia znikają.
        </p>

        <h2 className="kalkulator-bmi-dla-dzieci-14">Kluczowe funkcje i słowa kluczowe</h2>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Obsługiwane frazy: kalkulator BMI dla dzieci, kalkulator BMI dzieci, BMI dzieci kalkulator, kalkulator BMI dzieci i młodzieży, siatka centylowa BMI, wzrost i waga dziecka.
        </p>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Wbudowane funkcje wspierają kopiowanie podsumowania, drukowanie oraz kontrolę dostępności.
        </p>

        <h2 className="kalkulator-bmi-dla-dzieci-14">Przykłady zastosowania w praktyce</h2>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Sprawdź punkt wyjścia przed rozpoczęciem treningu siłowego, redukcji lub konsultacji dietetycznej.
        </p>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Porównuj trendy co kilka tygodni zamiast pojedynczego pomiaru dziennego.
        </p>

        <h2 className="kalkulator-bmi-dla-dzieci-14">Ograniczenia i bezpieczeństwo zdrowotne</h2>
        <p className="kalkulator-bmi-dla-dzieci-15">
          Wskaźnik nie uwzględnia bezpośrednio gęstości kości ani tkanki mięśniowej, dlatego traktuj go jako materiał informacyjny.
        </p>
        <p className="kalkulator-bmi-dla-dzieci-15">
          W razie dolegliwości lub wątpliwości skonsultuj się z lekarzem.
        </p>
      </div>

      <div className="maintenance-1">
        <p>Te kalkulatory również mogą być przydatne:</p>
        <p dangerouslySetInnerHTML={{ __html: sanitizedLinks }} />
      </div>

      <div className="kalkulator-bmi-dla-dzieci-17">
        {plKalkulatorBmiDlaDzieciFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.question} className="kalkulator-bmi-dla-dzieci-18">
              <h3 className="kalkulator-bmi-dla-dzieci-19">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="kalkulator-bmi-dla-dzieci-20"
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              {isOpen && (
                <div className="kalkulator-bmi-dla-dzieci-21">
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
