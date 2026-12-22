"use client";

import React, { useMemo, useState } from "react";
import DOMPurify from "isomorphic-dompurify";
import { noFinansforbundetLonnskalkulatorFaqs } from "./faq";
import "./style.css";

interface ResultItem {
  label: string;
  value: number;
  unit: string;
}

const INITIAL_VALUES: Record<string, string> = {
    alder: "",
    erfaring: "",
    utdanning: "",
    arslonn: "",
    bonus: "",
    provisjon: "",
  };

export default function noFinansforbundetLonnskalkulatorComponent() {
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

    const total = Number(values.arslonn) + Number(values.bonus) + Number(values.provisjon);
    const erf = Number(values.erfaring);
    const utd = Number(values.utdanning);
    const gjSnitt = 560000 + erf * 22000 + utd * 30000;
    const median = gjSnitt * 0.96;
    const diff = total - gjSnitt;
    const diffPct = gjSnitt > 0 ? (diff / gjSnitt) * 100 : 0;
    const anbefalt = Math.max(total, gjSnitt * 1.05);
    return [
      { label: "Estimert gjennomsnittslønn", value: gjSnitt, unit: "kr" },
      { label: "Estimert medianlønn", value: median, unit: "kr" },
      { label: "Lønnssammenligning (avvik)", value: diff, unit: "kr" },
      { label: "Lønnsforskjell i prosent", value: diffPct, unit: "%" },
      { label: "Anbefalt forhandlingsnivå", value: anbefalt, unit: "kr" },
    ];
  }, [values, isComplete]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "%") {
      return `${num.toLocaleString("nb-NO", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} %`;
    }
    return `${Math.round(num).toLocaleString("nb-NO")} ${unit}`;
  };

  return (
    <div className="finansforbundet-lonnskalkulator-1">
      <h1 className="finansforbundet-lonnskalkulator-2">Finansforbundet lønnskalkulator – Sammenlign din lønn i finans</h1>

      <section className="finansforbundet-lonnskalkulator-3" aria-label="Finansforbundet lønnskalkulator – Sammenlign lønn i finans">
        <div className="finansforbundet-lonnskalkulator-4">
          <div className="finansforbundet-lonnskalkulator-5">
            <label htmlFor="finansforbundet-lonnskalkulator-alder" className="finansforbundet-lonnskalkulator-6">
              Alder (år)
            </label>
            <input
              id="finansforbundet-lonnskalkulator-alder"
              type="number"
              inputMode="decimal"
              min="18"
              step="1"
              placeholder="f.eks. 34"
              value={values.alder}
              onChange={(e) => handleChange("alder", e.target.value)}
              className="finansforbundet-lonnskalkulator-7"
              aria-invalid={errors.alder ? "true" : "false"}
              aria-describedby="finansforbundet-lonnskalkulator-alder-error"
            />
            <p id="finansforbundet-lonnskalkulator-alder-error" className="finansforbundet-lonnskalkulator-8" role="alert">
              {errors.alder || ""}
            </p>
          </div>
          <div className="finansforbundet-lonnskalkulator-5">
            <label htmlFor="finansforbundet-lonnskalkulator-erfaring" className="finansforbundet-lonnskalkulator-6">
              Erfaring i finans (år)
            </label>
            <input
              id="finansforbundet-lonnskalkulator-erfaring"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 6"
              value={values.erfaring}
              onChange={(e) => handleChange("erfaring", e.target.value)}
              className="finansforbundet-lonnskalkulator-7"
              aria-invalid={errors.erfaring ? "true" : "false"}
              aria-describedby="finansforbundet-lonnskalkulator-erfaring-error"
            />
            <p id="finansforbundet-lonnskalkulator-erfaring-error" className="finansforbundet-lonnskalkulator-8" role="alert">
              {errors.erfaring || ""}
            </p>
          </div>
          <div className="finansforbundet-lonnskalkulator-5">
            <label htmlFor="finansforbundet-lonnskalkulator-utdanning" className="finansforbundet-lonnskalkulator-6">
              Utdanningsnivå (år høyere utdanning)
            </label>
            <input
              id="finansforbundet-lonnskalkulator-utdanning"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              placeholder="f.eks. 3"
              value={values.utdanning}
              onChange={(e) => handleChange("utdanning", e.target.value)}
              className="finansforbundet-lonnskalkulator-7"
              aria-invalid={errors.utdanning ? "true" : "false"}
              aria-describedby="finansforbundet-lonnskalkulator-utdanning-error"
            />
            <p id="finansforbundet-lonnskalkulator-utdanning-error" className="finansforbundet-lonnskalkulator-8" role="alert">
              {errors.utdanning || ""}
            </p>
          </div>
          <div className="finansforbundet-lonnskalkulator-5">
            <label htmlFor="finansforbundet-lonnskalkulator-arslonn" className="finansforbundet-lonnskalkulator-6">
              Nåværende årslønn (kr)
            </label>
            <input
              id="finansforbundet-lonnskalkulator-arslonn"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 740000"
              value={values.arslonn}
              onChange={(e) => handleChange("arslonn", e.target.value)}
              className="finansforbundet-lonnskalkulator-7"
              aria-invalid={errors.arslonn ? "true" : "false"}
              aria-describedby="finansforbundet-lonnskalkulator-arslonn-error"
            />
            <p id="finansforbundet-lonnskalkulator-arslonn-error" className="finansforbundet-lonnskalkulator-8" role="alert">
              {errors.arslonn || ""}
            </p>
          </div>
          <div className="finansforbundet-lonnskalkulator-5">
            <label htmlFor="finansforbundet-lonnskalkulator-bonus" className="finansforbundet-lonnskalkulator-6">
              Årlig bonus (kr)
            </label>
            <input
              id="finansforbundet-lonnskalkulator-bonus"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 50000"
              value={values.bonus}
              onChange={(e) => handleChange("bonus", e.target.value)}
              className="finansforbundet-lonnskalkulator-7"
              aria-invalid={errors.bonus ? "true" : "false"}
              aria-describedby="finansforbundet-lonnskalkulator-bonus-error"
            />
            <p id="finansforbundet-lonnskalkulator-bonus-error" className="finansforbundet-lonnskalkulator-8" role="alert">
              {errors.bonus || ""}
            </p>
          </div>
          <div className="finansforbundet-lonnskalkulator-5">
            <label htmlFor="finansforbundet-lonnskalkulator-provisjon" className="finansforbundet-lonnskalkulator-6">
              Provisjon per år (kr)
            </label>
            <input
              id="finansforbundet-lonnskalkulator-provisjon"
              type="number"
              inputMode="decimal"
              min="0"
              step="1000"
              placeholder="f.eks. 20000"
              value={values.provisjon}
              onChange={(e) => handleChange("provisjon", e.target.value)}
              className="finansforbundet-lonnskalkulator-7"
              aria-invalid={errors.provisjon ? "true" : "false"}
              aria-describedby="finansforbundet-lonnskalkulator-provisjon-error"
            />
            <p id="finansforbundet-lonnskalkulator-provisjon-error" className="finansforbundet-lonnskalkulator-8" role="alert">
              {errors.provisjon || ""}
            </p>
          </div>
        </div>

        {isComplete && results.length > 0 && (
          <div className="finansforbundet-lonnskalkulator-9" aria-live="polite">
            {results.map((item) => (
              <div key={item.label} className="finansforbundet-lonnskalkulator-10">
                <span className="finansforbundet-lonnskalkulator-11">{item.label}</span>
                <strong className="finansforbundet-lonnskalkulator-12">{formatNumber(item.value, item.unit)}</strong>
              </div>
            ))}
          </div>
        )}
      </section>

      <article className="finansforbundet-lonnskalkulator-13">
        <p>
          Denne kalkulatoren for <strong>finansforbundet lønnskalkulator</strong> gir deg en rask,
          oversiktlig og helt automatisk beregning tilpasset norske forhold. Enten du søker
          etter finansforbundet lønnskalkulator, lønn finans, medianlønn finans, forhandlingsnivå, får du resultatene umiddelbart så snart alle feltene er fylt ut.
        </p>
        <p>
          Alle beregninger skjer lokalt i nettleseren din uten lagring av personlige tall.
          Dersom et felt står tomt, vises en tydelig advarsel direkte under feltet slik at du
          enkelt ser hva som mangler før resultatene vises.
        </p>

        <h2>Slik bruker du finansforbundet lønnskalkulator</h2>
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
          dekker finansforbundet lønnskalkulator, lønn finans, medianlønn finans, forhandlingsnivå gjør det lettere å ta kloke økonomiske valg i hverdagen.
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

      <section className="finansforbundet-lonnskalkulator-14" aria-label="Ofte stilte spørsmål">
        <h2>Ofte stilte spørsmål om finansforbundet lønnskalkulator</h2>
        {noFinansforbundetLonnskalkulatorFaqs.map((faq, idx) => (
          <div key={faq.question} className="finansforbundet-lonnskalkulator-15">
            <h3 className="finansforbundet-lonnskalkulator-16">
              <button
                type="button"
                className="finansforbundet-lonnskalkulator-17"
                aria-expanded={openFaq === idx}
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
              >
                <span>{faq.question}</span>
                <span aria-hidden="true">{openFaq === idx ? "−" : "+"}</span>
              </button>
            </h3>
            {openFaq === idx && (
              <div className="finansforbundet-lonnskalkulator-18">
                <p>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
