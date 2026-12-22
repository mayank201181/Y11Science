import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-organic-bm1-11",
    question:
      "Which fraction obtained from the fractional distillation of crude oil is primarily used as a chemical feedstock for manufacturing plastics?",
    options: [
      "Naphtha (C8–C12, boiling range 75–150 °C)",
      "Kerosene (C10–C16, boiling range 150–250 °C)",
      "Diesel (C14–C20, boiling range 250–350 °C)",
      "Bitumen (C70+, boiling point above 400 °C)",
    ],
    answerIndex: 0,
    explanation:
      "Naphtha (C8–C12, bp 75–150 °C) is the main feedstock used by the chemical industry to produce plastics and other organic chemicals. Students often confuse naphtha with kerosene (jet fuel and heating) or bitumen (road surfacing and roofing).",
    difficulty: "warmup",
    hints: [
      "Recall which fraction sits immediately below gasoline/petrol in the column.",
      "Its carbon chain range is C8–C12 and its boiling range is 75–150 °C.",
    ],
    strategy: "Match each crude oil fraction to its chain length and industrial use",
    guideRef: "Crude Oil and Fractional Distillation",
  },
  {
    id: "chem-organic-bm1-12",
    question:
      "Inside a fractionating column, a hydrocarbon vapour with a boiling point of 210 °C rises from the heated base. What happens to it as it moves upwards?",
    options: [
      "It decomposes chemically into shorter alkenes before reaching the top tray",
      "It remains a vapour and leaves the top of the column as refinery gas",
      "It solidifies immediately at the 350 °C base and collects with bitumen",
      "It condenses into liquid kerosene when it reaches a tray near 210 °C",
    ],
    answerIndex: 3,
    explanation:
      "A fractionating column is hottest at the bottom (~350 °C) and coolest at the top (~25 °C), so rising vapours condense at the tray matching their boiling point; 210 °C falls inside the kerosene range (150–250 °C). A common trap is thinking fractional distillation breaks covalent bonds chemically (that is cracking, not distillation).",
    difficulty: "core",
    hints: [
      "Track what happens to a vapour as it rises into progressively cooler trays.",
      "Check which crude oil fraction has a boiling range covering 210 °C.",
    ],
    strategy: "Match boiling point to tray temperature in the column",
    guideRef: "Crude Oil and Fractional Distillation",
  },
  {
    id: "chem-organic-bm1-13",
    question:
      "Why does gasoline (C5–C10) boil at a much lower temperature than fuel oil (C20–C70)?",
    options: [
      "Gasoline molecules contain weaker C–H and C–C covalent bonds that break easily",
      "Fuel oil contains ionic bonds between long chains that need more heat to overcome",
      "Gasoline molecules have less surface area, giving weaker dispersion forces between molecules",
      "Gasoline molecules are unsaturated and therefore cannot attract neighbouring molecules",
    ],
    answerIndex: 2,
    explanation:
      "Boiling a hydrocarbon overcomes intermolecular dispersion forces between molecules, not covalent bonds within them; shorter gasoline molecules have a smaller surface area, so their dispersion forces are weaker and need less energy to overcome. A frequent student mistake is claiming that covalent bonds break during boiling.",
    difficulty: "core",
    hints: [
      "Decide whether boiling breaks bonds inside molecules or forces between molecules.",
      "Relate hydrocarbon chain length and surface area to the strength of dispersion forces.",
    ],
    strategy: "Link boiling point to intermolecular forces, never covalent bond breaking",
    guideRef: "Crude Oil and Fractional Distillation",
  },
  {
    id: "chem-organic-bm1-14",
    question:
      "Two consecutive members of a homologous series differ by one –CH₂– unit. By how much does the relative molecular mass (Mr) increase from one member to the next? (Ar: C = 12, H = 1)",
    options: ["14", "12", "13", "16"],
    answerIndex: 0,
    explanation:
      "Adding one –CH₂– unit adds one carbon atom (12) and two hydrogen atoms (2 × 1), giving an Mr increase of 14 between successive members (for example, CH₄ = 16 to C₂H₆ = 30). Students sometimes forget the two hydrogen atoms and answer 12, or add only one hydrogen to get 13.",
    difficulty: "warmup",
    hints: [
      "Sum the relative atomic masses of the atoms in a single –CH₂– group.",
      "Include one carbon atom (12) plus two hydrogen atoms (2 × 1).",
    ],
    strategy: "Calculate the mass of the –CH₂– homologous increment",
    guideRef: "Homologous Series and Alkanes",
  },
  {
    id: "chem-organic-bm1-15",
    question:
      "Alkanes do not react with dilute acids, alkalis or bromine water at room temperature. Which explanation best accounts for this low reactivity?",
    options: [
      "Their molecules are too heavy to collide frequently at room temperature",
      "Their C–C and C–H single bonds are strong and non-polar",
      "Their outer electron shells are ionic and repel incoming reagent molecules",
      "Their carbon atoms already form four double bonds with hydrogen atoms",
    ],
    answerIndex: 1,
    explanation:
      "Alkanes are saturated hydrocarbons whose C–C and C–H single covalent bonds are strong and non-polar, offering no reactive functional group for reagents to attack under normal conditions. Students often wrongly blame molecular mass or claim alkanes are ionic when both alkanes and alkenes are simple covalent molecules.",
    difficulty: "core",
    hints: [
      "Consider the type and polarity of the covalent bonds inside alkane molecules.",
      "Ask whether alkanes contain any double bonds or polar functional groups.",
    ],
    strategy: "Relate alkane inertness to strong, non-polar single bonds",
    guideRef: "Homologous Series and Alkanes",
  },
  {
    id: "chem-organic-bm1-16",
    question:
      "When methane reacts with chlorine in ultraviolet light, what is the exact role of the UV radiation in initiating the reaction?",
    options: [
      "It heats the methane until all four C–H bonds break simultaneously into carbon",
      "It ionises chlorine gas into Cl⁻ anions that add across methane bonds",
      "It acts as a permanent catalyst that stays bonded to chloromethane molecules",
      "It splits chlorine molecules into reactive chlorine free radicals (Cl₂ → 2Cl•)",
    ],
    answerIndex: 3,
    explanation:
      "Halogenation of alkanes is a free-radical chain reaction initiated when UV light supplies energy to split Cl₂ molecules into chlorine free radicals (Cl₂ → 2Cl•). A common trap is confusing free radicals with chloride ions (Cl⁻) or thinking UV light breaks all the C–H bonds in methane directly.",
    difficulty: "core",
    hints: [
      "Recall which covalent bond is broken first in photochemical substitution.",
      "The reaction proceeds by a free-radical chain mechanism, not via ions.",
    ],
    strategy: "Identify the UV initiation step Cl₂ → 2Cl•",
    guideRef: "Homologous Series and Alkanes",
  },
  {
    id: "chem-organic-bm1-17",
    question:
      "Butane and 2-methylpropane both have the molecular formula C₄H₁₀, yet 2-methylpropane boils at a lower temperature than butane. What explains this difference?",
    options: [
      "2-methylpropane has a smaller relative molecular mass than straight-chain butane",
      "2-methylpropane contains fewer C–H single bonds than straight-chain butane",
      "2-methylpropane is more compact, so it has weaker dispersion forces between molecules",
      "2-methylpropane is an unsaturated alkene whereas butane is a saturated alkane",
    ],
    answerIndex: 2,
    explanation:
      "Both isomers have the exact same formula (C₄H₁₀) and the same Mr, but branching makes 2-methylpropane more compact with less surface contact between molecules, weakening dispersion forces and lowering its boiling point. Students often mistakenly think the branched isomer has a different mass or fewer hydrogen atoms.",
    difficulty: "core",
    hints: [
      "Both compounds have molecular formula C₄H₁₀, so their Mr values are identical.",
      "Compare how closely straight chains versus compact branched molecules can pack and attract.",
    ],
    strategy: "Connect molecular branching to reduced surface contact and weaker dispersion forces",
    guideRef: "Naming, Formulae and Structural Isomerism",
  },
  {
    id: "chem-organic-bm1-18",
    question:
      "Propane (C₃H₈) burns completely in excess oxygen according to: C₃H₈ + aO₂ → bCO₂ + cH₂O. Which set of coefficients (a, b, c) balances this equation?",
    options: [
      "a = 5, b = 3, c = 4",
      "a = 4, b = 3, c = 4",
      "a = 7, b = 3, c = 8",
      "a = 5, b = 3, c = 8",
    ],
    answerIndex: 0,
    explanation:
      "Balancing carbon gives b = 3 (3CO₂) and balancing hydrogen gives c = 4 (4H₂O, since 4 × 2 = 8 H). Total oxygen atoms on the right = (3 × 2) + 4 = 10, so a = 10 ÷ 2 = 5. A frequent trap is setting c = 8 by forgetting each H₂O molecule already contains two hydrogen atoms.",
    difficulty: "challenge",
    hints: [
      "Balance C first (3 carbons → 3CO₂), then H (8 hydrogens → 4H₂O).",
      "Count the total oxygen atoms in 3CO₂ and 4H₂O, then divide by 2 for O₂.",
    ],
    strategy: "Balance combustion in the strict order C → H → O",
    guideRef: "Homologous Series and Alkanes",
  },
  {
    id: "chem-organic-bm1-19",
    question:
      "When methane burns in a severely restricted supply of air, a smoky yellow flame deposits black soot (carbon) and water. Which balanced equation represents this reaction?",
    options: [
      "CH₄ + 2O₂ → C + 2H₂O",
      "2CH₄ + O₂ → 2C + 4H₂O",
      "CH₄ + O₂ → CO + 2H₂O",
      "CH₄ + O₂ → C + 2H₂O",
    ],
    answerIndex: 3,
    explanation:
      "In CH₄ + O₂ → C + 2H₂O, every element balances: 1 C = 1 C, 4 H = 4 H, and 2 O = 2 O. Students often choose CH₄ + 2O₂ → C + 2H₂O out of habit from complete combustion, leaving two extra oxygen atoms unaccounted for on the left.",
    difficulty: "challenge",
    hints: [
      "The products stated in the stem are solid carbon (C) and water (H₂O), not CO.",
      "Count carbon, hydrogen and oxygen atoms on both sides of each candidate equation.",
    ],
    strategy: "Verify atom counts on both sides for incomplete combustion to soot",
    guideRef: "Homologous Series and Alkanes",
  },
  {
    id: "chem-organic-bm1-20",
    question: "Which pair of organic compounds are structural isomers of each other?",
    options: [
      "CH₃CH₂CH₃ and CH₃CH₂CH₂CH₃",
      "CH₃CH₂CH₂CH₃ and CH₃CH(CH₃)CH₃",
      "CH₃CH₂CH₂CH₃ and CH₂=CHCH₂CH₃",
      "CH₃CH₂CH₃ and CH₃CH=CH₂",
    ],
    answerIndex: 1,
    explanation:
      "Structural isomers must have the exact same molecular formula but different structural arrangements: both butane (CH₃CH₂CH₂CH₃) and 2-methylpropane (CH₃CH(CH₃)CH₃) are C₄H₁₀. A common misconception is pairing an alkane with an alkene of the same carbon count (like C₄H₁₀ and C₄H₈), which have different numbers of hydrogen atoms.",
    difficulty: "challenge",
    hints: [
      "Count the total C and H atoms in each compound to find a pair with identical molecular formulae.",
      "Check that the matching pair has the atoms connected in two different ways.",
    ],
    strategy: "Test isomers with two checks: identical molecular formula, different connectivity",
    guideRef: "Naming, Formulae and Structural Isomerism",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-organic-bm2-11",
    question:
      "Ethene gas reacts with hydrogen bromide (HBr) in an addition reaction. What is the single organic product formed?",
    options: [
      "1,2-dibromoethane (BrCH₂CH₂Br)",
      "Bromoethene (CH₂=CHBr)",
      "Bromoethane (CH₃CH₂Br)",
      "Ethane (CH₃CH₃)",
    ],
    answerIndex: 2,
    explanation:
      "In hydrohalogenation, the C=C double bond opens and H adds to one carbon while Br adds to the other: H₂C=CH₂ + HBr → CH₃CH₂Br (bromoethane). Students often confuse adding HBr with adding Br₂, which would produce 1,2-dibromoethane instead.",
    difficulty: "warmup",
    hints: [
      "Break the C=C double bond into a single bond and add one atom from HBr to each carbon.",
      "Count how many bromine atoms are present in one molecule of HBr.",
    ],
    strategy: "Add one piece of the reagent (H and Br) to each carbon of the C=C",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
  {
    id: "chem-organic-bm2-12",
    question:
      "Why is a number included in the names but-1-ene and but-2-ene, whereas no number is needed in the name propene?",
    options: [
      "A four-carbon chain can place the C=C double bond in two different positions",
      "Propene contains two C=C double bonds that cancel out any need for numbering",
      "Propene is a saturated hydrocarbon and therefore has no functional group to locate",
      "But-1-ene has one double bond whereas but-2-ene has two double bonds in its chain",
    ],
    answerIndex: 0,
    explanation:
      "In a four-carbon alkene, the C=C can sit between carbons 1 and 2 (but-1-ene) or between carbons 2 and 3 (but-2-ene), whereas in propene the C=C can only be at the end of the chain, so numbering from the nearer end always gives position 1. A frequent trap is thinking the '2' in but-2-ene means two double bonds rather than the position of one double bond.",
    difficulty: "warmup",
    hints: [
      "Try drawing all possible positions for a single C=C bond in a 3-carbon chain versus a 4-carbon chain.",
      "Remember that the number indicates the carbon position where the double bond starts, not how many double bonds exist.",
    ],
    strategy: "Distinguish locant numbers (position) from multiplier prefixes (di-, tri-)",
    guideRef: "Naming, Formulae and Structural Isomerism",
  },
  {
    id: "chem-organic-bm2-13",
    question:
      "A student tests an alkane and an alkene with orange bromine water. Why should this test be carried out in the dark (or away from strong UV light)?",
    options: [
      "UV light prevents alkenes from undergoing addition reactions across their C=C bond",
      "Bromine water decomposes instantly into colourless water when exposed to any light",
      "Alkenes can only react with bromine water when ultraviolet radiation initiates free radicals",
      "In UV light, alkanes slowly undergo substitution with bromine and could decolourise it",
    ],
    answerIndex: 3,
    explanation:
      "Alkenes rapidly decolourise bromine water in the dark via addition across C=C, whereas alkanes do not react in the dark; however, in UV light alkanes slowly undergo free-radical substitution with bromine, which would also fade the colour and spoil the test. Students often mix up the reaction conditions and wrongly think alkenes need UV light.",
    difficulty: "core",
    hints: [
      "Recall what happens when an alkane meets a halogen in the presence of UV light.",
      "Ask which compound reacts in the dark and which requires UV light to react.",
    ],
    strategy: "Contrast dark addition (alkenes) with UV-initiated substitution (alkanes)",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
  {
    id: "chem-organic-bm2-14",
    question:
      "Apart from catalytic cracking over hot silica/alumina, oil refineries also use steam cracking to break long-chain alkanes. What conditions are used in steam cracking?",
    options: [
      "Low temperature around 30 °C with yeast and liquid water",
      "Very high temperature mixed with steam, without a solid catalyst",
      "Moderate temperature around 150 °C with a nickel catalyst and steam",
      "Room temperature with ultraviolet light and concentrated phosphoric acid",
    ],
    answerIndex: 1,
    explanation:
      "Steam cracking breaks long-chain alkanes by heating them to a very high temperature together with steam, requiring no solid catalyst. A common trap is confusing steam cracking with the hydration of ethene (phosphoric acid, ~300 °C, 60 atm) or hydrogenation (nickel, ~150 °C) simply because steam is mentioned.",
    difficulty: "core",
    hints: [
      "Breaking strong C–C bonds without a catalyst requires extreme thermal energy.",
      "Do not confuse cracking hydrocarbons with adding steam to ethene to make ethanol.",
    ],
    strategy: "Keep refinery conditions separate: catalytic cracking, steam cracking, hydration and hydrogenation",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
  {
    id: "chem-organic-bm2-15",
    question:
      "Propene (CH₂=CH–CH₃) is bubbled through bromine water. Which structural formula represents the organic product?",
    options: [
      "CH₂Br–CH₂–CH₂Br",
      "CH₃–CHBr–CH₃",
      "CH₂Br–CHBr–CH₃",
      "CHBr=CH–CH₃",
    ],
    answerIndex: 2,
    explanation:
      "When Br₂ adds across the C=C double bond of propene (CH₂=CH–CH₃), one bromine atom bonds to carbon 1 and the other bonds to carbon 2, forming CH₂Br–CHBr–CH₃ (1,2-dibromopropane). A common error is placing the two bromine atoms at opposite ends of the 3-carbon chain (CH₂Br–CH₂–CH₂Br) instead of on the two carbons that formed the double bond.",
    difficulty: "core",
    hints: [
      "Locate the two carbons joined by the C=C double bond in CH₂=CH–CH₃.",
      "Each of those two adjacent carbons receives one bromine atom; the –CH₃ end stays unchanged.",
    ],
    strategy: "Add bromine atoms strictly to the two carbons of the original C=C bond",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
  {
    id: "chem-organic-bm2-16",
    question:
      "Propene gas (C₃H₆) is passed with hydrogen gas over a nickel catalyst at 150 °C. Which product is formed and what happens to the carbon–carbon bonding?",
    options: [
      "Propanol (C₃H₇OH) forms as hydrogen atoms insert into the carbon chain",
      "Ethene (C₂H₄) forms as hydrogen cracks a carbon atom off the propene chain",
      "Propyne (C₃H₄) forms as hydrogen removes atoms to create a triple bond",
      "Propane (C₃H₈) forms as the C=C double bond opens into a C–C single bond",
    ],
    answerIndex: 3,
    explanation:
      "Hydrogenation (H₂, nickel catalyst, ~150 °C) adds two hydrogen atoms across the C=C double bond, converting unsaturated propene (C₃H₆) into saturated propane (C₃H₈) with only C–C single bonds. Students sometimes confuse hydrogenation (adding H₂ to give an alkane) with hydration (adding H₂O to give an alcohol).",
    difficulty: "core",
    hints: [
      "Adding H₂ across a C=C double bond increases the hydrogen count by 2.",
      "An unsaturated alkene becomes the corresponding saturated alkane with the same number of carbons.",
    ],
    strategy: "Hydrogenation saturates an alkene: CₙH₂ₙ + H₂ → CₙH₂ₙ₊₂",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
  {
    id: "chem-organic-bm2-17",
    question:
      "One molecule of dodecane (C₁₂H₂₆) is cracked to form one molecule of hexane (C₆H₁₄) and several molecules of ethene (C₂H₄). How many molecules of ethene are formed?",
    options: [
      "3 molecules of ethene",
      "2 molecules of ethene",
      "4 molecules of ethene",
      "6 molecules of ethene",
    ],
    answerIndex: 0,
    explanation:
      "Subtracting hexane (C₆H₁₄) from dodecane (C₁₂H₂₆) leaves 6 carbon atoms and 12 hydrogen atoms, which makes 6 ÷ 2 = 3 molecules of ethene (3C₂H₄: 6 C and 12 H). A common mistake is dividing 12 carbons by 2 directly to get 6, forgetting that 6 carbons are already used in hexane.",
    difficulty: "challenge",
    hints: [
      "Subtract the C and H atoms of hexane (C₆H₁₄) from dodecane (C₁₂H₂₆).",
      "Divide the remaining C and H atoms by the formula of one ethene molecule (C₂H₄).",
    ],
    strategy: "Use atom conservation: reactant atoms minus known product atoms = remaining products",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
  {
    id: "chem-organic-bm2-18",
    question: "Which structural formula correctly represents but-2-ene?",
    options: [
      "CH₂=CH–CH₂–CH₃",
      "CH₃–CH=CH–CH₃",
      "CH₂=CH–CH=CH₂",
      "CH₃–CH₂–CH₂–CH₃",
    ],
    answerIndex: 1,
    explanation:
      "But-2-ene has 4 carbon atoms ('but-') and a single C=C double bond starting at carbon 2, i.e. between carbons 2 and 3: CH₃–CH=CH–CH₃. Students frequently fall for CH₂=CH–CH=CH₂ by misreading '2' as two double bonds, or pick CH₂=CH–CH₂–CH₃ which is its positional isomer but-1-ene.",
    difficulty: "challenge",
    hints: [
      "Number the four carbons 1–2–3–4 from left to right.",
      "Place one C=C double bond between carbon 2 and carbon 3, then check every carbon has 4 bonds.",
    ],
    strategy: "Read '-2-ene' as one C=C bond between carbons 2 and 3",
    guideRef: "Naming, Formulae and Structural Isomerism",
  },
  {
    id: "chem-organic-bm2-19",
    question:
      "When hexadecane (C₁₆H₃₄) undergoes thermal cracking, one possible equation is: C₁₆H₃₄ → C₈H₁₈ + C₃H₆ + X. What is the molecular formula and homologous series of X?",
    options: [
      "C₅H₁₂, an alkane",
      "C₅H₁₀, an alkane",
      "C₄H₈, an alkene",
      "C₅H₁₀, an alkene",
    ],
    answerIndex: 3,
    explanation:
      "Conserving atoms gives C = 16 − 8 − 3 = 5 and H = 34 − 18 − 6 = 10, so X is C₅H₁₀, which fits the alkene general formula CₙH₂ₙ. Students often assume that because one alkene (C₃H₆) is already shown, the remaining product must be an alkane (C₅H₁₂), which would break hydrogen conservation.",
    difficulty: "challenge",
    hints: [
      "Calculate the remaining C atoms: 16 − (8 + 3), and remaining H atoms: 34 − (18 + 6).",
      "Match the resulting formula to either CₙH₂ₙ₊₂ (alkane) or CₙH₂ₙ (alkene).",
    ],
    strategy: "Always deduce unknown cracking products by balancing C and H first, then classify",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
  {
    id: "chem-organic-bm2-20",
    question:
      "A 0.25 mol sample of an unknown hydrocarbon reacts completely with 0.25 mol of bromine (Br₂) in the dark with no other product formed. What can be concluded about each molecule of the hydrocarbon?",
    options: [
      "It is a saturated alkane undergoing free-radical substitution with bromine",
      "It is an unsaturated hydrocarbon containing exactly two C=C double bonds",
      "It is an unsaturated hydrocarbon containing exactly one C=C double bond",
      "It is a carboxylic acid neutralising the aqueous bromine water solution",
    ],
    answerIndex: 2,
    explanation:
      "Each C=C double bond reacts with exactly one molecule (1 mol per mol) of Br₂ by addition in the dark; a 0.25 mol : 0.25 mol (1 : 1) molar ratio proves there is exactly one C=C bond per molecule. A common trap is thinking two Br atoms in Br₂ means two C=C bonds are required, when both Br atoms add across a single double bond.",
    difficulty: "challenge",
    hints: [
      "Find the simplest mole ratio between the hydrocarbon and Br₂.",
      "Recall that 1 mol of C=C double bonds adds 1 mol of Br₂ molecules.",
    ],
    strategy: "Use the 1 mol C=C : 1 mol Br₂ ratio to count double bonds",
    guideRef: "Alkenes, Cracking and Addition Reactions",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-organic-bm3-11",
    question:
      "During the manufacture of ethanol by fermentation, the reaction mixture is maintained at about 30 °C rather than heated to 80 °C. Why is 80 °C unsuitable?",
    options: [
      "Glucose turns into solid carbon at 80 °C before any ethanol can be produced",
      "Carbon dioxide dissolves permanently into ethanol above 30 °C and ruins purity",
      "Phosphoric acid catalyst loses its acidity when warmed above body temperature",
      "The enzyme zymase in yeast denatures at high temperatures, stopping fermentation",
    ],
    answerIndex: 3,
    explanation:
      "Fermentation relies on the enzyme zymase inside yeast, which works best at about 30 °C; at 80 °C the enzyme denatures and the yeast is killed, halting ethanol production. A frequent error is confusing fermentation with the industrial hydration of ethene, which uses a phosphoric acid catalyst at 300 °C.",
    difficulty: "warmup",
    hints: [
      "Remember that yeast is a living organism containing a biological catalyst (zymase).",
      "What happens to enzymes when temperatures rise far above 40 °C?",
    ],
    strategy: "Link fermentation's optimum of about 30 °C directly to yeast enzyme activity",
    guideRef: "Alcohols and Ethanol",
  },
  {
    id: "chem-organic-bm3-12",
    question:
      "Why can fermentation of aqueous glucose only produce an ethanol concentration of around 15%, requiring distillation to obtain purer ethanol?",
    options: [
      "Ethanol reacts reversibly with carbon dioxide above 15% to reform glucose",
      "Water evaporates completely once the ethanol concentration reaches 15%",
      "Higher concentrations of ethanol kill the yeast cells, halting the reaction",
      "At 15% ethanol, the mixture solidifies and prevents glucose from dissolving",
    ],
    answerIndex: 2,
    explanation:
      "Ethanol is toxic to yeast above roughly 15% concentration, so the yeast dies and fermentation stops before pure ethanol can form; fractional distillation is then used to concentrate the ethanol. Students often wrongly assume an equilibrium with CO₂ stops the process.",
    difficulty: "core",
    hints: [
      "Think about what effect rising alcohol concentration has on living yeast cells.",
      "Recall why fermentation produces an impure aqueous mixture that must be distilled.",
    ],
    strategy: "Connect the ~15% fermentation ceiling to yeast toxicity",
    guideRef: "Alcohols and Ethanol",
  },
  {
    id: "chem-organic-bm3-13",
    question:
      "Fermentation vessels are fitted with an airlock that allows carbon dioxide to escape while preventing air from entering. Why must air be excluded?",
    options: [
      "Oxygen in air can oxidise the ethanol into ethanoic acid, turning the batch sour",
      "Nitrogen in air reacts rapidly with ethanol to form toxic ammonium salts",
      "Oxygen acts as an inhibitor that permanently poisons the phosphoric acid catalyst",
      "Air cools the fermentation vessel below 0 °C and freezes the aqueous glucose",
    ],
    answerIndex: 0,
    explanation:
      "Fermentation must be anaerobic because oxygen (and bacteria from the air) oxidises ethanol into ethanoic acid (the same process that turns open wine sour into vinegar). A common trap is blaming unreactive nitrogen gas or citing the phosphoric acid catalyst used in hydration rather than fermentation.",
    difficulty: "core",
    hints: [
      "Think about what happens to wine or beer if the bottle is left open to the air.",
      "Which gas in air converts ethanol into vinegar's acid?",
    ],
    strategy: "Connect anaerobic fermentation with preventing oxidation to ethanoic acid",
    guideRef: "Alcohols and Ethanol",
  },
  {
    id: "chem-organic-bm3-14",
    question:
      "Ethanol can be written as C₂H₆O or as CH₃CH₂OH. Which row correctly identifies these two types of formula?",
    options: [
      "C₂H₆O is the displayed formula; CH₃CH₂OH is the molecular formula",
      "C₂H₆O is the structural formula; CH₃CH₂OH is the displayed formula",
      "C₂H₆O is the general formula; CH₃CH₂OH is the empirical formula",
      "C₂H₆O is the molecular formula; CH₃CH₂OH is the structural formula",
    ],
    answerIndex: 3,
    explanation:
      "C₂H₆O gives only the total atom count, making it the molecular formula, whereas CH₃CH₂OH shows how the atoms are grouped (revealing the –OH functional group), making it the structural formula. Students often mistakenly call CH₃CH₂OH a displayed formula, forgetting that a displayed formula must draw every individual atom and every covalent bond as a line.",
    difficulty: "warmup",
    hints: [
      "A molecular formula shows only the total count of each element in one molecule.",
      "A displayed formula must show every single bond as a drawn line — does CH₃CH₂OH do that?",
    ],
    strategy: "Distinguish molecular (totals), structural (groupings) and displayed (all bonds drawn)",
    guideRef: "Naming, Formulae and Structural Isomerism",
  },
  {
    id: "chem-organic-bm3-15",
    question:
      "Extension (beyond 4CH1): Ethanol is warmed with acidified potassium manganate(VII) to make ethanoic acid. What colour change is observed during this oxidation?",
    options: [
      "Orange to colourless",
      "Purple to colourless",
      "Colourless to purple",
      "Blue to brick-red",
    ],
    answerIndex: 1,
    explanation:
      "Acidified potassium manganate(VII) is a deep purple oxidising agent that is reduced to colourless Mn²⁺ ions as it oxidises ethanol to ethanoic acid, giving a purple to colourless change. Students frequently fall for orange to colourless, which is the bromine water test for alkenes rather than manganate(VII) oxidation.",
    difficulty: "core",
    hints: [
      "Recall the characteristic colour of potassium manganate(VII) solution before reaction.",
      "Do not confuse this oxidising agent with orange bromine water.",
    ],
    strategy: "Memorise reagent colour changes: KMnO₄ (purple → colourless) vs Br₂(aq) (orange → colourless)",
    guideRef: "Carboxylic Acids",
  },
  {
    id: "chem-organic-bm3-16",
    question:
      "Ethanoic acid is classified as a weak acid. Which equation and description correctly represent its behaviour in aqueous solution?",
    options: [
      "CH₃COOH → CH₃COO⁻ + H⁺; every acid molecule completely ionises in water",
      "CH₃COOH ⇌ CH₃CO⁺ + OH⁻; hydroxide ions are released into the solution",
      "CH₃COOH ⇌ CH₃COO⁻ + H⁺; only a small proportion of molecules ionise",
      "CH₃COOH + H₂O → C₂H₅OH + O₂; water reduces the acid back to ethanol",
    ],
    answerIndex: 2,
    explanation:
      "A weak acid partially ionises in water in a reversible equilibrium: CH₃COOH ⇌ CH₃COO⁻ + H⁺, leaving most molecules intact. A common misconception is thinking ethanoic acid releases OH⁻ ions because its formula ends in –COOH, or using a one-way arrow implying complete ionisation like a strong acid.",
    difficulty: "core",
    hints: [
      "All acids release H⁺ ions in water, never OH⁻ ions.",
      "Weak acids ionise only partially, so they are written with a reversible ⇌ arrow.",
    ],
    strategy: "Weak acid = partial ionisation with a reversible arrow releasing H⁺",
    guideRef: "Carboxylic Acids",
  },
  {
    id: "chem-organic-bm3-17",
    question:
      "Magnesium ribbon is added to dilute ethanoic acid. Bubbles of gas form and the magnesium dissolves. Which balanced equation represents this reaction?",
    options: [
      "2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂",
      "CH₃COOH + Mg → CH₃COOMg + H₂",
      "2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂O",
      "CH₃COOH + Mg → CH₃COOMg + CO₂",
    ],
    answerIndex: 0,
    explanation:
      "Acid + metal → salt + hydrogen. Because Mg forms a 2+ ion (Mg²⁺) and ethanoate is 1− (CH₃COO⁻), the salt is (CH₃COO)₂Mg, requiring two ethanoic acid molecules: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂. Students often forget Mg's 2+ charge and write CH₃COOMg, or confuse the gas with CO₂ (which comes from carbonates).",
    difficulty: "core",
    hints: [
      "Acid plus a reactive metal gives a salt and hydrogen gas (H₂).",
      "Balance charges for the salt: magnesium is Mg²⁺ while the ethanoate ion is CH₃COO⁻.",
    ],
    strategy: "Check ion charges (Mg²⁺ needs two CH₃COO⁻) and remember metal + acid → H₂",
    guideRef: "Carboxylic Acids",
  },
  {
    id: "chem-organic-bm3-18",
    question:
      "Methanol (CH₃OH) is warmed with propanoic acid (C₂H₅COOH) and a few drops of concentrated sulfuric acid. What is the name of the ester produced?",
    options: [
      "Propyl methanoate",
      "Ethyl propanoate",
      "Propanyl methanoate",
      "Methyl propanoate",
    ],
    answerIndex: 3,
    explanation:
      "Esters are named with the alkyl group from the alcohol first (methanol → methyl) followed by the -anoate group from the carboxylic acid (propanoic acid → propanoate), giving methyl propanoate. The classic exam trap is reversing the two parts to write propyl methanoate.",
    difficulty: "challenge",
    hints: [
      "Identify which reactant is the alcohol and which is the carboxylic acid.",
      "Rule: (alcohol stem + -yl) first, then (acid stem + -anoate) second.",
    ],
    strategy: "Name esters as alcohol-yl followed by acid-anoate",
    guideRef: "Carboxylic Acids",
  },
  {
    id: "chem-organic-bm3-19",
    question:
      "Dilute ethanoic acid is neutralised by aqueous sodium hydroxide. Which products are formed in this reaction?",
    options: [
      "Sodium ethanoate (CH₃COONa) and hydrogen (H₂)",
      "Sodium ethanoate (CH₃COONa) and water (H₂O)",
      "Ethyl sodium (C₂H₅Na) and carbon dioxide (CO₂)",
      "Sodium methanoate (HCOONa) and water (H₂O)",
    ],
    answerIndex: 1,
    explanation:
      "Neutralisation follows acid + base → salt + water: CH₃COOH + NaOH → CH₃COONa (sodium ethanoate) + H₂O. Students often confuse base neutralisation with acid + metal (which releases hydrogen gas) or drop a carbon atom to write sodium methanoate.",
    difficulty: "challenge",
    hints: [
      "Apply the general neutralisation equation: acid + alkali → salt + water.",
      "Keep the two-carbon ethanoate ion (CH₃COO⁻) intact when pairing it with Na⁺.",
    ],
    strategy: "Match acid reactions: + metal → H₂, + base → H₂O, + carbonate → H₂O + CO₂",
    guideRef: "Carboxylic Acids",
  },
  {
    id: "chem-organic-bm3-20",
    question:
      "Methanol (CH₃OH) burns completely in excess oxygen: 2CH₃OH + xO₂ → 2CO₂ + 4H₂O. What is the value of x?",
    options: ["2", "4", "3", "6"],
    answerIndex: 2,
    explanation:
      "The products contain (2 × 2) + 4 = 8 oxygen atoms, and the two CH₃OH molecules on the left already supply 2 oxygen atoms, leaving 8 − 2 = 6 oxygen atoms to come from O₂; therefore x = 6 ÷ 2 = 3. The biggest student trap is forgetting the oxygen atoms inside methanol and calculating 8 ÷ 2 = 4.",
    difficulty: "challenge",
    hints: [
      "Total the oxygen atoms on the product side: 2CO₂ gives 4 O and 4H₂O gives 4 O.",
      "Subtract the 2 oxygen atoms already contained inside 2CH₃OH before dividing by 2.",
    ],
    strategy: "Always subtract the oxygen already inside an alcohol before solving for O₂",
    guideRef: "Alcohols and Ethanol",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-organic-bm4-11",
    question:
      "PTFE (poly(tetrafluoroethene)) is an addition polymer used as a non-stick coating. Which monomer and repeat unit correctly describe PTFE?",
    options: [
      "Monomer CF₃–CF₃; repeat unit –(CF₂–CF₂)ₙ–",
      "Monomer CF₂=CF₂; repeat unit –(CF=CF)ₙ–",
      "Monomer CF₂=CF₂; repeat unit –(CF₂–CF₂)ₙ–",
      "Monomer CH₂=CHF; repeat unit –(CH₂–CHF)ₙ–",
    ],
    answerIndex: 2,
    explanation:
      "Tetrafluoroethene (CF₂=CF₂) has four fluorine atoms around a C=C double bond; during addition polymerisation the double bond opens into a single bond to give the repeat unit –(CF₂–CF₂)ₙ–. A common error is keeping the C=C double bond inside the repeat unit or starting from saturated CF₃–CF₃.",
    difficulty: "warmup",
    hints: [
      "'Tetrafluoroethene' means an ethene skeleton with all four H atoms replaced by F atoms.",
      "Inside the polymer repeat unit, the C=C double bond has opened into a C–C single bond.",
    ],
    strategy: "Monomer keeps C=C; addition polymer repeat unit replaces C=C with C–C and trailing bonds",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-12",
    question:
      "Poly(styrene) is manufactured by addition polymerisation of phenylethene (C₆H₅–CH=CH₂). Which structure represents the repeat unit of poly(styrene)?",
    options: [
      "–(CH(C₆H₅)–CH₂)ₙ–",
      "–(C₆H₅–CH=CH₂)ₙ–",
      "–(CH₂–CH₂–C₆H₅)ₙ–",
      "–(C₆H₄–CH₂–CH₂)ₙ–",
    ],
    answerIndex: 0,
    explanation:
      "Only the two carbons of the C=C double bond enter the main polymer backbone, while the phenyl group (–C₆H₅) hangs off the first backbone carbon as a side branch: –(CH(C₆H₅)–CH₂)ₙ–. Students often make the mistake of putting the C₆H₅ ring inside the linear backbone or leaving the C=C double bond intact.",
    difficulty: "warmup",
    hints: [
      "Identify the two carbons joined by C=C — only those two carbons form the repeat-unit backbone.",
      "Treat the –C₆H₅ group as a side branch attached to the –CH– carbon.",
    ],
    strategy: "Keep only the two C=C carbons in the polymer backbone; hang all other groups as branches",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-13",
    question:
      "Nylon is a synthetic polyamide produced by condensation polymerisation. Which pair of monomers and which linkage are involved in forming nylon?",
    options: [
      "A diol and a dicarboxylic acid, forming an ester link (–COO–)",
      "Ethene and ammonia, forming a carbon–carbon single bond (–C–C–)",
      "A diamine and a diol, forming a hydroxyl link (–O–H–)",
      "A diamine and a dicarboxylic acid, forming an amide link (–CO–NH–)",
    ],
    answerIndex: 3,
    explanation:
      "Nylon (a polyamide) is formed when a diamine reacts with a dicarboxylic acid, producing –CO–NH– amide links and eliminating a water molecule at each join. Students frequently mix up nylon (polyamide from diamine + dicarboxylic acid) with PET/Terylene (polyester from diol + dicarboxylic acid).",
    difficulty: "core",
    hints: [
      "Notice the word 'polyamide' — it tells you the linkage is an amide link (–CO–NH–).",
      "Which monomer supplies the –NH₂ nitrogen groups that pair with a dicarboxylic acid?",
    ],
    strategy: "Pair nylon = polyamide (diamine + diacid) vs PET = polyester (diol + diacid)",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-14",
    question:
      "PET (Terylene) is a polyester used to make drinks bottles and clothing fibres. Which monomers react to form PET and what small molecule is eliminated?",
    options: [
      "A diamine and a dicarboxylic acid, eliminating water (H₂O)",
      "A diol and a dicarboxylic acid, eliminating water (H₂O)",
      "Chloroethene monomers, eliminating hydrogen chloride (HCl)",
      "Propene monomers, eliminating no small-molecule by-product",
    ],
    answerIndex: 1,
    explanation:
      "PET (Terylene) is a polyester made by condensation polymerisation of a diol (two –OH groups) and a dicarboxylic acid (two –COOH groups), forming ester links and eliminating water at each join. A common trap is confusing PET with nylon (which uses a diamine instead of a diol) or thinking addition monomers eliminate HCl.",
    difficulty: "core",
    hints: [
      "Esters form from an alcohol plus a carboxylic acid, eliminating water.",
      "To make a long polyester chain, both the alcohol and the acid need two functional groups each.",
    ],
    strategy: "Extend esterification (alcohol + acid → ester + H₂O) to diol + dicarboxylic acid",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-15",
    question:
      "When drawing the repeat unit of an addition polymer, why are single covalent bonds drawn extending outwards through the square brackets on both sides?",
    options: [
      "To show that each repeat unit is covalently bonded to neighbouring units along the chain",
      "To show that the carbon atoms at both ends still carry unreacted C=C double bonds",
      "To show that hydrogen atoms have been removed to form negatively charged polymer ions",
      "To show that water molecules attach to both ends during addition polymerisation",
    ],
    answerIndex: 0,
    explanation:
      "The trailing bonds crossing the square brackets show that the repeat unit is not a separate molecule, but links covalently to identical repeat units extending along a very long polymer chain. Students often forget these trailing bonds in exams, accidentally drawing an unstable fragment with three-bonded carbons.",
    difficulty: "core",
    hints: [
      "Count how many bonds each carbon in –CH₂–CH₂– would have if the trailing lines were missing.",
      "Remember that a polymer is one continuous chain made of n joined repeat units.",
    ],
    strategy: "Check every carbon in a repeat unit has 4 bonds, including the continuation bonds",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-16",
    question:
      "Modern waste-to-energy plants incinerate waste plastics with gas-scrubbing equipment. What is the main advantage of this method, and what major environmental concern still remains?",
    options: [
      "It turns plastics back into crude oil fractions, but consumes large amounts of electricity",
      "It makes the remaining ash biodegradable, but prevents any heat from being generated",
      "It recovers useful energy and reduces landfill volume, but still releases carbon dioxide",
      "It releases zero greenhouse gases during burning, but requires plastics to be hand-sorted",
    ],
    answerIndex: 2,
    explanation:
      "Incinerating plastics with energy recovery generates electricity or heat and sharply cuts landfill volume, while scrubbers remove acidic gases; however, burning carbon-based polymers still emits carbon dioxide (a greenhouse gas). Students often overlook that gas scrubbers target toxic/acidic gases like HCl but do not stop CO₂ formation.",
    difficulty: "core",
    hints: [
      "What useful output does a 'waste-to-energy' incinerator recover from burning plastics?",
      "What greenhouse gas is inevitably produced whenever carbon-containing plastics are burned?",
    ],
    strategy: "Evaluate plastic disposal methods by pairing one clear benefit with one drawback",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-17",
    question:
      "A sample of poly(propene), –(CH₂–CH(CH₃))ₙ–, has an average relative molecular mass of 63 000. What is the value of n? (Ar: C = 12, H = 1)",
    options: ["2250", "1750", "3000", "1500"],
    answerIndex: 3,
    explanation:
      "The repeat unit –CH₂–CH(CH₃)– has formula C₃H₆, giving Mr = (3 × 12) + (6 × 1) = 42; therefore n = 63 000 ÷ 42 = 1500. Common traps are dividing by 28 (using ethene's Mr to get 2250) or dividing by 36 (forgetting the 6 hydrogen atoms to get 1750).",
    difficulty: "challenge",
    hints: [
      "First calculate the relative formula mass of one propene repeat unit (C₃H₆).",
      "Divide the polymer's relative molecular mass (63 000) by the mass of one repeat unit (42).",
    ],
    strategy: "Use n = Mr(polymer) ÷ Mr(repeat unit), counting every atom including branches",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-18",
    question:
      "A section of an addition polymer chain has the structure –CH(CH₃)–CH(CH₃)–CH(CH₃)–CH(CH₃)–. Which alkene is the monomer?",
    options: [
      "But-1-ene (CH₂=CH–CH₂–CH₃)",
      "But-2-ene (CH₃–CH=CH–CH₃)",
      "Propene (CH₂=CH–CH₃)",
      "Ethene (CH₂=CH₂)",
    ],
    answerIndex: 1,
    explanation:
      "Isolating a two-carbon backbone repeat unit gives –CH(CH₃)–CH(CH₃)–; restoring the C=C double bond between those two carbons yields CH₃–CH=CH–CH₃ (but-2-ene). Students often misread the CH₃ side groups and guess propene (which has alternating –CH₂– and –CH(CH₃)– units) or but-1-ene (which has a –CH₂–CH(C₂H₅)– repeat unit).",
    difficulty: "challenge",
    hints: [
      "Mark off two adjacent backbone carbons to find the shortest repeat unit.",
      "Notice that BOTH carbons in the two-carbon repeat unit carry a –CH₃ branch, then restore the C=C.",
    ],
    strategy: "Slice a two-carbon repeat unit and reinsert the C=C between those two carbons",
    guideRef: "Addition Polymerisation and Plastics",
  },
  {
    id: "chem-organic-bm4-19",
    question:
      "Four unlabelled liquids are hexane, hex-1-ene, ethanol and ethanoic acid. A student adds aqueous sodium carbonate to each liquid. Which liquid causes effervescence of a colourless gas?",
    options: [
      "Ethanoic acid only, because its –COOH group reacts with carbonates to release CO₂",
      "Hex-1-ene only, because its C=C double bond reacts with carbonates to release CO₂",
      "Ethanol and ethanoic acid, because both contain an –OH group that reacts with carbonates",
      "Ethanol only, because alcohols react rapidly with carbonates to form esters and CO₂",
    ],
    answerIndex: 0,
    explanation:
      "Only carboxylic acids like ethanoic acid (–COOH) react with carbonates to produce a salt, water and carbon dioxide gas (effervescence). A classic student trap is thinking ethanol also reacts with sodium carbonate because it contains an –OH group, when in fact alcohols are neutral and do not fizz with carbonates.",
    difficulty: "challenge",
    hints: [
      "Recall which homologous series behaves as an acid and reacts with metal carbonates.",
      "Check whether the –OH group in alcohols behaves as an acid with sodium carbonate.",
    ],
    strategy: "Use sodium carbonate fizzing as a selective test for carboxylic acids (–COOH)",
    guideRef: "Carboxylic Acids",
  },
  {
    id: "chem-organic-bm4-20",
    question:
      "Ethanoic acid can be made industrially starting from long-chain alkanes in crude oil via: long-chain alkane → ethene → ethanol → ethanoic acid. Which sequence of reaction types is used?",
    options: [
      "Fractional distillation → fermentation → esterification",
      "Cracking → hydrogenation → neutralisation",
      "Cracking → hydration → oxidation",
      "Substitution → hydration → polymerisation",
    ],
    answerIndex: 2,
    explanation:
      "Breaking a long-chain alkane into ethene is cracking; reacting ethene with steam to form ethanol is hydration; converting ethanol to ethanoic acid is oxidation. Students often confuse hydration (adding H₂O to make ethanol) with hydrogenation (adding H₂ to make ethane) or mix up cracking with physical fractional distillation.",
    difficulty: "challenge",
    hints: [
      "Name each individual transformation: alkane → alkene, alkene → alcohol, alcohol → carboxylic acid.",
      "Distinguish hydration (adding water/steam) from hydrogenation (adding hydrogen gas).",
    ],
    strategy: "Map multi-step organic routes one functional-group change at a time",
    guideRef: "Alcohols and Ethanol",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-organic-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Naming, structural isomerism, crude oil fractions, alkanes, cracking and alkene reactions.",
    questions: [
      {
        id: "chem-organic-bm5-01",
        question:
          "An organic compound is a straight-chain alkane with 6 carbon atoms. What are its name and molecular formula?",
        options: [
          "Pentane, C₅H₁₂",
          "Hexane, C₆H₁₄",
          "Hexene, C₆H₁₂",
          "Hexane, C₆H₁₂",
        ],
        answerIndex: 1,
        explanation:
          "The stem for 6 carbons is hex- and the alkane suffix is -ane, giving hexane; substituting n = 6 into the alkane general formula CₙH₂ₙ₊₂ gives C₆H₁₄. A common mistake is applying the alkene formula CₙH₂ₙ to write C₆H₁₂ while keeping the name hexane.",
        difficulty: "warmup",
        hints: [
          "Count through the carbon stems: meth (1), eth (2), prop (3), but (4), pent (5), hex (6).",
          "Substitute n = 6 into the alkane general formula CₙH₂ₙ₊₂.",
        ],
        strategy: "Combine the carbon stem with -ane and CₙH₂ₙ₊₂",
        guideRef: "Naming, Formulae and Structural Isomerism",
      },
      {
        id: "chem-organic-bm5-02",
        question:
          "How was crude oil formed, and why is it classified as a finite, non-renewable resource?",
        options: [
          "From volcanic rocks over several centuries; it cannot be extracted from under the sea",
          "From decaying forest trees over a few decades; it evaporates once exposed to air",
          "From atmospheric carbon dioxide over thousands of years; it decomposes in storage",
          "From marine organisms over millions of years; it is used far faster than it forms",
        ],
        answerIndex: 3,
        explanation:
          "Crude oil formed over millions of years from the buried remains of marine organisms, so human consumption vastly outpaces its geological formation rate, making it finite and non-renewable. Students sometimes confuse crude oil's marine origin with coal (land plants) or underestimate the geological timescale to decades or centuries.",
        difficulty: "warmup",
        hints: [
          "Recall what organisms crude oil originated from and how long its formation took.",
          "Compare that formation timescale with the rate at which society consumes petroleum.",
        ],
        strategy: "Tie finite/non-renewable status to millions-of-years formation time",
        guideRef: "Crude Oil and Fractional Distillation",
      },
      {
        id: "chem-organic-bm5-03",
        question:
          "A refinery collects gasoline (C5–C10) near the top of the fractionating column and diesel (C14–C20) lower down. Compared with gasoline, how do the properties of diesel differ?",
        options: [
          "Diesel is more viscous, has a higher boiling range and is less easily ignited",
          "Diesel is less viscous, has a higher boiling range and is more easily ignited",
          "Diesel is more viscous, has a lower boiling range and is more easily ignited",
          "Diesel is less viscous, has a lower boiling range and is less easily ignited",
        ],
        answerIndex: 0,
        explanation:
          "Going down the column from gasoline to longer-chain diesel, boiling point increases (25–75 °C to 250–350 °C), viscosity increases (thicker liquid) and flammability decreases (harder to ignite). Students frequently confuse viscosity with fluidity, wrongly saying longer chains are less viscous.",
        difficulty: "core",
        hints: [
          "Determine which fraction has the longer carbon chains: gasoline or diesel.",
          "Remember that higher viscosity means thicker and slower-flowing, and longer chains are harder to ignite.",
        ],
        strategy: "Track all three column trends together: down = longer, hotter bp, thicker, less flammable",
        guideRef: "Crude Oil and Fractional Distillation",
      },
      {
        id: "chem-organic-bm5-04",
        question: "Which row correctly matches a crude oil fraction to its primary use?",
        options: [
          "Bitumen — fuel for cars and motorcycles",
          "Refinery gas — surfacing roads and waterproofing roofs",
          "Kerosene — jet fuel and domestic heating",
          "Fuel oil — chemical feedstock for cracking into plastics",
        ],
        answerIndex: 2,
        explanation:
          "Kerosene (paraffin, C10–C16) is used as jet fuel and for heating. Bitumen is the heavy residue for roads and roofing (not cars), refinery gas is bottled LPG/camping fuel, and fuel oil powers ships and industrial boilers (while naphtha is the primary plastics feedstock).",
        difficulty: "core",
        hints: [
          "Match light, flammable fractions to vehicles/heating and heavy residues to construction.",
          "Recall which fraction powers jet aircraft engines.",
        ],
        strategy: "Anchor fraction uses from top (LPG, cars) through middle (jets, lorries) to bottom (ships, roads)",
        guideRef: "Crude Oil and Fractional Distillation",
      },
      {
        id: "chem-organic-bm5-05",
        question:
          "Propan-1-ol (CH₃CH₂CH₂OH) and propan-2-ol (CH₃CH(OH)CH₃) are structural isomers. What is the difference between their structures?",
        options: [
          "Propan-2-ol contains two –OH groups whereas propan-1-ol contains only one",
          "The –OH functional group is attached to a different carbon atom along the chain",
          "Propan-2-ol has a shorter carbon chain containing only two carbon atoms",
          "Propan-1-ol is a saturated alcohol whereas propan-2-ol contains a C=C double bond",
        ],
        answerIndex: 1,
        explanation:
          "Both isomers share the molecular formula C₃H₈O and a three-carbon chain, but the –OH group is bonded to carbon 1 (an end carbon) in propan-1-ol and to carbon 2 (the middle carbon) in propan-2-ol. A very common trap is thinking the '2' in propan-2-ol means two –OH groups (which would be a diol).",
        difficulty: "core",
        hints: [
          "Compare the two structural formulae CH₃CH₂CH₂OH and CH₃CH(OH)CH₃.",
          "Count how many –OH groups and how many carbon atoms each molecule contains.",
        ],
        strategy: "Read '-1-ol' and '-2-ol' as the carbon position of a single –OH group",
        guideRef: "Naming, Formulae and Structural Isomerism",
      },
      {
        id: "chem-organic-bm5-06",
        question:
          "A student is asked to draw the displayed formula of propane (C₃H₈) in an exam, and writes CH₃–CH₂–CH₃. Why would this NOT gain full marks?",
        options: [
          "A displayed formula must show every individual atom and every C–H and C–C bond as a line",
          "CH₃–CH₂–CH₃ is the formula of propene rather than the saturated alkane propane",
          "A displayed formula must omit all hydrogen atoms and show only the carbon skeleton",
          "CH₃–CH₂–CH₃ is a molecular formula because it does not show how atoms are grouped",
        ],
        answerIndex: 0,
        explanation:
          "CH₃–CH₂–CH₃ is a structural formula because the C–H bonds are condensed; a displayed formula must explicitly draw every single atom and every covalent bond (all C–C and all C–H lines). Students frequently lose easy exam marks by condensing terminal –CH₃ groups when a displayed formula is requested.",
        difficulty: "core",
        hints: [
          "Check whether all eight C–H bonds are individually drawn as lines in CH₃–CH₂–CH₃.",
          "Recall the exact definition of a displayed formula in the specification.",
        ],
        strategy: "Displayed formula = every atom and every single bond line drawn out",
        guideRef: "Naming, Formulae and Structural Isomerism",
      },
      {
        id: "chem-organic-bm5-07",
        question:
          "Propane (C₃H₈) belongs to the alkane homologous series. Which of the following molecular formulae represents another member of the same homologous series?",
        options: ["C₇H₁₄", "C₆H₁₂", "C₅H₁₀O", "C₇H₁₆"],
        answerIndex: 3,
        explanation:
          "All members of the alkane homologous series obey the general formula CₙH₂ₙ₊₂; for n = 7, 2(7) + 2 = 16, giving C₇H₁₆ (heptane). Both C₇H₁₄ and C₆H₁₂ follow CₙH₂ₙ (alkenes), while C₅H₁₀O contains oxygen so it is not even a hydrocarbon.",
        difficulty: "core",
        hints: [
          "Alkanes contain carbon and hydrogen only and follow CₙH₂ₙ₊₂.",
          "Test each formula by doubling the carbon count and adding 2.",
        ],
        strategy: "Test membership in a homologous series using its general formula",
        guideRef: "Homologous Series and Alkanes",
      },
      {
        id: "chem-organic-bm5-08",
        question:
          "Methane, ethane, propane and butane have very different boiling points, yet all four undergo similar reactions with chlorine in UV light. Why are their chemical properties similar?",
        options: [
          "They all have the same relative molecular mass and chain length",
          "They all condense at the same temperature in a fractionating column",
          "They all contain only single bonds (C–H, and C–C from ethane upwards)",
          "They all contain the same total number of carbon and hydrogen atoms",
        ],
        answerIndex: 2,
        explanation:
          "Members of a homologous series react alike because they have the same functional group. Alkanes have no functional group, but they all have only single bonds: C–H in methane, and both C–H and C–C in the others. That is why they react in the same ways. A longer chain changes only physical properties such as boiling point, and it changes them gradually. Students often mix up these physical trends with chemical reactivity.",
        difficulty: "core",
        hints: [
          "Recall the key defining traits of a homologous series.",
          "Which shared structural feature governs how a family of organic compounds reacts?",
        ],
        strategy: "Same functional group → similar chemical properties; growing chain → gradual physical change",
        guideRef: "Homologous Series and Alkanes",
      },
      {
        id: "chem-organic-bm5-09",
        question:
          "Methane gas is mixed with bromine vapour and exposed to bright ultraviolet light. Which balanced equation shows the monosubstitution reaction that occurs?",
        options: [
          "CH₄ + Br₂ → CH₃Br + HBr",
          "CH₄ + Br₂ → CH₂Br₂ + H₂",
          "CH₄ + Br₂ → CH₄Br₂",
          "CH₄ + 2Br₂ → CH₃Br + 3HBr",
        ],
        answerIndex: 0,
        explanation:
          "In monosubstitution, one hydrogen atom on methane is replaced by one bromine atom, while the displaced H combines with the second Br to form HBr: CH₄ + Br₂ → CH₃Br + HBr. A common trap is writing H₂ as the by-product (CH₂Br₂ + H₂) or trying to add Br₂ directly to form an impossible six-bonded carbon (CH₄Br₂).",
        difficulty: "challenge",
        hints: [
          "Monosubstitution swaps exactly ONE hydrogen atom for ONE bromine atom.",
          "The displaced hydrogen atom pairs with the remaining bromine atom as a hydrogen halide.",
        ],
        strategy: "Alkane + X₂ (UV) → halogenoalkane + HX",
        guideRef: "Homologous Series and Alkanes",
      },
      {
        id: "chem-organic-bm5-10",
        question:
          "Hexane (C₆H₁₄) undergoes complete combustion in excess oxygen: 2C₆H₁₄ + yO₂ → 12CO₂ + 14H₂O. What is the value of y?",
        options: ["13", "26", "38", "19"],
        answerIndex: 3,
        explanation:
          "On the product side, 12CO₂ contains 24 O atoms and 14H₂O contains 14 O atoms, giving 24 + 14 = 38 O atoms in total; since oxygen is diatomic (O₂), y = 38 ÷ 2 = 19. Students frequently forget to divide by 2 and pick 38, or count only one O per CO₂ to get 26 ÷ 2 = 13.",
        difficulty: "challenge",
        hints: [
          "Calculate oxygen atoms from 12CO₂ (12 × 2) plus 14H₂O (14 × 1).",
          "Divide the total oxygen atom count by 2 because each O₂ molecule has two oxygen atoms.",
        ],
        strategy: "Total all product O atoms carefully, then divide by 2 for O₂",
        guideRef: "Homologous Series and Alkanes",
      },
      {
        id: "chem-organic-bm5-11",
        question:
          "A student draws a four-carbon alkane with the chain bent at a 90° angle and claims it is a third isomer of C₄H₁₀ alongside butane and 2-methylpropane. Why is this claim incorrect?",
        options: [
          "C₄H₁₀ cannot form any isomers because saturated alkanes have rigid single bonds",
          "Bending an unbranched chain does not change which atoms are bonded together; it is still butane",
          "A bent four-carbon chain has formula C₄H₈ and is therefore an isomer of butene instead",
          "2-methylpropane is already a bent unbranched chain, so both drawings are 2-methylpropane",
        ],
        answerIndex: 1,
        explanation:
          "Structural isomers require atoms to be connected in a different order; simply bending a four-carbon unbranched chain on paper keeps the exact same connectivity (C1–C2–C3–C4), so it is still straight-chain butane. A classic exam pitfall is counting rotated or kinked drawings of the same chain as new isomers.",
        difficulty: "challenge",
        hints: [
          "Trace the longest continuous chain of carbon atoms without lifting your pen.",
          "Does bending a drawing change which carbons are bonded to which?",
        ],
        strategy: "Check connectivity by finding the longest continuous carbon chain, ignoring bends",
        guideRef: "Naming, Formulae and Structural Isomerism",
      },
      {
        id: "chem-organic-bm5-12",
        question:
          "How do a molecule of pentane (C₅H₁₂) and a molecule of pent-1-ene (C₅H₁₀) differ in their bonding and hydrogen content?",
        options: [
          "Pent-1-ene has two C=C double bonds and four fewer hydrogen atoms than pentane",
          "Pentane has one C=C double bond and two more hydrogen atoms than pent-1-ene",
          "Pent-1-ene has one C=C double bond and two fewer hydrogen atoms than pentane",
          "Pent-1-ene has one C=C double bond and the same number of hydrogen atoms as pentane",
        ],
        answerIndex: 2,
        explanation:
          "Replacing one C–C single bond in pentane (C₅H₁₂) with a C=C double bond in pent-1-ene (C₅H₁₀) uses one extra bond on each of those two carbons, so pent-1-ene holds two fewer hydrogen atoms. Students sometimes mistakenly think forming a double bond adds hydrogen atoms or requires removing four hydrogens.",
        difficulty: "core",
        hints: [
          "Compare the molecular formulae C₅H₁₂ and C₅H₁₀ directly.",
          "Recall that each carbon forms exactly four covalent bonds.",
        ],
        strategy: "Each C=C double bond reduces the hydrogen count by 2 relative to the alkane",
        guideRef: "Alkenes, Cracking and Addition Reactions",
      },
      {
        id: "chem-organic-bm5-13",
        question:
          "How does cracking differ fundamentally from fractional distillation in an oil refinery?",
        options: [
          "Cracking only overcomes weak dispersion forces; fractional distillation breaks strong C–C covalent bonds",
          "Cracking joins short alkene molecules into longer fuels; fractional distillation breaks heavy bitumen into petrol",
          "Cracking works at room temperature using a catalyst; fractional distillation requires 500 °C and silica",
          "Cracking breaks covalent C–C bonds to make new substances; fractional distillation separates existing molecules physically",
        ],
        answerIndex: 3,
        explanation:
          "Fractional distillation is a physical separation relying on boiling point differences without altering molecules, whereas cracking is a chemical reaction that breaks strong C–C covalent bonds to produce new shorter alkanes and alkenes. Students frequently reverse the two and claim fractional distillation creates new smaller molecules.",
        difficulty: "core",
        hints: [
          "Decide which process is physical (no new substances) and which is chemical (breaks covalent bonds).",
          "Check which process actually creates alkenes from long-chain alkanes.",
        ],
        strategy: "Distillation = physical separation by bp; cracking = chemical breaking of C–C bonds",
        guideRef: "Alkenes, Cracking and Addition Reactions",
      },
      {
        id: "chem-organic-bm5-14",
        question:
          "One cracking reaction of pentadecane (C₁₅H₃₂) produces ethene, propene and one alkane X: C₁₅H₃₂ → C₂H₄ + C₃H₆ + X. What is the molecular formula of X?",
        options: ["C₁₀H₂₂", "C₁₀H₂₀", "C₉H₂₀", "C₁₁H₂₄"],
        answerIndex: 0,
        explanation:
          "Subtracting the atoms of ethene (C₂H₄) and propene (C₃H₆) from C₁₅H₃₂ gives C = 15 − 2 − 3 = 10 and H = 32 − 4 − 6 = 22, so X is C₁₀H₂₂ (decane). Students often miscalculate hydrogens as 20 (giving the alkene C₁₀H₂₀) or miscount the carbons in propene as 4 instead of 3.",
        difficulty: "challenge",
        hints: [
          "Add up the carbons in C₂H₄ + C₃H₆ and subtract from 15.",
          "Add up the hydrogens in C₂H₄ + C₃H₆ and subtract from 32, then verify it fits CₙH₂ₙ₊₂.",
        ],
        strategy: "Balance both C and H totals independently, then confirm with the alkane formula",
        guideRef: "Alkenes, Cracking and Addition Reactions",
      },
      {
        id: "chem-organic-bm5-15",
        question:
          "When ethene reacts with bromine (CH₂=CH₂ + Br₂ → CH₂BrCH₂Br), only one product is formed, whereas ethane reacting with chlorine in UV light forms two products (C₂H₅Cl + HCl). Why?",
        options: [
          "In addition, bromine removes two hydrogen atoms from ethene and converts them into liquid water",
          "In substitution, chlorine splits the ethane C–C single bond into two separate single-carbon molecules",
          "In addition, the C=C bond opens to incorporate both Br atoms without displacing any H atom",
          "In addition, ethene is saturated so bromine atoms attach loosely by dispersion forces only",
        ],
        answerIndex: 2,
        explanation:
          "In addition, opening the C=C double bond creates two free bonding sites that take in both bromine atoms, leaving all hydrogen atoms attached and yielding a single product; in saturated ethane, a chlorine atom can only bond by displacing a hydrogen atom, creating HCl as a second product. Students often mistakenly think substitution splits the carbon chain.",
        difficulty: "core",
        hints: [
          "Compare how carbon makes room for a halogen atom in an alkene versus a saturated alkane.",
          "Ask whether any hydrogen atom has to leave when a C=C double bond opens.",
        ],
        strategy: "Addition opens C=C (1 product); substitution displaces H (2 products)",
        guideRef: "Alkenes, Cracking and Addition Reactions",
      },
      {
        id: "chem-organic-bm5-16",
        question:
          "An unsaturated hydrocarbon has the structural formula CH₃–CH₂–CH=CH–CH₃. What are its molecular formula and IUPAC name?",
        options: [
          "C₅H₁₂, pent-2-ene",
          "C₅H₁₀, pent-2-ene",
          "C₅H₁₀, pent-3-ene",
          "C₅H₁₀, pent-1-ene",
        ],
        answerIndex: 1,
        explanation:
          "Counting atoms gives 5 carbons and 10 hydrogens (C₅H₁₀, pent-); numbering from the right-hand end gives the C=C double bond the lowest possible position number, between carbons 2 and 3, so it is pent-2-ene. The classic exam trap is numbering blindly from left to right and writing pent-3-ene.",
        difficulty: "challenge",
        hints: [
          "Count total C and H atoms first to determine the molecular formula and stem.",
          "Number the chain from whichever end gives the C=C double bond the SMALLER number.",
        ],
        strategy: "Always number from the end nearest the functional group for the lowest locant",
        guideRef: "Naming, Formulae and Structural Isomerism",
      },
      {
        id: "chem-organic-bm5-17",
        question:
          "But-2-ene (CH₃–CH=CH–CH₃) reacts with bromine in the dark. Which structural formula shows the product?",
        options: [
          "CH₃–CHBr–CHBr–CH₃",
          "CH₂Br–CH₂–CH₂–CH₂Br",
          "CH₃–CBr₂–CH₂–CH₃",
          "CH₃–CH=CBr–CH₃",
        ],
        answerIndex: 0,
        explanation:
          "Bromine adds across the C=C double bond located between carbons 2 and 3, attaching one Br to carbon 2 and one Br to carbon 3 to give CH₃–CHBr–CHBr–CH₃ (2,3-dibromobutane). Common errors are placing both Br atoms on the same carbon (CH₃–CBr₂–CH₂–CH₃) or on the outer methyl carbons (1 and 4).",
        difficulty: "challenge",
        hints: [
          "Identify carbons 2 and 3, which form the double bond in CH₃–CH=CH–CH₃.",
          "Open the double bond to a single bond and place one Br atom on each of those two carbons.",
        ],
        strategy: "Bromine addition always places the two Br atoms on adjacent C=C carbons",
        guideRef: "Alkenes, Cracking and Addition Reactions",
      },
      {
        id: "chem-organic-bm5-18",
        question:
          "A Bunsen burner with its air hole closed burns natural gas (methane) with a luminous yellow flame that blackens the base of a beaker. What causes the black deposit?",
        options: [
          "Solid carbon dioxide deposited on the cool glass during complete combustion",
          "Black copper(II) oxide formed when hot methane reacts with the glass beaker",
          "Chloromethane formed because methane reacts with chlorine inside the burner tube",
          "Unburned solid carbon (soot) formed by incomplete combustion in limited oxygen",
        ],
        answerIndex: 3,
        explanation:
          "Closing the air hole restricts oxygen supply, causing incomplete combustion of methane; glowing unburned carbon particles make the flame yellow and deposit as black soot (C) on cooler surfaces. Students sometimes think solid carbon dioxide can form on a hot beaker or confuse soot with metal oxides.",
        difficulty: "core",
        hints: [
          "Closing the air hole limits the amount of oxygen mixing with the methane gas.",
          "Recall the solid black product of incomplete combustion of hydrocarbons.",
        ],
        strategy: "Link closed air hole → limited oxygen → incomplete combustion → soot (C) + CO",
        guideRef: "Homologous Series and Alkanes",
      },
      {
        id: "chem-organic-bm5-19",
        question:
          "Hydrocarbon P boils at −42 °C, Q boils at 69 °C, R boils at 216 °C and S boils at 370 °C. Which hydrocarbon is collected in the gasoline (petrol) fraction (boiling range 25–75 °C)?",
        options: [
          "Hydrocarbon P (boiling point −42 °C)",
          "Hydrocarbon R (boiling point 216 °C)",
          "Hydrocarbon Q (boiling point 69 °C)",
          "Hydrocarbon S (boiling point 370 °C)",
        ],
        answerIndex: 2,
        explanation:
          "Only hydrocarbon Q (bp 69 °C) lies within the gasoline/petrol boiling range of 25–75 °C. Hydrocarbon P (−42 °C, below 25 °C) collects in refinery gas, R (216 °C, within 150–250 °C) in kerosene, and S (370 °C, within 350–400 °C) in fuel oil; students sometimes misread negative temperatures or forget refinery gas lies below 25 °C.",
        difficulty: "challenge",
        hints: [
          "Compare each boiling point against the stated 25–75 °C range for gasoline.",
          "Check where P (−42 °C) goes: anything boiling below 25 °C leaves as refinery gas.",
        ],
        strategy: "Map boiling points strictly inside each fraction's temperature window",
        guideRef: "Crude Oil and Fractional Distillation",
      },
      {
        id: "chem-organic-bm5-20",
        question:
          "Which row correctly matches the reagent added to ethene with the single organic product formed?",
        options: [
          "Bromine (Br₂) → bromoethane (CH₃CH₂Br)",
          "Hydrogen bromide (HBr) → bromoethane (CH₃CH₂Br)",
          "Steam (H₂O) → ethane (CH₃CH₃)",
          "Hydrogen (H₂) → ethanol (CH₃CH₂OH)",
        ],
        answerIndex: 1,
        explanation:
          "Ethene + HBr → CH₃CH₂Br (bromoethane) by hydrohalogenation. The distractors reflect the most common alkene reaction mix-ups: Br₂ gives 1,2-dibromoethane (two Br atoms, not one), steam gives ethanol (not ethane), and H₂ gives ethane (not ethanol).",
        difficulty: "challenge",
        hints: [
          "Check atom conservation for every single row: C₂H₄ + reagent must equal the product formula.",
          "Notice that H₂ has no oxygen atom, so it cannot form ethanol.",
        ],
        strategy: "Verify addition reactions quickly by checking that product atoms = C₂H₄ + reagent",
        guideRef: "Alkenes, Cracking and Addition Reactions",
      },
    ],
  },
  {
    id: "chem-organic-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Alcohols, carboxylic acids, esters, addition and condensation polymers, and synoptic organic chemistry.",
    questions: [
      {
        id: "chem-organic-bm6-01",
        question:
          "In Brazil, ethanol produced by fermenting sugar cane is blended with petrol to make 'gasohol'. Besides acting as a fuel, what is another major everyday use of ethanol?",
        options: [
          "As a monomer for making poly(ethene) by addition polymerisation",
          "As a strong mineral acid for neutralising alkaline industrial waste",
          "As a solvent in perfumes, medicines and cleaning products",
          "As a catalyst in the fractional distillation of crude oil",
        ],
        answerIndex: 2,
        explanation:
          "Alongside its clean-burning use as a fuel, ethanol is widely used as a solvent in perfumes, medicines and cleaning products because it dissolves many organic substances and evaporates easily. Students sometimes confuse ethanol with ethene (the monomer for poly(ethene)) or ethanoic acid.",
        difficulty: "warmup",
        hints: [
          "Think of everyday liquid products like perfumes and antiseptic wipes where ethanol is used.",
          "Remember that ethanol has no C=C double bond, so it cannot form poly(ethene).",
        ],
        strategy: "Remember ethanol's twin headline uses: clean fuel and versatile solvent",
        guideRef: "Alcohols and Ethanol",
      },
      {
        id: "chem-organic-bm6-02",
        question:
          "A country with abundant crude oil reserves but limited farmland wants to manufacture high-purity ethanol rapidly in a continuous plant. Which method is more suitable and why?",
        options: [
          "Hydration of ethene, because it is fast, continuous, gives high purity and uses ethene from oil",
          "Fermentation of glucose, because it is fast, continuous and produces pure ethanol without distillation",
          "Hydration of ethene, because it runs at 30 °C using renewable sugar cane and yeast enzymes",
          "Fermentation of glucose, because it uses ethene from cracking and requires no agricultural land",
        ],
        answerIndex: 0,
        explanation:
          "Catalytic hydration of ethene (from cracking crude oil) is fast, continuous and yields high-purity ethanol directly, fitting a country with oil reserves and little farmland. Students often swap the attributes of the two routes, forgetting that fermentation is slow, batch, impure and requires crops like sugar cane.",
        difficulty: "core",
        hints: [
          "Match the country's resources (crude oil, scarce farmland) to the raw material of each route.",
          "Recall which ethanol route is fast, continuous and produces high purity directly.",
        ],
        strategy: "Evaluate industrial ethanol routes by matching local resources to process features",
        guideRef: "Alcohols and Ethanol",
      },
      {
        id: "chem-organic-bm6-03",
        question:
          "Which formula and name correctly represent the straight-chain alcohol containing four carbon atoms?",
        options: [
          "C₄H₁₀OH, butanol",
          "C₃H₇OH, butanol",
          "C₄H₈OH, butanol",
          "C₄H₉OH, butanol",
        ],
        answerIndex: 3,
        explanation:
          "Four carbons give the stem 'but-' and the alcohol suffix '-ol' (butanol); replacing one H atom of butane (C₄H₁₀) with –OH gives C₄H₉OH (fitting CₙH₂ₙ₊₁OH). A very common error is attaching –OH onto C₄H₁₀ without removing an H atom, producing the impossible formula C₄H₁₀OH.",
        difficulty: "core",
        hints: [
          "Start from the four-carbon alkane butane (C₄H₁₀).",
          "Replace ONE hydrogen atom with an –OH group to form the alcohol formula CₙH₂ₙ₊₁OH.",
        ],
        strategy: "Build an alcohol formula by swapping one H of CₙH₂ₙ₊₂ for –OH → CₙH₂ₙ₊₁OH",
        guideRef: "Naming, Formulae and Structural Isomerism",
      },
      {
        id: "chem-organic-bm6-04",
        question: "What is the correct structural formula of propanoic acid?",
        options: ["C₃H₇COOH", "C₂H₅COOH", "CH₃COOH", "C₃H₇OH"],
        answerIndex: 1,
        explanation:
          "Propanoic acid has 3 carbon atoms in total ('prop-'): one carbon is inside the –COOH group and the remaining two form the C₂H₅– group, giving C₂H₅COOH. The most frequent student mistake is writing C₃H₇COOH (forgetting the carbon in –COOH), which actually has 4 carbons and is butanoic acid.",
        difficulty: "core",
        hints: [
          "How many TOTAL carbon atoms does the stem 'prop-' represent?",
          "Count the carbon atom inside –COOH first, then find how many carbons remain for the alkyl group.",
        ],
        strategy: "Always include the carbon of –COOH when counting the carbon stem of a carboxylic acid",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-05",
        question:
          "Using [O] to represent oxygen from an oxidising agent, which balanced equation represents the oxidation of ethanol to ethanoic acid?",
        options: [
          "CH₃CH₂OH + [O] → CH₃COOH + H₂O",
          "CH₃CH₂OH + 2[O] → CH₃COOH + H₂",
          "CH₃CH₂OH + 3[O] → 2CO₂ + 3H₂O",
          "CH₃CH₂OH + 2[O] → CH₃COOH + H₂O",
        ],
        answerIndex: 3,
        explanation:
          "Converting CH₃CH₂OH (2 C, 6 H, 1 O) to CH₃COOH (2 C, 4 H, 2 O) + H₂O (2 H, 1 O) requires two oxygen atoms from the oxidising agent: CH₃CH₂OH + 2[O] → CH₃COOH + H₂O. Students often write only 1[O] (unbalanced on oxygen) or think hydrogen gas (H₂) is given off instead of water.",
        difficulty: "core",
        hints: [
          "Water (H₂O) is formed alongside ethanoic acid when ethanol is oxidised.",
          "Count total O atoms on the right (in CH₃COOH + H₂O) and subtract the 1 O already in ethanol.",
        ],
        strategy: "Balance [O] equations just like normal equations by counting every C, H and O",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-06",
        question:
          "Equal volumes of 0.1 mol/dm³ ethanoic acid and 0.1 mol/dm³ hydrochloric acid are each reacted with identical strips of magnesium ribbon. Why does ethanoic acid produce hydrogen bubbles more slowly?",
        options: [
          "Ethanoic acid does not contain any hydrogen atoms capable of forming H₂ gas",
          "Ethanoic acid is an alkane derivative that cannot react with metals at room temperature",
          "Ethanoic acid only partially ionises in water, so its H⁺ ion concentration is lower",
          "Ethanoic acid completely ionises in water, forming a thick protective salt layer on magnesium",
        ],
        answerIndex: 2,
        explanation:
          "At equal concentration, weak ethanoic acid only partially ionises (CH₃COOH ⇌ CH₃COO⁻ + H⁺), giving a much lower concentration of H⁺ ions than strong hydrochloric acid and therefore fewer frequent collisions with magnesium. Students often confuse weak (partial ionisation) with dilute (low concentration), even though both solutions here are 0.1 mol/dm³.",
        difficulty: "core",
        hints: [
          "Both solutions have the same 0.1 mol/dm³ concentration, so dilution is not the reason.",
          "Compare how completely a weak acid versus a strong acid releases H⁺ ions in water.",
        ],
        strategy: "At equal concentration, weak acid = fewer H⁺ ions = slower reaction rate",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-07",
        question:
          "Esters contain the –COO– linkage and are widely used in industry. Which row correctly gives a characteristic physical property and two common uses of esters?",
        options: [
          "Sharp, vinegar-like smell — used in fertilisers, bleaches and road surfacing",
          "Sweet, fruity smell — used in flavourings, perfumes and solvents",
          "Colourless and odourless — used as non-stick pan coatings and drainpipes",
          "Pungent, fishy smell — used as monomers for addition polymerisation and fuels",
        ],
        answerIndex: 1,
        explanation:
          "Many simple esters are volatile liquids with pleasant, sweet, fruity smells, making them ideal for food flavourings, perfumes and solvents. A common trap is attributing the sharp, vinegar-like smell of ethanoic acid (a carboxylic acid) to esters.",
        difficulty: "core",
        hints: [
          "Contrast the sharp smell of carboxylic acids like vinegar with the pleasant aroma of esters.",
          "Link that pleasant odour to two everyday consumer applications.",
        ],
        strategy: "Contrast odours: carboxylic acids = sharp/vinegar; esters = sweet/fruity (flavourings & perfumes)",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-08",
        question:
          "An ester has the name propyl ethanoate (CH₃COOC₃H₇). Which alcohol and carboxylic acid were warmed together with concentrated sulfuric acid to make it?",
        options: [
          "Propanol and ethanoic acid",
          "Ethanol and propanoic acid",
          "Propanol and methanoic acid",
          "Propene and ethanoic acid",
        ],
        answerIndex: 0,
        explanation:
          "Reverse the ester naming rule: the first word 'propyl' comes from the alcohol (propanol) and the second word 'ethanoate' comes from the carboxylic acid (ethanoic acid). The classic mistake is reversing the reactants to choose ethanol and propanoic acid, which would actually form ethyl propanoate.",
        difficulty: "challenge",
        hints: [
          "Split 'propyl ethanoate' into its alkyl part (first) and its -anoate part (second).",
          "The alkyl part always originates from the alcohol, and the -anoate part from the carboxylic acid.",
        ],
        strategy: "Decode ester names backwards: first word → alcohol; second word → carboxylic acid",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-09",
        question:
          "What is the correct name of the ester with the structural formula C₂H₅COOC₂H₅?",
        options: [
          "Ethyl ethanoate",
          "Propyl ethanoate",
          "Ethyl propanoate",
          "Methyl propanoate",
        ],
        answerIndex: 2,
        explanation:
          "Split the formula across the ester linkage: the acid portion C₂H₅COO– contains 2 + 1 = 3 carbons (propanoate), while the alcohol portion –C₂H₅ contains 2 carbons (ethyl), giving ethyl propanoate. Students very commonly see C₂H₅ twice and call it ethyl ethanoate, forgetting to count the carbon inside –COO– as part of the acid chain.",
        difficulty: "challenge",
        hints: [
          "Split C₂H₅COOC₂H₅ between the two parts of the –COO– link: [C₂H₅COO] and [C₂H₅].",
          "Include the carbonyl carbon (inside –COO–) when counting the carbons of the -anoate part.",
        ],
        strategy: "Count the C of –COO– inside the carboxylic acid (-anoate) half of an ester formula",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-10",
        question:
          "Which balanced equation and set of conditions correctly represent the formation of ethyl ethanoate?",
        options: [
          "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂; nickel catalyst at 150 °C",
          "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O; conc. H₂SO₄ catalyst and gentle warming",
          "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + CO₂; phosphoric acid catalyst at 300 °C",
          "CH₃COOH + C₂H₅OH → CH₃COOC₂H₅ + H₂O; yeast enzymes at 30 °C without air",
        ],
        answerIndex: 1,
        explanation:
          "Esterification is a reversible reaction between ethanoic acid and ethanol forming ethyl ethanoate and water (CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O), catalysed by concentrated sulfuric acid with gentle warming. Students often mix up the catalyst with phosphoric acid (hydration) or nickel (hydrogenation), or forget that water is the by-product.",
        difficulty: "challenge",
        hints: [
          "Check three details: reversible arrow (⇌), water as the by-product, and the exact acid catalyst.",
          "Eliminate conditions that belong to hydrogenation, hydration or fermentation.",
        ],
        strategy: "Esterification checklist: acid + alcohol ⇌ ester + H₂O, conc. H₂SO₄, gentle warming",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-11",
        question:
          "Why can ethene (CH₂=CH₂) undergo addition polymerisation to form a plastic, whereas ethane (CH₃–CH₃) cannot?",
        options: [
          "Ethane has no C=C double bond that can open to link neighbouring molecules together",
          "Ethane molecules are too large and viscous to fit together into a polymer chain",
          "Ethane reacts with water during polymerisation and breaks back into methane gas",
          "Ethane already contains two functional groups, so it only forms condensation polymers",
        ],
        answerIndex: 0,
        explanation:
          "Addition polymerisation requires unsaturated monomers with a C=C double bond that opens so molecules join end-to-end; ethane is saturated with only single bonds and cannot add onto neighbouring molecules. Students sometimes mistakenly say ethane undergoes condensation polymerisation, forgetting that condensation requires two reactive functional groups per monomer.",
        difficulty: "core",
        hints: [
          "Compare the carbon–carbon bond in ethene (CH₂=CH₂) with the one in ethane (CH₃–CH₃).",
          "Recall the essential structural requirement for an addition polymer monomer.",
        ],
        strategy: "Addition polymerisation strictly requires a C=C double bond",
        guideRef: "Addition Polymerisation and Plastics",
      },
      {
        id: "chem-organic-bm6-12",
        question:
          "Which list contains ONLY polymers made by condensation polymerisation?",
        options: [
          "Poly(ethene) and poly(propene)",
          "PVC and PTFE",
          "Nylon and poly(styrene)",
          "Nylon and PET (Terylene)",
        ],
        answerIndex: 3,
        explanation:
          "Both nylon (a polyamide) and PET/Terylene (a polyester) are formed by condensation polymerisation with elimination of water. Poly(ethene), poly(propene), PVC, PTFE and poly(styrene) are all addition polymers made from C=C monomers; students often mistakenly put PVC or poly(styrene) in the condensation group because they have extra atoms/rings.",
        difficulty: "core",
        hints: [
          "Any polymer named 'poly(alkene)' — including PVC, PTFE and poly(styrene) — is an addition polymer.",
          "Look for the polyamide and the polyester named in the study guide.",
        ],
        strategy: "Classify condensation polymers (nylon, PET) apart from C=C addition polymers",
        guideRef: "Addition Polymerisation and Plastics",
      },
      {
        id: "chem-organic-bm6-13",
        question:
          "In condensation polymerisation, why must each monomer molecule possess at least two reactive functional groups rather than just one?",
        options: [
          "So that one functional group can act as a catalyst while the other stays unreacted",
          "So that each monomer can bond at both ends and continue extending the polymer chain",
          "So that each monomer can form a C=C double bond before undergoing addition",
          "So that two molecules of carbon dioxide can be absorbed at every link in the chain",
        ],
        answerIndex: 1,
        explanation:
          "If monomers had only one functional group (such as ethanoic acid + ethanol), they would join once to form a small single ester molecule and stop; having two functional groups per monomer allows links to form at both ends, building a long chain. Students often confuse condensation monomers with alkenes that rely on a C=C bond.",
        difficulty: "core",
        hints: [
          "Imagine reacting ethanol (one –OH) with ethanoic acid (one –COOH): can the product keep growing?",
          "What do you need on each monomer so the growing chain always has reactive ends left?",
        ],
        strategy: "One group per monomer → small molecule; two groups per monomer → long condensation chain",
        guideRef: "Addition Polymerisation and Plastics",
      },
      {
        id: "chem-organic-bm6-14",
        question:
          "Poly(ethene) is chemically inert and waterproof. How do these two properties affect its usefulness and its disposal?",
        options: [
          "They make it dissolve rapidly in rain, so it is unsuitable for outdoor packaging",
          "They make it react quickly with soil bacteria, so landfill sites empty within weeks",
          "They make it durable for packaging, but also make it non-biodegradable in landfill",
          "They make it burn without producing any CO₂, so incineration causes zero pollution",
        ],
        answerIndex: 2,
        explanation:
          "Chemical inertness and water resistance make poly(ethene) strong, durable and ideal for packaging, yet the exact same resistance to chemical and microbial breakdown makes it non-biodegradable, so it persists in landfill and oceans for centuries. Students sometimes assume that chemically inert means environmentally harmless.",
        difficulty: "core",
        hints: [
          "Think about why a material that resists water and chemical attack is great for carrier bags.",
          "Now ask whether soil microorganisms can easily break down such an inert polymer.",
        ],
        strategy: "Link a plastic's useful durability directly to its non-biodegradable persistence",
        guideRef: "Addition Polymerisation and Plastics",
      },
      {
        id: "chem-organic-bm6-15",
        question:
          "A chain of PVC, –(CH₂–CHCl)ₙ–, has a relative molecular mass of 50 000. How many chloroethene monomer units are joined in this chain? (Ar: C = 12, H = 1, Cl = 35.5)",
        options: ["800", "1000", "1786", "625"],
        answerIndex: 0,
        explanation:
          "The repeat unit CH₂–CHCl (C₂H₃Cl) has Mr = (2 × 12) + (3 × 1) + 35.5 = 62.5; dividing the polymer's Mr by the repeat-unit mass gives n = 50 000 ÷ 62.5 = 800 monomer units. A frequent error is forgetting the chlorine atom and dividing by 28 (giving ~1786), or miscalculating 50 000 ÷ 62.5.",
        difficulty: "challenge",
        hints: [
          "Find the Mr of one chloroethene repeat unit (C₂H₃Cl): 2(12) + 3(1) + 35.5.",
          "Divide 50 000 by 62.5 to get the number of repeat units (n).",
        ],
        strategy: "Number of monomers = Mr(polymer) ÷ Mr(monomer/repeat unit)",
        guideRef: "Addition Polymerisation and Plastics",
      },
      {
        id: "chem-organic-bm6-16",
        question:
          "Which repeat unit is formed when but-1-ene (CH₂=CH–CH₂–CH₃) undergoes addition polymerisation?",
        options: [
          "–(CH(CH₃)–CH(CH₃))ₙ–",
          "–(CH₂–CH₂–CH₂–CH₂)ₙ–",
          "–(CH₂=CH–CH₂–CH₃)ₙ–",
          "–(CH₂–CH(CH₂CH₃))ₙ–",
        ],
        answerIndex: 3,
        explanation:
          "Only the two C=C carbons of but-1-ene form the polymer backbone, while the –CH₂CH₃ (ethyl) group hangs as a side branch on the second backbone carbon: –(CH₂–CH(CH₂CH₃))ₙ–. The classic IGCSE trap is placing all four carbons in the linear backbone to write –(CH₂–CH₂–CH₂–CH₂)ₙ–, or writing the repeat unit of but-2-ene (–(CH(CH₃)–CH(CH₃))ₙ–) instead.",
        difficulty: "challenge",
        hints: [
          "Rewrite but-1-ene in H-shape around its C=C bond: CH₂=CH(CH₂CH₃).",
          "Open the C=C bond to a single bond and keep the –CH₂CH₃ group as a side branch, not in the backbone.",
        ],
        strategy: "Redraw monomers as an 'H' around C=C so every substituent becomes a side branch",
        guideRef: "Addition Polymerisation and Plastics",
      },
      {
        id: "chem-organic-bm6-17",
        question:
          "Four organic compounds have the formulae: W = CH₃CH₂OH, X = CH₃COOH, Y = CH₃COOCH₃, Z = CH₂=CHCH₃. Which compound contains an ester linkage?",
        options: [
          "Compound W (CH₃CH₂OH)",
          "Compound X (CH₃COOH)",
          "Compound Y (CH₃COOCH₃)",
          "Compound Z (CH₂=CHCH₃)",
        ],
        answerIndex: 2,
        explanation:
          "Compound Y (CH₃COOCH₃, methyl ethanoate) contains the ester linkage –COO– joined to two carbon groups. Students often pick X (CH₃COOH) by mistake because they spot 'COO', overlooking that –COOH ending in hydrogen is a carboxyl group (carboxylic acid), whereas W is an alcohol and Z is an alkene.",
        difficulty: "challenge",
        hints: [
          "Look for the –COO– group positioned between two carbon chains (not ending in H).",
          "Classify each compound: W is an alcohol, X is a carboxylic acid, Z is an alkene.",
        ],
        strategy: "Distinguish carboxylic acid (–COOH) from ester (–COO–C)",
        guideRef: "Naming, Formulae and Structural Isomerism",
      },
      {
        id: "chem-organic-bm6-18",
        question:
          "Ethanoic acid reacts with sodium carbonate: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂. How many moles of ethanoic acid are needed to react completely with 0.50 mol of sodium carbonate, and how many moles of CO₂ are released?",
        options: [
          "1.00 mol of ethanoic acid; 0.50 mol of CO₂",
          "0.50 mol of ethanoic acid; 0.50 mol of CO₂",
          "1.00 mol of ethanoic acid; 1.00 mol of CO₂",
          "0.25 mol of ethanoic acid; 0.50 mol of CO₂",
        ],
        answerIndex: 0,
        explanation:
          "From the balanced equation, the mole ratio CH₃COOH : Na₂CO₃ : CO₂ is 2 : 1 : 1, so 0.50 mol of Na₂CO₃ requires 2 × 0.50 = 1.00 mol of ethanoic acid and releases 1 × 0.50 = 0.50 mol of CO₂. Students frequently assume a 1 : 1 ratio between acid and carbonate (giving 0.50 mol acid) or double the CO₂ to match the acid moles.",
        difficulty: "challenge",
        hints: [
          "Read the stoichiometric mole ratio CH₃COOH : Na₂CO₃ : CO₂ directly from the coefficients (2 : 1 : 1).",
          "Multiply the 0.50 mol of Na₂CO₃ by 2 for ethanoic acid, and by 1 for CO₂.",
        ],
        strategy: "Use balanced equation coefficients as direct mole ratios",
        guideRef: "Carboxylic Acids",
      },
      {
        id: "chem-organic-bm6-19",
        question:
          "Glucose ferments according to C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. What is the maximum mass of ethanol that can be formed from 180 g of glucose? (Mr: C₆H₁₂O₆ = 180, C₂H₅OH = 46)",
        options: ["46 g", "92 g", "180 g", "88 g"],
        answerIndex: 1,
        explanation:
          "180 g of glucose is 180 ÷ 180 = 1.0 mol; the equation gives 2 mol of ethanol per 1 mol of glucose, so 2.0 mol × 46 g/mol = 92 g of ethanol (with the remaining 88 g leaving as 2 mol CO₂). Common traps are forgetting the factor of 2 to get 46 g, or calculating the mass of CO₂ (88 g) instead of ethanol.",
        difficulty: "challenge",
        hints: [
          "First find the moles of glucose: moles = mass ÷ Mr = 180 ÷ 180.",
          "Use the 1 : 2 ratio from the equation to find moles of ethanol, then multiply by Mr = 46.",
        ],
        strategy: "Convert mass → moles → mole ratio → mass; never skip the coefficient 2",
        guideRef: "Alcohols and Ethanol",
      },
      {
        id: "chem-organic-bm6-20",
        question:
          "An organic compound X decolourises orange bromine water in the dark and produces effervescence when added to aqueous sodium carbonate. Which two functional groups must be present in a molecule of X?",
        options: [
          "A C=C double bond and an –OH hydroxyl group",
          "An –OH hydroxyl group and a –COOH carboxyl group",
          "A C=C double bond and a –COO– ester linkage",
          "A C=C double bond and a –COOH carboxyl group",
        ],
        answerIndex: 3,
        explanation:
          "Rapid decolourisation of orange bromine water in the dark confirms an unsaturated C=C double bond, while effervescence (CO₂ release) with aqueous sodium carbonate confirms an acidic –COOH carboxyl group. A classic exam misconception is thinking an –OH alcohol group or a –COO– ester linkage also fizzes with sodium carbonate.",
        difficulty: "challenge",
        hints: [
          "Match each chemical test separately: bromine water in the dark tests for unsaturation.",
          "Effervescence with sodium carbonate specifically identifies the carboxylic acid group.",
        ],
        strategy: "Decode bifunctional molecules by attributing each diagnostic test to its own functional group",
        guideRef: "Carboxylic Acids",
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
