import { noLonnskalkulatorKsFaqs } from "@/components/localized-tools/no/lonnskalkulator-ks/faq";

export const noLonnskalkulatorKs = {
  slug: "lonnskalkulator-ks",
  translationKey: "lonnskalkulator-ks",
  title: "Lønnskalkulator KS – Beregn garantilønn og ansiennitet",
  description: "Beregn garantilønn, ansiennitetstillegg og ny årslønn etter KS-tariffen i norske kommuner.",
  isFree: true,
  seoConfig: {
    metaTitle: "Lønnskalkulator KS – Garantilønn og ansiennitet i kommune",
    metaDescription: "Med vår lønnskalkulator KS kan du beregne garantilønn, ny årslønn, månedslønn, timelønn og ansiennitetstillegg i kommunal sektor.",
    keywords: [
      "lønnskalkulator ks",
      "garantilønn ks",
      "ansiennitet ks",
      "kommunal lønn"
],
    h1Title: "Lønnskalkulator KS – Beregn garantilønn og lønnsøkning",
    faqs: noLonnskalkulatorKsFaqs,
  },
  load: () => import("@/components/localized-tools/no/lonnskalkulator-ks"),
};
