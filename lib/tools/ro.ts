
import type { ToolDefinition } from "./types";

import { roCalculatorZile } from "./localized-tools/ro/calculator-zile-calendaristice";
import { roCalculatorAniLuniZile } from "./localized-tools/ro/calculator-ani-luni-zile";
import { roCalculatorTimp } from "./localized-tools/ro/calculator-de-timp";
import { roCalculatorOre } from "./localized-tools/ro/calculator-ore";
import { roCalculatorOreSuplimentare } from "./localized-tools/ro/calculator-ore-suplimentare";
import { roCalculatorSalariu } from "./localized-tools/ro/calcul-salariu-cu-ore-suplimentare";
import { roCalculatorNastere } from "./localized-tools/ro/calcul-nastere";

export const romanianToolsRegistry = {

  [roCalculatorZile.slug]: roCalculatorZile,
  [roCalculatorAniLuniZile.slug]: roCalculatorAniLuniZile,
  [roCalculatorTimp.slug]: roCalculatorTimp,
  [roCalculatorOre.slug]: roCalculatorOre,
  [roCalculatorOreSuplimentare.slug]: roCalculatorOreSuplimentare,
  [roCalculatorSalariu.slug]: roCalculatorSalariu,
  [roCalculatorNastere.slug]: roCalculatorNastere,


} satisfies Record<string, ToolDefinition>;

export const romanianTools = Object.values(romanianToolsRegistry);

export function getRomanianTool(slug: string) {
  return romanianToolsRegistry[
    slug as keyof typeof romanianToolsRegistry
  ];
}
