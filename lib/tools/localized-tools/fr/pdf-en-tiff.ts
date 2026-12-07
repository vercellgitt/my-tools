
import type { ToolDefinition } from "../../types";
import { frPdfEnTiffFaqs } from "@/components/localized-tools/fr/pdf-en-tiff/faq";

export const frPdfEnTiff = {
  slug: "conversion-pdf-en-tiff",
  translationKey: "pdf-en-tiff",
  title: "Conversion PDF en TIFF",
  description:
    "Convertissez gratuitement vos fichiers PDF en images TIFF en ligne. Choisissez la résolution et téléchargez chaque page au format TIFF.",

  isFree: true,

  seoConfig: {
    metaTitle:
      "Conversion PDF en TIFF – Convertir un PDF en TIFF gratuit",

    metaDescription:
      "Conversion PDF en TIFF gratuite en ligne : convertissez chaque page de votre PDF en image TIFF. Choisissez la résolution et téléchargez vos fichiers facilement.",

    keywords: [
      "conversion-pdf-en-tiff",
    ],

    h1Title:
      "Conversion PDF en TIFF gratuite en ligne",

    faqs: frPdfEnTiffFaqs,
  },

  load: () =>
    import("@/components/localized-tools/fr/pdf-en-tiff"),

} satisfies ToolDefinition;
