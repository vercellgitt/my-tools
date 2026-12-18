import { deTeilzeitrechnerFaqs } from "@/components/localized-tools/de/teilzeitrechner/faq";

export const deTeilzeitrechner = {
  slug: "teilzeitrechner",
  translationKey: "teilzeitrechner",
  title: "Teilzeitrechner",
  description: "Berechnen Sie Ihr Teilzeitgehalt mit dem kostenlosen Teilzeitrechner. Vergleichen Sie 20, 25, 30, 32 oder 35 Stunden Brutto und Netto.",
  isFree: true,
  seoConfig: {
    metaTitle: "Teilzeitrechner 2026 – Teilzeitgehalt Brutto & Netto",
    metaDescription: "Berechnen Sie Ihr Teilzeitgehalt mit dem kostenlosen Teilzeitrechner. Vergleichen Sie 20, 25, 30, 32 oder 35 Stunden Brutto und Netto.",
    keywords: [
      "teilzeitrechner",
      "teilzeit rechner",
      "vollzeit zu teilzeit",
      "teilzeitgehalt berechnen",
    ],
    h1Title: "Teilzeitrechner – Gehalt bei Teilzeit Brutto & Netto berechnen",
    faqs: deTeilzeitrechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/teilzeitrechner"),
};
