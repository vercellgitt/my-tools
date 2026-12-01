import { hiAgeCalculatorFaqs } from "@/components/localized-tools/hi/age-calculator/faq";

export const hiAgeCalculator = {
  slug: "umr-calculator",
  translationKey: "age-calculator",
  title: "आयु कैलकुलेटर",
  description: "जन्मतिथि से अपनी सटीक आयु वर्ष, महीने, दिन और कुल समय में जानें।",
  isFree: true,
  seoConfig: {
    metaTitle: "आयु कैलकुलेटर – सटीक उम्र वर्ष, महीने और दिनों में",
    metaDescription: "मुफ़्त आयु कैलकुलेटर से जन्मतिथि और गणना की तारीख के आधार पर अपनी उम्र, अगला जन्मदिन और कुल समय जानें।",
    keywords: ["आयु कैलकुलेटर", "उम्र कैलकुलेटर", "जन्मतिथि से उम्र", "सटीक उम्र कैलकुलेटर"],
    h1Title: "आयु कैलकुलेटर",
    faqs: hiAgeCalculatorFaqs,
  },
  load: () => import("@/components/localized-tools/hi/age-calculator"),
};
