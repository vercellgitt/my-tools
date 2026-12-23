import { deFirmenwagenGehaltsrechnerFaqs } from "@/components/localized-tools/de/firmenwagen-gehaltsrechner/faq";

export const deFirmenwagenGehaltsrechner = {
  slug: "firmenwagen-gehaltsrechner",
  translationKey: "firmenwagen-gehaltsrechner",
  title: "Firmenwagen Gehaltsrechner",
  description: "Berechne mit dem Firmenwagen Gehaltsrechner den geldwerten Vorteil, 1%-Regelung, 0,25% E-Auto-Bonus und dein exaktes Nettogehalt mit Dienstwagen.",
  isFree: true,
  seoConfig: {
    metaTitle: "Firmenwagen Gehaltsrechner – 1%-Regelung & E-Auto 2026",
    metaDescription: "Berechne mit dem Firmenwagen Gehaltsrechner den geldwerten Vorteil, 1%-Regelung, 0,25% E-Auto-Bonus und dein exaktes Nettogehalt mit Dienstwagen.",
    keywords: [
      "firmenwagen gehaltsrechner"
    ],
    h1Title: "Firmenwagen Gehaltsrechner – Geldwerter Vorteil & Netto",
    faqs: deFirmenwagenGehaltsrechnerFaqs,
  },
  load: () => import("@/components/localized-tools/de/firmenwagen-gehaltsrechner"),
};
