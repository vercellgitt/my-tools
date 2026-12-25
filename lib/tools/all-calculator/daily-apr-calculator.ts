export const dailyAprCalculator = {
  slug: "daily-apr-calculator",
  translationKey: "daily-apr-calculator",
  title: "Daily APR Calculator – Daily Interest Rate & APY Tool",
  description:
    "Convert annual percentage rate to daily rate with our free daily apr calculator. Compare APR vs APY and calculate daily interest rate accurately online.",
  keywords: [
    "daily apr calculator",
    "apr calculator daily",
    "daily interest rate calculator",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-apr-calculator"
    ),
};
