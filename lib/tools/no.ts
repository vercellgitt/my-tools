
import type { ToolDefinition } from "./types";

import { noDatokalkulator } from "./localized-tools/no/datokalkulator";
import { noTidskalkulator } from "./localized-tools/no/timekalkulator";
import { noUkenummerKalkulator } from "./localized-tools/no/ukenummer";
import { noKalenderMedUkenummer } from "./localized-tools/no/kalender-med-ukenummer";

export const norwegianToolsRegistry = {

  [noDatokalkulator.slug]: noDatokalkulator,
  [noTidskalkulator.slug]: noTidskalkulator,
  [noUkenummerKalkulator.slug]: noUkenummerKalkulator,
  [noKalenderMedUkenummer.slug]: noKalenderMedUkenummer,


} satisfies Record<string, ToolDefinition>;

export const norwegianTools = Object.values(norwegianToolsRegistry);

export function getNorwegianTool(slug: string) {
  return norwegianToolsRegistry[
    slug as keyof typeof norwegianToolsRegistry
  ];
}
