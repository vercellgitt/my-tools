import { plKalkulatorChorobowegoFaqs } from "@/components/localized-tools/pl/kalkulator-wynagrodzenia-chorobowego/faq";

export const plKalkulatorChorobowego = {
  slug: "kalkulator-wynagrodzenia-chorobowego",
  translationKey: "kalkulator-wynagrodzenia-chorobowego",
  title: "Kalkulator Wynagrodzenia Chorobowego",
  description: "Oblicz wynagrodzenie chorobowe i zasiłek chorobowy L4 w 2026 roku. Sprawdź stawkę dzienną netto przy 80% i 100% podstawy wymiaru składek ZUS.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Wynagrodzenia Chorobowego 2026 – Ile za L4 Netto",
    metaDescription: "Oblicz wynagrodzenie chorobowe i zasiłek chorobowy L4 w 2026 roku. Sprawdź stawkę dzienną netto przy 80% i 100% podstawy wymiaru składek ZUS.",
    keywords: [
      "kalkulator wynagrodzenia chorobowego"
    ],
    h1Title: "Kalkulator Wynagrodzenia Chorobowego 2026 – Zasiłek L4 (80% i 100%)",
    faqs: plKalkulatorChorobowegoFaqs,
  },
  load: () => import("@/components/localized-tools/pl/kalkulator-wynagrodzenia-chorobowego"),
};
