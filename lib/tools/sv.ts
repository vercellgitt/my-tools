
import type { ToolDefinition } from "./types";

import { svTidkalkylator } from "./localized-tools/sv/tidkalkylator";
import { svDatumraknare } from "./localized-tools/sv/datumräknare";
import { svRaknaArbetstimmar } from "./localized-tools/sv/räkna-arbetstimmar";
import { svVeckoNummer } from "./localized-tools/sv/vecko-nummer";
import { svKalenderVeckonummer } from "./localized-tools/sv/kalender-med-veckonummer";
import { svGravidVecka } from "./localized-tools/sv/räkna-ut-gravid-vecka";
import { svBmiCalculator } from "./localized-tools/sv/bmi-kalkylatorn";

export const swedishToolsRegistry = {

[svTidkalkylator.slug]: svTidkalkylator,
  [svDatumraknare.slug]: svDatumraknare,
  [svRaknaArbetstimmar.slug]: svRaknaArbetstimmar,
  [svVeckoNummer.slug]: svVeckoNummer,
  [svKalenderVeckonummer.slug]: svKalenderVeckonummer,
  [svGravidVecka.slug]: svGravidVecka,
  [svBmiCalculator.slug]: svBmiCalculator,

} satisfies Record<string, ToolDefinition>;

export const swedishTools = Object.values(swedishToolsRegistry);

export function getSwedishTool(slug: string) {
  return swedishToolsRegistry[
    slug as keyof typeof swedishToolsRegistry
  ];
}
