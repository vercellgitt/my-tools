import { ptCalcularSalarioMinimoFaqs } from "@/components/localized-tools/pt/calcular-salario-minimo/faq";

export const ptCalcularSalarioMinimo = {
  slug: "calcular-salario-minimo",
  translationKey: "calcular-salario-minimo",
  title: "Calcular Salário Mínimo",
  description: "Aprenda a calcular salário mínimo proporcional, valor por hora e por dia com presets federais e regionais, além de desconto estimado de INSS.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcular Salário Mínimo – Valor Hora, Dia e Proporcional",
    metaDescription: "Aprenda a calcular salário mínimo proporcional, valor por hora e por dia com presets federais e regionais, além de desconto estimado de INSS.",
    keywords: [
      "calcular salario minimo"
    ],
    h1Title: "Calcular Salário Mínimo – Valor Hora, Diário e Proporcional",
    faqs: ptCalcularSalarioMinimoFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calcular-salario-minimo"),
};
