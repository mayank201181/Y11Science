import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-environment-bm1-11",
    question:
      "Blue hydrated copper(II) sulfate crystals (CuSO₄·5H₂O) are heated gently in a dry boiling tube. What is observed inside the tube?",
    options: [
      "The blue solid turns white and colourless liquid droplets condense near the cooler mouth",
      "The blue solid turns pink and bubbles of pale green chlorine gas rise from the crystals",
      "The blue solid melts into a clear blue liquid and produces dense white acidic fumes",
      "The blue solid turns black immediately and leaves behind a dry layer of sulfur powder",
    ],
    answerIndex: 0,
    explanation:
      "Hydration of copper(II) sulfate is reversible: gentle heating drives off the five molecules of water of crystallisation, turning blue CuSO₄·5H₂O back into white anhydrous CuSO₄ while water vapour condenses on the cooler upper walls. A common trap is confusing copper(II) sulfate with cobalt(II) chloride paper, which involves a pink-and-blue change rather than white-and-blue.",
    difficulty: "warmup",
    hints: [
      "Recall whether the reaction CuSO₄(s) + 5H₂O(l) → CuSO₄·5H₂O(s) can be reversed by heating.",
      "Think about both the colour of anhydrous copper(II) sulfate and where the driven-off steam goes.",
    ],
    strategy: "Reverse the hydration equation and track both solid colour and condensed water",
    guideRef: "Testing for Water and Its Purity",
  },
  {
    id: "chem-environment-bm1-12",
    question:
      "A colourless liquid turns dry cobalt(II) chloride paper pink and begins to freeze at −2.4 °C at standard atmospheric pressure. Which conclusion is correct?",
    options: [
      "The liquid is pure water tested at a pressure higher than standard atmospheric pressure",
      "The liquid is pure ethanol containing no dissolved water or other impurities",
      "The liquid contains suspended sand grains, which always lower the freezing point of water",
      "The liquid contains water along with dissolved impurities that depress its melting point",
    ],
    answerIndex: 3,
    explanation:
      "Turning dry cobalt(II) chloride paper from blue to pink confirms water is present, while pure water melts and freezes at exactly 0 °C at 1 atm. Dissolved solutes depress the melting/freezing point below 0 °C, proving the water is impure. Students often mistakenly think insoluble suspended solids lower the melting point, or forget that impurities lower the melting point while raising the boiling point.",
    difficulty: "core",
    hints: [
      "Separate what the chemical indicator confirms from what the freezing point tells you.",
      "Recall how dissolved solutes alter both the melting point and boiling point of pure water.",
    ],
    strategy: "Combine chemical presence evidence with physical purity data",
    guideRef: "Testing for Water and Its Purity",
  },
  {
    id: "chem-environment-bm1-13",
    question:
      "When water is added to white anhydrous copper(II) sulfate, water molecules enter the crystal lattice to form the blue hydrated salt. Which formula and molar ratio correctly represent this hydrated product?",
    options: [
      "CuSO₄·H₂O, with 1 mole of water combined per mole of copper(II) sulfate",
      "CuSO₄·2H₂O, with 2 moles of water combined per mole of copper(II) sulfate",
      "CuSO₄·5H₂O, with 5 moles of water combined per mole of copper(II) sulfate",
      "CuSO₄·7H₂O, with 7 moles of water combined per mole of copper(II) sulfate",
    ],
    answerIndex: 2,
    explanation:
      "The balanced equation for the copper(II) sulfate test for water is CuSO₄(s) + 5H₂O(l) → CuSO₄·5H₂O(s), so each mole of copper(II) sulfate incorporates 5 moles of water into its blue crystal lattice. A frequent error is writing CuSO₄·H₂O by assuming a simple 1:1 reaction ratio instead of recalling the pentahydrate formula.",
    difficulty: "core",
    hints: [
      "Recall the balanced hydration equation for copper(II) sulfate from the study guide.",
      "Count the number of water molecules written after the dot in blue hydrated copper(II) sulfate.",
    ],
    strategy: "Recall the exact water-of-crystallisation stoichiometry for hydrated CuSO₄",
    guideRef: "Testing for Water and Its Purity",
  },
  {
    id: "chem-environment-bm1-14",
    question:
      "A student prepares a clear solution by dissolving sugar in water. The solution is tested with dry cobalt(II) chloride paper and then heated to measure its boiling point at 1 atm. Which pair of results is expected?",
    options: [
      "The paper turns from blue to pink, and the solution boils above 100 °C",
      "The paper stays dry and blue, and the solution boils at exactly 100 °C",
      "The paper turns from white to blue, and the solution boils below 100 °C",
      "The paper turns from pink to blue, and the solution boils at exactly 100 °C",
    ],
    answerIndex: 0,
    explanation:
      "Because sugar solution still contains abundant water molecules, it gives a positive chemical test by turning dry blue cobalt(II) chloride paper pink. However, dissolved sugar acts as an impurity that elevates the boiling point above 100 °C. A classic student trap is thinking impurities lower the boiling point (they lower the melting point and raise the boiling point) or that an impure solution fails the chemical water test.",
    difficulty: "core",
    hints: [
      "Does dissolving sugar stop the water from reacting with cobalt(II) chloride paper?",
      "Check the direction of change: dissolved solutes depress melting point and elevate boiling point.",
    ],
    strategy: "Test presence and purity independently on an aqueous mixture",
    guideRef: "Testing for Water and Its Purity",
  },
  {
    id: "chem-environment-bm1-15",
    question:
      "During domestic water treatment, a carefully controlled amount of chlorine (or chloramine) is added after filtration. By what chemical action does chlorine destroy harmful bacteria?",
    options: [
      "It neutralises acidic water so bacteria burst from a sudden rise in pH",
      "It binds suspended clay particles together so bacteria sink to the bottom",
      "It reduces oxygen concentration until aerobic bacteria suffocate immediately",
      "It acts as a powerful oxidising agent that oxidises key biochemicals in pathogens",
    ],
    answerIndex: 3,
    explanation:
      "Chlorine is a powerful oxidising agent that kills bacteria and other pathogens by oxidising vital biochemicals inside the microorganisms. The dose is tightly controlled so pathogens are destroyed without causing taste issues or harmful by-products. Students often confuse disinfection by oxidation with physical sedimentation or filtration, which removes particles without killing bacteria.",
    difficulty: "warmup",
    hints: [
      "Recall what kind of chemical agent chlorine is during the sterilisation stage.",
      "Distinguish chemical destruction of pathogens from physical removal of suspended solids.",
    ],
    strategy: "Link chlorine's chemical reactivity as an oxidising agent to pathogen destruction",
    guideRef: "Treatment of the Domestic Water Supply",
  },
  {
    id: "chem-environment-bm1-16",
    question:
      "Untreated reservoir water contains suspended mud particles, dissolved mineral salts, and harmful bacteria. After passing through sand-and-gravel filtration beds and chlorination, which of these three will STILL remain in the tap water?",
    options: [
      "Suspended mud particles only, because fine silt passes easily through chlorination tanks",
      "Dissolved mineral salts only, because filtration removes mud and chlorination kills bacteria",
      "Harmful bacteria and mud particles, because neither stage removes living organisms",
      "None of the three remain, because sand filtration and chlorination yield chemically pure water",
    ],
    answerIndex: 1,
    explanation:
      "Sand-and-gravel filtration traps undissolved suspended mud and larger microorganisms, while chlorination kills harmful bacteria. Neither stage removes dissolved mineral salts — that would need distillation or reverse osmosis (which Singapore uses to make NEWater and desalinated water), and both use far more energy. A common misconception is assuming safe potable tap water is chemically pure water with zero dissolved solutes.",
    difficulty: "core",
    hints: [
      "Check each of the three impurities against filtration and chlorination one by one.",
      "Can sand filtration or dissolved chlorine remove soluble ions that are dissolved in water?",
    ],
    strategy: "Track each impurity through the two treatment stages to see what survives",
    guideRef: "Treatment of the Domestic Water Supply",
  },
  {
    id: "chem-environment-bm1-17",
    question:
      "Chemistry textbooks specify the percentages of gases in 'clean dry air' rather than in ordinary outdoor air. Why is the word 'dry' necessary?",
    options: [
      "Ordinary air contains no oxygen whenever clouds or mist are present in the sky",
      "Ordinary air loses all its argon whenever humidity rises above room temperature",
      "Ordinary air contains solid ice crystals that block all chemical gas detectors",
      "Ordinary air contains variable water vapour (up to about 4%), which alters the other gas percentages",
    ],
    answerIndex: 3,
    explanation:
      "Real atmospheric air contains a variable proportion of water vapour (from almost 0% in very cold, dry air to about 4% in hot, humid air). Removing water vapour gives 'clean dry air', whose percentages (~78% N₂, ~21% O₂, ~1% Ar, ~0.04% CO₂) stay remarkably consistent worldwide. Students sometimes forget water vapour is excluded from the standard 78/21/1/0.04 figures.",
    difficulty: "warmup",
    hints: [
      "Think about what 'dry' means when describing a sample of air.",
      "Which gas in real weather varies noticeably from day to day, up to about 4% of the air?",
    ],
    strategy: "Contrast fixed clean dry air composition with variable atmospheric humidity",
    guideRef: "Composition of Clean Dry Air",
  },
  {
    id: "chem-environment-bm1-18",
    question:
      "Which statement accurately compares nitrogen and argon in clean dry air?",
    options: [
      "Nitrogen is the most abundant gas and relatively unreactive at room temperature, while argon is the most abundant noble gas and completely inert",
      "Argon is the most abundant gas and supports combustion slowly, while nitrogen is a completely inert noble gas at 1% by volume",
      "Nitrogen makes up about 21% of clean dry air and fuels respiration, while argon makes up about 0.04% and drives photosynthesis",
      "Argon and nitrogen react readily together at room temperature to form protective oxides that keep atmospheric pressure constant",
    ],
    answerIndex: 0,
    explanation:
      "Clean dry air is ~78% nitrogen (relatively unreactive at room temperature, though it reacts with oxygen at very high temperatures) and ~1% argon (the most abundant noble gas and completely inert). A common student trap is labelling nitrogen as a noble gas or confusing argon's 1% share with carbon dioxide's 0.04%.",
    difficulty: "warmup",
    hints: [
      "Recall both the abundance and reactivity of nitrogen (~78%) and argon (~1%).",
      "Check which one belongs to Group 0 (noble gases) and is completely inert.",
    ],
    strategy: "Verify abundance, group identity, and reactivity for both gases",
    guideRef: "Composition of Clean Dry Air",
  },
  {
    id: "chem-environment-bm1-19",
    question:
      "In an experiment to measure the oxygen fraction of air, 200 cm³ of clean dry air is pushed back and forth over heated excess copper turnings until no further reaction occurs, then cooled to room temperature. What final gas volume and solid colour change are observed?",
    options: [
      "42 cm³ of gas remains, and the copper turns from black to reddish-brown",
      "100 cm³ of gas remains, and the copper turns from white to bright blue",
      "198 cm³ of gas remains, and the copper melts without changing colour",
      "158 cm³ of gas remains, and the copper turns black as copper(II) oxide forms",
    ],
    answerIndex: 3,
    explanation:
      "Oxygen makes up ~21% of clean dry air, so 21% of 200 cm³ = 42 cm³ of oxygen reacts with copper (2Cu + O₂ → 2CuO), forming black copper(II) oxide. The remaining unreacted gas is 200 − 42 = 158 cm³. The biggest exam trap is choosing 42 cm³ — that is the volume of oxygen REMOVED, not the volume of gas REMAINING.",
    difficulty: "challenge",
    hints: [
      "Calculate 21% of 200 cm³ to find the volume of oxygen removed by the copper.",
      "Subtract the removed oxygen volume from 200 cm³ to get the remaining gas volume, and recall the colour of CuO.",
    ],
    strategy: "Compute oxygen volume (0.21 × total), subtract from initial volume, and verify CuO colour",
    guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
  },
  {
    id: "chem-environment-bm1-20",
    question:
      "Damp iron wool is placed at the closed top of an inverted measuring cylinder trapping 50 cm³ of air over water. After one week the iron has rusted and the water level stops rising. Approximately what volume of water has risen into the cylinder, and why?",
    options: [
      "About 10.5 cm³, because iron consumes the ~21% oxygen in the trapped air",
      "About 39.5 cm³, because iron consumes the ~78% nitrogen in the trapped air",
      "About 25.0 cm³, because iron reacts equally with half of the gases in the tube",
      "About 0.5 cm³, because rusting only absorbs the trace argon and carbon dioxide",
    ],
    answerIndex: 0,
    explanation:
      "Rusting consumes only oxygen (about 21% of air, roughly one-fifth). For 50 cm³ of air, 21% × 50 cm³ = 10.5 cm³ of oxygen is used up, reducing internal gas pressure so water rises by ~10.5 cm³ to replace it (leaving ~39.5 cm³ of mostly nitrogen). Students often accidentally pick 39.5 cm³, confusing the remaining air volume with the volume of water that rose.",
    difficulty: "challenge",
    hints: [
      "Rusting removes oxygen from the trapped air — what fraction or percentage of air is oxygen?",
      "Calculate 21% of 50 cm³, and check whether the question asks for the water rise or the leftover air.",
    ],
    strategy: "Match the volume of water risen directly to the volume of oxygen consumed",
    guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-environment-bm2-11",
    question:
      "Besides the high temperatures inside petrol and diesel car engines, which natural phenomenon supplies the activation energy needed for atmospheric nitrogen and oxygen to react and form oxides of nitrogen?",
    options: [
      "Gentle evaporation of seawater across tropical ocean surfaces",
      "Photosynthesis occurring in dense rainforest canopies during midday",
      "Slow anaerobic decomposition of buried leaf litter in wetlands",
      "Lightning strikes passing through the atmosphere during thunderstorms",
    ],
    answerIndex: 3,
    explanation:
      "Atmospheric nitrogen is unreactive at normal temperatures, so a very high energy input is required to initiate N₂ + O₂ → 2NO. In nature, lightning strikes supply this activation energy, just as high combustion temperatures do inside car engines. A common distractor trap is wetland decomposition, which naturally produces methane (CH₄), not oxides of nitrogen.",
    difficulty: "warmup",
    hints: [
      "Think about what condition inside a car engine forces unreactive N₂ and O₂ to combine.",
      "Which natural event creates extreme temperatures and electrical energy in the sky?",
    ],
    strategy: "Match the high activation energy requirement of N₂ + O₂ to a natural energy source",
    guideRef: "Air Pollutants: Sources and Adverse Effects",
  },
  {
    id: "chem-environment-bm2-12",
    question:
      "On warm, sunny days in heavily congested cities, oxides of nitrogen react with unburnt hydrocarbons in sunlight to produce photochemical smog. Which harmful irritant substances are formed in this smog?",
    options: [
      "Ground-level ozone and peroxyacyl nitrates, which damage lungs and crops",
      "Hydrated iron(III) oxide and calcium sulfate, which coat paved roadways",
      "Argon gas and distilled water vapour, which cool the lower atmosphere",
      "Ammonium nitrate and urea crystals, which fertilise roadside vegetation",
    ],
    answerIndex: 0,
    explanation:
      "In sunlight, NOₓ reacts with unburnt hydrocarbons to form photochemical smog containing ground-level ozone and peroxyacyl nitrates (PANs), both of which are respiratory irritants harmful to human lungs and plant crops. Students often confuse ground-level ozone (a toxic smog pollutant) with stratospheric ozone, or confuse smog with acid rain.",
    difficulty: "core",
    hints: [
      "Recall the specific photochemical smog products named in the air pollutants guide section.",
      "Look for respiratory irritants formed when sunlight drives reactions between NOₓ and unburnt hydrocarbons.",
    ],
    strategy: "Link NOₓ + sunlight + unburnt hydrocarbons directly to ground-level ozone and PANs",
    guideRef: "Air Pollutants: Sources and Adverse Effects",
  },
  {
    id: "chem-environment-bm2-13",
    question:
      "A faulty household gas boiler in a poorly ventilated room burns methane with an insufficient air supply. If occupants breathe in the resulting toxic gas, which substance forms in their red blood cells?",
    options: [
      "Oxyhaemoglobin, which accelerates oxygen delivery to brain tissues",
      "Sulfurous haemoglobin, which dissolves red blood cell membranes quickly",
      "Nitric haemoglobin, which raises blood pH above normal survival limits",
      "Carboxyhaemoglobin, which prevents haemoglobin from transporting oxygen",
    ],
    answerIndex: 3,
    explanation:
      "Incomplete combustion in a faulty gas boiler generates carbon monoxide (CO). Once inhaled, CO binds very strongly to haemoglobin to form carboxyhaemoglobin, blocking oxygen transport around the body so even low concentrations can be fatal. A frequent student mistake is thinking CO reacts with blood to form an acid rather than binding haemoglobin.",
    difficulty: "core",
    hints: [
      "First identify the toxic gas made when a gas boiler burns fuel with insufficient oxygen.",
      "Recall the exact name of the stable compound formed when that gas binds to haemoglobin.",
    ],
    strategy: "Chain faulty boiler → incomplete combustion → CO → carboxyhaemoglobin",
    guideRef: "Air Pollutants: Sources and Adverse Effects",
  },
  {
    id: "chem-environment-bm2-14",
    question:
      "Fine particulates (PM2.5) such as soot from diesel engines and wood burning are well known for causing lung and heart disease. What other adverse effects do airborne particulates cause?",
    options: [
      "They dissolve in lakes to form strong nitric acid and erode marble statues",
      "They block sunlight, reduce visibility, and carry adsorbed toxic compounds",
      "They bind irreversibly to haemoglobin and prevent red blood cells carrying oxygen",
      "They react with limestone rocks to release large volumes of pure nitrogen gas",
    ],
    answerIndex: 1,
    explanation:
      "Besides penetrating deep into the lungs, fine particulates scatter and block sunlight (dimming and reducing visibility) and can carry toxic compounds on their surfaces. A typical exam trap is attributing acid rain (SO₂/NOₓ) or haemoglobin binding (CO) to solid soot particulates.",
    difficulty: "core",
    hints: [
      "Think about how tiny solid soot particles suspended in air interact with light and chemicals.",
      "Eliminate effects that belong specifically to acidic gases (SO₂/NOₓ) or carbon monoxide (CO).",
    ],
    strategy: "Separate physical and surface-carrier effects of solid soot from gaseous pollutant effects",
    guideRef: "Air Pollutants: Sources and Adverse Effects",
  },
  {
    id: "chem-environment-bm2-15",
    question:
      "Natural gas consists mainly of methane (CH₄). Which balanced symbol equation represents the complete combustion of methane in a plentiful supply of oxygen?",
    options: [
      "CH₄ + O₂ → CO₂ + 2H₂O",
      "2CH₄ + 3O₂ → 2CO + 4H₂O",
      "CH₄ + O₂ → C + 2H₂O",
      "CH₄ + 2O₂ → CO₂ + 2H₂O",
    ],
    answerIndex: 3,
    explanation:
      "Complete combustion oxidises every carbon atom fully to CO₂ and every hydrogen atom to H₂O: CH₄ + 2O₂ → CO₂ + 2H₂O (1 C, 4 H, 4 O on each side). Students commonly forget to double O₂ (writing CH₄ + O₂ → CO₂ + 2H₂O, which has only 2 O on the left versus 4 O on the right) or pick an incomplete combustion equation producing CO or C.",
    difficulty: "warmup",
    hints: [
      "Complete combustion of a hydrocarbon yields only carbon dioxide and water.",
      "Count the oxygen atoms on the right-hand side of CO₂ + 2H₂O to balance O₂ on the left.",
    ],
    strategy: "Confirm complete-combustion products (CO₂ + H₂O), then verify atom balance for C, H, and O",
    guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
  },
  {
    id: "chem-environment-bm2-16",
    question:
      "When methane burns in a restricted supply of oxygen, carbon is only partly oxidised to form carbon monoxide and water. Which balanced symbol equation represents this incomplete combustion?",
    options: [
      "2CH₄ + 3O₂ → 2CO + 4H₂O",
      "CH₄ + 2O₂ → CO + 2H₂O",
      "2CH₄ + 4O₂ → 2CO + 2H₂O",
      "CH₄ + 3O₂ → 2CO + 4H₂O",
    ],
    answerIndex: 0,
    explanation:
      "Checking atom balance for 2CH₄ + 3O₂ → 2CO + 4H₂O gives 2 C, 8 H, and 6 O on both sides (2 O in 2CO plus 4 O in 4H₂O = 6 O = 3O₂). A frequent trap is picking CH₄ + 2O₂ → CO + 2H₂O without counting oxygen atoms (4 O on the left versus only 3 O on the right).",
    difficulty: "core",
    hints: [
      "Write down the numbers of C, H, and O atoms on both sides of each candidate equation.",
      "Notice that 1 CH₄ → CO + 2H₂O requires 3 oxygen atoms (1.5 O₂), so doubling everything removes the half.",
    ],
    strategy: "Double the half-integer O₂ equation and verify C, H, and O counts",
    guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
  },
  {
    id: "chem-environment-bm2-17",
    question:
      "A student closes the air hole of a Bunsen burner burning methane, changing the roaring blue flame into a luminous yellow, sooty flame. How do the chemical products and energy output per mole of methane change?",
    options: [
      "Only carbon dioxide and water form, and more energy is released per mole of methane",
      "Sulfur dioxide and nitric oxide form, and the energy released per mole stays identical",
      "Carbon monoxide and soot particulates form, and less energy is released per mole of methane",
      "Pure hydrogen gas and oxygen form, and the flame temperature increases dramatically",
    ],
    answerIndex: 2,
    explanation:
      "Closing the air hole restricts oxygen, causing incomplete combustion. Instead of oxidising carbon fully to CO₂, it forms toxic CO and unburnt carbon soot (which glows yellow in the flame) and releases less energy per mole of fuel than complete combustion. Students sometimes wrongly think a bright yellow flame is hotter and releases more energy than a roaring blue flame.",
    difficulty: "core",
    hints: [
      "Closing the air hole cuts off oxygen — does this produce complete or incomplete combustion?",
      "Compare the energy released per mole of fuel in complete versus incomplete combustion.",
    ],
    strategy: "Connect restricted air supply to incomplete products (CO, soot) and lower energy release",
    guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
  },
  {
    id: "chem-environment-bm2-18",
    question:
      "An industrial coal furnace is redesigned with forced-air blowers so that excess oxygen guarantees 100% complete combustion of the coal. Why do the flue gases still contain sulfur dioxide?",
    options: [
      "Excess oxygen reacts with carbon dioxide in the chimney to create sulfur dioxide",
      "Complete combustion converts atmospheric nitrogen directly into sulfur dioxide gas",
      "Forced-air blowers strip sulfur atoms out of the iron walls of the furnace flue",
      "Sulfur impurities in the coal burn to sulfur dioxide regardless of how complete combustion is",
    ],
    answerIndex: 3,
    explanation:
      "Improving the oxygen supply eliminates carbon monoxide and soot (products of incomplete combustion), but sulfur impurities inside coal still oxidise via S + O₂ → SO₂ even during complete combustion. A common exam trap is thinking complete combustion removes ALL air pollutants, when it actually cannot stop SO₂ from sulfur impurities.",
    difficulty: "core",
    hints: [
      "Does sulfur dioxide come from too little oxygen, or from an impurity inside the fuel?",
      "Think about what happens to S atoms in coal when abundant O₂ is supplied.",
    ],
    strategy: "Distinguish incomplete-combustion pollutants (CO, soot) from fuel-impurity pollutants (SO₂)",
    guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
  },
  {
    id: "chem-environment-bm2-19",
    question:
      "Inside a catalytic converter, harmful exhaust gases react on a platinum-rhodium surface: 2CO + 2NO → 2CO₂ + N₂. Which statement correctly identifies the oxidation and reduction occurring?",
    options: [
      "Carbon monoxide is oxidised to carbon dioxide, while nitrogen monoxide is reduced to nitrogen",
      "Nitrogen monoxide is oxidised to nitrogen, while carbon monoxide is reduced to carbon dioxide",
      "Both carbon monoxide and nitrogen monoxide are oxidised by losing oxygen atoms simultaneously",
      "Neither gas changes oxidation state because the platinum catalyst prevents electron transfer",
    ],
    answerIndex: 0,
    explanation:
      "In terms of oxygen transfer, CO gains an oxygen atom to become CO₂ (oxidation), while NO loses its oxygen atom to become N₂ (reduction). Thus a catalytic converter simultaneously oxidises CO and reduces NOₓ into less harmful gases. A classic student trap is reversing the definitions of oxidation (gain of oxygen) and reduction (loss of oxygen).",
    difficulty: "challenge",
    hints: [
      "Track which molecule gains an oxygen atom and which molecule loses an oxygen atom.",
      "Recall: oxidation is gain of oxygen, and reduction is loss of oxygen.",
    ],
    strategy: "Apply oxygen-transfer definitions of oxidation and reduction to each reactant",
    guideRef: "Air Pollutants: Sources and Adverse Effects",
  },
  {
    id: "chem-environment-bm2-20",
    question:
      "In a catalytic converter, exhaust gases react via 2CO(g) + 2NO(g) → 2CO₂(g) + N₂(g). If 30 dm³ of nitrogen monoxide reacts completely with excess carbon monoxide at constant temperature and pressure, what TOTAL volume of gaseous products (CO₂ and N₂ combined) is formed?",
    options: [
      "15 dm³ of gaseous products",
      "30 dm³ of gaseous products",
      "60 dm³ of gaseous products",
      "45 dm³ of gaseous products",
    ],
    answerIndex: 3,
    explanation:
      "At constant temperature and pressure, gas volumes are directly proportional to molar coefficients. The ratio NO : CO₂ : N₂ is 2 : 2 : 1, so 30 dm³ of NO produces 30 dm³ of CO₂ and 15 dm³ of N₂, giving a combined product volume of 30 + 15 = 45 dm³. Students frequently stop after calculating only N₂ (15 dm³) or only CO₂ (30 dm³), or add the reactant volumes (60 dm³) instead of the products.",
    difficulty: "challenge",
    hints: [
      "Use the mole ratio NO : CO₂ : N₂ = 2 : 2 : 1 to find the volume of CO₂ and the volume of N₂ separately.",
      "Add both product volumes together — the question asks for the TOTAL volume of products.",
    ],
    strategy: "Apply gas volume ratios to each product, then sum V(CO₂) + V(N₂)",
    guideRef: "Air Pollutants: Sources and Adverse Effects",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-environment-bm3-11",
    question:
      "Clean, unpolluted rainwater has a natural pH of about 5.6 rather than neutral pH 7.0. What causes this slight natural acidity?",
    options: [
      "Atmospheric carbon dioxide naturally dissolves in rainwater to form a weakly acidic solution",
      "Atmospheric nitrogen reacts rapidly with falling raindrops to produce concentrated nitric acid",
      "Argon gas dissolves in high-altitude clouds and lowers the pH of rainwater below 6",
      "Oxygen gas splits water molecules in the air to form strong sulfuric acid droplets",
    ],
    answerIndex: 0,
    explanation:
      "Even in completely unpolluted air, atmospheric CO₂ dissolves slightly in rainwater to produce a weak acid (carbonic acid), giving a natural pH of about 5.6. Rain is only classified as acid rain when pollutants such as SO₂ and NOₓ drive its pH significantly below 5.6. Students often assume pure rainwater has pH 7.0 and wrongly blame nitrogen or oxygen.",
    difficulty: "warmup",
    hints: [
      "Which non-metal oxide is always present in clean dry air, now at about 0.04%?",
      "Non-metal oxides dissolve in water to form acidic solutions — CO₂ gives weak acidity near pH 5.6.",
    ],
    strategy: "Distinguish natural weak acidity from dissolved CO₂ (pH ~5.6) from pollutant acid rain",
    guideRef: "Acid Rain: Formation and Effects",
  },
  {
    id: "chem-environment-bm3-12",
    question:
      "Nitrogen dioxide from vehicle exhausts reacts with oxygen and rainwater in the atmosphere to form nitric acid. Which balanced equation represents this step?",
    options: [
      "NO₂ + H₂O → HNO₃ + H₂",
      "2NO₂ + O₂ + 2H₂O → 2HNO₃",
      "4NO₂ + 2H₂O → 4HNO₃ + O₂",
      "4NO₂ + O₂ + 2H₂O → 4HNO₃",
    ],
    answerIndex: 3,
    explanation:
      "Checking atom counts in 4NO₂ + O₂ + 2H₂O → 4HNO₃ confirms balance: 4 N, 4 H, and (8 + 2 + 2) = 12 O on the left match 4 N, 4 H, and 12 O on the right. A common exam trap is choosing 2NO₂ + O₂ + 2H₂O → 2HNO₃ without checking that it has 4 H and 8 O on the left versus only 2 H and 6 O on the right.",
    difficulty: "core",
    hints: [
      "Count the N, H, and O atoms on both sides of each equation carefully.",
      "Remember that atmospheric oxygen (O₂) is a reactant alongside NO₂ and H₂O, not a product.",
    ],
    strategy: "Check atom conservation for N, H, and O to select the unique balanced equation",
    guideRef: "Acid Rain: Formation and Effects",
  },
  {
    id: "chem-environment-bm3-13",
    question:
      "When acid rain lowers the pH of soils around a freshwater lake, a particular dissolved metal ion is leached into the lake water and proves especially toxic to fish. Which ion is this?",
    options: [
      "Sodium ions leached from coastal rock salt",
      "Potassium ions leached from fallen tree leaves",
      "Aluminium ions leached from acidified soils",
      "Silver ions leached from underground metal pipes",
    ],
    answerIndex: 2,
    explanation:
      "Low soil pH mobilises and leaches aluminium ions from soils into lakes and rivers, where they are highly toxic to fish and aquatic invertebrates alongside the direct harm of low pH. Students sometimes confuse toxic aluminium leaching with beneficial soil nutrients like magnesium and calcium, which are washed away from tree roots.",
    difficulty: "core",
    hints: [
      "Recall which metal ion mentioned in the acid rain guide is leached from soil at low pH and poisons fish.",
      "Distinguish the toxic metal leached into lakes from essential plant nutrients (Mg²⁺, Ca²⁺).",
    ],
    strategy: "Recall soil-leaching chemistry: aluminium ions poison aquatic life at low pH",
    guideRef: "Acid Rain: Formation and Effects",
  },
  {
    id: "chem-environment-bm3-14",
    question:
      "How does prolonged acid rain damage and weaken forests?",
    options: [
      "It coats tree bark in thick calcium sulfate so roots can no longer absorb rainwater",
      "It destroys chlorophyll by reacting directly with nitrogen gas inside the tree trunk",
      "It raises soil pH above 10, turning essential soil minerals into toxic ammonia gas",
      "It leaches essential minerals such as Mg²⁺ and Ca²⁺ from soil and SO₂ damages leaf surfaces",
    ],
    answerIndex: 3,
    explanation:
      "Acidified soil leaches away vital mineral ions such as magnesium (Mg²⁺) and calcium (Ca²⁺), starving trees of essential nutrients and weakening them, while sulfur dioxide gas directly damages leaf surfaces. A frequent trap is confusing forest soil acidification with alkaline soil damage or thinking calcium sulfate coats tree roots.",
    difficulty: "core",
    hints: [
      "Think about both what happens in the acidic soil around roots and what SO₂ does to leaves.",
      "Which essential mineral ions (including the one needed for chlorophyll) are washed away?",
    ],
    strategy: "Combine root-level mineral leaching (Mg²⁺, Ca²⁺) with direct foliar damage by SO₂",
    guideRef: "Acid Rain: Formation and Effects",
  },
  {
    id: "chem-environment-bm3-15",
    question:
      "After acid rain drops a lake's pH to 4.3, environmental agencies spread powdered lime or limestone across the water to restore a safer pH. What type of chemical reaction occurs?",
    options: [
      "Neutralisation of excess acid in the lake by the basic calcium compound",
      "Incomplete combustion of organic pollutants floating on the lake surface",
      "Thermal decomposition of calcium carbonate by cold lake water molecules",
      "Catalytic reduction of dissolved sulfuric acid into harmless nitrogen gas",
    ],
    answerIndex: 0,
    explanation:
      "Lime (calcium oxide/hydroxide) and limestone (calcium carbonate) are basic substances that react with and neutralise the excess sulfuric and nitric acids in the acidified lake, raising the pH back towards normal levels. Students sometimes confuse liming lakes (treating acid rain damage by neutralisation) with thermal decomposition, which requires intense kiln heat.",
    difficulty: "warmup",
    hints: [
      "Classify lime/limestone chemically (acidic, neutral, or basic) and match it with acidic lake water.",
      "What is the reaction between an acid and a base or carbonate called?",
    ],
    strategy: "Identify acid + basic calcium compound as a neutralisation remedy",
    guideRef: "Acid Rain: Formation and Effects",
  },
  {
    id: "chem-environment-bm3-16",
    question:
      "Without the natural greenhouse effect, Earth's average surface temperature would be around −18 °C instead of roughly +15 °C. What does this temperature difference show?",
    options: [
      "The natural greenhouse effect is solely caused by industrial coal combustion since 1800",
      "Earth's atmosphere traps incoming short-wavelength visible light before it reaches the ground",
      "The natural greenhouse effect is essential for life by keeping Earth's surface warm enough",
      "Removing all greenhouse gases from the atmosphere would make Earth's climate ideal for crops",
    ],
    answerIndex: 2,
    explanation:
      "The natural greenhouse effect raises Earth's average temperature by about 33 °C (from −18 °C to +15 °C), keeping surface water liquid and making life possible. The environmental problem is the ENHANCED greenhouse effect caused by rising human emissions, not the natural greenhouse effect itself. Many students mistakenly treat all greenhouse warming as harmful.",
    difficulty: "core",
    hints: [
      "Compare −18 °C (well below freezing) with +15 °C (liquid water across most of Earth).",
      "Distinguish the natural greenhouse effect from the human-driven enhanced greenhouse effect.",
    ],
    strategy: "Separate the life-sustaining natural greenhouse effect from human enhancement",
    guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
  },
  {
    id: "chem-environment-bm3-17",
    question:
      "Why does incoming solar energy pass largely unimpeded through greenhouse gases to warm Earth's surface, while much of the energy radiated back from Earth is absorbed by those same gases?",
    options: [
      "Solar energy travels too fast to collide with gas molecules, whereas Earth's energy moves slowly",
      "Greenhouse gases only form during night-time hours after the Sun has warmed the oceans",
      "Incoming sunlight is longer-wavelength infrared, while Earth emits short-wavelength ultraviolet",
      "Incoming sunlight is short-wavelength visible and UV, while Earth emits longer-wavelength infrared",
    ],
    answerIndex: 3,
    explanation:
      "The hot Sun emits mainly short-wavelength radiation (visible and UV), which passes through atmospheric greenhouse gases to warm Earth's surface. Earth is much cooler and radiates energy back as longer-wavelength infrared (IR) radiation, which greenhouse gas molecules absorb and re-radiate in all directions. A very common exam trap is reversing the wavelengths (claiming Earth emits UV or the Sun sends only IR).",
    difficulty: "core",
    hints: [
      "Compare the wavelength of incoming solar radiation with the wavelength of radiation emitted by Earth.",
      "Greenhouse gases specifically absorb longer-wavelength infrared radiation.",
    ],
    strategy: "Contrast short-wavelength incoming solar radiation with longer-wavelength outgoing IR",
    guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
  },
  {
    id: "chem-environment-bm3-18",
    question:
      "Alongside burning fossil fuels and deforestation, which major industrial process directly releases large amounts of carbon dioxide into the atmosphere?",
    options: [
      "Cement production, which involves heating limestone to decompose calcium carbonate",
      "Chlorination of reservoir water, which oxidises dissolved bacteria into carbon dioxide",
      "Galvanising iron sheets, which dips hot steel beams into molten zinc baths",
      "Electroplating steel cans with tin, which passes electric current through tin salt solutions",
    ],
    answerIndex: 0,
    explanation:
      "Cement production is one of the major human sources of atmospheric CO₂ because heating limestone thermally decomposes calcium carbonate (CaCO₃ → CaO + CO₂). Students frequently remember fossil fuels and deforestation while overlooking cement manufacture as a distinct industrial CO₂ source.",
    difficulty: "core",
    hints: [
      "Recall the three main human sources of CO₂ listed under greenhouse gases in the guide.",
      "Think of a construction material made by heating limestone (CaCO₃) in a kiln.",
    ],
    strategy: "Link cement production to thermal decomposition of CaCO₃ releasing CO₂",
    guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
  },
  {
    id: "chem-environment-bm3-19",
    question:
      "A gas-fired power station is fitted with carbon capture and storage (CCS) technology. How does CCS help reduce the enhanced greenhouse effect?",
    options: [
      "It replaces methane fuel with hydrogen peroxide so no carbon enters the combustion chamber",
      "It converts carbon dioxide into liquid methane and vents it safely into the upper atmosphere",
      "It traps carbon dioxide from exhaust gases before it can enter the atmosphere and stores it",
      "It mixes powdered limestone with exhaust smoke so the power station produces oxygen instead",
    ],
    answerIndex: 2,
    explanation:
      "Carbon capture and storage (CCS) captures CO₂ directly from power-station waste gases before release and stores it securely (such as in deep geological formations) so it cannot accumulate in the atmosphere. Students often confuse CCS (capturing CO₂ to combat climate change) with flue-gas desulfurisation (removing SO₂ to prevent acid rain).",
    difficulty: "challenge",
    hints: [
      "Read the name carefully: 'capture' and 'storage' tell you what happens to the CO₂.",
      "Does CCS prevent CO₂ from being formed, or prevent it from entering the atmosphere?",
    ],
    strategy: "Distinguish CCS (capturing CO₂ after combustion) from renewables (avoiding combustion) and FGD (SO₂)",
    guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
  },
  {
    id: "chem-environment-bm3-20",
    question:
      "Acid rain containing 0.49 g of sulfuric acid (H₂SO₄) reacts completely with excess calcium carbonate (CaCO₃) on a limestone statue: CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂. What mass of calcium carbonate is dissolved? (Mr: H₂SO₄ = 98, CaCO₃ = 100)",
    options: [
      "0.25 g of calcium carbonate",
      "0.49 g of calcium carbonate",
      "1.00 g of calcium carbonate",
      "0.50 g of calcium carbonate",
    ],
    answerIndex: 3,
    explanation:
      "First calculate moles of H₂SO₄: n = 0.49 / 98 = 0.0050 mol. From the balanced equation, the mole ratio of CaCO₃ to H₂SO₄ is 1:1, so 0.0050 mol of CaCO₃ reacts. Its mass is 0.0050 × 100 = 0.50 g. A classic exam error is assuming a 1:1 mole ratio means equal masses (picking 0.49 g) instead of converting through Mr.",
    difficulty: "challenge",
    hints: [
      "Convert 0.49 g of H₂SO₄ into moles using moles = mass ÷ Mr (Mr = 98).",
      "Use the 1:1 ratio in the balanced equation, then multiply moles by Mr(CaCO₃) = 100.",
    ],
    strategy: "Mass H₂SO₄ → moles H₂SO₄ → 1:1 mole ratio → mass CaCO₃",
    guideRef: "Acid Rain: Formation and Effects",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-environment-bm4-11",
    question:
      "Both aluminium and iron react with oxygen in air to form metal oxides, yet an exposed iron beam keeps corroding until it is eaten away while aluminium resists further corrosion. Why?",
    options: [
      "Hydrated iron(III) oxide is flaky and falls off, continually exposing fresh iron to oxygen and water",
      "Aluminium cannot react with oxygen at room temperature, so no oxide ever forms on its surface",
      "Iron oxide is a soluble liquid that immediately evaporates into the atmosphere during dry weather",
      "Hydrated iron(III) oxide reacts with atmospheric nitrogen to drill deep holes into the steel",
    ],
    answerIndex: 0,
    explanation:
      "Aluminium forms a tough, airtight oxide layer that seals and protects the metal beneath. By contrast, rust (hydrated iron(III) oxide) is orange-brown and flaky: it peels away, constantly exposing fresh underlying iron to oxygen and water until the metal is destroyed. Students often mistakenly believe aluminium does not oxidise at all.",
    difficulty: "warmup",
    hints: [
      "Compare the physical structure of aluminium oxide with the flaky nature of orange-brown rust.",
      "What happens to the iron underneath once a layer of rust flakes off?",
    ],
    strategy: "Contrast protective adherent oxide layers with flaky, non-protective rust",
    guideRef: "Rusting of Iron and Its Prevention",
  },
  {
    id: "chem-environment-bm4-12",
    question:
      "In a rusting investigation, an iron nail is sealed inside a dry test tube containing air and a layer of solid anhydrous calcium chloride at the bottom. After two weeks the nail has not rusted. What is the role of the anhydrous calcium chloride?",
    options: [
      "It reacts with iron to coat the nail surface in a waterproof layer of sacrificial calcium",
      "It removes all dissolved oxygen from the air inside the tube by rapid combustion",
      "It neutralises acidic carbon dioxide so the air inside the tube stays at neutral pH 7",
      "It acts as a drying agent to absorb water vapour, showing oxygen alone cannot cause rusting",
    ],
    answerIndex: 3,
    explanation:
      "Anhydrous calcium chloride is a drying agent that absorbs any water vapour from the air inside the sealed tube. Because oxygen is still present while water is absent and no rust forms, the test proves water is essential for rusting. A frequent exam trap is confusing anhydrous calcium chloride (removes water) with boiling + oil (removes oxygen).",
    difficulty: "core",
    hints: [
      "Recall the word 'anhydrous' — what substance does an anhydrous drying agent absorb?",
      "Which of the two rusting ingredients remains in the tube, and which one has been removed?",
    ],
    strategy: "Identify which single variable (water vs oxygen) is eliminated in each test tube",
    guideRef: "Rusting of Iron and Its Prevention",
  },
  {
    id: "chem-environment-bm4-13",
    question:
      "Why do steel car bodies rust noticeably faster in coastal towns or on winter roads spread with grit salt than in dry inland areas?",
    options: [
      "Dissolved salt replaces water as the main chemical reactant inside hydrated iron(III) oxide",
      "Salt crystals chemically dissolve iron metal even when no oxygen or moisture is present",
      "Dissolved salt is not essential for rusting, but it significantly speeds up the rusting process",
      "Coastal winds contain twice as much atmospheric oxygen as air found in inland regions",
    ],
    answerIndex: 2,
    explanation:
      "Only oxygen and water are required for iron to rust, but dissolved salt (and acids) act as electrolytes that greatly accelerate the rate of oxidation. A very common exam misconception is stating that salt is REQUIRED for rusting — iron rusts readily in pure rainwater and air, just slower than in salty water.",
    difficulty: "core",
    hints: [
      "Can iron rust in ordinary tap water without any salt present?",
      "Distinguish substances that are ESSENTIAL for rusting from substances that SPEED IT UP.",
    ],
    strategy: "Separate essential reactants (O₂ + H₂O) from rate accelerators (salt, acid)",
    guideRef: "Rusting of Iron and Its Prevention",
  },
  {
    id: "chem-environment-bm4-14",
    question:
      "A tin-plated steel food can and a galvanised (zinc-coated) steel bucket both receive a deep scratch exposing the iron underneath to rain and air. What happens at each scratch?",
    options: [
      "Both containers stay completely rust-free because tin and zinc are both more reactive than iron",
      "The galvanised bucket rusts rapidly while the tin can resists rust because tin sacrifices itself",
      "Both containers rust at the exact same rapid rate once any metal coating has been broken",
      "The tin can rusts rapidly because tin is less reactive than iron, while the zinc bucket resists rust",
    ],
    answerIndex: 3,
    explanation:
      "Tin is less reactive than iron, so tin plating works strictly as a barrier; once scratched, the more reactive iron is oxidised quickly and rusts rapidly. Zinc is more reactive than iron, so galvanising still gives sacrificial protection even after scratching because zinc oxidises in preference to iron. Students often mistakenly assume ALL metal coatings give sacrificial protection.",
    difficulty: "challenge",
    hints: [
      "Compare the positions of zinc, iron, and tin in the reactivity series.",
      "Which coating metal oxidises in preference to iron, and which coating metal is less reactive than iron?",
    ],
    strategy: "Use the reactivity order Zn > Fe > Sn to predict behaviour at a broken coating",
    guideRef: "Rusting of Iron and Its Prevention",
  },
  {
    id: "chem-environment-bm4-15",
    question:
      "Surgical instruments and kitchen cutlery are usually made from stainless steel rather than painted mild steel. How does stainless steel prevent rusting?",
    options: [
      "Iron is alloyed with chromium and nickel to produce a rust-resistant material throughout",
      "Mild steel is dipped into molten zinc to give a thick sacrificial surface coating",
      "Mild steel is sealed in plastic film so moisture can never contact the metal blades",
      "Iron is cooled in anhydrous calcium chloride to remove all traces of internal oxygen",
    ],
    answerIndex: 0,
    explanation:
      "Stainless steel is an alloy made by mixing iron with chromium and nickel; it resists rusting throughout its bulk without needing paint or sacrificial blocks, making it ideal for cutlery and surgical tools despite its higher cost. Students sometimes confuse alloying (stainless steel) with electroplating or galvanising (surface coatings).",
    difficulty: "warmup",
    hints: [
      "Think about whether stainless steel relies on a surface coating or on mixing elements together.",
      "Recall which two metals are alloyed with iron to make stainless steel.",
    ],
    strategy: "Distinguish bulk alloying (Fe + Cr + Ni) from surface barriers and sacrificial coatings",
    guideRef: "Rusting of Iron and Its Prevention",
  },
  {
    id: "chem-environment-bm4-16",
    question:
      "Farmers spread NPK fertilisers on crop fields to improve yields. Which three elements does NPK stand for, and which one is most frequently deficient in agricultural soils?",
    options: [
      "Nickel, phosphorus, and krypton; phosphorus is most frequently deficient in soils",
      "Nitrogen, platinum, and potassium; potassium is most frequently deficient in soils",
      "Neon, phosphorus, and potassium; phosphorus is most frequently deficient in soils",
      "Nitrogen, phosphorus, and potassium; nitrogen is most frequently deficient in soils",
    ],
    answerIndex: 3,
    explanation:
      "NPK stands for nitrogen (N), phosphorus (P), and potassium (K) — the three essential plant nutrients supplied by compound fertilisers. Nitrogen is the nutrient most often lacking in agricultural soils, explaining why nitrogen-rich fertilisers like ammonium nitrate and urea are used so extensively. A common trap is misreading K (potassium) or picking phosphorus as the most deficient element.",
    difficulty: "warmup",
    hints: [
      "Match each chemical symbol N, P, and K to its element name (remember K comes from kalium).",
      "Recall why ammonium nitrate, ammonium sulfate, and urea are the most widely used fertilisers.",
    ],
    strategy: "Decode chemical symbols N, P, K and link soil deficiency to nitrogen fertilisers",
    guideRef: "Fertilisers and Eutrophication",
  },
  {
    id: "chem-environment-bm4-17",
    question:
      "In the late stages of severe eutrophication, dissolved oxygen crashes to near zero and anaerobic bacteria decompose the remaining dead organic matter. Which two gases does this anaerobic decomposition give off, one of which makes the water smell of rotten eggs?",
    options: [
      "Methane and hydrogen sulfide",
      "Nitrogen and pure argon gas",
      "Oxygen and ozone gas",
      "Helium and chlorine gas",
    ],
    answerIndex: 0,
    explanation:
      "Once aerobic bacteria deplete dissolved oxygen and aquatic animals suffocate, anaerobic decomposition takes over, generating methane (CH₄) and foul-smelling hydrogen sulfide (H₂S), leaving the water stagnant and biologically dead. Students often stop their revision at fish suffocation and forget this final anaerobic stage.",
    difficulty: "core",
    hints: [
      "Think about gases produced by anaerobic decay in oxygen-free, stagnant mud and water.",
      "One is a flammable greenhouse gas and the other smells strongly of rotten eggs.",
    ],
    strategy: "Recall the final anaerobic step of eutrophication following deoxygenation",
    guideRef: "Fertilisers and Eutrophication",
  },
  {
    id: "chem-environment-bm4-18",
    question:
      "To protect nearby rivers from eutrophication, farmers often plant dense vegetation buffer strips along the edges of fertilised fields. How do these buffer strips reduce water pollution?",
    options: [
      "They release chlorine gas into rainwater to sterilise fertiliser nitrates before run-off",
      "They shade the river completely so fish stop needing dissolved oxygen to respire",
      "They chemically convert nitrate ions into insoluble limestone blocks along the riverbank",
      "They absorb excess nitrates and phosphates from agricultural run-off before it enters rivers",
    ],
    answerIndex: 3,
    explanation:
      "Buffer strips of grass, shrubs, and trees slow surface run-off and take up excess dissolved nitrates and phosphates through their roots before those nutrients can wash into waterways and trigger algal blooms. Using buffer strips alongside careful timing and slow-release fertilisers are key prevention methods. Students sometimes mistakenly think plants neutralise fertiliser chemically rather than absorbing it as nutrients.",
    difficulty: "core",
    hints: [
      "What do living roots in a strip of grass and shrubs naturally absorb from passing soil water?",
      "Think about intercepting excess nitrates and phosphates before they reach the stream.",
    ],
    strategy: "Link buffer-strip plant uptake directly to preventing nutrient leaching into waterways",
    guideRef: "Fertilisers and Eutrophication",
  },
  {
    id: "chem-environment-bm4-19",
    question:
      "Besides photosynthesis by green plants, which other natural process in the carbon cycle removes carbon dioxide from the atmosphere?",
    options: [
      "Aerobic respiration carried out by animals and soil microorganisms",
      "Combustion of natural timber and dry vegetation during forest fires",
      "Decomposition of dead plant and animal remains by bacteria and fungi",
      "Dissolving of carbon dioxide into ocean seawater where it can form carbonates",
    ],
    answerIndex: 3,
    explanation:
      "Carbon dioxide is slightly soluble in water, so the oceans act as a major natural carbon sink by dissolving atmospheric CO₂ and forming dissolved carbonate ions. Respiration, combustion, and microbial decomposition all ADD carbon dioxide to the air rather than removing it. A common mistake is thinking photosynthesis is the ONLY natural removal pathway.",
    difficulty: "core",
    hints: [
      "Check which processes ADD CO₂ to the air and eliminate all three of them.",
      "Think about how Earth's oceans interact physically and chemically with atmospheric CO₂.",
    ],
    strategy: "Eliminate CO₂-releasing processes and identify the ocean dissolution sink",
    guideRef: "The Carbon Cycle",
  },
  {
    id: "chem-environment-bm4-20",
    question:
      "Which equation represents a non-biological, non-combustion process in the carbon cycle that transfers carbon directly from a rock store into the atmosphere?",
    options: [
      "CaCO₃ → CaO + CO₂, thermal decomposition of limestone in a kiln",
      "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, photosynthesis in green plant leaves",
      "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O, cellular respiration in living animals",
      "CH₄ + 2O₂ → CO₂ + 2H₂O, complete combustion of natural gas fuel",
    ],
    answerIndex: 0,
    explanation:
      "Limestone (CaCO₃) is a major geological rock carbon store; heating it in a kiln causes thermal decomposition (CaCO₃ → CaO + CO₂), releasing CO₂ to the atmosphere without burning fuel or involving living organisms. Students often fail to read both constraints ('non-biological' rules out respiration and photosynthesis; 'non-combustion' rules out burning methane).",
    difficulty: "challenge",
    hints: [
      "Apply both filters in the question: NOT biological and NOT combustion.",
      "Which reactant represents a carbonate rock reservoir of carbon?",
    ],
    strategy: "Filter candidates by process type (thermal decomposition) and reservoir (rock → air)",
    guideRef: "The Carbon Cycle",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-environment-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied scenarios, experimental error analysis, and quantitative problems across water, air, pollutants, and rusting.",
    questions: [
      {
        id: "chem-environment-bm5-01",
        question:
          "A student adds a few drops of four different colourless liquids to separate dishes of white anhydrous copper(II) sulfate: vinegar (aqueous ethanoic acid), salty water, pure ethanol, and distilled water. Which liquids turn the powder blue?",
        options: [
          "Distilled water only, because dissolved solutes block the colour change",
          "Distilled water and pure ethanol only, because both are pure compounds",
          "Vinegar, salty water, and distilled water, because all three contain water",
          "All four liquids, because any colourless liquid hydrates copper(II) sulfate",
        ],
        answerIndex: 2,
        explanation:
          "Anhydrous copper(II) sulfate tests strictly for the PRESENCE of water, not purity. Vinegar (aqueous acid), salty water, and distilled water all contain H₂O molecules and turn the white powder blue, whereas pure ethanol contains no water so the powder stays white. A classic trap is assuming only pure distilled water gives a positive chemical test.",
        difficulty: "warmup",
        hints: [
          "Does the anhydrous copper(II) sulfate test detect purity, or simply whether water is present?",
          "Identify which of the four liquids actually contain water molecules.",
        ],
        strategy: "Check each sample for water content rather than chemical purity",
        guideRef: "Testing for Water and Its Purity",
      },
      {
        id: "chem-environment-bm5-02",
        question:
          "Before collecting a gas produced in a laboratory reaction, a student directs the gas stream over a strip of dry cobalt(II) chloride paper. The paper rapidly changes from blue to pink. What does this confirm?",
        options: [
          "The gas stream contains moisture (water vapour)",
          "The gas stream is pure, dry hydrogen gas",
          "The gas stream is strongly acidic sulfur dioxide",
          "The gas stream consists solely of inert argon gas",
        ],
        answerIndex: 0,
        explanation:
          "Dry cobalt(II) chloride paper is blue and turns pink on contact with liquid water or water vapour, making it a fast indicator for detecting moisture in a gas stream. Students sometimes confuse cobalt(II) chloride paper with blue litmus paper, which turns red (not pink) in acidic gases like SO₂.",
        difficulty: "core",
        hints: [
          "Recall what cobalt(II) chloride paper is specifically designed to detect.",
          "Do not confuse cobalt(II) chloride paper (blue → pink with water) with litmus paper (acid test).",
        ],
        strategy: "Match the blue-to-pink reagent specifically to moisture detection",
        guideRef: "Testing for Water and Its Purity",
      },
      {
        id: "chem-environment-bm5-03",
        question:
          "Four colourless aqueous liquids are tested at 1 atm pressure: Sample W melts at −3 °C and boils at 102 °C; Sample X melts at 0 °C and boils at 100 °C; Sample Y melts at 2 °C and boils at 104 °C; Sample Z melts at −1 °C and boils at 97 °C. Which samples behave as pure water and salty water respectively?",
        options: [
          "Sample Y is pure water, while Sample Z shows the pattern of salty water",
          "Sample X is pure water, while Sample Y shows the pattern of salty water",
          "Sample Z is pure water, while Sample W shows the pattern of salty water",
          "Sample X is pure water, while Sample W shows the pattern of salty water",
        ],
        answerIndex: 3,
        explanation:
          "Pure water has sharp constants of m.p. 0 °C and b.p. 100 °C at 1 atm (Sample X). Dissolved salt BOTH depresses the melting point below 0 °C AND elevates the boiling point above 100 °C, matching Sample W (−3 °C and 102 °C). Students often fall for Sample Y (raised m.p.) or Sample Z (lowered b.p.) by forgetting that impurities push the two temperatures in opposite directions.",
        difficulty: "core",
        hints: [
          "Pure water must match BOTH exact fixed points: 0 °C and 100 °C.",
          "Check which other sample has BOTH a melting point below 0 °C and a boiling point above 100 °C.",
        ],
        strategy: "Apply both rules simultaneously: impurities lower m.p. and raise b.p.",
        guideRef: "Testing for Water and Its Purity",
      },
      {
        id: "chem-environment-bm5-04",
        question:
          "At a municipal water treatment works, reservoir water is passed through sand-and-gravel filtration beds BEFORE chlorination rather than after. What is the main advantage of this order?",
        options: [
          "Sand filtration dissolves extra chlorine gas directly from the atmosphere into the water",
          "Removing suspended solids first leaves clear water so controlled chlorine kills pathogens effectively",
          "Sand filtration kills all viruses first so chlorine only needs to remove large gravel stones",
          "Chlorine would chemically dissolve the sand grains into toxic silicon gas if added first",
        ],
        answerIndex: 1,
        explanation:
          "Filtration removes suspended mud, debris, and larger microorganisms first, producing clear water so a carefully controlled low dose of chlorine can effectively oxidise and kill remaining bacteria without being wasted on organic debris or forming excess by-products. Students often forget that filtration removes solids while chlorination sterilises clear water.",
        difficulty: "core",
        hints: [
          "Think about what would happen if chlorine were added to muddy, debris-filled reservoir water.",
          "Recall the separate purpose of stage 1 (filtration) and stage 2 (chlorination).",
        ],
        strategy: "Match physical solid removal (stage 1) to effective chemical disinfection (stage 2)",
        guideRef: "Treatment of the Domestic Water Supply",
      },
      {
        id: "chem-environment-bm5-05",
        question:
          "In the oxygen-fraction experiment starting with 100 cm³ of dry air over heated excess copper, a student reads the final gas volume immediately while the apparatus is still hot instead of letting it cool to room temperature. How does this error affect the calculated percentage of oxygen?",
        options: [
          "The hot gas has shrunk, making the final volume too low and the oxygen percentage too high",
          "Temperature does not affect gas volume, so the calculated oxygen percentage stays exact",
          "The hot gas is expanded, making the final volume too high and the oxygen percentage too low",
          "Hot copper releases oxygen back into the syringe, doubling the original 100 cm³ volume",
        ],
        answerIndex: 2,
        explanation:
          "Gases expand when heated, so reading the syringe while hot gives a larger remaining volume (for example 86 cm³ instead of 79 cm³). Subtracting from 100 cm³ then gives a smaller apparent volume of oxygen used (14% instead of 21%), so the calculated oxygen percentage is too low. A common exam trap is thinking a higher reading means a higher oxygen percentage, forgetting you subtract the reading from 100 cm³.",
        difficulty: "challenge",
        hints: [
          "What happens to the volume of a trapped gas when it is hot compared to room temperature?",
          "Remember: % oxygen = (initial volume − final volume) ÷ initial volume × 100%.",
        ],
        strategy: "Trace thermal expansion → larger final volume → smaller difference → lower % O₂",
        guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
      },
      {
        id: "chem-environment-bm5-06",
        question:
          "A student pushes 100 cm³ of clean dry air repeatedly over heated copper, then lets the apparatus cool completely. However, the student accidentally used too little copper, so all the copper turned black before all the oxygen reacted. Which final volume reading is most plausible?",
        options: [
          "88 cm³, because some unreacted oxygen remains alongside the nitrogen and argon",
          "79 cm³, because copper acts as a catalyst and never gets used up in the reaction",
          "65 cm³, because insufficient copper forces nitrogen to react with the glass tube",
          "21 cm³, because only the oxygen remains while the nitrogen is absorbed by black CuO",
        ],
        answerIndex: 0,
        explanation:
          "With excess copper, all ~21 cm³ of oxygen reacts, shrinking 100 cm³ of air down to ~79 cm³. If copper is the limiting reactant, less than 21 cm³ of oxygen is removed, so more than 79 cm³ of gas (such as 88 cm³) remains at the end. Students often mistakenly treat copper as a catalyst (picking 79 cm³) or pick 21 cm³ (the volume of oxygen rather than leftover air).",
        difficulty: "challenge",
        hints: [
          "Copper is a reactant in 2Cu + O₂ → 2CuO, not a catalyst — what happens if it runs out early?",
          "If LESS oxygen is removed from 100 cm³, will the remaining volume be larger or smaller than 79 cm³?",
        ],
        strategy: "Recognise copper as limiting reactant → incomplete O₂ removal → final volume between 79 and 100 cm³",
        guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
      },
      {
        id: "chem-environment-bm5-07",
        question:
          "A sealed flask contains 500 cm³ of clean dry air. Approximately what volumes of nitrogen (N₂) and carbon dioxide (CO₂) are present inside the flask?",
        options: [
          "390 cm³ of nitrogen and 20 cm³ of carbon dioxide",
          "390 cm³ of nitrogen and 0.2 cm³ of carbon dioxide",
          "105 cm³ of nitrogen and 5.0 cm³ of carbon dioxide",
          "390 cm³ of nitrogen and 5.0 cm³ of carbon dioxide",
        ],
        answerIndex: 1,
        explanation:
          "Clean dry air is ~78% N₂ and ~0.04% CO₂. Therefore, V(N₂) = 0.78 × 500 = 390 cm³, and V(CO₂) = (0.04 / 100) × 500 = 0.0004 × 500 = 0.2 cm³. The most frequent student trap is calculating 4% of 500 (20 cm³) instead of 0.04%, or confusing CO₂ with argon at 1% (5.0 cm³).",
        difficulty: "core",
        hints: [
          "Recall the percentages of N₂ (~78%) and CO₂ (~0.04%) in clean dry air.",
          "Convert 0.04% to a decimal by dividing by 100 (0.0004) before multiplying by 500 cm³.",
        ],
        strategy: "Convert percentages carefully (78% = 0.78; 0.04% = 0.0004) before multiplying by 500",
        guideRef: "Composition of Clean Dry Air",
      },
      {
        id: "chem-environment-bm5-08",
        question:
          "Suppose oil refineries successfully removed 100% of sulfur compounds from petrol. Why would petrol car engines STILL emit oxides of nitrogen (NOₓ) into the air?",
        options: [
          "Refining petrol replaces every removed sulfur atom with two reactive nitrogen atoms",
          "Catalytic converters generate extra oxides of nitrogen whenever sulfur is absent from fuel",
          "Petrol hydrocarbons decompose directly into nitrogen gas during complete combustion",
          "The nitrogen and oxygen that form NOₓ come from atmospheric air entering the hot engine",
        ],
        answerIndex: 3,
        explanation:
          "Sulfur dioxide comes from sulfur impurities inside the fuel, so desulfurising fuel eliminates SO₂. By contrast, NOₓ forms when atmospheric N₂ and O₂ drawn into the engine react at high combustion temperatures (N₂ + O₂ → 2NO), so fuel purity cannot stop NOₓ formation. Students commonly confuse the origin of S (fuel impurity) with the origin of N (air).",
        difficulty: "core",
        hints: [
          "Where do the nitrogen and oxygen atoms in NO and NO₂ actually come from?",
          "Contrast fuel-impurity pollution (SO₂) with high-temperature air-reaction pollution (NOₓ).",
        ],
        strategy: "Trace the atomic origin: S from fuel vs N₂ and O₂ from intake air",
        guideRef: "Air Pollutants: Sources and Adverse Effects",
      },
      {
        id: "chem-environment-bm5-09",
        question:
          "Inside a hot car engine, nitrogen and oxygen first react to form nitrogen monoxide (NO). Once NO leaves the exhaust pipe into the open air, which reaction converts it into nitrogen dioxide (NO₂)?",
        options: [
          "NO + H₂O → NO₂ + H₂, reduction by atmospheric water vapour",
          "2NO + O₂ → 2NO₂, further oxidation by atmospheric oxygen",
          "2NO + N₂ → 2NO₂, combination with unreactive atmospheric nitrogen",
          "NO + CO → NO₂ + C, reaction with soot particles in sunlight",
        ],
        answerIndex: 1,
        explanation:
          "Nitrogen monoxide (NO) released from engines is further oxidised by oxygen in the atmosphere to form brown, acidic nitrogen dioxide: 2NO + O₂ → 2NO₂ (2 N and 4 O on each side). NO₂ then reacts with water and oxygen to form nitric acid in rain. Students sometimes pick unbalanced reactions or forget that O₂ from air drives the conversion from NO to NO₂.",
        difficulty: "core",
        hints: [
          "Compare the formulas NO and NO₂ — what element is added to turn NO into NO₂?",
          "Check atom balance for both nitrogen and oxygen on each side of the equation.",
        ],
        strategy: "Recognise NO → NO₂ as simple oxidation by O₂ and confirm balanced stoichiometry",
        guideRef: "Air Pollutants: Sources and Adverse Effects",
      },
      {
        id: "chem-environment-bm5-10",
        question:
          "Fitting catalytic converters to all petrol cars sharply cuts carbon monoxide and oxides of nitrogen emissions, yet fails to stop petrol cars contributing to the enhanced greenhouse effect. Why?",
        options: [
          "Catalytic converters convert exhaust carbon dioxide into far more potent methane gas",
          "Platinum and rhodium catalysts continuously release stored carbon dioxide as they wear down",
          "Catalytic converters turn CO into CO₂ and do not reduce the CO₂ from burning hydrocarbons",
          "Catalytic converters destroy stratospheric ozone, which lets extra infrared heat reach Earth",
        ],
        answerIndex: 2,
        explanation:
          "A catalytic converter runs 2CO + 2NO → 2CO₂ + N₂, turning toxic CO into CO₂, while complete combustion of petrol already emits huge amounts of CO₂ — a greenhouse gas. Thus catalytic converters tackle local toxicity, smog, and acid rain, not climate change. A very common exam trap is listing catalytic converters as a strategy to stop global warming.",
        difficulty: "challenge",
        hints: [
          "Look at the products of the catalytic converter equation: 2CO + 2NO → 2CO₂ + N₂.",
          "Is CO₂ removed by a catalytic converter, or produced by it alongside normal hydrocarbon combustion?",
        ],
        strategy: "Check catalytic converter products against the list of greenhouse gases",
        guideRef: "Air Pollutants: Sources and Adverse Effects",
      },
      {
        id: "chem-environment-bm5-11",
        question:
          "Sulfur dioxide emitted from coal-fired power stations is oxidised in the atmosphere to sulfur trioxide before dissolving in rain to produce sulfuric acid. Which balanced equation shows this atmospheric oxidation?",
        options: [
          "2SO₂ + O₂ → 2SO₃",
          "SO₂ + O₂ → SO₃",
          "SO₂ + H₂O → SO₃ + H₂",
          "2SO₂ + 2O₂ → 2SO₃",
        ],
        answerIndex: 0,
        explanation:
          "Counting atoms in 2SO₂ + O₂ → 2SO₃ confirms 2 S and (4 + 2) = 6 O on the left matching 2 S and 6 O on the right. A frequent slip is picking SO₂ + O₂ → SO₃ without counting oxygen atoms (4 O on the left versus 3 O on the right). ‘SO₂ + H₂O → SO₃ + H₂’ also has equal numbers of atoms, but it is not what happens: the SO₂ is oxidised by oxygen from the air, not by water.",
        difficulty: "core",
        hints: [
          "Write down the number of sulfur and oxygen atoms on both sides of each equation.",
          "One SO₂ needs half an O₂ molecule to become SO₃, so double the whole equation.",
        ],
        strategy: "Verify S and O atom conservation across all four candidate equations",
        guideRef: "Acid Rain: Formation and Effects",
      },
      {
        id: "chem-environment-bm5-12",
        question:
          "Acid rain causes visible long-term damage to both marble statues and exposed steel bridges. How do the chemical effects on marble and steel compare?",
        options: [
          "Acid rain turns marble into protective aluminium oxide and coats steel in inert limestone",
          "Acid rain dissolves steel bridges into calcium sulfate while leaving marble completely untouched",
          "Acid rain cools both materials below 0 °C so freezing water cracks them without chemical reaction",
          "Acid rain dissolves marble via an acid–carbonate reaction and accelerates corrosion of steel",
        ],
        answerIndex: 3,
        explanation:
          "Marble and limestone consist of calcium carbonate (CaCO₃), which reacts chemically with acids in rain (e.g. CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂) and erodes away. Meanwhile, acids accelerate the corrosion (rusting) of metals such as iron and steel. Students often remember limestone erosion but forget that acid rain also speeds up metal corrosion.",
        difficulty: "core",
        hints: [
          "Recall what chemical compound marble is made of and how it reacts with acids.",
          "Recall from both the acid rain and rusting sections how acid affects metal corrosion.",
        ],
        strategy: "Pair acid–carbonate dissolution of CaCO₃ with acid-accelerated metal corrosion",
        guideRef: "Acid Rain: Formation and Effects",
      },
      {
        id: "chem-environment-bm5-13",
        question:
          "In addition to digestion in cattle and flooded rice paddies, which two other sources release significant amounts of methane (CH₄) into the atmosphere?",
        options: [
          "Catalytic converters in cars and flue-gas desulfurisation units in power stations",
          "Decomposition of organic waste in landfill sites and leaks from natural gas infrastructure",
          "Complete combustion of low-sulfur diesel and thermal decomposition of limestone in kilns",
          "Sand-and-gravel water filtration beds and galvanising tanks in steel factories",
        ],
        answerIndex: 1,
        explanation:
          "Methane is released both naturally and through human activity by anaerobic decomposition of organic matter in landfills and wetlands, enteric fermentation in cattle, rice paddies, and leaks from natural gas pipes and extraction infrastructure. A common trap is confusing methane sources with limestone kilns or combustion, which emit CO₂ rather than CH₄.",
        difficulty: "core",
        hints: [
          "Remember that natural gas itself consists mainly of methane (CH₄).",
          "Where does anaerobic breakdown of buried household organic rubbish take place?",
        ],
        strategy: "Link CH₄ to anaerobic organic decay (landfill/wetlands) and unburnt natural gas leaks",
        guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
      },
      {
        id: "chem-environment-bm5-14",
        question:
          "A student writes: 'Global warming happens because carbon dioxide destroys the ozone layer, allowing more ultraviolet light to reach Earth's surface.' What is chemically wrong with this explanation?",
        options: [
          "Greenhouse gases warm Earth by absorbing and re-radiating outgoing infrared, not via ozone depletion",
          "Carbon dioxide does destroy the ozone layer, but ozone depletion cools the Earth instead of warming it",
          "Global warming is caused by nitrogen and oxygen blocking visible sunlight from leaving space",
          "Ultraviolet light cannot pass through Earth's atmosphere even when the ozone layer is thin",
        ],
        answerIndex: 0,
        explanation:
          "At IGCSE, the enhanced greenhouse effect is entirely separate from ozone depletion: greenhouse gases such as CO₂ and CH₄ absorb longer-wavelength infrared radiation emitted by Earth's surface and re-radiate it back towards Earth. Confusing global warming with holes in the ozone layer is one of the most frequent mark-losing misconceptions in GCSE Chemistry.",
        difficulty: "challenge",
        hints: [
          "Does the greenhouse effect involve ozone destruction and extra UV, or trapping outgoing IR?",
          "Recall the exact radiation mechanism taught in the greenhouse effect section.",
        ],
        strategy: "Separate greenhouse IR trapping from the unrelated ozone-depletion misconception",
        guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
      },
      {
        id: "chem-environment-bm5-15",
        question:
          "Which row gives the correct chemical formulas for all three common nitrogen fertilisers named in the study guide: ammonium nitrate, ammonium sulfate, and urea?",
        options: [
          "NH₃NO₃, NH₄SO₄, and CO(NH₃)₂",
          "NH₄NO₂, (NH₄)₂SO₃, and CH₄N₂O₂",
          "NH₄NO₃, NH₄(SO₄)₂, and CO(NH₂)",
          "NH₄NO₃, (NH₄)₂SO₄, and CO(NH₂)₂",
        ],
        answerIndex: 3,
        explanation:
          "The ammonium ion is NH₄⁺, nitrate is NO₃⁻ (giving NH₄NO₃), and sulfate is SO₄²⁻ (requiring two NH₄⁺ ions to balance charge, giving (NH₄)₂SO₄). Urea has the formula CO(NH₂)₂. A typical student mistake is writing NH₄SO₄ without balancing the 2− charge of sulfate, or writing NH₃ instead of NH₄⁺.",
        difficulty: "core",
        hints: [
          "Balance ion charges carefully: NH₄⁺ has a +1 charge, NO₃⁻ is −1, and SO₄²⁻ is −2.",
          "Check how many NH₄⁺ ions are needed to balance one SO₄²⁻ ion, then confirm urea is CO(NH₂)₂.",
        ],
        strategy: "Verify ionic charge balance for ammonium salts and exact molecular formula of urea",
        guideRef: "Fertilisers and Eutrophication",
      },
      {
        id: "chem-environment-bm5-16",
        question:
          "Ammonium nitrate (NH₄NO₃) is widely applied to agricultural soils. What is the percentage by mass of nitrogen in NH₄NO₃? (Ar: N = 14, H = 1, O = 16)",
        options: [
          "17.5% nitrogen by mass",
          "35.0% nitrogen by mass",
          "28.0% nitrogen by mass",
          "46.7% nitrogen by mass",
        ],
        answerIndex: 1,
        explanation:
          "First find Mr(NH₄NO₃) = 14 + 4(1) + 14 + 3(16) = 80. Notice there are TWO nitrogen atoms in the formula (one in NH₄⁺ and one in NO₃⁻), giving total nitrogen mass = 2 × 14 = 28. Thus % N = (28 ÷ 80) × 100% = 35.0%. The number-one exam trap is counting only one N atom and getting 17.5%.",
        difficulty: "challenge",
        hints: [
          "Look closely at NH₄NO₃ — how many nitrogen atoms appear in the whole formula?",
          "Calculate Mr = 14 + 4 + 14 + 48 = 80, then evaluate (total mass of N ÷ Mr) × 100%.",
        ],
        strategy: "Count BOTH nitrogen atoms in NH₄NO₃ before computing (mass N / Mr) × 100%",
        guideRef: "Fertilisers and Eutrophication",
      },
      {
        id: "chem-environment-bm5-17",
        question:
          "Shortly after excess nitrates trigger an explosive algal bloom across the surface of a pond, submerged water plants rooted at the bottom begin to die. What directly causes these submerged plants to die?",
        options: [
          "The dissolved nitrate ions burn the submerged leaves like concentrated nitric acid",
          "Fish eat all the submerged plants once the algae make the water taste salty",
          "The thick surface layer of algae blocks sunlight, stopping photosynthesis underwater",
          "The algae absorb all the water molecules, leaving the bottom of the pond completely dry",
        ],
        answerIndex: 2,
        explanation:
          "When algae grow explosively over the water surface, they form a dense mat that blocks sunlight from reaching submerged aquatic plants below. Without light, these underwater plants cannot photosynthesise and die — providing dead organic matter for aerobic bacteria to decompose. Students often mix up what kills submerged plants (lack of light) with what later kills fish (lack of dissolved oxygen).",
        difficulty: "core",
        hints: [
          "What essential requirement for photosynthesis is cut off by a thick green mat on the water surface?",
          "Separate the cause of underwater plant death from the later cause of fish death.",
        ],
        strategy: "Trace step 3 of eutrophication: surface algal bloom → blocked sunlight → no photosynthesis",
        guideRef: "Fertilisers and Eutrophication",
      },
      {
        id: "chem-environment-bm5-18",
        question:
          "Which pair of balanced symbol equations correctly represents photosynthesis (removing atmospheric CO₂) and aerobic respiration (returning CO₂ to the air) in the carbon cycle?",
        options: [
          "Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂; Respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O",
          "Photosynthesis: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O; Respiration: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",
          "Photosynthesis: 6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O; Respiration: C₆H₁₂O₆ + 6H₂O → 6CO₂ + 6O₂",
          "Photosynthesis: CO₂ + H₂O → C₆H₁₂O₆ + O₂; Respiration: C₆H₁₂O₆ + O₂ → CO₂ + H₂O",
        ],
        answerIndex: 0,
        explanation:
          "Photosynthesis uses CO₂ and H₂O (with light and chlorophyll) to build glucose and release oxygen: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Respiration reverses this overall equation, oxidising glucose with oxygen to release CO₂ and water: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. Common traps include swapping the two processes, swapping O₂ and H₂O, or omitting the balancing coefficients of 6.",
        difficulty: "core",
        hints: [
          "Remember that photosynthesis TAKES IN CO₂ (reactant) and MAKES glucose and O₂ (products).",
          "Check that each equation has 6 C, 12 H, and 18 O atoms balanced on both sides.",
        ],
        strategy: "Verify CO₂ is a reactant in photosynthesis and a product in respiration, with 6s balanced",
        guideRef: "The Carbon Cycle",
      },
      {
        id: "chem-environment-bm5-19",
        question:
          "When iron is exposed to air and moisture, it reacts according to: iron + oxygen + water → hydrated iron(III) oxide. Why is rusting classified as an oxidation reaction of iron?",
        options: [
          "Iron gains protons from water molecules to turn into a heavier noble metal",
          "Iron absorbs carbon dioxide from the atmosphere to form an insoluble carbonate",
          "Iron melts at room temperature whenever moisture touches its metallic crystal lattice",
          "Iron reacts with oxygen and loses electrons to form iron(III) ions in the oxide",
        ],
        answerIndex: 3,
        explanation:
          "Rusting is a slow oxidation reaction because iron combines with oxygen (and loses electrons to become Fe³⁺ ions) to form hydrated iron(III) oxide. Students sometimes mistakenly think rust is a carbonate (confusing it with verdigris/limestone) or assume oxidation only happens rapidly with flames.",
        difficulty: "core",
        hints: [
          "Recall both definitions of oxidation: gaining oxygen or losing electrons.",
          "Look at the product name 'hydrated iron(III) oxide' — what has happened to the iron atoms?",
        ],
        strategy: "Link hydrated iron(III) oxide formation directly to oxidation (gain of O / loss of electrons)",
        guideRef: "Rusting of Iron and Its Prevention",
      },
      {
        id: "chem-environment-bm5-20",
        question:
          "Oiling or greasing is commonly used to prevent rusting on bicycle chains, whereas bolted blocks of magnesium or zinc are used on underground steel pipelines. Why is each method suited to its application?",
        options: [
          "Oil acts as a sacrificial metal that corrodes first, while buried magnesium blocks lubricate pipes",
          "Magnesium blocks are too cheap for bicycles, while oil lasts permanently underground without reapplication",
          "Oil excludes water and air while lubricating moving parts, while buried blocks give sacrificial protection",
          "Grease converts iron into stainless steel on contact, while magnesium paints the outside of buried pipes",
        ],
        answerIndex: 2,
        explanation:
          "Moving mechanical parts such as bicycle chains cannot be painted (paint would chip off) and benefit from oil/grease, which both lubricates and acts as a water-and-air barrier. Underground pipelines cannot be oiled frequently and risk soil scratches, so sacrificial blocks of more reactive magnesium or zinc are attached and replaced periodically. Students often confuse barrier lubrication with sacrificial protection.",
        difficulty: "challenge",
        hints: [
          "Think about why paint would fail on a moving bicycle chain, and why oil helps moving parts.",
          "Why is sacrificial protection preferred when a buried steel pipe cannot easily be re-coated?",
        ],
        strategy: "Match physical operating conditions (moving vs buried) to barrier vs sacrificial mechanisms",
        guideRef: "Rusting of Iron and Its Prevention",
      },
    ],
  },
  {
    id: "chem-environment-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Higher-order synthesis, quantitative chemistry, experimental design, and environmental trade-offs.",
    questions: [
      {
        id: "chem-environment-bm6-01",
        question:
          "Why is checking the melting point and boiling point of a water sample classed as a physical purity test rather than a chemical test?",
        options: [
          "It uses anhydrous copper(II) sulfate to measure colour intensity without a thermometer",
          "It measures sharp change-of-state temperatures using thermometry without chemical reagents",
          "It permanently converts dissolved impurities into pure distilled water during heating",
          "It requires adding chlorine gas to verify whether bacteria are absent from the liquid",
        ],
        answerIndex: 1,
        explanation:
          "Measuring melting point (0 °C) and boiling point (100 °C at 1 atm) relies solely on physical changes of state and accurate thermometry — no chemical reagents are added and no new substances are formed. A frequent student mistake is confusing chemical presence tests (CuSO₄ or CoCl₂) with physical purity tests.",
        difficulty: "core",
        hints: [
          "What distinguishes a physical property (such as boiling point) from a chemical reaction?",
          "Are any chemical reagents added when checking melting and boiling points?",
        ],
        strategy: "Distinguish reagent-free thermometry (physical) from colour-change reactions (chemical)",
        guideRef: "Testing for Water and Its Purity",
      },
      {
        id: "chem-environment-bm6-02",
        question:
          "A scientist distils a sample of seawater to collect pure water, keeping an untreated seawater sample for comparison at 1 atm pressure. Which set of measurements correctly distinguishes the distilled water from the untreated seawater?",
        options: [
          "Distilled water: m.p. −2 °C, b.p. 101 °C; Seawater: m.p. 0 °C, b.p. 100 °C",
          "Distilled water: m.p. 0 °C, b.p. 100 °C; Seawater: m.p. +2 °C, b.p. 99 °C",
          "Distilled water: m.p. 0 °C, b.p. 100 °C; Seawater: m.p. −2 °C, b.p. 98 °C",
          "Distilled water: m.p. 0 °C, b.p. 100 °C; Seawater: m.p. −2 °C, b.p. 101 °C",
        ],
        answerIndex: 3,
        explanation:
          "Distilled water is pure, so it melts at exactly 0 °C and boils at exactly 100 °C at 1 atm. Seawater contains dissolved salts, which depress its melting point below 0 °C (e.g. −2 °C) and elevate its boiling point above 100 °C (e.g. 101 °C). Students often fall for the trap of shifting both temperatures downward (−2 °C and 98 °C) or swapping the two samples.",
        difficulty: "challenge",
        hints: [
          "First fix the exact melting and boiling points of pure distilled water (0 °C and 100 °C).",
          "Check that dissolved salts move seawater's m.p. DOWN (< 0 °C) and its b.p. UP (> 100 °C).",
        ],
        strategy: "Verify distilled = (0 °C, 100 °C) and impure seawater = (< 0 °C, > 100 °C)",
        guideRef: "Testing for Water and Its Purity",
      },
      {
        id: "chem-environment-bm6-03",
        question:
          "After sand-and-gravel filtration and chlorination, domestic tap water is described as potable. How does potable tap water differ from chemically pure water?",
        options: [
          "Potable water is safe to drink but still contains harmless dissolved minerals and trace chlorine",
          "Potable water contains zero dissolved ions and boils at exactly 100.0 °C at 1 atm pressure",
          "Potable water still contains live harmful bacteria because filtration cannot trap any microbes",
          "Potable water is made strictly by large-scale industrial distillation of ocean seawater",
        ],
        answerIndex: 0,
        explanation:
          "Potable water means safe to drink — suspended solids have been filtered out and pathogens killed by chlorination — whereas chemically pure water contains ONLY H₂O molecules with zero dissolved salts or chlorine. Treating tap water as chemically pure is a classic everyday-language trap in chemistry exams.",
        difficulty: "core",
        hints: [
          "Does 'safe to drink' mean the exact same thing as 'contains only H₂O molecules'?",
          "Recall what filtration + chlorination remove, and what they leave dissolved in tap water.",
        ],
        strategy: "Separate everyday 'potable' (safe) from scientific 'pure' (single substance only)",
        guideRef: "Treatment of the Domestic Water Supply",
      },
      {
        id: "chem-environment-bm6-04",
        question:
          "White phosphorus is ignited in an evaporating dish floating on water inside a sealed bell jar holding 300 cm³ of air. After burning stops and the jar cools to room temperature, approximately what volume of water has risen into the bell jar?",
        options: [
          "About 237 cm³ of water",
          "About 150 cm³ of water",
          "About 63 cm³ of water",
          "About 3 cm³ of water",
        ],
        answerIndex: 2,
        explanation:
          "Burning phosphorus reacts with the ~21% oxygen in the trapped air, and the phosphorus oxide dissolves in the water. Because 21% of 300 cm³ = 63 cm³ of oxygen is consumed, water rises by ~63 cm³ to replace it (leaving ~237 cm³ of mostly nitrogen). A major exam trap is picking 237 cm³, which is the volume of unreacted gas left behind rather than the water rise.",
        difficulty: "challenge",
        hints: [
          "Like heated copper and rusting iron, burning phosphorus removes only the ~21% oxygen from air.",
          "Calculate 21% of 300 cm³ and check that you select the volume of water that rose, not the air left.",
        ],
        strategy: "Compute 0.21 × 300 cm³ directly for the volume of oxygen consumed and water risen",
        guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
      },
      {
        id: "chem-environment-bm6-05",
        question:
          "During both fuel combustion in engines and the heated-copper oxygen-fraction experiment, the ~1% argon present in clean dry air remains completely unchanged. Why?",
        options: [
          "Argon is a noble gas that is completely inert and does not react under these conditions",
          "Argon is too heavy to rise into the combustion chamber or reach the heated copper turnings",
          "Argon reacts with oxygen first and then instantly turns back into argon when cooled",
          "Argon dissolves instantly into water vapour before combustion or copper heating can begin",
        ],
        answerIndex: 0,
        explanation:
          "Argon is the most abundant noble gas in air (~1%) and is completely chemically inert because its atoms have a full outer electron shell, so it stays unreacted even at high engine or copper-heating temperatures. Students sometimes confuse argon (completely inert) with nitrogen (unreactive at room temperature, yet reacts with oxygen in hot car engines).",
        difficulty: "core",
        hints: [
          "Recall which group of the Periodic Table argon belongs to.",
          "Contrast completely inert argon with nitrogen, which CAN react at engine temperatures.",
        ],
        strategy: "Link Group 0 noble-gas inertness to argon remaining unchanged in all air experiments",
        guideRef: "Composition of Clean Dry Air",
      },
      {
        id: "chem-environment-bm6-06",
        question:
          "Propane gas (C₃H₈) undergoes complete combustion in excess oxygen to form carbon dioxide and water. How many moles of oxygen gas (O₂) react completely with 1 mole of propane?",
        options: [
          "3 moles of oxygen gas",
          "4 moles of oxygen gas",
          "5 moles of oxygen gas",
          "7 moles of oxygen gas",
        ],
        answerIndex: 2,
        explanation:
          "Balancing complete combustion of C₃H₈ gives 3CO₂ (3 C) and 4H₂O (8 H). Total oxygen atoms on the right = (3 × 2) + (4 × 1) = 10 O atoms, which equals 5 moles of O₂: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. Common traps are picking 3 (matching carbon only), 4 (matching water only), or 7 (adding 3 + 4 without accounting for 2 O atoms per CO₂).",
        difficulty: "challenge",
        hints: [
          "First balance C and H: 1 C₃H₈ produces 3CO₂ and 4H₂O.",
          "Count ALL oxygen atoms in 3CO₂ + 4H₂O, then divide by 2 because oxygen is O₂.",
        ],
        strategy: "Balance C → balance H → count total O atoms on right → divide by 2 for O₂",
        guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
      },
      {
        id: "chem-environment-bm6-07",
        question:
          "In a severely restricted oxygen supply, methane burns to produce solid soot (carbon) and water: CH₄ + O₂ → C + 2H₂O. Comparing this with complete combustion (CH₄ + 2O₂ → CO₂ + 2H₂O), how do oxygen demand and energy release compare per mole of methane?",
        options: [
          "Twice as much oxygen is needed per mole of methane, and far more energy is released",
          "Half as much oxygen is needed per mole of methane, and less energy is released",
          "The exact same amount of oxygen is needed per mole, and energy release is unchanged",
          "Half as much oxygen is needed per mole of methane, and double the energy is released",
        ],
        answerIndex: 1,
        explanation:
          "Comparing the two balanced equations shows 1 mol O₂ per mol CH₄ for soot-forming incomplete combustion versus 2 mol O₂ per mol CH₄ for complete combustion — exactly half as much oxygen. Because the carbon is not oxidised at all, significantly less energy is released per mole of fuel. Students often forget that incomplete combustion is both dirtier AND less energy-efficient.",
        difficulty: "challenge",
        hints: [
          "Compare the coefficient in front of O₂ in both equations for 1 mole of CH₄.",
          "Recall from the combustion guide whether incomplete combustion releases more or less energy than complete combustion.",
        ],
        strategy: "Compare O₂:CH₄ ratios (1:1 vs 2:1) and link incomplete oxidation to lower energy output",
        guideRef: "Combustion, Incomplete Combustion, and the Oxygen-Fraction Experiment",
      },
      {
        id: "chem-environment-bm6-08",
        question:
          "Both carbon monoxide (CO) and sulfur dioxide (SO₂) harm human health, yet through different mechanisms. Which comparison is scientifically accurate?",
        options: [
          "Carbon monoxide triggers asthma via acidic irritation, while sulfur dioxide forms carboxyhaemoglobin",
          "Both carbon monoxide and sulfur dioxide bind irreversibly to haemoglobin inside red blood cells",
          "Both carbon monoxide and sulfur dioxide lodge as solid PM2.5 particles deep inside alveoli",
          "Sulfur dioxide irritates airways and worsens asthma, while carbon monoxide blocks oxygen transport in blood",
        ],
        answerIndex: 3,
        explanation:
          "Sulfur dioxide is an acidic gas that irritates the respiratory tract, damages lungs, and worsens asthma, whereas carbon monoxide crosses into the bloodstream and binds very strongly to haemoglobin (forming carboxyhaemoglobin), preventing oxygen transport. A common exam trap is swapping the physiological mechanisms of CO and SO₂.",
        difficulty: "core",
        hints: [
          "Match each gas to its body target: one attacks airways as an acidic irritant, the other targets haemoglobin.",
          "Eliminate statements that treat gaseous CO or SO₂ as solid particulates.",
        ],
        strategy: "Pair SO₂ with respiratory irritation/asthma and CO with haemoglobin oxygen blockade",
        guideRef: "Air Pollutants: Sources and Adverse Effects",
      },
      {
        id: "chem-environment-bm6-09",
        question:
          "A factory boiler burns 200 kg of fuel oil containing 1.6% sulfur by mass. Assuming all the sulfur burns according to S + O₂ → SO₂, what mass of sulfur dioxide is released? (Ar: S = 32, O = 16)",
        options: [
          "6.4 kg of sulfur dioxide",
          "3.2 kg of sulfur dioxide",
          "1.6 kg of sulfur dioxide",
          "12.8 kg of sulfur dioxide",
        ],
        answerIndex: 0,
        explanation:
          "First find the mass of sulfur burned: 1.6% of 200 kg = 0.016 × 200 = 3.2 kg of S. Since Ar(S) = 32 and Mr(SO₂) = 32 + 2(16) = 64, each 32 kg of S produces 64 kg of SO₂ (mass exactly doubles). Therefore, 3.2 kg of S yields 6.4 kg of SO₂. The biggest student trap is stopping at 3.2 kg — the mass of sulfur alone before oxygen combines with it.",
        difficulty: "challenge",
        hints: [
          "Calculate 1.6% of 200 kg to find the mass of sulfur present in the oil.",
          "Compare Ar(S) = 32 with Mr(SO₂) = 64 to scale the mass of sulfur into mass of SO₂.",
        ],
        strategy: "Find mass S (1.6% of 200 kg = 3.2 kg), then multiply by Mr(SO₂)/Ar(S) = 64/32 = 2",
        guideRef: "Air Pollutants: Sources and Adverse Effects",
      },
      {
        id: "chem-environment-bm6-10",
        question:
          "Rainwater collected downwind of a heavy industrial zone has a pH of 3.6, whereas unpolluted rainwater has a pH of 5.6. What does this reading show?",
        options: [
          "The industrial rain is less acidic than clean rain because lower pH means higher alkalinity",
          "The industrial rain is acid rain, far more acidic than clean rain because of acids such as H₂SO₄ or HNO₃",
          "The industrial rain is completely neutral because all rainwater below pH 7 is clean",
          "The industrial rain only contains dissolved carbon dioxide and zero sulfur or nitrogen oxides",
        ],
        answerIndex: 1,
        explanation:
          "Because lower pH means higher acidity, a pH of 3.6 is far more acidic than natural unpolluted rain (pH ~5.6). This sharp drop indicates that pollutant SO₂ and/or NOₓ have oxidised and dissolved to form strong acids (H₂SO₄ and/or HNO₃). A common misconception is thinking a smaller pH number means weaker acidity.",
        difficulty: "core",
        hints: [
          "Remember the pH scale direction: does pH 3.6 represent MORE acidic or LESS acidic than pH 5.6?",
          "Natural dissolved CO₂ only lowers rain to ~5.6 — what kind of acids push pH down to 3.6?",
        ],
        strategy: "Compare measured pH (3.6) against natural rain benchmark (5.6) using pH scale direction",
        guideRef: "Acid Rain: Formation and Effects",
      },
      {
        id: "chem-environment-bm6-11",
        question:
          "Which classification correctly separates measures that PREVENT acid-rain pollutant emissions from measures that TREAT damage after acid rain has already fallen?",
        options: [
          "Preventing emissions: liming acidified lakes; Treating damage: flue-gas desulfurisation and catalytic converters",
          "Preventing emissions: catalytic converters only; Treating damage: switching to low-sulfur fossil fuels",
          "Preventing emissions: low-sulfur fuels, FGD, and catalytic converters; Treating damage: liming lakes",
          "Preventing emissions: spreading limestone on forests; Treating damage: burning high-sulfur coal faster",
        ],
        answerIndex: 2,
        explanation:
          "Using low-sulfur fuels, fitting flue-gas desulfurisation (FGD) to power stations, and fitting catalytic converters to vehicles all prevent SO₂ or NOₓ from entering the atmosphere in the first place. Adding lime or limestone to acidified lakes only neutralises acid AFTER acid rain has already fallen. Students sometimes group lake liming under emission prevention.",
        difficulty: "challenge",
        hints: [
          "Ask of each measure: does it stop SO₂/NOₓ leaving a chimney or exhaust, or fix a damaged lake?",
          "Liming neutralises acid already in water, whereas FGD, low-sulfur fuels, and converters stop release.",
        ],
        strategy: "Sort interventions into upstream emission prevention versus downstream neutralisation",
        guideRef: "Acid Rain: Formation and Effects",
      },
      {
        id: "chem-environment-bm6-12",
        question:
          "Governments promote better home loft insulation, LED lighting, and more efficient car engines as climate-change strategies. How does improving energy efficiency reduce greenhouse gas emissions?",
        options: [
          "LED bulbs and loft insulation chemically absorb carbon dioxide from indoor air like green plants",
          "More efficient appliances convert outgoing infrared radiation directly into harmless nitrogen gas",
          "Better insulation removes sulfur impurities from coal before it arrives at electricity power stations",
          "Using less energy for heating, lighting, and travel reduces the amount of fossil fuels burned",
        ],
        answerIndex: 3,
        explanation:
          "Improving energy efficiency means achieving the same heating, lighting, or transport using less electricity or fuel. Because less fossil fuel needs to be burned in power stations, boilers, and engines, overall CO₂ emissions fall. Students sometimes confuse energy efficiency (burning less fuel) with carbon sinks (actively removing CO₂ from the air).",
        difficulty: "core",
        hints: [
          "When insulated homes and LED lights use less energy, what happens to fuel demand at power stations?",
          "Distinguish reducing CO₂ emissions at source from removing CO₂ already in the atmosphere.",
        ],
        strategy: "Link lower energy consumption directly to lower fossil-fuel combustion and CO₂ output",
        guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
      },
      {
        id: "chem-environment-bm6-13",
        question:
          "Why are international agreements such as the Paris Agreement considered essential for reducing climate change, rather than relying on action by a single nation alone?",
        options: [
          "Greenhouse gases only warm the exact country where they are emitted and cannot cross borders",
          "Greenhouse gases mix throughout the global atmosphere, so emissions anywhere drive worldwide warming",
          "International treaties are required to supply oxygen needed for wind turbines and solar panels",
          "Only one country produces carbon dioxide while every other country emits solely methane",
        ],
        answerIndex: 1,
        explanation:
          "Because atmospheric gases circulate and mix globally, CO₂ and CH₄ emitted in any part of the world enhance the greenhouse effect across the entire planet. Coordinating emission limits through international agreements like the Paris Agreement is therefore necessary for meaningful global impact. Students sometimes underestimate global atmospheric mixing.",
        difficulty: "core",
        hints: [
          "Do CO₂ and CH₄ stay confined inside national borders once released into the atmosphere?",
          "Think about why global emission cuts require shared commitments across nations.",
        ],
        strategy: "Connect global atmospheric mixing of GHGs to the need for international agreements",
        guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
      },
      {
        id: "chem-environment-bm6-14",
        question:
          "Which pair of mitigation strategies specifically targets reducing METHANE (CH₄) emissions rather than carbon dioxide emissions?",
        options: [
          "Modifying livestock diets to cut enteric fermentation and capturing gas from landfill sites",
          "Installing solar panels on rooftops and planting large new forests of fast-growing trees",
          "Fitting flue-gas desulfurisation to coal chimneys and adding lime to acidified lakes",
          "Improving home loft insulation and replacing filament lamps with low-energy LED lighting",
        ],
        answerIndex: 0,
        explanation:
          "Adjusting livestock diets lowers CH₄ produced by enteric fermentation in cattle, and capturing landfill gas prevents decomposition CH₄ from escaping (allowing it to be used as fuel). Solar panels, reforestation, insulation, and LEDs primarily target CO₂, while FGD and liming target acid rain (SO₂). A frequent trap is mixing up CO₂ and CH₄ reduction methods.",
        difficulty: "challenge",
        hints: [
          "Recall the main human sources of methane: cattle digestion, rice paddies, and landfill decomposition.",
          "Pick the pair of strategies aimed directly at those methane sources, not at fossil-fuel CO₂ or acid rain.",
        ],
        strategy: "Match mitigation strategies directly back to CH₄ sources (livestock and landfill)",
        guideRef: "The Greenhouse Effect, Climate Change, and Strategies to Reduce Emissions",
      },
      {
        id: "chem-environment-bm6-15",
        question:
          "A farmer compares two nitrogen fertilisers: urea (CO(NH₂)₂, Mr = 60) and ammonium sulfate ((NH₄)₂SO₄, Mr = 132). Which fertiliser has the higher percentage by mass of nitrogen, and what is its value? (Ar: N = 14)",
        options: [
          "Ammonium sulfate is higher, containing approximately 21.2% nitrogen by mass",
          "Urea is higher, containing approximately 23.3% nitrogen by mass",
          "Ammonium sulfate is higher, containing approximately 42.4% nitrogen by mass",
          "Urea is higher, containing approximately 46.7% nitrogen by mass",
        ],
        answerIndex: 3,
        explanation:
          "Both formulas contain 2 nitrogen atoms (mass of N = 2 × 14 = 28). For urea, % N = (28 ÷ 60) × 100% = 46.7%; for ammonium sulfate, % N = (28 ÷ 132) × 100% = 21.2%. Because both carry 28 g of nitrogen per mole, the compound with the smaller Mr (urea) has more than twice the nitrogen percentage. Common traps are forgetting the bracket multiplier on (NH₂)₂ (getting 23.3%) or assuming a bigger formula means more nitrogen.",
        difficulty: "challenge",
        hints: [
          "Count the number of N atoms inside CO(NH₂)₂ and inside (NH₄)₂SO₄ — both have 2 N atoms (mass 28).",
          "Divide 28 by each Mr (60 and 132) and multiply by 100% to compare percentages.",
        ],
        strategy: "Use % N = (28 / Mr) × 100% for both compounds and compare directly",
        guideRef: "Fertilisers and Eutrophication",
      },
      {
        id: "chem-environment-bm6-16",
        question:
          "Why does applying heavy doses of soluble ammonium nitrate fertiliser immediately before forecasted torrential rain create an especially high risk of river eutrophication?",
        options: [
          "Heavy rain leaches and washes dissolved nitrates off fields before crop roots can absorb them",
          "Rainwater reacts explosively with ammonium nitrate to create sulfuric acid clouds over rivers",
          "Heavy rain freezes the soil surface so fertiliser converts permanently into inert argon gas",
          "Raindrops physically crush river algae, causing immediate anaerobic decay on the same day",
        ],
        answerIndex: 0,
        explanation:
          "Ammonium nitrate is highly soluble in water. Applying excess fertiliser just before heavy rainfall causes rapid leaching and surface run-off into nearby streams and rivers before crops can take up the nitrates, triggering algal blooms and eutrophication. Applying fertiliser at the right time, in measured amounts, or using slow-release formulations prevents this waste and pollution.",
        difficulty: "core",
        hints: [
          "Recall how fertiliser moves from farmland into rivers and lakes (leaching and run-off).",
          "Why does timing fertiliser application relative to heavy rain matter so much?",
        ],
        strategy: "Connect high nitrate solubility + heavy rain → leaching/run-off → waterway enrichment",
        guideRef: "Fertilisers and Eutrophication",
      },
      {
        id: "chem-environment-bm6-17",
        question:
          "Which list accurately names the four major carbon stores (reservoirs) described in the carbon cycle?",
        options: [
          "The stratosphere, pure iron ore, sand filtration beds, and rainwater clouds",
          "The atmosphere, volcanic sulfur deposits, noble gas reserves, and rusting steel",
          "The atmosphere, living biomass, the oceans, and rocks/fossil fuels",
          "Living biomass, liquid nitrogen tanks, catalytic converters, and ozone layers",
        ],
        answerIndex: 2,
        explanation:
          "Earth's carbon is stored across four main reservoirs: the atmosphere (as CO₂), living biomass (glucose, proteins, and other organic molecules), the oceans (dissolved CO₂ and carbonate ions), and geological rocks/fossil fuels (limestone CaCO₃, coal, oil, and natural gas). Distractors include iron, sulfur, or noble gases that do not store carbon.",
        difficulty: "core",
        hints: [
          "Think of where carbon atoms reside in air, living things, water, and the Earth's crust.",
          "Eliminate any list containing substances that do not contain carbon.",
        ],
        strategy: "Check all four carbon reservoirs: air, biomass, oceans, and rocks/fossil fuels",
        guideRef: "The Carbon Cycle",
      },
      {
        id: "chem-environment-bm6-18",
        question:
          "For thousands of years before the Industrial Revolution, atmospheric CO₂ stayed fairly steady near 0.028%. It is now about 0.043%. Why has industrial-scale burning of coal, oil, and natural gas disrupted this long-term balance?",
        options: [
          "Fossil fuels contain pure oxygen that destroys chlorophyll inside green forest leaves",
          "Burning fossil fuels stops oceans from holding any dissolved salts or carbonate ions",
          "Fossil fuel power stations cool the planet so plants can no longer carry out respiration",
          "It rapidly releases carbon locked underground for millions of years faster than sinks can remove it",
        ],
        answerIndex: 3,
        explanation:
          "Naturally, photosynthesis and ocean absorption roughly balanced respiration, decomposition, and natural fires. Burning fossil fuels rapidly returns vast stores of carbon locked away for millions of years to the atmosphere much faster than photosynthesis and the oceans can absorb it — especially when deforestation simultaneously lowers removal rates. Students sometimes wrongly think fossil fuel burning stops natural removal altogether rather than overwhelming its rate.",
        difficulty: "challenge",
        hints: [
          "Compare the rate of carbon release from ancient fossil fuels with the rate of natural CO₂ removal.",
          "Think of the carbon cycle as a dynamic balance between rates of addition and removal.",
        ],
        strategy: "Explain rising CO₂ as a rate imbalance: rapid fossil-carbon release exceeding sink capacity",
        guideRef: "The Carbon Cycle",
      },
      {
        id: "chem-environment-bm6-19",
        question:
          "An engineer plans to bolt sacrificial metal blocks onto an underground iron water pipe to stop it rusting. Using the reactivity order Mg > Zn > Fe > Sn > Cu, which metals would provide sacrificial protection and why?",
        options: [
          "Tin or copper, because less reactive metals dissolve slowly and seal cracks in iron pipes",
          "Magnesium or zinc, because both are more reactive than iron and are oxidised preferentially",
          "Copper or magnesium, because combining one less reactive and one more reactive metal neutralises rust",
          "Zinc or tin, because both form non-flaky orange oxide coatings identical to stainless steel",
        ],
        answerIndex: 1,
        explanation:
          "Sacrificial protection requires a metal MORE reactive than iron so that it loses electrons and oxidises in preference to the iron pipe. From Mg > Zn > Fe > Sn > Cu, both magnesium and zinc sit above iron and work as sacrificial blocks, whereas tin and copper sit below iron and would actually speed up iron corrosion if attached. A classic trap is picking a less reactive, 'rust-proof' metal like copper.",
        difficulty: "challenge",
        hints: [
          "In sacrificial protection, which metal must corrode (be oxidised) first — the iron or the attached block?",
          "Use the reactivity order Mg > Zn > Fe > Sn > Cu to pick ONLY metals more reactive than iron.",
        ],
        strategy: "Select metals above iron in the reactivity series for preferential oxidation",
        guideRef: "Rusting of Iron and Its Prevention",
      },
      {
        id: "chem-environment-bm6-20",
        question:
          "A student places identical iron nails in four test tubes for five days: Tube 1 (tap water + air), Tube 2 (salt water + air), Tube 3 (boiled water + oil layer), and Tube 4 (dry air + anhydrous CaCl₂). Which order ranks the nails from MOST rusted to LEAST rusted?",
        options: [
          "Tube 1 most rusted, then Tube 2, then Tube 3, with Tube 4 completely unrusted",
          "Tube 2 and Tube 3 equally most rusted, then Tube 1, with Tube 4 completely unrusted",
          "Tube 2 most rusted, followed by Tube 1, while Tubes 3 and 4 show no rusting",
          "Tube 4 most rusted, followed by Tube 2, while Tubes 1 and 3 show no rusting",
        ],
        answerIndex: 2,
        explanation:
          "Both Tube 1 and Tube 2 have the two essential ingredients (water and oxygen), so both rust — but Tube 2 rusts fastest because dissolved salt accelerates rusting. Tube 3 lacks dissolved oxygen (removed by boiling and excluded by oil) and Tube 4 lacks water (absorbed by drying agent anhydrous CaCl₂), so neither rusts. A common mistake is thinking Tube 3 rusts slightly because water is present.",
        difficulty: "challenge",
        hints: [
          "Check each tube for BOTH oxygen and water — if either is missing, no rusting occurs.",
          "Between the two tubes that DO rust, recall how dissolved salt affects the speed of rusting.",
        ],
        strategy: "Classify each tube as fast rust (O₂ + H₂O + salt), normal rust (O₂ + H₂O), or no rust",
        guideRef: "Rusting of Iron and Its Prevention",
      },
    ],
  },
];

export const extraMcq: ExtraMcqBundle = {
  p1Extra,
  p2Extra,
  p3Extra,
  p4Extra,
  extraPapers,
};
