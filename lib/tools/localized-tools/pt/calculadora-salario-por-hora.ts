import { ptCalculadoraSalarioPorHoraFaqs } from "@/components/localized-tools/pt/calculadora-salario-por-hora/faq";

export const ptCalculadoraSalarioPorHora = {
  slug: "calculadora-salario-por-hora",
  translationKey: "calculadora-salario-por-hora",
  title: "Calculadora Salário por Hora",
  description: "Calculadora salário por hora grátis. Converta salário mensal para valor por hora, diário, semanal e anual em jornadas de 20h, 30h, 40h ou 44h.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora Salário por Hora – Mensal, Diário e Anual",
    metaDescription: "Calculadora salário por hora grátis. Converta salário mensal para valor por hora, diário, semanal e anual em jornadas de 20h, 30h, 40h ou 44h.",
    keywords: [
      "calculadora salario por hora",
      "calculadora salário por hora",
      "salário mensal para hora",
      "valor da hora trabalhada",
    ],
    h1Title: "Calculadora Salário por Hora – Descubra o Valor da Sua Hora",
    faqs: ptCalculadoraSalarioPorHoraFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-salario-por-hora"),
};
