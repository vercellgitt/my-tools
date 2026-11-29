
import type { ToolDefinition } from "./types";

import { frAgeCalculator } from "./localized-tools/fr/age-calculator";
import { frPhotoEnPdf } from "./localized-tools/fr/photo-en-pdf";

export const frenchToolsRegistry = {

  [frAgeCalculator.slug]: frAgeCalculator,
  [frPhotoEnPdf.slug]: frPhotoEnPdf,

} satisfies Record<string, ToolDefinition>;

export const frenchTools = Object.values(frenchToolsRegistry);

export function getFrenchTool(slug: string) {
  return frenchToolsRegistry[
    slug as keyof typeof frenchToolsRegistry
  ];
}
