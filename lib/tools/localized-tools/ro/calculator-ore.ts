import { roCalculatorOreFaqs } from "@/components/localized-tools/ro/calculator-ore/faq";

export const roCalculatorOre = {
  slug: "calculator-ore",
  translationKey: "hours-calculator",
  title: "Calculator Ore",
  description: "Determină cu exactitate numărul de ore și minute scurse între două momente ale zilei, cu posibilitatea de a deduce pauza de masă și de a exporta rezultatul.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculator Ore Lucrate Online – Calcul Interval Orar și Pontaj",
    metaDescription: "Calculează rapid totalul orelor lucrate între ora de început și ora de sfârșit, scăzând pauzele. Un calculator ore precis pentru pontaj zilnic și săptămânal.",
    keywords: [
      "calculator ore",
      "calcul ore lucrate",
      "calculator interval orar",
      "calculator pontaj ore",
      "numarator ore lucrate"
],
    h1Title: "Calculator Ore – Calculează Rapid Orele Lucrate și Intervalele Orare",
    faqs: roCalculatorOreFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculator-ore"),
};
