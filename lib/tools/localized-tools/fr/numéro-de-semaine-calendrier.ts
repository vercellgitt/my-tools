import { frNumeroDeSemaineCalendrierFaqs } from "@/components/localized-tools/fr/numéro-de-semaine-calendrier/faq";

export const frNumeroDeSemaineCalendrier = {
  slug: "numero-de-semaine-calendrier",
  title: "Numéro de Semaine Calendrier",
  description:
    "Trouvez gratuitement le numéro de semaine calendrier ISO 8601 pour n'importe quelle date et consultez les dates de début et de fin de semaine.",
  isFree: true,
  seoConfig: {
    metaTitle: "Numéro de Semaine Calendrier ISO – Calculateur",
    metaDescription:
      "Consultez gratuitement le numéro de semaine calendrier ISO 8601 en ligne, les lundis et dimanches de chaque semaine et le quantième annuel.",
    keywords: [
      "numéro de semaine calendrier",
    ],
    h1Title: "Numéro de Semaine Calendrier – Calculateur de Semaine ISO en Ligne",
    faqs: frNumeroDeSemaineCalendrierFaqs,
  },
  load: () => import("@/components/localized-tools/fr/numéro-de-semaine-calendrier"),
};