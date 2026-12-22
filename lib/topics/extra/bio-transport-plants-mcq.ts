import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

// ── PAPER 1 EXTRA (bm1-11 .. bm1-20) ────────────────────────────────────────
// Spread: [3, 2, 2, 3] -> indices: 0, 3, 2, 0, 1, 3, 2, 0, 3, 1
const p1Extra: MCQ[] = [
  {
    id: "bio-transport-plants-bm1-11",
    question:
      "Besides sucrose, which other main dissolved organic solute is transported through phloem sieve tubes?",
    options: [
      "Amino acids",
      "Nitrate ions",
      "Insoluble starch",
      "Magnesium ions",
    ],
    answerIndex: 0,
    explanation:
      "Phloem transports dissolved organic solutes — mainly sucrose and amino acids — in translocation. A common student mistake is choosing nitrate or magnesium ions, which are inorganic mineral ions carried upward in the xylem, or starch, which is an insoluble storage polymer rather than a transported solute.",
    hints: [
      "Think of the building blocks needed to make proteins in growing shoots and roots.",
      "Eliminate inorganic mineral ions (carried in xylem) and insoluble storage polymers.",
    ],
    difficulty: "warmup",
    guideRef: "Xylem and Phloem — Structure and Function",
  },
  {
    id: "bio-transport-plants-bm1-12",
    question:
      "In a transverse section of a dicotyledonous leaf vein, how are xylem and phloem arranged relative to each other?",
    options: [
      "Phloem lies on the upper surface and xylem lies on the lower surface",
      "Xylem and phloem form alternating rings around a central hollow air space",
      "Xylem forms a central star completely enclosed by a sheath of phloem",
      "Xylem lies on the upper surface and phloem lies on the lower surface",
    ],
    answerIndex: 3,
    explanation:
      "In every leaf vein and midrib, xylem sits on the upper (adaxial) side and phloem sits on the lower (abaxial) side. Students often confuse this with the root's central star-shaped xylem or invert the leaf order by guessing phloem sits above xylem.",
    hints: [
      "Recall the leaf vein cue: xylem sits towards the upper surface, next to the palisade layer.",
      "Distinguish leaf veins from the central star pattern found in a dicot root.",
    ],
    difficulty: "warmup",
    guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
  },
  {
    id: "bio-transport-plants-bm1-13",
    question:
      "Lignin makes the inner wall of a xylem vessel waterproof. Which feature in the xylem wall still allows water to pass laterally into neighbouring cells or vessels?",
    options: [
      "Perforated sieve plates across the ends",
      "Tiny stomata embedded in the vessel wall",
      "Unlignified pits within the thickened wall",
      "Carrier proteins pumping water sideways",
    ],
    answerIndex: 2,
    explanation:
      "Although lignin waterproofs the inner surface of xylem walls, small unlignified regions called pits remain in the walls so water can enter or move laterally between adjacent vessels and surrounding cells. Students frequently mix up xylem pits with phloem sieve plates, which are perforated end walls rather than lateral wall openings.",
    hints: [
      "Xylem vessels have lost their end walls completely, so look for a side-wall feature.",
      "Do not confuse this xylem feature with the perforated end walls of phloem.",
    ],
    difficulty: "core",
    guideRef: "Xylem and Phloem — Structure and Function",
  },
  {
    id: "bio-transport-plants-bm1-14",
    question:
      "A student stains a transverse section of a young buttercup root and identifies the central four-armed xylem star. Where should she look to locate the phloem tissue?",
    options: [
      "In small groups tucked between the arms of the central star-shaped xylem",
      "In a wide ring directly beneath the outer root epidermis and root hairs",
      "Inside the very centre of the root, surrounded by a ring of xylem vessels",
      "Scattered in isolated bundles throughout the outer cortical parenchyma",
    ],
    answerIndex: 0,
    explanation:
      "In a dicot root, xylem forms the central star-shaped core (usually 4 arms) and phloem lies in the spaces tucked between those xylem arms, all inside the endodermis. A frequent error is transferring the stem's outer ring pattern into the root or swapping xylem and phloem at the centre.",
    hints: [
      "Picture the classic four-armed xylem star at the centre of a dicot root.",
      "Where are the gaps around that central star inside the endodermis?",
    ],
    difficulty: "core",
    guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
  },
  {
    id: "bio-transport-plants-bm1-15",
    question:
      "How does arranging vascular bundles in a ring near the outer edge of a dicotyledonous stem benefit the plant mechanically?",
    options: [
      "It concentrates all weight at the centre to anchor the stem during pulling",
      "It resists sideways bending stresses caused by wind and the shoot's weight",
      "It allows the outer stem to stretch flexibly without developing any lignin",
      "It shields the xylem from sunlight so water inside cannot evaporate sideways",
    ],
    answerIndex: 1,
    explanation:
      "Placing rigid, lignified vascular bundles in a ring near the periphery acts like a hollow structural tube, resisting bending forces from wind and gravity. Students often confuse this with the central root arrangement, which is adapted to resist longitudinal pulling tension instead of bending.",
    hints: [
      "Compare the main mechanical force on an upright stem with the force on an underground root.",
      "Think about why engineers make bicycle frames and flagpoles as hollow tubes rather than thin central wires.",
    ],
    difficulty: "core",
    guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
  },
  {
    id: "bio-transport-plants-bm1-16",
    question:
      "Extension (beyond 4BI1): In a dicotyledonous root, what is the role of the endodermis surrounding the central vascular tissue?",
    options: [
      "It extends long root hairs into the soil to increase absorption area",
      "It carries out photosynthesis to supply glucose for active ion loading",
      "It secretes waxy cuticle across the outer surface to stop water entering",
      "It controls water entry into the vascular core via its Casparian strip",
    ],
    answerIndex: 3,
    explanation:
      "The endodermis is the ring of cells surrounding the root's vascular cylinder; its waterproof Casparian strip regulates water entry into the xylem by blocking unregulated cell-wall flow. A common trap is confusing the inner endodermis with the outer epidermis that bears root hairs.",
    hints: [
      "The prefix 'endo-' means inner — this layer sits between the cortex and the vascular core.",
      "Recall which waterproof strip is found inside the cell walls of this layer.",
    ],
    difficulty: "core",
    guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
  },
  {
    id: "bio-transport-plants-bm1-17",
    question:
      "Why can phloem transport dissolved sucrose both upward and downward within the same plant?",
    options: [
      "Xylem water pressure reverses direction every night and pushes phloem sap",
      "Gravity pulls sap down while evaporation from stomata pulls sucrose up",
      "Translocation moves solutes from any source to any active sink above or below",
      "Sieve plates contain one-way valves that flip open in alternating seasons",
    ],
    answerIndex: 2,
    explanation:
      "Phloem translocation moves organic solutes from regions of production or storage (sources) to any living, metabolically active tissues that need or store them (sinks), whether located higher up (e.g. flowers, young shoots) or lower down (e.g. roots). Students often wrongly assume translocation is driven by stomatal evaporation like the transpiration stream.",
    hints: [
      "Think about the definitions of 'source' and 'sink' in translocation.",
      "Can a growing fruit or shoot tip sit above a mature leaf while a root sits below it?",
    ],
    difficulty: "core",
    guideRef: "Xylem and Phloem — Structure and Function",
  },
  {
    id: "bio-transport-plants-bm1-18",
    question:
      "Extension (beyond 4BI1): In its second spring, before new leaves open, a sugar beet plant moves sucrose stored in its root upward to the developing leaf buds. Which row correctly identifies the source, sink, and tissue?",
    options: [
      "Source: roots; sink: developing buds; tissue: phloem",
      "Source: developing buds; sink: roots; tissue: phloem",
      "Source: roots; sink: developing buds; tissue: xylem",
      "Source: developing buds; sink: roots; tissue: xylem",
    ],
    answerIndex: 0,
    explanation:
      "Because the roots are releasing stored sucrose and the opening buds are using it to grow, the roots act as the source and the buds as the sink, with upward transport occurring through living phloem. A very common exam trap is selecting xylem just because movement is upward, forgetting that phloem is bidirectional and always carries sucrose.",
    hints: [
      "Ask which substance is moving (sucrose) before checking the direction.",
      "A source releases solutes into the phloem; a sink receives and uses them.",
    ],
    difficulty: "challenge",
    strategy: "separate solute identity from transport direction",
    guideRef: "Transpiration vs Translocation — Don't Confuse Them",
  },
  {
    id: "bio-transport-plants-bm1-19",
    question:
      "Why is the central star-shaped xylem core in a dicot root mechanically better suited to underground conditions than a hollow peripheral ring?",
    options: [
      "A central core leaves more room for chloroplasts inside the root cortex",
      "A central core allows roots to bend freely when leaves photosynthesise",
      "A central core prevents mineral ions from diffusing sideways into the soil",
      "A central core resists pulling tension as wind tugs shoots against the soil",
    ],
    answerIndex: 3,
    explanation:
      "Roots experience longitudinal pulling (tensile) forces when wind pulls on the above-ground shoot; a central cable-like core of lignified xylem resists snapping under tension best. Confusing tension resistance (root centre) with bending resistance (stem outer ring) is a classic exam mix-up.",
    hints: [
      "Imagine pulling a rope straight out of the ground — where is the strongest place to put its steel core?",
      "Match tension stress to roots and bending stress to stems.",
    ],
    difficulty: "challenge",
    guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
  },
  {
    id: "bio-transport-plants-bm1-20",
    question:
      "A scientist supplies radioactive sucrose to a mature leaf while standing the plant's roots in water containing radioactive potassium ions. After one hour, how is each radioactive tracer moving?",
    options: [
      "Both tracers move upward only inside dead, lignified xylem vessels",
      "Sucrose moves both ways in living phloem; potassium moves upward in dead xylem",
      "Potassium moves both ways in living phloem; sucrose moves upward in dead xylem",
      "Both tracers move downward only inside living phloem sieve tube elements",
    ],
    answerIndex: 1,
    explanation:
      "The transpiration stream and translocation happen at the same time in the same vascular bundle: dissolved mineral ions (potassium) travel upward only in dead xylem vessels, while organic solutes (sucrose) are translocated both upward and downward in living phloem toward sinks. Mixing up which tissue carries minerals versus sugars is a frequent error.",
    hints: [
      "Classify each tracer first: organic sugar vs inorganic mineral ion.",
      "Match each substance to its vascular tissue and permitted direction of travel.",
    ],
    difficulty: "challenge",
    strategy: "apply water+up+dead vs sugar+both-ways+living",
    guideRef: "Transpiration vs Translocation — Don't Confuse Them",
  },
];

// ── PAPER 2 EXTRA (bm2-11 .. bm2-20) ────────────────────────────────────────
// Spread: [2, 3, 3, 2] -> indices: 2, 1, 0, 3, 1, 2, 3, 0, 2, 1
const p2Extra: MCQ[] = [
  {
    id: "bio-transport-plants-bm2-11",
    question:
      "Unlike leaf epidermal cells, root hair cells have no waxy cuticle covering their outer surface. Why is this adaptation essential?",
    options: [
      "It allows sunlight to reach root vacuoles for photosynthesis",
      "It enables root hair cells to transpire water vapour into soil",
      "It allows soil water and dissolved ions to enter freely without barrier",
      "It makes root hair walls rigid enough to resist wind bending",
    ],
    answerIndex: 2,
    explanation:
      "A waxy cuticle is waterproof; while leaves need one to reduce water loss, root hair cells must absorb water rapidly from soil, so having no waxy cuticle ensures water can cross freely into the cell. Students sometimes confuse epidermal adaptations of leaves with those of roots.",
    hints: [
      "What property of wax makes a leaf cuticle effective at conserving water?",
      "Think about what would happen to water uptake if roots were waterproofed.",
    ],
    difficulty: "warmup",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-12",
    question:
      "Which organelle is especially abundant in root hair cells, and why is it needed there?",
    options: [
      "Chloroplasts, to absorb light energy for osmotic water uptake",
      "Mitochondria, to release ATP by aerobic respiration for active transport",
      "Ribosomes, to build waxy cuticles around the growing root hair tip",
      "Starch grains, to raise the water potential above that of soil water",
    ],
    answerIndex: 1,
    explanation:
      "Root hair cells contain many mitochondria to carry out aerobic respiration and release the ATP required to pump mineral ions against their concentration gradient by active transport. A common trap is choosing chloroplasts, which are absent from underground root hair cells.",
    hints: [
      "Mineral ion uptake uses energy in the form of ATP.",
      "Which organelle carries out aerobic respiration to release ATP?",
    ],
    difficulty: "warmup",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-13",
    question:
      "How does the large permanent vacuole of a root hair cell help maintain continuous water absorption from the soil?",
    options: [
      "Its cell sap holds dissolved solutes that keep water potential lower than soil water",
      "Its vacuolar membrane actively pumps water molecules against a water potential gradient",
      "Its stored water increases cell sap water potential above that of dilute soil water",
      "Its thick lignified lining prevents water from leaving into adjacent cortex cells",
    ],
    answerIndex: 0,
    explanation:
      "Dissolved solutes (such as sugars and mineral ions) in the vacuole's cell sap keep the cell's water potential lower than that of the dilute soil solution, maintaining the water potential gradient that drives osmosis inward. Students often get the direction backwards and think higher water potential inside the cell draws water in.",
    hints: [
      "Does adding dissolved solutes make a solution's water potential higher or lower?",
      "Water moves by osmosis from higher water potential to lower water potential.",
    ],
    difficulty: "core",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-14",
    question:
      "Extension (beyond 4BI1): As water crosses the root cortex toward the xylem, how does the apoplast pathway differ from the symplast pathway?",
    options: [
      "Apoplast requires ATP from respiration, whereas symplast is completely passive",
      "Apoplast moves water through xylem vessels, whereas symplast uses phloem",
      "Apoplast carries only mineral ions, whereas symplast carries only liquid water",
      "Apoplast moves water through cell walls, whereas symplast moves through cytoplasm",
    ],
    answerIndex: 3,
    explanation:
      "In the apoplast pathway, water travels through the porous cellulose cell walls without entering living cells; in the symplast pathway, water passes through the cytoplasm and plasmodesmata from cell to cell. A common error is thinking one of these water pathways requires ATP active transport.",
    hints: [
      "Look at the two root cortex pathways named in the guide: cell walls vs cytoplasm.",
      "Both pathways move water passively down a water potential gradient.",
    ],
    difficulty: "core",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-15",
    question:
      "Extension (beyond 4BI1): Why can water travelling across the root cortex via the apoplast pathway NOT continue through cell walls all the way into the xylem?",
    options: [
      "Cortex cells near the xylem lack cellulose cell walls completely",
      "The Casparian strip in the endodermis blocks cell-wall flow, forcing water into cells",
      "Root hair membranes seal off the apoplast route before water reaches the cortex",
      "Xylem vessels have a higher water potential than the surrounding endodermis",
    ],
    answerIndex: 1,
    explanation:
      "At the endodermis surrounding the vascular core, the waterproof Casparian strip blocks the apoplast (cell-wall) pathway, forcing water to cross a partially permeable cell membrane into the cytoplasm so entry to the xylem is regulated. Confusing the Casparian strip with the outer waxy cuticle is a frequent mistake.",
    hints: [
      "Which layer sits right around the central vascular tissue of a dicot root?",
      "Name the waterproof band inside that layer that interrupts the apoplast pathway.",
    ],
    difficulty: "core",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-16",
    question:
      "Besides increasing surface area, how does the very thin cell wall and cell-surface membrane of a root hair cell aid absorption?",
    options: [
      "It provides extra structural rigidity to push through rocky soil",
      "It lowers the ATP required by mitochondria to pump each nitrate ion",
      "It provides a short diffusion and osmosis distance for faster uptake",
      "It prevents water molecules from moving back out during drought",
    ],
    answerIndex: 2,
    explanation:
      "A thin cell wall and cell-surface membrane minimise the diffusion distance across which water and mineral ions must travel, speeding up the rate of uptake. Students sometimes confuse thinness (short diffusion distance) with the long hair projection (large surface area).",
    hints: [
      "Remember the two main factors in Fick's law of diffusion: surface area and distance.",
      "What does having a thin barrier reduce?",
    ],
    difficulty: "core",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-17",
    question:
      "Which components of a root hair cell's partially permeable membrane directly move nitrate and magnesium ions into the cell against a concentration gradient?",
    options: [
      "Waxy cuticle layers embedded in the cellulose wall",
      "Plasmodesmata connecting the root hair to soil grains",
      "Lignin rings lining the inner surface of the membrane",
      "Carrier proteins powered by ATP from aerobic respiration",
    ],
    answerIndex: 3,
    explanation:
      "Active transport relies on specific carrier proteins embedded in the partially permeable cell-surface membrane that use energy from ATP to transport mineral ions against their concentration gradient. A common trap is naming plasmodesmata, which connect neighbouring plant cells to each other rather than pumping ions from soil.",
    hints: [
      "Which specialised proteins sit inside the cell-surface membrane to perform active transport?",
      "Check which structure actually uses ATP to move ions from low to high concentration.",
    ],
    difficulty: "core",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-18",
    question:
      "A scientist measures root uptake in two trials. Trial 1 (aerated solution): potassium uptake = 48 units/h, water uptake = 120 units/h. Trial 2 (respiratory inhibitor added): potassium uptake = 3 units/h, water uptake = 120 units/h. Which conclusion is best supported?",
    options: [
      "Potassium uptake depends on ATP from respiration, whereas water uptake is passive",
      "Water uptake requires oxygen directly, whereas potassium enters only by diffusion",
      "Both potassium uptake and water uptake require carrier proteins powered by ATP",
      "The respiratory inhibitor blocked osmosis through root hair vacuoles completely",
    ],
    answerIndex: 0,
    explanation:
      "Blocking respiration slashed potassium uptake from 48 to 3 units/h while leaving water uptake completely unchanged at 120 units/h, showing that mineral ion uptake is an energy-requiring active transport process whereas water enters passively by osmosis. Students sometimes mistakenly think osmosis also slows immediately when respiration is inhibited.",
    hints: [
      "Compare which rate dropped drastically and which rate did not change at all.",
      "Link respiration to ATP production and match it to the affected substance.",
    ],
    difficulty: "challenge",
    strategy: "contrast controlled vs inhibited rates",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-19",
    question:
      "In aerated soil, soil water has a magnesium ion concentration of 0.4 mmol/dm³, while root hair cell sap contains 9.6 mmol/dm³ of magnesium ions. How do magnesium ions enter the cell, and how does this affect cell sap water potential?",
    options: [
      "By passive diffusion down the gradient, raising cell sap water potential",
      "By osmosis through the membrane, keeping cell sap water potential unchanged",
      "By active transport against the gradient, lowering cell sap water potential",
      "By transpiration pull through pits, raising cell sap water potential",
    ],
    answerIndex: 2,
    explanation:
      "Moving magnesium ions from 0.4 mmol/dm³ (soil) into 9.6 mmol/dm³ (cell sap) goes against the concentration gradient, requiring active transport. Accumulating extra dissolved ions inside the vacuole raises solute concentration and lowers the cell sap's water potential, helping draw more water in by osmosis. Students often forget that higher solute concentration means LOWER water potential.",
    hints: [
      "Compare 0.4 mmol/dm³ outside with 9.6 mmol/dm³ inside to identify the transport process.",
      "Does adding more dissolved ions inside the vacuole make its water potential higher or lower?",
    ],
    difficulty: "challenge",
    strategy: "check gradient direction then solute effect on water potential",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
  {
    id: "bio-transport-plants-bm2-20",
    question:
      "During active daytime transpiration, which sequence orders the four root locations from HIGHEST water potential to LOWEST water potential?",
    options: [
      "Xylem vessel → inner cortex cells → root hair cell sap → soil water",
      "Soil water → root hair cell sap → inner cortex cells → xylem vessel",
      "Root hair cell sap → soil water → xylem vessel → inner cortex cells",
      "Soil water → xylem vessel → root hair cell sap → inner cortex cells",
    ],
    answerIndex: 1,
    explanation:
      "Water moves passively by osmosis from higher to lower water potential along a continuous gradient: dilute soil water has the highest water potential, followed by root hair cell sap, then progressively inner cortex cells, down to the xylem vessel (lowest due to transpiration tension). Reversing this order is a very common error when students equate 'lower water potential' with 'less water pull'.",
    hints: [
      "Water always moves by osmosis from higher water potential toward lower water potential.",
      "Trace the direction water actually flows from the soil into the xylem.",
    ],
    difficulty: "challenge",
    guideRef: "Root Hair Cells and Water and Ion Uptake",
  },
];

// ── PAPER 3 EXTRA (bm3-11 .. bm3-20) ────────────────────────────────────────
// Spread: [3, 2, 3, 2] -> indices: 3, 0, 2, 1, 0, 2, 3, 2, 0, 1
const p3Extra: MCQ[] = [
  {
    id: "bio-transport-plants-bm3-11",
    question:
      "Extension (beyond 4BI1): In bright light, guard cells actively take up which mineral ions to lower their water potential and draw water in by osmosis?",
    options: [
      "Nitrate ions",
      "Calcium ions",
      "Iron ions",
      "Potassium ions",
    ],
    answerIndex: 3,
    explanation:
      "In light, guard cells accumulate potassium ions by active transport, lowering their water potential so water enters by osmosis, making them turgid and opening the stoma. Students frequently confuse potassium ions with nitrate ions, which are used for amino acid synthesis rather than stomatal turgor control.",
    hints: [
      "Check the specific metal ion named in the guide's mechanism for stomatal opening.",
      "Active uptake of this ion makes the guard cell sap more concentrated.",
    ],
    difficulty: "warmup",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-12",
    question:
      "Most water vapour escapes a leaf through stomata, but a small fraction passes directly across the waxy leaf surface. What is this minor route called?",
    options: [
      "Cuticular transpiration",
      "Symplast translocation",
      "Apoplast evaporation",
      "Stomatal guttation",
    ],
    answerIndex: 0,
    explanation:
      "The small amount of water vapour lost directly through the waxy cuticle covering the leaf epidermis is called cuticular transpiration. Students sometimes confuse it with symplast or apoplast pathways, which describe water movement across the root cortex rather than vapour loss from leaves.",
    hints: [
      "Look at the name of the waxy outer layer on a leaf epidermis.",
      "Eliminate terms that belong to root water pathways or phloem transport.",
    ],
    difficulty: "warmup",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-13",
    question:
      "Why do a pair of guard cells bend outward to open a stomatal pore when they become turgid, rather than swelling uniformly in every direction?",
    options: [
      "Guard cells are attached to xylem vessels that pull their outer edges apart",
      "Their outer walls are lignified while their inner walls dissolve in water",
      "Their inner wall bordering the pore is thicker, so turgor curves them outward",
      "Guard cells actively contract muscle-like fibres along their outer surface",
    ],
    answerIndex: 2,
    explanation:
      "Each guard cell has a thicker, less elastic inner cell wall facing the stomatal pore. When water enters by osmosis and turgor pressure builds, the thinner outer wall stretches more than the thicker inner wall, bowing the guard cells apart to open the pore. Assuming guard cells have muscles or lignified outer walls is a common misconception.",
    hints: [
      "Compare the thickness of the guard cell wall next to the pore with the wall away from the pore.",
      "If one side of an inflating balloon is thicker than the other, which way does it curve?",
    ],
    difficulty: "core",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-14",
    question:
      "As water evaporates from the moist cell walls of mesophyll cells into the leaf air spaces, how do those mesophyll cells replace the water they lost?",
    options: [
      "They actively pump liquid water out of the air spaces using ATP",
      "Their water potential drops, so they draw water from the xylem by osmosis",
      "They absorb water vapour directly through the upper waxy cuticle",
      "Companion cells load replacement water into them from the leaf phloem",
    ],
    answerIndex: 1,
    explanation:
      "Losing water by evaporation makes mesophyll cells more concentrated, lowering their water potential. They therefore draw water by osmosis from neighbouring mesophyll cells and ultimately from the leaf xylem vessels, sustaining the transpiration stream. Students often wrongly suggest water is pumped from xylem by active transport.",
    hints: [
      "What happens to a mesophyll cell's water potential when water evaporates from its wall?",
      "How does water move from a nearby xylem vessel into a cell with lower water potential?",
    ],
    difficulty: "core",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-15",
    question:
      "By which physical process does water vapour move from the internal air spaces of a leaf out into the surrounding atmosphere through open stomata?",
    options: [
      "Diffusion down a water vapour concentration gradient",
      "Osmosis across the waxy cuticle and open stomatal pore",
      "Active transport powered by ATP inside the guard cells",
      "Mass flow pushed by positive pressure from root hair cells",
    ],
    answerIndex: 0,
    explanation:
      "Evaporation from mesophyll cell walls creates a high water vapour concentration inside the leaf air spaces compared with drier outside air, so water vapour exits through open stomata by passive diffusion down its concentration gradient. A classic exam error is writing 'osmosis' for water vapour moving through air — osmosis only applies to liquid water crossing a partially permeable membrane.",
    hints: [
      "Does water vapour pass through a partially permeable membrane when exiting an open stomatal pore?",
      "Name the passive movement of gas molecules from high to low concentration.",
    ],
    difficulty: "core",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-16",
    question:
      "What primarily generates the tension (pulling force) that draws the continuous column of water upward from the roots to the leaves?",
    options: [
      "Active pumping of liquid water upward by living xylem vessel cytoplasm",
      "Rhythmic squeezing of the stem vascular bundles by surrounding cortex cells",
      "Evaporation of water from mesophyll cell walls and loss through stomata",
      "Active loading of sucrose into leaf phloem sieve tubes by companion cells",
    ],
    answerIndex: 2,
    explanation:
      "Evaporation from moist mesophyll cell walls into air spaces and diffusion of water vapour out through stomata lowers leaf water potential, pulling water out of the xylem and putting the water column under tension. Students frequently mistakenly credit living xylem cells with pumping water upward — xylem vessels are dead and hollow.",
    hints: [
      "Remember that xylem vessels are dead tubes with no cytoplasm or ATP.",
      "Look at what happens at the top of the plant in the leaves to pull the column up.",
    ],
    difficulty: "core",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-17",
    question:
      "If a plant begins to wilt because transpiration exceeds water uptake and the water shortage continues, how do its stomata respond?",
    options: [
      "Guard cells take up extra water and bend wider to cool the drooping leaves",
      "Guard cells secrete thick lignin plugs that permanently seal every stoma",
      "Guard cells actively pump liquid water out through the cuticle to close pores",
      "Guard cells lose turgor, become flaccid, and straighten to close the pores",
    ],
    answerIndex: 3,
    explanation:
      "During persistent water deficit, guard cells lose water by osmosis and become flaccid, losing the turgor needed to keep them bowed outward so they straighten and close the stomata, slowing further water loss. A frequent misconception is describing guard cells as actively pumping water out to close.",
    hints: [
      "Turgid guard cells keep stomata open — what state do they enter when water is scarce?",
      "Does stomatal closure temporarily increase or limit further water loss?",
    ],
    difficulty: "core",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-18",
    question:
      "Why is the transpiration stream classified as a passive process even though guard cells use active transport to open stomata?",
    options: [
      "Because water moves only downward through dead xylem vessels under gravity",
      "Because guard cells use sunlight directly instead of ATP to absorb potassium",
      "Because upward xylem flow and leaf evaporation require no plant ATP energy",
      "Because water molecules cross root hair membranes solely by active transport",
    ],
    answerIndex: 2,
    explanation:
      "The transpiration stream itself — evaporation from mesophyll walls, diffusion of vapour out of stomata, and tension pulling water up dead xylem tubes — is driven by thermal energy from the environment and water potential gradients, requiring zero plant ATP. Students sometimes confuse the active potassium uptake in guard cells with the passive water movement up the xylem.",
    hints: [
      "Ask what energy source actually drives evaporation and pulls water up dead xylem vessels.",
      "Does a dead hollow xylem tube produce or spend ATP?",
    ],
    difficulty: "challenge",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-19",
    question:
      "Four identical leaves from the same dicot plant are treated with waterproof petroleum jelly and hung in bright, dry air for 3 hours: Leaf 1 untreated; Leaf 2 upper surface coated; Leaf 3 lower surface coated; Leaf 4 both surfaces coated. Which order ranks them from GREATEST to LEAST mass loss?",
    options: [
      "Leaf 1 > Leaf 2 > Leaf 3 > Leaf 4",
      "Leaf 1 > Leaf 3 > Leaf 2 > Leaf 4",
      "Leaf 4 > Leaf 3 > Leaf 2 > Leaf 1",
      "Leaf 2 > Leaf 1 > Leaf 4 > Leaf 3",
    ],
    answerIndex: 0,
    explanation:
      "In most dicot leaves, far more stomata sit on the lower epidermis than the upper epidermis. Leaf 1 loses water from both surfaces (greatest); Leaf 2 still has its stomatal-rich lower surface open (second); Leaf 3 has its main stomata blocked, leaving mostly minimal upper cuticular/stomatal loss (third); Leaf 4 has both surfaces sealed (least). Swapping Leaf 2 and Leaf 3 is the most common mistake.",
    hints: [
      "On which leaf surface are most stomata concentrated in a typical dicot leaf?",
      "Coating the surface with MORE stomata causes a much larger drop in water loss.",
    ],
    difficulty: "challenge",
    strategy: "rank surfaces by stomatal density",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
  {
    id: "bio-transport-plants-bm3-20",
    question:
      "During a severe midday drought, a plant's stomata close completely even though sunlight is bright. What is the immediate biological trade-off of closing the stomata?",
    options: [
      "Water loss stops, while carbon dioxide uptake rises rapidly through the cuticle",
      "Water vapour loss is sharply cut, but less carbon dioxide enters, so photosynthesis slows",
      "Water uptake by root hairs reverses, while transpiration speeds up through stems",
      "Mineral ion active transport stops, while glucose production doubles in leaves",
    ],
    answerIndex: 1,
    explanation:
      "Closing stomata conserves water by drastically cutting stomatal transpiration, but because stomata are also the main entry pores for atmospheric carbon dioxide, gas exchange is restricted and photosynthesis slows. Thinking that CO₂ can freely diffuse through the waxy cuticle at the same rate is a common error.",
    hints: [
      "What essential raw material for photosynthesis enters through open stomata?",
      "If the pores shut to save water, what happens to gas exchange at the same time?",
    ],
    difficulty: "challenge",
    guideRef: "Transpiration — Loss of Water Vapour",
  },
];

// ── PAPER 4 EXTRA (bm4-11 .. bm4-20) ────────────────────────────────────────
// Spread: [2, 3, 2, 3] -> indices: 1, 3, 0, 2, 3, 1, 0, 3, 1, 2
const p4Extra: MCQ[] = [
  {
    id: "bio-transport-plants-bm4-11",
    question:
      "When setting up a potometer, why should the leafy shoot be cut at an angle underwater before connecting it to the tubing?",
    options: [
      "To wash away the waxy cuticle from the leaf surfaces",
      "To prevent air locks from entering the xylem vessels",
      "To increase the humidity around the leaves during setup",
      "To stimulate phloem companion cells to load more sucrose",
    ],
    answerIndex: 1,
    explanation:
      "Cutting the stem underwater prevents air bubbles (air locks) from being drawn into the severed xylem vessels, which would break the continuous water column and block water uptake. Students sometimes mistake this precaution for keeping the leaves wet — in fact, the leaves themselves should remain dry so stomata are unobstructed.",
    hints: [
      "Xylem water is under tension — what would get sucked into a cut stem exposed to air?",
      "An uninterrupted water column is essential for the transpiration stream to work.",
    ],
    difficulty: "warmup",
    guideRef: "Investigating Transpiration with a Potometer",
  },
  {
    id: "bio-transport-plants-bm4-12",
    question:
      "Which pair consists solely of STRUCTURAL plant features (rather than environmental variables) that increase a plant's rate of transpiration?",
    options: [
      "High wind speed and low atmospheric humidity",
      "High air temperature and bright sunlight intensity",
      "High soil water potential and abundant root mitochondria",
      "Large total leaf surface area and a thin waxy cuticle",
    ],
    answerIndex: 3,
    explanation:
      "Total leaf surface area and cuticle thickness are structural (anatomical) characteristics of the plant itself, whereas humidity, wind, light intensity, and temperature are external environmental variables. Confusing anatomical leaf traits with environmental factors is a common slip in exam questions.",
    hints: [
      "Environmental variables describe the air and weather around the plant.",
      "Look for two physical traits built into the leaves themselves.",
    ],
    difficulty: "warmup",
    guideRef: "Factors Affecting the Rate of Transpiration",
  },
  {
    id: "bio-transport-plants-bm4-13",
    question:
      "How does raising the surrounding air temperature from 15 °C to 30 °C increase the rate of transpiration?",
    options: [
      "Water molecules gain kinetic energy, evaporating faster and steepening the diffusion gradient",
      "Higher temperature dissolves the waxy cuticle so liquid water leaks directly out of cells",
      "Warm air increases relative humidity around the stomata, speeding up outward osmosis",
      "Higher temperature forces root hair cells to pump liquid water faster up dead xylem tubes",
    ],
    answerIndex: 0,
    explanation:
      "At higher temperatures, water molecules have more kinetic energy, so water evaporates more rapidly from mesophyll cell walls into leaf air spaces. This steepens the water vapour concentration gradient across the stomata, accelerating diffusion out of the leaf. A common mistake is saying warmth melts the cuticle or makes roots pump water upward.",
    hints: [
      "Think about how temperature affects the kinetic energy of water molecules on mesophyll walls.",
      "Trace the chain: kinetic energy → evaporation rate → vapour gradient → diffusion rate.",
    ],
    difficulty: "core",
    guideRef: "Factors Affecting the Rate of Transpiration",
  },
  {
    id: "bio-transport-plants-bm4-14",
    question:
      "A potted plant is enclosed inside a clear, sealed polythene bag in bright sunlight. After 20 minutes, water droplets appear on the inside of the bag and transpiration slows almost to zero. Why?",
    options: [
      "The clear bag blocks all light, causing guard cells to lose potassium and close",
      "Carbon dioxide builds up inside the bag and seals every stoma with starch",
      "Humidity inside the bag nears 100%, removing the water vapour concentration gradient",
      "The sealed bag cuts off oxygen to the roots, stopping passive osmosis of water",
    ],
    answerIndex: 2,
    explanation:
      "Water vapour transpired by the leaves stays trapped inside the sealed bag, raising relative humidity close to 100%. With the outside air as saturated as the leaf air spaces, the water vapour concentration gradient collapses and net diffusion out of stomata nearly stops. Assuming a transparent bag blocks light is a tempting distractor.",
    hints: [
      "What do water droplets condensing inside the bag tell you about the air's humidity?",
      "If water vapour concentration outside the leaf matches inside the leaf, what happens to net diffusion?",
    ],
    difficulty: "core",
    guideRef: "Factors Affecting the Rate of Transpiration",
  },
  {
    id: "bio-transport-plants-bm4-15",
    question:
      "Why does a potometer give only an estimate — slightly higher than the true value — of the rate of transpiration?",
    options: [
      "Some water vapour enters the leaves from the room air through open stomata",
      "The air bubble expands rapidly in the capillary tube due to xylem pressure",
      "Most absorbed water leaks out sideways through lignified stem xylem walls",
      "A small fraction of absorbed water is used in photosynthesis and cell expansion",
    ],
    answerIndex: 3,
    explanation:
      "A potometer measures total water uptake rather than direct vapour loss from leaves. Although almost all absorbed water is transpired, a small proportion is retained by the shoot for photosynthesis and cell expansion (maintaining turgor), so uptake slightly exceeds transpiration. Confusing this with water leaking out of waterproof lignified xylem is a common error.",
    hints: [
      "Recall what a potometer actually measures: uptake into the stem, not loss from leaves.",
      "Is 100% of absorbed water evaporated, or does the plant keep a small fraction for reactions and growth?",
    ],
    difficulty: "core",
    guideRef: "Investigating Transpiration with a Potometer",
  },
  {
    id: "bio-transport-plants-bm4-16",
    question:
      "A glass capillary bore on a potometer has a cross-sectional area of 0.8 mm². Over 7 minutes, the meniscus advances 35 mm along the graduated scale. What is the rate of water uptake?",
    options: [
      "5.0 mm³ min⁻¹",
      "4.0 mm³ min⁻¹",
      "28.0 mm³ min⁻¹",
      "6.25 mm³ min⁻¹",
    ],
    answerIndex: 1,
    explanation:
      "Volume of water taken up = cross-sectional area × distance = 0.8 mm² × 35 mm = 28.0 mm³. Dividing by 7 minutes gives a rate of 28.0 ÷ 7 = 4.0 mm³ min⁻¹. Choosing 28.0 mm³ min⁻¹ forgets to divide total volume by time, 5.0 mm³ min⁻¹ divides distance by time without multiplying by area (35 ÷ 7), and 6.25 mm³ min⁻¹ mistakenly divides by 0.8 instead of multiplying.",
    hints: [
      "Since cross-sectional area (πr²) is already given as 0.8 mm², multiply area × distance to find volume.",
      "Divide the total volume in mm³ by 7 minutes to obtain the rate per minute.",
    ],
    difficulty: "core",
    strategy: "Volume = cross-sectional area × distance, then divide by time",
    guideRef: "Investigating Transpiration with a Potometer",
  },
  {
    id: "bio-transport-plants-bm4-17",
    question:
      "A leafy shoot in a potometer moves the air bubble 18 mm in 6 minutes in still air, and 45 mm in 5 minutes in a gentle breeze. By what factor did the breeze increase the rate of water uptake?",
    options: [
      "3.0×",
      "2.5×",
      "1.5×",
      "6.0×",
    ],
    answerIndex: 0,
    explanation:
      "In still air, the rate is 18 ÷ 6 = 3.0 mm min⁻¹. In the breeze, the rate is 45 ÷ 5 = 9.0 mm min⁻¹. The increase factor is 9.0 ÷ 3.0 = 3.0×. A very tempting trap is dividing the raw distances (45 ÷ 18 = 2.5×) while ignoring that the two measurements lasted different amounts of time (6 min vs 5 min).",
    hints: [
      "Notice the two timings are different (6 minutes vs 5 minutes) — convert both to distance per minute first.",
      "Divide the breeze rate (mm min⁻¹) by the still-air rate (mm min⁻¹).",
    ],
    difficulty: "challenge",
    strategy: "normalise each trial to a rate per minute before comparing ratios",
    guideRef: "Investigating Transpiration with a Potometer",
  },
  {
    id: "bio-transport-plants-bm4-18",
    question:
      "A potometer is moved from a dark cupboard into bright light while room temperature and humidity are kept strictly constant. Why does the air bubble soon accelerate along the capillary tube?",
    options: [
      "Bright light warms the capillary water directly, pushing the bubble forward",
      "Light breaks down lignin in the xylem so water encounters less wall friction",
      "Light increases soil water potential, forcing water rapidly up the cut stem",
      "Light stimulates guard cells to take up potassium and become turgid, opening stomata",
    ],
    answerIndex: 3,
    explanation:
      "With temperature and humidity controlled, higher light intensity triggers light-dependent processes in guard cells, driving active potassium ion uptake, osmotic water entry, and stomatal opening. Wider open stomata let more water vapour diffuse out, speeding up water uptake. Blaming temperature ignores that temperature was kept constant.",
    hints: [
      "Temperature and humidity did not change, so focus on what light directly changes in the leaf epidermis.",
      "How do guard cells respond when light intensity increases?",
    ],
    difficulty: "challenge",
    guideRef: "Factors Affecting the Rate of Transpiration",
  },
  {
    id: "bio-transport-plants-bm4-19",
    question:
      "To investigate the effect of light intensity on transpiration, a student places a bright halogen lamp 10 cm from a potometer shoot. Which confounding variable is most likely introduced, and how should it be controlled?",
    options: [
      "Increased humidity from the lamp; control by placing silica gel around the leaves",
      "Increased temperature from lamp heat; control by placing a water heat shield between them",
      "Increased wind speed from the lamp; control by sealing the shoot inside a dark box",
      "Decreased capillary radius from light; control by using a shorter glass capillary tube",
    ],
    answerIndex: 1,
    explanation:
      "A bright lamp placed close to a shoot radiates heat, raising the temperature around the leaves — which independently speeds up evaporation and confounds the light-intensity test. Placing a transparent water-filled tank (heat shield) between the lamp and shoot absorbs infrared heat while transmitting light. Sealing the shoot in a dark box would ruin the light test.",
    hints: [
      "Hold your hand 10 cm from a bright halogen bulb — what else besides light do you feel?",
      "How can you let light pass through to the leaves while blocking heat?",
    ],
    difficulty: "challenge",
    strategy: "identify and isolate the hidden confounding variable",
    guideRef: "Investigating Transpiration with a Potometer",
  },
  {
    id: "bio-transport-plants-bm4-20",
    question:
      "A student uses a potometer whose capillary tube has an internal radius of 0.5 mm. Over 4 minutes, the air bubble travels 32 mm. Using π = 3.14, what is the TOTAL volume of water taken up during those 4 minutes?",
    options: [
      "6.28 mm³",
      "50.24 mm³",
      "25.12 mm³",
      "100.48 mm³",
    ],
    answerIndex: 2,
    explanation:
      "Total volume = π × r² × distance = 3.14 × (0.5)² × 32 = 3.14 × 0.25 × 32 = 25.12 mm³. Common traps include dividing by 4 minutes to get 6.28 (the rate per minute, not total volume), forgetting to square 0.5 (3.14 × 0.5 × 32 = 50.24), or using diameter 1.0 mm instead of radius (100.48).",
    hints: [
      "Read the question carefully: does it ask for total volume or rate per minute?",
      "Compute r² carefully: what is 0.5 × 0.5?",
    ],
    difficulty: "challenge",
    strategy: "check whether the question asks for total volume or rate",
    guideRef: "Investigating Transpiration with a Potometer",
  },
];

// ── PAPER 5 (bio-transport-plants-bm5-01 .. bio-transport-plants-bm5-20) ────
// Spread: [5, 5, 5, 5] -> indices: 1, 3, 0, 2, 3, 1, 0, 2, 0, 3, 1, 2, 3, 0, 1, 2, 0, 3, 2, 1
const paper5: Paper<MCQ> = {
  id: "bio-transport-plants-bankmcq-5",
  title: "Question Bank — MCQ Paper 5",
  description:
    "Comprehensive core and applied practice spanning vascular tissue, root uptake, transpiration mechanisms, and transpiration vs translocation.",
  questions: [
    {
      id: "bio-transport-plants-bm5-01",
      question:
        "Which row accurately compares the transpiration stream and translocation in a flowering plant?",
      options: [
        "Transpiration stream: sucrose upward, active; Translocation: water both ways, passive",
        "Transpiration stream: water upward, passive; Translocation: sucrose both ways, active",
        "Transpiration stream: water both ways, passive; Translocation: minerals upward, active",
        "Transpiration stream: minerals upward, active; Translocation: sucrose downward only, passive",
      ],
      answerIndex: 1,
      explanation:
        "The transpiration stream is the passive upward movement of water (and mineral ions) in dead xylem, driven by evaporation, whereas translocation is movement of sucrose (and amino acids) both up and down living phloem requiring ATP for active loading. A classic exam error is claiming translocation goes downward only or that transpiration uses ATP.",
      hints: [
        "Use the cue: water + up + dead + passive = transpiration stream.",
        "Use the cue: sugar + either way + living + active loading = translocation.",
      ],
      difficulty: "warmup",
      guideRef: "Transpiration vs Translocation — Don't Confuse Them",
    },
    {
      id: "bio-transport-plants-bm5-02",
      question:
        "What happens to the end walls of immature xylem cells as they develop into mature xylem vessels?",
      options: [
        "They thicken into perforated sieve plates with living pores",
        "They fill with chloroplasts to generate ATP for water movement",
        "They fold inward to form one-way valves preventing backflow",
        "They break down completely to form continuous hollow tubes",
      ],
      answerIndex: 3,
      explanation:
        "As xylem cells mature, they die and their end walls break down completely, creating continuous hollow tubes from root to leaf with minimal resistance to water flow. Students often confuse xylem vessels with phloem sieve tube elements, whose end walls remain as perforated sieve plates.",
      hints: [
        "Compare the end walls of xylem vessels with those of phloem sieve tubes.",
        "Which structure gives water an uninterrupted column from root to leaf?",
      ],
      difficulty: "warmup",
      guideRef: "Xylem and Phloem — Structure and Function",
    },
    {
      id: "bio-transport-plants-bm5-03",
      question:
        "Why does a dicotyledonous leaf have a dense, finely branched network of veins rather than a single thick central vessel?",
      options: [
        "It places xylem and phloem close to every mesophyll cell for short transport distances",
        "It increases the thickness of the waxy cuticle across the upper epidermis",
        "It prevents water vapour from evaporating into the spongy mesophyll air spaces",
        "It enables mineral ions to diffuse directly into the leaf from surrounding air",
      ],
      answerIndex: 0,
      explanation:
        "A thin, branched network of leaf veins ensures every photosynthesising mesophyll cell lies very close to both xylem (for rapid water delivery) and phloem (for efficient removal of sucrose). Students sometimes overlook that veins serve BOTH water delivery and sugar export.",
      hints: [
        "Think about how far water would have to move across a wide leaf if there were only one central vein.",
        "Consider both substances entering and leaving mesophyll cells.",
      ],
      difficulty: "core",
      guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
    },
    {
      id: "bio-transport-plants-bm5-04",
      question:
        "Extension (beyond 4BI1): Along the symplast pathway across a root cortex, water moves from one living cell's cytoplasm to the next through which fine connections?",
      options: [
        "Stomatal pores",
        "Casparian strips",
        "Plasmodesmata",
        "Sieve plates",
      ],
      answerIndex: 2,
      explanation:
        "In the symplast pathway, water travels through living cytoplasm and passes between adjacent cortex cells via cytoplasmic bridges called plasmodesmata. A common mix-up is confusing plasmodesmata with Casparian strips (which block the apoplast pathway) or sieve plates (found in phloem).",
      hints: [
        "The symplast route stays inside living cytoplasm from cell to cell.",
        "Eliminate structures specific to leaves, the endodermal barrier, or phloem.",
      ],
      difficulty: "core",
      guideRef: "Root Hair Cells and Water and Ion Uptake",
    },
    {
      id: "bio-transport-plants-bm5-05",
      question:
        "Extension (beyond 4BI1): Which sequence correctly describes how guard cells open a stoma when sunlight illuminates a leaf?",
      options: [
        "Guard cells lose potassium → water enters by osmosis → cells become flaccid → pore opens",
        "Water enters by active transport → potassium leaves → cells shrink → pore opens",
        "Guard cells become flaccid → water potential falls → potassium enters → pore opens",
        "Active uptake of potassium → water potential falls → water enters by osmosis → cells become turgid",
      ],
      answerIndex: 3,
      explanation:
        "In light, guard cells actively take up potassium ions, lowering their water potential so water moves in by osmosis. The resulting turgor pressure bends their unevenly thickened walls outward, opening the pore. A common error is saying water itself enters by active transport or that flaccid cells open stomata.",
      hints: [
        "Start with the active ion movement triggered by light inside guard cells.",
        "Trace the effect on water potential, osmosis, and cell turgidity in order.",
      ],
      difficulty: "core",
      strategy: "follow the cause-and-effect chain step by step",
      guideRef: "Transpiration — Loss of Water Vapour",
    },
    {
      id: "bio-transport-plants-bm5-06",
      question:
        "Why does a leafy plant kept in still air transpire more slowly than an identical plant placed in a steady breeze?",
      options: [
        "Still air warms up less quickly, stopping all evaporation from mesophyll walls",
        "A humid boundary layer accumulates outside stomata, reducing the diffusion gradient",
        "Still air causes guard cells to lose potassium ions and seal the stomata shut",
        "Without wind bending the stem, xylem vessels cannot pull water upward by tension",
      ],
      answerIndex: 1,
      explanation:
        "In still air, water vapour exiting the stomata lingers just outside the leaf surface, building up a humid boundary layer that flattens the water vapour concentration gradient and slows diffusion. Wind blows this humid layer away, keeping the gradient steep. Thinking still air closes stomata directly is a common misconception.",
      hints: [
        "What builds up immediately outside open stomata when the surrounding air is not moving?",
        "How does that trapped moisture affect the water vapour concentration gradient?",
      ],
      difficulty: "core",
      guideRef: "Factors Affecting the Rate of Transpiration",
    },
    {
      id: "bio-transport-plants-bm5-07",
      question:
        "Many bubble potometers include a side water reservoir controlled by a tap. What is the purpose of opening this tap briefly between repeated measurements?",
      options: [
        "To push the air bubble back to the starting mark so another trial can be timed",
        "To inject extra air bubbles into the xylem vessels to speed up transpiration",
        "To add dissolved fertiliser ions to increase active transport in the cut shoot",
        "To drain all water out of the capillary tube so the shoot can dry out between runs",
      ],
      answerIndex: 0,
      explanation:
        "Opening the reservoir tap lets fresh water flow into the capillary tube, pushing the air bubble back toward the zero mark on the ruler so the student can repeat the timing or test a new environmental condition cleanly. Students sometimes mistake the reservoir for a nutrient tank or an air injector.",
      hints: [
        "Once the air bubble reaches the end of the ruler near the shoot, how do you reset it without taking the apparatus apart?",
        "Water from the reservoir flows toward the open end of the capillary tube.",
      ],
      difficulty: "core",
      guideRef: "Investigating Transpiration with a Potometer",
    },
    {
      id: "bio-transport-plants-bm5-08",
      question:
        "Extension (beyond 4BI1): On a sunny summer afternoon, a potato plant is actively photosynthesising and growing new underground tubers. Which row correctly names a source and a sink for translocation?",
      options: [
        "Source: underground tubers; sink: mature green leaves",
        "Source: dead stem xylem; sink: waxy leaf cuticle",
        "Source: mature green leaves; sink: developing underground tubers",
        "Source: soil mineral water; sink: spongy mesophyll air spaces",
      ],
      answerIndex: 2,
      explanation:
        "During sunny summer growth, mature green leaves produce sucrose by photosynthesis (the source), and phloem translocates it downward to developing tubers where it is stored as starch (the sink). Students often flip source and sink, or confuse storage tubers in summer (sinks) with sprouting tubers in spring (sources).",
      hints: [
        "Where is sucrose being made on a sunny afternoon?",
        "Where is that sucrose being delivered and stored for future use?",
      ],
      difficulty: "core",
      guideRef: "Transpiration vs Translocation — Don't Confuse Them",
    },
    {
      id: "bio-transport-plants-bm5-09",
      question:
        "Mature phloem sieve tube elements have no nucleus and very little cytoplasm, yet remain alive. How does this structure suit their function?",
      options: [
        "Reduced cytoplasm lowers resistance to sap flow while companion cells supply ATP",
        "Lack of a nucleus makes their walls lignified and waterproof against tension",
        "Empty lumens allow water vapour to diffuse rapidly upward to leaf stomata",
        "Having no nucleus allows them to absorb mineral ions directly from soil water",
      ],
      answerIndex: 0,
      explanation:
        "Having reduced cytoplasm and no nucleus creates an open pathway with low resistance for phloem sap moving through sieve plates, while closely linked companion cells retain full organelles to carry out respiration and supply ATP for active loading. Mistaking sieve tubes for lignified dead xylem tubes is a frequent trap.",
      hints: [
        "Why is an uncluttered interior helpful for a tube carrying flowing sap?",
        "Which neighbouring cell takes care of the metabolic workload for each sieve tube element?",
      ],
      difficulty: "core",
      guideRef: "Xylem and Phloem — Structure and Function",
    },
    {
      id: "bio-transport-plants-bm5-10",
      question:
        "Under a light microscope, a student views an unlabelled transverse section of a dicot plant organ. She sees a ring of distinct vascular bundles surrounding a central pith, with thick-walled lignified vessels on the inner face of each bundle. Which organ is on the slide?",
      options: [
        "A dicotyledonous root",
        "A dicotyledonous leaf blade",
        "A single root hair cell",
        "A dicotyledonous stem",
      ],
      answerIndex: 3,
      explanation:
        "A dicot stem is uniquely characterised by vascular bundles arranged in a ring near the outer edge around a central pith, with thick-walled xylem on the inner side and phloem on the outer side of each bundle. A dicot root instead has a central xylem star with no central pith, and a leaf has vascular bundles in veins with xylem above phloem.",
      hints: [
        "Match the pattern: peripheral ring of bundles + central pith + xylem on the inner side.",
        "Eliminate the root, whose xylem forms a solid star right at the centre.",
      ],
      difficulty: "core",
      guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
    },
    {
      id: "bio-transport-plants-bm5-11",
      question:
        "A healthy seedling is transferred from normal dilute soil water into pure distilled water. How does the initial rate of osmotic water entry into its root hair cells change?",
      options: [
        "It decreases because pure distilled water contains no mineral ions to pull water in",
        "It increases because pure water has the highest water potential, steepening the gradient",
        "It reverses because pure distilled water has a lower water potential than cell sap",
        "It drops to zero because root hair membranes only absorb water mixed with nitrate ions",
      ],
      answerIndex: 1,
      explanation:
        "Pure water has the highest possible water potential (zero solutes). Compared with dilute soil water, pure water creates an even steeper water potential gradient into the more concentrated root hair cell sap, accelerating osmotic entry. A common trap is confusing pure water (highest water potential) with concentrated salt water (lowest water potential).",
      hints: [
        "Does removing dissolved solutes from the outside solution raise or lower its water potential?",
        "A larger difference in water potential between outside and inside speeds up osmosis.",
      ],
      difficulty: "core",
      guideRef: "Root Hair Cells and Water and Ion Uptake",
    },
    {
      id: "bio-transport-plants-bm5-12",
      question:
        "Which property of water molecules allows evaporation at the leaves to pull a continuous, unbroken column of water up through the xylem of a tall tree?",
      options: [
        "Water molecules are actively pushed apart by ATP inside dead xylem vessels",
        "Water molecules have a very low boiling point so they rise as steam in xylem",
        "Cohesion between water molecules keeps the column intact under pulling tension",
        "Osmosis between neighbouring xylem vessels pumps liquid water upward against gravity",
      ],
      answerIndex: 2,
      explanation:
        "Attraction between water molecules — cohesion — holds the water molecules in xylem vessels together as a continuous column that can be pulled upward under tension from evaporating leaves without snapping. Students often mistakenly invoke osmosis inside hollow xylem vessels (which have no membranes across their lumen) or upward steam flow.",
      hints: [
        "Recall the term for attraction between water molecules that prevents the column from breaking.",
        "Remember that xylem vessels have no cross-membranes, so water moves through them as a continuous liquid column.",
      ],
      difficulty: "core",
      guideRef: "Transpiration — Loss of Water Vapour",
    },
    {
      id: "bio-transport-plants-bm5-13",
      question:
        "Using the four environmental factors (humidity, wind, light intensity, temperature), which change would produce the LARGEST decrease in a plant's transpiration rate?",
      options: [
        "Lowering humidity, turning on a fan, raising temperature, and brightening light",
        "Raising humidity, turning on a fan, raising temperature, and brightening light",
        "Lowering humidity, stopping airflow, lowering temperature, and brightening light",
        "Raising humidity, stopping airflow, lowering temperature, and placing in darkness",
      ],
      answerIndex: 3,
      explanation:
        "Using HWLT, transpiration falls when humidity rises (smaller gradient), airflow stops (humid boundary layer forms), temperature drops (slower evaporation), and light is removed (stomata close). Changing all four in the rate-lowering direction yields the steepest drop. A common trap is mixing up humidity's direction — HIGH humidity reduces transpiration.",
      hints: [
        "Check the mnemonic HWLT: which ONE of the four factors acts inversely (higher value = lower rate)?",
        "Pick the combination where all four factors push the transpiration rate downward.",
      ],
      difficulty: "core",
      guideRef: "Factors Affecting the Rate of Transpiration",
    },
    {
      id: "bio-transport-plants-bm5-14",
      question:
        "A geranium shoot with a total leaf surface area of 40 cm² absorbs 32.0 mm³ of water in 4 minutes during a potometer trial. What is the mean rate of water uptake per cm² of leaf surface?",
      options: [
        "0.20 mm³ min⁻¹ cm⁻²",
        "0.80 mm³ min⁻¹ cm⁻²",
        "8.00 mm³ min⁻¹ cm⁻²",
        "5.00 mm³ min⁻¹ cm⁻²",
      ],
      answerIndex: 0,
      explanation:
        "First find the shoot's volumetric rate: 32.0 mm³ ÷ 4 min = 8.0 mm³ min⁻¹. Next divide by total leaf surface area: 8.0 ÷ 40 cm² = 0.20 mm³ min⁻¹ cm⁻². Choosing 0.80 forgets to divide by 4 minutes (32.0 ÷ 40), choosing 8.00 forgets to divide by leaf area, and choosing 5.00 inverts the division (40 ÷ 8).",
      hints: [
        "Start by dividing total volume (32.0 mm³) by time (4 minutes) to get mm³ min⁻¹.",
        "Then divide that rate by the total leaf surface area (40 cm²).",
      ],
      difficulty: "challenge",
      strategy: "divide volume by time, then normalise by leaf surface area",
      guideRef: "Investigating Transpiration with a Potometer",
    },
    {
      id: "bio-transport-plants-bm5-15",
      question:
        "A ring of bark and phloem is removed all the way around a young tree trunk, leaving the deeper xylem untouched. Weeks later, the bark swells noticeably just ABOVE the cut, yet the leaves remain green and turgid. Why?",
      options: [
        "Water travels downward in outer phloem and pools above the cut while xylem carries sugars",
        "Inner xylem still carries water up to leaves while downward sucrose in outer phloem piles up",
        "Cutting the bark triggers rapid xylem growth above the ring while roots pump extra water",
        "Leaves stop photosynthesising immediately so starch drains out of the xylem into the bark",
      ],
      answerIndex: 1,
      explanation:
        "In a dicot stem, phloem lies on the outer side of the vascular bundles (near the bark) and xylem lies on the inner side. Leaving the inner xylem intact maintains the upward transpiration stream so leaves stay turgid, while removing the outer phloem blocks downward translocation of sucrose, causing sugars and water to accumulate and swell the tissue above the ring.",
      hints: [
        "Which tissue sits on the outer side of a stem's vascular ring, and which sits deeper inside?",
        "Match each tissue to what it carries (water upward vs sucrose downward from leaves).",
      ],
      difficulty: "challenge",
      strategy: "combine stem vascular layout with tissue functions",
      guideRef: "Transpiration vs Translocation — Don't Confuse Them",
    },
    {
      id: "bio-transport-plants-bm5-16",
      question:
        "How does active uptake of mineral ions into root hair cells indirectly help sustain water uptake by osmosis?",
      options: [
        "Mineral ions bind to cellulose walls and physically pull soil water inward",
        "Active uptake releases heat that evaporates soil water directly into root hairs",
        "Higher solute concentration inside the vacuole keeps cell water potential lower than soil",
        "Carrier proteins transport two water molecules every time they pump one nitrate ion",
      ],
      answerIndex: 2,
      explanation:
        "Actively accumulating mineral ions inside root hair cell sap keeps its solute concentration higher — and therefore its water potential lower — than the surrounding dilute soil water, preserving the water potential gradient needed for osmosis. Students often wrongly imagine carrier proteins actively pumping water alongside ions.",
      hints: [
        "What does increasing the concentration of dissolved ions inside a cell do to its water potential?",
        "Connect that water potential change to the driving force of osmosis.",
      ],
      difficulty: "challenge",
      guideRef: "Root Hair Cells and Water and Ion Uptake",
    },
    {
      id: "bio-transport-plants-bm5-17",
      question:
        "A leafy dicot stem is cut and stood in red-dyed water for 2 hours. When thin cross-sections of the stem and a leaf vein are inspected under a microscope, where does the red dye appear?",
      options: [
        "Inner side of the stem vascular ring, and upper side of the leaf vein",
        "Outer side of the stem vascular ring, and lower side of the leaf vein",
        "Outer side of the stem vascular ring, and upper side of the leaf vein",
        "Central pith of the stem, and lower epidermis of the leaf blade",
      ],
      answerIndex: 0,
      explanation:
        "Red-dyed water is drawn upward exclusively through the xylem in the transpiration stream. In a dicot stem, xylem occupies the inner side of each bundle in the peripheral ring; in a leaf vein, xylem lies on the upper (adaxial) side. Selecting outer stem or lower leaf vein confuses xylem with phloem.",
      hints: [
        "First determine which vascular tissue transports dyed water upward.",
        "Then recall that tissue's exact position in both a dicot stem and a leaf vein.",
      ],
      difficulty: "challenge",
      strategy: "trace dyed water through xylem across two organs",
      guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
    },
    {
      id: "bio-transport-plants-bm5-18",
      question:
        "A student measures a plant's transpiration rate across increasing wind speeds from 0 m/s up to very strong gusts. At first the rate rises steeply, then it levels off and slightly drops at extreme wind speed. What best explains this pattern?",
      options: [
        "Strong wind raises air humidity to 100%, reversing the water vapour gradient",
        "Strong wind blows away the leaf's waxy cuticle, sealing the mesophyll walls",
        "Strong wind freezes water inside the xylem vessels, blocking upward tension",
        "Wind removes the boundary layer at first, but water stress causes stomata to close",
      ],
      answerIndex: 3,
      explanation:
        "Increasing wind initially disperses the humid boundary layer around leaves, steepening the gradient and raising transpiration rapidly. However, once the boundary layer is gone, extreme wind causes excessive water loss so guard cells become flaccid and stomata close to prevent severe wilting, capping or reducing the rate.",
      hints: [
        "Break the graph into two phases: gentle wind (removing still humid air) vs extreme drying wind.",
        "How do guard cells protect a leaf when water loss becomes too rapid?",
      ],
      difficulty: "challenge",
      guideRef: "Factors Affecting the Rate of Transpiration",
    },
    {
      id: "bio-transport-plants-bm5-19",
      question:
        "Which experimental treatment would halt translocation of sucrose out of a leaf while allowing the transpiration stream through the same leaf to continue normally?",
      options: [
        "Coating both leaf surfaces completely with airtight waterproof petroleum jelly",
        "Cutting the petiole in dry air so air locks block all hollow xylem vessels",
        "Steam-killing a narrow band of living phloem in the petiole, leaving its xylem intact",
        "Sealing the entire leaf inside a transparent chamber maintained at 100% humidity",
      ],
      answerIndex: 2,
      explanation:
        "Translocation needs living phloem sieve tubes, so killing a band of phloem in the petiole stops sucrose leaving the leaf, while water still rises through the intact dead xylem and transpiration continues. A respiratory inhibitor would not work cleanly, because guard cells also need ATP to open stomata. Blocking stomata, introducing xylem air locks, or using 100% humidity would all stop transpiration instead.",
      hints: [
        "Compare the energy requirements of transpiration (passive, dead tissue) vs translocation (active loading, living tissue).",
        "Which treatment destroys living phloem cells without blocking stomata or xylem?",
      ],
      difficulty: "challenge",
      strategy: "exploit active-vs-passive difference between phloem and xylem",
      guideRef: "Transpiration vs Translocation — Don't Confuse Them",
    },
    {
      id: "bio-transport-plants-bm5-20",
      question:
        "While assembling a potometer, a student forgets to seal the joint around the cut stem with petroleum jelly, allowing a small air leak at the junction. How will this affect the air bubble's movement in the capillary tube?",
      options: [
        "The bubble will move twice as fast because extra air pushes water up the stem",
        "The bubble will move slower or stop because suction draws air through the leak",
        "The bubble will reverse direction as leaves pump water back down the xylem",
        "The bubble's speed will be unchanged because capillary width stays constant",
      ],
      answerIndex: 1,
      explanation:
        "Transpiration creates suction (negative pressure) inside the potometer tubing. If the stem junction is not airtight, outside air is pulled in through the leak rather than drawing water along the capillary tube, so the bubble moves abnormally slowly or stops, invalidating the measurement. Thinking a leak speeds up the bubble is a common misconception.",
      hints: [
        "Imagine trying to drink through a straw that has a pinhole near the top.",
        "When tension pulls on an unsealed tube, what enters more easily: outside air or the water column?",
      ],
      difficulty: "challenge",
      guideRef: "Investigating Transpiration with a Potometer",
    },
  ],
};

// ── PAPER 6 (bio-transport-plants-bm6-01 .. bio-transport-plants-bm6-20) ────
// Spread: [5, 5, 5, 5] -> indices: 2, 0, 3, 1, 2, 0, 1, 3, 2, 1, 0, 3, 1, 2, 3, 0, 1, 0, 3, 2
const paper6: Paper<MCQ> = {
  id: "bio-transport-plants-bankmcq-6",
  title: "Question Bank — MCQ Paper 6",
  description:
    "Exam-style data analysis, potometer calculations, experimental evaluation, and synoptic plant transport challenges.",
  questions: [
    {
      id: "bio-transport-plants-bm6-01",
      question:
        "Why do flowering plants transport carbohydrates through phloem sieve tubes mainly as sucrose rather than directly as starch?",
      options: [
        "Starch molecules are gases at leaf temperature and escape through open stomata",
        "Sucrose is made of mineral ions that pass freely through dead lignified xylem",
        "Sucrose dissolves in water to travel in phloem sap, whereas starch is insoluble",
        "Starch cannot be converted back into glucose inside growing roots or fruits",
      ],
      answerIndex: 2,
      explanation:
        "Phloem translocation carries dissolved organic solutes in watery sap; sucrose is soluble and can be actively loaded and moved through sieve tubes, whereas starch is an insoluble polymer suited for compact local storage rather than transport. Confusing soluble sucrose with insoluble starch is a frequent exam mistake.",
      hints: [
        "Can an insoluble solid easily dissolve and flow in watery phloem sap?",
        "Distinguish the soluble transport sugar from the insoluble storage carbohydrate.",
      ],
      difficulty: "core",
      guideRef: "Xylem and Phloem — Structure and Function",
    },
    {
      id: "bio-transport-plants-bm6-02",
      question:
        "Which summary correctly states the position of xylem and phloem in ALL THREE organs of a dicotyledonous plant?",
      options: [
        "Root: central xylem star, phloem between arms; Stem: ring, xylem inner; Leaf: xylem upper",
        "Root: outer xylem ring; Stem: central xylem star; Leaf: xylem lower, phloem upper",
        "Root: central phloem star; Stem: ring, phloem inner; Leaf: xylem upper, phloem lower",
        "Root: central xylem star; Stem: scattered bundles; Leaf: phloem upper, xylem lower",
      ],
      answerIndex: 0,
      explanation:
        "In dicotyledonous plants, root xylem forms a central star with phloem tucked between its arms; stem vascular bundles form a peripheral ring with xylem on the inside and phloem on the outside; and leaf veins have xylem on the upper surface and phloem on the lower surface. Swapping root and stem layouts or flipping leaf vein layers is a classic exam pitfall.",
      hints: [
        "Check each organ separately: root (central star), stem (outer ring), leaf vein (upper vs lower).",
        "Remember: in stems xylem is inside; in leaf veins xylem is on top.",
      ],
      difficulty: "core",
      guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
    },
    {
      id: "bio-transport-plants-bm6-03",
      question:
        "A gardener pulls a young seedling roughly out of dry soil, stripping away most of its root hairs before replanting it in damp compost. Why does the seedling wilt over the next 24 hours despite damp compost?",
      options: [
        "Replanting in damp compost blocks all oxygen and stops passive water osmosis",
        "Torn roots release sucrose into the soil, pulling water out of the leaves",
        "Without root hairs, leaf stomata lock open permanently even in darkness",
        "Loss of root hairs drastically cuts root surface area, so transpiration exceeds uptake",
      ],
      answerIndex: 3,
      explanation:
        "Root hairs provide the vast surface area needed for rapid water absorption from soil. Stripping them away sharply lowers the rate of water uptake so that daytime transpiration exceeds absorption, cells lose turgor pressure, and the seedling wilts until new root hairs grow. Thinking damp compost blocks osmosis misunderstands how osmosis works.",
      hints: [
        "What is the primary structural adaptation provided by millions of fine root hairs?",
        "What happens to a plant when water loss from leaves outpaces water absorption at the roots?",
      ],
      difficulty: "core",
      guideRef: "Root Hair Cells and Water and Ion Uptake",
    },
    {
      id: "bio-transport-plants-bm6-04",
      question:
        "On a dry afternoon, a herbaceous plant absorbs water through its roots at 12 cm³ per hour while transpiring water vapour from its leaves at 18 cm³ per hour. What happens to the plant's cells over the next hour?",
      options: [
        "Cells absorb extra water, increasing turgor pressure and stiffening the stem",
        "Cells lose water and turgor pressure, becoming flaccid so the plant wilts",
        "Xylem vessels thicken with extra lignin to store the missing 6 cm³ of water",
        "Mesophyll cells raise their water potential and stop drawing water from xylem",
      ],
      answerIndex: 1,
      explanation:
        "Because transpiration (18 cm³ h⁻¹) exceeds water uptake (12 cm³ h⁻¹), the plant suffers a net water deficit of 6 cm³ per hour. Cells lose water by osmosis, turgor pressure falls, cells become flaccid, and the non-woody stem and leaves droop (wilt). Students sometimes miss that wilting happens whenever loss exceeds uptake, even though the roots are still absorbing some water.",
      hints: [
        "Compare the rate of water entering the plant (12 cm³/h) with the rate leaving (18 cm³/h).",
        "When there is a net loss of water from plant cells, what happens to turgor pressure?",
      ],
      difficulty: "core",
      guideRef: "Transpiration — Loss of Water Vapour",
    },
    {
      id: "bio-transport-plants-bm6-05",
      question:
        "Two identical leafy shoots are weighed over 1 hour at the same light intensity and 20 °C in still air. Shoot 1 (30% relative humidity) loses 4.2 g of water, while Shoot 2 (85% relative humidity) loses 0.9 g. Why did Shoot 2 lose far less water?",
      options: [
        "Higher humidity chilled the air around Shoot 2 and slowed mesophyll evaporation",
        "Higher humidity blocked sunlight from reaching guard cells, closing all stomata",
        "Higher humidity made the water vapour concentration gradient across stomata much smaller",
        "Higher humidity caused liquid water to enter Shoot 2 through the waxy cuticle",
      ],
      answerIndex: 2,
      explanation:
        "With temperature, light, and airflow controlled, raising surrounding relative humidity from 30% to 85% reduces the difference in water vapour concentration between the moist leaf air spaces and the outside air. A shallower concentration gradient slows outward diffusion of water vapour through stomata. Blaming temperature or light ignores that both were held constant.",
      hints: [
        "Identify the ONLY environmental variable that differed between Shoot 1 and Shoot 2.",
        "Explain how higher outside water vapour concentration changes the diffusion gradient.",
      ],
      difficulty: "core",
      guideRef: "Factors Affecting the Rate of Transpiration",
    },
    {
      id: "bio-transport-plants-bm6-06",
      question:
        "A student uses a bubble potometer to compare transpiration in two different plant species, ivy and geranium. Why should she divide each shoot's water uptake rate by its total leaf surface area?",
      options: [
        "The two shoots may differ in total leaf area, so dividing enables a fair comparison per cm²",
        "The capillary tube radius changes whenever a different plant species is connected",
        "Larger leaves always have thicker waxy cuticles that stop water uptake completely",
        "Dividing by leaf area converts water uptake into the exact rate of phloem translocation",
      ],
      answerIndex: 0,
      explanation:
        "Total leaf surface area is a structural variable that strongly affects total water loss: a shoot with twice the leaf area will naturally take up more water even if its leaves transpire at the same rate per cm². Expressing uptake per unit leaf area (e.g. mm³ min⁻¹ cm⁻²) controls for shoot size so species can be compared fairly.",
      hints: [
        "What if the geranium shoot had 6 large leaves while the ivy shoot had 6 small leaves?",
        "How do scientists control for unequal leaf area when comparing two shoots?",
      ],
      difficulty: "core",
      guideRef: "Investigating Transpiration with a Potometer",
    },
    {
      id: "bio-transport-plants-bm6-07",
      question:
        "Which row accurately pairs structural features with xylem vessels and phloem sieve tube elements?",
      options: [
        "Xylem: living, sieve plates, no lignin; Phloem: dead, lignified, hollow tubes",
        "Xylem: dead, lignified, no end walls; Phloem: living, sieve plates, companion cells",
        "Xylem: dead, companion cells, no lignin; Phloem: living, lignified, no end walls",
        "Xylem: living, lignified, sieve plates; Phloem: dead, hollow tubes, companion cells",
      ],
      answerIndex: 1,
      explanation:
        "Xylem vessels are dead, hollow, lignified tubes whose end walls have broken down; phloem consists of living sieve tube elements joined by perforated sieve plates and supported by companion cells. Swapping dead/living or pairing companion cells with xylem are the most frequent errors.",
      hints: [
        "Check three traits for xylem: dead, lignified, no end walls.",
        "Check three traits for phloem: living, sieve plates, companion cells.",
      ],
      difficulty: "core",
      guideRef: "Transpiration vs Translocation — Don't Confuse Them",
    },
    {
      id: "bio-transport-plants-bm6-08",
      question:
        "Extension (beyond 4BI1): Why does water move faster across the outer root cortex via the apoplast pathway than via the symplast pathway?",
      options: [
        "Apoplast water is pushed rapidly by ATP-powered pumps in the cellulose cell walls",
        "Symplast water is blocked by the Casparian strip right at the root hair epidermis",
        "Apoplast water travels straight through dead xylem vessels inside the outer cortex",
        "Apoplast water flows through porous cell walls without crossing cell membranes or cytoplasm",
      ],
      answerIndex: 3,
      explanation:
        "Along the apoplast pathway, water moves freely through the open spaces in cellulose cell walls without needing to cross partially permeable membranes or pass through viscous cytoplasm and narrow plasmodesmata, making it faster until it reaches the Casparian strip at the endodermis. Attributing its speed to ATP pumps is a common misconception.",
      hints: [
        "Compare the physical obstacles in cellulose cell walls versus living cytoplasm and membranes.",
        "Remember that both cortex pathways are passive — neither uses ATP pumps.",
      ],
      difficulty: "core",
      guideRef: "Root Hair Cells and Water and Ion Uptake",
    },
    {
      id: "bio-transport-plants-bm6-09",
      question:
        "Although transpiration causes plants to lose large volumes of water vapour, why is the resulting transpiration stream still vital for plant survival?",
      options: [
        "It transports sucrose from leaves down to growing roots and storage organs",
        "It supplies oxygen gas from soil water up to photosynthesising palisade cells",
        "It carries water and dissolved mineral ions from roots up to leaves for growth and turgor",
        "It generates ATP inside dead xylem vessels to power stomatal closing at night",
      ],
      answerIndex: 2,
      explanation:
        "The transpiration stream continuously delivers water from soil to leaves (needed for photosynthesis and maintaining cell turgor) while carrying dissolved mineral ions such as nitrate and magnesium upward to every living tissue. Confusing the transpiration stream with phloem sugar transport or claiming dead xylem generates ATP are classic misconceptions.",
      hints: [
        "What two things travel upward from roots to leaves inside the xylem?",
        "Eliminate functions belonging to phloem translocation or living cell respiration.",
      ],
      difficulty: "core",
      guideRef: "Transpiration — Loss of Water Vapour",
    },
    {
      id: "bio-transport-plants-bm6-10",
      question:
        "A bubble potometer has a capillary tube with an internal DIAMETER of 2.0 mm. Over 5 minutes, the air bubble moves 30 mm. Using π = 3.14, what is the rate of water uptake in mm³ min⁻¹?",
      options: [
        "75.36 mm³ min⁻¹",
        "18.84 mm³ min⁻¹",
        "94.20 mm³ min⁻¹",
        "37.68 mm³ min⁻¹",
      ],
      answerIndex: 1,
      explanation:
        "An internal diameter of 2.0 mm means the radius is r = 2.0 ÷ 2 = 1.0 mm. Total volume = π × r² × distance = 3.14 × (1.0)² × 30 = 94.20 mm³. Dividing by 5 minutes gives 94.20 ÷ 5 = 18.84 mm³ min⁻¹. Using diameter 2.0 mm directly as r gives the classic trap 75.36 mm³ min⁻¹, forgetting to divide by 5 min gives 94.20, and using π × d × distance ÷ 5 gives 37.68.",
      hints: [
        "Read carefully: you are given the DIAMETER (2.0 mm), not the radius — halve it first!",
        "Find Volume = 3.14 × r² × 30, then divide by 5 minutes.",
      ],
      difficulty: "challenge",
      strategy: "convert diameter to radius before applying πr²d",
      guideRef: "Investigating Transpiration with a Potometer",
    },
    {
      id: "bio-transport-plants-bm6-11",
      question:
        "A leafy shoot is tested in a potometer across four trials: Trial 1 (15 °C, dark, still air) = 1.2 mm³ min⁻¹; Trial 2 (15 °C, bright light, still air) = 4.8 mm³ min⁻¹; Trial 3 (15 °C, bright light, fan on) = 11.4 mm³ min⁻¹; Trial 4 (28 °C, bright light, fan on) = 18.6 mm³ min⁻¹. Which pair of trials isolates the effect of air movement alone?",
      options: [
        "Trial 2 and Trial 3",
        "Trial 1 and Trial 3",
        "Trial 3 and Trial 4",
        "Trial 1 and Trial 4",
      ],
      answerIndex: 0,
      explanation:
        "To test air movement validly, only wind speed may change while temperature and light intensity stay identical. Comparing Trial 2 (15 °C, bright light, still air) with Trial 3 (15 °C, bright light, fan on) changes airflow alone. Comparing Trial 1 and Trial 3 changes BOTH light and wind, while Trial 3 and Trial 4 isolates temperature instead.",
      hints: [
        "In a fair test, only ONE independent variable should differ between the two trials compared.",
        "Find the pair that shares the exact same temperature and light condition, differing only in fan status.",
      ],
      difficulty: "challenge",
      strategy: "control all variables except the one being tested",
      guideRef: "Factors Affecting the Rate of Transpiration",
    },
    {
      id: "bio-transport-plants-bm6-12",
      question:
        "Sap-feeding aphids pierce a single transport tube in a dicot stem using a needle-like mouthpart (stylet). Chemical analysis of sap dripping from the cut stylet reveals abundant sucrose and amino acids, but no starch. Which tissue did the stylet enter, and in which part of the stem vascular bundle?",
      options: [
        "Xylem vessel on the inner side of the vascular bundle",
        "Xylem vessel on the outer side of the vascular bundle",
        "Phloem sieve tube on the inner side of the vascular bundle",
        "Phloem sieve tube on the outer side of the vascular bundle",
      ],
      answerIndex: 3,
      explanation:
        "High sucrose and amino acid concentrations uniquely identify phloem sap (translocation). In a dicotyledonous stem, phloem is located on the outer side of each vascular bundle (towards the cortex and epidermis), making it accessible to shallow aphid stylets. Putting phloem on the inner side confuses its stem position with xylem.",
      hints: [
        "Which transport tissue carries dissolved sucrose and amino acids?",
        "In a dicot stem vascular bundle, is that tissue on the inner side or the outer side?",
      ],
      difficulty: "challenge",
      strategy: "link solute composition to tissue and stem anatomy",
      guideRef: "Transpiration vs Translocation — Don't Confuse Them",
    },
    {
      id: "bio-transport-plants-bm6-13",
      question:
        "Roots containing 2.5 mmol/dm³ of nitrate ions are bathed in aerated water containing 0.1 mmol/dm³ of nitrate ions. When the solution is chilled from 22 °C to 4 °C, nitrate uptake drops by 85%. What best explains this sharp decrease?",
      options: [
        "Cold water makes the waxy cuticle around root hairs thicker and waterproof",
        "Low temperature slows aerobic respiration, cutting ATP available for active transport",
        "At 4 °C, nitrate ions reverse direction and leave root hairs by passive osmosis",
        "Low temperature increases the soil nitrate concentration above 2.5 mmol/dm³",
      ],
      answerIndex: 1,
      explanation:
        "Uptake from 0.1 mmol/dm³ into 2.5 mmol/dm³ is active transport against the concentration gradient, requiring ATP from enzyme-controlled aerobic respiration. Chilling roots to 4 °C sharply reduces kinetic energy and respiratory enzyme activity, starving membrane carrier proteins of ATP. Root hairs have no waxy cuticle, and osmosis only moves water.",
      hints: [
        "Compare 0.1 mmol/dm³ outside with 2.5 mmol/dm³ inside: is this diffusion or active transport?",
        "How does lowering temperature from 22 °C to 4 °C affect enzyme-controlled respiration and ATP supply?",
      ],
      difficulty: "challenge",
      guideRef: "Root Hair Cells and Water and Ion Uptake",
    },
    {
      id: "bio-transport-plants-bm6-14",
      question:
        "A student compares transverse microscope slides of a dicotyledonous root and a dicotyledonous stem. Which statement accurately describes a genuine structural difference between the two?",
      options: [
        "Only the stem contains both xylem and phloem; the root contains xylem vessels alone",
        "The root arranges vascular bundles in an outer ring, while the stem has a central xylem star",
        "The root has a central xylem star inside an endodermis, while the stem has bundles in an outer ring",
        "In the root phloem sits on the outer edge of the cortex, while in the stem phloem fills the central pith",
      ],
      answerIndex: 2,
      explanation:
        "Both organs contain xylem and phloem, but in a dicot root the xylem forms a central star-shaped core (with phloem between the arms) surrounded by an endodermis, whereas in a dicot stem vascular bundles form a ring near the outer edge around a central pith. Swapping root and stem layouts or thinking roots lack phloem are common errors.",
      hints: [
        "Recall that roots also need sugars from leaves, so both organs must contain phloem.",
        "Contrast the central star inside an endodermis with the peripheral ring of vascular bundles.",
      ],
      difficulty: "challenge",
      guideRef: "Position of Vascular Tissue in Root, Stem and Leaf",
    },
    {
      id: "bio-transport-plants-bm6-15",
      question:
        "A biologist coats ONLY the upper surface of ten broad dicot leaves with clear waterproof varnish and compares their daily water loss with ten uncoated control leaves. Water loss drops by just 6%. What does this finding best show?",
      options: [
        "Water vapour cannot escape through stomata on either leaf surface during daylight",
        "The clear varnish dissolves in sunlight and allows normal upper-surface transpiration",
        "94% of water is lost through the stem bark rather than through the leaves",
        "Most stomata lie on the lower surface, while the upper cuticle already limits water loss",
      ],
      answerIndex: 3,
      explanation:
        "Sealing the upper surface cut water loss by only 6% because the upper epidermis already has a waterproof waxy cuticle and few (or no) stomata, whereas roughly 94% of transpiration continued unabated through the abundant stomata on the uncoated lower surface. Assuming the varnish failed ignores why upper-surface water loss is naturally tiny.",
      hints: [
        "If 94% of water loss STILL occurred with the upper surface sealed, where was it escaping?",
        "Why was upper-surface water loss small even before varnishing?",
      ],
      difficulty: "challenge",
      strategy: "interpret quantitative percentage reduction",
      guideRef: "Transpiration — Loss of Water Vapour",
    },
    {
      id: "bio-transport-plants-bm6-16",
      question:
        "Over 2 hours, a leafy shoot in a sealed potometer takes up 12.0 cm³ of water (mass 12.0 g), while a balance beneath the whole potometer records a total mass loss of 11.7 g. What best explains the 0.3 g difference?",
      options: [
        "About 0.3 g of absorbed water was retained for photosynthesis and cell expansion",
        "About 0.3 g of water vapour diffused inward from the laboratory air through stomata",
        "About 0.3 g of dissolved sucrose evaporated out of the leaf phloem into the air",
        "The balance was faulty because 100% of water absorbed by a shoot must be transpired",
      ],
      answerIndex: 0,
      explanation:
        "Almost all water taken up (11.7 g of 12.0 g, or 97.5%) evaporated from the leaves and left the apparatus, causing the mass drop; the remaining 0.3 g stayed inside the shoot because a small fraction of absorbed water is used in photosynthesis and cell expansion/turgor. Assuming 100% of absorbed water is transpired overlooks this key limitation of potometers.",
      hints: [
        "Water absorbed (12.0 g) is slightly greater than water lost to the air (11.7 g) — where did the extra 0.3 g go?",
        "Recall the two biological uses of water inside a shoot besides transpiration.",
      ],
      difficulty: "challenge",
      strategy: "apply mass balance to potometer limitations",
      guideRef: "Investigating Transpiration with a Potometer",
    },
    {
      id: "bio-transport-plants-bm6-17",
      question:
        "On a cool, foggy morning (12 °C, 98% relative humidity) just after sunrise, stomata on a meadow plant open wide in response to light, yet its transpiration rate stays extremely low. Why?",
      options: [
        "Open stomata pump foggy water droplets straight into the mesophyll air spaces",
        "Near-saturated air leaves almost no water vapour gradient, and low temperature slows evaporation",
        "Light intensity at sunrise closes guard cells by removing potassium ions rapidly",
        "High humidity hardens the waxy cuticle so water cannot move up the stem xylem",
      ],
      answerIndex: 1,
      explanation:
        "Even when light opens the stomata, 98% relative humidity means the outside air holds nearly as much water vapour as the leaf air spaces, eliminating the diffusion gradient; simultaneously, 12 °C gives water molecules low kinetic energy so evaporation is slow. Students often assume open stomata alone guarantee fast transpiration.",
      hints: [
        "Opening stomata provides a pathway, but what driving force is still needed for net diffusion out?",
        "Check BOTH environmental conditions stated: 98% humidity and 12 °C.",
      ],
      difficulty: "challenge",
      guideRef: "Factors Affecting the Rate of Transpiration",
    },
    {
      id: "bio-transport-plants-bm6-18",
      question:
        "Extension (beyond 4BI1): In autumn, before shedding its leaves, a deciduous tree breaks down leaf proteins into amino acids and transports them down to the trunk and roots for winter storage. Which accurately describes this process?",
      options: [
        "Translocation through living phloem with yellowing leaves acting as the source",
        "Transpiration through dead xylem with yellowing leaves acting as the sink",
        "Passive diffusion through lignified xylem driven by autumn wind speed",
        "Cuticular evaporation through guard cells powered by osmotic turgor loss",
      ],
      answerIndex: 0,
      explanation:
        "Transporting dissolved amino acids from leaves to roots for storage is translocation in living phloem sieve tubes (with companion cells supplying ATP for active loading). Because the yellowing leaves are exporting amino acids into the phloem and the trunk/roots are receiving them, the leaves are the source and the trunk/roots are the sink.",
      hints: [
        "Identify the transported solute (amino acids) and match it to xylem or phloem.",
        "Which organ is releasing solutes into the transport tissue — source or sink?",
      ],
      difficulty: "challenge",
      guideRef: "Transpiration vs Translocation — Don't Confuse Them",
    },
    {
      id: "bio-transport-plants-bm6-19",
      question:
        "In a potometer with a capillary internal radius of 0.4 mm, a shoot absorbs water at a steady rate of 2.512 mm³ min⁻¹. Using π = 3.14, how many minutes will it take for the air bubble to travel 40 mm?",
      options: [
        "16.0 minutes",
        "4.0 minutes",
        "20.1 minutes",
        "8.0 minutes",
      ],
      answerIndex: 3,
      explanation:
        "First find the volume displaced when the bubble moves 40 mm: Volume = π × r² × distance = 3.14 × (0.4)² × 40 = 3.14 × 0.16 × 40 = 20.096 mm³. Then Time = Volume ÷ Rate = 20.096 ÷ 2.512 = 8.0 minutes. Common traps are dividing raw distance 40 mm by volume rate 2.512 mm³ min⁻¹ (15.9, close to 16.0), stopping at the volume 20.1 mm³, or mis-squaring 0.4.",
      hints: [
        "First calculate the volume of a 40 mm cylinder of water in the capillary: Volume = 3.14 × 0.4² × 40.",
        "Then rearrange Rate = Volume ÷ Time to find Time = Volume ÷ Rate.",
      ],
      difficulty: "challenge",
      strategy: "compute volume for 40 mm, then divide by volumetric rate",
      guideRef: "Investigating Transpiration with a Potometer",
    },
    {
      id: "bio-transport-plants-bm6-20",
      question:
        "A genetic mutation prevents a young dicot plant from depositing lignin in its xylem vessel walls, although the cells still lose their end walls and cytoplasm. What is the most likely outcome on a warm, sunny afternoon?",
      options: [
        "The plant will transpire twice as fast because thinner walls hold wider water columns",
        "Phloem sieve tubes will take over water transport and prevent any wilting",
        "Xylem walls will collapse inward under tension and leak water laterally, causing wilting",
        "Root hair cells will pump extra sucrose into the xylem to stiffen the hollow vessels",
      ],
      answerIndex: 2,
      explanation:
        "Lignin provides the mechanical rigidity xylem walls need to withstand the negative pressure (tension) of the transpiration stream, and makes the inner wall waterproof. Without lignin, warm sunny transpiration tension pulls the weak walls inward until they collapse and lets water leak laterally out of the vessels, causing severe wilting.",
      hints: [
        "Recall the TWO main jobs of lignin in xylem vessel walls.",
        "What happens to a thin, unreinforced drinking straw when you suck hard on it?",
      ],
      difficulty: "challenge",
      guideRef: "Xylem and Phloem — Structure and Function",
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
