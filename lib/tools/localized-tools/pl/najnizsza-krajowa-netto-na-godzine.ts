import { plNajnizszaKrajowaNettoFaqs } from "@/components/localized-tools/pl/najnizsza-krajowa-netto-na-godzine/faq";

export const plNajnizszaKrajowaNetto = {
  slug: "najnizsza-krajowa-netto-na-godzine",
  translationKey: "najnizsza-krajowa-netto-na-godzine",
  title: "Kalkulator Wynagrodzenia Godzinowego i Minimalnego",
  description: "Sprawdź ile wynosi najniższa krajowa brutto i netto na godzinę w 2026 roku. Kalkulator płacy minimalnej, średniej krajowej oraz nadgodzin online.",
  isFree: true,
  seoConfig: {
    metaTitle: "Najniższa Krajowa Netto na Godzinę 2026 – Płaca Minimalna",
    metaDescription: "Sprawdź ile wynosi najniższa krajowa brutto i netto na godzinę w 2026 roku. Kalkulator płacy minimalnej, średniej krajowej oraz nadgodzin online.",
    keywords: [
      "najniższa krajowa netto na godzinę",
      "minimalna krajowa na ręke",
      "minimalna na rękę",
      "najniższa brutto",
      "najniższa krajowa brutto na godzinę",
      "najniższa krajowa za godzinę netto",
      "najniższe wynagrodzenia",
      "płaca minimalna netto",
      "średnia krajowa netto"
    ],
    h1Title: "Najniższa Krajowa Netto na Godzinę 2026 – Płaca Minimalna",
    faqs: plNajnizszaKrajowaNettoFaqs,
  },
  load: () => import("@/components/localized-tools/pl/najnizsza-krajowa-netto-na-godzine"),
};
