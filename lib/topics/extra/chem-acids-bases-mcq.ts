import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-acids-bases-bm1-11",
    question:
      "A student adds a few drops of phenolphthalein to dilute hydrochloric acid, pure distilled water, and aqueous sodium hydroxide in turn. Which sequence of colours is observed?",
    options: [
      "Colourless, colourless, pink",
      "Pink, colourless, colourless",
      "Colourless, pink, pink",
      "Red, green, blue",
    ],
    answerIndex: 0,
    explanation:
      "Phenolphthalein is colourless in both acidic solutions and neutral water (pH 7), and turns pink/magenta in alkaline solutions above roughly pH 8.3–10. A common student trap is assuming neutral water gives a pale pink colour or confusing phenolphthalein with universal indicator (red, green, blue).",
    difficulty: "warmup",
    hints: [
      "Recall the two colours of phenolphthalein: it only turns pink in alkalis.",
      "What colour is phenolphthalein at neutral pH 7?",
    ],
    strategy: "Recall single-colour-change indicator colours across acid, neutral, and alkali",
    guideRef: "The pH Scale and Indicators",
  },
  {
    id: "chem-acids-bases-bm1-12",
    question:
      "Solid copper(II) oxide (CuO) is classified as a base, yet it is NOT an alkali. What is the reason for this classification?",
    options: [
      "It dissolves readily in water to release hydroxide ions, yet it cannot neutralise strong acids",
      "It reacts only with alkalis to form water, yet it contains no metal cations in its lattice",
      "It dissolves in water to release hydrogen ions, yet it turns blue litmus paper red",
      "It neutralises acids to form a salt and water, yet it is insoluble in water",
    ],
    answerIndex: 3,
    explanation:
      "A base is any substance that neutralises an acid to produce a salt and water, whereas an alkali is specifically a base that dissolves in water to produce OH⁻(aq) ions. Because copper(II) oxide neutralises acids (e.g. CuO + H₂SO₄ → CuSO₄ + H₂O) but is insoluble in water, it is a base but not an alkali. A common trap is assuming every metal oxide dissolves in water to form an alkali.",
    difficulty: "warmup",
    hints: [
      "What extra property must a base have in order to be called an alkali?",
      "Does copper(II) oxide dissolve when stirred into pure water?",
    ],
    strategy: "Apply the soluble-subset definition separating bases from alkalis",
    guideRef: "Acids and Alkalis: Ion Definitions",
  },
  {
    id: "chem-acids-bases-bm1-13",
    question:
      "An environmental technician needs to record the exact pH of a river water sample to two decimal places (for example, pH 6.38). Which method should be used?",
    options: [
      "Adding drops of universal indicator and matching to a colour chart",
      "Dipping the probe of a calibrated electronic pH meter into the sample",
      "Testing separate portions with red litmus paper and blue litmus paper",
      "Adding phenolphthalein and methyl orange indicators to the same beaker",
    ],
    answerIndex: 1,
    explanation:
      "An electronic pH meter gives a precise numerical reading (such as 6.38), whereas universal indicator can only estimate whole-number pH ranges by eye and litmus merely distinguishes acid from alkali. A common trap is choosing universal indicator because it gives a spectrum of colours, forgetting that visual colour matching cannot provide two-decimal-place precision.",
    difficulty: "core",
    hints: [
      "Can any paper or liquid indicator measure pH to two decimal places by eye?",
      "Which laboratory instrument gives a direct numerical pH readout?",
    ],
    strategy: "Match the required precision to the right measurement tool",
    guideRef: "The pH Scale and Indicators",
  },
  {
    id: "chem-acids-bases-bm1-14",
    question:
      "Aqueous ammonia has a pH of approximately 10, while pure distilled water has a pH of 7. What colours does universal indicator show in aqueous ammonia and pure water respectively?",
    options: [
      "Purple in aqueous ammonia and yellow in pure water",
      "Green in aqueous ammonia and blue in pure water",
      "Blue in aqueous ammonia and green in pure water",
      "Yellow in aqueous ammonia and green in pure water",
    ],
    answerIndex: 2,
    explanation:
      "On the universal indicator scale, pH 7 (neutral pure water) is green, and pH 8–10 (weakly/moderately alkaline aqueous ammonia) is blue-green to blue. A common trap is choosing purple for aqueous ammonia — purple/violet corresponds to strong alkalis at pH 11–14 such as aqueous NaOH — or mixing up the green neutral colour.",
    difficulty: "core",
    hints: [
      "Start with the easiest anchor: what colour is universal indicator at pH 7?",
      "Distinguish pH 8–10 (blue-green/blue) from pH 11–14 (purple/violet).",
    ],
    strategy: "Map pH ranges onto the universal indicator colour spectrum",
    guideRef: "The pH Scale and Indicators",
  },
  {
    id: "chem-acids-bases-bm1-15",
    question:
      "During a titration, dilute hydrochloric acid is run slowly from a burette into a conical flask containing aqueous ammonia and a few drops of methyl orange. What colour is seen initially in the flask, and what colour marks the endpoint?",
    options: [
      "Yellow initially, turning orange at the endpoint",
      "Red initially, turning yellow at the endpoint",
      "Colourless initially, turning pink at the endpoint",
      "Orange initially, turning blue at the endpoint",
    ],
    answerIndex: 0,
    explanation:
      "Methyl orange is yellow in alkalis (pH > 4.4), orange at its endpoint (~pH 4), and red in stronger acids (pH < 3.1). Because aqueous ammonia (an alkali) is in the conical flask at the start, the solution begins yellow and turns orange at the endpoint as acid is added. A common trap is reversing the colour change (red to yellow), which only occurs when alkali is added to acid.",
    difficulty: "core",
    hints: [
      "Identify which solution starts in the conical flask — acid or alkali?",
      "Recall methyl orange's colour in alkali (above pH 4.4) and at its endpoint (~pH 4).",
    ],
    strategy: "Check which reagent starts in the flask before predicting indicator direction",
    guideRef: "The pH Scale and Indicators",
  },
  {
    id: "chem-acids-bases-bm1-16",
    question:
      "Calcium hydroxide is a laboratory alkali that dissolves sparingly in water to form limewater. Which equation correctly shows the ions produced when solid calcium hydroxide dissolves in water?",
    options: [
      "Ca(OH)₂(s) → Ca⁺(aq) + 2OH⁻(aq)",
      "Ca(OH)₂(s) → Ca²⁺(aq) + OH₂²⁻(aq)",
      "Ca(OH)₂(s) → Ca²⁺(aq) + 2H⁺(aq) + 2O²⁻(aq)",
      "Ca(OH)₂(s) → Ca²⁺(aq) + 2OH⁻(aq)",
    ],
    answerIndex: 3,
    explanation:
      "Calcium is in Group 2 and forms Ca²⁺ ions, while each hydroxide ion is OH⁻; dissolving Ca(OH)₂ releases one Ca²⁺(aq) ion and two OH⁻(aq) ions so total charge balances (2+ and 2 × 1− = 0). Common traps are writing Ca⁺ (leaving an unbalanced net charge), keeping the two hydroxides glued as OH₂²⁻, or splitting OH⁻ into H⁺ and O²⁻.",
    difficulty: "core",
    hints: [
      "What charge does a Group 2 calcium ion carry?",
      "An alkali produces intact hydroxide ions, OH⁻(aq), in water — check both atom and charge balance.",
    ],
    strategy: "Check both atom counts and electrical charge balance in ionic dissociation",
    guideRef: "Acids and Alkalis: Ion Definitions",
  },
  {
    id: "chem-acids-bases-bm1-17",
    question:
      "A laboratory shelf holds a bottle of 10 mol/dm³ ethanoic acid (CH₃COOH) and a bottle of 0.01 mol/dm³ hydrochloric acid (HCl). Which description accurately classifies these two solutions?",
    options: [
      "The ethanoic acid is a concentrated strong acid; the HCl is a dilute weak acid",
      "The ethanoic acid is a concentrated weak acid; the HCl is a dilute strong acid",
      "The ethanoic acid is a dilute weak acid; the HCl is a concentrated strong acid",
      "The ethanoic acid is a concentrated weak acid; the HCl is a dilute weak acid",
    ],
    answerIndex: 1,
    explanation:
      "Strength depends strictly on the degree of dissociation in water, whereas concentration depends on moles of acid per dm³. Ethanoic acid only partially dissociates, so 10 mol/dm³ CH₃COOH is a concentrated weak acid; HCl dissociates completely, so 0.01 mol/dm³ HCl is a dilute strong acid. A classic exam trap is assuming that a high concentration makes ethanoic acid strong or that diluting HCl makes it weak.",
    difficulty: "core",
    hints: [
      "Separate the two labels: 'concentrated/dilute' comes from mol/dm³, while 'strong/weak' comes from the identity of the acid.",
      "Does diluting HCl change its degree of dissociation?",
    ],
    strategy: "Classify concentration (mol/dm³) and strength (dissociation) independently",
    guideRef: "Strong vs Weak Acids — and Concentration vs Strength",
  },
  {
    id: "chem-acids-bases-bm1-18",
    question:
      "A student measures 10 cm³ of dilute hydrochloric acid of pH 2 into a beaker and adds 90 cm³ of distilled water to make 100 cm³ of solution. What is the pH of the diluted hydrochloric acid?",
    options: ["pH 1", "pH 4", "pH 3", "pH 7"],
    answerIndex: 2,
    explanation:
      "Increasing the volume from 10 cm³ to 100 cm³ dilutes the acid by a factor of 10, so the H⁺(aq) concentration decreases tenfold. Because each pH unit corresponds to a tenfold change in [H⁺], decreasing [H⁺] by a factor of 10 raises the pH by exactly 1 unit, from pH 2 to pH 3. Common traps are lowering the pH to 1 (reversing the acidity direction), doubling the pH to 4, or thinking water brings it straight to neutral pH 7.",
    difficulty: "challenge",
    hints: [
      "What is the total final volume, and by what factor has the acid been diluted?",
      "Each tenfold drop in H⁺ concentration changes the pH by 1 unit — does making an acid more dilute raise or lower its pH?",
    ],
    strategy: "Apply the logarithmic pH rule: 10× dilution of a strong acid → +1 pH unit",
    guideRef: "The pH Scale and Indicators",
  },
  {
    id: "chem-acids-bases-bm1-19",
    question:
      "A colourless aqueous solution remains colourless when phenolphthalein is added, and turns yellow when methyl orange is added. Which pH value is consistent with BOTH observations?",
    options: ["pH 1", "pH 3", "pH 11", "pH 7"],
    answerIndex: 3,
    explanation:
      "Phenolphthalein is colourless in acidic and neutral solutions (below ~pH 8.3), which rules out pH 11 (where it would turn pink). Methyl orange is yellow above pH 4.4 and red below pH 3.1, which rules out pH 1 and pH 3. Only pH 7 lies in the overlapping window (pH 4.4 to ~8.3). A common trap is assuming yellow methyl orange automatically means an alkali, forgetting it is also yellow at neutral pH 7.",
    difficulty: "challenge",
    hints: [
      "What pH range keeps phenolphthalein colourless? Eliminate any value that would turn it pink.",
      "What pH range turns methyl orange yellow (above pH 4.4)? Find the overlap with the first clue.",
    ],
    strategy: "Intersect the pH ranges of two indicators to narrow down the pH",
    guideRef: "The pH Scale and Indicators",
  },
  {
    id: "chem-acids-bases-bm1-20",
    question:
      "Excluding water molecules, which species is present in the GREATEST concentration in a 0.1 mol/dm³ aqueous solution of ethanoic acid, CH₃COOH(aq)?",
    options: [
      "Undissociated CH₃COOH molecules",
      "Hydrogen ions, H⁺(aq)",
      "Ethanoate ions, CH₃COO⁻(aq)",
      "Hydroxide ions, OH⁻(aq)",
    ],
    answerIndex: 0,
    explanation:
      "Ethanoic acid is a weak acid that is only partially dissociated in water: CH₃COOH(aq) ⇌ CH₃COO⁻(aq) + H⁺(aq). The equilibrium lies far to the left, so the vast majority of the acid remains as intact, undissociated CH₃COOH molecules, with only a small fraction converted to H⁺ and CH₃COO⁻ ions. A common trap is picking H⁺(aq) because it is an acid, overlooking how little a weak acid dissociates.",
    difficulty: "challenge",
    hints: [
      "Is ethanoic acid a strong acid or a weak acid?",
      "In the equilibrium CH₃COOH ⇌ CH₃COO⁻ + H⁺, does the position of equilibrium favour molecules on the left or ions on the right?",
    ],
    strategy: "Link weak-acid equilibrium position to the dominant species in solution",
    guideRef: "Strong vs Weak Acids — and Concentration vs Strength",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-acids-bases-bm2-11",
    question:
      "Which product or products form when aqueous ammonia neutralises dilute nitric acid?",
    options: [
      "Ammonium nitrate and water",
      "Ammonium nitrate and hydrogen gas",
      "Ammonium nitrate only",
      "Ammonium nitrite and water",
    ],
    answerIndex: 2,
    explanation:
      "Ammonia is a base that neutralises nitric acid to form ammonium nitrate and no other product: NH₃(aq) + HNO₃(aq) → NH₄NO₃(aq), because NH₃ accepts the H⁺ ion directly to become NH₄⁺. A very frequent exam trap is adding '+ water' out of habit from metal oxide/hydroxide neutralisations, or confusing nitrate (NO₃⁻) with nitrite (NO₂⁻).",
    difficulty: "warmup",
    hints: [
      "Write the formulae of NH₃ and HNO₃ and add all the atoms together.",
      "Notice whether any oxygen or hydrogen atoms are left over to make water once NH₄NO₃ forms.",
    ],
    strategy: "Recall acid + ammonia → ammonium salt only (no water product)",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm2-12",
    question:
      "Which laboratory test and positive observation confirms that a gas escaping from a test tube is ammonia (NH₃)?",
    options: [
      "Damp red litmus paper turns blue",
      "Damp blue litmus paper turns red then bleaches white",
      "A lit wooden splint burns with a squeaky pop",
      "Clear limewater turns cloudy and milky",
    ],
    answerIndex: 0,
    explanation:
      "Ammonia is an alkaline gas with a pungent smell, so it turns damp red litmus paper blue. A common trap is confusing ammonia with chlorine (which turns damp blue litmus red and then bleaches it), hydrogen (squeaky pop with a lit splint), or carbon dioxide (turns limewater milky).",
    difficulty: "warmup",
    hints: [
      "Ammonia dissolves in water to form an alkaline solution — which colour of litmus paper tests for an alkali?",
      "Match each gas test carefully to H₂, CO₂, Cl₂, and NH₃.",
    ],
    strategy: "Match gas identity to its standard IGCSE litmus or splint test",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm2-13",
    question:
      "Dilute phosphoric acid (H₃PO₄) is neutralised by aqueous potassium hydroxide (KOH). What is the name of the salt formed?",
    options: [
      "Potassium phosphide",
      "Potassium phosphite",
      "Potassium sulfate",
      "Potassium phosphate",
    ],
    answerIndex: 3,
    explanation:
      "A salt's name combines the metal (or ammonium) cation from the base with the acid anion. Phosphoric acid (H₃PO₄) forms phosphate salts, so reacting it with potassium hydroxide produces potassium phosphate. A common trap is mixing up '-ate' (phosphate, PO₄³⁻) with '-ide' (phosphide, P³⁻) or '-ite' (phosphite).",
    difficulty: "warmup",
    hints: [
      "Salt name = metal name from the base + anion name from the acid.",
      "What salt family does phosphoric acid (H₃PO₄) produce?",
    ],
    strategy: "Apply the salt-naming rule: metal cation + acid anion",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm2-14",
    question:
      "Ammonium sulfate is an important nitrogen fertiliser made by neutralising dilute sulfuric acid with aqueous ammonia. Which balanced symbol equation represents this reaction?",
    options: [
      "NH₃(aq) + H₂SO₄(aq) → NH₄SO₄(aq) + H₂O(l)",
      "2NH₃(aq) + H₂SO₄(aq) → (NH₄)₂SO₄(aq)",
      "2NH₃(aq) + H₂SO₄(aq) → (NH₄)₂SO₄(aq) + H₂O(l)",
      "2NH₃(aq) + H₂SO₄(aq) → (NH₄)₂SO₄(aq) + H₂(g)",
    ],
    answerIndex: 1,
    explanation:
      "Each ammonium ion is NH₄⁺ and the sulfate ion is SO₄²⁻, so the formula of ammonium sulfate is (NH₄)₂SO₄, requiring two NH₃ molecules per H₂SO₄: 2NH₃(aq) + H₂SO₄(aq) → (NH₄)₂SO₄(aq). Count the hydrogens on both sides: (2 × 3) + 2 = 8 H atoms, which exactly matches (NH₄)₂SO₄. A common trap is adding H₂O or H₂ as a side product, which leaves the equation unbalanced.",
    difficulty: "core",
    hints: [
      "Check the charges: NH₄⁺ is 1+ and SO₄²⁻ is 2−, so how many NH₄⁺ ions are needed per sulfate ion?",
      "Count the total H and O atoms on the left and right — are any atoms left over for water or hydrogen gas?",
    ],
    strategy: "Balance ion charges first, then verify total atom counts on both sides",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm2-15",
    question:
      "A student has two unlabelled powders: zinc metal and magnesium carbonate. Both fizz rapidly when dropped into dilute hydrochloric acid. Which pair of gas tests correctly identifies each powder?",
    options: [
      "Zinc turns limewater milky; magnesium carbonate gives a squeaky pop with a lit splint",
      "Zinc relights a glowing splint; magnesium carbonate turns damp red litmus blue",
      "Zinc gives a squeaky pop with a lit splint; magnesium carbonate turns limewater milky",
      "Zinc turns damp blue litmus red then white; magnesium carbonate relights a glowing splint",
    ],
    answerIndex: 2,
    explanation:
      "Acid + reactive metal (zinc) produces hydrogen gas, which gives a squeaky pop with a lit splint. Acid + carbonate (magnesium carbonate) produces carbon dioxide gas, which turns limewater milky. A common trap is swapping the two gas tests because both reactions look identical at first (vigorous effervescence).",
    difficulty: "core",
    hints: [
      "What gas is produced by acid + reactive metal vs acid + metal carbonate?",
      "Match hydrogen and carbon dioxide to their respective positive tests.",
    ],
    strategy: "Distinguish effervescing reactions by identifying the gas produced",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm2-16",
    question:
      "Dilute nitric acid reacts with an unknown white solid X to produce aqueous magnesium nitrate, water, and bubbles of a gas that turns limewater milky. What is solid X?",
    options: [
      "Magnesium metal (Mg)",
      "Magnesium oxide (MgO)",
      "Magnesium hydroxide (Mg(OH)₂)",
      "Magnesium carbonate (MgCO₃)",
    ],
    answerIndex: 3,
    explanation:
      "The gas turning limewater milky is carbon dioxide, and the salt magnesium nitrate shows that X contains magnesium. Only a metal carbonate reacts with an acid to form salt + water + CO₂, so X is magnesium carbonate (MgCO₃ + 2HNO₃ → Mg(NO₃)₂ + H₂O + CO₂). Common traps are choosing magnesium metal (which gives H₂, not CO₂ + water) or magnesium oxide/hydroxide (which produce no gas at all).",
    difficulty: "core",
    hints: [
      "Which gas turns limewater milky, and which type of solid reacts with acid to produce it?",
      "Use the salt name (magnesium nitrate) to identify the metal cation in solid X.",
    ],
    strategy: "Work backwards from products and gas tests to identify the reactant class",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm2-17",
    question:
      "Why must red litmus paper be dampened with distilled water before holding it at the mouth of a test tube to test for ammonia gas?",
    options: [
      "Ammonia gas must dissolve in water to form OH⁻ ions that change the indicator colour",
      "Dry red litmus paper catches fire rapidly on contact with warm ammonia gas",
      "Distilled water turns red litmus blue first so ammonia can bleach it white",
      "Damp paper seals the mouth of the tube so the ammonia cannot escape into air",
    ],
    answerIndex: 0,
    explanation:
      "Indicators respond to H⁺(aq) or OH⁻(aq) ions in aqueous solution. Dry ammonia gas does not contain free hydroxide ions, so dampening the paper lets NH₃ dissolve in water to produce OH⁻(aq) ions, turning the red litmus blue. A common trap is thinking the water merely makes the gas stick physically or reacts with the dye itself.",
    difficulty: "core",
    hints: [
      "Which specific ion causes red litmus to turn blue?",
      "Can gaseous NH₃ molecules produce OH⁻(aq) ions without water present?",
    ],
    strategy: "Connect practical gas-test technique to the ion definition of alkalis",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm2-18",
    question:
      "Iron(III) oxide (Fe₂O₃) is a basic oxide that reacts with warm dilute hydrochloric acid to form iron(III) chloride and water. Which balanced symbol equation represents this reaction?",
    options: [
      "Fe₂O₃(s) + 3HCl(aq) → 2FeCl₃(aq) + 3H₂O(l)",
      "Fe₂O₃(s) + 6HCl(aq) → 2FeCl₃(aq) + 3H₂O(l)",
      "Fe₂O₃(s) + 6HCl(aq) → 2FeCl₂(aq) + 3H₂O(l)",
      "Fe₂O₃(s) + 6HCl(aq) → 2FeCl₃(aq) + 3H₂(g)",
    ],
    answerIndex: 1,
    explanation:
      "Iron(III) contains Fe³⁺ ions, so iron(III) chloride has the formula FeCl₃. Two Fe atoms in Fe₂O₃ require 2FeCl₃ (6 Cl atoms), which needs 6HCl; the 6 H atoms and 3 O atoms then form 3H₂O. Common traps are balancing with only 3HCl (forgetting 2FeCl₃ has 6 Cl atoms), writing FeCl₂ (iron(II) instead of iron(III)), or writing H₂ gas instead of water.",
    difficulty: "core",
    hints: [
      "Iron(III) means the Fe³⁺ ion, so what is the formula of iron(III) chloride?",
      "Balance Fe first (2FeCl₃), then count how many Cl atoms are needed to find the coefficient of HCl.",
    ],
    strategy: "Write correct ionic formulae first, then balance atoms step by step",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm2-19",
    question:
      "Aqueous potassium hydroxide is neutralised by dilute sulfuric acid: 2KOH(aq) + H₂SO₄(aq) → K₂SO₄(aq) + 2H₂O(l). Which ions are the spectator ions omitted from the net ionic equation?",
    options: [
      "H⁺(aq) and OH⁻(aq)",
      "K⁺(aq) and OH⁻(aq)",
      "H⁺(aq) and SO₄²⁻(aq)",
      "K⁺(aq) and SO₄²⁻(aq)",
    ],
    answerIndex: 3,
    explanation:
      "Writing all aqueous strong electrolytes as separate ions gives 2K⁺(aq) + 2OH⁻(aq) + 2H⁺(aq) + SO₄²⁻(aq) → 2K⁺(aq) + SO₄²⁻(aq) + 2H₂O(l). Both K⁺(aq) and SO₄²⁻(aq) appear unchanged on both sides, so they are the spectator ions cancelled to leave H⁺(aq) + OH⁻(aq) → H₂O(l). A common trap is naming H⁺ and OH⁻, which are the reacting ions rather than the spectators.",
    difficulty: "challenge",
    hints: [
      "Split every aqueous reactant and aqueous salt into its separate ions.",
      "Spectator ions remain completely unchanged in solution on both sides of the arrow.",
    ],
    strategy: "Split aqueous ionic substances and identify unchanged ions on both sides",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm2-20",
    question:
      "50.0 cm³ of 0.400 mol/dm³ dilute hydrochloric acid is completely neutralised by solid magnesium oxide: MgO(s) + 2HCl(aq) → MgCl₂(aq) + H₂O(l). What mass of magnesium oxide (Mᵣ = 40) reacts?",
    options: ["0.200 g", "0.800 g", "0.400 g", "1.60 g"],
    answerIndex: 2,
    explanation:
      "Moles of HCl = 0.400 × (50.0 / 1000) = 0.0200 mol. From the 1 : 2 equation ratio, 2 mol HCl react with 1 mol MgO, so moles of MgO = 0.0200 / 2 = 0.0100 mol. Multiplying by Mᵣ gives mass = 0.0100 × 40 = 0.400 g. Common traps are forgetting to divide by 2 for the 1 : 2 ratio (0.800 g), multiplying by 2 instead of dividing (1.60 g), or halving twice (0.200 g).",
    difficulty: "challenge",
    hints: [
      "First calculate moles of HCl using n = concentration × volume in dm³.",
      "Read the mole ratio MgO : HCl from the balanced equation (1 : 2) to find moles of MgO.",
      "Multiply moles of MgO by Mᵣ = 40.",
    ],
    strategy: "Solution moles (c × V) → 1 : 2 equation ratio → solid mass (n × Mᵣ)",
    guideRef: "Reactions of Acids",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-acids-bases-bm3-11",
    question:
      "Which pair consists ONLY of neutral oxides (oxides that react with neither acids nor alkalis)?",
    options: [
      "CO₂ and NO₂",
      "CO and NO",
      "SO₂ and SO₃",
      "ZnO and Al₂O₃",
    ],
    answerIndex: 1,
    explanation:
      "CO, NO, and H₂O are the standard examples of neutral oxides — they react with neither acids nor alkalis. A very common exam trap is assuming all non-metal oxides are acidic (confusing CO and NO with the acidic oxides CO₂ and NO₂), or confusing neutral oxides with amphoteric oxides (ZnO and Al₂O₃), which react with BOTH acids and alkalis.",
    difficulty: "warmup",
    hints: [
      "Neutral means reacting with NEITHER acids nor alkalis — don't confuse this with amphoteric (reacting with BOTH).",
      "Compare CO and NO against CO₂ and NO₂.",
    ],
    strategy: "Distinguish neutral oxides (CO, H₂O, NO) from acidic and amphoteric oxides",
    guideRef: "Classification of Oxides",
  },
  {
    id: "chem-acids-bases-bm3-12",
    question:
      "Most metal chlorides are soluble in water. Which pair lists the two standard IGCSE chloride exceptions that are INSOLUBLE?",
    options: [
      "Sodium chloride and potassium chloride",
      "Magnesium chloride and calcium chloride",
      "Copper(II) chloride and zinc chloride",
      "Silver chloride and lead(II) chloride",
    ],
    answerIndex: 3,
    explanation:
      "Under the IGCSE solubility rules, all chlorides are soluble EXCEPT silver chloride (AgCl) and lead(II) chloride (PbCl₂). Sodium, potassium, magnesium, calcium, copper(II), and zinc chlorides are all soluble in water. A common trap is confusing chloride exceptions with sulfate exceptions (BaSO₄, PbSO₄, CaSO₄) or assuming transition-metal chlorides like CuCl₂ are insoluble.",
    difficulty: "warmup",
    hints: [
      "Recall the solubility rule for chlorides: 'all soluble except two'.",
      "Think of the classic white precipitate formed when testing for chloride ions with silver nitrate.",
    ],
    strategy: "Apply the IGCSE chloride solubility exception rule (AgCl, PbCl₂)",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm3-13",
    question:
      "Most metal carbonates are insoluble in water. Using the IGCSE solubility rules, which carbonate is SOLUBLE in water?",
    options: [
      "Potassium carbonate",
      "Calcium carbonate",
      "Copper(II) carbonate",
      "Magnesium carbonate",
    ],
    answerIndex: 0,
    explanation:
      "All carbonates are insoluble EXCEPT sodium carbonate (Na₂CO₃), potassium carbonate (K₂CO₃), and ammonium carbonate ((NH₄)₂CO₃), following the rule that all sodium, potassium, and ammonium salts are soluble. A common trap is guessing calcium carbonate or magnesium carbonate because calcium and magnesium are reactive metals, overlooking that marble/limestone (CaCO₃) is famously insoluble.",
    difficulty: "warmup",
    hints: [
      "Which three cations make ALL of their salts soluble in water?",
      "Think of marble or chalk (calcium carbonate) — does it dissolve in pure water?",
    ],
    strategy: "Apply the Group 1 / ammonium override rule to carbonate solubility",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm3-14",
    question:
      "When preparing pure sodium chloride crystals by titration, a student finds the exact acid volume using phenolphthalein, and then repeats the mixing with the exact same volumes WITHOUT any indicator. Why is the indicator omitted in the second run?",
    options: [
      "Because indicators slow down the neutralisation reaction between NaOH and HCl",
      "Because indicators react with sodium chloride to form an insoluble white precipitate",
      "Because leaving the indicator in would contaminate the pure sodium chloride crystals",
      "Because the indicator evaporates at room temperature and alters the burette volume",
    ],
    answerIndex: 2,
    explanation:
      "The first titration establishes the exact volumes of acid and alkali that neutralise each other completely; repeating with those exact volumes and NO indicator prevents the coloured indicator dye from contaminating the pure salt crystals when the solution is evaporated. A common trap is thinking the indicator chemically interferes with the reaction rate or forms a precipitate.",
    difficulty: "core",
    hints: [
      "An indicator is a dissolved organic dye — what would happen to it if you evaporated the solution from the first titration?",
      "The goal is to obtain a PURE sample of white sodium chloride crystals.",
    ],
    strategy: "Explain the purpose of each procedural step in titration salt preparation",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm3-15",
    question:
      "Aluminium oxide is amphoteric and dissolves in hot aqueous sodium hydroxide to form sodium aluminate (NaAlO₂) and water. Which balanced symbol equation represents this reaction?",
    options: [
      "Al₂O₃(s) + NaOH(aq) → NaAlO₂(aq) + H₂O(l)",
      "Al₂O₃(s) + 2NaOH(aq) → 2NaAlO₂(aq) + H₂O(l)",
      "Al₂O₃(s) + 2NaOH(aq) → 2NaAlO₂(aq) + H₂(g)",
      "Al₂O₃(s) + 6NaOH(aq) → 2Na₃AlO₃(aq) + 6H₂O(l)",
    ],
    answerIndex: 1,
    explanation:
      "Al₂O₃ contains 2 Al atoms, so it produces 2NaAlO₂, which requires 2NaOH. Checking all atoms in Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O: 2 Al, 2 Na, 2 H, and 3 + 2 = 5 O on the left match 2 Na, 2 Al, (2 × 2) + 1 = 5 O, and 2 H on the right. Common traps are forgetting the factor of 2 before NaOH and NaAlO₂, or writing H₂ gas instead of H₂O (oxide + alkali forms salt + water, not hydrogen).",
    difficulty: "core",
    hints: [
      "Balance the 2 aluminium atoms in Al₂O₃ first — how many NaAlO₂ units form?",
      "Match the Na atoms on the left, then verify that O and H balance with H₂O (not H₂).",
    ],
    strategy: "Balance amphoteric oxide + alkali equations starting with the metal atoms",
    guideRef: "Classification of Oxides",
  },
  {
    id: "chem-acids-bases-bm3-16",
    question:
      "Why can pure potassium sulfate NOT be prepared by adding excess solid potassium hydroxide to dilute sulfuric acid and filtering off the leftover base?",
    options: [
      "Potassium hydroxide is soluble in water, so excess base dissolves and cannot be filtered off",
      "Potassium hydroxide is too unreactive to neutralise dilute sulfuric acid without strong heat",
      "Potassium sulfate is insoluble in water, so it would remain trapped on the filter paper",
      "Sulfuric acid decomposes potassium hydroxide into potassium metal and oxygen gas",
    ],
    answerIndex: 0,
    explanation:
      "The excess-solid filtration method only works when the solid base is INSOLUBLE, allowing unreacted excess to be separated by filtration. Because potassium hydroxide is soluble in water (an alkali), any excess KOH dissolves right into the potassium sulfate solution and cannot be filtered out, contaminating the product — titration must be used instead. A common trap is thinking potassium sulfate is insoluble.",
    difficulty: "core",
    hints: [
      "Is potassium hydroxide soluble or insoluble in water?",
      "If excess solid dissolves in the solution, can filter paper separate it from the dissolved salt?",
    ],
    strategy: "Match salt preparation method to the solubility of the base",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm3-17",
    question:
      "A student needs to prepare a pure, dry sample of insoluble lead(II) sulfate (PbSO₄) by precipitation. Which pair of aqueous solutions should she mix together?",
    options: [
      "Lead(II) chloride solution and barium sulfate solution",
      "Lead(II) carbonate solution and dilute sulfuric acid",
      "Lead(II) oxide solution and potassium sulfate solution",
      "Lead(II) nitrate solution and sodium sulfate solution",
    ],
    answerIndex: 3,
    explanation:
      "Precipitation requires mixing two SOLUBLE reagents that supply Pb²⁺(aq) and SO₄²⁻(aq) separately. All nitrates are soluble, so lead(II) nitrate provides Pb²⁺(aq), and all sodium salts are soluble, so sodium sulfate provides SO₄²⁻(aq): Pb(NO₃)₂(aq) + Na₂SO₄(aq) → PbSO₄(s) + 2NaNO₃(aq). A classic exam trap is choosing lead(II) chloride, lead(II) carbonate, lead(II) oxide, or barium sulfate — all of which are INSOLUBLE and cannot form aqueous solutions.",
    difficulty: "core",
    hints: [
      "Both starting reagents in a precipitation must be SOLUBLE in water.",
      "Which lead(II) salt is guaranteed to be soluble by the 'all ... are soluble' rule?",
    ],
    strategy: "For precipitation, choose a soluble nitrate + a soluble sodium/potassium salt",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm3-18",
    question:
      "Phosphorus(V) oxide (P₄O₁₀) and sulfur trioxide (SO₃) are both non-metal oxides. When each is dissolved separately in water containing universal indicator, what colour does the indicator turn?",
    options: [
      "Purple or blue, because all oxides react with water to produce hydroxide ions",
      "Green, because non-metal oxides are neutral and leave the pH of water at 7",
      "Red or orange, because acidic oxides dissolve in water to form acidic solutions",
      "Blue then colourless, because all non-metal oxides bleach universal indicator",
    ],
    answerIndex: 2,
    explanation:
      "P₄O₁₀ and SO₃ are acidic non-metal oxides; they dissolve in water to form acids (phosphoric acid and sulfuric acid respectively), producing H⁺(aq) ions that turn universal indicator red or orange. Common traps are confusing acidic non-metal oxides with neutral oxides (CO, NO, H₂O) or assuming every oxide is alkaline.",
    difficulty: "core",
    hints: [
      "Classify P₄O₁₀ and SO₃: are they acidic, basic, amphoteric, or neutral oxides?",
      "What colour does universal indicator show in a solution formed by an acidic oxide?",
    ],
    strategy: "Link non-metal oxide class → acidic solution in water → indicator colour",
    guideRef: "Classification of Oxides",
  },
  {
    id: "chem-acids-bases-bm3-19",
    question:
      "Aqueous barium chloride reacts with dilute sulfuric acid to produce a white precipitate of barium sulfate: BaCl₂(aq) + H₂SO₄(aq) → BaSO₄(s) + 2HCl(aq). What is the net ionic equation for this reaction?",
    options: [
      "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)",
      "2H⁺(aq) + 2Cl⁻(aq) → 2HCl(aq)",
      "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(aq)",
      "Ba²⁺(aq) + 2Cl⁻(aq) → BaCl₂(s)",
    ],
    answerIndex: 0,
    explanation:
      "Splitting all aqueous species gives Ba²⁺(aq) + 2Cl⁻(aq) + 2H⁺(aq) + SO₄²⁻(aq) → BaSO₄(s) + 2H⁺(aq) + 2Cl⁻(aq). Cancelling the spectator ions H⁺(aq) and Cl⁻(aq) leaves Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). Common traps are forgetting the (s) state symbol on the insoluble precipitate (writing BaSO₄(aq)) or writing the equation for the spectator ions H⁺ and Cl⁻ instead.",
    difficulty: "challenge",
    hints: [
      "Identify which product is the solid precipitate — it stays together with state symbol (s).",
      "Cancel the ions that stay aqueous on both sides (H⁺ and Cl⁻).",
    ],
    strategy: "For precipitation, pair only the two aqueous ions that form the (s) precipitate",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm3-20",
    question:
      "A student is given two unlabelled white powders: magnesium oxide (MgO) and zinc oxide (ZnO). Both dissolve when warmed with dilute hydrochloric acid. Which reagent distinguishes the two oxides?",
    options: [
      "Dilute nitric acid: zinc oxide dissolves completely, whereas magnesium oxide does not react",
      "Aqueous sodium hydroxide: zinc oxide dissolves to form a solution, whereas magnesium oxide does not react",
      "Dilute sulfuric acid: magnesium oxide releases hydrogen bubbles, whereas zinc oxide forms only water",
      "Clear limewater: magnesium oxide turns the limewater milky, whereas zinc oxide produces no change",
    ],
    answerIndex: 1,
    explanation:
      "Magnesium oxide is a basic oxide (reacts only with acids), whereas zinc oxide is an amphoteric oxide (reacts with both acids AND alkalis: ZnO + 2NaOH → Na₂ZnO₂ + H₂O). Adding aqueous sodium hydroxide therefore dissolves ZnO while leaving MgO unreacted. A common trap is choosing another acid (both oxides react with all common acids) or expecting metal oxides to fizz with hydrogen or carbon dioxide.",
    difficulty: "challenge",
    hints: [
      "Classify MgO and ZnO by oxide type — how do their chemical behaviours differ?",
      "Since both react with acids, what type of reagent will react with ONLY ONE of them?",
    ],
    strategy: "Use an alkali (NaOH) to distinguish an amphoteric oxide from a basic oxide",
    guideRef: "Classification of Oxides",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-acids-bases-bm4-11",
    question:
      "A drop of a colourless liquid is placed onto dry blue anhydrous cobalt(II) chloride paper, and the paper immediately turns pink. What does this observation prove?",
    options: [
      "The colourless liquid must be 100% pure water",
      "The colourless liquid is a strong aqueous acid",
      "Water is present in the colourless liquid",
      "The colourless liquid contains dissolved copper",
    ],
    answerIndex: 2,
    explanation:
      "Anhydrous cobalt(II) chloride turning from blue to pink is a chemical test for the PRESENCE of water (alongside white anhydrous copper(II) sulfate turning blue). A classic IGCSE trap is claiming it proves the liquid is 100% pure water — any aqueous solution (such as salty water or dilute acid) also turns cobalt(II) chloride pink; purity must be confirmed by boiling point (100 °C) or freezing point (0 °C).",
    difficulty: "warmup",
    hints: [
      "Recall what anhydrous cobalt(II) chloride tests for (blue → pink).",
      "Would aqueous salt solution or dilute acid also turn it pink? Think carefully about 'contains water' vs 'pure water'.",
    ],
    strategy: "Distinguish a chemical test for the presence of water from a physical test for purity",
    guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
  },
  {
    id: "chem-acids-bases-bm4-12",
    question:
      "When preparing blue hydrated copper(II) sulfate crystals (CuSO₄·5H₂O) from aqueous copper(II) sulfate, why must the solution be evaporated only to the point of crystallisation rather than heated strongly to complete dryness?",
    options: [
      "Evaporating to dryness causes copper(II) sulfate to boil away as a blue gas into the room",
      "Strong heating drives off the water of crystallisation, leaving white anhydrous powder instead of blue crystals",
      "Dry copper(II) sulfate reacts with oxygen in air to turn back into black copper(II) oxide",
      "Stopping early keeps excess dilute sulfuric acid trapped inside the crystals to make them blue",
    ],
    answerIndex: 1,
    explanation:
      "Heating hydrated salt crystals strongly to dryness removes the chemically bound water of crystallisation (CuSO₄·5H₂O ⇌ CuSO₄ + 5H₂O), converting the blue hydrated crystals into powdery white anhydrous CuSO₄. A common trap is thinking the copper(II) sulfate itself evaporates or oxidises back to CuO.",
    difficulty: "core",
    hints: [
      "What happens to hydrated CuSO₄·5H₂O when heated strongly?",
      "What gives the crystals their blue colour and regular crystalline shape?",
    ],
    strategy: "Connect crystallisation technique to preserving water of crystallisation",
    guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
  },
  {
    id: "chem-acids-bases-bm4-13",
    question:
      "To determine the value of x in hydrated magnesium sulfate (MgSO₄·xH₂O), a student heats a crucible of crystals strongly, lets it cool, weighs it, and repeats heating and weighing until two consecutive masses are identical. Why is the solid heated to constant mass?",
    options: [
      "To ensure that the magnesium sulfate melts completely into a clear liquid",
      "To allow the solid to absorb enough moisture from the air to reach equilibrium",
      "To confirm that all the magnesium sulfate has decomposed into magnesium oxide",
      "To ensure that all the water of crystallisation has been completely driven off",
    ],
    answerIndex: 3,
    explanation:
      "Heating to constant mass confirms that no further mass loss is occurring, meaning all the water of crystallisation has been driven off to leave purely anhydrous MgSO₄. A common trap is assuming constant mass indicates melting or thermal decomposition of the anhydrous salt itself.",
    difficulty: "core",
    hints: [
      "Why does the mass decrease each time the hydrated salt is heated?",
      "What does it mean when heating again causes zero further drop in mass?",
    ],
    strategy: "Link 'heating to constant mass' to complete removal of water of crystallisation",
    guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
  },
  {
    id: "chem-acids-bases-bm4-14",
    question:
      "A few drops of water are added to white anhydrous copper(II) sulfate powder in a test tube. Which two changes are observed?",
    options: [
      "The solid turns blue and heat energy is released to the surroundings",
      "The solid turns blue and heat energy is absorbed from the surroundings",
      "The solid turns black and bubbles of hydrogen gas are released",
      "The solid stays white and the test tube becomes noticeably colder",
    ],
    answerIndex: 0,
    explanation:
      "Rehydrating white anhydrous copper(II) sulfate is the reverse of heating it: CuSO₄(s) + 5H₂O(l) → CuSO₄·5H₂O(s). The solid turns blue again and releases heat (an exothermic change), because energy had to be supplied continuously by heating to drive the water off in the endothermic forward direction. A common trap is thinking adding cold water makes the tube cooler (endothermic).",
    difficulty: "core",
    hints: [
      "What colour change occurs when water is added to white anhydrous CuSO₄?",
      "Heating was needed to remove the water (endothermic), so what happens to energy during the reverse reaction?",
    ],
    strategy: "Apply reversibility: endothermic dehydration implies exothermic rehydration",
    guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
  },
  {
    id: "chem-acids-bases-bm4-15",
    question:
      "Separate 50 cm³ portions of 0.50 mol/dm³ hydrochloric acid and 0.50 mol/dm³ ethanoic acid are each added to excess magnesium ribbon. How do the FINAL total volumes of hydrogen gas collected compare once both reactions stop?",
    options: [
      "Hydrochloric acid produces a much larger final volume because it is fully dissociated",
      "Ethanoic acid produces a larger final volume because each molecule contains four H atoms",
      "Both produce the same final volume of hydrogen, though hydrochloric acid finishes faster",
      "Both produce the same final volume of hydrogen at the exact same initial speed",
    ],
    answerIndex: 2,
    explanation:
      "Both solutions have identical volume (50 cm³) and concentration (0.50 mol/dm³) of a monoprotic acid, so both contain 0.025 mol of acidic hydrogen and produce the exact same final volume of H₂. As Mg consumes H⁺ in ethanoic acid, the equilibrium CH₃COOH ⇌ CH₃COO⁻ + H⁺ shifts right until all acid has reacted — it simply reacts more slowly at first because [H⁺] is lower. Common traps are thinking the weak acid makes less total H₂, or counting all four H atoms in CH₃COOH (only the −COOH hydrogen is acidic).",
    difficulty: "core",
    hints: [
      "Compare the total moles of acid in 50 cm³ of 0.50 mol/dm³ HCl and 50 cm³ of 0.50 mol/dm³ CH₃COOH.",
      "In a weak acid, as H⁺ ions react away, more undissociated molecules dissociate until none remain.",
    ],
    strategy: "Total moles of monoprotic acid sets total H₂ volume; initial [H⁺] sets initial rate",
    guideRef: "Strong vs Weak Acids — and Concentration vs Strength",
  },
  {
    id: "chem-acids-bases-bm4-16",
    question:
      "A student wants to prepare pure dry crystals of potassium nitrate (KNO₃) in the laboratory. Which starting reactants and preparation method should be used?",
    options: [
      "Adding excess insoluble potassium oxide to warm dilute nitric acid and filtering",
      "Titrating aqueous potassium hydroxide with dilute nitric acid, then repeating without indicator",
      "Precipitation by mixing aqueous potassium chloride with aqueous silver nitrate",
      "Adding excess potassium metal directly to dilute nitric acid and evaporating",
    ],
    answerIndex: 1,
    explanation:
      "Potassium nitrate is a soluble Group 1 salt and all potassium bases/carbonates are also soluble, so it must be made by titration (KOH(aq) + HNO₃(aq) → KNO₃(aq) + H₂O(l)), repeated without indicator before evaporating to crystallise. Common traps are assuming potassium oxide is insoluble (it reacts vigorously/dissolves in water), suggesting dangerous potassium metal + acid, or trying to precipitate a soluble salt.",
    difficulty: "core",
    hints: [
      "Is potassium nitrate soluble or insoluble? Are potassium bases soluble or insoluble?",
      "Which of the three salt-preparation methods applies when BOTH the salt and the base are soluble?",
    ],
    strategy: "Group 1 or ammonium soluble salt → always choose titration",
    guideRef: "Preparing Salts and Gas Tests",
  },
  {
    id: "chem-acids-bases-bm4-17",
    question:
      "A student heats 5.72 g of hydrated sodium carbonate crystals (Na₂CO₃·xH₂O) to constant mass and obtains 2.12 g of anhydrous sodium carbonate (Mᵣ of Na₂CO₃ = 106; Mᵣ of H₂O = 18). What is the value of x?",
    options: ["5", "7", "12", "10"],
    answerIndex: 3,
    explanation:
      "Mass of water driven off = 5.72 − 2.12 = 3.60 g. Moles of anhydrous Na₂CO₃ = 2.12 / 106 = 0.0200 mol, and moles of H₂O = 3.60 / 18 = 0.200 mol. Dividing gives the mole ratio x = 0.200 / 0.0200 = 10 (washing soda, Na₂CO₃·10H₂O). Common traps are forgetting to subtract 2.12 g before finding water moles, or guessing 5 or 7 from other familiar hydrated salts (CuSO₄·5H₂O, MgSO₄·7H₂O).",
    difficulty: "challenge",
    hints: [
      "Subtract the anhydrous mass from the hydrated mass to find the mass of water lost.",
      "Convert both masses to moles (÷ 106 for Na₂CO₃ and ÷ 18 for H₂O).",
      "Divide moles of H₂O by moles of Na₂CO₃ to find x.",
    ],
    strategy: "Mass loss → moles of H₂O and moles of anhydrous salt → ratio x",
    guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
  },
  {
    id: "chem-acids-bases-bm4-18",
    question:
      "25.0 cm³ of aqueous potassium hydroxide is exactly neutralised by 15.0 cm³ of 0.200 mol/dm³ dilute sulfuric acid: 2KOH(aq) + H₂SO₄(aq) → K₂SO₄(aq) + 2H₂O(l). What is the concentration of the potassium hydroxide solution?",
    options: [
      "0.060 mol/dm³",
      "0.120 mol/dm³",
      "0.240 mol/dm³",
      "0.333 mol/dm³",
    ],
    answerIndex: 2,
    explanation:
      "Moles of H₂SO₄ = 0.200 × (15.0 / 1000) = 0.00300 mol. From the 2 : 1 equation ratio, moles of KOH = 2 × 0.00300 = 0.00600 mol. Concentration of KOH = 0.00600 / (25.0 / 1000) = 0.240 mol/dm³. Common traps are forgetting the 2 : 1 ratio (giving 0.120 mol/dm³), dividing by 2 instead of multiplying (giving 0.060 mol/dm³), or swapping the two volumes and also leaving out the ratio (0.333 mol/dm³).",
    difficulty: "challenge",
    hints: [
      "Calculate moles of H₂SO₄ = concentration × volume in dm³.",
      "Use the equation 2KOH + H₂SO₄ to multiply by 2 and find moles of KOH.",
      "Divide moles of KOH by 0.0250 dm³.",
    ],
    strategy: "Titration: n(known) → mole ratio → c(unknown) = n / V(dm³)",
    guideRef: "Reactions of Acids",
  },
  {
    id: "chem-acids-bases-bm4-19",
    question:
      "Two aqueous acid solutions both have a concentration of 0.10 mol/dm³: solution P is hydrochloric acid and solution Q is ethanoic acid. Compared with solution Q, solution P has:",
    options: [
      "A lower pH and higher electrical conductivity",
      "A higher pH and higher electrical conductivity",
      "A lower pH and lower electrical conductivity",
      "The same pH and the same electrical conductivity",
    ],
    answerIndex: 0,
    explanation:
      "Hydrochloric acid (P) is a strong acid and dissociates completely into H⁺(aq) and Cl⁻(aq), giving a much higher concentration of mobile ions than weakly dissociated ethanoic acid (Q) at the same molar concentration. More H⁺ ions means a lower pH, and more mobile ions overall means higher electrical conductivity. A common trap is thinking 'lower pH' means 'less acidic' or forgetting that electrical conductivity depends on ion concentration, not acid molecule concentration.",
    difficulty: "challenge",
    hints: [
      "Which acid produces more H⁺(aq) ions and more total mobile ions at 0.10 mol/dm³?",
      "Remember that higher [H⁺] corresponds to a LOWER pH number, and more mobile ions means higher conductivity.",
    ],
    strategy: "Connect degree of dissociation to both [H⁺] (pH) and total mobile ions (conductivity)",
    guideRef: "Strong vs Weak Acids — and Concentration vs Strength",
  },
  {
    id: "chem-acids-bases-bm4-20",
    question:
      "Calculate the percentage by mass of water of crystallisation in blue crystals of CuSO₄·5H₂O (Mᵣ of CuSO₄ = 160; Mᵣ of H₂O = 18).",
    options: ["7.2%", "36.0%", "56.3%", "64.0%"],
    answerIndex: 1,
    explanation:
      "The mass of five water molecules is 5 × 18 = 90, and the total Mᵣ of CuSO₄·5H₂O is 160 + 90 = 250. Therefore the percentage of water by mass is (90 / 250) × 100% = 36.0%. Common traps are forgetting the factor of 5 (18 / 250 = 7.2%), dividing by the anhydrous Mᵣ instead of the hydrated Mᵣ (90 / 160 = 56.3%), or calculating the percentage of CuSO₄ instead of water (160 / 250 = 64.0%).",
    difficulty: "challenge",
    hints: [
      "Calculate the mass of 5H₂O first (5 × 18).",
      "Add that to 160 to get the TOTAL Mᵣ of the hydrated crystal before taking the percentage.",
    ],
    strategy: "% water = (mass of xH₂O ÷ total Mᵣ of hydrated salt) × 100%",
    guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-acids-bases-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied laboratory analysis, indicator selection, oxide classification, salt preparation troubleshooting, and equation balancing.",
    questions: [
      {
        id: "chem-acids-bases-bm5-01",
        question:
          "Which row lists ONLY the three common strong laboratory acids specified for IGCSE Chemistry?",
        options: [
          "HCl, NaOH, HNO₃",
          "H₂SO₄, CH₃COOH, NH₃",
          "HCl, H₂SO₄, HNO₃",
          "HNO₃, Ca(OH)₂, H₂CO₃",
        ],
        answerIndex: 2,
        explanation:
          "The three standard strong laboratory acids are hydrochloric acid (HCl), sulfuric acid (H₂SO₄), and nitric acid (HNO₃). Common traps include picking rows that sneak in alkalis (NaOH, Ca(OH)₂, NH₃) or weak acids (CH₃COOH, H₂CO₃).",
        difficulty: "warmup",
        hints: [
          "Eliminate any list containing hydroxides (OH⁻) or ammonia (NH₃), which are alkalis.",
          "Eliminate weak acids such as ethanoic acid (CH₃COOH) and carbonic acid (H₂CO₃).",
        ],
        strategy: "Identify the three standard mineral acids: HCl, H₂SO₄, HNO₃",
        guideRef: "Acids and Alkalis: Ion Definitions",
      },
      {
        id: "chem-acids-bases-bm5-02",
        question:
          "A few drops of universal indicator are added to 1.0 mol/dm³ aqueous sodium hydroxide (pH 14). What colour is observed?",
        options: ["Purple", "Green", "Yellow", "Red"],
        answerIndex: 0,
        explanation:
          "Universal indicator turns purple/violet in strongly alkaline solutions (pH 11–14), such as 1.0 mol/dm³ NaOH. Green indicates neutral (pH 7), yellow indicates weakly acidic (pH 4–6), and red indicates strongly acidic (pH 1–3). A common trap is confusing universal indicator's strongly alkaline colour (purple) with litmus's alkaline colour (blue).",
        difficulty: "warmup",
        hints: [
          "Is 1.0 mol/dm³ NaOH acidic, neutral, weakly alkaline, or strongly alkaline?",
          "Recall the universal indicator spectrum from pH 1 (red) to pH 14.",
        ],
        strategy: "Match strong alkali (pH 11–14) to the far alkaline end of universal indicator",
        guideRef: "The pH Scale and Indicators",
      },
      {
        id: "chem-acids-bases-bm5-03",
        question:
          "Calcium hydroxide (Ca(OH)₂) is added to an acidic lake to raise its pH back towards neutral. What type of chemical reaction occurs between calcium hydroxide and the acid in the lake?",
        options: [
          "Precipitation",
          "Thermal decomposition",
          "Metal displacement",
          "Neutralisation",
        ],
        answerIndex: 3,
        explanation:
          "Calcium hydroxide is a base/alkali, so its reaction with acid (H⁺(aq) + OH⁻(aq) → H₂O(l)) is neutralisation, reducing the H⁺(aq) concentration and raising the pH. A common trap is calling it displacement (which requires an elemental metal) or precipitation (no insoluble salt need form).",
        difficulty: "warmup",
        hints: [
          "What class of substance is calcium hydroxide?",
          "What name is given to any reaction between an acid and a base?",
        ],
        strategy: "Recognise acid + base/alkali → neutralisation in environmental contexts",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm5-04",
        question:
          "Hydrated magnesium sulfate (Epsom salts) contains seven water molecules of crystallisation per formula unit of MgSO₄. How is its formula correctly written?",
        options: [
          "Mg(SO₄)₇H₂O",
          "MgSO₄·7H₂O",
          "7MgSO₄·H₂O",
          "MgSO₄(OH)₇",
        ],
        answerIndex: 1,
        explanation:
          "Water of crystallisation is written after a raised dot following the anhydrous salt formula, with the multiplier directly before H₂O: MgSO₄·7H₂O. Common traps are placing the 7 in front of the entire salt (7MgSO₄·H₂O), putting 7 as a subscript on sulfate, or turning water into hydroxide groups.",
        difficulty: "warmup",
        hints: [
          "How is water of crystallisation separated from the salt formula?",
          "The number 7 applies only to the H₂O molecules, not to MgSO₄.",
        ],
        strategy: "Apply standard hydrated-salt notation: salt·xH₂O",
        guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
      },
      {
        id: "chem-acids-bases-bm5-05",
        question:
          "Solution X has a pH of 2 and solution Y has a pH of 6. How does the hydrogen ion concentration of solution Y compare with that of solution X?",
        options: [
          "10 000 times lower than in solution X",
          "10 000 times greater than in solution X",
          "4 times lower than in solution X",
          "1000 times lower than in solution X",
        ],
        answerIndex: 0,
        explanation:
          "From pH 2 to pH 6 is an increase of 4 pH units, and each unit represents a factor of 10 in [H⁺], giving 10⁴ = 10 000. Because a higher pH means a LESS acidic solution, solution Y has a 10 000 times LOWER H⁺ concentration than solution X. Common traps are getting the direction backwards ('greater' instead of 'lower'), multiplying linearly (4 times), or miscounting 10⁴ as 1000.",
        difficulty: "core",
        hints: [
          "Find the pH difference: 6 − 2 = 4 units, so raise 10 to that power.",
          "Check which solution is asked about first: pH 6 is LESS acidic than pH 2, so is its [H⁺] higher or lower?",
        ],
        strategy: "Compute 10^(ΔpH) and check the direction (higher pH = lower [H⁺])",
        guideRef: "The pH Scale and Indicators",
      },
      {
        id: "chem-acids-bases-bm5-06",
        question:
          "Why are phenolphthalein and methyl orange preferred over universal indicator when carrying out an acid–alkali titration?",
        options: [
          "Universal indicator reacts irreversibly with alkalis to form an insoluble green precipitate",
          "Universal indicator works only at pH 7 and stays colourless in strong acids and alkalis",
          "Universal indicator changes gradually across many colours, so it does not give a sharp endpoint",
          "Universal indicator increases the pH of the acid in the burette and ruins the titre volume",
        ],
        answerIndex: 2,
        explanation:
          "Universal indicator is a mixture of dyes that produces a gradual spectrum of colours over pH 0–14, making it impossible to spot the exact drop at neutralisation. Single-colour-change indicators like phenolphthalein (colourless↔pink) and methyl orange (red↔yellow) change sharply over a narrow pH range, giving a clear endpoint. A common trap is thinking universal indicator reacts chemically with the acid or alkali to distort the titre.",
        difficulty: "core",
        hints: [
          "Contrast how universal indicator changes colour with how phenolphthalein changes colour.",
          "In a titration, you need to stop the burette on the exact single drop where neutralisation occurs.",
        ],
        strategy: "Compare gradual spectrum indicators vs sharp-endpoint titration indicators",
        guideRef: "The pH Scale and Indicators",
      },
      {
        id: "chem-acids-bases-bm5-07",
        question:
          "Carbonic acid (H₂CO₃), formed when carbon dioxide dissolves in rainwater, is a weak acid. Which equation correctly represents the first step of its dissociation in water?",
        options: [
          "H₂CO₃(aq) → H⁺(aq) + HCO₃⁻(aq)",
          "H₂CO₃(aq) → H₂(g) + CO₃²⁻(aq)",
          "H₂CO₃(aq) ⇌ OH⁻(aq) + HCO₂⁺(aq)",
          "H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq)",
        ],
        answerIndex: 3,
        explanation:
          "Because carbonic acid is a weak acid, it dissociates only partially and establishes an equilibrium represented by a reversible arrow (⇌): H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq). Common traps are using a one-way arrow (→, reserved for strong acids that dissociate completely), forming H₂ gas instead of H⁺ ions, or releasing OH⁻ ions (which alkalis do).",
        difficulty: "core",
        hints: [
          "Which arrow symbol MUST be used in the dissociation equation of a weak acid?",
          "An acid donates an H⁺(aq) ion — check that both atoms and total charge balance on both sides.",
        ],
        strategy: "Use reversible arrow (⇌) for weak acids and check H⁺ + anion charge balance",
        guideRef: "Strong vs Weak Acids — and Concentration vs Strength",
      },
      {
        id: "chem-acids-bases-bm5-08",
        question:
          "A student compares 1.0 mol/dm³ ethanoic acid (pH 2.4) with 0.0001 mol/dm³ hydrochloric acid (pH 4.0). Why does the ethanoic acid have a lower pH despite being a weak acid?",
        options: [
          "At 1.0 mol/dm³, ethanoic acid becomes fully dissociated into ions like a strong acid",
          "Its much higher concentration produces more H⁺(aq) ions per dm³ than the very dilute HCl",
          "Diluting hydrochloric acid turns it into a weak acid that only partially dissociates in water",
          "Ethanoic acid has a larger relative molecular mass, which lowers pH more than HCl does",
        ],
        answerIndex: 1,
        explanation:
          "pH depends directly on the actual concentration of H⁺(aq) ions in solution, which is affected by BOTH acid strength and molar concentration. Although only a small fraction of 1.0 mol/dm³ ethanoic acid dissociates (giving [H⁺] ≈ 0.004 mol/dm³, pH 2.4), that is still 40 times higher than the [H⁺] of completely dissociated 0.0001 mol/dm³ HCl (pH 4.0). A classic misconception is claiming a strong acid always has a lower pH than a weak acid regardless of concentration, or claiming dilution changes acid strength.",
        difficulty: "core",
        hints: [
          "Remember that pH measures [H⁺(aq)] — can a very concentrated weak acid have more H⁺ per dm³ than a very dilute strong acid?",
          "Does changing concentration ever turn a weak acid into a strong acid, or vice versa?",
        ],
        strategy: "Recognise that [H⁺] (and pH) depends on both strength AND concentration",
        guideRef: "Strong vs Weak Acids — and Concentration vs Strength",
      },
      {
        id: "chem-acids-bases-bm5-09",
        question:
          "Ammonium chloride (NH₄Cl) is prepared by neutralising dilute hydrochloric acid with aqueous ammonia. Which statement about this reaction is correct?",
        options: [
          "Ammonia displaces hydrogen gas from HCl to form ammonium chloride and H₂",
          "Ammonia decomposes in HCl to release carbon dioxide, water, and NH₄Cl",
          "Ammonia reacts with HCl only when boiled strongly to precipitate solid NH₄Cl",
          "Ammonia neutralises HCl directly to form aqueous ammonium chloride with no water produced",
        ],
        answerIndex: 3,
        explanation:
          "Ammonia is a base that neutralises hydrochloric acid directly: NH₃(aq) + HCl(aq) → NH₄Cl(aq). No water or gas is produced as a side product, and ammonium chloride is soluble in water (all ammonium salts are soluble). Common traps are expecting hydrogen gas (which forms only with reactive metals) or thinking NH₄Cl precipitates out.",
        difficulty: "core",
        hints: [
          "Write the symbol equation for aqueous NH₃ reacting with aqueous HCl.",
          "Check the solubility rule for ammonium salts and whether any side product forms.",
        ],
        strategy: "Recall acid + ammonia → soluble ammonium salt only",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm5-10",
        question:
          "Black copper(II) oxide powder is added to warm dilute sulfuric acid and stirred until excess oxide remains at the bottom of the beaker. Which observation is seen in the solution?",
        options: [
          "The colourless acid turns blue and no gas bubbles are produced",
          "The colourless acid turns blue with vigorous fizzing of hydrogen gas",
          "A bright blue insoluble precipitate settles on top of the black powder",
          "The liquid stays colourless while bubbles of carbon dioxide escape",
        ],
        answerIndex: 0,
        explanation:
          "Copper(II) oxide neutralises sulfuric acid to produce soluble blue copper(II) sulfate and water: CuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l). No gas is evolved, so there is no fizzing, and CuSO₄ is soluble rather than a precipitate. A common trap is expecting fizzing — fizzing occurs with carbonates (CuCO₃ → CO₂) or reactive metals (H₂), never with a metal oxide.",
        difficulty: "core",
        hints: [
          "Write the products of CuO + H₂SO₄ — is any gas formed?",
          "Is copper(II) sulfate soluble or insoluble, and what colour are copper(II) salt solutions?",
        ],
        strategy: "Predict colour and presence/absence of gas directly from the balanced equation",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm5-11",
        question:
          "Which row correctly classifies each of the four oxides Na₂O, Al₂O₃, SO₂, and NO?",
        options: [
          "Na₂O: basic | Al₂O₃: basic | SO₂: acidic | NO: acidic",
          "Na₂O: amphoteric | Al₂O₃: basic | SO₂: neutral | NO: acidic",
          "Na₂O: basic | Al₂O₃: amphoteric | SO₂: acidic | NO: neutral",
          "Na₂O: acidic | Al₂O₃: neutral | SO₂: basic | NO: amphoteric",
        ],
        answerIndex: 2,
        explanation:
          "Na₂O is a basic metal oxide, Al₂O₃ is an amphoteric oxide (reacts with both acids and alkalis), SO₂ is an acidic non-metal oxide, and NO is a neutral oxide (reacts with neither). A very common exam trap is classifying Al₂O₃ simply as 'basic' because aluminium is a metal, or classifying NO as 'acidic' because nitrogen is a non-metal.",
        difficulty: "core",
        hints: [
          "Check the two special exceptions: Al₂O₃ is amphoteric, and NO is neutral (unlike NO₂).",
          "Metal oxide Na₂O is basic; non-metal oxide SO₂ is acidic.",
        ],
        strategy: "Classify oxides using metal/non-metal rules plus the amphoteric and neutral exceptions",
        guideRef: "Classification of Oxides",
      },
      {
        id: "chem-acids-bases-bm5-12",
        question:
          "Carbon dioxide gas is bubbled into a beaker containing excess aqueous sodium hydroxide. Which products are formed by this reaction?",
        options: [
          "Solid sodium oxide and aqueous carbonic acid",
          "Aqueous sodium carbonate and liquid water",
          "Insoluble sodium carbonate precipitate and hydrogen gas",
          "No products form because carbon dioxide is a neutral oxide",
        ],
        answerIndex: 1,
        explanation:
          "Carbon dioxide is an acidic non-metal oxide, so it neutralises aqueous sodium hydroxide to form soluble sodium carbonate and water: CO₂(g) + 2NaOH(aq) → Na₂CO₃(aq) + H₂O(l). Because all sodium salts are soluble, Na₂CO₃ remains dissolved rather than precipitating. Common traps are confusing CO₂ with neutral CO or predicting a carbonate precipitate (only non-Group 1 carbonates like CaCO₃ precipitate, as in limewater).",
        difficulty: "core",
        hints: [
          "Classify CO₂ as an oxide — how does that class react with an alkali like NaOH?",
          "Check the solubility rule for sodium carbonate: does it stay aqueous or form a precipitate?",
        ],
        strategy: "Acidic oxide + alkali → salt + water; check Group 1 solubility rule",
        guideRef: "Classification of Oxides",
      },
      {
        id: "chem-acids-bases-bm5-13",
        question:
          "Using the IGCSE solubility rules, which group contains ONLY salts that are soluble in water?",
        options: [
          "Lead(II) nitrate, magnesium chloride, ammonium carbonate",
          "Silver chloride, potassium nitrate, sodium sulfate",
          "Calcium carbonate, copper(II) sulfate, zinc nitrate",
          "Barium sulfate, sodium chloride, ammonium nitrate",
        ],
        answerIndex: 0,
        explanation:
          "ALL nitrates are soluble (so lead(II) nitrate is soluble), ALL chlorides except AgCl and PbCl₂ are soluble (so magnesium chloride is soluble), and ALL ammonium salts are soluble (so ammonium carbonate is soluble). Each other list contains one insoluble salt: AgCl, CaCO₃ or BaSO₄. A classic trap is rejecting lead(II) nitrate (thinking all lead salts are insoluble) or ammonium carbonate (thinking all carbonates are insoluble).",
        difficulty: "core",
        hints: [
          "Check each list for any of the key insoluble compounds: AgCl, PbCl₂, BaSO₄, PbSO₄, or insoluble carbonates.",
          "Remember that ALL nitrates and ALL sodium, potassium, and ammonium salts are soluble — with zero exceptions.",
        ],
        strategy: "Eliminate lists containing an insoluble exception; trust the all-nitrates and all-NH₄⁺ rules",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm5-14",
        question:
          "A student prepares copper(II) sulfate crystals by stirring excess black copper(II) oxide into warm dilute sulfuric acid, then immediately pours the contents of the beaker into an evaporating dish and heats to crystallise. The final blue crystals are contaminated with black specks. Which step did the student omit?",
        options: [
          "Washing the blue crystals with warm dilute sulfuric acid before drying",
          "Adding phenolphthalein indicator to confirm that all the acid had reacted",
          "Bubbling carbon dioxide gas through the mixture before gentle evaporation",
          "Filtering the warm mixture to remove the unreacted excess copper(II) oxide",
        ],
        answerIndex: 3,
        explanation:
          "Because excess insoluble black CuO was added to use up all the sulfuric acid, unreacted solid CuO remains suspended in the blue CuSO₄ solution. Omitting the filtration step leaves those black solid particles mixed into the crystallising salt. A common trap is blaming the lack of indicator (indicators are not used in excess-insoluble-base preparations) or suggesting washing with acid (which would dissolve the crystals and add acid impurity).",
        difficulty: "core",
        hints: [
          "What are the black specks still present at the end of the reaction?",
          "Which separation technique removes an insoluble solid from an aqueous solution?",
        ],
        strategy: "Diagnose salt-prep contamination by checking the missing separation step",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm5-15",
        question:
          "A student mixes aqueous barium chloride with aqueous sodium sulfate to precipitate barium sulfate: BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s) + 2NaCl(aq). She filters off the white precipitate and dries it immediately in a warm oven without rinsing. Why is the dried barium sulfate impure?",
        options: [
          "Unreacted barium sulfate dissolved back through the filter paper during filtration",
          "Soluble sodium chloride solution clung to the wet precipitate and crystallised on drying",
          "Barium sulfate reacted with air in the oven to form solid barium carbonate",
          "The warm oven drove off water of crystallisation and decomposed the barium sulfate",
        ],
        answerIndex: 1,
        explanation:
          "When the insoluble BaSO₄ precipitate is filtered off, its wet surface is coated with filtrate containing dissolved sodium chloride (and any excess soluble reactant). If the residue is not washed with distilled water before drying, the water evaporates in the oven and leaves solid NaCl contaminating the BaSO₄. A common trap is thinking BaSO₄ decomposes in a warm oven or dissolves during filtration.",
        difficulty: "challenge",
        hints: [
          "What dissolved ionic substance is present in the liquid wetting the precipitate on the filter paper?",
          "Why is 'wash with distilled water' a mandatory step before drying in precipitation?",
        ],
        strategy: "Explain why washing a precipitate removes adhering soluble by-products",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm5-16",
        question:
          "Dilute ethanoic acid (a weak acid) in a conical flask is titrated by adding aqueous sodium hydroxide (a strong alkali) from a burette. Which indicator gives a sharp endpoint, and what colour change is observed at the endpoint?",
        options: [
          "Phenolphthalein, changing from pink to colourless",
          "Methyl orange, changing from yellow to red",
          "Phenolphthalein, changing from colourless to pink",
          "Universal indicator, changing from red to purple",
        ],
        answerIndex: 2,
        explanation:
          "Phenolphthalein (colour change around pH 8.3–10) is the standard indicator for weak acid–strong alkali titrations. Because ethanoic acid starts in the conical flask, phenolphthalein begins colourless and turns pink as sodium hydroxide is added from the burette past the endpoint. Common traps are reversing the colour change (pink to colourless happens when acid is added to alkali) or choosing methyl orange (used for strong acid–weak alkali titrations).",
        difficulty: "challenge",
        hints: [
          "Which indicator is used for weak acid–strong alkali titrations (changing around pH 8.3–10)?",
          "Check which reagent starts in the conical flask so you get the direction of colour change right.",
        ],
        strategy: "Match indicator to weak-acid/strong-alkali pair, then check flask starting colour",
        guideRef: "The pH Scale and Indicators",
      },
      {
        id: "chem-acids-bases-bm5-17",
        question:
          "When solid zinc oxide dissolves in warm aqueous sodium hydroxide, water and a soluble salt are formed. What are the name and formula of this salt?",
        options: [
          "Sodium zincate, Na₂ZnO₂",
          "Zinc hydroxide, Zn(OH)₂",
          "Sodium zincide, NaZnO",
          "Zinc carbonate, ZnCO₃",
        ],
        answerIndex: 0,
        explanation:
          "Because zinc oxide is amphoteric, it reacts with sodium hydroxide according to ZnO(s) + 2NaOH(aq) → Na₂ZnO₂(aq) + H₂O(l), forming the soluble salt sodium zincate (Na₂ZnO₂). Common traps are guessing zinc hydroxide (which is an insoluble solid, not the salt formed here) or writing an unbalanced formula like NaZnO.",
        difficulty: "challenge",
        hints: [
          "Amphoteric zinc oxide reacts with NaOH: ZnO + 2NaOH → ? + H₂O.",
          "Combine the remaining atoms (2 Na, 1 Zn, 2 O) and recall the '-ate' name of the salt.",
        ],
        strategy: "Recall the amphoteric salt products: sodium zincate (Na₂ZnO₂) and sodium aluminate (NaAlO₂)",
        guideRef: "Classification of Oxides",
      },
      {
        id: "chem-acids-bases-bm5-18",
        question:
          "Which pair of reagents is suitable for preparing pure magnesium sulfate crystals by the 'excess insoluble solid + acid' method?",
        options: [
          "Magnesium carbonate and dilute hydrochloric acid",
          "Magnesium nitrate solution and sodium sulfate solution",
          "Magnesium chloride solution and dilute sulfuric acid",
          "Magnesium carbonate and dilute sulfuric acid",
        ],
        answerIndex: 3,
        explanation:
          "Magnesium carbonate (MgCO₃) is insoluble and reacts with dilute sulfuric acid (H₂SO₄) to form soluble magnesium sulfate, water, and CO₂: MgCO₃(s) + H₂SO₄(aq) → MgSO₄(aq) + H₂O(l) + CO₂(g). Excess MgCO₃ is filtered off and the filtrate crystallised. Common traps are picking hydrochloric acid (forms magnesium chloride, wrong anion) or mixing two soluble solutions whose products are both soluble (no way to separate MgSO₄ cleanly).",
        difficulty: "challenge",
        hints: [
          "To make a SULFATE salt, which acid must you use?",
          "Confirm that the magnesium-containing reagent is an INSOLUBLE solid so excess can be filtered off.",
        ],
        strategy: "Match desired anion to the acid AND confirm the solid reactant is insoluble",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm5-19",
        question:
          "A colourless, pungent gas fails to relight a glowing splint, does not turn limewater milky, and does not bleach damp blue litmus paper, yet it turns damp red litmus paper blue. What is the gas, and what does this show about its aqueous solution?",
        options: [
          "Chlorine (Cl₂), which dissolves in water to form an acidic solution",
          "Ammonia (NH₃), which dissolves in water to form an alkaline solution",
          "Hydrogen (H₂), which dissolves in water to form a neutral solution",
          "Carbon dioxide (CO₂), which dissolves in water to form a weak acid",
        ],
        answerIndex: 1,
        explanation:
          "Turning damp red litmus blue confirms an alkaline gas — ammonia (NH₃), which is colourless and pungent and dissolves in water to produce OH⁻(aq) ions. Chlorine is ruled out because it is yellow-green and bleaches damp blue litmus (and forms an acidic solution); carbon dioxide turns limewater milky; hydrogen is odourless and neutral.",
        difficulty: "challenge",
        hints: [
          "Which gas is the only common alkaline gas in IGCSE Chemistry?",
          "Cross-check the negative tests: CO₂ would turn limewater milky and Cl₂ would bleach litmus.",
        ],
        strategy: "Combine positive and negative gas tests to deduce gas identity and pH nature",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm5-20",
        question:
          "Hydrated barium chloride (BaCl₂·xH₂O) is heated in a porcelain crucible to constant mass. Readings: empty crucible = 20.00 g; crucible + hydrated crystals = 24.88 g; crucible + anhydrous BaCl₂ = 24.16 g (Mᵣ of BaCl₂ = 208; Mᵣ of H₂O = 18). Find x.",
        options: ["1", "4", "2", "6"],
        answerIndex: 2,
        explanation:
          "First subtract the empty crucible mass (20.00 g): mass of anhydrous BaCl₂ = 24.16 − 20.00 = 4.16 g, giving n(BaCl₂) = 4.16 / 208 = 0.020 mol. Mass of water driven off = 24.88 − 24.16 = 0.72 g, giving n(H₂O) = 0.72 / 18 = 0.040 mol. Thus x = 0.040 / 0.020 = 2 (BaCl₂·2H₂O). A classic practical-exam trap is forgetting to subtract the empty crucible mass from 24.16 g before dividing by 208, or miscalculating 0.72 / 18.",
        difficulty: "challenge",
        hints: [
          "Subtract the empty crucible mass (20.00 g) from 24.16 g to get the mass of anhydrous BaCl₂ alone.",
          "Find the mass of water lost directly from 24.88 g − 24.16 g.",
          "Convert both masses to moles (÷ 208 and ÷ 18) and divide n(H₂O) by n(BaCl₂).",
        ],
        strategy: "Subtract empty crucible mass first, then compute n(H₂O) ÷ n(anhydrous salt)",
        guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
      },
    ],
  },
  {
    id: "chem-acids-bases-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Exam-standard synthesis, multi-step stoichiometry, neutralisation curves, hydrate analysis, and experimental evaluation.",
    questions: [
      {
        id: "chem-acids-bases-bm6-01",
        question:
          "Dry hydrogen chloride gas (HCl) does not turn dry blue litmus paper red, yet aqueous hydrochloric acid turns it red immediately. What explains this difference?",
        options: [
          "Water reacts with chlorine atoms to produce blue hydroxide ions in solution",
          "HCl ionises to produce H⁺(aq) ions only when dissolved in water",
          "Dry HCl gas is an alkali that neutralises litmus dye unless water is added",
          "Dry litmus paper decomposes in HCl gas before any colour change can appear",
        ],
        answerIndex: 1,
        explanation:
          "Acids only show their characteristic acidic properties when dissolved in water, because water is needed for HCl molecules to ionise and produce H⁺(aq) ions: HCl(g) → H⁺(aq) + Cl⁻(aq). Without water, dry HCl consists of covalent molecules with no free H⁺(aq) ions to turn litmus red. A common trap is thinking dry HCl is alkaline or that Cl⁻ ions cause acidity.",
        difficulty: "warmup",
        hints: [
          "Which specific ion causes blue litmus paper to turn red?",
          "Does dry gaseous HCl contain H⁺(aq) ions before it meets water?",
        ],
        strategy: "Apply the aqueous ion definition of acids to dry vs dissolved HCl",
        guideRef: "Acids and Alkalis: Ion Definitions",
      },
      {
        id: "chem-acids-bases-bm6-02",
        question:
          "Most metal hydroxides are insoluble in water. Which pair consists ONLY of hydroxides that dissolve in water to form alkaline solutions?",
        options: [
          "Copper(II) hydroxide and iron(III) hydroxide",
          "Zinc hydroxide and magnesium hydroxide",
          "Aluminium hydroxide and copper(II) hydroxide",
          "Sodium hydroxide and potassium hydroxide",
        ],
        answerIndex: 3,
        explanation:
          "Under the IGCSE solubility rules, hydroxides are insoluble EXCEPT sodium hydroxide (NaOH), potassium hydroxide (KOH), and slightly soluble calcium hydroxide (Ca(OH)₂). Copper(II), iron(III), zinc, magnesium, and aluminium hydroxides are all insoluble bases rather than alkalis. A common trap is assuming all metal hydroxides are alkalis because they contain 'OH' in their formula.",
        difficulty: "warmup",
        hints: [
          "Recall the hydroxide solubility rule: insoluble except Group 1 (Na⁺, K⁺) and slightly soluble Ca(OH)₂.",
          "Eliminate any pair containing transition-metal or aluminium hydroxides.",
        ],
        strategy: "Apply the IGCSE hydroxide solubility rule to identify soluble alkalis",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm6-03",
        question:
          "25.0 cm³ of 0.10 mol/dm³ aqueous sodium hydroxide is placed in a conical flask, and 0.10 mol/dm³ dilute hydrochloric acid is added gradually from a burette up to 50.0 cm³. How does the pH change during the addition?",
        options: [
          "Starts near pH 13, drops sharply through pH 7 at 25.0 cm³, then levels off near pH 1–2",
          "Starts near pH 1, rises sharply through pH 7 at 25.0 cm³, then levels off near pH 13",
          "Starts near pH 13 and falls in a perfectly straight line to pH 7 at 50.0 cm³",
          "Starts near pH 7, rises to pH 13 at 25.0 cm³, then drops back to pH 7 at 50.0 cm³",
        ],
        answerIndex: 0,
        explanation:
          "Because the flask begins with strong alkali (0.10 mol/dm³ NaOH), the initial pH is near 13. Since both solutions have equal concentration and react 1 : 1, exact neutralisation (pH 7) occurs at 25.0 cm³ of acid with a very steep vertical drop, after which excess strong acid brings the pH down to ~1–2. Common traps are sketching a straight-line pH drop or reversing the curve as if acid started in the flask.",
        difficulty: "core",
        hints: [
          "Check which solution starts in the conical flask — is the initial pH high or low?",
          "At what volume of 0.10 mol/dm³ HCl is 25.0 cm³ of 0.10 mol/dm³ NaOH exactly neutralised (pH 7)?",
        ],
        strategy: "Track starting flask pH → sharp equivalence drop → excess reagent plateau",
        guideRef: "The pH Scale and Indicators",
      },
      {
        id: "chem-acids-bases-bm6-04",
        question:
          "25.0 cm³ of 0.10 mol/dm³ hydrochloric acid is exactly neutralised by 25.0 cm³ of 0.10 mol/dm³ sodium hydroxide. What volume of the SAME 0.10 mol/dm³ sodium hydroxide is needed to completely neutralise 25.0 cm³ of 0.10 mol/dm³ ethanoic acid (CH₃COOH)?",
        options: [
          "Much less than 25.0 cm³, because ethanoic acid is only partially dissociated into H⁺ ions",
          "100.0 cm³, because each ethanoic acid molecule contains four hydrogen atoms to neutralise",
          "25.0 cm³, because both solutions contain the same total moles of monoprotic acid",
          "50.0 cm³, because weak acids form an equilibrium that requires twice as much alkali",
        ],
        answerIndex: 2,
        explanation:
          "Both HCl and CH₃COOH are monoprotic (each reacts 1 : 1 with NaOH: CH₃COOH + NaOH → CH₃COONa + H₂O), and 25.0 cm³ of 0.10 mol/dm³ of either acid contains 0.00250 mol of acid, requiring exactly 25.0 cm³ of 0.10 mol/dm³ NaOH. As OH⁻ removes H⁺, the weak-acid equilibrium shifts right until all CH₃COOH molecules have dissociated and reacted. A classic exam trap is thinking weak acids need far less alkali because they are only partially dissociated.",
        difficulty: "core",
        hints: [
          "Write the neutralisation equation: CH₃COOH + NaOH → CH₃COONa + H₂O. What is the mole ratio?",
          "Does partial dissociation reduce the TOTAL moles of CH₃COOH available to react with NaOH?",
        ],
        strategy: "Neutralisation volume depends on total moles of acidic H (concentration × volume), not acid strength",
        guideRef: "Strong vs Weak Acids — and Concentration vs Strength",
      },
      {
        id: "chem-acids-bases-bm6-05",
        question:
          "25.0 cm³ of 0.20 mol/dm³ aqueous sodium hydroxide is neutralised separately by 0.20 mol/dm³ hydrochloric acid (HCl) and by 0.20 mol/dm³ sulfuric acid (H₂SO₄). What volume of sulfuric acid is required?",
        options: [
          "25.0 cm³, because both acids are strong and have the same concentration",
          "12.5 cm³, because each mole of H₂SO₄ neutralises two moles of NaOH",
          "50.0 cm³, because sulfuric acid has twice as many hydrogen atoms per molecule",
          "6.25 cm³, because sulfuric acid contains four oxygen atoms per molecule",
        ],
        answerIndex: 1,
        explanation:
          "Sulfuric acid is diprotic: 2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l). Because 1 mol of H₂SO₄ supplies 2 mol of H⁺ ions and neutralises 2 mol of NaOH, only HALF the volume is needed compared with monoprotic HCl of the same concentration: 25.0 / 2 = 12.5 cm³. Common traps are assuming equal concentrations require equal volumes (25.0 cm³) or doubling instead of halving (50.0 cm³).",
        difficulty: "core",
        hints: [
          "Compare the balanced equations: NaOH + HCl vs 2NaOH + H₂SO₄.",
          "If each mole of H₂SO₄ neutralises TWO moles of NaOH, do you need half or twice the volume?",
        ],
        strategy: "Account for diprotic stoichiometry (H₂SO₄ supplies 2 H⁺ per formula unit)",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm6-06",
        question:
          "Aqueous calcium hydroxide reacts with dilute nitric acid to produce aqueous calcium nitrate and water. Which balanced symbol equation represents this neutralisation?",
        options: [
          "Ca(OH)₂ + HNO₃ → CaNO₃ + 2H₂O",
          "Ca(OH)₂ + 2HNO₃ → Ca(NO₃)₂ + H₂O",
          "CaOH + HNO₃ → CaNO₃ + H₂O",
          "Ca(OH)₂ + 2HNO₃ → Ca(NO₃)₂ + 2H₂O",
        ],
        answerIndex: 3,
        explanation:
          "Calcium forms Ca²⁺ and nitrate is NO₃⁻, so calcium nitrate is Ca(NO₃)₂, requiring 2HNO₃. Combining 2 OH⁻ ions from Ca(OH)₂ with 2 H⁺ ions from 2HNO₃ produces 2H₂O: Ca(OH)₂ + 2HNO₃ → Ca(NO₃)₂ + 2H₂O (1 Ca, 2 N, 4 H, 8 O on both sides). Common traps are forgetting to double H₂O (leaving only 1 H₂O) or writing CaOH and CaNO₃ as if calcium were 1+.",
        difficulty: "core",
        hints: [
          "Calcium is in Group 2 (Ca²⁺), while both OH⁻ and NO₃⁻ have a 1− charge.",
          "Two OH⁻ ions react with two H⁺ ions — how many water molecules are formed?",
        ],
        strategy: "Match 2+ cation with two 1− anions and balance H⁺ + OH⁻ → H₂O",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm6-07",
        question:
          "Aluminium metal is normally protected from corrosion by a thin layer of aluminium oxide (Al₂O₃). Why do manufacturers warn against cleaning bare aluminium trays with strongly alkaline oven cleaners containing NaOH?",
        options: [
          "Aluminium oxide is amphoteric, so sodium hydroxide reacts with and dissolves the protective layer",
          "Aluminium oxide is an acidic oxide that reacts with weak acids but explodes on contact with water",
          "Aluminium oxide is a neutral oxide that turns into brittle aluminium carbonate in moist air",
          "Aluminium oxide is a basic oxide that reacts exclusively with strong alkalis to produce hydrogen",
        ],
        answerIndex: 0,
        explanation:
          "Aluminium oxide (Al₂O₃) is amphoteric, meaning it reacts with BOTH acids and alkalis. Strongly alkaline oven cleaner (NaOH) dissolves the protective oxide layer via Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O, exposing and damaging the underlying aluminium tray. A common trap is thinking metal oxides only react with acids and are completely safe in strong alkalis.",
        difficulty: "core",
        hints: [
          "What class of oxide is aluminium oxide (Al₂O₃)?",
          "Recall how Al₂O₃ behaves when exposed to aqueous sodium hydroxide.",
        ],
        strategy: "Apply amphoteric oxide chemistry (Al₂O₃ + NaOH) to everyday materials",
        guideRef: "Classification of Oxides",
      },
      {
        id: "chem-acids-bases-bm6-08",
        question:
          "Which row matches ALL THREE salts to their correct laboratory preparation method?",
        options: [
          "Sodium nitrate: excess insoluble base | Copper(II) chloride: titration | Lead(II) chloride: precipitation",
          "Sodium nitrate: titration | Copper(II) chloride: precipitation | Lead(II) chloride: excess insoluble base",
          "Sodium nitrate: titration | Copper(II) chloride: excess insoluble base | Lead(II) chloride: precipitation",
          "Sodium nitrate: precipitation | Copper(II) chloride: excess insoluble base | Lead(II) chloride: titration",
        ],
        answerIndex: 2,
        explanation:
          "Sodium nitrate is a soluble Group 1 salt made from soluble reactants → titration (NaOH + HNO₃). Copper(II) chloride is soluble and made from insoluble copper(II) oxide or carbonate + HCl → excess insoluble base. Lead(II) chloride is an insoluble chloride exception → precipitation (Pb(NO₃)₂(aq) + 2NaCl(aq)). A common trap is forgetting that PbCl₂ is insoluble or trying to use titration for copper(II) salts (CuO and Cu(OH)₂ are insoluble).",
        difficulty: "core",
        hints: [
          "Check solubility of each salt first: which one of the three is INSOLUBLE (needs precipitation)?",
          "Between the two soluble salts, which one is a Group 1 salt whose base is soluble (needs titration)?",
        ],
        strategy: "Classify salt solubility first, then base solubility, to assign all three methods",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm6-09",
        question:
          "A student adds marble chips (calcium carbonate) to dilute sulfuric acid to prepare calcium sulfate, but fizzing stops almost immediately even though excess acid and marble remain. Using the IGCSE solubility rules, why does the reaction stop?",
        options: [
          "Insoluble calcium sulfate forms a coating over the marble chips, blocking acid contact",
          "Calcium carbonate is an amphoteric base that stops reacting once carbon dioxide forms",
          "Dilute sulfuric acid is a weak acid that reaches equilibrium before marble can dissolve",
          "Calcium sulfate decomposes immediately back into calcium carbonate and sulfuric acid",
        ],
        answerIndex: 0,
        explanation:
          "Under the IGCSE solubility rules, calcium sulfate (CaSO₄) is one of the insoluble/sparingly soluble sulfates (alongside BaSO₄ and PbSO₄). As soon as CaCO₃ starts reacting with H₂SO₄, a solid layer of CaSO₄ coats the marble chips and physically prevents more acid from reaching the carbonate underneath. A common trap is thinking sulfuric acid is too weak or that CaCO₃ is unreactive with acids.",
        difficulty: "core",
        hints: [
          "Check the solubility rule for sulfates — which three sulfates are insoluble or only slightly soluble?",
          "If an insoluble product forms on the surface of a solid chip, what happens to further collisions with the acid?",
        ],
        strategy: "Apply sulfate solubility exceptions (BaSO₄, PbSO₄, CaSO₄) to explain surface coating",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm6-10",
        question:
          "After filtering blue hydrated copper(II) sulfate crystals from a cooled saturated solution, what is the best laboratory procedure to dry the crystals without losing their water of crystallisation?",
        options: [
          "Heat them strongly over a roaring Bunsen flame until all steam stops escaping",
          "Rinse them thoroughly with boiling water and place them in a 300 °C furnace",
          "Grind them with solid sodium hydroxide to absorb any surface moisture",
          "Pat them gently between sheets of filter paper or dry in a low-temperature oven",
        ],
        answerIndex: 3,
        explanation:
          "Hydrated crystals must be dried gently — either by dabbing/pressing between dry filter papers or placing them in a warm, low-temperature oven (~50 °C) — so that surface water evaporates without driving off the water of crystallisation locked in the lattice. Strong heating dehydrates blue CuSO₄·5H₂O into white anhydrous CuSO₄, boiling water would redissolve the crystals, and NaOH would react and contaminate them.",
        difficulty: "core",
        hints: [
          "What happens to hydrated CuSO₄·5H₂O if it is heated strongly?",
          "Choose a gentle drying method that removes dampness without decomposing or dissolving the crystals.",
        ],
        strategy: "Preserve water of crystallisation by drying crystals gently (filter paper or warm oven)",
        guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
      },
      {
        id: "chem-acids-bases-bm6-11",
        question:
          "30.0 cm³ of 0.10 mol/dm³ hydrochloric acid is mixed with 20.0 cm³ of 0.10 mol/dm³ aqueous sodium hydroxide (NaOH + HCl → NaCl + H₂O). What colour will universal indicator turn in the resulting mixture?",
        options: [
          "Green, because mixing any acid and alkali always produces a neutral pH 7 salt",
          "Red, because hydrochloric acid is in excess so the mixture remains strongly acidic",
          "Purple, because sodium hydroxide is a stronger alkali than hydrochloric acid",
          "Blue, because sodium chloride dissolves in water to form an alkaline solution",
        ],
        answerIndex: 1,
        explanation:
          "Moles of HCl = 0.10 × 0.030 = 0.0030 mol, whereas moles of NaOH = 0.10 × 0.020 = 0.0020 mol. Because they react 1 : 1, all the NaOH is used up and 0.0010 mol of strong acid HCl remains in excess in 50 cm³ (giving [H⁺] = 0.020 mol/dm³, pH ≈ 1.7), so universal indicator turns red. A common trap is assuming every acid + alkali mixture automatically lands at pH 7 (green) regardless of volumes.",
        difficulty: "challenge",
        hints: [
          "Compare the moles of HCl and NaOH mixed together — are they equal?",
          "Whichever reagent is left over in excess determines the pH and universal indicator colour.",
        ],
        strategy: "Compare moles of acid and alkali to identify which is in excess, then predict pH/colour",
        guideRef: "The pH Scale and Indicators",
      },
      {
        id: "chem-acids-bases-bm6-12",
        question:
          "What happens to the pH of an aqueous sodium hydroxide solution (initially pH 13) when a very large volume of pure distilled water (pH 7) is added to it?",
        options: [
          "The pH decreases below 7 until the solution becomes weakly acidic",
          "The pH increases towards 14 because adding water introduces more OH⁻ ions",
          "The pH decreases towards 7, but it can never fall below 7",
          "The pH stays fixed at 13 because sodium hydroxide remains fully dissociated",
        ],
        answerIndex: 2,
        explanation:
          "Adding pure water dilutes the OH⁻(aq) ions, lowering the alkalinity so the pH decreases towards neutral (pH 7). However, adding neutral water (pH 7) can never make an alkaline solution acidic, so the pH approaches 7 without ever falling below 7. Common traps are thinking dilution drops pH past 7 into the acid zone, or thinking a strong alkali keeps pH 13 regardless of dilution.",
        difficulty: "challenge",
        hints: [
          "Diluting an alkali reduces its OH⁻ concentration — does that move pH up or down?",
          "Can adding neutral water (pH 7) ever turn an alkali into an acid?",
        ],
        strategy: "Diluting any acid or alkali always moves its pH towards 7, never past 7",
        guideRef: "Acids and Alkalis: Ion Definitions",
      },
      {
        id: "chem-acids-bases-bm6-13",
        question:
          "0.72 g of magnesium ribbon (Aᵣ = 24) is added to 40.0 cm³ of 1.00 mol/dm³ dilute hydrochloric acid: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g). Which reactant is in excess, and by how many moles?",
        options: [
          "Hydrochloric acid is in excess by 0.010 mol",
          "Hydrochloric acid is in excess by 0.020 mol",
          "Magnesium is in excess by 0.020 mol",
          "Magnesium is in excess by 0.010 mol",
        ],
        answerIndex: 3,
        explanation:
          "Moles of Mg = 0.72 / 24 = 0.030 mol, and moles of HCl = 1.00 × (40.0 / 1000) = 0.040 mol. Because 1 mol Mg requires 2 mol HCl, 0.030 mol Mg would need 0.060 mol HCl; therefore HCl is limiting. The 0.040 mol HCl reacts with 0.040 / 2 = 0.020 mol Mg, leaving 0.030 − 0.020 = 0.010 mol of magnesium in excess. A classic trap is subtracting moles directly without using the 1 : 2 ratio (0.040 − 0.030 = 0.010 mol HCl in excess).",
        difficulty: "challenge",
        hints: [
          "Calculate moles of Mg (mass ÷ 24) and moles of HCl (c × V in dm³) separately.",
          "Use the 1 : 2 equation ratio to see how much Mg reacts with 0.040 mol of HCl.",
          "Subtract the reacted moles of Mg from the starting moles of Mg.",
        ],
        strategy: "Find both starting moles, apply the 1 : 2 stoichiometry to find the limiting reactant",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm6-14",
        question:
          "25.0 cm³ of 0.120 mol/dm³ aqueous sodium carbonate is titrated with 0.200 mol/dm³ dilute hydrochloric acid: Na₂CO₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + CO₂(g). What volume of hydrochloric acid is needed for exact neutralisation?",
        options: ["30.0 cm³", "15.0 cm³", "25.0 cm³", "7.5 cm³"],
        answerIndex: 0,
        explanation:
          "Moles of Na₂CO₃ = 0.120 × (25.0 / 1000) = 0.00300 mol. From the 1 : 2 equation ratio, moles of HCl required = 2 × 0.00300 = 0.00600 mol. Volume of HCl = n / c = 0.00600 / 0.200 = 0.0300 dm³ = 30.0 cm³. Common traps are ignoring the 1 : 2 ratio (giving 15.0 cm³) or dividing by 2 instead of multiplying by 2 (giving 7.5 cm³).",
        difficulty: "challenge",
        hints: [
          "Find moles of Na₂CO₃ using n = c × V(dm³).",
          "Multiply by 2 using the Na₂CO₃ : HCl ratio of 1 : 2.",
          "Calculate V(HCl) = n(HCl) ÷ c(HCl), then convert dm³ back to cm³ (× 1000).",
        ],
        strategy: "Titration volume: n(carbonate) → ×2 for HCl → V = n / c",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm6-15",
        question:
          "Ammonium sulfate fertiliser is produced by neutralising sulfuric acid with ammonia: 2NH₃(aq) + H₂SO₄(aq) → (NH₄)₂SO₄(aq). What mass of ammonium sulfate (Mᵣ = 132) can be made from 6.8 g of ammonia (Mᵣ = 17) with excess sulfuric acid?",
        options: ["13.2 g", "52.8 g", "26.4 g", "105.6 g"],
        answerIndex: 2,
        explanation:
          "Moles of NH₃ = 6.8 / 17 = 0.40 mol. From the 2 : 1 equation ratio, 2 mol NH₃ produce 1 mol (NH₄)₂SO₄, so moles of (NH₄)₂SO₄ = 0.40 / 2 = 0.20 mol. Mass = 0.20 × 132 = 26.4 g. Common traps are forgetting to divide by 2 (0.40 × 132 = 52.8 g) or multiplying by 2 instead of dividing (105.6 g).",
        difficulty: "challenge",
        hints: [
          "Calculate moles of NH₃ = 6.8 ÷ 17.",
          "Check the 2 : 1 ratio between NH₃ and (NH₄)₂SO₄ — halve the ammonia moles.",
          "Multiply moles of ammonium sulfate by its Mᵣ (132).",
        ],
        strategy: "Mass → moles → 2 : 1 ratio → product mass",
        guideRef: "Reactions of Acids",
      },
      {
        id: "chem-acids-bases-bm6-16",
        question:
          "100.0 cm³ of 0.200 mol/dm³ silver nitrate solution is mixed with excess aqueous sodium chloride: AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq). What mass of dry silver chloride precipitate (Mᵣ = 143.5) is formed?",
        options: ["1.44 g", "2.87 g", "5.74 g", "28.7 g"],
        answerIndex: 1,
        explanation:
          "Moles of AgNO₃ = 0.200 × (100.0 / 1000) = 0.0200 mol. Since the mole ratio AgNO₃ : AgCl is 1 : 1, moles of AgCl formed = 0.0200 mol. Mass of AgCl = 0.0200 × 143.5 = 2.87 g. Common traps are misplacing the decimal when converting 100 cm³ to dm³ (giving 28.7 g) or mistakenly halving or doubling the 1 : 1 ratio (1.44 g or 5.74 g).",
        difficulty: "challenge",
        hints: [
          "Convert 100.0 cm³ into dm³ by dividing by 1000, then compute n(AgNO₃) = c × V.",
          "Use the 1 : 1 ratio to get n(AgCl), then multiply by Mᵣ = 143.5.",
        ],
        strategy: "Precipitation yield: c × V(dm³) → mole ratio → mass (n × Mᵣ)",
        guideRef: "Preparing Salts and Gas Tests",
      },
      {
        id: "chem-acids-bases-bm6-17",
        question:
          "An unknown white solid oxide X is insoluble in water. When warmed with dilute sulfuric acid, X dissolves to form a colourless solution; when warmed with aqueous sodium hydroxide, X ALSO dissolves to form a colourless solution. Which pair of oxides could X be?",
        options: [
          "MgO or CuO",
          "CO or NO",
          "SO₂ or P₄O₁₀",
          "ZnO or Al₂O₃",
        ],
        answerIndex: 3,
        explanation:
          "Dissolving in BOTH an acid and an alkali is the defining test of an amphoteric oxide. The two standard amphoteric oxides are zinc oxide (ZnO) and aluminium oxide (Al₂O₃), both of which are white insoluble solids that give colourless solutions with H₂SO₄ and NaOH. Common traps are picking basic metal oxides (MgO, CuO — react only with acids), neutral gases (CO, NO), or acidic non-metal oxides (SO₂, P₄O₁₀).",
        difficulty: "challenge",
        hints: [
          "What class of oxide reacts with BOTH acids and alkalis?",
          "Identify the two standard examples of that class.",
        ],
        strategy: "Match dual reactivity (acid AND alkali) to amphoteric oxides ZnO and Al₂O₃",
        guideRef: "Classification of Oxides",
      },
      {
        id: "chem-acids-bases-bm6-18",
        question:
          "A student heats 12.3 g of hydrated magnesium sulfate crystals, MgSO₄·7H₂O (Mᵣ of MgSO₄ = 120; Mᵣ of H₂O = 18), strongly to constant mass. What mass of anhydrous magnesium sulfate remains?",
        options: ["6.00 g", "6.30 g", "11.4 g", "2.46 g"],
        answerIndex: 0,
        explanation:
          "Total Mᵣ of MgSO₄·7H₂O = 120 + (7 × 18) = 246. Moles of MgSO₄·7H₂O = 12.3 / 246 = 0.0500 mol, which leaves 0.0500 mol of anhydrous MgSO₄. Mass of anhydrous MgSO₄ = 0.0500 × 120 = 6.00 g. The biggest student trap is calculating the mass of WATER driven off (0.0500 × 126 = 6.30 g) instead of the anhydrous solid remaining, or subtracting only one water molecule instead of seven (11.4 g).",
        difficulty: "challenge",
        hints: [
          "First find the total Mᵣ of MgSO₄·7H₂O = 120 + (7 × 18) = 246.",
          "Find the moles of hydrated salt: 12.3 ÷ 246.",
          "Carefully read what is asked: multiply moles by 120 (anhydrous MgSO₄), NOT 126 (water).",
        ],
        strategy: "Find moles of hydrated salt using total Mᵣ, then multiply by anhydrous Mᵣ",
        guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
      },
      {
        id: "chem-acids-bases-bm6-19",
        question:
          "In an experiment to determine x in hydrated copper(II) sulfate (CuSO₄·xH₂O), a student stops heating while the solid is still pale blue instead of heating to constant mass until completely white. How does this error affect the calculated value of x?",
        options: [
          "The calculated value of x is too high because the remaining solid has a smaller mass",
          "The calculated value of x is unaffected because the copper-to-sulfate ratio stays fixed",
          "The calculated value of x is too low because not all of the water was driven off",
          "The calculated value of x is too high because water vapour condensed from the flame",
        ],
        answerIndex: 2,
        explanation:
          "Stopping while the solid is still pale blue means some water of crystallisation remains trapped in the crystals. As a result, the measured mass loss (water driven off) is TOO SMALL while the measured mass of 'anhydrous' CuSO₄ is TOO LARGE, making the calculated ratio n(H₂O) ÷ n(CuSO₄) smaller than the true value of 5. A common trap is thinking leftover water makes x too high rather than tracing how the mass-loss subtraction works.",
        difficulty: "challenge",
        hints: [
          "If some water was NOT driven off, is the measured mass loss too large or too small?",
          "Trace both numerator n(H₂O) and denominator n(CuSO₄) in x = n(H₂O) ÷ n(CuSO₄).",
        ],
        strategy: "Trace experimental error through numerator and denominator of x = n(H₂O) / n(salt)",
        guideRef: "Water of Crystallisation: Hydrated and Anhydrous Salts",
      },
      {
        id: "chem-acids-bases-bm6-20",
        question:
          "2.65 g of solid sodium carbonate (Mᵣ = 106) reacts completely with excess dilute nitric acid: Na₂CO₃(s) + 2HNO₃(aq) → 2NaNO₃(aq) + H₂O(l) + CO₂(g). What volume of carbon dioxide gas is collected at room temperature and pressure (molar gas volume = 24 dm³/mol)?",
        options: ["0.30 dm³", "0.60 dm³", "1.20 dm³", "2.40 dm³"],
        answerIndex: 1,
        explanation:
          "Moles of Na₂CO₃ = 2.65 / 106 = 0.0250 mol. From the balanced equation, 1 mol Na₂CO₃ produces 1 mol CO₂, so moles of CO₂ = 0.0250 mol. Volume of CO₂ = 0.0250 × 24 = 0.60 dm³. Common traps are doubling the gas volume (1.20 dm³) or halving it (0.30 dm³) because of the '2' in front of HNO₃ and NaNO₃.",
        difficulty: "challenge",
        hints: [
          "Calculate moles of Na₂CO₃ using moles = 2.65 ÷ 106.",
          "Check the mole ratio between Na₂CO₃ and CO₂ (1 : 1).",
          "Multiply moles of CO₂ by 24 dm³/mol.",
        ],
        strategy: "Mass → moles of carbonate → 1 : 1 ratio to CO₂ → × 24 dm³/mol",
        guideRef: "Reactions of Acids",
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
