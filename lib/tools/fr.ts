import type { ToolDefinition } from "./types";

import { frAgeCalculator } from "./localized-tools/fr/age-calculator";
import { frPhotoEnPdf } from "./localized-tools/fr/photo-en-pdf";
import { frPdfEnTiff } from "./localized-tools/fr/pdf-en-tiff";
import { frPdfEnImage } from "./localized-tools/fr/ pdf-en-imag";
import { brutEnNetTool } from "./localized-tools/fr/brut-en-net";
import { calculateurDeSalaireNetEnBrutTool } from "./localized-tools/fr/calculateur-de-salaire-net-en-brut";
import { frTauxHoraireBrutEnNet } from "./localized-tools/fr/taux-horaire-brut-en-net";
import { frTauxHoraireNetEnBrut } from "./localized-tools/fr/taux-horaire-net-en-brut";
import { frCalculTauxHoraire } from "./localized-tools/fr/calcul-taux-horaire";
import { frCalculSmicBrutEnNet } from "./localized-tools/fr/calcul-smic-brut-en-net";
import { frBmiCalculator } from "./localized-tools/fr/bmi-calculator";
import { frImcFemme } from "./localized-tools/fr/imc-femme";
import { frImcHomme } from "./localized-tools/fr/imc-homme";
import { frImcEnfantAdolescent } from "./localized-tools/fr/imc-enfant-adolescent";
import { frCalculateurPoidsIdeal } from "./localized-tools/fr/calculateur-poids-ideal";
import { frTableauImcNormes } from "./localized-tools/fr/tableau-imc-normes";
import { frFormuleCalculImc } from "./localized-tools/fr/formule-calcul-imc";

import { frHorairePriere } from "./localized-tools/fr/prayer-time/horaire-priere";
import { frHorairePriereTunis } from "./localized-tools/fr/prayer-time/horaire-priere-tunis";
import { frHorairePriereAlger } from "./localized-tools/fr/prayer-time/horaire-priere-alger";
import { frHorairePriereMarrakech } from "./localized-tools/fr/prayer-time/horaire-priere-marrakech";
import { frHorairePriereTanger } from "./localized-tools/fr/prayer-time/horaire-priere-tanger";
import { frHorairePriereCasablanca } from "./localized-tools/fr/prayer-time/horaire-priere-casablanca";
import { frHorairePriereLyon } from "./localized-tools/fr/prayer-time/horaire-priere-lyon";
import { frHorairePriereMarseille } from "./localized-tools/fr/prayer-time/horaire-priere-marseille";
import { frHorairePriereToulouse } from "./localized-tools/fr/prayer-time/horaire-priere-toulouse";
import { frHorairePriereFes } from "./localized-tools/fr/prayer-time/horaire-priere-fes";
import { frHorairePriereAgadir } from "./localized-tools/fr/prayer-time/horaire-priere-agadir";
import { frHorairePriereLille } from "./localized-tools/fr/prayer-time/horaire-priere-lille";
import { frHorairePriereMontreal } from "./localized-tools/fr/prayer-time/horaire-priere-montreal";
import { frHorairePriereBruxelles } from "./localized-tools/fr/prayer-time/horaire-priere-bruxelles";
import { frHorairePriereStrasbourg } from "./localized-tools/fr/prayer-time/horaire-priere-strasbourg";
import { frHorairePriereNice } from "./localized-tools/fr/prayer-time/horaire-priere-nice";
import { frHorairePriereRabat } from "./localized-tools/fr/prayer-time/horaire-priere-rabat";
import { frHorairePriereMosqueeParis } from "./localized-tools/fr/prayer-time/horaire-priere-mosquee-paris";
import { frHorairePriereMohammedia } from "./localized-tools/fr/prayer-time/horaire-priere-mohammedia";
import { frHorairePriereMontpellier } from "./localized-tools/fr/prayer-time/horaire-priere-montpellier";
import { frHorairePriereTemara } from "./localized-tools/fr/prayer-time/horaire-priere-temara";
import { frHorairePriereTiziOuzou } from "./localized-tools/fr/prayer-time/horaire-priere-tizi-ouzou";
import { frHorairePriereElJadida } from "./localized-tools/fr/prayer-time/horaire-priere-el-jadida";
import { frHorairePriereSaintEtienne } from "./localized-tools/fr/prayer-time/horaire-priere-saint-etienne";
import { frHorairePriereReims } from "./localized-tools/fr/prayer-time/horaire-priere-reims";
import { frHorairePriereGrenoble } from "./localized-tools/fr/prayer-time/horaire-priere-grenoble";
import { frHorairePriereRoubaix } from "./localized-tools/fr/prayer-time/horaire-priere-roubaix";
import { frPriereDuJour } from "./localized-tools/fr/prayer-time/priere-du-jour";
import { frHorairePriereGeneve } from "./localized-tools/fr/prayer-time/horaire-priere-geneve";
import { frHorairePriereMarseille13015 } from "./localized-tools/fr/prayer-time/horaire-priere-marseille-13015";
import { frHorairePriereArgenteuil } from "./localized-tools/fr/prayer-time/horaire-priere-argenteuil";
import { frHorairePriereSale } from "./localized-tools/fr/prayer-time/horaire-priere-sale";
import { frHorairePriereNimes } from "./localized-tools/fr/prayer-time/horaire-priere-nimes";
import { frCalculDeTempsDeTravail } from "./localized-tools/fr/calcul-de-temps-de-travail";
import { frCalculateurTemps } from "./localized-tools/fr/calculateur-temps";
import { frNombreDeJourEntreDeuxDates } from "./localized-tools/fr/nombre-de-jour-entre-deux-dates";
import { frCalculerLesJoursOuvrables } from "./localized-tools/fr/calculer-les-jours-ouvrables";
import { frNumeroDeSemaineCalendrier } from "./localized-tools/fr/numéro-de-semaine-calendrier";
import { frCalculateurIjssMaladie } from "./localized-tools/fr/calculateur-ijss-maladie";
import { frCalculSjrMaladie } from "./localized-tools/fr/calcul-salaire-journalier-reference";
import { frSimulateurIjssBrutNet } from "./localized-tools/fr/simulateur-ijss-brut-en-net";
import { frCalculIjMsa } from "./localized-tools/fr/calcul-indemnites-journalieres-msa";
import { frCalculSjrChomage } from "./localized-tools/fr/calcul-sjr-chomage";
import { frCalculTjm } from "./localized-tools/fr/calcul-tjm";
import { frCalculAahIj } from "./localized-tools/fr/calcul-aah-indemnites-journalieres";

const frenchToolList = [
  frAgeCalculator,
  frPhotoEnPdf,
  frPdfEnTiff,
  frPdfEnImage,
  frBmiCalculator,
  frImcFemme,
  frImcHomme,
  frImcEnfantAdolescent,
  frCalculateurPoidsIdeal,
  frTableauImcNormes,
  frFormuleCalculImc,

  // Prayer Time Tools
  frHorairePriere,
  frHorairePriereTunis,
  frHorairePriereAlger,
  frHorairePriereMarrakech,
  frHorairePriereTanger,
  frHorairePriereCasablanca,
  frHorairePriereLyon,
  frHorairePriereMarseille,
  frHorairePriereToulouse,
  frHorairePriereFes,
  frHorairePriereAgadir,
  frHorairePriereLille,
  frHorairePriereMontreal,
  frHorairePriereBruxelles,
  frHorairePriereStrasbourg,
  frHorairePriereNice,
  frHorairePriereRabat,
  frHorairePriereMosqueeParis,
  frHorairePriereMohammedia,
  frHorairePriereMontpellier,
  frHorairePriereTemara,
  frHorairePriereTiziOuzou,
  frHorairePriereElJadida,
  frHorairePriereSaintEtienne,
  frHorairePriereReims,
  frHorairePriereGrenoble,
  frHorairePriereRoubaix,
  frPriereDuJour,
  frHorairePriereGeneve,
  frHorairePriereMarseille13015,
  frHorairePriereArgenteuil,
  frHorairePriereSale,
  frHorairePriereNimes,
  frCalculateurIjssMaladie,
  frCalculSjrMaladie,
  frSimulateurIjssBrutNet,
  frCalculIjMsa,
  frCalculSjrChomage,
  frCalculTjm,
  frCalculAahIj,
  frCalculDeTempsDeTravail,
  frCalculateurTemps, 
  frNombreDeJourEntreDeuxDates,
  frCalculerLesJoursOuvrables,
  frNumeroDeSemaineCalendrier,
  brutEnNetTool,
calculateurDeSalaireNetEnBrutTool,
  frTauxHoraireBrutEnNet,
  frTauxHoraireNetEnBrut,
  frCalculTauxHoraire,
  frCalculSmicBrutEnNet,
  
] satisfies ToolDefinition[];

export const frenchToolsRegistry = Object.fromEntries(
  frenchToolList.map((tool) => [tool.slug, tool])
) as Record<string, ToolDefinition>;

export const frenchTools = Object.values(frenchToolsRegistry);

export function getFrenchTool(slug: string) {
  return frenchToolsRegistry[slug];
}