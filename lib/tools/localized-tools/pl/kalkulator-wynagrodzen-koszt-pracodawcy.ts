import { plKalkulatorKosztPracodawcyFaqs } from "@/components/localized-tools/pl/kalkulator-wynagrodzen-koszt-pracodawcy/faq";

export const plKalkulatorKosztPracodawcy = {
  slug: "kalkulator-wynagrodzen-koszt-pracodawcy",
  translationKey: "kalkulator-wynagrodzen-koszt-pracodawcy",
  title: "Kalkulator Kosztów Pracodawcy",
  description: "Oblicz całkowity koszt zatrudnienia pracownika w 2026 roku. Kalkulator uwzględnia składki ZUS pracodawcy, Fundusz Pracy, FGŚP, PPK i stopę wypadkową.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalkulator Kosztów Pracodawcy 2026 – Składki ZUS, PPK i Budżet",
    metaDescription: "Oblicz całkowity koszt zatrudnienia pracownika w 2026 roku. Kalkulator uwzględnia składki ZUS pracodawcy, Fundusz Pracy, FGŚP, PPK i stopę wypadkową.",
    keywords: [
      "kalkulator wynagrodzen koszt pracodawcy"
    ],
    h1Title: "Kalkulator Wynagrodzeń Koszt Pracodawcy 2026 – Całkowity Koszt",
    faqs: plKalkulatorKosztPracodawcyFaqs,
  },
  load: () => import("@/components/localized-tools/pl/kalkulator-wynagrodzen-koszt-pracodawcy"),
};
