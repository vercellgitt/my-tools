import type { ToolDefinition } from "./types";

import { arabicAgeCalculator } from "./localized-tools/ar/age-calculator";
import { arImageToPdf } from "./localized-tools/ar/image-to-pdf";

export const arabicToolsRegistry = {

  "age-calculator": arabicAgeCalculator,
  [arImageToPdf.slug]: arImageToPdf,
  
} satisfies Record<string, ToolDefinition>;

export const arabicTools = Object.values(arabicToolsRegistry);

export function getArabicTool(slug: string) {
  return arabicToolsRegistry[
    slug as keyof typeof arabicToolsRegistry
  ];
}