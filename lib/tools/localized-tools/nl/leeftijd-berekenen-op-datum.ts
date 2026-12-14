import { nlLeeftijdBerekenenOpDatumFaqs } from "@/components/localized-tools/nl/leeftijd-berekenen-op-datum/faq";

export const nlLeeftijdBerekenenOpDatumTool = {
  slug: "leeftijd-berekenen-op-datum",
  translationKey: "date-and-time-calculator",
  title: "Leeftijd berekenen op datum",
  description: "Gebruik leeftijd berekenen op datum om iemands exacte leeftijd in jaren, maanden en dagen te berekenen op elke gewenste peildatum. Gratis online.",
  isFree: true,
  seoConfig: {
    metaTitle: "Leeftijd berekenen op datum – Leeftijd berekenen online",
    metaDescription: "Gebruik leeftijd berekenen op datum om iemands exacte leeftijd in jaren, maanden en dagen te berekenen op elke gewenste peildatum. Gratis online.",
    keywords: [
      "leeftijd berekenen op datum"
],
    h1Title: "Leeftijd berekenen op datum – Exacte leeftijd op een gekozen datum",
    faqs: nlLeeftijdBerekenenOpDatumFaqs,
  },
  load: () => import("@/components/localized-tools/nl/leeftijd-berekenen-op-datum"),
};
