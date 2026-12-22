import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-molecules-bm1-11",
    question: "In common carbohydrates such as glucose, sucrose and starch, what is the ratio of hydrogen atoms to oxygen atoms?",
    options: [
      "2 : 1, the same proportion as in water",
      "1 : 2, with twice as much oxygen as hydrogen",
      "1 : 1, with equal numbers of hydrogen and oxygen",
      "4 : 1, making them richer in hydrogen than fats",
    ],
    answerIndex: 0,
    explanation:
      "Common carbohydrates such as glucose, sucrose and starch have hydrogen and oxygen in a 2 : 1 ratio, just like H₂O — which is why they are named carbohydrates ('watered carbon'). Students often confuse this with lipids, which have a much higher hydrogen-to-oxygen ratio, or reverse the ratio to 1 : 2.",
    difficulty: "warmup",
    hints: [
      "Break the word 'carbo-hydrate' into two parts — what does 'hydrate' refer to?",
      "Check the formula of glucose, C₆H₁₂O₆, and simplify the H : O ratio.",
    ],
    guideRef: "Elements in Biological Molecules",
  },
  {
    id: "bio-molecules-bm1-12",
    question: "Which group lists three monosaccharides that all share the chemical formula C₆H₁₂O₆?",
    options: [
      "Glucose, maltose, and starch",
      "Sucrose, lactose, and maltose",
      "Starch, glycogen, and cellulose",
      "Glucose, fructose, and galactose",
    ],
    answerIndex: 3,
    explanation:
      "Glucose, fructose, and galactose are the three common monosaccharides (single simple sugars), and all three have the formula C₆H₁₂O₆. A frequent trap is picking maltose, sucrose, or lactose — those are disaccharides made from two monosaccharides joined together.",
    difficulty: "warmup",
    hints: [
      "A monosaccharide consists of a single sugar unit, not two or many.",
      "Eliminate any list containing disaccharides (such as maltose or sucrose) or polysaccharides (such as starch).",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm1-13",
    question: "Lactose is the disaccharide naturally found in milk. Which two monosaccharides join to form one molecule of lactose?",
    options: [
      "Glucose and glucose",
      "Glucose and fructose",
      "Glucose and galactose",
      "Fructose and galactose",
    ],
    answerIndex: 2,
    explanation:
      "Lactose is formed by condensation of one glucose molecule and one galactose molecule. Students commonly mix up the three disaccharides: glucose + glucose forms maltose, and glucose + fructose forms sucrose.",
    difficulty: "core",
    hints: [
      "All three common disaccharides (maltose, sucrose, lactose) contain at least one glucose unit.",
      "Notice the shared root 'lact' in lactose and its partner monosaccharide.",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm1-14",
    question: "Table sugar (sucrose) is a disaccharide formed by condensation. Which two monosaccharides join to build one sucrose molecule?",
    options: [
      "Glucose and fructose",
      "Glucose and galactose",
      "Glucose and glucose",
      "Maltose and fructose",
    ],
    answerIndex: 0,
    explanation:
      "Sucrose is made from one glucose unit and one fructose unit joined by a single glycosidic bond. A common error is confusing sucrose with maltose (two glucose units) or thinking maltose itself is a monosaccharide.",
    difficulty: "core",
    hints: [
      "Both building blocks must be monosaccharides (single sugars).",
      "Maltose is glucose + glucose, and lactose is glucose + galactose — which monosaccharide pairs with glucose in sucrose?",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm1-15",
    question: "Water is described as a polar molecule. What causes this polarity within each H₂O molecule?",
    options: [
      "Hydrogen atoms pull electrons away from oxygen, making hydrogen negative and oxygen positive.",
      "Oxygen pulls electrons more strongly, leaving the oxygen end slightly negative and the hydrogen end slightly positive.",
      "Water splits permanently into separate hydrogen and oxygen ions whenever it is liquid.",
      "Water contains ionic bonds between carbon, hydrogen, and oxygen atoms inside the molecule.",
    ],
    answerIndex: 1,
    explanation:
      "In a water molecule, the oxygen atom pulls shared electrons more strongly than the hydrogen atoms do, giving oxygen a slight negative charge and the hydrogens a slight positive charge. Students often reverse which end is negative or mistake covalent water molecules for permanently split ions.",
    difficulty: "core",
    hints: [
      "Think about uneven sharing of electrons between oxygen and hydrogen.",
      "Which atom attracts electrons more strongly — oxygen or hydrogen? That atom becomes slightly negative.",
    ],
    guideRef: "The Importance of Water",
  },
  {
    id: "bio-molecules-bm1-16",
    question: "Which property of water enables continuous columns of water to be pulled upwards through plant xylem vessels in the transpiration stream?",
    options: [
      "High specific heat capacity preventing temperature swings",
      "Maximum density at 4 °C causing frozen water to float",
      "Ability to act as a reactant in hydrolysis reactions",
      "Cohesion caused by hydrogen bonds between water molecules",
    ],
    answerIndex: 3,
    explanation:
      "Hydrogen bonds between polar water molecules make them stick together (cohesion), allowing an unbroken column of water to be pulled up xylem vessels during transpiration. Students sometimes pick high specific heat capacity, which stabilises temperature rather than holding water molecules together.",
    difficulty: "core",
    hints: [
      "Think about what keeps neighbouring water molecules clinging to one another in a continuous column.",
      "The word for water molecules sticking to each other starts with 'co-'.",
    ],
    guideRef: "The Importance of Water",
  },
  {
    id: "bio-molecules-bm1-17",
    question: "In cold winters, a layer of ice forms on the surface of a lake rather than at the bottom, allowing aquatic organisms to survive underneath. Which property of water explains this?",
    options: [
      "Water has a high latent heat of vaporisation, so liquid water cannot freeze below 0 °C.",
      "Water dissolves oxygen only when solid, releasing warm gas into the deeper layers.",
      "Ice is less dense than liquid water (which is densest at 4 °C), so it floats and insulates the water below.",
      "Water forms strong peptide bonds at low temperatures that hold surface layers firmly apart.",
    ],
    answerIndex: 2,
    explanation:
      "Ice is less dense than liquid water, so it floats on top, forming an insulating layer that helps to stop the whole lake freezing solid. Liquid water is densest at 4 °C, so the deepest water stays at about 4 °C. A common misconception is linking floating ice to latent heat of vaporisation, which involves evaporation rather than freezing density.",
    difficulty: "core",
    hints: [
      "For a solid to float on its own liquid, how must its density compare with the liquid's density?",
      "Recall the temperature at which liquid water has its maximum density.",
    ],
    guideRef: "The Importance of Water",
  },
  {
    id: "bio-molecules-bm1-18",
    question: "In mammals such as humans, which organs or tissues are the main storage sites for glycogen?",
    options: [
      "Leaf chloroplasts and root tubers",
      "Liver and muscle tissues",
      "Red blood cells and blood plasma",
      "Skin epidermis and adipose tissue",
    ],
    answerIndex: 1,
    explanation:
      "Animals store glycogen mainly in liver cells (to regulate blood glucose) and muscle cells (for rapid energy release during contraction). A frequent error is picking adipose tissue, which stores fat rather than glycogen, or blood plasma, which carries dissolved glucose.",
    difficulty: "core",
    hints: [
      "Glycogen is an animal carbohydrate energy store, not a plant store.",
      "Which two body sites either release glucose into the blood or need sudden bursts of glucose for movement?",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm1-19",
    question: "Two glucose molecules (C₆H₁₂O₆) join by condensation to form one maltose molecule. What is the molecular formula of maltose?",
    options: [
      "C₁₂H₂₂O₁₁",
      "C₁₂H₂₄O₁₂",
      "C₁₂H₂₀O₁₀",
      "C₁₁H₂₂O₁₁",
    ],
    answerIndex: 0,
    explanation:
      "Adding two glucose formulas gives C₁₂H₂₄O₁₂, and forming one glycosidic bond by condensation removes one water molecule (H₂O), leaving C₁₂H₂₂O₁₁. The most common trap is simply doubling C₆H₁₂O₆ to C₁₂H₂₄O₁₂ while forgetting to subtract the released water molecule.",
    difficulty: "challenge",
    hints: [
      "First add all the atoms in two molecules of C₆H₁₂O₆.",
      "Remember that condensation releases one H₂O molecule when one bond forms.",
      "Subtract 2 hydrogen atoms and 1 oxygen atom from the combined total.",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm1-20",
    question: "Chemical analysis of an unknown biological molecule shows the formula C₁₈H₃₆O₂. Which class of biological molecule does this formula represent?",
    options: [
      "A carbohydrate, because it contains carbon, hydrogen, and oxygen only",
      "A protein, because it has a large number of carbon and hydrogen atoms",
      "A DNA nucleotide, because it has two oxygen atoms per molecule",
      "A lipid component, because it contains only C, H, and O with far more H than O",
    ],
    answerIndex: 3,
    explanation:
      "Although C₁₈H₃₆O₂ contains only C, H, and O, its H : O ratio is 36 : 2 (18 : 1), not the 2 : 1 ratio of carbohydrates. Being very hydrogen-rich and oxygen-poor is the hallmark of a lipid (specifically a fatty acid). A classic exam trap is assuming any C, H, O molecule must be a carbohydrate.",
    difficulty: "challenge",
    hints: [
      "Check which elements are present: C, H, and O only — which two classes share these exact elements?",
      "Now calculate the H : O ratio in C₁₈H₃₆O₂ and compare it with the 2 : 1 ratio of carbohydrates.",
    ],
    guideRef: "Elements in Biological Molecules",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-molecules-bm2-11",
    question: "Proteins in living organisms are built from how many different types of amino acid, and which two groups do all amino acids share?",
    options: [
      "4 types; a phosphate group and a deoxyribose sugar",
      "10 types; a hydroxyl group and a fatty acid tail",
      "20 types; a glycosidic group and an ester group",
      "20 types; an amino group (–NH₂) and a carboxyl group (–COOH)",
    ],
    answerIndex: 3,
    explanation:
      "There are 20 different amino acids, and every one shares an amino group (–NH₂) and a carboxyl group (–COOH), which react together to form peptide bonds. Students sometimes confuse the 20 amino acids with the 4 DNA bases, or mix up functional groups with bond names.",
    difficulty: "warmup",
    hints: [
      "There are far more than 4 types of amino acid — 4 is the number of bases in DNA.",
      "The name 'amino acid' hints at both shared groups: an amino group and an acid (carboxyl) group.",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm2-12",
    question: "What type of chemical bond joins each fatty acid molecule to glycerol inside a triglyceride?",
    options: [
      "Peptide bond",
      "Ester bond",
      "Glycosidic bond",
      "Hydrogen bond",
    ],
    answerIndex: 1,
    explanation:
      "In a triglyceride, each of the three fatty acids is joined to glycerol by an ester bond formed via condensation. Students frequently confuse ester bonds with glycosidic bonds (in carbohydrates) or peptide bonds (in proteins).",
    difficulty: "warmup",
    hints: [
      "Match each major class to its condensation bond: sugars use glycosidic, amino acids use peptide.",
      "Which covalent bond name belongs specifically to lipids?",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm2-13",
    question: "Collagen and keratin are described as long, fibrous proteins. Which biological role is best suited to this fibrous structure?",
    options: [
      "Providing mechanical strength and structural support in tissues",
      "Catalysing rapid chemical reactions in aqueous cytoplasm",
      "Binding and releasing oxygen molecules inside red blood cells",
      "Storing genetic base sequences inside the cell nucleus",
    ],
    answerIndex: 0,
    explanation:
      "Fibrous structural proteins such as collagen and keratin consist of long chains that provide tensile strength and support. A common misconception is assuming all proteins are globular enzymes or transport molecules like haemoglobin.",
    difficulty: "core",
    hints: [
      "Think about what long, rope-like fibres are physically good at doing.",
      "Enzymes and haemoglobin are compact folded proteins; collagen and keratin belong to the structural group.",
    ],
    guideRef: "Linking Molecule Structure to Function",
  },
  {
    id: "bio-molecules-bm2-14",
    question: "Haemoglobin is a protein whose folded 3-D structure enables a specific transport role in mammals. What does haemoglobin transport?",
    options: [
      "Glucose molecules from the liver to respiring muscles",
      "Fatty acids and glycerol across the gut wall",
      "Oxygen molecules, binding and releasing them reversibly",
      "Mineral ions pulled up through vascular xylem tubes",
    ],
    answerIndex: 2,
    explanation:
      "Haemoglobin is a transport protein with a precise 3-D shape that allows it to bind oxygen in the lungs and release it to respiring tissues. A common trap is thinking blood proteins carry glucose, which instead dissolves directly in blood plasma.",
    difficulty: "core",
    hints: [
      "Haemoglobin is found inside red blood cells — what gas do red blood cells carry?",
      "Glucose dissolves directly in water in blood plasma and does not need haemoglobin.",
    ],
    guideRef: "Linking Molecule Structure to Function",
  },
  {
    id: "bio-molecules-bm2-15",
    question: "Arctic mammals such as seals possess a thick layer of subcutaneous fat beneath the skin. Besides storing energy, what is a key function of this layer?",
    options: [
      "Dissolving polar vitamins so they diffuse rapidly into blood",
      "Supplying nitrogen atoms needed to build new skin proteins",
      "Acting as a catalyst to speed up cellular respiration",
      "Providing thermal insulation to reduce heat loss to the environment",
    ],
    answerIndex: 3,
    explanation:
      "Subcutaneous fat lies beneath the skin and acts as an effective thermal insulator, reducing heat loss in cold habitats while also serving as a long-term energy store. Fats are insoluble in water, contain no nitrogen, and do not act as enzymes.",
    difficulty: "core",
    hints: [
      "Think about why animals living in icy water need a thick layer directly under the skin.",
      "Fat conducts heat poorly — what biological role does a poor conductor of heat serve?",
    ],
    guideRef: "Linking Molecule Structure to Function",
  },
  {
    id: "bio-molecules-bm2-16",
    question: "Elemental analysis of a purified food extract detects carbon, hydrogen, oxygen, nitrogen, and sulfur, with no phosphorus. Which molecule is present?",
    options: [
      "A storage polysaccharide such as starch",
      "A protein composed of folded polypeptide chains",
      "A triglyceride oil made from unsaturated fatty acids",
      "A double-stranded molecule of chromosomal DNA",
    ],
    answerIndex: 1,
    explanation:
      "Proteins contain C, H, O, and N, and most also contain sulfur (which helps stabilise 3-D shape). Starch and triglycerides lack nitrogen and sulfur, while DNA contains phosphorus rather than sulfur — a frequent point of confusion.",
    difficulty: "core",
    hints: [
      "Nitrogen rules out carbohydrates and triglycerides immediately.",
      "Now compare the fifth element: proteins commonly contain sulfur, whereas DNA contains phosphorus.",
    ],
    guideRef: "Elements in Biological Molecules",
  },
  {
    id: "bio-molecules-bm2-17",
    question: "During digestion, the enzyme lipase completely hydrolyses one triglyceride molecule. How many water molecules are used, and what products are formed?",
    options: [
      "3 water molecules used; 1 glycerol and 3 fatty acids formed",
      "3 water molecules released; 1 glycerol and 3 fatty acids formed",
      "1 water molecule used; 3 glycerol and 1 fatty acid formed",
      "4 water molecules used; 1 glycerol and 3 amino acids formed",
    ],
    answerIndex: 0,
    explanation:
      "Hydrolysis breaks each of the 3 ester bonds in a triglyceride by adding one water molecule per bond (3 water molecules consumed in total), yielding 1 glycerol and 3 fatty acids. Students often slip by saying water is released (that is condensation) or swapping the 1 : 3 ratio of glycerol to fatty acids.",
    difficulty: "core",
    hints: [
      "Hydrolysis is the exact reverse of condensation — does it use water or release water?",
      "Count how many ester bonds join glycerol to the three fatty acids.",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm2-18",
    question: "A short unbranched polypeptide is built by joining 15 amino acids together by condensation. How many peptide bonds form, and how many water molecules are released?",
    options: [
      "15 peptide bonds and 15 water molecules",
      "15 peptide bonds and 14 water molecules",
      "14 peptide bonds and 15 water molecules",
      "14 peptide bonds and 14 water molecules",
    ],
    answerIndex: 3,
    explanation:
      "Linking n monomers into a single linear chain forms (n − 1) covalent bonds, and each condensation bond releases one water molecule. For 15 amino acids, 15 − 1 = 14 peptide bonds form and 14 water molecules are released. The classic trap is answering 15 for the bond count.",
    difficulty: "challenge",
    hints: [
      "Test the rule on a tiny chain first: 2 amino acids need 1 bond; 3 amino acids need 2 bonds.",
      "For n monomers in a row, how many gaps (bonds) lie between them?",
      "Each peptide bond formed releases exactly one water molecule.",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm2-19",
    question: "A mutation alters one amino acid in the primary sequence of a digestive enzyme. Why can this single change prevent the enzyme from working?",
    options: [
      "The enzyme loses all of its nitrogen atoms and converts into a carbohydrate.",
      "The peptide bonds in the chain turn into beta glycosidic bonds.",
      "The polypeptide folds into a different 3-D shape, so the active site no longer fits the substrate.",
      "The enzyme becomes insoluble in ethanol and cannot form a cell membrane.",
    ],
    answerIndex: 2,
    explanation:
      "The primary sequence of amino acids determines how a polypeptide folds into its exact 3-D shape. Changing an amino acid can change that folding and distort the active site so it is no longer complementary to the substrate. Changing one amino acid never turns a protein into a carbohydrate or changes its bond type.",
    difficulty: "challenge",
    hints: [
      "What determines the final 3-D shape of a protein?",
      "Remember the lock-and-key model: what happens if the shape of the lock (active site) changes?",
    ],
    guideRef: "Linking Molecule Structure to Function",
  },
  {
    id: "bio-molecules-bm2-20",
    question: "Two human proteins both contain exactly 140 amino acids, yet one acts as an enzyme while the other acts as a structural fibre. What best explains their different functions?",
    options: [
      "One contains ester bonds while the other contains peptide bonds.",
      "They have different amino acid sequences, so they fold into different 3-D shapes.",
      "Only the enzyme contains carbon, hydrogen, oxygen, and nitrogen.",
      "Only the structural protein is formed by condensation reactions.",
    ],
    answerIndex: 1,
    explanation:
      "Even when two proteins have the same length, different orders (sequences) of the 20 amino acids cause the chains to fold into completely different 3-D shapes, giving them different functions. All proteins contain C, H, O, and N and are built from amino acids joined by peptide bonds via condensation.",
    difficulty: "challenge",
    hints: [
      "Having the same number of monomers does not mean the monomers are in the same order.",
      "Link amino acid sequence → folding → 3-D shape → biological function.",
    ],
    guideRef: "Linking Molecule Structure to Function",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-molecules-bm3-11",
    question: "When premixed Biuret reagent is unavailable, which two chemicals are added in order to test a food sample for protein?",
    options: [
      "Dilute hydrochloric acid followed by sodium hydrogencarbonate",
      "Ethanol followed by an equal volume of cold distilled water",
      "Sodium hydroxide solution followed by a few drops of copper(II) sulfate solution",
      "Iodine solution followed by Benedict's solution in a hot water bath",
    ],
    answerIndex: 2,
    explanation:
      "The Biuret test uses alkaline copper(II) ions, which can be made by adding sodium hydroxide (NaOH) to make the sample alkaline and then adding a few drops of copper(II) sulfate (CuSO₄) solution. Students often confuse this two-step sequence with the acid-and-neutraliser steps used for non-reducing sugars.",
    difficulty: "warmup",
    hints: [
      "Biuret reagent needs Cu²⁺ ions in an alkaline solution.",
      "Which common laboratory alkali and copper salt provide those two ingredients?",
    ],
    guideRef: "Food Tests",
  },
  {
    id: "bio-molecules-bm3-12",
    question: "What colour change indicates a positive result when fruit juice containing vitamin C is added drop by drop to DCPIP?",
    options: [
      "Blue to colourless (DCPIP is decolourised)",
      "Orange-brown to blue-black",
      "Blue to purple or violet",
      "Clear liquid to cloudy white emulsion",
    ],
    answerIndex: 0,
    explanation:
      "DCPIP is a blue dye that is reduced and decolourised (turns from blue to colourless) by vitamin C (ascorbic acid). A common error is confusing DCPIP with Biuret (blue to purple) or iodine (orange-brown to blue-black).",
    difficulty: "warmup",
    hints: [
      "DCPIP starts out as a blue dye.",
      "Vitamin C reduces the dye — does it add a new colour or remove the blue colour?",
    ],
    guideRef: "Food Tests",
  },
  {
    id: "bio-molecules-bm3-13",
    question: "Why does iodine solution turn blue-black when added to starch, yet stays orange-brown when added to glucose?",
    options: [
      "Glucose reacts with iodine to form a colourless solution that hides the starch.",
      "Starch contains nitrogen atoms that coordinate with iodine ions in alkaline solution.",
      "Glucose donates electrons to iodine only when heated to 80 °C in a water bath.",
      "Iodine ions slot into the helical coils of starch, whereas simple glucose molecules have no coils.",
    ],
    answerIndex: 3,
    explanation:
      "Iodine molecules (as I₃⁻ ions) fit neatly inside the helical coils of starch to form the blue-black complex; simple glucose monomers have no helical coils, so iodine stays orange-brown. Students sometimes mix up the iodine mechanism with Biuret's alkaline Cu²⁺ complex or Benedict's heating step.",
    difficulty: "core",
    hints: [
      "Think about the 3-D shape of a starch chain compared with a single glucose ring.",
      "What physical structure in starch can trap iodine ions to make the blue-black complex?",
    ],
    guideRef: "Food Tests",
  },
  {
    id: "bio-molecules-bm3-14",
    question: "When a reducing sugar is heated with Benedict's solution, what chemical process produces the brick-red precipitate?",
    options: [
      "The sugar oxidises copper(I) ions into soluble blue copper(II) sulfate.",
      "The sugar donates electrons to blue Cu²⁺ ions, reducing them to brick-red Cu⁺ (copper(I) oxide).",
      "Copper(II) ions coordinate with peptide bonds in the sugar under alkaline conditions.",
      "The sugar dissolves in hot ethanol and re-precipitates as red droplets on cooling.",
    ],
    answerIndex: 1,
    explanation:
      "Reducing sugars act as reducing agents: they donate electrons to blue Cu²⁺ ions in Benedict's reagent, reducing them to Cu⁺ in insoluble brick-red copper(I) oxide (Cu₂O). A common error is confusing reduction (gaining electrons) with oxidation, or describing the Biuret peptide-bond complex.",
    difficulty: "core",
    hints: [
      "Ask yourself why these sugars are called 'reducing' sugars.",
      "Blue Cu²⁺ ions gain electrons to become Cu⁺ — what colour precipitate does Cu₂O form?",
    ],
    guideRef: "Food Tests",
  },
  {
    id: "bio-molecules-bm3-15",
    question: "Four sugar solutions are heated equally with Benedict's solution in an 80 °C water bath: W turns orange, X turns green, Y turns brick-red, and Z turns yellow. Which order ranks them from LOWEST to HIGHEST reducing-sugar concentration?",
    options: [
      "Y → W → Z → X",
      "X → W → Z → Y",
      "X → Z → W → Y",
      "Z → X → W → Y",
    ],
    answerIndex: 2,
    explanation:
      "As reducing-sugar concentration increases, Benedict's colour shifts in the fixed order blue → green → yellow → orange → brick-red. Ranking from lowest to highest therefore gives green (X) → yellow (Z) → orange (W) → brick-red (Y). Students commonly reverse the order or swap yellow and orange.",
    difficulty: "core",
    hints: [
      "Recall the semi-quantitative colour scale from negative (no sugar) to highest sugar concentration.",
      "The sequence is blue → green → yellow → orange → brick-red.",
      "Match X, Z, W, and Y to that sequence starting at green.",
    ],
    guideRef: "Food Tests",
  },
  {
    id: "bio-molecules-bm3-16",
    question: "Which pair of carbohydrates will BOTH produce a brick-red precipitate when heated directly with Benedict's solution?",
    options: [
      "Maltose and fructose",
      "Sucrose and glucose",
      "Starch and maltose",
      "Sucrose and cellulose",
    ],
    answerIndex: 0,
    explanation:
      "Maltose (a disaccharide) and fructose (a monosaccharide) are both reducing sugars, so both give a positive Benedict's result directly on heating. The most common trap is thinking sucrose is a reducing sugar — sucrose is non-reducing and stays blue unless hydrolysed with acid first.",
    difficulty: "core",
    hints: [
      "List the reducing sugars taught in the guide: glucose, fructose, galactose, maltose and lactose.",
      "Remember that sucrose is a non-reducing sugar, and polysaccharides like starch and cellulose are not reducing sugars.",
    ],
    guideRef: "Food Tests",
  },
  {
    id: "bio-molecules-bm3-17",
    question: "A student tests three fruit extracts for reducing sugar using Benedict's solution and includes a fourth tube containing distilled water. What is the purpose of the distilled water tube?",
    options: [
      "It acts as a positive control showing what brick-red looks like.",
      "It acts as a negative control confirming the reagent stays blue when no reducing sugar is present.",
      "It supplies extra water so hydrolysis reactions can break down starch during heating.",
      "It neutralises any acid that might be present inside the three fruit extracts.",
    ],
    answerIndex: 1,
    explanation:
      "Distilled water contains no reducing sugar, so it serves as a negative control: it confirms the Benedict's reagent is uncontaminated and provides a baseline blue colour for comparison. Students frequently confuse positive controls (known target solution) with negative controls (distilled water).",
    difficulty: "core",
    hints: [
      "Does distilled water contain any reducing sugar?",
      "A control known to contain NONE of the tested substance is called what type of control?",
    ],
    guideRef: "Designing and Interpreting Food-Test Experiments",
  },
  {
    id: "bio-molecules-bm3-18",
    question: "During a Biuret investigation on food samples, the student's positive control (a known protein solution) remains blue. What is the most valid conclusion?",
    options: [
      "None of the food samples tested contain any protein at all, so the experiment is finished.",
      "The positive control tube was accidentally contaminated with starch or reducing sugar.",
      "The protein in the positive control broke down into reducing sugar at room temperature.",
      "The Biuret reagent may be faulty, so the investigation is invalid and must be repeated.",
    ],
    answerIndex: 3,
    explanation:
      "A known protein solution should turn purple with working Biuret reagent. If the positive control fails to change colour, the reagent is likely faulty or incorrectly prepared, meaning none of the test results can be trusted until the experiment is repeated. Assuming the foods lack protein ignores the failed control.",
    difficulty: "challenge",
    hints: [
      "You already KNOW the positive control contains protein.",
      "If a test fails to detect a molecule that is definitely there, can you trust the reagent?",
    ],
    guideRef: "Designing and Interpreting Food-Test Experiments",
  },
  {
    id: "bio-molecules-bm3-19",
    question: "A protein solution is completely hydrolysed into separate free amino acids, and Biuret reagent is then added. What colour is observed and why?",
    options: [
      "It stays blue, because Biuret requires intact peptide bonds to form the purple complex.",
      "It turns dark purple, because free amino acids contain more nitrogen than intact proteins.",
      "It turns brick-red, because amino acids donate electrons to Cu²⁺ ions at room temperature.",
      "It turns cloudy white, because free amino acids are insoluble in aqueous Biuret solution.",
    ],
    answerIndex: 0,
    explanation:
      "The Biuret purple colour forms when Cu²⁺ ions in alkaline solution coordinate with peptide bonds along a protein chain. Complete hydrolysis breaks all peptide bonds into free amino acids, so Biuret stays blue. A frequent misconception is believing Biuret detects individual amino acids directly.",
    difficulty: "challenge",
    hints: [
      "Look closely at what chemical structure Biuret's Cu²⁺ ions actually bind to in a protein.",
      "After complete hydrolysis into free amino acids, are any peptide bonds left?",
    ],
    guideRef: "Food Tests",
  },
  {
    id: "bio-molecules-bm3-20",
    question: "Using 2 cm³ of DCPIP solution, fresh lemon juice takes 4 drops to decolourise the dye while apple juice takes 16 drops. How does the vitamin C concentration of lemon juice compare with apple juice?",
    options: [
      "Lemon juice has one-quarter the vitamin C concentration of apple juice.",
      "Lemon juice has half the vitamin C concentration of apple juice.",
      "Lemon juice has four times the vitamin C concentration of apple juice.",
      "Both juices have the same vitamin C concentration because both decolourised DCPIP.",
    ],
    answerIndex: 2,
    explanation:
      "The same fixed amount of DCPIP requires the same total amount of vitamin C to decolourise. Because lemon juice delivers that amount in 4 drops instead of 16 drops (16 ÷ 4 = 4), lemon juice is four times as concentrated in vitamin C. A classic trap is flipping the ratio and thinking fewer drops means lower concentration.",
    difficulty: "challenge",
    hints: [
      "Fewer drops needed to decolourise the same volume of DCPIP means a MORE concentrated juice.",
      "Compare the drop counts: 16 drops versus 4 drops — what is 16 divided by 4?",
    ],
    guideRef: "Designing and Interpreting Food-Test Experiments",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-molecules-bm4-11",
    question: "DNA is a polymer built from repeating monomers. What is the monomer called, and what three parts make up each monomer?",
    options: [
      "A nucleotide, made of a deoxyribose sugar, a phosphate group, and a base",
      "An amino acid, made of an amino group, a carboxyl group, and a base",
      "A monosaccharide, made of carbon, a phosphate group, and a fatty acid",
      "A gene, made of a glycerol backbone, a sugar ring, and a peptide bond",
    ],
    answerIndex: 0,
    explanation:
      "Each DNA monomer is a nucleotide consisting of a deoxyribose sugar, a phosphate group, and one of four nitrogenous bases (A, T, C, or G). Students sometimes confuse a nucleotide (one subunit) with a gene (a long length of DNA coding for a whole protein).",
    difficulty: "warmup",
    hints: [
      "The monomer name starts with 'nucleo-', matching deoxyribonucleic acid.",
      "Check which option lists a sugar, a phosphate group, and a base.",
    ],
    guideRef: "DNA — The Molecule of Inheritance",
  },
  {
    id: "bio-molecules-bm4-12",
    question: "Which five chemical elements are present in a molecule of DNA?",
    options: [
      "Carbon, hydrogen, oxygen, nitrogen, and sulfur",
      "Carbon, hydrogen, oxygen, sulfur, and phosphorus",
      "Carbon, hydrogen, oxygen, nitrogen, and phosphorus",
      "Carbon, hydrogen, nitrogen, calcium, and phosphorus",
    ],
    answerIndex: 2,
    explanation:
      "DNA contains C, H, O, N (from the sugar and nitrogen-rich bases) and P (phosphorus, from the phosphate groups). A common exam trap is choosing sulfur instead of phosphorus — sulfur is found in most proteins, whereas phosphorus is characteristic of DNA.",
    difficulty: "warmup",
    hints: [
      "Start with C, H, O, and N, which appear in the sugar and nitrogen-rich bases.",
      "Now look at the 'phosphate' group in every nucleotide — which element does it add?",
    ],
    guideRef: "DNA — The Molecule of Inheritance",
  },
  {
    id: "bio-molecules-bm4-13",
    question: "In the 'twisted ladder' model of the DNA double helix, which parts form the two outer backbones and which parts form the inner rungs?",
    options: [
      "Paired bases form the outer backbones; sugar and phosphate groups form the inner rungs.",
      "Sugar and phosphate groups form the outer backbones; paired bases point inwards to form the rungs.",
      "Amino acids form the outer backbones; glycerol and fatty acids form the inner rungs.",
      "Phosphate groups alone form the backbones; deoxyribose sugars pair across the middle.",
    ],
    answerIndex: 1,
    explanation:
      "Alternating deoxyribose sugar and phosphate groups make up the two sugar-phosphate backbones (the sides of the ladder), while the complementary bases (A–T and C–G) point inwards to form the rungs. Reversing the backbones and rungs is a very common recall slip.",
    difficulty: "core",
    hints: [
      "The complementary base pairs hold the two opposite strands together across the middle.",
      "That leaves the sugar and phosphate groups to form the two outer sides.",
    ],
    guideRef: "DNA — The Molecule of Inheritance",
  },
  {
    id: "bio-molecules-bm4-14",
    question: "RNA is a nucleic acid related to DNA, but differs in one of its four bases. Which base does RNA use in place of thymine (T)?",
    options: [
      "Adenine (A)",
      "Cytosine (C)",
      "Guanine (G)",
      "Uracil (U)",
    ],
    answerIndex: 3,
    explanation:
      "DNA uses adenine (A), thymine (T), cytosine (C), and guanine (G), whereas RNA replaces thymine (T) with uracil (U). Students often forget this distinction and mistakenly include U when writing a complementary DNA strand.",
    difficulty: "core",
    hints: [
      "A, C, and G appear in both DNA and RNA.",
      "Which single base letter replaces T in RNA?",
    ],
    guideRef: "DNA — The Molecule of Inheritance",
  },
  {
    id: "bio-molecules-bm4-15",
    question: "Which statement accurately defines a gene in terms of DNA and biological molecules?",
    options: [
      "A single nucleotide base pair that joins two strands of DNA together",
      "A polysaccharide chain that stores energy inside the cell nucleus",
      "A length of DNA that codes for a specific protein by specifying its amino acid sequence",
      "An enzyme that hydrolyses starch into maltose during digestion",
    ],
    answerIndex: 2,
    explanation:
      "A gene is a specific length of DNA whose sequence of bases codes for one specific protein by determining the order of its amino acids. A common trap is confusing a gene with a single nucleotide (which is just one monomer) or with an enzyme itself.",
    difficulty: "core",
    hints: [
      "Is a gene one tiny monomer, or a longer section of DNA?",
      "What class of biological molecule does the base code along a gene specify how to build?",
    ],
    guideRef: "DNA — The Molecule of Inheritance",
  },
  {
    id: "bio-molecules-bm4-16",
    question: "Why is water's property as a good biological solvent essential inside blood plasma and cell cytoplasm?",
    options: [
      "It turns insoluble fats into dissolved ions so they diffuse across membranes.",
      "It dissolves polar and ionic substances such as glucose, amino acids, and mineral ions for transport and metabolic reactions.",
      "It prevents enzymes from colliding with substrates by keeping all solutes completely separate.",
      "It raises the temperature of cells rapidly whenever chemical reactions release small amounts of heat.",
    ],
    answerIndex: 1,
    explanation:
      "Because water is polar, it dissolves ionic and polar molecules (including glucose, amino acids, and mineral ions), enabling them to be transported in blood plasma and allowing metabolic reactions to occur in aqueous cytoplasm. Water does not dissolve non-polar fats.",
    difficulty: "core",
    hints: [
      "Think about what types of solutes dissolve easily in polar water.",
      "Once dissolved in plasma or cytoplasm, what two jobs can those substances do?",
    ],
    guideRef: "The Importance of Water",
  },
  {
    id: "bio-molecules-bm4-17",
    question: "In a sample of double-stranded DNA, 22% of all the bases are adenine (A). What percentage of the bases in this DNA sample are cytosine (C)?",
    options: [
      "28%",
      "22%",
      "56%",
      "78%",
    ],
    answerIndex: 0,
    explanation:
      "Because A pairs with T, thymine is also 22%, making A + T = 44%. The remaining 100% − 44% = 56% must be split equally between C and G, so cytosine is 56% ÷ 2 = 28%. A classic trap is forgetting to divide 56% by 2 and answering 56%.",
    difficulty: "challenge",
    hints: [
      "Complementary pairing means %A equals %T, so find %A + %T first.",
      "Subtract (%A + %T) from 100% to find the combined total of %C + %G.",
      "Since %C equals %G, divide the remaining percentage by 2.",
    ],
    guideRef: "DNA — The Molecule of Inheritance",
  },
  {
    id: "bio-molecules-bm4-18",
    question: "A cell builds a single unbranched polypeptide chain, releasing 49 water molecules as peptide bonds form. How many amino acids were linked together?",
    options: [
      "48",
      "49",
      "50",
      "98",
    ],
    answerIndex: 2,
    explanation:
      "Each peptide bond releases 1 water molecule, so 49 water molecules mean 49 peptide bonds. Because a linear chain of n monomers contains (n − 1) bonds, n = 49 + 1 = 50 amino acids. Students frequently answer 49 by forgetting that the number of monomers is one more than the number of bonds.",
    difficulty: "challenge",
    hints: [
      "49 water molecules released means 49 peptide bonds were formed.",
      "A chain of n monomers has (n − 1) bonds between them — reverse the formula to find n.",
    ],
    guideRef: "Small Molecules Building Large Ones",
  },
  {
    id: "bio-molecules-bm4-19",
    question: "How does complementary base pairing allow a cell to copy its DNA accurately before cell division?",
    options: [
      "Each DNA strand breaks completely into free nucleotides that reassemble in any random base sequence.",
      "Enzymes convert the two sugar-phosphate backbones directly into two new complementary RNA strands.",
      "Every base pairs with an identical copy of itself (A with A and C with C) along each newly made strand.",
      "The two strands separate and each serves as a template, pairing A with T and C with G to form two identical molecules.",
    ],
    answerIndex: 3,
    explanation:
      "When DNA is copied, the two strands separate and each original strand acts as a template so free nucleotides pair complementarily (A with T, C with G), producing two identical double-stranded DNA molecules. A common trap is thinking A pairs with A rather than with T.",
    difficulty: "challenge",
    hints: [
      "Think about what happens first to the two strands of the double helix.",
      "If you know one strand's sequence, how do the pairing rules (A–T, C–G) reconstruct the missing partner?",
    ],
    guideRef: "DNA — The Molecule of Inheritance",
  },
  {
    id: "bio-molecules-bm4-20",
    question: "Human digestive enzymes cannot hydrolyse cellulose, yet eating plant fibre still yields some nutritional value in the human gut. Why?",
    options: [
      "Stomach acid converts cellulose's beta bonds into starch before it reaches the small intestine.",
      "Gut bacteria produce enzymes that can ferment cellulose, whereas humans lack cellulase.",
      "Cellulose dissolves in bile salts and is absorbed unchanged through the gut wall.",
      "Human salivary amylase slowly digests cellulose once the food is heated to body temperature.",
    ],
    answerIndex: 1,
    explanation:
      "Humans lack the enzyme cellulase needed to break cellulose's beta glycosidic bonds, but bacteria living in the gut possess enzymes that can ferment some cellulose, releasing useful products. Neither stomach acid nor human amylase digests cellulose into absorbable glucose.",
    difficulty: "challenge",
    hints: [
      "Can any enzyme made by the human body break the beta glycosidic bonds in cellulose?",
      "Think about other living organisms residing inside the human gut that help break down plant material.",
    ],
    guideRef: "Linking Molecule Structure to Function",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-molecules-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied scenarios covering carbohydrates, proteins, lipids, water properties, and DNA inheritance.",
    questions: [
      {
        id: "bio-molecules-bm5-01",
        question: "Carbohydrates, lipids, proteins, and DNA are all described as organic biological molecules. What feature qualifies a molecule as organic?",
        options: [
          "It always contains nitrogen and phosphorus atoms.",
          "It dissolves rapidly in cold distilled water.",
          "It is a carbon-based molecule containing carbon atoms.",
          "It is built exclusively from repeating glucose units.",
        ],
        answerIndex: 2,
        explanation:
          "All biological macromolecules are organic because they are carbon-based (they contain carbon). Water (H₂O), though vital for life, contains no carbon and is inorganic. Students sometimes wrongly think organic means 'contains nitrogen' or 'is water-soluble'.",
        difficulty: "warmup",
        hints: [
          "Think of the one element shared by every single biological macromolecule.",
          "Carbohydrates and lipids lack nitrogen, and lipids are insoluble in water — so rule those out.",
        ],
        guideRef: "Elements in Biological Molecules",
      },
      {
        id: "bio-molecules-bm5-02",
        question: "Which disaccharide is produced when two glucose molecules join together via a single glycosidic bond?",
        options: [
          "Maltose",
          "Sucrose",
          "Lactose",
          "Cellulose",
        ],
        answerIndex: 0,
        explanation:
          "Two glucose monomers joined by one glycosidic bond form the disaccharide maltose. Students commonly confuse maltose with sucrose (glucose + fructose), lactose (glucose + galactose), or cellulose (a polysaccharide of many glucose units).",
        difficulty: "warmup",
        hints: [
          "Eliminate any polysaccharide first — a disaccharide has only two sugar units.",
          "Recall which disaccharide is produced when amylase breaks down starch into pairs of glucose units.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm5-03",
        question: "Which row correctly matches one monosaccharide, one disaccharide, and one polysaccharide?",
        options: [
          "Monosaccharide: maltose | Disaccharide: glucose | Polysaccharide: starch",
          "Monosaccharide: glucose | Disaccharide: cellulose | Polysaccharide: lactose",
          "Monosaccharide: fructose | Disaccharide: glycogen | Polysaccharide: sucrose",
          "Monosaccharide: galactose | Disaccharide: sucrose | Polysaccharide: glycogen",
        ],
        answerIndex: 3,
        explanation:
          "Galactose is a monosaccharide (C₆H₁₂O₆), sucrose is a disaccharide (glucose + fructose), and glycogen is a polysaccharide (branched glucose polymer). A common mistake is swapping disaccharides like lactose or maltose with monosaccharides or polysaccharides.",
        difficulty: "warmup",
        hints: [
          "Check each column separately: monosaccharides are glucose, fructose, galactose.",
          "Polysaccharides are starch, glycogen, and cellulose — verify the third column matches.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm5-04",
        question: "What is the full chemical name represented by the abbreviation DNA?",
        options: [
          "Deoxyribose nitrogen acid",
          "Deoxyribonucleic acid",
          "Dinucleotide amino acid",
          "Double nucleic acid",
        ],
        answerIndex: 1,
        explanation:
          "DNA stands for deoxyribonucleic acid — named after its deoxyribose sugar and its role as a nucleic acid polymer. Students often invent phrases like 'double nucleic acid' or confuse nucleic acids with amino acids.",
        difficulty: "warmup",
        hints: [
          "The sugar inside each DNA nucleotide is called deoxyribose.",
          "Combine 'deoxyribo-' with 'nucleic acid'.",
        ],
        guideRef: "DNA — The Molecule of Inheritance",
      },
      {
        id: "bio-molecules-bm5-05",
        question: "A scientist finds that an unknown food molecule contains only carbon, hydrogen, and oxygen. Why can she NOT conclude that it is definitely a carbohydrate?",
        options: [
          "Lipids (fats and oils) also contain only carbon, hydrogen, and oxygen, differing in their H : O ratio.",
          "Proteins also contain only carbon, hydrogen, and oxygen unless they contain sulfur.",
          "Water also contains carbon, hydrogen, and oxygen in a 2 : 1 ratio.",
          "DNA also contains only carbon, hydrogen, and oxygen along its sugar-phosphate backbone.",
        ],
        answerIndex: 0,
        explanation:
          "Both carbohydrates and lipids contain only C, H, and O, so knowing those three elements alone cannot distinguish them — you must inspect the H : O ratio (2 : 1 in carbohydrates vs H-rich in lipids) or run food tests. Proteins always contain N, DNA contains N and P, and water contains no carbon.",
        difficulty: "core",
        hints: [
          "Which other major food molecule shares the exact same three elements (C, H, O) as carbohydrates?",
          "Remember the 'CHON' trick: which two classes simply drop the N?",
        ],
        guideRef: "Elements in Biological Molecules",
      },
      {
        id: "bio-molecules-bm5-06",
        question: "Condensation reactions are also referred to as dehydration synthesis. Why is the term 'dehydration' chemically appropriate?",
        options: [
          "Water must be added from the surroundings to split each large polymer apart.",
          "The resulting polymer dissolves completely in water as soon as it forms.",
          "A water molecule is removed and released each time two monomers are joined together.",
          "The reaction can only take place when a living cell has lost all of its water.",
        ],
        answerIndex: 2,
        explanation:
          "In dehydration synthesis (condensation), joining two monomers removes an –OH and an –H group to form and release a water molecule (H₂O). Adding water to break bonds is hydrolysis, not dehydration synthesis.",
        difficulty: "core",
        hints: [
          "Think about what 'dehydrate' means in everyday life — losing or gaining water?",
          "Look at what happens to water during condensation when two subunits join.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm5-07",
        question: "A marathon runner sweats heavily to cool down, while a deep lake barely changes temperature between a hot day and a cold night. Which pair of water properties explains these two observations?",
        options: [
          "Runner: high specific heat capacity | Lake: high latent heat of vaporisation",
          "Runner: high latent heat of vaporisation | Lake: high specific heat capacity",
          "Runner: cohesion between molecules | Lake: universal polar solvent",
          "Runner: universal polar solvent | Lake: cohesion between molecules",
        ],
        answerIndex: 1,
        explanation:
          "Evaporating sweat cools the runner effectively because water has a high latent heat of vaporisation (absorbing lots of heat to turn from liquid to vapour). The lake resists day-night temperature swings because water has a high specific heat capacity. Swapping these two heat properties is one of the most common exam mistakes.",
        difficulty: "core",
        hints: [
          "Evaporation (liquid → gas) involves latent heat of vaporisation.",
          "Warming or cooling liquid water without changing state involves specific heat capacity.",
        ],
        guideRef: "The Importance of Water",
      },
      {
        id: "bio-molecules-bm5-08",
        question: "Water's high specific heat capacity prevents rapid temperature fluctuations inside living organisms. Why is this thermal stability especially vital for cellular metabolism?",
        options: [
          "It keeps water solid inside cells so cytoplasm maintains a rigid structure for cell support.",
          "It stops glucose from dissolving in blood plasma during periods of vigorous physical exercise.",
          "It forces condensation reactions to proceed rapidly without releasing any water molecules.",
          "It maintains steady temperatures so enzymes keep their active-site shape and work efficiently.",
        ],
        answerIndex: 3,
        explanation:
          "Enzymes control metabolic reactions and are highly sensitive to temperature changes; water's high specific heat capacity buffers cells against sudden temperature swings, keeping enzyme activity stable. Water inside cells must remain liquid, not solid, and glucose needs to stay dissolved.",
        difficulty: "core",
        hints: [
          "Which biological catalysts drive nearly all metabolic reactions inside cells?",
          "What happens to those protein catalysts if temperature swings wildly?",
        ],
        guideRef: "The Importance of Water",
      },
      {
        id: "bio-molecules-bm5-09",
        question: "Why do glucose and amino acids dissolve readily in water inside blood plasma, whereas triglycerides do not?",
        options: [
          "Triglycerides contain nitrogen atoms that react explosively with water molecules.",
          "Glucose and amino acids are larger polymers than triglycerides and push water apart.",
          "Glucose and amino acids are polar, whereas triglycerides have long non-polar hydrophobic hydrocarbon tails.",
          "Water can only dissolve carbohydrates and never dissolves any molecule containing nitrogen.",
        ],
        answerIndex: 2,
        explanation:
          "Polar water molecules attract and dissolve other polar or ionic substances like glucose, amino acids, and mineral ions, but repel non-polar hydrophobic hydrocarbon chains found in triglycerides. Amino acids contain nitrogen and still dissolve readily because they are polar.",
        difficulty: "core",
        hints: [
          "Remember the rule: polar water dissolves polar and ionic molecules.",
          "Are the long hydrocarbon tails of fats polar or non-polar?",
        ],
        guideRef: "The Importance of Water",
      },
      {
        id: "bio-molecules-bm5-10",
        question: "Which structural feature of cellulose gives plant cell walls their high strength and rigidity?",
        options: [
          "Straight beta-glucose chains lie parallel and are cross-linked by hydrogen bonds into strong fibres.",
          "Coiled alpha-glucose chains pack into tiny soluble granules that swell with water.",
          "Branched chains of amino acids are linked together by sulfur bridges across the wall.",
          "Hydrophobic fatty acid tails form a waterproof liquid layer around the plant cell.",
        ],
        answerIndex: 0,
        explanation:
          "Cellulose consists of long, straight beta-glucose chains that pack side by side and are cross-linked by many hydrogen bonds into tough, insoluble fibres ideal for cell walls. Coiled alpha chains describe starch (energy storage), while sulfur bridges occur in proteins.",
        difficulty: "core",
        hints: [
          "Cellulose is a polysaccharide made of glucose, not protein or fat.",
          "Are cellulose chains coiled and branched, or straight and cross-linked into fibres?",
        ],
        guideRef: "Linking Molecule Structure to Function",
      },
      {
        id: "bio-molecules-bm5-11",
        question: "When the enzyme maltase digests one maltose molecule completely by hydrolysis, what takes place chemically?",
        options: [
          "One water molecule is released, producing one glucose and one fructose.",
          "Two water molecules are added, producing two galactose molecules.",
          "One water molecule is released, joining two glucose molecules into starch.",
          "One water molecule is added to break the glycosidic bond, producing two glucose molecules.",
        ],
        answerIndex: 3,
        explanation:
          "Maltose is a disaccharide of two glucose units joined by one glycosidic bond. Hydrolysis adds one water molecule to break that single bond, releasing two glucose molecules. Students often slip by stating water is released (condensation) or confusing maltose's monomers with sucrose's (glucose + fructose).",
        difficulty: "core",
        hints: [
          "Does hydrolysis add water or release water?",
          "Maltose is made of two identical monosaccharides — which one?",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm5-12",
        question: "A biochemist analyses double-stranded DNA extracted from four completely different species: a bacterium, an oak tree, a trout, and a human. Which relationship will ALWAYS hold true in every sample?",
        options: [
          "The percentage of adenine equals the percentage of guanine.",
          "The percentage of adenine equals thymine, and cytosine equals guanine.",
          "All four bases are always present in an exact 25% each ratio.",
          "The percentage of uracil equals the percentage of thymine.",
        ],
        answerIndex: 1,
        explanation:
          "Because complementary base pairing forces every A on one strand to pair with a T on the opposite strand (and every C with a G), %A always equals %T and %C always equals %G in any double-stranded DNA. A common trap is assuming all four bases must each be 25%, which is false because A–T% and C–G% vary between species.",
        difficulty: "core",
        hints: [
          "Every base on one strand must have its exact complementary partner on the opposite strand.",
          "Which base pairs with A, and which base pairs with C? Does %A have to equal %C?",
        ],
        guideRef: "DNA — The Molecule of Inheritance",
      },
      {
        id: "bio-molecules-bm5-13",
        question: "Which chemical element is present in DNA because of its phosphate groups, yet is absent from carbohydrates and triglycerides?",
        options: [
          "Carbon",
          "Hydrogen",
          "Sulfur",
          "Phosphorus",
        ],
        answerIndex: 3,
        explanation:
          "Every DNA nucleotide contains a phosphate group, which contributes the element phosphorus (P) — an element absent from carbohydrates and triglycerides. Students often choose sulfur by mistake, confusing DNA's distinctive element (P) with the extra element often found in proteins (S).",
        difficulty: "core",
        hints: [
          "Look at the chemical name 'phosphate group' for a direct clue to the element.",
          "Remember: proteins often contain sulfur; DNA contains phosphorus.",
        ],
        guideRef: "DNA — The Molecule of Inheritance",
      },
      {
        id: "bio-molecules-bm5-14",
        question: "Which pair of biological molecules consists ONLY of proteins whose biological roles depend on their specific folded 3-D shapes?",
        options: [
          "Starch and haemoglobin",
          "Cellulose and collagen",
          "Haemoglobin and amylase",
          "Glycogen and keratin",
        ],
        answerIndex: 2,
        explanation:
          "Haemoglobin (an oxygen-transport protein) and amylase (an enzyme protein) are both proteins whose functions depend on their precise 3-D shapes. Each of the other pairs sneaks in a carbohydrate polysaccharide (starch, cellulose, or glycogen).",
        difficulty: "core",
        hints: [
          "Identify which molecules in the options are carbohydrates rather than proteins.",
          "Starch, cellulose, and glycogen are all glucose polysaccharides — eliminate any pair containing them.",
        ],
        guideRef: "Linking Molecule Structure to Function",
      },
      {
        id: "bio-molecules-bm5-15",
        question: "At room temperature, olive oil is liquid whereas butter fat is solid, even though both are triglycerides. Which structural difference accounts for this?",
        options: [
          "Olive oil has more unsaturated fatty acid chains that pack loosely, whereas butter has saturated chains packing tightly.",
          "Butter contains three glycerol molecules per fatty acid, whereas olive oil contains one glycerol per three fatty acids.",
          "Olive oil is built from amino acids joined by ester bonds, whereas butter is built from coiled chains of glucose.",
          "Butter contains nitrogen atoms and sulfur bridges that lock its fatty acids together into a rigid solid crystal.",
        ],
        answerIndex: 0,
        explanation:
          "Both fats and oils are triglycerides built from 1 glycerol + 3 fatty acids containing only C, H, and O. The difference in state at room temperature comes from the degree of saturation of their fatty acid chains: saturated chains are straight and pack tightly (solid fats), while unsaturated chains pack more loosely (liquid oils).",
        difficulty: "core",
        hints: [
          "Both butter and olive oil are triglycerides with the exact same elements and 1 : 3 subunit ratio.",
          "Compare how straight saturated fatty acid chains pack versus kinked unsaturated chains.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm5-16",
        question: "Three glucose molecules (C₆H₁₂O₆) are joined in a single chain by condensation reactions. What is the molecular formula of the resulting trisaccharide?",
        options: [
          "C₁₈H₃₆O₁₈",
          "C₁₈H₃₂O₁₆",
          "C₁₈H₃₄O₁₇",
          "C₁₈H₃₀O₁₅",
        ],
        answerIndex: 1,
        explanation:
          "Three glucose molecules total C₁₈H₃₆O₁₈. Joining 3 monomers in a chain forms 2 glycosidic bonds, releasing 2 water molecules (H₄O₂). Subtracting H₄O₂ from C₁₈H₃₆O₁₈ gives C₁₈H₃₂O₁₆. Common errors are forgetting to remove any water (C₁₈H₃₆O₁₈) or removing 3 water molecules instead of 2 (C₁₈H₃₀O₁₅).",
        difficulty: "challenge",
        hints: [
          "Multiply C₆H₁₂O₆ by 3 first to find the starting atom totals.",
          "How many glycosidic bonds join 3 glucose units in a row? That equals the number of H₂O molecules released.",
          "Subtract 2 × H₂O (4 H and 2 O) from C₁₈H₃₆O₁₈.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm5-17",
        question: "A short segment of double-stranded DNA contains 120 bases in total, of which 36 are guanine (G). How many adenine (A) bases are present in this DNA segment?",
        options: [
          "24",
          "36",
          "48",
          "84",
        ],
        answerIndex: 0,
        explanation:
          "Since guanine pairs with cytosine, there are 36 G and 36 C, accounting for 72 bases. That leaves 120 − 72 = 48 bases for adenine and thymine combined. Because A = T, there are 48 ÷ 2 = 24 adenine bases. A frequent trap is stopping at 48 without dividing equally between A and T.",
        difficulty: "challenge",
        hints: [
          "Because G pairs with C, how many cytosine bases must there be?",
          "Subtract (G + C) from 120 to find the total number of (A + T) bases.",
          "Divide the remaining (A + T) total by 2 to get adenine alone.",
        ],
        guideRef: "DNA — The Molecule of Inheritance",
      },
      {
        id: "bio-molecules-bm5-18",
        question: "One strand of a DNA molecule reads G–C–T–A–A–G. A student writes the complementary DNA strand as C–G–A–U–U–C. What error did the student make?",
        options: [
          "They paired guanine with cytosine instead of pairing guanine with thymine.",
          "They reversed the strand direction without changing any of the base letters.",
          "They left out the sugar-phosphate groups that pair across the centre.",
          "They used uracil (U) instead of thymine (T), confusing RNA base pairing with DNA.",
        ],
        answerIndex: 3,
        explanation:
          "In DNA, adenine (A) always pairs with thymine (T), so the correct complementary DNA strand is C–G–A–T–T–C. Writing U in place of T is a classic exam trap caused by confusing DNA with RNA, which uses uracil instead of thymine.",
        difficulty: "challenge",
        hints: [
          "Check each base pair in the student's strand: G–C, C–G, T–A, A–U, A–U, G–C.",
          "Which base letter does NOT belong in DNA at all?",
        ],
        guideRef: "DNA — The Molecule of Inheritance",
      },
      {
        id: "bio-molecules-bm5-19",
        question: "During complete digestion of 4 triglyceride molecules by lipase, how many ester bonds are broken and how many fatty acid molecules are released?",
        options: [
          "4 ester bonds broken and 4 fatty acids released",
          "12 ester bonds broken and 12 fatty acids released",
          "12 ester bonds broken and 4 fatty acids released",
          "16 ester bonds broken and 12 fatty acids released",
        ],
        answerIndex: 1,
        explanation:
          "Each triglyceride consists of 1 glycerol joined to 3 fatty acids by 3 ester bonds. Completely hydrolysing 4 triglycerides therefore breaks 4 × 3 = 12 ester bonds and releases 4 × 3 = 12 fatty acids (alongside 4 glycerol molecules). A common slip is multiplying glycerol (4) instead of fatty acids (12), or counting 4 bonds per triglyceride.",
        difficulty: "challenge",
        hints: [
          "Start with ONE triglyceride: how many fatty acids and how many ester bonds does it contain?",
          "Now multiply both numbers by 4.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm5-20",
        question: "Starch and cellulose are both polysaccharides built solely from glucose, yet starch forms compact storage grains while cellulose forms rigid cell-wall fibres. Which structural difference causes this?",
        options: [
          "Starch is built from galactose monomers in coils, whereas cellulose is built from fructose monomers in straight sheets.",
          "Starch contains sulfur bridges linking its chains, whereas cellulose contains nitrogen peptide bonds holding walls rigid.",
          "Starch has alpha glycosidic bonds forming coiled chains, while cellulose has beta bonds forming straight cross-linked chains.",
          "Starch dissolves completely in aqueous cell sap, whereas cellulose dissolves only when shaken thoroughly in warm ethanol.",
        ],
        answerIndex: 2,
        explanation:
          "Starch's alpha glycosidic bonds cause its chains to coil into compact, insoluble helices suited to energy storage, whereas cellulose's beta glycosidic bonds produce straight chains cross-linked by hydrogen bonds into strong, rigid fibres. Both polymers are made solely of glucose and are insoluble in water.",
        difficulty: "challenge",
        hints: [
          "Both polymers share the same monomer (glucose) and the same elements (C, H, O).",
          "Focus on the two types of glycosidic bond (alpha vs beta) and the shapes they create.",
        ],
        guideRef: "Linking Molecule Structure to Function",
      },
    ],
  },
  {
    id: "bio-molecules-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Exam-style challenge: food-test diagnostics, experimental design, quantitative reasoning, and cross-topic synthesis.",
    questions: [
      {
        id: "bio-molecules-bm6-01",
        question: "Which observation correctly indicates a NEGATIVE result in the ethanol emulsion test for fats?",
        options: [
          "The solution stays blue after gentle shaking.",
          "The mixture remains clear when the ethanol layer is poured into cold water.",
          "The liquid stays orange-brown when ethanol is added.",
          "A purple ring forms at the boundary between ethanol and water.",
        ],
        answerIndex: 1,
        explanation:
          "In the ethanol emulsion test, both ethanol and water are colourless, so a negative result stays completely clear (no milky emulsion forms). Students frequently mix up negative baseline colours across tests, quoting blue (Benedict's/Biuret) or orange-brown (iodine).",
        difficulty: "warmup",
        hints: [
          "What colour are pure ethanol and distilled water?",
          "A positive result is a cloudy white emulsion — what does it look like if no fat droplets form?",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-02",
        question: "To obtain a valid result in Benedict's test for reducing sugars, how should the reaction mixture be heated?",
        options: [
          "Left at room temperature for 10 minutes without heating",
          "Heated directly over a roaring Bunsen flame until boiled dry",
          "Chilled in an ice bath at 4 °C for 5 minutes",
          "Heated in a water bath at about 80 °C for 2–5 minutes",
        ],
        answerIndex: 3,
        explanation:
          "Benedict's test requires heating in a water bath at roughly 80 °C for 2–5 minutes so reducing sugars can reduce Cu²⁺ to brick-red Cu⁺ safely and evenly. Leaving it cold causes a false negative, while boiling dry over an open flame is unsafe and ruins the test.",
        difficulty: "warmup",
        hints: [
          "Benedict's test is the one standard food test that definitely requires heating.",
          "Recall the safe laboratory apparatus and approximate temperature recommended in the guide.",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-03",
        question: "A student crushes a peanut with cold water, filters the liquid, and adds ethanol to the watery filtrate, seeing no cloudy emulsion. Why did the test fail to detect fat in the peanut?",
        options: [
          "Fat does not dissolve in water, so the sample must be shaken with ethanol FIRST before pouring into cold water.",
          "The student forgot to heat the peanut and ethanol mixture in an 80 °C water bath.",
          "Peanuts contain only solid fats, which must be boiled with dilute hydrochloric acid before testing.",
          "Ethanol destroys triglycerides on contact unless Biuret reagent is added first.",
        ],
        answerIndex: 0,
        explanation:
          "Lipids are insoluble in water, so shaking the peanut with water first leaves the fat behind in the solid residue. You must shake the sample with ethanol FIRST to dissolve the fat, then pour the ethanol layer into cold water so the fat comes out as tiny droplets, giving a cloudy white emulsion.",
        difficulty: "core",
        hints: [
          "Does fat dissolve in water or in ethanol?",
          "If you filter a crushed peanut in water, where does the insoluble fat end up?",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-04",
        question: "Whole cow's milk contains lactose (a reducing sugar), protein, and lipid, but no starch. Which set of four food-test results is expected?",
        options: [
          "Iodine: blue-black; Benedict's: brick-red; Biuret: blue; ethanol: clear",
          "Iodine: orange-brown; Benedict's: blue; Biuret: purple; ethanol: cloudy white",
          "Iodine: orange-brown; Benedict's: brick-red; Biuret: purple; ethanol: cloudy white",
          "Iodine: blue-black; Benedict's: brick-red; Biuret: purple; ethanol: cloudy white",
        ],
        answerIndex: 2,
        explanation:
          "Because milk lacks starch, iodine stays orange-brown. Lactose is a reducing sugar (Benedict's turns brick-red on heating), milk proteins turn Biuret purple, and milk fat produces a cloudy white emulsion with ethanol and water. A common trap is thinking milk contains starch or that lactose is non-reducing.",
        difficulty: "core",
        hints: [
          "Check starch first: milk has no starch, so iodine must stay orange-brown.",
          "Now verify positive results for the three molecules present: reducing sugar, protein, and fat.",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-05",
        question: "A student tests four unknown clear liquids with iodine, heated Benedict's, and Biuret reagents. Which result set matches a pure solution of table sugar (sucrose)?",
        options: [
          "Iodine: blue-black; Benedict's: blue; Biuret: blue",
          "Iodine: orange-brown; Benedict's: brick-red; Biuret: blue",
          "Iodine: orange-brown; Benedict's: blue; Biuret: purple",
          "Iodine: orange-brown; Benedict's: blue; Biuret: blue",
        ],
        answerIndex: 3,
        explanation:
          "Sucrose is a non-reducing disaccharide, so without acid hydrolysis it gives a negative (blue) Benedict's result; it also contains no starch (iodine stays orange-brown) and no protein (Biuret stays blue). The biggest trap is expecting sucrose to turn Benedict's brick-red because it tastes sweet.",
        difficulty: "core",
        hints: [
          "Is sucrose a reducing sugar or a non-reducing sugar?",
          "Does pure table sugar contain any starch or protein?",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-06",
        question: "A student investigates whether boiling red pepper juice destroys vitamin C by comparing fresh juice and boiled juice with 2 cm³ of DCPIP. What are the independent and dependent variables?",
        options: [
          "Independent: whether the juice was fresh or boiled | Dependent: number of drops needed to decolourise DCPIP",
          "Independent: volume of DCPIP used | Dependent: whether the juice was fresh or boiled",
          "Independent: number of drops needed to decolourise DCPIP | Dependent: concentration of DCPIP",
          "Independent: room temperature | Dependent: colour of the fresh pepper juice before testing",
        ],
        answerIndex: 0,
        explanation:
          "The independent variable is what the investigator deliberately changes (fresh vs boiled juice), and the dependent variable is what is measured as the outcome (drops of juice needed to decolourise DCPIP). Volume and concentration of DCPIP are controlled variables, not independent variables.",
        difficulty: "core",
        hints: [
          "IV = what the student intentionally changes between the two samples.",
          "DV = the measurement recorded to judge the effect of that change.",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
      },
      {
        id: "bio-molecules-bm6-07",
        question: "When comparing the vitamin C content of three fruit juices using the DCPIP drop-counting method, why must the student use the same pipette and the same volume of DCPIP for each juice?",
        options: [
          "To make sure every juice requires the exact same number of drops to turn colourless",
          "To speed up the boiling of DCPIP inside the 80 °C water bath",
          "To control drop size and DCPIP amount so differences in drop count reflect only vitamin C concentration",
          "To prevent oxygen in the air from converting vitamin C into starch during the test",
        ],
        answerIndex: 2,
        explanation:
          "Keeping DCPIP volume, DCPIP concentration, and drop size constant ensures a fair test: any variation in the number of drops needed is caused solely by differences in vitamin C concentration. DCPIP does not need heating, and controlled variables make comparisons valid rather than making results identical.",
        difficulty: "core",
        hints: [
          "If one pipette delivered drops twice as large as another, would the drop count still be a fair comparison?",
          "Controlled variables ensure only the independent variable affects the dependent variable.",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
      },
      {
        id: "bio-molecules-bm6-08",
        question: "In a Benedict's test practical, a student's negative control tube (containing distilled water and Benedict's solution) turns yellow after heating. What is the most likely cause?",
        options: [
          "Distilled water always turns yellow when heated above 60 °C.",
          "The tube or reagent was contaminated with reducing sugar, producing a false positive.",
          "The water bath was not hot enough, producing a false negative.",
          "The distilled water reacted with air to synthesise starch molecules.",
        ],
        answerIndex: 1,
        explanation:
          "Pure distilled water contains no reducing sugar and should remain blue after heating. Turning yellow shows reducing sugar is present where none should be — indicating contamination of the glassware or reagent (a false positive). Insufficient heat would keep a sugar solution blue (false negative), not turn water yellow.",
        difficulty: "core",
        hints: [
          "What colour SHOULD distilled water stay after heating with Benedict's solution?",
          "A positive colour appearing in a negative control means unwanted sugar got into the tube or reagent.",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
      },
      {
        id: "bio-molecules-bm6-09",
        question: "Why is Benedict's test described as semi-quantitative rather than fully quantitative?",
        options: [
          "Its colour scale ranks approximate reducing-sugar levels without measuring an exact numerical concentration.",
          "It can only detect half of the glucose molecules present in any food sample before the reagent runs out.",
          "It requires heating only half of the test tubes in a water bath while leaving the rest at room temperature.",
          "It measures protein and starch concentrations at the exact same time as measuring reducing sugar levels.",
        ],
        answerIndex: 0,
        explanation:
          "Semi-quantitative means the test gives an approximate estimate of amount — the blue → green → yellow → orange → brick-red sequence lets you compare and rank samples, without measuring an exact mass per unit volume. Students sometimes take 'semi-' literally to mean 'half the sugar'.",
        difficulty: "core",
        hints: [
          "Think about what 'qualitative' (yes/no) and 'quantitative' (exact number) mean.",
          "Where does ranking samples by colour shades sit between 'yes/no' and an exact number in g/dm³?",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-10",
        question: "After adding iodine solution to a potato extract, a student writes in her conclusion column: 'Turned blue-black.' How should she improve this conclusion?",
        options: [
          "Change the wording to 'positive control worked' without referring to the potato sample.",
          "Record the exact temperature of the 80 °C water bath used to heat the iodine mixture.",
          "Write 'test failed' unless Benedict's test on the same extract also turns blue-black.",
          "State the conclusion in terms of the molecule detected: 'Starch is present in the extract.'",
        ],
        answerIndex: 3,
        explanation:
          "In food-test tables, 'turned blue-black' is an observation, whereas a valid conclusion must name the biological molecule detected ('starch is present'). Restating only the colour loses marks on exam questions that ask for a conclusion.",
        difficulty: "core",
        hints: [
          "Distinguish between an observation (what you see) and a conclusion (what it means biologically).",
          "Which biological molecule is confirmed by a blue-black iodine colour?",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
      },
      {
        id: "bio-molecules-bm6-11",
        question: "An unknown clear food extract gives these test results: iodine stays orange-brown; heated Benedict's stays blue; Biuret turns violet; ethanol emulsion stays clear. Which sample was tested?",
        options: [
          "Dilute glucose syrup",
          "Egg-white protein solution",
          "Crushed rice starch paste",
          "Pure sunflower oil",
        ],
        answerIndex: 1,
        explanation:
          "Only the Biuret test is positive (violet), showing protein is present while starch (orange-brown), reducing sugar (blue), and lipid (clear) are absent — matching an egg-white protein solution. Students sometimes misread orange-brown iodine as positive or confuse violet Biuret with starch.",
        difficulty: "core",
        hints: [
          "Identify which ONE of the four tests gave a positive result.",
          "Biuret turning violet detects which class of biological molecule?",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-12",
        question: "A student tests dark purple blackberry juice with Biuret reagent and cannot tell whether a purple colour change occurred. What experimental problem is this, and how can she reduce it?",
        options: [
          "Thermal denaturation of proteins — cool the juice in an ice bath before adding Biuret reagent.",
          "False negative caused by fruit acid — neutralise the juice with cold ethanol before testing.",
          "Colour interference from dark pigments — dilute the juice or compare against a blank control.",
          "Incomplete acid hydrolysis — boil the juice with dilute hydrochloric acid before Biuret testing.",
        ],
        answerIndex: 2,
        explanation:
          "Opaque or dark-coloured food samples cause colour interference that masks subtle reagent colour changes; comparing against an untreated blank control (or diluting the sample) helps judge whether a genuine shift occurred. Acid boiling and ethanol do not solve pigment masking in the Biuret test.",
        difficulty: "core",
        hints: [
          "Blackberry juice is ALREADY dark purple before you even add Biuret reagent.",
          "What experimental error happens when a sample's natural colour hides the test colour?",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
      },
      {
        id: "bio-molecules-bm6-13",
        question: "To confirm that a food extract contains the non-reducing sugar sucrose, why must a student FIRST test an untreated portion directly with Benedict's solution before carrying out acid hydrolysis?",
        options: [
          "To confirm no reducing sugars are already present, otherwise a brick-red result after hydrolysis cannot prove sucrose.",
          "Because heating with Benedict's solution first is chemically required to activate the dilute hydrochloric acid later.",
          "Because alkaline Benedict's solution breaks down and removes all starch and protein from the extract before boiling.",
          "To convert sucrose directly into soluble maltose so that sodium hydrogencarbonate can dissolve it before heating.",
        ],
        answerIndex: 0,
        explanation:
          "If the untreated sample already contains glucose or another reducing sugar, it would turn brick-red both before and after hydrolysis — so you could not tell whether sucrose was present. Confirming a blue negative result first shows that the brick-red precipitate came from something the acid broke down. That is sucrose, as long as an iodine test shows there is no starch (hot acid breaks starch down too).",
        difficulty: "challenge",
        hints: [
          "Suppose the food already contained glucose — what would happen after acid hydrolysis and Benedict's testing?",
          "How do you prove the reducing sugars appeared ONLY because acid broke down a non-reducing sugar?",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
      },
      {
        id: "bio-molecules-bm6-14",
        question: "A starch suspension is incubated with human salivary amylase at 37 °C for 20 minutes until digestion is complete. Which pair of food-test results on the final mixture confirms complete digestion of starch into maltose?",
        options: [
          "Iodine turns blue-black; heated Benedict's stays blue",
          "Iodine stays orange-brown; heated Benedict's turns brick-red",
          "Iodine stays orange-brown; Biuret stays blue",
          "Iodine turns blue-black; heated Benedict's turns brick-red",
        ],
        answerIndex: 1,
        explanation:
          "Once amylase has completely hydrolysed starch into maltose, no starch remains (so iodine stays orange-brown), while the newly produced maltose is a reducing sugar (so heated Benedict's turns brick-red). Seeing BOTH blue-black and brick-red would indicate only partial digestion, and Biuret tests for protein (amylase itself is a protein).",
        difficulty: "challenge",
        hints: [
          "If starch digestion is COMPLETE, is any starch left to react with iodine?",
          "Amylase breaks starch into maltose — is maltose a reducing sugar or a non-reducing sugar?",
        ],
        guideRef: "Food Tests",
      },
      {
        id: "bio-molecules-bm6-15",
        question: "A food extract stays blue when tested with working Biuret reagent alongside a purple positive control. Which statement is the most scientifically accurate conclusion?",
        options: [
          "The Biuret test failed to work and produced an invalid result.",
          "The food extract definitely contains starch and fat instead of protein.",
          "Protein is either absent from the extract or present below the detection limit of the test.",
          "The food extract contains denatured proteins that no longer have peptide bonds.",
        ],
        answerIndex: 2,
        explanation:
          "Because the positive control worked, a negative (blue) result is valid and shows protein is absent or below the test's detection limit — it does not mean the test failed. Denaturation alters 3-D folding without breaking peptide bonds, so denatured proteins still test purple with Biuret.",
        difficulty: "challenge",
        hints: [
          "A negative result with a working positive control is valid data, not a failed test.",
          "Could a tiny trace of protein still be below what the eye can detect?",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
      },
      {
        id: "bio-molecules-bm6-16",
        question: "A copying error changes a short sequence of bases inside a gene on a DNA molecule. What direct molecular effect can this change have in the cell?",
        options: [
          "All carbohydrates in the cell immediately lose their 2 : 1 hydrogen-to-oxygen ratio.",
          "The DNA sugar-phosphate backbone turns into a single chain of fatty acids.",
          "Water inside the cytoplasm loses its polarity and can no longer dissolve ions.",
          "The gene specifies a different amino acid order, which can alter the protein's 3-D shape and function.",
        ],
        answerIndex: 3,
        explanation:
          "A gene is a length of DNA whose base sequence codes for the specific order of amino acids in a protein. Altering that base sequence can change the amino acid sequence, changing how the polypeptide folds into its 3-D shape and affecting the protein's function.",
        difficulty: "challenge",
        hints: [
          "Recall what a gene codes for: the order of monomers in which class of molecule?",
          "Follow the chain of cause and effect: DNA base order → amino acid sequence → protein 3-D shape.",
        ],
        guideRef: "DNA — The Molecule of Inheritance",
      },
      {
        id: "bio-molecules-bm6-17",
        question: "Which row correctly matches a large biological molecule to BOTH its subunit(s) AND the type of covalent bond joining them?",
        options: [
          "Starch | amino acids | peptide bond",
          "Triglyceride | glycerol and fatty acids | glycosidic bond",
          "Glycogen | glucose | glycosidic bond",
          "Protein | nucleotides | ester bond",
        ],
        answerIndex: 2,
        explanation:
          "Glycogen is a polysaccharide built from glucose monomers joined by glycosidic bonds. Each other row mismatches a class with another's monomers or bond type (triglycerides use ester bonds, starch uses glucose and glycosidic bonds, and proteins use amino acids and peptide bonds).",
        difficulty: "challenge",
        hints: [
          "Check the monomer column first: starch is made of glucose, and proteins are made of amino acids.",
          "Now verify the bond column: triglycerides use ester bonds, whereas carbohydrates use glycosidic bonds.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm6-18",
        question: "Compare the chemical formulas of glucose (C₆H₁₂O₆), sucrose (C₁₂H₂₂O₁₁), and a saturated fatty acid (C₁₆H₃₂O₂). Which statement about their hydrogen-to-oxygen (H : O) atomic ratios is correct?",
        options: [
          "Both glucose and sucrose have a 2 : 1 H : O ratio, whereas the fatty acid has a 16 : 1 H : O ratio.",
          "Only glucose has a 2 : 1 H : O ratio; sucrose has a 1 : 1 ratio because water was removed.",
          "All three molecules have a 2 : 1 H : O ratio because they all contain only C, H, and O.",
          "The fatty acid has a lower H : O ratio than glucose because it contains more oxygen.",
        ],
        answerIndex: 0,
        explanation:
          "Simplifying the H : O ratios gives glucose 12 : 6 = 2 : 1, sucrose 22 : 11 = 2 : 1 (removing H₂O during condensation removes H and O in a 2 : 1 ratio, leaving the ratio unchanged!), and the fatty acid 32 : 2 = 16 : 1. A frequent trap is assuming condensation destroys the 2 : 1 H : O ratio in disaccharides.",
        difficulty: "challenge",
        hints: [
          "Simplify each H : O ratio by dividing both numbers by the oxygen count.",
          "Check sucrose carefully: what is 22 divided by 11?",
          "Now check the fatty acid: what is 32 divided by 2?",
        ],
        guideRef: "Elements in Biological Molecules",
      },
      {
        id: "bio-molecules-bm6-19",
        question: "A flowering plant transports sugar from its leaves to its roots, stores energy inside root cells, and builds strong new root cell walls. Which row correctly matches each role to the carbohydrate used?",
        options: [
          "Transport: glucose | Storage: glycogen | Cell wall: starch",
          "Transport: starch | Storage: sucrose | Cell wall: cellulose",
          "Transport: maltose | Storage: cellulose | Cell wall: starch",
          "Transport: sucrose | Storage: starch | Cell wall: cellulose",
        ],
        answerIndex: 3,
        explanation:
          "Plants transport sucrose (a soluble disaccharide), store energy as insoluble starch, and build tough cell walls from straight cellulose fibres. Common mistakes are putting glycogen in plants (glycogen is the animal energy store) or swapping transport sucrose with storage starch.",
        difficulty: "challenge",
        hints: [
          "Eliminate any row that puts glycogen in a plant — glycogen belongs to animals.",
          "Remember which carbohydrate forms plant cell walls and which disaccharide is transported in plants.",
        ],
        guideRef: "Small Molecules Building Large Ones",
      },
      {
        id: "bio-molecules-bm6-20",
        question: "A student tests three fruit juices with 2 cm³ of DCPIP. Juice P needs 6 drops to decolourise the dye, Juice Q needs 12 drops, and Juice R stays blue even after 40 drops. Which conclusion is best supported?",
        options: [
          "Juice Q has twice the vitamin C concentration of Juice P, and Juice R has the highest concentration.",
          "Juice P has twice the vitamin C concentration of Juice Q, while Juice R contains no detectable vitamin C.",
          "Juice P and Juice Q have equal vitamin C concentrations, while Juice R contains starch.",
          "Juice R has the highest vitamin C concentration because it accepted the most drops without fading.",
        ],
        answerIndex: 1,
        explanation:
          "Fewer drops to decolourise the same volume of DCPIP means higher vitamin C concentration: Juice P needs half as many drops as Juice Q (6 vs 12), so Juice P is twice as concentrated. Because Juice R never decolourised DCPIP, vitamin C is absent or below the detection limit — students often misread 'more drops' as 'more vitamin C'.",
        difficulty: "challenge",
        hints: [
          "Compare 6 drops vs 12 drops: which juice delivers the required amount of vitamin C in a smaller volume?",
          "If DCPIP remains blue, did the juice reduce the dye?",
        ],
        guideRef: "Designing and Interpreting Food-Test Experiments",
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
