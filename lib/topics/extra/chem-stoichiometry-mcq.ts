import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-stoichiometry-bm1-11",
    question:
      "Why is it essential to write the symbol for cobalt as Co rather than CO in a chemical equation?",
    options: [
      "CO represents two cobalt atoms joined together in a pair",
      "CO represents the compound carbon monoxide, not the element cobalt",
      "CO represents a positively charged cobalt ion in aqueous solution",
      "CO represents solid cobalt whereas Co represents molten cobalt",
    ],
    answerIndex: 1,
    explanation:
      "Chemical symbols have a capital first letter and a lowercase second letter, so Co is the element cobalt whereas CO contains two capital letters representing the compound carbon monoxide (one C and one O atom). A common trap is assuming CO is just uppercase styling for cobalt or means two cobalt atoms (which would be written Co₂).",
    difficulty: "warmup",
    hints: [
      "Remember the capitalisation rule for 1- and 2-letter element symbols on the periodic table.",
      "Every new capital letter in a chemical formula marks the start of a different element.",
    ],
    strategy: "Apply chemical symbol capitalisation rules",
    guideRef: "Chemical Symbols, Formulae and Equations",
  },
  {
    id: "chem-stoichiometry-bm1-12",
    question:
      "Sodium chloride crystals are completely dissolved in distilled water to make a salt solution. Which state symbol should be written after NaCl in a chemical equation?",
    options: [
      "(l), because the salt is now flowing freely as a liquid",
      "(s), because the sodium chloride was originally a solid",
      "(g), because dissolved salt particles move around rapidly",
      "(aq), because the sodium chloride is dissolved in water",
    ],
    answerIndex: 3,
    explanation:
      "The state symbol (aq) stands for aqueous, meaning a substance dissolved in water. A very frequent IGCSE trap is writing (l) for a solution; (l) is strictly reserved for pure liquids such as pure H₂O(l) or molten NaCl(l).",
    difficulty: "warmup",
    hints: [
      "Distinguish between a pure molten substance and a substance dissolved in water.",
      "Recall what the abbreviation 'aq' stands for in chemistry.",
    ],
    strategy: "Match physical state to state symbol",
    guideRef: "Chemical Symbols, Formulae and Equations",
  },
  {
    id: "chem-stoichiometry-bm1-13",
    question:
      "When aqueous silver nitrate reacts with aqueous potassium bromide, a cream precipitate of silver bromide forms: AgNO₃(aq) + KBr(aq) → AgBr(s) + KNO₃(aq). What is the net ionic equation for this reaction?",
    options: [
      "K⁺(aq) + NO₃⁻(aq) → KNO₃(aq)",
      "Ag⁺(aq) + Br⁻(aq) → AgBr(aq)",
      "Ag⁺(aq) + Br⁻(aq) → AgBr(s)",
      "AgNO₃(aq) + Br⁻(aq) → AgBr(s) + NO₃⁻(aq)",
    ],
    answerIndex: 2,
    explanation:
      "Splitting all aqueous ionic compounds gives Ag⁺(aq) + NO₃⁻(aq) + K⁺(aq) + Br⁻(aq) → AgBr(s) + K⁺(aq) + NO₃⁻(aq). Cancelling the unchanged spectator ions K⁺(aq) and NO₃⁻(aq) leaves Ag⁺(aq) + Br⁻(aq) → AgBr(s). Common traps include writing AgBr(aq) instead of the solid precipitate (s), or combining the spectator ions K⁺ and NO₃⁻ instead of the precipitate-forming ions.",
    difficulty: "core",
    hints: [
      "Split every (aq) ionic compound into its separate ions, but keep the (s) precipitate intact.",
      "Cancel out the spectator ions that appear unchanged on both sides of the arrow.",
      "Check that the precipitate carries the state symbol (s).",
    ],
    strategy: "Split (aq) ions and cancel spectators",
    guideRef: "Chemical Symbols, Formulae and Equations",
  },
  {
    id: "chem-stoichiometry-bm1-14",
    question:
      "Propane gas burns completely in excess oxygen: C₃H₈(g) + aO₂(g) → bCO₂(g) + cH₂O(l). Using the smallest whole-number coefficients, what is the value of a?",
    options: ["5", "3", "7", "10"],
    answerIndex: 0,
    explanation:
      "Balance C and H first: C₃H₈ + aO₂ → 3CO₂ + 4H₂O (so b = 3 and c = 4). The right-hand side now has (3 × 2) + (4 × 1) = 10 oxygen atoms, requiring a = 10 ÷ 2 = 5 molecules of O₂. Common traps are forgetting that oxygen is diatomic (giving 10) or counting only the oxygen in CO₂ (giving 3).",
    difficulty: "core",
    hints: [
      "Balance carbon first (b = 3) and hydrogen second (c = 4).",
      "Add up the total number of oxygen atoms on the right-hand side.",
      "Divide the total oxygen atoms by 2 because each O₂ molecule contains two oxygen atoms.",
    ],
    strategy: "Balance C, then H, then O last",
    guideRef: "Chemical Symbols, Formulae and Equations",
  },
  {
    id: "chem-stoichiometry-bm1-15",
    question:
      "How many oxygen atoms in total are represented by the expression 3Mg(NO₃)₂?",
    options: ["6", "9", "12", "18"],
    answerIndex: 3,
    explanation:
      "Each NO₃ group contains 3 oxygen atoms; the subscript 2 outside the bracket multiplies this to 3 × 2 = 6 oxygen atoms per formula unit of Mg(NO₃)₂. The coefficient 3 in front multiplies the entire formula unit, giving 3 × 6 = 18 oxygen atoms. Common traps are forgetting the leading coefficient 3 (giving 6) or forgetting the bracket subscript 2 (giving 9).",
    difficulty: "core",
    hints: [
      "First find how many oxygen atoms are in one formula unit of Mg(NO₃)₂.",
      "Multiply the subscript inside the bracket (3) by the subscript outside the bracket (2).",
      "Finally multiply by the stoichiometric coefficient 3 in front of the formula.",
    ],
    strategy: "Multiply inner subscript × bracket subscript × front coefficient",
    guideRef: "Chemical Symbols, Formulae and Equations",
  },
  {
    id: "chem-stoichiometry-bm1-16",
    question:
      "What is the relative formula mass (Mᵣ) of hydrated copper(II) sulfate, CuSO₄·5H₂O? (Aᵣ: Cu = 63.5, S = 32, O = 16, H = 1)",
    options: ["177.5", "249.5", "185.5", "231.5"],
    answerIndex: 1,
    explanation:
      "First calculate Mᵣ(CuSO₄) = 63.5 + 32 + 4(16) = 159.5. Each water molecule has Mᵣ(H₂O) = 2(1) + 16 = 18, so 5H₂O contributes 5 × 18 = 90. Total Mᵣ = 159.5 + 90 = 249.5. Common traps are adding only one water molecule (159.5 + 18 = 177.5) or multiplying only the hydrogen atoms by 5 while leaving one oxygen (159.5 + 10 + 16 = 185.5).",
    difficulty: "core",
    hints: [
      "Calculate Mᵣ of the anhydrous part CuSO₄ first.",
      "The dot means you add 5 whole H₂O molecules, each with Mᵣ = 18.",
      "Add Mᵣ(CuSO₄) and 5 × 18 together.",
    ],
    strategy: "Split hydrated salt into anhydrous salt + x × 18",
    guideRef: "Relative Mass and the Mole",
  },
  {
    id: "chem-stoichiometry-bm1-17",
    question:
      "A student weighs out 0.400 mol of an unknown solid salt and finds its mass is 23.4 g. What is the molar mass of this salt?",
    options: ["9.36 g/mol", "29.3 g/mol", "58.5 g/mol", "117 g/mol"],
    answerIndex: 2,
    explanation:
      "Rearranging n = m / M gives M = m / n = 23.4 / 0.400 = 58.5 g/mol (matching NaCl). A common trap is multiplying mass by moles instead of dividing, which gives 23.4 × 0.400 = 9.36 g/mol.",
    difficulty: "core",
    hints: [
      "Start from n = m / M and rearrange to make molar mass M the subject.",
      "Check units: g/mol means mass in grams divided by amount in moles.",
      "Compute 23.4 ÷ 0.400.",
    ],
    strategy: "Rearrange n = m / M to M = m / n",
    guideRef: "Relative Mass and the Mole",
  },
  {
    id: "chem-stoichiometry-bm1-18",
    question:
      "How do the relative formula mass (Mᵣ) and the molar mass (M) of sulfur dioxide, SO₂, compare? (Aᵣ: S = 32, O = 16)",
    options: [
      "Both have the numerical value 64, but Mᵣ is dimensionless while M has units of g/mol",
      "Both have the numerical value 64, and both are measured in units of g/mol",
      "Mᵣ has the value 64 g/mol, while M is 64 divided by the Avogadro constant",
      "Mᵣ is half the value of M because each SO₂ molecule contains two oxygen atoms",
    ],
    answerIndex: 0,
    explanation:
      "Mᵣ(SO₂) = 32 + 2(16) = 64. Because relative masses are ratios compared with 1/12 the mass of a carbon-12 atom, Mᵣ has no units (it is dimensionless), whereas molar mass M is the mass of one mole and has units of g/mol (64 g/mol). A common trap is attaching g/mol to Mᵣ as well.",
    difficulty: "core",
    hints: [
      "Calculate 32 + 2(16) for SO₂.",
      "Recall that relative atomic mass and relative formula mass are ratios relative to carbon-12.",
      "Compare whether a ratio carries units versus the mass of one mole.",
    ],
    strategy: "Distinguish dimensionless relative mass from molar mass",
    guideRef: "Relative Mass and the Mole",
  },
  {
    id: "chem-stoichiometry-bm1-19",
    question:
      "How many atoms in total are present in 6.4 g of methane gas, CH₄? (Mᵣ CH₄ = 16, Nₐ = 6.02 × 10²³ mol⁻¹)",
    options: ["2.41 × 10²³", "6.02 × 10²³", "9.63 × 10²³", "1.20 × 10²⁴"],
    answerIndex: 3,
    explanation:
      "First find moles of methane molecules: n(CH₄) = 6.4 / 16 = 0.40 mol. Each CH₄ molecule contains 1 C + 4 H = 5 atoms, so total moles of atoms = 0.40 × 5 = 2.0 mol. Total atoms = 2.0 × 6.02 × 10²³ = 1.204 × 10²⁴ (1.20 × 10²⁴ to 3 s.f.). Common traps are stopping at the number of molecules (0.40 × Nₐ = 2.41 × 10²³) or multiplying only by the 4 H atoms (9.63 × 10²³).",
    difficulty: "challenge",
    hints: [
      "Calculate moles of CH₄ molecules first: n = 6.4 / 16.",
      "Count how many atoms are in a single CH₄ molecule (1 C plus 4 H).",
      "Multiply moles of molecules by atoms per molecule, then multiply by Nₐ.",
    ],
    strategy: "mass → moles of molecules → moles of atoms → atom count",
    guideRef: "Relative Mass and the Mole",
  },
  {
    id: "chem-stoichiometry-bm1-20",
    question:
      "0.250 mol of a Group 1 metal sulfate with formula M₂SO₄ has a mass of 43.5 g. What is the relative atomic mass (Aᵣ) of metal M? (Aᵣ: S = 32, O = 16)",
    options: ["23", "39", "78", "174"],
    answerIndex: 1,
    explanation:
      "First find the molar mass of the whole salt: Mᵣ(M₂SO₄) = 43.5 / 0.250 = 174. The SO₄ group contributes 32 + 4(16) = 96, leaving 174 − 96 = 78 for two M atoms. Therefore Aᵣ(M) = 78 ÷ 2 = 39 (potassium). Common traps are forgetting to divide by 2 for the subscript in M₂SO₄ (giving 78) or reporting the entire Mᵣ (174).",
    difficulty: "challenge",
    hints: [
      "Find Mᵣ of the whole compound using M = m / n = 43.5 / 0.250.",
      "Subtract Mᵣ(SO₄) = 32 + 4(16) = 96 from the compound's Mᵣ.",
      "Remember that the remaining mass belongs to TWO atoms of M, not one.",
    ],
    strategy: "Find total Mᵣ, subtract known group, then divide by subscript",
    guideRef: "Relative Mass and the Mole",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-stoichiometry-bm2-11",
    question:
      "Sodium reacts with excess oxygen according to the equation 4Na + O₂ → 2Na₂O. How many moles of sodium oxide are formed from 0.60 mol of sodium?",
    options: ["0.30 mol", "0.60 mol", "1.20 mol", "0.15 mol"],
    answerIndex: 0,
    explanation:
      "The balanced equation shows a mole ratio Na : Na₂O = 4 : 2 = 2 : 1, so n(Na₂O) = 0.60 ÷ 2 = 0.30 mol. Common traps are multiplying by 2 instead of dividing (giving 1.20 mol), assuming a 1 : 1 ratio (giving 0.60 mol), or dividing by 4 (giving 0.15 mol, which is the moles of O₂ used).",
    difficulty: "warmup",
    hints: [
      "Read the stoichiometric coefficients of Na (4) and Na₂O (2).",
      "Simplify the 4 : 2 ratio to 2 : 1: you make half as many moles of Na₂O as Na used.",
    ],
    strategy: "Apply stoichiometric mole ratio",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-12",
    question:
      "What is the percentage by mass of iron in iron(III) oxide, Fe₂O₃? (Aᵣ: Fe = 56, O = 16)",
    options: ["30.0%", "35.0%", "56.0%", "70.0%"],
    answerIndex: 3,
    explanation:
      "Mᵣ(Fe₂O₃) = 2(56) + 3(16) = 112 + 48 = 160. Since there are 2 Fe atoms (mass 112), % Fe = (112 / 160) × 100 = 70.0%. Common traps are using only one Fe atom (56 / 160 × 100 = 35.0%), finding the percentage of oxygen instead (30.0%), or quoting Aᵣ(Fe) directly as 56.0%.",
    difficulty: "warmup",
    hints: [
      "Calculate Mᵣ(Fe₂O₃) = 2(56) + 3(16).",
      "Use % of element = (number of atoms × Aᵣ) / Mᵣ × 100.",
      "Be sure to count BOTH iron atoms in Fe₂O₃.",
    ],
    strategy: "% composition = (atoms × Aᵣ) / Mᵣ × 100",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-13",
    question:
      "Iron is extracted from iron(III) oxide in a blast furnace: Fe₂O₃ + 3CO → 2Fe + 3CO₂. What minimum mass of Fe₂O₃ is needed to produce 28.0 g of iron? (Aᵣ: Fe = 56, O = 16)",
    options: ["20.0 g", "40.0 g", "80.0 g", "160 g"],
    answerIndex: 1,
    explanation:
      "First find moles of iron: n(Fe) = 28.0 / 56 = 0.500 mol. From the 1 : 2 ratio (Fe₂O₃ : Fe), n(Fe₂O₃) = 0.500 ÷ 2 = 0.250 mol. Since Mᵣ(Fe₂O₃) = 2(56) + 3(16) = 160, mass = 0.250 × 160 = 40.0 g. Common traps are forgetting to divide by 2 for the 1 : 2 ratio (giving 80.0 g) or multiplying by 2 (giving 160 g).",
    difficulty: "core",
    hints: [
      "Convert 28.0 g of iron to moles: n(Fe) = 28.0 / 56.",
      "Use the equation ratio Fe₂O₃ : Fe = 1 : 2 to find moles of Fe₂O₃.",
      "Multiply n(Fe₂O₃) by Mᵣ(Fe₂O₃) = 160.",
    ],
    strategy: "Work backwards: product mass → moles → mole ratio → reactant mass",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-14",
    question:
      "11.2 g of calcium oxide reacts with excess water to form calcium hydroxide: CaO + H₂O → Ca(OH)₂. If the percentage yield is 75.0%, what mass of calcium hydroxide is actually obtained? (Mᵣ: CaO = 56, Ca(OH)₂ = 74)",
    options: ["8.40 g", "14.8 g", "11.1 g", "19.7 g"],
    answerIndex: 2,
    explanation:
      "First find the theoretical yield: n(CaO) = 11.2 / 56 = 0.200 mol; with a 1 : 1 ratio, theoretical mass of Ca(OH)₂ = 0.200 × 74 = 14.8 g. Applying 75.0% yield gives actual mass = 0.750 × 14.8 = 11.1 g. Common traps are dividing by 0.75 instead of multiplying (giving an impossible 19.7 g, larger than the theoretical yield), leaving the theoretical mass (14.8 g), or taking 75% of the CaO mass (8.40 g).",
    difficulty: "core",
    hints: [
      "Find the theoretical mass of Ca(OH)₂ first using n(CaO) = 11.2 / 56.",
      "Ratio CaO : Ca(OH)₂ is 1 : 1, so theoretical mass = 0.200 × 74.",
      "Actual yield = (75.0 / 100) × theoretical yield.",
    ],
    strategy: "Calculate theoretical yield first, then multiply by % yield",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-15",
    question:
      "In a laboratory preparation, the actual yield of a pure salt is 82% of the theoretical yield. Which statement best explains why a reaction rarely achieves a 100% yield?",
    options: [
      "Some reaction may be incomplete or reversible, and product can be lost during transfer and separation",
      "Some atoms are destroyed during the chemical reaction so total product mass is less than reactant mass",
      "The limiting reactant always remains partly unreacted even when heated with an excess of the other reagent",
      "The balanced chemical equation only predicts approximate atom ratios rather than exact reacting proportions",
    ],
    answerIndex: 0,
    explanation:
      "Real reactions rarely reach 100% yield because the reaction may be incomplete or reversible, side reactions may occur, and practical losses happen during filtration, washing, or transferring between apparatus. A common misconception is thinking atoms are destroyed during a reaction, which contradicts the law of conservation of mass.",
    difficulty: "core",
    hints: [
      "Recall the law of conservation of mass — atoms are never created or destroyed.",
      "Think about both chemical reasons (reversible/incomplete reactions) and practical lab losses.",
    ],
    strategy: "Connect % yield to real-world lab and reaction limitations",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-16",
    question:
      "1.00 mol of aluminium is heated with 0.90 mol of oxygen gas: 4Al + 3O₂ → 2Al₂O₃. What is the maximum number of moles of aluminium oxide that can be formed?",
    options: ["0.60 mol", "0.90 mol", "1.00 mol", "0.50 mol"],
    answerIndex: 3,
    explanation:
      "Divide each reactant's moles by its stoichiometric coefficient: Al gives 1.00 / 4 = 0.25 and O₂ gives 0.90 / 3 = 0.30. Because 0.25 < 0.30, Al is the limiting reactant even though more moles of Al are present initially. From the 4 : 2 ratio (Al : Al₂O₃), n(Al₂O₃) = 1.00 × (2 / 4) = 0.50 mol. A common trap is assuming O₂ is limiting simply because 0.90 < 1.00, which leads to 0.60 mol.",
    difficulty: "core",
    hints: [
      "Identify the limiting reactant by computing moles ÷ coefficient for both Al and O₂.",
      "Compare 1.00 / 4 with 0.90 / 3; the smaller value identifies the limiting reactant.",
      "Use the mole ratio from the limiting reactant to Al₂O₃ (4 : 2).",
    ],
    strategy: "Compare moles ÷ coefficient before using the product ratio",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-17",
    question:
      "9.2 g of sodium reacts with 7.1 g of chlorine gas: 2Na + Cl₂ → 2NaCl. What mass of the excess reactant remains unreacted after the reaction finishes? (Aᵣ: Na = 23, Cl = 35.5)",
    options: ["2.1 g", "6.9 g", "4.6 g", "3.55 g"],
    answerIndex: 2,
    explanation:
      "First find moles of both reactants: n(Na) = 9.2 / 23 = 0.40 mol and n(Cl₂) = 7.1 / 71 = 0.10 mol. Dividing by coefficients gives Na: 0.40 / 2 = 0.20 and Cl₂: 0.10 / 1 = 0.10, so Cl₂ is limiting. The 0.10 mol of Cl₂ reacts with 2 × 0.10 = 0.20 mol of Na, leaving 0.40 − 0.20 = 0.20 mol of Na unreacted, with mass 0.20 × 23 = 4.6 g. Common traps are subtracting the given masses directly (9.2 − 7.1 = 2.1 g) or ignoring the 2 : 1 ratio (giving 6.9 g).",
    difficulty: "challenge",
    hints: [
      "Convert both masses to moles using Mᵣ(Na) = 23 and Mᵣ(Cl₂) = 71.",
      "Find which reactant is limiting using moles ÷ coefficient.",
      "Calculate how many moles of the excess reactant are consumed, subtract from the starting moles, and convert back to grams.",
    ],
    strategy: "Find limiting reactant → subtract moles consumed → convert leftover moles to mass",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-18",
    question:
      "4.00 g of copper(II) oxide reacts with excess sulfuric acid: CuO + H₂SO₄ → CuSO₄ + H₂O. The blue crystals made from the solution are heated to constant mass to drive off their water of crystallisation, leaving 6.80 g of anhydrous CuSO₄. What is the percentage yield? (Mᵣ: CuO = 79.5, CuSO₄ = 159.5)",
    options: ["58.8%", "84.7%", "68.0%", "118%"],
    answerIndex: 1,
    explanation:
      "First find theoretical yield: n(CuO) = 4.00 / 79.5 = 0.0503 mol. From the 1 : 1 ratio, theoretical n(CuSO₄) = 0.0503 mol, so theoretical mass = (4.00 / 79.5) × 159.5 = 8.03 g. Therefore % yield = (actual / theoretical) × 100 = (6.80 / 8.03) × 100 = 84.7%. Common traps are inverting the formula to theoretical / actual (giving 118%) or dividing reactant mass by actual mass (4.00 / 6.80 × 100 = 58.8%).",
    difficulty: "challenge",
    hints: [
      "Find moles of the limiting solid: n(CuO) = 4.00 / 79.5.",
      "Use the 1 : 1 mole ratio to calculate the theoretical mass of CuSO₄.",
      "Compute (actual yield ÷ theoretical yield) × 100.",
    ],
    strategy: "Moles road-map to theoretical yield, then % yield = actual / theoretical × 100",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-19",
    question:
      "A 3.20 g sample of impure magnesium reacts completely with excess copper(II) sulfate solution, depositing 6.35 g of copper: Mg + CuSO₄ → MgSO₄ + Cu. Assuming the impurities do not react, what is the percentage purity of the magnesium? (Aᵣ: Mg = 24, Cu = 63.5)",
    options: ["75.0%", "50.4%", "37.8%", "80.0%"],
    answerIndex: 0,
    explanation:
      "Work back from the measured product: n(Cu) = 6.35 / 63.5 = 0.100 mol. From the 1 : 1 ratio, n(pure Mg) = 0.100 mol, so mass of pure Mg = 0.100 × 24 = 2.40 g. Therefore % purity = (2.40 / 3.20) × 100 = 75.0%. Common traps are dividing sample mass by copper mass (3.20 / 6.35 × 100 = 50.4%) or dividing pure Mg mass by copper mass instead of total sample mass (37.8%).",
    difficulty: "challenge",
    hints: [
      "Start with the pure product formed: n(Cu) = 6.35 / 63.5.",
      "Use the 1 : 1 ratio to find moles and then mass of pure Mg that reacted.",
      "Divide the mass of pure Mg by the total impure sample mass (3.20 g) and multiply by 100.",
    ],
    strategy: "Work back from product mass to pure reactant mass, then divide by sample mass",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
  {
    id: "chem-stoichiometry-bm2-20",
    question:
      "Ammonia is made from nitrogen and excess hydrogen: N₂ + 3H₂ → 2NH₃. Under industrial conditions, the reaction gives a 25.0% yield. What mass of nitrogen gas is needed to actually collect 17.0 g of ammonia? (Mᵣ: N₂ = 28, NH₃ = 17)",
    options: ["3.50 g", "14.0 g", "112 g", "56.0 g"],
    answerIndex: 3,
    explanation:
      "If 17.0 g represents a 25.0% yield, the theoretical yield needed is 17.0 ÷ 0.250 = 68.0 g of NH₃, which is 68.0 / 17 = 4.00 mol. From the 1 : 2 ratio (N₂ : NH₃), n(N₂) = 4.00 ÷ 2 = 2.00 mol, giving m(N₂) = 2.00 × 28 = 56.0 g. Common traps are ignoring the 25% yield (giving 14.0 g), multiplying by 0.25 instead of dividing (giving 3.50 g), or omitting the 1 : 2 ratio (giving 112 g).",
    difficulty: "challenge",
    hints: [
      "Because only 25.0% of the theoretical ammonia is collected, you need 4 times as much theoretical NH₃.",
      "Convert that theoretical mass of NH₃ (68.0 g) into moles using Mᵣ = 17.",
      "Apply the 1 : 2 ratio (N₂ : NH₃) and multiply by Mᵣ(N₂) = 28.",
    ],
    strategy: "Scale actual yield up to theoretical yield first, then work backwards to reactant",
    guideRef: "Reacting Masses and the Limiting Reactant",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-stoichiometry-bm3-11",
    question:
      "Vitamin C (ascorbic acid) has the molecular formula C₆H₈O₆. What is its empirical formula?",
    options: ["CH₂O", "C₂H₃O₂", "C₃H₄O₃", "C₆H₈O₆"],
    answerIndex: 2,
    explanation:
      "The empirical formula is the simplest whole-number ratio of atoms in a compound. Dividing all subscripts in C₆H₈O₆ by their highest common factor (2) gives C₃H₄O₃. Common traps are assuming every C–H–O formula reduces to CH₂O or leaving the molecular formula C₆H₈O₆ unsimplified.",
    difficulty: "warmup",
    hints: [
      "The empirical formula is the simplest whole-number ratio of the subscripts.",
      "Find the highest common factor of 6, 8 and 6, then divide each subscript by it.",
    ],
    strategy: "Divide all subscripts by their highest common factor",
    guideRef: "Empirical and Molecular Formulae",
  },
  {
    id: "chem-stoichiometry-bm3-12",
    question:
      "At room temperature and pressure (r.t.p.), 12 dm³ of helium gas (Aᵣ = 4) and 12 dm³ of carbon dioxide gas (Mᵣ = 44) are sealed in separate flasks. Which statement correctly compares the two gas samples?",
    options: [
      "Both flasks contain 0.50 mol of gas particles, but the CO₂ sample has 11 times the mass",
      "Both flasks have the same mass of gas, but the helium flask contains 11 times as many particles",
      "The carbon dioxide flask contains 11 times as many moles because its Mᵣ is 11 times larger",
      "The helium flask contains 11 times as many moles because smaller atoms pack more tightly",
    ],
    answerIndex: 0,
    explanation:
      "By Avogadro's law, equal volumes of all gases at the same temperature and pressure contain equal numbers of moles (n = 12 / 24 = 0.50 mol). However, because Mᵣ(CO₂) / Aᵣ(He) = 44 / 4 = 11, the CO₂ sample has 11 times the mass (22 g vs 2 g). A common misconception is thinking smaller gas particles fit more moles into the same volume.",
    difficulty: "warmup",
    hints: [
      "Use n = V / 24 to find the moles of gas in each 12 dm³ flask at r.t.p.",
      "Compare the masses using m = n × M for He (4) and CO₂ (44).",
    ],
    strategy: "Apply Avogadro's law: equal gas volumes → equal moles",
    guideRef: "Molar Gas Volume and Gas Calculations",
  },
  {
    id: "chem-stoichiometry-bm3-13",
    question:
      "In an oxide of nitrogen, 1.40 g of nitrogen is combined with 4.00 g of oxygen. What is the empirical formula of this oxide? (Aᵣ: N = 14, O = 16)",
    options: ["NO₂", "NO₃", "N₂O₃", "N₂O₅"],
    answerIndex: 3,
    explanation:
      "Convert masses to moles: n(N) = 1.40 / 14 = 0.100 mol and n(O) = 4.00 / 16 = 0.250 mol. Dividing both by 0.100 gives N : O = 1 : 2.5. Multiplying both numbers by 2 clears the .5 fraction to give N₂O₅. A common trap is rounding 2.5 down to 2 (NO₂) or up to 3 (NO₃) instead of doubling both values.",
    difficulty: "core",
    hints: [
      "Divide each mass by its Aᵣ to find the mole ratio.",
      "Divide both mole values by the smaller value (0.100).",
      "When a ratio ends in .5, multiply every number in the ratio by 2.",
    ],
    strategy: "Mass → moles → divide by smallest → multiply by 2 to clear .5",
    guideRef: "Empirical and Molecular Formulae",
  },
  {
    id: "chem-stoichiometry-bm3-14",
    question:
      "A liquid used in car antifreeze has the empirical formula CH₃O. Experimental measurements show that 0.050 mol of the liquid has a mass of 3.10 g. What is its molecular formula? (Aᵣ: C = 12, H = 1, O = 16)",
    options: ["CH₃O₂", "C₂H₆O₂", "C₃H₉O₃", "C₂H₄O₂"],
    answerIndex: 1,
    explanation:
      "First find the molar mass from the experimental data: Mᵣ = m / n = 3.10 / 0.050 = 62. Next calculate the empirical formula mass: EFM(CH₃O) = 12 + 3(1) + 16 = 31. Thus n = Mᵣ / EFM = 62 / 31 = 2, and multiplying every subscript in CH₃O by 2 gives C₂H₆O₂. Common traps are doubling only the oxygen subscript (CH₃O₂, Mᵣ = 47) or choosing a familiar formula with the wrong mass such as C₂H₄O₂ (Mᵣ = 60).",
    difficulty: "core",
    hints: [
      "Find Mᵣ of the liquid first using M = m / n = 3.10 / 0.050.",
      "Calculate the empirical formula mass (EFM) of CH₃O, then divide Mᵣ by EFM.",
      "Multiply every subscript in CH₃O by that whole-number factor.",
    ],
    strategy: "Find Mᵣ = m / n first, then scale empirical formula by Mᵣ / EFM",
    guideRef: "Empirical and Molecular Formulae",
  },
  {
    id: "chem-stoichiometry-bm3-15",
    question:
      "What volume, in cm³, does 0.85 g of ammonia gas (NH₃) occupy at r.t.p.? (Mᵣ NH₃ = 17; molar gas volume = 24 000 cm³/mol)",
    options: ["120 cm³", "240 cm³", "600 cm³", "1200 cm³"],
    answerIndex: 3,
    explanation:
      "First convert mass to moles: n(NH₃) = 0.85 / 17 = 0.050 mol. Multiply by the molar gas volume in cm³: V = 0.050 × 24 000 = 1200 cm³. Common traps are slipping a decimal place (giving 120 cm³) or accidentally doubling Mᵣ to 34 (giving 600 cm³).",
    difficulty: "core",
    hints: [
      "Convert mass to moles first: n = 0.85 / 17.",
      "Multiply moles by 24 000 cm³/mol to get volume directly in cm³.",
    ],
    strategy: "mass → moles → gas volume",
    guideRef: "Molar Gas Volume and Gas Calculations",
  },
  {
    id: "chem-stoichiometry-bm3-16",
    question:
      "40 cm³ of propane gas burns completely in excess oxygen: C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l). Assuming all gas volumes are measured at r.t.p., what volume of carbon dioxide is formed?",
    options: ["40 cm³", "120 cm³", "200 cm³", "280 cm³"],
    answerIndex: 1,
    explanation:
      "By Avogadro's law, the gas volume ratio equals the stoichiometric mole ratio: C₃H₈ : CO₂ = 1 : 3, so V(CO₂) = 40 × 3 = 120 cm³. Common traps are using the oxygen coefficient 5 (giving 200 cm³) or counting liquid H₂O(l) as a gas and summing (3 + 4) × 40 = 280 cm³.",
    difficulty: "core",
    hints: [
      "For gases at the same temperature and pressure, volume ratio equals mole ratio.",
      "Read the coefficients of C₃H₈ (1) and CO₂ (3); ignore H₂O(l) because it is liquid.",
    ],
    strategy: "Avogadro's law shortcut: gas volume ratio = mole ratio",
    guideRef: "Molar Gas Volume and Gas Calculations",
  },
  {
    id: "chem-stoichiometry-bm3-17",
    question:
      "1.15 g of sodium reacts completely with excess water: 2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g). What volume of hydrogen gas is produced at r.t.p.? (Aᵣ Na = 23; molar gas volume = 24 dm³/mol)",
    options: ["0.600 dm³", "1.20 dm³", "2.40 dm³", "0.300 dm³"],
    answerIndex: 0,
    explanation:
      "First find moles of sodium: n(Na) = 1.15 / 23 = 0.0500 mol. From the 2 : 1 ratio (Na : H₂), n(H₂) = 0.0500 ÷ 2 = 0.0250 mol. Therefore V(H₂) = 0.0250 × 24 = 0.600 dm³. Common traps are omitting the 2 : 1 ratio (giving 1.20 dm³) or multiplying by 2 instead of dividing (giving 2.40 dm³).",
    difficulty: "core",
    hints: [
      "Convert 1.15 g of Na to moles using Aᵣ = 23.",
      "Apply the 2 : 1 mole ratio (Na : H₂) to find moles of H₂.",
      "Multiply n(H₂) by 24 dm³/mol.",
    ],
    strategy: "mass → moles → mole ratio → gas volume",
    guideRef: "Molar Gas Volume and Gas Calculations",
  },
  {
    id: "chem-stoichiometry-bm3-18",
    question:
      "4.88 g of hydrated barium chloride, BaCl₂·xH₂O, is heated to constant mass, leaving 4.16 g of anhydrous BaCl₂. What is the value of x? (Mᵣ: BaCl₂ = 208, H₂O = 18)",
    options: ["1", "4", "2", "6"],
    answerIndex: 2,
    explanation:
      "Mass of water driven off = 4.88 − 4.16 = 0.72 g. Convert both masses to moles: n(BaCl₂) = 4.16 / 208 = 0.0200 mol and n(H₂O) = 0.72 / 18 = 0.0400 mol. Therefore x = n(H₂O) / n(BaCl₂) = 0.0400 / 0.0200 = 2. A common trap is dividing the masses directly (4.16 / 0.72 ≈ 6) without converting to moles first.",
    difficulty: "challenge",
    hints: [
      "Find the mass of water lost by subtracting 4.16 g from 4.88 g.",
      "Convert mass of anhydrous BaCl₂ and mass of H₂O into moles separately.",
      "Divide n(H₂O) by n(BaCl₂) to find x.",
    ],
    strategy: "x = n(H₂O) / n(anhydrous salt)",
    guideRef: "Empirical and Molecular Formulae",
  },
  {
    id: "chem-stoichiometry-bm3-19",
    question:
      "When a sample of a hydrocarbon is burned completely in excess oxygen, 6.60 g of CO₂ and 3.60 g of H₂O are formed. What is the empirical formula of the hydrocarbon? (Mᵣ: CO₂ = 44, H₂O = 18)",
    options: ["C₃H₄", "C₃H₈", "CH₂", "C₂H₅"],
    answerIndex: 1,
    explanation:
      "Each CO₂ contains 1 C atom, so n(C) = 6.60 / 44 = 0.150 mol. Each H₂O contains 2 H atoms, so n(H) = 2 × (3.60 / 18) = 2 × 0.200 = 0.400 mol. Dividing 0.150 : 0.400 by 0.050 gives the whole-number ratio 3 : 8, so the empirical formula is C₃H₈. A very common trap is forgetting to multiply n(H₂O) by 2, which gives 0.150 : 0.200 = C₃H₄.",
    difficulty: "challenge",
    hints: [
      "Find moles of C directly from moles of CO₂: n(C) = 6.60 / 44.",
      "Remember that each H₂O molecule contains TWO H atoms: n(H) = 2 × (3.60 / 18).",
      "Simplify the ratio n(C) : n(H) to the smallest whole numbers.",
    ],
    strategy: "Combustion analysis: n(C) = n(CO₂) and n(H) = 2 × n(H₂O)",
    guideRef: "Empirical and Molecular Formulae",
  },
  {
    id: "chem-stoichiometry-bm3-20",
    question:
      "60 cm³ of carbon monoxide is mixed with 50 cm³ of oxygen and ignited: 2CO(g) + O₂(g) → 2CO₂(g). What is the total volume of gas remaining when the mixture cools back to the original temperature and pressure?",
    options: ["60 cm³", "20 cm³", "110 cm³", "80 cm³"],
    answerIndex: 3,
    explanation:
      "By Avogadro's law, the gas volume ratio is 2CO : 1O₂ : 2CO₂. Thus 60 cm³ of CO reacts with 30 cm³ of O₂ to produce 60 cm³ of CO₂, leaving 50 − 30 = 20 cm³ of unreacted O₂. Total gas remaining = 60 + 20 = 80 cm³. Common traps are counting only the CO₂ produced (60 cm³), counting only the leftover O₂ (20 cm³), or assuming total gas volume is conserved (60 + 50 = 110 cm³).",
    difficulty: "challenge",
    hints: [
      "Use the 2 : 1 volume ratio (CO : O₂) to find which gas is in excess.",
      "Find both the volume of CO₂ produced AND the volume of excess O₂ left unreacted.",
      "Add those two volumes together to get the total gas remaining.",
    ],
    strategy: "Total remaining gas = product gas + unreacted excess gas",
    guideRef: "Molar Gas Volume and Gas Calculations",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-stoichiometry-bm4-11",
    question:
      "A dilute solution of sulfuric acid has a concentration of 4.90 g/dm³. What is its concentration in mol/dm³? (Mᵣ H₂SO₄ = 98)",
    options: [
      "0.500 mol/dm³",
      "20.0 mol/dm³",
      "0.0500 mol/dm³",
      "480 mol/dm³",
    ],
    answerIndex: 2,
    explanation:
      "To convert g/dm³ to mol/dm³, divide by molar mass: c(mol/dm³) = 4.90 / 98 = 0.0500 mol/dm³. Common traps are multiplying by Mᵣ instead of dividing (giving 480 mol/dm³), inverting to 98 / 4.90 (giving 20.0 mol/dm³), or slipping a decimal place (giving 0.500 mol/dm³).",
    difficulty: "warmup",
    hints: [
      "Recall c(g/dm³) = c(mol/dm³) × M.",
      "Divide the concentration in g/dm³ by the molar mass 98 g/mol.",
    ],
    strategy: "Convert g/dm³ → mol/dm³ by dividing by Mᵣ",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-12",
    question:
      "What volume, in cm³, of 0.400 mol/dm³ nitric acid (HNO₃) contains exactly 0.0200 mol of HNO₃?",
    options: ["8.00 cm³", "20.0 cm³", "500 cm³", "50.0 cm³"],
    answerIndex: 3,
    explanation:
      "Rearranging n = c × V gives V = n / c = 0.0200 / 0.400 = 0.0500 dm³. Multiply by 1000 to convert dm³ to cm³: 0.0500 × 1000 = 50.0 cm³. Common traps are multiplying n × c instead of dividing (giving 8.00 cm³) or inverting to c / n (giving 20.0 cm³).",
    difficulty: "warmup",
    hints: [
      "Rearrange n = c × V to V = n / c (this gives V in dm³).",
      "Convert dm³ to cm³ by multiplying by 1000.",
    ],
    strategy: "V(dm³) = n / c, then × 1000 for cm³",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-13",
    question:
      "A student records four titration titres: Rough = 22.60 cm³, Trial 1 = 21.85 cm³, Trial 2 = 22.25 cm³, Trial 3 = 21.95 cm³. Using only concordant results (within 0.20 cm³), what is the correct mean titre?",
    options: ["22.16 cm³", "21.90 cm³", "22.02 cm³", "22.10 cm³"],
    answerIndex: 1,
    explanation:
      "Only Trial 1 (21.85 cm³) and Trial 3 (21.95 cm³) are concordant: they differ by 0.10 cm³, while Trial 2 is at least 0.30 cm³ from both. Their mean is (21.85 + 21.95) / 2 = 21.90 cm³. Common traps are averaging all three accurate trials including the outlier Trial 2 (giving 22.02 cm³) or averaging all four runs including the rough titre (giving 22.16 cm³).",
    difficulty: "core",
    hints: [
      "Discard the rough titre first, then check which remaining titres lie within 0.20 cm³ of one another.",
      "Take the mean of only the concordant pair: Trial 1 and Trial 3.",
    ],
    strategy: "Select titres within 0.20 cm³, then average only those",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-14",
    question:
      "What volume of 0.250 mol/dm³ potassium hydroxide solution is required to exactly neutralise 20.0 cm³ of 0.150 mol/dm³ sulfuric acid? H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O",
    options: ["24.0 cm³", "12.0 cm³", "6.00 cm³", "33.3 cm³"],
    answerIndex: 0,
    explanation:
      "First find moles of acid: n(H₂SO₄) = 0.150 × (20.0 / 1000) = 0.00300 mol. From the 1 : 2 ratio, n(KOH) = 2 × 0.00300 = 0.00600 mol. Therefore V(KOH) = 0.00600 / 0.250 = 0.0240 dm³ = 24.0 cm³. Common traps are forgetting the 1 : 2 ratio (giving 12.0 cm³) or dividing by 2 instead of multiplying by 2 (giving 6.00 cm³).",
    difficulty: "core",
    hints: [
      "Calculate n(H₂SO₄) = 0.150 × (20.0 / 1000).",
      "Because H₂SO₄ : KOH = 1 : 2, double the moles to get n(KOH).",
      "Find V(KOH) = n(KOH) / 0.250 in dm³, then convert to cm³.",
    ],
    strategy: "n(acid) → apply 1 : 2 ratio → V(alkali) = n / c",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-15",
    question:
      "7.98 g of anhydrous copper(II) sulfate is dissolved in water and made up to a total volume of 200 cm³. What is the concentration of the solution in mol/dm³? (Mᵣ CuSO₄ = 159.5)",
    options: [
      "0.0100 mol/dm³",
      "0.0500 mol/dm³",
      "39.9 mol/dm³",
      "0.250 mol/dm³",
    ],
    answerIndex: 3,
    explanation:
      "Convert mass to moles: n(CuSO₄) = 7.98 / 159.5 = 0.0500 mol. Convert volume to dm³: V = 200 / 1000 = 0.200 dm³. Thus c = n / V = 0.0500 / 0.200 = 0.250 mol/dm³. Common traps are dividing mass by volume without converting to moles (giving 39.9, which is in g/dm³) or multiplying n × V (giving 0.0100 mol/dm³).",
    difficulty: "core",
    hints: [
      "Convert 7.98 g of CuSO₄ to moles: n = 7.98 / 159.5.",
      "Convert 200 cm³ to dm³ by dividing by 1000.",
      "Compute c = n / V.",
    ],
    strategy: "mass → moles → divide by volume in dm³",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-16",
    question:
      "A student wants to determine the mass of insoluble calcium carbonate inside an indigestion tablet. Why is a back-titration used instead of a direct titration?",
    options: [
      "Because calcium carbonate reacts explosively when added directly to dilute acid",
      "Because indicators cannot change colour in the presence of any calcium ions",
      "Because calcium carbonate is insoluble and reacts too slowly for a sharp direct end-point",
      "Because hydrochloric acid must always be diluted with alkali before its moles can be found",
    ],
    answerIndex: 2,
    explanation:
      "A back-titration is used when a sample is insoluble or reacts too slowly to give a sharp direct end-point: the solid is first reacted completely with a known excess of acid, and the soluble leftover acid is then titrated cleanly against a standard alkali. A common misconception is thinking calcium ions interfere with indicators or that the reaction is too violent.",
    difficulty: "core",
    hints: [
      "Think about what happens when you add acid drop-by-drop to a solid lump of insoluble CaCO₃.",
      "Recall the two conditions in which chemists choose a back-titration.",
    ],
    strategy: "Connect experimental method to solubility and reaction rate",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-17",
    question:
      "A chemist has 25.0 cm³ of 0.800 mol/dm³ hydrochloric acid and wants to dilute it to a concentration of 0.200 mol/dm³. Assuming volumes are additive, what volume of distilled water must be added?",
    options: ["100 cm³", "75.0 cm³", "125 cm³", "50.0 cm³"],
    answerIndex: 1,
    explanation:
      "Moles of HCl remain unchanged during dilution: n = 0.800 × 0.0250 = 0.0200 mol. The final total volume must be V = n / c = 0.0200 / 0.200 = 0.100 dm³ = 100 cm³. Since 25.0 cm³ of solution is already present, the extra water to add is 100 − 25.0 = 75.0 cm³. The classic exam trap is reporting the final total volume (100 cm³) instead of subtracting the initial 25.0 cm³.",
    difficulty: "challenge",
    hints: [
      "Find moles of HCl in the original solution: n = 0.800 × 0.0250.",
      "Find the final total volume needed for 0.200 mol/dm³ using V = n / c.",
      "Subtract the starting 25.0 cm³ from the final total volume to find how much water to add.",
    ],
    strategy: "Find final total volume, then subtract initial volume for water added",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-18",
    question:
      "40.0 cm³ of 0.500 mol/dm³ hydrochloric acid reacts completely with excess calcium carbonate: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). What volume of carbon dioxide is produced at r.t.p.? (molar gas volume = 24 000 cm³/mol)",
    options: ["480 cm³", "960 cm³", "120 cm³", "240 cm³"],
    answerIndex: 3,
    explanation:
      "Find moles of acid: n(HCl) = 0.500 × (40.0 / 1000) = 0.0200 mol. From the 2 : 1 ratio (HCl : CO₂), n(CO₂) = 0.0200 ÷ 2 = 0.0100 mol. At r.t.p., V(CO₂) = 0.0100 × 24 000 = 240 cm³. Common traps are forgetting the 2 : 1 ratio (giving 480 cm³) or multiplying by 2 instead of dividing (giving 960 cm³).",
    difficulty: "challenge",
    hints: [
      "Find n(HCl) = c × V, remembering to convert 40.0 cm³ to dm³.",
      "Apply the 2 : 1 ratio (HCl : CO₂) to get n(CO₂).",
      "Multiply n(CO₂) by 24 000 cm³/mol.",
    ],
    strategy: "solution (cV) → mole ratio → gas volume",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-19",
    question:
      "25.0 cm³ of nitric acid is exactly neutralised by 20.0 cm³ of 0.250 mol/dm³ potassium hydroxide: HNO₃ + KOH → KNO₃ + H₂O. What is the concentration of the nitric acid in g/dm³? (Mᵣ HNO₃ = 63)",
    options: ["12.6 g/dm³", "19.7 g/dm³", "0.315 g/dm³", "6.30 g/dm³"],
    answerIndex: 0,
    explanation:
      "n(KOH) = 0.250 × (20.0 / 1000) = 0.00500 mol. From the 1 : 1 ratio, n(HNO₃) = 0.00500 mol in 0.0250 dm³, so c(HNO₃) = 0.00500 / 0.0250 = 0.200 mol/dm³. Converting to g/dm³ gives 0.200 × 63 = 12.6 g/dm³. Common traps are calculating the mass in the 25.0 cm³ sample (0.00500 × 63 = 0.315 g) instead of per dm³, or swapping the two volumes (giving 19.7 g/dm³).",
    difficulty: "challenge",
    hints: [
      "Find n(KOH) = 0.250 × 0.0200, then use the 1 : 1 ratio for n(HNO₃).",
      "Find c(HNO₃) in mol/dm³ by dividing by 0.0250 dm³.",
      "Convert mol/dm³ to g/dm³ by multiplying by Mᵣ(HNO₃) = 63.",
    ],
    strategy: "Titration to mol/dm³, then multiply by Mᵣ for g/dm³",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
  {
    id: "chem-stoichiometry-bm4-20",
    question:
      "A sample of magnesium oxide is added to 50.0 cm³ of 0.400 mol/dm³ HCl (an excess): MgO + 2HCl → MgCl₂ + H₂O. The remaining unreacted HCl is neutralised by 20.0 cm³ of 0.200 mol/dm³ NaOH. What mass of MgO was in the sample? (Mᵣ MgO = 40)",
    options: ["0.640 g", "0.400 g", "0.320 g", "0.080 g"],
    answerIndex: 2,
    explanation:
      "Total HCl added = 0.400 × 0.0500 = 0.0200 mol. Unreacted HCl = n(NaOH) = 0.200 × 0.0200 = 0.00400 mol. Therefore HCl that reacted with MgO = 0.0200 − 0.00400 = 0.0160 mol. From MgO : HCl = 1 : 2, n(MgO) = 0.0160 ÷ 2 = 0.00800 mol, so m(MgO) = 0.00800 × 40 = 0.320 g. Common traps are forgetting the 1 : 2 ratio (giving 0.640 g), forgetting to subtract the leftover HCl (giving 0.400 g), or using the unreacted HCl instead of reacted HCl (giving 0.080 g).",
    difficulty: "challenge",
    hints: [
      "Calculate total moles of HCl added initially, and moles of excess HCl neutralised by NaOH.",
      "Subtract excess HCl from total HCl to get the moles of HCl that reacted with MgO.",
      "Divide by 2 for the MgO : 2HCl ratio, then multiply by Mᵣ(MgO) = 40.",
    ],
    strategy: "Back-titration: n(reacted) = n(total) − n(excess)",
    guideRef: "Concentration, Solutions and Titration Calculations",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-stoichiometry-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Twenty exam-style MCQs spanning ionic equations, molar mass, reacting masses, limiting reactants, empirical formulae, gas volumes and titration calculations.",
    questions: [
      {
        id: "chem-stoichiometry-bm5-01",
        question:
          "In the neutralisation reaction HNO₃(aq) + KOH(aq) → KNO₃(aq) + H₂O(l), which ions are the spectator ions that cancel out when writing the net ionic equation?",
        options: [
          "H⁺(aq) and OH⁻(aq)",
          "K⁺(aq) and OH⁻(aq)",
          "H⁺(aq) and NO₃⁻(aq)",
          "K⁺(aq) and NO₃⁻(aq)",
        ],
        answerIndex: 3,
        explanation:
          "Writing out all aqueous ions gives H⁺(aq) + NO₃⁻(aq) + K⁺(aq) + OH⁻(aq) → K⁺(aq) + NO₃⁻(aq) + H₂O(l). Both K⁺(aq) and NO₃⁻(aq) remain completely unchanged on both sides, so they cancel out leaving H⁺(aq) + OH⁻(aq) → H₂O(l). A common trap is picking H⁺(aq) and OH⁻(aq), which are the reacting ions that combine to make covalent water.",
        difficulty: "warmup",
        hints: [
          "Split HNO₃(aq), KOH(aq) and KNO₃(aq) into ions, keeping H₂O(l) intact.",
          "Spectator ions appear identically on both sides of the equation.",
        ],
        strategy: "Identify unchanged aqueous ions on both sides",
        guideRef: "Chemical Symbols, Formulae and Equations",
      },
      {
        id: "chem-stoichiometry-bm5-02",
        question:
          "Aluminium hydroxide reacts with sulfuric acid to form aluminium sulfate and water: wAl(OH)₃ + xH₂SO₄ → yAl₂(SO₄)₃ + zH₂O. Which set of smallest whole-number values for (w, x, y, z) balances the equation?",
        options: ["1, 3, 1, 3", "2, 3, 1, 6", "2, 2, 1, 4", "2, 3, 2, 6"],
        answerIndex: 1,
        explanation:
          "The balanced equation is 2Al(OH)₃ + 3H₂SO₄ → 1Al₂(SO₄)₃ + 6H₂O, giving (w, x, y, z) = (2, 3, 1, 6). Check: Al = 2; S = 3; H = 2(3) + 3(2) = 12 = 6(2); O = 2(3) + 3(4) = 18 = 12 + 6. Common traps are forgetting to double Al(OH)₃ (giving 1, 3, 1, 3) or also putting a 2 in front of Al₂(SO₄)₃ (giving 2, 3, 2, 6, which unbalances Al and S).",
        difficulty: "core",
        hints: [
          "Start with the most complex formula Al₂(SO₄)₃ (set y = 1): it requires 2 Al(OH)₃ and 3 H₂SO₄.",
          "Count total H atoms on the left: 2 × 3 from Al(OH)₃ plus 3 × 2 from H₂SO₄.",
          "Divide total H atoms (12) by 2 to get z = 6.",
        ],
        strategy: "Balance Al and SO₄²⁻ first, then count total H for H₂O",
        guideRef: "Chemical Symbols, Formulae and Equations",
      },
      {
        id: "chem-stoichiometry-bm5-03",
        question:
          "A student tries to balance H₂ + O₂ → H₂O by rewriting the product as H₂O₂. Why is this method incorrect?",
        options: [
          "Changing a subscript alters the chemical identity of the substance to hydrogen peroxide",
          "Changing a subscript violates conservation of mass by creating extra hydrogen atoms",
          "Subscripts may only be changed on the reactant side and never on the product side",
          "Subscripts are only allowed to be odd numbers in balanced chemical equations",
        ],
        answerIndex: 0,
        explanation:
          "Subscripts in a chemical formula are fixed by the bonding of the compound: changing H₂O to H₂O₂ turns water into a completely different substance (hydrogen peroxide). You may only place stoichiometric coefficients in front of formulae (2H₂ + O₂ → 2H₂O). A subtle trap is thinking H₂ + O₂ → H₂O₂ violates conservation of mass — its atoms actually balance, but it describes the wrong product.",
        difficulty: "core",
        hints: [
          "Check whether H₂O and H₂O₂ are the same chemical compound.",
          "Recall the fundamental rule of balancing equations: change coefficients, never subscripts.",
        ],
        strategy: "Distinguish formula subscripts from stoichiometric coefficients",
        guideRef: "Chemical Symbols, Formulae and Equations",
      },
      {
        id: "chem-stoichiometry-bm5-04",
        question:
          "What is the relative formula mass (Mᵣ) of iron(III) nitrate, Fe(NO₃)₃? (Aᵣ: Fe = 56, N = 14, O = 16)",
        options: ["118", "186", "242", "214"],
        answerIndex: 2,
        explanation:
          "One nitrate group NO₃ has mass 14 + 3(16) = 62. Multiplying the bracket by 3 gives 3 × 62 = 186, and adding Fe (56) gives 56 + 186 = 242. Common traps are ignoring the outside subscript 3 (56 + 62 = 118), multiplying only oxygen by 3 while leaving one N (56 + 14 + 9×16 = 214), or forgetting to add Fe (186).",
        difficulty: "warmup",
        hints: [
          "Work out the mass inside the bracket (NO₃) first: 14 + 3 × 16.",
          "Multiply the entire bracket mass by 3, then add Aᵣ(Fe) = 56.",
        ],
        strategy: "Evaluate inside brackets first, then multiply by outer subscript",
        guideRef: "Relative Mass and the Mole",
      },
      {
        id: "chem-stoichiometry-bm5-05",
        question:
          "How many chloride ions (Cl⁻) are present in 19.0 g of magnesium chloride, MgCl₂? (Mᵣ MgCl₂ = 95, Nₐ = 6.02 × 10²³ mol⁻¹)",
        options: ["1.20 × 10²³", "2.41 × 10²³", "3.61 × 10²³", "6.02 × 10²²"],
        answerIndex: 1,
        explanation:
          "First find moles of MgCl₂: n(MgCl₂) = 19.0 / 95 = 0.200 mol. Each MgCl₂ formula unit contains 2 Cl⁻ ions, so n(Cl⁻) = 2 × 0.200 = 0.400 mol. Number of Cl⁻ ions = 0.400 × 6.02 × 10²³ = 2.41 × 10²³. Common traps are forgetting to multiply by 2 (giving 1.20 × 10²³) or counting all three ions Mg²⁺ + 2Cl⁻ (giving 3.61 × 10²³).",
        difficulty: "core",
        hints: [
          "Calculate moles of MgCl₂ first: n = 19.0 / 95.",
          "How many Cl⁻ ions are released by one formula unit of MgCl₂?",
          "Multiply n(Cl⁻) by Nₐ = 6.02 × 10²³.",
        ],
        strategy: "mass → moles of salt → multiply by ion subscript → multiply by Nₐ",
        guideRef: "Relative Mass and the Mole",
      },
      {
        id: "chem-stoichiometry-bm5-06",
        question:
          "Which of the following samples has the greatest mass? (Mᵣ: SO₂ = 64, CaCO₃ = 100, NH₃ = 17, H₂SO₄ = 98)",
        options: [
          "0.50 mol of SO₂",
          "0.20 mol of CaCO₃",
          "1.50 mol of NH₃",
          "0.40 mol of H₂SO₄",
        ],
        answerIndex: 3,
        explanation:
          "Calculate m = n × M for each sample: SO₂ = 0.50 × 64 = 32.0 g; CaCO₃ = 0.20 × 100 = 20.0 g; NH₃ = 1.50 × 17 = 25.5 g; H₂SO₄ = 0.40 × 98 = 39.2 g. Thus 0.40 mol of H₂SO₄ has the greatest mass. Common traps are picking 1.50 mol of NH₃ just because it has the largest mole value, or picking 0.20 mol of CaCO₃ just because it has the largest Mᵣ.",
        difficulty: "core",
        hints: [
          "Mass depends on BOTH moles and molar mass: m = n × M.",
          "Compute n × M for each of the four samples and compare the masses in grams.",
        ],
        strategy: "Compute m = n × M for each candidate before comparing",
        guideRef: "Relative Mass and the Mole",
      },
      {
        id: "chem-stoichiometry-bm5-07",
        question:
          "16.8 g of sodium hydrogencarbonate is heated until decomposition is complete: 2NaHCO₃(s) → Na₂CO₃(s) + H₂O(g) + CO₂(g). What mass of solid sodium carbonate remains? (Mᵣ: NaHCO₃ = 84, Na₂CO₃ = 106)",
        options: ["21.2 g", "5.30 g", "10.6 g", "16.8 g"],
        answerIndex: 2,
        explanation:
          "n(NaHCO₃) = 16.8 / 84 = 0.200 mol. From the 2 : 1 ratio (NaHCO₃ : Na₂CO₃), n(Na₂CO₃) = 0.200 ÷ 2 = 0.100 mol, so m(Na₂CO₃) = 0.100 × 106 = 10.6 g. Common traps are omitting the 2 : 1 ratio (giving 21.2 g, which is impossible since escaping gases must lower the solid mass) or assuming the solid mass stays 16.8 g.",
        difficulty: "core",
        hints: [
          "Convert 16.8 g of NaHCO₃ to moles using Mᵣ = 84.",
          "Use the 2 : 1 ratio to find moles of Na₂CO₃ formed.",
          "Multiply n(Na₂CO₃) by Mᵣ = 106.",
        ],
        strategy: "mass → moles → 2 : 1 mole ratio → product mass",
        guideRef: "Reacting Masses and the Limiting Reactant",
      },
      {
        id: "chem-stoichiometry-bm5-08",
        question:
          "11.2 g of iron is heated with 28.4 g of chlorine gas: 2Fe + 3Cl₂ → 2FeCl₃. What is the maximum mass of iron(III) chloride formed? (Aᵣ: Fe = 56, Cl = 35.5; Mᵣ FeCl₃ = 162.5)",
        options: ["32.5 g", "39.6 g", "43.3 g", "65.0 g"],
        answerIndex: 0,
        explanation:
          "n(Fe) = 11.2 / 56 = 0.200 mol (0.200 / 2 = 0.100) and n(Cl₂) = 28.4 / 71 = 0.400 mol (0.400 / 3 = 0.133). Since 0.100 < 0.133, Fe is limiting. From the 2 : 2 (1 : 1) ratio, n(FeCl₃) = 0.200 mol, so m(FeCl₃) = 0.200 × 162.5 = 32.5 g. Common traps are simply adding the reactant masses (11.2 + 28.4 = 39.6 g, ignoring unreacted excess chlorine) or basing the calculation on excess Cl₂ (giving 43.3 g).",
        difficulty: "core",
        hints: [
          "Find moles of Fe (M = 56) and moles of Cl₂ (M = 71).",
          "Divide each by its equation coefficient (2 for Fe, 3 for Cl₂) to find the limiting reactant.",
          "Use the limiting reactant's moles to calculate the mass of FeCl₃.",
        ],
        strategy: "Limiting reactant via moles ÷ coefficient → product mass",
        guideRef: "Reacting Masses and the Limiting Reactant",
      },
      {
        id: "chem-stoichiometry-bm5-09",
        question:
          "Ammonium sulfate, (NH₄)₂SO₄, is widely used as a nitrogen fertiliser. What is the percentage by mass of nitrogen in (NH₄)₂SO₄ to 3 significant figures? (Aᵣ: N = 14, H = 1, S = 32, O = 16)",
        options: ["10.6%", "21.2%", "24.2%", "27.3%"],
        answerIndex: 1,
        explanation:
          "Mᵣ((NH₄)₂SO₄) = 2(14 + 4) + 32 + 4(16) = 36 + 32 + 64 = 132. Because there are 2 N atoms (mass 28), % N = (28 / 132) × 100 = 21.2%. Common traps are counting only one nitrogen atom (14 / 132 × 100 = 10.6%), using the sulfur mass 32 (24.2%), or using the entire ammonium mass 36 (27.3%).",
        difficulty: "challenge",
        hints: [
          "Calculate Mᵣ((NH₄)₂SO₄) carefully, multiplying everything inside the bracket by 2.",
          "Count how many N atoms appear in the formula (2 × 14 = 28).",
          "Compute (28 / Mᵣ) × 100.",
        ],
        strategy: "% N = (total mass of N atoms / Mᵣ) × 100",
        guideRef: "Reacting Masses and the Limiting Reactant",
      },
      {
        id: "chem-stoichiometry-bm5-10",
        question:
          "A 2.50 g sample of impure zinc reacts completely with excess dilute sulfuric acid, producing 720 cm³ of hydrogen gas at r.t.p.: Zn + H₂SO₄ → ZnSO₄ + H₂. Assuming impurities do not react, what is the percentage purity of the zinc? (Aᵣ Zn = 65; molar gas volume = 24 000 cm³/mol)",
        options: ["72.0%", "39.0%", "65.0%", "78.0%"],
        answerIndex: 3,
        explanation:
          "n(H₂) = 720 / 24 000 = 0.0300 mol. From the 1 : 1 ratio, n(pure Zn) = 0.0300 mol, so mass of pure Zn = 0.0300 × 65 = 1.95 g. Thus % purity = (1.95 / 2.50) × 100 = 78.0%. A common trap is mistakenly assuming a 1 : 2 ratio between Zn and H₂, which halves the answer to 39.0%.",
        difficulty: "challenge",
        hints: [
          "Find moles of hydrogen gas from its volume: n(H₂) = 720 / 24 000.",
          "Use the 1 : 1 ratio to find moles and mass of pure zinc.",
          "Divide mass of pure zinc by the 2.50 g impure sample mass and multiply by 100.",
        ],
        strategy: "gas volume → moles → pure reactant mass → % purity",
        guideRef: "Reacting Masses and the Limiting Reactant",
      },
      {
        id: "chem-stoichiometry-bm5-11",
        question:
          "When 1.68 g of iron reacts completely with oxygen, 2.32 g of a black magnetic oxide of iron is formed. What is the empirical formula of this oxide? (Aᵣ: Fe = 56, O = 16)",
        options: ["Fe₃O₄", "FeO", "Fe₂O₃", "Fe₄O₃"],
        answerIndex: 0,
        explanation:
          "Mass of oxygen combined = 2.32 − 1.68 = 0.64 g. Convert to moles: n(Fe) = 1.68 / 56 = 0.0300 mol and n(O) = 0.64 / 16 = 0.0400 mol. Dividing by 0.0300 gives 1 : 1.33; multiplying both by 3 clears the .33 fraction to give Fe₃O₄. Common traps are rounding 1.33 down to 1 (giving FeO) or guessing the more familiar rust formula Fe₂O₃ without checking the mole ratio.",
        difficulty: "core",
        hints: [
          "Subtract the mass of iron (1.68 g) from the oxide mass (2.32 g) to get the mass of oxygen.",
          "Divide each mass by its Aᵣ to obtain n(Fe) and n(O).",
          "If dividing by the smallest gives a .33 decimal, multiply all values by 3.",
        ],
        strategy: "Mass of O by difference → mole ratio → multiply by 3 to clear .33",
        guideRef: "Empirical and Molecular Formulae",
      },
      {
        id: "chem-stoichiometry-bm5-12",
        question:
          "An organic ester contains 54.5% carbon, 9.1% hydrogen and 36.4% oxygen by mass, and has a relative molecular mass of 88. What is its molecular formula? (Aᵣ: C = 12, H = 1, O = 16)",
        options: ["C₂H₄O", "C₃H₄O₃", "C₄H₈O₂", "C₃H₈O₂"],
        answerIndex: 2,
        explanation:
          "Divide percentages by Aᵣ: C = 54.5 / 12 = 4.54; H = 9.1 / 1 = 9.1; O = 36.4 / 16 = 2.28. Dividing all three by 2.28 gives C : H : O = 2 : 4 : 1, so the empirical formula is C₂H₄O (EFM = 24 + 4 + 16 = 44). Since Mᵣ / EFM = 88 / 44 = 2, the molecular formula is C₄H₈O₂. A common trap is stopping at the empirical formula C₂H₄O without scaling up to Mᵣ = 88.",
        difficulty: "core",
        hints: [
          "Divide 54.5, 9.1 and 36.4 by 12, 1 and 16 respectively to get the empirical formula.",
          "Calculate the empirical formula mass (EFM) of C₂H₄O.",
          "Divide Mᵣ (88) by EFM to find the whole-number multiplier.",
        ],
        strategy: "% composition → empirical formula → scale by Mᵣ / EFM",
        guideRef: "Empirical and Molecular Formulae",
      },
      {
        id: "chem-stoichiometry-bm5-13",
        question:
          "A hydrated salt of sodium sulfate, Na₂SO₄·xH₂O, contains 55.9% water of crystallisation by mass. What is the value of x? (Mᵣ: Na₂SO₄ = 142, H₂O = 18)",
        options: ["7", "8", "12", "10"],
        answerIndex: 3,
        explanation:
          "In 100 g of hydrated crystals there are 55.9 g of H₂O and 100 − 55.9 = 44.1 g of anhydrous Na₂SO₄. Converting to moles: n(Na₂SO₄) = 44.1 / 142 = 0.311 mol and n(H₂O) = 55.9 / 18 = 3.11 mol. Therefore x = 3.11 / 0.311 = 10. Common traps are dividing Mᵣ(Na₂SO₄) by 18 directly (142 / 18 ≈ 8) or assuming sulfates always have x = 7.",
        difficulty: "challenge",
        hints: [
          "Assume a 100 g sample: 55.9 g is water and the remainder (44.1 g) is anhydrous Na₂SO₄.",
          "Convert both masses to moles using Mᵣ(Na₂SO₄) = 142 and Mᵣ(H₂O) = 18.",
          "Divide n(H₂O) by n(Na₂SO₄) to find x.",
        ],
        strategy: "Treat % as grams in 100 g, then find x = n(H₂O) / n(salt)",
        guideRef: "Empirical and Molecular Formulae",
      },
      {
        id: "chem-stoichiometry-bm5-14",
        question:
          "Which set of conditions and molar gas volume is standardly used for gas calculations at room temperature and pressure (r.t.p.) in IGCSE Chemistry?",
        options: [
          "0 °C, 1 atm, and 22.4 dm³/mol",
          "25 °C, 1 atm, and 24 dm³/mol",
          "25 °C, 10 atm, and 24 dm³/mol",
          "100 °C, 1 atm, and 24 dm³/mol",
        ],
        answerIndex: 1,
        explanation:
          "At room temperature and pressure (r.t.p.) — defined as 25 °C and 1 atm (101 kPa) — one mole of any gas occupies 24 dm³ (24 000 cm³). A common trap is confusing r.t.p. with STP (0 °C, 1 atm, 22.4 dm³/mol), which uses freezing-point temperature and a smaller molar volume.",
        difficulty: "warmup",
        hints: [
          "Think of typical laboratory room temperature (around 25 °C) and normal atmospheric pressure (1 atm).",
          "Recall the IGCSE molar gas volume constant (not the 0 °C STP value).",
        ],
        strategy: "Distinguish r.t.p. (25 °C, 24 dm³) from STP (0 °C, 22.4 dm³)",
        guideRef: "Molar Gas Volume and Gas Calculations",
      },
      {
        id: "chem-stoichiometry-bm5-15",
        question:
          "What is the mass of 3.60 dm³ of sulfur dioxide gas (SO₂) measured at r.t.p.? (Mᵣ SO₂ = 64; molar gas volume = 24 dm³/mol)",
        options: ["4.80 g", "19.2 g", "9.60 g", "0.150 g"],
        answerIndex: 2,
        explanation:
          "First find moles of gas: n(SO₂) = 3.60 / 24 = 0.150 mol. Then convert moles to mass: m = n × M = 0.150 × 64 = 9.60 g. Common traps are stopping after calculating moles and writing 0.150 g, or using Aᵣ(S) = 32 instead of Mᵣ(SO₂) = 64 (giving 4.80 g).",
        difficulty: "core",
        hints: [
          "Convert gas volume to moles first: n = V / 24.",
          "Convert moles to mass using m = n × Mᵣ(SO₂).",
        ],
        strategy: "gas volume → moles → mass",
        guideRef: "Molar Gas Volume and Gas Calculations",
      },
      {
        id: "chem-stoichiometry-bm5-16",
        question:
          "Potassium nitrate decomposes when heated strongly: 2KNO₃(s) → 2KNO₂(s) + O₂(g). What mass of KNO₃ must decompose completely to produce 600 cm³ of oxygen gas at r.t.p.? (Mᵣ KNO₃ = 101; molar gas volume = 24 000 cm³/mol)",
        options: ["5.05 g", "2.53 g", "1.26 g", "10.1 g"],
        answerIndex: 0,
        explanation:
          "n(O₂) = 600 / 24 000 = 0.0250 mol. From the 2 : 1 ratio (KNO₃ : O₂), n(KNO₃) = 2 × 0.0250 = 0.0500 mol, so m(KNO₃) = 0.0500 × 101 = 5.05 g. Common traps are forgetting the 2 : 1 ratio (giving 2.53 g) or dividing by 2 instead of multiplying by 2 (giving 1.26 g).",
        difficulty: "challenge",
        hints: [
          "Find moles of oxygen produced: n(O₂) = 600 / 24 000.",
          "Because 2 mol KNO₃ yields 1 mol O₂, double n(O₂) to get n(KNO₃).",
          "Multiply n(KNO₃) by Mᵣ(KNO₃) = 101.",
        ],
        strategy: "Work backwards: gas volume → moles → 2 : 1 ratio → solid mass",
        guideRef: "Molar Gas Volume and Gas Calculations",
      },
      {
        id: "chem-stoichiometry-bm5-17",
        question:
          "What mass of anhydrous magnesium sulfate (MgSO₄) is required to prepare 250 cm³ of a 0.200 mol/dm³ solution? (Mᵣ MgSO₄ = 120)",
        options: ["24.0 g", "3.00 g", "6.00 g", "96.0 g"],
        answerIndex: 2,
        explanation:
          "Convert volume to dm³: V = 250 / 1000 = 0.250 dm³. Find moles needed: n = c × V = 0.200 × 0.250 = 0.0500 mol. Convert to mass: m = 0.0500 × 120 = 6.00 g. Common traps are finding the mass for 1.00 dm³ instead of 250 cm³ (giving 24.0 g) or dividing by 0.250 instead of multiplying (giving 96.0 g).",
        difficulty: "core",
        hints: [
          "Convert 250 cm³ to dm³ (0.250 dm³) before using n = c × V.",
          "Multiply moles by Mᵣ(MgSO₄) = 120.",
        ],
        strategy: "n = c × V (in dm³) → m = n × M",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
      {
        id: "chem-stoichiometry-bm5-18",
        question:
          "25.0 cm³ of aqueous barium hydroxide is exactly neutralised by 30.0 cm³ of 0.100 mol/dm³ hydrochloric acid: Ba(OH)₂ + 2HCl → BaCl₂ + 2H₂O. What is the concentration of the barium hydroxide solution?",
        options: [
          "0.120 mol/dm³",
          "0.240 mol/dm³",
          "0.0417 mol/dm³",
          "0.0600 mol/dm³",
        ],
        answerIndex: 3,
        explanation:
          "n(HCl) = 0.100 × (30.0 / 1000) = 0.00300 mol. From the 1 : 2 ratio (Ba(OH)₂ : HCl), n(Ba(OH)₂) = 0.00300 ÷ 2 = 0.00150 mol. Therefore c(Ba(OH)₂) = 0.00150 / 0.0250 = 0.0600 mol/dm³. Common traps are treating the titration as 1 : 1 (giving 0.120 mol/dm³) or doubling instead of halving (giving 0.240 mol/dm³).",
        difficulty: "core",
        hints: [
          "Find moles of HCl: n = 0.100 × 0.0300.",
          "Apply the 1 : 2 ratio to find n(Ba(OH)₂) = n(HCl) ÷ 2.",
          "Divide n(Ba(OH)₂) by 0.0250 dm³.",
        ],
        strategy: "n(acid) → halve for 1 : 2 ratio → divide by alkali volume",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
      {
        id: "chem-stoichiometry-bm5-19",
        question:
          "25.0 cm³ of 0.400 mol/dm³ barium chloride is mixed with 50.0 cm³ of 0.300 mol/dm³ sodium sulfate: BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq). What maximum mass of barium sulfate precipitates? (Mᵣ BaSO₄ = 233)",
        options: ["2.33 g", "3.50 g", "5.83 g", "1.17 g"],
        answerIndex: 0,
        explanation:
          "Find moles of both solutions: n(BaCl₂) = 0.400 × 0.0250 = 0.0100 mol and n(Na₂SO₄) = 0.300 × 0.0500 = 0.0150 mol. For a 1 : 1 ratio, BaCl₂ is limiting, so n(BaSO₄) = 0.0100 mol and m(BaSO₄) = 0.0100 × 233 = 2.33 g. Common traps are using the excess Na₂SO₄ (giving 3.50 g) or adding both moles together (giving 5.83 g).",
        difficulty: "challenge",
        hints: [
          "Calculate n = c × V for both BaCl₂ and Na₂SO₄.",
          "Compare the two mole values to identify the limiting reactant (1 : 1 ratio).",
          "Multiply the limiting moles by Mᵣ(BaSO₄) = 233.",
        ],
        strategy: "Limiting reactant between two solutions → precipitate mass",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
      {
        id: "chem-stoichiometry-bm5-20",
        question:
          "A 2.00 g sample of impure potassium hydroxide is dissolved and made up to 250 cm³. A 25.0 cm³ portion requires 30.0 cm³ of 0.100 mol/dm³ nitric acid for neutralisation: KOH + HNO₃ → KNO₃ + H₂O. What is the percentage purity of the KOH? (Mᵣ KOH = 56)",
        options: ["8.40%", "84.0%", "42.0%", "70.0%"],
        answerIndex: 1,
        explanation:
          "n(HNO₃) = 0.100 × 0.0300 = 0.00300 mol, so the 25.0 cm³ portion contains 0.00300 mol KOH (1 : 1 ratio). Scaling up by 250 / 25.0 = 10 gives 0.0300 mol KOH in the original 2.00 g sample, with mass 0.0300 × 56 = 1.68 g. Thus % purity = (1.68 / 2.00) × 100 = 84.0%. Common traps are forgetting the factor of 10 for the 250 cm³ flask (giving 8.40%) or applying an unnecessary 1 : 2 ratio (giving 42.0%).",
        difficulty: "challenge",
        hints: [
          "Find moles of HNO₃ used in the titration; this equals moles of KOH in the 25.0 cm³ portion.",
          "Multiply by 10 to find the total moles of pure KOH in the full 250 cm³ flask.",
          "Convert total moles to mass (× 56) and divide by 2.00 g × 100.",
        ],
        strategy: "Titration aliquot → scale ×10 to 250 cm³ flask → mass → % purity",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
    ],
  },
  {
    id: "chem-stoichiometry-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Twenty core-to-challenge MCQs testing multi-step stoichiometry, unknown molar masses, hydrated salts, combustion analysis, gas mixtures, dilutions and titrations.",
    questions: [
      {
        id: "chem-stoichiometry-bm6-01",
        question:
          "Zinc powder displaces copper from aqueous copper(II) sulfate: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s). Which is the correctly balanced net ionic equation for this reaction?",
        options: [
          "Zn²⁺(aq) + Cu(s) → Zn(s) + Cu²⁺(aq)",
          "Zn(s) + SO₄²⁻(aq) → ZnSO₄(aq)",
          "Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)",
          "Zn²⁺(aq) + Cu²⁺(aq) → Zn(s) + Cu(s)",
        ],
        answerIndex: 2,
        explanation:
          "Splitting aqueous ionic compounds gives Zn(s) + Cu²⁺(aq) + SO₄²⁻(aq) → Zn²⁺(aq) + SO₄²⁻(aq) + Cu(s). Cancelling the spectator ion SO₄²⁻(aq) leaves Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). Common traps are reversing the displacement direction (writing Zn²⁺ + Cu as reactants) or combining solid zinc with the spectator sulfate ion.",
        difficulty: "core",
        hints: [
          "Solid metals Zn(s) and Cu(s) are uncharged atoms, whereas CuSO₄(aq) and ZnSO₄(aq) split into ions.",
          "Cancel the spectator SO₄²⁻(aq) ion that appears unchanged on both sides.",
        ],
        strategy: "Keep solid metals intact, split (aq) salts, cancel spectator ions",
        guideRef: "Chemical Symbols, Formulae and Equations",
      },
      {
        id: "chem-stoichiometry-bm6-02",
        question:
          "Liquid ethanol (C₂H₅OH) burns completely in oxygen to produce carbon dioxide and water. In the balanced symbol equation, how many moles of O₂ are required to completely burn 1 mol of C₂H₅OH?",
        options: ["3 mol", "3.5 mol", "4 mol", "6 mol"],
        answerIndex: 0,
        explanation:
          "Balancing C and H for 1 mol of ethanol gives C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. The products contain (2 × 2) + 3 = 7 oxygen atoms; because C₂H₅OH already supplies 1 oxygen atom, only 7 − 1 = 6 oxygen atoms are needed from O₂, which is 6 ÷ 2 = 3 mol of O₂. Common traps are overlooking the oxygen atom inside ethanol (giving 3.5 mol) or forgetting that O₂ is diatomic (giving 6 mol).",
        difficulty: "core",
        hints: [
          "For 1 mol of C₂H₅OH, balance C (2CO₂) and total H (5 + 1 = 6, giving 3H₂O) first.",
          "Count all O atoms in 2CO₂ + 3H₂O, then subtract the 1 O atom already inside C₂H₅OH.",
          "Divide the remaining O atoms by 2 for O₂.",
        ],
        strategy: "Account for oxygen already present inside the fuel molecule",
        guideRef: "Chemical Symbols, Formulae and Equations",
      },
      {
        id: "chem-stoichiometry-bm6-03",
        question:
          "Marble chips (CaCO₃) react with dilute hydrochloric acid in an open conical flask on a digital balance: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). Why does the balance reading decrease during the reaction?",
        options: [
          "Because solid calcium carbonate is converted into less dense aqueous ions",
          "Because atoms of carbon and oxygen are destroyed as the acid neutralises the solid",
          "Because water formed during the reaction reduces the total molar mass of the products",
          "Because carbon dioxide gas escapes into the air, although total atom mass is conserved",
        ],
        answerIndex: 3,
        explanation:
          "Mass is conserved in every chemical reaction, but because CO₂(g) is a gas and the flask is open, carbon dioxide escapes into the surroundings, reducing the mass remaining on the balance. Common misconceptions are thinking atoms are destroyed or believing that dissolving a solid into aqueous ions lowers its mass.",
        difficulty: "core",
        hints: [
          "Check the state symbols on the product side of the equation.",
          "Apply the law of conservation of mass to an open system versus a closed system.",
        ],
        strategy: "Use state symbols to explain apparent mass loss in open vessels",
        guideRef: "Chemical Symbols, Formulae and Equations",
      },
      {
        id: "chem-stoichiometry-bm6-04",
        question:
          "A sealed vessel contains 3.01 × 10²² molecules of sulfur trioxide, SO₃. What is the mass of this sample? (Mᵣ SO₃ = 80, Nₐ = 6.02 × 10²³ mol⁻¹)",
        options: ["40.0 g", "4.00 g", "16.0 g", "0.400 g"],
        answerIndex: 1,
        explanation:
          "First find moles: n = (3.01 × 10²²) / (6.02 × 10²³) = 0.500 × 10⁻¹ = 0.0500 mol. Then convert to mass: m = 0.0500 × 80 = 4.00 g. The main trap is missing that the exponent is 10²² rather than 10²³, which yields 0.500 mol and 40.0 g (ten times too large).",
        difficulty: "core",
        hints: [
          "Divide the number of molecules by Nₐ, paying careful attention to 10²² versus 10²³.",
          "Multiply the resulting moles (0.0500 mol) by Mᵣ(SO₃) = 80.",
        ],
        strategy: "Check powers of ten carefully: molecules → moles → mass",
        guideRef: "Relative Mass and the Mole",
      },
      {
        id: "chem-stoichiometry-bm6-05",
        question:
          "0.0500 mol of a calcium halide with formula CaX₂ has a mass of 10.0 g. What is the relative atomic mass (Aᵣ) of the halogen X? (Aᵣ Ca = 40)",
        options: ["80", "160", "200", "100"],
        answerIndex: 0,
        explanation:
          "First find the molar mass of the salt: Mᵣ(CaX₂) = 10.0 / 0.0500 = 200. Subtract Aᵣ(Ca) = 40 to get 160 for the two X atoms, then divide by 2 to get Aᵣ(X) = 160 / 2 = 80 (bromine). Common traps are forgetting to divide by 2 for X₂ (giving 160), stopping at the full Mᵣ (200), or halving 200 without subtracting calcium (100).",
        difficulty: "challenge",
        hints: [
          "Find Mᵣ(CaX₂) = m / n = 10.0 / 0.0500.",
          "Subtract Aᵣ(Ca) = 40 from Mᵣ(CaX₂).",
          "Divide the remainder by 2 because there are two X atoms in CaX₂.",
        ],
        strategy: "Mᵣ(CaX₂) → subtract Ca → divide by 2",
        guideRef: "Relative Mass and the Mole",
      },
      {
        id: "chem-stoichiometry-bm6-06",
        question:
          "Carbon disulfide burns completely in excess oxygen: CS₂ + 3O₂ → CO₂ + 2SO₂. What mass of sulfur dioxide is formed when 3.80 g of CS₂ burns completely? (Mᵣ: CS₂ = 76, SO₂ = 64)",
        options: ["3.20 g", "9.60 g", "6.40 g", "1.60 g"],
        answerIndex: 2,
        explanation:
          "n(CS₂) = 3.80 / 76 = 0.0500 mol. From the 1 : 2 ratio (CS₂ : SO₂), n(SO₂) = 2 × 0.0500 = 0.100 mol, so m(SO₂) = 0.100 × 64 = 6.40 g. Common traps are omitting the 1 : 2 mole ratio (giving 3.20 g) or using the coefficient 3 from 3O₂ (giving 9.60 g).",
        difficulty: "core",
        hints: [
          "Calculate n(CS₂) = 3.80 / 76.",
          "Use the 1 : 2 ratio from the equation to find n(SO₂).",
          "Multiply n(SO₂) by Mᵣ(SO₂) = 64.",
        ],
        strategy: "mass → moles → 1 : 2 ratio → mass",
        guideRef: "Reacting Masses and the Limiting Reactant",
      },
      {
        id: "chem-stoichiometry-bm6-07",
        question:
          "Titanium is extracted by heating 9.50 g of TiCl₄ with 3.60 g of Mg: TiCl₄ + 2Mg → Ti + 2MgCl₂. If 1.56 g of pure titanium is actually obtained, what is the percentage yield? (Mᵣ TiCl₄ = 190; Aᵣ: Mg = 24, Ti = 48)",
        options: ["43.3%", "65.0%", "16.4%", "21.7%"],
        answerIndex: 1,
        explanation:
          "First identify the limiting reactant: n(TiCl₄) = 9.50 / 190 = 0.0500 mol (÷1 = 0.0500) and n(Mg) = 3.60 / 24 = 0.150 mol (÷2 = 0.0750). Thus TiCl₄ is limiting, giving theoretical n(Ti) = 0.0500 mol and theoretical mass = 0.0500 × 48 = 2.40 g. Therefore % yield = (1.56 / 2.40) × 100 = 65.0%. Common traps are calculating theoretical yield from the excess Mg (giving 43.3%) or dividing 1.56 by 9.50 directly (giving 16.4%).",
        difficulty: "challenge",
        hints: [
          "Find moles of TiCl₄ and Mg, then divide each by its stoichiometric coefficient (1 and 2).",
          "Use only the limiting reactant (TiCl₄) to find the theoretical mass of Ti.",
          "Compute % yield = (1.56 / theoretical mass) × 100.",
        ],
        strategy: "Limiting reactant → theoretical yield → % yield",
        guideRef: "Reacting Masses and the Limiting Reactant",
      },
      {
        id: "chem-stoichiometry-bm6-08",
        question:
          "A 10.5 g sample of magnesium carbonate is 80.0% pure (the impurities do not decompose). When it is heated strongly, MgCO₃(s) → MgO(s) + CO₂(g), what mass of carbon dioxide gas is released? (Mᵣ: MgCO₃ = 84, CO₂ = 44)",
        options: ["5.50 g", "6.88 g", "3.52 g", "4.40 g"],
        answerIndex: 3,
        explanation:
          "First find the mass of pure MgCO₃: 80.0% × 10.5 = 8.40 g, so n(MgCO₃) = 8.40 / 84 = 0.100 mol. From the 1 : 1 ratio, n(CO₂) = 0.100 mol and m(CO₂) = 0.100 × 44 = 4.40 g. Common traps are using the full impure mass 10.5 g (giving 5.50 g), dividing by 0.80 instead of multiplying (giving 6.88 g), or multiplying by 0.80 twice (giving 3.52 g).",
        difficulty: "challenge",
        hints: [
          "Calculate the mass of pure MgCO₃ first: 0.800 × 10.5 g.",
          "Convert pure MgCO₃ to moles using Mᵣ = 84.",
          "Use the 1 : 1 ratio to find moles and mass of CO₂ (Mᵣ = 44).",
        ],
        strategy: "Apply % purity first to get pure reactant mass, then run the moles road-map",
        guideRef: "Reacting Masses and the Limiting Reactant",
      },
      {
        id: "chem-stoichiometry-bm6-09",
        question:
          "A white ionic salt contains 36.5% sodium, 25.4% sulfur and 38.1% oxygen by mass. What is its empirical formula? (Aᵣ: Na = 23, S = 32, O = 16)",
        options: ["Na₂SO₄", "NaSO₃", "Na₂SO₃", "Na₂S₂O₃"],
        answerIndex: 2,
        explanation:
          "Divide each percentage by its Aᵣ: Na = 36.5 / 23 = 1.59; S = 25.4 / 32 = 0.794; O = 38.1 / 16 = 2.38. Dividing all three by the smallest value (0.794) gives Na : S : O = 2 : 1 : 3, so the empirical formula is Na₂SO₃ (sodium sulfite). A common trap is picking the more familiar sulfate Na₂SO₄ from memory without verifying the mole ratio.",
        difficulty: "core",
        hints: [
          "Divide 36.5, 25.4 and 38.1 by 23, 32 and 16 respectively.",
          "Divide all three mole values by the smallest one (that of S) to obtain integers.",
        ],
        strategy: "% → divide by Aᵣ → divide by smallest",
        guideRef: "Empirical and Molecular Formulae",
      },
      {
        id: "chem-stoichiometry-bm6-10",
        question:
          "Complete combustion of 1.60 g of an organic compound containing only C, H and O produces 2.20 g of CO₂ and 1.80 g of H₂O. What is the empirical formula of the compound? (Aᵣ: C = 12, H = 1, O = 16; Mᵣ: CO₂ = 44, H₂O = 18)",
        options: ["CH₄O", "CH₂O", "C₂H₄O", "CH₄O₂"],
        answerIndex: 0,
        explanation:
          "n(C) = 2.20 / 44 = 0.0500 mol, so m(C) = 0.0500 × 12 = 0.60 g. n(H) = 2 × (1.80 / 18) = 0.200 mol, so m(H) = 0.20 g. By difference, m(O) = 1.60 − (0.60 + 0.20) = 0.80 g, giving n(O) = 0.80 / 16 = 0.0500 mol. Dividing 0.0500 : 0.200 : 0.0500 by 0.0500 gives CH₄O. A frequent trap is forgetting to multiply n(H₂O) by 2, which leads to CH₂O.",
        difficulty: "challenge",
        hints: [
          "Find moles and mass of C from CO₂, and moles and mass of H from 2 × n(H₂O).",
          "Subtract m(C) + m(H) from 1.60 g to find the mass of O in the original sample.",
          "Convert m(O) to moles and simplify the ratio n(C) : n(H) : n(O).",
        ],
        strategy: "Combustion analysis with oxygen found by mass difference",
        guideRef: "Empirical and Molecular Formulae",
      },
      {
        id: "chem-stoichiometry-bm6-11",
        question:
          "14.3 g of hydrated sodium carbonate crystals (Na₂CO₃·10H₂O) are heated strongly until all the water of crystallisation is driven off. What mass of anhydrous Na₂CO₃ remains? (Mᵣ: Na₂CO₃ = 106, H₂O = 18)",
        options: ["9.00 g", "10.6 g", "12.2 g", "5.30 g"],
        answerIndex: 3,
        explanation:
          "Mᵣ(Na₂CO₃·10H₂O) = 106 + 10(18) = 286, so n = 14.3 / 286 = 0.0500 mol. Heating removes all 10H₂O, leaving 0.0500 mol of anhydrous Na₂CO₃ with mass 0.0500 × 106 = 5.30 g. Common traps are reporting the mass of water driven off instead of the salt remaining (0.0500 × 180 = 9.00 g) or forgetting the 10 before H₂O (14.3 × 106 / 124 = 12.2 g).",
        difficulty: "challenge",
        hints: [
          "Calculate the full Mᵣ of Na₂CO₃·10H₂O = 106 + 10 × 18.",
          "Find moles of hydrated crystals: n = 14.3 / 286.",
          "Multiply those moles by Mᵣ(Na₂CO₃) = 106 to get the anhydrous mass.",
        ],
        strategy: "Find moles of hydrated salt, then multiply by Mᵣ of anhydrous salt",
        guideRef: "Empirical and Molecular Formulae",
      },
      {
        id: "chem-stoichiometry-bm6-12",
        question:
          "At r.t.p., one mole of ethane gas (C₂H₆) occupies 24 dm³. What is the density of ethane gas in g/dm³ at r.t.p.? (Aᵣ: C = 12, H = 1)",
        options: [
          "0.800 g/dm³",
          "1.25 g/dm³",
          "0.625 g/dm³",
          "2.50 g/dm³",
        ],
        answerIndex: 1,
        explanation:
          "Mᵣ(C₂H₆) = 2(12) + 6(1) = 30, so 1 mol has mass 30 g and occupies 24 dm³ at r.t.p. Therefore density = mass / volume = 30 / 24 = 1.25 g/dm³. Common traps are inverting to 24 / 30 (giving 0.800 g/dm³) or using the empirical formula mass of CH₃ (15 / 24 = 0.625 g/dm³).",
        difficulty: "core",
        hints: [
          "Consider exactly 1 mol of C₂H₆: find its mass in grams (Mᵣ) and its volume in dm³ (24).",
          "Divide mass by volume to get density in g/dm³.",
        ],
        strategy: "Gas density at r.t.p. = Mᵣ / 24 g/dm³",
        guideRef: "Molar Gas Volume and Gas Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-13",
        question:
          "0.56 g of a pure gas occupies 480 cm³ at r.t.p. Which of the following gases could this be? (Aᵣ: H = 1, C = 12, N = 14, O = 16; molar gas volume = 24 000 cm³/mol)",
        options: [
          "Nitrogen, N₂",
          "Oxygen, O₂",
          "Carbon dioxide, CO₂",
          "Ammonia, NH₃",
        ],
        answerIndex: 0,
        explanation:
          "Find moles from gas volume: n = 480 / 24 000 = 0.0200 mol. Then Mᵣ = m / n = 0.56 / 0.0200 = 28. Comparing molar masses: N₂ = 28, O₂ = 32, CO₂ = 44, NH₃ = 17, so the gas is nitrogen, N₂. A common trap is forgetting that nitrogen is diatomic (Mᵣ = 28) and mistakenly thinking nitrogen has a molar mass of 14.",
        difficulty: "core",
        hints: [
          "Convert 480 cm³ to moles: n = 480 / 24 000.",
          "Compute Mᵣ = m / n = 0.56 / n, then match it against the Mᵣ of each candidate gas.",
        ],
        strategy: "volume → moles → Mᵣ → identify diatomic or molecular gas",
        guideRef: "Molar Gas Volume and Gas Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-14",
        question:
          "9.38 g of anhydrous copper(II) nitrate decomposes completely on heating: 2Cu(NO₃)₂(s) → 2CuO(s) + 4NO₂(g) + O₂(g). What is the total volume of gas (NO₂ + O₂) produced at r.t.p.? (Mᵣ Cu(NO₃)₂ = 187.5; molar gas volume = 24 dm³/mol)",
        options: ["2.40 dm³", "0.600 dm³", "6.00 dm³", "3.00 dm³"],
        answerIndex: 3,
        explanation:
          "n(Cu(NO₃)₂) = 9.38 / 187.5 = 0.0500 mol. The equation shows that 2 mol of Cu(NO₃)₂ releases 4 + 1 = 5 mol of gas in total. Therefore n(total gas) = 0.0500 × (5 / 2) = 0.125 mol, occupying 0.125 × 24 = 3.00 dm³. Common traps are forgetting to divide by the coefficient 2 in front of Cu(NO₃)₂ (giving 6.00 dm³) or calculating only NO₂ (2.40 dm³) or only O₂ (0.600 dm³).",
        difficulty: "challenge",
        hints: [
          "Find n(Cu(NO₃)₂) = 9.38 / 187.5.",
          "Add the stoichiometric coefficients of both gaseous products: 4 NO₂ + 1 O₂ = 5 mol gas per 2 mol Cu(NO₃)₂.",
          "Scale n(Cu(NO₃)₂) by 5/2 and multiply by 24 dm³/mol.",
        ],
        strategy: "Sum gaseous product coefficients, scale by reactant coefficient, then × 24",
        guideRef: "Molar Gas Volume and Gas Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-15",
        question:
          "20 cm³ of a gaseous hydrocarbon CₓHᵧ reacts completely with exactly 130 cm³ of oxygen, forming 80 cm³ of carbon dioxide and liquid water (all volumes measured at r.t.p.). What is the molecular formula of the hydrocarbon?",
        options: ["C₄H₈", "C₄H₁₀", "C₂H₆", "C₃H₈"],
        answerIndex: 1,
        explanation:
          "By Avogadro's law, the gas volume ratio equals the mole ratio: CₓHᵧ : O₂ : CO₂ = 20 : 130 : 80 = 1 : 6.5 : 4, so x = 4. The 4 CO₂ molecules account for 4 O₂, leaving 6.5 − 4 = 2.5 O₂ (5 oxygen atoms) to form 5 H₂O, which requires 5 × 2 = 10 hydrogen atoms (y = 10), giving C₄H₁₀. A common trap is choosing C₄H₈ because it also yields 80 cm³ of CO₂, without checking that C₄H₈ would need only 120 cm³ of O₂.",
        difficulty: "challenge",
        hints: [
          "Divide all three volumes (20, 130, 80) by 20 to get the mole ratio for 1 mol of CₓHᵧ.",
          "The coefficient of CO₂ directly gives x.",
          "Subtract the O₂ used in CO₂ from total O₂ to see how many H₂O molecules form, then double for y.",
        ],
        strategy: "Normalise gas volumes to 1 mol hydrocarbon, then balance C and O to find H",
        guideRef: "Molar Gas Volume and Gas Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-16",
        question:
          "An aqueous solution of aluminium sulfate, Al₂(SO₄)₃, has a concentration of 0.150 mol/dm³. Assuming complete dissociation into ions, what is the concentration of sulfate ions (SO₄²⁻) in this solution?",
        options: [
          "0.150 mol/dm³",
          "0.300 mol/dm³",
          "0.450 mol/dm³",
          "0.0500 mol/dm³",
        ],
        answerIndex: 2,
        explanation:
          "Each formula unit of Al₂(SO₄)₃ dissociates into 2 Al³⁺(aq) and 3 SO₄²⁻(aq) ions. Thus the sulfate ion concentration is 3 × 0.150 = 0.450 mol/dm³. Common traps are using the salt concentration unchanged (0.150 mol/dm³), multiplying by 2 from Al₂ (0.300 mol/dm³), or dividing by 3 instead of multiplying (0.0500 mol/dm³).",
        difficulty: "core",
        hints: [
          "Write the dissociation equation: Al₂(SO₄)₃(aq) → 2Al³⁺(aq) + 3SO₄²⁻(aq).",
          "Multiply the concentration of the salt by the number of SO₄²⁻ ions per formula unit.",
        ],
        strategy: "Ion concentration = salt concentration × ion subscript",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-17",
        question:
          "20.0 cm³ of 0.500 mol/dm³ HCl is mixed with 30.0 cm³ of 1.00 mol/dm³ HCl. Assuming the volumes are additive, what is the concentration of the resulting hydrochloric acid solution?",
        options: [
          "0.750 mol/dm³",
          "1.50 mol/dm³",
          "0.700 mol/dm³",
          "0.800 mol/dm³",
        ],
        answerIndex: 3,
        explanation:
          "Find total moles by summing both portions: n₁ = 0.500 × 0.0200 = 0.0100 mol and n₂ = 1.00 × 0.0300 = 0.0300 mol, so total n = 0.0400 mol. Total volume = 20.0 + 30.0 = 50.0 cm³ = 0.0500 dm³. Thus c = 0.0400 / 0.0500 = 0.800 mol/dm³. Common traps are taking a simple average (0.500 + 1.00) / 2 = 0.750 mol/dm³ (ignoring the unequal volumes) or adding the two concentrations (1.50 mol/dm³).",
        difficulty: "core",
        hints: [
          "Calculate the moles of HCl in each solution separately using n = c × V.",
          "Add the two mole values together, and add the two volumes together (in dm³).",
          "Divide total moles by total volume.",
        ],
        strategy: "Mixing solutions: c(mix) = (n₁ + n₂) / (V₁ + V₂)",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-18",
        question:
          "0.610 g of an unknown solid monoprotic acid, HA, is dissolved in water and requires 25.0 cm³ of 0.200 mol/dm³ NaOH for exact neutralisation: HA + NaOH → NaA + H₂O. What is the relative molecular mass (Mᵣ) of HA?",
        options: ["122", "61", "244", "30.5"],
        answerIndex: 0,
        explanation:
          "n(NaOH) = 0.200 × (25.0 / 1000) = 0.00500 mol. Because HA is monoprotic (1 : 1 ratio), n(HA) = 0.00500 mol, so Mᵣ(HA) = m / n = 0.610 / 0.00500 = 122. Common traps are assuming a diprotic 1 : 2 ratio (doubling the molar mass to 244) or halving unnecessarily (61).",
        difficulty: "challenge",
        hints: [
          "Calculate n(NaOH) = 0.200 × 0.0250.",
          "Use the 1 : 1 ratio to find n(HA), then compute M = m / n.",
        ],
        strategy: "Titration to find moles of unknown acid, then M = m / n",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-19",
        question:
          "3.15 g of hydrated barium hydroxide, Ba(OH)₂·xH₂O, is dissolved and made up to 250 cm³. A 25.0 cm³ portion requires 20.0 cm³ of 0.100 mol/dm³ HCl for neutralisation: Ba(OH)₂ + 2HCl → BaCl₂ + 2H₂O. What is the value of x? (Mᵣ: Ba(OH)₂ = 171, H₂O = 18)",
        options: ["4", "8", "6", "10"],
        answerIndex: 1,
        explanation:
          "n(HCl) = 0.100 × 0.0200 = 0.00200 mol. From the 1 : 2 ratio, n(Ba(OH)₂) in the 25.0 cm³ aliquot is 0.00100 mol, so the full 250 cm³ flask contains 10 × 0.00100 = 0.0100 mol. Therefore Mᵣ(Ba(OH)₂·xH₂O) = 3.15 / 0.0100 = 315. Subtracting Mᵣ(Ba(OH)₂) = 171 leaves 144 for the water, giving x = 144 / 18 = 8. Common traps are forgetting the 1 : 2 ratio, forgetting the ×10 flask scaling, or forgetting to subtract 171 before dividing by 18.",
        difficulty: "challenge",
        hints: [
          "Find n(HCl) = 0.100 × 0.0200, halve for the 1 : 2 ratio, then ×10 for the 250 cm³ flask.",
          "Calculate the full molar mass Mᵣ(Ba(OH)₂·xH₂O) = 3.15 / n(total).",
          "Subtract 171 from the total Mᵣ, then divide by 18 to find x.",
        ],
        strategy: "Titration + flask scaling → full Mᵣ → subtract anhydrous Mᵣ → divide by 18",
        guideRef: "Concentration, Solutions and Titration Calculations",
      },
      {
        id: "chem-stoichiometry-bm6-20",
        question:
          "25.0 cm³ of a 0.120 mol/dm³ solution of an acid with formula HₙA is exactly neutralised by 36.0 cm³ of 0.250 mol/dm³ NaOH: HₙA + nNaOH → NaₙA + nH₂O. What is the value of n?",
        options: ["1", "2", "3", "4"],
        answerIndex: 2,
        explanation:
          "Calculate moles of both reactants: n(HₙA) = 0.120 × 0.0250 = 0.00300 mol and n(NaOH) = 0.250 × 0.0360 = 0.00900 mol. The mole ratio n(NaOH) / n(HₙA) = 0.00900 / 0.00300 = 3, so n = 3 (a triprotic acid such as H₃PO₄). A common trap is taking only the ratio of concentrations (0.250 / 0.120 ≈ 2) while ignoring the different volumes.",
        difficulty: "challenge",
        hints: [
          "Calculate moles of HₙA and moles of NaOH separately using n = c × V.",
          "Divide n(NaOH) by n(HₙA) to find the stoichiometric ratio n.",
        ],
        strategy: "Find both moles independently, then take their ratio n = n(NaOH) / n(acid)",
        guideRef: "Concentration, Solutions and Titration Calculations",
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
