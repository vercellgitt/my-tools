import { calcolatoreBmiFaqs } from "@/components/localized-tools/it/calcolatore-bmi/faq";

export const calcolatoreBmi = {
  slug: "calcolatore-bmi",
  translationKey: "bmi-calculator",
  title: "Calcolatore BMI",
  description: "Calcolatore BMI automatico e gratuito per uomo e donna. Scopri IMC, intervallo peso sano, tabella BMI e limiti senza pulsanti di calcolo.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcolatore BMI Online: Indice Massa Corporea Gratis",
    metaDescription: "Calcolatore BMI automatico e gratuito per uomo e donna. Scopri IMC, intervallo peso sano, tabella BMI e limiti senza pulsanti di calcolo.",
    keywords: [
      'calcolo bmi',
      'calcolatore imc',
      'calcolatore bmi',
      'indice di massa corporea',
      'imc calcolo',
      'indice massa corporea',
      'calcolo imc',
      'calcola bmi',
      'calcolo bmi donna',
      'bmi calcola',
      'bmi calcolatore donne',
      'bmi calcolo donna'
    ],
    h1Title: "Calcolatore BMI e Indice di Massa Corporea (IMC)",
    faqs: calcolatoreBmiFaqs,
  },
  load: () => import("@/components/localized-tools/it/calcolatore-bmi"),
};
