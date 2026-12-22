
import type { ToolDefinition } from "./types";

import { daDatoberegner } from "./localized-tools/da/datoberegner";
import { daTidsberegner } from "./localized-tools/da/tidsberegner";
import { daKalorieberegner } from "./localized-tools/da/kalorieberegner";
import { daTerminsberegnerUgeForUge } from "./localized-tools/da/terminsberegner-uge-for-uge";
import { nettolonnBeregner } from "./localized-tools/da/nettolonn-beregner";
import { lonnberegner } from "./localized-tools/da/lonnberegner";
import { timelonnBeregner } from "./localized-tools/da/timelonn-beregner";
import { feriepengeBeregner } from "./localized-tools/da/feriepenge-beregner";
import { idaLonnberegner } from "./localized-tools/da/ida-lonnberegner";
import { lederneLonnberegner } from "./localized-tools/da/lederne-lonnberegner";
import { jobindexLonnberegner } from "./localized-tools/da/jobindex-lonnberegner";
import { djofLonnberegner } from "./localized-tools/da/djof-lonnberegner";
import { dmLonnberegner } from "./localized-tools/da/dm-lonnberegner";
import { sundhedskartelletLonnberegner } from "./localized-tools/da/lonnberegner-sundhedskartellet";
import { daBmiBeregner } from "./localized-tools/da/bmi-beregner";
import { daBmiBeregnerBoern } from "./localized-tools/da/bmi-beregner-boern";
import { daIdealvaegtBeregner } from "./localized-tools/da/idealvaegt-beregner";

export const danishToolsRegistry = {

  [daDatoberegner.slug]: daDatoberegner,
  [daTidsberegner.slug]: daTidsberegner,
  [daKalorieberegner.slug]: daKalorieberegner,
  [daTerminsberegnerUgeForUge.slug]: daTerminsberegnerUgeForUge,
  [nettolonnBeregner.slug]: nettolonnBeregner,
  [lonnberegner.slug]: lonnberegner,
  [timelonnBeregner.slug]: timelonnBeregner,
  [feriepengeBeregner.slug]: feriepengeBeregner,
  [idaLonnberegner.slug]: idaLonnberegner,
  [lederneLonnberegner.slug]: lederneLonnberegner,
  [jobindexLonnberegner.slug]: jobindexLonnberegner,
  [djofLonnberegner.slug]: djofLonnberegner,
  [dmLonnberegner.slug]: dmLonnberegner,
  [sundhedskartelletLonnberegner.slug]: sundhedskartelletLonnberegner,
  [daBmiBeregner.slug]: daBmiBeregner,
  [daBmiBeregnerBoern.slug]: daBmiBeregnerBoern,
  [daIdealvaegtBeregner.slug]: daIdealvaegtBeregner,

} satisfies Record<string, ToolDefinition>;

export const danishTools = Object.values(danishToolsRegistry);

export function getDanishTool(slug: string) {
  return danishToolsRegistry[
    slug as keyof typeof danishToolsRegistry
  ];
}
