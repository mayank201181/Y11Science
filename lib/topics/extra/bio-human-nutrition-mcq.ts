import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-human-nutrition-bm1-11",
    question:
      "Which biochemical role explains why a lack of vitamin C (ascorbic acid) leads to bleeding gums and slow wound healing?",
    options: [
      "Vitamin C is needed to absorb calcium ions from the small intestine into the blood.",
      "Vitamin C forms the iron-containing pigment that binds oxygen in red blood cells.",
      "Vitamin C is needed for synthesising collagen that strengthens connective tissues.",
      "Vitamin C supplies twice as much respiratory energy per gram as carbohydrates do.",
    ],
    answerIndex: 2,
    explanation:
      "Vitamin C (ascorbic acid) is required for the synthesis of collagen, a structural protein that strengthens connective tissues in gums, skin, and blood vessel walls; its deficiency causes scurvy. A common trap is confusing vitamin C with vitamin D (which aids calcium absorption) or iron (which forms haemoglobin).",
    difficulty: "warmup",
    hints: [
      "Recall which structural protein holds connective tissues and blood vessel walls together.",
      "Connect bleeding gums and poor wound healing to weak connective tissue rather than weak bones.",
    ],
    strategy: "Link symptom to structural molecule",
    guideRef: "Balanced Diet and Nutrients",
  },
  {
    id: "bio-human-nutrition-bm1-12",
    question:
      "How do simple carbohydrates (such as glucose and sucrose) differ from complex carbohydrates (such as starch and glycogen) in human nutrition?",
    options: [
      "Simple carbohydrates provide rapid energy, whereas complex carbohydrates serve as energy stores.",
      "Simple carbohydrates are indigestible fibre, whereas complex carbohydrates are absorbed unchanged.",
      "Simple carbohydrates are built from amino acids, whereas complex carbohydrates contain fatty acids.",
      "Simple carbohydrates insulate body organs, whereas complex carbohydrates act as biological solvents.",
    ],
    answerIndex: 0,
    explanation:
      "Simple carbohydrates like glucose and sucrose provide rapid energy, while complex carbohydrates like starch and glycogen store energy for slower release. Students often confuse complex carbohydrates with dietary fibre (cellulose) or mix up the subunits of carbohydrates, proteins, and fats.",
    difficulty: "core",
    hints: [
      "Think about how quickly glucose can be used compared with a large polymer like starch or glycogen.",
      "Rule out options that attribute roles of proteins, fats, or water to carbohydrates.",
    ],
    strategy: "Compare structure and rate of energy release",
    guideRef: "Balanced Diet and Nutrients",
  },
  {
    id: "bio-human-nutrition-bm1-13",
    question:
      "Apart from forming strong bones and teeth, which other body process requires dietary calcium from sources such as dairy and leafy greens?",
    options: [
      "Synthesis of haemoglobin inside red blood cells",
      "Production of collagen fibres in gum tissue",
      "Emulsification of large fat globules in chyme",
      "Contraction of muscle tissue in the body",
    ],
    answerIndex: 3,
    explanation:
      "Calcium is required both for bone and teeth formation and for muscle contraction, and is obtained from dairy products and leafy green vegetables. A frequent misconception is remembering only calcium's skeletal role and overlooking muscle contraction, or confusing calcium with iron (haemoglobin) or vitamin C (collagen).",
    difficulty: "core",
    hints: [
      "Eliminate functions belonging to iron, vitamin C, and bile salts.",
      "Calcium ions play a vital signalling role whenever skeletal or heart muscles shorten.",
    ],
    strategy: "Eliminate other nutrient functions",
    guideRef: "Balanced Diet and Nutrients",
  },
  {
    id: "bio-human-nutrition-bm1-14",
    question:
      "What is meant by a person's basal metabolic rate (BMR)?",
    options: [
      "The total energy used during vigorous exercise over a full working day",
      "The energy required to maintain vital body functions while completely at rest",
      "The maximum energy stored as glycogen inside the liver after a large meal",
      "The extra energy per day needed exclusively during the third trimester of pregnancy",
    ],
    answerIndex: 1,
    explanation:
      "Basal metabolic rate (BMR) is the rate at which the body uses energy to sustain vital functions (such as breathing, circulation, and cell maintenance) at rest. A common mistake is confusing BMR with total daily energy requirement, which also includes physical activity.",
    difficulty: "warmup",
    hints: [
      "The word 'basal' refers to the baseline minimum level of energy use.",
      "Even when lying completely still and awake, your organs still consume energy.",
    ],
    strategy: "Decode key scientific vocabulary",
    guideRef: "Energy Requirements",
  },
  {
    id: "bio-human-nutrition-bm1-15",
    question:
      "Why does a growing ten-year-old child require more energy per kilogram of body mass than an elderly adult?",
    options: [
      "Growing children need extra energy per kilogram for growth, whereas metabolic rate declines in old age.",
      "Growing children have no body fat stores, whereas elderly adults rely only on vitamin energy.",
      "Growing children cannot digest complex starch, whereas elderly adults absorb all dietary fibre.",
      "Growing children have a lower basal metabolic rate, whereas elderly adults have rapidly dividing tissues.",
    ],
    answerIndex: 0,
    explanation:
      "Children and adolescents need more energy per kilogram of body mass to fuel active growth and new tissue synthesis, while metabolic rate declines in old age. A classic exam trap is forgetting the 'per kilogram' wording and assuming adults always need more energy in every measure.",
    difficulty: "core",
    hints: [
      "Notice the question asks about energy per kilogram of body mass, not total daily calories.",
      "Compare what happens to metabolic rate during childhood growth versus old age.",
    ],
    strategy: "Check units: total vs per kilogram",
    guideRef: "Energy Requirements",
  },
  {
    id: "bio-human-nutrition-bm1-16",
    question:
      "How and why do a woman's daily energy requirements change during the third trimester of pregnancy and during lactation?",
    options: [
      "They decrease by about 300 kcal/day because maternal metabolic rate slows to conserve food.",
      "They stay completely unchanged because the placenta supplies energy independently of diet.",
      "They double to over 4,000 kcal/day strictly because pregnant women must eat for two adults.",
      "They increase by a few hundred kcal/day in late pregnancy for foetal growth, and rise further during lactation for milk production.",
    ],
    answerIndex: 3,
    explanation:
      "Pregnancy and lactation raise energy demand to support foetal growth and milk production. In the last three months of pregnancy the extra need is only a few hundred kcal/day (about 200 in UK advice, about 450 in Singapore advice). A widespread misconception is the myth of 'eating for two' (doubling calorie intake).",
    difficulty: "core",
    hints: [
      "Does a growing baby really need a second adult's worth of food, or just a little extra?",
      "Think about the two biological processes requiring extra energy: building a foetus and producing milk.",
    ],
    strategy: "Rule out the extreme answers",
    guideRef: "Energy Requirements",
  },
  {
    id: "bio-human-nutrition-bm1-17",
    question:
      "The liver, gall bladder, and pancreas are classified as accessory organs of the digestive system. Why are they given this name?",
    options: [
      "Food passes rapidly through each of them before entering the small intestine.",
      "They only begin functioning after a person reaches full adult body size.",
      "Food does not pass through them; instead they deliver digestive secretions into the gut.",
      "They carry out mechanical churning of solid food rather than producing chemical secretions.",
    ],
    answerIndex: 2,
    explanation:
      "Accessory organs (liver, gall bladder, and pancreas) are not part of the hollow tube through which food travels; instead they produce, store, or deliver secretions such as bile and pancreatic juice into the duodenum. A frequent student error is placing the liver or pancreas directly along the food pathway between the stomach and small intestine.",
    difficulty: "core",
    hints: [
      "Trace the exact path of a swallowed meal from mouth to anus — does food ever enter the liver or pancreas?",
      "Think about how bile and pancreatic juice reach the duodenum.",
    ],
    strategy: "Distinguish gut lumen from secretory glands",
    guideRef: "The Alimentary Canal",
  },
  {
    id: "bio-human-nutrition-bm1-18",
    question:
      "Which two muscle layers in the wall of the alimentary canal contract and relax in a coordinated way to produce peristalsis?",
    options: [
      "Skeletal muscles and cardiac muscles lining the gut lumen",
      "Circular muscles and longitudinal muscles in the gut wall",
      "Diagonal muscles and sphincter muscles inside the oesophagus",
      "Smooth epithelial cells and ciliated cells along the ileum",
    ],
    answerIndex: 1,
    explanation:
      "Peristalsis is driven by the coordinated contraction and relaxation of circular and longitudinal muscles in the wall of the alimentary canal, pushing food in one direction from mouth to anus. Students often mistakenly name cilia (found in airways) or cardiac muscle (found only in the heart).",
    difficulty: "challenge",
    hints: [
      "To squeeze a tube narrower and push a bolus forward, two muscle orientations work together.",
      "One muscle set runs in rings around the tube, and the other runs along its length.",
    ],
    strategy: "Visualise the tube geometry",
    guideRef: "The Alimentary Canal",
  },
  {
    id: "bio-human-nutrition-bm1-19",
    question:
      "Why does tooth decay (dental caries) typically cause severe pain only after a cavity penetrates beyond the enamel and dentine into the pulp cavity?",
    options: [
      "The pulp cavity is the hardest mineral layer and shatters loudly when exposed to acid.",
      "The pulp cavity secretes hydrochloric acid that burns surrounding gum tissue on contact.",
      "The pulp cavity anchors the tooth directly to the jawbone through the cement layer.",
      "The pulp cavity contains the nerves and blood vessels that supply the living tooth.",
    ],
    answerIndex: 3,
    explanation:
      "Enamel has no nerves, so early decay does not hurt. Dentine can feel sensitive (to cold or sweet things, for example), but the tooth's nerves and blood vessels lie in the central pulp cavity; when decay reaches the pulp, it triggers severe pain and infection. A common trap is confusing the pulp cavity with cement (which anchors the root to the jawbone) or enamel (the hardest outer layer).",
    difficulty: "challenge",
    hints: [
      "Which tissue type is needed to detect damage and send pain impulses to the brain?",
      "Recall what structures lie inside the innermost cavity of a tooth.",
    ],
    strategy: "Match tooth layer to biological contents",
    guideRef: "Teeth and Mechanical Digestion (Extension Context)",
  },
  {
    id: "bio-human-nutrition-bm1-20",
    question:
      "Which statement accurately describes the full meaning of malnutrition in human nutrition?",
    options: [
      "Malnutrition includes both undernutrition (such as kwashiorkor or marasmus) and overnutrition (excess calorie intake).",
      "Malnutrition refers strictly to starvation caused by eating too few calories in developing regions.",
      "Malnutrition occurs only when dietary fibre is missing from an otherwise high-protein balanced diet.",
      "Malnutrition means eating excess vitamins and minerals while consuming the exact daily energy requirement.",
    ],
    answerIndex: 0,
    explanation:
      "Malnutrition arises whenever a diet is unbalanced — encompassing both undernutrition (causing kwashiorkor if protein is lacking or marasmus if total food is lacking) and overnutrition (excess energy leading to obesity, type 2 diabetes, and cardiovascular disease). A very common misconception is equating malnutrition solely with undernutrition.",
    difficulty: "challenge",
    hints: [
      "The prefix 'mal-' means 'bad' or 'imbalanced', not just 'too little'.",
      "Consider whether obesity from excess calorie intake also counts as malnutrition.",
    ],
    strategy: "Watch for overly narrow definitions",
    guideRef: "Energy Requirements",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-human-nutrition-bm2-11",
    question:
      "Why does the stomach wall not digest itself despite secreting both pepsin and hydrochloric acid (pH ≈ 2)?",
    options: [
      "A protective layer of mucus coats the stomach lining, shielding its cells from acid and pepsin.",
      "Pepsin cannot break down animal proteins and acts exclusively on plant proteins in food.",
      "Bile from the gall bladder constantly enters the stomach to neutralise the hydrochloric acid.",
      "The stomach lining is built of cellulose, which human digestive enzymes cannot hydrolyse.",
    ],
    answerIndex: 0,
    explanation:
      "Cells in the stomach wall secrete mucus that forms a protective barrier, preventing hydrochloric acid and pepsin from digesting the stomach's own protein-rich tissue. A classic misconception is claiming bile neutralises stomach acid inside the stomach, when bile actually enters the duodenum downstream.",
    difficulty: "warmup",
    hints: [
      "Think of a thick, slippery secretion that forms a physical barrier over epithelial cells.",
      "Bile is released into the duodenum, not into the stomach.",
    ],
    strategy: "Identify protective adaptations",
    guideRef: "The Alimentary Canal",
  },
  {
    id: "bio-human-nutrition-bm2-12",
    question:
      "Which sequence correctly matches the organs where bile is produced, stored, and released to act on food?",
    options: [
      "Produced in gall bladder → stored in liver → released into stomach",
      "Produced in pancreas → stored in gall bladder → released into ileum",
      "Produced in liver → stored in pancreas → released into colon",
      "Produced in liver → stored in gall bladder → released into duodenum",
    ],
    answerIndex: 3,
    explanation:
      "Bile is produced continuously by the liver, stored and concentrated in the gall bladder, and released through the bile duct into the duodenum when fatty food arrives. One of the most frequent IGCSE errors is stating that the gall bladder makes bile rather than merely storing it.",
    difficulty: "warmup",
    hints: [
      "Separate the organ that manufactures bile from the small sac that only stores and concentrates it.",
      "Which first section of the small intestine receives bile via the bile duct?",
    ],
    strategy: "Track production → storage → site of action",
    guideRef: "Digestive Enzymes and Bile",
  },
  {
    id: "bio-human-nutrition-bm2-13",
    question:
      "Which row correctly describes the pancreatic protease trypsin?",
    options: [
      "Produced in stomach wall — acts in stomach — breaks starch into maltose",
      "Produced in pancreas — acts in small intestine — breaks proteins and peptides into amino acids",
      "Produced in liver — acts in duodenum — emulsifies fat globules into droplets",
      "Produced in salivary glands — acts in mouth — breaks maltose into glucose",
    ],
    answerIndex: 1,
    explanation:
      "Trypsin is a pancreatic protease produced by the pancreas that acts in the slightly alkaline small intestine to hydrolyse proteins and peptides into amino acids. Students often confuse trypsin with pepsin (produced by the stomach wall to act at pH 2) or mix up proteases with carbohydrases.",
    difficulty: "core",
    hints: [
      "Note the description 'pancreatic protease' — both words give clues about origin and substrate.",
      "Where does pancreatic juice empty into the alimentary canal?",
    ],
    strategy: "Match enzyme class, gland, and target organ",
    guideRef: "Digestive Enzymes and Bile",
  },
  {
    id: "bio-human-nutrition-bm2-14",
    question:
      "In addition to digestive enzymes, the pancreas secretes sodium hydrogencarbonate into the duodenum. What is the function of this compound?",
    options: [
      "It catalyses the hydrolysis of maltose directly into two glucose molecules.",
      "It lowers the duodenal pH to 2 so gastric pepsin can continue working.",
      "It acts as an alkali to neutralise acidic chyme, providing an optimal pH for pancreatic enzymes.",
      "It coats the lining of the duodenum in mucus to stop active transport of glucose.",
    ],
    answerIndex: 2,
    explanation:
      "Sodium hydrogencarbonate is an alkaline secretion (found in both pancreatic juice and bile) that neutralises acidic chyme arriving from the stomach, establishing the slightly alkaline pH (7–8) required by pancreatic amylase, lipase, and proteases. A common error is thinking the duodenum must stay acidic for pepsin.",
    difficulty: "core",
    hints: [
      "Consider the pH of chyme leaving the stomach versus the optimum pH of pancreatic enzymes.",
      "Sodium hydrogencarbonate is a weak alkali — what chemical reaction does an alkali undergo with HCl?",
    ],
    strategy: "Connect pH change to enzyme optima",
    guideRef: "The Alimentary Canal",
  },
  {
    id: "bio-human-nutrition-bm2-15",
    question:
      "Which statement accurately describes what happens to a food bolus as it passes down the oesophagus?",
    options: [
      "Oesophageal glands secrete pepsin to initiate protein breakdown before the stomach.",
      "Villi lining the oesophagus absorb simple glucose rapidly into blood capillaries.",
      "Hydrochloric acid is released along the oesophagus to destroy swallowed bacteria.",
      "Muscular waves of peristalsis propel the bolus to the stomach, with no new digestion occurring.",
    ],
    answerIndex: 3,
    explanation:
      "The oesophagus is a muscular tube that moves the mucus-lubricated bolus from the mouth to the stomach via peristalsis; no digestive enzymes are secreted and no digestion takes place there. Students frequently assume every region of the gut secretes its own enzymes or absorbs nutrients.",
    difficulty: "core",
    hints: [
      "Recall which parts of the alimentary canal are specialised purely for transport versus secretion.",
      "Does the oesophagus produce enzymes, acid, or villi?",
    ],
    strategy: "Recall specialised organ roles",
    guideRef: "The Alimentary Canal",
  },
  {
    id: "bio-human-nutrition-bm2-16",
    question:
      "Which word equation accurately summarises the complete enzymatic hydrolysis of one fat (lipid) molecule by lipase?",
    options: [
      "Fat + water → 1 glycerol + 3 fatty acids",
      "Fat + oxygen → 1 glycerol + 3 amino acids",
      "Fat + bile → 2 glucose + 1 fatty acid",
      "Fat + water → 3 glycerol + 1 fatty acid",
    ],
    answerIndex: 0,
    explanation:
      "A fat (triglyceride) consists of one glycerol molecule bonded to three fatty acids, so enzymatic hydrolysis adds water to yield 1 glycerol and 3 fatty acids. Common traps include reversing the ratio to 3 glycerol + 1 fatty acid or forgetting that water is a reactant in hydrolysis.",
    difficulty: "core",
    hints: [
      "Remember that 'hydrolysis' uses water as a reactant to split bonds.",
      "Think about the prefix 'tri-' in triglyceride — how many fatty acids are attached to one glycerol?",
    ],
    strategy: "Check reactant and subunit ratio",
    guideRef: "Digestive Enzymes and Bile",
  },
  {
    id: "bio-human-nutrition-bm2-17",
    question:
      "When lipase is added to full-fat milk that has been made slightly alkaline and mixed with a pH indicator at 37 °C, the pH steadily falls. Why does the mixture become more acidic?",
    options: [
      "Lipase itself breaks down into hydrochloric acid as the temperature reaches 37 °C.",
      "Hydrolysis of fats releases fatty acids, which lower the pH of the solution.",
      "Glycerol released from fat digestion reacts with water to form strong alkalis.",
      "Milk proteins neutralise the indicator dye before any enzyme catalysis occurs.",
    ],
    answerIndex: 1,
    explanation:
      "As lipase hydrolyses fats into glycerol and fatty acids, the newly released fatty acids increase acidity and lower the pH, causing the indicator to change colour. Students sometimes mistakenly think lipase secretes acid or that the enzyme itself is consumed into acidic fragments.",
    difficulty: "core",
    hints: [
      "Write down the two products of fat digestion by lipase.",
      "Which of those two products directly lowers pH?",
    ],
    strategy: "Link reaction product to measurable change",
    guideRef: "Digestive Enzymes and Bile",
  },
  {
    id: "bio-human-nutrition-bm2-18",
    question:
      "A student shakes vegetable oil with bile salts and a pH indicator at 37 °C, without adding any lipase. What is the expected observation after 15 minutes?",
    options: [
      "The oil forms a single floating layer and the pH drops sharply as fatty acids form.",
      "The oil turns into glucose and the indicator shows a strongly acidic pH of 2.",
      "The oil remains completely unmixed because bile salts only work in the stomach.",
      "The oil breaks into tiny droplets (an emulsion), but the pH does not drop because no fatty acids are produced.",
    ],
    answerIndex: 3,
    explanation:
      "Bile salts physically emulsify large oil globules into smaller droplets, increasing surface area, but because bile is NOT an enzyme it cannot hydrolyse fats into fatty acids — so the pH stays unchanged. A very common exam mistake is stating that bile digests fats into fatty acids on its own.",
    difficulty: "challenge",
    hints: [
      "Ask yourself: is bile an enzyme that breaks chemical bonds?",
      "Distinguish physical emulsification (smaller droplets) from chemical hydrolysis (releasing fatty acids).",
    ],
    strategy: "Separate physical emulsification from chemical hydrolysis",
    guideRef: "Digestive Enzymes and Bile",
  },
  {
    id: "bio-human-nutrition-bm2-19",
    question:
      "A student mixes salivary amylase with starch solution buffered at pH 2 (matching stomach acidity) at 37 °C. After 15 minutes, testing with iodine still produces a blue-black colour. What is the best explanation?",
    options: [
      "At pH 2, starch converts into cellulose so amylase can no longer bind to it.",
      "At 37 °C, human salivary amylase is too cold to collide with starch molecules.",
      "The strongly acidic pH denatures salivary amylase, altering its active site so starch remains undigested.",
      "Iodine always turns blue-black in acid even when all the starch has become maltose.",
    ],
    answerIndex: 2,
    explanation:
      "Salivary amylase works best around neutral to slightly alkaline pH (7–8); at pH 2 the strongly acidic conditions denature the enzyme, changing the shape of its active site so starch is not hydrolysed and still reacts blue-black with iodine. A common misconception is thinking amylase works at any pH as long as temperature is 37 °C.",
    difficulty: "challenge",
    hints: [
      "What is the optimum pH for amylase versus pepsin?",
      "What happens to an enzyme's active site when placed in a pH far outside its optimum?",
      "If iodine still turns blue-black, has the starch been broken down?",
    ],
    strategy: "Connect pH optimum to denaturation and test result",
    guideRef: "Digestive Enzymes and Bile",
  },
  {
    id: "bio-human-nutrition-bm2-20",
    question:
      "In a laboratory test tube, pure starch solution is incubated at 37 °C and pH 7.5 with pancreatic amylase only (no maltase is present). After complete reaction, which carbohydrate is present in the tube?",
    options: [
      "Maltose, because amylase hydrolyses starch only as far as maltose",
      "Glucose, because pancreatic amylase splits starch completely into single glucose units",
      "Glycogen, because pancreatic amylase rearranges starch into animal storage carbohydrate",
      "Sucrose, because amylase converts plant starch into table sugar in neutral conditions",
    ],
    answerIndex: 0,
    explanation:
      "Both salivary and pancreatic amylase catalyse the hydrolysis of starch into the disaccharide maltose; a separate enzyme, maltase (produced by the small intestine wall), is required to hydrolyse maltose into glucose. Skipping the maltose intermediate is one of the most frequent IGCSE exam traps.",
    difficulty: "challenge",
    hints: [
      "Recall the two-step pathway for complete starch digestion.",
      "Which enzyme produces maltose, and which enzyme produces glucose?",
    ],
    strategy: "Check every step in a multi-enzyme pathway",
    guideRef: "Digestive Enzymes and Bile",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-human-nutrition-bm3-11",
    question:
      "Each epithelial cell covering a villus has microscopic folds on its outer membrane called microvilli (the brush border). By roughly how much can the folds of the gut wall, villi and microvilli together increase the ileum's surface area compared with a smooth tube?",
    options: [
      "By roughly 2-fold",
      "By roughly 10-fold",
      "By roughly 5-fold",
      "By roughly 100-fold",
    ],
    answerIndex: 3,
    explanation:
      "Folds of the gut wall, villi and microvilli (the brush border) each multiply the area, so together they increase the absorptive surface area by roughly 100-fold compared with a smooth tube. (Measurements published in 2014 put villi and microvilli at 60–120 times; older books often say up to 600-fold.) Students often underestimate the combined amplification of villi plus microvilli.",
    difficulty: "warmup",
    hints: [
      "Remember that microvilli multiply the surface area on top of the already large folds of the villi.",
      "Each level of folding multiplies the area again, so the combined factor is much bigger than any one of them.",
    ],
    strategy: "Recall key structural scaling figures",
    guideRef: "Absorption: Structure of Villi",
  },
  {
    id: "bio-human-nutrition-bm3-12",
    question:
      "What happens during deamination of excess amino acids in the liver?",
    options: [
      "The nitrogen-containing amino group is removed and converted into urea for excretion by the kidneys.",
      "Excess amino acids are linked together and stored permanently in liver cells as protein granules.",
      "The amino group is converted directly into glucose and secreted into the small intestine with bile.",
      "Excess amino acids are pumped unchanged into the colon to be removed as faeces during egestion.",
    ],
    answerIndex: 0,
    explanation:
      "Because the body cannot store excess amino acids, the liver carries out deamination: removing the nitrogen-containing amino group and converting it into urea, which travels in blood to the kidneys to be excreted in urine. A frequent misconception is believing excess amino acids are stored in the liver like glycogen.",
    difficulty: "warmup",
    hints: [
      "Can the human body store surplus amino acids the way it stores glucose as glycogen?",
      "Which nitrogenous waste product is made in the liver and excreted in urine?",
    ],
    strategy: "Link prefix 'de-amin-' to nitrogen removal",
    guideRef: "The Liver and Assimilation",
  },
  {
    id: "bio-human-nutrition-bm3-13",
    question:
      "How does the dense network of blood capillaries inside each villus specifically increase the rate of nutrient absorption?",
    options: [
      "It secretes pancreatic amylase and lipase directly into the lumen of the ileum.",
      "It pumps undigested cellulose fibres into the lacteal to prevent blockage.",
      "It rapidly carries absorbed glucose and amino acids away, maintaining a steep concentration gradient.",
      "It thickens the villus wall to protect epithelial cells from active transport.",
    ],
    answerIndex: 2,
    explanation:
      "Blood flowing continuously through the dense capillary network carries freshly absorbed glucose and amino acids away towards the hepatic portal vein, keeping their concentration inside the villus lower and maintaining a steep concentration gradient. Students often confuse the capillary network's role (maintaining the gradient) with the single epithelial layer's role (short diffusion distance).",
    difficulty: "core",
    hints: [
      "Think about what would happen to the concentration gradient if absorbed glucose stayed piled up right behind the villus wall.",
      "Match each villus adaptation to its exact factor: surface area, distance, or concentration gradient.",
    ],
    strategy: "Match adaptation to Fick's law factor",
    guideRef: "Absorption: Structure of Villi",
  },
  {
    id: "bio-human-nutrition-bm3-14",
    question:
      "After fatty acids and glycerol enter the epithelial cells of a villus, what happens to them next?",
    options: [
      "They diffuse straight into blood capillaries and travel via the hepatic portal vein to the liver.",
      "They are resynthesised into triglycerides, packaged into chylomicrons, and enter the central lacteal.",
      "They are deaminated inside the epithelial cells to produce urea and glycogen.",
      "They are pumped back into the duodenum so bile salts can emulsify them a second time.",
    ],
    answerIndex: 1,
    explanation:
      "Inside villus epithelial cells, absorbed fatty acids and glycerol are reassembled into triglycerides, packaged into chylomicrons, and transported into the central lacteal (lymph vessel), entering the lymphatic system before joining the bloodstream. A common trap is sending fatty acids directly into blood capillaries and the hepatic portal vein alongside glucose.",
    difficulty: "core",
    hints: [
      "Recall which vessel inside the villus handles fat products rather than glucose.",
      "Fatty acids and glycerol do not stay separate after crossing the epithelial cell membrane.",
    ],
    strategy: "Trace the lymphatic pathway of lipids",
    guideRef: "Absorption: Structure of Villi",
  },
  {
    id: "bio-human-nutrition-bm3-15",
    question:
      "Villi in the small intestine move rhythmically rather than remaining completely rigid. What advantage does this constant movement provide?",
    options: [
      "It chews large food particles mechanically into smaller pieces like teeth.",
      "It prevents water from ever reaching the colon by sealing the gut lumen.",
      "It forces hydrochloric acid from the stomach back into the ileum to kill bacteria.",
      "It stirs the intestinal contents, bringing fresh digested molecules into contact with the villus surface.",
    ],
    answerIndex: 3,
    explanation:
      "Rhythmic movement of the villi continuously stirs the intestinal fluid around them, preventing nutrient-depleted zones from forming next to the epithelial cells and maintaining steep concentration gradients for absorption. Students often confuse villus movement with peristalsis or mechanical chewing.",
    difficulty: "core",
    hints: [
      "Imagine nutrients right next to the villus membrane being rapidly absorbed — what happens to the liquid layer touching the cells?",
      "Gentle stirring keeps high-concentration fluid touching the absorptive surface.",
    ],
    strategy: "Connect movement to concentration gradients",
    guideRef: "Absorption: Structure of Villi",
  },
  {
    id: "bio-human-nutrition-bm3-16",
    question:
      "Apart from deaminating surplus amino acids, how does the liver assimilate absorbed amino acids for the rest of the body?",
    options: [
      "By converting them into cellulose fibres to strengthen red blood cell membranes",
      "By secreting them unchanged into bile to emulsify fats in the duodenum",
      "By building them into plasma proteins such as fibrinogen (for blood clotting) and albumin",
      "By storing them intact as large amino acid crystals inside the gall bladder",
    ],
    answerIndex: 2,
    explanation:
      "The liver assimilates absorbed amino acids by synthesising essential plasma proteins, including fibrinogen (vital for blood clotting) and albumin. A common mistake is thinking the liver only destroys amino acids via deamination, forgetting its major protein-building role.",
    difficulty: "core",
    hints: [
      "Remember that assimilation means building absorbed molecules into useful new substances.",
      "Recall two named blood plasma proteins manufactured by the liver.",
    ],
    strategy: "Recall named products of liver assimilation",
    guideRef: "The Liver and Assimilation",
  },
  {
    id: "bio-human-nutrition-bm3-17",
    question:
      "When the liver breaks down worn-out red blood cells, what happens to the iron and the remaining pigment?",
    options: [
      "The iron is stored in the liver for reuse, and the pigment becomes part of bile.",
      "The iron is excreted immediately in urine, and the pigment is converted into glycogen.",
      "The iron is released into the duodenum as an enzyme, and the pigment forms plasma albumin.",
      "Both the iron and the pigment are converted into urea and filtered out by the lungs.",
    ],
    answerIndex: 0,
    explanation:
      "The liver destroys old red blood cells, saving and storing the valuable iron (to make new haemoglobin) while turning the broken-down pigment into part of bile, linking the liver back to digestion. Students often mistakenly think iron from old red blood cells is discarded as waste.",
    difficulty: "core",
    hints: [
      "Iron is a valuable mineral needed for haemoglobin — would the body waste it or recycle it?",
      "Which digestive secretion produced by the liver gets its characteristic colour from red blood cell pigments?",
    ],
    strategy: "Link red blood cell recycling to bile",
    guideRef: "The Liver and Assimilation",
  },
  {
    id: "bio-human-nutrition-bm3-18",
    question:
      "During deamination in the liver, the nitrogen-containing amino group of an excess amino acid becomes urea. What happens to the remaining carbon-containing part of the molecule?",
    options: [
      "It is excreted unchanged in urine alongside urea by the kidneys.",
      "It can be respired to release energy or converted into fat or glycogen for storage.",
      "It is sent back through the hepatic portal vein to the stomach to form pepsin.",
      "It is combined with bile salts and egested directly as dietary fibre.",
    ],
    answerIndex: 1,
    explanation:
      "After the amino group is removed to make urea, the remaining carbon-containing portion of the amino acid is NOT wasted: the liver can respire it for energy or convert it into carbohydrate (glycogen) or fat for storage. A common misconception is assuming the entire excess amino acid molecule turns into urea.",
    difficulty: "challenge",
    hints: [
      "Only the nitrogen-containing group is toxic and turned into urea.",
      "Carbon, hydrogen, and oxygen atoms remaining in the molecule still hold useful chemical energy.",
    ],
    strategy: "Track both halves of a split molecule",
    guideRef: "The Liver and Assimilation",
  },
  {
    id: "bio-human-nutrition-bm3-19",
    question:
      "In an experiment, living ileum tissue is treated with a chemical that stops aerobic respiration (preventing ATP production). How does this affect the absorption of mineral ions such as Na⁺, Ca²⁺, and Fe²⁺?",
    options: [
      "Active transport stops because it requires ATP, greatly reducing mineral ion uptake against a gradient.",
      "Mineral ion uptake speeds up because less oxygen leaves more room inside the capillaries.",
      "Mineral ion uptake is unaffected because ions cross the villus solely by osmosis.",
      "Mineral ion uptake stops only because bile salts can no longer emulsify dissolved mineral ions.",
    ],
    answerIndex: 0,
    explanation:
      "Mineral ions (such as Na⁺, Ca²⁺, and Fe²⁺), like glucose and amino acids, are absorbed in the small intestine by active transport, which depends on ATP released by respiration. Stopping respiration halts active transport. A common trap is confusing ion absorption with osmosis (which applies only to water).",
    difficulty: "challenge",
    hints: [
      "Which transport process moves mineral ions into villus epithelial cells?",
      "Does that transport process require energy (ATP) from respiration?",
    ],
    strategy: "Connect respiration inhibitor → no ATP → no active transport",
    guideRef: "Absorption: Structure of Villi",
  },
  {
    id: "bio-human-nutrition-bm3-20",
    question:
      "A healthy person has not eaten for 12 hours (fasting). How does blood glucose concentration in the hepatic vein (leaving the liver) compare with the hepatic portal vein (entering from the gut), and why?",
    options: [
      "It is lower in the hepatic vein because the liver converts all blood glucose into urea during fasting.",
      "It is zero in both vessels because the body stops carrying glucose in blood between meals.",
      "It is lower in the hepatic vein because insulin stores absorbed meal glucose as glycogen.",
      "It is higher in the hepatic vein because the liver breaks down stored glycogen into glucose and releases it.",
    ],
    answerIndex: 3,
    explanation:
      "Between meals (during fasting), little glucose is being absorbed from the gut, so hepatic portal vein glucose is relatively low; the liver breaks down stored glycogen back into glucose and releases it into the hepatic vein to keep blood glucose steady (homeostasis). Students often memorise only the post-meal direction (higher in the hepatic portal vein) and forget it reverses during fasting.",
    difficulty: "challenge",
    hints: [
      "Think carefully: has this person just eaten a meal, or have they been fasting for 12 hours?",
      "What does the liver do with its glycogen store when blood glucose starts to fall?",
      "Which vessel carries blood AWAY from the liver to the rest of the body?",
    ],
    strategy: "Check physiological state: fed vs fasting",
    guideRef: "The Liver and Assimilation",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-human-nutrition-bm4-11",
    question:
      "In a food calorimetry practical, a burning food sample heats 20 cm³ of cold water in a boiling tube from 19 °C to 34 °C (specific heat capacity of water = 4.2 J / (g °C); 1 cm³ water = 1 g). How much thermal energy was transferred to the water?",
    options: ["630 J", "1,596 J", "1,260 J", "2,856 J"],
    answerIndex: 2,
    explanation:
      "Using Energy = mass of water × 4.2 × ΔT: mass = 20 g and ΔT = 34 − 19 = 15 °C, so Energy = 20 × 4.2 × 15 = 1,260 J. A very common calculation error is substituting the final temperature (34 °C → 2,856 J) or initial temperature (19 °C → 1,596 J) instead of the temperature rise ΔT.",
    difficulty: "warmup",
    hints: [
      "First calculate the temperature rise: ΔT = T₂ − T₁.",
      "Convert 20 cm³ of water directly into grams (1 cm³ = 1 g), then multiply mass × 4.2 × ΔT.",
    ],
    strategy: "Substitute ΔT, not T₂, into m × c × ΔT",
    guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
  },
  {
    id: "bio-human-nutrition-bm4-12",
    question:
      "In a school food-burning calorimetry experiment, the measured energy per gram of a crisp is much lower than the value printed on the food packet. Which pair of reasons best explains this difference?",
    options: [
      "The thermometer absorbs too much oxygen and the water evaporates before heating begins.",
      "The electronic balance overestimates dry mass and water has a higher specific heat capacity than 4.2 J / (g °C).",
      "Burning food destroys all dietary fibre and turns starch into non-combustible mineral salts.",
      "Heat is lost to the surrounding air and boiling tube, and the food undergoes incomplete combustion.",
    ],
    answerIndex: 3,
    explanation:
      "School calorimetry always underestimates true food energy because considerable heat escapes to the surrounding air (by convection/radiation) and heats the glass tube, and incomplete combustion leaves unburned soot/carbon. Students sometimes mistakenly blame the constant 4.2 J / (g °C) or assume dietary fibre explains the gap.",
    difficulty: "core",
    hints: [
      "Does ALL the heat from the burning crisp actually go into raising the water temperature?",
      "Think about what black soot on the bottom of the boiling tube tells you about combustion.",
    ],
    strategy: "Identify heat-loss and incomplete-combustion errors",
    guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
  },
  {
    id: "bio-human-nutrition-bm4-13",
    question:
      "When comparing the energy content of a peanut and a cracker using food calorimetry, why must the energy transferred to the water be divided by the mass of food burned?",
    options: [
      "Dividing by the mass of food gives energy per gram, allowing a fair comparison between samples of different sizes.",
      "Dividing by the mass of food converts the result automatically from joules into kilocalories.",
      "Dividing by the mass of food cancels out all heat lost to the surrounding air during burning.",
      "Dividing by the mass of food removes the need to measure the volume of water in the boiling tube.",
    ],
    answerIndex: 0,
    explanation:
      "Different food pieces rarely have identical masses, so dividing energy transferred (J) by the mass of food burned (g) gives energy per gram (J/g), enabling a fair comparison between samples. A common misconception is thinking this calculation removes experimental heat loss or replaces controlling water volume.",
    difficulty: "core",
    hints: [
      "Suppose the cracker piece weighed 2.0 g while the peanut weighed only 0.5 g — would total joules be fair to compare?",
      "Calculating energy per gram puts both foods on the exact same basis.",
    ],
    strategy: "Normalise results for fair comparison",
    guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
  },
  {
    id: "bio-human-nutrition-bm4-14",
    question:
      "Which pair of non-digestive roles is also carried out by the liver?",
    options: [
      "Pumping oxygenated blood to the lungs and producing salivary amylase",
      "Storing iron and vitamins A and D, and detoxifying substances such as alcohol",
      "Absorbing water from undigested faeces and storing red blood cells for digestion",
      "Secreting hydrochloric acid and producing insulin to raise blood glucose",
    ],
    answerIndex: 1,
    explanation:
      "Alongside regulating blood glucose, deaminating amino acids, and making bile and plasma proteins, the liver stores iron and vitamins A and D and detoxifies harmful substances such as alcohol. Students often confuse the pancreas (which secretes insulin) or colon (which absorbs water) with the liver.",
    difficulty: "core",
    hints: [
      "Think about which organ breaks down alcohol and toxins after they are absorbed from the gut.",
      "Recall which mineral and which two fat-soluble vitamins are stored in the liver.",
    ],
    strategy: "Review all six liver functions",
    guideRef: "The Liver and Assimilation",
  },
  {
    id: "bio-human-nutrition-bm4-15",
    question:
      "What substance forms the hard outer enamel of a tooth, and how does brushing with fluoride toothpaste help prevent decay?",
    options: [
      "Enamel is made of collagen; fluoride kills all salivary enzymes in the mouth.",
      "Enamel is made of cellulose; fluoride coats the tooth in a layer of waterproof fat.",
      "Enamel is made of calcium phosphate; fluoride strengthens it by forming fluorapatite.",
      "Enamel is made of keratin; fluoride neutralises hydrochloric acid arriving from the stomach.",
    ],
    answerIndex: 2,
    explanation:
      "Tooth enamel — the hardest substance in the body — is composed of calcium phosphate; fluoride ions strengthen enamel by forming fluorapatite, which resists acid demineralisation better. A frequent trap is confusing enamel with structural proteins like collagen or keratin, or thinking fluoride simply acts as an antacid against stomach acid.",
    difficulty: "core",
    hints: [
      "Remember which mineral makes bones and teeth hard.",
      "Fluoride reacts with enamel minerals to form a harder, more acid-resistant compound.",
    ],
    strategy: "Connect mineral composition to chemical protection",
    guideRef: "Teeth and Mechanical Digestion (Extension Context)",
  },
  {
    id: "bio-human-nutrition-bm4-16",
    question:
      "Why do males generally have a higher basal metabolic rate (BMR) than females of the same body size and age?",
    options: [
      "Males have a longer small intestine that absorbs twice as much energy per gram of starch.",
      "Males produce more bile salts each day, which directly release heat during emulsification.",
      "Males cannot store glycogen in their liver, so they must respire all glucose immediately.",
      "Males generally have a higher proportion of muscle mass, which uses more energy even at rest.",
    ],
    answerIndex: 3,
    explanation:
      "Males typically have a greater proportion of metabolically active muscle mass than females of the same body size, resulting in a higher basal metabolic rate (BMR). Students sometimes mistakenly invent differences in gut length or liver storage rather than linking BMR to muscle mass.",
    difficulty: "core",
    hints: [
      "Compare the body composition of typical males and females of the same overall body size.",
      "Which body tissue requires more resting energy per kilogram: muscle or stored fat?",
    ],
    strategy: "Link sex differences in BMR to muscle mass",
    guideRef: "Energy Requirements",
  },
  {
    id: "bio-human-nutrition-bm4-17",
    question:
      "A packet of dry peanuts states an energy content of 21,000 J/g. In a school calorimetry test, burning 0.80 g of peanut raises the temperature of 20 g of water by 40 °C (specific heat capacity of water = 4.2 J / (g °C)). What percentage of the packet's stated energy per gram was transferred to the water?",
    options: ["20%", "16%", "25%", "80%"],
    answerIndex: 0,
    explanation:
      "Energy transferred to water = 20 g × 4.2 × 40 = 3,360 J. Dividing by 0.80 g gives a measured energy content of 3,360 ÷ 0.80 = 4,200 J/g. As a percentage of the label value: (4,200 ÷ 21,000) × 100 = 20%. Common errors include dividing 3,360 directly by 21,000 without dividing by 0.80 g (16%) or reporting the percentage lost to the surroundings (80%) instead of transferred.",
    difficulty: "challenge",
    hints: [
      "Step 1: calculate energy transferred to the water (20 × 4.2 × 40), then divide by 0.80 g to get J/g.",
      "Step 2: express your measured J/g as a percentage of the label's 21,000 J/g.",
    ],
    strategy: "Compute measured J/g first, then divide by the true label J/g",
    guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
  },
  {
    id: "bio-human-nutrition-bm4-18",
    question:
      "Which row correctly distinguishes the roles of the duodenum, ileum, colon, and rectum?",
    options: [
      "Duodenum absorbs water; ileum stores faeces; colon digests starch; rectum secretes bile.",
      "Duodenum stores faeces; ileum secretes pepsin; colon absorbs amino acids; rectum absorbs glucose.",
      "Duodenum receives bile and pancreatic juice; ileum absorbs digested food; colon absorbs water and salts; rectum stores faeces.",
      "Duodenum churns food with HCl; ileum absorbs only fats; colon secretes lipase; rectum carries out excretion.",
    ],
    answerIndex: 2,
    explanation:
      "The duodenum is the main site of chemical digestion receiving bile and pancreatic juice; the ileum is lined with villi for absorption; the colon absorbs water and mineral salts; and the rectum stores faeces before egestion. Students often blur the colon and rectum or swap the duodenum and ileum.",
    difficulty: "challenge",
    hints: [
      "Check the two halves of the small intestine first: duodenum (digestion) comes before ileum (absorption).",
      "Check the two parts of the large intestine: colon absorbs water/mineral salts, while rectum only stores faeces.",
    ],
    strategy: "Verify each organ in sequence along the gut",
    guideRef: "The Alimentary Canal",
  },
  {
    id: "bio-human-nutrition-bm4-19",
    question:
      "One hour after a person eats a high-protein meal, blood samples are taken from the hepatic portal vein and the hepatic vein. Which comparison is expected?",
    options: [
      "Amino acid concentration is higher in the hepatic vein, while urea is higher in the hepatic portal vein.",
      "Amino acid concentration is higher in the hepatic portal vein, while urea is higher in the hepatic vein.",
      "Both amino acid and urea concentrations are zero in the hepatic portal vein after digestion.",
      "Protein molecules enter the hepatic portal vein intact and are hydrolysed into amino acids inside the liver.",
    ],
    answerIndex: 1,
    explanation:
      "After a high-protein meal, absorbed amino acids arrive at the liver in high concentration via the hepatic portal vein; the liver uses some and deaminates excess amino acids into urea, so blood leaving via the hepatic vein has lower amino acids and higher urea. A classic mistake is reversing the two vessels or thinking whole proteins cross the gut wall.",
    difficulty: "challenge",
    hints: [
      "Remember the blood flow direction: gut → hepatic portal vein → liver → hepatic vein.",
      "Which molecule arrives from the ileum, and which waste molecule is manufactured inside the liver?",
    ],
    strategy: "Compare vessel entering vs leaving the liver",
    guideRef: "The Liver and Assimilation",
  },
  {
    id: "bio-human-nutrition-bm4-20",
    question:
      "During food calorimetry, a thick layer of black soot forms on the bottom of the boiling tube, indicating incomplete combustion. Which modification specifically addresses this source of inaccuracy?",
    options: [
      "Replacing the boiling tube with a plastic beaker to prevent conduction through glass",
      "Adding ice cubes to the water so the starting temperature T₁ is close to 0 °C",
      "Using twice as much water so the temperature rise ΔT becomes much smaller",
      "Supplying pure oxygen (as in a bomb calorimeter) or holding the food at an optimal distance for airflow",
    ],
    answerIndex: 3,
    explanation:
      "Black soot indicates incomplete combustion due to insufficient oxygen supply; supplying pure oxygen (as in a bomb calorimeter) or keeping an optimal fixed distance so airflow is not choked ensures more complete combustion. A common trap is confusing an improvement for heat loss (insulating sleeve) or uneven temperature (stirring) with an improvement for incomplete combustion.",
    difficulty: "challenge",
    hints: [
      "What chemical reactant is in short supply whenever a flame produces black carbon soot?",
      "Match the specific error (incomplete combustion) to the improvement that increases oxygen availability.",
    ],
    strategy: "Match specific error to targeted improvement",
    guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-human-nutrition-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Twenty core and challenge multiple-choice questions on balanced nutrition, energy requirements, digestive physiology, liver assimilation, and food calorimetry.",
    questions: [
      {
        id: "bio-human-nutrition-bm5-01",
        question:
          "A sailor on a long ocean voyage eats only dried biscuits and salted meat for several months and develops bleeding gums and slow-healing cuts. Adding which group of foods would directly cure this condition?",
        options: [
          "Butter, olive oil, and nuts to supply fat-soluble vitamin D",
          "Citrus fruits, peppers, and tomatoes to supply vitamin C",
          "White bread, pasta, and rice to supply complex carbohydrates",
          "Red meat, lentils, and spinach to supply additional iron",
        ],
        answerIndex: 1,
        explanation:
          "Bleeding gums and slow wound healing are symptoms of scurvy, caused by vitamin C (ascorbic acid) deficiency; citrus fruits, peppers, and tomatoes are rich dietary sources of vitamin C. Students sometimes confuse scurvy with anaemia (treated with iron-rich foods) or rickets (vitamin D).",
        difficulty: "warmup",
        hints: [
          "Identify the deficiency disease from the two hallmark symptoms: bleeding gums and slow wound healing.",
          "Recall which fresh plant foods are classic sources of that vitamin.",
        ],
        strategy: "Symptoms → deficiency → food source",
        guideRef: "Balanced Diet and Nutrients",
      },
      {
        id: "bio-human-nutrition-bm5-02",
        question:
          "How many deciduous (milk) teeth and permanent teeth does a human normally develop in total?",
        options: [
          "16 deciduous teeth and 24 permanent teeth",
          "24 deciduous teeth and 36 permanent teeth",
          "12 deciduous teeth and 28 permanent teeth",
          "20 deciduous teeth and 32 permanent teeth",
        ],
        answerIndex: 3,
        explanation:
          "Humans develop two sets of teeth: 20 deciduous (milk) teeth in childhood, replaced and expanded to 32 permanent teeth in adulthood (including wisdom teeth). A common error is forgetting the 4 wisdom teeth and selecting 28 or guessing an equal difference.",
        difficulty: "warmup",
        hints: [
          "Adult permanent teeth include 4 wisdom teeth in addition to the 28 that erupt earlier.",
          "Milk teeth consist of 10 on the upper jaw and 10 on the lower jaw.",
        ],
        strategy: "Recall standard human dental counts",
        guideRef: "Teeth and Mechanical Digestion (Extension Context)",
      },
      {
        id: "bio-human-nutrition-bm5-03",
        question:
          "Beyond serving as a concentrated energy store and insulating the body, which two additional biological roles do dietary fats (lipids) perform?",
        options: [
          "Forming cell membranes and acting as a solvent for fat-soluble vitamins",
          "Synthesising digestive enzymes and forming haemoglobin in red blood cells",
          "Stimulating peristalsis as indigestible bulk and cooling the body by sweating",
          "Mineralising tooth enamel and neutralising stomach acid in the duodenum",
        ],
        answerIndex: 0,
        explanation:
          "Fats (lipids) are essential for forming cell membranes and acting as a solvent for fat-soluble vitamins (such as vitamins A and D), in addition to energy storage and thermal insulation. A common misconception is viewing fats solely as an energy store or mixing up their structural role with proteins.",
        difficulty: "core",
        hints: [
          "Recall what major cell boundary layer is built largely from lipids.",
          "Some vitamins (like vitamin D) do not dissolve in water — what nutrient helps carry them?",
        ],
        strategy: "Recall all four functions of lipids",
        guideRef: "Balanced Diet and Nutrients",
      },
      {
        id: "bio-human-nutrition-bm5-04",
        question:
          "A vegetarian teenager feels unusually tired and breathless during sport, and a blood test confirms iron-deficiency anaemia. Which plant foods would best increase their iron intake?",
        options: [
          "Oranges, lemons, and sweet red peppers",
          "White rice, potatoes, and plain pasta",
          "Spinach, lentils, and other iron-rich legumes",
          "Butter, vegetable oils, and full-fat cheese",
        ],
        answerIndex: 2,
        explanation:
          "Iron (essential for making haemoglobin to carry oxygen) is obtained from plant sources such as spinach and lentils as well as red meat. Students often pick citrus fruits (vitamin C) or starchy carbohydrates (energy) when they see 'tiredness', missing the specific blood-test diagnosis of iron-deficiency anaemia.",
        difficulty: "core",
        hints: [
          "Focus on the specific mineral named in the diagnosis, not just general 'energy' foods.",
          "Because the teenager is vegetarian, select the plant-based sources of that mineral.",
        ],
        strategy: "Match diagnosed mineral to dietary source",
        guideRef: "Balanced Diet and Nutrients",
      },
      {
        id: "bio-human-nutrition-bm5-05",
        question:
          "Why does a large-framed mountaineer working outdoors in a freezing polar climate require significantly more daily energy than a smaller person doing identical work indoors at 22 °C?",
        options: [
          "Cold air freezes digestive enzymes in the mouth, forcing the stomach to work twice as fast.",
          "Smaller bodies lose heat much more slowly and have far more cells requiring glucose.",
          "Cold climates prevent vitamin D synthesis, so the body must burn extra protein instead.",
          "A larger body has more cells to supply, and extra energy is needed in cold climates to maintain body temperature.",
        ],
        answerIndex: 3,
        explanation:
          "Two factors combine here: a larger body contains more respiring cells requiring energy, and in cold climates extra respiration is needed to replace heat lost to the surroundings and maintain constant body temperature. Students often overlook one of the two factors or invent unrelated enzyme effects.",
        difficulty: "core",
        hints: [
          "Identify BOTH differences stated in the question: body size and environmental temperature.",
          "Think about how mammals keep their core temperature constant in freezing weather.",
        ],
        strategy: "Address every variable in the scenario",
        guideRef: "Energy Requirements",
      },
      {
        id: "bio-human-nutrition-bm5-06",
        question:
          "How does the undernutrition condition kwashiorkor differ in cause from marasmus?",
        options: [
          "Kwashiorkor is caused by excess calorie intake, whereas marasmus is caused by vitamin C deficiency.",
          "Kwashiorkor results specifically from a lack of protein, whereas marasmus results from a lack of total food.",
          "Kwashiorkor results from too little water intake, whereas marasmus results from too little dietary fibre.",
          "Kwashiorkor is caused by calcium deficiency in adults, whereas marasmus is caused by iron deficiency.",
        ],
        answerIndex: 1,
        explanation:
          "Both kwashiorkor and marasmus are forms of undernutrition, but kwashiorkor occurs when protein specifically is lacking in the diet (even if some carbohydrate is eaten), whereas marasmus occurs when total food (both energy and protein) is severely lacking. Students often swap the two terms or confuse them with vitamin deficiencies.",
        difficulty: "core",
        hints: [
          "Both conditions belong to undernutrition rather than overnutrition.",
          "One is linked specifically to missing protein; the other is overall starvation (lack of total food).",
        ],
        strategy: "Contrast the two terms",
        guideRef: "Energy Requirements",
      },
      {
        id: "bio-human-nutrition-bm5-07",
        question:
          "A woman normally requires 2,000 kcal/day. During the third trimester of pregnancy, her daily energy requirement rises by approximately 300 kcal/day. What is her new approximate daily requirement and the percentage increase?",
        options: [
          "2,300 kcal/day, representing a 13% increase",
          "2,600 kcal/day, representing a 30% increase",
          "2,300 kcal/day, representing a 15% increase",
          "2,150 kcal/day, representing a 7.5% increase",
        ],
        answerIndex: 2,
        explanation:
          "Her new daily requirement is 2,000 + 300 = 2,300 kcal/day, and the percentage increase is (300 ÷ 2,000) × 100 = 15%. A frequent maths trap in biology exams is dividing the increase (300) by the NEW total (2,300 → 13%) rather than by the original baseline (2,000).",
        difficulty: "core",
        hints: [
          "Add 300 kcal/day to 2,000 kcal/day for the total daily requirement.",
          "Percentage increase = (change ÷ original value) × 100 — make sure you divide by 2,000, not 2,300.",
        ],
        strategy: "Percentage change divides by the original value",
        guideRef: "Energy Requirements",
      },
      {
        id: "bio-human-nutrition-bm5-08",
        question:
          "A patient has their gall bladder surgically removed, though their liver remains healthy. How does this affect bile delivery into the duodenum?",
        options: [
          "The liver still produces bile continuously, but concentrated bursts can no longer be stored and released for fatty meals.",
          "The body can no longer produce any bile at all, so starch digestion stops completely in the mouth.",
          "The pancreas takes over storing bile and releases it directly into the stomach alongside pepsin.",
          "Bile is now sent straight to the kidneys to be excreted as urea instead of reaching the gut.",
        ],
        answerIndex: 0,
        explanation:
          "Because the liver (not the gall bladder) produces bile continuously, removing the gall bladder does NOT stop bile production; instead, bile can no longer be stored and concentrated for release in a strong burst when fatty food arrives in the duodenum. A classic student trap is assuming that removing the gall bladder eliminates bile production altogether.",
        difficulty: "core",
        hints: [
          "First check: which organ actually manufactures bile?",
          "What specific job does the gall bladder do when fatty food enters the duodenum?",
        ],
        strategy: "Separate bile synthesis from bile storage",
        guideRef: "The Alimentary Canal",
      },
      {
        id: "bio-human-nutrition-bm5-09",
        question:
          "Faeces contain water, gut bacteria, dead cells and a little bile pigment as well as undigested food. Why is removing faeces through the anus still classified as egestion rather than excretion?",
        options: [
          "The undigested food in faeces (mainly fibre) was never absorbed into body cells or used in metabolism.",
          "Excretion applies solely to gases breathed out from the lungs and never includes liquid or solid wastes.",
          "Faeces are produced inside the kidneys before being pushed into the rectum for storage.",
          "Undigested fibre is synthesised by liver cells during deamination of excess amino acids.",
        ],
        answerIndex: 0,
        explanation:
          "Egestion removes undigested food — primarily plant cellulose fibre — that passed straight through the gut without entering cells or taking part in metabolic reactions, whereas excretion removes waste products made by the body's own metabolism (such as CO₂ and urea). A common error is thinking excretion only refers to gases.",
        difficulty: "core",
        hints: [
          "Ask whether the undigested food in faeces (mainly dietary fibre) was ever made by the body's chemical reactions.",
          "Compare faeces with true metabolic wastes like urea and carbon dioxide.",
        ],
        strategy: "Test against the 'made by metabolism' criterion",
        guideRef: "The Alimentary Canal",
      },
      {
        id: "bio-human-nutrition-bm5-10",
        question:
          "Which sequence accurately describes how dental decay (dental caries) develops after eating sugary food?",
        options: [
          "Salivary amylase converts sugar into hydrochloric acid, which dissolves the pulp cavity first.",
          "Sugar crystals physically scratch away dentine until cement detaches from the jawbone.",
          "Fluoride reacts with sugar to form plaque, which blocks blood vessels inside the enamel.",
          "Mouth bacteria (such as Streptococcus mutans) feed on sugars and make lactic acid, demineralising enamel.",
        ],
        answerIndex: 3,
        explanation:
          "Plaque bacteria (especially Streptococcus mutans) respire sugars and produce lactic acid as a by-product; this acid dissolves calcium phosphate in the enamel (demineralisation), creating cavities that can progress into dentine and pulp. A common misconception is claiming sugar itself is acidic or that salivary amylase produces acid.",
        difficulty: "core",
        hints: [
          "Remember that sugar itself is neutral — living organisms in plaque turn it into acid.",
          "Which specific acid do mouth bacteria produce, and which outermost tooth layer does it dissolve first?",
        ],
        strategy: "Trace cause → acid → layer damaged",
        guideRef: "Teeth and Mechanical Digestion (Extension Context)",
      },
      {
        id: "bio-human-nutrition-bm5-11",
        question:
          "Which organs produce the two enzymes needed to break starch completely down into glucose?",
        options: [
          "Stomach wall produces amylase; gall bladder produces maltase.",
          "Liver produces amylase; colon wall produces maltase.",
          "Salivary glands and pancreas produce amylase; the small intestine wall produces maltase.",
          "Oesophagus produces amylase; pancreas produces maltase and hydrochloric acid.",
        ],
        answerIndex: 2,
        explanation:
          "Complete starch digestion requires amylase (produced by both the salivary glands and the pancreas) to make maltose, followed by maltase (produced by the small intestine wall) to make glucose. Students often mistakenly think the pancreas produces maltase or that the gall bladder secretes enzymes.",
        difficulty: "core",
        hints: [
          "Amylase is made in two different locations — one serving the mouth and one serving the duodenum.",
          "Where is the final disaccharide-splitting enzyme (maltase) produced?",
        ],
        strategy: "Map each enzyme to its exact secretory site",
        guideRef: "Digestive Enzymes and Bile",
      },
      {
        id: "bio-human-nutrition-bm5-12",
        question:
          "How does mechanical digestion by chewing (teeth) and churning (stomach) directly assist chemical digestion?",
        options: [
          "It breaks peptide and glycosidic bonds directly so enzymes are no longer required.",
          "It breaks large food chunks into smaller pieces, increasing the surface area exposed to digestive enzymes.",
          "It converts insoluble starch molecules into soluble glucose by raising food temperature above 60 °C.",
          "It neutralises stomach acid so salivary amylase can work faster inside the stomach lumen.",
        ],
        answerIndex: 1,
        explanation:
          "Mechanical digestion physically breaks food into smaller pieces without changing the molecules chemically, greatly increasing the total surface area so digestive enzymes can collide with and hydrolyse substrates much faster. A common misconception is stating that chewing breaks chemical bonds itself.",
        difficulty: "core",
        hints: [
          "Cutting one large cube into many tiny cubes leaves total volume the same — what geometric quantity increases?",
          "Mechanical digestion does not break chemical bonds; it helps enzymes reach substrates faster.",
        ],
        strategy: "Connect physical breakdown to surface area",
        guideRef: "Digestive Enzymes and Bile",
      },
      {
        id: "bio-human-nutrition-bm5-13",
        question:
          "Which mechanism is used by epithelial cells of the small intestine to absorb mineral ions such as Na⁺, Ca²⁺, and Fe²⁺?",
        options: [
          "Emulsification by bile salts inside the central lacteal",
          "Osmosis down a water potential gradient into the colon",
          "Hydrolysis by pancreatic proteases in the brush border",
          "Active transport across epithelial cell membranes using energy",
        ],
        answerIndex: 3,
        explanation:
          "Mineral ions including Na⁺, Ca²⁺, and Fe²⁺ are absorbed across the epithelial cells of the small intestine by active transport, just like glucose and amino acids. A common trap is saying ions enter by osmosis (which is strictly the movement of water) or confusing absorption with hydrolysis.",
        difficulty: "core",
        hints: [
          "Rule out osmosis — osmosis only moves water molecules.",
          "Which energy-requiring membrane transport mechanism moves ions and glucose into villus cells?",
        ],
        strategy: "Match particle type to transport mechanism",
        guideRef: "Absorption: Structure of Villi",
      },
      {
        id: "bio-human-nutrition-bm5-14",
        question:
          "Four test tubes at 37 °C each contain 5 cm³ of full-fat milk and alkaline phenolphthalein indicator (pink). Different additions are made:\n- Tube 1: lipase + bile salts\n- Tube 2: lipase + water\n- Tube 3: boiled lipase + bile salts\n- Tube 4: water + bile salts\nWhich tube turns colourless fastest, and which tubes remain pink throughout?",
        options: [
          "Tube 1 turns colourless fastest; Tubes 3 and 4 remain pink because no active lipase is present.",
          "Tube 2 turns colourless fastest; Tubes 1 and 3 remain pink because bile inhibits lipase.",
          "Tube 3 turns colourless fastest; Tubes 2 and 4 remain pink because boiling activates lipase.",
          "Tube 4 turns colourless fastest; Tubes 1 and 2 remain pink because bile digests fat faster than lipase.",
        ],
        answerIndex: 0,
        explanation:
          "Tube 1 turns colourless fastest because bile salts emulsify the milk fat (increasing surface area) while active lipase hydrolyses it rapidly into fatty acids, dropping the pH. Tube 2 reacts more slowly without bile; Tubes 3 (denatured boiled lipase) and 4 (no lipase) cannot hydrolyse fat so no fatty acids form and they stay pink. Students often mistakenly think bile alone (Tube 4) releases fatty acids.",
        difficulty: "challenge",
        hints: [
          "What causes phenolphthalein to change from pink (alkaline) to colourless (acidic)?",
          "Which ingredient actually breaks chemical bonds to release fatty acids — bile or active lipase?",
          "What does boiling do to an enzyme's active site?",
        ],
        strategy: "Evaluate every tube for active enzyme + surface area",
        guideRef: "Digestive Enzymes and Bile",
      },
      {
        id: "bio-human-nutrition-bm5-15",
        question:
          "Immediately after a very fatty meal, blood in the hepatic portal vein shows little rise in triglyceride concentration, yet lymph leaving the small intestine turns milky white. Why?",
        options: [
          "Fats cannot be absorbed in the ileum and pass straight into the colon as milky faeces.",
          "Reassembled triglycerides enter the central lacteals as chylomicrons and travel via the lymphatic system first.",
          "The liver destroys all fatty acids inside the gut lumen before they can enter blood capillaries.",
          "Bile salts dissolve the hepatic portal vein wall so fats leak directly into the stomach.",
        ],
        answerIndex: 1,
        explanation:
          "After entering epithelial cells, fatty acids and glycerol are resynthesised into triglycerides, packaged into chylomicrons, and absorbed into the central lacteals (lymph vessels), making lymph appear milky before it later joins the bloodstream — bypassing the hepatic portal vein. A frequent misconception is assuming ALL digested nutrients travel via the hepatic portal vein.",
        difficulty: "challenge",
        hints: [
          "Compare the two exit routes out of a villus: blood capillaries versus the central lacteal.",
          "Which nutrient class uses the lymphatic route rather than the hepatic portal vein?",
        ],
        strategy: "Separate blood-capillary vs lacteal absorption routes",
        guideRef: "Absorption: Structure of Villi",
      },
      {
        id: "bio-human-nutrition-bm5-16",
        question:
          "After a carbohydrate-rich meal, glucose concentration rises sharply in the hepatic portal vein. How does the liver help maintain homeostasis?",
        options: [
          "It converts excess glucose into urea and sends it to the kidneys for immediate excretion.",
          "It secretes salivary amylase into the blood to break glucose down into maltose.",
          "Helped by insulin, it removes excess glucose from the blood and stores it as glycogen.",
          "It pumps excess glucose backwards into the ileum so it can be egested as faeces.",
        ],
        answerIndex: 2,
        explanation:
          "When excess glucose arrives after a meal, the liver — helped by the hormone insulin — removes surplus glucose from the blood and converts it into insoluble glycogen for storage, keeping blood glucose roughly constant (homeostasis). Students sometimes confuse deamination (excess amino acids → urea) with blood-glucose regulation (excess glucose → glycogen).",
        difficulty: "challenge",
        hints: [
          "Which hormone signals the liver to take up excess blood glucose?",
          "Into which animal storage polysaccharide is surplus glucose converted?",
        ],
        strategy: "Match surplus nutrient to liver storage/disposal pathway",
        guideRef: "The Liver and Assimilation",
      },
      {
        id: "bio-human-nutrition-bm5-17",
        question:
          "Which event is a direct example of assimilation rather than digestion or absorption?",
        options: [
          "Body cells taking up absorbed amino acids and building them into new cellular proteins",
          "Pancreatic lipase hydrolysing fat droplets into fatty acids and glycerol in the duodenum",
          "Glucose moving by active transport across the ileum epithelium into a blood capillary",
          "Undigested plant cellulose passing out of the rectum through the anus as faeces",
        ],
        answerIndex: 0,
        explanation:
          "Assimilation is the uptake and use of absorbed nutrients by body cells — such as building amino acids into new proteins, respiring glucose, or making cell membranes from fats. Lipase action is digestion, crossing the ileum wall is absorption, and removing cellulose is egestion; confusing absorption with assimilation is a classic exam trap.",
        difficulty: "challenge",
        hints: [
          "Check where the event happens: inside the gut lumen (digestion), crossing into blood (absorption), or inside body cells being used (assimilation).",
          "Look for absorbed molecules becoming part of cells or being respired.",
        ],
        strategy: "Classify by location: lumen → blood → inside cells",
        guideRef: "The Liver and Assimilation",
      },
      {
        id: "bio-human-nutrition-bm5-18",
        question:
          "On a mounted needle, a dry crisp has an initial mass of 1.80 g and leaves 0.60 g of unburned residue after it will no longer relight. During combustion, 20 g of stirred water rises in temperature by 30 °C (specific heat capacity of water = 4.2 J / (g °C)). What is the measured energy content of the crisp in kJ/g?",
        options: ["1.40 kJ/g", "2.52 kJ/g", "2.10 kJ/g", "4.20 kJ/g"],
        answerIndex: 2,
        explanation:
          "Mass of crisp actually burned = 1.80 − 0.60 = 1.20 g. Energy transferred to water = 20 g × 4.2 × 30 = 2,520 J. Dividing by mass burned gives 2,520 ÷ 1.20 = 2,100 J/g = 2.10 kJ/g. Common traps include dividing by initial mass 1.80 g (1.40 kJ/g), dividing by remaining unburned mass 0.60 g (4.20 kJ/g), or forgetting to divide by mass (2.52 kJ/g).",
        difficulty: "challenge",
        hints: [
          "First subtract the unburned residue (0.60 g) from the starting mass (1.80 g) to find the mass actually burned.",
          "Calculate energy transferred (20 × 4.2 × 30), divide by the mass burned, and convert J/g to kJ/g by dividing by 1,000.",
        ],
        strategy: "Use mass burned (initial − final), then convert J/g to kJ/g",
        guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
      },
      {
        id: "bio-human-nutrition-bm5-19",
        question:
          "In the food calorimetry practical, why should the student gently stir the water before reading T₂ and wrap a foil or mineral-wool draught shield around the boiling tube?",
        options: [
          "Stirring increases the mass of water, while the shield supplies pure oxygen to remove soot.",
          "Stirring prevents uneven water temperature, while the shield reduces heat loss to surrounding air.",
          "Stirring slows down combustion of the food, while the shield lowers the water's specific heat capacity.",
          "Stirring breaks down food into glucose, while the shield prevents the thermometer from melting.",
        ],
        answerIndex: 1,
        explanation:
          "Water heated from below develops warmer and cooler layers, so gentle stirring ensures an accurate uniform peak temperature (T₂); a foil or mineral-wool draught shield (plus lid) insulates the tube and reduces heat loss to surrounding air and convection currents. A common mistake is claiming an insulating shield fixes incomplete combustion (which actually needs oxygen supply).",
        difficulty: "challenge",
        hints: [
          "Think about why warm water rises to the top of a boiling tube heated from underneath.",
          "What does insulation or a draught shield stop from escaping into the laboratory air?",
        ],
        strategy: "Pair each apparatus modification with its physical purpose",
        guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
      },
      {
        id: "bio-human-nutrition-bm5-20",
        question:
          "Under identical calorimetry conditions, burning 1.0 g of dry peanut causes a much bigger temperature rise in 20 cm³ of water than burning 1.0 g of dry starch cracker. Which nutritional fact best explains this result?",
        options: [
          "Peanuts consist almost entirely of water, which transfers heat more rapidly than dry starch.",
          "Crackers contain large amounts of dietary fibre, which absorbs heat energy during combustion.",
          "Peanuts contain far more vitamin C, which reacts explosively with oxygen in a Bunsen flame.",
          "Peanuts are rich in fats (lipids), which store roughly twice as much energy per gram as carbohydrates.",
        ],
        answerIndex: 3,
        explanation:
          "Peanuts are about half fat (lipid), a concentrated energy store with roughly twice the energy per gram of carbohydrates (such as the starch in crackers), so a gram of peanut releases much more heat than a gram of cracker. Students sometimes falsely blame vitamins or water for releasing combustion energy.",
        difficulty: "challenge",
        hints: [
          "Compare the main energy-providing nutrient in peanuts versus crackers.",
          "Recall how the energy density (per gram) of fats compares with that of carbohydrates.",
        ],
        strategy: "Link calorimetry results back to nutrient energy density",
        guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
      },
    ],
  },
  {
    id: "bio-human-nutrition-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Twenty core and challenge application, experimental, and quantitative multiple-choice questions spanning the full Edexcel IGCSE Human Nutrition specification.",
    questions: [
      {
        id: "bio-human-nutrition-bm6-01",
        question:
          "Within the large intestine, what is the specific function of the rectum?",
        options: [
          "To secrete pancreatic lipase and amylase into undigested food",
          "To absorb most glucose and amino acids into blood capillaries",
          "To store faeces temporarily until they are expelled through the anus",
          "To produce bile salts that emulsify remaining dietary lipids",
        ],
        answerIndex: 2,
        explanation:
          "The large intestine comprises the colon (which absorbs water and mineral salts from undigested material) and the rectum (which stores the resulting faeces until egestion through the anus). Students often confuse the rectum with the colon or assign digestive secretion roles to the large intestine.",
        difficulty: "warmup",
        hints: [
          "The large intestine has two main regions: colon first, then rectum.",
          "Once the colon has absorbed water and formed faeces, where are faeces held before egestion?",
        ],
        strategy: "Separate colon function from rectum function",
        guideRef: "The Alimentary Canal",
      },
      {
        id: "bio-human-nutrition-bm6-02",
        question:
          "Why are canine teeth more prominent in carnivores than in strict herbivores, whereas molars are broad with multiple cusps?",
        options: [
          "Canines are pointed for tearing flesh, whereas broad molars grind and crush food into smaller pieces.",
          "Canines grind plant cellulose into glucose, whereas molars are chisel-shaped for biting.",
          "Canines secrete salivary amylase into meat, whereas molars store calcium phosphate for bones.",
          "Canines are milk teeth that never fall out, whereas molars are absent from permanent sets.",
        ],
        answerIndex: 0,
        explanation:
          "Canines are pointed teeth specialised for tearing food (making them prominent in carnivores), while molars are broad with multiple cusps for grinding food into smaller pieces. A frequent error is swapping the shapes and functions of incisors (chisel-shaped for cutting), canines (pointed for tearing), and molars (broad for grinding).",
        difficulty: "warmup",
        hints: [
          "Match each tooth shape to its mechanical action: pointed vs broad with multiple cusps.",
          "Which mechanical action is especially useful for gripping and tearing meat?",
        ],
        strategy: "Relate tooth shape to diet and mechanical role",
        guideRef: "Teeth and Mechanical Digestion (Extension Context)",
      },
      {
        id: "bio-human-nutrition-bm6-03",
        question:
          "A patient has a medical condition that severely impairs fat digestion and absorption. Why does this also increase their risk of developing vitamin D deficiency?",
        options: [
          "Vitamin D is synthesised directly from pancreatic lipase inside the duodenum.",
          "Vitamin D is destroyed instantly by stomach acid unless coated in starch.",
          "Vitamin D can only be absorbed through the colon wall alongside dietary fibre.",
          "Fats act as a solvent for fat-soluble vitamins, so poor fat absorption reduces vitamin D uptake.",
        ],
        answerIndex: 3,
        explanation:
          "Dietary fats act as a solvent for fat-soluble vitamins (such as vitamin D and vitamin A); if fats cannot be properly digested and absorbed, absorption of fat-soluble vitamins falls too. A common trap is assuming all vitamins are water-soluble like vitamin C.",
        difficulty: "core",
        hints: [
          "Recall the four roles of dietary fats listed in a balanced diet.",
          "Which role directly connects lipids to certain vitamins?",
        ],
        strategy: "Connect lipid solvent role to vitamin uptake",
        guideRef: "Balanced Diet and Nutrients",
      },
      {
        id: "bio-human-nutrition-bm6-04",
        question:
          "Both starch and cellulose are large polymers found in plant foods, yet starch provides energy while cellulose acts as dietary fibre. Why do they behave so differently in the human gut?",
        options: [
          "Starch is absorbed whole through villi, whereas cellulose evaporates in stomach acid.",
          "Human enzymes hydrolyse starch into absorbable sugars, whereas humans lack enzymes to digest cellulose.",
          "Cellulose is digested into amino acids in the stomach, whereas starch enters the lacteal unchanged.",
          "Cellulose is toxic to liver cells, whereas starch is converted directly into vitamin C.",
        ],
        answerIndex: 1,
        explanation:
          "Human digestive enzymes (amylase and maltase) hydrolyse starch into soluble glucose that is absorbed and respired, whereas humans cannot digest cellulose (from plant cell walls), so it remains intact as dietary fibre adding bulk to faeces and stimulating peristalsis. Students often forget that enzymes are substrate-specific.",
        difficulty: "core",
        hints: [
          "Remember that enzymes are highly specific to the shape of their substrate.",
          "Can human amylase break down plant cell wall cellulose?",
        ],
        strategy: "Apply enzyme specificity to dietary fibre",
        guideRef: "Balanced Diet and Nutrients",
      },
      {
        id: "bio-human-nutrition-bm6-05",
        question:
          "Two adults of the same age, sex, and daily activity level live in the same climate, yet Adult X is significantly taller and heavier than Adult Y. Why does Adult X have a higher daily energy requirement?",
        options: [
          "A larger body has more living cells to supply with energy for metabolism.",
          "A larger body has a slower heart rate, which forces muscles to burn extra glucose.",
          "A larger body absorbs less glucose per villus, so more food is egested unchanged.",
          "A larger body cannot produce glycogen, so all dietary energy must be used instantly.",
        ],
        answerIndex: 0,
        explanation:
          "Body size is a major determinant of energy demand: a larger body contains more living cells carrying out respiration and metabolic processes, so total energy requirement is higher. Students sometimes confuse total energy demand (higher in larger bodies) with energy per kilogram (higher in growing children).",
        difficulty: "core",
        hints: [
          "All variables except body size are held constant between Adult X and Adult Y.",
          "Every living cell in the body uses energy to stay alive — compare total cell numbers.",
        ],
        strategy: "Isolate the single changing factor (body size)",
        guideRef: "Energy Requirements",
      },
      {
        id: "bio-human-nutrition-bm6-06",
        question:
          "Chronic overnutrition (consuming far more energy than the body uses) leads to obesity. Which pair of health conditions has an increased risk as a result?",
        options: [
          "Scurvy and iron-deficiency anaemia",
          "Rickets and dental fluorosis",
          "Type 2 diabetes and cardiovascular disease",
          "Kwashiorkor and marasmus",
        ],
        answerIndex: 2,
        explanation:
          "Overnutrition causes excess calorie storage leading to obesity, which increases the risk of type 2 diabetes and cardiovascular disease. A common trap is confusing overnutrition consequences with deficiency diseases (scurvy, rickets, anaemia) or undernutrition conditions (kwashiorkor, marasmus).",
        difficulty: "core",
        hints: [
          "Separate diseases caused by EXCESS energy intake from diseases caused by LACK of nutrients.",
          "Think about which metabolic and circulatory diseases are strongly linked to obesity.",
        ],
        strategy: "Distinguish overnutrition from deficiency diseases",
        guideRef: "Energy Requirements",
      },
      {
        id: "bio-human-nutrition-bm6-07",
        question:
          "Which statement correctly matches a tooth-supporting structure and a dental hygiene practice to their roles?",
        options: [
          "Enamel anchors the tooth root to the jawbone; flossing injects fluoride into the pulp cavity.",
          "Cement anchors the tooth root to the jawbone via the periodontal ligament; flossing removes bacterial plaque.",
          "Dentine pumps blood through the crown; flossing strengthens enamel by forming calcium carbonate.",
          "The pulp cavity forms the hard outer biting edge; flossing stops salivary amylase from working.",
        ],
        answerIndex: 1,
        explanation:
          "Cement anchors the tooth root to the jawbone via the periodontal ligament, while flossing removes plaque (a biofilm of acid-producing bacteria) from between teeth. Students often confuse cement with enamel (outer crown layer) or forget that plaque is a bacterial biofilm rather than trapped acid.",
        difficulty: "core",
        hints: [
          "Check which layer covers the ROOT of a tooth rather than the crown.",
          "What sticky biofilm of bacteria builds up between teeth and along the gumline?",
        ],
        strategy: "Verify both halves of a two-part statement",
        guideRef: "Teeth and Mechanical Digestion (Extension Context)",
      },
      {
        id: "bio-human-nutrition-bm6-08",
        question:
          "A patient takes a strong medication that temporarily raises the pH of their stomach contents from pH 2 to pH 6. Which two effects are most likely in the stomach?",
        options: [
          "Pepsin digests starch faster, and fat emulsification speeds up inside the stomach.",
          "Peristalsis reverses direction, and more glucose is absorbed through the stomach lining.",
          "Bile enters the stomach faster, and hydrochloric acid converts proteins directly into urea.",
          "Pepsin activity drops sharply, and more swallowed bacteria survive passage through the stomach.",
        ],
        answerIndex: 3,
        explanation:
          "Hydrochloric acid maintains stomach pH around 2 both to provide the optimal acidic pH for pepsin and to kill swallowed bacteria. Raising the pH to 6 moves far away from pepsin's optimum (greatly reducing protein digestion) and weakens the acid barrier against bacteria. Students often remember only one of HCl's two roles.",
        difficulty: "core",
        hints: [
          "Recall the TWO main jobs of hydrochloric acid in the stomach.",
          "If the stomach becomes much less acidic (pH 6), both of those jobs are impaired.",
        ],
        strategy: "Recall dual functions of stomach HCl",
        guideRef: "The Alimentary Canal",
      },
      {
        id: "bio-human-nutrition-bm6-09",
        question:
          "A biochemist measures the relative activity (0–100%) of two human digestive enzymes across four pH values:\n- Enzyme X: pH 2 → 98%, pH 5 → 15%, pH 8 → 0%, pH 11 → 0%\n- Enzyme Y: pH 2 → 0%, pH 5 → 20%, pH 8 → 96%, pH 11 → 10%\nWhich identification of Enzymes X and Y is best supported by these data?",
        options: [
          "Enzyme X is pancreatic amylase; Enzyme Y is gastric pepsin.",
          "Enzyme X is salivary amylase; Enzyme Y is pancreatic lipase.",
          "Enzyme X is gastric pepsin; Enzyme Y is pancreatic lipase.",
          "Enzyme X is intestinal maltase; Enzyme Y is bile salts.",
        ],
        answerIndex: 2,
        explanation:
          "Enzyme X peaks sharply at pH 2 (matching gastric pepsin in the acidic stomach), whereas Enzyme Y peaks at pH 8 and is inactive at pH 2 (matching small-intestine enzymes such as pancreatic lipase or amylase, whose optimum is pH 7–8). Also note that bile salts are not an enzyme. A common trap is reversing the acidic and alkaline optima.",
        difficulty: "core",
        hints: [
          "Look at the peak activity pH for Enzyme X (pH 2) — which enzyme operates in the stomach?",
          "Look at the peak activity pH for Enzyme Y (pH 8) — which organ has a slightly alkaline pH of 7–8?",
        ],
        strategy: "Match experimental pH peaks to gut regions",
        guideRef: "Digestive Enzymes and Bile",
      },
      {
        id: "bio-human-nutrition-bm6-10",
        question:
          "Microscopic examination shows that epithelial cells lining the villi of the ileum contain unusually large numbers of mitochondria. Why is this adaptation important?",
        options: [
          "Mitochondria secrete bile salts into the ileum to emulsify remaining fat globules.",
          "Mitochondria release ATP by aerobic respiration to power active transport of glucose, amino acids, and mineral ions.",
          "Mitochondria store absorbed triglycerides as large fat droplets before releasing them to the colon.",
          "Mitochondria thicken the epithelial barrier to slow down passive diffusion of water into capillaries.",
        ],
        answerIndex: 1,
        explanation:
          "Epithelial cells of the ileum absorb glucose, amino acids, and mineral ions by active transport (often against a concentration gradient), which requires abundant ATP released by aerobic respiration in mitochondria. A common misconception is linking mitochondria to passive diffusion (which requires no ATP) or enzyme secretion.",
        difficulty: "core",
        hints: [
          "Recall the cellular role of mitochondria — what energy-carrying molecule do they generate?",
          "Which absorption mechanism in the ileum depends directly on that energy supply?",
        ],
        strategy: "Link organelle abundance to energy-demanding process",
        guideRef: "Absorption: Structure of Villi",
      },
      {
        id: "bio-human-nutrition-bm6-11",
        question:
          "Why does the liver convert excess glucose into a storage molecule (glycogen) while breaking down excess amino acids by deamination instead?",
        options: [
          "The human body can store excess carbohydrate as glycogen, whereas excess amino acids cannot be stored.",
          "Amino acids contain no carbon atoms, so they cannot be used for respiration or stored as fat.",
          "Glucose is highly toxic to the kidneys, whereas urea is stored safely inside muscle cells.",
          "Insulin stimulates the liver to destroy all amino acids before any proteins can be made.",
        ],
        answerIndex: 0,
        explanation:
          "Unlike glucose (which the liver stores as glycogen for later release), surplus amino acids cannot be stored in the body; therefore the liver deaminates them, turning the nitrogenous amino group into urea for kidney excretion while respiring or storing the remaining carbon-containing portion. Students often mistakenly think excess amino acids are stored directly in liver tissue.",
        difficulty: "core",
        hints: [
          "Compare the body's ability to store carbohydrate versus amino acids.",
          "Remember that urea is excreted by the kidneys, not stored in muscles.",
        ],
        strategy: "Contrast liver handling of surplus glucose vs amino acids",
        guideRef: "The Liver and Assimilation",
      },
      {
        id: "bio-human-nutrition-bm6-12",
        question:
          "A 30 kg growing child requires 1,800 kcal/day, whereas a 75 kg sedentary adult requires 2,250 kcal/day. How do their energy requirements per kilogram of body mass compare, and why?",
        options: [
          "The adult needs more per kilogram (75 vs 30 kcal/kg) because adults have a higher total calorie intake.",
          "Both need the exact same amount per kilogram (45 kcal/kg) because sex and climate are identical.",
          "The adult needs twice as much per kilogram (60 vs 30 kcal/kg) because basal metabolic rate rises with age.",
          "The child needs twice as much per kilogram (60 vs 30 kcal/kg) to support active growth.",
        ],
        answerIndex: 3,
        explanation:
          "Dividing daily energy by body mass gives 1,800 ÷ 30 = 60 kcal/kg for the child and 2,250 ÷ 75 = 30 kcal/kg for the adult. Thus the child needs twice as much energy per kilogram of body mass to fuel growth, even though the adult's total daily energy is higher. A classic exam trap is looking only at the larger total (2,250 vs 1,800) without dividing by body mass.",
        difficulty: "challenge",
        hints: [
          "Calculate kcal/kg for each person: divide daily kcal by body mass in kg.",
          "Child: 1,800 ÷ 30; Adult: 2,250 ÷ 75 — then explain the biological reason for the difference.",
        ],
        strategy: "Compute rates per unit mass before comparing",
        guideRef: "Energy Requirements",
      },
      {
        id: "bio-human-nutrition-bm6-13",
        question:
          "A student designs an investigation to test whether pancreatic amylase digests starch. Tube A contains 5 cm³ starch solution + 2 cm³ pancreatic amylase at pH 7.5 and 37 °C. Which setup is the most valid control for Tube B?",
        options: [
          "5 cm³ starch solution + 2 cm³ gastric pepsin kept at pH 2 and 37 °C",
          "5 cm³ starch solution + 2 cm³ boiled pancreatic amylase at pH 7.5 and 37 °C",
          "5 cm³ protein suspension + 2 cm³ pancreatic amylase at pH 7.5 and 20 °C",
          "10 cm³ starch solution + 2 cm³ pancreatic amylase at pH 7.5 and 60 °C",
        ],
        answerIndex: 1,
        explanation:
          "A valid control changes ONLY the independent variable (presence of active pancreatic amylase) while keeping all controlled variables identical — same starch volume/concentration (5 cm³), same total liquid volume (+ 2 cm³ boiled enzyme), same pH (7.5), and same temperature (37 °C). Changing pH, temperature, or substrate at the same time invalidates the fair test.",
        difficulty: "challenge",
        hints: [
          "In a fair-test control, only ONE factor should differ from Tube A: the presence of active amylase.",
          "Check that starch volume, added liquid volume, pH, and temperature all stay identical.",
        ],
        strategy: "Change only the independent variable in a control",
        guideRef: "Digestive Enzymes and Bile",
      },
      {
        id: "bio-human-nutrition-bm6-14",
        question:
          "A gallstone blocks the duct carrying pancreatic juice into the duodenum, while the bile duct remains partially open. Which combination of effects will occur in the duodenum?",
        options: [
          "Only protein digestion slows down, because pancreatic juice contains exclusively pepsin.",
          "Fat emulsification stops completely, while starch and protein digestion accelerate.",
          "Digestion of starch, proteins, and fats is impaired, and neutralisation of acidic chyme is reduced.",
          "Absorption of water in the colon stops immediately, while pepsin digestion in the stomach halts.",
        ],
        answerIndex: 2,
        explanation:
          "Pancreatic juice supplies pancreatic amylase (for starch), proteases such as trypsin (for proteins/peptides), lipase (for fats), AND alkaline sodium hydrogencarbonate (to neutralise acidic chyme). Blocking pancreatic juice therefore impairs all three major classes of chemical digestion in the duodenum and weakens acid neutralisation. A common mistake is thinking the pancreas secretes only one enzyme.",
        difficulty: "challenge",
        hints: [
          "List every enzyme AND the alkali found in pancreatic juice.",
          "Consider which three nutrient classes rely on pancreatic enzymes in the duodenum.",
        ],
        strategy: "Account for all four components of pancreatic juice",
        guideRef: "Digestive Enzymes and Bile",
      },
      {
        id: "bio-human-nutrition-bm6-15",
        question:
          "In a certain intestinal disorder, the villi and microvilli of the ileum become severely flattened and shortened. Why does a person with this condition typically experience weight loss and tiredness even when eating a normal balanced diet?",
        options: [
          "Flattened villi stop hydrochloric acid from killing bacteria inside the stomach.",
          "Flattened villi prevent bile from being synthesised inside the liver.",
          "Flattened villi increase the diffusion distance for oxygen inside the lung alveoli.",
          "Flattened villi drastically reduce absorptive surface area, slowing uptake of glucose, amino acids, and fats.",
        ],
        answerIndex: 3,
        explanation:
          "Villi and microvilli provide the enormous surface area required for rapid absorption of digested nutrients in the ileum; flattening them drastically lowers absorptive surface area, so far less glucose, amino acids, and fats enter the blood and lymph, leading to tiredness and weight loss. Students sometimes wrongly link ileum surface area to stomach HCl or liver bile synthesis.",
        difficulty: "challenge",
        hints: [
          "Which key adaptation of the ileum is directly lost when villi and microvilli become flat?",
          "Even if food is properly digested, what must happen before cells can receive glucose for respiration?",
        ],
        strategy: "Link structural damage → reduced surface area → slower absorption",
        guideRef: "Absorption: Structure of Villi",
      },
      {
        id: "bio-human-nutrition-bm6-16",
        question:
          "Suppose the human small intestine were a smooth cylindrical tube with an internal surface area of 0.35 m². If its folds, villi and microvilli increase the absorptive surface area 90-fold, what is the resulting absorptive surface area?",
        options: ["31.5 m²", "3.15 m²", "90 m²", "315 m²"],
        answerIndex: 0,
        explanation:
          "Multiplying the smooth-tube area by the 90-fold amplification factor gives 0.35 m² × 90 = 31.5 m² (close to the ~30 m² measured for an adult small intestine). A common arithmetic trap is misplacing the decimal point by a factor of 10 (obtaining 3.15 m² or 315 m²).",
        difficulty: "challenge",
        hints: [
          "Rewrite 0.35 × 90 as 3.5 × 9 by moving the decimal point one place right and cancelling the zero.",
          "Check your answer against the measured area of an adult small intestine (~30 m²).",
        ],
        strategy: "Cancel powers of 10 and sanity-check magnitude",
        guideRef: "Absorption: Structure of Villi",
      },
      {
        id: "bio-human-nutrition-bm6-17",
        question:
          "Severe chronic liver damage impairs several distinct functions at once. Which group of clinical consequences can ALL be traced directly to loss of liver function?",
        options: [
          "Loss of salivary amylase, failure of oesophageal peristalsis, tooth enamel decay, and poor chewing",
          "Loss of gastric pepsin, failure of colon water absorption, vitamin C deficiency, and weak acid secretion",
          "Failure of pancreatic lipase, loss of intestinal villi, blockage of lacteals, and dry mouth",
          "Poor blood-glucose control, less fibrinogen for clotting, lower bile output, and weak alcohol detoxification",
        ],
        answerIndex: 3,
        explanation:
          "The liver regulates blood glucose (glycogen storage/release), synthesises plasma proteins such as fibrinogen (for blood clotting), produces bile, and detoxifies substances such as alcohol — so severe liver damage impairs all four processes. A common trap is attributing functions of the stomach, salivary glands, pancreas, or colon to the liver.",
        difficulty: "challenge",
        hints: [
          "Check each option to see whether every single listed process genuinely occurs in the liver.",
          "Eliminate any choice containing a role of the stomach, mouth, pancreas, or colon.",
        ],
        strategy: "Audit every item in a multi-part list",
        guideRef: "The Liver and Assimilation",
      },
      {
        id: "bio-human-nutrition-bm6-18",
        question:
          "In a calorimetry trial, a dry cracker transfers 1,680 J per gram burned into water (specific heat capacity = 4.2 J / (g °C)). If 0.50 g of this cracker is ignited beneath 20 g of cold water initially at 20 °C, what peak final temperature (T₂) will the thermometer record?",
        options: ["10 °C", "30 °C", "25 °C", "40 °C"],
        answerIndex: 1,
        explanation:
          "Total energy transferred to water = 1,680 J/g × 0.50 g = 840 J. Using Q = m × 4.2 × ΔT: 840 = 20 × 4.2 × ΔT = 84 × ΔT, so ΔT = 10 °C. Adding ΔT to the initial temperature gives T₂ = 20 + 10 = 30 °C. Classic traps include stopping at ΔT = 10 °C without adding 20 °C, or forgetting to multiply by 0.50 g (giving ΔT = 20 °C and T₂ = 40 °C).",
        difficulty: "challenge",
        hints: [
          "First find total energy transferred to the water from 0.50 g of cracker: 1,680 × 0.50.",
          "Solve Q = 20 × 4.2 × ΔT for the temperature rise ΔT.",
          "Do not forget to add ΔT to the starting water temperature of 20 °C.",
        ],
        strategy: "Work backwards: energy/g → Q → ΔT → T₂",
        guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
      },
      {
        id: "bio-human-nutrition-bm6-19",
        question:
          "A student burns 0.40 g of crisp under 20 cm³ of water (temperature rises by 15 °C) and 1.00 g of cracker under 20 cm³ of water (temperature rises by 25 °C), then concludes the cracker has more energy per gram because its water got hotter. Which evaluation is correct?",
        options: [
          "The student is right; the cracker yields 2,500 J/g whereas the crisp yields only 1,500 J/g.",
          "The student is right; a greater temperature rise always proves higher energy per gram regardless of mass.",
          "The student forgot to divide by food mass; the crisp actually gives 3,150 J/g compared with 2,100 J/g for the cracker.",
          "Neither value can be calculated because the student did not record the starting temperature T₁.",
        ],
        answerIndex: 2,
        explanation:
          "For the crisp: Q = 20 × 4.2 × 15 = 1,260 J, so energy/g = 1,260 ÷ 0.40 = 3,150 J/g. For the cracker: Q = 20 × 4.2 × 25 = 2,100 J, so energy/g = 2,100 ÷ 1.00 = 2,100 J/g. The student made the classic error of comparing raw temperature rises without dividing by the mass of food burned; the crisp is actually more energy-dense. Note that ΔT is already given, so T₁ is not needed.",
        difficulty: "challenge",
        hints: [
          "Calculate energy per gram separately for each food using (20 × 4.2 × ΔT) ÷ mass of food.",
          "Notice that the crisp sample had less than half the mass of the cracker sample.",
        ],
        strategy: "Calculate J/g for both foods before evaluating the claim",
        guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
      },
      {
        id: "bio-human-nutrition-bm6-20",
        question:
          "When comparing the energy content of peanuts, crisps, and crackers in calorimetry, why should a student repeat each food with fresh samples using the same volume of water and fixed distance below the boiling tube?",
        options: [
          "Repeating allows a mean to be calculated and anomalies spotted, while fixed water volume and distance ensure a fair test.",
          "Repeating completely eliminates heat loss to the air, while fixed distance guarantees 100% complete combustion.",
          "Repeating increases the specific heat capacity of water, while fixed water volume removes the need to weigh the food.",
          "Repeating stops soot from forming on the glass, while fixed distance makes all three foods release equal energy.",
        ],
        answerIndex: 0,
        explanation:
          "Repeating trials with fresh samples allows the student to spot anomalous readings and calculate a more reliable mean, while holding water volume and flame-to-tube distance constant controls key variables for a fair comparison. A frequent exam trap is claiming that repeating measurements eliminates systematic errors like heat loss to the surroundings.",
        difficulty: "challenge",
        hints: [
          "Distinguish what REPEATING achieves (mean + spotting anomalies) from what CONTROLLING VARIABLES achieves (fair test).",
          "Does repeating the same uninsulated setup ever eliminate systematic heat loss to the room?",
        ],
        strategy: "Separate reliability (repeats) from accuracy (reducing heat loss)",
        guideRef: "Practical: Investigating Energy Content in a Food Sample (Triple 2.33B)",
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
