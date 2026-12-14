import { nlTijdBerekenenMetAfstandEnSnelheidFaqs } from "@/components/localized-tools/nl/tijd-berekenen-met-afstand-en-snelheid/faq";

export const nlTijdBerekenenMetAfstandEnSnelheidTool = {
  slug: "tijd-berekenen-met-afstand-en-snelheid",
  translationKey: "date-and-time-calculator",
  title: "Afstand snelheid tijd calculator",
  description: "Gebruik de afstand snelheid tijd calculator voor afstand en tijd berekenen, snelheid afstand tijd berekenen en tijd berekenen km per uur.",
  isFree: true,
  seoConfig: {
    metaTitle: "Afstand snelheid tijd calculator – Tijd berekenen afstand",
    metaDescription: "Gebruik de afstand snelheid tijd calculator voor afstand en tijd berekenen, snelheid afstand tijd berekenen en tijd berekenen km per uur.",
    keywords: [
      "afstand en tijd berekenen",
      "afstand tijd berekenen",
      "snelheid afstand tijd berekenen",
      "tijd berekenen afstand",
      "tijd berekenen km per uur",
      "tijd berekenen met afstand en snelheid"
],
    h1Title: "Afstand snelheid tijd calculator – Afstand, snelheid en tijd berekenen",
    faqs: nlTijdBerekenenMetAfstandEnSnelheidFaqs,
  },
  load: () => import("@/components/localized-tools/nl/tijd-berekenen-met-afstand-en-snelheid"),
};
