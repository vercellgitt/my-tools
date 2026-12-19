import { calculatorSalariuBrutFaqs } from "@/components/localized-tools/ro/calculator-salariu-brut/faq";

export const calculatorSalariuBrut = {
  slug: "calculator-salariu-brut",
  translationKey: "calculator-salariu-brut",
  title: "Calculator Salariu Brut Orar și Lunar 2026",
  description: "Calculator salariu brut online în RON. Calculează salariul brut lunar, orar și anual pe baza orelor lucrate și a sporurilor.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Salariu Brut – Venit Brut Orar și Anual",
    metaDescription: "Calculator salariu brut online în RON. Calculează salariul brut lunar, orar și anual pe baza orelor lucrate și a sporurilor.",
    keywords: [
      "calculator salariu brut",
      "calc salariu brut",
      "calcul salar brut",
      "calcul salarial brut",
      "calculate salariu brut",
      "calcularea salariului brut",
      "calculeaza salar brut",
      "calculul salariului brut",
      "calculator salariul brut",
      "calcul venit brut"
    ],
    h1Title: "Calculator Salariu Brut – Estimare Lunară și Orară",
    faqs: calculatorSalariuBrutFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-salariu-brut"),
};
