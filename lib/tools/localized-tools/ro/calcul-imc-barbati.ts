import { roCalculImcBarbatiFaqs } from "@/components/localized-tools/ro/calcul-imc-barbati/faq";

export const roCalculImcBarbati = {
  slug: "calcul-imc-barbati",
  translationKey: "calcul-imc-barbati",
  title: "Calculator IMC Bărbați",
  description: "Calculator IMC bărbați automat cu estimare greutate ideală, interval sănătos și notă privind masa musculară.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul IMC Bărbați – Calculator IMC și Greutate Ideală",
    metaDescription: "Află rapid valoarea IMC cu acest calculator IMC bărbați. Include greutatea ideală estimată, intervalul sănătos și notă pentru masa musculară.",
    keywords: [
      "calcul imc barbati",
      "calculator imc barbati",
    ],
    h1Title: "Calcul IMC Bărbați – Calculator IMC și Greutate Ideală pentru Bărbați",
    faqs: roCalculImcBarbatiFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calcul-imc-barbati"),
};
