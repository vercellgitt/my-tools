import { roCalculatorNastereFaqs } from "@/components/localized-tools/ro/calcul-nastere/faq";

export const roCalculatorNastere = {
  slug: "calcul-nastere",
  translationKey: "due-date-calculator",
  title: "Calculator Naștere",
  description: "Estimează data probabilă a nașterii, trimestrul actual și evoluția sarcinii pe săptămâni în funcție de data ultimei menstruații sau data concepției.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calcul Naștere Online – Data Probabilă a Nașterii și Sarcina",
    metaDescription: "Află data probabilă a nașterii și vârsta sarcinii în săptămâni cu acest instrument de calcul naștere precis, bazat pe ultima menstruație sau concepție.",
    keywords: [
      "calcul nastere",
      "calculator data probabila a nasterii",
      "calcul saptamani sarcina",
      "calculator sarcina si nastere",
      "data nasterii bebe"
],
    h1Title: "Calcul Naștere – Află Data Probabilă a Nașterii și Săptămâna de Sarcină",
    faqs: roCalculatorNastereFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calcul-nastere"),
};
