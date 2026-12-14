import { plDokladnaGodzinaZSekundamiFaqs } from "@/components/localized-tools/pl/dokladna-godzina-z-sekundami/faq";

export const plDokladnaGodzinaZSekundami = {
  slug: "dokladna-godzina-z-sekundami",
  translationKey: "dokladna-godzina-z-sekundami",
  title: "Dokładna godzina z sekundami",
  description: "Aktualna, dokładna godzina z sekundami dla Polski (Warszawa, Kraków, Wrocław, Gdańsk) wraz z precyzyjnym licznikiem czasu online, stoperem i minutnikiem.",
  isFree: true,
  seoConfig: {
    metaTitle: "Dokładna godzina z sekundami – Zegar i licznik online",
    metaDescription: "Sprawdź aktualny czas atomowy i dokładną godzinę z sekundami w Polsce. Wbudowany licznik czasu online, stoper z okrążeniami oraz tryb pełnoekranowy LED.",
    keywords: [
      "dokładna godzina z sekundami",
      "licznik czasu online"
    ],
    h1Title: "Dokładna godzina z sekundami – zegar i licznik czasu online",
    faqs: plDokladnaGodzinaZSekundamiFaqs,
  },
  load: () => import("@/components/localized-tools/pl/dokladna-godzina-z-sekundami"),
};
