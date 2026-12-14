import { svCalculatorFaqs } from "@/components/localized-tools/sv/räkna-ut-gravid-vecka/faq";

export const svGravidVecka = {
  slug: "rakna-ut-gravid-vecka",
  translationKey: "pregnancy-week-calculator",
  title: "Graviditetsvecka Kalkylator",
  description: "Använd kalkylatorn för att räkna ut gravid vecka och räkna ut vecka gravid baserat på senaste mens, beräknat förlossningsdatum eller ultraljud med trimester och nedräkning.",
  isFree: true,
  seoConfig: {
    metaTitle: "Räkna ut gravid vecka – Gravid vecka räkna ut enkelt",
    metaDescription: "Räkna ut gravid vecka och räkna ut vecka gravid utifrån senaste mens, beräknad förlossning eller ultraljud. Se trimester, återstående dagar och veckoframsteg.",
    keywords: [
      "räkna ut gravid vecka",
      "räkna ut vecka gravid",
      "gravid vecka räkna ut"
    ],
    h1Title: "Räkna ut gravid vecka – Gravid vecka räkna ut automatiskt",
    faqs: svCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/sv/räkna-ut-gravid-vecka"),
};
