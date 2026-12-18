import { plUmowaODzieloKalkulatorFaqs } from "@/components/localized-tools/pl/umowa-o-dzielo-kalkulator/faq";

export const plUmowaODzieloKalkulator = {
  slug: "umowa-o-dzielo-kalkulator",
  translationKey: "umowa-o-dzielo-kalkulator",
  title: "Kalkulator Umowy o Dzieło",
  description: "Darmowy kalkulator umowy o dzieło 2026. Oblicz kwotę netto do wypłaty oraz podatek PIT z uwzględnieniem kosztów uzyskania przychodu 20% i 50%.",
  isFree: true,
  seoConfig: {
    metaTitle: "Umowa o Dzieło Kalkulator 2026 – Brutto Netto, KUP 20% i 50%",
    metaDescription: "Darmowy kalkulator umowy o dzieło 2026. Oblicz kwotę netto do wypłaty oraz podatek PIT z uwzględnieniem kosztów uzyskania przychodu 20% i 50%.",
    keywords: [
      "umowa o dzieło kalkulator",
      "umowa o dzielo kalkulator"
    ],
    h1Title: "Umowa o Dzieło Kalkulator 2026 – KUP 20%, 50% i Podatek PIT",
    faqs: plUmowaODzieloKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/pl/umowa-o-dzielo-kalkulator"),
};
