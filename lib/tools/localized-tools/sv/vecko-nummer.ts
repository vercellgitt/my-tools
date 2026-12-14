import { svCalculatorFaqs } from "@/components/localized-tools/sv/vecko-nummer/faq";

export const svVeckoNummer = {
  slug: "vecko-nummer",
  translationKey: "week-number-calculator",
  title: "Veckonummer Kalkylator",
  description: "Slå upp rätt veckonummer och vecko nummer för valfritt datum och år enligt svensk standard. Verktyget visar ISO-vecka, veckostart och veckoslut helt automatiskt.",
  isFree: true,
  seoConfig: {
    metaTitle: "Veckonummer – Hitta vecko nummer och ISO-vecka direkt",
    metaDescription: "Kolla aktuellt veckonummer och vecko nummer för valfritt datum och år enligt svensk ISO-standard. Se start- och slutdatum för veckan automatiskt utan knapp.",
    keywords: [
      "veckonummer",
      "vecko nummer"
    ],
    h1Title: "Veckonummer Kalkylator – Kontrollera veckonummer och vecko nummer",
    faqs: svCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/sv/vecko-nummer"),
};
