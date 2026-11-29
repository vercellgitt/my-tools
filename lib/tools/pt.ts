
import type { ToolDefinition } from "./types";

import { ptAgeCalculator } from "./localized-tools/pt/age-calculator";
import { ptFotoEmPdf } from "./localized-tools/pt/foto-em-pdf";

export const portugueseToolsRegistry = {

     [ptAgeCalculator.slug]: ptAgeCalculator,
     [ptFotoEmPdf.slug]: ptFotoEmPdf,
     
} satisfies Record<string, ToolDefinition>;

export const portugueseTools = Object.values(portugueseToolsRegistry);

export function getPortugueseTool(slug: string) {
  return portugueseToolsRegistry[
    slug as keyof typeof portugueseToolsRegistry
  ];
}
