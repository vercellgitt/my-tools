
import type { ToolDefinition } from "./types";

import { idAgeCalculator } from "./localized-tools/id/age-calculator";
import { idFotoKePdf } from "./localized-tools/id/foto-ke-pdf";
import { idBmiCalculator } from "./localized-tools/id/bmi-calculator";
import { idBmiCalculatorWomen } from "./localized-tools/id/bmi-calculator-women";
import { idIdealBodyWeightCalculator } from "./localized-tools/id/ideal-body-weight-calculator";
import { idKalkulatorTanggal } from "./localized-tools/id/kalkulator-tanggal";
import { idKalkulatorDurasiWaktu } from "./localized-tools/id/kalkulator-durasi-waktu";
import { idKalkulatorJamKeMenit } from "./localized-tools/id/kalkulator-jam-ke-menit";
import { idKalkulatorMenghitungHari } from "./localized-tools/id/kalkulator-menghitung-hari";
import { idKalkulatorTanggalJadian } from "./localized-tools/id/kalkulator-tanggal-jadian";

export const indonesianToolsRegistry = {

      [idAgeCalculator.slug]: idAgeCalculator,
      [idFotoKePdf.slug]: idFotoKePdf,
      [idBmiCalculator.slug]: idBmiCalculator,
      [idBmiCalculatorWomen.slug]: idBmiCalculatorWomen,
      [idIdealBodyWeightCalculator.slug]: idIdealBodyWeightCalculator,
      [idKalkulatorTanggal.slug]: idKalkulatorTanggal,
  [idKalkulatorDurasiWaktu.slug]: idKalkulatorDurasiWaktu,
  [idKalkulatorJamKeMenit.slug]: idKalkulatorJamKeMenit,
  [idKalkulatorMenghitungHari.slug]: idKalkulatorMenghitungHari,
  [idKalkulatorTanggalJadian.slug]: idKalkulatorTanggalJadian,
      
} satisfies Record<string, ToolDefinition>;

export const indonesianTools = Object.values(indonesianToolsRegistry);

export function getIndonesianTool(slug: string) {
  return indonesianToolsRegistry[
    slug as keyof typeof indonesianToolsRegistry
  ];
}
