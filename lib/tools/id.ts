
import type { ToolDefinition } from "./types";

import { idAgeCalculator } from "./localized-tools/id/age-calculator";
import { idFotoKePdf } from "./localized-tools/id/foto-ke-pdf";

export const indonesianToolsRegistry = {

      [idAgeCalculator.slug]: idAgeCalculator,
      [idFotoKePdf.slug]: idFotoKePdf,
      
} satisfies Record<string, ToolDefinition>;

export const indonesianTools = Object.values(indonesianToolsRegistry);

export function getIndonesianTool(slug: string) {
  return indonesianToolsRegistry[
    slug as keyof typeof indonesianToolsRegistry
  ];
}
