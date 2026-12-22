import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

// ── PAPER 1 EXTRA (bm1-11 .. bm1-20) ────────────────────────────────────────
// Spread target: [3, 2, 2, 3] -> indices: 2, 0, 3, 1, 0, 3, 2, 1, 3, 0
const p1Extra: MCQ[] = [
  {
    id: "bio-plant-nutrition-bm1-11",
    question:
      "Which energy transfer takes place inside chloroplasts during photosynthesis?",
    options: [
      "Chemical energy in glucose is transferred into light energy",
      "Thermal energy from soil water is transferred into kinetic energy",
      "Light energy is transferred into chemical energy stored in glucose",
      "Kinetic energy of air is transferred into thermal energy in leaves",
    ],
    answerIndex: 2,
    explanation:
      "Chlorophyll traps light energy and transfers it to chemical potential energy stored in the bonds of glucose molecules. Reversing this direction describes energy release (respiration transfers chemical energy out of glucose, not into light), and photosynthesis does not convert thermal or wind kinetic energy into glucose.",
    hints: [
      "Think about the form of energy entering the leaf from sunlight.",
      "Where is that energy stored once glucose has been made?",
    ],
    difficulty: "warmup",
    guideRef: "The Photosynthesis Equation",
  },
  {
    id: "bio-plant-nutrition-bm1-12",
    question:
      "Which structural carbohydrate is synthesised from glucose to build strong plant cell walls?",
    options: ["Cellulose", "Sucrose", "Chlorophyll", "Glycogen"],
    answerIndex: 0,
    explanation:
      "Plants join glucose molecules to make cellulose, which forms tough cell walls needed for support and growth. A common confusion is mixing up cellulose with sucrose (the soluble transport sugar in phloem) or with glycogen (an animal storage polymer not made by plants).",
    hints: [
      "This polysaccharide is insoluble and gives plant cells their rigid shape.",
      "Do not confuse it with the transport sugar carried in the phloem.",
    ],
    difficulty: "warmup",
    guideRef: "Uses of Glucose and Role of Chlorophyll",
  },
  {
    id: "bio-plant-nutrition-bm1-13",
    question:
      "To build a concentrated energy store inside developing seeds, plants commonly convert glucose into which substances?",
    options: [
      "Mineral nitrate salts",
      "Gaseous carbon dioxide",
      "Liquid ethanol solutions",
      "Fats and oils",
    ],
    answerIndex: 3,
    explanation:
      "Plants convert glucose into fats and oils (lipids) to act as compact, energy-rich food stores inside seeds. Students sometimes wrongly pick mineral nitrate salts because seeds also need proteins, but nitrates are absorbed from the soil rather than made from glucose.",
    hints: [
      "Think of crops like sunflower seeds, olives or peanuts — what energy-rich store do they contain?",
      "It is one of the six main uses of glucose listed in plant nutrition.",
    ],
    difficulty: "core",
    guideRef: "Uses of Glucose and Role of Chlorophyll",
  },
  {
    id: "bio-plant-nutrition-bm1-14",
    question:
      "From the balanced equation 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, if a leaf uses 18 molecules of carbon dioxide in photosynthesis, what products are formed?",
    options: [
      "18 molecules of glucose and 18 molecules of oxygen",
      "3 molecules of glucose and 18 molecules of oxygen",
      "6 molecules of glucose and 18 molecules of oxygen",
      "3 molecules of glucose and 6 molecules of oxygen",
    ],
    answerIndex: 1,
    explanation:
      "The molar ratio CO₂ : C₆H₁₂O₆ : O₂ is 6 : 1 : 6. Using 18 CO₂ multiplies the equation by 3 (18 ÷ 6 = 3), forming 3 molecules of glucose and 3 × 6 = 18 molecules of oxygen. A common trap is forgetting to multiply oxygen by 3 as well, or assuming 18 CO₂ makes 18 glucose.",
    hints: [
      "How many molecules of CO₂ are needed to make just 1 molecule of glucose?",
      "Divide 18 by 6 to find the scale factor, then apply it to both products.",
    ],
    difficulty: "core",
    strategy: "scale every coefficient by the same factor",
    guideRef: "The Photosynthesis Equation",
  },
  {
    id: "bio-plant-nutrition-bm1-15",
    question:
      "Two identical green plants are illuminated at the same intensity: one under pure red light and the other under pure green light. How will their rates of photosynthesis compare?",
    options: [
      "The plant in red light photosynthesises much faster because chlorophyll absorbs red light and reflects green light",
      "The plant in green light photosynthesises much faster because green chlorophyll absorbs green wavelengths best",
      "Both plants photosynthesise at the exact same rate because light intensity is identical for both wavelengths",
      "Neither plant can photosynthesise at all because chlorophyll only responds to a mixture of all colours at once",
    ],
    answerIndex: 0,
    explanation:
      "Chlorophyll strongly absorbs red and blue light to drive photosynthesis, while reflecting most green light. Under pure green light very little energy is absorbed, so the rate is much lower. The classic misconception is assuming green chlorophyll absorbs green light — in reality it looks green because it reflects green.",
    hints: [
      "Which colours of light does chlorophyll actually absorb?",
      "Remember that the colour we see a leaf as is the light it reflects, not absorbs.",
    ],
    difficulty: "core",
    guideRef: "Uses of Glucose and Role of Chlorophyll",
  },
  {
    id: "bio-plant-nutrition-bm1-16",
    question:
      "In photosynthesis, why are carbon dioxide and water classified as reactants rather than conditions?",
    options: [
      "They act as enzymes that speed up the reaction without being altered",
      "They provide light energy above the arrow and leave the leaf unchanged",
      "They are produced at the end of the process and stored inside seeds",
      "Their atoms are chemically rearranged and built into glucose and oxygen",
    ],
    answerIndex: 3,
    explanation:
      "Reactants are starting chemical substances consumed during a reaction: the carbon, hydrogen and oxygen atoms from CO₂ and H₂O are rearranged to form glucose and oxygen. Students often confuse reactants with conditions (light energy and chlorophyll), which are required for the reaction to occur but are not chemically incorporated into the products.",
    hints: [
      "What happens to the atoms in CO₂ and H₂O during the reaction?",
      "Contrast starting chemicals with things written above or below the reaction arrow.",
    ],
    difficulty: "core",
    guideRef: "The Photosynthesis Equation",
  },
  {
    id: "bio-plant-nutrition-bm1-17",
    question:
      "Why must glucose be converted into sucrose rather than left as starch when carbohydrates are transported from leaves to growing roots?",
    options: [
      "Sucrose is insoluble in water so it stays locked inside root vacuoles",
      "Sucrose carries nitrogen atoms needed to assemble new cell walls",
      "Sucrose is soluble so it can travel dissolved in phloem sap, whereas starch is insoluble",
      "Sucrose passes through xylem vessels whereas starch can only move through stomata",
    ],
    answerIndex: 2,
    explanation:
      "Transport through phloem requires a soluble sugar that can dissolve in water and flow in phloem sap; sucrose serves this role, whereas starch is insoluble and designed to stay put as a local store. A common mistake is thinking transport happens in xylem (which carries water and mineral ions upward from roots).",
    hints: [
      "Can an insoluble solid dissolve and flow through transport tubes?",
      "Which vascular tissue carries sugars away from the leaf?",
    ],
    difficulty: "core",
    guideRef: "Uses of Glucose and Role of Chlorophyll",
  },
  {
    id: "bio-plant-nutrition-bm1-18",
    question:
      "A photosynthesising plant is supplied with carbon dioxide containing radioactive carbon-14 (¹⁴CO₂) for several hours in bright light. In which group of newly made substances could radioactive carbon be detected?",
    options: [
      "Oxygen gas, soil water and magnesium ions",
      "Glucose, starch, cellulose and plant proteins",
      "Oxygen gas, nitrate ions and water vapour",
      "Water molecules, xylem sap and mineral salts",
    ],
    answerIndex: 1,
    explanation:
      "Carbon from ¹⁴CO₂ is first fixed into glucose, which the plant then converts into starch, cellulose, sucrose, fats and — when combined with nitrate ions — amino acids and proteins. A frequent trap is including oxygen gas or water, neither of which contains any carbon atoms.",
    hints: [
      "Track where carbon atoms from CO₂ go first: into glucose.",
      "Eliminate any choice containing molecules that have no carbon atoms, such as water or oxygen gas.",
    ],
    difficulty: "challenge",
    strategy: "trace the element through metabolic pathways",
    guideRef: "Uses of Glucose and Role of Chlorophyll",
  },
  {
    id: "bio-plant-nutrition-bm1-19",
    question:
      "How many total hydrogen atoms are required in the reactants to make 4 molecules of glucose (C₆H₁₂O₆), and how many water molecules supply them?",
    options: [
      "12 hydrogen atoms supplied by 6 water molecules",
      "24 hydrogen atoms supplied by 12 water molecules",
      "48 hydrogen atoms supplied by 48 water molecules",
      "48 hydrogen atoms supplied by 24 water molecules",
    ],
    answerIndex: 3,
    explanation:
      "Each glucose molecule contains 12 hydrogen atoms, so 4 glucose molecules require 4 × 12 = 48 hydrogen atoms. Because every H₂O molecule supplies 2 hydrogen atoms, 48 ÷ 2 = 24 water molecules are needed (matching 4 × 6H₂O = 24H₂O). The main trap is forgetting that each water molecule holds 2 hydrogen atoms and answering 48 water molecules.",
    hints: [
      "Multiply the 12 hydrogen atoms in one glucose molecule by 4.",
      "Each H₂O molecule provides 2 hydrogen atoms, so divide the total hydrogen atoms by 2.",
    ],
    difficulty: "challenge",
    strategy: "count atoms element by element",
    guideRef: "The Photosynthesis Equation",
  },
  {
    id: "bio-plant-nutrition-bm1-20",
    question:
      "Just after sunrise on a warm spring morning, light intensity begins to rise from zero while CO₂ concentration and temperature stay steady. How does this affect glucose production?",
    options: [
      "Light intensity limits photosynthesis at first, so glucose production rises until CO₂ or temperature limits it",
      "Temperature limits photosynthesis even in total darkness, so glucose production stays flat all morning",
      "Glucose production starts at its maximum before sunrise and steadily falls as sunlight gets brighter",
      "Carbon dioxide limits photosynthesis immediately at zero light, so brighter sunlight never increases the rate",
    ],
    answerIndex: 0,
    explanation:
      "At very low light just after sunrise, light is in shortest supply and acts as the limiting factor, so increasing light boosts glucose production until another factor (CO₂ concentration or temperature) becomes limiting and the rate levels off. Thinking CO₂ or temperature limits the rate when light is near zero ignores which factor is actually scarcest.",
    hints: [
      "Right after sunrise, which of the three limiting factors is closest to zero?",
      "What eventually stops the rate from climbing forever as the morning becomes very bright?",
    ],
    difficulty: "challenge",
    strategy: "identify the limiting factor as conditions change",
    guideRef: "Limiting Factors of Photosynthesis",
  },
];

// ── PAPER 2 EXTRA (bm2-11 .. bm2-20) ────────────────────────────────────────
// Spread target: [3, 2, 3, 2] -> indices: 0, 2, 1, 3, 2, 0, 3, 1, 0, 2
const p2Extra: MCQ[] = [
  {
    id: "bio-plant-nutrition-bm2-11",
    question:
      "Which layer of a dicotyledonous leaf secretes the waterproof waxy cuticle covering the top surface?",
    options: [
      "Upper epidermis",
      "Palisade mesophyll",
      "Spongy mesophyll",
      "Vascular bundle",
    ],
    answerIndex: 0,
    explanation:
      "The upper epidermis is a single layer of transparent protective cells that produces and secretes the waxy cuticle directly above it. Students sometimes pick palisade mesophyll because it lies close to the top, but palisade cells are specialised for photosynthesis rather than secreting the outer cuticle.",
    hints: [
      "Which tissue sits directly underneath the upper waxy cuticle?",
      "These transparent cells form the outer skin of the leaf.",
    ],
    difficulty: "warmup",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-12",
    question:
      "Which sequence lists the tissues of a leaf cross-section in the correct order from the upper surface to the lower surface?",
    options: [
      "Upper epidermis → waxy cuticle → spongy mesophyll → palisade mesophyll → lower epidermis",
      "Waxy cuticle → palisade mesophyll → upper epidermis → lower epidermis → spongy mesophyll",
      "Waxy cuticle → upper epidermis → palisade mesophyll → spongy mesophyll → lower epidermis",
      "Lower epidermis → spongy mesophyll → palisade mesophyll → upper epidermis → waxy cuticle",
    ],
    answerIndex: 2,
    explanation:
      "From top to bottom, sunlight passes through the waxy cuticle and transparent upper epidermis into the tightly packed palisade mesophyll, then reaches the spongy mesophyll with its air spaces, and finally the lower epidermis containing most stomata. Swapping palisade and spongy layers or putting the cuticle beneath the epidermis are frequent diagram errors.",
    hints: [
      "The waterproof coating is on the very outside of the top surface.",
      "Which mesophyll layer sits closest to the sunlight near the top?",
    ],
    difficulty: "warmup",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-13",
    question:
      "Inside a leaf vein (vascular bundle), what is the primary function of the xylem vessels?",
    options: [
      "Carrying dissolved sucrose away from the leaf to the roots and fruits",
      "Delivering water and dissolved mineral ions from the roots to the leaf",
      "Absorbing carbon dioxide gas directly from the spongy mesophyll air spaces",
      "Storing insoluble starch grains made during bright daytime sunlight",
    ],
    answerIndex: 1,
    explanation:
      "Xylem vessels transport water (a reactant for photosynthesis) and dissolved mineral ions (such as nitrate and magnesium) up from the roots into the leaf cells. The most common trap is confusing xylem with phloem — remember phloem carries food (sucrose) away from leaves, while xylem brings water in.",
    hints: [
      "Vascular bundles contain two transport tissues: xylem and phloem.",
      "Think of the reactant that enters the plant through the roots, not the stomata.",
    ],
    difficulty: "core",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-14",
    question:
      "How does the thin structure of a leaf blade directly improve the rate of photosynthesis?",
    options: [
      "It prevents water vapour from ever evaporating through the lower stomata",
      "It increases the thickness of the waxy cuticle to reflect excess red light",
      "It eliminates the need for xylem vessels to carry water into the mesophyll",
      "It keeps diffusion distances short so CO₂ rapidly reaches photosynthesising cells",
    ],
    answerIndex: 3,
    explanation:
      "A thin lamina means carbon dioxide diffusing through stomata only travels a very short distance to reach every mesophyll cell, and light can penetrate all the way through the photosynthetic layers. Students sometimes think thinness blocks evaporation, when in fact a broad, thin surface would lose water quickly without a waxy cuticle and guard cells.",
    hints: [
      "How does distance affect the speed of gas diffusion?",
      "Consider how far CO₂ must travel from a stoma to a palisade cell.",
    ],
    difficulty: "core",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-15",
    question:
      "Why are palisade mesophyll cells shaped like tall, narrow vertical columns packed side by side beneath the upper epidermis?",
    options: [
      "To leave wide air spaces between them for rapid water vapour loss",
      "To act as hollow transport tubes carrying mineral ions down to the stem",
      "To pack many chloroplast-rich cells near the top surface to maximise light absorption",
      "To keep the upper epidermis opaque so sunlight cannot damage inner cells",
    ],
    answerIndex: 2,
    explanation:
      "Column-shaped cells packed vertically allow a high density of chloroplast-rich cells right beneath the sunlit upper surface, maximising light capture. Confusing palisade cells with spongy mesophyll (wide air spaces) or xylem (hollow transport tubes) mixes up the distinct jobs of leaf tissues.",
    hints: [
      "Think about how many upright cylinders fit into a given top surface area.",
      "What resource are cells near the top of the leaf designed to intercept?",
    ],
    difficulty: "core",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-16",
    question:
      "In complete darkness at night, what is the net direction of gas exchange between a green leaf and the surrounding air?",
    options: [
      "Net oxygen enters the leaf and net carbon dioxide leaves the leaf",
      "Net carbon dioxide enters the leaf and net oxygen leaves the leaf",
      "Both carbon dioxide and oxygen stop diffusing because all cellular processes pause",
      "Only nitrogen gas enters while glucose diffuses out through the stomata",
    ],
    answerIndex: 0,
    explanation:
      "In darkness, photosynthesis stops because there is no light energy, but aerobic respiration continues in all living plant cells — consuming oxygen and releasing carbon dioxide. A very common misconception is thinking plants stop respiring or that photosynthesis continues in the dark.",
    hints: [
      "Can photosynthesis take place without light?",
      "Which gas-exchanging process continues 24 hours a day in living cells?",
    ],
    difficulty: "core",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-17",
    question:
      "When a plant runs short of water on a hot, dry afternoon, how do guard cells respond to reduce further water loss?",
    options: [
      "They take in extra water by osmosis, become turgid and bow further outwards",
      "They dissolve their cellulose cell walls so the stomatal pore seals permanently",
      "They actively pump waxy cuticle across the spongy mesophyll air spaces",
      "They lose water by osmosis, become flaccid and close the stomatal pore",
    ],
    answerIndex: 3,
    explanation:
      "When water is scarce, guard cells lose water by osmosis, lose turgor pressure (becoming flaccid), and straighten together to close the stoma and conserve water. Students often reverse turgid and flaccid — remember turgid (full of water) bows outward to open the pore, whereas flaccid (limp) closes it.",
    hints: [
      "If guard cells open a stoma when they are full of water (turgid), what closes it?",
      "Think about what happens to cell turgor when water leaves by osmosis.",
    ],
    difficulty: "core",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-18",
    question:
      "A student coats the entire lower surface of a terrestrial leaf with waterproof petroleum jelly while leaving the upper surface untouched. Why does the leaf's rate of photosynthesis fall sharply in bright light?",
    options: [
      "The petroleum jelly blocks sunlight from penetrating the upper epidermis",
      "Most stomata are on the lower epidermis, so coating it blocks CO₂ diffusion into the leaf",
      "Water can no longer travel up the xylem vessels from the roots into the petiole",
      "Chlorophyll inside the palisade cells dissolves immediately into the petroleum jelly",
    ],
    answerIndex: 1,
    explanation:
      "In most terrestrial leaves, stomata are concentrated on the lower epidermis. Sealing the lower surface blocks carbon dioxide from diffusing into the spongy mesophyll air spaces, depriving chloroplasts of an essential reactant. Coating the underside does not block sunlight hitting the top surface or stop xylem water entering via the petiole.",
    hints: [
      "Where are the majority of stomata located on a typical land plant leaf?",
      "Which reactant enters the leaf through those pores?",
    ],
    difficulty: "challenge",
    strategy: "predict the effect of blocking a structure",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-19",
    question:
      "At dusk, a green leaf placed in dim light shows zero net intake of CO₂ and zero net release of O₂. Which statement accurately describes what is happening inside the leaf?",
    options: [
      "The rate of photosynthesis equals the rate of aerobic respiration, so their gas exchanges cancel out",
      "Both photosynthesis and aerobic respiration have completely stopped at this dim light level",
      "Respiration has stopped while photosynthesis runs at maximum speed using internal air only",
      "Guard cells have blocked oxygen movement while letting carbon dioxide diffuse freely in both directions",
    ],
    answerIndex: 0,
    explanation:
      "Zero net gas exchange does not mean both processes have stopped — living cells always respire. Instead, at this dim light intensity (the compensation point), the CO₂ produced by respiration is used at the exact same rate by photosynthesis, and the O₂ made by photosynthesis matches what respiration consumes.",
    hints: [
      "Remember that 'net exchange = 0' means inputs and outputs are balanced, not necessarily zero.",
      "Compare the gas exchanges of photosynthesis and aerobic respiration.",
    ],
    difficulty: "challenge",
    strategy: "balance competing rates",
    guideRef: "Leaf Structure and Adaptations",
  },
  {
    id: "bio-plant-nutrition-bm2-20",
    question:
      "Completely submerged aquatic leaves, such as those of pondweed, typically have no thick waxy cuticle and no stomata. How do they still carry out efficient gas exchange?",
    options: [
      "They absorb all their carbon dioxide through their roots from pond mud",
      "They generate their own carbon dioxide directly from dissolved magnesium ions",
      "Dissolved gases diffuse directly across their thin surfaces with no risk of drying out",
      "They trap pockets of sunlight inside xylem vessels to replace carbon dioxide",
    ],
    answerIndex: 2,
    explanation:
      "Because submerged plants are surrounded by water, they face no risk of desiccation and do not need a waterproof cuticle or stomata. Dissolved CO₂ and O₂ diffuse directly across their thin outer cell layers from the surrounding water. Assuming all plants must have stomata overlooks how structure matches environment.",
    hints: [
      "Why do land plants need a waterproof waxy cuticle in the first place?",
      "Without a thick waxy barrier, how can dissolved CO₂ enter thin submerged leaves?",
    ],
    difficulty: "challenge",
    strategy: "function follows environment",
    guideRef: "Leaf Structure and Adaptations",
  },
];

// ── PAPER 3 EXTRA (bm3-11 .. bm3-20) ────────────────────────────────────────
// Spread target: [2, 3, 2, 3] -> indices: 3, 1, 0, 2, 3, 1, 0, 3, 2, 1
const p3Extra: MCQ[] = [
  {
    id: "bio-plant-nutrition-bm3-11",
    question:
      "How does the overall shape of a rate-of-photosynthesis graph plotted against temperature differ from graphs plotted against light intensity or CO₂ concentration?",
    options: [
      "The temperature graph stays completely horizontal while light and CO₂ graphs fall steadily to zero",
      "The temperature graph rises in a straight line forever while light and CO₂ graphs rise then fall",
      "The temperature graph levels off into a flat plateau while light and CO₂ graphs drop sharply at high values",
      "The temperature graph rises to a peak at the optimum and then falls sharply, whereas light and CO₂ graphs plateau",
    ],
    answerIndex: 3,
    explanation:
      "Light intensity and CO₂ graphs rise and level off into a plateau once another factor becomes limiting. By contrast, a temperature graph rises to an optimum peak (~35–40 °C) and then drops steeply because high temperatures denature the enzymes controlling photosynthesis. Assuming temperature also forms a flat plateau is a frequent exam mistake.",
    hints: [
      "What happens to enzymes above 40 °C that does NOT happen at high CO₂ concentration?",
      "Look for the tell-tale rise-and-fall shape versus a flat plateau.",
    ],
    difficulty: "warmup",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-12",
    question:
      "On a graph of rate of photosynthesis against carbon dioxide concentration, what is the limiting factor along the steeply rising initial part of the curve?",
    options: [
      "Temperature, because enzymes are denaturing rapidly at low CO₂",
      "Carbon dioxide concentration, because increasing it directly increases the rate",
      "Light intensity, because no photons can reach chlorophyll at low CO₂",
      "Oxygen concentration, because oxygen is needed to start the reaction",
    ],
    answerIndex: 1,
    explanation:
      "Whenever changing the variable plotted on the horizontal axis causes the rate to increase, that plotted variable is the limiting factor. Here, increasing CO₂ raises the rate along the rising section, proving CO₂ is limiting. Students often confuse the rising section with the plateau, where a different factor takes over.",
    hints: [
      "Ask yourself: does changing the variable on the x-axis change the rate here?",
      "A rising slope means the factor on the x-axis is still the bottleneck.",
    ],
    difficulty: "warmup",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-13",
    question:
      "In a pondweed investigation, a lamp is moved from 10 cm away from the plant to 30 cm away. According to the inverse-square law, how does the light intensity reaching the pondweed change?",
    options: [
      "It decreases to one-ninth of its original intensity",
      "It decreases to one-third of its original intensity",
      "It decreases to one-sixth of its original intensity",
      "It increases to nine times its original intensity",
    ],
    answerIndex: 0,
    explanation:
      "Light intensity is proportional to 1/distance². Increasing the distance from 10 cm to 30 cm triples the distance (×3), so the light intensity falls to 1/3² = 1/9 of its original value. Answering one-third is the classic trap of forgetting to square the distance factor.",
    hints: [
      "By what factor did the distance increase from 10 cm to 30 cm?",
      "Apply light intensity ∝ 1/distance² — remember to square the factor.",
    ],
    difficulty: "core",
    strategy: "apply the inverse-square law",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-14",
    question:
      "A pondweed shoot placed 40 cm from a lamp produces 4 oxygen bubbles per minute. If the lamp is moved closer to 20 cm and light intensity remains the only limiting factor, what rate is predicted by the inverse-square law?",
    options: [
      "2 bubbles per minute",
      "8 bubbles per minute",
      "16 bubbles per minute",
      "32 bubbles per minute",
    ],
    answerIndex: 2,
    explanation:
      "Halving the distance from 40 cm to 20 cm multiplies the light intensity by 2² = 4 (since intensity ∝ 1/distance²). With light as the only limiting factor, the bubble rate quadruples from 4 to 4 × 4 = 16 bubbles per minute. Choosing 8 bubbles per minute comes from mistakenly doubling instead of quadrupling.",
    hints: [
      "Moving the lamp from 40 cm to 20 cm halves the distance — does light intensity increase or decrease?",
      "Because intensity ∝ 1/distance², halving distance multiplies intensity by 2² = 4.",
    ],
    difficulty: "core",
    strategy: "apply the inverse-square law",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-15",
    question:
      "Why does a student dissolve sodium hydrogencarbonate (NaHCO₃) in the water when investigating the effect of light intensity on the rate of photosynthesis in pondweed?",
    options: [
      "To absorb all carbon dioxide from the water so only light drives the reaction",
      "To denature respiration enzymes so the pondweed stops using oxygen",
      "To keep the water temperature below 10 °C throughout the experiment",
      "To supply plenty of dissolved CO₂ so CO₂ does not become a limiting factor",
    ],
    answerIndex: 3,
    explanation:
      "Sodium hydrogencarbonate releases dissolved CO₂ into the water, ensuring CO₂ is in excess so that light intensity is the only factor limiting the rate as lamp distance changes. A common slip is confusing sodium hydrogencarbonate (which supplies CO₂) with sodium hydroxide (which absorbs CO₂).",
    hints: [
      "What chemical does sodium hydrogencarbonate release when dissolved in water?",
      "Remember not to confuse sodium hydrogencarbonate (NaHCO₃) with sodium hydroxide (NaOH).",
    ],
    difficulty: "core",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-16",
    question:
      "When varying lamp distance in a pondweed practical, a transparent glass tank filled with water is often placed between the lamp and the pondweed beaker. Why is this water tank used?",
    options: [
      "To magnify the light intensity so the inverse-square law no longer applies",
      "To absorb heat from the lamp so water temperature remains a controlled variable",
      "To filter out red and blue wavelengths while letting green light pass through",
      "To provide extra carbon dioxide bubbles directly into the pondweed beaker",
    ],
    answerIndex: 1,
    explanation:
      "An electric lamp radiates heat as well as light, which would warm the pondweed more at closer distances and confound the results. A transparent water tank acts as a heat shield — letting light pass through while absorbing heat so temperature stays constant. If it did filter out red and blue light, photosynthesis would almost stop.",
    hints: [
      "Besides light, what else does a lamp emit when it is placed very close to a beaker?",
      "Which other limiting factor must be kept constant during a light-intensity test?",
    ],
    difficulty: "core",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-17",
    question:
      "Three curves of photosynthesis rate against light intensity are plotted: Curve P (15 °C, 0.04% CO₂), Curve Q (25 °C, 0.04% CO₂) and Curve R (25 °C, 0.4% CO₂). At very low light intensities, all three curves overlap on the same line. Why?",
    options: [
      "Light intensity is the limiting factor for all three setups, so extra heat or CO₂ has no effect",
      "Enzymes are completely denatured at low light intensities regardless of temperature or CO₂",
      "Carbon dioxide cannot dissolve into leaves until light intensity exceeds the plateau point",
      "All three setups have reached their maximum possible rate of photosynthesis at low light",
    ],
    answerIndex: 0,
    explanation:
      "At very low light intensities, light is the bottleneck limiting all three curves equally. Because only increasing the limiting factor raises the rate, higher temperature (Q) or higher CO₂ (R) makes no difference until light intensity becomes high enough for those factors to matter. Thinking enzymes are denatured at low light confuses light intensity with overheating.",
    hints: [
      "If changing temperature and CO₂ produces NO difference in rate, can either of them be limiting?",
      "Look at the variable on the x-axis at the far left of the graph.",
    ],
    difficulty: "core",
    strategy: "read overlapping regions of multi-curve graphs",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-18",
    question:
      "Using the same three curves of rate against light intensity — Curve P (15 °C, 0.04% CO₂), Curve Q (25 °C, 0.04% CO₂) and Curve R (25 °C, 0.4% CO₂) — Curve Q plateaus higher than Curve P, and Curve R plateaus much higher than Curve Q. Which factor limits Curve P on its plateau?",
    options: [
      "Light intensity, because the curve is still climbing steeply on the plateau",
      "Oxygen concentration, because oxygen builds up faster at 15 °C than at 25 °C",
      "Chlorophyll concentration, because 15 °C leaves have fewer palisade cells",
      "Temperature, because raising temperature from 15 °C to 25 °C at the same CO₂ lifts the plateau",
    ],
    answerIndex: 3,
    explanation:
      "Compare Curve P (15 °C, 0.04% CO₂) and Curve Q (25 °C, 0.04% CO₂): CO₂ is identical, yet raising temperature increases the plateau height, proving temperature was limiting Curve P. (On Curve Q's plateau, raising CO₂ to 0.4% lifts it to Curve R, showing CO₂ limited Curve Q.) Jumping straight to CO₂ for Curve P misses the step-by-step comparison.",
    hints: [
      "Compare Curve P with the curve that differs from P in ONLY one condition.",
      "Curve P and Curve Q have the exact same CO₂ level (0.04%) — what changed between them?",
    ],
    difficulty: "challenge",
    strategy: "compare two curves differing in one variable",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-19",
    question:
      "Why might a commercial greenhouse grower lose money by burning extra fuel to heat a glasshouse from 22 °C to 32 °C during a very dull, overcast winter day?",
    options: [
      "Enzymes in all crop plants immediately denature as soon as temperature exceeds 22 °C",
      "Heating removes all carbon dioxide from greenhouse air so photosynthesis drops to zero",
      "Low light intensity is limiting photosynthesis, so extra heating adds cost without raising yield",
      "Plants cannot absorb water through their roots whenever the air is warmer than 25 °C",
    ],
    answerIndex: 2,
    explanation:
      "On a dull winter day, low light intensity is the limiting factor. Raising temperature further cannot increase photosynthesis while light is the bottleneck, so the grower wastes heating money (and faster respiration can even use up more glucose). Remembering that optimum enzyme temperature is around 35–40 °C rules out denaturation at 22 °C.",
    hints: [
      "Which limiting factor is in shortest supply on a dull, overcast winter day?",
      "What happens to photosynthesis when you increase a non-limiting factor?",
    ],
    difficulty: "challenge",
    strategy: "apply limiting factors to greenhouse economics",
    guideRef: "Limiting Factors of Photosynthesis",
  },
  {
    id: "bio-plant-nutrition-bm3-20",
    question:
      "An aquatic plant at 25 °C produces 1.8 cm³ of oxygen in 6 minutes. After excess NaHCO₃ is added, it produces 3.6 cm³ in 6 minutes. When light intensity is then doubled, it still produces 3.6 cm³ in 6 minutes. What is the new rate, and which factor is now limiting?",
    options: [
      "0.3 cm³/min, and light intensity is now limiting",
      "0.6 cm³/min, and temperature is now limiting",
      "0.6 cm³/min, and carbon dioxide is still limiting",
      "3.6 cm³/min, and light intensity is now limiting",
    ],
    answerIndex: 1,
    explanation:
      "After adding NaHCO₃, the rate is 3.6 cm³ ÷ 6 min = 0.6 cm³/min (double the initial 0.3 cm³/min, showing CO₂ was initially limiting). Because excess CO₂ is now present and doubling light intensity produced no further rise, neither CO₂ nor light is limiting — leaving temperature as the limiting factor. Forgetting to divide by 6 minutes gives the trap answer 3.6 cm³/min.",
    hints: [
      "First calculate the rate per minute: divide 3.6 cm³ by 6 minutes.",
      "CO₂ is in excess and doubling light had no effect — which of the three main limiting factors remains?",
    ],
    difficulty: "challenge",
    strategy: "calculate rate then eliminate non-limiting factors",
    guideRef: "Limiting Factors of Photosynthesis",
  },
];

// ── PAPER 4 EXTRA (bm4-11 .. bm4-20) ────────────────────────────────────────
// Spread target: [2, 3, 3, 2] -> indices: 1, 3, 2, 0, 1, 2, 3, 0, 2, 1
const p4Extra: MCQ[] = [
  {
    id: "bio-plant-nutrition-bm4-11",
    question:
      "In the leaf starch test, why is the picked leaf dipped briefly in boiling water before being placed into hot ethanol?",
    options: [
      "To dissolve out all the green chlorophyll before ethanol is added",
      "To kill the leaf cells to stop enzyme activity and soften the cell walls",
      "To convert soluble glucose into insoluble blue-black starch molecules",
      "To supply extra oxygen gas so the iodine reaction happens faster",
    ],
    answerIndex: 1,
    explanation:
      "Dipping the leaf in boiling water kills the cells (halting enzyme reactions that could break down starch) and breaks membranes while softening cell walls so ethanol and iodine can enter easily. Students often mix this up with the hot ethanol step, which is the step that actually dissolves out the green chlorophyll.",
    hints: [
      "Think about what enzymes inside a living leaf might still do to starch after picking.",
      "Remember that ethanol — not water — dissolves green chlorophyll.",
    ],
    difficulty: "warmup",
    guideRef: "Experiments: Testing for Starch and Controlled Investigations",
  },
  {
    id: "bio-plant-nutrition-bm4-12",
    question:
      "After a leaf is decolourised in hot ethanol during a starch test, why is it rinsed in water before adding iodine solution?",
    options: [
      "To reintroduce green chlorophyll so the leaf returns to its normal colour",
      "To destarch the leaf by washing away any starch produced in the light",
      "To make the ethanol boil more rapidly on the white spotting tile",
      "To soften the brittle leaf and wash off ethanol before adding iodine",
    ],
    answerIndex: 3,
    explanation:
      "Hot ethanol leaves the leaf stiff and brittle; rinsing it in water washes off excess ethanol and softens the tissue so it spreads flat on a tile and absorbs iodine solution evenly. Starch is insoluble, so water cannot wash starch out of the cells.",
    hints: [
      "What does a leaf feel like immediately after coming out of hot ethanol?",
      "Is starch soluble in cold water?",
    ],
    difficulty: "warmup",
    guideRef: "Experiments: Testing for Starch and Controlled Investigations",
  },
  {
    id: "bio-plant-nutrition-bm4-13",
    question:
      "Why do biologists test leaves for starch with iodine solution rather than testing directly for glucose after a photosynthesis experiment?",
    options: [
      "Glucose is never made during photosynthesis; chloroplasts synthesise starch directly",
      "Iodine solution turns blue-black only when mixed with soluble glucose and sucrose",
      "Glucose is quickly stored as insoluble starch, whose coiled molecules turn iodine blue-black",
      "Starch evaporates into the air spaces so it can be tested without boiling the leaf",
    ],
    answerIndex: 2,
    explanation:
      "Photosynthesis produces glucose, which is rapidly converted into insoluble starch granules stored right inside the photosynthesising cells. Iodine fits into the helical coils of starch to form a clear blue-black complex, whereas glucose and sucrose lack these coils and do not give a blue-black iodine colour.",
    hints: [
      "What happens to excess glucose shortly after it is produced in a sunlit leaf?",
      "Which carbohydrate gives a blue-black colour with iodine solution?",
    ],
    difficulty: "core",
    guideRef: "Experiments: Testing for Starch and Controlled Investigations",
  },
  {
    id: "bio-plant-nutrition-bm4-14",
    question:
      "In an experiment showing that CO₂ is needed for photosynthesis, a destarched leaf is sealed inside a transparent flask containing sodium hydroxide solution. What is the best control setup?",
    options: [
      "An identical destarched leaf in an identical sealed flask containing water instead of sodium hydroxide, in the same light",
      "A non-destarched variegated leaf placed in a dark cupboard without any flask or liquid inside",
      "An identical leaf sealed in a flask with twice as much sodium hydroxide and wrapped in opaque black foil",
      "A boiled leaf dipped in ethanol and placed in an open beaker containing sodium hydroxide in bright light",
    ],
    answerIndex: 0,
    explanation:
      "A valid control changes ONLY the variable being tested (presence of CO₂). Using an identical destarched leaf in an identical sealed flask with plain water instead of NaOH keeps light, temperature, enclosure and humidity matched while leaving CO₂ available. Wrapping the control in foil or skipping destarching would introduce extra uncontrolled variables.",
    hints: [
      "A control should differ from the experimental setup in only ONE variable.",
      "What harmless liquid can occupy the same space as NaOH without absorbing CO₂?",
    ],
    difficulty: "core",
    strategy: "change only one variable in the control",
    guideRef: "Experiments: Testing for Starch and Controlled Investigations",
  },
  {
    id: "bio-plant-nutrition-bm4-15",
    question:
      "A student forgets to destarch a sunlit potted plant before covering half of one leaf with opaque foil for 6 hours in bright light. After the starch test, BOTH halves of the leaf turn blue-black. Why?",
    options: [
      "Opaque foil reflects light underneath itself so the covered half still photosynthesised",
      "Pre-existing starch made before the experiment remained in the covered half",
      "Boiling water converted the cellulose cell walls in the covered half into starch",
      "Iodine solution turns any plant leaf blue-black whenever foil touches the epidermis",
    ],
    answerIndex: 1,
    explanation:
      "Without destarching in darkness for 24–48 hours beforehand, starch formed prior to the experiment is still present in the covered section, producing a false-positive blue-black result. Boiling water does not turn cellulose into starch, and opaque foil blocks light rather than reflecting it underneath.",
    hints: [
      "What is the exact purpose of keeping the plant in darkness for 24–48 hours first?",
      "Could starch already have been inside the leaf before the foil was attached?",
    ],
    difficulty: "core",
    guideRef: "Experiments: Testing for Starch and Controlled Investigations",
  },
  {
    id: "bio-plant-nutrition-bm4-16",
    question:
      "Why are magnesium ions (Mg²⁺) specifically essential for a plant to maintain healthy green leaves?",
    options: [
      "Magnesium supplies the nitrogen atoms needed in every amino acid and protein",
      "Magnesium forms the waterproof waxy cuticle on the upper epidermis",
      "Magnesium is the central atom required to build each chlorophyll molecule",
      "Magnesium reacts with iodine inside chloroplasts to trap blue light",
    ],
    answerIndex: 2,
    explanation:
      "A magnesium ion sits at the centre of every chlorophyll molecule, so without magnesium the leaf cannot synthesise chlorophyll and turns yellow (chlorosis). Students regularly swap the roles of magnesium and nitrate — remember nitrate supplies nitrogen for amino acids and proteins, while magnesium builds chlorophyll.",
    hints: [
      "Which green pigment cannot be made when magnesium is missing?",
      "Do not confuse magnesium's role with nitrate's role in protein synthesis.",
    ],
    difficulty: "core",
    guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
  },
  {
    id: "bio-plant-nutrition-bm4-17",
    question:
      "Which ion formula correctly represents the mineral ion absorbed by plant roots to supply nitrogen for making amino acids?",
    options: ["Mg²⁺", "CO₃²⁻", "SO₄²⁻", "NO₃⁻"],
    answerIndex: 3,
    explanation:
      "Nitrate ions have the formula NO₃⁻ and provide the nitrogen atoms needed to combine with glucose-derived molecules to form amino acids and proteins. Mg²⁺ is the magnesium ion (for chlorophyll), while CO₃²⁻ (carbonate) and SO₄²⁻ (sulfate) contain no nitrogen.",
    hints: [
      "Look for the formula containing the symbol for nitrogen (N).",
      "Nitrate ions carry a single negative charge.",
    ],
    difficulty: "core",
    guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
  },
  {
    id: "bio-plant-nutrition-bm4-18",
    question:
      "In a nitrate-deficient plant, why does yellowing (chlorosis) usually show up first in the older lower leaves rather than the newest young leaves?",
    options: [
      "The plant mobilises scarce nitrogen from older leaves and moves it to younger growing tissue",
      "Older leaves never contain any chloroplasts even when soil nitrate levels are high",
      "Younger leaves absorb nitrate gas directly from the air through their open stomata",
      "Roots deliver nitrate ions exclusively to the waxy cuticle of the youngest shoot tips",
    ],
    answerIndex: 0,
    explanation:
      "When nitrate is scarce, the plant breaks down nitrogen-containing molecules in older leaves and transports that nitrogen to support new growth in younger leaves, causing the older leaves to yellow first. Leaves do not absorb nitrate gas from the air — nitrate ions are absorbed from soil solution by roots.",
    hints: [
      "If nitrogen is in short supply, which parts of the plant does the plant prioritise?",
      "Where can the plant recycle nitrogen from when soil supplies run low?",
    ],
    difficulty: "core",
    guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
  },
  {
    id: "bio-plant-nutrition-bm4-19",
    question:
      "A potted plant is kept in waterlogged soil that contains plenty of dissolved nitrate ions, yet very little oxygen reaches the roots. Over several weeks, the plant becomes stunted with yellow older leaves. Why?",
    options: [
      "Nitrate ions can only dissolve in air pockets, not in liquid soil water",
      "Waterlogged roots carry out too much photosynthesis and block the xylem vessels",
      "Lack of oxygen reduces root aerobic respiration, limiting ATP needed for active transport of nitrate ions",
      "Excess water forces nitrate ions to diffuse rapidly out through the waxy cuticle of the leaves",
    ],
    answerIndex: 2,
    explanation:
      "Root cells absorb nitrate ions against a concentration gradient by active transport, which requires ATP released by aerobic respiration. In oxygen-poor waterlogged soil, aerobic respiration slows sharply, so too little ATP is available to pump nitrate ions in — causing nitrate deficiency despite plenty of nitrate in the soil water.",
    hints: [
      "By which transport process do roots absorb mineral ions against a concentration gradient?",
      "What does active transport require, and why does lack of oxygen disrupt it?",
    ],
    difficulty: "challenge",
    strategy: "link respiration to active transport",
    guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
  },
  {
    id: "bio-plant-nutrition-bm4-20",
    question:
      "A destarched variegated leaf (green centre, white margin) has its left half covered with opaque black foil and is left in bright light for 6 hours. After a starch test, which region turns blue-black?",
    options: [
      "Both the covered and uncovered green regions turn blue-black, while white regions stay orange-brown",
      "Only the uncovered green region turns blue-black; all other three regions remain orange-brown",
      "The entire uncovered half (both green and white regions) turns blue-black; the covered half stays orange-brown",
      "Only the covered white region turns blue-black because it was protected from strong sunlight",
    ],
    answerIndex: 1,
    explanation:
      "Photosynthesis requires BOTH light and chlorophyll simultaneously. Only the uncovered green region receives light AND contains chlorophyll, so only it produces starch and turns blue-black. The covered green region lacks light, the uncovered white region lacks chlorophyll, and the covered white region lacks both — so all three stay orange-brown.",
    hints: [
      "Check both required conditions (light AND chlorophyll) for each of the four regions.",
      "If either light OR chlorophyll is missing, can starch be formed?",
    ],
    difficulty: "challenge",
    strategy: "test multiple required conditions on a grid",
    guideRef: "Experiments: Testing for Starch and Controlled Investigations",
  },
];

// ── PAPER 5 (bm5-01 .. bm5-20) ──────────────────────────────────────────────
// Spread: EXACTLY [5, 5, 5, 5] -> indices:
// 2, 0, 3, 1, 0, 2, 3, 1, 2, 0, 1, 3, 0, 2, 3, 1, 0, 2, 3, 1
const paper5: Paper<MCQ> = {
  id: "bio-plant-nutrition-bankmcq-5",
  title: "Question Bank — MCQ Paper 5",
  description:
    "Applied plant nutrition: biochemical pathways, leaf adaptations, rate calculations and controlled practicals.",
  questions: [
    {
      id: "bio-plant-nutrition-bm5-01",
      question:
        "Which chemical element is present in both water (H₂O) and glucose (C₆H₁₂O₆), but is NOT present in carbon dioxide (CO₂)?",
      options: ["Carbon", "Oxygen", "Hydrogen", "Nitrogen"],
      answerIndex: 2,
      explanation:
        "Glucose (C₆H₁₂O₆) contains carbon, hydrogen and oxygen. Carbon dioxide (CO₂) supplies carbon and oxygen, whereas water (H₂O) is the sole source of the 12 hydrogen atoms in glucose. Nitrogen is not present in any of these three formulas (it enters plants via nitrate ions).",
      hints: [
        "Write out the chemical elements in CO₂, H₂O and C₆H₁₂O₆.",
        "Which element appears in H₂O and C₆H₁₂O₆ only?",
      ],
      difficulty: "warmup",
      guideRef: "The Photosynthesis Equation",
    },
    {
      id: "bio-plant-nutrition-bm5-02",
      question:
        "Inside which organelle of a leaf mesophyll cell is the green pigment chlorophyll located?",
      options: ["Chloroplast", "Nucleus", "Vacuole", "Mitochondrion"],
      answerIndex: 0,
      explanation:
        "Chlorophyll is contained inside chloroplasts, which are most abundant in palisade mesophyll cells and serve as the site of photosynthesis. Students sometimes confuse chloroplasts with mitochondria, which are the site of aerobic respiration rather than photosynthesis.",
      hints: [
        "This organelle is green and abundant in palisade cells.",
        "Do not confuse the organelle of photosynthesis with the organelle of respiration.",
      ],
      difficulty: "warmup",
      guideRef: "Uses of Glucose and Role of Chlorophyll",
    },
    {
      id: "bio-plant-nutrition-bm5-03",
      question:
        "Which pair of specialised cells surrounds each stomatal pore and changes shape to regulate gas exchange and water loss?",
      options: [
        "Palisade cells",
        "Xylem vessels",
        "Root hair cells",
        "Guard cells",
      ],
      answerIndex: 3,
      explanation:
        "A pair of guard cells flanks every stomatal pore on the epidermis; by gaining or losing water by osmosis, they become turgid or flaccid and open or close the stoma. Palisade cells carry out photosynthesis, xylem transports water, and root hair cells absorb water and minerals from soil.",
      hints: [
        "These paired cells sit on the epidermis right beside each pore.",
        "They become turgid to open the pore and flaccid to close it.",
      ],
      difficulty: "warmup",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm5-04",
      question:
        "What biological term describes the yellowing of plant leaves caused by a lack of chlorophyll?",
      options: ["Osmosis", "Chlorosis", "Denaturation", "Transpiration"],
      answerIndex: 1,
      explanation:
        "Chlorosis is the yellowing of leaves resulting from insufficient chlorophyll, seen in both magnesium deficiency and nitrate deficiency. Denaturation refers to enzymes losing their active-site shape at high temperatures, while osmosis and transpiration describe water movement.",
      hints: [
        "Notice the prefix 'chlor-', shared with chlorophyll and chloroplast.",
        "It is the key symptom of both magnesium and nitrate deficiency.",
      ],
      difficulty: "warmup",
      guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
    },
    {
      id: "bio-plant-nutrition-bm5-05",
      question:
        "A student writes the symbol equation for photosynthesis as CO₂ + H₂O → C₆H₁₂O₆ + O₂. Why is this equation chemically invalid?",
      options: [
        "The numbers of carbon, hydrogen and oxygen atoms are unequal on the two sides",
        "Carbon dioxide and water should be placed on the product side of the arrow",
        "The chemical formula of glucose should be written as C₁₂H₆O₆ instead",
        "Chlorophyll and light energy must be added as chemical reactants on the left",
      ],
      answerIndex: 0,
      explanation:
        "Atoms are conserved in chemical reactions and cannot be created or destroyed; the unbalanced equation shows only 1 C, 2 H and 3 O on the left versus 6 C, 12 H and 8 O on the right, so coefficients of 6 are needed before CO₂, H₂O and O₂. Putting light and chlorophyll as reactants is a common trap — they are conditions written above or below the arrow.",
      hints: [
        "Count the carbon, hydrogen and oxygen atoms on each side of the arrow.",
        "Remember that chemical reactions rearrange atoms without creating or destroying them.",
      ],
      difficulty: "core",
      guideRef: "The Photosynthesis Equation",
    },
    {
      id: "bio-plant-nutrition-bm5-06",
      question:
        "A rapidly growing seedling needs to build many new cell walls and synthesise new enzymes for cell division. Which two products derived from glucose are most directly needed?",
      options: [
        "Insoluble starch for new cell walls and stored seed oils for enzymes",
        "Soluble sucrose for new cell walls and gaseous oxygen for enzymes",
        "Cellulose for new cell walls and proteins (from amino acids) for enzymes",
        "Green chlorophyll for new cell walls and carbon dioxide for enzymes",
      ],
      answerIndex: 2,
      explanation:
        "Glucose is converted into cellulose to construct plant cell walls and combined with nitrate ions to make amino acids, which are assembled into proteins including enzymes. Confusing starch (storage) or sucrose (transport) with structural cellulose is a common error.",
      hints: [
        "Which carbohydrate polymer forms plant cell walls?",
        "What class of biological molecules are enzymes made of?",
      ],
      difficulty: "core",
      guideRef: "Uses of Glucose and Role of Chlorophyll",
    },
    {
      id: "bio-plant-nutrition-bm5-07",
      question:
        "What osmotic problem would occur if a plant cell stored large amounts of dissolved glucose instead of converting it into insoluble starch?",
      options: [
        "The cell would lose all its water by osmosis and shrink away from its cell wall",
        "The cell's water potential would rise above pure water, stopping xylem flow",
        "Glucose would diffuse out through the waxy cuticle and evaporate into the air",
        "The cell's water potential would drop sharply, drawing excess water in by osmosis",
      ],
      answerIndex: 3,
      explanation:
        "Because glucose is soluble, a high concentration inside a cell lowers its water potential, causing excessive water to enter by osmosis and disrupting the cell's water balance. Converting glucose into insoluble starch avoids changing water potential. Reversing the direction of osmosis (thinking soluble sugar makes water leave) is a common trap.",
      hints: [
        "Does dissolving more solute in a cell raise or lower its water potential?",
        "Water moves by osmosis from higher water potential to lower water potential.",
      ],
      difficulty: "core",
      guideRef: "Uses of Glucose and Role of Chlorophyll",
    },
    {
      id: "bio-plant-nutrition-bm5-08",
      question:
        "A water lily has broad leaves that float flat on the surface of a pond. Where are most of its stomata located, and why?",
      options: [
        "On the lower epidermis, because stomata always face downwards regardless of habitat",
        "On the upper epidermis, because only the upper surface is exposed to air for gas exchange",
        "Inside the palisade layer, because floating leaves do not have an upper or lower epidermis",
        "Along the submerged stem only, because sunlight destroys open guard cells",
      ],
      answerIndex: 1,
      explanation:
        "Unlike land plants (whose stomata sit mostly on the shaded lower epidermis to reduce water loss), a floating water lily has its lower surface resting on water. Placing stomata on the upper epidermis allows direct exchange of CO₂ and O₂ with the air above. Blindly memorising 'stomata are always on the lower epidermis' leads to error here.",
      hints: [
        "Which surface of a floating lily pad is actually in contact with the air?",
        "Remember why stomata exist: to exchange gases with air.",
      ],
      difficulty: "core",
      strategy: "adapt general rules to a specific habitat",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm5-09",
      question:
        "Which pathway correctly describes how a carbon dioxide molecule travels from the atmosphere to a chloroplast inside a palisade cell?",
      options: [
        "Waxy cuticle → upper epidermis → xylem vessel → palisade chloroplast",
        "Root hair cell → xylem vessel → leaf vein → palisade chloroplast",
        "Stoma → spongy mesophyll air spaces → diffuses into palisade cell and chloroplast",
        "Phloem tube → lower epidermis → waxy cuticle → palisade chloroplast",
      ],
      answerIndex: 2,
      explanation:
        "CO₂ diffuses from the outside air through an open stoma into the interconnecting air spaces of the spongy mesophyll, then diffuses across the moist cell wall and membrane of a palisade cell into its chloroplasts. CO₂ cannot cross the waterproof waxy cuticle and does not enter through roots or xylem.",
      hints: [
        "Start at the pore on the lower epidermis where gases enter the leaf.",
        "Which airy tissue allows CO₂ to move rapidly up towards the palisade cells?",
      ],
      difficulty: "core",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm5-10",
      question:
        "Why does a leaf contain an extensive branching network of veins (vascular bundles) running throughout the blade?",
      options: [
        "To deliver water close to every mesophyll cell via xylem and export sucrose via phloem",
        "To pump oxygen gas out of the spongy mesophyll and into the roots for photosynthesis",
        "To replace the waxy cuticle on the lower epidermis with a waterproof layer of starch",
        "To shade the palisade mesophyll cells so that red and blue light cannot reach them",
      ],
      answerIndex: 0,
      explanation:
        "Branching veins bring xylem vessels close to every photosynthesising cell to supply water and mineral ions, while phloem carries dissolved sucrose away from the leaf to other parts of the plant (and the veins also help support the flat blade). Roots do not photosynthesise, and veins do not pump oxygen.",
      hints: [
        "Name the two transport tissues inside every leaf vein.",
        "What does each tissue bring to or carry away from leaf cells?",
      ],
      difficulty: "core",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm5-11",
      question:
        "During a pondweed investigation under steady light, a student counts 168 oxygen bubbles over 4 minutes. What is the mean rate of bubble production per minute?",
      options: [
        "21 bubbles per minute",
        "42 bubbles per minute",
        "84 bubbles per minute",
        "672 bubbles per minute",
      ],
      answerIndex: 1,
      explanation:
        "Rate per minute = total bubbles ÷ time in minutes = 168 ÷ 4 = 42 bubbles per minute. Multiplying 168 × 4 = 672 is a common arithmetic slip, while 84 divides by 2 instead of 4.",
      hints: [
        "To find a rate per minute, divide the total number of bubbles by the number of minutes.",
        "Compute 168 ÷ 4.",
      ],
      difficulty: "core",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm5-12",
      question:
        "In an aquatic plant photosynthesis practical, why is measuring the volume of oxygen collected in a gas syringe more accurate than counting bubbles?",
      options: [
        "A gas syringe converts carbon dioxide bubbles into pure oxygen before measuring",
        "Counting bubbles measures the rate of respiration rather than photosynthesis",
        "A gas syringe keeps light intensity constant even when the lamp distance changes",
        "Bubbles can vary in size and may emerge too quickly to count reliably",
      ],
      answerIndex: 3,
      explanation:
        "Oxygen bubbles released from a cut pondweed stem do not all have the same volume, and at high rates they emerge so fast that some are missed. Collecting the gas in a calibrated syringe or inverted measuring cylinder directly measures true volume. Both methods track oxygen produced by photosynthesis, not respiration.",
      hints: [
        "Are every two bubbles coming from a cut plant stem guaranteed to hold the same amount of gas?",
        "What happens to bubble counting when photosynthesis becomes very rapid?",
      ],
      difficulty: "core",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm5-13",
      question:
        "A student plots rate of photosynthesis against light intensity at 10 °C and 0.04% CO₂; the curve plateaus at 15 arbitrary units. When the experiment is repeated at 25 °C and 0.04% CO₂, the curve STILL plateaus at 15 arbitrary units. What was limiting at the plateau?",
      options: [
        "Carbon dioxide concentration, because raising temperature did not lift the plateau",
        "Temperature, because enzymes were already denatured at 10 °C",
        "Light intensity, because increasing light intensity lifts any horizontal plateau",
        "Water supply, because raising temperature to 25 °C removed all water from the leaf",
      ],
      answerIndex: 0,
      explanation:
        "On a light-intensity plateau, light is no longer limiting. Because raising temperature from 10 °C to 25 °C failed to increase the plateau height above 15 units, temperature was NOT the bottleneck either — confirming that carbon dioxide concentration (at 0.04%) was the limiting factor. Enzymes are not denatured at 10 °C.",
      hints: [
        "Light is already ruled out on a flat light-intensity plateau.",
        "Temperature was increased from 10 °C to 25 °C with zero increase in rate — what does that tell you?",
      ],
      difficulty: "core",
      strategy: "eliminate non-limiting factors systematically",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm5-14",
      question:
        "Before placing a boiling tube of ethanol into a hot water bath during a leaf starch test, why must the Bunsen burner flame be turned OFF first?",
      options: [
        "Light from the Bunsen flame would restart photosynthesis inside the boiled leaf",
        "Turning off the flame stops the ethanol from dissolving the green chlorophyll",
        "Ethanol vapour is highly flammable and could ignite if an open flame is nearby",
        "The Bunsen flame would turn the iodine solution orange-brown permanently",
      ],
      answerIndex: 2,
      explanation:
        "Ethanol evaporates easily when heated, forming flammable vapour that can travel across the bench and catch fire from a nearby naked flame. Turning off the Bunsen burner before bringing ethanol near the hot water bath prevents fires. The boiled leaf is already dead and cannot photosynthesise.",
      hints: [
        "Think about the main fire hazard associated with warm ethanol vapour.",
        "Even if ethanol is not held directly over the flame, what can its vapour do?",
      ],
      difficulty: "core",
      guideRef: "Experiments: Testing for Starch and Controlled Investigations",
    },
    {
      id: "bio-plant-nutrition-bm5-15",
      question:
        "A student cuts a star-shaped hole in a piece of opaque black card and clips it over a destarched leaf still attached to a potted plant. After 6 hours in bright light, the leaf is tested for starch with iodine. What pattern appears?",
      options: [
        "An orange-brown star shape surrounded by a blue-black background",
        "The entire leaf turns evenly blue-black because glucose diffuses beneath the black card",
        "The entire leaf remains orange-brown because the card blocked carbon dioxide everywhere",
        "A blue-black star shape surrounded by an orange-brown background",
      ],
      answerIndex: 3,
      explanation:
        "Light reaches the leaf ONLY through the star-shaped cut-out, so photosynthesis and starch formation happen strictly inside the star region (turning blue-black with iodine). The area covered by opaque black card receives no light, makes no starch, and remains orange-brown. Reversing the colours mistakes the hole for a mask.",
      hints: [
        "Where did sunlight actually reach the leaf — inside the hole or under the black card?",
        "Blue-black means starch is present; orange-brown means no starch.",
      ],
      difficulty: "challenge",
      strategy: "map light exposure onto starch results",
      guideRef: "Experiments: Testing for Starch and Controlled Investigations",
    },
    {
      id: "bio-plant-nutrition-bm5-16",
      question:
        "A student measures a pondweed shoot's oxygen bubble rate at 10 cm, 20 cm, 30 cm and 40 cm from a lamp while light intensity remains limiting. When bubble rate is plotted against raw distance from the lamp, what shape will the graph show?",
      options: [
        "A straight diagonal line sloping steadily upwards from 10 cm to 40 cm",
        "A downward curve that drops steeply at short distances and flattens towards zero",
        "A flat horizontal line staying at the same bubble rate from 10 cm to 40 cm",
        "A sharp peak at 30 cm that falls symmetrically back to zero at 10 cm and 40 cm",
      ],
      answerIndex: 1,
      explanation:
        "Because light intensity is proportional to 1/distance², moving from 10 cm to 20 cm immediately quarters the intensity (a steep initial drop), whereas moving from 30 cm to 40 cm causes a much smaller decrease as the rate approaches zero. Expecting a straight downward line ignores the inverse-square relationship.",
      hints: [
        "As distance increases, does light intensity increase or decrease?",
        "Compare the drop in 1/distance² from 10 cm to 20 cm versus from 30 cm to 40 cm.",
      ],
      difficulty: "challenge",
      strategy: "connect inverse-square law to graph shape",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm5-17",
      question:
        "A crop of cereal plants grows to nearly normal height, but its older leaves turn yellow between the veins and overall grain yield falls. Which deficiency best fits these symptoms, and why does yield drop?",
      options: [
        "Magnesium deficiency; lack of chlorophyll reduces photosynthesis so less glucose is made for grain",
        "Nitrate deficiency; lack of cellulose stops xylem vessels from carrying water to the ears",
        "Carbon dioxide excess; too much starch bursts the palisade cells and bleaches the leaves",
        "Oxygen deficiency; leaves turn yellow because photosynthesis cannot absorb oxygen gas",
      ],
      answerIndex: 0,
      explanation:
        "Yellowing between the veins of the older leaves, without severe stunting, points to magnesium deficiency. Without Mg²⁺ the plant cannot make enough chlorophyll, lowering light absorption and photosynthesis so less glucose is produced to fill the grain. Nitrate deficiency would also cause marked stunting due to lack of protein synthesis.",
      hints: [
        "Notice the plants reached nearly normal height rather than being severely stunted.",
        "Which deficiency primarily causes chlorosis due to lack of chlorophyll?",
      ],
      difficulty: "challenge",
      strategy: "distinguish Mg²⁺ and NO₃⁻ deficiencies",
      guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
    },
    {
      id: "bio-plant-nutrition-bm5-18",
      question:
        "A student examines the lower epidermis of a leaf under a microscope and counts 84 stomata within a field of view of area 1.5 mm². What is the stomatal density?",
      options: [
        "42 stomata per mm²",
        "63 stomata per mm²",
        "56 stomata per mm²",
        "126 stomata per mm²",
      ],
      answerIndex: 2,
      explanation:
        "Stomatal density = number of stomata ÷ area = 84 ÷ 1.5 = 56 stomata per mm² (check: 56 × 1.5 = 84). Multiplying 84 × 1.5 gives the common trap answer 126 stomata per mm², which reverses the division formula.",
      hints: [
        "Stomatal density means the number of stomata in every 1 mm² of epidermis.",
        "Divide 84 by 1.5 (equivalent to dividing 840 by 15).",
      ],
      difficulty: "challenge",
      strategy: "divide count by measured area",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm5-19",
      question:
        "During a temperature experiment, a water plant is heated to 50 °C and its rate of photosynthesis drops close to zero. When the water is cooled back down to 30 °C, the rate does NOT recover. Why?",
      options: [
        "Cooling the water freezes the chlorophyll inside the upper epidermis",
        "All carbon dioxide permanently disappeared from water above 40 °C",
        "At 30 °C light intensity becomes zero because the water turns opaque",
        "Heating to 50 °C permanently denatured the enzymes that control photosynthesis",
      ],
      answerIndex: 3,
      explanation:
        "Above the optimum temperature (~35–40 °C), high kinetic energy breaks bonds maintaining each enzyme's three-dimensional structure, permanently changing the active site shape (denaturation). Once denatured, substrates can no longer bind even if the plant is cooled back to 30 °C. Thinking cooling immediately restores denatured enzymes is a frequent misconception.",
      hints: [
        "What happens to an enzyme's active site at 50 °C?",
        "Is thermal denaturation reversible simply by cooling down?",
      ],
      difficulty: "challenge",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm5-20",
      question:
        "In a water-culture (hydroponic) investigation comparing seedlings grown with and without specific mineral ions, why are the clear glass jars wrapped in opaque black paper?",
      options: [
        "To keep the roots warm enough for photosynthesis to take place underground",
        "To block light from the solution so algae cannot grow and use up mineral ions",
        "To prevent oxygen from entering the solution so active transport is stopped",
        "To stop water from evaporating upward through the seedlings' xylem vessels",
      ],
      answerIndex: 1,
      explanation:
        "Wrapping the jars in opaque paper blocks light from reaching the nutrient solution, preventing photosynthetic algae from growing inside the jar and competing with the seedling for mineral ions. Roots do not photosynthesise, and blocking oxygen would actually harm active transport of minerals.",
      hints: [
        "What microscopic green organisms thrive in sunlit water rich in mineral ions?",
        "How would unwanted organisms growing in the jar spoil a mineral-deficiency experiment?",
      ],
      difficulty: "challenge",
      strategy: "identify experimental controls in hydroponics",
      guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
    },
  ],
};

// ── PAPER 6 (bm6-01 .. bm6-20) ──────────────────────────────────────────────
// Spread: EXACTLY [5, 5, 5, 5] -> indices:
// 3, 1, 0, 2, 1, 3, 2, 0, 3, 1, 2, 0, 1, 3, 0, 2, 3, 0, 2, 1
const paper6: Paper<MCQ> = {
  id: "bio-plant-nutrition-bankmcq-6",
  title: "Question Bank — MCQ Paper 6",
  description:
    "Synoptic exam mastery: data interpretation, gas exchange balance, mineral uptake and experimental validity.",
  questions: [
    {
      id: "bio-plant-nutrition-bm6-01",
      question:
        "Which two substances are the chemical products formed by photosynthesis?",
      options: [
        "Carbon dioxide and water",
        "Carbon dioxide and glucose",
        "Water and oxygen",
        "Glucose and oxygen",
      ],
      answerIndex: 3,
      explanation:
        "Photosynthesis converts the reactants carbon dioxide and water into the products glucose and oxygen (6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂). Choosing carbon dioxide and water reverses the reaction and gives the products of aerobic respiration instead.",
      hints: [
        "Products are written on the right-hand side of the reaction arrow.",
        "One product is a sugar and the other is a gas released into the air.",
      ],
      difficulty: "warmup",
      guideRef: "The Photosynthesis Equation",
    },
    {
      id: "bio-plant-nutrition-bm6-02",
      question:
        "Which leaf tissue consists of irregularly shaped cells surrounded by large interconnecting air spaces?",
      options: [
        "Palisade mesophyll",
        "Spongy mesophyll",
        "Upper epidermis",
        "Waxy cuticle",
      ],
      answerIndex: 1,
      explanation:
        "Spongy mesophyll cells are loosely arranged and irregular in shape, creating interconnecting air spaces that provide a large surface area for rapid CO₂ and O₂ diffusion. Palisade mesophyll cells are tightly packed vertical columns, while the upper epidermis is a tight transparent single layer.",
      hints: [
        "The name of this tissue describes its airy, hole-filled structure.",
        "It lies directly beneath the palisade layer.",
      ],
      difficulty: "warmup",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm6-03",
      question:
        "Through which plant organ are nitrate ions and magnesium ions absorbed from the soil solution?",
      options: ["Roots", "Stomata", "Waxy cuticle", "Flowers"],
      answerIndex: 0,
      explanation:
        "Mineral ions such as nitrate (NO₃⁻) and magnesium (Mg²⁺) dissolve in soil water and are absorbed by root cells via active transport before travelling up to the leaves in xylem vessels. Stomata exchange gases (CO₂, O₂ and water vapour) with the air, not soil mineral ions.",
      hints: [
        "Which part of the plant is in direct contact with soil water?",
        "Mineral ions are dissolved in soil solution, not carried as gases in air.",
      ],
      difficulty: "warmup",
      guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
    },
    {
      id: "bio-plant-nutrition-bm6-04",
      question:
        "When a potted plant is placed in complete darkness for 48 hours to destarch it, what actually happens to the starch previously stored in its leaves?",
      options: [
        "It evaporates directly into the air through open stomata as starch vapour",
        "It is transformed into green chlorophyll molecules to absorb dim light",
        "It is broken down into glucose for respiration and exported as sucrose in the phloem",
        "It reacts with iodine inside the vacuole to form carbon dioxide gas",
      ],
      answerIndex: 2,
      explanation:
        "In darkness no new glucose is made by photosynthesis, so leaf cells break down stored starch back into glucose to supply aerobic respiration and convert sugars into sucrose for export through the phloem to other parts of the plant. Starch is an insoluble solid polymer and cannot evaporate.",
      hints: [
        "Even in darkness, living plant cells still need energy — which process supplies it?",
        "Think about how leaves supply sugar to roots and stems overnight.",
      ],
      difficulty: "core",
      guideRef: "Uses of Glucose and Role of Chlorophyll",
    },
    {
      id: "bio-plant-nutrition-bm6-05",
      question:
        "Which statement accurately compares photosynthesis and aerobic respiration in a green leaf cell?",
      options: [
        "Photosynthesis happens only at night, whereas aerobic respiration happens only in bright sunlight",
        "Photosynthesis stores light energy in glucose in the light, whereas respiration releases energy continuously day and night",
        "Photosynthesis releases carbon dioxide and uses oxygen, whereas respiration uses carbon dioxide and releases oxygen",
        "Photosynthesis occurs in every root and leaf cell, whereas aerobic respiration occurs only in chloroplasts",
      ],
      answerIndex: 1,
      explanation:
        "Photosynthesis requires light and chlorophyll to build glucose and store chemical energy, while aerobic respiration breaks down glucose to release energy all the time (both day and night) in all living plant cells. A classic misconception is assuming plants only respire at night or that photosynthesis and respiration use the same gases in the same direction.",
      hints: [
        "Does a living plant cell ever stop needing energy from respiration?",
        "Check both the timing (light vs continuous) and the energy direction.",
      ],
      difficulty: "core",
      guideRef: "Uses of Glucose and Role of Chlorophyll",
    },
    {
      id: "bio-plant-nutrition-bm6-06",
      question:
        "According to the balanced symbol equation 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, how many molecules of oxygen gas (O₂) are released when a plant synthesises 5 molecules of glucose?",
      options: [
        "5 molecules of oxygen gas",
        "15 molecules of oxygen gas",
        "60 molecules of oxygen gas",
        "30 molecules of oxygen gas",
      ],
      answerIndex: 3,
      explanation:
        "Every 1 molecule of glucose formed releases 6 molecules of O₂. Therefore, synthesising 5 molecules of glucose releases 5 × 6 = 30 molecules of O₂. Answering 60 is a common trap that counts individual oxygen atoms (30 × 2 = 60 O atoms) instead of O₂ molecules.",
      hints: [
        "Look at the ratio of C₆H₁₂O₆ to O₂ in the balanced symbol equation.",
        "Multiply 6 molecules of O₂ by 5 — be careful not to double it to individual O atoms.",
      ],
      difficulty: "core",
      strategy: "use stoichiometric ratios carefully",
      guideRef: "The Photosynthesis Equation",
    },
    {
      id: "bio-plant-nutrition-bm6-07",
      question:
        "Why is it vital that the waxy cuticle on the upper surface of a leaf is BOTH waterproof and transparent?",
      options: [
        "Being waterproof traps carbon dioxide inside, while being transparent reflects red light away",
        "Being waterproof absorbs rainwater into the leaf, while being transparent lets stomata open on top",
        "Being waterproof reduces water loss by evaporation, while being transparent lets light reach the palisade cells",
        "Being waterproof prevents oxygen from leaving, while being transparent supplies chlorophyll to the epidermis",
      ],
      answerIndex: 2,
      explanation:
        "The waterproof nature of the waxy cuticle cuts down evaporation from the sunlit top surface, while its transparency allows light energy to pass freely down to the chloroplast-packed palisade mesophyll. If the cuticle were opaque, it would save water but block photosynthesis.",
      hints: [
        "Match each property (waterproof, transparent) to its separate biological benefit.",
        "Think about what enters through the top surface (light) versus what the leaf tries not to lose (water).",
      ],
      difficulty: "core",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm6-08",
      question:
        "How do palisade mesophyll cells differ from spongy mesophyll cells in a typical leaf cross-section?",
      options: [
        "Palisade cells are tightly packed columns rich in chloroplasts, while spongy cells are irregular with large air spaces",
        "Palisade cells are loosely spaced for gas diffusion, while spongy cells are tightly packed near the upper cuticle",
        "Palisade cells lack chloroplasts to stay transparent, while spongy cells secrete the upper waxy cuticle",
        "Palisade cells transport water up from roots, while spongy cells carry sucrose down to storage tubers",
      ],
      answerIndex: 0,
      explanation:
        "Palisade mesophyll cells are tall, tightly packed and filled with chloroplasts to maximise light capture near the upper surface; spongy mesophyll cells are irregularly shaped with wide air spaces to maximise gas diffusion. Swapping these two tissue descriptions is a frequent exam slip.",
      hints: [
        "Which layer is specialised mainly for catching light, and which for rapid gas diffusion?",
        "Compare both cell packing and chloroplast abundance.",
      ],
      difficulty: "core",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm6-09",
      question:
        "During a severe drought, a plant closes most of its stomata during the daytime to conserve water. What is the direct effect on photosynthesis?",
      options: [
        "Photosynthesis speeds up because more water is trapped inside the spongy mesophyll air spaces",
        "Photosynthesis stays unchanged because carbon dioxide diffuses rapidly through the waxy cuticle",
        "Photosynthesis stops only because closed guard cells block sunlight from hitting the upper epidermis",
        "Photosynthesis slows down because carbon dioxide can no longer diffuse freely into the leaf",
      ],
      answerIndex: 3,
      explanation:
        "Closing stomata conserves water, but creates a trade-off: carbon dioxide can no longer enter the spongy mesophyll air spaces rapidly, so CO₂ becomes scarce and limits the rate of photosynthesis. CO₂ cannot pass through the waterproof waxy cuticle, and lower-surface guard cells do not block top sunlight.",
      hints: [
        "Water vapour exits through stomata, but what essential reactant enters through the same pores?",
        "What happens to the rate of photosynthesis when that reactant is cut off?",
      ],
      difficulty: "core",
      guideRef: "Leaf Structure and Adaptations",
    },
    {
      id: "bio-plant-nutrition-bm6-10",
      question:
        "In a controlled experiment, a student increases light intensity until the photosynthesis rate reaches a plateau. She then doubles the CO₂ concentration, and the rate climbs to a new, higher plateau even at very bright light. Which factor should she increase next (up to ~35 °C) to test if it is now limiting?",
      options: [
        "Oxygen concentration, because oxygen is a reactant that drives glucose synthesis",
        "Temperature, because enzyme-controlled reactions may now be setting the upper limit",
        "Lamp distance from the plant, because moving the lamp further away boosts energy",
        "Sodium hydroxide volume, because adding NaOH supplies extra carbon dioxide",
      ],
      answerIndex: 1,
      explanation:
        "When both light intensity and CO₂ concentration are high and the rate still plateaus, the third main limiting factor — temperature — is likely the bottleneck controlling enzyme collision rate. Raising temperature carefully towards the optimum (~35 °C) tests whether it lifts the plateau further. Adding NaOH would remove CO₂ rather than supply it.",
      hints: [
        "Recall the three main limiting factors of photosynthesis.",
        "Light is already very high and CO₂ has just been doubled — which factor has not yet been increased?",
      ],
      difficulty: "core",
      strategy: "test limiting factors one by one",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm6-11",
      question:
        "A greenhouse grower lowers an overhead grow lamp from 1.5 m above a tray of lettuce seedlings down to 0.5 m above the tray. By what factor does the light intensity hitting the leaves increase?",
      options: [
        "It increases by a factor of 3",
        "It increases by a factor of 6",
        "It increases by a factor of 9",
        "It increases by a factor of 1.5",
      ],
      answerIndex: 2,
      explanation:
        "Lowering the lamp from 1.5 m to 0.5 m reduces the distance to one-third (1.5 ÷ 0.5 = 3). By the inverse-square law (intensity ∝ 1/distance²), reducing distance by a factor of 3 multiplies light intensity by 3² = 9 times. Answering 3 forgets to square the distance ratio, and answering 6 multiplies by 2 instead of squaring.",
      hints: [
        "First find how many times closer the lamp is: 1.5 m ÷ 0.5 m.",
        "Since light intensity ∝ 1/distance², square that factor.",
      ],
      difficulty: "core",
      strategy: "apply the inverse-square law",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm6-12",
      question:
        "A student performs a leaf starch test but skips the hot ethanol step and adds iodine solution straight after boiling the leaf in water. What problem will arise?",
      options: [
        "The green chlorophyll stays in the leaf and masks the iodine colour change",
        "The leaf turns completely white because boiling water dissolves all chlorophyll",
        "Starch is washed out of the leaf because ethanol is needed to keep starch solid",
        "Iodine reacts explosively with water unless the leaf has been soaked in ethanol",
      ],
      answerIndex: 0,
      explanation:
        "Hot ethanol is needed to dissolve out the green chlorophyll pigment so the leaf becomes pale. Without decolourising in ethanol, the dark green leaf colour obscures whether iodine stayed orange-brown or turned blue-black. Boiling water softens cell walls and stops enzymes, but does not remove chlorophyll.",
      hints: [
        "What is the specific job of hot ethanol in the leaf starch test?",
        "Why is it hard to spot an orange-brown or blue-black colour on a dark green background?",
      ],
      difficulty: "core",
      guideRef: "Experiments: Testing for Starch and Controlled Investigations",
    },
    {
      id: "bio-plant-nutrition-bm6-13",
      question:
        "Which sequence gives the correct order of steps for testing a leaf for starch after an experiment?",
      options: [
        "Heat in hot ethanol → dip in boiling water → add iodine solution → rinse in cold water",
        "Dip in boiling water → heat in hot ethanol in a water bath → rinse in water → add iodine solution",
        "Add iodine solution → dip in boiling water → heat in hot ethanol in a water bath → rinse in water",
        "Rinse in cold water → add iodine solution → dip in boiling water → heat in hot ethanol",
      ],
      answerIndex: 1,
      explanation:
        "The standard procedure is: (1) kill and soften the leaf in boiling water, (2) decolourise it in hot ethanol heated safely in a water bath, (3) rinse in water to soften the brittle leaf, and (4) add iodine solution to test for blue-black starch. Adding iodine before removing chlorophyll hides the colour change, and putting a raw leaf straight into ethanol prevents rapid pigment removal.",
      hints: [
        "Killing the cells in boiling water always comes before decolourising in ethanol.",
        "Iodine solution must be the final step after the leaf is pale and softened.",
      ],
      difficulty: "challenge",
      guideRef: "Experiments: Testing for Starch and Controlled Investigations",
    },
    {
      id: "bio-plant-nutrition-bm6-14",
      question:
        "An aquatic plant collects 0.4 cm³ of oxygen in 4 minutes at 15 °C, 1.2 cm³ in 4 minutes at 30 °C, and 0.2 cm³ in 4 minutes at 48 °C. What is the rate at 30 °C, and why is the rate lower at 15 °C than at 30 °C?",
      options: [
        "4.8 cm³/min; at 15 °C the photosynthetic enzymes have already been permanently denatured",
        "0.3 cm³/min; at 15 °C the photosynthetic enzymes have already been permanently denatured",
        "4.8 cm³/min; at 15 °C molecules have less kinetic energy so enzyme collisions are less frequent",
        "0.3 cm³/min; at 15 °C molecules have less kinetic energy so enzyme collisions are less frequent",
      ],
      answerIndex: 3,
      explanation:
        "At 30 °C, rate = 1.2 cm³ ÷ 4 min = 0.3 cm³/min (multiplying 1.2 × 4 = 4.8 is a calculation error). At 15 °C the rate is lower (0.1 cm³/min) because cooler molecules have less kinetic energy and collide less frequently with enzyme active sites — denaturation causes the sharp fall at 48 °C, NOT at cold temperatures like 15 °C.",
      hints: [
        "Divide 1.2 cm³ by 4 minutes to get the rate per minute.",
        "Do cold temperatures denature enzymes, or do they simply slow molecular movement?",
      ],
      difficulty: "challenge",
      strategy: "calculate rate and distinguish cold slowing from heat denaturation",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm6-15",
      question:
        "On a graph of photosynthesis rate against CO₂ concentration at 25 °C, Curve X (low light) plateaus at 20 units, while Curve Y (high light) plateaus at 55 units. Which factor is limiting along the flat plateau of Curve X?",
      options: [
        "Light intensity, because increasing light from low to high at 25 °C raises the plateau to 55 units",
        "Carbon dioxide concentration, because CO₂ is plotted on the horizontal axis of both curves",
        "Temperature, because 25 °C is well above the optimum temperature for plant enzymes",
        "Water availability, because high CO₂ removes water from the spongy mesophyll cells",
      ],
      answerIndex: 0,
      explanation:
        "Along the flat plateau of Curve X, increasing CO₂ concentration no longer raises the rate, so CO₂ is no longer limiting. Because raising light intensity from low (Curve X) to high (Curve Y) at the exact same temperature of 25 °C jumps the plateau from 20 to 55 units, light intensity was limiting Curve X. Assuming the x-axis variable still limits on a plateau is a classic graph error.",
      hints: [
        "Check what is plotted on the x-axis: on a flat plateau, that x-axis factor is NOT limiting.",
        "What single condition differs between Curve X and Curve Y?",
      ],
      difficulty: "challenge",
      strategy: "read multi-curve plateaus with CO₂ on the x-axis",
      guideRef: "Limiting Factors of Photosynthesis",
    },
    {
      id: "bio-plant-nutrition-bm6-16",
      question:
        "To test whether chlorophyll is needed for photosynthesis, a student places a green leaf from Plant 1 in bright sunlight and a pale white-edged leaf from Plant 2 in a dark cupboard, then tests both for starch. Why is this investigation invalid?",
      options: [
        "Starch tests can only be performed on aquatic plants such as pondweed, never on potted land plants",
        "Chlorophyll cannot be tested experimentally unless sodium hydroxide is added to absorb oxygen",
        "More than one variable was changed at once (light exposure, plant individual and chlorophyll), so the cause cannot be isolated",
        "Both leaves should have been boiled in ethanol before being placed into the light and dark conditions",
      ],
      answerIndex: 2,
      explanation:
        "A valid controlled experiment changes only ONE independent variable at a time while keeping all other conditions constant. By changing light exposure, the plant used, AND chlorophyll presence together, the student cannot conclude whether lack of starch was caused by darkness or lack of chlorophyll. Using green and white areas of the same destarched variegated leaf in bright light isolates chlorophyll cleanly.",
      hints: [
        "List every difference between the treatment of Plant 1's leaf and Plant 2's leaf.",
        "How many independent variables should change in a valid controlled experiment?",
      ],
      difficulty: "challenge",
      strategy: "evaluate control of variables",
      guideRef: "Experiments: Testing for Starch and Controlled Investigations",
    },
    {
      id: "bio-plant-nutrition-bm6-17",
      question:
        "Two identical groups of seedlings are grown for four weeks: Group 1 in a solution lacking nitrate ions, and Group 2 in a solution lacking magnesium ions. How will Group 1 most clearly differ from Group 2?",
      options: [
        "Group 1 will stay dark green and grow taller, while Group 2 will be severely stunted with green leaves",
        "Group 1 will have yellow younger leaves only, while Group 2 will turn blue-black when dipped in water",
        "Both groups will grow identically because plants make their own nitrate and magnesium from glucose",
        "Group 1 will be much more severely stunted in addition to having yellow older leaves, because protein synthesis is blocked",
      ],
      answerIndex: 3,
      explanation:
        "Both deficiencies cause leaf yellowing (chlorosis), but nitrate ions are essential for amino acid and protein synthesis needed for cell division and growth, so Group 1 (no nitrate) is noticeably small and stunted as well as yellow. Group 2 (no magnesium) primarily suffers yellowing from lack of chlorophyll without the same severe stunting.",
      hints: [
        "Both groups show yellowing — what extra symptom uniquely points to nitrate deficiency?",
        "Link nitrate ions to amino acids, proteins and new cell growth.",
      ],
      difficulty: "challenge",
      strategy: "compare deficiency phenotypes",
      guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
    },
    {
      id: "bio-plant-nutrition-bm6-18",
      question:
        "Soil water around a root hair cell contains 0.2 mmol/dm³ of nitrate ions, while the cytoplasm inside the root hair cell contains 4.0 mmol/dm³ of nitrate ions. Under normal aerated soil conditions, how do nitrate ions enter the cell?",
      options: [
        "From 0.2 to 4.0 mmol/dm³ against the concentration gradient by active transport using ATP",
        "From 0.2 to 4.0 mmol/dm³ down the concentration gradient by passive diffusion without energy",
        "From 0.2 to 4.0 mmol/dm³ across the cell wall by osmosis of dissolved nitrate molecules",
        "From 4.0 to 0.2 mmol/dm³ out of the cell because roots can never take up concentrated ions",
      ],
      answerIndex: 0,
      explanation:
        "Moving nitrate ions from 0.2 mmol/dm³ (lower concentration in soil) into 4.0 mmol/dm³ (higher concentration inside the root cell) is movement against the concentration gradient, which requires active transport powered by ATP from respiration. Osmosis applies exclusively to water molecules, and passive diffusion only moves solutes down a gradient from high to low.",
      hints: [
        "Compare 0.2 mmol/dm³ outside with 4.0 mmol/dm³ inside: is entry with or against the gradient?",
        "Which transport process moves mineral ions from low to high concentration using ATP?",
      ],
      difficulty: "challenge",
      strategy: "compare concentrations to identify the transport mechanism",
      guideRef: "Mineral Nutrition: Nitrate and Magnesium Ions",
    },
    {
      id: "bio-plant-nutrition-bm6-19",
      question:
        "Some indoor greenhouses illuminate crops with LED lamps that emit only red and blue wavelengths (appearing magenta) rather than white light of the same electrical power. Why can crop photosynthesis remain very high?",
      options: [
        "Magenta light increases greenhouse temperature above 45 °C so enzymes work infinitely fast",
        "Red and blue wavelengths convert water directly into nitrate and magnesium ions",
        "Chlorophyll absorbs red and blue light most strongly, whereas omitted green light is mostly reflected anyway",
        "Green light denatures chlorophyll molecules and stops stomata from opening during the day",
      ],
      answerIndex: 2,
      explanation:
        "Chlorophyll absorbs mainly red and blue light to drive photosynthesis and reflects most green light. Focusing electrical power solely into red and blue wavelengths delivers usable energy efficiently without wasting electricity on green light that leaves reflect. Green light does not denature chlorophyll — it is simply poorly absorbed.",
      hints: [
        "Which wavelengths of visible light does chlorophyll actually absorb?",
        "What does a green leaf do with green light?",
      ],
      difficulty: "challenge",
      strategy: "connect absorption spectrum to real-world horticulture",
      guideRef: "Uses of Glucose and Role of Chlorophyll",
    },
    {
      id: "bio-plant-nutrition-bm6-20",
      question:
        "A grower measures the photosynthesis rate of tomato plants in a warm greenhouse (28 °C) under three conditions: (1) dim light + 0.04% CO₂ = 5 units; (2) bright light + 0.04% CO₂ = 22 units; (3) bright light + 0.12% CO₂ = 48 units. What do these measurements show?",
      options: [
        "Temperature limited the rate in condition 1, and light intensity still limited the rate in condition 3",
        "Light intensity limited the rate in condition 1, and CO₂ concentration limited the rate in condition 2",
        "CO₂ concentration limited the rate in condition 1, and light intensity had no effect on photosynthesis",
        "Neither light intensity nor CO₂ concentration affected the rate because temperature stayed at 28 °C",
      ],
      answerIndex: 1,
      explanation:
        "Comparing condition 1 to condition 2, raising light from dim to bright at the same 0.04% CO₂ jumped the rate from 5 to 22 units, proving light limited condition 1. Comparing condition 2 to condition 3, raising CO₂ from 0.04% to 0.12% under bright light raised the rate from 22 to 48 units, proving CO₂ was limiting in condition 2. Assuming only one factor could limit across all three conditions ignores how bottlenecks shift.",
      hints: [
        "Compare conditions 1 and 2 first: what single variable changed, and did the rate rise?",
        "Next compare conditions 2 and 3: what single variable changed, and did the rate rise?",
      ],
      difficulty: "challenge",
      strategy: "compare pairs of experimental conditions",
      guideRef: "Limiting Factors of Photosynthesis",
    },
  ],
};

export const extraMcq: ExtraMcqBundle = {
  p1Extra,
  p2Extra,
  p3Extra,
  p4Extra,
  extraPapers: [paper5, paper6],
};
