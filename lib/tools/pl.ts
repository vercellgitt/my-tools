
import type { ToolDefinition } from "./types";

import { plKalkulatorDaty } from "./localized-tools/pl/kalkulator-daty";
import { plKalkulatorCzasu } from "./localized-tools/pl/kalkulator-czasu";
import { plKalkulatorGodzinPracy } from "./localized-tools/pl/kalkulator-godzin-pracy";
import { plDokladnaGodzinaZSekundami } from "./localized-tools/pl/dokladna-godzina-z-sekundami";

export const polishToolsRegistry = {

  [plKalkulatorDaty.slug]: plKalkulatorDaty,
  [plKalkulatorCzasu.slug]: plKalkulatorCzasu,
  [plKalkulatorGodzinPracy.slug]: plKalkulatorGodzinPracy,
  [plDokladnaGodzinaZSekundami.slug]: plDokladnaGodzinaZSekundami,

} satisfies Record<string, ToolDefinition>;

export const polishTools = Object.values(polishToolsRegistry);

export function getPolishTool(slug: string) {
  return polishToolsRegistry[
    slug as keyof typeof polishToolsRegistry
  ];
}
