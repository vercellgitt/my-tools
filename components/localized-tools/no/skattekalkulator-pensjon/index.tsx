"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noSkattekalkulatorPensjonFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    pensjonAr: "",
    alder: "",
    skatteaar: "",
    andreInntekter: "",
    rentefradrag: "",
    pensjonsgrad: "",
  };

export default function noSkattekalkulatorPensjonComponent() {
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

    const pensjon = Number(values.pensjonAr) * (Number(values.pensjonsgrad) / 100);
    const totalInntekt = pensjon + Number(values.andreInntekter);
    const renteFradrag = Number(values.rentefradrag);
    const pensjonsfradrag = Math.max(0, 35500 - Math.max(0, pensjon - 260000) * 0.16);
    const alminnelig = Math.max(0, totalInntekt - Math.min(totalInntekt * 0.40, 86250) - 108550 - renteFradrag);
    const trygdeavgift = pensjon * 0.051 + Number(values.andreInntekter) * 0.078;
    const arligSkatt = Math.max(0, alminnelig * 0.22 + trygdeavgift - pensjonsfradrag);
    const nettoPensjon = Math.max(0, totalInntekt - arligSkatt);
    const effPct = totalInntekt > 0 ? (arligSkatt / totalInntekt) * 100 : 0;
    return [
      { label: "Årlig skatt", value: arligSkatt, unit: "kr" },
      { label: "Netto pensjon per år", value: nettoPensjon, unit: "kr" },
      { label: "Månedlig utbetaling", value: nettoPensjon / 12, unit: "kr" },
      { label: "Effektiv skatteprosent", value: effPct, unit: "%" },
      { label: "Samlet skattefradrag (pensjon + rente)", value: pensjonsfradrag + renteFradrag * 0.22, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="skattekalkulator-pensjon-1">
      <h1 className="skattekalkulator-pensjon-2">Skattekalkulator pensjon – Beregn skatt og netto utbetaling</h1>

      <section className="skattekalkulator-pensjon-3" aria-label="Skattekalkulator pensjon – Beregn skatt på pensjon">
        <div className="skattekalkulator-pensjon-4">
          <div className="skattekalkulator-pensjon-5">
            <label htmlFor="skattekalkulator-pensjon-pensjonAr" className="skattekalkulator-pensjon-6">
              Årlig pensjon (kr)
            </label>
            <input
              id="skattekalkulator-pensjon-pensjonAr"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 360000"
              value={values.pensjonAr}
              onChange={(e) => handleChange("pensjonAr", e.target.value)}
              className="skattekalkulator-pensjon-7"
              aria-invalid={errors.pensjonAr ? "true" : "false"}
              aria-describedby="skattekalkulator-pensjon-pensjonAr-error"
            />
            <p id="skattekalkulator-pensjon-pensjonAr-error" className="skattekalkulator-pensjon-8" role="alert">
              {errors.pensjonAr || ""}
            </p>
          </div>
          <div className="skattekalkulator-pensjon-5">
            <label htmlFor="skattekalkulator-pensjon-alder" className="skattekalkulator-pensjon-6">
              Alder (år)
            </label>
            <input
              id="skattekalkulator-pensjon-alder"
              type="number"
              inputMode="decimal"
              min="62"
              step="1"
              placeholder="f.eks. 67"
              value={values.alder}
              onChange={(e) => handleChange("alder", e.target.value)}
              className="skattekalkulator-pensjon-7"
              aria-invalid={errors.alder ? "true" : "false"}
              aria-describedby="skattekalkulator-pensjon-alder-error"
            />
            <p id="skattekalkulator-pensjon-alder-error" className="skattekalkulator-pensjon-8" role="alert">
              {errors.alder || ""}
            </p>
          </div>
          <div className="skattekalkulator-pensjon-5">
            <label htmlFor="skattekalkulator-pensjon-skatteaar" className="skattekalkulator-pensjon-6">
              Skatteår
            </label>
            <input
              id="skattekalkulator-pensjon-skatteaar"
              type="number"
              inputMode="decimal"
              min="2020"
              step="1"
              placeholder="f.eks. 2026"
              value={values.skatteaar}
              onChange={(e) => handleChange("skatteaar", e.target.value)}
              className="skattekalkulator-pensjon-7"
              aria-invalid={errors.skatteaar ? "true" : "false"}
              aria-describedby="skattekalkulator-pensjon-skatteaar-error"
            />
            <p id="skattekalkulator-pensjon-skatteaar-error" className="skattekalkulator-pensjon-8" role="alert">
              {errors.skatteaar || ""}
            </p>
          </div>
          <div className="skattekalkulator-pensjon-5">
            <label htmlFor="skattekalkulator-pensjon-andreInntekter" className="skattekalkulator-pensjon-6">
              Andre inntekter per år (kr)
            </label>
            <input
              id="skattekalkulator-pensjon-andreInntekter"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 40000"
              value={values.andreInntekter}
              onChange={(e) => handleChange("andreInntekter", e.target.value)}
              className="skattekalkulator-pensjon-7"
              aria-invalid={errors.andreInntekter ? "true" : "false"}
              aria-describedby="skattekalkulator-pensjon-andreInntekter-error"
            />
            <p id="skattekalkulator-pensjon-andreInntekter-error" className="skattekalkulator-pensjon-8" role="alert">
              {errors.andreInntekter || ""}
            </p>
          </div>
          <div className="skattekalkulator-pensjon-5">
            <label htmlFor="skattekalkulator-pensjon-rentefradrag" className="skattekalkulator-pensjon-6">
              Rentefradrag per år (kr)
            </label>
            <input
              id="skattekalkulator-pensjon-rentefradrag"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 15000"
              value={values.rentefradrag}
              onChange={(e) => handleChange("rentefradrag", e.target.value)}
              className="skattekalkulator-pensjon-7"
              aria-invalid={errors.rentefradrag ? "true" : "false"}
              aria-describedby="skattekalkulator-pensjon-rentefradrag-error"
            />
            <p id="skattekalkulator-pensjon-rentefradrag-error" className="skattekalkulator-pensjon-8" role="alert">
              {errors.rentefradrag || ""}
            </p>
          </div>
          <div className="skattekalkulator-pensjon-5">
            <label htmlFor="skattekalkulator-pensjon-pensjonsgrad" className="skattekalkulator-pensjon-6">
              Pensjonsgrad (%)
            </label>
            <input
              id="skattekalkulator-pensjon-pensjonsgrad"
              type="number"
              inputMode="decimal"
              min="20"
              step="10"
              placeholder="f.eks. 100"
              value={values.pensjonsgrad}
              onChange={(e) => handleChange("pensjonsgrad", e.target.value)}
              className="skattekalkulator-pensjon-7"
              aria-invalid={errors.pensjonsgrad ? "true" : "false"}
              aria-describedby="skattekalkulator-pensjon-pensjonsgrad-error"
            />
            <p id="skattekalkulator-pensjon-pensjonsgrad-error" className="skattekalkulator-pensjon-8" role="alert">
              {errors.pensjonsgrad || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="skattekalkulator-pensjon-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="skattekalkulator-pensjon-10">
                <span className="skattekalkulator-pensjon-11">{item.label}</span>
                <strong className="skattekalkulator-pensjon-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="skattekalkulator-pensjon-13">
        <p>
          Denne kalkulatoren for <strong>skattekalkulator pensjon</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter skattekalkulator pensjon, skatt på pensjon, netto pensjon, pensjonsskattefradrag, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du skattekalkulator pensjon</h2>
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
          dekker skattekalkulator pensjon, skatt på pensjon, netto pensjon, pensjonsskattefradrag gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="skattekalkulator-pensjon-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om skattekalkulator pensjon</h2>
        {noSkattekalkulatorPensjonFaqs.map((faq, idx) => (
          <div key={faq.question} className="skattekalkulator-pensjon-15">
            <h3 className="skattekalkulator-pensjon-16">
              <button
                type="button"
                className="skattekalkulator-pensjon-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="skattekalkulator-pensjon-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
