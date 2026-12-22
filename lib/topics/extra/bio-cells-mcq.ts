import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-cells-bm1-11",
    question:
      "Which part of an animal cell is a jelly-like fluid where many of the cell's chemical reactions take place?",
    options: [
      "Cytoplasm",
      "Nuclear envelope",
      "Cell membrane",
      "Mitochondrion",
    ],
    answerIndex: 0,
    explanation:
      "The cytoplasm is the jelly-like fluid that fills the cell and serves as the site of many metabolic chemical reactions. A common trap is picking the cell membrane (which controls entry and exit of substances) or the mitochondrion (which specifically carries out aerobic respiration rather than general cell reactions).",
    difficulty: "warmup",
    hints: [
      "Think of the substance that fills most of the interior volume of a cell.",
      "This fluid holds the organelles and lets enzymes and substrates react.",
    ],
    strategy: "Match structure to function",
    guideRef: "Animal Cell Structure",
  },
  {
    id: "bio-cells-bm1-12",
    question:
      "The inner membrane of a mitochondrion is folded into structures called cristae. How do these folds help the organelle carry out its function?",
    options: [
      "They trap light energy using chlorophyll for carbohydrate production",
      "They store chromosomal DNA separately from the rest of the cytoplasm",
      "They form a rigid outer layer that stops the cell from bursting",
      "They increase the internal surface area available for aerobic respiration",
    ],
    answerIndex: 3,
    explanation:
      "Cristae are folds of the mitochondrial inner membrane that greatly increase the surface area for aerobic respiration and ATP production. Students often confuse cristae with thylakoids in chloroplasts, which absorb light energy for photosynthesis.",
    difficulty: "core",
    hints: [
      "Recall which energy-releasing process happens inside mitochondria.",
      "In biology, folding a membrane almost always serves the same geometric purpose.",
      "More membrane folds mean a larger area for respiration enzymes.",
    ],
    strategy: "Structure → Function",
    guideRef: "Animal Cell Structure",
  },
  {
    id: "bio-cells-bm1-13",
    question:
      "When a plant cell absorbs water by osmosis and becomes turgid, what prevents it from bursting?",
    options: [
      "The selectively permeable cell membrane blocking all further water entry",
      "The jelly-like cytoplasm thickening to absorb the extra water pressure",
      "The rigid cellulose cell wall pushing back against the swollen cell",
      "The nuclear envelope expanding to hold the excess water safely",
    ],
    answerIndex: 2,
    explanation:
      "The plant cell wall is a rigid outer layer made of cellulose that provides structural support and resists outward pressure, preventing the turgid cell from bursting. A frequent misconception is crediting the cell membrane with mechanical strength, whereas the membrane is flexible and only controls transport.",
    difficulty: "warmup",
    hints: [
      "Which tough outer layer surrounds the cell membrane in plants?",
      "Remember what material gives plant cells structural rigidity.",
    ],
    strategy: "Distinguish cell wall from cell membrane",
    guideRef: "Plant Cell Structure",
  },
  {
    id: "bio-cells-bm1-14",
    question:
      "Inside a chloroplast, what is the role of the system of internal membranes known as thylakoids?",
    options: [
      "To carry out aerobic respiration and release ATP during darkness",
      "To maximise the absorption of light energy for photosynthesis",
      "To maintain turgor pressure by storing dissolved sugars and salts",
      "To translate mRNA strands into enzymes needed by the leaf cell",
    ],
    answerIndex: 1,
    explanation:
      "Chloroplasts contain internal membranes called thylakoids holding chlorophyll so that maximum light energy can be absorbed for photosynthesis. A common trap is confusing thylakoids with mitochondrial cristae (aerobic respiration) or the sap vacuole (storing sugars and salts for turgor).",
    difficulty: "core",
    hints: [
      "Chloroplasts are the site of photosynthesis.",
      "What raw input do internal green membranes help capture efficiently?",
    ],
    strategy: "Link internal structure to organelle role",
    guideRef: "Plant Cell Structure",
  },
  {
    id: "bio-cells-bm1-15",
    question:
      "Which description accurately identifies the tonoplast and the contents of a plant cell's permanent vacuole?",
    options: [
      "A cellulose coat enclosing starch granules and green chlorophyll",
      "A nuclear membrane enclosing chromosomes and ribosomal subunits",
      "A murein layer enclosing circular DNA and small enzyme plasmids",
      "A membrane enclosing cell sap made of sugars, salts and pigments",
    ],
    answerIndex: 3,
    explanation:
      "The permanent vacuole is bounded by a membrane called the tonoplast and filled with cell sap, a solution of sugars, salts and pigments that keeps the cell turgid. Students often confuse the tonoplast with the cellulose cell wall or assume the vacuole contains pure water only.",
    difficulty: "core",
    hints: [
      "The permanent vacuole is a membrane-bound sac inside plant cells.",
      "Recall what dissolved substances make up plant cell sap.",
    ],
    strategy: "Recall key plant organelle vocabulary",
    guideRef: "Plant Cell Structure",
  },
  {
    id: "bio-cells-bm1-16",
    question:
      "A student observes an onion cell using a compound light microscope fitted with a ×10 eyepiece lens and a ×40 objective lens. What is the total magnification?",
    options: ["×400", "×50", "×4", "×4000"],
    answerIndex: 0,
    explanation:
      "Total magnification equals the eyepiece lens magnification multiplied by the objective lens magnification: ×10 × ×40 = ×400. The most common mistake is adding the two lens powers (10 + 40 = ×50) instead of multiplying them.",
    difficulty: "warmup",
    hints: [
      "Total magnification combines the eyepiece and objective lenses by multiplication.",
      "Multiply 10 by 40.",
    ],
    strategy: "Total magnification = eyepiece × objective",
    guideRef: "Magnification and Actual Size Calculations",
  },
  {
    id: "bio-cells-bm1-17",
    question:
      "Why does a student add a drop of iodine solution to a thin layer of onion epidermis when preparing a temporary microscope slide?",
    options: [
      "To dissolve the cellulose cell walls so the cells flatten evenly",
      "To glue the coverslip permanently onto the glass microscope slide",
      "To stain the cells and add contrast so structures like the nucleus show up",
      "To increase the optical magnification of the objective lens automatically",
    ],
    answerIndex: 2,
    explanation:
      "Onion epidermal cells are almost colourless, so iodine acts as a stain that adds contrast and makes structures such as the nucleus clearly visible. Students sometimes wrongly think stains magnify the image or dissolve the cell wall.",
    difficulty: "core",
    hints: [
      "Unstained onion cells are nearly transparent under a light microscope.",
      "What does adding a coloured stain improve so organelles stand out?",
    ],
    strategy: "Recall slide-preparation purpose",
    guideRef: "Using a Light Microscope",
  },
  {
    id: "bio-cells-bm1-18",
    question:
      "When preparing a temporary slide, why should the coverslip be lowered gently at an angle using a mounted needle?",
    options: [
      "To press the specimen hard enough to break open every cell wall",
      "To spread the stain outward into the microscope stage opening",
      "To refract the light beam and double the resolving power of the lens",
      "To avoid trapping air bubbles that would obscure the view of the cells",
    ],
    answerIndex: 3,
    explanation:
      "Lowering the coverslip slowly at an angle pushes air out ahead of the liquid drop, preventing trapped air bubbles that appear as dark circles obscuring the specimen. Dropping the coverslip flat traps bubbles, and pressing hard risks crushing the cells or cracking the thin glass.",
    difficulty: "core",
    hints: [
      "Think about what gets caught underneath glass if you drop it flat onto water.",
      "Those dark-edged circles get in the way when you try to view cells.",
    ],
    strategy: "Practical technique reasoning",
    guideRef: "Using a Light Microscope",
  },
  {
    id: "bio-cells-bm1-19",
    question:
      "A human cheek cell has an actual diameter of 40 µm. When viewed at a magnification of ×300, what is its image diameter in millimetres (mm)?",
    options: ["0.12 mm", "12 mm", "1.2 mm", "120 mm"],
    answerIndex: 1,
    explanation:
      "Image size = actual size × magnification = 40 µm × 300 = 12 000 µm. Since 1 mm = 1000 µm, dividing by 1000 gives 12 mm. A typical mistake is using the wrong conversion factor (dividing by 10 000 or by 100 gives 1.2 mm or 120 mm), or dividing instead of multiplying.",
    difficulty: "core",
    hints: [
      "Use Image size = Actual size × Magnification.",
      "Calculate 40 µm × 300 to get the image size in µm first.",
      "Divide your µm result by 1000 to convert into mm.",
    ],
    strategy: "Multiply then convert units",
    guideRef: "Magnification and Actual Size Calculations",
  },
  {
    id: "bio-cells-bm1-20",
    question:
      "Ribosomes can be found either free in the cytoplasm or attached to the endoplasmic reticulum. Which statement accurately describes their role in a cell?",
    options: [
      "They synthesise proteins by translating mRNA into polypeptide chains",
      "They break down glucose using oxygen to generate ATP for active cells",
      "They replicate chromosomes before the nucleus divides by mitosis",
      "They control which dissolved minerals enter across the cell membrane",
    ],
    answerIndex: 0,
    explanation:
      "Ribosomes synthesise proteins by translating mRNA, whether they float freely in the cytoplasm or sit on the endoplasmic reticulum. A common misconception is linking ribosomes to ATP production (mitochondria) or DNA replication (nucleus).",
    difficulty: "challenge",
    hints: [
      "Ribosomes read a messenger molecule copied from DNA.",
      "What type of biological molecule do ribosomes assemble?",
    ],
    strategy: "Identify molecular role of organelles",
    guideRef: "Animal Cell Structure",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-cells-bm2-11",
    question:
      "Which bacterial structure enables many bacteria to swim through a liquid environment?",
    options: [
      "The circular plasmid",
      "The murein cell wall",
      "The outer slime capsule",
      "The whip-like flagellum",
    ],
    answerIndex: 3,
    explanation:
      "Many bacteria have a flagellum that rotates or beats to propel the cell through liquids. Students sometimes confuse the flagellum with the outer capsule (a protective slime layer) or plasmids (small circular rings of DNA).",
    difficulty: "warmup",
    hints: [
      "Think of a tail-like structure also associated with swimming in sperm cells.",
      "Rule out structures whose role is protection or storing DNA.",
    ],
    strategy: "Match prokaryotic structure to function",
    guideRef: "Bacterial Cell Structure",
  },
  {
    id: "bio-cells-bm2-12",
    question:
      "Bacteria have no mitochondria, yet many species carry out aerobic respiration. Where in a bacterial cell does this respiration take place?",
    options: [
      "At the cell membrane or on internal folds of the cell membrane",
      "Inside the rigid murein cell wall surrounding the bacterium",
      "Inside small circular plasmids floating freely in the cytoplasm",
      "Inside a double-membraned nuclear envelope at the cell centre",
    ],
    answerIndex: 0,
    explanation:
      "Because bacteria are prokaryotes and lack membrane-bound organelles such as mitochondria, respiration (and photosynthesis in photosynthetic bacteria) occurs at the cell membrane or on folds of that membrane. Bacteria have no nuclear envelope, and plasmids carry genes rather than performing respiration.",
    difficulty: "core",
    hints: [
      "Bacteria have no mitochondria, so they must use an existing membrane.",
      "Which boundary membrane surrounds the bacterial cytoplasm?",
    ],
    strategy: "Reason from prokaryotic structure",
    guideRef: "Bacterial Cell Structure",
  },
  {
    id: "bio-cells-bm2-13",
    question:
      "Many nerve cells (neurones) have a fatty myelin sheath wrapped around their long axon. How does this adaptation assist their function?",
    options: [
      "It absorbs oxygen directly from capillaries to feed the neurone",
      "It generates digestive enzymes to break down chemical messengers",
      "It electrically insulates the axon and speeds up impulse transmission",
      "It anchors the neurone to soil particles to increase absorption",
    ],
    answerIndex: 2,
    explanation:
      "The myelin sheath insulates the long axon of a neurone, allowing electrical impulses to travel much faster over long distances. Students sometimes confuse the myelin sheath with dendrites, which branch out to receive signals from other neurones.",
    difficulty: "core",
    hints: [
      "Nerve cells transmit electrical signals, much like insulated cables.",
      "Think about what electrical insulation does to signal speed along an axon.",
    ],
    strategy: "Structure → Function",
    guideRef: "Specialised Cells and Their Adaptations",
  },
  {
    id: "bio-cells-bm2-14",
    question:
      "What is the function of the acrosome located at the front of a sperm cell's streamlined head?",
    options: [
      "It releases ATP energy to drive the beating of the flagellum",
      "It contains enzymes that help the sperm penetrate the egg cell",
      "It stores yolk nutrients to nourish the newly formed embryo",
      "It forms a protective jelly coat that blocks extra sperm entry",
    ],
    answerIndex: 1,
    explanation:
      "The acrosome contains digestive enzymes that break through the outer layers of the egg cell during fertilisation. A frequent mistake is mixing up the acrosome with the midpiece mitochondria (which supply ATP for swimming) or with the egg's jelly coat.",
    difficulty: "core",
    hints: [
      "The acrosome sits right at the tip of the sperm head.",
      "When the sperm reaches the egg, what chemical tools help it break through the outer layer?",
    ],
    strategy: "Structure → Function",
    guideRef: "Specialised Cells and Their Adaptations",
  },
  {
    id: "bio-cells-bm2-15",
    question:
      "A human egg cell (ovum) is surrounded by a jelly coat (zona pellucida). What is the key function of this layer?",
    options: [
      "To prevent more than one sperm cell from entering the egg cell",
      "To propel the egg cell rapidly along the oviduct towards sperm",
      "To absorb light energy and produce glucose before fertilisation",
      "To act as a rigid cellulose wall that stops the egg bursting",
    ],
    answerIndex: 0,
    explanation:
      "The jelly coat (zona pellucida) surrounds the egg cell and changes after fertilisation to prevent more than one sperm from entering. Students occasionally mistake this protective outer coat for a cellulose cell wall, which animal cells never possess.",
    difficulty: "core",
    hints: [
      "Only one sperm nucleus should fuse with the egg nucleus.",
      "Think about how an outer barrier around the egg enforces that rule.",
    ],
    strategy: "Structure → Function",
    guideRef: "Specialised Cells and Their Adaptations",
  },
  {
    id: "bio-cells-bm2-16",
    question:
      "In addition to its biconcave shape and lack of a nucleus, a red blood cell has a flexible cell membrane. Why is this feature important?",
    options: [
      "It enables the cell to engulf and digest invading bacterial cells",
      "It allows the cell to divide rapidly by mitosis inside the arteries",
      "It helps the cell anchor permanently onto the walls of the heart",
      "It allows the cell to squeeze smoothly through narrow capillaries",
    ],
    answerIndex: 3,
    explanation:
      "Red blood cells have flexible membranes so they can bend and squeeze through very narrow capillaries without blocking blood flow. A common misconception is confusing red blood cells with white blood cells, which engulf pathogens.",
    difficulty: "core",
    hints: [
      "Capillaries can be narrower than the diameter of a red blood cell.",
      "How does a bendable outer membrane help a cell pass through tight blood vessels?",
    ],
    strategy: "Structure → Function",
    guideRef: "Specialised Cells and Their Adaptations",
  },
  {
    id: "bio-cells-bm2-17",
    question:
      "Why does a nerve cell (neurone) possess many branched dendrites extending from its cell body?",
    options: [
      "To store large quantities of haemoglobin for oxygen transport",
      "To sweep mucus and trapped dust upwards out of the airways",
      "To receive incoming electrical signals from many other neurones",
      "To absorb mineral ions from the soil by active transport",
    ],
    answerIndex: 2,
    explanation:
      "Many branched dendrites allow a neurone to connect with and receive signals from numerous other neurones. Students often mix up dendrites (which receive signals) with the single long axon (which carries impulses away over long distances).",
    difficulty: "core",
    hints: [
      "Think of a neurone as part of a branching communication network.",
      "Which task is helped by having many short receiving branches?",
    ],
    strategy: "Structure → Function",
    guideRef: "Specialised Cells and Their Adaptations",
  },
  {
    id: "bio-cells-bm2-18",
    question:
      "A compound light microscope has a ×10 eyepiece lens. Which objective lens must be rotated into position to give a total magnification of ×100?",
    options: ["×10", "×4", "×40", "×90"],
    answerIndex: 0,
    explanation:
      "Total magnification = eyepiece × objective, so objective magnification = 100 / 10 = ×10. A very common student trap is subtracting 10 from 100 and choosing ×90, forgetting that lens magnifications multiply rather than add.",
    difficulty: "core",
    hints: [
      "Rearrange Total magnification = eyepiece × objective.",
      "Divide the desired total magnification (100) by the eyepiece magnification (10).",
    ],
    strategy: "Rearrange the total magnification formula",
    guideRef: "Magnification and Actual Size Calculations",
  },
  {
    id: "bio-cells-bm2-19",
    question:
      "An influenza virus particle has an actual diameter of 120 nm. What is this diameter expressed in micrometres (µm)?",
    options: ["0.012 µm", "0.12 µm", "1.2 µm", "120 000 µm"],
    answerIndex: 1,
    explanation:
      "Because 1 µm = 1000 nm, converting from nanometres to micrometres requires dividing by 1000: 120 / 1000 = 0.12 µm. A common mistake is multiplying by 1000 (giving 120 000 µm) or dividing by 100 instead of 1000 (giving 1.2 µm).",
    difficulty: "core",
    hints: [
      "Recall that 1 µm = 1000 nm.",
      "Since micrometres are larger units than nanometres, the number should get smaller.",
      "Divide 120 by 1000.",
    ],
    strategy: "Metric unit conversion",
    guideRef: "Magnification and Actual Size Calculations",
  },
  {
    id: "bio-cells-bm2-20",
    question:
      "Why do mature xylem vessels have broken-down end walls (no cross-walls) and thick walls impregnated with lignin?",
    options: [
      "To store excess starch and sugars securely inside sealed compartments",
      "To allow rapid cell division and elongation throughout the plant stem",
      "To trap maximum sunlight and conduct photosynthesis inside the trunk",
      "To form a continuous waterproof tube that resists collapse under tension",
    ],
    answerIndex: 3,
    explanation:
      "Removing cross-walls creates a continuous hollow pipe for unobstructed water flow, while lignin (a waterproof polymer) strengthens the walls so they do not collapse under tension as water is pulled upward. Students sometimes mistakenly think xylem is alive and divides or stores starch.",
    difficulty: "challenge",
    hints: [
      "Water is pulled up a plant in a continuous column under tension.",
      "What would happen to a hollow tube with cross-walls in the way, or weak walls under suction?",
      "Lignin is both tough and waterproof.",
    ],
    strategy: "Link dual structural adaptations to function",
    guideRef: "Specialised Cells and Their Adaptations",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-cells-bm3-11",
    question:
      "An animal egg cell (ovum) is much larger than most other body cells. What is the main reason for its unusually large size?",
    options: [
      "It contains hundreds of chloroplasts to make food for the embryo",
      "It holds a thick lignified wall to protect the developing zygote",
      "It stores a large reserve of yolk nutrients for the developing embryo",
      "It requires extra room for haemoglobin to carry oxygen to the womb",
    ],
    answerIndex: 2,
    explanation:
      "The egg cell is large because its cytoplasm stores nutrient reserves (yolk) to support early growth of the developing embryo after fertilisation. A common error is confusing the egg cell's stored nutrients with haemoglobin (red blood cells) or chloroplasts (plant cells).",
    difficulty: "warmup",
    hints: [
      "Think about what a newly fertilised embryo needs immediately as it starts dividing.",
      "Which stored material fills much of an egg cell's large volume?",
    ],
    strategy: "Structure → Function",
    guideRef: "Specialised Cells and Their Adaptations",
  },
  {
    id: "bio-cells-bm3-12",
    question:
      "Why is the human heart classified as an organ rather than a tissue?",
    options: [
      "It is made of two or more different tissues working together to pump blood",
      "It is made of a single uniform layer of identical muscle cells only",
      "It consists of several separate organ systems linked by blood vessels",
      "It is a specialised organelle operating inside every red blood cell",
    ],
    answerIndex: 0,
    explanation:
      "An organ contains two or more different tissue types working together: the heart includes muscle tissue, epithelial tissue and connective tissue. A frequent student trap is thinking the heart is purely muscle tissue because its main job is contraction.",
    difficulty: "core",
    hints: [
      "Recall the exact difference between a tissue and an organ.",
      "Does the heart contain only muscle cells, or multiple distinct tissues?",
    ],
    strategy: "Apply organisational definitions",
    guideRef: "Levels of Organisation",
  },
  {
    id: "bio-cells-bm3-13",
    question:
      "Which row correctly gives an example of an organelle, a tissue, and an organ system in a mammal?",
    options: [
      "Muscle cell | heart | epithelial tissue",
      "Heart | mitochondrion | muscle tissue",
      "Circulatory system | ribosome | blood vessel",
      "Mitochondrion | muscle tissue | circulatory system",
    ],
    answerIndex: 3,
    explanation:
      "A mitochondrion is a sub-cellular organelle, muscle tissue is a group of similar cells with a shared function, and the circulatory system (heart, blood vessels, blood) is an organ system. A common trap is confusing a single muscle cell with muscle tissue, or an organ like the heart with an organ system.",
    difficulty: "warmup",
    hints: [
      "Check the first column first: an organelle is a structure inside a cell.",
      "Check the last column: an organ system contains multiple organs working together.",
    ],
    strategy: "Verify each column against the hierarchy",
    guideRef: "Levels of Organisation",
  },
  {
    id: "bio-cells-bm3-14",
    question:
      "When focusing a specimen with a light microscope, why should you always start with the lowest-power (×4) objective lens?",
    options: [
      "It provides the highest resolution so individual ribosomes are visible",
      "It gives the widest field of view, making the specimen easiest to find",
      "It locks the fine focus knob so the glass slide can never move sideways",
      "It concentrates more heat onto the slide to speed up staining reactions",
    ],
    answerIndex: 1,
    explanation:
      "The lowest-power objective (×4) provides the widest field of view and greatest working distance, making it much easier and safer to locate the specimen before switching to higher magnification. Students sometimes wrongly think higher power is better for searching, when in fact it narrows the field of view dramatically.",
    difficulty: "core",
    hints: [
      "Compare how much of the slide you can see at ×40 versus ×400 total magnification.",
      "Why is a wider area easier to search when locating tiny cells?",
    ],
    strategy: "Practical microscopy reasoning",
    guideRef: "Using a Light Microscope",
  },
  {
    id: "bio-cells-bm3-15",
    question:
      "Which stain is commonly added when preparing a temporary slide of human cheek cells so that the nucleus becomes clearly visible?",
    options: [
      "Distilled water",
      "Sucrose solution",
      "Iodine solution",
      "Methylene blue",
    ],
    answerIndex: 3,
    explanation:
      "Methylene blue is used to stain animal cells such as cheek cells, adding contrast so the nucleus stands out clearly. The classic exam trap is choosing iodine solution, which is the standard stain used for plant cells such as onion epidermis.",
    difficulty: "core",
    hints: [
      "Distinguish the standard plant-cell stain from the standard animal-cell stain.",
      "Iodine is usually used for onion cells — which blue dye is used for cheek cells?",
    ],
    strategy: "Match stain to cell type",
    guideRef: "Using a Light Microscope",
  },
  {
    id: "bio-cells-bm3-16",
    question:
      "Which statement accurately describes the two defining properties of a stem cell?",
    options: [
      "It is a dead cell with lignified walls that conducts water continuously",
      "It is a fully specialised cell that can never divide again by mitosis",
      "It is an unspecialised cell that can divide repeatedly and differentiate",
      "It is a prokaryotic cell containing circular plasmids without a nucleus",
    ],
    answerIndex: 2,
    explanation:
      "A stem cell is an unspecialised cell capable of dividing repeatedly by mitosis and differentiating into specialised cell types. A common misconception is thinking stem cells are already specialised or that they are unique to plant stems.",
    difficulty: "core",
    hints: [
      "Think about what a stem cell starts out as before becoming a muscle or blood cell.",
      "It must both make more copies of itself and turn into specialised cells.",
    ],
    strategy: "Recall core biological definition",
    guideRef: "Stem Cells and Differentiation",
  },
  {
    id: "bio-cells-bm3-17",
    question:
      "In which regions of a flowering plant do unspecialised stem cells remain active throughout the plant's life?",
    options: [
      "In meristems at the growing tips of roots and shoots",
      "Inside dead hollow xylem vessels in the woody stem",
      "Within mature palisade mesophyll cells of old leaves",
      "Inside the rigid cellulose cell walls of root hair cells",
    ],
    answerIndex: 0,
    explanation:
      "Plants retain active, dividing stem cells throughout their lives in meristems located at the tips of roots and shoots. Students often confuse meristems with mature vascular tissues such as xylem, which are dead and unable to divide.",
    difficulty: "core",
    hints: [
      "Where on a plant does new length growth actively happen?",
      "Recall the name for plant growing-tip zones containing stem cells.",
    ],
    strategy: "Recall plant stem cell location",
    guideRef: "Stem Cells and Differentiation",
  },
  {
    id: "bio-cells-bm3-18",
    question:
      "In the acronym MRS C GREN, often used to remember the eight characteristics of living organisms, what does the letter C stand for?",
    options: [
      "Circulation of oxygen around organs in blood vessels",
      "Control of internal conditions, known as homeostasis",
      "Cellulose synthesis to build rigid outer cell walls",
      "Chlorophyll production for capturing solar energy",
    ],
    answerIndex: 1,
    explanation:
      "The Edexcel list includes control of internal conditions, which adds C to MRS GREN — homeostasis, the maintenance of steady internal conditions such as body temperature and water content. A common trap is guessing circulation or chlorophyll, neither of which occurs in all living organisms.",
    difficulty: "core",
    hints: [
      "All eight characteristics must apply to every living organism, including bacteria and plants.",
      "Which process keeps internal conditions like water content and temperature steady?",
    ],
    strategy: "Eliminate group-specific processes",
    guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
  },
  {
    id: "bio-cells-bm3-19",
    question:
      "Which event is a true example of excretion rather than egestion?",
    options: [
      "Passing undigested plant fibre out of the gut as faeces",
      "Swallowing solid food molecules into the stomach cavity",
      "Absorbing dissolved amino acids across the gut lining",
      "Removing toxic metabolic waste such as urea or carbon dioxide",
    ],
    answerIndex: 3,
    explanation:
      "Excretion is the removal of toxic metabolic waste products made by chemical reactions inside cells (such as carbon dioxide, urea, or excess oxygen from photosynthesis). The classic IGCSE trap is calling the removal of undigested faeces excretion — that process is egestion, because faeces were never made inside cells.",
    difficulty: "core",
    hints: [
      "Excretion specifically removes chemical waste produced by cell metabolism.",
      "Undigested food passing straight through the gut has never entered body cells.",
    ],
    strategy: "Distinguish excretion from egestion",
    guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
  },
  {
    id: "bio-cells-bm3-20",
    question:
      "Which pair of features is shared by both animals and fungi, distinguishing both kingdoms from plants?",
    options: [
      "Both lack chloroplasts and store carbohydrate as glycogen",
      "Both possess cellulose cell walls and store carbohydrate as starch",
      "Both lack a membrane-bound nucleus and carry circular plasmids",
      "Both have chitin cell walls and feed by photosynthesis in light",
    ],
    answerIndex: 0,
    explanation:
      "Animals and fungi are both eukaryotic groups that have no chloroplasts and store carbohydrate as glycogen (whereas plants have chloroplasts and store starch or sucrose). Students frequently misclassify fungi as plant-like and wrongly assume fungi store starch or have cellulose walls.",
    difficulty: "challenge",
    hints: [
      "Can fungi photosynthesise? Check whether they have chloroplasts.",
      "Compare the carbohydrate storage molecule in plants (starch/sucrose) with animals and fungi.",
    ],
    strategy: "Cross-kingdom comparison",
    guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-cells-bm4-11",
    question:
      "A micrograph includes a scale bar labelled 50 µm that measures 25 mm long on the page. A cell nucleus on the same micrograph measures 15 mm across. What is the actual diameter of the nucleus?",
    options: ["7.5 µm", "15 µm", "30 µm", "75 µm"],
    answerIndex: 2,
    explanation:
      "First find magnification from the scale bar: 25 mm = 25 000 µm, so magnification = 25 000 µm / 50 µm = ×500. Then calculate actual nucleus size: 15 mm = 15 000 µm, and 15 000 µm / 500 = 30 µm (equivalently, 15/25 of 50 µm). A common trap is dividing 25 by 15 instead of 15 by 25, or forgetting to convert mm to µm.",
    difficulty: "challenge",
    hints: [
      "Use the scale bar first to calculate magnification: convert 25 mm to µm, then divide by 50 µm.",
      "Or use proportion: 15 mm is what fraction of the 25 mm scale bar?",
      "Apply that same fraction to 50 µm (or divide 15 000 µm by ×500).",
    ],
    strategy: "Two-step scale-bar calculation",
    guideRef: "Magnification and Actual Size Calculations",
  },
  {
    id: "bio-cells-bm4-12",
    question:
      "A student photographs a cell through a light microscope at ×1000 and digitally enlarges the photo to ×5000, yet no new internal detail appears and the edges look blurry. What explains this outcome?",
    options: [
      "Digital enlargement shrinks the actual size of the cell organelles",
      "The stain faded rapidly because visible light destroyed the iodine",
      "The objective lens must be switched back to ×4 to sharpen ribosomes",
      "It is empty magnification beyond the light microscope's resolution limit",
    ],
    answerIndex: 3,
    explanation:
      "A light microscope's resolution is limited to about 200 nm by the wavelength of visible light; enlarging the image beyond that limit only produces a bigger, blurrier picture ('empty magnification') without revealing extra detail. Students often confuse higher magnification with higher resolution.",
    difficulty: "challenge",
    hints: [
      "Does making a blurry photo larger add new detail that was never captured?",
      "Recall the difference between magnification and resolution (~200 nm for light).",
    ],
    strategy: "Distinguish magnification from resolution",
    guideRef: "Magnification and Actual Size Calculations",
  },
  {
    id: "bio-cells-bm4-13",
    question:
      "While viewing a slide under the high-power (×40) objective lens, a student turns the coarse focusing knob rapidly while looking down the eyepiece. What is the main danger of doing this?",
    options: [
      "The objective lens may crash into the slide, cracking the glass or damaging the lens",
      "The mirror will overheat and permanently evaporate the iodine stain on the slide",
      "The eyepiece lens will unscrew and drop onto the stage hole during focusing",
      "The specimen will immediately undergo osmosis and shrink out of focus",
    ],
    answerIndex: 0,
    explanation:
      "At high power the objective lens sits very close to the coverslip, so turning the coarse focus moves the stage too far at once and risks smashing the lens into the slide. That is why only the fine focus knob should be used on high power, and coarse approaches are always watched from the side.",
    difficulty: "challenge",
    hints: [
      "Notice how small the gap is between a ×40 objective lens and the coverslip.",
      "Compare how far the stage moves with one turn of the coarse versus fine focus knob.",
    ],
    strategy: "Evaluate microscope safety procedure",
    guideRef: "Using a Light Microscope",
  },
  {
    id: "bio-cells-bm4-14",
    question:
      "A human neurone and a human muscle cell carry identical DNA in their nuclei, yet their structures and functions are very different. How does differentiation cause this?",
    options: [
      "Each cell permanently deletes all genes that it does not require",
      "Both cells lose their ribosomes once they become fully specialised",
      "Particular genes are switched on and others off to make specific proteins",
      "Mitochondria rewrite the chromosomes inside the nuclear envelope",
    ],
    answerIndex: 2,
    explanation:
      "During differentiation, specific genes are switched on while others are switched off so the cell produces the particular proteins needed for its specialised structure and role. A common misconception is thinking specialised cells throw away the unused DNA from their nucleus.",
    difficulty: "challenge",
    hints: [
      "Nearly every body cell keeps the full genome — what changes is gene activity.",
      "Link switching genes on or off to which proteins the cell makes.",
    ],
    strategy: "Connect gene expression to differentiation",
    guideRef: "Stem Cells and Differentiation",
  },
  {
    id: "bio-cells-bm4-15",
    question:
      "Why can a small cutting taken from a plant stem grow roots and develop into a whole new plant, whereas a detached mammalian limb cannot grow into a new mammal?",
    options: [
      "Plant cells contain plasmids that convert dead xylem into whole leaves",
      "Plants retain dividing stem cells in meristems for life, unlike most adult animal cells",
      "Mammalian cells lack a nucleus and therefore cannot divide by mitosis",
      "Plant cells have chloroplasts that manufacture new chromosomes from sunlight",
    ],
    answerIndex: 1,
    explanation:
      "Plants keep unspecialised, dividing stem cells throughout life in meristems (at root and shoot tips) and can regenerate whole organisms from cuttings, whereas most animal cells differentiate early and lose the ability to form other cell types. Students sometimes wrongly assume mammalian cells cannot divide at all, when in fact they divide mainly for growth and repair.",
    difficulty: "challenge",
    hints: [
      "Compare when differentiation happens in animals versus plants.",
      "Recall which plant regions stay full of active stem cells throughout life.",
    ],
    strategy: "Compare plant and animal stem cells",
    guideRef: "Stem Cells and Differentiation",
  },
  {
    id: "bio-cells-bm4-16",
    question:
      "A root hair cell absorbs water from moist soil and also absorbs mineral ions from dilute soil solution. Which pairing correctly matches each substance to its uptake mechanism and key structural adaptation?",
    options: [
      "Water by active transport; minerals by photosynthesis; thick lignified wall",
      "Water by evaporation; minerals by osmosis; packed with green chloroplasts",
      "Water by respiration; minerals by diffusion only; many beating surface cilia",
      "Water by osmosis; minerals by active transport; long extension with thin wall",
    ],
    answerIndex: 3,
    explanation:
      "Root hair cells absorb water by osmosis and mineral ions by active transport, aided by a long hair-like extension (large surface area) and a thin cell wall. A common trap is saying mineral ions enter by osmosis — osmosis applies strictly to the movement of water.",
    difficulty: "challenge",
    hints: [
      "Which transport process applies exclusively to water?",
      "Dilute soil mineral ions are often moved against a concentration gradient — which process is that?",
    ],
    strategy: "Pair transport mechanisms with adaptations",
    guideRef: "Specialised Cells and Their Adaptations",
  },
  {
    id: "bio-cells-bm4-17",
    question:
      "A multicellular organism discovered on rotting timber has chitin cell walls, thread-like multinucleate hyphae, no chloroplasts, and secretes extracellular enzymes before absorbing dissolved nutrients. How should it be classified?",
    options: [
      "A fungus feeding by saprotrophic nutrition",
      "A plant feeding by underground photosynthesis",
      "A bacterium feeding by parasitic infection",
      "A protoctist feeding by engulfing whole prey",
    ],
    answerIndex: 0,
    explanation:
      "Chitin cell walls, a mycelium of multinucleate hyphae, absence of chloroplasts, and saprotrophic nutrition (secreting extracellular enzymes onto dead matter and absorbing the dissolved products) are the defining Edexcel characteristics of multicellular fungi such as Mucor. Students often confuse fungal hyphae with plant roots.",
    difficulty: "challenge",
    hints: [
      "Check the cell wall material: cellulose = plants, murein = bacteria, chitin = which group?",
      "Secreting enzymes onto dead organic matter and absorbing the products has a specific name.",
    ],
    strategy: "Diagnose kingdom from diagnostic traits",
    guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
  },
  {
    id: "bio-cells-bm4-18",
    question:
      "Tobacco plants infected with Tobacco Mosaic Virus (TMV) develop pale mottled leaves and stunted growth. What causes this reduced growth?",
    options: [
      "TMV turns the plant's cellulose cell walls into fragile bacterial murein",
      "TMV converts the plant's stem meristems into dead hollow xylem pipes",
      "TMV dissolves the root hairs so no mineral ions can enter from the soil",
      "TMV prevents chloroplast formation, reducing light absorption and photosynthesis",
    ],
    answerIndex: 3,
    explanation:
      "Tobacco Mosaic Virus prevents chloroplast formation in infected leaves, causing characteristic pale mottling and reducing photosynthesis so less glucose is made for growth. Students sometimes confuse viral leaf damage with root-hair or cell-wall breakdown.",
    difficulty: "challenge",
    hints: [
      "Pale yellow patches on a normally green leaf indicate that which organelle is missing?",
      "If a leaf has fewer of those organelles, which vital plant process slows down?",
    ],
    strategy: "Trace pathogen effect to cellular function",
    guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
  },
  {
    id: "bio-cells-bm4-19",
    question:
      "Under an electron microscope, single-celled Organism P has a peptidoglycan wall and free circular DNA, while single-celled Organism Q has a true nucleus and chloroplasts. Which named Edexcel examples match P and Q?",
    options: [
      "P = Mucor; Q = Amoeba",
      "P = Influenza virus; Q = Plasmodium",
      "P = Pneumococcus; Q = Chlorella",
      "P = Yeast; Q = Lactobacillus bulgaricus",
    ],
    answerIndex: 2,
    explanation:
      "Organism P is a prokaryotic bacterium (peptidoglycan wall, no nucleus), matching Pneumococcus; Organism Q is a single-celled eukaryote with chloroplasts, matching the protoctist Chlorella. A common trap is pairing Amoeba with chloroplasts (Amoeba is animal-like and lacks chloroplasts) or classifying yeast as a prokaryote.",
    difficulty: "challenge",
    hints: [
      "Peptidoglycan (murein) + free circular DNA identifies a bacterium.",
      "Which named Edexcel single-celled protoctist contains chloroplasts like a plant?",
    ],
    strategy: "Match structural clues to named spec examples",
    guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
  },
  {
    id: "bio-cells-bm4-20",
    question:
      "A student views a palisade cell through a ×10 eyepiece with a ×10 objective lens, then rotates the turret to a ×40 objective lens without changing the eyepiece. How does the apparent length of the cell in the image change?",
    options: [
      "It increases by 30 times because 40 minus 10 equals 30",
      "It increases by 4 times because total magnification rises from ×100 to ×400",
      "It increases by 40 times because the new objective lens is ×40",
      "It stays the same because the eyepiece lens magnification is unchanged",
    ],
    answerIndex: 1,
    explanation:
      "Initially, total magnification is ×10 × ×10 = ×100. After switching to the ×40 objective, total magnification becomes ×10 × ×40 = ×400, so the image appears 400 / 100 = 4 times longer. Students frequently fall for subtracting the lens values (40 − 10 = 30) or quoting the ×40 objective value directly.",
    difficulty: "challenge",
    hints: [
      "Calculate the total magnification before and after switching objective lenses.",
      "Find the ratio between the new total magnification (×400) and the original (×100).",
    ],
    strategy: "Compare before and after magnification ratios",
    guideRef: "Magnification and Actual Size Calculations",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-cells-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Light microscopy, stem cells and differentiation, specialised cells, and magnification.",
    questions: [
      {
        id: "bio-cells-bm5-01",
        question:
          "Which part of a light microscope supports the glass slide with clips and has a central hole to let light pass upward through the specimen?",
        options: [
          "The rotating turret",
          "The microscope stage",
          "The eyepiece tube",
          "The fine focus knob",
        ],
        answerIndex: 1,
        explanation:
          "The stage is the flat platform where the slide is clipped into place, with a central aperture allowing light from below to illuminate the specimen. Students occasionally confuse the stage with the rotating turret, which holds the objective lenses above the slide.",
        difficulty: "warmup",
        hints: [
          "Think of the flat platform right beneath the objective lenses.",
          "Light travels from the lamp or mirror through a hole in this platform.",
        ],
        strategy: "Identify microscope components",
        guideRef: "Using a Light Microscope",
      },
      {
        id: "bio-cells-bm5-02",
        question:
          "Why should a sample of onion epidermis be peeled to a single thin layer of cells before mounting it on a microscope slide?",
        options: [
          "So the iodine stain turns into chlorophyll inside the vacuoles",
          "So the objective lens can physically touch the cell membranes",
          "So the cells dehydrate quickly and stop dividing during viewing",
          "So light can pass through cleanly without overlapping cell layers",
        ],
        answerIndex: 3,
        explanation:
          "A light microscope relies on light passing through the specimen from below, so a single thin layer avoids overlapping cells and produces a clear, sharp image. Thick tissue blocks light and creates a dark, unreadable blur.",
        difficulty: "warmup",
        hints: [
          "Remember where the light source sits on a light microscope.",
          "What happens to the image if several layers of cells sit piled on top of each other?",
        ],
        strategy: "Practical microscopy reasoning",
        guideRef: "Using a Light Microscope",
      },
      {
        id: "bio-cells-bm5-03",
        question:
          "When bringing the stage and objective lens close together using the coarse focus knob, what safety habit prevents you from cracking the slide?",
        options: [
          "Watch from the side while moving them close, then move them apart while looking through the eyepiece",
          "Look down the eyepiece continuously while driving the stage upwards as fast as possible",
          "Remove the coverslip completely so the objective lens can dip directly into the stain",
          "Start on the ×40 objective lens so the stage stays far away from the turret",
        ],
        answerIndex: 0,
        explanation:
          "Watching from the side lets you stop just short of touching the slide; you then look through the eyepiece and move the stage and lens apart until the image comes into rough focus. Focusing downward while looking down the eyepiece is the main cause of cracked slides.",
        difficulty: "core",
        hints: [
          "When looking down the eyepiece, you cannot judge the real distance between lens and glass.",
          "Which direction of movement safely increases the gap once you look into the eyepiece?",
        ],
        strategy: "Safe focusing sequence",
        guideRef: "Using a Light Microscope",
      },
      {
        id: "bio-cells-bm5-04",
        question:
          "Which set of guidelines produces an accurate exam-standard biological drawing from a light microscope?",
        options: [
          "Use coloured pens, heavy shading, freehand wavy label lines, and copy a textbook diagram",
          "Draw tiny cells in one corner, sketch broken overlapping lines, and omit the magnification",
          "Use a sharp pencil with unbroken lines, no shading, a title, magnification, and non-crossing ruled labels",
          "Trace directly onto the eyepiece glass, shade dark organelles heavily, and cross label lines neatly",
        ],
        answerIndex: 2,
        explanation:
          "A good biological drawing uses a sharp pencil with clean, unbroken lines (no shading or sketchy strokes), uses most of the space, records what is actually observed, and includes a title, magnification, and ruled label lines that do not cross. Shading and copying textbook diagrams are common mark-losing errors.",
        difficulty: "core",
        hints: [
          "Biological drawings value clarity over artistic shading.",
          "Check for sharp pencil, unbroken lines, ruled non-crossing labels, title and magnification.",
        ],
        strategy: "Recall biological drawing conventions",
        guideRef: "Using a Light Microscope",
      },
      {
        id: "bio-cells-bm5-05",
        question:
          "After finding and focusing a specimen cleanly on low power, you rotate to the high-power objective lens. Which focusing adjustment should you make next?",
        options: [
          "Turn only the fine focusing knob gently to sharpen the image",
          "Turn the coarse focusing knob rapidly until the slide touches the lens",
          "Remove the eyepiece lens and adjust the lamp mirror height instead",
          "Unclip the slide and tilt it sideways to change the focal distance",
        ],
        answerIndex: 0,
        explanation:
          "Once the specimen is centred on low power, switching to high power requires only small adjustments with the fine focusing knob to sharpen the image without risking collision with the slide. Using the coarse focus on high power can easily shatter the coverslip.",
        difficulty: "core",
        hints: [
          "On high power, the lens is already very close to being in focus and close to the slide.",
          "Which knob makes very tiny, precise vertical movements?",
        ],
        strategy: "High-power focusing technique",
        guideRef: "Using a Light Microscope",
      },
      {
        id: "bio-cells-bm5-06",
        question:
          "What is the key difference in differentiation potential between human embryonic stem cells and adult tissue stem cells?",
        options: [
          "Adult stem cells can form any body cell, whereas embryonic stem cells form only blood cells",
          "Embryonic stem cells cannot divide by mitosis, whereas adult stem cells divide endlessly",
          "Adult stem cells are found only in plant meristems, whereas embryonic cells occur in bone marrow",
          "Embryonic stem cells can differentiate into any cell type, whereas adult stem cells are more limited",
        ],
        answerIndex: 3,
        explanation:
          "Embryonic stem cells from early embryos are versatile and can differentiate into any type of body cell, whereas adult (tissue) stem cells such as those in bone marrow are restricted to forming a narrower range of cell types. A common mistake is assuming both types have identical versatility.",
        difficulty: "warmup",
        hints: [
          "An early embryo must eventually build every organ in the entire body.",
          "Compare that versatility with stem cells located in one adult tissue such as bone marrow.",
        ],
        strategy: "Compare stem cell sources",
        guideRef: "Stem Cells and Differentiation",
      },
      {
        id: "bio-cells-bm5-07",
        question:
          "Adult stem cells found in human bone marrow are limited in the cell types they can form. Which group of specialised cells do they normally produce?",
        options: [
          "Palisade mesophyll and xylem vessels",
          "Different types of blood cell",
          "Ciliated epithelial and sperm cells",
          "Sensory neurones and skin epidermis",
        ],
        answerIndex: 1,
        explanation:
          "Bone marrow contains adult tissue stem cells that divide and differentiate to replace different types of blood cell. A frequent misconception is claiming bone marrow stem cells naturally turn into any cell type such as neurones or gametes.",
        difficulty: "core",
        hints: [
          "Think about the main life-saving medical transplant that uses bone marrow.",
          "Which circulating cells are continuously manufactured inside bones?",
        ],
        strategy: "Link tissue stem cell to products",
        guideRef: "Stem Cells and Differentiation",
      },
      {
        id: "bio-cells-bm5-08",
        question:
          "For which condition is a bone marrow transplant used to supply stem cells that produce healthy new blood cells?",
        options: [
          "Malaria caused by Plasmodium",
          "Tobacco mosaic leaf mottling",
          "Leukaemia affecting blood cells",
          "Pneumonia caused by Pneumococcus",
        ],
        answerIndex: 2,
        explanation:
          "Bone marrow transplants provide adult stem cells capable of generating healthy new blood cells to treat leukaemia. Students sometimes confuse stem cell treatments with infectious diseases caused by bacteria (pneumonia) or protoctists (malaria).",
        difficulty: "core",
        hints: [
          "Bone marrow stem cells produce blood cells.",
          "Which named medical condition in the guide involves replacing diseased blood cells?",
        ],
        strategy: "Connect stem cell therapy to disease",
        guideRef: "Stem Cells and Differentiation",
      },
      {
        id: "bio-cells-bm5-09",
        question:
          "Why does research into using embryonic stem cells to treat conditions such as diabetes or paralysis raise significant ethical debate?",
        options: [
          "Embryonic stem cells carry bacterial plasmids that spread antibiotic resistance",
          "Embryonic stem cells can only be harvested from mature plant root meristems",
          "Embryonic stem cells contain no DNA and cannot express human proteins",
          "Obtaining embryonic stem cells involves early human embryos, raising moral concerns about their source",
        ],
        answerIndex: 3,
        explanation:
          "Therapeutic use of embryonic stem cells raises ethical issues primarily around the source of the cells, because obtaining them involves early human embryos. A common trap is confusing ethical concerns about embryo sources with unrelated bacterial or genetic claims.",
        difficulty: "core",
        hints: [
          "Look at the word 'ethical' — it refers to moral values rather than lab equipment.",
          "Where do embryonic stem cells come from?",
        ],
        strategy: "Identify ethical dimension of biotechnology",
        guideRef: "Stem Cells and Differentiation",
      },
      {
        id: "bio-cells-bm5-10",
        question:
          "Once most cells in an animal have differentiated at an early stage of development, what is the main role of cell division in adult tissues?",
        options: [
          "Growth and the repair or replacement of damaged cells",
          "Converting muscle cells back into unspecialised embryonic cells",
          "Turning animal cells into photosynthetic cells during daylight",
          "Replacing the cell membrane with a rigid cellulose cell wall",
        ],
        answerIndex: 0,
        explanation:
          "In animals, most cells differentiate early and lose the ability to switch types; subsequent cell division occurs mainly for growth and for repairing or replacing worn-out or damaged cells. Unlike plant cells in cuttings, differentiated animal cells do not normally revert to embryonic stem cells.",
        difficulty: "core",
        hints: [
          "Most specialised animal cells stay locked into their role.",
          "Why does your skin or gut lining still need cells to divide throughout adult life?",
        ],
        strategy: "Contrast animal vs plant development",
        guideRef: "Stem Cells and Differentiation",
      },
      {
        id: "bio-cells-bm5-11",
        question:
          "What structure surrounds the nucleus of an animal or plant cell and encloses its chromosomes?",
        options: [
          "The rigid cellulose plant cell wall",
          "The inner vacuolar tonoplast membrane",
          "The double-membraned nuclear envelope",
          "The outer bacterial slime capsule",
        ],
        answerIndex: 2,
        explanation:
          "In eukaryotic cells, the nucleus is enclosed by a double membrane called the nuclear envelope. Students sometimes confuse the nuclear envelope with the tonoplast (which encloses the plant vacuole) or the cell wall (which surrounds the entire plant cell).",
        difficulty: "warmup",
        hints: [
          "Recall the specific name for the double membrane around the nucleus.",
          "Eliminate membranes that belong to the vacuole or outer cell boundary.",
        ],
        strategy: "Recall organelle membrane names",
        guideRef: "Animal Cell Structure",
      },
      {
        id: "bio-cells-bm5-12",
        question:
          "Which statement correctly defines resolution in microscopy?",
        options: [
          "The number of times larger a specimen appears compared with its actual size",
          "The smallest distance between two points that can still be seen as separate",
          "The total diameter of the circular field of view seen through the eyepiece",
          "The thickness of the stain layer applied underneath a glass coverslip",
        ],
        answerIndex: 1,
        explanation:
          "Resolution is the smallest distance between two points that can still be distinguished as separate — it determines the level of fine detail visible. The classic trap is picking 'how many times larger the image appears', which is the definition of magnification, not resolution.",
        difficulty: "core",
        hints: [
          "Magnification is about size; resolution is about clarity and separating close points.",
          "Think of two tiny dots close together — when do they stop merging into one blur?",
        ],
        strategy: "Distinguish magnification from resolution",
        guideRef: "Magnification and Actual Size Calculations",
      },
      {
        id: "bio-cells-bm5-13",
        question:
          "A standard school compound microscope has a ×10 eyepiece lens and three objective lenses rated at ×4, ×10 and ×40. Which set lists the three possible total magnifications?",
        options: [
          "×40, ×100 and ×400",
          "×14, ×20 and ×50",
          "×4, ×10 and ×40",
          "×400, ×1000 and ×4000",
        ],
        answerIndex: 0,
        explanation:
          "Multiply the ×10 eyepiece by each objective lens: ×10 × ×4 = ×40, ×10 × ×10 = ×100, and ×10 × ×40 = ×400. A very common student mistake is adding the eyepiece power instead of multiplying (giving ×14, ×20 and ×50), or forgetting to include the eyepiece lens at all.",
        difficulty: "core",
        hints: [
          "Use Total magnification = eyepiece × objective for each of the three objectives.",
          "Multiply 4, 10 and 40 each by 10.",
        ],
        strategy: "Apply total magnification formula",
        guideRef: "Magnification and Actual Size Calculations",
      },
      {
        id: "bio-cells-bm5-14",
        question:
          "A mitochondrion has an actual length of 2.5 µm and measures 10 mm long in an electron micrograph. What is the magnification of the micrograph?",
        options: ["×4", "×400", "×25 000", "×4000"],
        answerIndex: 3,
        explanation:
          "First convert 10 mm into micrometres so both measurements share the same unit: 10 mm × 1000 = 10 000 µm. Then Magnification = image size / actual size = 10 000 µm / 2.5 µm = ×4000. Dividing 10 by 2.5 without converting units is the classic trap that gives ×4.",
        difficulty: "core",
        hints: [
          "Convert 10 mm to µm first (1 mm = 1000 µm).",
          "Use Magnification = Image size / Actual size.",
          "Calculate 10 000 ÷ 2.5.",
        ],
        strategy: "Convert units then divide",
        guideRef: "Magnification and Actual Size Calculations",
      },
      {
        id: "bio-cells-bm5-15",
        question:
          "A chloroplast has an actual length of 6 µm. If a biologist draws this chloroplast at a magnification of ×2500, how long should the drawing be in millimetres (mm)?",
        options: ["1.5 mm", "15 mm", "150 mm", "0.24 mm"],
        answerIndex: 1,
        explanation:
          "Image size = actual size × magnification = 6 µm × 2500 = 15 000 µm. Converting to millimetres by dividing by 1000 gives 15 mm. Students commonly misplace a zero during unit conversion (1.5 mm or 150 mm) or divide 6 by 2500.",
        difficulty: "challenge",
        hints: [
          "Rearrange the formula triangle for Image size = Actual size × Magnification.",
          "Multiply 6 µm by 2500 to get the drawn length in µm.",
          "Divide by 1000 to convert µm into mm.",
        ],
        strategy: "Calculate image size then convert units",
        guideRef: "Magnification and Actual Size Calculations",
      },
      {
        id: "bio-cells-bm5-16",
        question:
          "Which sequence correctly orders named levels of organisation in a flowering plant from tissue up to whole organism?",
        options: [
          "Leaf → mesophyll tissue → shoot system → plant",
          "Shoot system → leaf → mesophyll tissue → plant",
          "Mesophyll tissue → leaf → shoot system → plant",
          "Mesophyll tissue → shoot system → leaf → plant",
        ],
        answerIndex: 2,
        explanation:
          "The hierarchy runs tissue → organ → organ system → organism, which in a plant corresponds to mesophyll tissue → leaf (organ) → shoot system (organ system) → plant (organism). A common mistake is placing the leaf before mesophyll tissue, reversing organ and tissue.",
        difficulty: "core",
        hints: [
          "Recall the hierarchy order: tissue → organ → organ system → organism.",
          "Which structure is the organ made of mesophyll, epidermis, xylem and phloem?",
        ],
        strategy: "Map named plant parts to the hierarchy",
        guideRef: "Levels of Organisation",
      },
      {
        id: "bio-cells-bm5-17",
        question:
          "In a mammal, the heart, blood vessels and blood work together in a coordinated way to transport substances around the body. Which level of organisation do they represent together?",
        options: [
          "An organ system",
          "A single tissue",
          "A single organ",
          "An organelle",
        ],
        answerIndex: 0,
        explanation:
          "A group of organs working together for a coordinated function is an organ system — here, the circulatory system comprising the heart, blood vessels and blood. Students sometimes label the whole circulatory system an 'organ' because it contains the heart.",
        difficulty: "core",
        hints: [
          "The heart itself is already an organ.",
          "What level is formed when several organs cooperate on one major body function?",
        ],
        strategy: "Apply levels of organisation",
        guideRef: "Levels of Organisation",
      },
      {
        id: "bio-cells-bm5-18",
        question:
          "A human sperm cell has many mitochondria packed into its midpiece, whereas the much larger egg cell has no such concentrated energy-supplying region. What best accounts for this difference?",
        options: [
          "Egg cells cannot carry out aerobic respiration until they become plant cells",
          "Sperm cells need mitochondria to store yolk nutrients for the growing embryo",
          "Sperm cells require large amounts of ATP to swim actively, whereas egg cells do not swim",
          "Egg cells produce all of their ATP inside the jelly coat rather than in the cytoplasm",
        ],
        answerIndex: 2,
        explanation:
          "Sperm cells swim actively using their long flagellum to reach the egg, demanding a constant supply of ATP from many midpiece mitochondria; egg cells are non-motile and are moved passively along the oviduct, so they need no concentrated energy supply for swimming (a human egg actually contains more mitochondria in total than a sperm, because it is so much larger). Students sometimes confuse energy storage (yolk) with immediate ATP release for movement.",
        difficulty: "challenge",
        hints: [
          "Link the number of mitochondria directly to a cell's immediate energy demand.",
          "Which of the two gametes actively moves itself over a long distance?",
        ],
        strategy: "Compare adaptations between paired cells",
        guideRef: "Specialised Cells and Their Adaptations",
      },
      {
        id: "bio-cells-bm5-19",
        question:
          "When placed in pure water, a human red blood cell swells and bursts, whereas a plant palisade cell swells, becomes turgid, and stays intact. Which structural difference explains this?",
        options: [
          "Animal cells have no plasma membrane to hold their swollen cytoplasm together",
          "Plant cells contain green chloroplasts that actively pump excess water back out",
          "Animal cells lack mitochondria needed to power water removal during respiration",
          "Plant cells have a rigid cellulose cell wall to prevent bursting, unlike animal cells",
        ],
        answerIndex: 3,
        explanation:
          "Plant cells are surrounded by a rigid cellulose cell wall that resists outward water pressure and keeps the cell turgid without bursting, whereas animal cells lack a cell wall so their flexible membrane ruptures. A frequent trap is claiming animal cells lack a cell membrane — both cell types have a cell membrane.",
        difficulty: "challenge",
        hints: [
          "Both cell types have a cell membrane, so eliminate answers claiming one lacks a membrane.",
          "Which plant-exclusive outer layer provides mechanical support against water pressure?",
        ],
        strategy: "Apply structural differences to osmosis outcomes",
        guideRef: "Plant Cell Structure",
      },
      {
        id: "bio-cells-bm5-20",
        question:
          "A biologist prepares an electron micrograph at a magnification of ×5000 and wants to add a scale bar representing an actual length of 4 µm. How long should the scale bar be drawn on the micrograph, in mm?",
        options: ["0.8 mm", "20 mm", "2 mm", "200 mm"],
        answerIndex: 1,
        explanation:
          "Image length = actual length × magnification = 4 µm × 5000 = 20 000 µm. Convert micrometres to millimetres by dividing by 1000: 20 000 / 1000 = 20 mm. A common error is forgetting to convert units properly (getting 2 mm or 200 mm) or dividing 4000 by 5000 (getting 0.8 mm).",
        difficulty: "challenge",
        hints: [
          "A scale bar obeys the same formula: Image length = Actual length × Magnification.",
          "Calculate 4 µm × 5000 first.",
          "Convert your µm answer into mm using 1 mm = 1000 µm.",
        ],
        strategy: "Reverse scale-bar calculation",
        guideRef: "Magnification and Actual Size Calculations",
      },
    ],
  },
  {
    id: "bio-cells-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "MRS C GREN, variety of living organisms (eukaryotes, prokaryotes, viruses), and synoptic cell biology.",
    questions: [
      {
        id: "bio-cells-bm6-01",
        question:
          "Which characteristic of living organisms is defined as a permanent increase in size and dry mass by increasing cell number, cell size, or both?",
        options: [
          "Control (homeostasis)",
          "Sensitivity to stimuli",
          "Growth and development",
          "Excretion of wastes",
        ],
        answerIndex: 2,
        explanation:
          "Growth and development is a permanent increase in size, dry mass (through more cells and/or larger cells) and complexity. Students sometimes confuse temporary swelling from drinking water with true growth, which is why growth is defined as a permanent increase in dry mass.",
        difficulty: "warmup",
        hints: [
          "Look at the phrase 'permanent increase in size and dry mass'.",
          "Match this definition to one of the eight letters in MRS C GREN.",
        ],
        strategy: "Match MRS C GREN definition",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-02",
        question:
          "A young plant shoot placed on a windowsill detects light from one side and bends slowly towards the window. Which two characteristics of MRS C GREN are most directly shown?",
        options: [
          "Sensitivity and movement",
          "Excretion and reproduction",
          "Respiration and nutrition",
          "Control and excretion",
        ],
        answerIndex: 0,
        explanation:
          "Detecting light (a stimulus) demonstrates sensitivity, and bending the shoot changes the position of part of the organism, demonstrating movement. A common misconception is thinking plants do not show movement because they cannot walk from place to place.",
        difficulty: "warmup",
        hints: [
          "Detecting a change in the surroundings is which life process?",
          "Movement in MRS C GREN includes changing the position of just part of an organism.",
        ],
        strategy: "Apply MRS C GREN to plants",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-03",
        question:
          "Which statement accurately defines respiration as one of the eight characteristics of living organisms?",
        options: [
          "Moving air into and out of the lungs using the ribcage muscles",
          "Absorbing water and dissolved minerals from the soil into root hairs",
          "Manufacturing glucose from carbon dioxide and water using sunlight",
          "Chemical reactions in cells that break down nutrient molecules to release energy as ATP",
        ],
        answerIndex: 3,
        explanation:
          "Respiration is the set of chemical reactions inside cells that break down nutrient molecules to release energy as ATP. The most frequent GCSE/IGCSE trap is confusing cellular respiration with breathing (ventilation of the lungs), which is only the movement of air into and out of the lungs.",
        difficulty: "core",
        hints: [
          "Remember that bacteria and plants respire even though they have no lungs.",
          "Respiration is a chemical energy-releasing reaction happening inside every living cell.",
        ],
        strategy: "Distinguish respiration from breathing",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-04",
        question:
          "In which two forms do plants store carbohydrate according to the Edexcel IGCSE specification?",
        options: [
          "Glycogen and chitin",
          "Starch and sucrose",
          "Murein and glucose",
          "Lignin and glycogen",
        ],
        answerIndex: 1,
        explanation:
          "Plants store carbohydrate as starch or sucrose, whereas animals and fungi store carbohydrate as glycogen. Students often mix up glycogen (animals and fungi) with starch, or confuse structural polymers such as chitin and murein with energy stores.",
        difficulty: "core",
        hints: [
          "Rule out glycogen — that is the storage carbohydrate in animals and fungi.",
          "Rule out structural wall materials like chitin, murein and lignin.",
        ],
        strategy: "Compare storage carbohydrates across kingdoms",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-05",
        question:
          "How does the bread mould fungus Mucor obtain its nutrition from a slice of bread?",
        options: [
          "It uses chloroplasts inside its hyphae to photosynthesise sugars from light",
          "It swallows solid crumbs of bread whole into a muscular digestive gut",
          "It secretes extracellular enzymes onto the bread and absorbs the dissolved products",
          "It absorbs nitrogen gas from the air and converts it directly into glycogen",
        ],
        answerIndex: 2,
        explanation:
          "Fungi feed by saprotrophic nutrition: their hyphae secrete digestive enzymes outside the body (extracellular secretion) onto dead organic matter and then absorb the soluble products. A frequent misconception is thinking fungi photosynthesise like plants or engulf solid particles like animals.",
        difficulty: "core",
        hints: [
          "Fungi have no chloroplasts and no mouth or stomach.",
          "Recall how saprotrophic nutrition digests dead food outside the fungal hyphae.",
        ],
        strategy: "Recall saprotrophic nutrition mechanism",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-06",
        question:
          "Which named organism in the Edexcel specification is a single-celled fungus rather than a multicellular mycelium?",
        options: [
          "Mucor",
          "Yeast",
          "Amoeba",
          "Pneumococcus",
        ],
        answerIndex: 1,
        explanation:
          "Yeast is a single-celled fungus with a chitin cell wall and true nucleus, whereas Mucor is a multicellular fungus built from hyphae forming a mycelium. Students often misclassify yeast as a bacterium (prokaryote) or confuse it with Amoeba (a protoctist).",
        difficulty: "core",
        hints: [
          "Both Mucor and yeast are fungi, but only one is unicellular.",
          "Amoeba is a protoctist and Pneumococcus is a bacterium.",
        ],
        strategy: "Classify named Edexcel organisms",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-07",
        question:
          "What chemical substance makes up the cell wall of a fungus such as Mucor or yeast?",
        options: [
          "Chitin",
          "Cellulose",
          "Peptidoglycan",
          "Glycogen",
        ],
        answerIndex: 0,
        explanation:
          "Fungal cell walls are made of chitin, distinguishing them from plant cell walls (cellulose) and bacterial cell walls (peptidoglycan/murein). Glycogen is a storage carbohydrate found inside fungal and animal cells, not a cell wall material.",
        difficulty: "core",
        hints: [
          "Match each wall material to its group: cellulose = plants, peptidoglycan = bacteria.",
          "Which remaining structural material forms fungal cell walls?",
        ],
        strategy: "Compare cell wall materials",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-08",
        question:
          "Which row correctly matches the three protoctists named in the Edexcel specification to their key features?",
        options: [
          "Amoeba: causes malaria | Chlorella: animal-like | Plasmodium: has chloroplasts",
          "Amoeba: has chloroplasts | Chlorella: causes malaria | Plasmodium: animal-like",
          "Amoeba: rod-shaped bacterium | Chlorella: chitin mycelium | Plasmodium: flu virus",
          "Amoeba: animal-like in pond water | Chlorella: has chloroplasts | Plasmodium: causes malaria",
        ],
        answerIndex: 3,
        explanation:
          "Protoctists are mostly single-celled eukaryotes: Amoeba is an animal-like pond organism, Chlorella contains chloroplasts (plant-like), and Plasmodium is the pathogenic protoctist that causes malaria. Students frequently swap Chlorella and Amoeba or mistake Plasmodium for a bacterium or virus.",
        difficulty: "core",
        hints: [
          "Notice the clue inside the name 'Chlorella' — it sounds like chlorophyll/chloroplast.",
          "Recall which protoctist is the malaria pathogen.",
        ],
        strategy: "Match named protoctists to traits",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-09",
        question:
          "What is the biological role of the rod-shaped bacterium Lactobacillus bulgaricus in yoghurt production?",
        options: [
          "It ferments lactose sugar into lactic acid during yoghurt making",
          "It secretes chitinases that harden milk fat into solid cellulose",
          "It photosynthesises glucose using green chloroplasts inside milk",
          "It infects mammalian lung cells and causes bacterial pneumonia",
        ],
        answerIndex: 0,
        explanation:
          "Lactobacillus bulgaricus is a rod-shaped bacterium that ferments lactose into lactic acid to produce yoghurt. A common trap is confusing it with Pneumococcus (the spherical bacterium that causes pneumonia) or forgetting that bacteria lack chloroplasts.",
        difficulty: "core",
        hints: [
          "Look at the prefix 'Lacto-' in Lactobacillus — it links to milk sugar (lactose).",
          "Which acid gives yoghurt its tangy taste and thickened texture?",
        ],
        strategy: "Recall named Edexcel bacterial examples",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-10",
        question:
          "Which named Edexcel organism is a spherical bacterium that causes pneumonia?",
        options: [
          "Lactobacillus bulgaricus",
          "Plasmodium",
          "Pneumococcus",
          "Tobacco Mosaic Virus",
        ],
        answerIndex: 2,
        explanation:
          "Pneumococcus is the named spherical bacterium (prokaryote) that causes pneumonia in the Edexcel specification. Students sometimes confuse it with Lactobacillus bulgaricus (rod-shaped, yoghurt production) or Plasmodium (the protoctist causing malaria).",
        difficulty: "warmup",
        hints: [
          "Look for the clue 'Pneumo-' linking the bacterium's name to pneumonia.",
          "Eliminate the yoghurt bacterium, the malaria protoctist, and the plant virus.",
        ],
        strategy: "Match pathogen name to disease and group",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-11",
        question:
          "Which combination of components makes up the basic structure of a virus particle such as HIV or influenza virus?",
        options: [
          "A peptidoglycan wall surrounding circular DNA and 70S ribosomes",
          "A cellulose cell wall enclosing cytoplasm, mitochondria and a nucleus",
          "A chitin coat enclosing multinucleate hyphae and stored glycogen",
          "A protein coat (capsid) surrounding genetic material of DNA or RNA",
        ],
        answerIndex: 3,
        explanation:
          "Viruses are non-living particles with no cellular structure (no cytoplasm, cell membrane or ribosomes); they consist simply of a protein coat (capsid) enclosing either DNA or RNA. A common misconception is treating viruses as tiny bacteria with cell walls and ribosomes.",
        difficulty: "core",
        hints: [
          "Remember that viruses are non-cellular — rule out any option mentioning cytoplasm, walls or ribosomes.",
          "What outer shell wraps around a virus's genetic material?",
        ],
        strategy: "Distinguish viruses from cellular organisms",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-12",
        question:
          "Which row matches a cereal plant, a herbaceous legume, and an insect from the named examples in the Edexcel specification?",
        options: [
          "Pea | maize | Plasmodium",
          "Maize | pea | housefly",
          "Chlorella | bean | Mucor",
          "Maize | Mucor | mosquito",
        ],
        answerIndex: 1,
        explanation:
          "In the Edexcel specification, maize is a named cereal plant, pea (or bean) is a named herbaceous legume, and housefly (or mosquito) is a named insect. A common trap is confusing Mucor (a fungus) or Chlorella (a protoctist) with plants.",
        difficulty: "core",
        hints: [
          "Which grain crop is the named Edexcel cereal?",
          "Peas and beans are herbaceous legumes, while houseflies and mosquitoes are insects.",
        ],
        strategy: "Verify each named example in order",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-13",
        question:
          "Some bacterial cells possess a capsule (slime layer) in addition to a cell wall and cell membrane. Where is this capsule located?",
        options: [
          "Inside the circular chromosome at the centre of the cytoplasm",
          "Between the cell membrane and the bacterial 70S ribosomes",
          "Surrounding each plasmid separately within the cell sap",
          "Outside the murein cell wall as an extra outer layer",
        ],
        answerIndex: 3,
        explanation:
          "In bacteria that have one, the capsule (slime layer) lies outside the murein cell wall, adding an extra outer layer beyond the cell membrane and wall. Students sometimes mistakenly place the capsule between the membrane and the wall.",
        difficulty: "core",
        hints: [
          "Move outward from the cytoplasm: cell membrane → cell wall → what comes next?",
          "Think of a slime layer coating the very outside of the bacterium.",
        ],
        strategy: "Order bacterial cell layers",
        guideRef: "Bacterial Cell Structure",
      },
      {
        id: "bio-cells-bm6-14",
        question:
          "Antibiotics that block peptidoglycan cell wall synthesis or 70S ribosomes can treat pneumonia caused by Pneumococcus, yet they do not cure influenza or HIV. Why?",
        options: [
          "Viruses lack a cell wall, ribosomes and cellular machinery for the antibiotic to target",
          "Viruses surround themselves with thick cellulose walls that repel all antibiotics",
          "Viruses contain their own 80S ribosomes, the same type as those in human cells",
          "Viruses break down antibiotics rapidly inside their own mitochondria",
        ],
        answerIndex: 0,
        explanation:
          "Influenza and HIV are viruses — non-living particles with only a protein coat and DNA or RNA, so they have no peptidoglycan wall, no ribosomes and no cellular metabolism for antibiotics to disrupt. A widespread misconception is thinking viruses resist antibiotics by having thicker cell walls or human-type ribosomes.",
        difficulty: "challenge",
        hints: [
          "Compare what antibiotics target (peptidoglycan wall, 70S ribosomes) with what a virus actually contains.",
          "Does a virus have any cellular structures at all?",
        ],
        strategy: "Apply structural differences to medicine",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-15",
        question:
          "A student claims that Chlorella and Mucor are both plants because Chlorella has chloroplasts and Mucor has cell walls and stays rooted in bread. Which correction is accurate?",
        options: [
          "Chlorella is a bacterium with murein walls, and Mucor is an animal with glycogen",
          "Chlorella is a non-living virus, and Mucor is a multicellular plant without leaves",
          "Chlorella is a unicellular protoctist, and Mucor is a fungus with chitin walls and no chloroplasts",
          "Chlorella is a multicellular fungus, and Mucor is a prokaryotic protoctist with plasmids",
        ],
        answerIndex: 2,
        explanation:
          "Plants are multicellular eukaryotes with cellulose walls and chloroplasts. Chlorella is a single-celled eukaryotic protoctist (even though it has chloroplasts), while Mucor is a fungus with chitin walls, no chloroplasts, and saprotrophic nutrition. Judging kingdom membership from a single superficial feature is a classic exam pitfall.",
        difficulty: "challenge",
        hints: [
          "Plants must be multicellular, have cellulose walls, AND photosynthesise.",
          "Check why a single-celled organism with chloroplasts belongs in protoctists, and why a chitin-walled saprotroph is a fungus.",
        ],
        strategy: "Correct classification misconceptions",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-16",
        question:
          "During a run, a human keeps core body temperature and blood water content steady while releasing carbon dioxide through the lungs and urea via the kidneys. Which two MRS C GREN processes are described?",
        options: [
          "Nutrition and sexual reproduction",
          "Control (homeostasis) and excretion",
          "Growth (dry mass) and sensitivity",
          "Movement and digestive egestion",
        ],
        answerIndex: 1,
        explanation:
          "Maintaining steady internal temperature and water content is Control (homeostasis), while removing metabolic waste products such as carbon dioxide and urea is Excretion. Students sometimes confuse the removal of urea or CO₂ with egestion, which only removes undigested faeces.",
        difficulty: "challenge",
        hints: [
          "Keeping internal conditions steady corresponds to the letter C in MRS C GREN.",
          "Carbon dioxide and urea are both toxic waste products of cell metabolism.",
        ],
        strategy: "Identify dual MRS C GREN processes in context",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      },
      {
        id: "bio-cells-bm6-17",
        question:
          "A spherical Pneumococcus bacterium measures 0.8 µm across, a red blood cell measures 8 µm across, and a palisade cell measures 80 µm in length. How many times longer is the palisade cell than the Pneumococcus bacterium?",
        options: [
          "10 times longer",
          "64 times longer",
          "1000 times longer",
          "100 times longer",
        ],
        answerIndex: 3,
        explanation:
          "Both values are already in µm, so divide the palisade cell length by the bacterium's diameter: 80 µm / 0.8 µm = 100. A frequent mistake is comparing 80 µm with the 8 µm red blood cell instead (getting 10) or multiplying 80 × 0.8 (getting 64).",
        difficulty: "challenge",
        hints: [
          "Pick the two structures asked for in the question: palisade cell (80 µm) and Pneumococcus (0.8 µm).",
          "Both lengths share the same unit (µm) — divide 80 by 0.8.",
        ],
        strategy: "Extract relevant data and compute ratio",
        guideRef: "Magnification and Actual Size Calculations",
      },
      {
        id: "bio-cells-bm6-18",
        question:
          "A student prepares a methylene-blue cheek cell slide and sees several dark, thick-ringed circles blocking parts of the field of view. What are these circles most likely to be, and how should they be avoided?",
        options: [
          "Trapped air bubbles, avoided by lowering the coverslip slowly at an angle with a mounted needle",
          "Swollen nuclei, avoided by replacing methylene blue with pure concentrated iodine",
          "Bacterial plasmids, avoided by focusing with the coarse knob on the ×40 objective lens",
          "Mitochondrial cristae, avoided by peeling the cheek cells into a thicker multi-cell layer",
        ],
        answerIndex: 0,
        explanation:
          "Dark, thick-ringed circles on a wet mount are trapped air bubbles, which are prevented by lowering the coverslip gently at an angle using a mounted needle. Students sometimes mistake air bubbles for cells or giant nuclei when viewing a slide for the first time.",
        difficulty: "challenge",
        hints: [
          "Think about a common slide-preparation artefact that obscures cells under a light microscope.",
          "Which coverslip technique prevents air from getting trapped beneath the glass?",
        ],
        strategy: "Troubleshoot practical microscopy observations",
        guideRef: "Using a Light Microscope",
      },
      {
        id: "bio-cells-bm6-19",
        question:
          "Scientists researching stem cell therapies for spinal cord paralysis aim to replace damaged nerve cells. Why are embryonic stem cells investigated for this rather than bone marrow stem cells?",
        options: [
          "Bone marrow stem cells have no nucleus and cannot divide by mitosis at all",
          "Embryonic stem cells can form any cell type including neurones, unlike limited bone marrow cells",
          "Bone marrow stem cells are prokaryotic and lack eukaryotic mitochondria for nerve impulses",
          "Embryonic stem cells come from plant meristems and therefore avoid all ethical issues",
        ],
        answerIndex: 1,
        explanation:
          "Embryonic stem cells can differentiate into any specialised cell type (including neurones to repair spinal injuries), whereas adult bone marrow stem cells are restricted mainly to producing blood cell types. Students often overlook that adult stem cells can still divide by mitosis — their limitation is differentiation versatility, not lack of a nucleus.",
        difficulty: "challenge",
        hints: [
          "Compare what cell types bone marrow stem cells normally produce versus embryonic stem cells.",
          "To treat spinal paralysis, which specialised cell type must be generated?",
        ],
        strategy: "Evaluate stem cell suitability for therapy",
        guideRef: "Stem Cells and Differentiation",
      },
      {
        id: "bio-cells-bm6-20",
        question:
          "A newly isolated infectious agent measures 80 nm across, cannot reproduce on sterile nutrient agar, lacks cytoplasm and ribosomes, and multiplies only after entering living human cells. How should it be classified?",
        options: [
          "A prokaryotic bacterium similar to Pneumococcus",
          "A unicellular protoctist similar to Plasmodium",
          "A non-living parasitic virus that hijacks host cells",
          "A single-celled fungus similar to yeast",
        ],
        answerIndex: 2,
        explanation:
          "Its tiny size (far smaller than bacteria), complete absence of cellular structures (no cytoplasm or ribosomes), and inability to reproduce outside a living host cell define it as a non-living parasitic virus. Bacteria, protoctists and fungi are all cellular organisms with cytoplasm and ribosomes.",
        difficulty: "challenge",
        hints: [
          "All living cells — even bacteria — possess cytoplasm and ribosomes.",
          "Which non-living particle can reproduce only by hijacking living host cells?",
        ],
        strategy: "Classify unknown agent from experimental evidence",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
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
