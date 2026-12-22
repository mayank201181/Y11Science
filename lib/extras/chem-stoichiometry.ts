import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "chem-stoichiometry",

  hook:
    "Every rocket launch, every tablet of aspirin, and every breath of air you exhale involves stoichiometry — the precise arithmetic of atoms. Get the ratio wrong by even a fraction and the result could be an engine explosion, a failed drug synthesis, or a chemical plant producing tonnes of expensive waste. Stoichiometry is the accountancy that makes chemistry work.",

  didYouKnow: [
    "Avogadro's number (6.022 × 10²³) is so large that if you had that many grains of sand, you could cover all the continents on Earth to a depth of several centimetres. Yet chemists work with this many particles in just one mole of any substance.",
    "The molar mass of a substance in grams per mole is numerically equal to its relative molecular mass — so if you know the Mr of water is 18, you immediately know that 18 g of water contains exactly one mole (6.022 × 10²³ molecules).",
    "The Haber process for making ammonia (N2 + 3H2 → 2NH3) feeds roughly half the world's population: without the nitrogen fertilisers produced from synthetic ammonia, current crop yields could not sustain 8 billion people.",
    "Percentage yield is rarely 100% in industry because reactions may be reversible, side reactions occur, or product is lost during purification — pharmaceutical companies achieving 80% yield over a 10-step synthesis still end up with only 0.8^10 ≈ 11% of theoretical product, which is one reason why complex medicines can be expensive to make.",
    "Atom economy was invented by Barry Trost in 1991 as a 'green chemistry' metric: a reaction that produces a single desired product from all its atoms has 100% atom economy, while a reaction that makes large amounts of by-product wastes resources and creates pollution.",
    "Empirical formulas can be determined from combustion analysis: burning an organic compound and measuring the masses of CO2 and H2O produced lets chemists work backwards to find the ratio of carbon to hydrogen to other elements — a technique used routinely to identify new compounds."
  ],

  experiments: [
    {
      title: "Measuring percentage yield: making copper sulfate crystals (school lab with a teacher only, NOT at home)",
      materials: [
        "Copper carbonate powder (about 2 g, from the school lab)",
        "Dilute sulfuric acid (10% solution, about 25 cm3, given out by the teacher)",
        "Glass beaker (never a metal pan: the acid attacks metal)",
        "Filter funnel and filter paper",
        "Lab balance (never kitchen scales)",
        "Spatula and glass stirring rod (never a kitchen spoon)"
      ],
      steps: [
        "Weigh exactly 2.0 g of copper carbonate and record the mass.",
        "Slowly add the copper carbonate to 25 cm3 of dilute sulfuric acid a little at a time, stirring after each addition. Fizzing (CO2) confirms the reaction: CuCO3 + H2SO4 → CuSO4 + H2O + CO2.",
        "Keep stirring until all 2.0 g has been added and the fizzing stops. The acid is in excess here (about 0.027 mol against 0.016 mol of carbonate), so copper carbonate is the limiting reagent — which is why the theoretical yield is calculated from its mass.",
        "Filter the solution to remove any unreacted solid. Collect the clear blue filtrate.",
        "Leave the filtrate in a warm place (a sunny windowsill or near a radiator) for 24–48 hours to allow slow evaporation and crystal growth.",
        "Collect the blue crystals, pat them dry on paper, and weigh them.",
        "Calculate theoretical yield using moles: moles of CuCO3 = 2.0 / 123.5 = 0.0162 mol; moles of hydrated copper sulfate, CuSO4.5H2O = same; theoretical mass = 0.0162 × 249.5 ≈ 4.04 g (the blue crystals are the hydrated salt, Mr 249.5, not anhydrous CuSO4). Calculate percentage yield = (actual / theoretical) × 100."
      ],
      science:
        "This experiment illustrates the entire stoichiometry chain: balanced equation → mole ratio → theoretical yield → percentage yield. The blue colour of the solution and crystals comes from the Cu2+ ion. Losses occur because some solution sticks to the filter, some crystals remain dissolved, and slow evaporation is incomplete — explaining why percentage yield is usually below 100%. (Crystals weighed while still damp can give a value above 100%.)",
      safety:
        "This is a school-lab practical: do it only with a teacher, never at home or on your own. Dilute sulfuric acid is irritating to skin and eyes, so wear safety glasses and gloves. Copper compounds are harmful if swallowed and poison water life: wash your hands, keep them away from food and kitchen equipment, and do not pour them down the sink."
    },
    {
      title: "Finding the formula of copper(II) oxide by reduction (teacher demonstration only, NOT at home)",
      materials: [
        "Dry black copper(II) oxide powder (about 3 g)",
        "Hard-glass reduction tube with a small hole near its closed end, held in a clamp",
        "Bunsen burner, and a methane supply (the gas tap) connected to the tube",
        "Balance accurate to 0.01 g",
        "Spatula and glass stirring rod (never a kitchen spoon)",
        "Safety glasses, safety screen and heat-resistant mat"
      ],
      steps: [
        "The teacher weighs the empty tube and records the mass.",
        "The black copper(II) oxide is spread along the tube, which is weighed again. Mass of copper oxide = (tube + oxide) − tube.",
        "Methane is passed through the tube for about 10 seconds to push out all the air. Only then is the gas coming out of the small hole lit, and the oxide heated strongly.",
        "The hot methane removes the oxygen: 4CuO + CH4 → 4Cu + CO2 + 2H2O. The black powder turns into pink-brown copper. (Heating copper oxide in open air, for example over a candle, does not work: any copper made turns straight back into copper oxide.)",
        "The gas is kept flowing until the tube is cool, so that no air reaches the hot copper. The tube is weighed again, and heating, cooling and weighing are repeated until the mass is constant. The mass lost is the oxygen, which left as CO2 and water vapour.",
        "Calculate: mass of copper = final mass − empty tube; mass of oxygen = mass of copper oxide − mass of copper. Then moles of Cu = mass / 63.5 and moles of O = mass / 16. Example: 3.18 g of oxide leaves 2.54 g of copper, so 0.64 g was oxygen. That is 0.0400 mol of Cu and 0.0400 mol of O, a 1:1 ratio, so the formula is CuO."
      ],
      science:
        "Copper oxide (CuO) contains Cu2+ and O2− in a 1:1 ratio, so its empirical formula is CuO. By measuring mass before and after, you can calculate the mass of oxygen present and use molar mass values to find the mole ratio. (4CH1 names two of these metal-oxide practicals in point 1.36: burning magnesium, and reducing copper(II) oxide.) The mass ratio Cu:O should be approximately 63.5:16 ≈ 4:1 by mass, confirming CuO.",
      safety:
        "Teacher demonstration only. Methane mixed with air can explode, so all the air must be pushed out before the gas is lit. Never try this at home. Copper oxide is harmful if swallowed or breathed in: wear safety glasses, avoid making dust and wash your hands afterwards."
    }
  ]
};
