import { plKalkulatorGodzinPracyFaqs } from "@/components/localized-tools/pl/kalkulator-godzin-pracy/faq";

export const plKalkulatorGodzinPracy = {
  slug: "kalkulator-godzin-pracy",
  translationKey: "kalkulator-godzin-pracy",
  title: "Kalkulator godzin pracy",
  description: "Kompleksowy kalkulator czasu pracy zgodny z polskim Kodeksem pracy. Oblicz wymiar czasu pracy w miesiącu, nadgodziny, zmiany nocne oraz pobierz ewidencję w CSV.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator godzin pracy i wymiaru czasu pracy 2026",
    metaDescription: "Dokładny kalkulator godzin pracy i wymiaru czasu pracy zgodny z Kodeksem pracy. Oblicz normę godzin w miesiącu, nadgodziny 50% i 100%, przerwy oraz zarobki.",
    keywords: [
      "kalkulator godzin pracy",
      "kalkulator czasu pracy",
      "przelicznik czasu pracy",
      "przelicznik godzin pracy",
      "kalkulator godzin pracy w miesiącu",
      "godziny pracy kalkulator",
      "kalkulator czasu pracy gofin",
      "kalkulator godzin i minut pracy",
      "kalkulator wymiaru czasu pracy"
    ],
    h1Title: "Kalkulator godzin pracy – wymiar czasu pracy i nadgodziny",
    faqs: plKalkulatorGodzinPracyFaqs,
  },
  load: () => import("@/components/localized-tools/pl/kalkulator-godzin-pracy"),
};
