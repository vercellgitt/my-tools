import { plKalkulatorCzasuFaqs } from "@/components/localized-tools/pl/kalkulator-czasu/faq";

export const plKalkulatorCzasu = {
  slug: "kalkulator-czasu",
  translationKey: "kalkulator-czasu",
  title: "Kalkulator czasu",
  description: "Zaawansowany kalkulator czasu oraz kalkulator godzin i minut. Dodawaj wiele przedziałów czasowych naraz i korzystaj z szybkiego przelicznika minut na godziny.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator czasu i godzin – Przelicznik minut online",
    metaDescription: "Szybki kalkulator czasu oraz kalkulator godzin i minut online. Dodawaj i odejmuj czas, przeliczaj minuty na godziny dziesiętne i obliczaj różnicę godzin.",
    keywords: [
      "kalkulator czasu",
      "kalkulator godzin",
      "kalkulator godzin i minut",
      "licznik godziny",
      "obliczanie godzin",
      "kalkulator dni i godzin",
      "kalkulator minut na godziny"
    ],
    h1Title: "Kalkulator czasu i godzin – przelicznik minut na godziny",
    faqs: plKalkulatorCzasuFaqs,
  },
  load: () => import("@/components/localized-tools/pl/kalkulator-czasu"),
};
