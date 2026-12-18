import { esSalarioDiarioIntegradoFaqs } from "@/components/localized-tools/es/calculadora-de-salario-diario-integrado-e-irpf/faq";

export const esSalarioDiarioIntegrado = {
  slug: "calculadora-de-salario-diario-integrado-e-irpf",
  translationKey: "calculadora-de-salario-diario-integrado-e-irpf",
  title: "Calculadora de Salario Diario Integrado e IRPF",
  description: "Aprende salario diario integrado como se calcula. Obtén el SDI, SBC, factor de integración, cálculo de gratificaciones e IRPF estimado en nómina.",
  isFree: true,
  seoConfig: {
    metaTitle: "Salario Diario Integrado (SDI) y Calcular IRPF Nómina",
    metaDescription: "Aprende salario diario integrado como se calcula. Obtén el SDI, SBC, factor de integración, cálculo de gratificaciones e IRPF estimado en nómina.",
    keywords: [
      "salario diario integrado",
      "salario diario",
      "salario diario integrado como se calcula",
      "calcular irpf nómina",
      "cálculo de gratificaciones"
    ],
    h1Title: "Calculadora de Salario Diario Integrado (SDI) e IRPF en Nómina",
    faqs: esSalarioDiarioIntegradoFaqs,
  },
  load: () => import("@/components/localized-tools/es/calculadora-de-salario-diario-integrado-e-irpf"),
};
