import { ptAgeCalculatorFaqs } from "@/components/localized-tools/pt/age-calculator/faq";

export const ptAgeCalculator = {
  slug: "calculadora-de-idade",
  translationKey: "age-calculator",
  title: "Calculadora de Idade",
  description: "Calcule sua idade exata em anos, meses, dias e tempo total com base na data de nascimento.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de Idade – Calcule a Idade Exata em Anos, Meses e Dias",
    metaDescription: "Use a calculadora de idade grátis para descobrir sua idade, o próximo aniversário e o tempo total entre a data de nascimento e a data do cálculo.",
    keywords: ["calculadora de idade", "calculadora de anos", "calcular idade pela data de nascimento", "idade exata"],
    h1Title: "Calculadora de Idade",
    faqs: ptAgeCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/pt/age-calculator"),
};
