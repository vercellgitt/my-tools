import { itCalendarioRegionaleScolasticoFaqs } from "@/components/localized-tools/it/calendario-regionale-scolastico/faq";

export const itCalendarioRegionaleScolastico = {
  slug: "calendario-regionale-scolastico",
  translationKey: "tools.itCalendarioRegionaleScolastico",
  title: "Calendario Scolastico e Agenda Docente",
  description: "Pianifica calendario scolastico, calendario regionale scolastico, calendario scolastico regionale e agenda docente con ponti, vacanze e trimestri.",
  isFree: true,
  seoConfig: {
    metaTitle: "Calendario Scolastico Regionale e Agenda Docente",
    metaDescription: "Consulta calendario scolastico, calendario regionale scolastico, calendario scolastico regionale e agenda docente per organizzare l'anno scolastico.",
    keywords: ["calendario scolastico", "calendario regionale scolastico", "calendario scolastico regionale", "agenda docente"],
    h1Title: "Calendario Scolastico – Calendario Regionale e Agenda Docente",
    faqs: itCalendarioRegionaleScolasticoFaqs,
  },
  load: () => import("@/components/localized-tools/it/calendario-regionale-scolastico"),
};
