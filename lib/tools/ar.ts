import type { ToolDefinition } from "./types";

import { arabicAgeCalculator } from "./localized-tools/ar/age-calculator";
import { arImageToPdf } from "./localized-tools/ar/image-to-pdf";
import { arPdfToImage } from "./localized-tools/ar/pdf-to-image";
import { arSalaryCalculator } from "./localized-tools/ar/salary-calculator";
import { arEarlyRetirementCalculator } from "./localized-tools/ar/early-retirement-calculator";
import { arTeachersRetirementCalculator } from "./localized-tools/ar/teachers-retirement-calculator";
import { arSalarySecurityAndCitizenAccountDates } from "./localized-tools/ar/salary-security-and-citizen-account-dates";
import { arCalculateBodyMass } from "./localized-tools/ar/calculate-body-mass";
import { arIdealWeightCalculator } from "./localized-tools/ar/idealgewicht-rechner";
import { arCalorieCalculator } from "./localized-tools/ar/kalorienrechner";
import { arProteinCarbsFatCalculator } from "./localized-tools/ar/protein-carbs-fat-calculator";
import { arBodyFatCalculator } from "./localized-tools/ar/body-fat-calculator";
import { arHealthyDietPlanGenerator } from "./localized-tools/ar/diaetplan-generator";
import { arDaysBetweenDatesCalculator } from "./localized-tools/ar/days-between-dates-calculator";

export const arabicToolsRegistry = {

  "age-calculator": arabicAgeCalculator,
  [arImageToPdf.slug]: arImageToPdf,
  [arPdfToImage.slug]: arPdfToImage,
   "calculate-body-mass": arCalculateBodyMass,
  "ideal-weight-calculator": arIdealWeightCalculator,
  "calorie-calculator": arCalorieCalculator,
  "protein-carbs-fat-calculator": arProteinCarbsFatCalculator,
  "body-fat-calculator": arBodyFatCalculator,
  "healthy-diet-plan-generator": arHealthyDietPlanGenerator,
  [arDaysBetweenDatesCalculator.slug]: arDaysBetweenDatesCalculator,
    [arSalaryCalculator.slug]: arSalaryCalculator,
  [arEarlyRetirementCalculator.slug]: arEarlyRetirementCalculator,
  [arTeachersRetirementCalculator.slug]: arTeachersRetirementCalculator,
  [arSalarySecurityAndCitizenAccountDates.slug]: arSalarySecurityAndCitizenAccountDates,

} satisfies Record<string, ToolDefinition>;

export const arabicTools = Object.values(arabicToolsRegistry);

export function getArabicTool(slug: string) {
  return arabicToolsRegistry[
    slug as keyof typeof arabicToolsRegistry
  ];
}