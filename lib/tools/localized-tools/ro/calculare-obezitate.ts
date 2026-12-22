import { roCalculareObezitateFaqs } from "@/components/localized-tools/ro/calculare-obezitate/faq";

export const roCalculareObezitate = {
  slug: "calculare-obezitate",
  translationKey: "calculare-obezitate",
  title: "Calculator Obezitate",
  description: "Evaluare automată a obezității (Gradul I, II, III), raport talie-înălțime și screening de risc abdominal.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calculare Obezitate – Gradul I, II, III și Talie-Înălțime",
    metaDescription: "Calculează automat gradul de obezitate, raportul talie-înălțime și riscul abdominal în funcție de sex. Rezultate clare, codificate prin culori.",
    keywords: [
      "calculare obezitate",
    ],
    h1Title: "Calculare Obezitate – Clasificare Gradul I, II, III și Raport Talie-Înălțime",
    faqs: roCalculareObezitateFaqs,
  },
  load: () => import("@/components/localized-tools/ro/calculare-obezitate"),
};
