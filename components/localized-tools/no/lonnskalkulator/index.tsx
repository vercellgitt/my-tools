"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noLonnskalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    brutto: "",
    skatt: "",
    stilling: "",
    timerUke: "",
    bonus: "",
    pensjon: "",
    fradrag: "",
  };

export default function noLonnskalkulatorComponent() {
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

    const brutto = Number(values.brutto);
    const skattPct = Number(values.skatt);
    const stilling = Number(values.stilling) / 100;
    const timerUke = Number(values.timerUke);
    const bonus = Number(values.bonus);
    const pensjonPct = Number(values.pensjon);
    const fradrag = Number(values.fradrag);
    const bruttoAr = brutto * stilling + bonus;
    const pensjonKr = bruttoAr * (pensjonPct / 100);
    const skattbarInntekt = Math.max(0, bruttoAr - pensjonKr - fradrag);
    const totalSkatt = skattbarInntekt * (skattPct / 100);
    const nettoAr = bruttoAr - pensjonKr - totalSkatt;
    const arstimer = timerUke * 52 * stilling;
    return [
      { label: "Brutto årslønn", value: bruttoAr, unit: "kr" },
      { label: "Brutto månedslønn", value: bruttoAr / 12, unit: "kr" },
      { label: "Timelønn (brutto)", value: arstimer > 0 ? bruttoAr / arstimer : 0, unit: "kr" },
      { label: "Netto årslønn", value: nettoAr, unit: "kr" },
      { label: "Netto månedslønn", value: nettoAr / 12, unit: "kr" },
      { label: "Netto timelønn", value: arstimer > 0 ? nettoAr / arstimer : 0, unit: "kr" },
      { label: "Total skatt", value: totalSkatt, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="lonnskalkulator-1">
      <h1 className="lonnskalkulator-2">Lønnskalkulator – Beregn brutto, netto og timelønn i Norge</h1>

      <section className="lonnskalkulator-3" aria-label="Lønnskalkulator – Beregn brutto og netto lønn">
        <div className="lonnskalkulator-4">
          <div className="lonnskalkulator-5">
            <label htmlFor="lonnskalkulator-brutto" className="lonnskalkulator-6">
              Brutto årslønn (kr)
            </label>
            <input
              id="lonnskalkulator-brutto"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 600000"
              value={values.brutto}
              onChange={(e) => handleChange("brutto", e.target.value)}
              className="lonnskalkulator-7"
              aria-invalid={errors.brutto ? "true" : "false"}
              aria-describedby="lonnskalkulator-brutto-error"
            />
            <p id="lonnskalkulator-brutto-error" className="lonnskalkulator-8" role="alert">
              {errors.brutto || ""}
            </p>
          </div>
          <div className="lonnskalkulator-5">
            <label htmlFor="lonnskalkulator-skatt" className="lonnskalkulator-6">
              Skatteprosent (%)
            </label>
            <input
              id="lonnskalkulator-skatt"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 28"
              value={values.skatt}
              onChange={(e) => handleChange("skatt", e.target.value)}
              className="lonnskalkulator-7"
              aria-invalid={errors.skatt ? "true" : "false"}
              aria-describedby="lonnskalkulator-skatt-error"
            />
            <p id="lonnskalkulator-skatt-error" className="lonnskalkulator-8" role="alert">
              {errors.skatt || ""}
            </p>
          </div>
          <div className="lonnskalkulator-5">
            <label htmlFor="lonnskalkulator-stilling" className="lonnskalkulator-6">
              Stillingsprosent (%)
            </label>
            <input
              id="lonnskalkulator-stilling"
              type="number"
              inputMode="decimal"
              min="1"
              step="1"
              placeholder="f.eks. 100"
              value={values.stilling}
              onChange={(e) => handleChange("stilling", e.target.value)}
              className="lonnskalkulator-7"
              aria-invalid={errors.stilling ? "true" : "false"}
              aria-describedby="lonnskalkulator-stilling-error"
            />
            <p id="lonnskalkulator-stilling-error" className="lonnskalkulator-8" role="alert">
              {errors.stilling || ""}
            </p>
          </div>
          <div className="lonnskalkulator-5">
            <label htmlFor="lonnskalkulator-timerUke" className="lonnskalkulator-6">
              Arbeidstimer per uke
            </label>
            <input
              id="lonnskalkulator-timerUke"
              type="number"
              inputMode="decimal"
              min="1"
              step="0.5"
              placeholder="f.eks. 37.5"
              value={values.timerUke}
              onChange={(e) => handleChange("timerUke", e.target.value)}
              className="lonnskalkulator-7"
              aria-invalid={errors.timerUke ? "true" : "false"}
              aria-describedby="lonnskalkulator-timerUke-error"
            />
            <p id="lonnskalkulator-timerUke-error" className="lonnskalkulator-8" role="alert">
              {errors.timerUke || ""}
            </p>
          </div>
          <div className="lonnskalkulator-5">
            <label htmlFor="lonnskalkulator-bonus" className="lonnskalkulator-6">
              Årlig bonus (kr)
            </label>
            <input
              id="lonnskalkulator-bonus"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 25000"
              value={values.bonus}
              onChange={(e) => handleChange("bonus", e.target.value)}
              className="lonnskalkulator-7"
              aria-invalid={errors.bonus ? "true" : "false"}
              aria-describedby="lonnskalkulator-bonus-error"
            />
            <p id="lonnskalkulator-bonus-error" className="lonnskalkulator-8" role="alert">
              {errors.bonus || ""}
            </p>
          </div>
          <div className="lonnskalkulator-5">
            <label htmlFor="lonnskalkulator-pensjon" className="lonnskalkulator-6">
              Pensjonstrekk (%)
            </label>
            <input
              id="lonnskalkulator-pensjon"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              placeholder="f.eks. 2"
              value={values.pensjon}
              onChange={(e) => handleChange("pensjon", e.target.value)}
              className="lonnskalkulator-7"
              aria-invalid={errors.pensjon ? "true" : "false"}
              aria-describedby="lonnskalkulator-pensjon-error"
            />
            <p id="lonnskalkulator-pensjon-error" className="lonnskalkulator-8" role="alert">
              {errors.pensjon || ""}
            </p>
          </div>
          <div className="lonnskalkulator-5">
            <label htmlFor="lonnskalkulator-fradrag" className="lonnskalkulator-6">
              Andre fradrag per år (kr)
            </label>
            <input
              id="lonnskalkulator-fradrag"
              type="number"
              inputMode="decimal"
              min="0"
              step="500"
              placeholder="f.eks. 10000"
              value={values.fradrag}
              onChange={(e) => handleChange("fradrag", e.target.value)}
              className="lonnskalkulator-7"
              aria-invalid={errors.fradrag ? "true" : "false"}
              aria-describedby="lonnskalkulator-fradrag-error"
            />
            <p id="lonnskalkulator-fradrag-error" className="lonnskalkulator-8" role="alert">
              {errors.fradrag || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="lonnskalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="lonnskalkulator-10">
                <span className="lonnskalkulator-11">{item.label}</span>
                <strong className="lonnskalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="lonnskalkulator-13">
        <p>
          Denne kalkulatoren for <strong>lønnskalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter lønnskalkulator, lønns kalkulator, brutto lønn, netto lønn, timelønn, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du lønnskalkulator</h2>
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
          dekker lønnskalkulator, lønns kalkulator, brutto lønn, netto lønn, timelønn gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="lonnskalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om lønnskalkulator</h2>
        {noLonnskalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="lonnskalkulator-15">
            <h3 className="lonnskalkulator-16">
              <button
                type="button"
                className="lonnskalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="lonnskalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
