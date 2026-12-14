"use client";

import React, { useState, useMemo } from "react";
import DOMPurify from "isomorphic-dompurify";
import "./style.css";
import { kalorieberegnerFaqs } from "./faq";

type Gender = "male" | "female";
type ActivityKey = "sedentary" | "light" | "moderate" | "active" | "very_active";
type GoalKey = "lose" | "maintain" | "gain";

const ACTIVITY_MULTIPLIERS: Record<ActivityKey, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export default function KalorieberegnerTool() {
  const [ageStr, setAgeStr] = useState<string>("30");
  const [gender, setGender] = useState<Gender>("male");
  const [heightStr, setHeightStr] = useState<string>("178");
  const [weightStr, setWeightStr] = useState<string>("78");
  const [activity, setActivity] = useState<ActivityKey>("moderate");
  const [goal, setGoal] = useState<GoalKey>("maintain");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const calc = useMemo(() => {
    const age = Number(ageStr);
    const height = Number(heightStr);
    const weight = Number(weightStr);

    if (
      ageStr.trim() === "" ||
      heightStr.trim() === "" ||
      weightStr.trim() === "" ||
      Number.isNaN(age) ||
      Number.isNaN(height) ||
      Number.isNaN(weight) ||
      age <= 0 ||
      age > 120 ||
      height <= 50 ||
      height > 260 ||
      weight <= 20 ||
      weight > 400
    ) {
      return {
        valid: false,
        error: "Indtast venligst gyldige tal for alder (1-120), højde (cm) og vægt (kg) for at se resultatet.",
      };
    }

    // Mifflin-St Jeor BMR
    const baseBmr = 10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161);
    const bmr = Math.round(baseBmr);
    const tdee = Math.round(bmr * ACTIVITY_MULTIPLIERS[activity]);

    const goalCalories =
      goal === "lose" ? Math.max(1200, tdee - 500) : goal === "gain" ? tdee + 400 : tdee;

    const proteinGrams = Math.round((goalCalories * 0.3) / 4);
    const carbGrams = Math.round((goalCalories * 0.4) / 4);
    const fatGrams = Math.round((goalCalories * 0.3) / 9);

    return {
      valid: true,
      bmr,
      tdee,
      goalCalories,
      proteinGrams,
      carbGrams,
      fatGrams,
    };
  }, [ageStr, gender, heightStr, weightStr, activity, goal]);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <article className="kalorieberegner-1">
      <h1 className="kalorieberegner-2">
        Kalorieberegner – beregn kaloriebehov og beregn kalorieindtag automatisk
      </h1>

      <section className="kalorieberegner-3" aria-label="Automatisk kalorieberegner">
        <div className="kalorieberegner-4">
          <div className="kalorieberegner-5">
            <label htmlFor="kal-alder" className="kalorieberegner-6">
              Alder (år)
            </label>
            <input
              id="kal-alder"
              type="number"
              min="1"
              max="120"
              className="kalorieberegner-7"
              value={ageStr}
              onChange={(e) => setAgeStr(e.target.value)}
            />
          </div>

          <div className="kalorieberegner-5">
            <label htmlFor="kal-kon" className="kalorieberegner-6">
              Køn
            </label>
            <select
              id="kal-kon"
              className="kalorieberegner-8"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
            >
              <option value="male">Mand</option>
              <option value="female">Kvinde</option>
            </select>
          </div>

          <div className="kalorieberegner-5">
            <label htmlFor="kal-hojde" className="kalorieberegner-6">
              Højde (cm)
            </label>
            <input
              id="kal-hojde"
              type="number"
              min="50"
              max="260"
              className="kalorieberegner-7"
              value={heightStr}
              onChange={(e) => setHeightStr(e.target.value)}
            />
          </div>

          <div className="kalorieberegner-5">
            <label htmlFor="kal-vaegt" className="kalorieberegner-6">
              Vægt (kg)
            </label>
            <input
              id="kal-vaegt"
              type="number"
              min="20"
              max="400"
              step="0.1"
              className="kalorieberegner-7"
              value={weightStr}
              onChange={(e) => setWeightStr(e.target.value)}
            />
          </div>

          <div className="kalorieberegner-5">
            <label htmlFor="kal-aktivitet" className="kalorieberegner-6">
              Daglig fysisk aktivitet
            </label>
            <select
              id="kal-aktivitet"
              className="kalorieberegner-8"
              value={activity}
              onChange={(e) => setActivity(e.target.value as ActivityKey)}
            >
              <option value="sedentary">Stillesiddende (lidt eller ingen motion)</option>
              <option value="light">Let aktiv (let motion 1–3 dage/uge)</option>
              <option value="moderate">Moderat aktiv (motion 3–5 dage/uge)</option>
              <option value="active">Meget aktiv (hård motion 6–7 dage/uge)</option>
              <option value="very_active">Ekstra aktiv (fysisk arbejde + hård træning)</option>
            </select>
          </div>

          <div className="kalorieberegner-5">
            <label htmlFor="kal-mal" className="kalorieberegner-6">
              Mål
            </label>
            <select
              id="kal-mal"
              className="kalorieberegner-8"
              value={goal}
              onChange={(e) => setGoal(e.target.value as GoalKey)}
            >
              <option value="lose">Vægttab (ca. -500 kcal/dag)</option>
              <option value="maintain">Hold vægten</option>
              <option value="gain">Vægtøgning (ca. +400 kcal/dag)</option>
            </select>
          </div>
        </div>

        {!calc.valid ? (
          <div role="alert" className="kalorieberegner-9">
            {calc.error}
          </div>
        ) : (
          <div className="kalorieberegner-10" aria-live="polite">
            <div className="kalorieberegner-11">
              <span className="kalorieberegner-12">BMR (hvileforbrænding)</span>
              <span className="kalorieberegner-13">{calc.bmr} kcal / dag</span>
            </div>

            <div className="kalorieberegner-11">
              <span className="kalorieberegner-12">Dagligt kaloriebehov (TDEE)</span>
              <span className="kalorieberegner-13">{calc.tdee} kcal / dag</span>
            </div>

            <div className="kalorieberegner-11">
              <span className="kalorieberegner-12">Vejledende kalorieindtag efter mål</span>
              <span className="kalorieberegner-13">{calc.goalCalories} kcal / dag</span>
            </div>

            <div className="kalorieberegner-11">
              <span className="kalorieberegner-12">Protein, kulhydrater og fedt</span>
              <span className="kalorieberegner-13">
                {calc.proteinGrams}g P · {calc.carbGrams}g K · {calc.fatGrams}g F
              </span>
            </div>
          </div>
        )}
      </section>

      <p className="kalorieberegner-14">
        Denne <strong>kalorieberegner</strong> hjælper dig med hurtigt at <strong>beregn kaloriebehov</strong> og <strong>beregn kalorieindtag</strong> ud fra din alder, højde, vægt, køn, fysiske aktivitet og mål.
      </p>
      <p className="kalorieberegner-14">
        Værktøjet opdaterer automatisk BMR, det samlede daglige kaloriebehov (TDEE), det målrettede kalorieindtag samt en vejledende fordeling af protein, kulhydrater og fedt uden knapper.
      </p>
      <p className="kalorieberegner-14">
        Hvis et nødvendigt tal mangler eller ligger uden for gyldige værdier, vises en tydelig advarsel, så du nemt kan indtaste fuldstændige oplysninger.
      </p>

      <div className="kalorieberegner-17">
        <svg
          width="100%"
          height="130"
          viewBox="0 0 640 130"
          role="img"
          aria-label="Illustration af kalorieberegning fra BMR og aktivitet til kalorieindtag og makronæringsstoffer"
        >
          <rect x="10" y="20" width="180" height="86" rx="8" fill="#ffffff" stroke="#c8102e" strokeWidth="2" />
          <text x="100" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Krop &amp; Aktivitet
          </text>
          <text x="100" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            Alder, højde, vægt &amp; mål
          </text>

          <line x1="196" y1="63" x2="234" y2="63" stroke="#c8102e" strokeWidth="2.5" />
          <polygon points="234,58 244,63 234,68" fill="#c8102e" />

          <rect x="250" y="20" width="180" height="86" rx="8" fill="#ffffff" stroke="#111827" strokeWidth="2" />
          <text x="340" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            BMR &amp; TDEE
          </text>
          <text x="340" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            Automatisk energibehov
          </text>

          <line x1="436" y1="63" x2="474" y2="63" stroke="#c8102e" strokeWidth="2.5" />
          <polygon points="474,58 484,63 474,68" fill="#c8102e" />

          <rect x="490" y="20" width="140" height="86" rx="8" fill="#fef2f2" stroke="#c8102e" strokeWidth="2" />
          <text x="560" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fill="#111827">
            Kalorier &amp; Makro
          </text>
          <text x="560" y="78" textAnchor="middle" fontSize="12" fill="#374151">
            Protein, kulhydrat, fedt
          </text>
        </svg>
      </div>

      <h2 className="kalorieberegner-16">Sådan bruger du en kalorieberegner i hverdagen</h2>
      <p className="kalorieberegner-14">
        Indtast din alder, højde og vægt, og vælg køn, aktivitetsniveau og mål for straks at se dine beregnede tal.
      </p>
      <p className="kalorieberegner-14">
        En kalorieberegner gør det nemt at få et hurtigt overblik over dit daglige energiniveau uden manuel regning.
      </p>

      <h2 className="kalorieberegner-16">Sådan hjælper værktøjet dig med at beregn kaloriebehov</h2>
      <p className="kalorieberegner-14">
        Når du skal beregn kaloriebehov, tager værktøjet både udgangspunkt i hvileforbrændingen (BMR) og din fysiske aktivitet (TDEE).
      </p>
      <p className="kalorieberegner-14">
        Det giver et realistisk udgangspunkt for, hvor mange kalorier din krop omtrent forbrænder på en almindelig dag.
      </p>

      <h2 className="kalorieberegner-16">Brug siden til at beregn kalorieindtag efter dit mål</h2>
      <p className="kalorieberegner-14">
        Uanset om du vil tabe dig, holde vægten eller tage på, kan du bruge siden til at beregn kalorieindtag på en overskuelig måde.
      </p>
      <p className="kalorieberegner-14">
        Du får samtidig et vejledende bud på gram protein, kulhydrater og fedt til dine daglige måltider.
      </p>

      <h2 className="kalorieberegner-16">Vigtige forbehold ved energiberegning</h2>
      <p className="kalorieberegner-14">
        Alle resultater er vejledende estimater og bør tilpasses dine egne erfaringer, din træning og eventuel faglig rådgivning.
      </p>
      <p className="kalorieberegner-14">
        Værktøjet fungerer hurtigt og direkte i browseren uden at gemme personlige helbredsoplysninger eksternt.
      </p>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>
          Disse beregnere og værktøjer kan også være nyttige:
        </p>

        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
              <a href="/da/datoberegner">
                Datoberegner
              </a>
              <a href="/da/tidsberegner">
                Tidsberegner
              </a>
              <a href="/da/terminsberegner-uge-for-uge">
                Terminsberegner uge for uge
              </a>
            `),
          }}
        />
      </div>

      <section className="kalorieberegner-18" aria-label="Ofte stillede spørgsmål">
        {kalorieberegnerFaqs.map((faq, idx) => {
          const isOpen = openFaqIndex === idx;
          return (
            <div key={faq.question} className="kalorieberegner-19">
              <h3 className="kalorieberegner-21">
                <button
                  type="button"
                  className="kalorieberegner-15"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
              </h3>
              {isOpen && <div className="kalorieberegner-20">{faq.answer}</div>}
            </div>
          );
        })}
      </section>
    </article>
  );
}
