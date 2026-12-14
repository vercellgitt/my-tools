import { plKalkulatorDatyFaqs } from "@/components/localized-tools/pl/kalkulator-daty/faq";

export const plKalkulatorDaty = {
  slug: "kalkulator-daty",
  translationKey: "kalkulator-daty",
  title: "Kalkulator daty",
  description: "Profesjonalny kalkulator daty online pozwalający na szybkie obliczanie dat od do, liczenie dni roboczych z uwzględnieniem świąt w Polsce oraz odliczanie dni do ważnych wydarzeń.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator daty – Licznik dni od daty i odliczanie",
    metaDescription: "Darmowy kalkulator daty online. Oblicz ile dni od daty minęło lub zostało, sprawdź dni robocze oraz święta w Polsce. Szybkie obliczanie dat od do!",
    keywords: [
      "kalkulator daty",
      "kalkulator dat od do",
      "licznik dni od daty",
      "obliczanie dat",
      "oblicz ile dni od daty",
      "oblicz dni od daty",
      "obliczanie daty",
      "obliczanie daty od do",
      "obliczenie dni od daty",
      "odliczanie dni do daty",
      "wyliczenie daty",
      "kalkulator daty wstecz",
      "kalkulatory dat",
      "liczenie dni od daty",
      "licznik daty"
    ],
    h1Title: "Kalkulator daty online – licznik dni od daty i odliczanie",
    faqs: plKalkulatorDatyFaqs,
  },
  load: () => import("@/components/localized-tools/pl/kalkulator-daty"),
};
