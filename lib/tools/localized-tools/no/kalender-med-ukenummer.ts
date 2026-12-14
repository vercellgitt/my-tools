import { kalenderMedUkenummerFaqs } from "@/components/localized-tools/no/kalender-med-ukenummer/faq";

export const noKalenderMedUkenummer = {
  slug: "kalender-med-ukenummer",
  translationKey: "calendar-with-week-numbers",
  title: "Kalender med Ukenummer",
  description:
    "Se månedlig og årlig kalender med ukenummer fra mandag til søndag etter norsk standard med uthevet dato og automatisk oppdatering.",
  isFree: true,
  seoConfig: {
    metaTitle: "Kalender med Ukenummer – Måned og år med norsk ukenr",
    metaDescription:
      "Komplett kalender med ukenummer, kalender med ukenr og ukenumre fra mandag til søndag. Bytt mellom måned og år med automatisk visning.",
    keywords: [
      "kalender med ukenummer",
      "kalender med ukenr",
      "kalender med ukenumre",
      "kalender ukenr",
      "kalender ukenummer",
      "ukenr kalender",
      "ukenummer kalender",
    ],
    h1Title: "Kalender med Ukenummer – Måned og år med norsk ukenr (Man–Søn)",
    faqs: kalenderMedUkenummerFaqs,
  },
  load: () => import("@/components/localized-tools/no/kalender-med-ukenummer"),
};
