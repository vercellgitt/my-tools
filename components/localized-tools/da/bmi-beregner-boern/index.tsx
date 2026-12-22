"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { daBmiBeregnerBoernFaqs } from "./faq";
import "./style.css";

type UnitSystem = "metric" | "imperial";
type ChildGender = "" | "dreng" | "pige";

const WHO_REF: Record<"dreng" | "pige", Record<number, [number, number, number, number]>> = {
  // age: [p5, p50, p85, p95]
  dreng: {
    2: [14.7, 16.5, 18.2, 19.3],
    3: [14.4, 16.0, 17.5, 18.3],
    4: [14.0, 15.6, 17.0, 17.8],
    5: [13.8, 15.4, 16.8, 17.9],
    6: [13.7, 15.4, 17.0, 18.4],
    7: [13.7, 15.5, 17.4, 19.1],
    8: [13.8, 15.8, 17.9, 20.0],
    9: [14.0, 16.2, 18.6, 21.0],
    10: [14.2, 16.6, 19.4, 22.1],
    11: [14.5, 17.2, 20.2, 23.2],
    12: [15.0, 17.8, 21.0, 24.2],
    13: [15.5, 18.5, 21.8, 25.1],
    14: [16.0, 19.2, 22.6, 26.0],
    15: [16.5, 19.8, 23.4, 26.8],
    16: [17.1, 20.5, 24.2, 27.5],
    17: [17.7, 21.1, 24.9, 28.2],
  },
  pige: {
    2: [14.4, 16.2, 18.0, 19.1],
    3: [14.0, 15.7, 17.3, 18.3],
    4: [13.7, 15.3, 16.8, 18.0],
    5: [13.5, 15.2, 16.8, 18.3],
    6: [13.4, 15.2, 17.1, 18.8],
    7: [13.4, 15.4, 17.6, 19.6],
    8: [13.5, 15.8, 18.3, 20.6],
    9: [13.7, 16.3, 19.1, 21.8],
    10: [14.0, 16.8, 19.9, 22.9],
    11: [14.4, 17.4, 20.8, 24.1],
    12: [14.8, 18.0, 21.7, 25.2],
    13: [15.3, 18.7, 22.5, 26.3],
    14: [15.8, 19.4, 23.3, 27.2],
    15: [16.3, 20.0, 24.0, 28.1],
    16: [16.8, 20.5, 24.6, 28.9],
    17: [17.2, 20.9, 25.2, 29.6],
  },
};

function interpolateRef(gender: "dreng" | "pige", totalYears: number): [number, number, number, number] {
  const clamped = Math.max(2, Math.min(17, totalYears));
  const low = Math.floor(clamped);
  const high = Math.ceil(clamped);
  if (low === high) return WHO_REF[gender][low];
  const frac = clamped - low;
  const a = WHO_REF[gender][low];
  const b = WHO_REF[gender][high];
  return [
    a[0] + (b[0] - a[0]) * frac,
    a[1] + (b[1] - a[1]) * frac,
    a[2] + (b[2] - a[2]) * frac,
    a[3] + (b[3] - a[3]) * frac,
  ];
}

function estimatePercentile(bmi: number, p5: number, p50: number, p85: number, p95: number): number {
  if (bmi <= p5) {
    return Math.max(1, Math.round(5 * (bmi / p5)));
  }
  if (bmi <= p50) {
    return Math.round(5 + ((bmi - p5) / (p50 - p5)) * 45);
  }
  if (bmi <= p85) {
    return Math.round(50 + ((bmi - p50) / (p85 - p50)) * 35);
  }
  if (bmi <= p95) {
    return Math.round(85 + ((bmi - p85) / (p95 - p85)) * 10);
  }
  return Math.min(99, Math.round(95 + ((bmi - p95) / (p95 * 0.15)) * 4));
}

export default function BmiBeregnerBoern() {
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [gender, setGender] = useState<ChildGender>("");
  const [years, setYears] = useState<string>("");
  const [months, setMonths] = useState<string>("");
  const [heightCm, setHeightCm] = useState<string>("");
  const [heightFt, setHeightFt] = useState<string>("");
  const [heightIn, setHeightIn] = useState<string>("");
  const [weightKg, setWeightKg] = useState<string>("");
  const [weightLbs, setWeightLbs] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const genderError = gender === "" ? "Udfyld venligst dit input." : "";
  const yNum = Number(years);
  const mNum = months.trim() === "" ? 0 : Number(months);
  const ageError =
    years.trim() === "" ||
    !Number.isFinite(yNum) ||
    !Number.isFinite(mNum) ||
    yNum < 2 ||
    yNum > 17 ||
    mNum < 0 ||
    mNum > 11
      ? "Udfyld venligst dit input."
      : "";

  const heightMeters = useMemo(() => {
    if (unit === "metric") {
      const cm = Number(heightCm);
      if (heightCm.trim() === "" || !Number.isFinite(cm) || cm < 60 || cm > 220) return null;
      return cm / 100;
    }
    const ft = Number(heightFt);
    const inch = heightIn.trim() === "" ? 0 : Number(heightIn);
    if (heightFt.trim() === "" || !Number.isFinite(ft) || !Number.isFinite(inch)) return null;
    const totalInches = ft * 12 + inch;
    if (totalInches < 24 || totalInches > 87) return null;
    return totalInches * 0.0254;
  }, [unit, heightCm, heightFt, heightIn]);

  const heightError = heightMeters === null ? "Udfyld venligst dit input." : "";

  const weightInKg = useMemo(() => {
    if (unit === "metric") {
      const kg = Number(weightKg);
      if (weightKg.trim() === "" || !Number.isFinite(kg) || kg < 8 || kg > 180) return null;
      return kg;
    }
    const lbs = Number(weightLbs);
    if (weightLbs.trim() === "" || !Number.isFinite(lbs) || lbs < 18 || lbs > 400) return null;
    return lbs * 0.45359237;
  }, [unit, weightKg, weightLbs]);

  const weightError = weightInKg === null ? "Udfyld venligst dit input." : "";

  const result = useMemo(() => {
    if (
      genderError ||
      ageError ||
      heightError ||
      weightError ||
      gender === "" ||
      heightMeters === null ||
      weightInKg === null
    ) {
      return null;
    }
    const totalYears = yNum + mNum / 12;
    const bmi = weightInKg / (heightMeters * heightMeters);
    const [p5, p50, p85, p95] = interpolateRef(gender, totalYears);
    const percentile = estimatePercentile(bmi, p5, p50, p85, p95);

    let category = "Normalvægt";
    let categoryColor = "#16a34a";
    if (percentile < 5) {
      category = "Undervægt";
      categoryColor = "#2563eb";
    } else if (percentile >= 85 && percentile < 95) {
      category = "Risiko for overvægt";
      categoryColor = "#d97706";
    } else if (percentile >= 95) {
      category = "Overvægt / svær overvægt";
      categoryColor = "#c60c30";
    }

    return {
      bmi,
      percentile,
      category,
      categoryColor,
      p5,
      p50,
      p85,
      p95,
      ageLabel: `${yNum} år og ${mNum} mdr.`,
    };
  }, [genderError, ageError, heightError, weightError, gender, yNum, mNum, heightMeters, weightInKg]);

  const handleReset = () => {
    setGender("");
    setYears("");
    setMonths("");
    setHeightCm("");
    setHeightFt("");
    setHeightIn("");
    setWeightKg("");
    setWeightLbs("");
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = `Barn BMI: ${result.bmi.toFixed(1)} | Percentil: ${result.percentile}. percentil | Kategori: ${result.category} (${result.ageLabel})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bmi-beregner-boern-1">
      <h1 className="bmi-beregner-boern-2">BMI Beregner Børn – Beregn børns BMI med WHO-percentil</h1>

      <section className="bmi-beregner-boern-3" aria-label="BMI beregner børn værktøj">
        <div className="bmi-beregner-boern-4" role="group" aria-label="Vælg enhedssystem">
          <button
            type="button"
            className={`bmi-beregner-boern-5 ${unit === "metric" ? "bmi-beregner-boern-6" : ""}`}
            onClick={() => setUnit("metric")}
            aria-pressed={unit === "metric"}
          >
            Metrisk (cm / kg)
          </button>
          <button
            type="button"
            className={`bmi-beregner-boern-5 ${unit === "imperial" ? "bmi-beregner-boern-6" : ""}`}
            onClick={() => setUnit("imperial")}
            aria-pressed={unit === "imperial"}
          >
            Imperial (ft-in / lbs)
          </button>
        </div>

        <div className="bmi-beregner-boern-7">
          <div className="bmi-beregner-boern-8">
            <label htmlFor="kids-gender" className="bmi-beregner-boern-9">
              Køn
            </label>
            <select
              id="kids-gender"
              className="bmi-beregner-boern-10"
              value={gender}
              onChange={(e) => setGender(e.target.value as ChildGender)}
              aria-invalid={Boolean(genderError)}
            >
              <option value="">Vælg køn</option>
              <option value="dreng">Dreng</option>
              <option value="pige">Pige</option>
            </select>
            <p className="bmi-beregner-boern-11" role="alert">
              {genderError}
            </p>
          </div>

          <div className="bmi-beregner-boern-8">
            <span className="bmi-beregner-boern-9">Alder (2–17 år og mdr.)</span>
            <div className="bmi-beregner-boern-12">
              <input
                id="kids-years"
                aria-label="Alder i år"
                type="number"
                min="2"
                max="17"
                className="bmi-beregner-boern-10"
                placeholder="År"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                aria-invalid={Boolean(ageError)}
              />
              <input
                id="kids-months"
                aria-label="Alder i måneder"
                type="number"
                min="0"
                max="11"
                className="bmi-beregner-boern-10"
                placeholder="Mdr."
                value={months}
                onChange={(e) => setMonths(e.target.value)}
                aria-invalid={Boolean(ageError)}
              />
            </div>
            <p className="bmi-beregner-boern-11" role="alert">
              {ageError}
            </p>
          </div>

          {unit === "metric" ? (
            <div className="bmi-beregner-boern-8">
              <label htmlFor="kids-height-cm" className="bmi-beregner-boern-9">
                Højde (cm)
              </label>
              <input
                id="kids-height-cm"
                type="number"
                min="60"
                max="220"
                step="0.1"
                className="bmi-beregner-boern-10"
                placeholder="F.eks. 128"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                aria-invalid={Boolean(heightError)}
              />
              <p className="bmi-beregner-boern-11" role="alert">
                {heightError}
              </p>
            </div>
          ) : (
            <div className="bmi-beregner-boern-8">
              <span className="bmi-beregner-boern-9">Højde (ft / in)</span>
              <div className="bmi-beregner-boern-12">
                <input
                  id="kids-height-ft"
                  aria-label="Højde i feet"
                  type="number"
                  min="2"
                  max="7"
                  className="bmi-beregner-boern-10"
                  placeholder="ft"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  aria-invalid={Boolean(heightError)}
                />
                <input
                  id="kids-height-in"
                  aria-label="Højde i inches"
                  type="number"
                  min="0"
                  max="11"
                  className="bmi-beregner-boern-10"
                  placeholder="in"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  aria-invalid={Boolean(heightError)}
                />
              </div>
              <p className="bmi-beregner-boern-11" role="alert">
                {heightError}
              </p>
            </div>
          )}

          {unit === "metric" ? (
            <div className="bmi-beregner-boern-8">
              <label htmlFor="kids-weight-kg" className="bmi-beregner-boern-9">
                Vægt (kg)
              </label>
              <input
                id="kids-weight-kg"
                type="number"
                min="8"
                max="180"
                step="0.1"
                className="bmi-beregner-boern-10"
                placeholder="F.eks. 26"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                aria-invalid={Boolean(weightError)}
              />
              <p className="bmi-beregner-boern-11" role="alert">
                {weightError}
              </p>
            </div>
          ) : (
            <div className="bmi-beregner-boern-8">
              <label htmlFor="kids-weight-lbs" className="bmi-beregner-boern-9">
                Vægt (lbs)
              </label>
              <input
                id="kids-weight-lbs"
                type="number"
                min="18"
                max="400"
                step="0.1"
                className="bmi-beregner-boern-10"
                placeholder="F.eks. 57"
                value={weightLbs}
                onChange={(e) => setWeightLbs(e.target.value)}
                aria-invalid={Boolean(weightError)}
              />
              <p className="bmi-beregner-boern-11" role="alert">
                {weightError}
              </p>
            </div>
          )}
        </div>

        {result && (
          <div className="bmi-beregner-boern-13" aria-live="polite">
            <div className="bmi-beregner-boern-14">
              <p className="bmi-beregner-boern-15">
                BMI: {result.bmi.toFixed(1)} ({result.percentile}. percentil)
              </p>
              <span
                className="bmi-beregner-boern-16"
                style={{ backgroundColor: result.categoryColor }}
              >
                {result.category}
              </span>
            </div>

            <div className="bmi-beregner-boern-17" aria-label="BMI percentil skala">
              <div
                className="bmi-beregner-boern-18"
                style={{ left: `${result.percentile}%` }}
              />
            </div>
            <div className="bmi-beregner-boern-19">
              <span>0%</span>
              <span>5% Undervægt</span>
              <span>50%</span>
              <span>85% Risiko</span>
              <span>95%+ Overvægt</span>
            </div>

            <div className="bmi-beregner-boern-20">
              <div className="bmi-beregner-boern-21">
                <span className="bmi-beregner-boern-22">Barnets alder</span>
                <span className="bmi-beregner-boern-23">{result.ageLabel}</span>
              </div>
              <div className="bmi-beregner-boern-21">
                <span className="bmi-beregner-boern-22">Køn</span>
                <span className="bmi-beregner-boern-23">
                  {gender === "dreng" ? "Dreng" : "Pige"}
                </span>
              </div>
              <div className="bmi-beregner-boern-21">
                <span className="bmi-beregner-boern-22">WHO Percentil</span>
                <span className="bmi-beregner-boern-23">{result.percentile}. percentil</span>
              </div>
            </div>

            <div className="bmi-beregner-boern-24">
              <table className="bmi-beregner-boern-25">
                <thead>
                  <tr>
                    <th>WHO Reference (ved {result.ageLabel})</th>
                    <th>BMI-værdi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>5. percentil (grænse for undervægt)</td>
                    <td>{result.p5.toFixed(1)}</td>
                  </tr>
                  <tr>
                    <td>50. percentil (median / gennemsnit)</td>
                    <td>{result.p50.toFixed(1)}</td>
                  </tr>
                  <tr>
                    <td>85. percentil (risiko for overvægt)</td>
                    <td>{result.p85.toFixed(1)}</td>
                  </tr>
                  <tr>
                    <td>95. percentil (overvægt)</td>
                    <td>{result.p95.toFixed(1)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bmi-beregner-boern-26">
              <button type="button" className="bmi-beregner-boern-27" onClick={handleCopy}>
                {copied ? "Resultat kopieret" : "Kopiér resultat"}
              </button>
              <button type="button" className="bmi-beregner-boern-28" onClick={() => window.print()}>
                Udskriv
              </button>
              <button type="button" className="bmi-beregner-boern-28" onClick={handleReset}>
                Nulstil
              </button>
            </div>
          </div>
        )}
      </section>

      <article>
        <p className="bmi-beregner-boern-30">
          Vores gratis <strong>bmi beregner børn</strong> er udviklet særligt til forældre, som ønsker at{" "}
          <strong>beregn bmi børn</strong> hurtigt og ansvarligt. Når du skal <strong>beregn børns bmi</strong>,
          viser værktøjet automatisk både barnets BMI-tal og den tilhørende alders- og kønsspecifikke WHO-percentil.
        </p>
        <p className="bmi-beregner-boern-30">
          Da børn og unge hele tiden udvikler sig, må voksnes faste grænser aldrig bruges. Denne <strong>bmi beregner børn</strong>{" "}
          sammenligner derfor altid med jævnaldrende drenge eller piger ned til månedsniveau.
        </p>

        <h2 className="bmi-beregner-boern-29">Sådan bruger du BMI beregner børn</h2>
        <p className="bmi-beregner-boern-30">
          Vælg barnets køn, indtast alder i både år og måneder, og angiv højde samt vægt. Så snart alle felter er korrekt udfyldt,
          beregnes resultatet automatisk uden nogen knap. Mangler et felt, vises en rød advarsel lige under feltet.
        </p>
        <p className="bmi-beregner-boern-30">
          Det er nemt at <strong>beregn bmi børn</strong> på både centimeter/kilogram og feet-inches/pounds, så hele familien kan følge udviklingen.
        </p>

        <h2 className="bmi-beregner-boern-29">Forstå percentiler og WHO vækstreference</h2>
        <p className="bmi-beregner-boern-30">
          Når du vælger at <strong>beregn børns bmi</strong>, placeres tallet på en percentilskala fra 1 til 99.
          Et resultat mellem den 5. og 85. percentil regnes som normalvægt for alderen og kønnet.
        </p>
        <p className="bmi-beregner-boern-30">
          Referencetabellen under skalaen viser præcis, hvor grænserne ligger for barnets nuværende alder i år og måneder.
        </p>

        <h2 className="bmi-beregner-boern-29">Forskellen på drenge og piger i vækst</h2>
        <p className="bmi-beregner-boern-30">
          Drenge og piger vokser i forskelligt tempo, og især i skolealderen og puberteten ændrer fedtprocenten sig naturligt.
          Derfor er det afgørende altid at bruge en dedikeret <strong>bmi beregner børn</strong> frem for en almindelig voksenberegner.
        </p>
        <p className="bmi-beregner-boern-30">
          Et enkelt udsving betyder sjældent noget i sig selv; det er den jævne vækstkurve over tid, der giver det bedste billede.
        </p>

        <h2 className="bmi-beregner-boern-29">Gode råd til sunde vaner i familien</h2>
        <p className="bmi-beregner-boern-30">
          Brug resultatet fra <strong>beregn bmi børn</strong> som en rolig samtalestøtte frem for en streng dom.
          Fokusér på varieret mad, god nattesøvn, vand og daglig leg eller sport, så hele familien trives.
        </p>
        <p className="bmi-beregner-boern-30">
          Hvis du er i tvivl om barnets trivsel eller vækst, er din sundhedsplejerske eller praktiserende læge altid den bedste sparringspartner.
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
              <a href="/da/idealvaegt-beregner">
                Idealvægt beregner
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

      <section aria-label="Ofte stillede spørgsmål om BMI beregner børn">
        <h2 className="bmi-beregner-boern-29">Ofte stillede spørgsmål (FAQ)</h2>
        {daBmiBeregnerBoernFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="bmi-beregner-boern-32">
              <h3 className="bmi-beregner-boern-33">
                <button
                  type="button"
                  className="bmi-beregner-boern-34"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="bmi-beregner-boern-35">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
