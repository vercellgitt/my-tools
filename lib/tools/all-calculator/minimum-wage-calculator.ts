export const minimumWageCalculator = {
  slug: "minimum-wage-calculator",
  translationKey: "minimum-wage-calculator",
  title: "Minimum Wage Calculator – Living Wage & Underpayment Check",
  description:
    "Check applicable minimum wage, living wage, casual loading, weekend penalty rates, and potential underpayment estimates across countries and regions.",
  keywords: [
    "minimum wage calculator",
    "living wage calculator",
    "minimum salary calculator",
    "fair work pay rate calculator",
    "pay calculator qld",
    "cota pay rate",
    "5 below pay rate",
  ],
  load: () =>
    import("@/components/tools/all-calculator/minimum-wage-calculator"),
};
