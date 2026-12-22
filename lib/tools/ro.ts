
import type { ToolDefinition } from "./types";

import { roCalculatorZile } from "./localized-tools/ro/calculator-zile-calendaristice";
import { roCalculatorAniLuniZile } from "./localized-tools/ro/calculator-ani-luni-zile";
import { roCalculatorTimp } from "./localized-tools/ro/calculator-de-timp";
import { roCalculatorOre } from "./localized-tools/ro/calculator-ore";
import { roCalculatorOreSuplimentare } from "./localized-tools/ro/calculator-ore-suplimentare";
import { roCalculatorSalariu } from "./localized-tools/ro/calcul-salariu-cu-ore-suplimentare";
import { roCalculatorNastere } from "./localized-tools/ro/calcul-nastere";
import { calculatorSalariuBrutNet } from "./localized-tools/ro/calculator-salariu-brut-net";
import { calculatorSalariuNetInBrut } from "./localized-tools/ro/calculator-salariu-net-in-brut";
import { calculatorSalariuBrut } from "./localized-tools/ro/calculator-salariu-brut";
import { calculatorTaxeSalariale } from "./localized-tools/ro/calculator-taxe-salariale";
import { calculatorSalariuMinimPeEconomie } from "./localized-tools/ro/calculator-salariu-minim-pe-economie";
import { calculatorSalariuNetConstructii } from "./localized-tools/ro/calculator-salariu-net-constructii";
import { calculatorSalariuPartTime } from "./localized-tools/ro/calculator-salariu-part-time";
import { calculatorSalariiInvatamant } from "./localized-tools/ro/calculator-salarii-invatamant";
import { calculatorSalariiMedici } from "./localized-tools/ro/calculator-salarii-medici";
import { calculatorSalariiSanatate } from "./localized-tools/ro/calculator-salarii-sanatate";
import { calculatorSalariuNetIt } from "./localized-tools/ro/calculator-salariu-net-it";
import { calculatorSalariuNetCuBonuriDeMasa } from "./localized-tools/ro/calculator-salariu-net-cu-bonuri-de-masa";
import { calculatorSalariuAvansatCuSporuri } from "./localized-tools/ro/calculator-salariu-avansat-cu-sporuri";
import { calculatorDeducerePersonala } from "./localized-tools/ro/calculator-deducere-personala";
import { calculatorVenitNet } from "./localized-tools/ro/calculator-venit-net";
import { roCalculatorImc } from "./localized-tools/ro/calculator-imc";
import { roCalculImcFemei } from "./localized-tools/ro/calcul-imc-femei";
import { roCalculImcBarbati } from "./localized-tools/ro/calcul-imc-barbati";
import { roCalculatorImcVarsta } from "./localized-tools/ro/calculator-indice-masa-corporala-in-functie-de-varsta";
import { roCalculareGreutateaIdeala } from "./localized-tools/ro/calculare-greutatea-ideala";
import { roCalculareObezitate } from "./localized-tools/ro/calculare-obezitate";

export const romanianToolsRegistry = {

  [roCalculatorZile.slug]: roCalculatorZile,
  [roCalculatorAniLuniZile.slug]: roCalculatorAniLuniZile,
  [roCalculatorTimp.slug]: roCalculatorTimp,
  [roCalculatorOre.slug]: roCalculatorOre,
  [roCalculatorOreSuplimentare.slug]: roCalculatorOreSuplimentare,
  [roCalculatorSalariu.slug]: roCalculatorSalariu,
  [roCalculatorNastere.slug]: roCalculatorNastere,
    [calculatorSalariuBrutNet.slug]: calculatorSalariuBrutNet,
  [calculatorSalariuNetInBrut.slug]: calculatorSalariuNetInBrut,
  [calculatorSalariuBrut.slug]: calculatorSalariuBrut,
  [calculatorTaxeSalariale.slug]: calculatorTaxeSalariale,
  [calculatorSalariuMinimPeEconomie.slug]: calculatorSalariuMinimPeEconomie,
  [calculatorSalariuNetConstructii.slug]: calculatorSalariuNetConstructii,
  [calculatorSalariuPartTime.slug]: calculatorSalariuPartTime,
  [calculatorSalariiInvatamant.slug]: calculatorSalariiInvatamant,
  [calculatorSalariiMedici.slug]: calculatorSalariiMedici,
  [calculatorSalariiSanatate.slug]: calculatorSalariiSanatate,
  [calculatorSalariuNetIt.slug]: calculatorSalariuNetIt,
  [calculatorSalariuNetCuBonuriDeMasa.slug]: calculatorSalariuNetCuBonuriDeMasa,
  [calculatorSalariuAvansatCuSporuri.slug]: calculatorSalariuAvansatCuSporuri,
  [calculatorDeducerePersonala.slug]: calculatorDeducerePersonala,
  [calculatorVenitNet.slug]: calculatorVenitNet,
  [roCalculatorImc.slug]: roCalculatorImc,
  [roCalculImcFemei.slug]: roCalculImcFemei,
  [roCalculImcBarbati.slug]: roCalculImcBarbati,
  [roCalculatorImcVarsta.slug]: roCalculatorImcVarsta,
  [roCalculareGreutateaIdeala.slug]: roCalculareGreutateaIdeala,
  [roCalculareObezitate.slug]: roCalculareObezitate,

} satisfies Record<string, ToolDefinition>;

export const romanianTools = Object.values(romanianToolsRegistry);

export function getRomanianTool(slug: string) {
  return romanianToolsRegistry[
    slug as keyof typeof romanianToolsRegistry
  ];
}
