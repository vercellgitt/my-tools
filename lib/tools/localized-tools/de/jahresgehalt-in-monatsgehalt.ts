import { deJahresgehaltInMonatsgehaltFaqs } from "@/components/localized-tools/de/jahresgehalt-in-monatsgehalt/faq";

export const deJahresgehaltInMonatsgehalt = {
  slug: "jahresgehalt-in-monatsgehalt",
  translationKey: "jahresgehalt-in-monatsgehalt",
  title: "Jahresgehalt in Monatsgehalt Rechner",
  description: "Rechne Jahresgehalt in Monatsgehalt sofort um. Vergleiche 12, 13 und 14 Gehälter inklusive Sonderzahlungen, Wochen-, Tages- und Stundenlohn.",
  isFree: true,
  seoConfig: {
    metaTitle: "Jahresgehalt in Monatsgehalt – 12, 13 & 14 Gehälter",
    metaDescription: "Rechne Jahresgehalt in Monatsgehalt sofort um. Vergleiche 12, 13 und 14 Gehälter inklusive Sonderzahlungen, Wochen-, Tages- und Stundenlohn.",
    keywords: [
      "jahresgehalt in monatsgehalt",
      "berechnung monatslohn in stundenlohn"
    ],
    h1Title: "Jahresgehalt in Monatsgehalt – Live Umrechner für dein Gehalt",
    faqs: deJahresgehaltInMonatsgehaltFaqs,
  },
  load: () => import("@/components/localized-tools/de/jahresgehalt-in-monatsgehalt"),
};
