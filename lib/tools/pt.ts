
import type { ToolDefinition } from "./types";

import { ptAgeCalculator } from "./localized-tools/pt/age-calculator";
import { ptFotoEmPdf } from "./localized-tools/pt/foto-em-pdf";

import { ptIndiceMassaCorporalCalcular } from "./localized-tools/pt/indice-massa-corporal-calcular";
import { ptCalculadoraDoImcFeminino } from "./localized-tools/pt/calculadora-do-imc-feminino";
import { ptCalculadoraDeImcMasculino } from "./localized-tools/pt/calculadora-de-imc-masculino";
import { ptCalculadoraDeImcInfantil } from "./localized-tools/pt/calculadora-de-imc-infantil";
import { ptCalculadoraDeImcParaIdosos } from "./localized-tools/pt/calculadora-de-imc-para-idosos";
import { ptCalculadoraDeImcNaGravidez } from "./localized-tools/pt/calculadora-de-imc-na-gravidez";
import { ptCalculadoraDePesoIdeal } from "./localized-tools/pt/calculadora-de-peso-ideal";
import { ptTabelaDeImcEClassificacao } from "./localized-tools/pt/tabela-de-imc-e-classificacao";

export const portugueseToolsRegistry = {

     [ptAgeCalculator.slug]: ptAgeCalculator,
     [ptFotoEmPdf.slug]: ptFotoEmPdf,

       [ptIndiceMassaCorporalCalcular.slug]: ptIndiceMassaCorporalCalcular,
  [ptCalculadoraDoImcFeminino.slug]: ptCalculadoraDoImcFeminino,
  [ptCalculadoraDeImcMasculino.slug]: ptCalculadoraDeImcMasculino,
  [ptCalculadoraDeImcInfantil.slug]: ptCalculadoraDeImcInfantil,
  [ptCalculadoraDeImcParaIdosos.slug]: ptCalculadoraDeImcParaIdosos,
  [ptCalculadoraDeImcNaGravidez.slug]: ptCalculadoraDeImcNaGravidez,
  [ptCalculadoraDePesoIdeal.slug]: ptCalculadoraDePesoIdeal,
  [ptTabelaDeImcEClassificacao.slug]: ptTabelaDeImcEClassificacao,
     
} satisfies Record<string, ToolDefinition>;

export const portugueseTools = Object.values(portugueseToolsRegistry);

export function getPortugueseTool(slug: string) {
  return portugueseToolsRegistry[
    slug as keyof typeof portugueseToolsRegistry
  ];
}
