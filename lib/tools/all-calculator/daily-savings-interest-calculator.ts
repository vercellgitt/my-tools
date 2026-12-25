export const dailySavingsInterestCalculator = {
  slug: "daily-savings-interest-calculator",
  translationKey: "daily-savings-interest-calculator",
  title: "Daily Interest Calculator Savings – Track Growth Free",
  description:
    "Use this free daily interest calculator savings tool to estimate daily, monthly, and annual interest earned with recurring deposits and withdrawals.",
  keywords: [
    "daily interest calculator savings",
    "daily savings interest calculator",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-savings-interest-calculator"
    ),
};
