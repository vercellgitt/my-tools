import { nlTijdTussenTweeDataBerekenenFaqs } from "@/components/localized-tools/nl/tijd-tussen-twee-data-berekenen/faq";

export const nlTijdTussenTweeDataBerekenenTool = {
  slug: "tijd-tussen-twee-data-berekenen",
  translationKey: "date-and-time-calculator",
  title: "Tijd calculator",
  description: "Gebruik de tijd calculator om tijd te berekenen, uren en minuten op te tellen of af te trekken en tijd tussen twee data of tijdstippen te meten.",
  isFree: true,
  seoConfig: {
    metaTitle: "Tijd calculator – Tijd berekenen en tijd tussen twee data",
    metaDescription: "Gebruik de tijd calculator om tijd te berekenen, uren en minuten op te tellen of af te trekken en tijd tussen twee data of tijdstippen te meten.",
    keywords: [
      "tijd berekenen",
      "tijd tussen twee data",
      "tijd calculator",
      "rekenmachine tijd",
      "tijd rekenmachine"
],
    h1Title: "Tijd calculator – Tijd berekenen & tijd tussen twee data",
    faqs: nlTijdTussenTweeDataBerekenenFaqs,
  },
  load: () => import("@/components/localized-tools/nl/tijd-tussen-twee-data-berekenen"),
};
