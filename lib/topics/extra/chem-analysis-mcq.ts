import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-analysis-bm1-11",
    question:
      "A supermarket carton is labelled '100% pure orange juice', yet a chemist classifies it as an impure mixture. Why is orange juice NOT a pure substance in chemistry?",
    options: [
      "It contains many different types of particles, such as water, sugars and acids",
      "It is a liquid at room temperature rather than a crystalline solid substance",
      "It has been squeezed from fruit rather than synthesised inside a laboratory",
      "It contains molecules that can dissolve completely when stirred into water",
    ],
    answerIndex: 0,
    explanation:
      "In chemistry, a pure substance is a single element or a single compound, with nothing else mixed in. Orange juice contains water, sugars, citric acid and flavour compounds mixed together, so it is a mixture even if nothing artificial was added. A common trap is confusing the everyday meaning of 'pure' (unadulterated or natural) with the strict chemical definition.",
    guideRef: "Purity and Why It Matters",
    difficulty: "warmup",
    hints: [
      "Recall the strict chemical definition of a pure substance.",
      "Count how many different chemical compounds are dissolved in orange juice.",
    ],
    strategy: "Separate everyday marketing language from the particle-level chemical definition of purity.",
  },
  {
    id: "chem-analysis-bm1-12",
    question:
      "Aqueous silver nitrate is mixed with aqueous sodium chloride, producing insoluble silver chloride in aqueous sodium nitrate. The mixture is poured through filter paper in a funnel. Which row correctly names the residue and the filtrate?",
    options: [
      "Residue: aqueous sodium nitrate; Filtrate: solid silver chloride",
      "Residue: solid sodium chloride; Filtrate: aqueous silver nitrate",
      "Residue: aqueous silver chloride; Filtrate: solid sodium nitrate",
      "Residue: solid silver chloride; Filtrate: aqueous sodium nitrate",
    ],
    answerIndex: 3,
    explanation:
      "In filtration, the insoluble solid trapped on the filter paper is the residue (solid silver chloride), and the liquid or solution passing through into the conical flask is the filtrate (aqueous sodium nitrate). A common student trap is swapping the definitions of residue and filtrate or naming the original reactants instead of the products present after precipitation.",
    guideRef: "Separation and Purification Techniques",
    difficulty: "warmup",
    hints: [
      "Which product of the reaction is insoluble and stays on the filter paper?",
      "Remember: 'residue' remains behind, while 'filtrate' flows through.",
    ],
    strategy: "Identify which product is solid and which stays dissolved before matching to residue and filtrate.",
  },
  {
    id: "chem-analysis-bm1-13",
    question:
      "Pure paracetamol melts sharply at 169 °C. Four laboratory samples are tested for melting range: Sample W melts at 168.5–169.0 °C, Sample X at 164–168 °C, Sample Y at 158–167 °C, and Sample Z at 166–169 °C. Which sample contains the greatest proportion of impurities?",
    options: [
      "Sample W, because its melting range lies closest to 169 °C",
      "Sample X, because its upper melting temperature is below 169 °C",
      "Sample Y, because it has the widest and most depressed melting range",
      "Sample Z, because its melting range reaches 169 °C exactly",
    ],
    answerIndex: 2,
    explanation:
      "Impurities depress and broaden a solid's melting range, and the wider the range, the greater the impurity. Sample Y melts over a 9 °C span starting 11 °C below 169 °C (158–167 °C), far wider and lower than W (0.5 °C), Z (3 °C) or X (4 °C). A common trap is looking only at whether the top value equals 169 °C instead of comparing the overall width and depression of the range.",
    guideRef: "Purity and Why It Matters",
    difficulty: "core",
    hints: [
      "Calculate the width of the melting range for each of the four samples.",
      "How does increasing impurity affect both the width and starting temperature of melting?",
    ],
    strategy: "Compare both the width of the melting range and how far the onset is lowered below the pure value.",
  },
  {
    id: "chem-analysis-bm1-14",
    question:
      "During the purification of potassium nitrate by crystallisation, crystals are filtered from the cooled solution and rinsed with a small volume of COLD distilled water. Why is cold water used instead of hot water?",
    options: [
      "To cool the funnel rapidly so the crystals melt and fuse together",
      "To wash off impure solution while dissolving as little crystal as possible",
      "To convert insoluble potassium nitrate impurities into soluble salts",
      "To evaporate moisture immediately so the crystals do not need drying",
    ],
    answerIndex: 1,
    explanation:
      "Washing removes the film of impure mother liquor clinging to the crystal surfaces, and using cold solvent minimises dissolving the desired crystals because potassium nitrate is much less soluble in cold water than in hot water. A common trap is thinking hot water cleans better, overlooking that hot water would redissolve most of the purified crystals and ruin the yield.",
    guideRef: "Separation and Purification Techniques",
    difficulty: "core",
    hints: [
      "What undesirable liquid is still coating the surface of damp crystals right after filtration?",
      "How does the solubility of a salt like potassium nitrate change with water temperature?",
    ],
    strategy: "Balance removing surface impurities against minimising loss of the soluble product.",
  },
  {
    id: "chem-analysis-bm1-15",
    question:
      "Two miscible liquids, propanone (boiling point 56 °C) and water (boiling point 100 °C), are mixed. Why can simple distillation separate them effectively without a fractionating column?",
    options: [
      "Propanone is an insoluble solid that stays behind as residue in the flask",
      "Water decomposes before 100 °C so only propanone reaches the condenser",
      "A fractionating column only works for mixtures boiling above 100 °C",
      "Their boiling points differ by 44 °C, which is greater than 25 °C",
    ],
    answerIndex: 3,
    explanation:
      "Simple distillation separates two liquids cleanly when their boiling points differ by more than about 25 °C. Here 100 °C − 56 °C = 44 °C, so the more volatile propanone boils over and condenses well before significant water vapourises. A common trap is assuming fractional distillation is always required whenever two liquids are mixed, regardless of their boiling-point gap.",
    guideRef: "Separation and Purification Techniques",
    difficulty: "core",
    hints: [
      "Subtract the two boiling points to find the temperature gap.",
      "Compare that gap with the 25 °C threshold between simple and fractional distillation.",
    ],
    strategy: "Check the boiling-point difference against the 25 °C guideline before choosing the distillation type.",
  },
  {
    id: "chem-analysis-bm1-16",
    question:
      "Pure ethanol boils sharply at 78.4 °C at standard atmospheric pressure. A clear liquid thought to be ethanol is heated at standard pressure and boils steadily over the range 80–83 °C. What is the best conclusion?",
    options: [
      "The liquid is impure because dissolved impurities raise and broaden its boiling point",
      "The liquid is pure ethanol because boiling above 78.4 °C proves higher purity",
      "The liquid is pure water because its boiling temperature is close to 80 °C",
      "The liquid is pure ethanol because only melting points are affected by impurities",
    ],
    answerIndex: 0,
    explanation:
      "A pure liquid boils at a single fixed temperature at a given pressure, whereas dissolved impurities elevate the boiling point and cause boiling over a temperature range. Boiling at 80–83 °C instead of a sharp 78.4 °C shows the sample is impure. A common trap is thinking impurities lower the boiling point just as they lower the melting point, or assuming boiling points stay sharp when impure.",
    guideRef: "Purity and Why It Matters",
    difficulty: "core",
    hints: [
      "Compare both the value (80–83 °C vs 78.4 °C) and the sharpness (range vs fixed point).",
      "Remember: impurities depress melting points, but elevate boiling points.",
    ],
    strategy: "Check sharpness and direction of shift relative to the pure boiling point.",
  },
  {
    id: "chem-analysis-bm1-17",
    question:
      "During fractional distillation of an ethanol–water mixture, how does the fractionating column ensure that vapour reaching the condenser is enriched in ethanol?",
    options: [
      "It cools the entire flask below 78 °C so water freezes into solid ice",
      "It absorbs water molecules chemically while allowing ethanol to pass unchanged",
      "Vapours repeatedly condense and re-evaporate, returning higher-boiling water to the flask",
      "It raises the boiling point of ethanol above 100 °C so water distils over first",
    ],
    answerIndex: 2,
    explanation:
      "The fractionating column provides many theoretical plates where rising vapours repeatedly condense and re-evaporate. Because water has the higher boiling point (100 °C vs 78 °C), it condenses more readily and drips back into the flask, leaving the rising vapour progressively richer in the more volatile ethanol. A common trap is thinking the column acts as a chemical drying agent or filter.",
    guideRef: "Separation and Purification Techniques",
    difficulty: "core",
    hints: [
      "Think about what happens to a mixed vapour as it rises up a cooler column.",
      "Which component condenses back into liquid more easily: higher-boiling water or lower-boiling ethanol?",
    ],
    strategy: "Link the temperature gradient in the column to repeated condensation and re-evaporation cycles.",
  },
  {
    id: "chem-analysis-bm1-18",
    question:
      "A student tries to prepare pure hydrated magnesium sulfate crystals by boiling the aqueous solution completely to dryness instead of cooling a concentrated solution slowly. Why is evaporating to dryness a poor method here?",
    options: [
      "The magnesium sulfate evaporates into the air alongside the water vapour",
      "Dissolved impurities stay trapped in the solid and hydrated crystals can dehydrate on heating",
      "Water cannot boil off completely unless a fractionating column is fitted",
      "Heating converts soluble magnesium sulfate into an insoluble white precipitate",
    ],
    answerIndex: 1,
    explanation:
      "Evaporating completely to dryness forces every dissolved impurity to crystallise out with the product, and strong heating drives off water of crystallisation (or decomposes heat-sensitive salts), leaving an impure powder rather than large pure crystals. Slow cooling leaves soluble impurities behind in the remaining solution. A common trap is assuming 'getting rid of all the water' automatically gives a purer solid.",
    guideRef: "Separation and Purification Techniques",
    difficulty: "challenge",
    hints: [
      "Where do dissolved impurities go if ALL the solvent is boiled away?",
      "What happens to hydrated crystals when heated strongly after the liquid has gone?",
    ],
    strategy: "Compare what stays in the mother liquor during crystallisation with what stays in the dish during dryness evaporation.",
  },
  {
    id: "chem-analysis-bm1-19",
    question:
      "Two colourless liquids, P and Q, both turn dry blue cobalt(II) chloride paper pink. At standard atmospheric pressure, liquid P boils sharply at 100.0 °C while liquid Q boils at 102.5 °C. What do these observations together show?",
    options: [
      "Neither liquid contains water because cobalt(II) chloride tests only for acids",
      "Both liquids are pure water, and the difference is due to different volumes heated",
      "Liquid Q is pure water because a higher boiling point indicates greater purity",
      "Both liquids contain water; P is pure water whereas Q contains dissolved impurities",
    ],
    answerIndex: 3,
    explanation:
      "Blue cobalt(II) chloride paper turning pink confirms the presence of water in both P and Q, but chemical water tests do not prove purity. Boiling sharply at 100.0 °C confirms P is pure water, whereas the elevated boiling point of Q (102.5 °C) shows dissolved impurities are present. A common trap is thinking a positive cobalt(II) chloride test alone proves a sample is pure water.",
    guideRef: "Purity and Why It Matters",
    difficulty: "challenge",
    hints: [
      "Separate what the chemical colour test shows from what the boiling point shows.",
      "Pure water boils at exactly 100.0 °C at standard pressure; what do dissolved solutes do to that value?",
    ],
    strategy: "Combine chemical identification (presence of water) with physical measurement (purity check).",
  },
  {
    id: "chem-analysis-bm1-20",
    question:
      "A student has an aqueous mixture containing suspended insoluble calcium carbonate and dissolved potassium chloride. The student must recover ALL THREE pure components: dry calcium carbonate, pure water, and dry potassium chloride crystals. Which sequence achieves this?",
    options: [
      "Filter to remove calcium carbonate, distil the filtrate to collect pure water, then crystallise potassium chloride",
      "Evaporate the mixture to dryness first, then filter the mixed dry solids and distil the solid residue",
      "Run paper chromatography on the mixture, then filter the distillate to isolate pure potassium chloride",
      "Use fractional distillation first to collect calcium carbonate, then filter the condensed liquid water",
    ],
    answerIndex: 0,
    explanation:
      "Filtration first removes insoluble calcium carbonate as the residue (which can be washed and dried). Simple distillation of the filtrate collects pure water as the distillate while leaving a concentrated potassium chloride solution in the flask, which can then be cooled slowly to crystallise potassium chloride. A common trap is evaporating the filtrate in an open dish, which loses the water vapour instead of recovering pure water.",
    guideRef: "Separation and Purification Techniques",
    difficulty: "challenge",
    hints: [
      "Which separation step removes the insoluble solid first?",
      "If you need to KEEP the pure water from the filtrate, can you simply boil it off into the room?",
    ],
    strategy: "Track every required component at each step so none is lost to the surroundings.",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-analysis-bm2-11",
    question:
      "A student separates green plant pigments by paper chromatography using ethanol as the solvent on cellulose chromatography paper. Which row correctly identifies the stationary phase and the mobile phase?",
    options: [
      "Stationary phase: ethanol; Mobile phase: cellulose paper",
      "Stationary phase: green pigments; Mobile phase: pencil baseline",
      "Stationary phase: cellulose paper; Mobile phase: ethanol",
      "Stationary phase: glass beaker; Mobile phase: green pigments",
    ],
    answerIndex: 2,
    explanation:
      "In paper chromatography, the chromatography paper (cellulose) does not move and is the stationary phase, while the solvent (ethanol) rises through the paper by capillary action and is the mobile phase. A common trap is calling the pigment spots the mobile phase because they move up the sheet, forgetting that the solvent itself is the mobile phase carrying them.",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "warmup",
    hints: [
      "'Stationary' means fixed in place; 'mobile' means moving through the apparatus.",
      "Which component carries the dissolved pigments upward by capillary action?",
    ],
    strategy: "Match stationary phase to the solid support (paper) and mobile phase to the moving solvent.",
  },
  {
    id: "chem-analysis-bm2-12",
    question:
      "After running a paper chromatogram of a black ink in water, a student notices one dark spot still sitting directly on the pencil baseline (Rf = 0.00). What does this observation indicate?",
    options: [
      "That component moved at the exact same speed as the rising water front",
      "That component evaporated into the air before the water reached the baseline",
      "That component is pure water trapped inside the graphite pencil line",
      "That component is insoluble in water or held too strongly by the paper to move",
    ],
    answerIndex: 3,
    explanation:
      "An Rf value of 0.00 means the component moved 0 cm from the baseline, either because it does not dissolve in the mobile phase (water) or because it is completely bound to the stationary phase (paper). A common trap is confusing Rf = 0.00 with Rf = 1.00, which occurs when a substance travels right along with the solvent front.",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "warmup",
    hints: [
      "Use the Rf formula: if Rf = 0, what is the distance moved by the spot?",
      "Why would a dye fail to be carried upward by water?",
    ],
    strategy: "Connect the extreme values Rf = 0 (immobile) and Rf = 1 (moves with solvent front) to solubility and attraction.",
  },
  {
    id: "chem-analysis-bm2-13",
    question:
      "A student calculates the Rf value of a blue dye and writes 'Rf = 1.25 cm' in their lab report. Which statement identifies BOTH mistakes in this answer?",
    options: [
      "Rf has no units because it is a ratio of lengths, and Rf cannot exceed 1",
      "Rf should be measured in millimetres, and Rf must always be greater than 1",
      "Rf has units of cm² because two distances are multiplied, and Rf must be negative",
      "Rf has no units, but a value of 1.25 is valid whenever the dye dissolves rapidly",
    ],
    answerIndex: 0,
    explanation:
      "Because Rf = (distance moved by spot) ÷ (distance moved by solvent front), the length units cancel out, making Rf dimensionless (no units). Furthermore, a spot cannot overtake the solvent front that carries it, so Rf always lies between 0 and 1; getting 1.25 usually means the student inverted the fraction. A common trap is keeping 'cm' after dividing two centimetre measurements.",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "core",
    hints: [
      "What happens to the unit 'cm' when you divide cm by cm?",
      "Can a dissolved spot ever travel farther up the paper than the solvent itself?",
    ],
    strategy: "Check both units and physical bounds (0 ≤ Rf ≤ 1) on every Rf answer.",
  },
  {
    id: "chem-analysis-bm2-14",
    question:
      "On the same chromatogram, Dye X has an Rf value of 0.22 and Dye Y has an Rf value of 0.78. Which explanation accurately accounts for why Dye Y travelled much farther than Dye X?",
    options: [
      "Dye Y is more strongly attracted to the paper and less attracted to the solvent than Dye X",
      "Dye Y is more strongly attracted to the mobile phase and less held by the stationary phase than Dye X",
      "Dye Y has a higher boiling point than Dye X so it rises faster by capillary action",
      "Dye Y was spotted higher above the pencil baseline than Dye X at the start",
    ],
    answerIndex: 1,
    explanation:
      "Separation in chromatography depends on differential attraction between the stationary phase (paper) and mobile phase (solvent). Because Dye Y has a higher Rf (0.78 vs 0.22), it is more soluble in / more strongly attracted to the mobile phase and spends less time held by the stationary phase than Dye X. A common trap is reversing this relationship and claiming a higher Rf means stronger attraction to the paper.",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "core",
    hints: [
      "Which phase carries a spot upward, and which phase holds it back?",
      "A larger Rf means the spot travelled faster with the solvent.",
    ],
    strategy: "Link higher Rf to stronger attraction to the mobile phase (solvent) and weaker attraction to the stationary phase (paper).",
  },
  {
    id: "chem-analysis-bm2-15",
    question:
      "Extension (beyond 4CH1): A mixture of colourless organic compounds is separated on fluorescent chromatography paper and then viewed under an ultraviolet (UV) lamp. How are the separated spots detected?",
    options: [
      "The spots react with UV light to form bright purple ninhydrin complexes",
      "The UV lamp heats the paper until the spots melt into oily rings",
      "The spots turn the surrounding paper black while shining bright red themselves",
      "Spots that absorb UV radiation appear dark against the glowing fluorescent paper",
    ],
    answerIndex: 3,
    explanation:
      "Under a UV lamp, the fluorescent coating on the chromatography paper glows brightly, except where separated compounds absorb the UV light, causing those spots to appear dark so their positions can be marked in pencil. A common trap is confusing UV detection with ninhydrin, which is a chemical spray heated to give purple/brown spots specifically for amino acids.",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "core",
    hints: [
      "Think about what happens to the glowing background where a compound absorbs UV light.",
      "Do not confuse UV viewing with chemical spraying such as ninhydrin.",
    ],
    strategy: "Distinguish physical locating (UV absorption appearing dark on fluorescent paper) from chemical locating (ninhydrin spray).",
  },
  {
    id: "chem-analysis-bm2-16",
    question:
      "A student draws a pencil baseline 1.5 cm above the bottom edge of a chromatography strip. After the run, the solvent front is 11.5 cm from the bottom edge and a dye spot is 6.5 cm from the bottom edge. What is the true Rf value of the dye?",
    options: ["0.43", "0.57", "0.50", "2.00"],
    answerIndex: 2,
    explanation:
      "Both distances must be measured from the pencil baseline, not the bottom edge of the paper. Distance moved by spot = 6.5 − 1.5 = 5.0 cm; distance moved by solvent front = 11.5 − 1.5 = 10.0 cm. Therefore Rf = 5.0 ÷ 10.0 = 0.50. A common trap is dividing the raw bottom-edge heights (6.5 ÷ 11.5 = 0.57) or subtracting 1.5 cm from only the spot distance (5.0 ÷ 11.5 = 0.43).",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "core",
    hints: [
      "Where must all chromatography distances be measured from?",
      "Subtract 1.5 cm from BOTH the spot height and the solvent-front height first.",
      "Now divide the corrected spot distance by the corrected solvent-front distance.",
    ],
    strategy: "Always convert measurements from the paper edge to distances from the pencil baseline before calculating Rf.",
  },
  {
    id: "chem-analysis-bm2-17",
    question:
      "In a chromatogram, a reference dye with a known Rf value of 0.65 travels 5.2 cm from the pencil baseline. How far did the solvent front travel from the baseline?",
    options: ["8.0 cm", "3.4 cm", "5.9 cm", "12.5 cm"],
    answerIndex: 0,
    explanation:
      "From Rf = (spot distance) ÷ (solvent-front distance), rearranging gives solvent-front distance = spot distance ÷ Rf = 5.2 ÷ 0.65 = 8.0 cm. A common trap is multiplying instead of dividing (5.2 × 0.65 = 3.38 cm), which is physically impossible because the solvent front must travel farther than the spot (8.0 cm > 5.2 cm).",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "core",
    hints: [
      "Start with Rf = spot distance ÷ solvent-front distance.",
      "Rearrange to solve for solvent-front distance: divide spot distance by Rf.",
      "Sanity-check: must the solvent front be greater than or less than 5.2 cm?",
    ],
    strategy: "Rearrange the Rf equation carefully and sanity-check that solvent-front distance exceeds spot distance.",
  },
  {
    id: "chem-analysis-bm2-18",
    question:
      "An unknown dye mixture M produces three spots with Rf values 0.20, 0.55 and 0.85. Three pure reference dyes run on the same chromatogram give single spots: P (Rf 0.20), Q (Rf 0.45) and R (Rf 0.85). Which conclusion is best supported by this chromatogram?",
    options: [
      "Mixture M is pure and contains only reference dye R with no other substances",
      "Mixture M contains reference dyes P, Q and R, with no other substances present",
      "Mixture M contains reference dyes Q and R, and definitely does not contain P",
      "Mixture M lacks Q, may contain P and R, and has one unidentified component",
    ],
    answerIndex: 3,
    explanation:
      "Mixture M has no spot at Rf 0.45, which rules out Q. Its spots at 0.20 and 0.85 match P and R (strongly suggesting they may be present, though confirmation in a second solvent is ideal), and the spot at 0.55 matches none of the references, proving at least one other unidentified substance is present. A common trap is ignoring the unmatched 0.55 spot or claiming Q is present.",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "challenge",
    hints: [
      "Compare each reference Rf value against the three Rf values in mixture M.",
      "Which reference dye is definitely absent from M?",
      "Does any reference dye account for the spot at Rf = 0.55?",
    ],
    strategy: "Match every spot in the unknown against the references and account for both absent references and unmatched spots.",
  },
  {
    id: "chem-analysis-bm2-19",
    question:
      "Two coloured solutes have Rf values of 0.35 and 0.75 in a given solvent. On a chromatogram run in this solvent, the vertical distance between the centres of the two spots is 4.8 cm. How far did the solvent front travel from the baseline?",
    options: ["6.4 cm", "12.0 cm", "13.7 cm", "1.9 cm"],
    answerIndex: 1,
    explanation:
      "The difference in Rf values is 0.75 − 0.35 = 0.40, meaning the gap between the spots equals 0.40 × (solvent-front distance). Therefore solvent-front distance = 4.8 ÷ 0.40 = 12.0 cm (giving spots at 4.2 cm and 9.0 cm, which are indeed 4.8 cm apart). A common trap is dividing 4.8 cm by one individual Rf value (giving 6.4 cm or 13.7 cm) or multiplying 4.8 × 0.40 (giving 1.9 cm).",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "challenge",
    hints: [
      "Write each spot's distance in terms of the unknown solvent-front distance D.",
      "Subtract the two expressions: (0.75 − 0.35) × D = 4.8 cm.",
      "Divide 4.8 cm by the difference in Rf values (0.40).",
    ],
    strategy: "Use Δ(spot distance) = ΔRf × (solvent-front distance) when given the separation between two spots.",
  },
  {
    id: "chem-analysis-bm2-20",
    question:
      "A green food colouring produces only ONE spot (Rf = 0.62) when analysed by paper chromatography in water, yet separates into TWO distinct spots (Rf = 0.38 and Rf = 0.74) when analysed in ethanol. What is the best explanation?",
    options: [
      "Ethanol reacted chemically with a single pure dye to split it into two new compounds",
      "Paper chromatography in water is unable to separate any food colourings",
      "The colouring is a mixture of at least two dyes that shared the same Rf value in water",
      "The colouring is a pure substance whose Rf value doubles when measured in ethanol",
    ],
    answerIndex: 2,
    explanation:
      "A single spot in one solvent does not guarantee purity because two different substances can coincidentally have the same Rf value in that solvent. Changing the mobile phase to ethanol changes their relative attractions to the solvent and paper, resolving the two hidden dyes into separate spots. A common trap is assuming one spot in a single solvent proves a sample is definitely pure.",
    guideRef: "Paper Chromatography and Rf Values",
    difficulty: "challenge",
    hints: [
      "Can two different substances ever land at the same Rf value in one particular solvent?",
      "Why does changing the solvent sometimes reveal spots that were hidden together?",
    ],
    strategy: "Remember that a single spot in one solvent is consistent with purity, but testing in a second solvent can expose overlapping components.",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-analysis-bm3-11",
    question:
      "A student performs flame tests on separate pure samples of potassium chloride and copper(II) chloride. Which pair of flame colours should be observed?",
    options: [
      "K⁺: yellow; Cu²⁺: red/crimson",
      "K⁺: orange-red; Cu²⁺: lilac",
      "K⁺: blue-green; Cu²⁺: orange-red",
      "K⁺: lilac; Cu²⁺: blue-green",
    ],
    answerIndex: 3,
    explanation:
      "Potassium ions (K⁺) produce a lilac flame and copper(II) ions (Cu²⁺) produce a blue-green flame. By contrast, Na⁺ gives yellow, Li⁺ gives red/crimson, and Ca²⁺ gives orange-red. A common trap is swapping potassium's lilac flame with calcium's orange-red or sodium's yellow flame.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "warmup",
    hints: [
      "Recall the five standard flame colours: Li⁺, Na⁺, K⁺, Ca²⁺ and Cu²⁺.",
      "Copper compounds typically produce greenish-blue colours both in solution and in a flame.",
    ],
    strategy: "Memorise the five IGCSE flame colours as paired ion–colour anchors.",
  },
  {
    id: "chem-analysis-bm3-12",
    question:
      "When carrying out a flame test on a potassium salt with a cleaned platinum wire, why should the wire be held in a blue Bunsen flame rather than a yellow safety flame?",
    options: [
      "The blue flame is hotter and nearly colourless, so it does not mask the faint lilac colour",
      "The yellow safety flame reacts chemically with platinum to form solid potassium oxide",
      "The blue flame converts all chloride ions into chlorine gas before the metal emits light",
      "The yellow safety flame turns lilac light into green light by absorbing red wavelengths",
    ],
    answerIndex: 0,
    explanation:
      "A blue (non-luminous) Bunsen flame is hot enough to vaporise the sample and has almost no colour of its own, allowing subtle colours such as potassium's lilac flame to be seen clearly. A bright yellow luminous flame would completely hide the sample's flame colour. A common trap is thinking the yellow flame chemically alters the platinum wire.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "warmup",
    hints: [
      "Think about how easily you could spot a pale lilac glow inside a bright yellow flame.",
      "Compare both the brightness and temperature of a blue flame versus a yellow flame.",
    ],
    strategy: "Link practical apparatus choices in flame tests to avoiding visual interference.",
  },
  {
    id: "chem-analysis-bm3-13",
    question:
      "Extension (beyond 4CH1): Two colourless solutions, X and Y, both form a white precipitate that dissolves in excess NaOH(aq). When excess aqueous ammonia is added to fresh portions, X's white precipitate stays insoluble while Y's dissolves to give a colourless solution. Which cations are in X and Y?",
    options: [
      "X contains Ca²⁺; Y contains Al³⁺",
      "X contains Al³⁺; Y contains Zn²⁺",
      "X contains Zn²⁺; Y contains Al³⁺",
      "X contains Ca²⁺; Y contains Zn²⁺",
    ],
    answerIndex: 1,
    explanation:
      "Both Al³⁺ and Zn²⁺ form amphoteric white hydroxide precipitates that dissolve in excess NaOH(aq) (ruling out Ca²⁺, whose precipitate does not dissolve in excess NaOH). Adding excess NH₃(aq) separates them: Zn(OH)₂ dissolves to a colourless solution, whereas Al(OH)₃ remains insoluble. A common trap is reversing Al³⁺ and Zn²⁺ in excess ammonia.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "core",
    hints: [
      "First use the 'dissolves in excess NaOH' clue to narrow the cations down to two.",
      "Between Al³⁺ and Zn²⁺, only one dissolves in excess aqueous ammonia.",
    ],
    strategy: "Use excess NaOH to group Al³⁺ and Zn²⁺ together, then use excess NH₃ to separate them.",
  },
  {
    id: "chem-analysis-bm3-14",
    question:
      "Extension (beyond 4CH1): A student has unlabelled solutions of aluminium nitrate and calcium nitrate. Adding a few drops of NaOH(aq) produces a white precipitate in both tubes. What is observed when EXCESS NaOH(aq) is added to each tube?",
    options: [
      "Both white precipitates dissolve completely to leave colourless solutions",
      "The calcium precipitate dissolves, while the aluminium precipitate stays insoluble",
      "The aluminium precipitate dissolves, while the calcium precipitate stays insoluble",
      "Both white precipitates remain insoluble, and ammonia gas is released on warming",
    ],
    answerIndex: 2,
    explanation:
      "Aluminium hydroxide, Al(OH)₃, is amphoteric and dissolves in excess NaOH(aq) to give a colourless solution, whereas calcium hydroxide, Ca(OH)₂, does not dissolve in excess NaOH(aq). A common trap is assuming all white metal hydroxide precipitates behave the same way in excess alkali, or forgetting that Ca²⁺ cannot redissolve.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "core",
    hints: [
      "Recall which two white-precipitate cations are amphoteric and dissolve in excess NaOH.",
      "Does calcium hydroxide dissolve when excess NaOH is added?",
    ],
    strategy: "Check excess-NaOH solubility to distinguish Ca²⁺ (insoluble) from Al³⁺ and Zn²⁺ (soluble).",
  },
  {
    id: "chem-analysis-bm3-15",
    question:
      "Which balanced ionic equation, including state symbols, correctly represents the reaction when aqueous sodium hydroxide is added to aqueous copper(II) sulfate?",
    options: [
      "Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s)",
      "Cu⁺(aq) + OH⁻(aq) → CuOH(s)",
      "Cu²⁺(aq) + OH⁻(aq) → CuOH(s)",
      "Cu²⁺(aq) + 2NaOH(aq) → Cu(OH)₂(aq) + 2Na⁺(aq)",
    ],
    answerIndex: 0,
    explanation:
      "Copper(II) ions have a 2+ charge, so each Cu²⁺(aq) ion combines with two OH⁻(aq) ions to form insoluble blue solid copper(II) hydroxide, Cu(OH)₂(s). Spectator ions (Na⁺ and SO₄²⁻) are omitted from an ionic equation. A common trap is forgetting the (s) state symbol on the precipitate or failing to balance the 2+ charge with two OH⁻ ions.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "core",
    hints: [
      "What is the charge on a copper(II) ion and on a hydroxide ion?",
      "Make sure spectator ions are omitted and the precipitate has the state symbol (s).",
    ],
    strategy: "Match the number of OH⁻ ions to the cation charge and verify state symbols (aq) + (aq) → (s).",
  },
  {
    id: "chem-analysis-bm3-16",
    question:
      "A dry solid mixture contains equal masses of sodium chloride and potassium chloride. When tested in a blue Bunsen flame, only a bright yellow flame is observed. Why is the lilac colour of potassium NOT visible?",
    options: [
      "Potassium chloride does not vaporise when mixed with sodium chloride",
      "The intense, persistent yellow flame of sodium masks the fainter lilac flame of potassium",
      "Chloride ions react with potassium ions in the flame to cancel out lilac light",
      "Sodium ions convert potassium ions into colourless calcium ions inside the flame",
    ],
    answerIndex: 1,
    explanation:
      "Sodium ions produce an exceptionally bright, persistent yellow flame — even from tiny traces — which easily masks fainter flame colours such as potassium's lilac flame. This is also why flame-test wires must be thoroughly cleaned in HCl between tests. A common trap is thinking potassium ions stop emitting light when sodium is present.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "core",
    hints: [
      "Recall which flame-test ion is notorious for giving a persistent colour even in trace amounts.",
      "Does potassium stop emitting lilac light, or is the colour simply overpowered visually?",
    ],
    strategy: "Connect sodium's persistent yellow emission to masking effects in mixtures and contaminated wires.",
  },
  {
    id: "chem-analysis-bm3-17",
    question:
      "Extension (beyond 4CH1): How does the blue precipitate formed by aqueous copper(II) ions behave when EXCESS NaOH(aq) is added compared with EXCESS NH₃(aq)?",
    options: [
      "It dissolves to a deep blue solution in excess NaOH(aq), but stays insoluble in excess NH₃(aq)",
      "It stays an insoluble blue precipitate in both excess NaOH(aq) and excess NH₃(aq)",
      "It dissolves to a colourless solution in excess NaOH(aq) and turns green in excess NH₃(aq)",
      "It stays insoluble in excess NaOH(aq), but dissolves in excess NH₃(aq) to form a deep blue solution",
    ],
    answerIndex: 3,
    explanation:
      "Copper(II) hydroxide, Cu(OH)₂, does not dissolve in excess NaOH(aq), remaining a blue precipitate. In excess NH₃(aq), however, it dissolves to form a deep blue solution containing the tetraamminecopper(II) complex. A common trap is swapping the two reagents and claiming Cu(OH)₂ dissolves in excess NaOH.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "core",
    hints: [
      "Which reagent forms the deep blue tetraamminecopper(II) complex in excess?",
      "Check whether Cu(OH)₂ is amphoteric in excess NaOH(aq).",
    ],
    strategy: "Contrast NaOH(aq) (precipitate stays insoluble) with excess NH₃(aq) (deep blue solution) for Cu²⁺.",
  },
  {
    id: "chem-analysis-bm3-18",
    question:
      "When aqueous sodium hydroxide is added to aqueous ammonium chloride, no precipitate forms and the mixture is gently warmed while damp red litmus paper is held near the mouth of the tube. Why is gentle warming needed?",
    options: [
      "Ammonia is soluble in water, so warming drives NH₃ gas out of solution to reach the litmus paper",
      "Ammonium ions only react with sodium ions once the water reaches 100 °C and boils",
      "Warming melts the solid ammonium hydroxide precipitate so it can evaporate upward",
      "Warming turns damp red litmus paper into a catalyst that oxidises ammonium ions",
    ],
    answerIndex: 0,
    explanation:
      "Ammonium ions react with hydroxide ions to form ammonia and water, with no solid precipitate. Because ammonia gas dissolves readily in cold water, gentle warming decreases its solubility and drives NH₃(g) out of the tube so it turns the damp red litmus paper blue. A common trap is thinking a precipitate forms first or that boiling is needed before any reaction occurs.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "challenge",
    hints: [
      "How soluble is ammonia gas in cold aqueous solution?",
      "What must reach the damp red litmus paper held at the mouth of the tube?",
    ],
    strategy: "Link the practical step of warming to releasing dissolved NH₃ gas from solution.",
  },
  {
    id: "chem-analysis-bm3-19",
    question:
      "Extension (beyond 4CH1): A few drops of aqueous ammonia are added to aluminium nitrate solution, forming a white metal hydroxide precipitate. Which balanced ionic equation shows how this precipitate forms?",
    options: [
      "Al²⁺(aq) + 2OH⁻(aq) → Al(OH)₂(s)",
      "Al³⁺(aq) + OH⁻(aq) → AlOH(s)",
      "Al³⁺(aq) + 3OH⁻(aq) → Al(OH)₃(s)",
      "2Al³⁺(aq) + 3OH⁻(aq) → Al₂(OH)₃(s)",
    ],
    answerIndex: 2,
    explanation:
      "Aqueous ammonia is a weak base that supplies OH⁻(aq) ions. Because aluminium forms the Al³⁺ ion, three hydroxide ions (OH⁻) are required to balance the 3+ charge and form the insoluble white precipitate Al(OH)₃(s). A common trap is assigning aluminium a 2+ charge like magnesium or calcium, or misbalancing the formula as Al₂(OH)₃.",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "challenge",
    hints: [
      "Aluminium is in Group 3 — what is the charge on an aluminium ion?",
      "Remember that aqueous ammonia acts as a weak base, supplying OH⁻(aq) ions to form the hydroxide precipitate.",
      "How many 1− hydroxide ions are needed to make a neutral compound with Al³⁺?",
    ],
    strategy: "Determine the cation charge first, then balance OH⁻ count and verify total charge equals zero.",
  },
  {
    id: "chem-analysis-bm3-20",
    question:
      "Extension (beyond 4CH1): Excess aqueous ammonia is added separately to four test tubes containing aqueous solutions of Cu²⁺, Fe²⁺, Fe³⁺ and Zn²⁺. How many of the four tubes end up containing a clear solution with NO remaining precipitate?",
    options: [
      "One (only Zn²⁺)",
      "Two (Cu²⁺ and Zn²⁺)",
      "Three (Cu²⁺, Zn²⁺ and Fe²⁺)",
      "Four (all four cations)",
    ],
    answerIndex: 1,
    explanation:
      "In excess aqueous ammonia, Cu(OH)₂ dissolves to give a clear deep blue solution and Zn(OH)₂ dissolves to give a clear colourless solution, leaving two tubes without a precipitate. Both Fe(OH)₂ (green) and Fe(OH)₃ (red-brown) remain insoluble in excess NH₃(aq). A common trap is forgetting that Cu²⁺ also dissolves in excess ammonia (unlike in excess NaOH).",
    guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
    difficulty: "challenge",
    hints: [
      "Check each of the four cations individually in EXCESS NH₃(aq).",
      "Which two cations form soluble complexes in excess aqueous ammonia?",
    ],
    strategy: "Evaluate excess-NH₃ solubility one ion at a time rather than mixing up excess-NaOH and excess-NH₃ rules.",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-analysis-bm4-11",
    question:
      "A glass rod dipped in concentrated hydrochloric acid is held near the mouth of a test tube evolving a sharp-smelling gas, and dense white smoke immediately appears. Which gas is present and what is the white smoke?",
    options: [
      "Chlorine gas; the white smoke is solid sodium chloride (NaCl)",
      "Hydrogen gas; the white smoke is condensed water vapour (H₂O)",
      "Ammonia gas; the white smoke is solid ammonium chloride (NH₄Cl)",
      "Carbon dioxide gas; the white smoke is solid calcium carbonate (CaCO₃)",
    ],
    answerIndex: 2,
    explanation:
      "Ammonia (NH₃) is the only common gas that reacts with HCl fumes from concentrated hydrochloric acid to produce dense white smoke of solid ammonium chloride (NH₄Cl). A common trap is confusing ammonia's sharp smell with chlorine's sharp choking smell, forgetting that chlorine does not react with HCl to form white smoke.",
    guideRef: "Identifying Gases",
    difficulty: "warmup",
    hints: [
      "Which alkaline gas neutralises hydrogen chloride (HCl) gas in the air?",
      "Combine the formulas NH₃ and HCl to find the white solid product.",
    ],
    strategy: "Pair the white-smoke test with conc. HCl uniquely to ammonia forming NH₄Cl.",
  },
  {
    id: "chem-analysis-bm4-12",
    question:
      "An aqueous salt solution is acidified with dilute nitric acid and a few drops of silver nitrate solution are added, immediately producing a yellow precipitate. Which anion is confirmed and what is the formula of the precipitate?",
    options: [
      "Iodide ion (I⁻); silver iodide (AgI)",
      "Bromide ion (Br⁻); silver bromide (AgBr)",
      "Chloride ion (Cl⁻); silver chloride (AgCl)",
      "Sulfate ion (SO₄²⁻); silver sulfate (Ag₂SO₄)",
    ],
    answerIndex: 0,
    explanation:
      "With acidified silver nitrate solution, iodide ions (I⁻) form a yellow precipitate of silver iodide (AgI). Chloride gives white AgCl and bromide gives cream AgBr. A common trap is mixing up cream (Br⁻) and yellow (I⁻) as the halide precipitate colours darken down Group 7.",
    guideRef: "Identifying Anions",
    difficulty: "warmup",
    hints: [
      "Recall the colour progression down Group 7: Cl⁻ → Br⁻ → I⁻.",
      "Match white, cream and yellow in order from chloride to iodide.",
    ],
    strategy: "Remember the darkening colour sequence down Group 7: white (AgCl), cream (AgBr), yellow (AgI).",
  },
  {
    id: "chem-analysis-bm4-13",
    question:
      "Extension (beyond 4CH1): A colourless, choking acidic gas is tested with damp filter paper soaked in acidified potassium manganate(VII) solution. The paper turns from purple to colourless. Which gas is confirmed and how does it act?",
    options: [
      "Chlorine (Cl₂), acting as an oxidising agent that bleaches the paper",
      "Ammonia (NH₃), acting as an alkaline base that neutralises the acid",
      "Carbon dioxide (CO₂), acting as a weak acid that precipitates manganese",
      "Sulfur dioxide (SO₂), acting as a reducing agent that decolourises manganate(VII)",
    ],
    answerIndex: 3,
    explanation:
      "Sulfur dioxide (SO₂) is a colourless, choking acidic gas that reduces purple acidified potassium manganate(VII) to colourless manganese(II) ions, turning the paper from purple to colourless. A common trap is picking chlorine because chlorine also has a choking smell and decolourises litmus, but the acidified potassium manganate(VII) test specifically confirms SO₂.",
    guideRef: "Identifying Gases",
    difficulty: "core",
    hints: [
      "Which gas turns purple acidified potassium manganate(VII) colourless?",
      "Is that gas acting as an oxidising agent or a reducing agent?",
    ],
    strategy: "Link 'purple acidified KMnO₄ → colourless' specifically to sulfur dioxide acting as a reducing agent.",
  },
  {
    id: "chem-analysis-bm4-14",
    question:
      "Which balanced ionic equation, including state symbols, represents the formation of the white precipitate in the test for sulfate ions using acidified barium chloride solution?",
    options: [
      "Ba⁺(aq) + SO₄⁻(aq) → BaSO₄(s)",
      "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)",
      "Ba²⁺(aq) + 2Cl⁻(aq) → BaCl₂(s)",
      "2Ba²⁺(aq) + SO₄²⁻(aq) → Ba₂SO₄(s)",
    ],
    answerIndex: 1,
    explanation:
      "Barium is in Group 2 (Ba²⁺) and sulfate carries a 2− charge (SO₄²⁻), so they react in a 1:1 ratio to form insoluble white barium sulfate: Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). A common trap is writing Ba⁺ and SO₄⁻ with wrong charges or confusing the precipitate with soluble barium chloride.",
    guideRef: "Identifying Anions",
    difficulty: "core",
    hints: [
      "Check the exact ionic charges on barium (Group 2) and sulfate.",
      "Which ionic compound is the insoluble white precipitate?",
    ],
    strategy: "Verify ion charges (Ba²⁺ and SO₄²⁻) and exclude spectator ions when writing precipitation ionic equations.",
  },
  {
    id: "chem-analysis-bm4-15",
    question:
      "Extension (beyond 4CH1): A student adds acidified silver nitrate to an unknown halide solution and cannot tell by eye whether the pale precipitate is white AgCl or cream AgBr. When dilute aqueous ammonia is added, the precipitate dissolves completely. Which halide ion is present?",
    options: [
      "Iodide (I⁻), because silver iodide dissolves rapidly in dilute ammonia",
      "Bromide (Br⁻), because silver bromide dissolves completely in dilute ammonia",
      "Chloride (Cl⁻), because silver chloride is soluble in dilute ammonia",
      "Carbonate (CO₃²⁻), because silver carbonate dissolves only in dilute ammonia",
    ],
    answerIndex: 2,
    explanation:
      "Silver halide solubility in ammonia provides a reliable follow-up test when colours look similar: AgCl dissolves in dilute ammonia, AgBr dissolves only in concentrated ammonia, and AgI is insoluble in ammonia. Complete dissolution in dilute ammonia therefore confirms chloride (Cl⁻). A common trap is thinking AgBr dissolves in dilute ammonia too.",
    guideRef: "Identifying Anions",
    difficulty: "core",
    hints: [
      "Compare the ammonia solubility of AgCl, AgBr and AgI.",
      "Only the most soluble of the three silver halides dissolves in DILUTE ammonia.",
    ],
    strategy: "Use the ammonia solubility ladder: AgCl (dilute NH₃), AgBr (conc. NH₃ only), AgI (insoluble).",
  },
  {
    id: "chem-analysis-bm4-16",
    question:
      "A student tests an unknown solution for sulfate ions, but accidentally acidifies it with dilute sulfuric acid instead of dilute hydrochloric acid before adding barium chloride solution. A white precipitate forms. Why is this result invalid?",
    options: [
      "Dilute sulfuric acid dissolves barium sulfate, preventing a true precipitate forming",
      "Dilute sulfuric acid introduces SO₄²⁻ ions, producing white BaSO₄ even if the sample has none",
      "Dilute sulfuric acid reacts with barium chloride to evolve chlorine gas",
      "Dilute sulfuric acid neutralises carbonate ions into insoluble barium carbonate",
    ],
    answerIndex: 1,
    explanation:
      "Never acidify a test solution with an acid that contains the very anion you are testing for. Adding H₂SO₄ introduces SO₄²⁻ ions, so Ba²⁺ will immediately precipitate white BaSO₄ regardless of whether the original sample contained sulfate. Dilute HCl (or dilute HNO₃) must be used instead. A common trap is assuming any dilute strong acid can be substituted freely before precipitation tests.",
    guideRef: "Identifying Anions",
    difficulty: "core",
    hints: [
      "List the ions present inside dilute sulfuric acid, H₂SO₄(aq).",
      "What happens when those ions meet Ba²⁺ from barium chloride?",
    ],
    strategy: "Check whether the acidifying reagent supplies the target anion and causes a false positive.",
  },
  {
    id: "chem-analysis-bm4-17",
    question:
      "When damp blue litmus paper is held in a gas jar of chlorine, it often flashes red briefly before turning completely white. Why do both colour changes happen?",
    options: [
      "Chlorine dissolves in the water on the paper to form an acidic solution first, then bleaches the dye",
      "Chlorine first acts as an alkali to redden litmus, then evaporates the blue pigment",
      "Chlorine reacts with oxygen in the air to form carbon dioxide before bleaching begins",
      "Chlorine heats the paper until it turns red, then deposits a white coat of salt crystals",
    ],
    answerIndex: 0,
    explanation:
      "Chlorine dissolves in water on the damp paper to produce an acidic solution (turning blue litmus red) along with bleaching species that then destroy the indicator dye (bleaching the paper white). In exams, 'bleaches damp litmus paper' is the key positive observation. A common trap is forgetting that the paper must be damp or thinking chlorine is alkaline.",
    guideRef: "Identifying Gases",
    difficulty: "core",
    hints: [
      "Why does the litmus paper need to be DAMP for the chlorine test to work?",
      "What type of solution turns blue litmus red before bleaching destroys the colour?",
    ],
    strategy: "Connect chlorine's reaction with moisture on damp litmus to acidity (red) followed by bleaching (white).",
  },
  {
    id: "chem-analysis-bm4-18",
    question:
      "Which balanced ionic equation represents the reaction that occurs when dilute hydrochloric acid is added to aqueous sodium carbonate?",
    options: [
      "CO₃²⁻(aq) + H⁺(aq) → H₂O(l) + CO₂(g)",
      "Na₂CO₃(aq) + 2Cl⁻(aq) → 2NaCl(aq) + CO₂(g)",
      "CO₃²⁻(aq) + 2H⁺(aq) → H₂(g) + CO₃(g)",
      "CO₃²⁻(aq) + 2H⁺(aq) → H₂O(l) + CO₂(g)",
    ],
    answerIndex: 3,
    explanation:
      "Carbonate ions (CO₃²⁻) react with two hydrogen ions (2H⁺) from the dilute acid to produce liquid water and carbon dioxide gas: CO₃²⁻(aq) + 2H⁺(aq) → H₂O(l) + CO₂(g), while Na⁺ and Cl⁻ remain spectator ions. A common trap is using only one H⁺ (failing to balance both H atoms and net charge) or including Cl⁻ in the ionic equation.",
    guideRef: "Identifying Anions",
    difficulty: "challenge",
    hints: [
      "How many H⁺ ions are needed to balance the 2− charge on CO₃²⁻ and make H₂O?",
      "Check both atom balance and total charge balance on each side.",
    ],
    strategy: "Balance hydrogen atoms and net ionic charge together, leaving Na⁺ and Cl⁻ out as spectators.",
  },
  {
    id: "chem-analysis-bm4-19",
    question:
      "Extension (beyond 4CH1): A student adds aluminium powder and NaOH(aq) directly to a solution of ammonium chloride, warms the mixture, and observes a gas turning damp red litmus blue. They conclude nitrate ions are present. Why is this conclusion invalid?",
    options: [
      "Aluminium reacts with chloride ions to produce chlorine gas, which turns red litmus blue",
      "Ammonium chloride prevents aluminium from dissolving in sodium hydroxide solution",
      "Ammonium ions already release ammonia gas when warmed with NaOH(aq) alone, even without nitrate",
      "Nitrate ions produce nitrogen gas rather than ammonia gas when warmed with aluminium",
    ],
    answerIndex: 2,
    explanation:
      "Both the NH₄⁺ test and the NO₃⁻ test produce ammonia gas (turning damp red litmus blue) on warming with NaOH(aq). If ammonium ions are already present, warming with NaOH(aq) releases NH₃ even without aluminium or nitrate ions, causing a false positive for nitrate unless any NH₄⁺ is tested for and removed first. A common trap is overlooking that NH₄⁺ and NO₃⁻ share the same final indicator observation.",
    guideRef: "Identifying Anions",
    difficulty: "challenge",
    hints: [
      "What happens if you warm ammonium chloride with NaOH(aq) WITHOUT adding any aluminium?",
      "Could the ammonia gas have come from the cation instead of the anion?",
    ],
    strategy: "Watch for shared positive observations (NH₃ gas) between cation tests (NH₄⁺) and anion tests (NO₃⁻).",
  },
  {
    id: "chem-analysis-bm4-20",
    question:
      "Extension (beyond 4CH1): Three unlabelled gas jars contain ammonia (NH₃), chlorine (Cl₂) and sulfur dioxide (SO₂). Damp blue litmus paper and damp red litmus paper are placed in each jar. Which set of observations identifies NH₃, Cl₂ and SO₂ respectively?",
    options: [
      "NH₃ bleaches litmus; Cl₂ turns blue litmus red only; SO₂ turns red litmus blue",
      "NH₃ turns red litmus blue; Cl₂ bleaches litmus white; SO₂ turns blue litmus red without bleaching",
      "NH₃ turns blue litmus red; Cl₂ turns red litmus blue; SO₂ bleaches litmus white",
      "NH₃ turns red litmus blue; Cl₂ leaves both unchanged; SO₂ turns red litmus blue",
    ],
    answerIndex: 1,
    explanation:
      "Ammonia is alkaline, so it turns damp red litmus blue (leaving blue litmus blue). Chlorine bleaches damp litmus paper white (after possibly flashing red). Sulfur dioxide is an acidic gas without chlorine's bleaching effect on litmus, so it turns damp blue litmus red (leaving red litmus red). A common trap is confusing acidic SO₂ with alkaline NH₃ or bleaching Cl₂.",
    guideRef: "Identifying Gases",
    difficulty: "challenge",
    hints: [
      "Classify each of the three gases as alkaline, bleaching, or acidic.",
      "Match alkaline → red to blue, bleaching → white, and acidic → blue to red.",
    ],
    strategy: "Map each gas's acid–base and bleaching character directly onto damp red and blue litmus observations.",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-analysis-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Instrumental analysis, industrial purity standards, advanced separation and chromatography applications.",
    questions: [
      {
        id: "chem-analysis-bm5-01",
        question:
          "Extension (beyond 4CH1): Which list contains ONLY genuine advantages of instrumental methods of analysis compared with traditional wet test-tube chemical tests?",
        options: [
          "Lower equipment cost, larger sample volume required, and visual colour matching",
          "Greater sensitivity, faster analysis, higher accuracy, and smaller sample size needed",
          "No need for electricity, portable pocket-sized apparatus, and no operator training",
          "Ability to avoid calibration standards, zero maintenance, and slower colour changes",
        ],
        answerIndex: 1,
        explanation:
          "Instrumental methods are more sensitive (detecting trace amounts), more accurate/reliable (electronic readout removes visual human error), faster (often automated), and need only tiny samples. A common trap is listing low cost or no training as advantages, when expense, bulk and trained operators are actually the main drawbacks of instrumental methods.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "warmup",
        hints: [
          "Recall the four textbook advantages of instrumental methods over test-tube tests.",
          "Rule out any statement that claims instrumental machines are cheap or need no trained operators.",
        ],
        strategy: "Separate the four core advantages (sensitive, accurate, fast, tiny sample) from the cost/training trade-offs.",
      },
      {
        id: "chem-analysis-bm5-02",
        question:
          "Extension (beyond 4CH1): Which instrumental method of analysis is specifically used to identify isotopes of an element and measure relative atomic or molecular mass?",
        options: [
          "Paper chromatography with ninhydrin spray",
          "Infrared (IR) absorption spectroscopy",
          "Atomic flame emission test using a nichrome wire",
          "Mass spectrometry",
        ],
        answerIndex: 3,
        explanation:
          "Mass spectrometry identifies elements and isotopes, determines isotopic composition, and measures relative atomic mass (Ar) and relative molecular mass (Mr). A common trap is confusing mass spectrometry with infrared spectroscopy (which identifies organic molecules/bonds) or atomic spectroscopy (which measures metal ions).",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "warmup",
        hints: [
          "Focus on the keywords 'isotopes' and 'relative atomic/molecular mass'.",
          "Which instrument's name directly refers to measuring mass?",
        ],
        strategy: "Match each instrument name to its specific analytical job.",
      },
      {
        id: "chem-analysis-bm5-03",
        question:
          "Extension (beyond 4CH1): Which instrumental method serves as a precise, quantitative electronic version of the traditional laboratory flame test for identifying and measuring metal ions?",
        options: [
          "Atomic absorption or atomic emission spectroscopy",
          "Simple distillation with a side-arm thermometer",
          "Mass spectrometry of insoluble precipitates",
          "Ultraviolet locating on fluorescent chromatography paper",
        ],
        answerIndex: 0,
        explanation:
          "Atomic absorption and atomic emission spectroscopy identify and measure the concentrations of metal ions accurately, functioning as an instrumental upgrade to the visual flame test. A common trap is picking UV chromatography or mass spectrometry because both are instrumental, missing the specific link to metal-ion light emission/absorption.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "warmup",
        hints: [
          "Flame tests work because metal ions emit characteristic light.",
          "Which instrumental technique measures light absorbed or emitted by metal atoms/ions?",
        ],
        strategy: "Connect traditional flame-test metal identification to atomic absorption/emission spectroscopy.",
      },
      {
        id: "chem-analysis-bm5-04",
        question:
          "Extension (beyond 4CH1): Instrumental methods are faster and more sensitive than test-tube reactions, yet simple chemical tests are still widely used for routine identification. What is the main reason for this trade-off?",
        options: [
          "Instrumental machines cannot identify metal cations or organic compounds accurately",
          "Instrumental results always have greater human colour-matching error than test tubes",
          "Instrumental equipment is expensive, large, and requires trained operators to run",
          "Instrumental methods destroy kilograms of sample during every single measurement",
        ],
        answerIndex: 2,
        explanation:
          "Although instrumental methods are powerful, the machines are expensive, bulky and require trained operators, so simple chemical tests remain practical for quick, cheap, routine identification in schools and basic labs. A common trap is claiming instrumental methods are less accurate or require huge samples — in fact, they are more accurate and use tiny samples.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "warmup",
        hints: [
          "Think practically: why doesn't every school lab bench have a mass spectrometer?",
          "Consider cost, size and specialist skill required.",
        ],
        strategy: "Weigh performance advantages against practical constraints (cost, size, training).",
      },
      {
        id: "chem-analysis-bm5-05",
        question:
          "Extension (beyond 4CH1): A forensic scientist collects less than 1 mg of an unknown powder from a crime scene and needs to check for trace levels of a toxic substance. Why is an instrumental method preferred over test-tube chemical tests here?",
        options: [
          "It requires only a tiny sample and is sensitive enough to detect trace concentrations",
          "It turns the powder into a large precipitate visible across a laboratory",
          "It eliminates the need for any reference compounds or trained analysts",
          "It is cheaper and simpler to carry in a pocket than a test tube",
        ],
        answerIndex: 0,
        explanation:
          "Forensic, medical and environmental samples are often minuscule and contain substances at trace levels far below what a test-tube precipitate or colour change can show. Instrumental methods need only a tiny sample and offer high sensitivity. A common trap is assuming instrumental methods need no reference standards or training.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "core",
        hints: [
          "Notice the two clues in the stem: 'less than 1 mg' and 'trace levels'.",
          "Which two advantages of instrumental methods match those exact constraints?",
        ],
        strategy: "Map real-world forensic constraints directly to sample size and sensitivity advantages.",
      },
      {
        id: "chem-analysis-bm5-06",
        question:
          "Extension (beyond 4CH1): In a school test-tube analysis, two students argue over whether a flame test looks orange-red or red-crimson. How do instrumental methods overcome this kind of analytical error?",
        options: [
          "They use brighter Bunsen flames so students can judge colours faster by eye",
          "They add locating agents like ninhydrin to make all metal ions turn dark purple",
          "They force every metal cation to produce a sharp melting point instead of light",
          "They measure and record signals electronically, removing human error in judging colours",
        ],
        answerIndex: 3,
        explanation:
          "Instrumental methods read and record results electronically rather than relying on subjective human eyesight to distinguish subtle shades (like red vs orange-red, or cream vs pale yellow), making results far more accurate and reliable. A common trap is thinking instruments still depend on human colour matching.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "core",
        hints: [
          "What caused the disagreement between the two students?",
          "How does an electronic detector differ from judging a shade by eye?",
        ],
        strategy: "Identify subjective human colour judgement as the error source solved by electronic detection.",
      },
      {
        id: "chem-analysis-bm5-07",
        question:
          "Extension (beyond 4CH1): A quality-control lab must rapidly separate and identify multiple organic components in dozens of liquid perfume samples automatically. Which instrumental combination is best suited to this work?",
        options: [
          "Simple filtration combined with visual limewater bubbling",
          "Chromatography linked to electronic detectors (such as GC or HPLC) and IR spectroscopy",
          "Flame tests using platinum wires dipped in concentrated hydrochloric acid",
          "Manual crystallisation followed by weighing dry precipitates on a balance",
        ],
        answerIndex: 1,
        explanation:
          "Chromatography linked to electronic detectors (such as gas chromatography, GC, or high-performance liquid chromatography, HPLC) separates complex mixtures rapidly and automatically, and infrared (IR) spectroscopy helps identify organic components. A common trap is picking flame tests, which only identify certain metal cations and cannot separate mixtures of organic liquids.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "core",
        hints: [
          "The task requires both SEPARATING a mixture and IDENTIFYING components automatically.",
          "Recall which instrumental methods mentioned in the guide combine chromatography with detectors.",
        ],
        strategy: "Match mixture separation + automated identification to GC/HPLC with detectors and IR spectroscopy.",
      },
      {
        id: "chem-analysis-bm5-08",
        question:
          "Why does an analytical chemist require a highly pure reference sample of a compound before running quantitative measurements on unknown samples?",
        options: [
          "To lower the melting point of the unknown sample so it melts faster",
          "To act as a solvent that dissolves insoluble residues during filtration",
          "To calibrate analytical instruments and provide a reliable comparison standard",
          "To prevent the instrumental detector from requiring electrical power",
        ],
        answerIndex: 2,
        explanation:
          "In analytical chemistry, a pure reference compound is needed to calibrate instruments accurately and provide a trusted benchmark (such as a known Rf value or reference spectrum) against which unknown samples are compared. A common trap is thinking reference compounds are mixed into the unknown as solvents.",
        guideRef: "Purity and Why It Matters",
        difficulty: "core",
        hints: [
          "Think about how you know whether a measuring instrument is reading accurately.",
          "What happens to calibration if the reference standard itself contains impurities?",
        ],
        strategy: "Link analytical purity requirements directly to instrument calibration and reference standards.",
      },
      {
        id: "chem-analysis-bm5-09",
        question:
          "In a food-testing laboratory, a batch of cocoa butter melts over a much broader temperature range, starting several degrees lower, than the reference melting range for genuine cocoa butter. What does this primarily indicate in food science?",
        options: [
          "The cocoa butter is unusually pure and free from any natural fats",
          "The thermometer was held in the vapour instead of inside the solid",
          "The sample has boiled rather than melted during the purity test",
          "The batch may be adulterated or contaminated with other substances",
        ],
        answerIndex: 3,
        explanation:
          "In food science, a depressed and broadened melting range signals the presence of impurities, which can indicate adulteration (for example, cheaper fats mixed into cocoa butter). A common trap is assuming a lowered melting point is normal variation rather than a quantitative warning of contamination or adulteration.",
        guideRef: "Purity and Why It Matters",
        difficulty: "core",
        hints: [
          "What does a broad, lowered melting range tell you chemically?",
          "Why is that test specifically important in food science?",
        ],
        strategy: "Connect physical purity evidence (broad, lowered melting range) to food-science adulteration detection.",
      },
      {
        id: "chem-analysis-bm5-10",
        question:
          "In an industrial chemical plant, raw reactant feedstocks are carefully purified before entering a catalytic reactor. Which two industrial problems are prevented by removing impurities?",
        options: [
          "Impurities would raise the boiling point of solid catalysts and turn them into gases",
          "Impurities would reduce reaction yield and could damage or poison the catalyst",
          "Impurities would make the product pure by broadening its melting point range",
          "Impurities would stop filtration paper from trapping any dissolved liquids",
        ],
        answerIndex: 1,
        explanation:
          "In industrial chemistry, impurities waste reactant capacity — lowering reaction yield — and can damage (poison) expensive catalysts so the reactor stops working efficiently. A common trap is focusing only on medical toxicity (which applies to pharmaceuticals) and forgetting the industrial yield and catalyst-damage consequences.",
        guideRef: "Purity and Why It Matters",
        difficulty: "core",
        hints: [
          "Recall the two specific industrial consequences of impurities in the study guide.",
          "Think about both how much product is made (yield) and the effect on the catalyst.",
        ],
        strategy: "Match purity importance to the specific sector: medicine (toxicity/efficacy), food (adulteration), industry (yield/catalysts).",
      },
      {
        id: "chem-analysis-bm5-11",
        question:
          "Why is crude oil separated into useful fuel fractions industrially by fractional distillation rather than simple distillation?",
        options: [
          "Crude oil contains many miscible liquids with close boiling points requiring repeated condensation and re-evaporation",
          "Crude oil is a mixture of insoluble solid hydrocarbons that must be filtered through a tall column",
          "Simple distillation cannot condense liquid hydrocarbons once they turn into vapour",
          "Fractional distillation chemically converts water impurities inside crude oil into pure ethanol",
        ],
        answerIndex: 0,
        explanation:
          "Crude oil is a complex mixture of many miscible liquid hydrocarbons whose boiling points lie close together. Fractional distillation uses a fractionating column where vapours repeatedly condense and re-evaporate, separating fractions by boiling-point range cleanly. A common trap is thinking simple distillation cannot condense hydrocarbon vapours at all.",
        guideRef: "Separation and Purification Techniques",
        difficulty: "core",
        hints: [
          "What type of mixture is crude oil — solid-in-liquid or many miscible liquids?",
          "Why does a tall column outperform a single simple distillation flask?",
        ],
        strategy: "Link mixtures of multiple liquids with close boiling points directly to fractional distillation.",
      },
      {
        id: "chem-analysis-bm5-12",
        question:
          "Aqueous barium chloride and aqueous sodium sulfate are mixed to form insoluble barium sulfate and aqueous sodium chloride. Which sequence produces a pure, dry sample of barium sulfate?",
        options: [
          "Evaporate the entire mixture to dryness, then grind the mixed white solids together",
          "Distil off the water first, then cool the flask slowly to crystallise barium sulfate",
          "Filter to collect barium sulfate as residue, wash with distilled water, and dry the solid",
          "Run paper chromatography on the mixture and spray the paper with ninhydrin",
        ],
        answerIndex: 2,
        explanation:
          "Because barium sulfate is an insoluble precipitate, filtration isolates it as the residue while soluble sodium chloride passes into the filtrate. Washing the residue with distilled water removes clinging sodium chloride solution, and drying yields pure dry BaSO₄. A common trap is choosing crystallisation or evaporation, which are for soluble salts rather than insoluble precipitates.",
        guideRef: "Separation and Purification Techniques",
        difficulty: "core",
        hints: [
          "Is barium sulfate soluble or insoluble in water?",
          "After filtering off a precipitate, what soluble by-product still wets its surface?",
        ],
        strategy: "For an insoluble precipitate: filter → wash residue with distilled water → dry.",
      },
      {
        id: "chem-analysis-bm5-13",
        question:
          "A student measures a developed chromatogram with a ruler and records that the solvent front moved 12.0 cm from the pencil baseline, while a blue dye spot moved 36 mm from the baseline. What is the Rf value of the blue dye?",
        options: ["3.0", "0.30", "0.33", "0.70"],
        answerIndex: 1,
        explanation:
          "Both measurements must be converted to the same unit before dividing: 36 mm = 3.6 cm (or 12.0 cm = 120 mm). Then Rf = 3.6 ÷ 12.0 = 0.30. A common trap is dividing 36 by 12 without converting units (giving 3.0, which is impossible since Rf ≤ 1), inverting the unconverted ratio (12 ÷ 36 = 0.33), or subtracting from 1 (0.70).",
        guideRef: "Paper Chromatography and Rf Values",
        difficulty: "core",
        hints: [
          "Check the units on both measurements before dividing: one is in cm and the other is in mm.",
          "Convert 36 mm into centimetres (divide by 10), then compute spot distance ÷ solvent-front distance.",
        ],
        strategy: "Convert both distances to identical units first, then divide spot distance by solvent-front distance.",
      },
      {
        id: "chem-analysis-bm5-14",
        question:
          "A student tests a waterproof marker ink by paper chromatography using water as the solvent, and the ink stays completely on the pencil baseline (Rf = 0.00). Which change is most likely to separate the dyes in this ink?",
        options: [
          "Repeat the chromatogram using a different solvent such as ethanol in which the ink dissolves",
          "Draw the baseline with a ballpoint pen instead of a graphite pencil so the ink lifts off",
          "Raise the water level above the pencil baseline so the ink is submerged directly",
          "Leave the paper in water for ten times longer until the water evaporates off the top",
        ],
        answerIndex: 0,
        explanation:
          "Waterproof ink stays on the baseline because its dyes are insoluble in water. Switching the mobile phase to a solvent in which the dyes dissolve (such as ethanol) allows capillary action to carry and separate them up the paper. A common trap is submerging the baseline or switching to pen, both of which ruin the chromatogram without solving insolubility.",
        guideRef: "Paper Chromatography and Rf Values",
        difficulty: "core",
        hints: [
          "Why didn't waterproof marker ink move when water was used as the mobile phase?",
          "What must be true about the solvent for chromatography to separate a mixture?",
        ],
        strategy: "If Rf = 0 due to insolubility, change the mobile phase to a solvent that dissolves the sample.",
      },
      {
        id: "chem-analysis-bm5-15",
        question:
          "Pure aspirin melts sharply at 135 °C. Quality control records the melting behaviour of four factory batches: Batch 1 melts at 134.5–135.0 °C; Batch 2 melts at 130–134 °C; Batch 3 melts sharply at 135.0 °C; Batch 4 melts at 127–133 °C. Which order ranks the batches from PUREST to LEAST PURE?",
        options: [
          "Batch 4, Batch 2, Batch 1, Batch 3",
          "Batch 3, Batch 2, Batch 1, Batch 4",
          "Batch 1, Batch 3, Batch 4, Batch 2",
          "Batch 3, Batch 1, Batch 2, Batch 4",
        ],
        answerIndex: 3,
        explanation:
          "Purity decreases as the melting range widens and drops further below 135 °C. Batch 3 melts sharply at 135.0 °C (purest), Batch 1 has a narrow 0.5 °C range near 135 °C, Batch 2 has a 4 °C depressed range (130–134 °C), and Batch 4 has the widest, most depressed 6 °C range (127–133 °C, least pure). A common trap is reversing the ranking from least pure to purest.",
        guideRef: "Purity and Why It Matters",
        difficulty: "challenge",
        hints: [
          "Calculate the range width for each batch: 0 °C, 0.5 °C, 4 °C and 6 °C.",
          "Check the question wording carefully: does it ask purest → least pure, or least pure → purest?",
        ],
        strategy: "Order by melting-range width from narrowest at literature value (purest) to widest/most depressed (least pure).",
      },
      {
        id: "chem-analysis-bm5-16",
        question:
          "A student tries to separate a 50:50 mixture of ethanol (boiling point 78 °C) and water (boiling point 100 °C) using simple distillation without a fractionating column. Why is the collected distillate still contaminated with a large proportion of water?",
        options: [
          "Ethanol and water react chemically at 78 °C to form a single pure liquid compound",
          "Water has a lower boiling point than ethanol so water boils into the condenser first",
          "Their boiling points are only 22 °C apart, so water co-evaporates in one stage",
          "Simple distillation condensers cannot cool ethanol vapour below 100 °C properly",
        ],
        answerIndex: 2,
        explanation:
          "Because ethanol (78 °C) and water (100 °C) have close boiling points only 22 °C apart (less than the ~25 °C threshold), significant water vapourises alongside ethanol during heating. Without a fractionating column providing repeated condensation and re-evaporation stages, a single distillation stage cannot separate them cleanly. A common trap is thinking zero water evaporates below 100 °C.",
        guideRef: "Separation and Purification Techniques",
        difficulty: "challenge",
        hints: [
          "Calculate the boiling-point difference between ethanol and water and compare with 25 °C.",
          "Does liquid water only start producing vapour at exactly 100 °C, or below 100 °C as well?",
        ],
        strategy: "Apply the 25 °C separation rule to explain why close-boiling liquids co-distil without a fractionating column.",
      },
      {
        id: "chem-analysis-bm5-17",
        question:
          "On a chromatogram whose solvent front travelled 12.5 cm from the pencil baseline, an unknown sports drink produces two spots at 3.5 cm and 9.5 cm. Data-book Rf values in the same solvent are: Tartrazine = 0.28, Sunset Yellow = 0.56, Brilliant Blue = 0.76, Carmoisine = 0.84. Which two dyes are consistent with this chromatogram?",
        options: [
          "Tartrazine and Brilliant Blue",
          "Tartrazine and Sunset Yellow",
          "Sunset Yellow and Brilliant Blue",
          "Tartrazine and Carmoisine",
        ],
        answerIndex: 0,
        explanation:
          "Calculate each spot's Rf from the baseline: Spot 1 Rf = 3.5 ÷ 12.5 = 0.28 (matching Tartrazine) and Spot 2 Rf = 9.5 ÷ 12.5 = 0.76 (matching Brilliant Blue). A common trap is estimating loosely by eye instead of dividing by 12.5 cm, or misreading 9.5 cm as 0.84 (Carmoisine would be at 0.84 × 12.5 = 10.5 cm).",
        guideRef: "Paper Chromatography and Rf Values",
        difficulty: "challenge",
        hints: [
          "Compute Rf = 3.5 ÷ 12.5 for the lower spot.",
          "Compute Rf = 9.5 ÷ 12.5 for the upper spot.",
          "Match both calculated Rf values against the data-book list.",
        ],
        strategy: "Calculate exact Rf values for every spot before matching to reference data.",
      },
      {
        id: "chem-analysis-bm5-18",
        question:
          "Extension (beyond 4CH1): A water utility monitors drinking water continuously for trace copper(II) ions at concentrations far too low to form any visible blue precipitate with NaOH(aq) or colour a Bunsen flame. Which analytical method should they use, and why?",
        options: [
          "Excess aqueous ammonia, because it amplifies trace copper ions into large solid crystals",
          "Paper chromatography with ninhydrin, because copper ions form dark purple spots on paper",
          "Simple distillation, because dissolved copper ions boil over at a lower temperature than water",
          "Atomic absorption or emission spectroscopy, because it is highly sensitive and reads metal ions electronically",
        ],
        answerIndex: 3,
        explanation:
          "When metal-ion concentrations are down at trace levels, wet test-tube tests (NaOH or NH₃ precipitation) and visual flame tests are not sensitive enough to detect them. Atomic absorption/emission spectroscopy is an instrumental method that accurately measures trace metal ions electronically and continuously. A common trap is suggesting excess NH₃, which still fails below visible detection limits.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "challenge",
        hints: [
          "Focus on two facts: the target is a metal ion (Cu²⁺) and its concentration is at trace levels.",
          "Which instrumental method specialises in detecting and measuring metal ions?",
        ],
        strategy: "Match trace-level metal monitoring to atomic absorption/emission spectroscopy rather than wet tests.",
      },
      {
        id: "chem-analysis-bm5-19",
        question:
          "A laboratory beaker contains a mixture of insoluble powdered chalk (calcium carbonate), ethanol (boiling point 78 °C) and water (boiling point 100 °C). Which sequence separates dry chalk AND recovers pure ethanol?",
        options: [
          "Crystallise the mixture first to remove ethanol, then filter off the chalk",
          "Filter the mixture to collect chalk as residue, then fractionally distil the filtrate to collect ethanol",
          "Use simple distillation to collect chalk as distillate, then filter ethanol from water",
          "Run paper chromatography to separate chalk, then evaporate the ethanol to dryness",
        ],
        answerIndex: 1,
        explanation:
          "First filter the mixture to separate insoluble chalk (residue) from the miscible ethanol–water solution (filtrate). Because ethanol (78 °C) and water (100 °C) have boiling points only 22 °C apart, fractional distillation of the filtrate is then used to collect pure ethanol as the first distillate. A common trap is choosing simple distillation for ethanol and water or trying to crystallise a liquid.",
        guideRef: "Separation and Purification Techniques",
        difficulty: "challenge",
        hints: [
          "Remove the insoluble solid first before heating any liquids.",
          "Compare the boiling points of ethanol (78 °C) and water (100 °C) to choose between simple and fractional distillation.",
        ],
        strategy: "Separate insoluble solids by filtration first, then match liquid-liquid separation to the boiling-point gap.",
      },
      {
        id: "chem-analysis-bm5-20",
        question:
          "The purity criterion states that a pure liquid boils at a single fixed temperature 'at a given pressure'. Why must atmospheric pressure be kept constant when using boiling point to check if a water sample is pure?",
        options: [
          "Higher pressure dissolves air into water and turns it into an impure solid",
          "Pressure only affects melting points, so keeping pressure constant prevents freezing",
          "Changing pressure shifts the boiling point of pure water, which could mimic or mask an impurity effect",
          "Water cannot produce vapour bubbles unless the atmospheric pressure is exactly zero",
        ],
        answerIndex: 2,
        explanation:
          "The boiling point of a pure liquid depends on external pressure (for example, pure water boils below 100 °C at high altitude where air pressure is lower). If pressure is not controlled or accounted for, a shifted boiling temperature could be wrongly blamed on impurities or hide boiling-point elevation. A common trap is believing pure water always boils at 100 °C under every pressure.",
        guideRef: "Purity and Why It Matters",
        difficulty: "challenge",
        hints: [
          "Does pure water boil at 100 °C on top of a high mountain where air pressure is lower?",
          "Think about how a pressure-induced shift could confuse a purity conclusion.",
        ],
        strategy: "Treat external pressure as a controlled variable whenever using boiling point as a purity criterion.",
      },
    ],
  },
  {
    id: "chem-analysis-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic qualitative analysis: deducing unknown salts, ionic equations, multi-test strategies and error diagnosis.",
    questions: [
      {
        id: "chem-analysis-bm6-01",
        question:
          "Extension (beyond 4CH1): A piece of dry blue cobalt(II) chloride paper is held at the mouth of a gently heated test tube and turns pink. What does this observation confirm?",
        options: [
          "The gas emerging from the tube is pure oxygen gas",
          "The gas emerging from the tube is strongly acidic chlorine",
          "Water vapour is present in the gas emerging from the tube",
          "Ammonia gas is being released from an ammonium salt",
        ],
        answerIndex: 2,
        explanation:
          "Dry cobalt(II) chloride paper turns from blue to pink in the presence of water (liquid or vapour), just as white anhydrous copper(II) sulfate turns blue. A common trap is confusing cobalt(II) chloride paper with blue litmus paper, which turns red in acidic gases rather than pink in water.",
        guideRef: "Identifying Gases",
        difficulty: "warmup",
        hints: [
          "Recall the two standard chemical tests for the presence of water.",
          "Do not confuse blue cobalt(II) chloride paper (blue → pink) with blue litmus paper (blue → red).",
        ],
        strategy: "Pair cobalt(II) chloride (blue → pink) and anhydrous CuSO₄ (white → blue) exclusively with water detection.",
      },
      {
        id: "chem-analysis-bm6-02",
        question:
          "An unknown white crystalline solid gives a lilac flame test. When dissolved in water, acidified with dilute hydrochloric acid, and treated with barium chloride solution, a white precipitate forms immediately. What is the compound?",
        options: [
          "Potassium sulfate, K₂SO₄",
          "Sodium sulfate, Na₂SO₄",
          "Potassium chloride, KCl",
          "Calcium sulfate, CaSO₄",
        ],
        answerIndex: 0,
        explanation:
          "A lilac flame identifies the potassium cation (K⁺), and a white precipitate with HCl-acidified barium chloride confirms the sulfate anion (SO₄²⁻, forming BaSO₄). Combining K⁺ and SO₄²⁻ gives potassium sulfate, K₂SO₄. A common trap is confusing lilac with yellow (Na⁺) or orange-red (Ca²⁺), or misreading the barium chloride test as a chloride test.",
        guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
        difficulty: "warmup",
        hints: [
          "Match the lilac flame colour to its metal cation.",
          "Match 'acidified with HCl + barium chloride → white precipitate' to its anion.",
        ],
        strategy: "Deduce the cation and anion independently, then combine their names and formulas.",
      },
      {
        id: "chem-analysis-bm6-03",
        question:
          "An aqueous solution of Salt Z forms a green precipitate insoluble in excess NaOH(aq). A separate portion acidified with dilute nitric acid produces a white precipitate with silver nitrate solution. What is Salt Z?",
        options: [
          "Iron(III) chloride, FeCl₃",
          "Copper(II) chloride, CuCl₂",
          "Iron(II) bromide, FeBr₂",
          "Iron(II) chloride, FeCl₂",
        ],
        answerIndex: 3,
        explanation:
          "A green precipitate insoluble in excess NaOH(aq) confirms iron(II) ions, Fe²⁺ (forming Fe(OH)₂), whereas Fe³⁺ gives red-brown and Cu²⁺ gives blue. A white precipitate with HNO₃-acidified AgNO₃(aq) confirms chloride ions, Cl⁻ (forming AgCl; Br⁻ gives cream). Combining them gives iron(II) chloride, FeCl₂. A common trap is confusing iron(II) with iron(III).",
        guideRef: "Identifying Anions",
        difficulty: "core",
        hints: [
          "Which transition metal ion gives a GREEN hydroxide precipitate with NaOH?",
          "Which halide ion gives a WHITE precipitate with acidified silver nitrate?",
        ],
        strategy: "Assign cation colour (green → Fe²⁺) and silver halide colour (white → Cl⁻) before naming the salt.",
      },
      {
        id: "chem-analysis-bm6-04",
        question:
          "Extension (beyond 4CH1): A blue aqueous solution M gives a blue precipitate insoluble in excess NaOH(aq) and a blue-green flame test. Warming a portion with NaOH(aq) alone releases no gas, but warming a fresh portion with aluminium powder and NaOH(aq) releases a gas that turns damp red litmus blue. What is the solute in M?",
        options: [
          "Copper(II) sulfate, CuSO₄",
          "Copper(II) nitrate, Cu(NO₃)₂",
          "Copper(II) chloride, CuCl₂",
          "Ammonium copper(II) carbonate",
        ],
        answerIndex: 1,
        explanation:
          "The blue precipitate insoluble in excess NaOH(aq) and the blue-green flame both confirm Cu²⁺. Producing ammonia gas (turning damp red litmus blue) on warming with aluminium powder and NaOH(aq) confirms nitrate ions (NO₃⁻), which are reduced to NH₃. Thus M contains copper(II) nitrate, Cu(NO₃)₂. A common trap is thinking ammonia gas always implies NH₄⁺ even when aluminium powder was added to reduce NO₃⁻.",
        guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
        difficulty: "core",
        hints: [
          "Use the blue precipitate and blue-green flame to identify the cation.",
          "Which anion is reduced by aluminium + warm NaOH(aq) to form ammonia gas?",
        ],
        strategy: "Recognise Al + warm NaOH → NH₃ as the diagnostic nitrate reduction test when NH₄⁺ is absent.",
      },
      {
        id: "chem-analysis-bm6-05",
        question:
          "Which balanced ionic equation, including state symbols, represents the reaction that forms the cream precipitate in the halide anion test?",
        options: [
          "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
          "Ag⁺(aq) + I⁻(aq) → AgI(s)",
          "Ag²⁺(aq) + 2Br⁻(aq) → AgBr₂(s)",
          "Ag⁺(aq) + Br⁻(aq) → AgBr(s)",
        ],
        answerIndex: 3,
        explanation:
          "Silver forms the Ag⁺ ion and bromide is Br⁻, reacting 1:1 to precipitate cream solid silver bromide: Ag⁺(aq) + Br⁻(aq) → AgBr(s). AgCl is white and AgI is yellow. A common trap is giving silver a 2+ charge (writing AgBr₂) or matching cream to Cl⁻ or I⁻.",
        guideRef: "Identifying Anions",
        difficulty: "core",
        hints: [
          "Which halide ion gives a CREAM precipitate with silver nitrate?",
          "Check the charge on the silver ion (Ag⁺, not Ag²⁺).",
        ],
        strategy: "Pair cream → Br⁻ and verify the 1:1 ionic formula Ag⁺ + Br⁻ → AgBr(s).",
      },
      {
        id: "chem-analysis-bm6-06",
        question:
          "Solid compound R gives an orange-red flame test. An aqueous solution of R, acidified with dilute nitric acid, forms a yellow precipitate with silver nitrate solution that remains insoluble in ammonia. Identify compound R.",
        options: [
          "Lithium iodide, LiI",
          "Calcium bromide, CaBr₂",
          "Calcium iodide, CaI₂",
          "Sodium iodide, NaI",
        ],
        answerIndex: 2,
        explanation:
          "An orange-red flame confirms calcium ions (Ca²⁺; Li⁺ is red/crimson and Na⁺ is yellow). A yellow precipitate with acidified AgNO₃(aq) that is insoluble in ammonia confirms iodide ions (I⁻, forming AgI). Combining Ca²⁺ and two I⁻ gives calcium iodide, CaI₂. A common trap is confusing calcium's orange-red flame with lithium's red/crimson flame.",
        guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
        difficulty: "core",
        hints: [
          "Carefully distinguish red/crimson (Li⁺) from orange-red (Ca²⁺).",
          "Which silver halide is yellow and insoluble in ammonia?",
        ],
        strategy: "Match exact flame shade (orange-red → Ca²⁺) and yellow insoluble silver halide (I⁻), then balance the formula.",
      },
      {
        id: "chem-analysis-bm6-07",
        question:
          "Which balanced symbol equation correctly explains why limewater turns milky when carbon dioxide gas is bubbled through it?",
        options: [
          "CO₂(g) + Ca(OH)₂(aq) → CaCO₃(s) + H₂O(l)",
          "CO₂(g) + CaCO₃(s) + H₂O(l) → Ca(HCO₃)₂(aq)",
          "CO₂(g) + 2NaOH(aq) → Na₂CO₃(aq) + H₂O(l)",
          "CO₂(g) + CaO(s) → CaCO₃(s)",
        ],
        answerIndex: 0,
        explanation:
          "Limewater is aqueous calcium hydroxide, Ca(OH)₂(aq). Carbon dioxide reacts with it to form a white insoluble precipitate of calcium carbonate, CaCO₃(s), making the liquid turn milky: CO₂(g) + Ca(OH)₂(aq) → CaCO₃(s) + H₂O(l). A common trap is picking the Ca(HCO₃)₂ equation, which actually describes excess CO₂ redissolving the precipitate to clear the solution.",
        guideRef: "Identifying Gases",
        difficulty: "core",
        hints: [
          "What is the chemical formula of limewater?",
          "Look for the equation that PRODUCES insoluble white CaCO₃(s), rather than dissolving it.",
        ],
        strategy: "Distinguish the initial clouding equation (forming CaCO₃) from the excess-CO₂ clearing equation (forming Ca(HCO₃)₂).",
      },
      {
        id: "chem-analysis-bm6-08",
        question:
          "Extension (beyond 4CH1): An aqueous solution of Salt T gives a white precipitate that dissolves in excess NaOH(aq), but a white precipitate that stays insoluble in excess NH₃(aq). A separate portion acidified with dilute HNO₃ gives a cream precipitate with AgNO₃(aq). Identify Salt T.",
        options: [
          "Zinc bromide, ZnBr₂",
          "Aluminium bromide, AlBr₃",
          "Calcium bromide, CaBr₂",
          "Aluminium chloride, AlCl₃",
        ],
        answerIndex: 1,
        explanation:
          "Dissolving in excess NaOH(aq) but NOT in excess NH₃(aq) uniquely confirms aluminium ions, Al³⁺ (Zn²⁺ dissolves in both; Ca²⁺ dissolves in neither). A cream precipitate with acidified AgNO₃(aq) confirms bromide ions, Br⁻ (AgBr). Combining Al³⁺ and three Br⁻ gives aluminium bromide, AlBr₃. A common trap is selecting ZnBr₂ by overlooking that Zn(OH)₂ dissolves in excess NH₃.",
        guideRef: "Identifying Anions",
        difficulty: "core",
        hints: [
          "Use the two alkali tests together: soluble in excess NaOH + insoluble in excess NH₃ → which cation?",
          "Use the cream AgNO₃ precipitate to identify the halide anion.",
        ],
        strategy: "Cross-check both excess-NaOH and excess-NH₃ results before combining with the halide test.",
      },
      {
        id: "chem-analysis-bm6-09",
        question:
          "A student tests pure potassium nitrate solution for halide ions by adding dilute hydrochloric acid followed by silver nitrate solution, and sees a white precipitate. What caused this false positive?",
        options: [
          "Hydrochloric acid supplied Cl⁻ ions that reacted with Ag⁺ ions to form white AgCl",
          "Potassium ions reacted with silver nitrate to precipitate insoluble potassium silver",
          "Nitrate ions were oxidised by hydrochloric acid into solid white silver chloride",
          "Silver nitrate always forms a white precipitate whenever any dilute acid is added",
        ],
        answerIndex: 0,
        explanation:
          "Dilute hydrochloric acid contains Cl⁻ ions, so adding it before AgNO₃(aq) introduces chloride ions that immediately precipitate white AgCl(s), giving a false positive even when the sample is pure KNO₃. Dilute nitric acid (HNO₃) must always be used to acidify before the halide test. A common trap is assuming HCl can be used to acidify both the sulfate test and the halide test.",
        guideRef: "Identifying Anions",
        difficulty: "core",
        hints: [
          "Which ions are present in dilute hydrochloric acid, HCl(aq)?",
          "What happens when those ions meet Ag⁺ from silver nitrate solution?",
        ],
        strategy: "Remember the acid rule: dilute HCl for sulfate (Ba²⁺), dilute HNO₃ for halides (Ag⁺).",
      },
      {
        id: "chem-analysis-bm6-10",
        question:
          "White solid W gives no characteristic flame colour. Warming its aqueous solution with NaOH(aq) produces no precipitate, but releases a gas turning damp red litmus blue. A separate portion acidified with dilute HCl gives a white precipitate with barium nitrate solution. Identify W.",
        options: [
          "Potassium sulfate, K₂SO₄",
          "Ammonium chloride, NH₄Cl",
          "Sodium nitrate, NaNO₃",
          "Ammonium sulfate, (NH₄)₂SO₄",
        ],
        answerIndex: 3,
        explanation:
          "Releasing ammonia gas on warming with NaOH(aq) alone (with no aluminium added and no precipitate formed) confirms ammonium ions, NH₄⁺. A white precipitate with HCl-acidified barium nitrate confirms sulfate ions, SO₄²⁻ (forming BaSO₄). Combining two NH₄⁺ with SO₄²⁻ gives ammonium sulfate, (NH₄)₂SO₄. A common trap is confusing the cation NH₄⁺ test with the anion NO₃⁻ test (which requires aluminium powder).",
        guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
        difficulty: "core",
        hints: [
          "Notice that NO aluminium powder was added when warming with NaOH(aq) — which ion gives ammonia gas here?",
          "Which anion gives a white precipitate with acidified barium nitrate solution?",
        ],
        strategy: "Check whether aluminium is present: NaOH + warm alone tests NH₄⁺; NaOH + Al + warm tests NO₃⁻.",
      },
      {
        id: "chem-analysis-bm6-11",
        question:
          "Why does a test tube of hydrogen gas produce a 'squeaky pop' when a burning splint is held at its mouth?",
        options: [
          "Hydrogen cools the splint rapidly, causing air pressure inside the glass to collapse",
          "Hydrogen decomposes into solid carbon and water when heated by the flame",
          "Hydrogen ignites rapidly with oxygen in the air in a tiny explosion forming water: 2H₂ + O₂ → 2H₂O",
          "Hydrogen reacts with nitrogen in the air to produce ammonia smoke with a sharp pop",
        ],
        answerIndex: 2,
        explanation:
          "Hydrogen is highly flammable; the burning splint provides activation energy so hydrogen ignites rapidly with oxygen in the tube (2H₂ + O₂ → 2H₂O), producing a small rapid explosion heard as a squeaky pop. A common trap is confusing the burning-splint test for hydrogen with the glowing-splint relighting test for oxygen.",
        guideRef: "Identifying Gases",
        difficulty: "core",
        hints: [
          "What gas in air reacts rapidly with hydrogen when ignited by a flame?",
          "Recall the equation given in the guide for the squeaky pop.",
        ],
        strategy: "Link the physical observation ('squeaky pop') to rapid combustion of H₂ with O₂ forming H₂O.",
      },
      {
        id: "chem-analysis-bm6-12",
        question:
          "White solid Y gives a red/crimson flame test. When dilute hydrochloric acid is added, Y effervesces vigorously, releasing a colourless, odourless gas that turns limewater milky. What is solid Y?",
        options: [
          "Calcium carbonate, CaCO₃",
          "Lithium carbonate, Li₂CO₃",
          "Lithium chloride, LiCl",
          "Potassium carbonate, K₂CO₃",
        ],
        answerIndex: 1,
        explanation:
          "A red/crimson flame identifies lithium ions (Li⁺; Ca²⁺ is orange-red and K⁺ is lilac). Effervescence with dilute acid producing CO₂ that turns limewater milky confirms carbonate ions (CO₃²⁻). Together these identify lithium carbonate, Li₂CO₃. A common trap is confusing lithium's red/crimson flame with calcium's orange-red flame.",
        guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
        difficulty: "core",
        hints: [
          "Match the red/crimson flame colour to the exact Group 1 metal ion.",
          "Which anion effervesces with dilute acid to produce carbon dioxide?",
        ],
        strategy: "Combine the exact flame colour (red/crimson → Li⁺) with the acid + limewater carbonate test.",
      },
      {
        id: "chem-analysis-bm6-13",
        question:
          "An aqueous solution is suspected to contain BOTH sodium carbonate and sodium sulfate. Which single-sample procedure reliably confirms BOTH anions without false positives?",
        options: [
          "Add BaCl₂(aq) first and take any white precipitate as proof of sulfate, then add dilute HCl to confirm carbonate",
          "Add dilute H₂SO₄ first to confirm carbonate, then add BaCl₂(aq) to test the solution for sulfate",
          "Add AgNO₃(aq) first to precipitate carbonate, then bubble limewater through to confirm sulfate",
          "Add excess dilute HCl first to confirm and remove carbonate, then add BaCl₂(aq) to confirm sulfate",
        ],
        answerIndex: 3,
        explanation:
          "Adding excess dilute HCl first tests for carbonate (effervescence of CO₂ turning limewater milky) AND completely removes all interfering CO₃²⁻ ions. Adding BaCl₂(aq) next to the same acidified solution produces white BaSO₄ only if SO₄²⁻ is truly present. A common trap is adding BaCl₂ first (carbonates also form white BaCO₃) or using H₂SO₄ (which artificially adds SO₄²⁻).",
        guideRef: "Identifying Anions",
        difficulty: "challenge",
        hints: [
          "Which test must come FIRST so that carbonate ions do not interfere with the barium test?",
          "Which acid removes carbonate without adding sulfate ions?",
        ],
        strategy: "Order sequential anion tests so the earlier reagent removes any ion that interferes with the later test.",
      },
      {
        id: "chem-analysis-bm6-14",
        question:
          "Extension (beyond 4CH1): Acidified silver nitrate is added to two halide solutions, P and Q, giving similar pale precipitates. Neither precipitate dissolves in dilute aqueous ammonia. In concentrated aqueous ammonia, precipitate P dissolves but precipitate Q does not. Which anions are present in P and Q?",
        options: [
          "P contains Br⁻; Q contains I⁻",
          "P contains I⁻; Q contains Br⁻",
          "P contains Cl⁻; Q contains Br⁻",
          "P contains Br⁻; Q contains Cl⁻",
        ],
        answerIndex: 0,
        explanation:
          "Silver iodide (AgI) is the only one of the three silver halides that stays undissolved in concentrated aqueous ammonia, so Q contains I⁻. Silver bromide (AgBr) does dissolve in concentrated ammonia, although it hardly dissolves in dilute ammonia, so P contains Br⁻. A common trap is swapping AgBr and AgI or assuming AgBr is completely insoluble in ammonia.",
        guideRef: "Identifying Anions",
        difficulty: "challenge",
        hints: [
          "Which silver halide is completely INSOLUBLE in ammonia of any concentration?",
          "Which silver halide dissolves in concentrated ammonia but hardly at all in dilute ammonia?",
        ],
        strategy: "Use solubility in concentrated NH₃ (AgBr dissolves, AgI does not) to separate pale halide precipitates.",
      },
      {
        id: "chem-analysis-bm6-15",
        question:
          "Extension (beyond 4CH1): Aqueous sodium hydroxide is added dropwise and then in excess to four unlabelled solutions: FeCl₂, FeCl₃, ZnCl₂ and CaCl₂. Can NaOH(aq) alone uniquely identify all four solutions?",
        options: [
          "No, because ZnCl₂ and CaCl₂ both give white precipitates insoluble in excess NaOH(aq)",
          "Yes, because each gives a distinct result: green insoluble, red-brown insoluble, white soluble in excess, and white insoluble",
          "No, because FeCl₂ and FeCl₃ both give red-brown precipitates that dissolve in excess NaOH(aq)",
          "Yes, because all four precipitates dissolve in excess NaOH(aq) to form differently coloured solutions",
        ],
        answerIndex: 1,
        explanation:
          "With dropwise and excess NaOH(aq), all four cations behave distinctly: Fe²⁺ gives a green insoluble precipitate, Fe³⁺ gives a red-brown insoluble precipitate, Zn²⁺ gives a white precipitate that dissolves in excess NaOH(aq), and Ca²⁺ gives a white precipitate that does NOT dissolve in excess NaOH(aq). A common trap is confusing Ca²⁺ with Al³⁺ (which would be indistinguishable from Zn²⁺ with NaOH alone).",
        guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
        difficulty: "challenge",
        hints: [
          "Write down the precipitate colour AND excess-NaOH behaviour for each of the four cations.",
          "Are any two of the four observations identical?",
        ],
        strategy: "List (initial colour + excess solubility) for every candidate before deciding if a second reagent is required.",
      },
      {
        id: "chem-analysis-bm6-16",
        question:
          "Four unlabelled gas jars contain hydrogen, oxygen, carbon dioxide and ammonia. Moistened universal indicator paper is placed inside each jar. Which gas is uniquely identified by turning the paper blue?",
        options: [
          "Carbon dioxide, because it dissolves in water to form an alkaline carbonate solution",
          "Hydrogen, because it reacts with universal indicator dye to form blue water",
          "Ammonia, because it is the only common alkaline gas among the four",
          "Oxygen, because it oxidises the green indicator dye into a blue peroxide",
        ],
        answerIndex: 2,
        explanation:
          "Ammonia (NH₃) is the only common alkaline gas; it dissolves in moisture on the paper to produce an alkaline solution that turns universal indicator paper blue (and damp red litmus blue). CO₂ is weakly acidic (yellow/orange), while H₂ and O₂ are neutral. A common trap is forgetting that CO₂ forms an acidic solution rather than an alkaline one.",
        guideRef: "Identifying Gases",
        difficulty: "challenge",
        hints: [
          "Which pH range gives a blue colour with universal indicator paper?",
          "Which of H₂, O₂, CO₂ and NH₃ is an alkaline gas?",
        ],
        strategy: "Use acid–base character of gases (NH₃ alkaline, CO₂/SO₂ acidic, H₂/O₂ neutral) to predict indicator colours.",
      },
      {
        id: "chem-analysis-bm6-17",
        question:
          "A student forgets to acidify a solution of sodium carbonate before adding barium chloride solution, and a white precipitate immediately appears. What is this precipitate, and what happens if dilute HCl is then added to it?",
        options: [
          "Barium sulfate (BaSO₄), which dissolves rapidly with effervescence in dilute HCl",
          "Sodium chloride (NaCl), which stays insoluble when dilute HCl is added",
          "Barium hydroxide (Ba(OH)₂), which turns blue when dilute HCl is added",
          "Barium carbonate (BaCO₃), which dissolves with effervescence in dilute HCl whereas BaSO₄ would not",
        ],
        answerIndex: 3,
        explanation:
          "Without prior acidification, Ba²⁺ ions react with CO₃²⁻ ions to precipitate white barium carbonate (BaCO₃), creating a false positive for sulfate. Adding dilute HCl exposes the error because BaCO₃ reacts and dissolves with effervescence of CO₂, whereas genuine barium sulfate (BaSO₄) is insoluble in dilute HCl. A common trap is thinking BaSO₄ dissolves in HCl too.",
        guideRef: "Identifying Anions",
        difficulty: "challenge",
        hints: [
          "Which insoluble white barium salt forms when Ba²⁺ meets CO₃²⁻?",
          "How does a carbonate react with dilute HCl compared with barium sulfate?",
        ],
        strategy: "Explain the acidification step chemically: HCl dissolves BaCO₃ (or removes CO₃²⁻) while leaving BaSO₄ untouched.",
      },
      {
        id: "chem-analysis-bm6-18",
        question:
          "An aqueous yellow-brown salt solution gives a red-brown precipitate that stays insoluble in both excess NaOH(aq) and excess NH₃(aq). Acidifying a fresh portion with dilute HCl and adding barium chloride produces a white precipitate. Identify the salt.",
        options: [
          "Iron(II) sulfate, FeSO₄",
          "Iron(III) sulfate, Fe₂(SO₄)₃",
          "Iron(III) chloride, FeCl₃",
          "Copper(II) sulfate, CuSO₄",
        ],
        answerIndex: 1,
        explanation:
          "A red-brown precipitate insoluble in both excess NaOH(aq) and excess NH₃(aq) confirms iron(III) ions, Fe³⁺ (Fe(OH)₃). A white precipitate with HCl-acidified barium chloride confirms sulfate ions, SO₄²⁻ (BaSO₄). Balancing two Fe³⁺ (+6) with three SO₄²⁻ (−6) gives Fe₂(SO₄)₃. A common trap is choosing FeSO₄ (iron(II), which gives a green precipitate) or writing an unbalanced formula.",
        guideRef: "Identifying Cations — NaOH, Ammonia and Flame Tests",
        difficulty: "challenge",
        hints: [
          "Red-brown hydroxide precipitate identifies Fe³⁺ rather than Fe²⁺.",
          "Check how many Fe³⁺ and SO₄²⁻ ions balance to a neutral formula.",
        ],
        strategy: "Identify ion charges (Fe³⁺ and SO₄²⁻) carefully and cross-multiply to verify the salt formula.",
      },
      {
        id: "chem-analysis-bm6-19",
        question:
          "Extension (beyond 4CH1): A choking gas released in a reaction turns damp blue litmus paper red and turns damp acidified potassium manganate(VII) paper from purple to colourless, but does NOT bleach litmus paper white. Which gas is present?",
        options: [
          "Sulfur dioxide, SO₂",
          "Chlorine, Cl₂",
          "Ammonia, NH₃",
          "Carbon dioxide, CO₂",
        ],
        answerIndex: 0,
        explanation:
          "Sulfur dioxide (SO₂) is a choking, acidic gas (turning damp blue litmus red without bleaching it) and acts as a reducing agent that decolourises purple acidified potassium manganate(VII) paper to colourless. Chlorine would bleach the damp litmus paper white; ammonia turns red litmus blue; CO₂ is odourless and does not decolourise KMnO₄. A common trap is choosing Cl₂ solely from the word 'choking'.",
        guideRef: "Identifying Gases",
        difficulty: "challenge",
        hints: [
          "Eliminate chlorine using the clue 'does NOT bleach litmus paper white'.",
          "Which acidic gas decolourises purple acidified potassium manganate(VII)?",
        ],
        strategy: "Use every positive AND negative clue together to eliminate similar-smelling gases.",
      },
      {
        id: "chem-analysis-bm6-20",
        question:
          "Extension (beyond 4CH1): A research chemist needs to measure the exact isotopic composition (relative abundances of ²⁴Mg, ²⁵Mg and ²⁶Mg) of a pure magnesium sample. Why must mass spectrometry be used instead of wet chemical tests?",
        options: [
          "Magnesium isotopes have different ionic charges, so NaOH(aq) precipitates only ²⁴Mg",
          "Wet chemical tests destroy the atomic nuclei and convert ²⁵Mg into ²⁶Mg",
          "Isotopes of magnesium have identical chemical reactions, whereas mass spectrometry separates them by mass",
          "Magnesium gives a bright lilac flame that hides the emission lines of ²⁴Mg and ²⁶Mg",
        ],
        answerIndex: 2,
        explanation:
          "Isotopes of the same element have the same electron configuration and therefore identical chemical behaviour, so wet test-tube tests (like NaOH precipitation) cannot distinguish ²⁴Mg, ²⁵Mg and ²⁶Mg. Mass spectrometry separates particles according to mass, measuring isotopic abundances and relative atomic mass accurately. A common trap is thinking heavier isotopes react differently in precipitation tests.",
        guideRef: "Instrumental Methods of Analysis",
        difficulty: "challenge",
        hints: [
          "Do isotopes of magnesium have different chemical properties or identical chemical properties?",
          "What physical property differs between ²⁴Mg, ²⁵Mg and ²⁶Mg that mass spectrometry measures?",
        ],
        strategy: "Link identical chemical behaviour of isotopes to why mass-based instrumental analysis is essential.",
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
