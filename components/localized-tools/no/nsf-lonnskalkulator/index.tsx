"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noNsfLonnskalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    arslonn: "",
    ansiennitet: "",
    timerUke: "",
    stilling: "",
    kveld: "",
    natt: "",
    helg: "",
    overtidTimer: "",
  };

export default function noNsfLonnskalkulatorComponent() {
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

    const stilling = Number(values.stilling) / 100;
    const grunnl = Number(values.arslonn) * stilling;
    const arstimer = Number(values.timerUke) * 52 * stilling;
    const timelonn = arstimer > 0 ? grunnl / arstimer : 0;
    const kveldNatt = Number(values.kveld) + Number(values.natt);
    const helg = Number(values.helg);
    const overtid = Number(values.overtidTimer) * timelonn * 1.5;
    const total = grunnl + kveldNatt + helg + overtid;
    return [
      { label: "Grunnlønn", value: grunnl, unit: "kr" },
      { label: "Månedslønn (total)", value: total / 12, unit: "kr" },
      { label: "Årslønn (grunn + tillegg)", value: total, unit: "kr" },
      { label: "Timelønn (grunn)", value: timelonn, unit: "kr" },
      { label: "Kvelds- og nattillegg", value: kveldNatt, unit: "kr" },
      { label: "Helgetillegg", value: helg, unit: "kr" },
      { label: "Overtidsbetaling", value: overtid, unit: "kr" },
      { label: "Total lønn per år", value: total, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="nsf-lonnskalkulator-1">
      <h1 className="nsf-lonnskalkulator-2">NSF lønnskalkulator – Beregn sykepleierlønn, vakt- og helgetillegg</h1>

      <section className="nsf-lonnskalkulator-3" aria-label="NSF lønnskalkulator – Sykepleierlønn med tillegg">
        <div className="nsf-lonnskalkulator-4">
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-arslonn" className="nsf-lonnskalkulator-6">
              Grunnlønn per år (kr)
            </label>
            <input
              id="nsf-lonnskalkulator-arslonn"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 560000"
              value={values.arslonn}
              onChange={(e) => handleChange("arslonn", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.arslonn ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-arslonn-error"
            />
            <p id="nsf-lonnskalkulator-arslonn-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.arslonn || ""}
            </p>
          </div>
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-ansiennitet" className="nsf-lonnskalkulator-6">
              Ansiennitet (år)
            </label>
            <input
              id="nsf-lonnskalkulator-ansiennitet"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 6"
              value={values.ansiennitet}
              onChange={(e) => handleChange("ansiennitet", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.ansiennitet ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-ansiennitet-error"
            />
            <p id="nsf-lonnskalkulator-ansiennitet-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.ansiennitet || ""}
            </p>
          </div>
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-timerUke" className="nsf-lonnskalkulator-6">
              Arbeidstimer per uke
            </label>
            <input
              id="nsf-lonnskalkulator-timerUke"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              placeholder="f.eks. 35.5"
              value={values.timerUke}
              onChange={(e) => handleChange("timerUke", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.timerUke ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-timerUke-error"
            />
            <p id="nsf-lonnskalkulator-timerUke-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.timerUke || ""}
            </p>
          </div>
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-stilling" className="nsf-lonnskalkulator-6">
              Stillingsprosent (%)
            </label>
            <input
              id="nsf-lonnskalkulator-stilling"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 100"
              value={values.stilling}
              onChange={(e) => handleChange("stilling", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.stilling ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-stilling-error"
            />
            <p id="nsf-lonnskalkulator-stilling-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.stilling || ""}
            </p>
          </div>
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-kveld" className="nsf-lonnskalkulator-6">
              Kveldstillegg per år (kr)
            </label>
            <input
              id="nsf-lonnskalkulator-kveld"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 25000"
              value={values.kveld}
              onChange={(e) => handleChange("kveld", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.kveld ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-kveld-error"
            />
            <p id="nsf-lonnskalkulator-kveld-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.kveld || ""}
            </p>
          </div>
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-natt" className="nsf-lonnskalkulator-6">
              Nattillegg per år (kr)
            </label>
            <input
              id="nsf-lonnskalkulator-natt"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 30000"
              value={values.natt}
              onChange={(e) => handleChange("natt", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.natt ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-natt-error"
            />
            <p id="nsf-lonnskalkulator-natt-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.natt || ""}
            </p>
          </div>
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-helg" className="nsf-lonnskalkulator-6">
              Helgetillegg per år (kr)
            </label>
            <input
              id="nsf-lonnskalkulator-helg"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 22000"
              value={values.helg}
              onChange={(e) => handleChange("helg", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.helg ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-helg-error"
            />
            <p id="nsf-lonnskalkulator-helg-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.helg || ""}
            </p>
          </div>
          <div className="nsf-lonnskalkulator-5">
            <label htmlFor="nsf-lonnskalkulator-overtidTimer" className="nsf-lonnskalkulator-6">
              Overtidstimer per år
            </label>
            <input
              id="nsf-lonnskalkulator-overtidTimer"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 25"
              value={values.overtidTimer}
              onChange={(e) => handleChange("overtidTimer", e.target.value)}
              className="nsf-lonnskalkulator-7"
              aria-invalid={errors.overtidTimer ? "true" : "false"}
              aria-describedby="nsf-lonnskalkulator-overtidTimer-error"
            />
            <p id="nsf-lonnskalkulator-overtidTimer-error" className="nsf-lonnskalkulator-8" role="alert">
              {errors.overtidTimer || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="nsf-lonnskalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="nsf-lonnskalkulator-10">
                <span className="nsf-lonnskalkulator-11">{item.label}</span>
                <strong className="nsf-lonnskalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="nsf-lonnskalkulator-13">
        <p>
          Denne kalkulatoren for <strong>nsf lønnskalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter nsf lønnskalkulator, sykepleierlønn, kveldstillegg, nattillegg, helgetillegg, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du nsf lønnskalkulator</h2>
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
          dekker nsf lønnskalkulator, sykepleierlønn, kveldstillegg, nattillegg, helgetillegg gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="nsf-lonnskalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om nsf lønnskalkulator</h2>
        {noNsfLonnskalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="nsf-lonnskalkulator-15">
            <h3 className="nsf-lonnskalkulator-16">
              <button
                type="button"
                className="nsf-lonnskalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="nsf-lonnskalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
