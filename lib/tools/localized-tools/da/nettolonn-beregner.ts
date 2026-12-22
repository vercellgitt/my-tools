import { nettolonnBeregnerFaqs } from "@/components/localized-tools/da/nettolonn-beregner/faq";

export const nettolonnBeregner = {
  slug: "nettolonn-beregner",
  translationKey: "nettolonn-beregner",
  title: "Nettoløn beregner",
  description: "Nettoløn beregner til beregn løn efter skat, AM-bidrag, A-skat og pension. Hurtig, gratis og automatisk beregning på dansk.",
  isFree: true,
  seoConfig: {
    metaTitle: "Nettoløn beregner – Beregn løn efter skat online",
    metaDescription: "Nettoløn beregner til beregn løn efter skat, AM-bidrag, A-skat og pension. Hurtig, gratis og automatisk beregning på dansk.",
    keywords: ["nettoløn beregner", "beregn løn efter skat", "beregn din løn efter skat", "beregn løn skat", "beregn min løn efter skat", "beregn månedsløn efter skat", "beregn nettoløn", "beregn skat af løn", "beregn skat løn", "beregn udbetaling af løn", "beregn udbetaling løn", "beregne løn efter skat", "beregne nettoløn", "beregning af løn efter skat", "beregning af nettoløn", "løn beregner efter skat", "løn beregner skat", "løn efter skat beregn", "skat beregn løn", "skat løn beregner", "skat beregning af løn"],
    h1Title: "Nettoløn beregner – Beregn løn efter skat",
    faqs: nettolonnBeregnerFaqs,
  },
  load: () => import("@/components/localized-tools/da/nettolonn-beregner"),
};
