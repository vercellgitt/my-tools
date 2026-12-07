
import type { ToolDefinition } from "./types";
import { esAgeCalculator } from "./localized-tools/es/age-calculator";
import { esFotosAPdf } from "./localized-tools/es/fotos-a-pdf";

import { esBmiCalculator } from "./localized-tools/es/bmi-calculator";
import { esBmiWomen } from "./localized-tools/es/bmi-women";
import { esBmiMen } from "./localized-tools/es/bmi-men";
import { esBmiChildren } from "./localized-tools/es/bmi-children";
import { esBmiSeniors } from "./localized-tools/es/bmi-seniors";
import { esIdealWeight } from "./localized-tools/es/ideal-weight";
import { esBmiClassification } from "./localized-tools/es/bmi-classification";
import { esBodyFat } from "./localized-tools/es/body-fat";
import { esMuscleMass } from "./localized-tools/es/muscle-mass";
import { esCalorieDeficit } from "./localized-tools/es/calorie-deficit";

export const spanishToolsRegistry = {
  [esAgeCalculator.slug]: esAgeCalculator,
  [esFotosAPdf.slug]: esFotosAPdf,

    [esBmiCalculator.slug]: esBmiCalculator,
  [esBmiWomen.slug]: esBmiWomen,
  [esBmiMen.slug]: esBmiMen,
  [esBmiChildren.slug]: esBmiChildren,
  [esBmiSeniors.slug]: esBmiSeniors,
  [esIdealWeight.slug]: esIdealWeight,
  [esBmiClassification.slug]: esBmiClassification,
  [esBodyFat.slug]: esBodyFat,
  [esMuscleMass.slug]: esMuscleMass,
  [esCalorieDeficit.slug]: esCalorieDeficit,
} satisfies Record<string, ToolDefinition>;

export const spanishTools = Object.values(spanishToolsRegistry);

export function getSpanishTool(slug: string) {
  return spanishToolsRegistry[
    slug as keyof typeof spanishToolsRegistry
  ];
}
