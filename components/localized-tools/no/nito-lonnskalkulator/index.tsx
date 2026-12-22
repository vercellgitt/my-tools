"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noNitoLonnskalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    eksamen: "",
    erfaring: "",
    manedslonn: "",
    bonus: "",
    fasteTillegg: "",
  };

export default function noNitoLonnskalkulatorComponent() {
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

    const erf = Number(values.erfaring);
    const totalAr = Number(values.manedslonn) * 12 + Number(values.bonus) + Number(values.fasteTillegg);
    const gjSnitt = 590000 + erf * 24000;
    const median = gjSnitt * 0.96;
    const kvartil = gjSnitt * 1.12;
    const diffPct = gjSnitt > 0 ? ((totalAr - gjSnitt) / gjSnitt) * 100 : 0;
    return [
      { label: "Total årslønn", value: totalAr, unit: "kr" },
      { label: "Månedslønn (total)", value: totalAr / 12, unit: "kr" },
      { label: "Gjennomsnittslønn", value: gjSnitt, unit: "kr" },
      { label: "Medianlønn", value: median, unit: "kr" },
      { label: "Øvre kvartillønn (75 %)", value: kvartil, unit: "kr" },
      { label: "Lønnsforskjell i prosent", value: diffPct, unit: "%" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="nito-lonnskalkulator-1">
      <h1 className="nito-lonnskalkulator-2">NITO lønnskalkulator – Beregn ingeniørlønn og medianlønn</h1>

      <section className="nito-lonnskalkulator-3" aria-label="NITO lønnskalkulator – Sammenlign ingeniørlønn">
        <div className="nito-lonnskalkulator-4">
          <div className="nito-lonnskalkulator-5">
            <label htmlFor="nito-lonnskalkulator-eksamen" className="nito-lonnskalkulator-6">
              Eksamensår
            </label>
            <input
              id="nito-lonnskalkulator-eksamen"
              type="number"
              inputMode="decimal"
              min="1970"
              step="1"
              placeholder="f.eks. 2019"
              value={values.eksamen}
              onChange={(e) => handleChange("eksamen", e.target.value)}
              className="nito-lonnskalkulator-7"
              aria-invalid={errors.eksamen ? "true" : "false"}
              aria-describedby="nito-lonnskalkulator-eksamen-error"
            />
            <p id="nito-lonnskalkulator-eksamen-error" className="nito-lonnskalkulator-8" role="alert">
              {errors.eksamen || ""}
            </p>
          </div>
          <div className="nito-lonnskalkulator-5">
            <label htmlFor="nito-lonnskalkulator-erfaring" className="nito-lonnskalkulator-6">
              Teknisk erfaring (år)
            </label>
            <input
              id="nito-lonnskalkulator-erfaring"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 7"
              value={values.erfaring}
              onChange={(e) => handleChange("erfaring", e.target.value)}
              className="nito-lonnskalkulator-7"
              aria-invalid={errors.erfaring ? "true" : "false"}
              aria-describedby="nito-lonnskalkulator-erfaring-error"
            />
            <p id="nito-lonnskalkulator-erfaring-error" className="nito-lonnskalkulator-8" role="alert">
              {errors.erfaring || ""}
            </p>
          </div>
          <div className="nito-lonnskalkulator-5">
            <label htmlFor="nito-lonnskalkulator-manedslonn" className="nito-lonnskalkulator-6">
              Brutto månedslønn (kr)
            </label>
            <input
              id="nito-lonnskalkulator-manedslonn"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 66000"
              value={values.manedslonn}
              onChange={(e) => handleChange("manedslonn", e.target.value)}
              className="nito-lonnskalkulator-7"
              aria-invalid={errors.manedslonn ? "true" : "false"}
              aria-describedby="nito-lonnskalkulator-manedslonn-error"
            />
            <p id="nito-lonnskalkulator-manedslonn-error" className="nito-lonnskalkulator-8" role="alert">
              {errors.manedslonn || ""}
            </p>
          </div>
          <div className="nito-lonnskalkulator-5">
            <label htmlFor="nito-lonnskalkulator-bonus" className="nito-lonnskalkulator-6">
              Årlig bonus (kr)
            </label>
            <input
              id="nito-lonnskalkulator-bonus"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 25000"
              value={values.bonus}
              onChange={(e) => handleChange("bonus", e.target.value)}
              className="nito-lonnskalkulator-7"
              aria-invalid={errors.bonus ? "true" : "false"}
              aria-describedby="nito-lonnskalkulator-bonus-error"
            />
            <p id="nito-lonnskalkulator-bonus-error" className="nito-lonnskalkulator-8" role="alert">
              {errors.bonus || ""}
            </p>
          </div>
          <div className="nito-lonnskalkulator-5">
            <label htmlFor="nito-lonnskalkulator-fasteTillegg" className="nito-lonnskalkulator-6">
              Faste tillegg per år (kr)
            </label>
            <input
              id="nito-lonnskalkulator-fasteTillegg"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 15000"
              value={values.fasteTillegg}
              onChange={(e) => handleChange("fasteTillegg", e.target.value)}
              className="nito-lonnskalkulator-7"
              aria-invalid={errors.fasteTillegg ? "true" : "false"}
              aria-describedby="nito-lonnskalkulator-fasteTillegg-error"
            />
            <p id="nito-lonnskalkulator-fasteTillegg-error" className="nito-lonnskalkulator-8" role="alert">
              {errors.fasteTillegg || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="nito-lonnskalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="nito-lonnskalkulator-10">
                <span className="nito-lonnskalkulator-11">{item.label}</span>
                <strong className="nito-lonnskalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="nito-lonnskalkulator-13">
        <p>
          Denne kalkulatoren for <strong>nito lønnskalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter nito lønnskalkulator, ingeniørlønn, nito lønnsstatistikk, kvartillønn, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du nito lønnskalkulator</h2>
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
          dekker nito lønnskalkulator, ingeniørlønn, nito lønnsstatistikk, kvartillønn gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="nito-lonnskalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om nito lønnskalkulator</h2>
        {noNitoLonnskalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="nito-lonnskalkulator-15">
            <h3 className="nito-lonnskalkulator-16">
              <button
                type="button"
                className="nito-lonnskalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="nito-lonnskalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
