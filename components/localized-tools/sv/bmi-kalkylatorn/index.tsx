"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { svBmiCalculatorFaqs } from "./faq";
import "./style.css";

type Gender = "man" | "kvinna";
type UnitSystem = "metric" | "imperial";
type Mode = "vuxen" | "barn";
type LengthUnit = "cm" | "m" | "ft_in";
type WeightUnit = "kg" | "lbs" | "st";

const WARNING_MSG = "Slutför din inmatning – vänligen ange ett giltigt värde.";

const BMI_SCALE = [
  { label: "Undervikt", range: "< 18,5", color: "#0284c7" },
  { label: "Normalvikt", range: "18,5–24,9", color: "#16a34a" },
  { label: "Övervikt", range: "25–29,9", color: "#eab308" },
  { label: "Fetma klass I", range: "30–34,9", color: "#ea580c" },
  { label: "Fetma klass II", range: "35–39,9", color: "#dc2626" },
  { label: "Fetma klass III", range: "≥ 40", color: "#991b1b" },
];

function parsePositive(value: string): number | null {
  if (!value.trim()) return null;
  const num = Number(value.replace(",", "."));
  return Number.isFinite(num) && num > 0 ? num : null;
}

function getBmiCategory(bmi: number): string {
  if (bmi < 18.5) return "Undervikt";
  if (bmi < 25) return "Normalvikt";
  if (bmi < 30) return "Övervikt";
  if (bmi < 35) return "Fetma klass I";
  if (bmi < 40) return "Fetma klass II";
  return "Fetma klass III";
}

function getChildPercentileNote(age: number, bmi: number): string {
  const baseline = 15.5 + Math.min(Math.max((age - 2) * 0.55, 0), 8.5);
  const diff = bmi - baseline;
  if (diff < -2.5) return "Låg percentil (under tillväxtkurvans mitt)";
  if (diff <= 2.5) return "Normal percentil (inom förväntat intervall)";
  if (diff <= 5.5) return "Förhöjd percentil (över genomsnittet)";
  return "Hög percentil (rådgör med vården)";
}

export default function BmiKalkylatorn() {
  const [mode, setMode] = useState<Mode>("vuxen");
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("metric");
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>("cm");
  const [weightUnit, setWeightUnit] = useState<WeightUnit>("kg");

  const [age, setAge] = useState("");
  const [gender, setGender] = useState<Gender>("man");
  const [lengthVal, setLengthVal] = useState("");
  const [inchesVal, setInchesVal] = useState("");
  const [weightVal, setWeightVal] = useState("");
  const [waistVal, setWaistVal] = useState("");
  const [hipVal, setHipVal] = useState("");
  const [neckVal, setNeckVal] = useState("");
  const [activityLevel, setActivityLevel] = useState("1.375");
  const [targetWeightVal, setTargetWeightVal] = useState("");

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSystemChange = (nextSystem: UnitSystem) => {
    setUnitSystem(nextSystem);
    if (nextSystem === "metric") {
      setLengthUnit("cm");
      setWeightUnit("kg");
    } else {
      setLengthUnit("ft_in");
      setWeightUnit("lbs");
    }
  };

  const handleReset = () => {
    setAge("");
    setLengthVal("");
    setInchesVal("");
    setWeightVal("");
    setWaistVal("");
    setHipVal("");
    setNeckVal("");
    setTargetWeightVal("");
    setActivityLevel("1.375");
  };

  const ageNum = parsePositive(age);
  const weightRaw = parsePositive(weightVal);
  const lengthRaw = parsePositive(lengthVal);
  const inchesRaw = inchesVal.trim() === "" ? 0 : Number(inchesVal.replace(",", "."));

  const heightCm = useMemo(() => {
    if (lengthRaw === null) return null;
    if (lengthUnit === "cm") return lengthRaw;
    if (lengthUnit === "m") return lengthRaw * 100;
    const safeInches = Number.isFinite(inchesRaw) && inchesRaw >= 0 ? inchesRaw : 0;
    return (lengthRaw * 12 + safeInches) * 2.54;
  }, [lengthRaw, lengthUnit, inchesRaw]);

  const weightKg = useMemo(() => {
    if (weightRaw === null) return null;
    if (weightUnit === "kg") return weightRaw;
    if (weightUnit === "lbs") return weightRaw * 0.45359237;
    return weightRaw * 6.35029318;
  }, [weightRaw, weightUnit]);

  const waistCm = useMemo(() => {
    const v = parsePositive(waistVal);
    if (v === null) return null;
    return unitSystem === "imperial" ? v * 2.54 : v;
  }, [waistVal, unitSystem]);

  const hipCm = useMemo(() => {
    const v = parsePositive(hipVal);
    if (v === null) return null;
    return unitSystem === "imperial" ? v * 2.54 : v;
  }, [hipVal, unitSystem]);

  const neckCm = useMemo(() => {
    const v = parsePositive(neckVal);
    if (v === null) return null;
    return unitSystem === "imperial" ? v * 2.54 : v;
  }, [neckVal, unitSystem]);

  const targetWeightKg = useMemo(() => {
    const v = parsePositive(targetWeightVal);
    if (v === null) return null;
    if (weightUnit === "kg") return v;
    if (weightUnit === "lbs") return v * 0.45359237;
    return v * 6.35029318;
  }, [targetWeightVal, weightUnit]);

  const metrics = useMemo(() => {
    if (!heightCm || !weightKg || !ageNum) return null;
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const bmiPrime = bmi / 25;
    const minHealthyKg = 18.5 * heightM * heightM;
    const maxHealthyKg = 24.9 * heightM * heightM;
    const idealWeightKg =
      gender === "man"
        ? 50 + 0.91 * (heightCm - 152.4)
        : 45.5 + 0.91 * (heightCm - 152.4);

    const sexFlag = gender === "man" ? 1 : 0;
    const adultFactor = mode === "barn" ? 0 : 1;
    const bodyFatPct =
      1.2 * bmi + 0.23 * ageNum - 10.8 * sexFlag - 5.4 * adultFactor;

    const waistToHeight = waistCm ? waistCm / heightCm : null;
    const waistToHip = waistCm && hipCm ? waistCm / hipCm : null;

    const targetDiffKg =
      targetWeightKg !== null ? weightKg - targetWeightKg : null;
    const weightToLoseKg =
      targetDiffKg !== null && targetDiffKg > 0 ? targetDiffKg : 0;
    const weightToGainKg =
      targetDiffKg !== null && targetDiffKg < 0 ? Math.abs(targetDiffKg) : 0;
    const targetBmi =
      targetWeightKg !== null ? targetWeightKg / (heightM * heightM) : null;

    const bmr =
      10 * weightKg +
      6.25 * heightCm -
      5 * ageNum +
      (gender === "man" ? 5 : -161);
    const tdee = bmr * Number(activityLevel);

    const gaugePercent = Math.min(Math.max(((bmi - 12) / (45 - 12)) * 100, 0), 100);

    return {
      bmi,
      category:
        mode === "barn"
          ? `${getBmiCategory(bmi)} (${getChildPercentileNote(ageNum, bmi)})`
          : getBmiCategory(bmi),
      minHealthyKg,
      maxHealthyKg,
      idealWeightKg,
      weightToLoseKg,
      weightToGainKg,
      bmiPrime,
      bodyFatPct: Math.max(bodyFatPct, 3),
      waistToHeight,
      waistToHip,
      targetBmi,
      bmr,
      tdee,
      gaugePercent,
      neckCm,
    };
  }, [
    heightCm,
    weightKg,
    ageNum,
    gender,
    mode,
    waistCm,
    hipCm,
    neckCm,
    targetWeightKg,
    activityLevel,
  ]);

  const ageInvalid = age.trim() !== "" && ageNum === null;
  const lengthInvalid = lengthVal.trim() !== "" && lengthRaw === null;
  const weightInvalid = weightVal.trim() !== "" && weightRaw === null;
  const waistInvalid = waistVal.trim() !== "" && waistCm === null;
  const hipInvalid = hipVal.trim() !== "" && hipCm === null;
  const neckInvalid = neckVal.trim() !== "" && neckCm === null;
  const targetInvalid = targetWeightVal.trim() !== "" && targetWeightKg === null;

  const showAgeWarning = age.trim() === "" || ageInvalid;
  const showLengthWarning = lengthVal.trim() === "" || lengthInvalid;
  const showWeightWarning = weightVal.trim() === "" || weightInvalid;
  const showWaistWarning = waistVal.trim() === "" || waistInvalid;
  const showHipWarning = hipVal.trim() === "" || hipInvalid;
  const showNeckWarning = neckVal.trim() === "" || neckInvalid;
  const showTargetWarning = targetWeightVal.trim() === "" || targetInvalid;

  return (
    <main className="bmi-kalkylatorn-1">
      <h1 className="bmi-kalkylatorn-2">
        BMI kalkylatorn – Avancerad BMI-kalkylator online
      </h1>

      <section className="bmi-kalkylatorn-3" aria-label="Avancerad BMI-kalkylator">
        <div className="bmi-kalkylatorn-4">
          <div className="bmi-kalkylatorn-5" role="group" aria-label="Enhetssystem">
            <button
              type="button"
              onClick={() => handleSystemChange("metric")}
              className={`bmi-kalkylatorn-6 ${unitSystem === "metric" ? "bmi-kalkylatorn-7" : ""}`}
            >
              Metric
            </button>
            <button
              type="button"
              onClick={() => handleSystemChange("imperial")}
              className={`bmi-kalkylatorn-6 ${unitSystem === "imperial" ? "bmi-kalkylatorn-7" : ""}`}
            >
              Imperial
            </button>
          </div>

          <div className="bmi-kalkylatorn-5" role="group" aria-label="Åldersläge">
            <button
              type="button"
              onClick={() => setMode("vuxen")}
              className={`bmi-kalkylatorn-6 ${mode === "vuxen" ? "bmi-kalkylatorn-7" : ""}`}
            >
              Vuxenläge
            </button>
            <button
              type="button"
              onClick={() => setMode("barn")}
              className={`bmi-kalkylatorn-6 ${mode === "barn" ? "bmi-kalkylatorn-7" : ""}`}
            >
              Barn &amp; ungdomar
            </button>
          </div>

          <button type="button" onClick={handleReset} className="bmi-kalkylatorn-8">
            Återställ alla fält
          </button>
        </div>

        <div className="bmi-kalkylatorn-9">
          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-age" className="bmi-kalkylatorn-11">
              Ålder (år)
            </label>
            <input
              id="bmi-age"
              type="number"
              min="2"
              max="120"
              step="1"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Ange ålder"
              className={`bmi-kalkylatorn-12 ${showAgeWarning ? "bmi-kalkylatorn-14" : ""}`}
            />
            {showAgeWarning && <p className="bmi-kalkylatorn-15">{WARNING_MSG}</p>}
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-gender" className="bmi-kalkylatorn-11">
              Kön
            </label>
            <select
              id="bmi-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              className="bmi-kalkylatorn-13"
            >
              <option value="man">Man</option>
              <option value="kvinna">Kvinna</option>
            </select>
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-length" className="bmi-kalkylatorn-11">
              Längd
            </label>
            <div className="bmi-kalkylatorn-16">
              <input
                id="bmi-length"
                type="number"
                step="any"
                value={lengthVal}
                onChange={(e) => setLengthVal(e.target.value)}
                placeholder={lengthUnit === "ft_in" ? "ft" : "Ange längd"}
                className={`bmi-kalkylatorn-12 ${showLengthWarning ? "bmi-kalkylatorn-14" : ""}`}
              />
              {lengthUnit === "ft_in" && (
                <input
                  type="number"
                  step="any"
                  aria-label="Tum"
                  value={inchesVal}
                  onChange={(e) => setInchesVal(e.target.value)}
                  placeholder="in"
                  className="bmi-kalkylatorn-12"
                />
              )}
              <select
                aria-label="Längdenhet"
                value={lengthUnit}
                onChange={(e) => setLengthUnit(e.target.value as LengthUnit)}
                className="bmi-kalkylatorn-13"
              >
                <option value="cm">cm</option>
                <option value="m">m</option>
                <option value="ft_in">ft/in</option>
              </select>
            </div>
            {showLengthWarning && <p className="bmi-kalkylatorn-15">{WARNING_MSG}</p>}
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-weight" className="bmi-kalkylatorn-11">
              Vikt
            </label>
            <div className="bmi-kalkylatorn-16">
              <input
                id="bmi-weight"
                type="number"
                step="any"
                value={weightVal}
                onChange={(e) => setWeightVal(e.target.value)}
                placeholder="Ange vikt"
                className={`bmi-kalkylatorn-12 ${showWeightWarning ? "bmi-kalkylatorn-14" : ""}`}
              />
              <select
                aria-label="Viktenhet"
                value={weightUnit}
                onChange={(e) => setWeightUnit(e.target.value as WeightUnit)}
                className="bmi-kalkylatorn-13"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
                <option value="st">st</option>
              </select>
            </div>
            {showWeightWarning && <p className="bmi-kalkylatorn-15">{WARNING_MSG}</p>}
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-waist" className="bmi-kalkylatorn-11">
              Midjemått ({unitSystem === "imperial" ? "in" : "cm"})
            </label>
            <input
              id="bmi-waist"
              type="number"
              step="any"
              value={waistVal}
              onChange={(e) => setWaistVal(e.target.value)}
              placeholder="Ange midjemått"
              className={`bmi-kalkylatorn-12 ${showWaistWarning ? "bmi-kalkylatorn-14" : ""}`}
            />
            {showWaistWarning && <p className="bmi-kalkylatorn-15">{WARNING_MSG}</p>}
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-hip" className="bmi-kalkylatorn-11">
              Höftmått ({unitSystem === "imperial" ? "in" : "cm"})
            </label>
            <input
              id="bmi-hip"
              type="number"
              step="any"
              value={hipVal}
              onChange={(e) => setHipVal(e.target.value)}
              placeholder="Ange höftmått"
              className={`bmi-kalkylatorn-12 ${showHipWarning ? "bmi-kalkylatorn-14" : ""}`}
            />
            {showHipWarning && <p className="bmi-kalkylatorn-15">{WARNING_MSG}</p>}
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-neck" className="bmi-kalkylatorn-11">
              Halsmått ({unitSystem === "imperial" ? "in" : "cm"})
            </label>
            <input
              id="bmi-neck"
              type="number"
              step="any"
              value={neckVal}
              onChange={(e) => setNeckVal(e.target.value)}
              placeholder="Ange halsmått"
              className={`bmi-kalkylatorn-12 ${showNeckWarning ? "bmi-kalkylatorn-14" : ""}`}
            />
            {showNeckWarning && <p className="bmi-kalkylatorn-15">{WARNING_MSG}</p>}
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-activity" className="bmi-kalkylatorn-11">
              Aktivitetsnivå
            </label>
            <select
              id="bmi-activity"
              value={activityLevel}
              onChange={(e) => setActivityLevel(e.target.value)}
              className="bmi-kalkylatorn-13"
            >
              <option value="1.2">Stillasittande (1,2)</option>
              <option value="1.375">Lätt aktiv (1,375)</option>
              <option value="1.55">Måttligt aktiv (1,55)</option>
              <option value="1.725">Mycket aktiv (1,725)</option>
              <option value="1.9">Extremt aktiv (1,9)</option>
            </select>
          </div>

          <div className="bmi-kalkylatorn-10">
            <label htmlFor="bmi-target" className="bmi-kalkylatorn-11">
              Målvikt ({weightUnit})
            </label>
            <input
              id="bmi-target"
              type="number"
              step="any"
              value={targetWeightVal}
              onChange={(e) => setTargetWeightVal(e.target.value)}
              placeholder="Ange målvikt"
              className={`bmi-kalkylatorn-12 ${showTargetWarning ? "bmi-kalkylatorn-14" : ""}`}
            />
            {showTargetWarning && <p className="bmi-kalkylatorn-15">{WARNING_MSG}</p>}
          </div>
        </div>

        <div className="bmi-kalkylatorn-17" aria-live="polite">
          <div className="bmi-kalkylatorn-22">
            <strong>BMI-skala &amp; mätare</strong>
            <div className="bmi-kalkylatorn-23">
              {metrics && (
                <div
                  className="bmi-kalkylatorn-24"
                  style={{ left: `${metrics.gaugePercent}%` }}
                  aria-label={`BMI-markör ${metrics.bmi.toFixed(1)}`}
                />
              )}
            </div>
            <div className="bmi-kalkylatorn-25">
              {BMI_SCALE.map((item) => (
                <div
                  key={item.label}
                  className="bmi-kalkylatorn-26"
                  style={{ borderLeft: `4px solid ${item.color}` }}
                >
                  <div>{item.label}</div>
                  <div>{item.range}</div>
                </div>
              ))}
            </div>
          </div>

          {metrics ? (
            <div className="bmi-kalkylatorn-18">
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">BMI-värde</p>
                <p className="bmi-kalkylatorn-21">{metrics.bmi.toFixed(1)}</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">BMI-kategori</p>
                <p className="bmi-kalkylatorn-21">{metrics.category}</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Hälsosamt viktintervall</p>
                <p className="bmi-kalkylatorn-21">
                  {metrics.minHealthyKg.toFixed(1)}–{metrics.maxHealthyKg.toFixed(1)} kg
                </p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Idealvikt</p>
                <p className="bmi-kalkylatorn-21">{metrics.idealWeightKg.toFixed(1)} kg</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Vikt att gå ner</p>
                <p className="bmi-kalkylatorn-21">{metrics.weightToLoseKg.toFixed(1)} kg</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Vikt att gå upp</p>
                <p className="bmi-kalkylatorn-21">{metrics.weightToGainKg.toFixed(1)} kg</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">BMI Prime</p>
                <p className="bmi-kalkylatorn-21">{metrics.bmiPrime.toFixed(2)}</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Uppskattad kroppsfettprocent</p>
                <p className="bmi-kalkylatorn-21">{metrics.bodyFatPct.toFixed(1)} %</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Midja–längd-kvot</p>
                <p className="bmi-kalkylatorn-21">
                  {metrics.waistToHeight !== null ? metrics.waistToHeight.toFixed(2) : "—"}
                </p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Midja–höft-kvot</p>
                <p className="bmi-kalkylatorn-21">
                  {metrics.waistToHip !== null ? metrics.waistToHip.toFixed(2) : "—"}
                </p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">Målviktens BMI</p>
                <p className="bmi-kalkylatorn-21">
                  {metrics.targetBmi !== null ? metrics.targetBmi.toFixed(1) : "—"}
                </p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">BMR</p>
                <p className="bmi-kalkylatorn-21">{Math.round(metrics.bmr)} kcal/dag</p>
              </div>
              <div className="bmi-kalkylatorn-19">
                <p className="bmi-kalkylatorn-20">TDEE</p>
                <p className="bmi-kalkylatorn-21">{Math.round(metrics.tdee)} kcal/dag</p>
              </div>
            </div>
          ) : (
            <p className="bmi-kalkylatorn-15">
              Slutför din inmatning – fyll i ålder, längd och vikt för att se automatiska resultat.
            </p>
          )}
        </div>
      </section>

      <article className="bmi-kalkylatorn-27">
        <p>
          Denna avancerade BMI-kalkylator hjälper dig att räkna ut BMI, kontrollera din
          BMI-kategori, uppskatta kroppsfettprocent samt beräkna BMR och TDEE helt automatiskt.
          Genom att kombinera klassiskt Body Mass Index med midjemått, höftmått, halsmått och
          målvikt får du en tydligare bild av din kroppssammansättning än med enkla tabeller.
        </p>
        <p>
          Alla beräkningar sker direkt i din webbläsare utan fördröjning, utan beräkna-knapp och
          med stöd för både metriska och imperiska enheter.
        </p>

        <div className="bmi-kalkylatorn-28">
          <svg
            width="100%"
            height="72"
            viewBox="0 0 600 72"
            role="img"
            aria-label="BMI-skala visualisering"
          >
            <rect x="0" y="20" width="110" height="24" fill="#0284c7" />
            <rect x="110" y="20" width="150" height="24" fill="#16a34a" />
            <rect x="260" y="20" width="130" height="24" fill="#eab308" />
            <rect x="390" y="20" width="110" height="24" fill="#ea580c" />
            <rect x="500" y="20" width="100" height="24" fill="#b91c1b" />
            <text x="55" y="14" textAnchor="middle" fontSize="11" fill="#0f172a">&lt;18,5</text>
            <text x="185" y="14" textAnchor="middle" fontSize="11" fill="#0f172a">18,5–24,9</text>
            <text x="325" y="14" textAnchor="middle" fontSize="11" fill="#0f172a">25–29,9</text>
            <text x="445" y="14" textAnchor="middle" fontSize="11" fill="#0f172a">30–34,9</text>
            <text x="550" y="14" textAnchor="middle" fontSize="11" fill="#0f172a">40+</text>
          </svg>
        </div>

        <h2>Vad är BMI och hur räknar man ut BMI?</h2>
        <p>
          BMI (Body Mass Index) är ett nyckeltal som beräknas genom att dividera kroppsvikten i
          kilogram med längden i meter i kvadrat. Formeln ger en snabb överblick över om din vikt
          är proportionerlig mot din längd.
        </p>
        <p>
          I denna BMI-kalkylator kan du ange längd i cm, m eller ft/in samt vikt i kg, lbs eller
          stone. Resultatet uppdateras omedelbart tillsammans med BMI Prime och idealvikt.
        </p>

        <h2>BMI-tabell för vuxna, kvinnor och män</h2>
        <p>
          För vuxna används normalintervallet 18,5–24,9 som riktmärke, medan värden under 18,5
          klassas som undervikt och värden från 25 som övervikt eller fetma.
        </p>
        <p>
          Eftersom män och kvinnor fördelar kroppsfett olika kompletteras BMI-värdet med
          midja–längd-kvot, midja–höft-kvot och uppskattad kroppsfettprocent.
        </p>

        <h2>BMI för barn och ungdomar samt hälsosamt viktintervall</h2>
        <p>
          För barn och ungdomar i tillväxtåldern bör BMI tolkas utifrån ålder och kön snarare än
          fasta vuxengränser. Växla till barn- och ungdomsläget för en anpassad bedömning.
        </p>
        <p>
          Det hälsosamma viktintervallet visar den ungefärliga viktspännvidd som motsvarar normalt
          BMI för din längd, medan målviktens BMI hjälper dig att utvärdera ditt mål.
        </p>

        <h2>BMI, kroppsfett, BMR och TDEE i praktiken</h2>
        <p>
          Basalomsättningen (BMR) och den totala energiförbrukningen (TDEE) ger ett praktiskt
          underlag för kost och motion utifrån din aktivitetsnivå.
        </p>
        <p>
          Använd värdena som en utgångspunkt och rådgör med läkare eller dietist vid medicinska
          frågeställningar.
        </p>

        {/* Internal and External Links */}
        <div className="maintenance-1">
          <p>Dessa kalkylatorer och verktyg kan också vara användbara:</p>

          <p
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(`
                <a href="/sv/tidkalkylator">
                  Tidkalkylator
                </a>
                <a href="/sv/datumraknare">
                  Datumräknare
                </a>
                <a href="/sv/rakna-arbetstimmar">
                  Räkna arbetstimmar
                </a>
                <a href="/sv/vecko-nummer">
                  Veckonummer
                </a>
                <a href="/sv/kalender-med-veckonummer">
                  Kalender med veckonummer
                </a>
                <a href="/sv/rakna-ut-gravid-vecka">
                  Räkna ut gravidvecka
                </a>
              `),
            }}
          />
        </div>

        <section className="bmi-kalkylatorn-29" aria-label="Vanliga frågor om BMI">
          <h2>Vanliga frågor om BMI (FAQ)</h2>
          {svBmiCalculatorFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question} className="bmi-kalkylatorn-30">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="bmi-kalkylatorn-31"
                  >
                    <span>{faq.question}</span>
                    <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                {isOpen && <div className="bmi-kalkylatorn-32">{faq.answer}</div>}
              </div>
            );
          })}
        </section>
      </article>
    </main>
  );
}