import type { ToolDefinition } from "./types";

import { deAgeCalculator } from "./localized-tools/de/age-calculator";
import { deFotoInPdf } from "./localized-tools/de/foto-in-pdf";

export const germanToolsRegistry = {

  [deAgeCalculator.slug]: deAgeCalculator,
  [deFotoInPdf.slug]: deFotoInPdf,

} satisfies Record<string, ToolDefinition>;

export const germanTools = Object.values(germanToolsRegistry);

export function getGermanTool(slug: string) {
  return germanToolsRegistry[
    slug as keyof typeof germanToolsRegistry
  ];
}