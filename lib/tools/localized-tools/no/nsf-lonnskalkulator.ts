import { noNsfLonnskalkulatorFaqs } from "@/components/localized-tools/no/nsf-lonnskalkulator/faq";

export const noNsfLonnskalkulator = {
  slug: "nsf-lonnskalkulator",
  translationKey: "nsf-lonnskalkulator",
  title: "NSF lønnskalkulator – Sykepleierlønn med tillegg",
  description: "Totaloversikt over sykepleierlønn i KS og Spekter inkludert kveld-, natt-, helge- og overtidstillegg.",
  isFree: true,
  seoConfig: {
    metaTitle: "NSF lønnskalkulator – Beregn sykepleierlønn og tillegg",
    metaDescription: "Beregn grunnlønn, månedslønn, kvelds- og nattillegg, helgetillegg og overtid for sykepleiere med vår NSF lønnskalkulator.",
    keywords: [
      "nsf lønnskalkulator",
      "sykepleierlønn",
      "kveldstillegg",
      "nattillegg",
      "helgetillegg"
],
    h1Title: "NSF lønnskalkulator – Beregn sykepleierlønn, vakt- og helgetillegg",
    faqs: noNsfLonnskalkulatorFaqs,
  },
  load: () => import("@/components/localized-tools/no/nsf-lonnskalkulator"),
};
