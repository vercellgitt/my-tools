import { plUmowaOPraceKalkulatorFaqs } from "@/components/localized-tools/pl/umowa-o-prace-kalkulator/faq";

export const plUmowaOPraceKalkulator = {
  slug: "umowa-o-prace-kalkulator",
  translationKey: "umowa-o-prace-kalkulator",
  title: "Kalkulator Umowy o Pracę",
  description: "Sprawdź swój zarobek na rękę z kalkulatorem umowy o pracę 2026. Uwzględnia PIT-2, PPK, ulgę dla młodych, KUP oraz zestawienie roczne na 12 miesięcy.",
  isFree: true,
  seoConfig: {
    metaTitle: "Umowa o Pracę Kalkulator 2026 – Brutto Netto i Koszt Pracodawcy",
    metaDescription: "Sprawdź swój zarobek na rękę z kalkulatorem umowy o pracę 2026. Uwzględnia PIT-2, PPK, ulgę dla młodych, KUP oraz zestawienie roczne na 12 miesięcy.",
    keywords: [
      "umowa o pracę kalkulator",
      "umowa o prace kalkulator",
      "kalkulator umowa o pracę",
      "brutto netto umowa o prace",
      "kalkulator wynagrodzen umowa o prace"
    ],
    h1Title: "Umowa o Pracę Kalkulator 2026 – Brutto Netto, ZUS, PIT i PPK",
    faqs: plUmowaOPraceKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/pl/umowa-o-prace-kalkulator"),
};
