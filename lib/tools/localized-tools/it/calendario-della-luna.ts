import { itCalendarioDellaLunaFaqs } from "@/components/localized-tools/it/calendario-della-luna/faq";

export const itCalendarioDellaLuna = {
  slug: "calendario-della-luna",
  translationKey: "tools.itCalendarioDellaLuna",
  title: "Calendario Lunare e Fasi della Luna",
  description: "Segui calendario lunare, calendario della luna e calendario lunare oggi con fasi lunari, calendario lunare capelli, salute e bellezza e calendario biodinamico.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Lunare Oggi: Fasi della Luna e Biodinamico",
    metaDescription: "Consulta calendario lunare, calendario della luna, calendario delle lune, calendario luna, calendario lunare oggi, capelli, salute e bellezza e calendario biodinamico.",
    keywords: ["calendario lunare", "calendario della luna", "calendario delle lune", "calendario luna", "calendario lunare oggi", "calendario lunare capelli", "calendario lunare salute e bellezza", "calendario biodinamico"],
    h1Title: "Calendario Lunare – Fasi della Luna, Capelli e Biodinamico",
    faqs: itCalendarioDellaLunaFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-della-luna"),
};
