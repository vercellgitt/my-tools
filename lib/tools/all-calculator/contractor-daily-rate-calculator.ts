export const contractorDailyRateCalculator = {
  slug: "contractor-daily-rate-calculator",
  translationKey: "contractor-daily-rate-calculator",
  title: "Contractor Daily Rate Calculator – Freelance Day Rate",
  description:
    "Find your ideal freelance or consulting day rate using our contractor daily rate calculator. Accounts for taxes, expenses, holidays, and profit margin.",
  keywords: [
    "contractor daily rate calculator",
  ],
  load: () =>
    import(
      "@/components/tools/all-calculator/contractor-daily-rate-calculator"
    ),
};
