import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-energetics-bm1-11",
    question:
      "A solid dissolves in water inside an insulated beaker and the thermometer reading falls from 22 °C to 15 °C. Which statement correctly describes the energy transfer?",
    options: [
      "Thermal energy moves from the dissolving solid into the surrounding water",
      "Chemical energy is destroyed as the temperature of the water decreases",
      "Thermal energy leaves the reaction system and warms the surrounding air",
      "Thermal energy moves from the surrounding water into the reaction system",
    ],
    answerIndex: 3,
    explanation:
      "Because the water (the surroundings) cools down from 22 °C to 15 °C, thermal energy is being transferred from the water into the dissolving system, making this an endothermic process. A common trap is thinking the falling temperature means heat is leaving the system, when in fact heat is entering the system from the water.",
    difficulty: "warmup",
    hints: [
      "Identify what makes up the surroundings measured by the thermometer.",
      "If the water loses thermal energy and cools down, where must that energy go?",
    ],
    strategy: "Track energy flow between system and surroundings",
    guideRef: "Exothermic and Endothermic Reactions",
  },
  {
    id: "chem-energetics-bm1-12",
    question:
      "Iron slowly rusts when exposed to damp air over several weeks. How is this oxidation reaction classified energetically?",
    options: [
      "Exothermic with a negative ΔH, releasing energy slowly to the surroundings",
      "Endothermic with a positive ΔH, absorbing heat slowly from the damp air",
      "Neither exothermic nor endothermic, because no visible flame is produced",
      "Endothermic with a negative ΔH, because the metal never feels warm",
    ],
    answerIndex: 0,
    explanation:
      "Rusting is an oxidation of iron and, like most oxidation reactions, is exothermic (ΔH negative) — it simply releases its energy too slowly to notice a big temperature jump. A frequent student trap is assuming a reaction is only exothermic if it burns rapidly or feels hot to touch.",
    difficulty: "warmup",
    hints: [
      "Recall how oxidation reactions such as rusting are classified in chemical energetics.",
      "Does the speed of a reaction determine whether ΔH is negative or positive?",
    ],
    strategy: "Separate rate of reaction from overall enthalpy sign",
    guideRef: "Common Examples and Applications",
  },
  {
    id: "chem-energetics-bm1-13",
    question:
      "Green copper(II) carbonate is heated strongly in a boiling tube and turns black as carbon dioxide forms. When the Bunsen flame is taken away, the decomposition immediately stops. What does this observation show?",
    options: [
      "The reaction is exothermic and has run out of oxygen gas from the air",
      "The reaction has a zero enthalpy change and requires a solid catalyst",
      "The reaction is endothermic because it needs a continuous supply of heat",
      "The reaction is exothermic because black copper(II) oxide stores less energy",
    ],
    answerIndex: 2,
    explanation:
      "Stopping as soon as the heat source is removed is a classic practical sign of an endothermic thermal decomposition: energy must be continuously supplied for the reaction to proceed. Students often confuse needing a spark to start combustion (exothermic, self-sustaining) with needing continuous heating throughout (endothermic).",
    difficulty: "core",
    hints: [
      "Compare what happens to a burning fuel versus a decomposing carbonate when the Bunsen burner is removed.",
      "If a reaction halts immediately without continuous heating, is it releasing or absorbing energy overall?",
    ],
    strategy: "Use experimental heating behaviour to classify reactions",
    guideRef: "Exothermic and Endothermic Reactions",
  },
  {
    id: "chem-energetics-bm1-14",
    question:
      "A student carries out four separate reactions in identical polystyrene cups, each with the same amount of reactants in the same volume of solution, and records the starting and final temperatures:\nReaction W: 20 °C → 26 °C\nReaction X: 21 °C → 16 °C\nReaction Y: 19 °C → 31 °C\nReaction Z: 22 °C → 14 °C\nWhich row correctly identifies the reaction with the largest temperature drop and the most strongly exothermic reaction?",
    options: [
      "Largest drop: Reaction X; most exothermic: Reaction Y",
      "Largest drop: Reaction Z; most exothermic: Reaction Y",
      "Largest drop: Reaction Z; most exothermic: Reaction W",
      "Largest drop: Reaction X; most exothermic: Reaction Z",
    ],
    answerIndex: 1,
    explanation:
      "Calculating ΔT = final − initial gives: W = +6 °C, X = −5 °C, Y = +12 °C, and Z = −8 °C. Reaction Z has the largest temperature drop (−8 °C, endothermic) and Reaction Y has the largest temperature rise (+12 °C, most strongly exothermic). A common trap is comparing only the final temperatures rather than calculating the actual change ΔT for each reaction.",
    difficulty: "core",
    hints: [
      "Calculate ΔT = final temperature − starting temperature for all four reactions.",
      "A positive ΔT means exothermic; a negative ΔT means endothermic.",
    ],
    strategy: "Compute ΔT for every row before comparing",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
  {
    id: "chem-energetics-bm1-15",
    question:
      "On a reaction profile (an energy level diagram with the curve drawn in), what do the vertical axis and the horizontal axis represent?",
    options: [
      "Vertical axis: temperature of surroundings; horizontal axis: time in seconds",
      "Vertical axis: progress of reaction; horizontal axis: chemical energy stored",
      "Vertical axis: activation energy only; horizontal axis: mass of products formed",
      "Vertical axis: energy of the system; horizontal axis: progress of reaction",
    ],
    answerIndex: 3,
    explanation:
      "An energy level diagram plots the energy of the reacting system on the vertical (y) axis against the progress of reaction (from reactants on the left to products on the right) on the horizontal (x) axis. A common trap is confusing the y-axis with the temperature of the surroundings, which actually moves in the opposite direction to stored chemical energy.",
    difficulty: "core",
    hints: [
      "Picture a typical reaction profile with reactants on the left and products on the right.",
      "What quantity changes height between the reactant line, the peak, and the product line?",
    ],
    strategy: "Recall standard axes of reaction profiles",
    guideRef: "Energy Level Diagrams",
  },
  {
    id: "chem-energetics-bm1-16",
    question:
      "In an endothermic chemical reaction, how does the chemical energy stored in the products compare with that in the reactants, and what is the sign of ΔH?",
    options: [
      "Products store more chemical energy than reactants, so ΔH is positive",
      "Products store less chemical energy than reactants, so ΔH is positive",
      "Products store more chemical energy than reactants, so ΔH is negative",
      "Products and reactants store equal chemical energy, so ΔH is zero",
    ],
    answerIndex: 0,
    explanation:
      "An endothermic reaction absorbs energy from the surroundings into the chemical system, so the products end up with more stored chemical energy than the reactants and ΔH = E(products) − E(reactants) is positive. A common mistake is thinking products have less energy because the reaction mixture feels colder.",
    difficulty: "core",
    hints: [
      "If energy enters the chemical system from the surroundings, does stored chemical energy go up or down?",
      "Apply ΔH = E(products) − E(reactants) to determine the sign.",
    ],
    strategy: "Link energy conservation to ΔH = E(products) − E(reactants)",
    guideRef: "Energy Level Diagrams",
  },
  {
    id: "chem-energetics-bm1-17",
    question:
      "Aerobic respiration (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O) is exothermic with ΔH = −2800 kJ mol⁻¹. Assuming the reverse overall equation represents photosynthesis (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂), what is ΔH for photosynthesis?",
    options: [
      "−2800 kJ mol⁻¹, because both reactions involve the same six oxygen molecules",
      "+2800 kJ mol⁻¹, because reversing a reaction reverses the sign of ΔH",
      "+1400 kJ mol⁻¹, because light energy supplies only half the enthalpy change",
      "0 kJ mol⁻¹, because the glucose and carbon dioxide energy levels cancel out",
    ],
    answerIndex: 1,
    explanation:
      "Reversing a chemical equation swaps reactants and products, so the magnitude of the energy difference stays 2800 kJ mol⁻¹ while its sign flips from negative to positive (+2800 kJ mol⁻¹, endothermic). Students sometimes keep the negative sign or halve the value when reversing an equation.",
    difficulty: "core",
    hints: [
      "When reactants and products are swapped, what happens to E(products) − E(reactants)?",
      "Photosynthesis is endothermic, so check both the magnitude and the sign of ΔH.",
    ],
    strategy: "Flip the sign of ΔH when reversing an equation",
    guideRef: "Common Examples and Applications",
  },
  {
    id: "chem-energetics-bm1-18",
    question:
      "An exothermic reaction has ΔH = −135 kJ mol⁻¹. On its energy level diagram, the products line sits at 85 kJ mol⁻¹ and the activation energy is 65 kJ mol⁻¹. What are the energy levels of the reactants and the transition state peak?",
    options: [
      "Reactants = 50 kJ mol⁻¹; peak = 115 kJ mol⁻¹",
      "Reactants = 220 kJ mol⁻¹; peak = 150 kJ mol⁻¹",
      "Reactants = 150 kJ mol⁻¹; peak = 285 kJ mol⁻¹",
      "Reactants = 220 kJ mol⁻¹; peak = 285 kJ mol⁻¹",
    ],
    answerIndex: 3,
    explanation:
      "Using ΔH = E(products) − E(reactants): −135 = 85 − E(reactants), so E(reactants) = 85 + 135 = 220 kJ mol⁻¹. The peak sits Ea above the reactants: E(peak) = 220 + 65 = 285 kJ mol⁻¹. Common traps include adding Ea to the products level (85 + 65 = 150) or subtracting 85 from 135 to get 50 for the reactants.",
    difficulty: "challenge",
    hints: [
      "For an exothermic reaction, the reactants line must lie higher than the products line by 135 kJ mol⁻¹.",
      "Once you find E(reactants), add Ea = 65 kJ mol⁻¹ to find the peak height.",
      "Check your values using ΔH = E(products) − E(reactants) = 85 − 220.",
    ],
    strategy: "Work backwards from products using ΔH and Ea",
    guideRef: "Energy Level Diagrams",
  },
  {
    id: "chem-energetics-bm1-19",
    question:
      "Zinc powder is added to excess copper(II) sulfate solution in a polystyrene cup, and the temperature is logged every 30 seconds for 10 minutes. The temperature rises sharply from 20 °C to 34 °C, then slowly falls back towards 20 °C. Why does the temperature fall after reaching 34 °C?",
    options: [
      "The reaction has finished and thermal energy is slowly lost to the surroundings",
      "The reaction switches from exothermic to endothermic once all zinc reacts",
      "The newly formed copper absorbs heat to break its metallic bonds apart",
      "The thermometer cools down because copper(II) sulfate evaporates rapidly",
    ],
    answerIndex: 0,
    explanation:
      "Displacement of copper by zinc is exothermic, raising the solution to 34 °C. Once all the zinc has reacted, no more heat is generated and the warm solution gradually loses thermal energy to the cooler room air until it returns to 20 °C. A classic trap is mistaking post-reaction cooling for an endothermic reaction.",
    difficulty: "core",
    hints: [
      "Think about what happens to any hot cup of water left sitting in a 20 °C room.",
      "Once the limiting reactant (zinc) is used up, is any chemical reaction still taking place?",
    ],
    strategy: "Distinguish chemical energy absorption from passive cooling",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
  {
    id: "chem-energetics-bm1-20",
    question:
      "An endothermic reaction has an enthalpy change of ΔH = +95 kJ mol⁻¹. Which value is physically possible for the activation energy (Ea) of this forward reaction?",
    options: [
      "Ea = 45 kJ mol⁻¹, because the peak lies below the product energy level",
      "Ea = −95 kJ mol⁻¹, because activation energy has the opposite sign to ΔH",
      "Ea = 140 kJ mol⁻¹, because the peak must lie above the product energy level",
      "Ea = 95 kJ mol⁻¹, because activation energy cannot exceed the value of ΔH",
    ],
    answerIndex: 2,
    explanation:
      "On an endothermic energy level diagram, the products sit 95 kJ mol⁻¹ above the reactants and the transition state peak must sit higher still than the products. Therefore Ea = E(peak) − E(reactants) must be positive and greater than +95 kJ mol⁻¹, making 140 kJ mol⁻¹ the only physically possible value. A common trap is choosing 45 kJ mol⁻¹, forgetting that the curve must climb at least past the product level.",
    difficulty: "challenge",
    hints: [
      "Sketch an endothermic profile: where is the peak relative to both reactants and products?",
      "Since E(peak) > E(products), compare Ea = E(peak) − E(reactants) with ΔH = E(products) − E(reactants).",
    ],
    strategy: "Check geometric constraints on an endothermic profile",
    guideRef: "Energy Level Diagrams",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-energetics-bm2-11",
    question:
      "Why is breaking a covalent bond in a gaseous molecule always an endothermic process?",
    options: [
      "Energy is released as electrons move further apart from the two nuclei",
      "Gaseous molecules have no kinetic energy until extra heat is supplied",
      "Energy must be supplied to overcome electrostatic attractions holding the atoms together",
      "Covalent bonds only break when a catalyst lowers the bond energy to zero",
    ],
    answerIndex: 2,
    explanation:
      "Atoms in a covalent bond are held together by strong electrostatic attractions between the shared pair of electrons and the positively charged nuclei. Pulling the atoms apart always requires energy input, so bond breaking is always endothermic. A common trap is claiming bond breaking releases energy (confusing it with bond making).",
    difficulty: "warmup",
    hints: [
      "What force holds atoms together inside a chemical bond?",
      "Does pulling attracting objects apart require energy input or release energy?",
    ],
    strategy: "Connect bond breaking to electrostatic attraction",
    guideRef: "Bond Breaking and Bond Making",
  },
  {
    id: "chem-energetics-bm2-12",
    question:
      "Using data-book bond energies (Cl–Cl = 243, H–H = 436, O=O = 498, C=O = 805 kJ mol⁻¹), which statement about forming one mole of each gaseous bond from isolated atoms is correct?",
    options: [
      "Forming 1 mol of Cl–Cl bonds releases more energy than forming 1 mol of C=O bonds",
      "Forming 1 mol of O=O bonds absorbs 498 kJ of energy from the surroundings",
      "Forming 1 mol of H–H bonds releases half as much energy as breaking it absorbs",
      "Forming 1 mol of C=O bonds releases 805 kJ, the largest energy release of the four",
    ],
    answerIndex: 3,
    explanation:
      "Bond making is the exact reverse of bond breaking, so forming 1 mol of a bond releases the same amount of energy required to break it. Since C=O has the largest bond energy (805 kJ mol⁻¹), forming 1 mol of C=O bonds releases 805 kJ, the most of the four. A common misconception is thinking forming a bond absorbs the quoted bond energy.",
    difficulty: "warmup",
    hints: [
      "Bond breaking absorbs the bond energy; bond making releases the exact same amount.",
      "Compare the four numerical bond energies to see which bond is strongest.",
    ],
    strategy: "Match bond strength to energy released on formation",
    guideRef: "Bond Breaking and Bond Making",
  },
  {
    id: "chem-energetics-bm2-13",
    question:
      "Propane burns completely in oxygen: C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(g). How many C–C, C–H, C=O and O–H bonds are broken and formed in this balanced equation?",
    options: [
      "Broken: 2 C–C and 8 C–H (plus 5 O=O); formed: 6 C=O and 8 O–H",
      "Broken: 3 C–C and 8 C–H (plus 5 O=O); formed: 3 C=O and 4 O–H",
      "Broken: 2 C–C and 8 C–H (plus 5 O=O); formed: 3 C=O and 8 O–H",
      "Broken: 3 C–C and 8 C–H (plus 5 O=O); formed: 6 C=O and 4 O–H",
    ],
    answerIndex: 0,
    explanation:
      "In CH₃–CH₂–CH₃, three carbons in a chain are linked by 2 C–C bonds and surrounded by 8 C–H bonds. Each CO₂ (O=C=O) contains 2 C=O bonds, so 3CO₂ has 6 C=O bonds; each H₂O (H–O–H) has 2 O–H bonds, so 4H₂O has 8 O–H bonds. Common traps are counting 3 C–C bonds for 3 carbons or forgetting each CO₂ has two C=O bonds.",
    difficulty: "core",
    hints: [
      "Draw the displayed formula of propane (C–C–C chain with hydrogens attached) and count every link.",
      "Remember O=C=O has 2 C=O bonds per molecule and H–O–H has 2 O–H bonds per molecule.",
      "Multiply each per-molecule count by the balancing coefficient in front of the formula.",
    ],
    strategy: "Sketch displayed formulae and multiply by coefficients",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm2-14",
    question:
      "Hydrogen gas reacts with iodine vapour: H₂(g) + I₂(g) → 2HI(g). Using bond energies H–H = 436, I–I = 151 and H–I = 298 kJ mol⁻¹, what is ΔH for this reaction?",
    options: [
      "+9 kJ mol⁻¹",
      "−9 kJ mol⁻¹",
      "+289 kJ mol⁻¹",
      "−289 kJ mol⁻¹",
    ],
    answerIndex: 1,
    explanation:
      "Bonds broken: 1 × H–H (436) + 1 × I–I (151) = 587 kJ. Bonds formed: 2 × H–I = 2 × 298 = 596 kJ. Therefore ΔH = 587 − 596 = −9 kJ mol⁻¹ (slightly exothermic). Common traps are reversing the subtraction to get +9 kJ mol⁻¹ or forgetting the coefficient 2 on HI to get 587 − 298 = +289 kJ mol⁻¹.",
    difficulty: "core",
    hints: [
      "Sum the bonds broken in the reactants: one H–H plus one I–I.",
      "Sum the bonds formed in the products: remember 2HI means TWO H–I bonds.",
      "Apply ΔH = Σ(bonds broken) − Σ(bonds formed).",
    ],
    strategy: "Apply ΔH = Σ(broken) − Σ(formed)",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm2-15",
    question:
      "Hydrogen peroxide vapour decomposes: 2H–O–O–H(g) → 2H–O–H(g) + O=O(g). Using bond energies O–H = 464, O–O = 146 and O=O = 498 kJ mol⁻¹, what is ΔH for this equation?",
    options: [
      "+206 kJ mol⁻¹",
      "−352 kJ mol⁻¹",
      "−206 kJ mol⁻¹",
      "+352 kJ mol⁻¹",
    ],
    answerIndex: 2,
    explanation:
      "Bonds broken in 2H₂O₂: 4 × O–H (1856) + 2 × O–O (292) = 2148 kJ. Bonds formed in 2H₂O + O₂: 4 × O–H (1856) + 1 × O=O (498) = 2354 kJ. Thus ΔH = 2148 − 2354 = −206 kJ mol⁻¹ (or cancelling the four O–H bonds: 2 × 146 − 498 = −206 kJ mol⁻¹). A classic trap is forgetting the coefficient 2 in front of H₂O₂ and breaking only one O–O bond (146 − 498 = −352 kJ mol⁻¹).",
    difficulty: "core",
    hints: [
      "Count ALL bonds in 2 molecules of H–O–O–H: 4 O–H bonds and 2 O–O bonds.",
      "Count ALL bonds in 2 H–O–H and 1 O=O: 4 O–H bonds and 1 O=O bond.",
      "Subtract total formed from total broken (notice the 4 O–H bonds cancel out).",
    ],
    strategy: "Count every bond with coefficients or cancel unchanged bonds",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm2-16",
    question:
      "Ethene reacts with bromine vapour: C₂H₄(g) + Br₂(g) → CH₂BrCH₂Br(g). The four C–H bonds remain unchanged. Using C=C = 612, Br–Br = 193, C–C = 347 and C–Br = 276 kJ mol⁻¹, what is ΔH?",
    options: [
      "+94 kJ mol⁻¹",
      "+182 kJ mol⁻¹",
      "+253 kJ mol⁻¹",
      "−94 kJ mol⁻¹",
    ],
    answerIndex: 3,
    explanation:
      "Net bonds broken: 1 × C=C (612) + 1 × Br–Br (193) = 805 kJ. Net bonds formed: 1 × C–C (347) + 2 × C–Br (2 × 276 = 552) = 899 kJ. Hence ΔH = 805 − 899 = −94 kJ mol⁻¹ (exothermic). Common errors are counting only one C–Br bond (giving +182 kJ mol⁻¹), forgetting that a C–C single bond forms (giving +253 kJ mol⁻¹), or reversing the subtraction (+94 kJ mol⁻¹).",
    difficulty: "core",
    hints: [
      "Breaking C=C and Br–Br opens up the double bond into a C–C single bond plus two new C–Br bonds.",
      "Calculate broken = 612 + 193, and formed = 347 + 2(276).",
      "Compute ΔH = broken − formed.",
    ],
    strategy: "Track only changed bonds across an addition reaction",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm2-17",
    question:
      "Methane reacts with steam: CH₄(g) + H₂O(g) → CO(g) + 3H₂(g), with ΔH = +206 kJ mol⁻¹. Given C–H = 413, O–H = 464 and H–H = 436 kJ mol⁻¹, what is the bond energy of the C≡O bond in carbon monoxide?",
    options: [
      "1066 kJ mol⁻¹",
      "1478 kJ mol⁻¹",
      "602 kJ mol⁻¹",
      "1938 kJ mol⁻¹",
    ],
    answerIndex: 0,
    explanation:
      "Bonds broken: 4 × C–H (4 × 413 = 1652) + 2 × O–H (2 × 464 = 928) = 2580 kJ. Bonds formed: E(C≡O) + 3 × H–H (3 × 436 = 1308). Substituting into ΔH = broken − formed gives +206 = 2580 − [E(C≡O) + 1308], so E(C≡O) = 2580 − 206 − 1308 = 1066 kJ mol⁻¹. Common traps are adding 206 instead of subtracting (giving 1478) or counting only one O–H bond in H₂O (giving 602).",
    difficulty: "challenge",
    hints: [
      "Calculate total bonds broken first: 4 C–H bonds in CH₄ plus 2 O–H bonds in H₂O.",
      "Write Σ(formed) = E(C≡O) + 3(436), then substitute into +206 = Σ(broken) − Σ(formed).",
      "Rearrange carefully: E(C≡O) = 2580 − 206 − 1308.",
    ],
    strategy: "Substitute into ΔH = broken − formed and solve for the unknown",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm2-18",
    question:
      "Bond energy is defined as the energy needed to break one mole of a particular bond in the gaseous state. Why is the gaseous state specified?",
    options: [
      "Because covalent bonds only exist between atoms in gases and not in liquids",
      "Because gases have a higher specific heat capacity than liquids or solids",
      "Because breaking bonds in liquids or solids also involves overcoming intermolecular forces",
      "Because bond breaking becomes exothermic when reactants are in the liquid state",
    ],
    answerIndex: 2,
    explanation:
      "In the gaseous state, molecules are already widely separated with negligible forces between them, so the energy supplied goes purely into breaking the covalent bond itself rather than also overcoming intermolecular attractions present in solids and liquids. A common trap is thinking covalent bonds do not exist in liquids.",
    difficulty: "core",
    hints: [
      "What extra attractions exist between neighbouring molecules in solids and liquids compared with gases?",
      "To measure ONLY the covalent bond strength, those extra forces must be absent.",
    ],
    strategy: "Connect definition conditions to particle spacing",
    guideRef: "Bond Breaking and Bond Making",
  },
  {
    id: "chem-energetics-bm2-19",
    question:
      "Ethene burns completely in oxygen: C₂H₄(g) + 3O₂(g) → 2CO₂(g) + 2H₂O(g). Using C=C = 612, C–H = 413, O=O = 498, C=O = 805 and O–H = 464 kJ mol⁻¹, what is ΔH?",
    options: [
      "+1318 kJ mol⁻¹",
      "−390 kJ mol⁻¹",
      "+292 kJ mol⁻¹",
      "−1318 kJ mol⁻¹",
    ],
    answerIndex: 3,
    explanation:
      "Bonds broken: 1 × C=C (612) + 4 × C–H (1652) + 3 × O=O (1494) = 3758 kJ. Bonds formed: 4 × C=O in 2CO₂ (3220) + 4 × O–H in 2H₂O (1856) = 5076 kJ. Thus ΔH = 3758 − 5076 = −1318 kJ mol⁻¹. Common mistakes are counting only 2 C=O bonds in 2CO₂ (giving +292), counting only 2 O–H bonds in 2H₂O (giving −390), or reversing the subtraction (+1318).",
    difficulty: "challenge",
    hints: [
      "In C₂H₄ there is 1 C=C bond and 4 C–H bonds; in 3O₂ there are 3 O=O bonds.",
      "In 2CO₂ there are 2 × 2 = 4 C=O bonds; in 2H₂O there are 2 × 2 = 4 O–H bonds.",
      "Total broken = 3758 kJ; total formed = 5076 kJ; subtract formed from broken.",
    ],
    strategy: "Build a broken-vs-formed bond table",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm2-20",
    question:
      "In a gaseous reaction, relatively weak covalent bonds in the reactants are broken and much stronger covalent bonds are formed in the products (with equal total numbers of bonds on both sides). Which conclusion is correct?",
    options: [
      "The reaction is endothermic because weak bonds are difficult to break",
      "The reaction is exothermic because more energy is released forming strong bonds",
      "The reaction is endothermic because strong bonds absorb energy when they form",
      "The reaction has ΔH = 0 because the total number of bonds stays constant",
    ],
    answerIndex: 1,
    explanation:
      "Breaking weak reactant bonds absorbs a relatively small amount of energy, whereas forming much stronger product bonds releases a larger amount of energy. Since energy out > energy in, ΔH is negative and the reaction is exothermic. A common misconception is assuming equal numbers of bonds means zero energy change, ignoring differences in bond strength.",
    difficulty: "challenge",
    hints: [
      "Compare the size of energy absorbed breaking weak bonds with energy released making strong bonds.",
      "If energy released making bonds exceeds energy absorbed breaking bonds, what is the sign of ΔH?",
    ],
    strategy: "Reason qualitatively from bond strength balance",
    guideRef: "Bond Breaking and Bond Making",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-energetics-bm3-11",
    question:
      "An energy level diagram for a reversible reaction shows reactants at 110 kJ mol⁻¹, the transition state peak at 270 kJ mol⁻¹, and products at 185 kJ mol⁻¹. What is the activation energy for the REVERSE reaction (products turning back into reactants)?",
    options: [
      "160 kJ mol⁻¹",
      "85 kJ mol⁻¹",
      "75 kJ mol⁻¹",
      "270 kJ mol⁻¹",
    ],
    answerIndex: 1,
    explanation:
      "For the reverse reaction, the products are the starting species, so the reverse activation energy is the climb from the products level to the peak: 270 − 185 = 85 kJ mol⁻¹. Common traps are calculating the forward activation energy (270 − 110 = 160), computing ΔH (185 − 110 = 75), or reading the peak height from zero (270).",
    difficulty: "core",
    hints: [
      "For the reverse reaction, particles start at the products energy level and must still reach the same peak.",
      "Calculate Ea(reverse) = E(peak) − E(products).",
    ],
    strategy: "Measure reverse Ea from products level to peak",
    guideRef: "Energy Level Diagrams",
  },
  {
    id: "chem-energetics-bm3-12",
    question:
      "The combustion of methane is strongly exothermic (ΔH = −818 kJ mol⁻¹), yet a mixture of methane and air does not ignite at room temperature until a spark is supplied. Why is the spark needed?",
    options: [
      "Because combustion is endothermic until the gas reaches 100 °C",
      "Because the spark acts as a permanent catalyst that lowers ΔH",
      "Because methane molecules cannot collide with oxygen at room temperature",
      "Because initial energy is needed to overcome the activation energy and break bonds",
    ],
    answerIndex: 3,
    explanation:
      "Even strongly exothermic reactions have an activation energy barrier: colliding CH₄ and O₂ molecules need sufficient energy to start breaking existing bonds. The spark supplies this initial activation energy, after which the heat released sustains the flame. A frequent trap is thinking exothermic reactions always happen spontaneously without needing activation energy.",
    difficulty: "warmup",
    hints: [
      "What must happen to the C–H and O=O bonds before new CO₂ and H₂O bonds can form?",
      "Think about the role of the activation energy peak on an exothermic diagram.",
    ],
    strategy: "Separate the overall energy change (ΔH) from the energy barrier (Ea)",
    guideRef: "Energy Level Diagrams",
  },
  {
    id: "chem-energetics-bm3-13",
    question:
      "A reversible reaction has reactants at 140 kJ mol⁻¹, products at 60 kJ mol⁻¹, and an uncatalysed peak at 310 kJ mol⁻¹. Adding a catalyst lowers the peak by 70 kJ mol⁻¹. What is the catalysed activation energy for the REVERSE reaction?",
    options: [
      "180 kJ mol⁻¹",
      "100 kJ mol⁻¹",
      "250 kJ mol⁻¹",
      "170 kJ mol⁻¹",
    ],
    answerIndex: 0,
    explanation:
      "Lowering the peak by 70 kJ mol⁻¹ brings the new peak to 310 − 70 = 240 kJ mol⁻¹ while leaving the products level unchanged at 60 kJ mol⁻¹. The catalysed reverse activation energy is therefore 240 − 60 = 180 kJ mol⁻¹. Common traps include finding the catalysed forward Ea (240 − 140 = 100) or the uncatalysed reverse Ea (310 − 60 = 250).",
    difficulty: "core",
    hints: [
      "First find the new height of the peak: 310 − 70.",
      "Then measure upwards from the products level (60) to the new peak.",
    ],
    strategy: "Update peak level first, then measure from products",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
  {
    id: "chem-energetics-bm3-14",
    question:
      "Two curves are drawn on the same energy level diagram starting at the same reactant level and ending at the same product level. Curve 1 reaches a peak of 340 kJ mol⁻¹ and Curve 2 reaches a peak of 260 kJ mol⁻¹. What does Curve 2 represent?",
    options: [
      "The same reaction carried out at a higher temperature with no catalyst",
      "A more exothermic reaction that releases 80 kJ mol⁻¹ more energy",
      "The same reaction with a catalyst providing a lower-activation-energy pathway",
      "The same reaction using twice the concentration of the aqueous reactants",
    ],
    answerIndex: 2,
    explanation:
      "Only a catalyst changes the reaction pathway itself to produce a lower peak (lower Ea) while keeping the start (reactants) and end (products) levels identical. A very common misconception is thinking that heating or increasing concentration lowers the activation energy peak on an energy level diagram.",
    difficulty: "core",
    hints: [
      "Compare the reactant levels, product levels, and peaks of both curves.",
      "Which factor actually lowers the activation energy barrier rather than just increasing collision frequency?",
    ],
    strategy: "Identify catalyst signature on superimposed profiles",
    guideRef: "Energy Level Diagrams",
  },
  {
    id: "chem-energetics-bm3-15",
    question:
      "For a chemical reaction, the forward activation energy is 125 kJ mol⁻¹ and the reverse activation energy is 190 kJ mol⁻¹. What is ΔH for the forward reaction, and is it exothermic or endothermic?",
    options: [
      "ΔH = +65 kJ mol⁻¹; endothermic",
      "ΔH = −315 kJ mol⁻¹; exothermic",
      "ΔH = +315 kJ mol⁻¹; endothermic",
      "ΔH = −65 kJ mol⁻¹; exothermic",
    ],
    answerIndex: 3,
    explanation:
      "Going forward climbs 125 kJ mol⁻¹ to the peak, then drops 190 kJ mol⁻¹ down to the products, so the products end up 190 − 125 = 65 kJ mol⁻¹ lower than the reactants: ΔH = Ea(forward) − Ea(reverse) = 125 − 190 = −65 kJ mol⁻¹ (exothermic). A common error is reversing the subtraction to get +65 kJ mol⁻¹ or adding the two values to get 315.",
    difficulty: "core",
    hints: [
      "Sketch a peak: you climb 125 kJ mol⁻¹ up from reactants, and drop 190 kJ mol⁻¹ down to products.",
      "Since you drop further down than you climbed up, are the products lower or higher than the reactants?",
      "Calculate ΔH = Ea(forward) − Ea(reverse).",
    ],
    strategy: "Use ΔH = Ea(forward) − Ea(reverse)",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
  {
    id: "chem-energetics-bm3-16",
    question:
      "Four reactions have the following reactant, peak and product energies (all in kJ mol⁻¹):\nReaction 1: Reactants 100, Peak 210, Products 160\nReaction 2: Reactants 100, Peak 280, Products 160\nReaction 3: Reactants 100, Peak 170, Products 40\nReaction 4: Reactants 100, Peak 250, Products 50\nWhich reaction is endothermic and has the lowest activation energy among the endothermic ones?",
    options: [
      "Reaction 1, with ΔH = +60 kJ mol⁻¹ and Ea = 110 kJ mol⁻¹",
      "Reaction 2, with ΔH = +60 kJ mol⁻¹ and Ea = 180 kJ mol⁻¹",
      "Reaction 3, with ΔH = −60 kJ mol⁻¹ and Ea = 70 kJ mol⁻¹",
      "Reaction 4, with ΔH = −50 kJ mol⁻¹ and Ea = 150 kJ mol⁻¹",
    ],
    answerIndex: 0,
    explanation:
      "Endothermic reactions have E(products) > E(reactants), which leaves only Reaction 1 (ΔH = +60, Ea = 210 − 100 = 110 kJ mol⁻¹) and Reaction 2 (ΔH = +60, Ea = 280 − 100 = 180 kJ mol⁻¹). Reaction 1 has the lower activation energy of the two. A common trap is picking Reaction 3 because its Ea (70 kJ mol⁻¹) is lowest overall, overlooking that it is exothermic.",
    difficulty: "core",
    hints: [
      "First filter for endothermic reactions: products energy must exceed reactants energy (100).",
      "Then compare Ea = E(peak) − E(reactants) for the remaining endothermic reactions.",
    ],
    strategy: "Filter by ΔH sign first, then compare Ea",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
  {
    id: "chem-energetics-bm3-17",
    question:
      "How should the arrow representing the activation energy (Ea) be drawn on an energy level diagram for an exothermic reaction?",
    options: [
      "Pointing downwards from the reactants level to the products level",
      "Pointing upwards from the reactants level to the top of the peak",
      "Pointing downwards from the top of the peak to the products level",
      "Pointing upwards from the zero energy axis to the top of the peak",
    ],
    answerIndex: 1,
    explanation:
      "Activation energy is the minimum energy that reactant particles must gain to reach the transition state, so its arrow always starts at the reactants level and points upwards to the top of the peak (whether the reaction is exothermic or endothermic). Students frequently lose marks by starting the arrow from zero on the y-axis or drawing it downwards to the products.",
    difficulty: "warmup",
    hints: [
      "Where do reacting particles begin on the energy diagram, and how high must they climb?",
      "Remember that the downward arrow from reactants to products represents ΔH, not Ea.",
    ],
    strategy: "Verify arrow start and end points on reaction profiles",
    guideRef: "Energy Level Diagrams",
  },
  {
    id: "chem-energetics-bm3-18",
    question:
      "Manganese(IV) oxide catalyses the exothermic decomposition of aqueous hydrogen peroxide. Two identical flasks contain the same volume and concentration of hydrogen peroxide, but manganese(IV) oxide is added to Flask 2 only. Assuming no heat is lost to the surroundings, how does the total energy released in Flask 2 compare with Flask 1?",
    options: [
      "Flask 2 releases more total energy because the catalyst adds chemical energy",
      "Flask 2 releases less total energy because the activation energy peak is lower",
      "Both flasks release the same total energy, but Flask 2 releases it much faster",
      "Flask 1 releases more total energy because its uncatalysed peak is higher",
    ],
    answerIndex: 2,
    explanation:
      "A catalyst lowers the activation energy so the reaction proceeds much faster, but it does not change ΔH or the amount of hydrogen peroxide decomposing. Therefore both flasks release the exact same total energy, just over different timescales. A common trap is assuming a faster reaction or higher peak changes the total energy released.",
    difficulty: "core",
    hints: [
      "Compare the amount of reactant and the value of ΔH in the two flasks.",
      "Does a catalyst change how MUCH energy is released, or how FAST it is released?",
    ],
    strategy: "Separate reaction rate from total enthalpy change",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
  {
    id: "chem-energetics-bm3-19",
    question:
      "An uncatalysed exothermic reaction has reactants at 180 kJ mol⁻¹, peak at 340 kJ mol⁻¹, and products at 100 kJ mol⁻¹. A catalyst reduces the activation energy by 25%. What are the new peak energy level and the new ΔH?",
    options: [
      "New peak = 300 kJ mol⁻¹; ΔH = −80 kJ mol⁻¹",
      "New peak = 255 kJ mol⁻¹; ΔH = −80 kJ mol⁻¹",
      "New peak = 300 kJ mol⁻¹; ΔH = −60 kJ mol⁻¹",
      "New peak = 120 kJ mol⁻¹; ΔH = −80 kJ mol⁻¹",
    ],
    answerIndex: 0,
    explanation:
      "Uncatalysed Ea = 340 − 180 = 160 kJ mol⁻¹. A 25% reduction lowers Ea by 0.25 × 160 = 40 kJ mol⁻¹ to 120 kJ mol⁻¹, placing the new peak at 180 + 120 = 300 kJ mol⁻¹. ΔH = 100 − 180 = −80 kJ mol⁻¹, unchanged by the catalyst. Common traps are taking 25% off the peak value itself (340 × 0.75 = 255) or quoting the new Ea (120) as the peak level.",
    difficulty: "challenge",
    hints: [
      "First calculate the uncatalysed Ea = 340 − 180 (not 340).",
      "Reduce Ea by 25%, then add the new Ea back onto the reactants level (180).",
      "Check whether the catalyst alters ΔH = 100 − 180.",
    ],
    strategy: "Apply percentage reduction to Ea, not absolute peak height",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
  {
    id: "chem-energetics-bm3-20",
    question:
      "A student draws an energy level diagram for the thermal decomposition of calcium carbonate (CaCO₃ → CaO + CO₂). They place the products line below the reactants line and draw the Ea arrow starting from the zero energy axis up to the peak. Which two errors did the student make?",
    options: [
      "Thermal decomposition is exothermic, and Ea should start from the products line",
      "Products should be level with reactants, and Ea should end at the products line",
      "Products should be below reactants, and Ea should start from the peak downwards",
      "Products should be above reactants, and Ea should start from the reactants line",
    ],
    answerIndex: 3,
    explanation:
      "Thermal decomposition of calcium carbonate is endothermic, so the products must sit ABOVE the reactants (positive ΔH). In addition, activation energy is always measured from the reactants level to the peak, never from the zero axis. Students often miss one of these two conventions when sketching exam diagrams.",
    difficulty: "challenge",
    hints: [
      "First classify CaCO₃ → CaO + CO₂ as exothermic or endothermic to decide where the products line belongs.",
      "Second, check the exact starting point of the Ea arrow on any reaction profile.",
    ],
    strategy: "Audit both product placement and arrow origin",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-energetics-bm4-11",
    question:
      "A spirit burner heats 200 g of water from 20 °C to 45 °C. Using c = 4.2 J g⁻¹ °C⁻¹, how much thermal energy is transferred to the water?",
    options: [
      "21.0 kJ",
      "37.8 kJ",
      "16.8 kJ",
      "2.10 kJ",
    ],
    answerIndex: 0,
    explanation:
      "The temperature rise is ΔT = 45 − 20 = 25 °C. Using q = m × c × ΔT = 200 × 4.2 × 25 = 21 000 J, and dividing by 1000 gives 21.0 kJ. Common traps include substituting the final temperature 45 °C instead of ΔT (giving 37.8 kJ) or making a power-of-ten error when converting joules to kilojoules (giving 2.10 kJ).",
    difficulty: "warmup",
    hints: [
      "Calculate the temperature change first: ΔT = 45 − 20.",
      "Substitute into q = m × c × ΔT to get joules, then divide by 1000 for kilojoules.",
    ],
    strategy: "Apply q = mcΔT and convert J to kJ",
    guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
  },
  {
    id: "chem-energetics-bm4-12",
    question:
      "Self-heating coffee cans mix calcium oxide with water to warm the drink, while instant sports cold packs dissolve ammonium nitrate in water to soothe an injury. Which row correctly classifies these two processes?",
    options: [
      "Self-heating can: endothermic (ΔH positive); cold pack: exothermic (ΔH negative)",
      "Self-heating can: exothermic (ΔH positive); cold pack: endothermic (ΔH negative)",
      "Self-heating can: exothermic (ΔH negative); cold pack: endothermic (ΔH positive)",
      "Self-heating can: endothermic (ΔH negative); cold pack: exothermic (ΔH positive)",
    ],
    answerIndex: 2,
    explanation:
      "A self-heating can transfers energy to the coffee (the surroundings), so the reaction is exothermic with a negative ΔH. Dissolving ammonium nitrate takes in heat from the injury (the surroundings), so it is endothermic with a positive ΔH. A frequent trap is pairing exothermic with a positive ΔH because the temperature goes up.",
    difficulty: "warmup",
    hints: [
      "Warming the surroundings means exothermic; cooling the surroundings means endothermic.",
      "Remember the sign convention: exothermic = negative ΔH; endothermic = positive ΔH.",
    ],
    strategy: "Link practical heating/cooling to ΔH sign",
    guideRef: "Common Examples and Applications",
  },
  {
    id: "chem-energetics-bm4-13",
    question:
      "Complete combustion of 1 mol of methane has ΔH = −818 kJ mol⁻¹ (from bond energies). How much energy is released when 4.0 g of methane (Mr = 16) burns completely?",
    options: [
      "3272 kJ",
      "409 kJ",
      "51.1 kJ",
      "204.5 kJ",
    ],
    answerIndex: 3,
    explanation:
      "First find the moles of methane: n = mass ÷ Mr = 4.0 ÷ 16 = 0.25 mol. Burning 0.25 mol releases 0.25 × 818 = 204.5 kJ. Common mistakes are multiplying 818 directly by the mass 4.0 g (giving 3272 kJ) or dividing 818 by Mr = 16 without multiplying by 4.0 g (giving 51.1 kJ).",
    difficulty: "core",
    hints: [
      "Convert 4.0 g of methane into moles using moles = mass ÷ Mr.",
      "Multiply the number of moles by 818 kJ mol⁻¹.",
    ],
    strategy: "Convert mass to moles before scaling molar ΔH",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm4-14",
    question:
      "A student burns 0.80 g of propanol in a spirit burner to heat 150 g of water inside a copper calorimeter. When calculating the energy transferred to the water using q = m × c × ΔT, what value must be substituted for m?",
    options: [
      "0.80 g, the mass of propanol fuel burned in the spirit burner",
      "150 g, the mass of water whose temperature change is measured",
      "150.8 g, the combined mass of the water and the burned propanol",
      "149.2 g, the mass of water minus the mass of fuel that evaporated",
    ],
    answerIndex: 1,
    explanation:
      "In q = m × c × ΔT, m is always the mass of the substance being heated whose temperature change ΔT is measured — here, 150 g of water. The 0.80 g of propanol is only used in the next step to calculate moles of fuel burned. Substituting the fuel mass (0.80 g) into q = mcΔT is one of the most frequent IGCSE calorimetry errors.",
    difficulty: "core",
    hints: [
      "Which substance has c = 4.2 J g⁻¹ °C⁻¹ and undergoes the temperature change ΔT?",
      "Keep the mass of water (for q) separate from the mass of fuel (for moles).",
    ],
    strategy: "Match m, c, and ΔT to the same substance (water)",
    guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
  },
  {
    id: "chem-energetics-bm4-15",
    question:
      "Ammonia decomposes at high temperature: 2NH₃(g) → N₂(g) + 3H₂(g). Using bond energies N–H = 391, N≡N = 945 and H–H = 436 kJ mol⁻¹, what is ΔH for this decomposition?",
    options: [
      "−93 kJ mol⁻¹",
      "−1080 kJ mol⁻¹",
      "+93 kJ mol⁻¹",
      "+965 kJ mol⁻¹",
    ],
    answerIndex: 2,
    explanation:
      "Bonds broken in 2NH₃: 2 × 3 = 6 N–H bonds = 6 × 391 = 2346 kJ. Bonds formed in N₂ + 3H₂: 1 × N≡N (945) + 3 × H–H (1308) = 2253 kJ. Hence ΔH = 2346 − 2253 = +93 kJ mol⁻¹ (endothermic). Common traps are forgetting the coefficient 2 on NH₃ (giving −1080), forgetting the coefficient 3 on H₂ (giving +965), or reversing the subtraction to get −93.",
    difficulty: "core",
    hints: [
      "Each NH₃ molecule has 3 N–H bonds, so 2NH₃ has 6 N–H bonds broken.",
      "In the products, form 1 N≡N bond and 3 H–H bonds.",
      "Calculate ΔH = Σ(broken) − Σ(formed) and check the sign carefully.",
    ],
    strategy: "Apply coefficients to both sides before subtracting",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm4-16",
    question:
      "A student mixes 25 cm³ of 1.0 mol dm⁻³ hydrochloric acid with 25 cm³ of 1.0 mol dm⁻³ sodium hydroxide in an insulated cup. The temperature rises by 6.5 °C. Assuming the solution has density 1 g cm⁻³ and c = 4.2 J g⁻¹ °C⁻¹, what is the energy released, q?",
    options: [
      "682.5 J",
      "2730 J",
      "325 J",
      "1365 J",
    ],
    answerIndex: 3,
    explanation:
      "The total volume of mixed solution being heated is 25 + 25 = 50 cm³, so m = 50 g. Substituting into q = m × c × ΔT gives q = 50 × 4.2 × 6.5 = 1365 J. A very common mistake is using only the volume of one reactant (25 g), which halves the answer to 682.5 J, or forgetting c = 4.2 (giving 325 J).",
    difficulty: "core",
    hints: [
      "Add both solution volumes together to get the total mass of liquid being warmed.",
      "Use m = 50 g in q = m × c × ΔT.",
    ],
    strategy: "Sum both aqueous volumes for total mass m",
    guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
  },
  {
    id: "chem-energetics-bm4-17",
    question: "Which pair of processes are BOTH exothermic?",
    options: [
      "Neutralisation of sulfuric acid with potassium hydroxide, and cellular respiration",
      "Photosynthesis in green leaves, and combustion of propane gas",
      "Thermal decomposition of calcium carbonate, and dissolving ammonium nitrate",
      "Respiration in living cells, and thermal decomposition of copper(II) carbonate",
    ],
    answerIndex: 0,
    explanation:
      "Neutralisation (acid + alkali) and cellular respiration both release energy to the surroundings and are exothermic. Photosynthesis, thermal decomposition of carbonates, and dissolving ammonium nitrate are all classic endothermic examples. Students often pair photosynthesis with respiration as both exothermic, forgetting that photosynthesis absorbs light energy.",
    difficulty: "core",
    hints: [
      "Classify each process in a pair individually before choosing.",
      "Remember that photosynthesis, thermal decomposition, and dissolving NH₄NO₃ are endothermic.",
    ],
    strategy: "Eliminate any pair containing a known endothermic reaction",
    guideRef: "Common Examples and Applications",
  },
  {
    id: "chem-energetics-bm4-18",
    question:
      "Using bond energies, complete combustion gives ΔH = −243 kJ mol⁻¹ for hydrogen (H₂, Mr = 2) and ΔH = −818 kJ mol⁻¹ for methane (CH₄, Mr = 16). Which fuel releases more energy per GRAM burned, and how much does it release per gram?",
    options: [
      "Methane, releasing about 818 kJ per gram burned",
      "Hydrogen, releasing about 121.5 kJ per gram burned",
      "Methane, releasing about 51.1 kJ per gram burned",
      "Hydrogen, releasing about 243 kJ per gram burned",
    ],
    answerIndex: 1,
    explanation:
      "Divide energy per mole by Mr to find energy per gram: hydrogen gives 243 ÷ 2 = 121.5 kJ g⁻¹, whereas methane gives 818 ÷ 16 = 51.1 kJ g⁻¹. Because H₂ has such a tiny Mr, it releases more than twice as much energy per gram as methane even though methane releases more per mole. A common trap is comparing molar ΔH values directly without dividing by Mr.",
    difficulty: "challenge",
    hints: [
      "1 mol of H₂ weighs 2 g, while 1 mol of CH₄ weighs 16 g.",
      "Calculate energy per gram = |ΔH| ÷ Mr for each fuel, then compare.",
    ],
    strategy: "Divide molar enthalpy by Mr to compare per gram",
    guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
  },
  {
    id: "chem-energetics-bm4-19",
    question:
      "Carbon monoxide burns in oxygen to form carbon dioxide: 2CO(g) + O₂(g) → 2CO₂(g). Using bond energies C≡O = 1077, O=O = 498 and C=O = 805 kJ mol⁻¹, what is ΔH for this equation?",
    options: [
      "+568 kJ mol⁻¹",
      "+1042 kJ mol⁻¹",
      "−284 kJ mol⁻¹",
      "−568 kJ mol⁻¹",
    ],
    answerIndex: 3,
    explanation:
      "Bonds broken: 2 × C≡O (2 × 1077 = 2154) + 1 × O=O (498) = 2652 kJ. Bonds formed in 2CO₂: 2 × 2 = 4 C=O bonds = 4 × 805 = 3220 kJ. Therefore ΔH = 2652 − 3220 = −568 kJ mol⁻¹. Common traps are counting only 2 C=O bonds instead of 4 (giving +1042), halving the answer to per mole of CO (−284), or reversing the subtraction (+568).",
    difficulty: "challenge",
    hints: [
      "In the reactants, break 2 C≡O bonds and 1 O=O bond.",
      "Each CO₂ molecule (O=C=O) contains 2 C=O bonds, so 2CO₂ contains 4 C=O bonds.",
      "Compute ΔH = 2652 − 3220 for the equation as written.",
    ],
    strategy: "Count double bonds per CO₂ molecule and include equation coefficients",
    guideRef: "Calculating ΔH from Bond Energies",
  },
  {
    id: "chem-energetics-bm4-20",
    question:
      "Which row of four statements is completely consistent for an endothermic chemical reaction?",
    options: [
      "Temperature rises | ΔH is positive | Products higher than reactants | Energy to break bonds > energy from making bonds",
      "Temperature falls | ΔH is negative | Products lower than reactants | Energy to break bonds < energy from making bonds",
      "Temperature falls | ΔH is positive | Products higher than reactants | Energy to break bonds > energy from making bonds",
      "Temperature falls | ΔH is positive | Products lower than reactants | Energy to break bonds < energy from making bonds",
    ],
    answerIndex: 2,
    explanation:
      "In an endothermic reaction, energy enters the system from the surroundings so the temperature falls, ΔH is positive, products sit higher than reactants on an energy level diagram, and more energy is absorbed breaking bonds than released forming new ones. Students frequently mix up the product level or the temperature direction with ΔH sign.",
    difficulty: "challenge",
    hints: [
      "Check all four columns independently against the definition of endothermic (energy enters system).",
      "Endothermic means surroundings cool, ΔH > 0, products are higher, and energy in > energy out.",
    ],
    strategy: "Verify all four representations of an endothermic reaction together",
    guideRef: "Interpreting Energy Changes from Evidence",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-energetics-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Calorimetry (q = mcΔT), molar enthalpy calculations, experimental methods and error analysis.",
    questions: [
      {
        id: "chem-energetics-bm5-01",
        question:
          "In the calorimetry equation q = m × c × ΔT, what are the standard units of q, m, c and ΔT when c = 4.2 is used?",
        options: [
          "q in kJ, m in g, c in J g⁻¹ °C⁻¹, ΔT in °C",
          "q in J, m in cm³, c in J mol⁻¹ °C⁻¹, ΔT in °C",
          "q in J, m in g, c in J g⁻¹ °C⁻¹, ΔT in °C",
          "q in kJ mol⁻¹, m in g, c in J g⁻¹ °C⁻¹, ΔT in K",
        ],
        answerIndex: 2,
        explanation:
          "With c = 4.2 J g⁻¹ °C⁻¹, mass m must be in grams (g) and temperature change ΔT in °C, yielding thermal energy q directly in joules (J). A very common trap is thinking q comes out directly in kilojoules (kJ) or kJ mol⁻¹ without dividing by 1000 or by moles.",
        difficulty: "warmup",
        hints: [
          "Look closely at the units of c = 4.2 J g⁻¹ °C⁻¹ to see what units cancel out.",
          "Multiplying g × (J g⁻¹ °C⁻¹) × °C leaves energy in joules (J).",
        ],
        strategy: "Check unit consistency in q = mcΔT",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-02",
        question:
          "When measuring the temperature change of a neutralisation reaction between dilute acid and alkali, why is an expanded polystyrene cup with a lid preferred to an open glass beaker?",
        options: [
          "Polystyrene is a good thermal insulator and the lid reduces heat loss to the air",
          "Polystyrene reacts with the acid to release extra heat and boost the temperature rise",
          "Glass absorbs water from the solution and alters the volume of the mixture",
          "Polystyrene increases the specific heat capacity of the aqueous solution above 4.2 J g⁻¹ °C⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "Expanded polystyrene is a poor conductor of heat (good insulator) with very low heat capacity, and a lid reduces heat escape into the air above the solution, giving a more accurate ΔT. A common misconception is thinking the cup changes the reaction itself or alters the specific heat capacity of water.",
        difficulty: "warmup",
        hints: [
          "What is the biggest source of error in school calorimetry experiments?",
          "Compare the thermal insulation of polystyrene + lid with an open glass beaker.",
        ],
        strategy: "Link apparatus choice to minimising heat loss",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-03",
        question:
          "A student mixes 40 cm³ of dilute nitric acid with 60 cm³ of dilute potassium hydroxide solution. To calculate q using q = m × c × ΔT, what values of m and c are assumed?",
        options: [
          "m = 40 g and c = 4.2 J g⁻¹ °C⁻¹",
          "m = 60 g and c = 4.2 J g⁻¹ °C⁻¹",
          "m = 100 g and c = 1.0 J g⁻¹ °C⁻¹",
          "m = 100 g and c = 4.2 J g⁻¹ °C⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "For dilute aqueous solutions we assume the same density (1 g cm⁻³) and specific heat capacity (4.2 J g⁻¹ °C⁻¹) as pure water. The combined volume is 40 + 60 = 100 cm³, giving m = 100 g and c = 4.2 J g⁻¹ °C⁻¹. Students often mistakenly take only the smaller volume (40 cm³) or confuse the density (1.0) with c.",
        difficulty: "warmup",
        hints: [
          "Add the two aqueous volumes together: 40 cm³ + 60 cm³.",
          "Recall the two standard assumptions for dilute aqueous solutions: 1 cm³ = 1 g and c = 4.2 J g⁻¹ °C⁻¹.",
        ],
        strategy: "Apply dilute solution density and specific heat assumptions",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-04",
        question:
          "During a calorimetry experiment, why should the student gently stir the water or reaction mixture before reading the thermometer?",
        options: [
          "To lower the activation energy of the reaction so it finishes sooner",
          "To distribute heat evenly so the thermometer measures the uniform temperature",
          "To increase the enthalpy change of the reaction by supplying kinetic energy",
          "To prevent any water from evaporating from the metal calorimeter can",
        ],
        answerIndex: 1,
        explanation:
          "Stirring mixes hot and cool regions of the liquid so the temperature is uniform throughout, ensuring the thermometer bulb reads a representative temperature rather than a local hot or cold spot. A common trap is claiming stirring changes ΔH or lowers Ea.",
        difficulty: "warmup",
        hints: [
          "Without stirring, where is the water hottest inside a can heated from below?",
          "Think about how stirring affects temperature uniformity rather than chemical energetics.",
        ],
        strategy: "Connect experimental technique to measurement reliability",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-05",
        question:
          "Dissolving solid ammonium nitrate in 100 g of water lowers the temperature from 21.5 °C to 14.0 °C. Using c = 4.2 J g⁻¹ °C⁻¹, how much energy is absorbed from the water?",
        options: [
          "3.15 kJ",
          "31.5 kJ",
          "5.88 kJ",
          "9.03 kJ",
        ],
        answerIndex: 0,
        explanation:
          "The temperature fall is ΔT = 21.5 − 14.0 = 7.5 °C. Therefore q = m × c × ΔT = 100 × 4.2 × 7.5 = 3150 J, which converts to 3.15 kJ by dividing by 1000. Common traps are substituting 14.0 °C (giving 5.88 kJ) or 21.5 °C (giving 9.03 kJ) instead of ΔT, or dividing by 100 instead of 1000 (giving 31.5 kJ).",
        difficulty: "core",
        hints: [
          "First find the temperature change: 21.5 − 14.0 = 7.5 °C.",
          "Calculate q = 100 × 4.2 × 7.5 in joules, then divide by 1000 for kilojoules.",
        ],
        strategy: "Compute ΔT first, then q = mcΔT ÷ 1000",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-06",
        question:
          "In a calorimetry experiment, 0.050 mol of ammonium nitrate dissolves in water and absorbs 1.30 kJ of thermal energy, causing the temperature to fall. What is the molar enthalpy change of solution, ΔH?",
        options: [
          "−26.0 kJ mol⁻¹",
          "+0.065 kJ mol⁻¹",
          "+26.0 kJ mol⁻¹",
          "−0.065 kJ mol⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "Divide energy in kJ by moles: 1.30 ÷ 0.050 = 26.0 kJ mol⁻¹. Because the temperature falls, the process is endothermic, so ΔH is positive: +26.0 kJ mol⁻¹. Frequent mistakes include attaching a negative sign (−26.0) out of habit or multiplying 1.30 × 0.050 instead of dividing (giving 0.065).",
        difficulty: "core",
        hints: [
          "Molar enthalpy change = energy (kJ) ÷ moles.",
          "Check the sign: a temperature fall means endothermic, so ΔH must be positive.",
        ],
        strategy: "Divide kJ by moles and assign sign from temperature direction",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-07",
        question:
          "Burning 0.64 g of methanol (Mr = 32) in a spirit burner heats 100 g of water from 19.0 °C to 44.0 °C. Using c = 4.2 J g⁻¹ °C⁻¹, what is the experimental molar enthalpy change of combustion, ΔH?",
        options: [
          "+525 kJ mol⁻¹",
          "−525 kJ mol⁻¹",
          "−924 kJ mol⁻¹",
          "−16.4 kJ mol⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "Step 1: ΔT = 44.0 − 19.0 = 25.0 °C, so q = 100 × 4.2 × 25.0 = 10 500 J = 10.5 kJ. Step 2: moles of methanol = 0.64 ÷ 32 = 0.020 mol. Step 3: ΔH = −(10.5 ÷ 0.020) = −525 kJ mol⁻¹ (negative because combustion is exothermic). Common traps are omitting the minus sign (+525), using T = 44.0 °C instead of ΔT (−924), or dividing by mass 0.64 g instead of moles (−16.4).",
        difficulty: "core",
        hints: [
          "Calculate q = 100 × 4.2 × (44.0 − 19.0) and convert from J to kJ.",
          "Find moles of methanol using moles = 0.64 ÷ 32.",
          "Divide energy (kJ) by moles and include the negative sign for combustion.",
        ],
        strategy: "Follow the 4-step calorimetry workflow: q → kJ → moles → signed ΔH",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-08",
        question:
          "A student measures the enthalpy of combustion of ethanol using a spirit burner and copper can, obtaining −820 kJ mol⁻¹ compared with the data-book value of −1367 kJ mol⁻¹. What is the single biggest reason why the experimental value is much less exothermic?",
        options: [
          "The ethanol had a higher relative molecular mass than stated in the data book",
          "The water absorbed extra thermal energy from the surrounding laboratory air",
          "The copper calorimeter catalysed the combustion and reduced the true ΔH",
          "A large amount of thermal energy was lost to the air, apparatus and hot gases",
        ],
        answerIndex: 3,
        explanation:
          "Heat loss to the surroundings (the air, the copper can, the thermometer, and rising hot combustion gases) is the largest source of error in a spirit-burner experiment, meaning far less heat reaches the water and the experimental |ΔH| is much smaller than the data-book value. A common trap is blaming a catalyst or claiming heat entered from the air (which would increase |ΔH|).",
        difficulty: "core",
        hints: [
          "When experimental |ΔH| is smaller than the data-book value, did the water capture MORE or LESS heat than theoretically released?",
          "Where does most of the missing heat from an open spirit-burner flame go?",
        ],
        strategy: "Evaluate direction of experimental error in burner calorimetry",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-09",
        question:
          "After burning hexane in a spirit burner beneath a copper can, a thick layer of black soot is seen on the base of the can. What caused the soot, and how does this affect the measured temperature rise of the water?",
        options: [
          "Complete combustion of hexane; it makes the measured temperature rise too large",
          "Evaporation of copper metal; it leaves the measured temperature rise unchanged",
          "Incomplete combustion forming carbon; it makes the measured temperature rise too small",
          "Condensation of carbon dioxide; it makes the measured temperature rise too large",
        ],
        answerIndex: 2,
        explanation:
          "Black soot is unburned carbon produced by incomplete combustion when oxygen supply is limited. Because the fuel does not burn completely to CO₂, less thermal energy is released per mole of hexane, making the water's temperature rise too small and the experimental ΔH numerically smaller. Students sometimes mistakenly think soot indicates extra-intense complete combustion.",
        difficulty: "core",
        hints: [
          "What chemical substance makes up black soot from a hydrocarbon flame?",
          "Does incomplete combustion release more or less energy than complete combustion?",
        ],
        strategy: "Connect visible soot to incomplete combustion and lower ΔT",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-10",
        question:
          "In a spirit-burner experiment, a student forgets to replace the cap on the burner after extinguishing the flame, so some volatile ethanol evaporates before the final weighing. How does this error affect the calculated value of |ΔH|?",
        options: [
          "Calculated |ΔH| is too small, because the recorded mass of fuel burned is too large",
          "Calculated |ΔH| is too large, because the recorded mass of fuel burned is too small",
          "Calculated |ΔH| is too large, because evaporating ethanol warms the water in the can",
          "Calculated |ΔH| is unaffected, because evaporation changes neither mass nor temperature",
        ],
        answerIndex: 0,
        explanation:
          "Evaporated ethanol reduces the final burner mass without producing any flame heat, making the apparent mass (and moles) of ethanol burned larger than the true amount burned. Dividing the same q by a larger number of moles makes the calculated |ΔH| too small. A common trap is predicting |ΔH| becomes too large by forgetting that moles is in the denominator of ΔH = q ÷ n.",
        difficulty: "challenge",
        hints: [
          "If extra ethanol evaporates before reweighing, does (initial mass − final mass) become larger or smaller?",
          "Since ΔH = q ÷ moles, what happens to the answer when you divide by a denominator that is too big?",
        ],
        strategy: "Trace error through ΔH = q ÷ moles",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-11",
        question:
          "In a fuel-burning calorimetry setup, a student places a draught shield around the spirit burner and moves the flame closer to the base of the copper can. What is the main purpose of these two improvements?",
        options: [
          "To reduce the specific heat capacity of the water inside the copper can",
          "To prevent carbon dioxide gas from escaping into the laboratory air",
          "To increase the activation energy required for the alcohol to burn",
          "To reduce heat loss to air currents so more flame energy reaches the water",
        ],
        answerIndex: 3,
        explanation:
          "A draught shield stops air currents from blowing hot gases away from the can, and positioning the flame closer reduces heat lost to the surrounding air so a larger fraction of the combustion energy transfers into the water. Students sometimes confuse shielding against draughts with sealing in carbon dioxide (which would actually extinguish the flame).",
        difficulty: "core",
        hints: [
          "Think about how wind or a large gap between flame and can affects heat transfer.",
          "Both modifications target the single biggest calorimetry error: heat loss to the surroundings.",
        ],
        strategy: "Match apparatus improvements to specific error sources",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-12",
        question:
          "Mixing 50 cm³ of 2.0 mol dm⁻³ HCl with 50 cm³ of 2.0 mol dm⁻³ NaOH in an insulated cup raises the temperature by 13.0 °C. Assuming 1 cm³ = 1 g and c = 4.2 J g⁻¹ °C⁻¹, what is ΔH per mole of water formed?",
        options: [
          "+54.6 kJ mol⁻¹",
          "−54.6 kJ mol⁻¹",
          "−27.3 kJ mol⁻¹",
          "−109.2 kJ mol⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "Total volume = 50 + 50 = 100 cm³, so m = 100 g and q = 100 × 4.2 × 13.0 = 5460 J = 5.46 kJ. Moles of HCl = 2.0 × 0.050 = 0.10 mol (matching 0.10 mol NaOH), forming 0.10 mol H₂O. Hence ΔH = −(5.46 ÷ 0.10) = −54.6 kJ mol⁻¹. Common errors are using m = 50 g or dividing by total reactant moles 0.20 mol (both giving −27.3), or using 0.050 mol instead of 0.10 mol (−109.2).",
        difficulty: "core",
        hints: [
          "Total mass of solution m = 50 + 50 = 100 g; calculate q = 100 × 4.2 × 13.0 and convert to kJ.",
          "Find moles of H₂O formed from HCl: n = 2.0 × (50 ÷ 1000) = 0.10 mol (do NOT add moles of HCl and NaOH together).",
          "Divide kJ by 0.10 mol and apply the negative sign for a temperature rise.",
        ],
        strategy: "Use total solution mass for q and 1:1 product moles for ΔH",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-13",
        question:
          "Excess zinc powder is added to 50 cm³ of 0.50 mol dm⁻³ copper(II) sulfate solution in a polystyrene cup. The temperature rises by 25.0 °C. Using m = 50 g and c = 4.2 J g⁻¹ °C⁻¹, what is ΔH per mole of copper(II) sulfate reacted?",
        options: [
          "−210 kJ mol⁻¹",
          "+210 kJ mol⁻¹",
          "−105 kJ mol⁻¹",
          "−420 kJ mol⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "Energy transferred: q = 50 × 4.2 × 25.0 = 5250 J = 5.25 kJ. Because zinc is in excess, copper(II) sulfate is the limiting reactant: n(CuSO₄) = 0.50 × (50 ÷ 1000) = 0.025 mol. Thus ΔH = −(5.25 ÷ 0.025) = −210 kJ mol⁻¹. Common traps are forgetting the concentration factor 0.50 (giving −105) or forgetting the minus sign (+210).",
        difficulty: "core",
        hints: [
          "Calculate q = 50 × 4.2 × 25.0 in joules, then divide by 1000 for kilojoules.",
          "Find moles of the limiting reactant CuSO₄ using n = concentration × volume (in dm³).",
          "Divide energy (kJ) by 0.025 mol and check the exothermic sign.",
        ],
        strategy: "Divide energy by moles of the limiting reactant",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-14",
        question:
          "When measuring the molar enthalpy change of the reaction between zinc powder and copper(II) sulfate solution, why is an excess of zinc powder added?",
        options: [
          "To raise the specific heat capacity of the aqueous solution to 4.2 J g⁻¹ °C⁻¹",
          "To act as a catalyst and make the enthalpy change ΔH more negative",
          "To ensure all the copper(II) sulfate reacts so the reacting moles are known accurately",
          "To increase the total mass of liquid heated so the temperature rise is smaller",
        ],
        answerIndex: 2,
        explanation:
          "Adding excess zinc guarantees that every mole of copper(II) sulfate in solution reacts completely, allowing us to calculate the exact moles of reaction from the volume and concentration of CuSO₄. A common trap is thinking extra zinc increases ΔH or acts as a catalyst.",
        difficulty: "core",
        hints: [
          "In ΔH = q ÷ moles, you must know the exact number of moles that actually reacted.",
          "If zinc were not in excess, could you be certain that all the copper(II) sulfate reacted?",
        ],
        strategy: "Explain why one reactant is placed in excess in calorimetry",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-15",
        question:
          "Complete combustion of a fuel sample transfers 12.6 kJ of thermal energy to 150 g of water initially at 18.0 °C. Using c = 4.2 J g⁻¹ °C⁻¹, what is the final temperature of the water?",
        options: [
          "20.0 °C",
          "38.0 °C",
          "48.0 °C",
          "18.02 °C",
        ],
        answerIndex: 1,
        explanation:
          "First convert q to joules: 12.6 kJ = 12 600 J. Rearranging q = m × c × ΔT gives ΔT = 12 600 ÷ (150 × 4.2) = 12 600 ÷ 630 = 20.0 °C. Adding this rise to the initial temperature gives 18.0 + 20.0 = 38.0 °C. Classic traps are stopping at ΔT = 20.0 °C without adding 18.0 °C, or forgetting to convert kJ to J (giving 18.02 °C).",
        difficulty: "challenge",
        hints: [
          "Convert 12.6 kJ into joules first (× 1000).",
          "Rearrange q = m × c × ΔT to solve for ΔT = q ÷ (m × c).",
          "Remember the question asks for the FINAL temperature, not just ΔT.",
        ],
        strategy: "Rearrange q = mcΔT and add ΔT to initial temperature",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-16",
        question:
          "Burning 0.90 g of ethanol heats 100 g of water by 15.0 °C. Assuming the same fraction of heat reaches the water, what temperature rise would burning 0.90 g of ethanol produce in 250 g of water?",
        options: [
          "15.0 °C",
          "37.5 °C",
          "7.5 °C",
          "6.0 °C",
        ],
        answerIndex: 3,
        explanation:
          "Burning the same 0.90 g of ethanol transfers the same energy q to the water. Since m × ΔT = q ÷ c is constant, increasing the mass of water by a factor of 250 ÷ 100 = 2.5 divides ΔT by 2.5: 15.0 ÷ 2.5 = 6.0 °C. Common errors are multiplying by 2.5 (giving 37.5 °C) or assuming ΔT stays 15.0 °C because the fuel mass did not change.",
        difficulty: "challenge",
        hints: [
          "Does burning the same 0.90 g of ethanol supply the same energy q?",
          "If the same heat is shared across 2.5 times as much water, does ΔT increase or decrease?",
          "Check using q = 100 × 4.2 × 15.0 = 6300 J, then ΔT = 6300 ÷ (250 × 4.2).",
        ],
        strategy: "Use inverse proportionality between m and ΔT at fixed q",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-17",
        question:
          "In a spirit-burner setup, propanol (Mr = 60) gives an experimental combustion enthalpy change of ΔH = −1050 kJ mol⁻¹. What mass of propanol must be burned to raise the temperature of 200 g of water by 25.0 °C? (c = 4.2 J g⁻¹ °C⁻¹)",
        options: [
          "1.20 g",
          "0.020 g",
          "0.60 g",
          "2.40 g",
        ],
        answerIndex: 0,
        explanation:
          "Energy needed: q = 200 × 4.2 × 25.0 = 21 000 J = 21.0 kJ. Moles of propanol required = 21.0 ÷ 1050 = 0.020 mol. Mass of propanol = moles × Mr = 0.020 × 60 = 1.20 g. Common traps are stopping at 0.020 (moles instead of grams) or mistakenly using 100 g of water instead of 200 g (giving 0.60 g).",
        difficulty: "challenge",
        hints: [
          "Find the energy needed in kJ: q = 200 × 4.2 × 25.0 ÷ 1000.",
          "Divide energy (kJ) by 1050 kJ mol⁻¹ to find moles of propanol.",
          "Convert moles to grams using mass = moles × Mr (60).",
        ],
        strategy: "Work backwards: q → moles → mass",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-18",
        question:
          "How should a student accurately determine the mass of liquid ethanol burned in a spirit-burner calorimetry experiment?",
        options: [
          "Measure the volume of ethanol poured into the burner before lighting it",
          "Weigh the empty copper can before and after heating the water",
          "Weigh the capped spirit burner before and after burning, then find the difference",
          "Weigh the water before and after heating, then subtract the mass of the thermometer",
        ],
        answerIndex: 2,
        explanation:
          "Weighing the spirit burner with its cap on before lighting and immediately after extinguishing gives the exact mass of ethanol consumed by subtraction, while keeping the cap on prevents extra mass loss by evaporation. Measuring only the initial volume poured in does not tell you how much actually burned.",
        difficulty: "warmup",
        hints: [
          "You only burn a small fraction of the ethanol inside the spirit burner.",
          "How do you find how much fuel disappeared, while preventing evaporation during weighing?",
        ],
        strategy: "Use mass-by-difference with capped burner",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-19",
        question:
          "Mixing 50 cm³ of 1.0 mol dm⁻³ HCl with 50 cm³ of 1.0 mol dm⁻³ NaOH gives a temperature rise of 6.8 °C. Assuming no heat loss, what temperature rise is expected when 100 cm³ of 1.0 mol dm⁻³ HCl is mixed with 100 cm³ of 1.0 mol dm⁻³ NaOH?",
        options: [
          "13.6 °C, because twice as many moles of acid and alkali react",
          "3.4 °C, because twice the volume of solution has to be heated",
          "27.2 °C, because both the volume and the heat released double",
          "6.8 °C, because both the energy released and the mass of solution double",
        ],
        answerIndex: 3,
        explanation:
          "Doubling the volume of both reactants doubles the moles reacting and therefore doubles the energy released (q), but it also doubles the total mass of solution (m) being heated (from 100 g to 200 g). In ΔT = q ÷ (m × c), the two factors of 2 cancel out, leaving ΔT unchanged at 6.8 °C. The classic trap is thinking twice the moles automatically doubles ΔT (13.6 °C).",
        difficulty: "challenge",
        hints: [
          "Compare how BOTH q (energy released) and m (total mass of solution) change when volumes double.",
          "Substitute 2q and 2m into ΔT = q ÷ (m × c).",
        ],
        strategy: "Scale numerator q and denominator m together in ΔT = q/(mc)",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm5-20",
        question:
          "Mixing 50 cm³ of 1.0 mol dm⁻³ HCl with 50 cm³ of 1.0 mol dm⁻³ NaOH gives a temperature rise of 6.8 °C and ΔH = −57 kJ mol⁻¹. If the experiment is repeated with 50 cm³ of 2.0 mol dm⁻³ HCl and 50 cm³ of 2.0 mol dm⁻³ NaOH (assuming no heat loss), what happens to ΔT and molar ΔH?",
        options: [
          "ΔT stays 6.8 °C and molar ΔH doubles to −114 kJ mol⁻¹",
          "ΔT doubles to 13.6 °C and molar ΔH stays −57 kJ mol⁻¹",
          "ΔT doubles to 13.6 °C and molar ΔH doubles to −114 kJ mol⁻¹",
          "ΔT stays 6.8 °C and molar ΔH stays −57 kJ mol⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "Doubling the concentration while keeping the volumes at 50 + 50 = 100 cm³ doubles the moles reacting (and thus doubles q), while the mass of solution m remains 100 g — so ΔT doubles to 13.6 °C. However, molar ΔH is energy per mole (2q ÷ 2n), so it stays constant at −57 kJ mol⁻¹. A frequent trap is doubling molar ΔH whenever ΔT doubles.",
        difficulty: "challenge",
        hints: [
          "Here total solution mass stays 100 g, while moles reacting double: what happens to q and ΔT?",
          "Molar ΔH is energy PER MOLE — does doubling concentration change the heat released per mole of water formed?",
        ],
        strategy: "Separate ΔT (depends on concentration) from molar ΔH (does not)",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
    ],
  },
  {
    id: "chem-energetics-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Exam-style synoptic challenge: multi-step calorimetry, unknown bond energies, reverse profiles and data evaluation.",
    questions: [
      {
        id: "chem-energetics-bm6-01",
        question:
          "In a neutralisation experiment, 40 cm³ of 1.5 mol dm⁻³ nitric acid (HNO₃) is poured into 60 cm³ of 1.5 mol dm⁻³ potassium hydroxide (KOH) in a lidded polystyrene cup, raising the temperature by 8.0 °C. Assuming 1 cm³ = 1 g and c = 4.2 J g⁻¹ °C⁻¹, what is ΔH per mole of water formed?",
        options: [
          "−37.3 kJ mol⁻¹",
          "−56.0 kJ mol⁻¹",
          "−22.4 kJ mol⁻¹",
          "+56.0 kJ mol⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "Total volume = 40 + 60 = 100 cm³, so m = 100 g and q = 100 × 4.2 × 8.0 = 3360 J = 3.36 kJ. Moles of HNO₃ = 1.5 × 0.040 = 0.060 mol, whereas moles of KOH = 1.5 × 0.060 = 0.090 mol (in excess). Therefore HNO₃ is limiting and 0.060 mol of H₂O forms, giving ΔH = −(3.36 ÷ 0.060) = −56.0 kJ mol⁻¹. Common traps are dividing by the excess KOH (0.090 mol, giving −37.3) or by total reactant moles (0.150 mol, giving −22.4).",
        difficulty: "challenge",
        hints: [
          "Calculate moles of HNO₃ (in 40 cm³) and moles of KOH (in 60 cm³) to find which is limiting.",
          "Calculate q = 100 × 4.2 × 8.0 (in kJ) using the combined volume 40 + 60 = 100 cm³, then divide by the limiting moles.",
          "Attach the negative sign because neutralisation raises the temperature.",
        ],
        strategy: "Identify the limiting reactant before computing molar ΔH",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm6-02",
        question:
          "Ethene reacts with chlorine gas: C₂H₄(g) + Cl₂(g) → CH₂ClCH₂Cl(g), with ΔH = −170 kJ mol⁻¹. The four C–H bonds are unchanged. Given C=C = 612, Cl–Cl = 243 and C–C = 347 kJ mol⁻¹, what is the C–Cl bond energy?",
        options: [
          "678 kJ mol⁻¹",
          "169 kJ mol⁻¹",
          "512.5 kJ mol⁻¹",
          "339 kJ mol⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "Net bonds broken: C=C (612) + Cl–Cl (243) = 855 kJ. Net bonds formed: C–C (347) + 2 × E(C–Cl). Using ΔH = broken − formed: −170 = 855 − [347 + 2E(C–Cl)], so 347 + 2E(C–Cl) = 855 + 170 = 1025, giving 2E(C–Cl) = 678 and E(C–Cl) = 339 kJ mol⁻¹. Common traps are forgetting to divide by 2 (678), making a sign error with −170 (169), or omitting the C–C bond formed (512.5).",
        difficulty: "challenge",
        hints: [
          "Net broken = C=C + Cl–Cl = 855 kJ; net formed = C–C + 2 × E(C–Cl).",
          "Substitute carefully with the negative sign: −170 = 855 − (347 + 2x).",
          "Solve for 2x = 678, then divide by 2 because TWO C–Cl bonds form.",
        ],
        strategy: "Track sign of ΔH and bond multiplicity when solving for an unknown bond energy",
        guideRef: "Calculating ΔH from Bond Energies",
      },
      {
        id: "chem-energetics-bm6-03",
        question:
          "Ethanol vapour burns completely: C₂H₅OH(g) + 3O₂(g) → 2CO₂(g) + 3H₂O(g). Ethanol has 1 C–C, 5 C–H, 1 C–O and 1 O–H bond. Using C–C = 347, C–H = 413, C–O = 358, O–H = 464, O=O = 498 and C=O = 805 kJ mol⁻¹, what is ΔH?",
        options: [
          "−1276 kJ mol⁻¹",
          "+1276 kJ mol⁻¹",
          "−1740 kJ mol⁻¹",
          "+116 kJ mol⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "Bonds broken: 1 C–C (347) + 5 C–H (2065) + 1 C–O (358) + 1 O–H (464) + 3 O=O (1494) = 4728 kJ. Bonds formed: 4 C=O in 2CO₂ (3220) + 6 O–H in 3H₂O (2784) = 6004 kJ. Thus ΔH = 4728 − 6004 = −1276 kJ mol⁻¹. Common mistakes are omitting the O–H bond inside ethanol (−1740), counting only 3 O–H bonds in 3H₂O (+116), or reversing the subtraction (+1276).",
        difficulty: "challenge",
        hints: [
          "Sum all five bond types on the reactant side: 347 + 5(413) + 358 + 464 + 3(498).",
          "On the product side, 2CO₂ has 4 C=O bonds and 3H₂O has 6 O–H bonds.",
          "Compute ΔH = 4728 − 6004.",
        ],
        strategy: "Itemise every bond in ethanol systematically before summing",
        guideRef: "Calculating ΔH from Bond Energies",
      },
      {
        id: "chem-energetics-bm6-04",
        question:
          "A student compares two liquid fuels by heating 100 g of water by exactly 20 °C in the same copper calorimeter. It takes 0.80 g of Fuel X, whereas it takes 1.25 g of Fuel Y to achieve the same 20 °C rise. Which conclusion is correct?",
        options: [
          "Fuel Y releases more energy per gram because a greater mass of it burned",
          "Both fuels release the same energy per gram because ΔT is 20 °C for both",
          "Fuel X releases more energy per gram because less mass gave the same energy",
          "Fuel Y has a higher specific heat capacity than Fuel X in the copper can",
        ],
        answerIndex: 2,
        explanation:
          "Because the same 100 g of water is heated by the same 20 °C, both tests transferred the same thermal energy (8.4 kJ) to the water. Needing only 0.80 g of Fuel X (10.5 kJ g⁻¹) instead of 1.25 g of Fuel Y (6.72 kJ g⁻¹) proves Fuel X releases more energy per gram. A common trap is assuming a larger mass burned means a stronger fuel.",
        difficulty: "core",
        hints: [
          "Both experiments transferred the same amount of heat q to the water.",
          "If two fuels supply the same heat, which one packs more energy into each gram — the one needing less mass or more mass?",
        ],
        strategy: "Compare energy per gram when total q is fixed",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm6-05",
        question:
          "Burning 1.50 g of propan-1-ol (Mr = 60) heats 200 g of water from 21.0 °C to 56.0 °C. Using c = 4.2 J g⁻¹ °C⁻¹, what is the experimental ΔH of combustion of propan-1-ol?",
        options: [
          "+1176 kJ mol⁻¹",
          "−588 kJ mol⁻¹",
          "−19.6 kJ mol⁻¹",
          "−1176 kJ mol⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "ΔT = 56.0 − 21.0 = 35.0 °C, so q = 200 × 4.2 × 35.0 = 29 400 J = 29.4 kJ. Moles of propan-1-ol = 1.50 ÷ 60 = 0.025 mol. Dividing and applying the exothermic sign gives ΔH = −(29.4 ÷ 0.025) = −1176 kJ mol⁻¹. Common traps are using 100 g instead of 200 g (−588), dividing by grams instead of moles (−19.6), or omitting the minus sign (+1176).",
        difficulty: "challenge",
        hints: [
          "Calculate ΔT = 56.0 − 21.0 = 35.0 °C, then q = 200 × 4.2 × 35.0 ÷ 1000.",
          "Convert 1.50 g to moles using Mr = 60.",
          "Divide kJ by moles and add the negative sign for combustion.",
        ],
        strategy: "Execute full spirit-burner ΔH calculation",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm6-06",
        question:
          "Burning 0.020 mol of ethanol should theoretically release 27.3 kJ according to the data book. In a school spirit-burner experiment, burning 0.020 mol of ethanol raises the temperature of 200 g of water by 19.5 °C (c = 4.2 J g⁻¹ °C⁻¹). What percentage of the theoretical energy was transferred to the water?",
        options: [
          "60.0%",
          "40.0%",
          "30.0%",
          "16.4%",
        ],
        answerIndex: 0,
        explanation:
          "Energy captured by the water: q = 200 × 4.2 × 19.5 = 16 380 J = 16.38 kJ. As a percentage of the theoretical 27.3 kJ, this is (16.38 ÷ 27.3) × 100 = 60.0% (the remaining 40.0% was lost to the surroundings and apparatus). Common traps are giving the percentage lost (40.0%) instead of transferred, or using m = 100 g (30.0%).",
        difficulty: "challenge",
        hints: [
          "Calculate q = 200 × 4.2 × 19.5 and convert to kJ.",
          "Divide the measured kJ by 27.3 kJ and multiply by 100%.",
        ],
        strategy: "Compute experimental heat transfer efficiency",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm6-07",
        question:
          "Equal small amounts (0.010 mol) of four metals are added separately to excess 50 cm³ portions of copper(II) sulfate solution in identical polystyrene cups. The measured temperature changes are: Metal P = +32 °C, Metal Q = +18 °C, Metal R = +9 °C, Metal S = 0 °C. Which conclusion is best supported by these results?",
        options: [
          "Metal S undergoes an endothermic reaction that absorbs all the heat released",
          "Metal R releases the greatest quantity of thermal energy per mole reacted",
          "Metal P has the most negative ΔH of the four reactions tested with copper(II) sulfate",
          "Metal Q releases more energy than Metal P because its temperature rise is smaller",
        ],
        answerIndex: 2,
        explanation:
          "With equal moles of metal and identical volumes of solution, a larger positive ΔT corresponds directly to more energy released per mole and therefore a more negative ΔH. Metal P (+32 °C) has the most negative ΔH, while Metal S (0 °C) simply did not react. A common trap is misinterpreting 0 °C as an endothermic reaction.",
        difficulty: "core",
        hints: [
          "Since moles and solution mass are constant, ΔT is directly proportional to |ΔH|.",
          "What does a 0 °C change mean: endothermic, or no reaction taking place?",
        ],
        strategy: "Compare ΔH magnitudes from controlled calorimetry data",
        guideRef: "Interpreting Energy Changes from Evidence",
      },
      {
        id: "chem-energetics-bm6-08",
        question:
          "An endothermic reaction has reactants at 75 kJ mol⁻¹ and ΔH = +55 kJ mol⁻¹. When a catalyst is added, the activation energy is 90 kJ mol⁻¹, which is 45 kJ mol⁻¹ lower than the uncatalysed activation energy. What are the uncatalysed peak energy level and the products energy level?",
        options: [
          "Uncatalysed peak = 165 kJ mol⁻¹; products = 130 kJ mol⁻¹",
          "Uncatalysed peak = 210 kJ mol⁻¹; products = 130 kJ mol⁻¹",
          "Uncatalysed peak = 135 kJ mol⁻¹; products = 130 kJ mol⁻¹",
          "Uncatalysed peak = 210 kJ mol⁻¹; products = 20 kJ mol⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "Products sit ΔH above reactants: 75 + 55 = 130 kJ mol⁻¹. The uncatalysed activation energy is 90 + 45 = 135 kJ mol⁻¹, so the uncatalysed peak is 75 + 135 = 210 kJ mol⁻¹. Common traps include giving the catalysed peak (75 + 90 = 165), quoting uncatalysed Ea (135) without adding the reactants level (75), or subtracting ΔH from reactants (20).",
        difficulty: "challenge",
        hints: [
          "Products level = reactants + ΔH = 75 + 55.",
          "Uncatalysed Ea = catalysed Ea + 45 = 90 + 45.",
          "Uncatalysed peak = reactants level + uncatalysed Ea.",
        ],
        strategy: "Reconstruct all energy levels from relative changes",
        guideRef: "Energy Level Diagrams",
      },
      {
        id: "chem-energetics-bm6-09",
        question:
          "A student calculates ΔH for the combustion of hydrogen using average bond energies and obtains −243 kJ mol⁻¹, but the data-book value for forming liquid water H₂O(l) is −286 kJ mol⁻¹. Apart from bond energies being average values, why does the data-book value for forming H₂O(l) differ from the bond-energy calculation?",
        options: [
          "Bond energies apply only to gases, and condensing H₂O(g) to H₂O(l) releases extra energy",
          "Liquid water has weaker O–H covalent bonds than steam, so less energy is released",
          "Oxygen gas becomes a liquid during combustion and absorbs 43 kJ mol⁻¹ of heat",
          "Bond-energy calculations omit the activation energy needed to ignite hydrogen gas",
        ],
        answerIndex: 0,
        explanation:
          "Bond-energy calculations strictly model gaseous reactants forming gaseous H₂O(g). When steam condenses into liquid H₂O(l), additional energy is released as intermolecular forces form, making the experimental ΔH for forming liquid water more negative (−286 vs −243 kJ mol⁻¹). A common trap is blaming activation energy, which never changes ΔH.",
        difficulty: "core",
        hints: [
          "Notice the state symbol difference: bond energies give H₂O(g), whereas the data book quotes H₂O(l).",
          "Does condensing a gas into a liquid absorb energy or release energy?",
        ],
        strategy: "Account for physical state changes beyond gas-phase bond energies",
        guideRef: "Calculating ΔH from Bond Energies",
      },
      {
        id: "chem-energetics-bm6-10",
        question:
          "Propane burns completely in oxygen: C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(g). Using C–C = 347, C–H = 413, O=O = 498, C=O = 805 and O–H = 464 kJ mol⁻¹, what is ΔH?",
        options: [
          "+2054 kJ mol⁻¹",
          "−1707 kJ mol⁻¹",
          "+361 kJ mol⁻¹",
          "−2054 kJ mol⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "Bonds broken: 2 × C–C (694) + 8 × C–H (3304) + 5 × O=O (2490) = 6488 kJ. Bonds formed: 6 × C=O in 3CO₂ (4830) + 8 × O–H in 4H₂O (3712) = 8542 kJ. Therefore ΔH = 6488 − 8542 = −2054 kJ mol⁻¹. Common traps are counting 3 C–C bonds instead of 2 (−1707), counting only 3 C=O bonds in 3CO₂ (+361), or flipping the sign (+2054).",
        difficulty: "challenge",
        hints: [
          "Propane (CH₃–CH₂–CH₃) has 2 C–C bonds and 8 C–H bonds; 5O₂ has 5 O=O bonds.",
          "3CO₂ contains 6 C=O bonds; 4H₂O contains 8 O–H bonds.",
          "Total broken = 6488 kJ; total formed = 8542 kJ; ΔH = broken − formed.",
        ],
        strategy: "Verify C–C chain count and CO₂/H₂O bond multiplicities",
        guideRef: "Calculating ΔH from Bond Energies",
      },
      {
        id: "chem-energetics-bm6-11",
        question:
          "A chemical reaction has ΔH = +145 kJ mol⁻¹. If the total energy absorbed to break all the bonds in the reactants is 1820 kJ mol⁻¹, what is the total energy released when all the bonds in the products form?",
        options: [
          "1965 kJ mol⁻¹",
          "1675 kJ mol⁻¹",
          "1530 kJ mol⁻¹",
          "2110 kJ mol⁻¹",
        ],
        answerIndex: 1,
        explanation:
          "Using ΔH = Σ(bonds broken) − Σ(bonds formed): +145 = 1820 − Σ(formed), so Σ(formed) = 1820 − 145 = 1675 kJ mol⁻¹. Since the reaction is endothermic (ΔH positive), less energy must be released forming bonds than was absorbed breaking them. A common trap is adding 145 to 1820 (1965 kJ mol⁻¹), which would actually describe an exothermic reaction.",
        difficulty: "core",
        hints: [
          "Because ΔH is positive (endothermic), should energy released making bonds be LESS or MORE than 1820 kJ mol⁻¹?",
          "Substitute into +145 = 1820 − Σ(bonds formed).",
        ],
        strategy: "Sanity-check relative magnitudes from the sign of ΔH",
        guideRef: "Bond Breaking and Bond Making",
      },
      {
        id: "chem-energetics-bm6-12",
        question:
          "When 11.1 g of anhydrous calcium chloride (CaCl₂, Mr = 111) dissolves in 100 g of water in an insulated cup, the temperature rises from 20.0 °C to 38.0 °C. Using m = 100 g and c = 4.2 J g⁻¹ °C⁻¹, what is the molar enthalpy change of solution, ΔH?",
        options: [
          "+75.6 kJ mol⁻¹",
          "−7.56 kJ mol⁻¹",
          "−75.6 kJ mol⁻¹",
          "−159.6 kJ mol⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "ΔT = 38.0 − 20.0 = 18.0 °C, so q = 100 × 4.2 × 18.0 = 7560 J = 7.56 kJ. Moles of CaCl₂ = 11.1 ÷ 111 = 0.100 mol. Because the temperature rises, dissolving CaCl₂ is exothermic: ΔH = −(7.56 ÷ 0.100) = −75.6 kJ mol⁻¹. Common traps are assuming all dissolving is endothermic like NH₄NO₃ (+75.6), forgetting to divide by 0.100 mol (−7.56), or using T_final = 38.0 °C instead of ΔT (−159.6).",
        difficulty: "core",
        hints: [
          "Calculate q = 100 × 4.2 × (38.0 − 20.0) and convert from J to kJ.",
          "Find moles of CaCl₂ = 11.1 ÷ 111 = 0.100 mol.",
          "Check the sign carefully: the temperature ROSE, so is this dissolving exothermic or endothermic?",
        ],
        strategy: "Determine sign from temperature change, not from assumptions about dissolving",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm6-13",
        question:
          "Inside a hot car engine, nitrogen reacts with oxygen: N₂(g) + O₂(g) → 2NO(g), with ΔH = +181 kJ mol⁻¹. Given N≡N = 945 and O=O = 498 kJ mol⁻¹, what is the average nitrogen–oxygen bond energy in NO?",
        options: [
          "1262 kJ mol⁻¹",
          "812 kJ mol⁻¹",
          "721.5 kJ mol⁻¹",
          "631 kJ mol⁻¹",
        ],
        answerIndex: 3,
        explanation:
          "Bonds broken: N≡N (945) + O=O (498) = 1443 kJ. Bonds formed: 2 × E(NO). From ΔH = broken − formed: +181 = 1443 − 2E(NO), so 2E(NO) = 1443 − 181 = 1262 kJ, giving E(NO) = 1262 ÷ 2 = 631 kJ mol⁻¹. Common errors are forgetting to divide by 2 (1262), adding 181 instead of subtracting (812), or averaging the reactant bonds without using ΔH (721.5).",
        difficulty: "challenge",
        hints: [
          "Calculate Σ(bonds broken) = 945 + 498 = 1443 kJ.",
          "Remember 2NO forms TWO nitrogen–oxygen bonds: +181 = 1443 − 2x.",
          "Solve for 2x first, then divide by 2.",
        ],
        strategy: "Solve ΔH = broken − 2x for an unknown product bond energy",
        guideRef: "Calculating ΔH from Bond Energies",
      },
      {
        id: "chem-energetics-bm6-14",
        question:
          "Methane burns completely in excess oxygen to form CO₂ and H₂O, but in limited oxygen it burns incompletely to form CO and H₂O. Why does incomplete combustion release less energy per mole of methane than complete combustion?",
        options: [
          "Less energy is released forming bonds when carbon monoxide or carbon forms instead of CO₂",
          "More C–H bonds in each methane molecule have to be broken when oxygen is limited",
          "Incomplete combustion is an endothermic reaction with a positive enthalpy change",
          "Carbon monoxide reacts with water vapour to absorb all the heat from the flame",
        ],
        answerIndex: 0,
        explanation:
          "Complete combustion oxidises carbon all the way to CO₂ (which contains two very strong C=O bonds per molecule), releasing the maximum bond-making energy. Incomplete combustion forms CO or carbon soot instead, releasing less energy overall per mole of fuel. A common trap is claiming incomplete combustion is endothermic — it is still exothermic, just less strongly so.",
        difficulty: "core",
        hints: [
          "Both complete and incomplete combustion break all four C–H bonds in CH₄.",
          "Compare the bond-making energy released when forming CO₂ versus forming CO or soot.",
        ],
        strategy: "Explain combustion efficiency using bond making",
        guideRef: "Common Examples and Applications",
      },
      {
        id: "chem-energetics-bm6-15",
        question:
          "For a reaction, Σ(bonds broken) = 2410 kJ mol⁻¹ and Σ(bonds formed) = 2690 kJ mol⁻¹. On its energy level diagram, the reactants are drawn at 350 kJ mol⁻¹. At what energy level must the products be drawn?",
        options: [
          "630 kJ mol⁻¹",
          "280 kJ mol⁻¹",
          "70 kJ mol⁻¹",
          "−280 kJ mol⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "First calculate ΔH = Σ(broken) − Σ(formed) = 2410 − 2690 = −280 kJ mol⁻¹ (exothermic). Therefore the products sit 280 kJ mol⁻¹ below the reactants: E(products) = 350 + (−280) = 70 kJ mol⁻¹. Common traps are adding 280 instead of subtracting (630) or plotting ΔH (−280) directly as if reactants were at zero.",
        difficulty: "challenge",
        hints: [
          "Calculate ΔH = 2410 − 2690 first to see whether products sit above or below reactants.",
          "Apply E(products) = E(reactants) + ΔH starting from 350 kJ mol⁻¹.",
        ],
        strategy: "Bridge bond-energy ΔH to energy level diagram coordinates",
        guideRef: "Energy Level Diagrams",
      },
      {
        id: "chem-energetics-bm6-16",
        question:
          "Two students perform the same neutralisation reaction with identical volumes and concentrations of HCl and NaOH. Student 1 uses a polystyrene cup with a lid and records ΔT = 6.6 °C. Student 2 uses a heavy glass beaker without a lid and records ΔT = 5.1 °C. Why is Student 2's temperature rise smaller?",
        options: [
          "Glass slows down the neutralisation so fewer moles of water are formed",
          "More thermal energy is absorbed by the glass beaker and lost to the air",
          "Glass has a lower melting point and makes the reaction slightly endothermic",
          "The glass beaker dilutes the acid so the true molar ΔH becomes less negative",
        ],
        answerIndex: 1,
        explanation:
          "Both reactions release the same chemical energy, but a heavy open glass beaker absorbs a significant share of that heat itself and lets heat escape rapidly into the room air, leaving less energy in the solution and causing a smaller ΔT. Students sometimes mistakenly think glass alters the chemistry or reduces the true ΔH.",
        difficulty: "core",
        hints: [
          "Both students reacted identical amounts of HCl and NaOH, so was the chemical energy released any different?",
          "Compare where the released thermal energy goes in an open glass beaker versus an insulated lidded cup.",
        ],
        strategy: "Evaluate calorimeter heat capacity and heat loss",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm6-17",
        question:
          "Dissolving ammonium nitrate (Mr = 80) in water has ΔH = +25.2 kJ mol⁻¹. If 8.0 g of ammonium nitrate is dissolved in 100 g of water at 22.0 °C in a perfectly insulated cup (c = 4.2 J g⁻¹ °C⁻¹), what is the final temperature of the water?",
        options: [
          "28.0 °C",
          "6.0 °C",
          "19.0 °C",
          "16.0 °C",
        ],
        answerIndex: 3,
        explanation:
          "Moles of NH₄NO₃ = 8.0 ÷ 80 = 0.10 mol. Energy absorbed from the water: q = 0.10 × 25.2 = 2.52 kJ = 2520 J. Temperature change: ΔT = 2520 ÷ (100 × 4.2) = 2520 ÷ 420 = 6.0 °C. Because ΔH is positive (endothermic), the temperature falls from 22.0 °C to 22.0 − 6.0 = 16.0 °C. Common traps are adding 6.0 °C instead of subtracting (28.0 °C) or quoting ΔT itself (6.0 °C).",
        difficulty: "challenge",
        hints: [
          "Find moles = 8.0 ÷ 80, then find energy absorbed q = moles × 25.2 kJ and convert to joules.",
          "Calculate ΔT = q ÷ (100 × 4.2).",
          "Check the sign of ΔH (+25.2 kJ mol⁻¹): should you SUBTRACT or ADD ΔT to 22.0 °C?",
        ],
        strategy: "Work backwards from positive ΔH to a cooling temperature drop",
        guideRef: "Calorimetry: Measuring Energy Changes (q = mcΔT)",
      },
      {
        id: "chem-energetics-bm6-18",
        question:
          "Neutralising 1 mol of HCl with 1 mol of NaOH forms 1 mol of water and has ΔH = −57 kJ mol⁻¹. When 1 mol of sulfuric acid (H₂SO₄) is completely neutralised by 2 mol of NaOH (H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O), approximately what is ΔH for the equation as written?",
        options: [
          "−114 kJ mol⁻¹",
          "−57 kJ mol⁻¹",
          "−28.5 kJ mol⁻¹",
          "+114 kJ mol⁻¹",
        ],
        answerIndex: 0,
        explanation:
          "Strong-acid neutralisation is fundamentally H⁺(aq) + OH⁻(aq) → H₂O(l), releasing about 57 kJ per mole of water formed. Because 1 mol of H₂SO₄ reacts with 2 mol of NaOH to form 2 mol of H₂O, the enthalpy change for the equation as written is 2 × (−57) = −114 kJ mol⁻¹. A frequent trap is assuming every acid-alkali neutralisation equation has ΔH = −57 kJ mol⁻¹ regardless of how many moles of water form.",
        difficulty: "core",
        hints: [
          "Compare how many moles of H₂O are formed in H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O versus HCl + NaOH → NaCl + H₂O.",
          "Scale −57 kJ mol⁻¹ by the number of moles of water formed in the equation.",
        ],
        strategy: "Scale neutralisation enthalpy by moles of water formed",
        guideRef: "Exothermic and Endothermic Reactions",
      },
      {
        id: "chem-energetics-bm6-19",
        question:
          "A student investigates the heat released per gram by burning methanol, ethanol and propanol in turn under a copper can containing water. Which set of variables must ALL be kept constant to make the comparison a fair test?",
        options: [
          "The temperature rise of the water, the final mass of the burner, and the formula of the alcohol",
          "The mass of water in the can, the height of the flame below the can, and the same calorimeter",
          "The number of carbon atoms in the alcohol, the starting temperature, and the colour of the flame",
          "The room temperature, the mass of soot formed, and the enthalpy change per mole of fuel",
        ],
        answerIndex: 1,
        explanation:
          "For a fair comparison across different alcohols, the apparatus geometry and water mass must stay identical — keeping the same mass of water, the same flame-to-can distance, and the same copper calorimeter ensures heat-loss conditions are matched as closely as possible. A common trap is listing dependent outcomes (like temperature rise or soot formed) or the independent variable (formula of alcohol) as control variables.",
        difficulty: "core",
        hints: [
          "Identify which variable you deliberately change (the alcohol) and which variables you measure (mass burned, ΔT).",
          "Control variables must be apparatus and setup conditions you can hold fixed before starting each trial.",
        ],
        strategy: "Separate control variables from independent and dependent variables",
        guideRef: "Interpreting Energy Changes from Evidence",
      },
      {
        id: "chem-energetics-bm6-20",
        question:
          "In industry, carbon monoxide reacts with steam to produce extra hydrogen: CO(g) + H₂O(g) → CO₂(g) + H₂(g). Using bond energies C≡O = 1077, O–H = 464, C=O = 805 and H–H = 436 kJ mol⁻¹, what is ΔH for this reaction?",
        options: [
          "+41 kJ mol⁻¹",
          "+764 kJ mol⁻¹",
          "−41 kJ mol⁻¹",
          "−505 kJ mol⁻¹",
        ],
        answerIndex: 2,
        explanation:
          "Bonds broken: 1 × C≡O (1077) + 2 × O–H in H₂O (928) = 2005 kJ. Bonds formed: 2 × C=O in CO₂ (1610) + 1 × H–H (436) = 2046 kJ. Thus ΔH = 2005 − 2046 = −41 kJ mol⁻¹ (slightly exothermic). Common traps are counting only 1 C=O bond in CO₂ (+764), counting only 1 O–H bond in H₂O (−505), or subtracting broken from formed (+41).",
        difficulty: "challenge",
        hints: [
          "H₂O contains TWO O–H bonds, and CO₂ contains TWO C=O bonds.",
          "Sum broken = 1077 + 2(464) = 2005 kJ; sum formed = 2(805) + 436 = 2046 kJ.",
          "Compute ΔH = broken − formed.",
        ],
        strategy: "Double-check bond counts in triatomic molecules H₂O and CO₂",
        guideRef: "Calculating ΔH from Bond Energies",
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
