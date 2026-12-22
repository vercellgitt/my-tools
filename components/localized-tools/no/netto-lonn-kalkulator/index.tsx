"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noNettoLonnKalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    bruttoAr: "",
    skatteaar: "",
    kommune: "",
    gjeldsrenter: "",
    fagforening: "",
    pensjon: "",
    reisefradrag: "",
    andreFradrag: "",
  };

export default function noNettoLonnKalkulatorComponent() {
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

    const brutto = Number(values.bruttoAr);
    const sats = Number(values.kommune) / 100;
    const totalFradrag = Number(values.gjeldsrenter) + Math.min(8000, Number(values.fagforening)) + Number(values.pensjon) + Number(values.reisefradrag) + Number(values.andreFradrag);
    const minstefradrag = Math.min(brutto * 0.46, 104450);
    const personfradrag = 108550;
    const alminnelig = Math.max(0, brutto - minstefradrag - personfradrag - totalFradrag);
    const trygdeavgift = brutto * 0.078;
    const beregnetSkatt = alminnelig * sats + trygdeavgift;
    const nettoAr = Math.max(0, brutto - beregnetSkatt);
    const effPct = brutto > 0 ? (beregnetSkatt / brutto) * 100 : 0;
    return [
      { label: "Netto månedslønn", value: nettoAr / 12, unit: "kr" },
      { label: "Netto årslønn", value: nettoAr, unit: "kr" },
      { label: "Beregnet skatt", value: beregnetSkatt, unit: "kr" },
      { label: "Effektiv skatteprosent", value: effPct, unit: "%" },
      { label: "Brutto månedslønn", value: brutto / 12, unit: "kr" },
      { label: "Samlede fradrag", value: totalFradrag, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="netto-lonn-kalkulator-1">
      <h1 className="netto-lonn-kalkulator-2">Netto lønn kalkulator – Beregn utbetalt lønn etter skatt</h1>

      <section className="netto-lonn-kalkulator-3" aria-label="Netto lønn kalkulator – Finn ut hva du får utbetalt">
        <div className="netto-lonn-kalkulator-4">
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-bruttoAr" className="netto-lonn-kalkulator-6">
              Brutto årslønn (kr)
            </label>
            <input
              id="netto-lonn-kalkulator-bruttoAr"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 680000"
              value={values.bruttoAr}
              onChange={(e) => handleChange("bruttoAr", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.bruttoAr ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-bruttoAr-error"
            />
            <p id="netto-lonn-kalkulator-bruttoAr-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.bruttoAr || ""}
            </p>
          </div>
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-skatteaar" className="netto-lonn-kalkulator-6">
              Skatteår
            </label>
            <input
              id="netto-lonn-kalkulator-skatteaar"
              type="number"
              inputMode="decimal"
              min="2020"
              step="1"
              placeholder="f.eks. 2026"
              value={values.skatteaar}
              onChange={(e) => handleChange("skatteaar", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.skatteaar ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-skatteaar-error"
            />
            <p id="netto-lonn-kalkulator-skatteaar-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.skatteaar || ""}
            </p>
          </div>
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-kommune" className="netto-lonn-kalkulator-6">
              Kommunal skattesats (%)
            </label>
            <input
              id="netto-lonn-kalkulator-kommune"
              type="number"
              inputMode="decimal"
              min="10"
              step="0.1"
              placeholder="f.eks. 22"
              value={values.kommune}
              onChange={(e) => handleChange("kommune", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.kommune ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-kommune-error"
            />
            <p id="netto-lonn-kalkulator-kommune-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.kommune || ""}
            </p>
          </div>
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-gjeldsrenter" className="netto-lonn-kalkulator-6">
              Gjeldsrenter per år (kr)
            </label>
            <input
              id="netto-lonn-kalkulator-gjeldsrenter"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 45000"
              value={values.gjeldsrenter}
              onChange={(e) => handleChange("gjeldsrenter", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.gjeldsrenter ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-gjeldsrenter-error"
            />
            <p id="netto-lonn-kalkulator-gjeldsrenter-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.gjeldsrenter || ""}
            </p>
          </div>
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-fagforening" className="netto-lonn-kalkulator-6">
              Fagforeningskontingent (kr/år)
            </label>
            <input
              id="netto-lonn-kalkulator-fagforening"
              type="number"
              inputMode="decimal"
              min="0"
              step="100"
              placeholder="f.eks. 7700"
              value={values.fagforening}
              onChange={(e) => handleChange("fagforening", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.fagforening ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-fagforening-error"
            />
            <p id="netto-lonn-kalkulator-fagforening-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.fagforening || ""}
            </p>
          </div>
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-pensjon" className="netto-lonn-kalkulator-6">
              Pensjonsinnskudd (kr/år)
            </label>
            <input
              id="netto-lonn-kalkulator-pensjon"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 12000"
              value={values.pensjon}
              onChange={(e) => handleChange("pensjon", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.pensjon ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-pensjon-error"
            />
            <p id="netto-lonn-kalkulator-pensjon-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.pensjon || ""}
            </p>
          </div>
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-reisefradrag" className="netto-lonn-kalkulator-6">
              Reisefradrag (kr/år)
            </label>
            <input
              id="netto-lonn-kalkulator-reisefradrag"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 15000"
              value={values.reisefradrag}
              onChange={(e) => handleChange("reisefradrag", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.reisefradrag ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-reisefradrag-error"
            />
            <p id="netto-lonn-kalkulator-reisefradrag-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.reisefradrag || ""}
            </p>
          </div>
          <div className="netto-lonn-kalkulator-5">
            <label htmlFor="netto-lonn-kalkulator-andreFradrag" className="netto-lonn-kalkulator-6">
              Andre fradrag (kr/år)
            </label>
            <input
              id="netto-lonn-kalkulator-andreFradrag"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 5000"
              value={values.andreFradrag}
              onChange={(e) => handleChange("andreFradrag", e.target.value)}
              className="netto-lonn-kalkulator-7"
              aria-invalid={errors.andreFradrag ? "true" : "false"}
              aria-describedby="netto-lonn-kalkulator-andreFradrag-error"
            />
            <p id="netto-lonn-kalkulator-andreFradrag-error" className="netto-lonn-kalkulator-8" role="alert">
              {errors.andreFradrag || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="netto-lonn-kalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="netto-lonn-kalkulator-10">
                <span className="netto-lonn-kalkulator-11">{item.label}</span>
                <strong className="netto-lonn-kalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="netto-lonn-kalkulator-13">
        <p>
          Denne kalkulatoren for <strong>netto lønn kalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter netto lønn kalkulator, lønn etter skatt, skattefradrag, effektiv skatteprosent, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du netto lønn kalkulator</h2>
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
          dekker netto lønn kalkulator, lønn etter skatt, skattefradrag, effektiv skatteprosent gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="netto-lonn-kalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om netto lønn kalkulator</h2>
        {noNettoLonnKalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="netto-lonn-kalkulator-15">
            <h3 className="netto-lonn-kalkulator-16">
              <button
                type="button"
                className="netto-lonn-kalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="netto-lonn-kalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
