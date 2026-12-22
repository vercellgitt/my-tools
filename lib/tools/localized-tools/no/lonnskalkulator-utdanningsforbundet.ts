import { noLonnskalkulatorUtdanningsforbundetFaqs } from "@/components/localized-tools/no/lonnskalkulator-utdanningsforbundet/faq";

export const noLonnskalkulatorUtdanningsforbundet = {
  slug: "lonnskalkulator-utdanningsforbundet",
  translationKey: "lonnskalkulator-utdanningsforbundet",
  title: "Lønnskalkulator Utdanningsforbundet – Lærerlønn",
  description: "Finn estimert garantilønn, ny årslønn, månedslønn og årlig lønnsøkning innen KS, Oslo, PBL og Norlandia.",
  isFree: true,
  seoConfig: {
    metaTitle: "Lønnskalkulator Utdanningsforbundet – Beregn lærerlønn",
    metaDescription: "Beregn ny årslønn, månedslønn, timelønn og garantilønn for lærere og barnehagelærere med lønnskalkulator Utdanningsforbundet.",
    keywords: [
      "lønnskalkulator utdanningsforbundet",
      "lærerlønn",
      "garantilønn lærer",
      "ansiennitet lærer"
],
    h1Title: "Lønnskalkulator Utdanningsforbundet – Beregn lønn for lærere",
    faqs: noLonnskalkulatorUtdanningsforbundetFaqs,
  },
  load: () => import("@/components/localized-tools/no/lonnskalkulator-utdanningsforbundet"),
};
