export const dailyInterestCalculator = {
  slug: "daily-interest-calculator",
  translationKey: "daily-interest-calculator",
  title: "Daily Interest Calculator – Accrual & Per Diem Tool",
  description:
    "Calculate daily interest accrual between dates with our free daily interest calculator. Supports 360/365/366 day basis, simple and compound interest.",
  keywords: [
    "daily interest calculator",
    "daily interest",
    "daily interest accrual calculator",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/daily-interest-calculator"
    ),
};
