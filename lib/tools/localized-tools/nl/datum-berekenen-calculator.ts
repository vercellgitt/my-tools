import { nlDatumBerekenenCalculatorFaqs } from "@/components/localized-tools/nl/datum-berekenen-calculator/faq";

export const nlDatumBerekenenCalculatorTool = {
  slug: "datum-berekenen-calculator",
  translationKey: "date-and-time-calculator",
  title: "Datum calculator",
  description: "Gebruik de datum calculator om snel een nieuwe datum te berekenen door dagen, weken, maanden of jaren op te tellen of af te trekken. Gratis en direct online.",
  isFree: true,
  seoConfig: {
    metaTitle: "Datum calculator – Datum berekenen met dagen & weken",
    metaDescription: "Gebruik de datum calculator om snel een nieuwe datum te berekenen door dagen, weken, maanden of jaren op te tellen of af te trekken. Gratis en direct online.",
    keywords: [
      "datum berekenen",
      "datum calculator"
],
    h1Title: "Datum calculator – Datum berekenen met dagen, weken en maanden",
    faqs: nlDatumBerekenenCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/nl/datum-berekenen-calculator"),
};
