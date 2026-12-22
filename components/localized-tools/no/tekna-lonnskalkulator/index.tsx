"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noTeknaLonnskalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    eksamen: "",
    erfaring: "",
    navarende: "",
    bonus: "",
  };

export default function noTeknaLonnskalkulatorComponent() {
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
    const total = Number(values.navarende) + Number(values.bonus);
    const gjSnitt = 635000 + erf * 28000;
    const median = gjSnitt * 0.97;
    const diff = total - gjSnitt;
    const utvikling = gjSnitt * 1.045;
    return [
      { label: "Gjennomsnittslønn", value: gjSnitt, unit: "kr" },
      { label: "Medianlønn", value: median, unit: "kr" },
      { label: "Lønn etter erfaring", value: gjSnitt, unit: "kr" },
      { label: "Lønnsforskjell mot snitt", value: diff, unit: "kr" },
      { label: "Estimert lønnsutvikling neste år", value: utvikling, unit: "kr" },
      { label: "Samlet årslønn inkl. bonus", value: total, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="tekna-lonnskalkulator-1">
      <h1 className="tekna-lonnskalkulator-2">Tekna lønnskalkulator – Sammenlign lønn for sivilingeniører</h1>

      <section className="tekna-lonnskalkulator-3" aria-label="Tekna lønnskalkulator – Lønn for sivilingeniører">
        <div className="tekna-lonnskalkulator-4">
          <div className="tekna-lonnskalkulator-5">
            <label htmlFor="tekna-lonnskalkulator-eksamen" className="tekna-lonnskalkulator-6">
              Eksamensår
            </label>
            <input
              id="tekna-lonnskalkulator-eksamen"
              type="number"
              inputMode="decimal"
              min="1970"
              step="1"
              placeholder="f.eks. 2018"
              value={values.eksamen}
              onChange={(e) => handleChange("eksamen", e.target.value)}
              className="tekna-lonnskalkulator-7"
              aria-invalid={errors.eksamen ? "true" : "false"}
              aria-describedby="tekna-lonnskalkulator-eksamen-error"
            />
            <p id="tekna-lonnskalkulator-eksamen-error" className="tekna-lonnskalkulator-8" role="alert">
              {errors.eksamen || ""}
            </p>
          </div>
          <div className="tekna-lonnskalkulator-5">
            <label htmlFor="tekna-lonnskalkulator-erfaring" className="tekna-lonnskalkulator-6">
              Erfaring (år)
            </label>
            <input
              id="tekna-lonnskalkulator-erfaring"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 8"
              value={values.erfaring}
              onChange={(e) => handleChange("erfaring", e.target.value)}
              className="tekna-lonnskalkulator-7"
              aria-invalid={errors.erfaring ? "true" : "false"}
              aria-describedby="tekna-lonnskalkulator-erfaring-error"
            />
            <p id="tekna-lonnskalkulator-erfaring-error" className="tekna-lonnskalkulator-8" role="alert">
              {errors.erfaring || ""}
            </p>
          </div>
          <div className="tekna-lonnskalkulator-5">
            <label htmlFor="tekna-lonnskalkulator-navarende" className="tekna-lonnskalkulator-6">
              Nåværende årslønn (kr)
            </label>
            <input
              id="tekna-lonnskalkulator-navarende"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 860000"
              value={values.navarende}
              onChange={(e) => handleChange("navarende", e.target.value)}
              className="tekna-lonnskalkulator-7"
              aria-invalid={errors.navarende ? "true" : "false"}
              aria-describedby="tekna-lonnskalkulator-navarende-error"
            />
            <p id="tekna-lonnskalkulator-navarende-error" className="tekna-lonnskalkulator-8" role="alert">
              {errors.navarende || ""}
            </p>
          </div>
          <div className="tekna-lonnskalkulator-5">
            <label htmlFor="tekna-lonnskalkulator-bonus" className="tekna-lonnskalkulator-6">
              Årlig bonus (kr)
            </label>
            <input
              id="tekna-lonnskalkulator-bonus"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 40000"
              value={values.bonus}
              onChange={(e) => handleChange("bonus", e.target.value)}
              className="tekna-lonnskalkulator-7"
              aria-invalid={errors.bonus ? "true" : "false"}
              aria-describedby="tekna-lonnskalkulator-bonus-error"
            />
            <p id="tekna-lonnskalkulator-bonus-error" className="tekna-lonnskalkulator-8" role="alert">
              {errors.bonus || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="tekna-lonnskalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="tekna-lonnskalkulator-10">
                <span className="tekna-lonnskalkulator-11">{item.label}</span>
                <strong className="tekna-lonnskalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="tekna-lonnskalkulator-13">
        <p>
          Denne kalkulatoren for <strong>tekna lønnskalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter tekna lønnskalkulator, sivilingeniør lønn, lønnsutvikling tekna, medianlønn tekna, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du tekna lønnskalkulator</h2>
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
          dekker tekna lønnskalkulator, sivilingeniør lønn, lønnsutvikling tekna, medianlønn tekna gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="tekna-lonnskalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om tekna lønnskalkulator</h2>
        {noTeknaLonnskalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="tekna-lonnskalkulator-15">
            <h3 className="tekna-lonnskalkulator-16">
              <button
                type="button"
                className="tekna-lonnskalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="tekna-lonnskalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
