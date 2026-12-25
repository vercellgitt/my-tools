export const dailyLoanInterestCalculator = {
  slug: "daily-loan-interest-calculator",
  translationKey: "daily-loan-interest-calculator",
  title: "Calculate Daily Interest on Loan – Free Payoff Tool",
  description:
    "Easily calculate daily interest on loan balances, accrued interest, and payoff estimates with extra payment tracking. Free, fast, and accurate online.",
  keywords: [
    "calculate daily interest on loan",
    "daily loan interest calculator",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-loan-interest-calculator"
    ),
};
