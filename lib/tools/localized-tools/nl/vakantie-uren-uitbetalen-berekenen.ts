import { nlVakantieUrenUitbetalenBerekenenFaqs } from "@/components/localized-tools/nl/vakantie-uren-uitbetalen-berekenen/faq";

export const nlVakantieUrenUitbetalenBerekenenTool = {
  slug: "vakantie-uren-uitbetalen-berekenen",
  translationKey: "date-and-time-calculator",
  title: "Vakantieuren en verlofuren calculator",
  description: "Bereken verlofuren berekenen, vakantieuren berekenen, bereken vakantieuren en vakantie uren uitbetalen berekenen met bruto en netto indicatie.",
  isFree: true,
  seoConfig: {
    metaTitle: "Vakantieuren berekenen & vakantie uren uitbetalen berekenen",
    metaDescription: "Bereken verlofuren berekenen, vakantieuren berekenen, bereken vakantieuren en vakantie uren uitbetalen berekenen met bruto en netto indicatie.",
    keywords: [
      "verlofuren berekenen",
      "vakantieuren berekenen",
      "bereken vakantieuren",
      "berekenen verlofuren",
      "vakantie uren uitbetalen berekenen"
],
    h1Title: "Vakantieuren en verlofuren calculator – Verlofuren & vakantie uren uitbetalen",
    faqs: nlVakantieUrenUitbetalenBerekenenFaqs,
  },
  load: () => import("@/components/localized-tools/nl/vakantie-uren-uitbetalen-berekenen"),
};
