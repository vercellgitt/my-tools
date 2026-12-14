
import type { ToolDefinition } from "./types";

import { itCalendario2027 } from "./localized-tools/it/calendario-2027";
import { itCalendarioOnlineGratis } from "./localized-tools/it/calendario-online-gratis";
import { itCalendarioWeek } from "./localized-tools/it/calendario-week";
import { itCalendarioMensileDaStampare } from "./localized-tools/it/calendario-mensile-da-stampare";
import { itContoAllaRovescia } from "./localized-tools/it/conto-alla-rovescia";
import { itFusiOrariDelMondo } from "./localized-tools/it/fusi-orari-del-mondo";
import { itGiorniDiLavoro } from "./localized-tools/it/giorni-di-lavoro";
import { itCalendarioDellaLuna } from "./localized-tools/it/calendario-della-luna";
import { itCalendarioCinese } from "./localized-tools/it/calendario-cinese";
import { itMayaCalendario } from "./localized-tools/it/maya-calendario";
import { itCalendarioRomano } from "./localized-tools/it/calendario-romano";
import { itCalendarioRamadan } from "./localized-tools/it/calendario-ramadan";
import { itCalendarioRegionaleScolastico } from "./localized-tools/it/calendario-regionale-scolastico";
import { itCalendarioPersonalizzato } from "./localized-tools/it/calendario-personalizzato";

export const italianToolsRegistry = {

  [itCalendario2027.slug]: itCalendario2027,
  [itCalendarioOnlineGratis.slug]: itCalendarioOnlineGratis,
  [itCalendarioWeek.slug]: itCalendarioWeek,
  [itCalendarioMensileDaStampare.slug]: itCalendarioMensileDaStampare,
  [itContoAllaRovescia.slug]: itContoAllaRovescia,
  [itFusiOrariDelMondo.slug]: itFusiOrariDelMondo,
  [itGiorniDiLavoro.slug]: itGiorniDiLavoro,
  [itCalendarioDellaLuna.slug]: itCalendarioDellaLuna,
  [itCalendarioCinese.slug]: itCalendarioCinese,
  [itMayaCalendario.slug]: itMayaCalendario,
  [itCalendarioRomano.slug]: itCalendarioRomano,
  [itCalendarioRamadan.slug]: itCalendarioRamadan,
  [itCalendarioRegionaleScolastico.slug]: itCalendarioRegionaleScolastico,
  [itCalendarioPersonalizzato.slug]: itCalendarioPersonalizzato,


} satisfies Record<string, ToolDefinition>;

export const italianTools = Object.values(italianToolsRegistry);

export function getItalianTool(slug: string) {
  return italianToolsRegistry[
    slug as keyof typeof italianToolsRegistry
  ];
}
