import { nlUrenUitrekenFaqs } from "@/components/localized-tools/nl/uren-uitreken/faq";

export const nlUrenUitrekenTool = {
  slug: "uren-uitreken",
  translationKey: "date-and-time-calculator",
  title: "Uren calculator",
  description: "Gebruik de uren calculator om uren berekenen, werkuren berekenen, gewerkte uren berekenen en minder uren werken berekenen eenvoudig uit te voeren.",
  isFree: true,
  seoConfig: {
    metaTitle: "Uren calculator – Uren berekenen & werkuren berekenen",
    metaDescription: "Gebruik de uren calculator om uren berekenen, werkuren berekenen, gewerkte uren berekenen en minder uren werken berekenen eenvoudig uit te voeren.",
    keywords: [
      "uren berekenen",
      "uren uitreken",
      "uren calculator",
      "werkuren berekenen",
      "gewerkte uren berekenen",
      "minder uren werken berekenen",
      "uren rekenmachine"
],
    h1Title: "Uren calculator – Uren berekenen, werkuren & gewerkte uren",
    faqs: nlUrenUitrekenFaqs,
  },
  load: () => import("@/components/localized-tools/nl/uren-uitreken"),
};
