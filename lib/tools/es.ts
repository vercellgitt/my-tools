
import type { ToolDefinition } from "./types";
import { esAgeCalculator } from "./localized-tools/es/age-calculator";
import { esFotosAPdf } from "./localized-tools/es/fotos-a-pdf";

export const spanishToolsRegistry = {
  [esAgeCalculator.slug]: esAgeCalculator,
  [esFotosAPdf.slug]: esFotosAPdf,
} satisfies Record<string, ToolDefinition>;

export const spanishTools = Object.values(spanishToolsRegistry);

export function getSpanishTool(slug: string) {
  return spanishToolsRegistry[
    slug as keyof typeof spanishToolsRegistry
  ];
}
