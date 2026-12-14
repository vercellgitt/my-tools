import { itFusiOrariDelMondoFaqs } from "@/components/localized-tools/it/fusi-orari-del-mondo/faq";

export const itFusiOrariDelMondo = {
  slug: "fusi-orari-del-mondo",
  translationKey: "tools.itFusiOrariDelMondo",
  title: "Fusi Orari del Mondo e Conversione Ora",
  description: "Confronta fuso orario e fusi orari del mondo tra Italia, fuso orario santo domingo, fuso orario zanzibar e principali capitali internazionali.",
  isFree: true,
  seoConfig: {
    metaTitle: "Fusi Orari del Mondo: Fuso Orario e Ora Internazionale",
    metaDescription: "Verifica fuso orario, fusi orari, fusi orari del mondo, fusi orari mondo, mondo fusi orari, fuso orario santo domingo e fuso orario zanzibar.",
    keywords: ["fuso orario", "fusi orari", "fusi orari del mondo", "fusi orari mondo", "mondo fusi orari", "fuso orario santo domingo", "fuso orario zanzibar"],
    h1Title: "Fusi Orari del Mondo – Fuso Orario Globale e Città",
    faqs: itFusiOrariDelMondoFaqs,
  },
  load: () => import("@/components/localized-tools/it/fusi-orari-del-mondo"),
};
