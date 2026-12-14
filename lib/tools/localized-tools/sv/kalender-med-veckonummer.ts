import { svCalculatorFaqs } from "@/components/localized-tools/sv/kalender-med-veckonummer/faq";

export const svKalenderVeckonummer = {
  slug: "kalender-med-veckonummer",
  translationKey: "calendar-with-week-numbers",
  title: "Kalender med Veckonummer",
  description: "Utforska en tydlig kalender med veckonummer, kalender veckonummer och veckonummer kalender från måndag till söndag med markering av dagens datum och månadskontroller.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalender med veckonummer – Månadsvy måndag till söndag",
    metaDescription: "Interaktiv kalender med veckonummer och kalender veckonummer måndag–söndag. Bläddra mellan månader, markera idag och se varje vecko nummer direkt utan knapp.",
    keywords: [
      "kalender med veckonummer",
      "kalender med vecko nummer",
      "kalender veckonummer",
      "veckonummer kalender"
    ],
    h1Title: "Kalender med veckonummer – Månadskalender med vecko nummer",
    faqs: svCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/sv/kalender-med-veckonummer"),
};
