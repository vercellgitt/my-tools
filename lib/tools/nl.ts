
import type { ToolDefinition } from "./types";

import { nlZwangerschapUitgerekendeDatumTool } from "./localized-tools/nl/uitgerekende-datum-berekenen";
import { nlDatumBerekenenCalculatorTool } from "./localized-tools/nl/datum-berekenen-calculator";
import { nlAantalDagenTussenTweeDataTool } from "./localized-tools/nl/aantal-dagen-tussen-twee-data";
import { nlTijdTussenTweeDataBerekenenTool } from "./localized-tools/nl/tijd-tussen-twee-data-berekenen";
import { nlUrenUitrekenTool } from "./localized-tools/nl/uren-uitreken";
import { nlVakantieUrenUitbetalenBerekenenTool } from "./localized-tools/nl/vakantie-uren-uitbetalen-berekenen";
import { nlTijdBerekenenMetAfstandEnSnelheidTool } from "./localized-tools/nl/tijd-berekenen-met-afstand-en-snelheid";
import { nlLeeftijdBerekenenOpDatumTool } from "./localized-tools/nl/leeftijd-berekenen-op-datum";

export const dutchToolsRegistry = {

  [nlZwangerschapUitgerekendeDatumTool.slug]: nlZwangerschapUitgerekendeDatumTool,
  [nlDatumBerekenenCalculatorTool.slug]: nlDatumBerekenenCalculatorTool,
  [nlAantalDagenTussenTweeDataTool.slug]: nlAantalDagenTussenTweeDataTool,
  [nlTijdTussenTweeDataBerekenenTool.slug]: nlTijdTussenTweeDataBerekenenTool,
  [nlUrenUitrekenTool.slug]: nlUrenUitrekenTool,
  [nlVakantieUrenUitbetalenBerekenenTool.slug]: nlVakantieUrenUitbetalenBerekenenTool,
  [nlTijdBerekenenMetAfstandEnSnelheidTool.slug]: nlTijdBerekenenMetAfstandEnSnelheidTool,
  [nlLeeftijdBerekenenOpDatumTool.slug]: nlLeeftijdBerekenenOpDatumTool,


} satisfies Record<string, ToolDefinition>;

export const dutchTools = Object.values(dutchToolsRegistry);

export function getDutchTool(slug: string) {
  return dutchToolsRegistry[
    slug as keyof typeof dutchToolsRegistry
  ];
}
