import { plKalkulatorB2bFaqs } from "@/components/localized-tools/pl/kalkulator-b2b/faq";

export const plKalkulatorB2b = {
  slug: "kalkulator-b2b",
  translationKey: "kalkulator-b2b",
  title: "Kalkulator B2B",
  description: "Profesjonalny kalkulator wynagrodzeń B2B na 2026 rok. Porównaj podatek liniowy, ryczałt, skalę podatkową, pełny i preferencyjny ZUS z umową o pracę.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator B2B 2026 – Ryczałt, Liniowy, Skala i Składka Zdrowotna",
    metaDescription: "Profesjonalny kalkulator wynagrodzeń B2B na 2026 rok. Porównaj podatek liniowy, ryczałt, skalę podatkową, pełny i preferencyjny ZUS z umową o pracę.",
    keywords: [
      "kalkulator b2b",
      "kalkulator wynagrodzeń b2b"
    ],
    h1Title: "Kalkulator B2B 2026 – Porównaj Skala, Liniowy, Ryczałt i ZUS",
    faqs: plKalkulatorB2bFaqs,
  },
  load: () => import("@/components/localized-tools/pl/kalkulator-b2b"),
};
