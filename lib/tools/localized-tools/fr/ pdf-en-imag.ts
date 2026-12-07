import { frPdfEnImageFaqs } from "@/components/localized-tools/fr/pdf-en-imag/faq";

export const frPdfEnImage = {
  slug: "convertir-un-pdf-en-image",
  translationKey: "pdf-en-imag",
  title: "Convertir un PDF en Image",
  description:
    "Convertissez gratuitement vos fichiers PDF en images JPG, PNG, WebP ou TIFF haute définition en ligne. Rapide, sans inscription, sans filigrane et 100 % sécurisé.",
  isFree: true,
  seoConfig: {
    metaTitle: "convertir un pdf en image pdf en jpg pdf en png pdf en tiff",
    metaDescription:
      "Convertir un PDF en image gratuitement et instantanément en ligne. Transformez vos fichiers PDF en JPG, PNG ou TIFF haute qualité sans filigrane et en sécurité.",
    keywords: [
      "convertir un pdf en image",
      "convertir un pdf en jpg",
      "conversion pdf en jpg",
      "pdf en png",
      "pdf en image",
      "conversion pdf en jpeg",
      "convertir en pdf en jpg",
      "convertir pdf en jpg",
      "convertir pdf en jpeg",
      "pdf en jpeg",
      "pdf en jpg",
      "pdf vers jpg",
      "conversion pdf png",
      "conversion pdf en png",
      "convertir pdf image",
      "conversion pdf en tiff",
      "convertir de pdf en jpg"
    ],
    h1Title: "Convertir un PDF en Image – Outil Gratuit en Ligne (JPG, PNG, WebP, TIFF)",
    faqs: frPdfEnImageFaqs
  },
  load: () => import("@/components/localized-tools/fr/pdf-en-imag")
};