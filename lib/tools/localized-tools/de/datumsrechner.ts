import { deDatumsrechnerFaqs } from "@/components/localized-tools/de/datumsrechner/faq";

export const deDatumsrechner = {
  slug: "datumsrechner",
  translationKey: "datumsrechner",
  title: "Datumsrechner",
  description:
    "Mit dem Datumsrechner kannst du schnell ein Datum berechnen, Tage, Wochen und Monate addieren oder subtrahieren und Tage zwischen zwei Daten ermitteln.",
  isFree: true,
  seoConfig: {
    metaTitle: "Datumsrechner – Datum berechnen & Tage prüfen",
    metaDescription:
      "Kostenloser Datumsrechner zum Datum berechnen, Tage, Wochen und Monate addieren oder subtrahieren sowie Tage zwischen zwei Daten schnell ermitteln.",
    keywords: [
      "datumsrechner",
      "datum rechner",
      "datum berechnen",
      "datumsrechner monate",
      "datumsrechner tage",
      "datumsrechner wochen",
      "tage berechnen datum",
    ],
    h1Title: "Datumsrechner – Datum berechnen, Tage, Wochen und Monate prüfen",
    faqs: deDatumsrechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/datumsrechner"),
};