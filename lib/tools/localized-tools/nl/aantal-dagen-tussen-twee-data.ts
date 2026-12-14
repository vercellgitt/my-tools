import { nlAantalDagenTussenTweeDataFaqs } from "@/components/localized-tools/nl/aantal-dagen-tussen-twee-data/faq";

export const nlAantalDagenTussenTweeDataTool = {
  slug: "aantal-dagen-tussen-twee-data",
  translationKey: "date-and-time-calculator",
  title: "Aantal dagen tussen twee data",
  description: "Bereken het exacte aantal dagen tussen twee data, inclusief weken, maanden, jaren en werkdagen. Snel dagen tellen en periode berekenen online.",
  isFree: true,
  seoConfig: {
    metaTitle: "Aantal dagen tussen twee data berekenen – Dagen tellen",
    metaDescription: "Bereken het exacte aantal dagen tussen twee data, inclusief weken, maanden, jaren en werkdagen. Snel dagen tellen en periode berekenen online.",
    keywords: [
      "aantal dagen tussen twee data",
      "dagen tussen twee data",
      "aantal dagen berekenen tussen twee data",
      "dagen tellen tussen twee data",
      "datum berekenen tussen twee data",
      "datum tussen twee data",
      "periode berekenen tussen twee data"
],
    h1Title: "Aantal dagen tussen twee data – Dagen tellen & periode berekenen",
    faqs: nlAantalDagenTussenTweeDataFaqs,
  },
  load: () => import("@/components/localized-tools/nl/aantal-dagen-tussen-twee-data"),
};
