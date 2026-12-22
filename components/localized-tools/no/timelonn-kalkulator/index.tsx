"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noTimelonnKalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    timelonn: "",
    timerUke: "",
    betalteUker: "",
    skatt: "",
    overtidTimer: "",
    overtidTillegg: "",
    stilling: "",
  };

export default function noTimelonnKalkulatorComponent() {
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

    const tl = Number(values.timelonn);
    const tu = Number(values.timerUke) * (Number(values.stilling) / 100);
    const bu = Number(values.betalteUker);
    const skattPct = Number(values.skatt);
    const ot = Number(values.overtidTimer);
    const otPct = Number(values.overtidTillegg) / 100;
    const grunnl = tl * tu * bu;
    const overtidBet = ot * tl * (1 + otPct);
    const arslonn = grunnl + overtidBet;
    const ukelonn = tl * tu;
    const daglonn = ukelonn / 5;
    const manedslonn = arslonn / 12;
    const nettoTimelonn = tl * (1 - skattPct / 100);
    const feriepenger = arslonn * 0.12;
    return [
      { label: "Daglønn", value: daglonn, unit: "kr" },
      { label: "Ukelønn", value: ukelonn, unit: "kr" },
      { label: "Månedslønn", value: manedslonn, unit: "kr" },
      { label: "Årslønn", value: arslonn, unit: "kr" },
      { label: "Netto timelønn", value: nettoTimelonn, unit: "kr" },
      { label: "Overtidsbetaling", value: overtidBet, unit: "kr" },
      { label: "Feriepenger (12 %)", value: feriepenger, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="timelonn-kalkulator-1">
      <h1 className="timelonn-kalkulator-2">Timelønn kalkulator – Regn ut månedslønn, årslønn og overtid</h1>

      <section className="timelonn-kalkulator-3" aria-label="Timelønn kalkulator – Regn om timelønn til års- og månedslønn">
        <div className="timelonn-kalkulator-4">
          <div className="timelonn-kalkulator-5">
            <label htmlFor="timelonn-kalkulator-timelonn" className="timelonn-kalkulator-6">
              Timelønn (kr)
            </label>
            <input
              id="timelonn-kalkulator-timelonn"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 260"
              value={values.timelonn}
              onChange={(e) => handleChange("timelonn", e.target.value)}
              className="timelonn-kalkulator-7"
              aria-invalid={errors.timelonn ? "true" : "false"}
              aria-describedby="timelonn-kalkulator-timelonn-error"
            />
            <p id="timelonn-kalkulator-timelonn-error" className="timelonn-kalkulator-8" role="alert">
              {errors.timelonn || ""}
            </p>
          </div>
          <div className="timelonn-kalkulator-5">
            <label htmlFor="timelonn-kalkulator-timerUke" className="timelonn-kalkulator-6">
              Arbeidstimer per uke
            </label>
            <input
              id="timelonn-kalkulator-timerUke"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              placeholder="f.eks. 37.5"
              value={values.timerUke}
              onChange={(e) => handleChange("timerUke", e.target.value)}
              className="timelonn-kalkulator-7"
              aria-invalid={errors.timerUke ? "true" : "false"}
              aria-describedby="timelonn-kalkulator-timerUke-error"
            />
            <p id="timelonn-kalkulator-timerUke-error" className="timelonn-kalkulator-8" role="alert">
              {errors.timerUke || ""}
            </p>
          </div>
          <div className="timelonn-kalkulator-5">
            <label htmlFor="timelonn-kalkulator-betalteUker" className="timelonn-kalkulator-6">
              Betalte uker per år
            </label>
            <input
              id="timelonn-kalkulator-betalteUker"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 47"
              value={values.betalteUker}
              onChange={(e) => handleChange("betalteUker", e.target.value)}
              className="timelonn-kalkulator-7"
              aria-invalid={errors.betalteUker ? "true" : "false"}
              aria-describedby="timelonn-kalkulator-betalteUker-error"
            />
            <p id="timelonn-kalkulator-betalteUker-error" className="timelonn-kalkulator-8" role="alert">
              {errors.betalteUker || ""}
            </p>
          </div>
          <div className="timelonn-kalkulator-5">
            <label htmlFor="timelonn-kalkulator-skatt" className="timelonn-kalkulator-6">
              Skatteprosent (%)
            </label>
            <input
              id="timelonn-kalkulator-skatt"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 26"
              value={values.skatt}
              onChange={(e) => handleChange("skatt", e.target.value)}
              className="timelonn-kalkulator-7"
              aria-invalid={errors.skatt ? "true" : "false"}
              aria-describedby="timelonn-kalkulator-skatt-error"
            />
            <p id="timelonn-kalkulator-skatt-error" className="timelonn-kalkulator-8" role="alert">
              {errors.skatt || ""}
            </p>
          </div>
          <div className="timelonn-kalkulator-5">
            <label htmlFor="timelonn-kalkulator-overtidTimer" className="timelonn-kalkulator-6">
              Overtidstimer per år
            </label>
            <input
              id="timelonn-kalkulator-overtidTimer"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 40"
              value={values.overtidTimer}
              onChange={(e) => handleChange("overtidTimer", e.target.value)}
              className="timelonn-kalkulator-7"
              aria-invalid={errors.overtidTimer ? "true" : "false"}
              aria-describedby="timelonn-kalkulator-overtidTimer-error"
            />
            <p id="timelonn-kalkulator-overtidTimer-error" className="timelonn-kalkulator-8" role="alert">
              {errors.overtidTimer || ""}
            </p>
          </div>
          <div className="timelonn-kalkulator-5">
            <label htmlFor="timelonn-kalkulator-overtidTillegg" className="timelonn-kalkulator-6">
              Overtidstillegg (%)
            </label>
            <input
              id="timelonn-kalkulator-overtidTillegg"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 40"
              value={values.overtidTillegg}
              onChange={(e) => handleChange("overtidTillegg", e.target.value)}
              className="timelonn-kalkulator-7"
              aria-invalid={errors.overtidTillegg ? "true" : "false"}
              aria-describedby="timelonn-kalkulator-overtidTillegg-error"
            />
            <p id="timelonn-kalkulator-overtidTillegg-error" className="timelonn-kalkulator-8" role="alert">
              {errors.overtidTillegg || ""}
            </p>
          </div>
          <div className="timelonn-kalkulator-5">
            <label htmlFor="timelonn-kalkulator-stilling" className="timelonn-kalkulator-6">
              Stillingsprosent (%)
            </label>
            <input
              id="timelonn-kalkulator-stilling"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 100"
              value={values.stilling}
              onChange={(e) => handleChange("stilling", e.target.value)}
              className="timelonn-kalkulator-7"
              aria-invalid={errors.stilling ? "true" : "false"}
              aria-describedby="timelonn-kalkulator-stilling-error"
            />
            <p id="timelonn-kalkulator-stilling-error" className="timelonn-kalkulator-8" role="alert">
              {errors.stilling || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="timelonn-kalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="timelonn-kalkulator-10">
                <span className="timelonn-kalkulator-11">{item.label}</span>
                <strong className="timelonn-kalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="timelonn-kalkulator-13">
        <p>
          Denne kalkulatoren for <strong>timelønn kalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter timelønn kalkulator, lønnskalkulator timelønn, timelønns kalkulator, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du timelønn kalkulator</h2>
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
          dekker timelønn kalkulator, lønnskalkulator timelønn, timelønns kalkulator gjør det lettere å ta kloke økonomiske valg i hverdagen.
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
        <a href="/no/arslonn-kalkulator">
          Årslønn kalkulator
        </a>
        <a href="/no/manedslonn-kalkulator">
          Månedslønn kalkulator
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

      <section className="timelonn-kalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om timelønn kalkulator</h2>
        {noTimelonnKalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="timelonn-kalkulator-15">
            <h3 className="timelonn-kalkulator-16">
              <button
                type="button"
                className="timelonn-kalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="timelonn-kalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
