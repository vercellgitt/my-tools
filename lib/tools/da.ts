
import type { ToolDefinition } from "./types";

import { daDatoberegner } from "./localized-tools/da/datoberegner";
import { daTidsberegner } from "./localized-tools/da/tidsberegner";
import { daKalorieberegner } from "./localized-tools/da/kalorieberegner";
import { daTerminsberegnerUgeForUge } from "./localized-tools/da/terminsberegner-uge-for-uge";

export const danishToolsRegistry = {

  [daDatoberegner.slug]: daDatoberegner,
  [daTidsberegner.slug]: daTidsberegner,
  [daKalorieberegner.slug]: daKalorieberegner,
  [daTerminsberegnerUgeForUge.slug]: daTerminsberegnerUgeForUge,


} satisfies Record<string, ToolDefinition>;

export const danishTools = Object.values(danishToolsRegistry);

export function getDanishTool(slug: string) {
  return danishToolsRegistry[
    slug as keyof typeof danishToolsRegistry
  ];
}
