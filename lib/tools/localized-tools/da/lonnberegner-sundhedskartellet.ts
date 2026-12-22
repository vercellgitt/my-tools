import { sundhedskartelletLonnberegnerFaqs } from "@/components/localized-tools/da/lonnberegner-sundhedskartellet/faq";

export const sundhedskartelletLonnberegner = {
  slug: "lonnberegner-sundhedskartellet",
  translationKey: "lonnberegner-sundhedskartellet",
  title: "Lønberegner sundhedskartellet",
  description: "Lønberegner sundhedskartellet til sundhedskartellet lønberegner. Beregn grundløn, tillæg, pension og løn efter skat.",
  isFree: true,
  seoConfig: {
    metaTitle: "Lønberegner sundhedskartellet – Løn efter skat og tillæg",
    metaDescription: "Lønberegner sundhedskartellet til sundhedskartellet lønberegner. Beregn grundløn, tillæg, pension og løn efter skat.",
    keywords: ["lønberegner sundhedskartellet", "sundhedskartellet lønberegner"],
    h1Title: "Lønberegner sundhedskartellet – Løn efter skat og tillæg",
    faqs: sundhedskartelletLonnberegnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/lonnberegner-sundhedskartellet"),
};
