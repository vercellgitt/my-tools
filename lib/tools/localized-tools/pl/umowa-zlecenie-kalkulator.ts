import { plUmowaZlecenieKalkulatorFaqs } from "@/components/localized-tools/pl/umowa-zlecenie-kalkulator/faq";

export const plUmowaZlecenieKalkulator = {
  slug: "umowa-zlecenie-kalkulator",
  translationKey: "umowa-zlecenie-kalkulator",
  title: "Kalkulator Umowy Zlecenia",
  description: "Oblicz wynagrodzenie z umowy zlecenia 2026. Sprawdź stawkę godzinową netto, składki ZUS, chorobowe, PIT-2 oraz zwolnienie dla studentów do 26 lat.",
  isFree: true,
  seoConfig: {
    metaTitle: "Umowa Zlecenie Kalkulator 2026 – Brutto Netto, Student 26 Lat",
    metaDescription: "Oblicz wynagrodzenie z umowy zlecenia 2026. Sprawdź stawkę godzinową netto, składki ZUS, chorobowe, PIT-2 oraz zwolnienie dla studentów do 26 lat.",
    keywords: [
      "umowa zlecenie kalkulator",
      "umowa zlecenie brutto netto",
      "kalkulator umów zlecenia",
      "kalkulator wynagrodzen umowa zlecenia",
      "kalkulator wynagrodzen zlecenie",
      "umowa zlecenie ile na godzinę netto"
    ],
    h1Title: "Umowa Zlecenie Kalkulator 2026 – Brutto Netto i Stawka Godzinowa",
    faqs: plUmowaZlecenieKalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/pl/umowa-zlecenie-kalkulator"),
};
