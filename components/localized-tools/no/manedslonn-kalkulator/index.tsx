"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noManedslonnKalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    manedslonn: "",
    skatt: "",
    timerUke: "",
    stilling: "",
    bonus: "",
    pensjon: "",
    andreTrekk: "",
  };

export default function noManedslonnKalkulatorComponent() {
  const [values, setValues] = useState<Record<string, string>>(INITIAL_VALUES);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const errors = useMemo(() => {
    const errs: Record<string, string> = {};
    Object.keys(INITIAL_VALUES).forEach((k) => {
      const v = values[k];
      if (v === "" || v === undefined || Number.isNaN(Number(v))) {
        errs[k] = "Vennligst fyll ut dette feltet.";
      }
    });
    return errs;
  }, [values]);

  const isComplete = Object.keys(errors).length === 0;

  const results: ResultItem[] = useMemo(() => {
    if (!isComplete) return [];

    const bruttoM = Number(values.manedslonn) * (Number(values.stilling) / 100) + Number(values.bonus);
    const pensjonKr = bruttoM * (Number(values.pensjon) / 100);
    const skattKr = Math.max(0, bruttoM - pensjonKr) * (Number(values.skatt) / 100);
    const nettoM = bruttoM - pensjonKr - skattKr - Number(values.andreTrekk);
    const arslonn = bruttoM * 12;
    const ukelonn = arslonn / 52;
    const daglonn = ukelonn / 5;
    const tu = Number(values.timerUke) * (Number(values.stilling) / 100);
    const timelonn = tu > 0 ? ukelonn / tu : 0;
    return [
      { label: "Brutto månedslønn", value: bruttoM, unit: "kr" },
      { label: "Netto månedslønn", value: nettoM, unit: "kr" },
      { label: "Årslønn (brutto)", value: arslonn, unit: "kr" },
      { label: "Timelønn", value: timelonn, unit: "kr" },
      { label: "Ukelønn", value: ukelonn, unit: "kr" },
      { label: "Daglønn", value: daglonn, unit: "kr" },
      { label: "Månedlig skatt", value: skattKr, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="manedslonn-kalkulator-1">
      <h1 className="manedslonn-kalkulator-2">Månedslønn kalkulator – Beregn netto månedslønn og årslønn</h1>

      <section className="manedslonn-kalkulator-3" aria-label="Månedslønn kalkulator – Beregn netto og brutto per måned">
        <div className="manedslonn-kalkulator-4">
          <div className="manedslonn-kalkulator-5">
            <label htmlFor="manedslonn-kalkulator-manedslonn" className="manedslonn-kalkulator-6">
              Brutto månedslønn (kr)
            </label>
            <input
              id="manedslonn-kalkulator-manedslonn"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 50000"
              value={values.manedslonn}
              onChange={(e) => handleChange("manedslonn", e.target.value)}
              className="manedslonn-kalkulator-7"
              aria-invalid={errors.manedslonn ? "true" : "false"}
              aria-describedby="manedslonn-kalkulator-manedslonn-error"
            />
            <p id="manedslonn-kalkulator-manedslonn-error" className="manedslonn-kalkulator-8" role="alert">
              {errors.manedslonn || ""}
            </p>
          </div>
          <div className="manedslonn-kalkulator-5">
            <label htmlFor="manedslonn-kalkulator-skatt" className="manedslonn-kalkulator-6">
              Skatteprosent (%)
            </label>
            <input
              id="manedslonn-kalkulator-skatt"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 28"
              value={values.skatt}
              onChange={(e) => handleChange("skatt", e.target.value)}
              className="manedslonn-kalkulator-7"
              aria-invalid={errors.skatt ? "true" : "false"}
              aria-describedby="manedslonn-kalkulator-skatt-error"
            />
            <p id="manedslonn-kalkulator-skatt-error" className="manedslonn-kalkulator-8" role="alert">
              {errors.skatt || ""}
            </p>
          </div>
          <div className="manedslonn-kalkulator-5">
            <label htmlFor="manedslonn-kalkulator-timerUke" className="manedslonn-kalkulator-6">
              Arbeidstimer per uke
            </label>
            <input
              id="manedslonn-kalkulator-timerUke"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              placeholder="f.eks. 37.5"
              value={values.timerUke}
              onChange={(e) => handleChange("timerUke", e.target.value)}
              className="manedslonn-kalkulator-7"
              aria-invalid={errors.timerUke ? "true" : "false"}
              aria-describedby="manedslonn-kalkulator-timerUke-error"
            />
            <p id="manedslonn-kalkulator-timerUke-error" className="manedslonn-kalkulator-8" role="alert">
              {errors.timerUke || ""}
            </p>
          </div>
          <div className="manedslonn-kalkulator-5">
            <label htmlFor="manedslonn-kalkulator-stilling" className="manedslonn-kalkulator-6">
              Stillingsprosent (%)
            </label>
            <input
              id="manedslonn-kalkulator-stilling"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 100"
              value={values.stilling}
              onChange={(e) => handleChange("stilling", e.target.value)}
              className="manedslonn-kalkulator-7"
              aria-invalid={errors.stilling ? "true" : "false"}
              aria-describedby="manedslonn-kalkulator-stilling-error"
            />
            <p id="manedslonn-kalkulator-stilling-error" className="manedslonn-kalkulator-8" role="alert">
              {errors.stilling || ""}
            </p>
          </div>
          <div className="manedslonn-kalkulator-5">
            <label htmlFor="manedslonn-kalkulator-bonus" className="manedslonn-kalkulator-6">
              Månedlig bonus (kr)
            </label>
            <input
              id="manedslonn-kalkulator-bonus"
              type="number"
              inputMode="decimal"
              min="0"
              step="100"
              placeholder="f.eks. 2000"
              value={values.bonus}
              onChange={(e) => handleChange("bonus", e.target.value)}
              className="manedslonn-kalkulator-7"
              aria-invalid={errors.bonus ? "true" : "false"}
              aria-describedby="manedslonn-kalkulator-bonus-error"
            />
            <p id="manedslonn-kalkulator-bonus-error" className="manedslonn-kalkulator-8" role="alert">
              {errors.bonus || ""}
            </p>
          </div>
          <div className="manedslonn-kalkulator-5">
            <label htmlFor="manedslonn-kalkulator-pensjon" className="manedslonn-kalkulator-6">
              Pensjonstrekk (%)
            </label>
            <input
              id="manedslonn-kalkulator-pensjon"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 2"
              value={values.pensjon}
              onChange={(e) => handleChange("pensjon", e.target.value)}
              className="manedslonn-kalkulator-7"
              aria-invalid={errors.pensjon ? "true" : "false"}
              aria-describedby="manedslonn-kalkulator-pensjon-error"
            />
            <p id="manedslonn-kalkulator-pensjon-error" className="manedslonn-kalkulator-8" role="alert">
              {errors.pensjon || ""}
            </p>
          </div>
          <div className="manedslonn-kalkulator-5">
            <label htmlFor="manedslonn-kalkulator-andreTrekk" className="manedslonn-kalkulator-6">
              Andre trekk per måned (kr)
            </label>
            <input
              id="manedslonn-kalkulator-andreTrekk"
              type="number"
              inputMode="decimal"
              min="0"
              step="50"
              placeholder="f.eks. 500"
              value={values.andreTrekk}
              onChange={(e) => handleChange("andreTrekk", e.target.value)}
              className="manedslonn-kalkulator-7"
              aria-invalid={errors.andreTrekk ? "true" : "false"}
              aria-describedby="manedslonn-kalkulator-andreTrekk-error"
            />
            <p id="manedslonn-kalkulator-andreTrekk-error" className="manedslonn-kalkulator-8" role="alert">
              {errors.andreTrekk || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="manedslonn-kalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="manedslonn-kalkulator-10">
                <span className="manedslonn-kalkulator-11">{item.label}</span>
                <strong className="manedslonn-kalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="manedslonn-kalkulator-13">
        <p>
          Denne kalkulatoren for <strong>månedslønn kalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter månedslønn kalkulator, lønnskalkulator månedslønn, netto månedslønn, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du månedslønn kalkulator</h2>
        <p>
          Fyll inn tallene i feltene over i takt med din egen arbeidssituasjon. Det finnes ingen
          beregn-knapp fordi kalkulatoren oppdaterer seg automatisk i sanntid.
        </p>
        <p>
          Endre verdiene så ofte du vil for å teste ulike scenarier som endret skatteprosent,
          ekstra bonus eller justert stillingsprosent.
        </p>

        <h2>Viktige funksjoner i kalkulatoren</h2>
        <p>
          Verktøyet er bygget med ren CSS for lynrask lasting under ett sekund og full
          tilgjengelighet på både mobil, nettbrett og datamaskin.
        </p>
        <p>
          Hver verdi formateres automatisk etter norsk tallstandard (nb-NO) slik at store beløp
          blir enkle å lese og sammenligne.
        </p>

        <h2>Eksempler på bruk i hverdagen</h2>
        <p>
          Mange bruker denne kalkulatoren før lønnsforhandlinger, ved bytte av arbeidsgiver eller
          for å planlegge månedlige utgifter og sparing mer presist.
        </p>
        <p>
          Ved å sammenligne ulike alternativer side om side får du bedre kontroll over både brutto
          og netto inntekt gjennom året.
        </p>

        <h2>Hvorfor pålitelig lønnsberegning er viktig</h2>
        <p>
          Norske lønns- og skatteregler kan virke kompliserte. Et spesialisert verktøy som
          dekker månedslønn kalkulator, lønnskalkulator månedslønn, netto månedslønn gjør det lettere å ta kloke økonomiske valg i hverdagen.
        </p>
        <p>
          Husk at resultatene er veiledende estimater. Kontroller alltid endelig skattetrekk og
          fradrag mot ditt offisielle skattekort hos Skatteetaten.
        </p>
      </article>

      {/* Internal and External Links */}
      <div className="maintenance-1">
        <p>Disse kalkulatorene og verktøyene kan også være nyttige:</p>
        <p
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(`
        <a href="/no/lonnskalkulator">
          Lønnskalkulator
        </a>
        <a href="/no/timelonn-kalkulator">
          Timelønn kalkulator
        </a>
        <a href="/no/arslonn-kalkulator">
          Årslønn kalkulator
        </a>
        <a href="/no/netto-lonn-kalkulator">
          Netto lønn kalkulator
        </a>
        <a href="/no/lonn-ved-permittering">
          Lønn ved permittering
        </a>
        <a href="/no/skattekalkulator-pensjon">
          Skattekalkulator pensjon
        </a>
        <a href="/no/finansforbundet-lonnskalkulator">
          Finansforbundet lønnskalkulator
        </a>
        <a href="/no/lonnskalkulator-ks">
          Lønnskalkulator KS
        </a>
        <a href="/no/lonnskalkulator-utdanningsforbundet">
          Lønnskalkulator Utdanningsforbundet
        </a>
        <a href="/no/nsf-lonnskalkulator">
          NSF lønnskalkulator
        </a>
        <a href="/no/tekna-lonnskalkulator">
          Tekna lønnskalkulator
        </a>
        <a href="/no/nito-lonnskalkulator">
          NITO lønnskalkulator
        </a>
        <a href="/no/datokalkulator">
          Datokalkulator
        </a>
        <a href="/no/tidskalkulator">
          Tidskalkulator
        </a>
        <a href="/no/ukenummer-kalkulator">
          Ukenummer kalkulator
        </a>
        <a href="/no/kalender-med-ukenummer">
          Kalender med ukenummer
        </a>
      `),
          }}
        />
      </div>

      <section className="manedslonn-kalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om månedslønn kalkulator</h2>
        {noManedslonnKalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="manedslonn-kalkulator-15">
            <h3 className="manedslonn-kalkulator-16">
              <button
                type="button"
                className="manedslonn-kalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="manedslonn-kalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
