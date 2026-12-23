import type { ToolDefinition } from "./types";

import { deAgeCalculator } from "./localized-tools/de/age-calculator";
import { deFotoInPdf } from "./localized-tools/de/foto-in-pdf";
import { deProzentrechner } from "./localized-tools/de/prozentrechner";
import { deProzentwertGrundwertProzentsatz } from "./localized-tools/de/prozentwert-grundwert-prozentsatz";
import { deDreisatzProzent } from "./localized-tools/de/dreisatz-prozent";
import { deTaschenrechnerProzentrechnung } from "./localized-tools/de/taschenrechner-prozentrechnung";
import { deKirchensteuerProzent } from "./localized-tools/de/kirchensteuer-prozent";
import { deGradProzentUmrechner } from "./localized-tools/de/grad-prozent-umrechner";
import { deMarktanteilRechner } from "./localized-tools/de/marktanteil-rechner";

import { deBmiRechner } from "./localized-tools/de/bmi-rechner";
import { deBmiRechnerFrau } from "./localized-tools/de/bmi-rechner-frau";
import { deBmiRechnerMann } from "./localized-tools/de/bmi-rechner-mann";
import { deBmiRechnerKinder } from "./localized-tools/de/bmi-rechner-kinder";
import { deBmiRechnerJugendliche } from "./localized-tools/de/bmi-rechner-jugendliche";
import { deBmiTabelle } from "./localized-tools/de/bmi-tabelle";
import { deBmiFormel } from "./localized-tools/de/bmi-formel";
import { deIdealgewichtRechner } from "./localized-tools/de/idealgewicht-rechner";
import { deNormalgewichtRechner } from "./localized-tools/de/normalgewicht-rechner";
import { deUebergewichtRechner } from "./localized-tools/de/uebergewicht-rechner";
import { deDatumsrechner } from "./localized-tools/de/datumsrechner";
import { deZeitrechner } from "./localized-tools/de/zeitrechner";
import { deZeitspannenrechner } from "./localized-tools/de/zeitspannenrechner";
import { deBruttoNettoGehaltsrechner } from "./localized-tools/de/brutto-netto-gehaltsrechner";
import { deNettoZuBruttoRechner } from "./localized-tools/de/netto-zu-brutto-rechner";
import { deStundenlohnRechner } from "./localized-tools/de/stundenlohn-rechner";
import { deTeilzeitrechner } from "./localized-tools/de/teilzeitrechner";
import { deGehaltsrechnerOffentlicherDienst } from "./localized-tools/de/gehaltsrechner-offentlicher-dienst";
import { deRenteBruttoNettoRechner } from "./localized-tools/de/rente-brutto-netto-rechner";
import { deAkBruttoNettoRechner } from "./localized-tools/de/ak-brutto-netto-rechner";
import { deSchweizerBruttoNettoRechner } from "./localized-tools/de/schweizer-brutto-netto-rechner";
import { deMehrwertsteuerRechner } from "./localized-tools/de/mehrwertsteuer-rechner";
import { deStundenlohnInMonatslohn } from "./localized-tools/de/stundenlohn-in-monatslohn-umrechnen";
import { deBruttoNettoStundenlohn } from "./localized-tools/de/brutto-netto-stundenlohn-rechner";
import { deBruttoNettoRechner } from "./localized-tools/de/brutto-netto-rechner";
import { deBruttoNettoArbeitgeber } from "./localized-tools/de/brutto-netto-rechner-arbeitgeber";
import { deGehaltsrechnerSachsen } from "./localized-tools/de/gehaltsrechner-sachsen";
import { deBruttoNettoWerkstudent } from "./localized-tools/de/brutto-netto-rechner-werkstudent";
import { deTeilzeitGehaltRechner } from "./localized-tools/de/teilzeit-gehalt-rechner";
import { deAzubiGehaltRechner } from "./localized-tools/de/azubi-gehalt-rechner";
import { deMonatsstundenBerechnen } from "./localized-tools/de/monatsstunden-berechnen";
import { deJahresgehaltInMonatsgehalt } from "./localized-tools/de/jahresgehalt-in-monatsgehalt";
import { deGrenzgaengerRechner } from "./localized-tools/de/grenzgaenger-brutto-netto-rechner";
import { deFirmenwagenGehaltsrechner } from "./localized-tools/de/firmenwagen-gehaltsrechner";
import { deIgMetallGehaltRechner } from "./localized-tools/de/ig-metall-gehalt-rechner";
import { deBruttoNettoMitZuschlaegen } from "./localized-tools/de/brutto-netto-rechner-mit-zuschlaegen";

export const germanToolsRegistry = {

  [deAgeCalculator.slug]: deAgeCalculator,
  [deFotoInPdf.slug]: deFotoInPdf,
  [deProzentrechner.slug]: deProzentrechner,
  [deProzentwertGrundwertProzentsatz.slug]: deProzentwertGrundwertProzentsatz,
  [deDreisatzProzent.slug]: deDreisatzProzent,
  [deTaschenrechnerProzentrechnung.slug]: deTaschenrechnerProzentrechnung,
  [deKirchensteuerProzent.slug]: deKirchensteuerProzent,
  [deGradProzentUmrechner.slug]: deGradProzentUmrechner,
  [deMarktanteilRechner.slug]: deMarktanteilRechner,

   [deBmiRechner.slug]: deBmiRechner,
  [deBmiRechnerFrau.slug]: deBmiRechnerFrau,
  [deBmiRechnerMann.slug]: deBmiRechnerMann,
  [deBmiRechnerKinder.slug]: deBmiRechnerKinder,
  [deBmiRechnerJugendliche.slug]: deBmiRechnerJugendliche,
  [deBmiTabelle.slug]: deBmiTabelle,
  [deBmiFormel.slug]: deBmiFormel,
  [deIdealgewichtRechner.slug]: deIdealgewichtRechner,
  [deNormalgewichtRechner.slug]: deNormalgewichtRechner,
  [deUebergewichtRechner.slug]: deUebergewichtRechner,
  [deDatumsrechner.slug]: deDatumsrechner,
  [deZeitrechner.slug]: deZeitrechner,
  [deZeitspannenrechner.slug]: deZeitspannenrechner,

  [deBruttoNettoGehaltsrechner.slug]: deBruttoNettoGehaltsrechner,
  [deNettoZuBruttoRechner.slug]: deNettoZuBruttoRechner,
  [deStundenlohnRechner.slug]: deStundenlohnRechner,
  [deTeilzeitrechner.slug]: deTeilzeitrechner,
  [deGehaltsrechnerOffentlicherDienst.slug]: deGehaltsrechnerOffentlicherDienst,
  [deRenteBruttoNettoRechner.slug]: deRenteBruttoNettoRechner,
  [deAkBruttoNettoRechner.slug]: deAkBruttoNettoRechner,
  [deSchweizerBruttoNettoRechner.slug]: deSchweizerBruttoNettoRechner,
  [deMehrwertsteuerRechner.slug]: deMehrwertsteuerRechner,
  [deStundenlohnInMonatslohn.slug]: deStundenlohnInMonatslohn,
  [deBruttoNettoStundenlohn.slug]: deBruttoNettoStundenlohn,
  [deBruttoNettoRechner.slug]: deBruttoNettoRechner,
  [deBruttoNettoArbeitgeber.slug]: deBruttoNettoArbeitgeber,
  [deGehaltsrechnerSachsen.slug]: deGehaltsrechnerSachsen,
  [deBruttoNettoWerkstudent.slug]: deBruttoNettoWerkstudent,
  [deTeilzeitGehaltRechner.slug]: deTeilzeitGehaltRechner,
  [deAzubiGehaltRechner.slug]: deAzubiGehaltRechner,
  [deMonatsstundenBerechnen.slug]: deMonatsstundenBerechnen,
  [deJahresgehaltInMonatsgehalt.slug]: deJahresgehaltInMonatsgehalt,
  [deGrenzgaengerRechner.slug]: deGrenzgaengerRechner,
  [deFirmenwagenGehaltsrechner.slug]: deFirmenwagenGehaltsrechner,
  [deIgMetallGehaltRechner.slug]: deIgMetallGehaltRechner,
  [deBruttoNettoMitZuschlaegen.slug]: deBruttoNettoMitZuschlaegen,
} satisfies Record<string, ToolDefinition>;

export const germanTools = Object.values(germanToolsRegistry);

export function getGermanTool(slug: string) {
  return germanToolsRegistry[
    slug as keyof typeof germanToolsRegistry
  ];
}