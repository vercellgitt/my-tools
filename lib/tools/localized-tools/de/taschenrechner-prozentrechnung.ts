import { deTaschenrechnerProzentrechnungFaqs } from "@/components/localized-tools/de/taschenrechner-prozentrechnung/faq";

export const deTaschenrechnerProzentrechnung = {
  slug: "taschenrechner-prozentrechnung",
  translationKey: "taschenrechner-prozentrechnung",
  title: "Taschenrechner mit Prozentrechnung",
  description: "Nutze einen übersichtlichen Taschenrechner für Grundrechenarten und Prozentwerte.",
  isFree: true,
  seoConfig: {
    metaTitle: "Taschenrechner mit Prozentrechnung online berechnen | Kostenloser Rechner",
    metaDescription: "Nutze einen übersichtlichen Taschenrechner für Grundrechenarten und Prozentwerte. Kostenlos, direkt im Browser und ohne Registrierung.",
    keywords: [
      "taschenrechner mit prozentrechnung",
      "prozentrechnen am taschenrechner",
      "prozentrechnen mit taschenrechner",
      "prozentrechnen taschenrechner",
      "prozentrechner taschenrechner",
      "taschenrechner prozentrechnen",
      "taschenrechner prozentrechner"
],
    h1Title: "Taschenrechner mit Prozentrechnung",
    faqs: deTaschenrechnerProzentrechnungFaqs,
  },
  load: () => import("@/components/localized-tools/de/taschenrechner-prozentrechnung"),
};
