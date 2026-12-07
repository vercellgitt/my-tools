import { deGradProzentUmrechnerFaqs } from "@/components/localized-tools/de/grad-prozent-umrechner/faq";

export const deGradProzentUmrechner = {
  slug: "grad-prozent-umrechner",
  translationKey: "grad-prozent-umrechner",
  title: "Grad-Prozent-Umrechner",
  description: "Wandle Winkelgrade in Steigungsprozent um und rechne Prozentsteigungen zurück.",
  isFree: true,
  seoConfig: {
    metaTitle: "Grad-Prozent-Umrechner online berechnen | Kostenloser Rechner",
    metaDescription: "Wandle Winkelgrade in Steigungsprozent um und rechne Prozentsteigungen zurück. Kostenlos, direkt im Browser und ohne Registrierung.",
    keywords: [
      "grad in prozent",
      "prozent in grad"
],
    h1Title: "Grad-Prozent-Umrechner",
    faqs: deGradProzentUmrechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/grad-prozent-umrechner"),
};
