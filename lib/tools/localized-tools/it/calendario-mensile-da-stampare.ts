import { itCalendarioMensileDaStampareFaqs } from "@/components/localized-tools/it/calendario-mensile-da-stampare/faq";

export const itCalendarioMensileDaStampare = {
  slug: "calendario-mensile-da-stampare",
  translationKey: "tools.itCalendarioMensileDaStampare",
  title: "Calendario Stampabile e Foglio Mensile",
  description: "Prepara il tuo calendario da stampare o calendario mensile da stampare con layout pulito, esportazione CSV compatibile con Excel e stampa diretta.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario da Stampare: Mensile, PDF e Foglio Excel",
    metaDescription: "Crea calendario da stampare, calendari da stampare, calendario stampabile, calendario mensile da stampare, calendari a fogli mensili, calendario pdf e calendario in excel.",
    keywords: ["calendario da stampare", "calendari da stampare", "calendario stampabile", "calendario mensile da stampare", "calendari a fogli mensili", "calendario pdf", "calendario in excel"],
    h1Title: "Calendario da Stampare – Calendario Mensile, PDF ed Excel",
    faqs: itCalendarioMensileDaStampareFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-mensile-da-stampare"),
};
