"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noArslonnKalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    arslonn: "",
    skatt: "",
    timerUke: "",
    bonus: "",
    stilling: "",
    feriesats: "",
  };

export default function noArslonnKalkulatorComponent() {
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

    const ar = Number(values.arslonn) * (Number(values.stilling) / 100) + Number(values.bonus);
    const skattPct = Number(values.skatt);
    const tu = Number(values.timerUke) * (Number(values.stilling) / 100);
    const feriesats = Number(values.feriesats) / 100;
    const arligSkatt = ar * (skattPct / 100);
    const nettoAr = ar - arligSkatt;
    const ukelonn = ar / 52;
    const daglonn = ukelonn / 5;
    const timelonn = tu > 0 ? ukelonn / tu : 0;
    const feriepenger = ar * feriesats;
    return [
      { label: "Månedslønn (brutto)", value: ar / 12, unit: "kr" },
      { label: "Ukelønn", value: ukelonn, unit: "kr" },
      { label: "Daglønn", value: daglonn, unit: "kr" },
      { label: "Timelønn", value: timelonn, unit: "kr" },
      { label: "Netto årslønn", value: nettoAr, unit: "kr" },
      { label: "Netto månedslønn", value: nettoAr / 12, unit: "kr" },
      { label: "Årlig skatt", value: arligSkatt, unit: "kr" },
      { label: "Feriepenger", value: feriepenger, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="arslonn-kalkulator-1">
      <h1 className="arslonn-kalkulator-2">Årslønn kalkulator – Beregn månedslønn, timelønn og feriepenger</h1>

      <section className="arslonn-kalkulator-3" aria-label="Årslønn kalkulator – Finn måneds-, uke- og timelønn">
        <div className="arslonn-kalkulator-4">
          <div className="arslonn-kalkulator-5">
            <label htmlFor="arslonn-kalkulator-arslonn" className="arslonn-kalkulator-6">
              Årslønn (kr)
            </label>
            <input
              id="arslonn-kalkulator-arslonn"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 650000"
              value={values.arslonn}
              onChange={(e) => handleChange("arslonn", e.target.value)}
              className="arslonn-kalkulator-7"
              aria-invalid={errors.arslonn ? "true" : "false"}
              aria-describedby="arslonn-kalkulator-arslonn-error"
            />
            <p id="arslonn-kalkulator-arslonn-error" className="arslonn-kalkulator-8" role="alert">
              {errors.arslonn || ""}
            </p>
          </div>
          <div className="arslonn-kalkulator-5">
            <label htmlFor="arslonn-kalkulator-skatt" className="arslonn-kalkulator-6">
              Skatteprosent (%)
            </label>
            <input
              id="arslonn-kalkulator-skatt"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 29"
              value={values.skatt}
              onChange={(e) => handleChange("skatt", e.target.value)}
              className="arslonn-kalkulator-7"
              aria-invalid={errors.skatt ? "true" : "false"}
              aria-describedby="arslonn-kalkulator-skatt-error"
            />
            <p id="arslonn-kalkulator-skatt-error" className="arslonn-kalkulator-8" role="alert">
              {errors.skatt || ""}
            </p>
          </div>
          <div className="arslonn-kalkulator-5">
            <label htmlFor="arslonn-kalkulator-timerUke" className="arslonn-kalkulator-6">
              Arbeidstimer per uke
            </label>
            <input
              id="arslonn-kalkulator-timerUke"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              placeholder="f.eks. 37.5"
              value={values.timerUke}
              onChange={(e) => handleChange("timerUke", e.target.value)}
              className="arslonn-kalkulator-7"
              aria-invalid={errors.timerUke ? "true" : "false"}
              aria-describedby="arslonn-kalkulator-timerUke-error"
            />
            <p id="arslonn-kalkulator-timerUke-error" className="arslonn-kalkulator-8" role="alert">
              {errors.timerUke || ""}
            </p>
          </div>
          <div className="arslonn-kalkulator-5">
            <label htmlFor="arslonn-kalkulator-bonus" className="arslonn-kalkulator-6">
              Bonus per år (kr)
            </label>
            <input
              id="arslonn-kalkulator-bonus"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 30000"
              value={values.bonus}
              onChange={(e) => handleChange("bonus", e.target.value)}
              className="arslonn-kalkulator-7"
              aria-invalid={errors.bonus ? "true" : "false"}
              aria-describedby="arslonn-kalkulator-bonus-error"
            />
            <p id="arslonn-kalkulator-bonus-error" className="arslonn-kalkulator-8" role="alert">
              {errors.bonus || ""}
            </p>
          </div>
          <div className="arslonn-kalkulator-5">
            <label htmlFor="arslonn-kalkulator-stilling" className="arslonn-kalkulator-6">
              Stillingsprosent (%)
            </label>
            <input
              id="arslonn-kalkulator-stilling"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 100"
              value={values.stilling}
              onChange={(e) => handleChange("stilling", e.target.value)}
              className="arslonn-kalkulator-7"
              aria-invalid={errors.stilling ? "true" : "false"}
              aria-describedby="arslonn-kalkulator-stilling-error"
            />
            <p id="arslonn-kalkulator-stilling-error" className="arslonn-kalkulator-8" role="alert">
              {errors.stilling || ""}
            </p>
          </div>
          <div className="arslonn-kalkulator-5">
            <label htmlFor="arslonn-kalkulator-feriesats" className="arslonn-kalkulator-6">
              Feriepengesats (%)
            </label>
            <input
              id="arslonn-kalkulator-feriesats"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 12"
              value={values.feriesats}
              onChange={(e) => handleChange("feriesats", e.target.value)}
              className="arslonn-kalkulator-7"
              aria-invalid={errors.feriesats ? "true" : "false"}
              aria-describedby="arslonn-kalkulator-feriesats-error"
            />
            <p id="arslonn-kalkulator-feriesats-error" className="arslonn-kalkulator-8" role="alert">
              {errors.feriesats || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="arslonn-kalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="arslonn-kalkulator-10">
                <span className="arslonn-kalkulator-11">{item.label}</span>
                <strong className="arslonn-kalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="arslonn-kalkulator-13">
        <p>
          Denne kalkulatoren for <strong>årslønn kalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter årslønn kalkulator, brutto årslønn, netto årslønn, feriepenger, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du årslønn kalkulator</h2>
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
          dekker årslønn kalkulator, brutto årslønn, netto årslønn, feriepenger gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="arslonn-kalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om årslønn kalkulator</h2>
        {noArslonnKalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="arslonn-kalkulator-15">
            <h3 className="arslonn-kalkulator-16">
              <button
                type="button"
                className="arslonn-kalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="arslonn-kalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
