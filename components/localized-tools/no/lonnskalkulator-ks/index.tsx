"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noLonnskalkulatorKsFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    ansiennitet: "",
    utdanning: "",
    stilling: "",
    navarende: "",
    tariffaar: "",
  };

export default function noLonnskalkulatorKsComponent() {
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

    const ans = Number(values.ansiennitet);
    const utd = Number(values.utdanning);
    const stilling = Number(values.stilling) / 100;
    const nav = Number(values.navarende);
    const basis = 420000 + utd * 38000;
    const ansTillegg = Math.min(16, ans) * 8500;
    const garanti = (basis + ansTillegg) * stilling;
    const nyAr = Math.max(nav * 1.032, garanti);
    const okning = nyAr - nav;
    const okningPct = nav > 0 ? (okning / nav) * 100 : 0;
    return [
      { label: "Garantilønn (KS)", value: garanti, unit: "kr" },
      { label: "Ny årslønn", value: nyAr, unit: "kr" },
      { label: "Månedslønn", value: nyAr / 12, unit: "kr" },
      { label: "Timelønn", value: (nyAr / 1950), unit: "kr" },
      { label: "Ansiennitetstillegg", value: ansTillegg * stilling, unit: "kr" },
      { label: "Lønnsøkning per år", value: okning, unit: "kr" },
      { label: "Lønnsøkning i prosent", value: okningPct, unit: "%" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="lonnskalkulator-ks-1">
      <h1 className="lonnskalkulator-ks-2">Lønnskalkulator KS – Beregn garantilønn og lønnsøkning</h1>

      <section className="lonnskalkulator-ks-3" aria-label="Lønnskalkulator KS – Beregn garantilønn og ansiennitet">
        <div className="lonnskalkulator-ks-4">
          <div className="lonnskalkulator-ks-5">
            <label htmlFor="lonnskalkulator-ks-ansiennitet" className="lonnskalkulator-ks-6">
              Ansiennitet (år)
            </label>
            <input
              id="lonnskalkulator-ks-ansiennitet"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 8"
              value={values.ansiennitet}
              onChange={(e) => handleChange("ansiennitet", e.target.value)}
              className="lonnskalkulator-ks-7"
              aria-invalid={errors.ansiennitet ? "true" : "false"}
              aria-describedby="lonnskalkulator-ks-ansiennitet-error"
            />
            <p id="lonnskalkulator-ks-ansiennitet-error" className="lonnskalkulator-ks-8" role="alert">
              {errors.ansiennitet || ""}
            </p>
          </div>
          <div className="lonnskalkulator-ks-5">
            <label htmlFor="lonnskalkulator-ks-utdanning" className="lonnskalkulator-ks-6">
              Utdanningsår (høyere utd.)
            </label>
            <input
              id="lonnskalkulator-ks-utdanning"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 3"
              value={values.utdanning}
              onChange={(e) => handleChange("utdanning", e.target.value)}
              className="lonnskalkulator-ks-7"
              aria-invalid={errors.utdanning ? "true" : "false"}
              aria-describedby="lonnskalkulator-ks-utdanning-error"
            />
            <p id="lonnskalkulator-ks-utdanning-error" className="lonnskalkulator-ks-8" role="alert">
              {errors.utdanning || ""}
            </p>
          </div>
          <div className="lonnskalkulator-ks-5">
            <label htmlFor="lonnskalkulator-ks-stilling" className="lonnskalkulator-ks-6">
              Stillingsprosent (%)
            </label>
            <input
              id="lonnskalkulator-ks-stilling"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 100"
              value={values.stilling}
              onChange={(e) => handleChange("stilling", e.target.value)}
              className="lonnskalkulator-ks-7"
              aria-invalid={errors.stilling ? "true" : "false"}
              aria-describedby="lonnskalkulator-ks-stilling-error"
            />
            <p id="lonnskalkulator-ks-stilling-error" className="lonnskalkulator-ks-8" role="alert">
              {errors.stilling || ""}
            </p>
          </div>
          <div className="lonnskalkulator-ks-5">
            <label htmlFor="lonnskalkulator-ks-navarende" className="lonnskalkulator-ks-6">
              Nåværende årslønn (kr)
            </label>
            <input
              id="lonnskalkulator-ks-navarende"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 530000"
              value={values.navarende}
              onChange={(e) => handleChange("navarende", e.target.value)}
              className="lonnskalkulator-ks-7"
              aria-invalid={errors.navarende ? "true" : "false"}
              aria-describedby="lonnskalkulator-ks-navarende-error"
            />
            <p id="lonnskalkulator-ks-navarende-error" className="lonnskalkulator-ks-8" role="alert">
              {errors.navarende || ""}
            </p>
          </div>
          <div className="lonnskalkulator-ks-5">
            <label htmlFor="lonnskalkulator-ks-tariffaar" className="lonnskalkulator-ks-6">
              Tariffår
            </label>
            <input
              id="lonnskalkulator-ks-tariffaar"
              type="number"
              inputMode="decimal"
              min="2022"
              step="1"
              placeholder="f.eks. 2026"
              value={values.tariffaar}
              onChange={(e) => handleChange("tariffaar", e.target.value)}
              className="lonnskalkulator-ks-7"
              aria-invalid={errors.tariffaar ? "true" : "false"}
              aria-describedby="lonnskalkulator-ks-tariffaar-error"
            />
            <p id="lonnskalkulator-ks-tariffaar-error" className="lonnskalkulator-ks-8" role="alert">
              {errors.tariffaar || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="lonnskalkulator-ks-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="lonnskalkulator-ks-10">
                <span className="lonnskalkulator-ks-11">{item.label}</span>
                <strong className="lonnskalkulator-ks-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="lonnskalkulator-ks-13">
        <p>
          Denne kalkulatoren for <strong>lønnskalkulator ks</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter lønnskalkulator ks, garantilønn ks, ansiennitet ks, kommunal lønn, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du lønnskalkulator ks</h2>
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
          dekker lønnskalkulator ks, garantilønn ks, ansiennitet ks, kommunal lønn gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="lonnskalkulator-ks-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om lønnskalkulator ks</h2>
        {noLonnskalkulatorKsFaqs.map((faq, idx) => (
          <div key={faq.question} className="lonnskalkulator-ks-15">
            <h3 className="lonnskalkulator-ks-16">
              <button
                type="button"
                className="lonnskalkulator-ks-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="lonnskalkulator-ks-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
