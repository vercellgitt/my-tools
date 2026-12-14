import { datokalkulatorFaqs } from "@/components/localized-tools/no/datokalkulator/faq";

export const noDatokalkulator = {
  slug: "datokalkulator",
  translationKey: "date-calculator",
  title: "Datokalkulator",
  description:
    "Beregn antall dager mellom to datoer, uker, måneder og år eller legg til og trekk fra dager automatisk med vår gratis datokalkulator.",
  isFree: true,
  seoConfig: {
    metaTitle: "Datokalkulator – Beregn dager og ny dato automatisk",
    metaDescription:
      "Bruk datokalkulator og dato kalkulator for å finne dager, uker, måneder og ny dato automatisk. Rask, gratis og nøyaktig beregning på nett.",
    keywords: [
      "datokalkulator",
      "dato kalkulator",
      "dager mellom datoer",
      "legg til dager",
    ],
    h1Title: "Datokalkulator – Beregn dager, uker, måneder og ny dato automatisk",
    faqs: datokalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/datokalkulator"),
};
