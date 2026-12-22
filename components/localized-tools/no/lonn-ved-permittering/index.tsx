"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noLonnVedPermitteringFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    bruttoAr: "",
    permPct: "",
    uker: "",
    timerUke: "",
    skatt: "",
  };

export default function noLonnVedPermitteringComponent() {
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

    const bruttoAr = Number(values.bruttoAr);
    const permPct = Number(values.permPct) / 100;
    const skattPct = Number(values.skatt) / 100;
    const manedBrutto = bruttoAr / 12;
    const arbeidsgiver = manedBrutto * (1 - permPct);
    const grunnlagNav = Math.min(bruttoAr, 6 * 124028);
    const dagpengerAr = grunnlagNav * 0.624 * permPct;
    const dagpengerMnd = dagpengerAr / 12;
    const totalMnd = arbeidsgiver + dagpengerMnd;
    const inntektstap = Math.max(0, manedBrutto - totalMnd);
    const nettoMnd = totalMnd * (1 - skattPct);
    return [
      { label: "Lønn fra arbeidsgiver (mnd)", value: arbeidsgiver, unit: "kr" },
      { label: "Estimert dagpenger fra NAV (mnd)", value: dagpengerMnd, unit: "kr" },
      { label: "Månedlig brutto inntekt", value: totalMnd, unit: "kr" },
      { label: "Månedlig inntektstap", value: inntektstap, unit: "kr" },
      { label: "Netto månedlig inntekt", value: nettoMnd, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="lonn-ved-permittering-1">
      <h1 className="lonn-ved-permittering-2">Lønn ved permittering – Kalkulator for dagpenger og inntektstap</h1>

      <section className="lonn-ved-permittering-3" aria-label="Lønn ved permittering – Beregn dagpenger og inntektstap">
        <div className="lonn-ved-permittering-4">
          <div className="lonn-ved-permittering-5">
            <label htmlFor="lonn-ved-permittering-bruttoAr" className="lonn-ved-permittering-6">
              Brutto årslønn (kr)
            </label>
            <input
              id="lonn-ved-permittering-bruttoAr"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 550000"
              value={values.bruttoAr}
              onChange={(e) => handleChange("bruttoAr", e.target.value)}
              className="lonn-ved-permittering-7"
              aria-invalid={errors.bruttoAr ? "true" : "false"}
              aria-describedby="lonn-ved-permittering-bruttoAr-error"
            />
            <p id="lonn-ved-permittering-bruttoAr-error" className="lonn-ved-permittering-8" role="alert">
              {errors.bruttoAr || ""}
            </p>
          </div>
          <div className="lonn-ved-permittering-5">
            <label htmlFor="lonn-ved-permittering-permPct" className="lonn-ved-permittering-6">
              Permitteringsprosent (%)
            </label>
            <input
              id="lonn-ved-permittering-permPct"
              type="number"
              inputMode="decimal"
              min="10"
              step="5"
              placeholder="f.eks. 100"
              value={values.permPct}
              onChange={(e) => handleChange("permPct", e.target.value)}
              className="lonn-ved-permittering-7"
              aria-invalid={errors.permPct ? "true" : "false"}
              aria-describedby="lonn-ved-permittering-permPct-error"
            />
            <p id="lonn-ved-permittering-permPct-error" className="lonn-ved-permittering-8" role="alert">
              {errors.permPct || ""}
            </p>
          </div>
          <div className="lonn-ved-permittering-5">
            <label htmlFor="lonn-ved-permittering-uker" className="lonn-ved-permittering-6">
              Permitteringsperiode (uker)
            </label>
            <input
              id="lonn-ved-permittering-uker"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 12"
              value={values.uker}
              onChange={(e) => handleChange("uker", e.target.value)}
              className="lonn-ved-permittering-7"
              aria-invalid={errors.uker ? "true" : "false"}
              aria-describedby="lonn-ved-permittering-uker-error"
            />
            <p id="lonn-ved-permittering-uker-error" className="lonn-ved-permittering-8" role="alert">
              {errors.uker || ""}
            </p>
          </div>
          <div className="lonn-ved-permittering-5">
            <label htmlFor="lonn-ved-permittering-timerUke" className="lonn-ved-permittering-6">
              Arbeidstimer per uke
            </label>
            <input
              id="lonn-ved-permittering-timerUke"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              placeholder="f.eks. 37.5"
              value={values.timerUke}
              onChange={(e) => handleChange("timerUke", e.target.value)}
              className="lonn-ved-permittering-7"
              aria-invalid={errors.timerUke ? "true" : "false"}
              aria-describedby="lonn-ved-permittering-timerUke-error"
            />
            <p id="lonn-ved-permittering-timerUke-error" className="lonn-ved-permittering-8" role="alert">
              {errors.timerUke || ""}
            </p>
          </div>
          <div className="lonn-ved-permittering-5">
            <label htmlFor="lonn-ved-permittering-skatt" className="lonn-ved-permittering-6">
              Skatteprosent (%)
            </label>
            <input
              id="lonn-ved-permittering-skatt"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 25"
              value={values.skatt}
              onChange={(e) => handleChange("skatt", e.target.value)}
              className="lonn-ved-permittering-7"
              aria-invalid={errors.skatt ? "true" : "false"}
              aria-describedby="lonn-ved-permittering-skatt-error"
            />
            <p id="lonn-ved-permittering-skatt-error" className="lonn-ved-permittering-8" role="alert">
              {errors.skatt || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="lonn-ved-permittering-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="lonn-ved-permittering-10">
                <span className="lonn-ved-permittering-11">{item.label}</span>
                <strong className="lonn-ved-permittering-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="lonn-ved-permittering-13">
        <p>
          Denne kalkulatoren for <strong>lønn ved permittering</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter lønn ved permittering, dagpenger NAV, permitteringsprosent, inntektstap, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du lønn ved permittering</h2>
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
          dekker lønn ved permittering, dagpenger NAV, permitteringsprosent, inntektstap gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="lonn-ved-permittering-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om lønn ved permittering</h2>
        {noLonnVedPermitteringFaqs.map((faq, idx) => (
          <div key={faq.question} className="lonn-ved-permittering-15">
            <h3 className="lonn-ved-permittering-16">
              <button
                type="button"
                className="lonn-ved-permittering-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="lonn-ved-permittering-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
