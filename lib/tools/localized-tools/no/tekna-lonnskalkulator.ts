import { noTeknaLonnskalkulatorFaqs } from "@/components/localized-tools/no/tekna-lonnskalkulator/faq";

export const noTeknaLonnskalkulator = {
  slug: "tekna-lonnskalkulator",
  translationKey: "tekna-lonnskalkulator",
  title: "Tekna lønnskalkulator – Lønn for sivilingeniører",
  description: "Beregn lønnsforskjell, medianlønn og lønnsutvikling basert på eksamensår, utdanning og erfaring.",
  isFree: true,
  seoConfig: {
    metaTitle: "Tekna lønnskalkulator – Sammenlign ingeniørlønn i Norge",
    metaDescription: "Bruk Tekna lønnskalkulator for å sammenligne din årslønn og bonus mot gjennomsnittslønn, medianlønn og lønnsutvikling etter erfaring.",
    keywords: [
      "tekna lønnskalkulator",
      "sivilingeniør lønn",
      "lønnsutvikling tekna",
      "medianlønn tekna"
],
    h1Title: "Tekna lønnskalkulator – Sammenlign lønn for sivilingeniører",
    faqs: noTeknaLonnskalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/tekna-lonnskalkulator"),
};
