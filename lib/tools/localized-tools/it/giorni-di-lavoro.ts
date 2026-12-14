import { itGiorniDiLavoroFaqs } from "@/components/localized-tools/it/giorni-di-lavoro/faq";

export const itGiorniDiLavoro = {
  slug: "giorni-di-lavoro",
  translationKey: "tools.itGiorniDiLavoro",
  title: "Calcolatore Giorni Lavorativi e Festività",
  description: "Calcola giorni lavorativi, giorni di lavoro, giorni lavorativi in un anno ed evidenzia ogni giorno festivo escludendo weekend e ricorrenze.",
  isFree: true,
  seoConfig: {
    metaTitle: "Giorni Lavorativi: Calcolo Giorni di Lavoro e Festività",
    metaDescription: "Calcola giorni lavorativi, giorni di lavoro, giorni lavorativi in un anno e consulta ogni giorno festivo per pianificazione aziendale.",
    keywords: ["giorni lavorativi", "giorni di lavoro", "giorni lavorativi in un anno", "giorno festivo"],
    h1Title: "Giorni Lavorativi – Calcolo Giorni di Lavoro e Festività",
    faqs: itGiorniDiLavoroFaqs,
  },
  load: () => import("@/components/localized-tools/it/giorni-di-lavoro"),
};
