
import type { ToolDefinition } from "./types";

import { plKalkulatorDaty } from "./localized-tools/pl/kalkulator-daty";
import { plKalkulatorCzasu } from "./localized-tools/pl/kalkulator-czasu";
import { plKalkulatorGodzinPracy } from "./localized-tools/pl/kalkulator-godzin-pracy";
import { plDokladnaGodzinaZSekundami } from "./localized-tools/pl/dokladna-godzina-z-sekundami";
import { plKalkulatorWynagrodzen } from "./localized-tools/pl/kalkulator-wynagrodzen";
import { plUmowaOPraceKalkulator } from "./localized-tools/pl/umowa-o-prace-kalkulator";
import { plUmowaZlecenieKalkulator } from "./localized-tools/pl/umowa-zlecenie-kalkulator";
import { plKalkulatorB2b } from "./localized-tools/pl/kalkulator-b2b";
import { plKalkulatorKosztPracodawcy } from "./localized-tools/pl/kalkulator-wynagrodzen-koszt-pracodawcy";
import { plNajnizszaKrajowaNetto } from "./localized-tools/pl/najnizsza-krajowa-netto-na-godzine";
import { plKalkulatorChorobowego } from "./localized-tools/pl/kalkulator-wynagrodzenia-chorobowego";
import { plUmowaODzieloKalkulator } from "./localized-tools/pl/umowa-o-dzielo-kalkulator";

export const polishToolsRegistry = {

  [plKalkulatorDaty.slug]: plKalkulatorDaty,
  [plKalkulatorCzasu.slug]: plKalkulatorCzasu,
  [plKalkulatorGodzinPracy.slug]: plKalkulatorGodzinPracy,
  [plDokladnaGodzinaZSekundami.slug]: plDokladnaGodzinaZSekundami,
  [plKalkulatorWynagrodzen.slug]: plKalkulatorWynagrodzen,
  [plUmowaOPraceKalkulator.slug]: plUmowaOPraceKalkulator,
  [plUmowaZlecenieKalkulator.slug]: plUmowaZlecenieKalkulator,
  [plKalkulatorB2b.slug]: plKalkulatorB2b,
  [plKalkulatorKosztPracodawcy.slug]: plKalkulatorKosztPracodawcy,
  [plNajnizszaKrajowaNetto.slug]: plNajnizszaKrajowaNetto,
  [plKalkulatorChorobowego.slug]: plKalkulatorChorobowego,
  [plUmowaODzieloKalkulator.slug]: plUmowaODzieloKalkulator,

} satisfies Record<string, ToolDefinition>;

export const polishTools = Object.values(polishToolsRegistry);

export function getPolishTool(slug: string) {
  return polishToolsRegistry[
    slug as keyof typeof polishToolsRegistry
  ];
}
