"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { daBmiBeregnerFaqs } from "./faq";
import "./style.css";

type UnitSystem = "metric" | "imperial";
type Gender = "" | "mand" | "kvinde";

export default function BmiBeregner() {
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

  const heightMeters = useMemo(() => {
    if (unit === "metric") {
      const cm = Number(heightCm);
      if (heightCm.trim() === "" || !Number.isFinite(cm) || cm < 100 || cm > 250) return null;
      return cm / 100;
    }
    const ft = Number(heightFt);
    const inch = heightIn.trim() === "" ? 0 : Number(heightIn);
    if (heightFt.trim() === "" || !Number.isFinite(ft) || !Number.isFinite(inch)) return null;
    const totalInches = ft * 12 + inch;
    if (totalInches < 40 || totalInches > 100) return null;
    return totalInches * 0.0254;
  }, [unit, heightCm, heightFt, heightIn]);

  const heightError = heightMeters === null ? "Udfyld venligst dit input." : "";

  const weightInKg = useMemo(() => {
    if (unit === "metric") {
      const kg = Number(weightKg);
      if (weightKg.trim() === "" || !Number.isFinite(kg) || kg < 25 || kg > 350) return null;
      return kg;
    }
    const lbs = Number(weightLbs);
    if (weightLbs.trim() === "" || !Number.isFinite(lbs) || lbs < 55 || lbs > 770) return null;
    return lbs * 0.45359237;
  }, [unit, weightKg, weightLbs]);

  const weightError = weightInKg === null ? "Udfyld venligst dit input." : "";

  const result = useMemo(() => {
    if (genderError || ageError || heightError || weightError || heightMeters === null || weightInKg === null) {
      return null;
    }
    const bmi = weightInKg / (heightMeters * heightMeters);
    const minHealthyKg = 18.5 * heightMeters * heightMeters;
    const maxHealthyKg = 24.9 * heightMeters * heightMeters;
    const idealMidKg = 21.7 * heightMeters * heightMeters;

    let category = "Normalvægt";
    let categoryColor = "#16a34a";
    let diffText = "Du ligger inden for det sunde vægtinterval.";
    if (bmi < 18.5) {
      category = "Undervægt";
      categoryColor = "#2563eb";
      const diff = minHealthyKg - weightInKg;
      diffText =
        unit === "metric"
          ? `+${diff.toFixed(1)} kg til normalvægt`
          : `+${(diff / 0.45359237).toFixed(1)} lbs til normalvægt`;
    } else if (bmi >= 25 && bmi < 30) {
      category = "Overvægt";
      categoryColor = "#d97706";
      const diff = weightInKg - maxHealthyKg;
      diffText =
        unit === "metric"
          ? `-${diff.toFixed(1)} kg til normalvægt`
          : `-${(diff / 0.45359237).toFixed(1)} lbs til normalvægt`;
    } else if (bmi >= 30) {
      category = "Svær overvægt";
      categoryColor = "#c60c30";
      const diff = weightInKg - maxHealthyKg;
      diffText =
        unit === "metric"
          ? `-${diff.toFixed(1)} kg til normalvægt`
          : `-${(diff / 0.45359237).toFixed(1)} lbs til normalvægt`;
    }

    const scalePercent = Math.max(0, Math.min(100, ((bmi - 15) / 25) * 100));
    const displayMin =
      unit === "metric"
        ? `${minHealthyKg.toFixed(1)} kg`
        : `${(minHealthyKg / 0.45359237).toFixed(1)} lbs`;
    const displayMax =
      unit === "metric"
        ? `${maxHealthyKg.toFixed(1)} kg`
        : `${(maxHealthyKg / 0.45359237).toFixed(1)} lbs`;
    const displayIdeal =
      unit === "metric"
        ? `${idealMidKg.toFixed(1)} kg`
        : `${(idealMidKg / 0.45359237).toFixed(1)} lbs`;

    return {
      bmi,
      category,
      categoryColor,
      diffText,
      scalePercent,
      displayMin,
      displayMax,
      displayIdeal,
      formula: `${weightInKg.toFixed(1)} / (${heightMeters.toFixed(2)} × ${heightMeters.toFixed(2)}) = ${bmi.toFixed(1)}`,
    };
  }, [genderError, ageError, heightError, weightError, heightMeters, weightInKg, unit]);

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
    const text = `BMI: ${result.bmi.toFixed(1)} (${result.category}) | Sundt vægtinterval: ${result.displayMin} - ${result.displayMax} | ${result.diffText}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bmi-beregner-1">
      <h1 className="bmi-beregner-2">BMI Beregner – Beregn dit BMI tal automatisk med alder og køn</h1>

      <section className="bmi-beregner-3" aria-label="BMI beregner værktøj">
        <div className="bmi-beregner-4" role="group" aria-label="Vælg enhedssystem">
          <button
            type="button"
            className={`bmi-beregner-5 ${unit === "metric" ? "bmi-beregner-6" : ""}`}
            onClick={() => setUnit("metric")}
            aria-pressed={unit === "metric"}
          >
            Metrisk (cm / kg)
          </button>
          <button
            type="button"
            className={`bmi-beregner-5 ${unit === "imperial" ? "bmi-beregner-6" : ""}`}
            onClick={() => setUnit("imperial")}
            aria-pressed={unit === "imperial"}
          >
            Imperial (ft-in / lbs)
          </button>
        </div>

        <div className="bmi-beregner-7">
          <div className="bmi-beregner-8">
            <label htmlFor="bmi-gender" className="bmi-beregner-9">
              Køn
            </label>
            <select
              id="bmi-gender"
              className="bmi-beregner-10"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
              aria-invalid={Boolean(genderError)}
            >
              <option value="">Vælg køn</option>
              <option value="mand">Mand</option>
              <option value="kvinde">Kvinde</option>
            </select>
            <p className="bmi-beregner-11" role="alert">
              {genderError}
            </p>
          </div>

          <div className="bmi-beregner-8">
            <label htmlFor="bmi-age" className="bmi-beregner-9">
              Alder (år)
            </label>
            <input
              id="bmi-age"
              type="number"
              min="18"
              max="120"
              className="bmi-beregner-10"
              placeholder="F.eks. 32"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              aria-invalid={Boolean(ageError)}
            />
            <p className="bmi-beregner-11" role="alert">
              {ageError}
            </p>
          </div>

          {unit === "metric" ? (
            <div className="bmi-beregner-8">
              <label htmlFor="bmi-height-cm" className="bmi-beregner-9">
                Højde (cm)
              </label>
              <input
                id="bmi-height-cm"
                type="number"
                min="100"
                max="250"
                step="0.1"
                className="bmi-beregner-10"
                placeholder="F.eks. 175"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                aria-invalid={Boolean(heightError)}
              />
              <p className="bmi-beregner-11" role="alert">
                {heightError}
              </p>
            </div>
          ) : (
            <div className="bmi-beregner-8">
              <span className="bmi-beregner-9">Højde (ft / in)</span>
              <div className="bmi-beregner-13">
                <input
                  id="bmi-height-ft"
                  aria-label="Højde i feet"
                  type="number"
                  min="3"
                  max="8"
                  className="bmi-beregner-10"
                  placeholder="ft"
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  aria-invalid={Boolean(heightError)}
                />
                <input
                  id="bmi-height-in"
                  aria-label="Højde i inches"
                  type="number"
                  min="0"
                  max="11"
                  className="bmi-beregner-10"
                  placeholder="in"
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  aria-invalid={Boolean(heightError)}
                />
              </div>
              <p className="bmi-beregner-11" role="alert">
                {heightError}
              </p>
            </div>
          )}

          {unit === "metric" ? (
            <div className="bmi-beregner-8">
              <label htmlFor="bmi-weight-kg" className="bmi-beregner-9">
                Vægt (kg)
              </label>
              <input
                id="bmi-weight-kg"
                type="number"
                min="25"
                max="350"
                step="0.1"
                className="bmi-beregner-10"
                placeholder="F.eks. 74"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                aria-invalid={Boolean(weightError)}
              />
              <p className="bmi-beregner-11" role="alert">
                {weightError}
              </p>
            </div>
          ) : (
            <div className="bmi-beregner-8">
              <label htmlFor="bmi-weight-lbs" className="bmi-beregner-9">
                Vægt (lbs)
              </label>
              <input
                id="bmi-weight-lbs"
                type="number"
                min="55"
                max="770"
                step="0.1"
                className="bmi-beregner-10"
                placeholder="F.eks. 163"
                value={weightLbs}
                onChange={(e) => setWeightLbs(e.target.value)}
                aria-invalid={Boolean(weightError)}
              />
              <p className="bmi-beregner-11" role="alert">
                {weightError}
              </p>
            </div>
          )}
        </div>

        {result && (
          <div className="bmi-beregner-14" aria-live="polite">
            <div className="bmi-beregner-15">
              <p className="bmi-beregner-16">BMI: {result.bmi.toFixed(1)}</p>
              <span
                className="bmi-beregner-17"
                style={{ backgroundColor: result.categoryColor }}
              >
                {result.category}
              </span>
            </div>

            <div className="bmi-beregner-18" aria-label="BMI skala med dynamisk indikator">
              <div
                className="bmi-beregner-19"
                style={{ left: `${result.scalePercent}%` }}
              />
            </div>
            <div className="bmi-beregner-20">
              <span>15</span>
              <span>18,5 Undervægt</span>
              <span>25 Normal</span>
              <span>30 Overvægt</span>
              <span>40+</span>
            </div>

            <div className="bmi-beregner-21">
              <div className="bmi-beregner-22">
                <span className="bmi-beregner-23">Sundt vægtinterval</span>
                <span className="bmi-beregner-24">
                  {result.displayMin} – {result.displayMax}
                </span>
              </div>
              <div className="bmi-beregner-22">
                <span className="bmi-beregner-23">Vejledende idealvægt</span>
                <span className="bmi-beregner-24">{result.displayIdeal}</span>
              </div>
              <div className="bmi-beregner-22">
                <span className="bmi-beregner-23">Vægtforskel</span>
                <span className="bmi-beregner-24">{result.diffText}</span>
              </div>
              <div className="bmi-beregner-22">
                <span className="bmi-beregner-23">Valgt profil</span>
                <span className="bmi-beregner-24">
                  {gender === "mand" ? "Mand" : "Kvinde"}, {ageNum} år
                </span>
              </div>
            </div>

            <div className="bmi-beregner-25">
              <strong>Beregning af BMI formel:</strong> {result.formula}
            </div>

            <div className="bmi-beregner-26">
              <button type="button" className="bmi-beregner-27" onClick={handleCopy}>
                {copied ? "Resultat kopieret" : "Kopiér resultat"}
              </button>
              <button type="button" className="bmi-beregner-28" onClick={handlePrint}>
                Udskriv
              </button>
              <button type="button" className="bmi-beregner-28" onClick={handleReset}>
                Nulstil
              </button>
            </div>
          </div>
        )}
      </section>

      <article className="bmi-beregner-29">
        <p className="bmi-beregner-31">
          En præcis <strong>bmi beregner</strong> gør det enkelt og hurtigt at få overblik over dit kropsmasseindeks.
          Med vores <strong>bmi udregner</strong> sker hver eneste <strong>bmi udregning</strong> automatisk i samme øjeblik,
          du udfylder dine oplysninger. Denne gratis <strong>bmiberegner</strong> giver dig et klart <strong>mål af bmi</strong>,
          så du uden besvær kan vurdere, om din vægt ligger i et sundt interval.
        </p>
        <p className="bmi-beregner-31">
          Uanset om du søger en <strong>bmi beregner mand</strong> eller en <strong>bmi beregner kvinde</strong>,
          tilpasser visningen sig med det samme. Ved at bruge vores <strong>bmi måler</strong> får du en pålidelig
          <strong>udregning af bmi</strong> samt din personlige vægtforskel i forhold til normalområdet.
        </p>

        <h2 className="bmi-beregner-30">Sådan bruger du vores BMI beregner og BMI udregner</h2>
        <p className="bmi-beregner-31">
          Det kræver ingen forudgående viden at <strong>beregne bmi</strong> eller <strong>udregne bmi</strong> online.
          Vælg først mellem metriske enheder (cm og kg) eller imperiale enheder (ft-in og lbs), og udfyld derefter køn,
          alder, højde og vægt. Der findes ingen beregn-knap, fordi værktøjet viser dit <strong>bmi tal</strong> helt automatisk.
        </p>
        <p className="bmi-beregner-31">
          Hvis et felt mangler eller indeholder en ugyldig værdi, vises en tydelig rød advarsel lige under feltet,
          som forsvinder så snart du indtaster et korrekt tal. På den måde sikrer du en fejlfri <strong>beregning af bmi</strong>
          hver eneste gang du vil <strong>beregn dit bmi</strong> eller tjekke <strong>mål bmi</strong>.
        </p>

        <h2 className="bmi-beregner-30">BMI beregner med alder, mand og kvinde</h2>
        <p className="bmi-beregner-31">
          Mange brugere søger en <strong>bmi beregner med alder</strong> og <strong>bmi beregner alder</strong>,
          fordi kropssammensætningen ændrer sig gennem livet. Når du vælger <strong>beregn bmi alder</strong>,
          får du et bedre udgangspunkt for at forstå dit resultat i relation til din livsfase.
        </p>
        <p className="bmi-beregner-31">
          Vores løsning fungerer både til <strong>beregn bmi mand</strong> og <strong>beregn bmi kvinde</strong>,
          ligesom den dækker behovene for en <strong>ny bmi beregner kvinder</strong> og <strong>bmi beregner for kvinder</strong>.
          Du kan dermed trygt bruge værktøjet til både <strong>beregning af bmi kvinder</strong> og <strong>beregning af bmi mænd</strong>.
        </p>

        <h2 className="bmi-beregner-30">Forstå beregning af BMI formel</h2>
        <p className="bmi-beregner-31">
          Selve den internationale <strong>beregn bmi formel</strong> er enkel og gennemskuelig: vægten i kilogram
          divideres med højden i meter i anden potens (kg/m²). Uanset om du kalder det <strong>beregnbmi</strong>,
          <strong>beregning af bmi formel</strong> eller <strong>beregning bmi formel</strong>, er grundprincippet det samme.
        </p>
        <p className="bmi-beregner-31">
          Når du ser din formel udregnet under resultatet, kan du følge hvert enkelt trin i din <strong>bmi udregning</strong>.
          Det giver fuld gennemsigtighed og gør det nemt at sammenligne dine tal over tid.
        </p>

        <h2 className="bmi-beregner-30">Eksempler og nyttige funktioner i hverdagen</h2>
        <p className="bmi-beregner-31">
          Forestil dig en voksen på 175 cm og 74 kg: Her giver vores <strong>bmi beregner</strong> et resultat på 24,2,
          hvilket ligger i den sunde kategori normalvægt. Hvis vægten ændres med blot få kilo, opdateres skalaen og
          vægtforskellen straks, så du kan følge din udvikling uden ventetid.
        </p>
        <p className="bmi-beregner-31">
          Med indbygget udskriv- og kopifunktion kan du gemme dit resultat til næste sundhedstjek.
          Sammen med det sunde vægtinterval og din vejledende idealvægt giver værktøjet dig alle de vigtigste nøgletal samlet ét sted.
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
              <a href="/da/bmi-beregner-boern">
                BMI beregner børn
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

      <section className="bmi-beregner-33" aria-label="Ofte stillede spørgsmål om BMI beregner">
        <h2 className="bmi-beregner-30">Ofte stillede spørgsmål (FAQ)</h2>
        {daBmiBeregnerFaqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={idx} className="bmi-beregner-34">
              <h3 className="bmi-beregner-35">
                <button
                  type="button"
                  className="bmi-beregner-36"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="bmi-beregner-37">{item.answer}</div>}
            </div>
          );
        })}
      </section>
    </div>
  );
}
