"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { daIdealvaegtBeregnerFaqs } from "./faq";
import "./style.css";

type UnitSystem = "metric" | "imperial";
type Gender = "" | "mand" | "kvinde";

export default function IdealvaegtBeregner() {
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [gender, setGender] = useState<Gender>("");
  const [age, setAge] = useState<string>("");
  const [heightCm, setHeightCm] = useState<string>("");
  const [heightFt, setHeightFt] = useState<string>("");
  const [heightIn, setHeightIn] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [weightLbs, setWeightLbs] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const genderError = gender === "" ? "Udfyld venligst dit input." : "";
  const ageNum = Number(age);
  const ageError =
    age.trim() === "" || !Number.isFinite(ageNum) || ageNum < 18 || ageNum > 120
      ? "Udfyld venligst dit input."
      : "";

  const heightInchesTotal = useMemo(() => {
    if (unit === "metric") {
      const cm = Number(heightCm);
      if (heightCm.trim() === "" || !Number.isFinite(cm) || cm < 120 || cm > 240) return null;
      return cm / 2.54;
    }
    const ft = Number(heightFt);
    const inch = heightIn.trim() === "" ? 0 : Number(heightIn);
    if (heightFt.trim() === "" || !Number.isFinite(ft) || !Number.isFinite(inch)) return null;
    const total = ft * 12 + inch;
    if (total < 47 || total > 95) return null;
    return total;
  }, [unit, heightCm, heightFt, heightIn]);

  const heightError = heightInchesTotal === null ? "Udfyld venligst dit input." : "";

  const currentKg = useMemo(() => {
    if (unit === "metric") {
      const kg = Number(weightKg);
      if (weightKg.trim() === "" || !Number.isFinite(kg) || kg < 30 || kg > 350) return null;
      return kg;
    }
    const lbs = Number(weightLbs);
    if (weightLbs.trim() === "" || !Number.isFinite(lbs) || lbs < 66 || lbs > 770) return null;
    return lbs * 0.45359237;
  }, [unit, weightKg, weightLbs]);

  const weightError = currentKg === null ? "Udfyld venligst dit input." : "";

  const fmt = (kg: number) =>
    unit === "metric" ? `${kg.toFixed(1)} kg` : `${(kg / 0.45359237).toFixed(1)} lbs`;

  const result = useMemo(() => {
    if (
      genderError ||
      ageError ||
      heightError ||
      weightError ||
      gender === "" ||
      heightInchesTotal === null ||
      currentKg === null
    ) {
      return null;
    }

    const heightM = heightInchesTotal * 0.0254;
    const inchesOver5Ft = Math.max(0, heightInchesTotal - 60);

    const devine = gender === "mand" ? 50.0 + 2.3 * inchesOver5Ft : 45.5 + 2.3 * inchesOver5Ft;
    const robinson = gender === "mand" ? 52.0 + 1.9 * inchesOver5Ft : 49.0 + 1.7 * inchesOver5Ft;
    const miller = gender === "mand" ? 56.2 + 1.41 * inchesOver5Ft : 53.1 + 1.36 * inchesOver5Ft;
    const hamwi = gender === "mand" ? 48.0 + 2.7 * inchesOver5Ft : 45.5 + 2.2 * inchesOver5Ft;
    const bmiMin = 18.5 * heightM * heightM;
    const bmiMax = 24.9 * heightM * heightM;
    const bmiTarget = 21.7 * heightM * heightM;
    const diff = currentKg - bmiTarget;

    const status =
      currentKg < bmiMin
        ? "Under det sunde interval"
        : currentKg > bmiMax
        ? "Over det sunde interval"
        : "Inden for det sunde interval";

    const statusColor =
      currentKg < bmiMin ? "#2563eb" : currentKg > bmiMax ? "#d97706" : "#16a34a";

    const spanMin = bmiMin * 0.85;
    const spanMax = bmiMax * 1.25;
    const indicatorPos = Math.max(0, Math.min(100, ((currentKg - spanMin) / (spanMax - spanMin)) * 100));

    return {
      devine,
      robinson,
      miller,
      hamwi,
      bmiMin,
      bmiMax,
      bmiTarget,
      diff,
      status,
      statusColor,
      indicatorPos,
    };
  }, [genderError, ageError, heightError, weightError, gender, heightInchesTotal, currentKg]);

  const handleReset = () => {
    setGender("");
    setAge("");
    setHeightCm("");
    setHeightFt("");
    setHeightIn("");
    setWeightKg("");
    setWeightLbs("");
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = `Idealvægt (BMI-mål): ${fmt(result.bmiTarget)} | Sundt interval: ${fmt(result.bmiMin)} - ${fmt(result.bmiMax)} | Devine: ${fmt(result.devine)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="idealvaegt-beregner-1">
      <h1 className="idealvaegt-beregner-2">Idealvægt Beregner – Beregn din idealvægt og sunde vægtinterval</h1>

      <section className="idealvaegt-beregner-3" aria-label="Idealvægt beregner værktøj">
        <div className="idealvaegt-beregner-4" role="group" aria-label="Vælg enhedssystem">
          <button
            type="button"
            className={`idealvaegt-beregner-5 ${unit === "metric" ? "idealvaegt-beregner-6" : ""}`}
            onClick={() => setUnit("metric")}
            aria-pressed={unit === "metric"}
          >
            Metrisk (cm / kg)
          </button>
          <button
            type="button"
            className={`idealvaegt-beregner-5 ${unit === "imperial" ? "idealvaegt-beregner-6" : ""}`}
            onClick={() => setUnit("imperial")}
            aria-pressed={unit === "imperial"}
          >
            Imperial (ft-in / lbs)
          </button>
        </div>

        <div className="idealvaegt-beregner-7">
          <div className="idealvaegt-beregner-8">
            <label htmlFor="ideal-gender" className="idealvaegt-beregner-9">
              Køn
            </label>
            <select
              id="ideal-gender"
              className="idealvaegt-beregner-10"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              aria-invalid={Boolean(genderError)}
            >
              <option value="">Vælg køn</option>
              <option value="mand">Mand</option>
              <option value="kvinde">Kvinde</option>
            </select>
            <p className="idealvaegt-beregner-11" role="alert">
              {genderError}
            </p>
          </div>

          <div className="idealvaegt-beregner-8">
            <label htmlFor="ideal-age" className="idealvaegt-beregner-9">
              Alder (år)
            </label>
            <input
              id="ideal-age"
              type="number"
              min="18"
              max="120"
              className="idealvaegt-beregner-10"
              placeholder="F.eks. 30"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              aria-invalid={Boolean(ageError)}
            />
            <p className="idealvaegt-beregner-11" role="alert">
              {ageError}
            </p>
          </div>

          {unit === "metric" ? (
            <div className="idealvaegt-beregner-8">
              <label htmlFor="ideal-height-cm" className="idealvaegt-beregner-9">
                Højde (cm)
              </label>
              <input
                id="ideal-height-cm"
                type="number"
                min="120"
                max="240"
                step="0.1"
                className="idealvaegt-beregner-10"
                placeholder="F.eks. 172"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                aria-invalid={Boolean(heightError)}
              />
              <p className="idealvaegt-beregner-11" role="alert">
                {heightError}
              </p>
            </div>
          ) : (
            <div className="idealvaegt-beregner-8">
              <span className="idealvaegt-beregner-9">Højde (ft / in)</span>
              <div className="idealvaegt-beregner-12">
                <input
                  id="ideal-height-ft"
                  aria-label="Højde i feet"
                  type="number"
                  min="4"
                  max="8"
                  className="idealvaegt-beregner-10"
                  placeholder="ft"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  aria-invalid={Boolean(heightError)}
                />
                <input
                  id="ideal-height-in"
                  aria-label="Højde i inches"
                  type="number"
                  min="0"
                  max="11"
                  className="idealvaegt-beregner-10"
                  placeholder="in"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  aria-invalid={Boolean(heightError)}
                />
              </div>
              <p className="idealvaegt-beregner-11" role="alert">
                {heightError}
              </p>
            </div>
          )}

          {unit === "metric" ? (
            <div className="idealvaegt-beregner-8">
              <label htmlFor="ideal-weight-kg" className="idealvaegt-beregner-9">
                Nuværende vægt (kg)
              </label>
              <input
                id="ideal-weight-kg"
                type="number"
                min="30"
                max="350"
                step="0.1"
                className="idealvaegt-beregner-10"
                placeholder="F.eks. 72"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                aria-invalid={Boolean(weightError)}
              />
              <p className="idealvaegt-beregner-11" role="alert">
                {weightError}
              </p>
            </div>
          ) : (
            <div className="idealvaegt-beregner-8">
              <label htmlFor="ideal-weight-lbs" className="idealvaegt-beregner-9">
                Nuværende vægt (lbs)
              </label>
              <input
                id="ideal-weight-lbs"
                type="number"
                min="66"
                max="770"
                step="0.1"
                className="idealvaegt-beregner-10"
                placeholder="F.eks. 158"
                value={weightLbs}
                onChange={(e) => setWeightLbs(e.target.value)}
                aria-invalid={Boolean(weightError)}
              />
              <p className="idealvaegt-beregner-11" role="alert">
                {weightError}
              </p>
            </div>
          )}
        </div>

        {result && (
          <div className="idealvaegt-beregner-13" aria-live="polite">
            <div className="idealvaegt-beregner-14">
              <p className="idealvaegt-beregner-15">Målvægt: {fmt(result.bmiTarget)}</p>
              <span
                className="idealvaegt-beregner-16"
                style={{ backgroundColor: result.statusColor }}
              >
                {result.status}
              </span>
            </div>

            <div className="idealvaegt-beregner-17" aria-label="Dynamisk vægtinterval indikator">
              <div
                className="idealvaegt-beregner-18"
                style={{ left: `${result.indicatorPos}%` }}
              />
            </div>
            <div className="idealvaegt-beregner-19">
              <span>Lav</span>
              <span>Min: {fmt(result.bmiMin)}</span>
              <span>Mål: {fmt(result.bmiTarget)}</span>
              <span>Maks: {fmt(result.bmiMax)}</span>
              <span>Høj</span>
            </div>

            <div className="idealvaegt-beregner-20">
              <div className="idealvaegt-beregner-21">
                <span className="idealvaegt-beregner-22">Minimum sund vægt</span>
                <span className="idealvaegt-beregner-23">{fmt(result.bmiMin)}</span>
              </div>
              <div className="idealvaegt-beregner-21">
                <span className="idealvaegt-beregner-22">Maksimum sund vægt</span>
                <span className="idealvaegt-beregner-23">{fmt(result.bmiMax)}</span>
              </div>
              <div className="idealvaegt-beregner-21">
                <span className="idealvaegt-beregner-22">BMI-baseret målvægt</span>
                <span className="idealvaegt-beregner-23">{fmt(result.bmiTarget)}</span>
              </div>
              <div className="idealvaegt-beregner-21">
                <span className="idealvaegt-beregner-22">Vægtforskel fra mål</span>
                <span className="idealvaegt-beregner-23">
                  {result.diff >= 0 ? `+${fmt(result.diff)}` : `-${fmt(Math.abs(result.diff))}`}
                </span>
              </div>
            </div>

            <div className="idealvaegt-beregner-24">
              <table className="idealvaegt-beregner-25">
                <thead>
                  <tr>
                    <th>Formel</th>
                    <th>Beregnet idealvægt</th>
                    <th>Forskel fra nuværende</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Devine (1974)</td>
                    <td>{fmt(result.devine)}</td>
                    <td>{currentKg! - result.devine >= 0 ? `+${fmt(currentKg! - result.devine)}` : `-${fmt(Math.abs(currentKg! - result.devine))}`}</td>
                  </tr>
                  <tr>
                    <td>Robinson (1983)</td>
                    <td>{fmt(result.robinson)}</td>
                    <td>{currentKg! - result.robinson >= 0 ? `+${fmt(currentKg! - result.robinson)}` : `-${fmt(Math.abs(currentKg! - result.robinson))}`}</td>
                  </tr>
                  <tr>
                    <td>Miller (1983)</td>
                    <td>{fmt(result.miller)}</td>
                    <td>{currentKg! - result.miller >= 0 ? `+${fmt(currentKg! - result.miller)}` : `-${fmt(Math.abs(currentKg! - result.miller))}`}</td>
                  </tr>
                  <tr>
                    <td>Hamwi (1964)</td>
                    <td>{fmt(result.hamwi)}</td>
                    <td>{currentKg! - result.hamwi >= 0 ? `+${fmt(currentKg! - result.hamwi)}` : `-${fmt(Math.abs(currentKg! - result.hamwi))}`}</td>
                  </tr>
                  <tr>
                    <td>Sundt BMI-interval (18,5–24,9)</td>
                    <td>
                      {fmt(result.bmiMin)} – {fmt(result.bmiMax)}
                    </td>
                    <td>{result.status}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="idealvaegt-beregner-26">
              <button type="button" className="idealvaegt-beregner-27" onClick={handleCopy}>
                {copied ? "Resultat kopieret" : "Kopiér resultat"}
              </button>
              <button type="button" className="idealvaegt-beregner-28" onClick={() => window.print()}>
                Udskriv
              </button>
              <button type="button" className="idealvaegt-beregner-28" onClick={handleReset}>
                Nulstil
              </button>
            </div>
          </div>
        )}
      </section>

      <article>
        <p className="idealvaegt-beregner-30">
          Med vores præcise <strong>idealvægt beregner</strong> kan du hurtigt <strong>beregn idealvægt</strong> og få en gennemskuelig{" "}
          <strong>beregning af idealvægt</strong> helt uden at trykke på en knap. Værktøjet viser både dit sunde vægtinterval og fire
          anerkendte videnskabelige formler i én samlet oversigt.
        </p>
        <p className="idealvaegt-beregner-30">
          Uanset om du ønsker at sammenligne din nuværende vægt med Devine, Robinson, Miller eller Hamwi, opdateres hele tabellen og den
          dynamiske skala automatisk i samme øjeblik, du udfylder felterne.
        </p>

        <h2 className="idealvaegt-beregner-29">Sådan bruger du vores idealvægt beregner</h2>
        <p className="idealvaegt-beregner-30">
          Vælg køn, alder, højde og din nuværende vægt i enten metriske eller imperiale enheder.
          Når du udfylder felterne, sker hele <strong>beregning af idealvægt</strong> med det samme i din browser.
        </p>
        <p className="idealvaegt-beregner-30">
          Hvis et felt er tomt eller ugyldigt, vises en rød advarselsbesked lige under feltet, som forsvinder så snart du indtaster en gyldig værdi.
        </p>

        <h2 className="idealvaegt-beregner-29">De fire klassiske formler til beregning af idealvægt</h2>
        <p className="idealvaegt-beregner-30">
          Når du skal <strong>beregn idealvægt</strong>, giver forskellige videnskabelige formler et mere nuanceret svar end et enkelt tal.
          Devine, Robinson, Miller og Hamwi tager alle højde for køn og højde, men vægter tallene let forskelligt.
        </p>
        <p className="idealvaegt-beregner-30">
          Sammenligningstabellen viser også den nøjagtige forskel mellem din nuværende vægt og hver enkelt formel.
        </p>

        <h2 className="idealvaegt-beregner-29">Sundt vægtinterval og BMI-baseret målvægt</h2>
        <p className="idealvaegt-beregner-30">
          Minimum og maksimum sund vægt beregnes ud fra WHO's anbefalede BMI-interval mellem 18,5 og 24,9.
          Det giver dig et trygt og fleksibelt spænd, hvor din krop typisk trives godt.
        </p>
        <p className="idealvaegt-beregner-30">
          Husk, at muskelmasse, knoglebygning og livsstil altid spiller en stor rolle for din reelle sundhed.
        </p>

        <h2 className="idealvaegt-beregner-29">Praktiske tips til varig vægtbalance</h2>
        <p className="idealvaegt-beregner-30">
          Brug din <strong>idealvægt beregner</strong> som en rolig guide til realistiske mål.
          Små, holdbare ændringer i hverdagen – som mere daglig bevægelse, rigelig søvn og varierede måltider – virker altid bedst på lang sigt.
        </p>
        <p className="idealvaegt-beregner-30">
          Du kan kopiere eller udskrive dit resultat direkte fra siden, så du nemt kan følge din udvikling måned for måned.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Disse beregnere og værktøjer kan også være nyttige:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/da/bmi-beregner">
                BMI beregner
              </a>
              <a href="/da/bmi-beregner-boern">
                BMI beregner børn
              </a>
              <a href="/da/datoberegner">
                Datoberegner
              </a>
              <a href="/da/tidsberegner">
                Tidsberegner
              </a>
              <a href="/da/kalorieberegner">
                Kalorieberegner
              </a>
              <a href="/da/terminsberegner-uge-for-uge">
                Terminsberegner uge for uge
              </a>
              <a href="/da/nettolonn-beregner">
                Nettoløn beregner
              </a>
              <a href="/da/lonnberegner">
                Lønberegner
              </a>
              <a href="/da/timelonn-beregner">
                Timeløn beregner
              </a>
              <a href="/da/feriepenge-beregner">
                Feriepenge beregner
              </a>
              <a href="/da/ida-lonnberegner">
                IDA lønberegner
              </a>
              <a href="/da/lederne-lonnberegner">
                Lederne lønberegner
              </a>
              <a href="/da/jobindex-lonnberegner">
                Jobindex lønberegner
              </a>
              <a href="/da/djof-lonnberegner">
                Djøf lønberegner
              </a>
              <a href="/da/dm-lonnberegner">
                DM lønberegner
              </a>
              <a href="/da/lonnberegner-sundhedskartellet">
                Lønberegner Sundhedskartellet
              </a>
            `),
          }}
        />
      </div>

      <section aria-label="Ofte stillede spørgsmål om idealvægt beregner">
        <h2 className="idealvaegt-beregner-29">Ofte stillede spørgsmål (FAQ)</h2>
        {daIdealvaegtBeregnerFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="idealvaegt-beregner-32">
              <h3 className="idealvaegt-beregner-33">
                <button
                  type="button"
                  className="idealvaegt-beregner-34"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="idealvaegt-beregner-35">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
