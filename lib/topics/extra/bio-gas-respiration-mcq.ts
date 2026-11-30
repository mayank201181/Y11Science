import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-gas-respiration-bm1-11",
    question:
      "Which membranes surround the lungs inside the thoracic cavity?",
    options: [
      "Alveolar epithelial membranes",
      "Intercostal muscle membranes",
      "Pleural membranes",
      "Bronchial cartilage membranes",
    ],
    answerIndex: 2,
    explanation:
      "The lungs are enclosed by the pleural membranes inside the thoracic cavity, which is bounded by the ribcage and diaphragm. A common error is picking alveolar epithelial membranes, which line the microscopic air sacs inside the lungs rather than surrounding the whole lung.",
    difficulty: "warmup",
    hints: [
      "Recall the protective lining located between the outer surface of the lungs and the inside of the chest wall.",
      "Its name starts with the same root as pleurisy, an inflammation of the lung lining.",
    ],
    strategy: "Recall anatomical terms",
    guideRef: "The Human Breathing System",
  },
  {
    id: "bio-gas-respiration-bm1-12",
    question:
      "In the mucociliary escalator, what happens to mucus and trapped particles once the cilia have swept them up to the throat?",
    options: [
      "They are swallowed into the digestive system",
      "They diffuse through the throat into capillaries",
      "They are broken down by oxygen in the trachea",
      "They return down the bronchi into the alveoli",
    ],
    answerIndex: 0,
    explanation:
      "Ciliated epithelial cells beat rhythmically upward to move mucus and trapped dust or bacteria to the back of the throat, where the mucus is swallowed so stomach acid can destroy the pathogens. Students sometimes assume mucus is absorbed into blood capillaries, which would let pathogens enter the circulation.",
    difficulty: "warmup",
    hints: [
      "The cilia sweep mucus upward away from the lungs toward the throat.",
      "Once mucus reaches the top of the windpipe at the throat, think about which everyday reflex clears it safely.",
    ],
    strategy: "Trace the airway defence pathway",
    guideRef: "The Human Breathing System",
  },
  {
    id: "bio-gas-respiration-bm1-13",
    question:
      "During quiet expiration (breathing out) at rest, how do the ribcage and thoracic volume change?",
    options: [
      "Ribs move up and out; thoracic volume increases",
      "Ribs move up and out; thoracic volume decreases",
      "Ribs move down and in; thoracic volume increases",
      "Ribs move down and in; thoracic volume decreases",
    ],
    answerIndex: 3,
    explanation:
      "During quiet expiration at rest, the external intercostal muscles relax so the ribs move down and in while the diaphragm relaxes into a dome, reducing thoracic volume and raising internal pressure above atmospheric pressure. A frequent slip is matching ribs moving down and in with an increasing volume, or confusing expiration with inspiration.",
    difficulty: "core",
    hints: [
      "Quiet expiration pushes air out, so thoracic pressure must rise above atmospheric pressure.",
      "To raise pressure inside a cavity, does its volume need to get smaller or larger?",
      "As the external intercostals relax, gravity and recoil pull the ribcage inward and downward.",
    ],
    strategy: "Link muscle relaxation → rib movement → volume",
    guideRef: "Ventilation — Breathing In and Out",
  },
  {
    id: "bio-gas-respiration-bm1-14",
    question:
      "Which physical principle explains why increasing the volume of the thoracic cavity lowers the air pressure inside the lungs?",
    options: [
      "Fick's Law of diffusion",
      "Boyle's Law of gases",
      "Newton's Law of motion",
      "Hooke's Law of elasticity",
    ],
    answerIndex: 1,
    explanation:
      "Boyle's Law states that for a fixed amount of gas at constant temperature, increasing volume decreases pressure (and decreasing volume increases pressure), which drives ventilation. Students often confuse this with Fick's Law, which governs the rate of gas diffusion across alveolar walls rather than bulk air flow during breathing.",
    difficulty: "core",
    hints: [
      "Distinguish between bulk air movement into the lungs and gas diffusion across membranes.",
      "One law relates gas pressure inversely to container volume.",
    ],
    strategy: "Distinguish ventilation physics from diffusion physics",
    guideRef: "Ventilation — Breathing In and Out",
  },
  {
    id: "bio-gas-respiration-bm1-15",
    question:
      "Which sequence correctly traces a molecule of carbon dioxide from the alveoli out through the mouth during expiration?",
    options: [
      "Alveoli → bronchioles → bronchus → trachea → mouth",
      "Alveoli → bronchus → bronchioles → trachea → mouth",
      "Alveoli → bronchioles → trachea → bronchus → mouth",
      "Alveoli → trachea → bronchus → bronchioles → mouth",
    ],
    answerIndex: 0,
    explanation:
      "Exhaled air follows the exact reverse of the inhalation pathway: alveoli → bronchioles → bronchus → trachea → mouth/nose. A common mistake is placing the bronchus closer to the alveoli than the bronchioles, forgetting that bronchioles are the smaller, finer branches leading directly into alveoli.",
    difficulty: "core",
    hints: [
      "Start at the microscopic air sacs and move toward progressively wider tubes.",
      "Remember that the suffix '-iole' means smaller, so bronchioles are narrower than bronchi.",
    ],
    strategy: "Order airways from smallest to largest",
    guideRef: "The Human Breathing System",
  },
  {
    id: "bio-gas-respiration-bm1-16",
    question:
      "As a person breathes out quietly at rest, which change occurs in the diaphragm?",
    options: [
      "It contracts and flattens downward toward the abdomen",
      "It contracts and arches upward into a dome shape",
      "It relaxes and flattens downward toward the abdomen",
      "It relaxes and moves upward into a dome shape",
    ],
    answerIndex: 3,
    explanation:
      "At rest, expiration is passive: the diaphragm muscle relaxes and returns upward to its natural dome shape, reducing the height and volume of the thoracic cavity. Students often mistakenly think the diaphragm contracts to push upward, forgetting that muscles only shorten (flatten the dome) when they contract.",
    difficulty: "core",
    hints: [
      "Is quiet expiration at rest caused by diaphragm contraction or relaxation?",
      "When the sheet of diaphragm muscle is relaxed, what shape does it naturally adopt?",
    ],
    strategy: "Match muscle state to shape",
    guideRef: "Ventilation — Breathing In and Out",
  },
  {
    id: "bio-gas-respiration-bm1-17",
    question:
      "A patient has a rare disorder that stops goblet cells from secreting mucus, although their cilia still beat normally. Which protective step in the trachea is directly lost?",
    options: [
      "Holding the windpipe open when internal pressure drops",
      "Beating fluid rhythmically upward toward the throat",
      "Trapping inhaled dust and bacteria on the airway lining",
      "Dissolving oxygen rapidly across the tracheal epithelium",
    ],
    answerIndex: 2,
    explanation:
      "Goblet cells secrete sticky mucus whose role is to trap inhaled dust particles, bacteria, and other debris before they reach the delicate alveoli. A common misconception is mixing up the roles of goblet cells and ciliated cells: cilia provide the upward sweeping motion, whereas goblet cells provide the sticky trapping layer.",
    difficulty: "core",
    hints: [
      "Separate the job of goblet cells from the job of ciliated epithelial cells.",
      "Without a sticky surface layer, what can inhaled dust and microbes fail to stick to?",
    ],
    strategy: "Isolate one cell type's role",
    guideRef: "The Human Breathing System",
  },
  {
    id: "bio-gas-respiration-bm1-18",
    question:
      "In a bell-jar model of the thorax, pushing the rubber sheet upward makes the balloons inside deflate. Which real biological event does pushing the sheet upward represent?",
    options: [
      "The diaphragm contracting downward to increase chest pressure",
      "The diaphragm relaxing upward into a dome to decrease chest volume",
      "The external intercostals contracting to lift the ribcage upward",
      "The alveoli actively squeezing stale air out into the bronchioles",
    ],
    answerIndex: 1,
    explanation:
      "In the bell-jar model, the rubber sheet represents the diaphragm. Pushing it upward mimics the diaphragm relaxing into its dome shape during expiration, decreasing thoracic volume so pressure rises above atmospheric and air leaves the lungs (balloons). A common trap is thinking the sheet moving upward represents muscle contraction.",
    difficulty: "challenge",
    hints: [
      "Identify which structure in the human body the rubber sheet represents.",
      "When the balloons deflate, is the model showing inspiration or expiration?",
      "During that phase, is the diaphragm contracting or relaxing?",
    ],
    strategy: "Map model action to body mechanics",
    guideRef: "Ventilation — Breathing In and Out",
  },
  {
    id: "bio-gas-respiration-bm1-19",
    question:
      "A chest injury punctures the ribcage wall and pleural membranes on one side so atmospheric air leaks into the space around that lung. Why does that lung fail to inflate when the diaphragm contracts?",
    options: [
      "The diaphragm cannot contract if air touches the pleural membranes",
      "The trachea collapses because cartilage rings lose their blood supply",
      "The alveoli lose their moist lining and can no longer dissolve oxygen",
      "Pressure inside that side of the thorax can no longer fall below atmospheric",
    ],
    answerIndex: 3,
    explanation:
      "Because the lungs have no muscle, they inflate passively only when expanding the sealed thoracic cavity lowers internal pressure below atmospheric pressure. A puncture allows outside air directly into the chest space, equalising pressure so air is not drawn into that lung. Students often wrongly blame tracheal collapse or diaphragm paralysis.",
    difficulty: "challenge",
    hints: [
      "Remember that ventilation depends on the thoracic cavity being an airtight chamber.",
      "What pressure difference normally forces air down the trachea into the lungs?",
      "If outside air can rush straight through a hole in the chest wall, can internal pressure drop below atmospheric?",
    ],
    strategy: "Apply pressure-gradient principles to a novel scenario",
    guideRef: "Ventilation — Breathing In and Out",
  },
  {
    id: "bio-gas-respiration-bm1-20",
    question:
      "Atmospheric pressure is 101.3 kPa. A pressure sensor inside a person's lungs reads 100.8 kPa at Time 1 and 101.9 kPa at Time 2. Which breathing events are occurring at Time 1 and Time 2?",
    options: [
      "Time 1: inspiration (air entering); Time 2: expiration (air leaving)",
      "Time 1: expiration (air leaving); Time 2: inspiration (air entering)",
      "Time 1: no air flow; Time 2: inspiration (air entering)",
      "Time 1: expiration (air leaving); Time 2: no air flow",
    ],
    answerIndex: 0,
    explanation:
      "Gas always flows from higher pressure to lower pressure. At Time 1, lung pressure (100.8 kPa) is below atmospheric pressure (101.3 kPa), so air flows into the lungs (inspiration). At Time 2, lung pressure (101.9 kPa) is above atmospheric pressure, pushing air out (expiration). A frequent trap is reversing the gradient and assuming higher lung pressure draws air in.",
    difficulty: "challenge",
    hints: [
      "Compare each lung pressure reading directly with atmospheric pressure (101.3 kPa).",
      "Air always moves from the higher-pressure region toward the lower-pressure region.",
      "Lower pressure inside than outside draws air in; higher pressure inside than outside pushes air out.",
    ],
    strategy: "Compare internal pressure against atmospheric pressure",
    guideRef: "Ventilation — Breathing In and Out",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-gas-respiration-bm2-11",
    question:
      "Approximately how many alveoli are present in a pair of healthy human lungs?",
    options: [
      "About 300 to 500 thousand",
      "About 300 to 500 million",
      "About 3 to 5 thousand",
      "About 3 to 5 million",
    ],
    answerIndex: 1,
    explanation:
      "Human lungs contain roughly 300–500 million alveoli, creating an enormous total surface area of about 70 m² for gas exchange. Students commonly underestimate this scale by picking thousands or a few million, which would provide far too little surface area to supply the body with oxygen.",
    difficulty: "warmup",
    hints: [
      "The total alveolar surface area is about the size of a badminton court (~70 m²), even though each alveolus is microscopic.",
      "It takes hundreds of millions of tiny air sacs to build up that much area.",
    ],
    strategy: "Recall order-of-magnitude biological figures",
    guideRef: "Alveoli — Adaptations for Gas Exchange",
  },
  {
    id: "bio-gas-respiration-bm2-12",
    question:
      "Why is the inner surface of every alveolus lined with a thin film of moisture?",
    options: [
      "To trap bacteria and sweep them up to the throat",
      "To cool expired air well below body temperature",
      "To stop carbon dioxide from leaving the capillaries",
      "To dissolve gases before they diffuse across the membrane",
    ],
    answerIndex: 3,
    explanation:
      "Oxygen and carbon dioxide must dissolve in the thin layer of moisture lining the alveolus before diffusing across the cell membranes between alveolar air and blood. A common misconception is confusing the thin alveolar moisture film with the thick tracheal mucus layer produced by goblet cells to trap dust and bacteria.",
    difficulty: "warmup",
    hints: [
      "Think about the physical state gas molecules need to be in to cross a cell membrane efficiently.",
      "Mucus traps pathogens in the upper airways, whereas alveoli have a different reason for staying moist.",
    ],
    strategy: "Match alveolar adaptation to diffusion mechanism",
    guideRef: "Alveoli — Adaptations for Gas Exchange",
  },
  {
    id: "bio-gas-respiration-bm2-13",
    question:
      "Which chemical test confirms that expired air contains carbon dioxide, and what positive result is observed?",
    options: [
      "Limewater turns from clear and colourless to milky and cloudy",
      "Limewater turns from orange-red to deep purple when bubbled",
      "Hydrogencarbonate indicator turns from yellow to clear colourless",
      "Limewater turns from cloudy white to clear and colourless",
    ],
    answerIndex: 0,
    explanation:
      "Bubbling expired air through clear limewater (calcium hydroxide solution) turns it milky/cloudy because carbon dioxide reacts to form insoluble white calcium carbonate. Students sometimes confuse the limewater colour change with hydrogencarbonate indicator, which starts orange-red and turns yellow in high CO₂ or purple in low CO₂.",
    difficulty: "warmup",
    hints: [
      "Recall the classic laboratory reagent for testing carbon dioxide gas.",
      "Does a positive limewater test make the solution clearer or cloudy?",
    ],
    strategy: "Recall standard gas test and observation",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm2-14",
    question:
      "When expired carbon dioxide is bubbled into limewater, a cloudy white precipitate forms. What is the chemical name and formula of this insoluble precipitate?",
    options: [
      "Calcium hydroxide, Ca(OH)₂",
      "Calcium oxide, CaO",
      "Calcium carbonate, CaCO₃",
      "Carbonic acid, H₂CO₃",
    ],
    answerIndex: 2,
    explanation:
      "Carbon dioxide reacts with aqueous calcium hydroxide (limewater) according to Ca(OH)₂ (aq) + CO₂ (g) → CaCO₃ (s) + H₂O (l). The milky appearance is caused by fine solid particles of insoluble calcium carbonate (CaCO₃). A frequent mistake is selecting calcium hydroxide, which is the starting soluble reagent rather than the precipitate.",
    difficulty: "core",
    hints: [
      "Limewater itself is aqueous calcium hydroxide, Ca(OH)₂.",
      "When CO₂ reacts with Ca(OH)₂, the solid white chalky product is a carbonate salt.",
    ],
    strategy: "Identify the insoluble product in the limewater equation",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm2-15",
    question:
      "A student bubbles atmospheric (inspired) air through Flask 1 of limewater and expired air through Flask 2 of limewater for 30 seconds each. Why is Flask 1 included in this investigation?",
    options: [
      "To remove all nitrogen gas before testing the expired air",
      "To act as a control showing atmospheric air has much less CO₂",
      "To warm the inspired air up to body temperature before inhaling",
      "To supply extra oxygen for the student's muscles during breathing",
    ],
    answerIndex: 1,
    explanation:
      "Flask 1 serves as a control: atmospheric air contains only ~0.04% CO₂, so it causes little or no cloudiness compared with expired air (~4% CO₂), confirming that the extra CO₂ comes from respiration inside the body. Students sometimes think Flask 1 filters gases or warms the air rather than providing a fair baseline comparison.",
    difficulty: "core",
    hints: [
      "In experimental design, why do we test the starting substance alongside the changed substance?",
      "Flask 1 tests what happens when ordinary room air is bubbled through limewater.",
    ],
    strategy: "Identify the purpose of a control",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm2-16",
    question:
      "Approximately what is the total diffusion distance across the alveolar wall and adjacent capillary wall combined?",
    options: [
      "About 100 to 200 micrometres",
      "About 10 to 20 millimetres",
      "About 1 to 2 micrometres",
      "About 1 to 2 millimetres",
    ],
    answerIndex: 2,
    explanation:
      "Each alveolus is lined by a single layer of thin epithelial cells and surrounded by capillaries whose walls are also one cell thick, giving a total diffusion distance of only about 1–2 micrometres (1–2 µm). A common slip is choosing millimetres instead of micrometres, which is a thousand times too thick for rapid diffusion.",
    difficulty: "core",
    hints: [
      "Both the alveolar wall and the capillary wall are each just one flattened cell thick.",
      "Typical single-cell thicknesses are measured in micrometres (µm), not millimetres (mm).",
    ],
    strategy: "Check units carefully (µm vs mm)",
    guideRef: "Alveoli — Adaptations for Gas Exchange",
  },
  {
    id: "bio-gas-respiration-bm2-17",
    question:
      "Inspired air is about 21% oxygen and expired air is still about 16% oxygen. Why does expired air still contain so much oxygen?",
    options: [
      "Only a fraction of inspired oxygen diffuses into the blood per breath",
      "The alveoli produce extra oxygen whenever carbon dioxide leaves blood",
      "Red blood cells release oxygen back into the lungs during expiration",
      "Oxygen cannot diffuse across the alveolar wall until nitrogen leaves",
    ],
    answerIndex: 0,
    explanation:
      "During each breath, air spends a short time in the alveoli and only part of the oxygen (~5 percentage points) diffuses down its concentration gradient into the pulmonary capillaries, leaving ~16% O₂ in expired air. A widespread misconception is thinking the lungs absorb all 21% of inspired oxygen, leaving 0% O₂ in exhaled air.",
    difficulty: "core",
    hints: [
      "Compare 21% inspired with 16% expired: roughly a quarter of the inhaled O₂ is absorbed.",
      "Does diffusion stop when blood haemoglobin becomes saturated or air leaves the alveoli?",
    ],
    strategy: "Challenge the 'all oxygen is used up' misconception",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm2-18",
    question:
      "Alongside a rich capillary blood supply, how does continuous ventilation (breathing) maintain a high rate of gas exchange in the alveoli?",
    options: [
      "It stretches the alveolar wall so its thickness increases slightly",
      "It dissolves nitrogen gas into the moist lining of each alveolus",
      "It stops deoxygenated blood from flowing too quickly past alveoli",
      "It refreshes alveolar air, keeping O₂ high and CO₂ low inside alveoli",
    ],
    answerIndex: 3,
    explanation:
      "Good ventilation constantly brings fresh O₂-rich air into the alveoli and removes CO₂-rich air, maintaining steep concentration gradients across the alveolar membrane for both gases. Students sometimes assume blood flow alone creates the concentration gradient, overlooking that stagnant alveolar air would quickly equilibrate with the blood.",
    difficulty: "core",
    hints: [
      "Think about what would happen to alveolar O₂ and CO₂ concentrations if you held your breath.",
      "Fick's Law requires a large concentration difference on both sides of the membrane.",
    ],
    strategy: "Connect ventilation to Fick's Law concentration gradient",
    guideRef: "Alveoli — Adaptations for Gas Exchange",
  },
  {
    id: "bio-gas-respiration-bm2-19",
    question:
      "A resting student inhales 500 cm³ of air containing 21% oxygen and exhales 500 cm³ of air containing 16% oxygen. What volume of oxygen diffused into the student's blood during this single breath?",
    options: ["5 cm³", "105 cm³", "25 cm³", "80 cm³"],
    answerIndex: 2,
    explanation:
      "Volume of O₂ inhaled = 21% of 500 cm³ = 105 cm³. Volume of O₂ exhaled = 16% of 500 cm³ = 80 cm³. Oxygen absorbed = 105 − 80 = 25 cm³ (equivalently, 5% of 500 cm³ = 25 cm³). Common traps are answering 5 cm³ (forgetting to apply 5% to 500 cm³) or giving 80 cm³ (the O₂ exhaled rather than absorbed).",
    difficulty: "challenge",
    hints: [
      "First find the percentage difference in oxygen: 21% − 16% = 5%.",
      "Now calculate 5% of the 500 cm³ breath volume.",
      "Check by computing 21% of 500 minus 16% of 500.",
    ],
    strategy: "Percentage difference × total breath volume",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm2-20",
    question:
      "In a lung infection, fluid doubles the alveolar diffusion distance from 1.5 µm to 3.0 µm, while poor ventilation halves the oxygen concentration difference. Assuming surface area stays constant, how does Fick's Law predict the rate of oxygen diffusion changes?",
    options: [
      "It stays unchanged because halving and doubling cancel out",
      "It falls to one quarter of its original rate",
      "It falls to half of its original rate",
      "It rises to four times its original rate",
    ],
    answerIndex: 1,
    explanation:
      "By Fick's Law, rate ∝ (surface area × concentration difference) / diffusion distance. Halving the numerator (×0.5) AND doubling the denominator (÷2) both reduce the rate, multiplying it by 0.5 ÷ 2 = 0.25 (one quarter of the original rate). The classic trap is thinking halving one term and doubling another cancel out to leave the rate unchanged.",
    difficulty: "challenge",
    hints: [
      "Write Fick's Law as a fraction: (surface area × concentration difference) ÷ diffusion distance.",
      "If the top of a fraction is halved, what happens to the value?",
      "If the bottom of the same fraction is also doubled, do those two changes cancel or combine?",
    ],
    strategy: "Track numerator and denominator changes separately",
    guideRef: "Alveoli — Adaptations for Gas Exchange",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-gas-respiration-bm3-11",
    question:
      "On which specialised organelle structures do the main energy-releasing reactions of aerobic respiration take place?",
    options: [
      "On the outer cell membrane surface",
      "Inside the nuclear envelope pores",
      "Within the central sap vacuole",
      "On the cristae of the mitochondria",
    ],
    answerIndex: 3,
    explanation:
      "Aerobic respiration takes place mainly in the mitochondria — specifically on the cristae (folds of the inner mitochondrial membrane), releasing a large amount of energy as ATP. A frequent student mistake is placing aerobic respiration in the cytoplasm only, which is instead the site of anaerobic respiration.",
    difficulty: "warmup",
    hints: [
      "Identify the organelle specialised for aerobic respiration and ATP production.",
      "Recall the name given to the folded inner membranes inside that organelle.",
    ],
    strategy: "Match aerobic respiration to its exact organelle structure",
    guideRef: "Aerobic Respiration",
  },
  {
    id: "bio-gas-respiration-bm3-12",
    question:
      "In which part of a human muscle cell or yeast cell does anaerobic respiration occur?",
    options: [
      "Mitochondria",
      "Cytoplasm",
      "Chloroplast",
      "Cell wall",
    ],
    answerIndex: 1,
    explanation:
      "Anaerobic respiration in both human muscle cells and yeast takes place in the cytoplasm, without needing oxygen or mitochondria. Students often mistakenly pick mitochondria because they associate all respiration with that organelle, forgetting that mitochondria are required specifically for aerobic respiration.",
    difficulty: "warmup",
    hints: [
      "Compare the location row in the aerobic vs anaerobic comparison table.",
      "Anaerobic respiration does not take place inside the mitochondria.",
    ],
    strategy: "Contrast aerobic and anaerobic locations",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm3-13",
    question:
      "Approximately how much energy is released when 1 mole of glucose is completely oxidised by aerobic respiration?",
    options: [
      "About 28.7 kJ",
      "About 287 kJ",
      "About 2870 kJ",
      "About 28700 kJ",
    ],
    answerIndex: 2,
    explanation:
      "Complete oxidation of 1 mole of glucose by aerobic respiration releases approximately 2870 kJ of energy, far more than anaerobic respiration. Students frequently misplace the decimal point by a factor of ten, picking 287 kJ or 28700 kJ instead of ~2870 kJ mol⁻¹.",
    difficulty: "warmup",
    hints: [
      "Recall the standard energy yield per mole of glucose for aerobic respiration in kilojoules.",
      "It is close to three thousand kilojoules per mole.",
    ],
    strategy: "Recall key quantitative benchmark",
    guideRef: "Aerobic Respiration",
  },
  {
    id: "bio-gas-respiration-bm3-14",
    question:
      "During bread making, yeast ferments sugars in dough into carbon dioxide and ethanol. Why does baked bread not taste strongly of alcohol?",
    options: [
      "The ethanol evaporates away during baking in the hot oven",
      "The yeast absorbs all the ethanol back into glucose before baking",
      "The ethanol turns into carbon dioxide bubbles when kneaded",
      "Bread yeast produces only carbon dioxide and never makes ethanol",
    ],
    answerIndex: 0,
    explanation:
      "In baking, yeast carries out anaerobic fermentation (glucose → ethanol + CO₂). The CO₂ bubbles make the dough rise, and the ethanol evaporates during baking at oven temperatures. A common misconception is believing baking yeast uses a different equation that omits ethanol altogether.",
    difficulty: "core",
    hints: [
      "Write down both products of yeast fermentation.",
      "Ethanol has a low boiling point — what happens to a volatile liquid inside a hot oven?",
    ],
    strategy: "Connect fermentation products to baking conditions",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm3-15",
    question:
      "Which renewable fuel is produced commercially by using yeast to ferment sugars extracted from plant material?",
    options: [
      "Natural methane gas",
      "Liquid hydrogen fuel",
      "Crude diesel oil",
      "Bioethanol",
    ],
    answerIndex: 3,
    explanation:
      "Yeast fermentation of plant sugars produces ethanol (C₂H₅OH), which is harvested commercially as bioethanol for use as a renewable biofuel. Students sometimes pick methane, which is made by anaerobic bacteria in biogas digesters rather than by yeast fermentation of sugars.",
    difficulty: "core",
    hints: [
      "Look at the organic liquid product in the yeast fermentation equation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.",
      "Which fuel name directly combines 'bio-' with that alcohol product?",
    ],
    strategy: "Link yeast fermentation product to industry",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm3-16",
    question:
      "A mammal moved from a warm room into a cold environment increases its rate of aerobic respiration even while sitting still. Which use of energy from respiration explains this?",
    options: [
      "Increasing the rate of cell division in the lungs",
      "Maintaining a constant body temperature in the cold",
      "Pumping carbon dioxide actively out through the alveoli",
      "Synthesising extra glucose from oxygen inside mitochondria",
    ],
    answerIndex: 1,
    explanation:
      "Warm-blooded animals use energy released by aerobic respiration to maintain a constant body temperature (thermoregulation), so in cold surroundings they respire faster to replace heat lost to the environment. A common trap is thinking carbon dioxide needs active transport in the alveoli, whereas alveolar gas exchange occurs passively by diffusion.",
    difficulty: "core",
    hints: [
      "The mammal is sitting still, so extra energy is not going into running or walking.",
      "What must a warm-blooded animal keep steady when the surrounding air gets cold?",
    ],
    strategy: "Match environmental demand to cellular energy use",
    guideRef: "Aerobic Respiration",
  },
  {
    id: "bio-gas-respiration-bm3-17",
    question:
      "Which statement accurately contrasts anaerobic respiration in yeast with anaerobic respiration in human muscle cells?",
    options: [
      "Human muscle cells release carbon dioxide, whereas yeast releases oxygen",
      "Yeast takes place in mitochondria, whereas human muscle uses cytoplasm",
      "Yeast releases carbon dioxide, whereas human muscle cells do not",
      "Human muscle cells require small amounts of oxygen, whereas yeast does not",
    ],
    answerIndex: 2,
    explanation:
      "Yeast anaerobic respiration produces ethanol AND carbon dioxide (C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂), whereas human anaerobic respiration produces ONLY lactic acid (glucose → lactic acid) with no CO₂ released. A very common exam error is adding '+ carbon dioxide' to the human anaerobic respiration equation.",
    difficulty: "core",
    hints: [
      "Write down the word equations for both human anaerobic respiration and yeast fermentation.",
      "Check which side produces a gas and which side produces only a single organic acid.",
    ],
    strategy: "Compare word equations side by side",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm3-18",
    question:
      "After vigorous sprinting stops, lactic acid leaves the muscles in the blood. Which organ converts much of this lactic acid back into glucose during recovery?",
    options: [
      "The liver",
      "The alveoli",
      "The trachea",
      "The pancreas",
    ],
    answerIndex: 0,
    explanation:
      "During recovery from intense exercise, blood carries lactic acid from working muscles to the liver, where oxygen from the oxygen debt is used to convert lactic acid back into glucose (or oxidise it directly). Students often wrongly choose the alveoli because they know oxygen enters there, forgetting that metabolic conversion happens in the liver.",
    difficulty: "core",
    hints: [
      "The alveoli only exchange gases; they do not rebuild glucose molecules.",
      "Think of the large metabolic organ in the abdomen that processes blood chemicals and stores glycogen.",
    ],
    strategy: "Recall the organ responsible for lactic acid recovery",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm3-19",
    question:
      "Using C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O and an energy yield of 2870 kJ per mole of glucose, how much oxygen is consumed and how much energy is released when 0.5 moles of glucose is respired aerobically?",
    options: [
      "6 moles of O₂ consumed and 1435 kJ released",
      "3 moles of O₂ consumed and 1435 kJ released",
      "3 moles of O₂ consumed and 2870 kJ released",
      "12 moles of O₂ consumed and 5740 kJ released",
    ],
    answerIndex: 1,
    explanation:
      "From the balanced equation, 1 mole of glucose requires 6 moles of O₂ and releases 2870 kJ. For 0.5 moles of glucose, both quantities are halved: 0.5 × 6 = 3 moles of O₂ and 0.5 × 2870 = 1435 kJ. Common mistakes are halving only one of the two quantities or multiplying by 2 instead of 0.5.",
    difficulty: "challenge",
    hints: [
      "Check the mole ratio of glucose to O₂ in the balanced equation: 1 : 6.",
      "Multiply both 6 moles of O₂ and 2870 kJ by 0.5.",
    ],
    strategy: "Scale balanced-equation stoichiometry proportionally",
    guideRef: "Aerobic Respiration",
  },
  {
    id: "bio-gas-respiration-bm3-20",
    question:
      "A winemaker ferments grape juice with yeast inside a sealed vat fitted with a one-way airlock that lets gas escape without letting outside air in. Why is keeping air out essential for wine production?",
    options: [
      "Outside nitrogen would react with ethanol to form lactic acid",
      "Yeast cells die immediately whenever atmospheric oxygen is present",
      "Carbon dioxide cannot escape unless atmospheric oxygen is excluded",
      "Without oxygen, yeast respires anaerobically and produces ethanol",
    ],
    answerIndex: 3,
    explanation:
      "Yeast can respire aerobically if oxygen is present, converting glucose into CO₂ and water with NO ethanol formed. Excluding air forces anaerobic fermentation (glucose → ethanol + CO₂) so ethanol is made, while the one-way airlock lets CO₂ escape safely. A common misconception is believing oxygen kills yeast.",
    difficulty: "challenge",
    hints: [
      "What products does yeast make if plenty of oxygen is available?",
      "Which pathway produces ethanol — aerobic or anaerobic respiration?",
      "Preventing air entry stops oxygen from reaching the yeast.",
    ],
    strategy: "Connect industrial vessel design to metabolic pathway",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-gas-respiration-bm4-11",
    question:
      "Which specialised cells border each stoma on a leaf and control whether the pore opens or closes?",
    options: [
      "Guard cells",
      "Goblet cells",
      "Mesophyll cells",
      "Ciliated cells",
    ],
    answerIndex: 0,
    explanation:
      "Each stoma is surrounded by a pair of guard cells that change shape to open or close the pore, regulating gas exchange between the leaf and the atmosphere. Students occasionally confuse guard cells with goblet cells (mucus-secreting airway cells in animals) or mesophyll cells (internal photosynthetic cells).",
    difficulty: "warmup",
    hints: [
      "Think of the name given to the pair of cells that 'guard' the leaf pore.",
      "Eliminate cell types that belong to the human breathing system.",
    ],
    strategy: "Match leaf structure to function",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm4-12",
    question:
      "Inside a leaf, which tissue contains interconnecting air spaces and moist cell walls that provide a large surface area for gas diffusion?",
    options: [
      "Waxy cuticle",
      "Upper epidermis",
      "Spongy mesophyll",
      "Guard cell wall",
    ],
    answerIndex: 2,
    explanation:
      "The spongy mesophyll has loosely packed cells separated by air spaces and coated in moisture, giving a large surface area and short diffusion distance for gases entering via the stomata. A common trap is selecting the waxy cuticle, which is waterproof and almost impermeable to gases.",
    difficulty: "warmup",
    hints: [
      "Which internal leaf layer has a name describing its airy, porous texture?",
      "This layer gives leaves gas-exchange adaptations similar to alveoli.",
    ],
    strategy: "Connect tissue name to airy internal structure",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm4-13",
    question:
      "Why does very little gas exchange take place directly across the upper surface of most broad leaves?",
    options: [
      "The upper cells do not carry out cellular respiration",
      "Sunlight pushes carbon dioxide molecules away from the top",
      "Chloroplasts block all oxygen molecules from leaving upwards",
      "The waxy cuticle is almost impermeable to diffusing gases",
    ],
    answerIndex: 3,
    explanation:
      "The upper leaf surface is covered by a waxy cuticle that is nearly impermeable to gases (and water vapour), so most gas exchange occurs instead through stomata mainly on the lower epidermis. Students sometimes wrongly think upper leaf cells do not respire, forgetting that every living plant cell respires continuously.",
    difficulty: "warmup",
    hints: [
      "Recall the waterproof outer coating on the top of a leaf.",
      "Can gases easily pass through a waxy layer, or do they need pores?",
    ],
    strategy: "Identify the physical barrier on the upper surface",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm4-14",
    question:
      "A student writes: 'Plants photosynthesise during the day and switch to respiring at night.' Why is this statement scientifically inaccurate?",
    options: [
      "Plants carry out photosynthesis continuously both day and night",
      "Plants respire continuously day and night; only photosynthesis stops in the dark",
      "Plants exchange gases only at sunrise and sunset, not at midday",
      "Plants neither respire nor photosynthesise when their stomata close",
    ],
    answerIndex: 1,
    explanation:
      "Every living plant cell needs ATP constantly, so respiration runs 24 hours a day; only photosynthesis depends on light and stops at night. What flips between day and night is the NET direction of gas exchange. Saying 'plants respire at night and photosynthesise in the day' is one of the most common exam-losing traps in GCSE biology.",
    difficulty: "core",
    hints: [
      "Do living plant cells stop needing ATP energy when the sun comes up?",
      "Which of the two processes requires light energy to take place?",
    ],
    strategy: "Separate continuous respiration from light-dependent photosynthesis",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm4-15",
    question:
      "When investigating leaf gas exchange with pondweed in sealed tubes of hydrogencarbonate indicator, why does a student include an extra sealed tube containing indicator with NO pondweed?",
    options: [
      "To supply extra dissolved carbon dioxide to the bright-light tube",
      "To absorb excess heat from the lamp before it hits the plants",
      "To act as a control showing the plant causes any colour change",
      "To measure the exact volume of oxygen produced by photosynthesis",
    ],
    answerIndex: 2,
    explanation:
      "A sealed tube containing indicator without a plant serves as a control: if it remains orange-red, it confirms that the colour shifts in the other tubes are caused by gas exchange of the pondweed rather than by light, heat, or the indicator changing on its own. Students sometimes wrongly think a blank tube measures gas volume.",
    difficulty: "core",
    hints: [
      "Ask yourself: if the indicator changed colour even without a plant inside, what would that mean?",
      "An identical setup missing only the living organism tests whether the organism is responsible for the change.",
    ],
    strategy: "Identify the function of an experimental control",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm4-16",
    question:
      "A sealed tube of pondweed and orange-red hydrogencarbonate indicator is held in dim light right at the compensation point for 3 hours. What colour will the indicator be, and why?",
    options: [
      "Orange-red, because photosynthesis uses CO₂ at the same rate respiration makes it",
      "Purple, because respiration stops completely whenever any dim light is present",
      "Yellow, because dim light cannot support any photosynthesis in aquatic plants",
      "Colourless, because oxygen and carbon dioxide neutralise the indicator dye",
    ],
    answerIndex: 0,
    explanation:
      "At the compensation point, the rate of photosynthesis exactly equals the rate of respiration. All CO₂ released by respiration is immediately consumed by photosynthesis, so dissolved CO₂ stays at the atmospheric level and the indicator remains orange-red. A common mistake is thinking dim light always turns the indicator yellow or purple.",
    difficulty: "core",
    hints: [
      "Recall the definition of the compensation point in terms of photosynthesis and respiration rates.",
      "If there is no net uptake or release of CO₂, how does the indicator colour change?",
    ],
    strategy: "Link compensation point → zero net CO₂ change → indicator colour",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm4-17",
    question:
      "During vigorous exercise, why must heart rate increase at the same time as breathing rate and depth?",
    options: [
      "To lower blood pressure so red blood cells move more slowly",
      "To stop chemoreceptors in the brain from detecting dissolved CO₂",
      "To push air directly down the trachea into the alveoli faster",
      "To deliver O₂ and glucose to muscles faster and carry CO₂ away faster",
    ],
    answerIndex: 3,
    explanation:
      "Faster, deeper breathing increases O₂ uptake and CO₂ removal at the lungs, while a faster heart rate pumps that oxygenated blood and glucose to respiring muscles more rapidly and transports excess CO₂ back to the lungs. A frequent error is attributing lung ventilation directly to the heart rather than linking heart rate to blood transport.",
    difficulty: "core",
    hints: [
      "Ventilation refreshes air in the lungs, but what transports gases between the lungs and leg muscles?",
      "Think about both substances muscles need for aerobic respiration and the waste gas they produce.",
    ],
    strategy: "Link ventilation and circulation as coupled systems",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm4-18",
    question:
      "Which term defines the volume of air breathed in or out during a single normal breath?",
    options: [
      "Oxygen debt",
      "Tidal volume",
      "Breathing rate",
      "Minute ventilation",
    ],
    answerIndex: 1,
    explanation:
      "Tidal volume is the volume of air inhaled or exhaled in one breath (depth of breathing). During exercise, both breathing rate (breaths per minute) and tidal volume increase. Students often confuse tidal volume with minute ventilation, which is total air breathed per minute (breathing rate × tidal volume).",
    difficulty: "core",
    hints: [
      "Look for the term that measures the depth of a single breath, not the number of breaths per minute.",
      "Its name recalls the steady in-and-out rise and fall of ocean tides.",
    ],
    strategy: "Distinguish rate, single-breath volume, and total per-minute volume",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm4-19",
    question:
      "While cycling uphill, an athlete breathes at 32 breaths per minute with a tidal volume of 1500 cm³ per breath. What is the athlete's minute ventilation in dm³ per minute?",
    options: [
      "48 dm³ per minute",
      "480 dm³ per minute",
      "24 dm³ per minute",
      "4.8 dm³ per minute",
    ],
    answerIndex: 0,
    explanation:
      "Minute ventilation = breathing rate × tidal volume = 32 × 1500 = 48 000 cm³ per minute. Since 1 dm³ = 1000 cm³, divide by 1000 to get 48 dm³ per minute. A very common exam trap is dividing by 100 (giving 480 dm³/min) or dividing by 10 000 (giving 4.8 dm³/min).",
    difficulty: "challenge",
    hints: [
      "First multiply breathing rate by tidal volume to get cm³ per minute.",
      "Convert cm³ to dm³ by dividing by 1000 (1 dm³ = 1000 cm³).",
      "Check: 32 × 1.5 dm³ = 48 dm³.",
    ],
    strategy: "Convert 1500 cm³ to 1.5 dm³ first, then multiply",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm4-20",
    question:
      "A leaf respires at a steady rate consuming 5 units of O₂ per minute. In bright sunlight, sensors measure a NET release of 18 units of O₂ per minute from the leaf. What is the total rate of oxygen production by photosynthesis?",
    options: [
      "13 units of O₂ per minute",
      "18 units of O₂ per minute",
      "23 units of O₂ per minute",
      "28 units of O₂ per minute",
    ],
    answerIndex: 2,
    explanation:
      "Net O₂ release = total O₂ made by photosynthesis − O₂ consumed by respiration. Therefore 18 = photosynthesis − 5, giving photosynthesis = 18 + 5 = 23 units of O₂ per minute. The classic student trap is subtracting 5 from 18 to get 13, forgetting that respiration uses up some of the O₂ before the remaining 18 units can escape the leaf.",
    difficulty: "challenge",
    hints: [
      "Remember that the leaf uses 5 units of O₂ per minute for its own respiration even in bright light.",
      "Set up the balance equation: Net O₂ released = Total O₂ made by photosynthesis − O₂ used by respiration.",
      "Solve: Total O₂ made = 18 + 5.",
    ],
    strategy: "Gross photosynthesis = net release + respiration",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
];

const paper5Questions: MCQ[] = [
  {
    id: "bio-gas-respiration-bm5-01",
    question:
      "Which chemical in tobacco smoke is the addictive stimulant that increases heart rate and blood pressure?",
    options: [
      "Carbon monoxide",
      "Nicotine",
      "Tar",
      "Carbon dioxide",
    ],
    answerIndex: 1,
    explanation:
      "Nicotine is the addictive stimulant drug in tobacco smoke; it raises heart rate and blood pressure and narrows blood vessels. Students frequently confuse nicotine with tar (which causes lung cancer and destroys cilia) or carbon monoxide (which reduces blood oxygen transport).",
    difficulty: "warmup",
    hints: [
      "Think of the substance that makes giving up smoking so difficult.",
      "This chemical acts on the nervous and circulatory systems rather than coating the airways.",
    ],
    strategy: "Match tobacco chemical to its specific action",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-02",
    question:
      "Which toxic gas in tobacco smoke binds very tightly (far more strongly than oxygen) to haemoglobin inside red blood cells?",
    options: [
      "Sulfur dioxide",
      "Nitrogen gas",
      "Carbon dioxide",
      "Carbon monoxide",
    ],
    answerIndex: 3,
    explanation:
      "Carbon monoxide (CO) is a toxic gas in cigarette smoke that binds very tightly (far more strongly than oxygen) to haemoglobin to form carboxyhaemoglobin, lowering the blood's oxygen-carrying capacity. A common exam mistake is writing carbon dioxide (CO₂) instead of carbon monoxide (CO).",
    difficulty: "warmup",
    hints: [
      "Pay close attention to the difference between monoxide (CO) and dioxide (CO₂).",
      "Which poisonous gas from incomplete combustion blocks oxygen-binding sites on haemoglobin for hours?",
    ],
    strategy: "Distinguish CO from CO₂ precisely",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-03",
    question:
      "Which component of tobacco smoke contains carcinogens that can trigger lung cancer?",
    options: [
      "Tar",
      "Nicotine",
      "Carbon monoxide",
      "Water vapour",
    ],
    answerIndex: 0,
    explanation:
      "Tar is a sticky brown mixture in tobacco smoke that coats the airways, paralyses cilia, and contains cancer-causing chemicals (carcinogens) that lead to lung cancer. A widespread misconception is blaming nicotine for causing cancer; nicotine causes addiction and cardiovascular strain, whereas tar contains the carcinogens.",
    difficulty: "warmup",
    hints: [
      "Which sticky brown residue coats the bronchi and alveoli of heavy smokers?",
      "Do not confuse the addictive drug with the cancer-causing chemical mixture.",
    ],
    strategy: "Separate addiction (nicotine) from cancer risk (tar)",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-04",
    question:
      "What is the name of the stable compound formed when carbon monoxide binds very tightly to haemoglobin?",
    options: [
      "Oxyhaemoglobin",
      "Deoxyhaemoglobin",
      "Carboxyhaemoglobin",
      "Hydrogencarbonate",
    ],
    answerIndex: 2,
    explanation:
      "When carbon monoxide binds very tightly to haemoglobin, it forms carboxyhaemoglobin, preventing that haemoglobin from carrying oxygen. Students sometimes confuse carboxyhaemoglobin with oxyhaemoglobin (the reversible compound formed with oxygen) or hydrogencarbonate (an indicator/ion linked with CO₂).",
    difficulty: "warmup",
    hints: [
      "Combine a prefix referring to carbon monoxide with the red blood cell pigment.",
      "Oxyhaemoglobin carries oxygen reversibly; the harmful CO complex has a different prefix.",
    ],
    strategy: "Recall exact biochemical terminology",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-05",
    question:
      "Which two long-term lung conditions are grouped together under the medical term COPD (chronic obstructive pulmonary disease)?",
    options: [
      "Chronic bronchitis and emphysema",
      "Lung cancer and atherosclerosis",
      "Coronary heart disease and stroke",
      "Asthma and carbon monoxide poisoning",
    ],
    answerIndex: 0,
    explanation:
      "COPD (chronic obstructive pulmonary disease) consists of chronic bronchitis (inflamed, mucus-filled bronchi) and emphysema (destroyed alveolar walls with reduced surface area). Students sometimes wrongly include lung cancer or coronary heart disease, which are separate smoking-related diseases outside COPD.",
    difficulty: "warmup",
    hints: [
      "COPD stands for chronic obstructive pulmonary disease — both conditions directly obstruct or damage lung airways and air sacs.",
      "One affects the bronchi; the other breaks down the alveoli.",
    ],
    strategy: "Recall the two components of COPD",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-06",
    question:
      "Which description accurately defines bronchitis in a long-term smoker?",
    options: [
      "Narrowing of coronary arteries caused by fatty deposits",
      "Permanent fusion of tiny alveoli into fewer large air spaces",
      "Uncontrolled division of tumour cells inside the lung tissue",
      "Inflammation of the bronchi linked to trapped mucus and infection",
    ],
    answerIndex: 3,
    explanation:
      "Bronchitis is inflammation of the bronchi, often triggered in smokers when tar destroys cilia so mucus and trapped bacteria accumulate and multiply in the airways. A common error is confusing bronchitis with emphysema (destruction of alveolar walls) or atherosclerosis (fatty deposits narrowing arteries).",
    difficulty: "core",
    hints: [
      "Look at the root word 'bronch-' and the suffix '-itis' (inflammation).",
      "Which airway tubes become inflamed when uncleared mucus allows bacteria to multiply?",
    ],
    strategy: "Decode medical root words",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-07",
    question:
      "How does nicotine act on blood vessels to raise blood pressure and increase the risk of blood clots?",
    options: [
      "It widens blood vessels so blood flows far more slowly",
      "It narrows blood vessels by vasoconstriction",
      "It dissolves red blood cell membranes inside arteries",
      "It replaces haemoglobin molecules with sticky brown tar",
    ],
    answerIndex: 1,
    explanation:
      "Nicotine is a stimulant that causes vasoconstriction (narrowing of blood vessels) alongside a higher heart rate, raising blood pressure and increasing the risk of blood clots and coronary heart disease. Students sometimes wrongly think stimulants widen arteries to increase blood flow.",
    difficulty: "core",
    hints: [
      "Think about what happens to fluid pressure when a pipe becomes narrower.",
      "Recall the physiological term for narrowing of blood vessels.",
    ],
    strategy: "Link vessel diameter to blood pressure",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-08",
    question:
      "Why does smoking during pregnancy increase the risk of a baby being born with a low birth weight?",
    options: [
      "Tar crosses the umbilical cord and coats the fetal alveoli",
      "Smoke particulates block the mother's diaphragm from relaxing",
      "Carbon monoxide lowers blood O₂, depriving the fetus of oxygen for growth",
      "Nicotine removes all glucose from the mother's digestive system",
    ],
    answerIndex: 2,
    explanation:
      "Carbon monoxide binds very tightly to maternal haemoglobin, so less oxygen is transported to the fetus; with less oxygen for aerobic respiration, fetal cells release less ATP for protein synthesis and cell division, leading to low birth weight. A frequent mistake is claiming tar physically travels through the blood to coat fetal lungs.",
    difficulty: "core",
    hints: [
      "Identify which smoke chemical reduces the oxygen-carrying capacity of blood.",
      "Why does a rapidly growing fetus need a steady supply of oxygen?",
    ],
    strategy: "Trace CO → reduced O₂ delivery → less respiration → slower growth",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-09",
    question:
      "How do inhaled smoke particulates directly affect the lining of the airways?",
    options: [
      "They bind irreversibly to haemoglobin inside pulmonary capillaries",
      "They thicken the C-shaped cartilage rings around the trachea",
      "They stimulate cilia to beat faster and clear pathogens rapidly",
      "They irritate the airway lining, increasing mucus secretion and inflammation",
    ],
    answerIndex: 3,
    explanation:
      "Tiny solid smoke particulates physically irritate the airway epithelium, triggering goblet cells to secrete excess mucus and causing airway inflammation. Students sometimes think particulates speed up cilia to clear the smoke, when in fact tobacco smoke paralyses and destroys cilia while simultaneously increasing mucus output.",
    difficulty: "core",
    hints: [
      "Focus on the physical effect of gritty smoke particles landing on delicate airway cells.",
      "Irritation causes the body to produce more mucus and triggers an inflammatory response.",
    ],
    strategy: "Match smoke component to airway response",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-10",
    question:
      "Why do long-term smokers commonly develop a persistent 'smoker's cough'?",
    options: [
      "Tar paralyses cilia, so smokers cough to try to clear accumulated mucus",
      "Nicotine relaxes the diaphragm permanently, forcing repeated coughing",
      "Carbon monoxide dries out the trachea so no mucus can be secreted",
      "Emphysema enlarges the cartilage rings until they narrow the throat",
    ],
    answerIndex: 0,
    explanation:
      "Tar paralyses and destroys cilia on the ciliated epithelial cells, shutting down the mucociliary escalator. Excess mucus builds up in the airways, and smokers cough forcefully to try to dislodge and clear it. A common misconception is thinking smoking dries up mucus production, whereas smoking actually increases mucus while stopping its removal.",
    difficulty: "core",
    hints: [
      "What normally sweeps mucus smoothly up to the throat without coughing?",
      "If that sweeping mechanism is destroyed by tar, how does the body try to shift collected mucus?",
    ],
    strategy: "Cause and effect of damaged mucociliary escalator",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-11",
    question:
      "Which cardiovascular condition — made more likely by smoking — involves fatty deposits building up inside and narrowing the arteries?",
    options: [
      "Chronic bronchitis",
      "Pulmonary emphysema",
      "Atherosclerosis",
      "Carboxyhaemoglobinaemia",
    ],
    answerIndex: 2,
    explanation:
      "Atherosclerosis is the narrowing of arteries by fatty deposits, increasing the risk of coronary heart disease and strokes; nicotine and carbon monoxide both raise this risk. Students sometimes confuse atherosclerosis with bronchitis or emphysema, which are respiratory diseases of the lungs rather than arterial narrowing.",
    difficulty: "core",
    hints: [
      "Look for the term describing arterial narrowing by fatty plaques.",
      "Eliminate terms that describe lung airway or alveolar damage.",
    ],
    strategy: "Separate arterial disease from lung disease",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-12",
    question:
      "Which smoking-related disease involves the long-term breakdown of delicate alveolar walls, leaving sufferers breathless even at rest?",
    options: [
      "Bronchitis",
      "Emphysema",
      "Atherosclerosis",
      "Lung cancer",
    ],
    answerIndex: 1,
    explanation:
      "Emphysema is the destruction of alveolar walls due to chronic coughing and inflammation, merging many tiny alveoli into fewer large air sacs and severely reducing surface area for oxygen diffusion so patients feel breathless even at rest. A frequent trap is choosing bronchitis, which affects the bronchi rather than destroying alveolar walls.",
    difficulty: "core",
    hints: [
      "Focus on which structure is destroyed: the alveolar walls.",
      "Reduced alveolar surface area directly lowers oxygen uptake by Fick's Law.",
    ],
    strategy: "Match disease name to damaged lung structure",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-13",
    question:
      "Because carbon monoxide reduces the amount of oxygen carried by each litre of blood, how must a smoker's heart compensate to supply tissues with oxygen?",
    options: [
      "The heart must work harder and beat faster to pump blood more rapidly",
      "The heart slows down so red blood cells have longer to collect oxygen",
      "The heart stops pumping blood to leg muscles to save oxygen for lungs",
      "The heart converts carbon monoxide into oxygen inside the ventricles",
    ],
    answerIndex: 0,
    explanation:
      "When carboxyhaemoglobin reduces the oxygen carried per unit volume of blood, the heart must beat faster and work harder to circulate blood more quickly and meet tissue oxygen demand, adding extra cardiovascular strain. Students sometimes wrongly guess the heart slows down to 'wait' for more oxygen in the lungs.",
    difficulty: "core",
    hints: [
      "If each delivery truck carries fewer boxes, do you need more trips per hour or fewer trips?",
      "Think about how cardiac output adjusts when blood oxygen content drops.",
    ],
    strategy: "Apply supply-and-demand reasoning to circulation",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-14",
    question:
      "Which pairing correctly matches a tobacco smoke component with its harmful effect?",
    options: [
      "Nicotine — binds irreversibly to haemoglobin to form carboxyhaemoglobin",
      "Carbon monoxide — contains sticky carcinogens that cause lung cancer",
      "Particulates — act as an addictive stimulant that narrows arteries",
      "Tar — paralyses cilia, promotes infections, and contains carcinogens",
    ],
    answerIndex: 3,
    explanation:
      "Tar coats the airways, paralyses and destroys cilia (causing mucus build-up and infections), and contains carcinogens causing lung cancer. The other choices scramble the chemical roles: carbon monoxide forms carboxyhaemoglobin, nicotine is the addictive vasoconstrictor, and particulates irritate airways to increase mucus.",
    difficulty: "core",
    hints: [
      "Check each pair carefully against the four key smoke components: tar, nicotine, CO, and particulates.",
      "Only one statement pairs both the chemical and its true physiological effect correctly.",
    ],
    strategy: "Eliminate swapped chemical-effect pairs",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-15",
    question:
      "Healthy arterial blood carries 200 cm³ of oxygen per dm³ of blood. In a heavy smoker, 12% of the haemoglobin is bound to carbon monoxide. How much oxygen can 1 dm³ of this smoker's blood carry?",
    options: [
      "24 cm³ of oxygen",
      "188 cm³ of oxygen",
      "176 cm³ of oxygen",
      "160 cm³ of oxygen",
    ],
    answerIndex: 2,
    explanation:
      "If 12% of haemoglobin is blocked by carbon monoxide, the lost oxygen capacity is 12% of 200 = 24 cm³, leaving 200 − 24 = 176 cm³ per dm³ (or 88% × 200 = 176 cm³). Classic calculation traps are giving 24 cm³ (the amount lost rather than carried) or subtracting 12 directly from 200 to get 188 cm³.",
    difficulty: "challenge",
    hints: [
      "First calculate 12% of 200 cm³ to find how much oxygen capacity is blocked.",
      "Subtract that blocked capacity from the healthy 200 cm³ total.",
      "Check: 88% of 200 = 0.88 × 200.",
    ],
    strategy: "Compute percentage reduction on the actual base (200, not 100)",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-16",
    question:
      "A heavy smoker with emphysema climbs a steep staircase and quickly feels a painful burning sensation in their leg muscles. Which chain of events BEST explains this symptom?",
    options: [
      "Nicotine turns directly into lactic acid inside contracting muscle fibres",
      "Reduced O₂ uptake and blood transport force muscles into anaerobic respiration",
      "Blocked bronchi prevent glucose from diffusing into skeletal muscle cells",
      "Excess carbon dioxide from smoke neutralises ATP inside mitochondria",
    ],
    answerIndex: 1,
    explanation:
      "Emphysema lowers alveolar surface area for O₂ diffusion and carbon monoxide reduces haemoglobin's O₂ capacity. Because leg muscles receive too little oxygen for aerobic respiration while climbing, they switch early to anaerobic respiration, accumulating lactic acid that causes burning and fatigue. A common error is thinking airways supply glucose to muscles.",
    difficulty: "challenge",
    hints: [
      "What substance causes the burning sensation in hard-working skeletal muscles?",
      "Which type of respiration produces that substance when oxygen delivery falls short?",
      "Connect smoking damage in the lungs and blood to oxygen supply during exercise.",
    ],
    strategy: "Chain lung damage → low O₂ supply → anaerobic lactic acid",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-17",
    question:
      "A healthy person has an alveolar surface area of 70 m². In a patient with advanced emphysema, alveolar wall destruction reduces the surface area to 28 m² while diffusion distance and gradient stay unchanged. By what percentage has the rate of oxygen diffusion fallen?",
    options: [
      "40%",
      "42%",
      "28%",
      "60%",
    ],
    answerIndex: 3,
    explanation:
      "By Fick's Law, rate is directly proportional to surface area when distance and concentration difference are constant. Surface area fell by 70 − 28 = 42 m², which as a percentage of the original 70 m² is (42 ÷ 70) × 100 = 60%. A major trap is answering 40% (the remaining percentage, 28/70) or 42% (treating the raw m² drop as a percentage).",
    difficulty: "challenge",
    hints: [
      "Calculate the decrease in surface area: 70 − 28 = 42 m².",
      "Express that decrease as a percentage of the original 70 m²: (decrease ÷ original) × 100.",
      "Be careful not to give the percentage remaining (40%) instead of the percentage fall.",
    ],
    strategy: "Percentage decrease = (change ÷ original) × 100",
    guideRef: "Alveoli — Adaptations for Gas Exchange",
  },
  {
    id: "bio-gas-respiration-bm5-18",
    question:
      "Why does carbon monoxide from heavy smoke exposure continue to impair oxygen transport even after a person walks outside into clean fresh air for a few minutes?",
    options: [
      "Carbon monoxide binds far more tightly than O₂ to haemoglobin and is released only slowly",
      "Fresh outdoor air contains too much nitrogen to displace carbon monoxide",
      "The bronchioles remain permanently closed after breathing cigarette smoke",
      "Carbon monoxide turns into sticky tar inside the red blood cell cytoplasm",
    ],
    answerIndex: 0,
    explanation:
      "Unlike oxygen, which binds loosely to haemoglobin, carbon monoxide binds about 200 times more tightly to form carboxyhaemoglobin and is released only slowly, over several hours. Stepping briefly into fresh air cannot immediately free those blocked haemoglobin sites, so oxygen transport remains impaired. A common error is assuming carbon monoxide unbinds just as rapidly as carbon dioxide or oxygen.",
    difficulty: "challenge",
    hints: [
      "Recall how tightly carbon monoxide attaches to haemoglobin compared with oxygen.",
      "Compare oxygen's loose, easily reversed binding with carbon monoxide's very tight, slowly reversed binding.",
    ],
    strategy: "Apply 'very tight, slowly reversed binding' to recovery time",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-19",
    question:
      "A non-smoker and a long-term smoker jog at the same pace for 5 minutes. The smoker develops a larger oxygen debt and takes much longer for breathing to return to normal. Which explanation BEST accounts for BOTH observations?",
    options: [
      "The smoker's diaphragm produces extra lactic acid whenever tar coats the ribs",
      "Lower alveolar surface area and less functional haemoglobin limit O₂ supply during and after jogging",
      "Nicotine destroys brain chemoreceptors so breathing rate stays high permanently",
      "The smoker's muscles switch completely to yeast fermentation during moderate exercise",
    ],
    answerIndex: 1,
    explanation:
      "Smoking reduces oxygen uptake (alveolar damage) and oxygen transport (carboxyhaemoglobin), forcing more anaerobic respiration during jogging (larger lactic acid build-up / oxygen debt) and slowing the rate at which oxygen can be delivered afterwards to break down lactic acid. A trap is thinking tar coats the ribs or nicotine destroys chemoreceptors.",
    difficulty: "challenge",
    hints: [
      "Think about oxygen delivery at two stages: during the jog and during recovery afterwards.",
      "Less oxygen during exercise creates a larger debt; less oxygen after exercise repays that debt more slowly.",
    ],
    strategy: "Connect reduced O₂ supply to both debt size and repayment speed",
    guideRef: "The Effects of Smoking",
  },
  {
    id: "bio-gas-respiration-bm5-20",
    question:
      "Long-term smokers face markedly higher risks of coronary heart disease and strokes. Which combination of tobacco smoke components is primarily responsible for these circulatory diseases?",
    options: [
      "Tar and water vapour blocking red blood cells in the veins",
      "Particulates and carbon dioxide dissolving in blood plasma",
      "Nicotine and carbon monoxide raising blood pressure, narrowing vessels, and lowering O₂",
      "Mucus and cilia entering the bloodstream through damaged alveoli",
    ],
    answerIndex: 2,
    explanation:
      "Nicotine raises heart rate and blood pressure while causing vasoconstriction, and carbon monoxide reduces blood oxygen supply while promoting atherosclerosis (fatty deposits narrowing arteries); together they sharply increase coronary heart disease and stroke risk. Students sometimes wrongly attribute arterial narrowing directly to inhaled mucus or tar particles.",
    difficulty: "challenge",
    hints: [
      "Identify which two smoke chemicals enter the bloodstream and act directly on the heart, blood vessels, and haemoglobin.",
      "Recall how vasoconstriction, high blood pressure, and atherosclerosis combine to block arteries.",
    ],
    strategy: "Synthesise cardiovascular effects of smoking",
    guideRef: "The Effects of Smoking",
  },
];

const paper6Questions: MCQ[] = [
  {
    id: "bio-gas-respiration-bm6-01",
    question:
      "A student exhales gently onto a chilled dry glass slide and sees a film of tiny liquid droplets appear on the glass. Which difference between inspired and expired air does this test demonstrate?",
    options: [
      "Expired air contains a higher percentage of nitrogen gas",
      "Expired air has a lower concentration of carbon dioxide",
      "Expired air is saturated with water vapour from the moist lung lining",
      "Expired air contains droplets of liquid calcium carbonate",
    ],
    answerIndex: 2,
    explanation:
      "Warm expired air picks up moisture from the wet lining of the alveoli and airways until it is saturated with water vapour; when it hits a cold glass surface, the water vapour condenses into liquid droplets. A frequent mistake is thinking condensation on glass tests for carbon dioxide rather than water vapour.",
    difficulty: "warmup",
    hints: [
      "What change of state happens when warm moist air touches a cold glass surface?",
      "Water vapour condensing proves the presence of water, not carbon dioxide.",
    ],
    strategy: "Match experimental observation to the gas tested",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm6-02",
    question:
      "Which balanced chemical equation correctly represents the limewater test for carbon dioxide in expired air?",
    options: [
      "Ca(OH)₂ (aq) + CO₂ (g) → CaCO₃ (s) + H₂O (l)",
      "Ca(OH)₂ (aq) + O₂ (g) → CaCO₃ (s) + H₂O (l)",
      "CaCO₃ (s) + CO₂ (g) → Ca(OH)₂ (aq) + H₂O (l)",
      "CaOH (aq) + CO₂ (g) → CaCO₂ (s) + H₂O (l)",
    ],
    answerIndex: 0,
    explanation:
      "Aqueous calcium hydroxide (limewater) reacts with carbon dioxide gas to produce insoluble white calcium carbonate and liquid water: Ca(OH)₂ (aq) + CO₂ (g) → CaCO₃ (s) + H₂O (l). Common errors include writing CaOH instead of Ca(OH)₂, reversing reactants and products, or using O₂ instead of CO₂.",
    difficulty: "core",
    hints: [
      "Recall the formula for calcium hydroxide (calcium forms a 2+ ion, hydroxide is OH⁻).",
      "Carbon dioxide is a reactant on the left; insoluble calcium carbonate (CaCO₃) is a product on the right.",
    ],
    strategy: "Verify chemical formulas and atom balance",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm6-03",
    question:
      "A student sets up a conical flask containing yeast and glucose solution to measure anaerobic respiration, and floats a thin layer of oil on top of the liquid. What is the purpose of the oil layer?",
    options: [
      "To act as an extra food source that speeds up fermentation",
      "To dissolve carbon dioxide so it does not escape the flask",
      "To insulate the mixture and keep the yeast at body temperature",
      "To prevent oxygen from entering the solution so yeast respires anaerobically",
    ],
    answerIndex: 3,
    explanation:
      "The oil layer creates an airtight liquid barrier stopping atmospheric oxygen from dissolving into the glucose solution, ensuring the yeast carries out anaerobic fermentation rather than aerobic respiration. Students sometimes wrongly assume the oil traps CO₂ inside or acts as a nutrient for the yeast.",
    difficulty: "core",
    hints: [
      "What condition defines anaerobic respiration?",
      "If air touched the surface of the glucose solution, which gas could dissolve into it?",
    ],
    strategy: "Identify experimental control of oxygen availability",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm6-04",
    question:
      "Before adding yeast and an oil layer in a fermentation investigation, the glucose solution is normally boiled and then cooled. What happens initially if a student forgets to boil the glucose solution?",
    options: [
      "No glucose will dissolve in unboiled water, stopping respiration",
      "Dissolved oxygen remains in the solution, allowing aerobic respiration at first",
      "Unboiled water converts ethanol immediately into lactic acid",
      "The oil layer sinks to the bottom instead of floating on the surface",
    ],
    answerIndex: 1,
    explanation:
      "Boiling drives out dissolved oxygen from the glucose solution (and cooling afterwards prevents killing the yeast). If boiling is skipped, dissolved oxygen remains available at the start, so the yeast initially carries out aerobic respiration instead of pure anaerobic fermentation. A common mistake is thinking boiling is solely to dissolve glucose.",
    difficulty: "core",
    hints: [
      "Even with an oil layer on top, where else could oxygen already be hiding before the experiment starts?",
      "Heating water drives out dissolved gases.",
    ],
    strategy: "Evaluate practical method steps for validity",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm6-05",
    question:
      "In a yeast fermentation experiment under oil, a student sets up an identical control flask containing boiled (dead) yeast and glucose solution. No carbon dioxide bubbles are collected. What does this control confirm?",
    options: [
      "Boiling glucose increases the rate of anaerobic fermentation",
      "Oil prevents carbon dioxide from escaping any flask",
      "Living respiring yeast cells are responsible for producing the CO₂",
      "Dead yeast absorbs carbon dioxide faster than glucose releases it",
    ],
    answerIndex: 2,
    explanation:
      "Because no gas is collected when the yeast has been killed by boiling, the control confirms that living yeast carrying out respiration — not a spontaneous chemical change in the glucose solution or warming of trapped air — produces the carbon dioxide. A common trap is misinterpreting zero bubbles as evidence that the oil blocks CO₂ escape.",
    difficulty: "core",
    hints: [
      "Everything in the control flask is identical except that the yeast cells are dead.",
      "What does comparing living yeast against dead yeast prove about the source of the gas?",
    ],
    strategy: "Interpret a biological control flask",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm6-06",
    question:
      "Four sealed tubes containing orange-red hydrogencarbonate indicator are placed in bright light for 2 hours: Tube 1 has pondweed; Tube 2 has pondweed wrapped in black foil; Tube 3 has an aquatic snail only; Tube 4 has indicator only. Which tubes turn yellow?",
    options: [
      "Tube 1 and Tube 4 only",
      "Tube 1 and Tube 3 only",
      "Tube 2 and Tube 4 only",
      "Tube 2 and Tube 3 only",
    ],
    answerIndex: 3,
    explanation:
      "Hydrogencarbonate indicator turns yellow when dissolved CO₂ increases. Tube 2 (pondweed in the dark) and Tube 3 (aquatic snail) both carry out respiration only, producing net CO₂ release and turning yellow. Tube 1 (pondweed in bright light) removes CO₂ and turns purple; Tube 4 (control) stays orange-red. A frequent slip is forgetting that plants in darkness behave like animals for gas exchange.",
    difficulty: "core",
    hints: [
      "Yellow means a net INCREASE in carbon dioxide.",
      "Determine which tubes carry out respiration without photosynthesis exceeding it.",
      "Remember that foil blocks all light in Tube 2, and a snail never photosynthesises.",
    ],
    strategy: "Classify each tube by net CO₂ uptake, release, or zero change",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm6-07",
    question:
      "Why does an increase in dissolved carbon dioxide cause hydrogencarbonate indicator to shift from orange-red to yellow?",
    options: [
      "Dissolved carbon dioxide forms a weak acid, lowering the pH",
      "Dissolved carbon dioxide forms a strong alkali, raising the pH",
      "Dissolved carbon dioxide removes oxygen, bleaching the indicator",
      "Dissolved carbon dioxide precipitates calcium carbonate crystals",
    ],
    answerIndex: 0,
    explanation:
      "Carbon dioxide dissolves in water to form a weak acid, making the solution more acidic (lower pH), which shifts hydrogencarbonate indicator toward yellow. Conversely, removing CO₂ raises the pH (more alkaline) and turns it purple. Students often invert the pH link and assume CO₂ makes water alkaline.",
    difficulty: "core",
    hints: [
      "Think about whether dissolved CO₂ makes water slightly acidic or slightly alkaline (compare carbonated water).",
      "Recall the pH direction associated with yellow vs purple in hydrogencarbonate indicator.",
    ],
    strategy: "Link CO₂ level → acidity/pH → indicator colour",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm6-08",
    question:
      "Which biological process specifically relies on ATP energy released by respiration to move particles against a concentration gradient?",
    options: [
      "Diffusion of oxygen from alveolar air into capillary blood",
      "Active transport of ions across a cell membrane",
      "Movement of air down the trachea during quiet inspiration",
      "Diffusion of carbon dioxide through open leaf stomata",
    ],
    answerIndex: 1,
    explanation:
      "Active transport requires ATP from respiration to move molecules or ions against their concentration gradient across cell membranes. Diffusion of O₂ in alveoli and CO₂ through stomata are passive processes down concentration gradients, and air enters the trachea down a pressure gradient — none of those three uses ATP directly across a membrane.",
    difficulty: "core",
    hints: [
      "Look for the phrase 'against a concentration gradient'.",
      "Diffusion is always passive (high to low); which transport mechanism requires respiration energy?",
    ],
    strategy: "Distinguish active transport from passive diffusion",
    guideRef: "Aerobic Respiration",
  },
  {
    id: "bio-gas-respiration-bm6-09",
    question:
      "A breathing trace for a resting adult shows 15 complete breaths in 60 seconds, with each breath moving 0.50 dm³ of air in and out. What is the duration of one complete breath and the person's resting tidal volume?",
    options: [
      "0.25 seconds per breath and 0.50 dm³ tidal volume",
      "4.0 seconds per breath and 7.5 dm³ tidal volume",
      "15 seconds per breath and 0.50 dm³ tidal volume",
      "4.0 seconds per breath and 0.50 dm³ tidal volume",
    ],
    answerIndex: 3,
    explanation:
      "Duration of one breath = 60 s ÷ 15 breaths = 4.0 seconds per breath, and the volume of one breath (tidal volume) is 0.50 dm³. Common traps are inverting the division (15 ÷ 60 = 0.25 s) or multiplying 15 × 0.50 = 7.5 dm³, which gives minute ventilation rather than tidal volume.",
    difficulty: "core",
    hints: [
      "Divide total time (60 s) by number of breaths (15) to find seconds per breath.",
      "Tidal volume is the volume of a single breath, not a full minute's air.",
    ],
    strategy: "Separate single-breath period from minute ventilation",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm6-10",
    question:
      "Which structural features are present in the walls of the trachea to protect and support the airway, yet ABSENT from the walls of the alveoli so rapid gas exchange can take place?",
    options: [
      "Thin single-cell epithelium and a film of surface moisture",
      "Dense networks of blood capillaries and thin cell membranes",
      "Cartilage rings, goblet cells, and ciliated epithelial cells",
      "Pleural membranes, ribcage bones, and intercostal muscles",
    ],
    answerIndex: 2,
    explanation:
      "The trachea has C-shaped cartilage rings to stay open, plus goblet cells and ciliated cells forming the mucociliary escalator. Alveoli lack cartilage, goblet cells, and cilia so their walls remain one thin epithelial cell thick (~1–2 µm total diffusion distance). Students sometimes wrongly list capillaries or a moist film as absent from alveoli.",
    difficulty: "core",
    hints: [
      "Compare what keeps the windpipe open and clean with what keeps the alveolar diffusion distance tiny.",
      "Cartilage and thick mucus-secreting cells would increase the diffusion distance if placed in alveoli.",
    ],
    strategy: "Contrast conducting airway structure with gas-exchange surface",
    guideRef: "The Human Breathing System",
  },
  {
    id: "bio-gas-respiration-bm6-11",
    question:
      "Which row correctly states the approximate composition of EXPIRED (exhaled) air from a healthy human?",
    options: [
      "Oxygen 16% | Carbon dioxide 4% | Nitrogen 78% | Water vapour saturated",
      "Oxygen 21% | Carbon dioxide 0.04% | Nitrogen 78% | Water vapour variable",
      "Oxygen 0% | Carbon dioxide 21% | Nitrogen 78% | Water vapour saturated",
      "Oxygen 16% | Carbon dioxide 4% | Nitrogen 70% | Water vapour variable",
    ],
    answerIndex: 0,
    explanation:
      "Expired air contains approximately 16% oxygen (down from 21%), 4% carbon dioxide (up from 0.04%), 78% nitrogen (unchanged because nitrogen is inert), and is saturated with water vapour. Common student errors include selecting the inspired-air row, assuming oxygen drops to 0%, or thinking nitrogen decreases during breathing.",
    difficulty: "core",
    hints: [
      "Check all four values: O₂ falls from 21% to ~16%, CO₂ rises from 0.04% to ~4%.",
      "Nitrogen is neither used nor made by respiration, and moisture from the lungs saturates expired air.",
    ],
    strategy: "Verify every column of the gas-composition table",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm6-12",
    question:
      "According to the fermentation equation C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, how many moles of ethanol and carbon dioxide are produced when yeast ferments 3 moles of glucose anaerobically?",
    options: [
      "3 moles of ethanol and 3 moles of carbon dioxide",
      "6 moles of ethanol and 6 moles of carbon dioxide",
      "6 moles of ethanol and 18 moles of carbon dioxide",
      "2 moles of ethanol and 2 moles of carbon dioxide",
    ],
    answerIndex: 1,
    explanation:
      "Each mole of glucose produces 2 moles of ethanol and 2 moles of CO₂, so 3 moles of glucose yield 3 × 2 = 6 moles of ethanol and 3 × 2 = 6 moles of CO₂. A common trap is multiplying CO₂ by 6 (getting 18 moles), which confuses yeast fermentation with the aerobic respiration coefficient of 6CO₂.",
    difficulty: "core",
    hints: [
      "Read the balancing numbers directly from C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂.",
      "Multiply both product coefficients by 3 moles of glucose.",
    ],
    strategy: "Use stoichiometric ratios from the fermentation equation",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm6-13",
    question:
      "Aerobic respiration releases 2870 kJ per mole of glucose. Suppose anaerobic fermentation in yeast releases 143.5 kJ per mole of glucose (one twentieth as much). How many moles of glucose must yeast ferment anaerobically to release the SAME energy as 2 moles of glucose respired aerobically?",
    options: [
      "0.1 moles of glucose",
      "10 moles of glucose",
      "20 moles of glucose",
      "40 moles of glucose",
    ],
    answerIndex: 3,
    explanation:
      "Two moles of glucose respired aerobically release 2 × 2870 = 5740 kJ. Since anaerobic fermentation yields 143.5 kJ per mole (1/20 of aerobic), matching 5740 kJ requires 5740 ÷ 143.5 = 40 moles of glucose (2 × 20 = 40). Frequent traps are answering 20 moles (forgetting there were 2 aerobic moles) or dividing by 20 instead of multiplying.",
    difficulty: "challenge",
    hints: [
      "First calculate the total energy from 2 moles of aerobic respiration: 2 × 2870 kJ.",
      "Since anaerobic yields 20 times less energy per mole, you need 20 times as many moles of glucose.",
      "Calculate 2 × 20 (or 5740 ÷ 143.5).",
    ],
    strategy: "Match total energy yield by scaling glucose moles",
    guideRef: "Anaerobic Respiration — Humans & Yeast",
  },
  {
    id: "bio-gas-respiration-bm6-14",
    question:
      "Sensors track a green plant's net carbon dioxide exchange outdoors over 24 hours on a sunny summer day. At dawn and again at dusk, net CO₂ exchange passes through zero. What is occurring in the leaves at both times?",
    options: [
      "Light intensity is at the compensation point, so photosynthesis rate equals respiration rate",
      "Both photosynthesis and respiration pause briefly whenever light is dim",
      "Stomata freeze shut at dawn and dusk, trapping all gases inside the cuticle",
      "Respiration reverses direction to absorb carbon dioxide and release oxygen",
    ],
    answerIndex: 0,
    explanation:
      "At dawn and dusk, dim light brings the plant to its compensation point where photosynthesis rate equals respiration rate, so CO₂ produced by respiration exactly balances CO₂ used by photosynthesis and net exchange is zero. A common misconception is assuming zero net exchange means both metabolic processes have stopped.",
    difficulty: "challenge",
    hints: [
      "Zero NET exchange does not mean zero activity — it means two opposite rates are equal.",
      "Name the light level where photosynthesis rate matches respiration rate.",
    ],
    strategy: "Interpret zero-crossing points on a 24-hour gas-exchange curve",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm6-15",
    question:
      "In a bubble-counting pondweed experiment, bright light produces 36 oxygen bubbles per minute. The student moves the lamp further away until the pondweed reaches its compensation point. What happens to net oxygen bubble release at that distance?",
    options: [
      "It remains at 36 bubbles per minute because respiration does not use oxygen",
      "It doubles to 72 bubbles per minute because less heat damages the leaves",
      "It falls to zero because all O₂ made by photosynthesis is used by respiration",
      "It falls to 18 bubbles per minute because respiration uses exactly half of O₂",
    ],
    answerIndex: 2,
    explanation:
      "At the compensation point, the rate of oxygen production by photosynthesis equals the rate of oxygen consumption by respiration, so there is no net release of oxygen bubbles into the water. Students often think bubbles still appear at the compensation point or forget that respiring plant cells consume O₂ generated internally.",
    difficulty: "challenge",
    hints: [
      "At the compensation point, compare O₂ made by photosynthesis with O₂ consumed by the plant's own respiration.",
      "Can excess O₂ escape as bubbles if the plant uses all of it internally?",
    ],
    strategy: "Connect bubble-counting practical to the compensation point",
    guideRef: "Gas Exchange in Plants & the Link to Photosynthesis",
  },
  {
    id: "bio-gas-respiration-bm6-16",
    question:
      "During vigorous running, an athlete's breathing rate rises from 14 to 35 breaths per minute and tidal volume rises from 500 cm³ to 1400 cm³. By what factor does the athlete's minute ventilation increase?",
    options: [
      "2.5 times",
      "7.0 times",
      "5.3 times",
      "2.8 times",
    ],
    answerIndex: 1,
    explanation:
      "Resting minute ventilation = 14 × 500 = 7000 cm³/min. Running minute ventilation = 35 × 1400 = 49 000 cm³/min. Factor increase = 49 000 ÷ 7000 = 7.0 times (equivalently, 2.5 × 2.8 = 7.0). Common traps are quoting only the rate factor (2.5), only the depth factor (2.8), or adding 2.5 + 2.8 = 5.3 instead of multiplying.",
    difficulty: "challenge",
    hints: [
      "Compute minute ventilation = breathing rate × tidal volume at rest and while running.",
      "Rest: 14 × 500 = 7000 cm³/min; Running: 35 × 1400 = 49 000 cm³/min.",
      "Divide the running minute ventilation by the resting minute ventilation.",
    ],
    strategy: "Multiply rate factor × depth factor (never add them)",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm6-17",
    question:
      "A student completes an intense 2-minute sprint and sits still. One minute after stopping, how do the student's blood pH and breathing rate compare with resting values before the sprint?",
    options: [
      "Blood pH is still slightly lower and breathing rate remains elevated",
      "Blood pH is higher (more alkaline) and breathing rate is below resting",
      "Blood pH returns instantly to normal while breathing rate drops immediately",
      "Blood pH is unchanged throughout exercise because CO₂ never dissolves in blood",
    ],
    answerIndex: 0,
    explanation:
      "After intense exercise stops, excess dissolved CO₂ keeps blood pH slightly lower, stimulating brain chemoreceptors so breathing rate and depth stay elevated until excess CO₂ is cleared and the oxygen debt from lactic acid is repaid. A frequent misconception is believing breathing and blood chemistry snap back to baseline the instant running stops.",
    difficulty: "challenge",
    hints: [
      "Recall what dissolved carbon dioxide does to blood pH.",
      "Does the oxygen debt disappear the second an athlete stops moving?",
      "Chemoreceptors keep ventilation elevated until blood conditions return to normal.",
    ],
    strategy: "Link post-exercise blood pH, chemoreceptors, and oxygen debt",
    guideRef: "Inspired vs Expired Air & Experimental Tests",
  },
  {
    id: "bio-gas-respiration-bm6-18",
    question:
      "Comparing human alveoli with the spongy mesophyll of a plant leaf, which combination of gas-exchange adaptations is shared by BOTH surfaces?",
    options: [
      "C-shaped cartilage rings, goblet cells, and rhythmic cilia",
      "Dense networks of haemoglobin capillaries and pleural membranes",
      "Waxy impermeable cuticles, guard cells, and thick lignified walls",
      "Large moist surface area, thin walls, and a short diffusion distance",
    ],
    answerIndex: 3,
    explanation:
      "Both alveoli and spongy mesophyll air spaces maximise Fick's Law diffusion using a large moist surface area, thin walls, and a short diffusion distance. A common mistake is assuming plants share blood capillaries or cilia with human lungs, or thinking alveoli possess a waxy cuticle.",
    difficulty: "challenge",
    hints: [
      "Think about the universal diffusion principles from Fick's Law that apply across kingdoms.",
      "Eliminate structures unique to either animals (capillaries, cilia, cartilage) or plants (waxy cuticle, guard cells).",
    ],
    strategy: "Identify universal Fick's Law adaptations across organisms",
    guideRef: "Alveoli — Adaptations for Gas Exchange",
  },
  {
    id: "bio-gas-respiration-bm6-19",
    question:
      "Which sequence accurately orders the physical changes inside the thoracic cavity during ONE complete quiet breathing cycle (inspiration followed by expiration)?",
    options: [
      "Volume ↑ → pressure ↑ → air enters → volume ↓ → pressure ↓ → air exits",
      "Volume ↑ → pressure ↓ → air enters → volume ↓ → pressure ↑ → air exits",
      "Pressure ↓ → air exits → volume ↑ → pressure ↑ → air enters → volume ↓",
      "Air enters → volume ↑ → pressure ↑ → air exits → volume ↓ → pressure ↓",
    ],
    answerIndex: 1,
    explanation:
      "By Boyle's Law, volume change drives pressure change, which then drives air flow: during inspiration, volume ↑ → pressure ↓ (below atmospheric) → air enters; during expiration, volume ↓ → pressure ↑ (above atmospheric) → air exits. Common student traps are pairing volume ↑ with pressure ↑, or placing air entry BEFORE the volume and pressure changes.",
    difficulty: "challenge",
    hints: [
      "Check Boyle's Law first: when volume goes UP, pressure must go DOWN.",
      "Check cause and effect: muscle movement changes volume first, which changes pressure, which moves air.",
    ],
    strategy: "Verify inverse volume-pressure arrows and causal order",
    guideRef: "Ventilation — Breathing In and Out",
  },
  {
    id: "bio-gas-respiration-bm6-20",
    question:
      "A sealed flask contains living yeast in glucose solution with plenty of oxygen initially, connected to a small tube of clear limewater. Over 20 minutes, oxygen concentration drops sharply and the limewater turns milky. Which process is occurring in the yeast during these 20 minutes?",
    options: [
      "Photosynthesis, releasing oxygen that reacts with limewater",
      "Human-type anaerobic respiration, forming lactic acid and CO₂",
      "Aerobic respiration, using oxygen and releasing CO₂ that forms CaCO₃",
      "Anaerobic fermentation, which requires oxygen to produce ethanol",
    ],
    answerIndex: 2,
    explanation:
      "When oxygen is present, yeast carries out aerobic respiration (glucose + oxygen → carbon dioxide + water), consuming oxygen and releasing carbon dioxide that reacts with limewater to form milky insoluble CaCO₃. A classic misconception is thinking yeast can ONLY respire anaerobically, or forgetting that fermentation occurs without oxygen.",
    difficulty: "challenge",
    hints: [
      "Notice BOTH clues in the data: oxygen is being consumed AND carbon dioxide turns limewater milky.",
      "Does anaerobic fermentation consume oxygen, or does aerobic respiration?",
    ],
    strategy: "Use both O₂ uptake and CO₂ release to identify the pathway",
    guideRef: "Aerobic Respiration",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-gas-respiration-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "The effects of smoking, COPD, cardiovascular risks, and applied respiratory health.",
    questions: paper5Questions,
  },
  {
    id: "bio-gas-respiration-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Experimental investigations, data analysis, calculations, and synoptic IGCSE applications.",
    questions: paper6Questions,
  },
];

export const extraMcq: ExtraMcqBundle = {
  p1Extra,
  p2Extra,
  p3Extra,
  p4Extra,
  extraPapers,
};
