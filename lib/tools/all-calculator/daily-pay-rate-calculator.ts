export const dailyPayRateCalculator = {
  slug: "daily-pay-rate-calculator",
  translationKey: "daily-pay-rate-calculator",
  title: "Daily Pay Rate Calculator – Freelancer & Contractor Rate",
  description:
    "Convert between daily pay rate and hourly, weekly, monthly, and annual income automatically. Includes business expense adjustments for freelancers.",
  keywords: [
    "daily pay rate calculator",
    "freelancer day rate calculator",
    "contractor daily rate",
    "daily rate to hourly",
    "daily pay to annual salary",
  ],
  load: () =>
    import("@/components/tools/all-calculator/daily-pay-rate-calculator"),
};
