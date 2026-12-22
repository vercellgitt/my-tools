import { timelonnBeregnerFaqs } from "@/components/localized-tools/da/timelonn-beregner/faq";

export const timelonnBeregner = {
  slug: "timelonn-beregner",
  translationKey: "timelonn-beregner",
  title: "Timeløn beregner",
  description: "Timeløn beregner til beregn timeløn, overarbejdstillæg, månedsløn og nettoløn. Hurtig beregning af timeløn på dansk.",
  isFree: true,
  seoConfig: {
    metaTitle: "Timeløn beregner – Beregn timeløn og overarbejde",
    metaDescription: "Timeløn beregner til beregn timeløn, overarbejdstillæg, månedsløn og nettoløn. Hurtig beregning af timeløn på dansk.",
    keywords: ["timeløn beregner", "beregn timeløn", "beregning af timeløn", "timeløn beregning"],
    h1Title: "Timeløn beregner – Beregn timeløn og overarbejde",
    faqs: timelonnBeregnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/timelonn-beregner"),
};
