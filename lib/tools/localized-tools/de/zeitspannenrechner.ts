import { deZeitspannenrechnerFaqs } from "@/components/localized-tools/de/zeitspannenrechner/faq";

export const deZeitspannenrechner = {
  slug: "zeitspannenrechner",
  translationKey: "zeitspannenrechner",
  title: "Zeitspannenrechner",
  description:
    "Mit dem Zeitspannenrechner berechnest du die genaue Dauer zwischen Start- und Endzeitpunkt in Tagen, Stunden und Minuten automatisch im Browser.",
  isFree: true,
  seoConfig: {
    metaTitle: "Zeitspannenrechner – Dauer zwischen Zeiten berechnen",
    metaDescription:
      "Kostenloser Zeitspannenrechner für die exakte Dauer zwischen Datum und Uhrzeit. Automatische Anzeige in Tagen, Stunden, Minuten und Gesamtstunden.",
    keywords: [
      "zeitspannen rechner",
      "zeitspannenrechner",
    ],
    h1Title: "Zeitspannenrechner – Dauer zwischen Datum und Uhrzeit berechnen",
    faqs: deZeitspannenrechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/zeitspannenrechner"),
};