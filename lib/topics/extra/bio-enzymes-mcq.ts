import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-enzymes-bm1-11",
    question: "Which enzyme copies genetic information inside living cells during DNA replication?",
    options: [
      "DNA polymerase",
      "Salivary amylase",
      "Stomach pepsin",
      "Potato catalase",
    ],
    answerIndex: 0,
    explanation:
      "DNA polymerase is the enzyme that catalyses the copying of genetic information during DNA replication. Students often confuse it with digestive enzymes such as amylase or pepsin, which break down food molecules instead.",
    guideRef: "Enzymes as Biological Catalysts",
    difficulty: "warmup",
    hints: [
      "Look for an enzyme whose name includes the molecule being copied.",
      "Amylase, pepsin, and catalase act on starch, protein, and hydrogen peroxide respectively.",
    ],
  },
  {
    id: "bio-enzymes-bm1-12",
    question: "Which row correctly matches an enzyme to the substrate it acts upon?",
    options: [
      "Amylase — proteins",
      "Catalase — starch",
      "Protease — lipids",
      "Lipase — lipids",
    ],
    answerIndex: 3,
    explanation:
      "Most enzymes are named after their substrate with the suffix -ase, so lipase breaks down lipids (fats). A common trap is pairing amylase with proteins or catalase with starch, when amylase digests starch and catalase breaks down hydrogen peroxide.",
    guideRef: "Enzymes as Biological Catalysts",
    difficulty: "warmup",
    hints: [
      "Enzyme names usually begin with the root of their substrate name.",
      "Check which pairing uses matching root words for both enzyme and substrate.",
    ],
  },
  {
    id: "bio-enzymes-bm1-13",
    question: "What produces the precise three-dimensional shape of an enzyme's active site?",
    options: [
      "Chains of glucose molecules joined tightly together",
      "Layers of insoluble fat coating the outside of the cell",
      "Specific amino acid residues folded within the protein",
      "Mineral salts dissolved around the substrate molecule",
    ],
    answerIndex: 2,
    explanation:
      "Enzymes are proteins whose active site is formed by specific amino acid residues arranged in a precise 3D shape. Assuming enzymes are built from glucose or fat is a common misconception that forgets enzymes are protein molecules.",
    guideRef: "The Lock-and-Key Model",
    difficulty: "core",
    hints: [
      "Recall which class of biological molecule every enzyme belongs to.",
      "What smaller building blocks make up a protein molecule?",
    ],
  },
  {
    id: "bio-enzymes-bm1-14",
    question:
      "A student adds a piece of raw liver to hydrogen peroxide and sees rapid fizzing. When fizzing stops, she adds fresh hydrogen peroxide to the same liver piece and fizzing resumes immediately. What does this show?",
    options: [
      "Catalase in the liver was not used up and can be reused.",
      "New catalase molecules were formed from the oxygen bubbles.",
      "Hydrogen peroxide permanently converts liver into an acid.",
      "The first batch of catalase was consumed and replaced by starch.",
    ],
    answerIndex: 0,
    explanation:
      "Because catalase is a biological catalyst, it is regenerated unchanged after each reaction and immediately catalyses fresh hydrogen peroxide. Many students mistakenly think fizzing stops because the enzyme ran out, rather than because the first batch of substrate was used up.",
    guideRef: "Enzymes as Biological Catalysts",
    difficulty: "core",
    hints: [
      "Why did fizzing stop the first time — did the enzyme or the substrate run out?",
      "If the same liver works again immediately, was the catalase consumed?",
    ],
  },
  {
    id: "bio-enzymes-bm1-15",
    question:
      "In the lock-and-key model, what happens to the enzyme immediately after the products leave the active site?",
    options: [
      "The active site permanently closes so no further binding occurs.",
      "The unchanged active site is free to bind another substrate molecule.",
      "The enzyme splits into two product molecules and disappears.",
      "The active site reshapes itself to digest a different type of nutrient.",
    ],
    answerIndex: 1,
    explanation:
      "Once products are released, the enzyme returns to its original state with its active site intact and ready for the next complementary substrate. A frequent misconception is believing the enzyme is destroyed or changes specificity after one cycle.",
    guideRef: "The Lock-and-Key Model",
    difficulty: "core",
    hints: [
      "Does a lock break or change shape after you remove the key?",
      "Remember that enzymes are catalysts and remain unchanged after the reaction.",
    ],
  },
  {
    id: "bio-enzymes-bm1-16",
    question:
      "Why do living cells rely on enzymes instead of high temperatures to speed up metabolic reactions?",
    options: [
      "High temperatures slow down the movement of all substrate molecules.",
      "Enzymes supply extra heat energy directly to every substrate molecule.",
      "High temperatures prevent products from leaving the cell membrane.",
      "Enzymes allow reactions to run rapidly at mild temperatures safe for cells.",
    ],
    answerIndex: 3,
    explanation:
      "Enzymes lower activation energy so essential reactions happen quickly at gentle cellular temperatures without damaging cell proteins. A common trap is thinking enzymes supply energy, when in fact they lower the energy barrier needed to start the reaction.",
    guideRef: "Enzymes as Biological Catalysts",
    difficulty: "core",
    hints: [
      "What would very high temperatures do to living cells and their proteins?",
      "Think about how enzymes speed up reactions under mild physiological conditions.",
    ],
  },
  {
    id: "bio-enzymes-bm1-17",
    question:
      "A test tube contains a mixture of starch, protein, and lipid at 37 °C and pH 7. Only salivary amylase is added. After 15 minutes, which change will have occurred?",
    options: [
      "All three nutrients will be broken down at the same rate.",
      "Only the protein will be broken down into soluble products.",
      "Only the starch will be broken down; protein and lipid remain unchanged.",
      "None of the nutrients will change because three substrates block the tube.",
    ],
    answerIndex: 2,
    explanation:
      "Enzyme specificity means only starch has a 3D shape complementary to salivary amylase's active site, so protein and lipid cannot bind and remain intact. Thinking all nutrients digest together ignores the shape-based specificity of the active site.",
    guideRef: "The Lock-and-Key Model",
    difficulty: "core",
    hints: [
      "Which single substrate matches the active site of amylase?",
      "Can amylase form an enzyme–substrate complex with protein or lipid?",
    ],
  },
  {
    id: "bio-enzymes-bm1-18",
    question:
      "How does forming an enzyme–substrate complex lower the activation energy of a chemical reaction?",
    options: [
      "By orienting the substrate correctly and straining bonds so they break more easily.",
      "By heating the surrounding water until all reactant molecules begin to boil.",
      "By chemically combining with the substrate to become part of the final product.",
      "By increasing the total number of substrate molecules present in the solution.",
    ],
    answerIndex: 0,
    explanation:
      "Binding at the active site holds the substrate in a favourable orientation and strains its bonds, reducing the energy barrier required for reaction. Students often wrongly assume enzymes heat the solution or become part of the product.",
    guideRef: "Enzymes as Biological Catalysts",
    difficulty: "challenge",
    hints: [
      "Does an enzyme change the temperature of the water or add new substrate?",
      "Think about what holding a substrate tightly inside the active site does to its bonds.",
    ],
    strategy: "Link enzyme–substrate binding directly to reducing the energy barrier for bond changes.",
  },
  {
    id: "bio-enzymes-bm1-19",
    question:
      "Which key principle is shared by BOTH the lock-and-key model and the induced-fit model of enzyme action?",
    options: [
      "The active site is completely rigid and cannot flex even slightly.",
      "Any biological molecule can bind as long as the temperature is 37 °C.",
      "The enzyme is permanently consumed as soon as the products form.",
      "Specificity depends on a complementary fit between substrate and active site.",
    ],
    answerIndex: 3,
    explanation:
      "While induced-fit adds slight flexing of the active site as the substrate binds, both models agree that enzyme specificity comes from a complementary shape match. Assuming induced-fit means any random substrate can fit is a classic trap.",
    guideRef: "The Lock-and-Key Model",
    difficulty: "challenge",
    hints: [
      "Induced-fit refines lock-and-key rather than replacing its core explanation of specificity.",
      "Which feature stays true even if the active site moulds slightly around the substrate?",
    ],
    strategy: "Separate the detail that changed (rigidity vs slight flexing) from the core principle kept by both models.",
  },
  {
    id: "bio-enzymes-bm1-20",
    question:
      "Inside a cell, Reaction X is catalysed by Enzyme 1 and Reaction Y is catalysed by Enzyme 2. If a cell contains no Enzyme 2 at all, what is the effect on the two reactions?",
    options: [
      "Both reactions stop because Enzyme 1 needs Enzyme 2 to stay folded.",
      "Reaction X continues normally, whereas Reaction Y becomes extremely slow.",
      "Enzyme 1 takes over and catalyses both Reaction X and Reaction Y equally.",
      "Reaction Y speeds up because more cellular energy is available for it.",
    ],
    answerIndex: 1,
    explanation:
      "Because enzymes are specific to their own substrates, Enzyme 1 continues catalysing Reaction X as normal but cannot fit the substrate of Reaction Y, so Reaction Y slows dramatically. Assuming one enzyme can substitute for another contradicts enzyme specificity.",
    guideRef: "The Lock-and-Key Model",
    difficulty: "challenge",
    hints: [
      "Can Enzyme 1 bind the substrate for Reaction Y?",
      "Remember that each enzyme catalyses only one specific reaction (or a very narrow range).",
    ],
    strategy: "Apply enzyme specificity separately to each reaction in the pair.",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-enzymes-bm2-11",
    question:
      "Why do IGCSE mark schemes penalise a student who writes that boiling water 'kills' an enzyme?",
    options: [
      "Because enzymes can survive boiling water without any structural damage.",
      "Because boiling water only slows enzymes down without changing their shape.",
      "Because enzymes live inside bacteria that are immune to high temperatures.",
      "Because enzymes are non-living protein molecules, so they are denatured instead.",
    ],
    answerIndex: 3,
    explanation:
      "Enzymes are protein molecules, not living cells or organisms, so they cannot be 'killed'; the correct scientific term for heat-induced loss of active-site shape is denatured. Saying boiling water causes no damage or only slows enzymes confuses high heat with cold temperatures.",
    guideRef: "Common Misconceptions and Exam Technique",
    difficulty: "warmup",
    hints: [
      "Are enzymes living organisms or chemical molecules?",
      "What is the exact scientific word examiners require for heat-damaged enzymes?",
    ],
  },
  {
    id: "bio-enzymes-bm2-12",
    question:
      "Research laboratories routinely store extracted enzyme samples in freezers at −80 °C. Why does freezing preserve enzyme function?",
    options: [
      "Very low temperature slows movement reversibly without breaking active-site bonds.",
      "Freezing permanently locks extra kinetic energy inside the polypeptide chain.",
      "Ice crystals reshape the active site so it binds a wider range of substrates.",
      "Enzymes reach their optimum reaction rate when stored well below 0 °C.",
    ],
    answerIndex: 0,
    explanation:
      "Low temperatures greatly reduce kinetic energy without disrupting the bonds maintaining the 3D active site, so normal activity returns when the sample is thawed and warmed. A widespread misconception is thinking cold temperatures denature or destroy enzymes.",
    guideRef: "Common Misconceptions and Exam Technique",
    difficulty: "warmup",
    hints: [
      "Does cooling break the hydrogen bonds holding the active site together?",
      "Think about the difference between reversible slowing and irreversible denaturation.",
    ],
  },
  {
    id: "bio-enzymes-bm2-13",
    question:
      "Above an enzyme's optimum temperature, excessive thermal energy causes the active site to lose its complementary shape because it breaks:",
    options: [
      "the chemical bonds inside every substrate molecule before collisions occur.",
      "the cell walls surrounding the enzyme molecules so their contents leak out.",
      "hydrogen bonds and other interactions maintaining the enzyme's 3D shape.",
      "the surrounding water molecules into solid crystals that block binding.",
    ],
    answerIndex: 2,
    explanation:
      "High thermal energy breaks hydrogen bonds and other weak interactions that hold the enzyme's folded 3D structure, distorting the active site permanently. A common trap is thinking the substrate itself denatures or that enzymes have cell walls.",
    guideRef: "Effect of Temperature on Enzyme Activity",
    difficulty: "core",
    hints: [
      "Which part of the enzyme–substrate pair is a folded protein held by weak bonds?",
      "Name the bonds in the enzyme that are broken by excessive heat.",
    ],
  },
  {
    id: "bio-enzymes-bm2-14",
    question:
      "A human enzyme has an optimum temperature of 37 °C. How does its reaction rate change when the temperature is raised from 17 °C to 27 °C?",
    options: [
      "The rate falls steadily because the enzyme begins to denature above 20 °C.",
      "The rate increases because molecules gain kinetic energy and collide more often.",
      "The rate stays constant because both temperatures are below body temperature.",
      "The rate drops to zero because the active site becomes rigid at 27 °C.",
    ],
    answerIndex: 1,
    explanation:
      "Both 17 °C and 27 °C lie below the 37 °C optimum, so raising the temperature gives enzyme and substrate molecules more kinetic energy, increasing collision frequency and reaction rate. Students sometimes wrongly think an enzyme only works at its exact optimum.",
    guideRef: "Effect of Temperature on Enzyme Activity",
    difficulty: "core",
    hints: [
      "Check whether 27 °C is below or above the optimum of 37 °C.",
      "What happens to molecular kinetic energy and collisions as temperature rises towards the optimum?",
    ],
  },
  {
    id: "bio-enzymes-bm2-15",
    question:
      "A student plots the time taken for amylase to digest starch on the y-axis against temperature (10 °C to 60 °C) on the x-axis. What shape will the graph show?",
    options: [
      "A U-shaped curve falling to a minimum time at the optimum, then rising steeply.",
      "A bell-shaped curve rising to a maximum time at the optimum, then falling.",
      "A straight diagonal line rising smoothly from 10 °C all the way to 60 °C.",
      "A horizontal flat line because time taken does not depend on temperature.",
    ],
    answerIndex: 0,
    explanation:
      "Faster reaction rate means a shorter time taken, so time is smallest at the optimum temperature and very long at low temperatures or when denatured—forming a U-shaped curve. A classic exam trap is sketching the bell-shaped rate curve without checking that the y-axis is time.",
    guideRef: "Common Misconceptions and Exam Technique",
    difficulty: "core",
    hints: [
      "Always check the y-axis label: is it rate or time taken?",
      "At the optimum temperature, is the time taken for digestion shortest or longest?",
    ],
    strategy: "Invert the rate trend: highest rate at the optimum corresponds to the shortest time taken.",
  },
  {
    id: "bio-enzymes-bm2-16",
    question:
      "Why is the falling right-hand side of a rate–temperature graph typically much steeper than the rising left-hand side?",
    options: [
      "Because all substrate molecules suddenly freeze above the optimum temperature.",
      "Because the enzyme starts being consumed twice as fast above the optimum.",
      "Because kinetic energy drops immediately to zero past the optimum temperature.",
      "Because once thermal energy breaks key bonds, active sites collapse rapidly.",
    ],
    answerIndex: 3,
    explanation:
      "Below the optimum, kinetic energy increases gradually, but once temperature passes the optimum threshold, enough hydrogen bonds break together that the 3D active site collapses swiftly across enzyme molecules. Kinetic energy actually continues to rise at higher temperatures—it does not drop to zero.",
    guideRef: "Effect of Temperature on Enzyme Activity",
    difficulty: "core",
    hints: [
      "Does molecular kinetic energy decrease above the optimum? No—it keeps increasing.",
      "What sudden structural event happens to the enzyme once a temperature threshold is passed?",
    ],
  },
  {
    id: "bio-enzymes-bm2-17",
    question:
      "Below its optimum temperature, an enzyme catalyses a reaction at 3.5 arbitrary units at 10 °C and 7.0 arbitrary units at 20 °C. What is the Q₁₀ value over this interval?",
    options: ["0.5", "1.5", "2.0", "3.5"],
    answerIndex: 2,
    explanation:
      "Q₁₀ is the factor by which the rate changes for a 10 °C rise: rate at 20 °C ÷ rate at 10 °C = 7.0 ÷ 3.5 = 2.0. Subtracting the two rates (7.0 − 3.5 = 3.5) or inverting the fraction (3.5 ÷ 7.0 = 0.5) are common calculation errors.",
    guideRef: "Effect of Temperature on Enzyme Activity",
    difficulty: "core",
    hints: [
      "Q₁₀ = (rate at T + 10 °C) ÷ (rate at T).",
      "Divide the rate at 20 °C by the rate at 10 °C, rather than subtracting them.",
    ],
    strategy: "Compute the ratio 7.0 ÷ 3.5 = 2.0 for the single 10 °C rise.",
  },
  {
    id: "bio-enzymes-bm2-18",
    question:
      "A biologist records an enzyme's activity at 35 °C as 48 units/min, then lowers the water bath to 15 °C. Given that Q₁₀ = 2.0 across this range, what activity should she expect at 15 °C?",
    options: ["6 units/min", "16 units/min", "24 units/min", "12 units/min"],
    answerIndex: 3,
    explanation:
      "Cooling from 35 °C to 15 °C is two 10 °C decreases, so we divide by 2 twice: 48 ÷ 2 = 24 units/min at 25 °C, and 24 ÷ 2 = 12 units/min at 15 °C. Dividing by 2 only once (24 units/min) or dividing by 3 (16 units/min) misses how Q₁₀ compounds every 10 °C.",
    guideRef: "Effect of Temperature on Enzyme Activity",
    difficulty: "challenge",
    hints: [
      "Count how many 10 °C steps lie between 35 °C and 15 °C.",
      "Lowering the temperature reverses the doubling, so halve the rate for each 10 °C drop.",
      "48 ÷ 2 = 24 at 25 °C; halve once more for 15 °C.",
    ],
    strategy: "Work backwards step-by-step: divide by Q₁₀ = 2 for each 10 °C decrease (48 → 24 → 12).",
  },
  {
    id: "bio-enzymes-bm2-19",
    question:
      "Using Q₁₀ = 2.0, a student predicts that a human enzyme with a rate of 10 units at 30 °C will reach 40 units at 50 °C. In the lab, the measured rate at 50 °C is only 3 units. What best explains this?",
    options: [
      "Q₁₀ = 2.0 applies only to enzymes from plants, never to human enzymes.",
      "Above the ~37 °C optimum, denaturation changes active sites and outweighs faster collisions.",
      "At 50 °C the substrate molecules move too slowly to collide with active sites.",
      "Human enzymes stop following collision theory once the temperature passes 30 °C.",
    ],
    answerIndex: 1,
    explanation:
      "The Q₁₀ ≈ 2 rule only holds below the optimum temperature. For a human enzyme (optimum ~37 °C), 50 °C is high enough to denature most enzyme molecules, causing the rate to crash despite faster molecular movement. Assuming molecules slow down at 50 °C is a common misconception.",
    guideRef: "Effect of Temperature on Enzyme Activity",
    difficulty: "challenge",
    hints: [
      "What is the approximate optimum temperature of most human enzymes?",
      "Does the Q₁₀ ≈ 2 rule still work once denaturation begins?",
    ],
    strategy: "Compare 50 °C against the human optimum (~37 °C) to see why the Q₁₀ prediction breaks down.",
  },
  {
    id: "bio-enzymes-bm2-20",
    question:
      "Two identical samples of salivary amylase are treated differently for 10 minutes: Sample X is kept in an ice bath at 2 °C, and Sample Y is kept in hot water at 85 °C. Both are then placed at 37 °C with starch. What will be observed?",
    options: [
      "Sample X digests starch rapidly, whereas Sample Y shows no digestion.",
      "Both Sample X and Sample Y digest starch equally rapidly at 37 °C.",
      "Sample Y digests starch rapidly, whereas Sample X stays permanently inactive.",
      "Neither Sample X nor Sample Y digests starch because both were denatured.",
    ],
    answerIndex: 0,
    explanation:
      "Chilling Sample X at 2 °C slowed it reversibly without altering its active site, so warming to 37 °C restores full activity. Heating Sample Y to 85 °C permanently denatured its active site, so cooling back to 37 °C cannot restore activity. Treating cold and heat as equally permanent is a frequent exam trap.",
    guideRef: "Effect of Temperature on Enzyme Activity",
    difficulty: "challenge",
    hints: [
      "Which treatment causes irreversible denaturation and which only slows molecules temporarily?",
      "What happens to each sample's active site once both are brought to 37 °C?",
    ],
    strategy: "Evaluate reversibility for each sample separately before combining them into the final outcome.",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-enzymes-bm3-11",
    question: "What is the approximate optimum pH of the enzyme catalase?",
    options: ["pH 2", "pH 4", "pH 7", "pH 11"],
    answerIndex: 2,
    explanation:
      "Catalase works fastest at about pH 7 (neutral), matching the neutral interior of most cells such as liver and potato cells. Selecting pH 2 confuses catalase with stomach pepsin.",
    guideRef: "Effect of pH on Enzyme Activity",
    difficulty: "warmup",
    hints: [
      "Catalase works inside normal plant and animal cells, not inside stomach acid.",
      "Which pH value represents neutral conditions?",
    ],
  },
  {
    id: "bio-enzymes-bm3-12",
    question:
      "How does a graph of reaction rate against substrate concentration differ from graphs of rate against temperature or pH?",
    options: [
      "It rises and then levels off into a plateau instead of falling back down.",
      "It starts at its highest value and then drops steeply to zero.",
      "It shows a sharp narrow peak at one exact substrate concentration.",
      "It stays completely flat because substrate concentration never alters rate.",
    ],
    answerIndex: 0,
    explanation:
      "Unlike temperature and pH, increasing substrate concentration never denatures the enzyme, so the curve rises and then plateaus when active sites are saturated rather than falling back to zero. Drawing a bell curve for substrate concentration is a very common student error.",
    guideRef: "Effect of Substrate Concentration",
    difficulty: "warmup",
    hints: [
      "Does adding extra substrate ever denature an enzyme?",
      "What happens to the curve once every active site is occupied?",
    ],
  },
  {
    id: "bio-enzymes-bm3-13",
    question:
      "Salivary amylase starts breaking down starch in the mouth (pH 7), then is swallowed with food into the stomach (pH 2). What happens to salivary amylase inside the stomach?",
    options: [
      "Its rate doubles because stomach acid speeds up all digestive enzymes.",
      "It switches its active site to start digesting proteins alongside pepsin.",
      "It continues digesting starch at the same speed until the meal leaves.",
      "The strongly acidic pH denatures its active site, stopping starch digestion.",
    ],
    answerIndex: 3,
    explanation:
      "Salivary amylase has an optimum pH of 7; at pH 2 in the stomach, high H⁺ concentration disrupts its active-site bonds and denatures it, halting starch digestion. A common misconception is assuming all digestive enzymes work throughout the entire gut regardless of pH.",
    guideRef: "Effect of pH on Enzyme Activity",
    difficulty: "core",
    hints: [
      "Compare salivary amylase's optimum pH (7) with the pH of gastric juice (2).",
      "What happens to an enzyme exposed to a pH five units away from its optimum?",
    ],
  },
  {
    id: "bio-enzymes-bm3-14",
    question:
      "Pepsin and trypsin are both proteases that break down proteins, yet pepsin has an optimum pH of 2 while trypsin has an optimum pH of 8. What does this demonstrate?",
    options: [
      "Proteases do not depend on active-site shape to catalyse protein digestion.",
      "Enzymes acting on the same substrate type can be adapted to different pH environments.",
      "Both enzymes would achieve their maximum rate if mixed together at pH 5.",
      "Trypsin is denatured by neutral water and only works in strong stomach acid.",
    ],
    answerIndex: 1,
    explanation:
      "Pepsin is adapted to the strongly acidic stomach (pH 2) and trypsin to the slightly alkaline small intestine (pH 8), showing that even enzymes digesting the same nutrient class have optima suited to their body location. Averaging their optima to pH 5 is a trap—both enzymes work poorly at pH 5.",
    guideRef: "Effect of pH on Enzyme Activity",
    difficulty: "core",
    hints: [
      "Think about where pepsin and trypsin are located in the digestive system.",
      "Why do two different proteases exist at different stages of digestion?",
    ],
  },
  {
    id: "bio-enzymes-bm3-15",
    question:
      "When a strong alkali is added to an enzyme solution at its optimum pH, which particles disrupt the charged amino acid side chains in the active site?",
    options: [
      "Hydroxide ions (OH⁻) present in the alkaline solution",
      "Hydrogen ions (H⁺) released in excess by the strong alkali",
      "Oxygen molecules (O₂) produced from the broken substrate",
      "Starch molecules competing for the folded polypeptide backbone",
    ],
    answerIndex: 0,
    explanation:
      "Alkalis contain excess hydroxide ions (OH⁻), which interact with charged amino acid side chains and alter the ionic and hydrogen bonds maintaining the active-site shape. Confusing OH⁻ (from alkalis) with H⁺ (from acids) is a frequent cross-subject science trap.",
    guideRef: "Effect of pH on Enzyme Activity",
    difficulty: "core",
    hints: [
      "Acids supply excess H⁺ ions; which ions are supplied in excess by alkalis?",
      "These charged ions interact with charged amino acid side chains.",
    ],
  },
  {
    id: "bio-enzymes-bm3-16",
    question:
      "At very low substrate concentration, many active sites are empty. If you double the substrate concentration in this region, how does the reaction rate change?",
    options: [
      "It stays unchanged because enzyme concentration is already limiting the rate.",
      "It halves because extra substrate molecules block each other from colliding.",
      "It drops to zero because excess substrate begins to denature the active sites.",
      "It roughly doubles because successful collisions with free active sites double.",
    ],
    answerIndex: 3,
    explanation:
      "At very low substrate concentration, rate is roughly directly proportional to substrate concentration because plenty of free active sites are spare, so doubling substrate doubles the rate of enzyme–substrate complex formation. Thinking the rate stays constant confuses the low-concentration phase with the saturated plateau.",
    guideRef: "Effect of Substrate Concentration",
    difficulty: "core",
    hints: [
      "At very low substrate concentration, are active sites saturated or mostly empty?",
      "Remember the mathematical relationship in Phase 1: rate is roughly directly proportional to substrate concentration.",
    ],
  },
  {
    id: "bio-enzymes-bm3-17",
    question:
      "An enzyme-controlled reaction at 37 °C and optimum pH has reached its horizontal plateau at high substrate concentration. What change will increase the reaction rate further?",
    options: [
      "Adding even more substrate to the reaction mixture",
      "Cooling the water bath down from 37 °C to 20 °C",
      "Increasing the enzyme concentration to add more active sites",
      "Lowering the pH by three units to add more H⁺ ions",
    ],
    answerIndex: 2,
    explanation:
      "On the plateau, every active site is saturated, so enzyme concentration is the limiting factor; adding more enzyme provides more active sites and raises the maximum rate. Adding more substrate has no effect because there are no empty active sites left to bind it.",
    guideRef: "Effect of Substrate Concentration",
    difficulty: "core",
    hints: [
      "Why did the reaction stop speeding up when more substrate was added?",
      "Which factor is now limiting the number of reactions happening each second?",
    ],
  },
  {
    id: "bio-enzymes-bm3-18",
    question:
      "Why does raising the substrate concentration to extremely high levels never make the rate–substrate concentration graph fall back toward zero?",
    options: [
      "Extra substrate molecules do not break the bonds that maintain active-site shape.",
      "Extra substrate molecules keep supplying heat energy to speed up collisions.",
      "High substrate concentration creates new active sites on every enzyme molecule.",
      "Substrate molecules prevent the solution from ever reaching saturation.",
    ],
    answerIndex: 0,
    explanation:
      "Increasing substrate concentration only fills up available active sites; unlike high temperature or extreme pH, it does not break the hydrogen or ionic bonds holding the active site, so denaturation never occurs. Claiming extra substrate creates new active sites is incorrect.",
    guideRef: "Effect of Substrate Concentration",
    difficulty: "challenge",
    hints: [
      "What causes the downward slope on temperature and pH graphs?",
      "Does having lots of substrate cause that same structural damage to the enzyme?",
    ],
  },
  {
    id: "bio-enzymes-bm3-19",
    question:
      "A student keeps substrate in large excess throughout an investigation and tests enzyme concentrations of 1%, 2%, 3%, and 4% at optimum temperature and pH. What trend should she expect for the initial rate?",
    options: [
      "The rate stays flat across all four tubes because substrate is in excess.",
      "The rate keeps increasing across all four tubes because more active sites are available.",
      "The rate rises from 1% to 2%, then falls sharply at 3% and 4% due to denaturation.",
      "The rate decreases steadily because crowded enzyme molecules destroy the substrate.",
    ],
    answerIndex: 1,
    explanation:
      "When substrate is in excess, there is plenty of substrate for every active site added, so increasing enzyme concentration raises the rate continuously. Students often mix up excess-substrate enzyme curves with fixed-enzyme substrate curves and wrongly expect a plateau or fall.",
    guideRef: "Effect of Substrate Concentration",
    difficulty: "challenge",
    hints: [
      "Check which variable is changing here: enzyme concentration, NOT substrate concentration.",
      "Since substrate is in excess, will the newly added active sites stay empty or get busy immediately?",
    ],
    strategy: "Identify what is in excess (substrate) and what is increasing (active sites), then trace collision frequency.",
  },
  {
    id: "bio-enzymes-bm3-20",
    question:
      "A researcher tests an unknown human digestive enzyme across five pH values and records these rates: pH 2 (0 units), pH 5 (4 units), pH 7 (18 units), pH 8 (24 units), and pH 11 (1 unit). Where in the body is this enzyme most likely active?",
    options: [
      "In the stomach, because it shows zero activity in acidic juice at pH 2.",
      "In the mouth, because its highest activity occurs in neutral saliva at pH 7.",
      "In gastric glands, because human proteases work best at strongly alkaline pH 11.",
      "In the small intestine, because its peak rate occurs at slightly alkaline pH 8.",
    ],
    answerIndex: 3,
    explanation:
      "The maximum rate (24 units) occurs at pH 8, which matches the slightly alkaline conditions of the small intestine where trypsin operates. A common trap is picking the mouth because pH 7 also has a fairly high rate (18 units), rather than identifying the true peak at pH 8.",
    guideRef: "Effect of pH on Enzyme Activity",
    difficulty: "challenge",
    hints: [
      "Scan the data to find the pH with the highest numerical rate.",
      "Match that optimum pH to the digestive organ with the matching conditions.",
    ],
    strategy: "Locate the peak value in the data table (24 units at pH 8) before linking it to body location.",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-enzymes-bm4-11",
    question:
      "Which enzyme is added to crushed fruit in the food industry to break down pectin, increasing juice yield and producing clearer juice?",
    options: ["Pectinase", "Lactase", "Isomerase", "Catalase"],
    answerIndex: 0,
    explanation:
      "Pectinase breaks down pectin in fruit cell walls, releasing more juice and removing cloudiness. Students sometimes confuse it with lactase (used for lactose-free milk) or isomerase (used to make fructose).",
    guideRef: "Uses of Enzymes",
    difficulty: "warmup",
    hints: [
      "Look for the enzyme name derived directly from the substrate 'pectin'.",
      "Remember the -ase naming rule for enzymes.",
    ],
  },
  {
    id: "bio-enzymes-bm4-12",
    question:
      "Lactase is used industrially to produce lactose-free milk for lactose-intolerant people. Which two products are formed when lactase breaks down lactose?",
    options: [
      "Starch and maltose",
      "Fatty acids and glycerol",
      "Glucose and galactose",
      "Amino acids and urea",
    ],
    answerIndex: 2,
    explanation:
      "Lactase hydrolyses the milk sugar lactose into glucose and galactose, which lactose-intolerant people can absorb comfortably. Choosing fatty acids and glycerol or amino acids confuses carbohydrate digestion with lipid or protein digestion.",
    guideRef: "Uses of Enzymes",
    difficulty: "warmup",
    hints: [
      "Lactose is a sugar (carbohydrate), so its breakdown products must also be simple sugars.",
      "Recall the two monosaccharides named in the Uses of Enzymes guide section.",
    ],
  },
  {
    id: "bio-enzymes-bm4-13",
    question: "Why is the enzyme isomerase used in the manufacture of slimming and diet foods?",
    options: [
      "It digests fat molecules in meals so they cannot be absorbed.",
      "It removes all lactose from dairy products before bottling.",
      "It breaks down starch into insoluble fibre to add bulk to food.",
      "It converts glucose into much sweeter fructose, so less sugar is needed.",
    ],
    answerIndex: 3,
    explanation:
      "Isomerase converts glucose into fructose, which tastes much sweeter than glucose, allowing manufacturers to use a smaller amount for the same sweetness in diet foods. Confusing isomerase with lipase (fat digestion) or lactase (lactose removal) is a common exam slip.",
    guideRef: "Uses of Enzymes",
    difficulty: "core",
    hints: [
      "Isomerase rearranges one simple sugar into a sweeter simple sugar.",
      "Why would using a sweeter sugar help in slimming foods?",
    ],
  },
  {
    id: "bio-enzymes-bm4-14",
    question: "Why do manufacturers add proteases to some baby foods?",
    options: [
      "To convert milk lactose into sweeter fructose for better taste.",
      "To pre-digest proteins into smaller molecules that infants absorb more easily.",
      "To break down fruit cell walls so the food becomes clear and runny.",
      "To sterilise the baby food by boiling away harmful bacteria at 100 °C.",
    ],
    answerIndex: 1,
    explanation:
      "Proteases partially digest large protein molecules in baby food into smaller, more easily absorbed fragments suited to an infant's developing digestive system. Picking fruit cell walls confuses protease with pectinase.",
    guideRef: "Uses of Enzymes",
    difficulty: "core",
    hints: [
      "Which nutrient do proteases act upon?",
      "Think about why partially broken-down food helps very young babies.",
    ],
  },
  {
    id: "bio-enzymes-bm4-15",
    question:
      "A student investigates the effect of temperature on amylase activity, but forgets to add a buffer solution and the pH drifts slightly in two of the test tubes. How does this affect the investigation?",
    options: [
      "It improves the investigation by testing two factors at the same time.",
      "It has no effect because amylase works equally fast at every pH value.",
      "It guarantees that starch will turn the iodine orange-brown immediately.",
      "It makes the results invalid because pH was not controlled as a constant variable.",
    ],
    answerIndex: 3,
    explanation:
      "In a fair test only one independent variable (temperature) may change; without a buffer to keep pH constant, changes in reaction time could be caused by pH drift rather than temperature. Thinking it is better to test two variables at once breaks a core experimental design rule.",
    guideRef: "Investigating Enzyme Activity",
    difficulty: "core",
    hints: [
      "What is the job of a buffer solution in a temperature investigation?",
      "How many variables should be allowed to change in a fair test?",
    ],
  },
  {
    id: "bio-enzymes-bm4-16",
    question: "Which balanced chemical equation correctly shows the reaction catalysed by catalase?",
    options: [
      "2H₂O₂ → 2H₂O + O₂",
      "H₂O₂ → H₂ + O₂",
      "2H₂O → 2H₂ + O₂",
      "2H₂O₂ → H₂O + 2O₂",
    ],
    answerIndex: 0,
    explanation:
      "Catalase breaks down hydrogen peroxide (H₂O₂) into water (H₂O) and oxygen gas (O₂): 2H₂O₂ → 2H₂O + O₂ has 4 H and 4 O atoms on both sides. Choosing H₂O₂ → H₂ + O₂ is a frequent trap because students forget water—not hydrogen gas—is formed, while 2H₂O₂ → H₂O + 2O₂ is unbalanced.",
    guideRef: "Investigating Enzyme Activity",
    difficulty: "core",
    hints: [
      "What are the two products of breaking down hydrogen peroxide: water and which gas?",
      "Count the hydrogen and oxygen atoms on both sides to verify the equation is balanced.",
    ],
    strategy: "Check both the products (water + oxygen) and atom balance (4 H and 4 O on each side).",
  },
  {
    id: "bio-enzymes-bm4-17",
    question:
      "A person tries to remove a dried blood stain from a cotton shirt using biological washing powder in a 90 °C boil-wash cycle, but the stain stays behind. What is the best explanation?",
    options: [
      "Blood stains contain only starch, so proteases and lipases cannot digest them.",
      "Biological washing powders only start working once the water exceeds 100 °C.",
      "The 90 °C water denatured the protease enzymes so they could not digest the stain.",
      "Hot water prevented the small soluble products from dissolving in the rinse.",
    ],
    answerIndex: 2,
    explanation:
      "Blood is rich in protein digested by proteases in biological powders, but at 90 °C the protease active sites denature and stop working. Assuming biological powders work best in boiling water is a common everyday misconception—they are designed for lower-temperature washes.",
    guideRef: "Uses of Enzymes",
    difficulty: "core",
    hints: [
      "What kind of stain is blood (protein, fat, or starch), and which enzyme digests it?",
      "What happens to enzymes when wash water is very hot (90 °C)?",
    ],
  },
  {
    id: "bio-enzymes-bm4-18",
    question:
      "In an amylase–starch experiment at 35 °C, a student tests a drop of mixture with iodine every 30 s and records: 0 s blue-black, 30 s blue-black, 60 s blue-black, 90 s orange-brown, 120 s orange-brown. What time should be recorded for complete starch digestion?",
    options: ["30 s", "90 s", "60 s", "120 s"],
    answerIndex: 1,
    explanation:
      "Starch is still present at 60 s (blue-black), and 90 s is the first test where the iodine stays orange-brown, indicating all starch has been digested. Recording 60 s (the last positive starch test) or 120 s (a later repeated negative test) are common data-reading errors.",
    guideRef: "Investigating Enzyme Activity",
    difficulty: "core",
    hints: [
      "What colour is iodine solution when no starch remains?",
      "Look for the FIRST time interval when the iodine stays orange-brown.",
    ],
  },
  {
    id: "bio-enzymes-bm4-19",
    question:
      "In a catalase investigation using potato discs, 45 cm³ of oxygen is collected in 60 s at 25 °C, while 90 cm³ of oxygen is collected in 40 s at 35 °C. How many times faster is the mean rate at 35 °C than at 25 °C?",
    options: [
      "1.5 times faster",
      "2.0 times faster",
      "4.0 times faster",
      "3.0 times faster",
    ],
    answerIndex: 3,
    explanation:
      "Mean rate = volume ÷ time. At 25 °C, rate = 45 ÷ 60 = 0.75 cm³/s; at 35 °C, rate = 90 ÷ 40 = 2.25 cm³/s. Comparing the two: 2.25 ÷ 0.75 = 3.0 times faster. Choosing 2.0 times faster is a classic trap caused by comparing volumes (90 ÷ 45) while ignoring the different time intervals.",
    guideRef: "Investigating Enzyme Activity",
    difficulty: "challenge",
    hints: [
      "Calculate the mean rate (volume ÷ time) separately for 25 °C and 35 °C.",
      "25 °C: 45 ÷ 60 = 0.75 cm³/s; 35 °C: 90 ÷ 40 = 2.25 cm³/s.",
      "Divide the faster rate by the slower rate.",
    ],
    strategy: "Always convert both trials to rates (cm³/s) before taking a ratio: (90/40) ÷ (45/60) = 2.25 ÷ 0.75 = 3.0.",
  },
  {
    id: "bio-enzymes-bm4-20",
    question:
      "A student plans to investigate how hydrogen peroxide concentration affects catalase activity using potato discs. Which set of variables must ALL be kept constant for a fair test?",
    options: [
      "Temperature, pH, solution volume, and the number and size of potato discs",
      "Hydrogen peroxide concentration, temperature, and volume of oxygen collected",
      "Temperature, volume of oxygen collected, and time taken for fizzing to stop",
      "pH, concentration of hydrogen peroxide, and the surface area of potato discs",
    ],
    answerIndex: 0,
    explanation:
      "Hydrogen peroxide concentration is the independent variable and oxygen volume per unit time is the dependent variable, so neither can be held constant; instead temperature, pH, solution volume, and potato disc number/size must all be controlled. Including the independent or dependent variable among control variables is a common exam mistake.",
    guideRef: "Investigating Enzyme Activity",
    difficulty: "challenge",
    hints: [
      "First name the independent variable (what you deliberately change) and the dependent variable (what you measure).",
      "Eliminate any choice that includes either the independent or dependent variable as a control.",
    ],
    strategy: "Rule out lists containing hydrogen peroxide concentration (IV) or oxygen volume (DV).",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-enzymes-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied scenarios, experimental controls, industrial biotechnology, and rate calculations.",
    questions: [
      {
        id: "bio-enzymes-bm5-01",
        question:
          "Which enzyme in biological washing powders breaks down greasy butter and cooking-oil stains on clothes?",
        options: ["Pectinase", "Lipase", "Isomerase", "Amylase"],
        answerIndex: 1,
        explanation:
          "Lipases digest fat and grease (lipid) stains into small soluble products that wash away easily. Students sometimes pick amylase (which acts on starch) or pectinase (used in fruit-juice production) instead.",
        guideRef: "Uses of Enzymes",
        difficulty: "warmup",
        hints: [
          "Butter and cooking oil are fats (lipids).",
          "Match the biological molecule class to the enzyme ending in -ase.",
        ],
      },
      {
        id: "bio-enzymes-bm5-02",
        question:
          "Which metabolic process depends on enzymes to build glucose molecules from carbon dioxide and water in plant cells?",
        options: [
          "Aerobic respiration",
          "Protein digestion",
          "DNA replication",
          "Photosynthesis",
        ],
        answerIndex: 3,
        explanation:
          "Photosynthesis uses enzymes to synthesise glucose from carbon dioxide and water. A common slip is confusing photosynthesis with respiration, which breaks down glucose to release energy rather than building it.",
        guideRef: "Enzymes as Biological Catalysts",
        difficulty: "warmup",
        hints: [
          "Notice the direction of the reaction: building glucose from CO₂ and water.",
          "Which plant process makes glucose rather than breaking it down?",
        ],
      },
      {
        id: "bio-enzymes-bm5-03",
        question:
          "How do the enzymes in biological washing powders remove stubborn protein and grease stains from clothing?",
        options: [
          "They break large, insoluble stain molecules into small, soluble ones that wash away.",
          "They chemically bleach stain pigments white without changing molecule size.",
          "They coat the fabric with a waxy layer so water cannot soak into the stains.",
          "They bind permanently to the stains and pull them out as solid enzyme lumps.",
        ],
        answerIndex: 0,
        explanation:
          "Proteases and lipases digest large, insoluble stain molecules into small, soluble products that dissolve in the wash water and rinse out cleanly. Thinking enzymes bleach stains or bind permanently forgets that enzymes catalyse breakdown and remain unchanged.",
        guideRef: "Uses of Enzymes",
        difficulty: "warmup",
        hints: [
          "Why is an insoluble stain hard to rinse out with water alone?",
          "What change in size and solubility happens when an enzyme digests a large molecule?",
        ],
      },
      {
        id: "bio-enzymes-bm5-04",
        question:
          "Which piece of laboratory apparatus is best for accurately measuring the volume of oxygen gas produced over time in a catalase experiment?",
        options: [
          "A white ceramic spotting tile",
          "A mercury-in-glass thermometer",
          "A calibrated gas syringe",
          "A glass dropping pipette",
        ],
        answerIndex: 2,
        explanation:
          "A gas syringe directly collects and measures the volume of oxygen gas produced per unit time so the rate (volume ÷ time) can be calculated accurately. A spotting tile is used for the iodine test with amylase and starch, not for collecting gas.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "warmup",
        hints: [
          "Catalase produces a gas (O₂) from hydrogen peroxide.",
          "Which instrument is designed specifically to capture and read gas volumes?",
        ],
      },
      {
        id: "bio-enzymes-bm5-05",
        question:
          "Before mixing amylase and starch in a temperature investigation, why should the two separate test tubes be left in the water bath for several minutes first?",
        options: [
          "So both solutions reach the chosen test temperature before the reaction begins.",
          "So the amylase has enough time to digest the starch before mixing occurs.",
          "So all dissolved oxygen escapes from the water bath prior to timing.",
          "So the iodine solution on the spotting tile warms up to match the water bath.",
        ],
        answerIndex: 0,
        explanation:
          "Equilibrating the separate tubes in the water bath ensures the reaction starts at the exact target temperature rather than drifting from room temperature during the first minute. Waiting cannot digest the starch before mixing because the enzyme and substrate are still in separate tubes.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "core",
        hints: [
          "What temperature are the solutions at when you first pour them into test tubes?",
          "If you mix them immediately, will the reaction begin at the water bath's temperature?",
        ],
      },
      {
        id: "bio-enzymes-bm5-06",
        question:
          "A technician monitors starch breakdown by adding a drop of reaction mixture to iodine on a spotting tile once every 60 s at 40 °C. The iodine stays orange-brown for the first time at 180 s. How could she modify the procedure to measure the digestion time more precisely?",
        options: [
          "Heat the spotting tile over a flame so the iodine dries faster.",
          "Double the volume of starch while keeping the sampling gap at 60 s.",
          "Test drops at shorter intervals, such as every 10 s, to narrow the end-point.",
          "Stop using iodine solution and guess when the solution looks clearer.",
        ],
        answerIndex: 2,
        explanation:
          "Sampling only every 60 s leaves a wide uncertainty because starch could have disappeared at any moment between 120 s and 180 s; sampling every 10 s pinpoints the end-point far more precisely. Heating the spotting tile or guessing by eye reduces rather than improves precision.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "core",
        hints: [
          "With a 60 s gap between drops, could starch have vanished at 125 s instead of 180 s?",
          "How can you reduce the timing gap between the last blue-black drop and the first orange-brown drop?",
        ],
      },
      {
        id: "bio-enzymes-bm5-07",
        question:
          "Which group of enzymes is used in the food and brewing industries to convert starch into sugar syrup?",
        options: [
          "Proteases (such as pepsin)",
          "Carbohydrases (such as amylase)",
          "Lipases (fat-digesting enzymes)",
          "Catalases (peroxide enzymes)",
        ],
        answerIndex: 1,
        explanation:
          "Carbohydrases such as amylase break down starch into sugar syrup for use in food manufacture and brewing. A frequent trap is picking proteases or lipases, which act on proteins and lipids rather than starch.",
        guideRef: "Uses of Enzymes",
        difficulty: "core",
        hints: [
          "Starch is a carbohydrate.",
          "Which enzyme family digests starch into simpler sugars?",
        ],
      },
      {
        id: "bio-enzymes-bm5-08",
        question:
          "Which statement identifies two genuine limitations of using biological washing powders?",
        options: [
          "They only remove starch stains and require boiling water to activate.",
          "They destroy cotton fabrics instantly and cannot dissolve in warm water.",
          "They are permanently used up after one stain molecule and cost ten times more.",
          "They are denatured by very hot washes and can cause allergies in some people.",
        ],
        answerIndex: 3,
        explanation:
          "Biological washing powders lose effectiveness in very hot water (denaturation), can trigger skin or respiratory allergies in sensitive users, and can damage wool and silk, which are made of protein. Claiming they need boiling water or are used up after one reaction directly contradicts how enzymes behave.",
        guideRef: "Uses of Enzymes",
        difficulty: "core",
        hints: [
          "Recall both a temperature-related drawback and a human-health drawback from the guide.",
          "Rule out statements that contradict the properties of catalysts or denaturation.",
        ],
      },
      {
        id: "bio-enzymes-bm5-09",
        question:
          "In a catalase practical, a student sets up an extra control tube containing boiled potato discs and fresh hydrogen peroxide. No oxygen gas is collected. What does this control confirm?",
        options: [
          "That hydrogen peroxide can only decompose when heated above 80 °C in glass.",
          "That potato cells contain no dissolved water once they have been boiled thoroughly.",
          "That rapid oxygen release needs active catalase rather than potato tissue alone.",
          "That boiled potato absorbs all the oxygen gas produced by hydrogen peroxide.",
        ],
        answerIndex: 2,
        explanation:
          "Boiling denatures catalase while leaving the rest of the potato tissue present, so collecting zero oxygen proves that active catalase—not another substance in potato or the glass tube—causes rapid decomposition of H₂O₂. Thinking boiled potato absorbs oxygen misunderstands the purpose of a denatured-enzyme control.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "core",
        hints: [
          "What specific thing in the potato discs was altered by boiling?",
          "Why include a tube that is identical in every way except that the enzyme is denatured?",
        ],
      },
      {
        id: "bio-enzymes-bm5-10",
        question:
          "A student tests the digestion of solid cubes of boiled egg white (protein) by pepsin at four different pH values at 37 °C. At which pH will the egg white cubes break down fastest?",
        options: [
          "pH 2, matching the acidic conditions where pepsin works best.",
          "pH 7, because every human enzyme works fastest in neutral solution.",
          "pH 8, matching the alkaline conditions of the small intestine.",
          "pH 12, because strong alkali helps pepsin dissolve solid protein.",
        ],
        answerIndex: 0,
        explanation:
          "Pepsin is a stomach protease with an optimum pH of about 2, so it breaks down egg-white protein fastest at pH 2. Picking pH 7 falls for the 'all enzymes peak at neutral pH' misconception, and pH 8 matches trypsin rather than pepsin.",
        guideRef: "Effect of pH on Enzyme Activity",
        difficulty: "core",
        hints: [
          "Recall where pepsin works in the human digestive system.",
          "What is pepsin's optimum pH?",
        ],
      },
      {
        id: "bio-enzymes-bm5-11",
        question:
          "In a supermarket analogy for substrate concentration, enzyme active sites are compared to checkout tills and substrate molecules to shoppers. What does the flat plateau of the rate–substrate graph represent?",
        options: [
          "All the checkout tills have broken down and closed permanently.",
          "No shoppers are left in the supermarket, so the tills sit empty.",
          "Half the tills are open while shoppers slowly enter the store.",
          "Every till is busy with a queue, so extra shoppers cannot increase throughput.",
        ],
        answerIndex: 3,
        explanation:
          "On the plateau, every active site is continuously occupied (saturated), just like every checkout till operating flat out with waiting queues—adding more shoppers (substrate) cannot raise the rate. Saying the tills broke down confuses saturation with denaturation.",
        guideRef: "Effect of Substrate Concentration",
        difficulty: "core",
        hints: [
          "On the plateau, is the rate zero or is it at its maximum constant value?",
          "Are the active sites (tills) broken, empty, or completely busy?",
        ],
      },
      {
        id: "bio-enzymes-bm5-12",
        question:
          "A student repeats a catalase measurement three times at 30 °C and records oxygen volumes of 24 cm³, 26 cm³, and 11 cm³ in 20 s. What is the best way to calculate the mean volume?",
        options: [
          "Average all three values (24, 26, and 11) to get 20.3 cm³.",
          "Exclude 11 cm³ as an anomalous result and average 24 cm³ and 26 cm³ to get 25 cm³.",
          "Use only the highest reading (26 cm³) and ignore the other two trials.",
          "Subtract 11 cm³ from 26 cm³ to find the effective volume of 15 cm³.",
        ],
        answerIndex: 1,
        explanation:
          "Repeating trials lets you spot anomalies: 11 cm³ is far below the consistent pair (24 cm³ and 26 cm³), so excluding the anomaly and averaging the concordant results gives a more reliable mean of 25 cm³. Including a clear anomaly skews the mean downwards.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "core",
        hints: [
          "Look closely at the three numbers: do they all agree closely, or is one an outlier?",
          "What should scientists do with an obvious anomalous result before calculating a mean?",
        ],
      },
      {
        id: "bio-enzymes-bm5-13",
        question:
          "When a substrate is broken down inside an enzyme's active site, why do the products not remain permanently stuck to the enzyme?",
        options: [
          "The products have different shapes that no longer fit the active site, so they detach.",
          "The enzyme heats up and melts the products out of the active site.",
          "The active site permanently unfolds after each single reaction cycle.",
          "Water molecules push the enzyme apart into separate amino acids.",
        ],
        answerIndex: 0,
        explanation:
          "Once the chemical reaction converts the substrate into products, those products no longer have the complementary shape needed to bind tightly, so they diffuse away and leave the unchanged active site free. Claiming the active site unfolds confuses catalysis with denaturation.",
        guideRef: "The Lock-and-Key Model",
        difficulty: "core",
        hints: [
          "After a substrate splits into products, do the products have the same shape as the original substrate?",
          "Remember that the enzyme itself stays unchanged so it can bind another substrate.",
        ],
      },
      {
        id: "bio-enzymes-bm5-14",
        question:
          "In a beaker, 1 cm³ of catalase solution completely breaks down 50 cm³ of hydrogen peroxide until bubbling stops. A student then pours another 50 cm³ of fresh hydrogen peroxide into the same beaker without adding any more catalase. What happens next?",
        options: [
          "Nothing happens because the 1 cm³ of catalase was used up in the first reaction.",
          "Bubbling starts at half the speed because half the catalase molecules were consumed.",
          "Bubbling starts again because the catalase was not used up in the first reaction.",
          "The mixture freezes because catalase absorbs all the kinetic energy from the peroxide.",
        ],
        answerIndex: 2,
        explanation:
          "Enzymes are biological catalysts and are regenerated unchanged after every reaction cycle, so the same tiny volume of catalase immediately catalyses the fresh batch of hydrogen peroxide. (It may fizz more gently this time, but only because the water left from the first batch dilutes the mixture.) Predicting no reaction, or a slower one because catalase was consumed, reflects the common misconception that enzymes are used up.",
        guideRef: "Common Misconceptions and Exam Technique",
        difficulty: "core",
        hints: [
          "Are enzymes consumed during the reactions they catalyse?",
          "Think about how a tiny amount of enzyme can process enormous amounts of substrate.",
        ],
      },
      {
        id: "bio-enzymes-bm5-15",
        question:
          "Using relative rate = 1 / time, a student converts amylase digestion times into rates. At 20 °C digestion took 125 s, and at 35 °C it took 25 s. What are the relative rates at 20 °C and 35 °C?",
        options: [
          "0.040 s⁻¹ at 20 °C and 0.008 s⁻¹ at 35 °C",
          "0.080 s⁻¹ at 20 °C and 0.400 s⁻¹ at 35 °C",
          "0.0125 s⁻¹ at 20 °C and 0.025 s⁻¹ at 35 °C",
          "0.008 s⁻¹ at 20 °C and 0.040 s⁻¹ at 35 °C",
        ],
        answerIndex: 3,
        explanation:
          "At 20 °C, 1 ÷ 125 = 0.008 s⁻¹; at 35 °C, 1 ÷ 25 = 0.040 s⁻¹ (five times faster because digestion took one-fifth of the time). Swapping the two values confuses longer time with faster rate, and 0.080 / 0.400 are off by a factor of ten.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "challenge",
        hints: [
          "Calculate 1 ÷ 125 and 1 ÷ 25 carefully.",
          "Check place value: 1 ÷ 100 = 0.01, so 1 ÷ 125 must be slightly smaller than 0.01.",
          "Shorter digestion time (25 s) must correspond to the larger rate.",
        ],
        strategy: "Compute 1/125 = 0.008 and 1/25 = 0.040, then sanity-check that 35 °C has the higher rate.",
      },
      {
        id: "bio-enzymes-bm5-16",
        question:
          "An enzyme extracted from a cold-water Arctic fish has an optimum temperature of 12 °C, whereas human salivary amylase has an optimum of 37 °C. What will most likely happen to the Arctic fish enzyme if tested at 37 °C?",
        options: [
          "Its rate will reach a peak because every enzyme works fastest at 37 °C.",
          "Its activity will fall sharply because 37 °C is far above its optimum and denatures it.",
          "Its rate will double three times in a row with no change in active-site shape.",
          "It will adapt rapidly during the trial and shift its optimum temperature up to 37 °C.",
        ],
        answerIndex: 1,
        explanation:
          "Optimum temperatures depend on the organism; 37 °C is 25 °C above this fish enzyme's optimum of 12 °C, so excessive thermal energy breaks the bonds holding its active site and denatures it. Choosing maximum rate at 37 °C falls directly for the misconception that every enzyme shares the human 37 °C optimum.",
        guideRef: "Common Misconceptions and Exam Technique",
        difficulty: "challenge",
        hints: [
          "Is 37 °C the optimum for every organism on Earth, or only for many human enzymes?",
          "Compare 37 °C against the fish enzyme's optimum of 12 °C.",
        ],
        strategy: "Judge the test temperature relative to THAT specific enzyme's optimum, not 37 °C.",
      },
      {
        id: "bio-enzymes-bm5-17",
        question:
          "Salivary amylase (optimum pH 7) and trypsin (optimum pH 8) are both tested in separate test tubes at pH 2. How do their activities compare at pH 2?",
        options: [
          "Amylase is denatured, whereas trypsin works fast because all proteases prefer pH 2.",
          "Trypsin is denatured, whereas amylase works fast because starch needs acid to digest.",
          "Both amylase and trypsin lose activity because pH 2 is far below both of their optima.",
          "Both enzymes work at half speed because pH 2 only slows collisions reversibly.",
        ],
        answerIndex: 2,
        explanation:
          "At pH 2, conditions are five to six pH units below the optima of both salivary amylase (pH 7) and trypsin (pH 8), so high H⁺ levels disrupt charged side chains and denature both active sites. A common trap is assuming trypsin works at pH 2 simply because pepsin (another protease) does.",
        guideRef: "Effect of pH on Enzyme Activity",
        difficulty: "challenge",
        hints: [
          "Do NOT confuse trypsin (small intestine, pH 8) with pepsin (stomach, pH 2).",
          "How far away is pH 2 from pH 7 and from pH 8?",
        ],
        strategy: "Check each enzyme's own optimum pH against the test pH of 2.",
      },
      {
        id: "bio-enzymes-bm5-18",
        question:
          "A student measures the initial rate of oxygen release by a fixed amount of catalase at five hydrogen peroxide concentrations: 0.5% (4 cm³/min), 1.0% (8 cm³/min), 1.5% (12 cm³/min), 2.5% (15 cm³/min), and 4.0% (15 cm³/min). Between 2.5% and 4.0%, what limits the rate?",
        options: [
          "Catalase concentration, because all active sites are already saturated at 15 cm³/min.",
          "Hydrogen peroxide concentration, because too little substrate is present.",
          "Thermal denaturation, because 4.0% peroxide destroyed half the active sites.",
          "Lack of oxygen gas, because oxygen is a reactant needed by catalase.",
        ],
        answerIndex: 0,
        explanation:
          "From 2.5% to 4.0% the rate plateaus at 15 cm³/min despite adding much more substrate, showing all catalase active sites are saturated so enzyme concentration now limits the rate. Thinking substrate is still limiting ignores that raising H₂O₂ produced zero increase in rate.",
        guideRef: "Effect of Substrate Concentration",
        difficulty: "challenge",
        hints: [
          "Look at what happened to the rate when H₂O₂ jumped from 2.5% to 4.0%.",
          "When adding more substrate makes no difference, what is the limiting factor?",
        ],
        strategy: "Identify the plateau in the data (15 cm³/min at both 2.5% and 4.0%) and name the limiting factor on a plateau.",
      },
      {
        id: "bio-enzymes-bm5-19",
        question:
          "A juice factory adds pectinase to crushed apples in a warm tank at 40 °C to obtain clear juice. A thermostat fault heats the tank to 85 °C, and the juice yield drops sharply while turning cloudy. Why?",
        options: [
          "At 85 °C the pectin molecules became insoluble crystals that blocked the filter.",
          "At 85 °C the pectinase worked too fast and turned the juice back into starch.",
          "At 85 °C the fruit cells produced extra catalase that neutralised the pectinase.",
          "At 85 °C the pectinase denatured, so its active site could no longer break down pectin.",
        ],
        answerIndex: 3,
        explanation:
          "Pectinase is a protein enzyme; overheating the tank to 85 °C breaks bonds holding its 3D active site, denaturing it so pectin in the apple cells is no longer broken down—leaving juice trapped and cloudy. Claiming pectinase turned juice into starch misunderstands enzyme specificity.",
        guideRef: "Uses of Enzymes",
        difficulty: "challenge",
        hints: [
          "What does pectinase normally break down to give higher yield and clearer juice?",
          "What happens to an enzyme's active site at 85 °C?",
        ],
        strategy: "Combine industrial enzyme knowledge (pectinase breaks down pectin) with thermal denaturation at 85 °C.",
      },
      {
        id: "bio-enzymes-bm5-20",
        question:
          "An exam question asks you to 'describe' a rate–temperature graph showing an enzyme rising from 10 °C to a peak of 30 units at 40 °C, then dropping to 0 units at 60 °C. Which approach earns full description marks?",
        options: [
          "Write a single sentence stating that temperature changes the rate of the enzyme.",
          "Describe all three phases—rising to 40 °C, peaking at 30 units, then falling to 0 at 60 °C—quoting values.",
          "Only explain hydrogen bonds and kinetic energy without quoting any numbers from the axes.",
          "State that the enzyme is killed at 60 °C and works identically at every temperature below 40 °C.",
        ],
        answerIndex: 1,
        explanation:
          "Full-mark graph descriptions divide the temperature curve into three clear phases (rising, peak/optimum, falling) and quote concrete data values from both axes. Only giving mechanisms without trends or numbers misses 'describe' marks, and using 'killed' loses marks.",
        guideRef: "Common Misconceptions and Exam Technique",
        difficulty: "challenge",
        hints: [
          "Notice the command word: 'describe' asks what the graph shows, backed by data.",
          "How many phases should you identify on a rate–temperature curve?",
        ],
        strategy: "For 'describe' graph questions: state all three phases and quote numbers with units from both axes.",
      },
    ],
  },
  {
    id: "bio-enzymes-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synthesis, data analysis, troubleshooting experiments, and IGCSE exam misconceptions.",
    questions: [
      {
        id: "bio-enzymes-bm6-01",
        question: "What is the role of enzymes in cellular respiration?",
        options: [
          "They build glucose molecules from carbon dioxide and sunlight.",
          "They copy DNA strands before a cell divides into two.",
          "They catalyse the reactions that release energy from glucose.",
          "They break down insoluble food stains on cotton fabrics.",
        ],
        answerIndex: 2,
        explanation:
          "Respiration depends on intracellular enzymes that catalyse the breakdown reactions releasing energy from glucose. Building glucose from carbon dioxide describes photosynthesis, and copying DNA describes DNA replication.",
        guideRef: "Enzymes as Biological Catalysts",
        difficulty: "warmup",
        hints: [
          "Recall the overall purpose of cellular respiration in living cells.",
          "Distinguish respiration from photosynthesis and DNA replication.",
        ],
      },
      {
        id: "bio-enzymes-bm6-02",
        question:
          "Biological washing powders clean stained clothes effectively at 30 °C rather than 60 °C. What are two direct advantages of washing at this lower temperature?",
        options: [
          "It saves energy and money, and it protects fabrics that shrink or fade in hot water.",
          "It increases the rate of enzyme denaturation and kills every bacterium on the cloth.",
          "It makes the wash water harder and prevents soluble products from dissolving.",
          "It converts protein stains into starch so ordinary detergent can bleach them.",
        ],
        answerIndex: 0,
        explanation:
          "Working at lower temperatures reduces the electricity needed to heat wash water—saving energy and money—while protecting fabrics that would shrink or fade in hot water. Higher temperatures, not lower ones, cause enzyme denaturation.",
        guideRef: "Uses of Enzymes",
        difficulty: "warmup",
        hints: [
          "Heating washing-machine water uses a lot of electricity.",
          "Think about both energy cost and what very hot water does to some fabrics.",
        ],
      },
      {
        id: "bio-enzymes-bm6-03",
        question:
          "At the very start (t = 0 s) of an amylase–starch investigation, a student immediately tests a drop of the mixture with iodine solution. What colour should she observe, and why?",
        options: [
          "Orange-brown, because amylase digests all the starch instantaneously on contact.",
          "Colourless, because amylase neutralises the orange-brown colour of iodine.",
          "Bright green, because enzyme–substrate complexes turn iodine solution green.",
          "Blue-black, because starch is still present before digestion has had time to finish.",
        ],
        answerIndex: 3,
        explanation:
          "At t = 0 s, the starch has not yet been broken down, so iodine turns blue-black—confirming starch is present at the start of the experiment. Expecting orange-brown immediately forgets that enzyme digestion takes measurable time to complete.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "warmup",
        hints: [
          "At t = 0 s, has amylase had time to digest all the starch yet?",
          "What colour does iodine turn when starch is present?",
        ],
      },
      {
        id: "bio-enzymes-bm6-04",
        question:
          "In Emil Fischer's lock-and-key model of enzyme action, what do the 'lock' and the 'key' represent?",
        options: [
          "The lock is the substrate molecule and the key is the product released.",
          "The lock is the enzyme's active site and the key is the complementary substrate.",
          "The lock is the entire cell and the key is the enzyme entering the cytoplasm.",
          "The lock is the optimum temperature and the key is the buffer solution.",
        ],
        answerIndex: 1,
        explanation:
          "In the lock-and-key analogy, the active site on the enzyme is the lock and the specifically shaped substrate is the key that fits cleanly inside it. Reversing lock and key or calling the product the key mixes up the reactants and the catalytic pocket.",
        guideRef: "The Lock-and-Key Model",
        difficulty: "core",
        hints: [
          "Which one has the recessed cavity—the active site or the substrate?",
          "Which molecule fits into the active site like a key entering a keyhole?",
        ],
      },
      {
        id: "bio-enzymes-bm6-05",
        question:
          "A student places a mixture of amylase and starch in an ice bath at 0 °C for 10 minutes and finds the iodine still turns blue-black. Why was the starch not digested?",
        options: [
          "The amylase was permanently denatured by the 0 °C ice bath before starch was added.",
          "Iodine solution stops reacting with starch properly at temperatures below 10 °C.",
          "Molecules have less kinetic energy at 0 °C, so successful collisions are very rare.",
          "Starch changes into protein in cold water so amylase can no longer bind to it.",
        ],
        answerIndex: 2,
        explanation:
          "At 0 °C, enzyme and substrate molecules have less kinetic energy, so successful collisions with the active site are too rare for noticeable digestion in 10 minutes. Claiming the enzyme was denatured at 0 °C is a classic misconception—low temperature slows enzymes reversibly without altering active sites.",
        guideRef: "Effect of Temperature on Enzyme Activity",
        difficulty: "core",
        hints: [
          "Does 0 °C break bonds in the active site, or does it affect molecular movement?",
          "Connect temperature to kinetic energy and collision frequency.",
        ],
      },
      {
        id: "bio-enzymes-bm6-06",
        question:
          "A graph of activity against pH for catalase peaks at pH 7 and falls to zero at both pH 3 and pH 11. Why does catalase show zero activity at BOTH extremes?",
        options: [
          "Acid denatures catalase at pH 3, whereas alkali only freezes the substrate at pH 11.",
          "At pH 3 and pH 11 the hydrogen peroxide evaporates before reaching the enzyme.",
          "Catalase is used up rapidly at pH 3 and pH 11 before any oxygen can be measured.",
          "Both excess H⁺ ions (at pH 3) and excess OH⁻ ions (at pH 11) disrupt active-site shape.",
        ],
        answerIndex: 3,
        explanation:
          "Deviating far from optimum pH in either direction introduces excess H⁺ (acid) or OH⁻ (alkali) ions that alter charges on amino acid side chains and break bonds maintaining the active site, denaturing the enzyme at both extremes. Thinking only acids can denature enzymes misses the symmetrical effect of extreme alkalis.",
        guideRef: "Effect of pH on Enzyme Activity",
        difficulty: "core",
        hints: [
          "Remember that pH denaturation happens on BOTH sides of the optimum.",
          "Which ions are in excess at low pH (3) and at high pH (11)?",
        ],
      },
      {
        id: "bio-enzymes-bm6-07",
        question:
          "A student measures the rate of oxygen production using a fixed amount of catalase at four increasing hydrogen peroxide concentrations (0.5%, 1.0%, 2.0%, 4.0%). Which dataset matches the expected effect of substrate concentration?",
        options: [
          "0.5%: 3 cm³/s; 1.0%: 6 cm³/s; 2.0%: 10 cm³/s; 4.0%: 10 cm³/s",
          "0.5%: 3 cm³/s; 1.0%: 6 cm³/s; 2.0%: 10 cm³/s; 4.0%: 1 cm³/s",
          "0.5%: 10 cm³/s; 1.0%: 10 cm³/s; 2.0%: 6 cm³/s; 4.0%: 3 cm³/s",
          "0.5%: 3 cm³/s; 1.0%: 3 cm³/s; 2.0%: 3 cm³/s; 4.0%: 3 cm³/s",
        ],
        answerIndex: 0,
        explanation:
          "At low substrate concentrations the rate increases nearly proportionally (3 → 6 cm³/s), then climbs more gently and plateaus once all active sites are saturated (10 → 10 cm³/s). The dataset dropping to 1 cm³/s at 4.0% is a classic trap that wrongly treats substrate concentration like temperature or pH denaturation.",
        guideRef: "Effect of Substrate Concentration",
        difficulty: "core",
        hints: [
          "Look for a dataset that rises at low concentrations and then levels off at a constant maximum.",
          "Eliminate any dataset where the rate drops at high substrate concentration.",
        ],
        strategy: "Match the numbers to the two-phase substrate curve: proportional rise, then horizontal plateau.",
      },
      {
        id: "bio-enzymes-bm6-08",
        question:
          "A student investigates how pH affects amylase at 35 °C using buffers at pH 4, 6, 7, 8, and 10. However, she accidentally puts only 2 cm³ of starch in the pH 7 tube and 5 cm³ of starch in all other tubes. Why is her conclusion invalid?",
        options: [
          "Because 35 °C is far too cold for salivary amylase to digest 5 cm³ of starch.",
          "Because starch volume was not kept constant, so less starch at pH 7 sped it up.",
          "Because adding 5 cm³ of starch always denatures amylase at pH 4, 6, 8, and 10.",
          "Because buffer solutions only maintain steady pH when starch volume is 10 cm³.",
        ],
        answerIndex: 1,
        explanation:
          "Starch volume is a control variable that must be identical in every tube; having less than half as much starch at pH 7 will naturally take less time to digest even regardless of pH, making the comparison unfair. Blaming 35 °C misses the controlled-variable flaw.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "core",
        hints: [
          "If one tube has less starch to break down than the others, will it finish faster or slower?",
          "Which experimental design rule was broken here?",
        ],
      },
      {
        id: "bio-enzymes-bm6-09",
        question:
          "Besides very hot washes and skin allergies, which other limitation of biological washing powders is noted in everyday household use?",
        options: [
          "They only digest stains made of pure glucose and ignore proteins.",
          "They react explosively with cold tap water inside washing machines.",
          "They turn soluble stain products back into larger insoluble stains.",
          "They can damage wool and silk, because these fibres are made of protein.",
        ],
        answerIndex: 3,
        explanation:
          "In addition to being denatured by very hot washes and causing allergies in some people, biological washing powders can damage wool and silk: these fibres are proteins, so the protease digests them as well as the stain. Claiming they only digest glucose forgets that they contain proteases and lipases for protein and fat stains.",
        guideRef: "Uses of Enzymes",
        difficulty: "core",
        hints: [
          "Recall the three limitations of biological washing powders listed in the guide.",
          "Which natural fabrics are made of protein, just like the stains that protease digests?",
        ],
      },
      {
        id: "bio-enzymes-bm6-10",
        question:
          "A student writes in an exam: 'Amylase digests starch and ignores protein because amylase recognises starch and chooses to break it down.' Why would this lose marks?",
        options: [
          "Because amylase actually digests protein first and only digests starch later.",
          "Because amylase cannot digest starch unless pepsin activates it first.",
          "Because enzymes do not think or choose; specificity depends on complementary active-site shape.",
          "Because starch is not a biological molecule and cannot form complexes with enzymes.",
        ],
        answerIndex: 2,
        explanation:
          "Enzymes are non-living proteins and cannot 'recognise' or 'choose' substrates; marks are awarded only for shape-based explanations stating that starch has a shape complementary to amylase's active site while protein does not. Anthropomorphic wording like 'chooses' or 'wants' routinely costs IGCSE marks.",
        guideRef: "Common Misconceptions and Exam Technique",
        difficulty: "core",
        hints: [
          "Can a protein molecule 'recognise' or 'choose' anything?",
          "What exact physical property determines whether a substrate binds an active site?",
        ],
      },
      {
        id: "bio-enzymes-bm6-11",
        question:
          "In a catalase practical, a gas syringe is unavailable, so a student collects the oxygen gas in an inverted water-filled measuring cylinder placed in a water trough. Why is this a valid alternative?",
        options: [
          "It still allows the volume of oxygen produced per unit time to be measured accurately.",
          "It dissolves all the oxygen gas into the water so the pH change can be read.",
          "It prevents hydrogen peroxide from breaking down until the cylinder is empty.",
          "It heats the catalase solution automatically to its optimum of 37 °C.",
        ],
        answerIndex: 0,
        explanation:
          "An inverted measuring cylinder over water displaces water as oxygen enters, letting the student read oxygen volume over a measured time to calculate rate = volume ÷ time. Thinking oxygen dissolves completely or that the cylinder heats the solution misunderstands gas collection by displacement.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "core",
        hints: [
          "What happens to the water level inside an inverted measuring cylinder as oxygen bubbles rise into it?",
          "What two measurements do you need to calculate the rate of oxygen production?",
        ],
      },
      {
        id: "bio-enzymes-bm6-12",
        question:
          "A lactose-intolerant person drinks milk that was pre-treated with the enzyme lactase at the dairy. Why does this prevent digestive discomfort?",
        options: [
          "The lactase removes all protein and fat molecules from the milk before bottling.",
          "The lactase has already broken lactose down into glucose and galactose before drinking.",
          "The lactase neutralises stomach acid so the milk stays at pH 7 in the stomach.",
          "The lactase coats the person's intestine with a protective layer of pectin.",
        ],
        answerIndex: 1,
        explanation:
          "Treating milk with lactase breaks the lactose down into glucose and galactose prior to consumption, producing lactose-free milk that lactose-intolerant people can digest easily. Lactase acts specifically on lactose—not on milk proteins, fats, or stomach acid.",
        guideRef: "Uses of Enzymes",
        difficulty: "core",
        hints: [
          "What specific sugar causes trouble for people who are lactose intolerant?",
          "What does lactase convert that sugar into before the milk is packaged?",
        ],
      },
      {
        id: "bio-enzymes-bm6-13",
        question:
          "Below its optimum temperature, an enzyme has a Q₁₀ of 2.0. At 10 °C, it takes 160 s to completely digest a fixed sample of starch. Assuming no denaturation, how long should it take to digest an identical sample at 30 °C?",
        options: ["80 s", "20 s", "640 s", "40 s"],
        answerIndex: 3,
        explanation:
          "From 10 °C to 30 °C is two 10 °C steps, so with Q₁₀ = 2.0 the reaction rate becomes 2 × 2 = 4 times faster. Because time is inversely proportional to rate, the digestion time becomes 4 times shorter: 160 s ÷ 4 = 40 s. Multiplying 160 × 4 = 640 s confuses rate with time, and 80 s only applies one 10 °C step.",
        guideRef: "Effect of Temperature on Enzyme Activity",
        difficulty: "challenge",
        hints: [
          "How many 10 °C steps are there from 10 °C to 30 °C?",
          "With Q₁₀ = 2.0, the rate doubles twice (becomes 4 times faster).",
          "If a reaction is 4 times faster, does the time taken get 4 times longer or 4 times shorter?",
        ],
        strategy: "Find the rate multiplier first (2 × 2 = 4× faster), then divide time by 4: 160 ÷ 4 = 40 s.",
      },
      {
        id: "bio-enzymes-bm6-14",
        question:
          "Amylase digestion times for starch are measured at five temperatures: 20 °C (120 s), 30 °C (60 s), 40 °C (30 s), 50 °C (90 s), and 60 °C (no digestion after 300 s). What is the best estimate of the optimum, and how could it be found more precisely?",
        options: [
          "Near 40 °C; repeat the test using smaller temperature intervals (e.g. every 2 °C) between 30 °C and 50 °C.",
          "Near 20 °C; repeat the test at 0 °C and 10 °C because 120 s was the largest value.",
          "Near 60 °C; repeat the test at 70 °C and 80 °C to wait longer than 300 s.",
          "Exactly 40 °C; no further tests are needed because 10 °C intervals give exact optima.",
        ],
        answerIndex: 0,
        explanation:
          "The shortest digestion time (30 s) corresponds to the fastest rate, placing the optimum near 40 °C, though the true peak could lie slightly above or below 40 °C (e.g. 37 °C); testing narrower intervals between 30 °C and 50 °C pinpoints it accurately. Picking 20 °C or 60 °C confuses longer time with faster rate.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "challenge",
        hints: [
          "Shortest digestion time = highest reaction rate.",
          "Could the true optimum lie at 37 °C or 38 °C, between your 10 °C gaps?",
          "Which range should you zoom in on with smaller temperature steps?",
        ],
        strategy: "Identify the minimum time (30 s at 40 °C), then narrow the testing interval around that peak.",
      },
      {
        id: "bio-enzymes-bm6-15",
        question:
          "An unknown enzyme digests a fixed amount of protein in these times at 37 °C: pH 1 (95 s), pH 2 (20 s), pH 4 (110 s), pH 7 (not digested), pH 9 (not digested). Which enzyme is this most likely to be, and why?",
        options: [
          "Trypsin, because it digests protein and works fastest in slightly alkaline conditions.",
          "Salivary amylase, because no digestion occurred at pH 7 or pH 9.",
          "Pepsin, because it is a protease whose shortest digestion time (fastest rate) is at pH 2.",
          "Catalase, because its digestion time increases between pH 2 and pH 4.",
        ],
        answerIndex: 2,
        explanation:
          "The substrate is protein (so the enzyme is a protease) and the shortest time—20 s, meaning maximum rate—occurs at strongly acidic pH 2, matching stomach pepsin. Picking trypsin overlooks the pH 2 peak (trypsin peaks at pH 8 and would not work best at pH 2).",
        guideRef: "Effect of pH on Enzyme Activity",
        difficulty: "challenge",
        hints: [
          "Check two clues in the stem: which substrate is digested, and which pH gives the shortest time?",
          "Shortest time means fastest reaction rate (the optimum pH).",
        ],
        strategy: "Match BOTH substrate (protein → protease) AND peak rate (20 s at pH 2 → pepsin).",
      },
      {
        id: "bio-enzymes-bm6-16",
        question:
          "Two flasks contain equal volumes of excess hydrogen peroxide at 30 °C and pH 7. Flask 1 receives 2 identical potato discs and produces oxygen at 0.8 cm³/s. Flask 2 receives 6 identical potato discs. What initial rate of oxygen production is expected in Flask 2?",
        options: ["0.8 cm³/s", "2.4 cm³/s", "1.6 cm³/s", "4.8 cm³/s"],
        answerIndex: 1,
        explanation:
          "Because hydrogen peroxide is in excess, enzyme concentration (number of active sites) limits the rate. Using 6 discs instead of 2 triples the amount of catalase, so the initial rate triples: 3 × 0.8 = 2.4 cm³/s. Picking 0.8 cm³/s mistakenly assumes the rate is plateaued even though enzyme—not substrate—was increased.",
        guideRef: "Effect of Substrate Concentration",
        difficulty: "challenge",
        hints: [
          "Notice that hydrogen peroxide (substrate) is in EXCESS, while the number of potato discs (enzyme) increases.",
          "How many times more potato discs are in Flask 2 compared with Flask 1?",
          "Multiply 0.8 cm³/s by that factor.",
        ],
        strategy: "With excess substrate, initial rate scales with enzyme amount: (6 ÷ 2) × 0.8 = 3 × 0.8 = 2.4 cm³/s.",
      },
      {
        id: "bio-enzymes-bm6-17",
        question:
          "In a catalase experiment, 18 cm³ of oxygen is collected in the first 15 s, and a cumulative total of 24 cm³ has been collected by 30 s. What are the mean rates during the first 15 s and the second 15 s (15 s to 30 s)?",
        options: [
          "1.2 cm³/s in the first 15 s, and 0.4 cm³/s in the second 15 s",
          "1.2 cm³/s in the first 15 s, and 0.8 cm³/s in the second 15 s",
          "1.2 cm³/s in the first 15 s, and 1.6 cm³/s in the second 15 s",
          "0.8 cm³/s in the first 15 s, and 0.4 cm³/s in the second 15 s",
        ],
        answerIndex: 0,
        explanation:
          "First 15 s: 18 cm³ ÷ 15 s = 1.2 cm³/s. During the second 15 s (from 15 s to 30 s), only 24 − 18 = 6 cm³ of extra oxygen is produced, giving 6 cm³ ÷ 15 s = 0.4 cm³/s as substrate gets used up. Calculating 24 ÷ 30 = 0.8 cm³/s gives the overall 30 s mean rather than the rate for the second 15 s interval.",
        guideRef: "Investigating Enzyme Activity",
        difficulty: "challenge",
        hints: [
          "For the first 15 s, divide 18 cm³ by 15 s.",
          "For 15 s to 30 s, first subtract 18 from 24 to find how much NEW oxygen formed in that 15 s interval.",
          "Divide that new oxygen volume (6 cm³) by 15 s.",
        ],
        strategy: "Find interval volume before dividing by interval time: (24 − 18) ÷ (30 − 15) = 6 ÷ 15 = 0.4 cm³/s.",
      },
      {
        id: "bio-enzymes-bm6-18",
        question:
          "A student sketches three graphs of enzyme reaction rate against (1) temperature, (2) pH, and (3) substrate concentration, drawing ALL three as bell-shaped curves that fall back to zero. Which graph is wrong, and why?",
        options: [
          "Temperature, because higher kinetic energy makes reaction rate keep rising forever.",
          "pH, because acids and alkalis only slow collisions reversibly without altering active sites.",
          "Temperature and pH, because only excessive substrate concentration denatures enzymes.",
          "Substrate concentration, because saturating active sites creates a plateau rather than denaturation.",
        ],
        answerIndex: 3,
        explanation:
          "Temperature and pH both give bell-shaped curves because extremes break active-site bonds and cause denaturation; however, high substrate concentration never denatures the enzyme and instead levels off into a horizontal plateau once all active sites are saturated. Treating all three factors as bell curves is a frequent exam error.",
        guideRef: "Effect of Substrate Concentration",
        difficulty: "challenge",
        hints: [
          "Which of the three factors causes denaturation at high values, and which one does NOT?",
          "Recall the exact shape of the rate vs substrate concentration graph.",
        ],
        strategy: "Compare all three graph shapes side-by-side: bell (temp), bell (pH), rise-then-plateau (substrate).",
      },
      {
        id: "bio-enzymes-bm6-19",
        question:
          "A rare genetic change alters specific amino acid residues inside an enzyme's active site so that its 3D shape changes. What is the most direct consequence for the reaction it normally catalyses?",
        options: [
          "The enzyme starts working twice as fast at every temperature and pH.",
          "The normal substrate is no longer complementary, so enzyme–substrate complexes cannot form.",
          "The substrate reshapes itself automatically to match the altered active site.",
          "The enzyme turns into a carbohydrate and stops acting as a protein molecule.",
        ],
        answerIndex: 1,
        explanation:
          "Because the active site's precise 3D shape is formed by specific amino acid residues, altering those residues prevents the complementary fit with the normal substrate, so no enzyme–substrate complex forms and catalysis fails. Substrates cannot reshape themselves to match a distorted active site.",
        guideRef: "The Lock-and-Key Model",
        difficulty: "challenge",
        hints: [
          "What forms the precise 3D shape of an enzyme's active site?",
          "If the active site changes shape, can the original substrate still bind to it?",
        ],
      },
      {
        id: "bio-enzymes-bm6-20",
        question:
          "A food company switches from boiling starch in strong acid at 95 °C to using amylase at 40 °C to produce sugar syrup. Which combination best explains why the enzyme method is preferred?",
        options: [
          "It uses a higher temperature, consumes the enzyme once, and needs strong alkali too.",
          "It eliminates the need for starch altogether and prevents any sugar from forming.",
          "It works at lower temperature to save energy, avoids harsh acids, and targets only starch.",
          "It denatures the amylase deliberately so the sugar syrup turns thick and insoluble.",
        ],
        answerIndex: 2,
        explanation:
          "Industrial enzymes catalyse one specific reaction rapidly under mild conditions—lowering heating energy costs, avoiding hazardous corrosive acids, and minimising unwanted side reactions while being reused in tiny amounts. Claiming the process consumes the enzyme or needs denaturation contradicts how industrial enzymes work.",
        guideRef: "Uses of Enzymes",
        difficulty: "challenge",
        hints: [
          "Compare the temperature (40 °C vs 95 °C) and chemical hazards (enzyme vs strong acid).",
          "Include enzyme specificity as an additional industrial benefit.",
        ],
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
