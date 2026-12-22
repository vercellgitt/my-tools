import { roCalculImcFemeiFaqs } from "@/components/localized-tools/ro/calcul-imc-femei/faq";

export const roCalculImcFemei = {
  slug: "calcul-imc-femei",
  translationKey: "calcul-imc-femei",
  title: "Calculator IMC Femei",
  description: "Calculator IMC femei automat cu vârstă, greutate ideală, interval sănătos și notă privind sarcina.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul IMC Femei – Calculator IMC și Greutate Ideală",
    metaDescription: "Folosește acest calculator IMC femei pentru a afla instant indicele de masă corporală, greutatea ideală și intervalul sănătos. Gratuit și rapid online.",
    keywords: [
      "calcul imc femei",
      "calculator imc femei",
      "calcul bmi femei",
      "calculeaza bmi femei",
      "calculeaza imc femei",
    ],
    h1Title: "Calcul IMC Femei – Calculator IMC și Greutate Ideală pentru Femei",
    faqs: roCalculImcFemeiFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calcul-imc-femei"),
};
