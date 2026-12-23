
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
import { ptCalculadoraSalarioLiquido } from "./localized-tools/pt/calculadora-salario-liquido";
import { ptSimuladorDeDescontoSalarial } from "./localized-tools/pt/simulador-de-desconto-salarial";
import { ptCalculadoraDeDecimoTerceiro } from "./localized-tools/pt/calculadora-de-decimo-terceiro";
import { ptCalculoRescisaoComFgtsEMulta } from "./localized-tools/pt/calculo-rescisao-com-fgts-e-multa";
import { ptCalculoDeHorasExtras } from "./localized-tools/pt/calculo-de-horas-extras";
import { ptCalculadoraSalarioPorHora } from "./localized-tools/pt/calculadora-salario-por-hora";
import { ptCalculoSalarioPj } from "./localized-tools/pt/calculo-salario-pj";
import { ptCalculadoraDeSalarioProporcional } from "./localized-tools/pt/calculadora-de-salario-proporcional";
import { ptCalculoJurosEmprestimo } from "./localized-tools/pt/calculo-juros-emprestimo";
import { ptHorasExtrasCalculadoraOnline } from "./localized-tools/pt/horas-extras-calculadora-online";
import { ptAdicionalNoturnoCalculo } from "./localized-tools/pt/adicional-noturno-calculo";
import { ptDsrSobreHorasExtras } from "./localized-tools/pt/dsr-sobre-horas-extras";
import { ptCalculadoraSalarioHorista } from "./localized-tools/pt/calculadora-salario-horista";
import { ptCalculoDeSobreaviso } from "./localized-tools/pt/calculo-de-sobreaviso";
import { ptHoraExtraEntraNoDecimoTerceiro } from "./localized-tools/pt/hora-extra-entra-no-decimo-terceiro";
import { ptHorasExtrasEntraNoCalculoDeFerias } from "./localized-tools/pt/horas-extras-entra-no-calculo-de-ferias";
import { ptCalcularHoraAulaProfessor } from "./localized-tools/pt/calcular-hora-aula-professor";
import { ptCalcularSalarioMinimo } from "./localized-tools/pt/calcular-salario-minimo";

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
  [ptCalculadoraSalarioLiquido.slug]: ptCalculadoraSalarioLiquido,
  [ptSimuladorDeDescontoSalarial.slug]: ptSimuladorDeDescontoSalarial,
  [ptCalculadoraDeDecimoTerceiro.slug]: ptCalculadoraDeDecimoTerceiro,
  [ptCalculoRescisaoComFgtsEMulta.slug]: ptCalculoRescisaoComFgtsEMulta,
  [ptCalculoDeHorasExtras.slug]: ptCalculoDeHorasExtras,
  [ptCalculadoraSalarioPorHora.slug]: ptCalculadoraSalarioPorHora,
  [ptCalculoSalarioPj.slug]: ptCalculoSalarioPj,
  [ptCalculadoraDeSalarioProporcional.slug]: ptCalculadoraDeSalarioProporcional,
  [ptCalculoJurosEmprestimo.slug]: ptCalculoJurosEmprestimo,
  [ptHorasExtrasCalculadoraOnline.slug]: ptHorasExtrasCalculadoraOnline,
  [ptAdicionalNoturnoCalculo.slug]: ptAdicionalNoturnoCalculo,
  [ptDsrSobreHorasExtras.slug]: ptDsrSobreHorasExtras,
  [ptCalculadoraSalarioHorista.slug]: ptCalculadoraSalarioHorista,
  [ptCalculoDeSobreaviso.slug]: ptCalculoDeSobreaviso,
  [ptHoraExtraEntraNoDecimoTerceiro.slug]: ptHoraExtraEntraNoDecimoTerceiro,
  [ptHorasExtrasEntraNoCalculoDeFerias.slug]: ptHorasExtrasEntraNoCalculoDeFerias,
  [ptCalcularHoraAulaProfessor.slug]: ptCalcularHoraAulaProfessor,
  [ptCalcularSalarioMinimo.slug]: ptCalcularSalarioMinimo,
} satisfies Record<string, ToolDefinition>;

export const portugueseTools = Object.values(portugueseToolsRegistry);

export function getPortugueseTool(slug: string) {
  return portugueseToolsRegistry[
    slug as keyof typeof portugueseToolsRegistry
  ];
}
