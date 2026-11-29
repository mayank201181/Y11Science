import type { ExtraMcqBundle } from "./merge";

import { extraMcq as bioCellsExtraMcq } from "./bio-cells-mcq";
import { extraMcq as bioCoordinationExtraMcq } from "./bio-coordination-mcq";
import { extraMcq as bioDiseaseImmunityExtraMcq } from "./bio-disease-immunity-mcq";
import { extraMcq as bioEcologyExtraMcq } from "./bio-ecology-mcq";
import { extraMcq as bioEnzymesExtraMcq } from "./bio-enzymes-mcq";
import { extraMcq as bioGasRespirationExtraMcq } from "./bio-gas-respiration-mcq";
import { extraMcq as bioHumanNutritionExtraMcq } from "./bio-human-nutrition-mcq";
import { extraMcq as bioInheritanceExtraMcq } from "./bio-inheritance-mcq";
import { extraMcq as bioMoleculesExtraMcq } from "./bio-molecules-mcq";
import { extraMcq as bioPlantNutritionExtraMcq } from "./bio-plant-nutrition-mcq";
import { extraMcq as bioReproductionExtraMcq } from "./bio-reproduction-mcq";
import { extraMcq as bioTransportAnimalsExtraMcq } from "./bio-transport-animals-mcq";
import { extraMcq as bioTransportCellExtraMcq } from "./bio-transport-cell-mcq";
import { extraMcq as bioTransportPlantsExtraMcq } from "./bio-transport-plants-mcq";
import { extraMcq as chemAcidsBasesExtraMcq } from "./chem-acids-bases-mcq";
import { extraMcq as chemAnalysisExtraMcq } from "./chem-analysis-mcq";
import { extraMcq as chemAtomsExtraMcq } from "./chem-atoms-mcq";
import { extraMcq as chemBondingExtraMcq } from "./chem-bonding-mcq";
import { extraMcq as chemElectrochemistryExtraMcq } from "./chem-electrochemistry-mcq";
import { extraMcq as chemEnergeticsExtraMcq } from "./chem-energetics-mcq";
import { extraMcq as chemEnvironmentExtraMcq } from "./chem-environment-mcq";
import { extraMcq as chemMetalsExtraMcq } from "./chem-metals-mcq";
import { extraMcq as chemOrganicExtraMcq } from "./chem-organic-mcq";
import { extraMcq as chemParticlesExtraMcq } from "./chem-particles-mcq";
import { extraMcq as chemPeriodicExtraMcq } from "./chem-periodic-mcq";
import { extraMcq as chemRatesExtraMcq } from "./chem-rates-mcq";
import { extraMcq as chemStoichiometryExtraMcq } from "./chem-stoichiometry-mcq";
import { extraMcq as physElectricityExtraMcq } from "./phys-electricity-mcq";
import { extraMcq as physEnergyExtraMcq } from "./phys-energy-mcq";
import { extraMcq as physForcesExtraMcq } from "./phys-forces-mcq";
import { extraMcq as physMagnetismExtraMcq } from "./phys-magnetism-mcq";
import { extraMcq as physMotionExtraMcq } from "./phys-motion-mcq";
import { extraMcq as physNuclearExtraMcq } from "./phys-nuclear-mcq";
import { extraMcq as physSoundEmExtraMcq } from "./phys-sound-em-mcq";
import { extraMcq as physSpaceExtraMcq } from "./phys-space-mcq";
import { extraMcq as physThermalExtraMcq } from "./phys-thermal-mcq";
import { extraMcq as physWavesExtraMcq } from "./phys-waves-mcq";

export const EXTRA_MCQ_BY_TOPIC: Record<string, ExtraMcqBundle> = {
  "bio-cells": bioCellsExtraMcq,
  "bio-coordination": bioCoordinationExtraMcq,
  "bio-disease-immunity": bioDiseaseImmunityExtraMcq,
  "bio-ecology": bioEcologyExtraMcq,
  "bio-enzymes": bioEnzymesExtraMcq,
  "bio-gas-respiration": bioGasRespirationExtraMcq,
  "bio-human-nutrition": bioHumanNutritionExtraMcq,
  "bio-inheritance": bioInheritanceExtraMcq,
  "bio-molecules": bioMoleculesExtraMcq,
  "bio-plant-nutrition": bioPlantNutritionExtraMcq,
  "bio-reproduction": bioReproductionExtraMcq,
  "bio-transport-animals": bioTransportAnimalsExtraMcq,
  "bio-transport-cell": bioTransportCellExtraMcq,
  "bio-transport-plants": bioTransportPlantsExtraMcq,
  "chem-acids-bases": chemAcidsBasesExtraMcq,
  "chem-analysis": chemAnalysisExtraMcq,
  "chem-atoms": chemAtomsExtraMcq,
  "chem-bonding": chemBondingExtraMcq,
  "chem-electrochemistry": chemElectrochemistryExtraMcq,
  "chem-energetics": chemEnergeticsExtraMcq,
  "chem-environment": chemEnvironmentExtraMcq,
  "chem-metals": chemMetalsExtraMcq,
  "chem-organic": chemOrganicExtraMcq,
  "chem-particles": chemParticlesExtraMcq,
  "chem-periodic": chemPeriodicExtraMcq,
  "chem-rates": chemRatesExtraMcq,
  "chem-stoichiometry": chemStoichiometryExtraMcq,
  "phys-electricity": physElectricityExtraMcq,
  "phys-energy": physEnergyExtraMcq,
  "phys-forces": physForcesExtraMcq,
  "phys-magnetism": physMagnetismExtraMcq,
  "phys-motion": physMotionExtraMcq,
  "phys-nuclear": physNuclearExtraMcq,
  "phys-sound-em": physSoundEmExtraMcq,
  "phys-space": physSpaceExtraMcq,
  "phys-thermal": physThermalExtraMcq,
  "phys-waves": physWavesExtraMcq,
};
