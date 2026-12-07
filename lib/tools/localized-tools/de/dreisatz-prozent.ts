import { deDreisatzProzentFaqs } from "@/components/localized-tools/de/dreisatz-prozent/faq";

export const deDreisatzProzent = {
  slug: "dreisatz-prozent",
  translationKey: "dreisatz-prozent",
  title: "Dreisatz Prozentrechner",
  description: "Löse Prozentaufgaben Schritt für Schritt mit dem Dreisatz.",
  isFree: true,
  seoConfig: {
    metaTitle: "Dreisatz Prozentrechner online berechnen | Kostenloser Rechner",
    metaDescription: "Löse Prozentaufgaben Schritt für Schritt mit dem Dreisatz. Kostenlos, direkt im Browser und ohne Registrierung.",
    keywords: [
      "prozentrechnen dreisatz",
      "dreisatz prozent",
      "dreisatz prozentrechnung",
      "dreisatz prozentrechner",
      "dreisatz mit prozent",
      "prozent dreisatz",
      "prozentrechner dreisatz",
      "prozentrechnung mit dreisatz"
],
    h1Title: "Dreisatz Prozentrechner",
    faqs: deDreisatzProzentFaqs,
  },
  load: () => import("@/components/localized-tools/de/dreisatz-prozent"),
};
