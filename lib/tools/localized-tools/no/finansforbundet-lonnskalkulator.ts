import { noFinansforbundetLonnskalkulatorFaqs } from "@/components/localized-tools/no/finansforbundet-lonnskalkulator/faq";

export const noFinansforbundetLonnskalkulator = {
  slug: "finansforbundet-lonnskalkulator",
  translationKey: "finansforbundet-lonnskalkulator",
  title: "Finansforbundet lønnskalkulator – Sammenlign lønn i finans",
  description: "Sammenlign årslønn, bonus og provisjon mot typiske nivåer i norsk finanssektor.",
  isFree: true,
  seoConfig: {
    metaTitle: "Finansforbundet lønnskalkulator – Sammenlign finanslønn",
    metaDescription: "Sammenlign din lønn med gjennomsnittslønn og medianlønn i finanssektoren med vår Finansforbundet lønnskalkulator. Få anbefalt forhandlingsnivå.",
    keywords: [
      "finansforbundet lønnskalkulator",
      "lønn finans",
      "medianlønn finans",
      "forhandlingsnivå"
],
    h1Title: "Finansforbundet lønnskalkulator – Sammenlign din lønn i finans",
    faqs: noFinansforbundetLonnskalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/finansforbundet-lonnskalkulator"),
};
