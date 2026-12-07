
import type { ToolDefinition } from "./types";

import { idAgeCalculator } from "./localized-tools/id/age-calculator";
import { idFotoKePdf } from "./localized-tools/id/foto-ke-pdf";

import { idBmiCalculator } from "./localized-tools/id/bmi-calculator";
import { idBmiCalculatorWomen } from "./localized-tools/id/bmi-calculator-women";
import { idIdealBodyWeightCalculator } from "./localized-tools/id/ideal-body-weight-calculator";

export const indonesianToolsRegistry = {

      [idAgeCalculator.slug]: idAgeCalculator,
      [idFotoKePdf.slug]: idFotoKePdf,

        [idBmiCalculator.slug]: idBmiCalculator,
  [idBmiCalculatorWomen.slug]: idBmiCalculatorWomen,
  [idIdealBodyWeightCalculator.slug]: idIdealBodyWeightCalculator,
      
} satisfies Record<string, ToolDefinition>;

export const indonesianTools = Object.values(indonesianToolsRegistry);

export function getIndonesianTool(slug: string) {
  return indonesianToolsRegistry[
    slug as keyof typeof indonesianToolsRegistry
  ];
}
