import { ptHoraExtraEntraNoDecimoTerceiroFaqs } from "@/components/localized-tools/pt/hora-extra-entra-no-decimo-terceiro/faq";

export const ptHoraExtraEntraNoDecimoTerceiro = {
  slug: "hora-extra-entra-no-decimo-terceiro",
  translationKey: "hora-extra-entra-no-decimo-terceiro",
  title: "Hora Extra no 13º Salário",
  description: "Saiba se hora extra entra no décimo terceiro e calcule a média anual com DSR. Veja automaticamente o valor da 1ª e 2ª parcela do 13º salário.",
  isFree: true,
  seoConfig: {
    metaTitle: "Hora Extra Entra no Décimo Terceiro? Calcule o Reflexo",
    metaDescription: "Saiba se hora extra entra no décimo terceiro e calcule a média anual com DSR. Veja automaticamente o valor da 1ª e 2ª parcela do 13º salário.",
    keywords: [
      "hora extra entra no decimo terceiro",
      "hora extra conta no decimo terceiro",
      "horas extras conta no décimo terceiro"
    ],
    h1Title: "Hora Extra Entra no Décimo Terceiro – Cálculo de Reflexo",
    faqs: ptHoraExtraEntraNoDecimoTerceiroFaqs,
  },
  load: () => import("@/components/localized-tools/pt/hora-extra-entra-no-decimo-terceiro"),
};
