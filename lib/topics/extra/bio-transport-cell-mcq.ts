import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-transport-cell-bm1-11",
    question:
      "Urea is a waste product made inside liver cells. How does urea move out of these cells into the blood plasma?",
    options: [
      "By diffusion from higher urea concentration inside the cell to lower concentration in blood plasma",
      "By osmosis from higher water potential inside the cell to lower water potential in blood plasma",
      "By active transport from higher urea concentration inside the cell to lower concentration in plasma",
      "By osmosis from lower urea concentration inside the cell to higher concentration in blood plasma",
    ],
    answerIndex: 0,
    explanation:
      "Urea builds up inside cells, creating a higher concentration inside than in the surrounding blood plasma, so it leaves passively by diffusion down its concentration gradient. A common misconception is to call any movement across a membrane osmosis, but osmosis applies exclusively to water molecules, and moving down a gradient does not require active transport.",
    guideRef: "Diffusion",
    difficulty: "warmup",
    hints: [
      "Identify whether urea is water or a dissolved solute particle.",
      "Compare the concentration of urea inside the cell with its concentration in blood plasma.",
      "Passive movement of solute particles down a concentration gradient is diffusion.",
    ],
  },
  {
    id: "bio-transport-cell-bm1-12",
    question:
      "In the dark, respiring leaf mesophyll cells use up oxygen faster than it is produced. How does oxygen enter these mesophyll cells from the air spaces inside the leaf?",
    options: [
      "By active transport using ATP because oxygen is moving down its concentration gradient",
      "By osmosis through the cell membrane because leaf air spaces have a higher water potential",
      "By diffusion from lower oxygen concentration in the air spaces to higher concentration in cells",
      "By diffusion from higher oxygen concentration in the air spaces to lower concentration in cells",
    ],
    answerIndex: 3,
    explanation:
      "Respiration lowers the oxygen concentration inside mesophyll cells below that of the leaf air spaces, so oxygen diffuses passively into the cells down its concentration gradient. Students often confuse direction or assume living cells must spend ATP for every uptake, yet oxygen exchange is passive diffusion.",
    guideRef: "Diffusion",
    difficulty: "warmup",
    hints: [
      "Respiration consumes oxygen inside the mesophyll cells, lowering its concentration there.",
      "Particles diffuse passively from higher concentration to lower concentration.",
    ],
  },
  {
    id: "bio-transport-cell-bm1-13",
    question:
      "Continuous blood flow past the alveoli in the lungs helps oxygen enter the blood rapidly. Which factor affecting diffusion rate does this blood flow directly maintain?",
    options: [
      "It raises the temperature of oxygen molecules so their kinetic energy increases sharply",
      "It increases the total surface area of the alveolar walls by stretching the air sacs",
      "It maintains a steep concentration gradient by carrying absorbed oxygen away continuously",
      "It makes the capillary walls thicker so more oxygen molecules can dissolve in them",
    ],
    answerIndex: 2,
    explanation:
      "Fresh deoxygenated blood arriving at the alveoli and oxygenated blood flowing away keeps oxygen concentration low in the blood compared with alveolar air, preserving a steep concentration gradient for fast diffusion. Students sometimes think blood flow changes membrane surface area or temperature, but its direct role is keeping the gradient steep.",
    guideRef: "Diffusion",
    difficulty: "core",
    hints: [
      "Think about what would happen to the oxygen concentration in alveolar blood if blood stopped flowing.",
      "Which of the four diffusion factors depends on the difference in concentration across a surface?",
      "Removing oxygen keeps the concentration low on the blood side.",
    ],
  },
  {
    id: "bio-transport-cell-bm1-14",
    question:
      "Two membranes have identical surface area, temperature, and oxygen concentration gradient, but Membrane X is one cell thick while Membrane Y is four cells thick. How does the rate of oxygen diffusion compare?",
    options: [
      "Oxygen diffuses faster across Membrane Y because four layers hold more oxygen particles",
      "Oxygen diffuses faster across Membrane X because the diffusion distance is shorter",
      "Oxygen diffuses at the same rate across both because the concentration gradient is equal",
      "Oxygen cannot diffuse across Membrane Y because four cell layers block passive movement",
    ],
    answerIndex: 1,
    explanation:
      "A thinner membrane gives a shorter diffusion distance, so particles reach the other side more quickly and the net rate of diffusion is higher across Membrane X. A common trap is assuming equal concentration gradients guarantee equal diffusion rates while overlooking diffusion distance.",
    guideRef: "Diffusion",
    difficulty: "core",
    hints: [
      "Recall all four factors that govern the rate of diffusion.",
      "Here surface area, temperature, and concentration gradient are held constant.",
      "Shorter diffusion distance produces faster net movement.",
    ],
  },
  {
    id: "bio-transport-cell-bm1-15",
    question:
      "Which statement accurately describes the water potential (Ψ) scale used to predict osmosis in aqueous solutions?",
    options: [
      "Pure water has a water potential of 100 kPa and adding solutes lowers it toward 0 kPa",
      "Pure water has a water potential of 0 kPa and adding solutes raises it to positive values",
      "Concentrated solutions have higher water potentials than dilute solutions at the same temperature",
      "Pure water has the highest water potential at 0 kPa and dissolving solutes makes it more negative",
    ],
    answerIndex: 3,
    explanation:
      "By definition, pure water has the highest possible water potential of 0 kPa, and dissolving any solute lowers the water potential below zero into negative kPa values. Many students mistakenly think adding solute makes water potential positive or assume pure water starts at 100 kPa.",
    guideRef: "Osmosis",
    difficulty: "core",
    hints: [
      "Check the numerical value assigned to pure water on the water potential scale.",
      "Adding solute reduces the tendency of water to move out of a solution.",
      "Values below 0 kPa are negative.",
    ],
  },
  {
    id: "bio-transport-cell-bm1-16",
    question:
      "A student dissolves an extra spoonful of sucrose into a beaker of dilute sucrose solution. How does this change the solution's water potential?",
    options: [
      "Its water potential decreases (becomes more negative) because solute concentration has risen",
      "Its water potential increases (moves closer to 0 kPa) because the liquid volume rises slightly",
      "Its water potential stays unchanged because water potential depends only on temperature",
      "Its water potential becomes positive because sucrose molecules push water across membranes",
    ],
    answerIndex: 0,
    explanation:
      "Dissolving more sucrose increases the solute concentration and lowers the water potential, making its value more negative. A frequent misconception is confusing higher solute concentration with higher water potential — they move in opposite directions.",
    guideRef: "Osmosis",
    difficulty: "core",
    hints: [
      "Higher solute concentration means a more concentrated solution.",
      "Remember the inverse rule between solute concentration and water potential.",
    ],
  },
  {
    id: "bio-transport-cell-bm1-17",
    question:
      "How does water normally enter a root hair cell from moist soil?",
    options: [
      "By active transport, because root cell sap has a higher water potential than moist soil water",
      "By diffusion through open gaps in the cell wall, because soil water contains no solutes at all",
      "By osmosis across the partially permeable membrane, because soil water has a higher water potential than cell sap",
      "By osmosis across the cell membrane, because root cell sap has a higher water potential than soil water",
    ],
    answerIndex: 2,
    explanation:
      "Moist soil water is more dilute and therefore has a higher water potential than the concentrated cell sap inside the root hair vacuole, so water enters passively by osmosis across the partially permeable membrane. Students often confuse root water uptake (osmosis) with root mineral ion uptake (active transport).",
    guideRef: "Osmosis",
    difficulty: "core",
    hints: [
      "Water moves into cells by osmosis, not active transport.",
      "Compare the water potential of dilute soil water with more concentrated cell sap.",
      "Water moves from higher water potential to lower water potential.",
    ],
  },
  {
    id: "bio-transport-cell-bm1-18",
    question:
      "In a healthy kidney, glucose is filtered from the blood into the nephron tubule, yet healthy urine normally contains no glucose. How is the remaining glucose recovered once filtrate concentration falls below tubule cell concentration?",
    options: [
      "By passive diffusion from the dilute filtrate down its gradient back into the blood",
      "By osmosis drawing dissolved glucose molecules across the tubule membrane with water",
      "By simple filtration pushing glucose molecules back through pores without using ATP",
      "By active transport using ATP and carrier proteins in the kidney tubule cell membranes",
    ],
    answerIndex: 3,
    explanation:
      "Once glucose concentration in the kidney filtrate drops below the concentration inside tubule cells, passive diffusion cannot recover the rest; kidney tubule cells use active transport powered by ATP and carrier proteins to reabsorb all remaining glucose into the blood. A common mistake is thinking osmosis drags glucose across membranes.",
    guideRef: "Active Transport",
    difficulty: "challenge",
    hints: [
      "Notice the direction: filtrate glucose is now LOWER than inside the tubule cells.",
      "Movement from lower concentration to higher concentration requires an active process.",
      "Recall the three biological examples of active transport in the guide.",
    ],
    strategy:
      "Whenever a substance must be completely recovered even after its external concentration drops below cell levels, active transport is required.",
  },
  {
    id: "bio-transport-cell-bm1-19",
    question:
      "Cyanide (a respiratory inhibitor) is added to living root cells that are simultaneously taking in oxygen down a gradient and potassium ions against a gradient. What is the immediate effect on both processes?",
    options: [
      "Both oxygen uptake and potassium ion uptake stop immediately because all membrane transport uses ATP",
      "Oxygen can still cross the membrane by diffusion without ATP, whereas potassium ion uptake stops as ATP supply falls",
      "Potassium ion uptake continues unchanged, whereas oxygen uptake stops because respiration ceases",
      "Both oxygen uptake and potassium ion uptake speed up because carrier proteins open permanently",
    ],
    answerIndex: 1,
    explanation:
      "Cyanide inhibits cellular respiration and stops ATP production, halting active transport of potassium ions against their gradient. Oxygen enters passively by diffusion down its concentration gradient without needing ATP, so the diffusion mechanism itself is not blocked by cyanide (although, because the cell stops using oxygen, the gradient and net oxygen uptake will then fall). A frequent trap is assuming cyanide stops all movement across membranes.",
    guideRef: "Active Transport",
    difficulty: "challenge",
    hints: [
      "Classify each substance's transport mechanism from its gradient direction.",
      "Which of the two mechanisms depends directly on ATP from respiration?",
      "Cyanide blocks respiration, cutting off ATP supply.",
    ],
    strategy:
      "Separate passive processes (unaffected by ATP loss) from active transport (stopped by respiratory inhibitors).",
  },
  {
    id: "bio-transport-cell-bm1-20",
    question:
      "Four experimental membranes each have the same difference in dye concentration across them at 25 °C. Which membrane design gives the fastest initial rate of diffusion?",
    options: [
      "Surface area 20 cm² and thickness 0.1 mm",
      "Surface area 20 cm² and thickness 0.4 mm",
      "Surface area 5 cm² and thickness 0.1 mm",
      "Surface area 5 cm² and thickness 0.4 mm",
    ],
    answerIndex: 0,
    explanation:
      "Diffusion rate increases with a larger surface area (more simultaneous crossings) and decreases with greater thickness (longer diffusion distance). Combining the largest surface area (20 cm²) with the shortest thickness (0.1 mm) maximises the rate. Students sometimes mistakenly think a thicker membrane holds more diffusing particles and speeds up transfer.",
    guideRef: "Diffusion",
    difficulty: "challenge",
    hints: [
      "Rate of diffusion is proportional to surface area and inversely related to diffusion distance.",
      "Look for the largest surface area paired with the thinnest barrier.",
    ],
    strategy:
      "Evaluate each diffusion factor independently and select the combination that pushes rate up on every variable.",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-transport-cell-bm2-11",
    question:
      "A plant cell loses enough water that its vacuole shrinks and stops pressing firmly on the cell wall, although the cell membrane has not yet pulled away from the wall. Which term best describes this cell?",
    options: ["Turgid", "Crenated", "Haemolysed", "Flaccid"],
    answerIndex: 3,
    explanation:
      "A plant cell that has lost turgor pressure so its contents no longer push against the wall, without full membrane detachment, is flaccid. Students often confuse flaccid with turgid (fully inflated) or apply the animal-cell terms crenated and haemolysed to plant cells.",
    guideRef: "Osmosis in Plant and Animal Cells",
    difficulty: "warmup",
    hints: [
      "Rule out terms that apply only to animal cells.",
      "Turgid means full of water and firm; what is the word for a limp, less extreme water-loss state in plants?",
    ],
  },
  {
    id: "bio-transport-cell-bm2-12",
    question:
      "Human red blood cells are suspended in an isotonic 0.9% NaCl solution. Which statement correctly describes water movement across their cell membranes?",
    options: [
      "Water molecules stop crossing the membrane completely because the water potentials are equal",
      "Water molecules cross randomly in both directions at equal rates, so there is no net change in cell shape",
      "Water molecules move only into the cells at a slow rate to maintain normal haemoglobin concentration",
      "Water molecules move out of the cells until the NaCl solution becomes diluted to pure water",
    ],
    answerIndex: 1,
    explanation:
      "In an isotonic solution, the water potential outside equals that inside the cell, so random movement of water molecules continues equally in both directions with zero net movement and unchanged cell volume. A common misconception is thinking molecules freeze or stop moving at equilibrium.",
    guideRef: "Osmosis in Plant and Animal Cells",
    difficulty: "warmup",
    hints: [
      "Isotonic means equal water potential on both sides of the membrane.",
      "Does equilibrium stop individual molecules from moving randomly, or only stop NET movement?",
    ],
  },
  {
    id: "bio-transport-cell-bm2-13",
    question:
      "A student mounts thin onion epidermis tissue in a drop of concentrated sucrose solution and examines it under a light microscope. Which observation confirms that plasmolysis has occurred?",
    options: [
      "The vacuole has shrunk and a clear gap has appeared between the cell membrane and the cell wall",
      "The cell wall has collapsed inward and burst open, releasing the cytoplasm into the sucrose",
      "The vacuole has expanded tightly against the cell wall, making the cell outline completely rigid",
      "The cell membrane has dissolved completely, leaving only the nucleus inside the empty cell wall",
    ],
    answerIndex: 0,
    explanation:
      "In hypertonic sucrose solution, water leaves the onion cells by osmosis; the vacuole shrinks and the cell membrane pulls away from the rigid cell wall, creating a visible gap — the defining sign of plasmolysis. Students sometimes mistakenly imagine the rigid cell wall itself shrinks or bursts.",
    guideRef: "Osmosis in Plant and Animal Cells",
    difficulty: "core",
    hints: [
      "Recall what happens to the vacuole and cell membrane when a plant cell loses a lot of water.",
      "Does the rigid cellulose cell wall shrink away, or does the cell membrane pull away from the wall?",
    ],
  },
  {
    id: "bio-transport-cell-bm2-14",
    question:
      "A gardener accidentally applies far too much soluble mineral fertiliser to the soil around young seedlings, and the plants wilt rapidly. What is the osmotic explanation?",
    options: [
      "Extra minerals raise the soil water potential above root cell sap, causing root cells to burst",
      "Extra minerals block cell wall pores so water can no longer reach the root hair membrane",
      "Extra dissolved minerals lower the soil water potential below root cell sap, so water leaves roots by osmosis",
      "Extra minerals force active transport to pump water out of the roots into the dry soil",
    ],
    answerIndex: 2,
    explanation:
      "Dissolving excess mineral salts makes the soil solution hypertonic (lower water potential than the root cell sap), so water leaves the root cells by osmosis, causing loss of turgor and wilting. A classic misconception is claiming active transport pumps water — water only ever crosses cell membranes passively, by osmosis.",
    guideRef: "Osmosis in Plant and Animal Cells",
    difficulty: "core",
    hints: [
      "How does dissolving lots of mineral solutes affect the water potential of soil water?",
      "If soil water potential falls below root cell sap water potential, which way does water move?",
      "Loss of water from plant cells reduces turgor pressure.",
    ],
  },
  {
    id: "bio-transport-cell-bm2-15",
    question:
      "Human red blood cells (isotonic with 0.9% NaCl) are placed in a 3.0% NaCl solution. What happens to the cells and what is this process called?",
    options: [
      "Water enters by osmosis; the cells swell and burst — haemolysis",
      "Water leaves by osmosis; the cells shrink and wrinkle — crenation",
      "Water leaves by osmosis; the cell membrane pulls away from the wall — plasmolysis",
      "Salt enters by osmosis; the cells remain unchanged — turgidity",
    ],
    answerIndex: 1,
    explanation:
      "A 3.0% NaCl solution is hypertonic (lower water potential) relative to 0.9% plasma/cytoplasm, so water leaves the red blood cells by osmosis and they shrink and wrinkle — crenation. Calling this plasmolysis is a common error because red blood cells are animal cells and lack a cell wall.",
    guideRef: "Osmosis in Plant and Animal Cells",
    difficulty: "core",
    hints: [
      "Compare 3.0% NaCl with isotonic 0.9% NaCl: is 3.0% more dilute or more concentrated?",
      "More concentrated solution means lower water potential outside the cell.",
      "Use the animal-cell term for shrinking and wrinkling.",
    ],
  },
  {
    id: "bio-transport-cell-bm2-16",
    question:
      "Two aqueous solutions are separated by a partially permeable membrane. Which pairing of water potentials produces the fastest initial rate of osmosis?",
    options: [
      "−200 kPa and −350 kPa",
      "−400 kPa and −500 kPa",
      "−600 kPa and −600 kPa",
      "0 kPa and −800 kPa",
    ],
    answerIndex: 3,
    explanation:
      "The driving force for osmosis is the water potential gradient (the difference in Ψ across the membrane). The difference between 0 kPa and −800 kPa is 800 kPa, far larger than 150 kPa, 100 kPa, or 0 kPa, so it produces the fastest initial net water movement. Students sometimes focus only on the most negative single number instead of the difference between the two sides.",
    guideRef: "Osmosis",
    difficulty: "core",
    hints: [
      "The rate of osmosis depends on the steepness of the water potential gradient.",
      "Calculate the numerical difference between the two water potentials in each pair.",
      "The largest difference gives the steepest gradient.",
    ],
    strategy:
      "Subtract the lower water potential from the higher water potential to compare gradient steepness.",
  },
  {
    id: "bio-transport-cell-bm2-17",
    question:
      "A plant cell placed in distilled water (0 kPa) absorbs water by osmosis, yet net water entry eventually stops even though solutes remain dissolved in its vacuole. Why?",
    options: [
      "The rigid cell wall exerts inward pressure that raises the cell's water potential until it equals 0 kPa",
      "All dissolved solutes diffuse out through the cell membrane until the vacuole contains pure water",
      "The partially permeable membrane closes all of its water pores once the vacuole is completely full",
      "Active transport begins pumping water back out at the exact same rate that osmosis brings water in",
    ],
    answerIndex: 0,
    explanation:
      "As water enters, the swollen vacuole presses against the rigid cell wall and the wall pushes back with inward wall pressure (raising pressure potential), until the cell's overall water potential equals 0 kPa and net osmosis halts. Many students mistakenly think membranes shut their pores or solutes leak out to stop water entry.",
    guideRef: "Osmosis in Plant and Animal Cells",
    difficulty: "core",
    hints: [
      "Remember that plant cells have a rigid cell wall resisting expansion.",
      "Rising internal pressure opposes further water entry.",
      "Net osmosis stops when the cell's water potential equals the external 0 kPa.",
    ],
  },
  {
    id: "bio-transport-cell-bm2-18",
    question:
      "Three adjacent plant root cortex cells P, Q, and R lie in a straight row with water potentials of −200 kPa, −450 kPa, and −700 kPa respectively. How does water move across this row of cells?",
    options: [
      "From R to Q and from Q to P, because −700 kPa is the largest numerical magnitude",
      "From Q outward into both P and R simultaneously until all three equal −450 kPa",
      "From P to Q and from Q to R, moving down the water potential gradient at each boundary",
      "No net water moves between any of the cells because every water potential value is negative",
    ],
    answerIndex: 2,
    explanation:
      "On the number line, −200 kPa > −450 kPa > −700 kPa, so water moves from higher to lower water potential: from P to Q and from Q to R. The classic trap is ignoring negative signs and treating −700 as larger than −200.",
    guideRef: "Osmosis",
    difficulty: "challenge",
    hints: [
      "Place −200, −450, and −700 on a number line from highest (closest to 0) to lowest.",
      "Water moves from higher (less negative) to lower (more negative) water potential.",
      "Check both boundaries: P–Q and Q–R.",
    ],
    strategy:
      "Always order negative kPa values carefully: closer to 0 kPa means higher water potential.",
  },
  {
    id: "bio-transport-cell-bm2-19",
    question:
      "A red blood cell and a plant mesophyll cell both have an internal water potential of −750 kPa. Both are placed into separate beakers of a dilute solution of water potential −50 kPa. What happens after 20 minutes?",
    options: [
      "Both cells lose water by osmosis; the red blood cell crenates and the plant cell becomes plasmolysed",
      "Both cells burst by haemolysis because the external water potential is much higher than −750 kPa",
      "Neither cell changes volume because −50 kPa is negative and cannot drive water into a cell",
      "Water enters both cells; the red blood cell bursts (haemolysis) while the plant cell becomes turgid",
    ],
    answerIndex: 3,
    explanation:
      "Because −50 kPa is much higher than −750 kPa, water enters both cells by osmosis. The red blood cell lacks a cell wall and bursts (haemolysis), whereas the plant cell's rigid cell wall resists bursting and allows it to become turgid. A common mistake is thinking a negative external water potential always causes water loss.",
    guideRef: "Osmosis in Plant and Animal Cells",
    difficulty: "challenge",
    hints: [
      "Compare −50 kPa (outside) with −750 kPa (inside): which is higher?",
      "Since water enters both cells, check the structural difference between animal and plant cells.",
      "Plant cells have a rigid wall; red blood cells do not.",
    ],
    strategy:
      "First determine water direction from the kPa comparison, then apply plant-vs-animal structural differences.",
  },
  {
    id: "bio-transport-cell-bm2-20",
    question:
      "An artificial cell with an internal water potential of −500 kPa is placed into a beaker of sucrose solution whose water potential is also −500 kPa. What happens to the water molecules?",
    options: [
      "Net water movement goes into the cell because the artificial cell has a smaller volume than the beaker",
      "Water molecules cross the membrane randomly in both directions at equal rates, giving zero net change",
      "All water movement ceases immediately because the water potential difference is zero",
      "Sucrose diffuses rapidly into the cell until both water potentials reach 0 kPa",
    ],
    answerIndex: 1,
    explanation:
      "With equal water potentials (−500 kPa on both sides), the system is isotonic and at dynamic equilibrium: water molecules keep moving randomly across the partially permeable membrane in both directions at equal rates, so net movement is zero. Students often think a larger external volume forces water in, or that molecular motion stops completely.",
    guideRef: "Osmosis",
    difficulty: "challenge",
    hints: [
      "Does total beaker volume determine water potential, or does solute concentration?",
      "Compare the water potential inside (−500 kPa) with outside (−500 kPa).",
      "Distinguish between zero NET movement and zero molecular motion.",
    ],
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-transport-cell-bm3-11",
    question:
      "The concentration of potassium ions is 0.5 mmol/dm³ in soil water and 40 mmol/dm³ inside a root hair cell. By which process does the root hair cell absorb more potassium ions from the soil?",
    options: [
      "By passive diffusion down the concentration gradient into the cytoplasm",
      "By osmosis through pores in the partially permeable membrane",
      "By active transport against the concentration gradient using ATP and carrier proteins",
      "By simple filtration driven by high turgor pressure inside the root vacuole",
    ],
    answerIndex: 2,
    explanation:
      "Moving potassium ions from 0.5 mmol/dm³ outside to 40 mmol/dm³ inside goes from lower to higher concentration — against the concentration gradient — so active transport using ATP and carrier proteins is required. Students often misread the numbers or pick diffusion whenever ions are mentioned.",
    guideRef: "Active Transport",
    difficulty: "warmup",
    hints: [
      "Compare 0.5 mmol/dm³ (soil) with 40 mmol/dm³ (inside the cell).",
      "Is the cell moving potassium ions down or against the concentration gradient?",
    ],
  },
  {
    id: "bio-transport-cell-bm3-12",
    question:
      "Fish gills consist of thin filaments covered in thousands of tiny projections called gill lamellae. How does this structure solve the problem of a fish's low surface-area-to-volume ratio?",
    options: [
      "It provides a very large surface area and short diffusion distance for rapid gas exchange",
      "It lowers the volume of the fish's body so that oxygen demand falls to match a bacterium",
      "It pumps dissolved oxygen against its concentration gradient using carrier proteins",
      "It thickens the gill surface so oxygen molecules do not escape back into the water",
    ],
    answerIndex: 0,
    explanation:
      "Gill lamellae multiply the surface area available for diffusion while keeping the barrier extremely thin, enabling large active fish to absorb enough oxygen despite a low overall SA:V ratio. A common misconception is thinking gill lamellae absorb oxygen by active transport rather than diffusion.",
    guideRef: "Surface Area to Volume Ratio",
    difficulty: "warmup",
    hints: [
      "Recall how specialised exchange surfaces (alveoli, villi, gills) maximise diffusion rate.",
      "Think about both surface area and diffusion distance.",
    ],
  },
  {
    id: "bio-transport-cell-bm3-13",
    question:
      "A large cubic agar block prepared for a diffusion demonstration has a side length of 6 cm. What are its total surface area, volume, and SA:V ratio?",
    options: [
      "Surface area = 36 cm², volume = 216 cm³, SA:V = 0.17",
      "Surface area = 216 cm², volume = 36 cm³, SA:V = 6.0",
      "Surface area = 144 cm², volume = 216 cm³, SA:V = 0.67",
      "Surface area = 216 cm², volume = 216 cm³, SA:V = 1.0",
    ],
    answerIndex: 3,
    explanation:
      "For a cube of side l = 6 cm, surface area = 6l² = 6 × 36 = 216 cm², volume = l³ = 6³ = 216 cm³, and SA:V = 216 ÷ 216 = 1.0 (matching the shortcut 6/l = 6/6 = 1). A common mistake is forgetting to multiply the area of one face (36 cm²) by all 6 faces.",
    guideRef: "Surface Area to Volume Ratio",
    difficulty: "core",
    hints: [
      "A cube has 6 square faces, so SA = 6l².",
      "Volume of a cube = l × l × l = l³.",
      "Check your final SA:V ratio using the shortcut 6 / l.",
    ],
    strategy: "Compute SA = 6l² and V = l³ separately, then check SA ÷ V against 6/l.",
  },
  {
    id: "bio-transport-cell-bm3-14",
    question:
      "A small model cube has a side length of 0.5 cm. What is its surface-area-to-volume (SA:V) ratio?",
    options: ["3", "12", "6", "0.3"],
    answerIndex: 1,
    explanation:
      "For l = 0.5 cm: SA = 6 × (0.5)² = 6 × 0.25 = 1.5 cm² and V = (0.5)³ = 0.125 cm³, giving SA:V = 1.5 ÷ 0.125 = 12 (or directly 6 ÷ 0.5 = 12). Students frequently multiply 6 by 0.5 to get 3 instead of dividing 6 by 0.5 — smaller cubes must have LARGER SA:V ratios than a 1 cm cube (which has SA:V = 6).",
    guideRef: "Surface Area to Volume Ratio",
    difficulty: "core",
    hints: [
      "Use the cube formula SA:V = 6 / l.",
      "Dividing by 0.5 is the same as multiplying by 2.",
      "Since 0.5 cm is smaller than 1 cm, its SA:V ratio must be greater than 6.",
    ],
    strategy:
      "Sanity-check the size direction: halving the side length from 1 cm to 0.5 cm must DOUBLE SA:V from 6 to 12.",
  },
  {
    id: "bio-transport-cell-bm3-15",
    question:
      "Why are human lungs divided into millions of tiny spherical alveoli rather than two simple hollow sacs of the same total volume?",
    options: [
      "Millions of tiny spheres create a vastly greater total surface area for oxygen and carbon dioxide diffusion",
      "Two large sacs would have a higher surface-area-to-volume ratio and lose water far too quickly",
      "Tiny spheres force oxygen across the lung wall by active transport rather than passive diffusion",
      "Millions of alveoli increase the diffusion distance so red blood cells have longer to collect oxygen",
    ],
    answerIndex: 0,
    explanation:
      "Breaking a fixed volume into millions of microscopic spheres dramatically increases total surface area (and keeps walls thin), allowing rapid passive diffusion of O₂ and CO₂. Students sometimes wrongly think larger sacs have greater surface area, forgetting that smaller units always raise SA:V.",
    guideRef: "Surface Area to Volume Ratio",
    difficulty: "core",
    hints: [
      "Compare the total surface area of many small spheres versus one large sphere of the same volume.",
      "How does larger surface area affect the rate of gas diffusion?",
    ],
  },
  {
    id: "bio-transport-cell-bm3-16",
    question:
      "When fields become waterlogged, air spaces in the soil fill with water so root cells receive very little oxygen. Why do crops in waterlogged soil often suffer from nitrate deficiency even when nitrate is present in the water?",
    options: [
      "Nitrate ions cannot dissolve in waterlogged soil and sink beyond the reach of root hairs",
      "Excess water fills root cell membranes and physically blocks passive diffusion of nitrate",
      "Lack of oxygen reduces aerobic respiration and ATP production, slowing active transport of nitrate",
      "Waterlogged soil lowers the water potential so high turgor pressure forces nitrate back out",
    ],
    answerIndex: 2,
    explanation:
      "Root hair cells absorb nitrate ions against their concentration gradient by active transport, which requires ATP from aerobic respiration. Waterlogging displaces soil oxygen, reducing ATP supply and slowing nitrate uptake. A common trap is assuming mineral deficiency is caused by minerals failing to dissolve.",
    guideRef: "Active Transport",
    difficulty: "core",
    hints: [
      "What vital gas is displaced when water fills soil air spaces?",
      "Why do root hair cells need that gas to absorb nitrate ions?",
      "Link oxygen → aerobic respiration → ATP → active transport.",
    ],
  },
  {
    id: "bio-transport-cell-bm3-17",
    question:
      "Epithelial cells lining the kidney nephron tubule contain unusually large numbers of mitochondria. What does this observation indicate about glucose reabsorption in the kidney?",
    options: [
      "Glucose is reabsorbed entirely by osmosis, which requires heat energy released by mitochondria",
      "Mitochondria store reabsorbed glucose molecules before releasing them into surrounding capillaries",
      "Mitochondria fold the outer cell membrane into pores so glucose can diffuse passively faster",
      "Glucose reabsorption involves active transport that demands abundant ATP from aerobic respiration",
    ],
    answerIndex: 3,
    explanation:
      "Kidney tubule cells reabsorb remaining glucose from the filtrate against its concentration gradient by active transport, so they need many mitochondria to generate abundant ATP through aerobic respiration. A frequent error is thinking mitochondria act as storage organelles or membrane channels.",
    guideRef: "Active Transport",
    difficulty: "core",
    hints: [
      "Recall the main function of mitochondria in a cell.",
      "Which transport process requires a continuous supply of ATP?",
    ],
  },
  {
    id: "bio-transport-cell-bm3-18",
    question:
      "A flat rectangular block measures 4 cm × 4 cm × 0.5 cm, giving the exact same volume (8 cm³) as a 2 cm cube (whose SA:V ratio is 3). What is the SA:V ratio of this flat block?",
    options: ["5.0", "2.5", "4.0", "3.0"],
    answerIndex: 0,
    explanation:
      "The flat block has two 4 × 4 cm faces (2 × 16 = 32 cm²) and four 4 × 0.5 cm edge faces (4 × 2 = 8 cm²), giving total SA = 40 cm². Dividing by volume (8 cm³) gives SA:V = 40 ÷ 8 = 5.0 — much higher than 3.0 for the cube of equal volume. Students often forget one pair of faces or only count the two large faces (32 ÷ 8 = 4.0).",
    guideRef: "Surface Area to Volume Ratio",
    difficulty: "challenge",
    hints: [
      "A rectangular block has 6 faces: top and bottom (4 × 4), plus four thin side edges (4 × 0.5).",
      "Add the areas of all 6 faces carefully to get total surface area.",
      "Divide total surface area by the given volume of 8 cm³.",
    ],
    strategy:
      "Use SA = 2(lw + lh + wh) for any rectangular cuboid so no face is missed.",
  },
  {
    id: "bio-transport-cell-bm3-19",
    question:
      "If a cubic model cell triples its side length from l to 3l, how do its surface area, volume, and SA:V ratio change?",
    options: [
      "Surface area × 3, volume × 9, and SA:V ratio becomes one-third",
      "Surface area × 9, volume × 27, and SA:V ratio becomes one-third",
      "Surface area × 6, volume × 9, and SA:V ratio halves",
      "Surface area × 9, volume × 27, and SA:V ratio becomes one-ninth",
    ],
    answerIndex: 1,
    explanation:
      "Surface area scales as l², so tripling l multiplies SA by 3² = 9. Volume scales as l³, so tripling l multiplies V by 3³ = 27. Therefore SA:V changes by 9 ÷ 27 = 1/3 (matching 6/(3l) = (1/3)(6/l)). A common algebra trap is multiplying SA by 3 and V by 9 instead of squaring and cubing the scale factor.",
    guideRef: "Surface Area to Volume Ratio",
    difficulty: "challenge",
    hints: [
      "Surface area is proportional to l² and volume is proportional to l³.",
      "Calculate 3² for the surface area multiplier and 3³ for the volume multiplier.",
      "Divide the SA multiplier by the V multiplier to find the change in SA:V.",
    ],
    strategy:
      "Test with simple numbers such as l = 1 cm (SA = 6, V = 1, SA:V = 6) versus l = 3 cm (SA = 54, V = 27, SA:V = 2).",
  },
  {
    id: "bio-transport-cell-bm3-20",
    question:
      "In an experiment on living cells, uptake of Substance X increases proportionally as external concentration rises and continues normally when cyanide is added. Substance Y accumulates to 10 times the external concentration, and its uptake stops immediately when cyanide is added. Which mechanisms transport X and Y?",
    options: [
      "Substance X: active transport; Substance Y: diffusion",
      "Substance X: osmosis; Substance Y: diffusion",
      "Substance X: diffusion; Substance Y: active transport",
      "Substance X: active transport; Substance Y: osmosis",
    ],
    answerIndex: 2,
    explanation:
      "Substance X depends on the concentration gradient and is unaffected by cyanide (no ATP required), proving it moves by passive diffusion. Substance Y accumulates against a gradient (10× higher inside) and halts when respiration is inhibited by cyanide, proving it uses active transport. Students sometimes miss that sensitivity to cyanide is a diagnostic test for active transport.",
    guideRef: "Active Transport",
    difficulty: "challenge",
    hints: [
      "What does cyanide inhibit inside a living cell?",
      "If uptake stops when cyanide is added AND reaches higher concentration inside than outside, which process is that?",
      "If uptake continues without ATP and rises with external concentration, it is passive diffusion.",
    ],
    strategy:
      "Use two signatures together: accumulation against a gradient + inhibition by cyanide = active transport.",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-transport-cell-bm4-11",
    question:
      "In a potato osmosis investigation, why should each potato cylinder be gently blotted with a paper towel after being removed from the sucrose solution and before reweighing?",
    options: [
      "To squeeze absorbed water out of the vacuoles so the final mass matches the starting mass",
      "To remove excess liquid clinging to the surface that would artificially increase the measured mass",
      "To dry out the cell walls completely so sucrose crystals cannot remain inside the cells",
      "To warm the potato cylinder back to room temperature before placing it on the balance",
    ],
    answerIndex: 1,
    explanation:
      "Droplets of sucrose solution adhering to the outside of a potato cylinder would add false mass on the balance; gently blotting removes only surface liquid without squeezing water out of the cells. A common mistake is thinking blotting is meant to remove internal water from the tissue.",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "warmup",
    hints: [
      "Think about what is sitting on the wet exterior of the potato cylinder when you lift it out of the beaker.",
      "You want to measure the mass of the potato tissue itself, not stray droplets.",
    ],
  },
  {
    id: "bio-transport-cell-bm4-12",
    question:
      "A sealed Visking tubing bag filled with 0.5 mol/dm³ sucrose is attached to a capillary tube and placed in a beaker containing 0.5 mol/dm³ sucrose. What happens to the liquid level in the capillary tube?",
    options: [
      "It rises steadily because sucrose always pulls water upward inside narrow glass tubes",
      "It falls steadily because the larger volume in the beaker draws water out of the bag",
      "It rises at first and then falls as sucrose molecules diffuse freely through the pores",
      "It remains unchanged because equal concentrations give equal water potential and no net osmosis",
    ],
    answerIndex: 3,
    explanation:
      "Because both solutions are 0.5 mol/dm³ sucrose, they have identical water potentials (isotonic), so there is no water potential gradient and no net movement of water — the liquid level stays constant. Students often mistakenly believe a larger beaker volume creates a stronger osmotic pull.",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "warmup",
    hints: [
      "Compare the sucrose concentration inside the Visking tubing with the beaker outside.",
      "Is there a water potential gradient when both concentrations are 0.5 mol/dm³?",
    ],
  },
  {
    id: "bio-transport-cell-bm4-13",
    question:
      "A student places equal-sized potato cylinders into six different concentrations of sucrose solution for 30 minutes and calculates the percentage change in mass of each cylinder. Which is the dependent variable?",
    options: [
      "The percentage change in mass of the potato cylinders",
      "The molar concentration of each sucrose solution",
      "The 30-minute soaking time in the sucrose solutions",
      "The temperature of the laboratory during the experiment",
    ],
    answerIndex: 0,
    explanation:
      "The dependent variable is the outcome measured in response to changing the independent variable — here, the percentage change in mass. Sucrose concentration is the independent variable, while soaking time and temperature are controlled variables. Students often swap independent and dependent variables.",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "core",
    hints: [
      "Independent variable = what you deliberately vary; dependent variable = what you measure as the result.",
      "Which quantity is calculated from the measurements at the end of the 30 minutes?",
    ],
  },
  {
    id: "bio-transport-cell-bm4-14",
    question:
      "A student measures length instead of mass in an osmosis experiment. A potato strip has an initial length of 50 mm and a final length of 46 mm after 30 minutes in concentrated sucrose. What is its percentage change in length?",
    options: ["+8.0%", "−4.0%", "−8.0%", "−8.7%"],
    answerIndex: 2,
    explanation:
      "Change in length = 46 − 50 = −4 mm. Percentage change = (−4 ÷ 50) × 100 = −8.0%. Dividing by the final length (46 mm) is a classic error that yields −8.7%, and forgetting to divide by 50 gives −4.0%.",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "core",
    hints: [
      "Use % change = (final − initial) ÷ initial × 100.",
      "Check the sign: did the strip get longer (+) or shorter (−)?",
      "Always divide by the INITIAL length (50 mm), not the final length (46 mm).",
    ],
    strategy: "Compute (final − initial) first, then divide strictly by the initial measurement.",
  },
  {
    id: "bio-transport-cell-bm4-15",
    question:
      "Potato cylinders placed in sucrose solutions gave these percentage changes in mass: 0.2 mol/dm³ → +8%, 0.4 mol/dm³ → +2%, 0.6 mol/dm³ → −4%, 0.8 mol/dm³ → −10%. Between which two concentrations does the isotonic point of the potato lie?",
    options: [
      "Between 0.2 mol/dm³ and 0.4 mol/dm³",
      "Between 0.4 mol/dm³ and 0.6 mol/dm³",
      "Between 0.6 mol/dm³ and 0.8 mol/dm³",
      "Below 0.2 mol/dm³",
    ],
    answerIndex: 1,
    explanation:
      "The isotonic point occurs at 0% change in mass (no net osmosis). Because the mass change shifts from +2% at 0.4 mol/dm³ to −4% at 0.6 mol/dm³, the line crosses 0% between 0.4 and 0.6 mol/dm³. Students sometimes pick the range with the smallest numbers instead of finding where the sign changes from positive to negative.",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "core",
    hints: [
      "At the isotonic concentration, percentage change in mass equals 0%.",
      "Look for the interval where the values switch from positive (+) to negative (−).",
    ],
  },
  {
    id: "bio-transport-cell-bm4-16",
    question:
      "Two potato samples of equal initial mass (6.0 g) are placed in distilled water for 20 minutes. Sample P is one thick cylinder; Sample Q is cut into four thin strips. Which sample gains a greater percentage mass in 20 minutes, and why?",
    options: [
      "Sample P, because a thick cylinder traps water more securely inside its deep central cells",
      "Both gain the exact same percentage mass in 20 minutes because their initial masses are identical",
      "Sample Q, because cutting into four thin strips gives a larger surface area and shorter diffusion distance",
      "Sample P, because cutting Sample Q destroys all of its cell walls and prevents osmosis",
    ],
    answerIndex: 2,
    explanation:
      "Dividing the same mass into four thin strips exposes a much larger surface area to volume ratio and shortens the distance water must travel to reach inner cells, so Sample Q absorbs water faster during the 20 minutes. A common trap is assuming equal starting mass means equal rate of water uptake over a fixed time.",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "core",
    hints: [
      "Compare the surface area exposed to distilled water for one thick piece versus four thin pieces of equal mass.",
      "Think about how surface area and distance affect how rapidly water enters the tissue.",
    ],
  },
  {
    id: "bio-transport-cell-bm4-17",
    question:
      "A Visking tubing bag filled with 0.2 mol/dm³ sucrose is attached to a capillary tube and immersed in a beaker containing 1.0 mol/dm³ sucrose. What happens to the liquid level in the capillary tube over 30 minutes?",
    options: [
      "It falls, because water moves out of the tubing into the beaker down the water potential gradient",
      "It rises, because water always enters Visking tubing whenever sucrose is sealed inside it",
      "It stays constant, because Visking tubing allows water to travel only in the inward direction",
      "It rises rapidly, because concentrated sucrose from the beaker diffuses into the bag",
    ],
    answerIndex: 0,
    explanation:
      "The 0.2 mol/dm³ sucrose inside the tubing is more dilute and has a higher water potential than the 1.0 mol/dm³ sucrose outside, so water leaves the tubing by osmosis and the liquid column falls. Students often memorise 'the capillary level always rises' from the distilled-water setup without checking which side has the higher water potential.",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "core",
    hints: [
      "Which solution is more dilute: 0.2 mol/dm³ inside or 1.0 mol/dm³ outside?",
      "Higher water potential is on the more dilute side.",
      "Water moves from higher water potential to lower water potential.",
    ],
  },
  {
    id: "bio-transport-cell-bm4-18",
    question:
      "A potato cylinder with an initial mass of 4.50 g is placed in 0.8 mol/dm³ sucrose for 30 minutes and undergoes a −12% change in mass. What is its final mass?",
    options: ["5.04 g", "4.38 g", "3.88 g", "3.96 g"],
    answerIndex: 3,
    explanation:
      "A 12% decrease of 4.50 g is 0.12 × 4.50 = 0.54 g, so the final mass is 4.50 − 0.54 = 3.96 g. Adding 0.54 g gives 5.04 g (ignoring the negative sign), and subtracting 0.12 g directly gives 4.38 g (confusing percentage with grams).",
    guideRef: "Osmosis Experiments: Potato and Visking Tubing",
    difficulty: "challenge",
    hints: [
      "First calculate 12% of 4.50 g (0.12 × 4.50).",
      "Notice the negative sign: the cylinder LOST mass.",
      "Subtract that mass loss from 4.50 g.",
    ],
    strategy:
      "Find the mass change (initial × %/100), then subtract for a negative % or add for a positive %.",
  },
  {
    id: "bio-transport-cell-bm4-19",
    question:
      "Shortly after a starchy meal is digested, glucose concentration in the small intestine lumen is higher than inside the villus epithelial cells. Two hours later, lumen glucose falls below the concentration inside the epithelial cells. How does glucose absorption change?",
    options: [
      "It begins by osmosis and later switches to passive diffusion once water is absorbed",
      "It stops completely after two hours because glucose cannot move from low to high concentration",
      "It begins by diffusion down the gradient and later relies on active transport against the gradient",
      "It begins by active transport and later switches to passive diffusion as lumen concentration falls",
    ],
    answerIndex: 2,
    explanation:
      "While lumen glucose exceeds cell concentration, glucose enters passively by diffusion down its concentration gradient; once lumen glucose falls below epithelial cell levels, active transport using ATP and carrier proteins takes over to recover the remaining glucose. A common mistake is thinking absorption halts once equilibrium is passed.",
    guideRef: "Active Transport",
    difficulty: "challenge",
    hints: [
      "Check the concentration gradient immediately after digestion versus two hours later.",
      "High to low = passive diffusion; low to high = active transport.",
    ],
    strategy:
      "Track whether the substance is moving down or against its gradient at each stage of the scenario.",
  },
  {
    id: "bio-transport-cell-bm4-20",
    question:
      "Why do large mammals need BOTH specialised exchange surfaces (such as alveoli) AND a circulatory system to supply oxygen to leg muscle cells?",
    options: [
      "Alveoli perform active transport of oxygen while the circulatory system produces ATP for diffusion",
      "Alveoli provide a large surface area for diffusion into blood, and circulation transports oxygen rapidly over long internal distances",
      "The circulatory system increases the mammal's external surface area while alveoli store oxygen for exercise",
      "Alveoli prevent water loss by osmosis while the circulatory system diffuses oxygen directly through skin",
    ],
    answerIndex: 1,
    explanation:
      "Because large animals have a very low SA:V ratio and long distances between lungs and deep tissues, alveoli maximise surface area and minimise diffusion distance into blood, while the circulatory system carries oxygenated blood swiftly to distant muscles where diffusion alone would be far too slow. Students often forget that diffusion is only rapid over very short distances.",
    guideRef: "Surface Area to Volume Ratio",
    difficulty: "challenge",
    hints: [
      "What problem do alveoli solve at the gas-exchange boundary?",
      "Even with huge alveolar surface area, how far is it from the lungs to a leg muscle?",
      "Diffusion is fast only across tiny distances, so mass transport via blood is also needed.",
    ],
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-transport-cell-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied mechanisms: diffusion gradients, water potential analysis, cellular osmosis, and active transport in organs.",
    questions: [
      {
        id: "bio-transport-cell-bm5-01",
        question:
          "A glass lid separating a jar of colourless air from a jar of brown gas is removed, and the brown colour slowly spreads evenly through both jars without any stirring. What drives this mixing?",
        options: [
          "Gravitational attraction pulling heavier gas molecules evenly into both jars",
          "Active pumping of gas molecules from regions of lower concentration to higher concentration",
          "Constant random motion of particles driven by their kinetic energy down the concentration gradient",
          "Osmotic pressure pulling gas molecules across the boundary between the two jars",
        ],
        answerIndex: 2,
        explanation:
          "Diffusion in gases is driven purely by the random kinetic motion of particles, causing net spread from higher to lower concentration until evenly mixed (equilibrium). Students sometimes mistakenly attribute gas diffusion to gravity or osmosis, which applies only to water across a partially permeable membrane.",
        guideRef: "Diffusion",
        difficulty: "warmup",
        hints: [
          "No membrane and no water are involved, so rule out osmosis.",
          "Diffusion is passive and driven by particle kinetic energy.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-02",
        question:
          "Which symbol and unit are standard for expressing water potential in biology?",
        options: [
          "Symbol Ψ and unit kPa (kilopascals)",
          "Symbol Ω and unit mol/dm³ (molarity)",
          "Symbol Φ and unit g/cm³ (density)",
          "Symbol Δ and unit °C (degrees Celsius)",
        ],
        answerIndex: 0,
        explanation:
          "Water potential is represented by the Greek letter Ψ (psi) and measured in kilopascals (kPa), with pure water defined as 0 kPa. Students often confuse water potential units (kPa) with solute concentration units (mol/dm³).",
        guideRef: "Osmosis",
        difficulty: "warmup",
        hints: [
          "Water potential is a pressure-like measure of the tendency of water to move.",
          "Pure water has a value of 0 kPa.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-03",
        question:
          "On a hot, dry afternoon, a non-woody garden plant loses water faster than its roots can replace it, and its stems droop. What has happened inside the stem cells?",
        options: [
          "The cell walls have softened and dissolved due to high afternoon temperatures",
          "Water has entered the vacuoles too quickly, causing the stem cells to burst",
          "Active transport has stopped supplying chlorophyll, weakening the plant stem",
          "Water has left the cells by osmosis, lowering turgor pressure so the cells become flaccid",
        ],
        answerIndex: 3,
        explanation:
          "Non-woody stems rely on turgid cells pressing firmly against their cell walls for mechanical support; when water is lost, vacuoles shrink, turgor pressure drops, and the cells become flaccid, causing wilting. A common misconception is blaming softened cell walls rather than reduced turgor pressure.",
        guideRef: "Osmosis in Plant and Animal Cells",
        difficulty: "warmup",
        hints: [
          "What keeps a non-woody plant upright and rigid?",
          "Loss of water reduces the outward pressure of the vacuole on the cell wall.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-04",
        question:
          "Two identical membranes operate at the same temperature. Across Membrane P, oxygen concentration is 20 units on one side and 16 units on the other. Across Membrane Q, oxygen concentration is 20 units on one side and 4 units on the other. How do their initial diffusion rates compare?",
        options: [
          "Diffusion is faster across Membrane P because both sides start with high oxygen concentrations",
          "Diffusion is faster across Membrane Q because the concentration gradient (16 units) is steeper than across P (4 units)",
          "Diffusion occurs at the same rate across both membranes because the high side is 20 units in both",
          "Diffusion is slower across Membrane Q because 4 units is too low to attract oxygen particles",
        ],
        answerIndex: 1,
        explanation:
          "The concentration gradient is the difference between the two sides: 20 − 4 = 16 units across Q versus 20 − 16 = 4 units across P. A steeper gradient drives faster net diffusion across Membrane Q. A common trap is comparing only the higher side (20 units) while ignoring the difference across the membrane.",
        guideRef: "Diffusion",
        difficulty: "core",
        hints: [
          "Calculate the concentration difference (high minus low) for Membrane P and for Membrane Q.",
          "A larger difference means a steeper concentration gradient.",
          "Steeper gradient produces faster diffusion.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-05",
        question:
          "Actively respiring yeast cells continuously release carbon dioxide into the surrounding sugar solution. Why does carbon dioxide keep leaving the cells without using ATP?",
        options: [
          "Respiration keeps CO₂ concentration higher inside the cell than outside, maintaining a gradient for diffusion",
          "The yeast cell membrane has carrier pumps that expel CO₂ passively using osmosis",
          "Carbon dioxide molecules have higher water potential inside the cell than in the sugar solution",
          "Respiration raises the yeast cell wall pressure, squeezing CO₂ out regardless of concentration",
        ],
        answerIndex: 0,
        explanation:
          "Ongoing respiration produces CO₂ inside the cell, keeping internal concentration higher than outside so CO₂ continuously diffuses out down its concentration gradient passively. Students sometimes invoke osmosis for gases or think carrier pumps work passively.",
        guideRef: "Diffusion",
        difficulty: "core",
        hints: [
          "Does respiration consume or produce carbon dioxide inside the yeast cell?",
          "Compare internal CO₂ concentration with external CO₂ concentration.",
          "Movement of CO₂ from high to low concentration is passive diffusion.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-06",
        question:
          "Beaker X contains 0.15 mol/dm³ sucrose solution and Beaker Y contains 0.60 mol/dm³ sucrose solution. Which comparison is correct?",
        options: [
          "Beaker Y is more dilute and has a higher water potential than Beaker X",
          "Beaker X is more concentrated and has a lower water potential than Beaker Y",
          "Beaker X is more dilute and has a higher water potential than Beaker Y",
          "Beaker X and Beaker Y have equal water potentials because both contain sucrose",
        ],
        answerIndex: 2,
        explanation:
          "At 0.15 mol/dm³, Beaker X contains less dissolved sucrose per dm³ than Beaker Y (0.60 mol/dm³), so X is more dilute and has the higher (less negative) water potential. Students frequently confuse higher solute concentration (0.60) with higher water potential.",
        guideRef: "Osmosis",
        difficulty: "core",
        hints: [
          "A smaller molarity (0.15 vs 0.60) means fewer solute molecules dissolved in water.",
          "More dilute solution = higher water potential.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-07",
        question:
          "In humans, large volumes of water are reabsorbed from the small intestine lumen and from the kidney nephron filtrate back into surrounding cells and blood. Which process moves this water across the cell membranes?",
        options: [
          "Active transport using ATP to pump water molecules against a solute gradient",
          "Osmosis down a water potential gradient across partially permeable membranes",
          "Simple diffusion of water molecules driven by carrier proteins in mitochondria",
          "Crenation drawing water molecules inward as epithelial cells shrink",
        ],
        answerIndex: 1,
        explanation:
          "Water reabsorption from the gut and kidney filtrate occurs passively by osmosis from higher water potential in the lumen/filtrate to lower water potential in surrounding cells and blood across partially permeable cell membranes. A major IGCSE trap is stating that water is absorbed by active transport — water only ever crosses cell membranes passively, by osmosis.",
        guideRef: "Osmosis",
        difficulty: "core",
        hints: [
          "Is water ever moved directly by active transport in IGCSE Biology?",
          "Name the specific passive process for net movement of water across membranes.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-08",
        question:
          "A student places fresh carrot sticks into a beaker of distilled water for one hour. How do the carrot cells and sticks change?",
        options: [
          "Water leaves the cells by osmosis, reducing turgor pressure so the sticks feel limp and lighter",
          "Water enters the cells by osmosis until the cell walls rupture and the sticks turn mushy",
          "Solutes leave the carrot cells by osmosis so the sticks keep the exact same mass and stiffness",
          "Water enters the cells by osmosis, increasing turgor pressure so the sticks feel firmer and heavier",
        ],
        answerIndex: 3,
        explanation:
          "Distilled water (0 kPa) has a higher water potential than carrot cell sap, so water enters by osmosis, inflating the vacuoles against the rigid cell walls; turgor pressure increases and the sticks become firmer and gain mass without bursting. Students sometimes forget that plant cell walls prevent bursting.",
        guideRef: "Osmosis in Plant and Animal Cells",
        difficulty: "core",
        hints: [
          "Compare the water potential of distilled water with carrot cell contents.",
          "As water enters plant cells, what happens to turgor pressure and mass?",
        ],
      },
      {
        id: "bio-transport-cell-bm5-09",
        question:
          "Which statement correctly contrasts haemolysis and plasmolysis?",
        options: [
          "Haemolysis happens when plant cells swell in pure water; plasmolysis happens when animal cells shrink in salt water",
          "Haemolysis is cell shrinkage in hypertonic solution; plasmolysis is cell bursting in hypotonic solution",
          "Haemolysis is an animal cell bursting in hypotonic solution; plasmolysis is a plant membrane pulling from its wall in hypertonic solution",
          "Haemolysis and plasmolysis both occur in isotonic solutions whenever active transport stops supplying ATP to the cell",
        ],
        answerIndex: 2,
        explanation:
          "Haemolysis occurs when water enters an animal cell (especially a red blood cell) in a hypotonic solution until it bursts; plasmolysis occurs when water leaves a plant cell in a hypertonic solution so its membrane pulls away from the rigid cell wall. Mixing up cell type or solution tonicity is a frequent exam slip.",
        guideRef: "Osmosis in Plant and Animal Cells",
        difficulty: "core",
        hints: [
          "Which term refers to red blood cells bursting?",
          "Which term involves a cell membrane pulling away from a cell wall?",
          "Match each process to hypotonic (water enters) or hypertonic (water leaves).",
        ],
      },
      {
        id: "bio-transport-cell-bm5-10",
        question:
          "Why are membrane carrier proteins essential for active transport of mineral ions into cells?",
        options: [
          "They specifically bind target ions and use ATP energy to change shape and pump them against the gradient",
          "They digest mineral ions into tiny fragments small enough to diffuse passively through membrane pores",
          "They create a water potential gradient that pulls mineral ions inward passively by osmosis",
          "They release oxygen inside the membrane to lower the internal concentration of mineral ions",
        ],
        answerIndex: 0,
        explanation:
          "Carrier proteins have specific binding sites for target molecules or ions; using energy from ATP, they change shape to move the bound substance from low to high concentration across the membrane. Students sometimes confuse carrier proteins with simple open pores, which only permit passive movement down a gradient.",
        guideRef: "Active Transport",
        difficulty: "core",
        hints: [
          "Active transport moves specific substances against their concentration gradient.",
          "How does a carrier protein act like a powered 'pump' in the cell membrane?",
        ],
      },
      {
        id: "bio-transport-cell-bm5-11",
        question:
          "Root hair cells expend ATP to accumulate nitrate ions from dilute soil water. Why is accumulating nitrate ions essential for the plant?",
        options: [
          "Nitrate ions are broken down during aerobic respiration to release ATP directly",
          "Nitrate ions make the cell wall waterproof so water cannot leak out during drought",
          "Nitrate ions raise the water potential of root cell sap above that of distilled water",
          "Nitrate ions supply nitrogen needed for protein synthesis and other vital cell functions",
        ],
        answerIndex: 3,
        explanation:
          "Plants actively accumulate mineral ions such as nitrate from dilute soil because nitrate provides nitrogen required for protein synthesis and other cellular functions. A common mistake is thinking mineral ions act as respiratory fuels like glucose.",
        guideRef: "Active Transport",
        difficulty: "core",
        hints: [
          "Nitrate is a mineral ion, not an energy-rich carbohydrate fuel.",
          "Which major biological molecules require nitrogen from nitrate ions?",
        ],
      },
      {
        id: "bio-transport-cell-bm5-12",
        question:
          "A single bacterium (about 1 µm wide) obtains all the oxygen it needs by diffusion directly across its cell surface, whereas a large mammal cannot. Why?",
        options: [
          "Bacterial membranes are fully permeable to oxygen while mammalian cell membranes are impermeable",
          "The bacterium has an enormous surface-area-to-volume ratio and a tiny diffusion distance, unlike a mammal",
          "Bacteria do not carry out respiration, so their oxygen requirement is practically zero",
          "Mammalian blood destroys oxygen molecules unless they first pass through lung alveoli",
        ],
        answerIndex: 1,
        explanation:
          "Because the bacterium is microscopic, its surface-area-to-volume ratio is huge and oxygen only needs to diffuse a fraction of a micrometre to reach every part of the cell; a large mammal has a tiny SA:V ratio and huge internal diffusion distances, requiring lungs and a circulatory system. Students sometimes mistakenly think diffusion itself works differently in mammalian membranes.",
        guideRef: "Surface Area to Volume Ratio",
        difficulty: "core",
        hints: [
          "Compare the size — and therefore the SA:V ratio — of a 1 µm bacterium with a mammal.",
          "Think also about the distance from the outer surface to the centre of each organism.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-13",
        question:
          "When setting up the potato cylinder osmosis experiment across six sucrose concentrations, why should all cylinders be cut from the same potato?",
        options: [
          "Different potatoes can have different cell water potentials, which would introduce an uncontrolled variable",
          "Cylinders from different potatoes cannot be weighed accurately on the same laboratory balance",
          "Cutting from different potatoes stops sucrose molecules from dissolving evenly in the beakers",
          "Using one potato ensures all cylinders start with the exact same mass to two decimal places",
        ],
        answerIndex: 0,
        explanation:
          "Potatoes of different ages, varieties, or storage histories have different internal sugar/water potentials; using one potato controls tissue water potential so mass changes reflect only the sucrose concentration tested. Note that cutting from one potato does not guarantee identical initial masses — that is why percentage change is still calculated.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "core",
        hints: [
          "Think about controlled variables in a fair test.",
          "Could two different potatoes have slightly different starting water potentials inside their cells?",
        ],
      },
      {
        id: "bio-transport-cell-bm5-14",
        question:
          "Four plant cells touch in a small cluster. Cell P (−300 kPa) touches Cell Q (−550 kPa) and Cell R (−300 kPa); Cell Q also touches Cell S (−800 kPa). Between which pair of touching cells is there NO net movement of water?",
        options: [
          "Between Cell P and Cell Q",
          "Between Cell Q and Cell S",
          "Between Cell P and Cell S",
          "Between Cell P and Cell R",
        ],
        answerIndex: 3,
        explanation:
          "Cell P and Cell R both have a water potential of −300 kPa and are in contact, so there is zero water potential gradient and no net water movement between them. Water moves from P to Q (−300 to −550) and from Q to S (−550 to −800), and P does not even touch S. A common careless error is missing which cells are equal or failing to check which pairs actually touch.",
        guideRef: "Osmosis",
        difficulty: "challenge",
        hints: [
          "No net water movement occurs between two touching cells with identical water potentials.",
          "Check the kPa values of every touching pair: P–Q, P–R, and Q–S.",
        ],
        strategy:
          "List each touching pair and compute the water potential difference; zero difference means no net movement.",
      },
      {
        id: "bio-transport-cell-bm5-15",
        question:
          "A crenated red blood cell and a plasmolysed plant cell are both transferred directly from concentrated saline into distilled water (0 kPa) and left for 30 minutes. What is the expected outcome for each cell?",
        options: [
          "Both cells stay permanently shrunken because water loss in hypertonic saline is irreversible",
          "Both cells swell back to normal and then burst because distilled water has a 0 kPa water potential",
          "The plant cell recovers and becomes turgid, whereas the red blood cell swells and bursts (haemolysis)",
          "The red blood cell recovers its normal disc shape safely, whereas the plant cell bursts under turgor pressure",
        ],
        answerIndex: 2,
        explanation:
          "In distilled water (0 kPa), water enters both cells rapidly by osmosis. Plasmolysis is reversible — the plant vacuole refills and pushes the membrane back against the rigid cell wall, restoring turgor without bursting. The red blood cell lacks a cell wall, so continued water entry in distilled water causes it to swell beyond its limit and burst (haemolysis). A common trap is assuming both cells simply return safely to normal.",
        guideRef: "Osmosis in Plant and Animal Cells",
        difficulty: "challenge",
        hints: [
          "Distilled water has a much higher water potential (0 kPa) than either cell, so water enters BOTH cells.",
          "Does a plasmolysed plant cell burst when returned to pure water, or does its cell wall protect it?",
          "What happens to a red blood cell left in pure water for 30 minutes without a cell wall?",
        ],
        strategy:
          "Remember that returning a cell to pure water is safe for walled plant cells (reversing plasmolysis) but fatal for animal cells (haemolysis).",
      },
      {
        id: "bio-transport-cell-bm5-16",
        question:
          "If a toxin selectively disabled the glucose carrier proteins in a person's kidney nephron tubules, what would be detected in their urine and why?",
        options: [
          "No change to urine, because passive diffusion alone still reabsorbs 100% of filtered glucose",
          "Glucose would appear in the urine, because remaining filtrate glucose could no longer be reabsorbed against its gradient",
          "Excess water would disappear from urine, because carrier proteins also pump all kidney water passively",
          "Large blood proteins would appear in urine, because glucose carrier proteins normally block proteins",
        ],
        answerIndex: 1,
        explanation:
          "Healthy urine contains no glucose because kidney tubule cells actively transport remaining glucose from the filtrate back into the blood once filtrate concentration drops below cell concentration. Disabling those carrier proteins stops active reabsorption, leaving glucose in the urine. Students sometimes mistakenly think diffusion alone can clear 100% of glucose from filtrate.",
        guideRef: "Active Transport",
        difficulty: "challenge",
        hints: [
          "Why is healthy urine normally completely free of glucose?",
          "Once filtrate glucose falls below tubule cell glucose, can diffusion move the rest back into the blood?",
          "Without functional carrier proteins, active transport fails.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-17",
        question:
          "Living roots are transferred from aerated mineral solution (rich in O₂) to oxygen-free mineral solution. Potassium ion uptake drops by 90%, whereas water uptake continues almost normally. What explains this difference?",
        options: [
          "Water enters by active transport using anaerobic ATP, whereas potassium requires aerobic diffusion",
          "Oxygen reacts chemically with potassium ions in water so they can fit through membrane pores",
          "Both water and potassium enter by diffusion, but oxygen speeds up only potassium collisions",
          "Potassium uptake relies on active transport needing ATP from aerobic respiration, whereas water enters passively by osmosis",
        ],
        answerIndex: 3,
        explanation:
          "Potassium ion uptake against a concentration gradient requires ATP from aerobic respiration, so removing oxygen sharply lowers uptake. Water enters root hair cells passively by osmosis down a water potential gradient, needing no ATP and continuing without oxygen. A common error is linking water uptake to respiration.",
        guideRef: "Active Transport",
        difficulty: "challenge",
        hints: [
          "Identify the transport process for potassium ions versus water in roots.",
          "Which process requires ATP produced by aerobic respiration?",
          "Osmosis is passive and does not depend on oxygen supply.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-18",
        question:
          "Cube X has a side length of 1.5 cm and Cube Y has a side length of 3.0 cm. What are the SA:V ratios of Cube X and Cube Y?",
        options: [
          "Cube X: 4.0; Cube Y: 2.0",
          "Cube X: 2.0; Cube Y: 4.0",
          "Cube X: 9.0; Cube Y: 3.0",
          "Cube X: 4.0; Cube Y: 1.0",
        ],
        answerIndex: 0,
        explanation:
          "Using SA:V = 6/l: for Cube X (l = 1.5 cm), SA:V = 6 ÷ 1.5 = 4.0 (SA = 13.5 cm², V = 3.375 cm³); for Cube Y (l = 3.0 cm), SA:V = 6 ÷ 3.0 = 2.0 (SA = 54 cm², V = 27 cm³). Doubling the side length from 1.5 cm to 3.0 cm halves SA:V from 4.0 to 2.0. Swapping the two values is a classic error from forgetting that smaller cubes have higher SA:V.",
        guideRef: "Surface Area to Volume Ratio",
        difficulty: "challenge",
        hints: [
          "Apply the cube formula SA:V = 6 / l to both side lengths.",
          "Check 6 ÷ 1.5 and 6 ÷ 3.0.",
          "Remember: doubling side length always halves the SA:V ratio.",
        ],
        strategy: "Use SA:V = 6/l and verify that the smaller cube gets the larger ratio.",
      },
      {
        id: "bio-transport-cell-bm5-19",
        question:
          "A student removes a potato cylinder from distilled water and weighs it immediately without blotting off the surface water droplets. How does this procedural error affect the calculated percentage change in mass?",
        options: [
          "It makes the calculated percentage gain in mass smaller than the true value",
          "It makes the calculated percentage gain in mass larger than the true value",
          "It has no effect because percentage calculations cancel out any extra surface water",
          "It turns a positive percentage mass gain into a negative percentage mass loss",
        ],
        answerIndex: 1,
        explanation:
          "Unblotted surface droplets inflate the measured final mass, increasing (final − initial) and therefore overestimating the percentage gain in mass. Students sometimes wrongly believe converting to a percentage removes systematic weighing errors — percentage change corrects only for different initial cylinder masses, not surface droplets.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "challenge",
        hints: [
          "Does extra water clinging to the outside make the recorded final mass too high or too low?",
          "Look at the formula: % change = (final − initial) ÷ initial × 100.",
          "A falsely high final mass makes the numerator too large.",
        ],
      },
      {
        id: "bio-transport-cell-bm5-20",
        question:
          "On a graph of percentage change in mass against sucrose concentration, cylinders of white potato cross the x-axis (0% change) at 0.35 mol/dm³, while cylinders of sweet potato cross at 0.55 mol/dm³. What does this show?",
        options: [
          "White potato cells contain more dissolved sugar and have a lower water potential than sweet potato cells",
          "Sweet potato cells are impermeable to water until sucrose concentration exceeds 0.55 mol/dm³",
          "Sweet potato cells have a higher internal solute concentration and therefore a lower water potential than white potato cells",
          "Both tissues have the same water potential, but sweet potato cylinders were cut larger at the start",
        ],
        answerIndex: 2,
        explanation:
          "The x-intercept gives the isotonic sucrose concentration whose water potential equals the tissue's water potential. Because sweet potato requires a more concentrated sucrose solution (0.55 vs 0.35 mol/dm³) to reach zero net osmosis, sweet potato cells have more dissolved solutes and a lower (more negative) water potential. A common trap is confusing a higher isotonic concentration with a higher water potential.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "challenge",
        hints: [
          "What does the x-intercept (0% change in mass) represent for each tissue?",
          "Compare the sucrose concentrations: 0.55 mol/dm³ is more concentrated than 0.35 mol/dm³.",
          "Higher solute concentration corresponds to LOWER (more negative) water potential.",
        ],
        strategy:
          "Translate isotonic molarity into water potential: higher isotonic concentration = lower tissue water potential.",
      },
    ],
  },
  {
    id: "bio-transport-cell-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Challenge & synoptic practice: multi-step calculations, experimental design, data interpretation, and cross-topic comparisons.",
    questions: [
      {
        id: "bio-transport-cell-bm6-01",
        question:
          "In which states of matter does biological diffusion take place — for example, oxygen moving through leaf air spaces and solutes spreading through blood plasma?",
        options: [
          "Solids only, because tightly packed particles vibrate rapidly in fixed rows",
          "Gases and liquids, because their particles are free to move randomly",
          "Liquids only, because particles require water molecules to carry them",
          "Gases only, because particles in liquids are too close to change position",
        ],
        answerIndex: 1,
        explanation:
          "Diffusion occurs in both gases and liquids because particles in fluids are free to move randomly from regions of higher to lower concentration, as seen with gases in leaf air spaces and dissolved substances in blood plasma. A common error is thinking diffusion happens only in gases or only in liquids.",
        guideRef: "Diffusion",
        difficulty: "warmup",
        hints: [
          "Diffusion requires particles to move freely and randomly past one another.",
          "Think about the states of matter of air in leaves and liquid blood plasma.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-02",
        question:
          "Human blood plasma is isotonic with approximately 0.9% NaCl solution. Which solution would be hypertonic to human red blood cells?",
        options: [
          "Distilled water (0.0% NaCl)",
          "0.4% NaCl solution",
          "0.9% NaCl solution",
          "2.0% NaCl solution",
        ],
        answerIndex: 3,
        explanation:
          "A hypertonic solution is more concentrated (has a lower water potential) than the cell contents; 2.0% NaCl is more concentrated than isotonic 0.9% NaCl, so water would leave the red blood cells. Students often confuse hypertonic (more concentrated) with hypotonic (more dilute, such as 0.0% or 0.4% NaCl).",
        guideRef: "Osmosis in Plant and Animal Cells",
        difficulty: "warmup",
        hints: [
          "Hypertonic means MORE concentrated than the cell contents (lower water potential).",
          "Compare each NaCl percentage against the isotonic benchmark of 0.9%.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-03",
        question:
          "Membrane P is flat with a surface area of 10 cm², while Membrane Q is heavily folded with a total surface area of 30 cm². Both have identical thickness, temperature, and concentration gradient. How do their diffusion rates compare?",
        options: [
          "Diffusion is faster across Membrane Q because its larger surface area allows more simultaneous particle crossings",
          "Diffusion is faster across Membrane P because particles travel in straighter lines across a flat surface",
          "Diffusion occurs at the same rate because folding changes shape without changing particle kinetic energy",
          "Diffusion is slower across Membrane Q because folds trap particles and stop them reaching equilibrium",
        ],
        answerIndex: 0,
        explanation:
          "Surface area directly increases diffusion rate because a larger area provides more space for particles to cross at the same time — this is why microvilli and gill lamellae are folded. Students sometimes wrongly think folding slows diffusion by 'trapping' molecules.",
        guideRef: "Diffusion",
        difficulty: "core",
        hints: [
          "Which of the four diffusion factors differs between Membrane P and Membrane Q?",
          "Think of how folded membranes like microvilli affect absorption speed.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-04",
        question:
          "Why does a Visking tubing membrane allow osmosis to occur when separating distilled water from concentrated sucrose solution?",
        options: [
          "Its pores are large enough to let both water and sucrose molecules cross at identical speeds",
          "It contains living carrier proteins that pump water molecules toward the sucrose side",
          "Its pores are small enough to let water molecules pass through while blocking larger sucrose molecules",
          "It is completely impermeable to water, forcing sucrose to pull the tubing walls inward",
        ],
        answerIndex: 2,
        explanation:
          "Visking tubing acts as a non-living partially permeable membrane with microscopic pores that allow small water molecules through but block larger sucrose molecules, enabling a net osmotic flow of water. A common misconception is assuming Visking tubing contains living protein pumps.",
        guideRef: "Osmosis",
        difficulty: "core",
        hints: [
          "Visking tubing is artificial dialysis tubing — does it contain living proteins?",
          "Recall the pore-size definition of a partially permeable membrane.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-05",
        question:
          "Which statement accurately compares a turgid plant cell with a flaccid plant cell of the same tissue?",
        options: [
          "The turgid cell has a shrunken vacuole and low turgor pressure; the flaccid cell has a swollen vacuole",
          "The turgid cell has its membrane detached from the wall; the flaccid cell has its membrane pressed tightly to the wall",
          "Both cells have the exact same turgor pressure, but only the turgid cell still possesses a rigid cell wall",
          "The turgid cell has a water-filled vacuole exerting high turgor pressure; the flaccid cell has lost water and has low turgor pressure",
        ],
        answerIndex: 3,
        explanation:
          "A turgid plant cell is inflated with water so its vacuole pushes the membrane tightly against the rigid wall, producing high turgor pressure; a flaccid cell has lost water so its vacuole is smaller and turgor pressure is low. Swapping the definitions of turgid and flaccid is a classic exam slip.",
        guideRef: "Osmosis in Plant and Animal Cells",
        difficulty: "core",
        hints: [
          "Link 'turgid' with 'turgor pressure' (firm and full of water).",
          "Flaccid describes a plant cell that has lost water and gone limp.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-06",
        question:
          "Which set lists THREE biological examples that all rely on active transport?",
        options: [
          "Oxygen entering alveoli, water entering root hair cells, and urea leaving liver cells",
          "Nitrate uptake by root hair cells, glucose absorption in the small intestine, and glucose reabsorption in the kidney",
          "Water reabsorption in the kidney, CO₂ leaving respiring cells, and nitrate uptake by root hair cells",
          "Glucose absorption in the small intestine, water entering leaf cells, and oxygen entering mesophyll cells",
        ],
        answerIndex: 1,
        explanation:
          "The three key biological examples of active transport are mineral ion (e.g. nitrate) uptake by root hair cells, glucose absorption by small intestine epithelial cells, and glucose reabsorption by kidney tubule cells. Students frequently mix osmosis (water uptake/reabsorption) or gas diffusion (O₂/CO₂) into active transport lists.",
        guideRef: "Active Transport",
        difficulty: "core",
        hints: [
          "Rule out any option containing oxygen, carbon dioxide, urea, or water movement.",
          "Water moves by osmosis; O₂, CO₂, and urea move by diffusion.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-07",
        question:
          "How does active transport differ from passive diffusion across a cell membrane with respect to BOTH gradient direction and energy requirement?",
        options: [
          "Active transport moves substances down a gradient using ATP; diffusion moves substances against a gradient without ATP",
          "Active transport and diffusion both move substances against a gradient, but only active transport uses carrier proteins",
          "Active transport moves substances against a gradient using ATP and carrier proteins; diffusion moves substances down a gradient passively without ATP",
          "Active transport moves only water molecules using ATP; diffusion moves only solid mineral ions without ATP",
        ],
        answerIndex: 2,
        explanation:
          "Active transport moves molecules or ions against their concentration gradient (low to high) using ATP from respiration and specific carrier proteins, whereas diffusion moves particles passively down their concentration gradient (high to low) with no cellular energy input. Reversing the gradient direction is the most common error.",
        guideRef: "Active Transport",
        difficulty: "core",
        hints: [
          "Check two features together: direction relative to the gradient, and whether ATP is required.",
          "Active = against gradient + ATP + carrier proteins; passive diffusion = down gradient + no ATP.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-08",
        question:
          "A root hair cell forms a long, microscopic finger-like extension into the soil. How does this shape improve exchange with soil water?",
        options: [
          "It greatly increases the cell's surface-area-to-volume ratio, speeding up water and mineral uptake",
          "It decreases the cell's surface-area-to-volume ratio so fewer ions can leak back into the soil",
          "It thickens the cell wall along the extension so osmosis works against the water potential gradient",
          "It removes the need for mitochondria because the long shape powers active transport passively",
        ],
        answerIndex: 0,
        explanation:
          "Extending into a long, thin hair greatly expands the membrane surface area available per unit of cell volume, accelerating passive water entry by osmosis and providing space for many carrier proteins for active ion uptake. Students sometimes assume a larger surface area removes the need for ATP in active transport, which is false.",
        guideRef: "Surface Area to Volume Ratio",
        difficulty: "core",
        hints: [
          "How does stretching a cell into a long thin extension affect its surface area relative to volume?",
          "Larger surface area speeds exchange across the cell membrane.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-09",
        question:
          "In a potato cylinder osmosis practical testing six different sucrose concentrations, why must every cylinder remain submerged for the exact same duration (30 minutes)?",
        options: [
          "Because osmosis stops completely in every potato cylinder at exactly 30 minutes",
          "Because soaking time affects how much water moves in or out, so keeping time constant ensures a fair test",
          "Because sucrose solutions lose their water potential if left uncovered for more than 30 minutes",
          "Because potato cylinders left for different times cannot have their percentage mass change calculated",
        ],
        answerIndex: 1,
        explanation:
          "Total water gained or lost depends on how long osmosis proceeds; controlling soaking time ensures that differences in percentage mass change are caused solely by sucrose concentration rather than uneven immersion time. A common misconception is claiming equilibrium always finishes at exactly 30 minutes.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "core",
        hints: [
          "Think about what would happen if one cylinder soaked for 10 minutes and another for 60 minutes.",
          "Controlled variables ensure only the independent variable (concentration) affects the result.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-10",
        question:
          "After 30 minutes in 0.7 mol/dm³ sucrose solution, a potato cylinder records a percentage change in mass of −14%. What does this negative result tell you about the water potentials?",
        options: [
          "The 0.7 mol/dm³ sucrose solution had a higher water potential than the potato cells, so water entered",
          "The potato cells and the 0.7 mol/dm³ sucrose solution had identical water potentials (isotonic)",
          "Sucrose diffused out of the potato cells into the beaker while water stayed unchanged",
          "The potato cells had a higher water potential than the 0.7 mol/dm³ sucrose solution, so water left by osmosis",
        ],
        answerIndex: 3,
        explanation:
          "A negative percentage change (−14%) means the cylinder lost mass because water moved out of the potato cells into the surrounding sucrose solution by osmosis — proving the potato cells had a higher water potential than the 0.7 mol/dm³ solution. Mixing up which side has the higher water potential is a frequent trap.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "core",
        hints: [
          "A negative mass change means water LEFT the potato cylinder.",
          "Water always leaves the region of HIGHER water potential and moves to the region of LOWER water potential.",
        ],
      },
      {
        id: "bio-transport-cell-bm6-11",
        question:
          "At 0 minutes, Side L of a permeable membrane contains 80 glucose molecules/cm³ and Side R contains 10 molecules/cm³. After 20 minutes, both sides contain 45 molecules/cm³. Which statement accurately describes the system at 20 minutes?",
        options: [
          "The system is at equilibrium: glucose molecules still cross randomly in both directions at equal rates, so net movement is zero",
          "All glucose molecules have lost their kinetic energy and stopped moving across the membrane",
          "Glucose continues moving net from Side L to Side R until Side L reaches 10 molecules/cm³",
          "Active transport starts moving glucose back to Side L to restore the original concentration gradient",
        ],
        answerIndex: 0,
        explanation:
          "When both sides reach 45 molecules/cm³, concentrations have equalised (equilibrium): random particle motion continues in both directions at equal rates, so there is no net change. Two classic traps are claiming particles stop moving at equilibrium or thinking all particles swap sides completely.",
        guideRef: "Diffusion",
        difficulty: "core",
        hints: [
          "Compare the concentrations on Side L (45) and Side R (45) at 20 minutes.",
          "At equilibrium, does random particle movement stop, or only NET movement?",
        ],
      },
      {
        id: "bio-transport-cell-bm6-12",
        question:
          "Four identical artificial cells (internal water potential −600 kPa) are placed into four separate beakers: Beaker 1 (−100 kPa), Beaker 2 (−400 kPa), Beaker 3 (−600 kPa), and Beaker 4 (−900 kPa). In which beaker does water ENTER the cell most rapidly?",
        options: [
          "Beaker 4 (−900 kPa), because −900 kPa has the largest numerical value",
          "Beaker 2 (−400 kPa), because its water potential is closest to −600 kPa",
          "Beaker 1 (−100 kPa), because it creates the steepest inward water potential gradient (500 kPa)",
          "Beaker 3 (−600 kPa), because matching water potentials allow water to cross without resistance",
        ],
        answerIndex: 2,
        explanation:
          "For water to enter the cell (−600 kPa), the beaker must have a higher (less negative) water potential. Beaker 1 (−100 kPa) is 500 kPa higher than the cell (versus +200 kPa for Beaker 2, 0 for Beaker 3, and −300 kPa outward for Beaker 4), so Beaker 1 drives the fastest inward osmosis. A classic mistake is picking −900 kPa without noticing that water would LEAVE the cell there.",
        guideRef: "Osmosis",
        difficulty: "challenge",
        hints: [
          "First check which beakers have a HIGHER water potential than −600 kPa (so water enters, not leaves).",
          "Calculate the difference from −600 kPa for Beaker 1 (−100 kPa) and Beaker 2 (−400 kPa).",
          "The steepest inward gradient gives the fastest rate of water entry.",
        ],
        strategy:
          "Filter by direction first (outside Ψ > inside Ψ for entry), then pick the largest difference.",
      },
      {
        id: "bio-transport-cell-bm6-13",
        question:
          "A sweet potato cylinder has an initial mass of 3.2 g and a final mass of 3.6 g after soaking in 0.1 mol/dm³ sucrose solution for 30 minutes. What is its percentage change in mass?",
        options: ["+11.1%", "+12.5%", "−12.5%", "+4.0%"],
        answerIndex: 1,
        explanation:
          "Change in mass = 3.6 − 3.2 = +0.4 g. Percentage change = (+0.4 ÷ 3.2) × 100 = (1/8) × 100 = +12.5%. Dividing by the final mass (3.6 g) is a very common error that yields +11.1%, and +4.0% does not follow from any correct working.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "challenge",
        hints: [
          "Find the change in mass: 3.6 − 3.2 = +0.4 g.",
          "Divide the change by the INITIAL mass (3.2 g), not the final mass (3.6 g).",
          "Notice 0.4 ÷ 3.2 simplifies to 1/8; multiply by 100.",
        ],
        strategy:
          "Simplify the fraction (0.4/3.2 = 4/32 = 1/8 = 0.125) to avoid rounding or calculator slips.",
      },
      {
        id: "bio-transport-cell-bm6-14",
        question:
          "In an osmosis experiment, Cylinder P starts at 2.5 g and ends at 3.0 g, while Cylinder Q starts at 5.0 g and ends at 5.7 g. Which cylinder showed the greater percentage gain in mass, and what are both percentage gains?",
        options: [
          "Cylinder P gained a greater percentage: P = +20%, Q = +14%",
          "Cylinder Q gained a greater percentage: P = +5%, Q = +7%",
          "Cylinder P gained a greater percentage: P = +17%, Q = +12%",
          "Both cylinders gained the same percentage: P = +15%, Q = +15%",
        ],
        answerIndex: 0,
        explanation:
          "Cylinder P: (+0.5 ÷ 2.5) × 100 = +20%. Cylinder Q: (+0.7 ÷ 5.0) × 100 = +14%. Even though Cylinder Q gained more raw mass (+0.7 g vs +0.5 g), it started twice as heavy, so Cylinder P had the larger percentage gain — illustrating why percentage change is essential for fair comparison. Dividing by final mass gives the false trap values +17% and +12%.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "challenge",
        hints: [
          "Do not judge by raw gram gain (+0.5 g vs +0.7 g) because starting masses differ.",
          "Calculate (0.5 ÷ 2.5) × 100 for Cylinder P.",
          "Calculate (0.7 ÷ 5.0) × 100 for Cylinder Q, then compare.",
        ],
        strategy:
          "Always convert unequal starting masses to percentage changes before comparing osmotic uptake.",
      },
      {
        id: "bio-transport-cell-bm6-15",
        question:
          "A cubic model organism has a surface-area-to-volume (SA:V) ratio of 0.75 cm⁻¹. What is the side length of this cube?",
        options: ["4.0 cm", "4.5 cm", "12.0 cm", "8.0 cm"],
        answerIndex: 3,
        explanation:
          "For a cube, SA:V = 6 / l. Setting 6 / l = 0.75 gives l = 6 ÷ 0.75 = 8.0 cm (check: SA = 6 × 64 = 384 cm², V = 512 cm³, 384 ÷ 512 = 0.75). Multiplying 6 × 0.75 instead of dividing is a common algebra trap that produces 4.5 cm.",
        guideRef: "Surface Area to Volume Ratio",
        difficulty: "challenge",
        hints: [
          "Start from the cube relationship: SA:V = 6 / l.",
          "Rearrange to make l the subject: l = 6 ÷ (SA:V).",
          "Check your answer by computing 6l² ÷ l³.",
        ],
        strategy: "Rearrange SA:V = 6/l to l = 6 ÷ (SA:V), then verify by substituting back.",
      },
      {
        id: "bio-transport-cell-bm6-16",
        question:
          "Model Organism P is a 2 cm × 2 cm × 4 cm block, while Model Organism Q is a flatter 1 cm × 4 cm × 4 cm sheet. Both have the exact same volume of 16 cm³. What are their SA:V ratios?",
        options: [
          "Organism P: 2.0; Organism Q: 2.0",
          "Organism P: 3.0; Organism Q: 2.5",
          "Organism P: 2.5; Organism Q: 3.0",
          "Organism P: 1.25; Organism Q: 1.5",
        ],
        answerIndex: 2,
        explanation:
          "For Organism P (2 × 2 × 4): SA = 2(4 + 8 + 8) = 40 cm², so SA:V = 40 ÷ 16 = 2.5. For Organism Q (1 × 4 × 4): SA = 2(4 + 4 + 16) = 48 cm², so SA:V = 48 ÷ 16 = 3.0. Flattening the same volume raises SA:V and improves diffusion. Forgetting the factor of 2 in 2(lw + lh + wh) gives the half-sized trap answers 1.25 and 1.5.",
        guideRef: "Surface Area to Volume Ratio",
        difficulty: "challenge",
        hints: [
          "Use SA = 2(lw + lh + wh) for each rectangular shape.",
          "For P (2×2×4): faces are two 4 cm² ends and four 8 cm² sides.",
          "For Q (1×4×4): faces are two 16 cm² broad faces and four 4 cm² edges; divide each SA by 16 cm³.",
        ],
        strategy:
          "Count all 6 faces carefully and verify that the flatter shape produces the higher SA:V ratio.",
      },
      {
        id: "bio-transport-cell-bm6-17",
        question:
          "A biologist measures root uptake of two dissolved solutes (Substance X and Substance Y) as dissolved oxygen rises from 0% to 20%. Uptake of X is almost zero at 0% O₂ and climbs steeply as O₂ increases; uptake of Y stays constant across all O₂ levels. What can be concluded?",
        options: [
          "Substance X is absorbed by active transport needing aerobic respiration; Substance Y enters passively by diffusion",
          "Substance X enters passively by diffusion; Substance Y is absorbed by active transport using anaerobic respiration",
          "Both Substance X and Substance Y enter by osmosis, but Substance X dissolves only in oxygenated water",
          "Substance X is produced inside the root by respiration while Substance Y blocks oxygen uptake",
        ],
        answerIndex: 0,
        explanation:
          "A strong positive dependence on oxygen concentration shows Substance X requires ATP from aerobic respiration — the hallmark of active transport. Substance Y is unaffected by oxygen supply, indicating passive diffusion driven solely by its concentration gradient. Students often reverse which curve indicates energy dependence.",
        guideRef: "Active Transport",
        difficulty: "challenge",
        hints: [
          "Why does increasing oxygen concentration raise the rate of ATP production?",
          "Which transport mechanism accelerates when more ATP is available?",
          "A flat rate independent of oxygen indicates a passive process.",
        ],
        strategy:
          "Read oxygen sensitivity directly as ATP sensitivity: oxygen-dependent uptake means active transport.",
      },
      {
        id: "bio-transport-cell-bm6-18",
        question:
          "Both a plant cell and a red blood cell are isotonic with 0.9% NaCl. One pair is placed in 0.2% NaCl (hypotonic) and a second pair in 2.0% NaCl (hypertonic). Which row correctly predicts all four outcomes?",
        options: [
          "0.2% NaCl: plant = plasmolysed, RBC = crenated; 2.0% NaCl: plant = turgid, RBC = haemolysed",
          "0.2% NaCl: plant = turgid, RBC = haemolysed; 2.0% NaCl: plant = plasmolysed, RBC = crenated",
          "0.2% NaCl: plant = haemolysed, RBC = turgid; 2.0% NaCl: plant = crenated, RBC = plasmolysed",
          "0.2% NaCl: plant = turgid, RBC = crenated; 2.0% NaCl: plant = plasmolysed, RBC = haemolysed",
        ],
        answerIndex: 1,
        explanation:
          "In hypotonic 0.2% NaCl, water enters both cells: the plant cell becomes turgid (supported by its wall) while the red blood cell swells and bursts (haemolysis). In hypertonic 2.0% NaCl, water leaves both cells: the plant cell becomes plasmolysed and the red blood cell shrinks and wrinkles (crenation). Swapping plant and animal terms or reversing hypotonic/hypertonic is the most frequent trap.",
        guideRef: "Osmosis in Plant and Animal Cells",
        difficulty: "challenge",
        hints: [
          "In 0.2% NaCl (more dilute than 0.9%), water ENTERS both cells.",
          "In 2.0% NaCl (more concentrated than 0.9%), water LEAVES both cells.",
          "Match plant terms (turgid / plasmolysed) and animal terms (haemolysed / crenated) carefully.",
        ],
        strategy:
          "Solve direction of water movement first, then map plant-cell and animal-cell terms in a 2×2 mental grid.",
      },
      {
        id: "bio-transport-cell-bm6-19",
        question:
          "In the classic Visking tubing experiment (concentrated sucrose inside, distilled water outside), the liquid column in the capillary tube rises quickly at first, then more slowly, and eventually stops rising. Why does the rise eventually stop?",
        options: [
          "All sucrose molecules diffuse out through the tubing pores until both liquids become pure water",
          "The microscopic pores in the Visking tubing become permanently blocked by large sucrose molecules",
          "Entering water dilutes the sucrose and raises internal pressure until water potentials equalise",
          "Water molecules outside the tubing lose kinetic energy as the liquid column rises upward",
        ],
        answerIndex: 2,
        explanation:
          "As water enters the tubing by osmosis, the internal sucrose solution becomes more dilute and the rising liquid column creates downward pressure inside the bag; both effects raise internal water potential until it equals the outside water potential (equilibrium) and net osmosis halts. Remember that sucrose is too large to diffuse out through Visking pores.",
        guideRef: "Osmosis Experiments: Potato and Visking Tubing",
        difficulty: "challenge",
        hints: [
          "Can large sucrose molecules escape through Visking tubing pores?",
          "As water enters the tubing, what happens to the sucrose concentration and internal pressure?",
          "When does net osmosis always stop?",
        ],
      },
      {
        id: "bio-transport-cell-bm6-20",
        question:
          "In a healthy plant growing in moist, well-aerated soil, a root hair cell simultaneously takes in water, absorbs nitrate ions from a lower soil concentration, and takes in oxygen for respiration. Which row correctly matches each substance to its transport process?",
        options: [
          "Water: diffusion; Nitrate ions: osmosis; Oxygen: active transport",
          "Water: active transport; Nitrate ions: diffusion; Oxygen: osmosis",
          "Water: osmosis; Nitrate ions: diffusion; Oxygen: active transport",
          "Water: osmosis; Nitrate ions: active transport; Oxygen: diffusion",
        ],
        answerIndex: 3,
        explanation:
          "Water enters down a water potential gradient across the partially permeable membrane by osmosis; nitrate ions move from lower concentration in soil to higher concentration in the cell by active transport using ATP; oxygen enters down its concentration gradient passively by diffusion. Confusing water uptake with active transport or nitrate uptake with diffusion is a major synoptic trap.",
        guideRef: "Active Transport",
        difficulty: "challenge",
        hints: [
          "Match water crossing a cell membrane to its dedicated transport process.",
          "Nitrate ions move from LOWER soil concentration to HIGHER cell concentration.",
          "Oxygen is consumed by respiration inside the cell, creating a passive inward gradient.",
        ],
        strategy:
          "Classify each substance separately: water = osmosis, against gradient = active transport, gas down gradient = diffusion.",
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
