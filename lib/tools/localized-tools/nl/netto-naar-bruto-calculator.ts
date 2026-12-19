import { nlNettoNaarBrutoCalculatorFaqs } from "@/components/localized-tools/nl/netto-naar-bruto-calculator/faq";

export const nlNettoNaarBrutoCalculator = {
  slug: "netto-naar-bruto-calculator",
  translationKey: "netto-naar-bruto-calculator",
  title: "Netto naar Bruto Calculator",
  description: "Bereken automatisch het benodigde brutosalaris vanuit jouw gewenste nettoloon voor Nederland en België.",
  isFree: true,
  seoConfig: {
    metaTitle: "Netto naar Bruto Calculator – Brutosalaris Berekenen",
    metaDescription: "Reken eenvoudig van netto naar bruto salaris om met onze gratis netto naar bruto calculator voor Nederland en België inclusief verificatie.",
    keywords: [
      "netto naar bruto calculator",
      "salaris netto naar bruto",
      "netto bruto calculator",
      "netto naar bruto berekenen",
      "bruto berekenen uit netto",
      "omrekenen netto naar bruto",
      "netto bruto uurloon berekenen",
    ],
    h1Title: "Netto naar Bruto Calculator – Benodigd Brutosalaris Berekenen",
    faqs: nlNettoNaarBrutoCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/nl/netto-naar-bruto-calculator"),
};
