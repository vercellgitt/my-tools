
import type { ToolDefinition } from "./types";

import { noDatokalkulator } from "./localized-tools/no/datokalkulator";
import { noTidskalkulator } from "./localized-tools/no/timekalkulator";
import { noUkenummerKalkulator } from "./localized-tools/no/ukenummer";
import { noKalenderMedUkenummer } from "./localized-tools/no/kalender-med-ukenummer";
import { noLonnskalkulator } from "./localized-tools/no/lonnskalkulator";
import { noTimelonnKalkulator } from "./localized-tools/no/timelonn-kalkulator";
import { noArslonnKalkulator } from "./localized-tools/no/arslonn-kalkulator";
import { noManedslonnKalkulator } from "./localized-tools/no/manedslonn-kalkulator";
import { noNettoLonnKalkulator } from "./localized-tools/no/netto-lonn-kalkulator";
import { noLonnVedPermittering } from "./localized-tools/no/lonn-ved-permittering";
import { noSkattekalkulatorPensjon } from "./localized-tools/no/skattekalkulator-pensjon";
import { noFinansforbundetLonnskalkulator } from "./localized-tools/no/finansforbundet-lonnskalkulator";
import { noLonnskalkulatorKs } from "./localized-tools/no/lonnskalkulator-ks";
import { noLonnskalkulatorUtdanningsforbundet } from "./localized-tools/no/lonnskalkulator-utdanningsforbundet";
import { noNsfLonnskalkulator } from "./localized-tools/no/nsf-lonnskalkulator";
import { noTeknaLonnskalkulator } from "./localized-tools/no/tekna-lonnskalkulator";
import { noNitoLonnskalkulator } from "./localized-tools/no/nito-lonnskalkulator";
import { noBmiKalkulator } from "./localized-tools/no/bmi-kalkulator";
import { noBmiKalkulatorKvinne } from "./localized-tools/no/bmi-kalkulator-kvinne";
import { noBmiKalkulatorMann } from "./localized-tools/no/bmi-kalkulator-mann";
import { noBmiKalkulatorBarn } from "./localized-tools/no/bmi-kalkulator-barn";

export const norwegianToolsRegistry = {

  [noDatokalkulator.slug]: noDatokalkulator,
  [noTidskalkulator.slug]: noTidskalkulator,
  [noUkenummerKalkulator.slug]: noUkenummerKalkulator,
  [noKalenderMedUkenummer.slug]: noKalenderMedUkenummer,
  [noLonnskalkulator.slug]: noLonnskalkulator,
  [noTimelonnKalkulator.slug]: noTimelonnKalkulator,
  [noArslonnKalkulator.slug]: noArslonnKalkulator,
  [noManedslonnKalkulator.slug]: noManedslonnKalkulator,
  [noNettoLonnKalkulator.slug]: noNettoLonnKalkulator,
  [noLonnVedPermittering.slug]: noLonnVedPermittering,
  [noSkattekalkulatorPensjon.slug]: noSkattekalkulatorPensjon,
  [noFinansforbundetLonnskalkulator.slug]: noFinansforbundetLonnskalkulator,
  [noLonnskalkulatorKs.slug]: noLonnskalkulatorKs,
  [noLonnskalkulatorUtdanningsforbundet.slug]: noLonnskalkulatorUtdanningsforbundet,
  [noNsfLonnskalkulator.slug]: noNsfLonnskalkulator,
  [noTeknaLonnskalkulator.slug]: noTeknaLonnskalkulator,
  [noNitoLonnskalkulator.slug]: noNitoLonnskalkulator,
  [noBmiKalkulator.slug]: noBmiKalkulator,
  [noBmiKalkulatorKvinne.slug]: noBmiKalkulatorKvinne,
  [noBmiKalkulatorMann.slug]: noBmiKalkulatorMann,
  [noBmiKalkulatorBarn.slug]: noBmiKalkulatorBarn,

} satisfies Record<string, ToolDefinition>;

export const norwegianTools = Object.values(norwegianToolsRegistry);

export function getNorwegianTool(slug: string) {
  return norwegianToolsRegistry[
    slug as keyof typeof norwegianToolsRegistry
  ];
}
