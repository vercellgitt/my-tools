export const dailyCompoundInterestCalculator = {
  slug: "daily-compound-interest-calculator",
  translationKey: "daily-compound-interest-calculator",
  title: "Daily Compound Interest Calculator – Free Growth Tool",
  description:
    "Use our free daily compound interest calculator to track daily compounding, 1 compounded daily for 365 days, APY, and balance growth online accurately.",
  keywords: [
    "daily compound interest calculator",
    "compounded daily calculator",
    "daily compounding",
    "1 compounded daily for 365 days",
    "daily compound interest",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-compound-interest-calculator"
    ),
};
