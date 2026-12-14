import { itCalendario2027Faqs } from "@/components/localized-tools/it/calendario-2027/faq";

export const itCalendario2027 = {
  slug: "calendario-2027",
  translationKey: "tools.itCalendario2027",
  title: "Calendario 2027 e Storico Annuale",
  description: "Consulta il calendario 2027 completo, confronta calendario 2028 e calendario 2024 e visualizza qualsiasi anno storico con giorni, settimane e festività.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario 2027 Online: Anno, Festività e Storico",
    metaDescription: "Scopri il calendario 2027 completo, calendario 2028, calendario 2024, calendario 365 e anni storici dal 1968 al 1984 in modo rapido e gratuito.",
    keywords: ["calendario 2027", "calendario 2028", "calendario 2024", "calendario2024", "2025 calendario", "calendario 365", "calendario365", "calendario italiano", "calendario mondiale", "mondiale calendario", "calendario 1968", "calendario 1970", "calendario 1972", "calendario 1973", "calendario 1974", "calendario 1975", "calendario 1977", "calendario 1978", "calendario 1979", "calendario 1980", "calendario 1981", "calendario 1982", "calendario 1983", "calendario 1984"],
    h1Title: "Calendario 2027 – Calendario Annuale, Storico e Mondiale",
    faqs: itCalendario2027Faqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-2027"),
};
