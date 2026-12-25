export const dailyInvestmentCalculator = {
  slug: "daily-investment-calculator",
  translationKey: "daily-investment-calculator",
  title: "Daily Investment Calculator – Future Value & Inflation",
  description:
    "Project future portfolio growth with our free daily investment calculator. Includes reinvestment percentage, inflation adjustment, and yearly breakdown.",
  keywords: [
    "daily investment calculator",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-investment-calculator"
    ),
};
