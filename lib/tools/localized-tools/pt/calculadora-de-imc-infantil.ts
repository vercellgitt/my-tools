import { ptCalculadoraDeImcInfantilFaqs } from "@/components/localized-tools/pt/calculadora-de-imc-infantil/faq";

export const ptCalculadoraDeImcInfantil = {
  slug: "calculadora-de-imc-infantil",
  title: "Calculadora de IMC Infantil – Índice de Massa Corporal Criança WHO/CDC",
  description: "Calcule o IMC infantil com base nas curvas de percentil da OMS e CDC. Ferramenta educativa para acompanhar o crescimento de crianças e adolescentes.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculadora de IMC Infantil: Percentil e Tabela IMC Criança OMS/CDC",
    metaDescription: "Calcule o IMC infantil com base nas curvas de percentil da OMS e CDC. Ferramenta educativa para acompanhar o crescimento de crianças e adolescentes.",
    keywords: [
      "imc infantil",
      "calcular imc infantil",
      "imc criança",
      "imc criança tabela",
      "imc crianças",
      "imc em crianças",
      "imc para crianças",
      "imc pediatria",
      "calculadora imc criança",
      "imc bebê",
      "índice de massa corporal infantil tabela",
      "tabela índice de massa corporal infantil"
    ],
    h1Title: "Calculadora de IMC Infantil: Percentil e Tabela para Crianças (OMS/CDC)",
    faqs: ptCalculadoraDeImcInfantilFaqs,
  },
  load: () => import("@/components/localized-tools/pt/calculadora-de-imc-infantil"),
};
