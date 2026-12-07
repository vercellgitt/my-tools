import type { ToolDefinition } from "./types";

import { frAgeCalculator } from "./localized-tools/fr/age-calculator";
import { frPhotoEnPdf } from "./localized-tools/fr/photo-en-pdf";
import { frPdfEnTiff } from "./localized-tools/fr/pdf-en-tiff";
import { frPdfEnImage } from "./localized-tools/fr/ pdf-en-imag";

import { frBmiCalculator } from "./localized-tools/fr/bmi-calculator";
import { frImcFemme } from "./localized-tools/fr/imc-femme";
import { frImcHomme } from "./localized-tools/fr/imc-homme";
import { frImcEnfantAdolescent } from "./localized-tools/fr/imc-enfant-adolescent";
import { frCalculateurPoidsIdeal } from "./localized-tools/fr/calculateur-poids-ideal";
import { frTableauImcNormes } from "./localized-tools/fr/tableau-imc-normes";
import { frFormuleCalculImc } from "./localized-tools/fr/formule-calcul-imc";

const frenchToolList = [
  frAgeCalculator,
  frPhotoEnPdf,
  frPdfEnTiff,
  frPdfEnImage,
  frBmiCalculator,
  frImcFemme,
  frImcHomme,
  frImcEnfantAdolescent,
  frCalculateurPoidsIdeal,
  frTableauImcNormes,
  frFormuleCalculImc,
] satisfies ToolDefinition[];

export const frenchToolsRegistry = Object.fromEntries(
  frenchToolList.map((tool) => [tool.slug, tool])
) as Record<string, ToolDefinition>;

export const frenchTools = Object.values(frenchToolsRegistry);

export function getFrenchTool(slug: string) {
  return frenchToolsRegistry[slug];
}