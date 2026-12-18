
import type { ToolDefinition } from "./types";
import { esAgeCalculator } from "./localized-tools/es/age-calculator";
import { esFotosAPdf } from "./localized-tools/es/fotos-a-pdf";

import { esBmiCalculator } from "./localized-tools/es/bmi-calculator";
import { esBmiWomen } from "./localized-tools/es/bmi-women";
import { esBmiMen } from "./localized-tools/es/bmi-men";
import { esBmiChildren } from "./localized-tools/es/bmi-children";
import { esBmiSeniors } from "./localized-tools/es/bmi-seniors";
import { esIdealWeight } from "./localized-tools/es/ideal-weight";
import { esBmiClassification } from "./localized-tools/es/bmi-classification";
import { esBodyFat } from "./localized-tools/es/body-fat";
import { esMuscleMass } from "./localized-tools/es/muscle-mass";
import { esCalorieDeficit } from "./localized-tools/es/calorie-deficit";
import { esSueldoBrutoANeto } from "./localized-tools/es/calculadora-de-sueldo-bruto-a-neto";
import { esSueldoLiquido } from "./localized-tools/es/calculadora-de-sueldo-liquido";
import { esCalculadoraNomina } from "./localized-tools/es/calculadora-de-nomina";
import { esEmpleadosComercio } from "./localized-tools/es/calculadora-de-sueldo-empleados-de-comercio";
import { esDocenteDomestica } from "./localized-tools/es/calculadora-de-sueldo-docente-y-empleada-domestica";
import { esHorasTrabajadas } from "./localized-tools/es/calculadora-de-horas-trabajadas-y-extras";
import { esCalculadoraVacaciones } from "./localized-tools/es/calculadora-de-vacaciones";
import { esPrimaVacacional } from "./localized-tools/es/calculadora-de-prima-vacacional";
import { esFiniquitoLiquidacion } from "./localized-tools/es/calculadora-de-finiquito-y-liquidacion";
import { esAguinaldoSac } from "./localized-tools/es/calculadora-de-aguinaldo-y-decimo-tercer-sueldo";
import { esSalarioDiarioIntegrado } from "./localized-tools/es/calculadora-de-salario-diario-integrado-e-irpf";

export const spanishToolsRegistry = {
  [esAgeCalculator.slug]: esAgeCalculator,
  [esFotosAPdf.slug]: esFotosAPdf,

  [esBmiCalculator.slug]: esBmiCalculator,
  [esBmiWomen.slug]: esBmiWomen,
  [esBmiMen.slug]: esBmiMen,
  [esBmiChildren.slug]: esBmiChildren,
  [esBmiSeniors.slug]: esBmiSeniors,
  [esIdealWeight.slug]: esIdealWeight,
  [esBmiClassification.slug]: esBmiClassification,
  [esBodyFat.slug]: esBodyFat,
  [esMuscleMass.slug]: esMuscleMass,
  [esCalorieDeficit.slug]: esCalorieDeficit,
    [esSueldoBrutoANeto.slug]: esSueldoBrutoANeto,
  [esSueldoLiquido.slug]: esSueldoLiquido,
  [esCalculadoraNomina.slug]: esCalculadoraNomina,
  [esEmpleadosComercio.slug]: esEmpleadosComercio,
  [esDocenteDomestica.slug]: esDocenteDomestica,
  [esHorasTrabajadas.slug]: esHorasTrabajadas,
  [esCalculadoraVacaciones.slug]: esCalculadoraVacaciones,
  [esPrimaVacacional.slug]: esPrimaVacacional,
  [esFiniquitoLiquidacion.slug]: esFiniquitoLiquidacion,
  [esAguinaldoSac.slug]: esAguinaldoSac,
  [esSalarioDiarioIntegrado.slug]: esSalarioDiarioIntegrado,

} satisfies Record<string, ToolDefinition>;

export const spanishTools = Object.values(spanishToolsRegistry);

export function getSpanishTool(slug: string) {
  return spanishToolsRegistry[
    slug as keyof typeof spanishToolsRegistry
  ];
}
