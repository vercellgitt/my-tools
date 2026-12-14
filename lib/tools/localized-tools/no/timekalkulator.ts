import { tidskalkulatorFaqs } from "@/components/localized-tools/no/timekalkulator/faq";

export const noTidskalkulator = {
  slug: "tidskalkulator",
  translationKey: "time-calculator",
  title: "Tidskalkulator",
  description:
    "Beregn differanse mellom klokkeslett eller legg til og trekk fra timer, minutter og sekunder i 24-timersformat med automatisk oppdatering.",
  isFree: true,
  seoConfig: {
    metaTitle: "Tidskalkulator – Timer, minutter og sekunder i 24t",
    metaDescription:
      "Gratis tidskalkulator og timekalkulator for timer, minutter og sekunder i 24-timersformat. Finn tidsdifferanse eller legg til og trekk fra tid.",
    keywords: [
      "timekalkulator",
      "tidskalkulator",
      "time kalkulator",
      "timeteller",
    ],
    h1Title: "Tidskalkulator – Beregn timer, minutter og sekunder i 24-timersformat",
    faqs: tidskalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/timekalkulator"),
};
