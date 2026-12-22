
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
import { itCalcolatoreStipendio } from "./localized-tools/it/calcolatore-stipendio";
import { itCalcoloBustaPaga } from "./localized-tools/it/calcolo-busta-paga";
import { itCalcoloBustaPagaColf } from "./localized-tools/it/calcolo-busta-paga-colf";
import { itCalcolaTfrNettoDaLordo } from "./localized-tools/it/calcola-tfr-netto-da-lordo";
import { itBustaPagaCalcoloFerie } from "./localized-tools/it/busta-paga-calcolo-ferie";
import { itCalcolarePagaOraria } from "./localized-tools/it/calcolare-paga-oraria";
import { itCalcoloDellaTredicesimaMensilita } from "./localized-tools/it/calcolo-della-tredicesima-mensilita";
import { calcolatoreBmi } from "./localized-tools/it/calcolatore-bmi";
import { calcoloPesoIdeale } from "./localized-tools/it/calcolo-peso-ideale";
import { calcoloPesoForma } from "./localized-tools/it/calcolo-peso-forma";
import { calcolatoreMassaGrassa } from "./localized-tools/it/calcolatore-massa-grassa";
import { calcolatoreDeficitCalorico } from "./localized-tools/it/calcolare-deficit-calorico";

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
    [itCalcolatoreStipendio.slug]: itCalcolatoreStipendio,
  [itCalcoloBustaPaga.slug]: itCalcoloBustaPaga,
  [itCalcoloBustaPagaColf.slug]: itCalcoloBustaPagaColf,
  [itCalcolaTfrNettoDaLordo.slug]: itCalcolaTfrNettoDaLordo,
  [itBustaPagaCalcoloFerie.slug]: itBustaPagaCalcoloFerie,
  [itCalcolarePagaOraria.slug]: itCalcolarePagaOraria,
  [itCalcoloDellaTredicesimaMensilita.slug]: itCalcoloDellaTredicesimaMensilita,
  [calcolatoreBmi.slug]: calcolatoreBmi,
  [calcoloPesoIdeale.slug]: calcoloPesoIdeale,
  [calcoloPesoForma.slug]: calcoloPesoForma,
  [calcolatoreMassaGrassa.slug]: calcolatoreMassaGrassa,
  [calcolatoreDeficitCalorico.slug]: calcolatoreDeficitCalorico,

} satisfies Record<string, ToolDefinition>;

export const italianTools = Object.values(italianToolsRegistry);

export function getItalianTool(slug: string) {
  return italianToolsRegistry[
    slug as keyof typeof italianToolsRegistry
  ];
}
