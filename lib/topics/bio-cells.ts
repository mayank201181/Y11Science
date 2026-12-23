import type { Topic } from "../types";

export const bioCells: Topic = {
  id: "bio-cells",
  title: "Cell Structure & Organisation",
  subject: "biology",
  courseYear: 10,
  courseOrder: 1,
  icon: "🔬",
  blurb: "Animal, plant and bacterial cell structure, specialised cells, levels of organisation, and magnification calculations.",
  intro: "Every living thing is made of cells — the smallest units of life. Understanding how cells are built, how they differ between animals, plants and bacteria, and how they specialise for particular jobs is the foundation of all IGCSE Biology. In this topic you will master cell ultrastructure, compare cell types, explore remarkable specialised cells, and learn to calculate magnification and actual size with confidence.",

  guide: [
    {
      heading: "Animal Cell Structure",
      body: `All animal cells share a set of core organelles. The **nucleus** contains chromosomes made of DNA and controls the cell's activities, including protein synthesis. It is surrounded by a double membrane called the nuclear envelope. The **cytoplasm** is the jelly-like fluid that fills the cell and is the site of many chemical reactions. The **cell membrane** (plasma membrane) controls the movement of substances into and out of the cell — it is selectively permeable. **Mitochondria** are the sites of aerobic respiration, releasing energy in the form of ATP; they have a folded inner membrane (cristae) that increases surface area. **Ribosomes** are tiny structures found on the endoplasmic reticulum or free in the cytoplasm; they are the sites of protein synthesis.

Animal cells do NOT have a cell wall, chloroplasts, or a permanent large vacuole. This distinguishes them sharply from plant cells.`,
      diagrams: [
        {
          caption: "Typical animal cell — labelled organelles",
          svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labelled diagram of a typical animal cell showing nucleus, cytoplasm, cell membrane, mitochondria and ribosomes">
  <!-- cell outline -->
  <ellipse cx="155" cy="100" rx="130" ry="85" fill="#1e2a3a" stroke="#38bdf8" stroke-width="2.5"/>
  <!-- nucleus -->
  <ellipse cx="140" cy="95" rx="38" ry="28" fill="#2d1f4a" stroke="#a78bfa" stroke-width="2"/>
  <text x="122" y="99" font-size="9" fill="#a78bfa" font-family="sans-serif">Nucleus</text>
  <!-- mitochondrion 1 -->
  <ellipse cx="220" cy="75" rx="22" ry="11" fill="#1a2e20" stroke="#34d399" stroke-width="1.8"/>
  <path d="M204 75 Q212 68 220 75 Q228 82 236 75" fill="none" stroke="#34d399" stroke-width="1.2"/>
  <text x="196" y="60" font-size="8" fill="#34d399" font-family="sans-serif">Mitochondrion</text>
  <!-- mitochondrion 2 -->
  <ellipse cx="85" cy="140" rx="18" ry="9" fill="#1a2e20" stroke="#34d399" stroke-width="1.5"/>
  <!-- ribosomes dots -->
  <circle cx="190" cy="115" r="3" fill="#fbbf24"/>
  <circle cx="198" cy="125" r="3" fill="#fbbf24"/>
  <circle cx="175" cy="130" r="3" fill="#fbbf24"/>
  <text x="202" y="130" font-size="8" fill="#fbbf24" font-family="sans-serif">Ribosomes</text>
  <!-- cell membrane label -->
  <text x="262" y="190" font-size="8" fill="#38bdf8" font-family="sans-serif">Cell membrane</text>
  <line x1="273" y1="182" x2="251" y2="158" stroke="#38bdf8" stroke-width="0.8"/>
  <!-- cytoplasm label -->
  <text x="136" y="42" font-size="8" fill="#b7bce0" font-family="sans-serif">Cytoplasm</text>
</svg>`
        }
      ],
      keyPoints: [
        "The nucleus houses DNA and directs all cellular activities.",
        "The cell membrane is selectively permeable, controlling entry and exit of substances.",
        "Mitochondria are the sites of aerobic respiration and ATP production.",
        "Ribosomes synthesise proteins by translating mRNA.",
        "Animal cells lack a cell wall, chloroplasts and permanent vacuole."
      ],
      discovery: {
        problem: "Before reading on: a cell needs to release energy to move a muscle. Which organelle does the work, and why does it have a folded inner membrane? Sketch your idea.",
        idea: "Mitochondria carry out aerobic respiration. The folded inner membrane (cristae) dramatically increases surface area for the enzymes that produce ATP, boosting energy output — more folds, more ATP."
      },
      whyItWorks: "Folding the inner mitochondrial membrane into cristae multiplies the surface available for ATP synthase enzymes without increasing the organelle's overall size. This is the same principle as villi in the gut — more surface area means a faster rate of the key process.",
      strategies: ["Draw and label from memory", "Compare to plant cell"]
    },

    {
      heading: "Plant Cell Structure",
      body: `Plant cells contain all the organelles found in animal cells **plus** three additional structures that are unique to (or characteristic of) plants:

- **Cell wall** — a rigid outer layer made of cellulose that surrounds the cell membrane. It provides structural support and prevents the cell from bursting when full of water (turgid).
- **Chloroplasts** — disc-shaped organelles containing the green pigment chlorophyll. They are the sites of photosynthesis and contain a system of internal membranes (thylakoids) to maximise light absorption.
- **Permanent sap vacuole** — a large sac bounded by a membrane (the tonoplast) and filled with cell sap (a solution of sugars, salts and pigments). It keeps the cell turgid and can store useful substances.

Not all plant cells have chloroplasts — root cells, for example, are underground and have no need to photosynthesise.`,
      diagrams: [
        {
          caption: "Plant cell — additional structures vs animal cell",
          svg: `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labelled diagram of a plant cell showing cell wall, chloroplasts, large vacuole, nucleus and cell membrane">
  <!-- cell wall -->
  <rect x="20" y="15" width="260" height="175" rx="12" fill="none" stroke="#fbbf24" stroke-width="4"/>
  <!-- cell membrane -->
  <rect x="26" y="21" width="248" height="163" rx="10" fill="#1e2a3a" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- vacuole -->
  <rect x="42" y="74" width="208" height="70" rx="8" fill="#0f2233" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 2"/>
  <text x="122" y="112" font-size="9" fill="#38bdf8" font-family="sans-serif">Sap vacuole</text>
  <!-- nucleus -->
  <ellipse cx="62" cy="47" rx="26" ry="20" fill="#2d1f4a" stroke="#a78bfa" stroke-width="2"/>
  <text x="47" y="50" font-size="8" fill="#a78bfa" font-family="sans-serif">Nucleus</text>
  <!-- chloroplast 1 -->
  <ellipse cx="240" cy="50" rx="20" ry="10" fill="#14532d" stroke="#34d399" stroke-width="1.8"/>
  <line x1="222" y1="50" x2="258" y2="50" stroke="#34d399" stroke-width="0.8"/>
  <!-- chloroplast 2 -->
  <ellipse cx="235" cy="160" rx="20" ry="10" fill="#14532d" stroke="#34d399" stroke-width="1.8"/>
  <text x="220" y="36" font-size="8" fill="#34d399" font-family="sans-serif">Chloroplast</text>
  <!-- labels -->
  <text x="24" y="10" font-size="8" fill="#fbbf24" font-family="sans-serif">Cell wall (cellulose)</text>
  <text x="62" y="204" font-size="8" fill="#38bdf8" font-family="sans-serif">Cell membrane</text>
  <line x1="60" y1="200" x2="45" y2="184" stroke="#38bdf8" stroke-width="0.8"/>
</svg>`
        }
      ],
      keyPoints: [
        "Cell wall (cellulose) provides rigidity and prevents the cell bursting.",
        "Chloroplasts contain chlorophyll and are the sites of photosynthesis.",
        "The permanent sap vacuole maintains turgor pressure.",
        "Not every plant cell has chloroplasts (e.g. root hair cells).",
        "Plant cells share nucleus, cytoplasm, cell membrane, mitochondria and ribosomes with animal cells."
      ],
      thinkDeeper: "Why do plant cells need a rigid cell wall while animal cells do not? Think about where animals store structural support (hint: skeleton) and how a plant achieves the same effect at the cellular level using turgor pressure.",
      whyItWorks: "The cellulose cell wall acts like a pressure vessel. As the vacuole absorbs water by osmosis, it pushes outward. The rigid wall resists this, building up turgor pressure that keeps the plant upright — no bones needed.",
      strategies: ["Plant vs animal comparison table", "Mnemonics: 'CCV' — Cell wall, Chloroplasts, Vacuole"]
    },

    {
      heading: "Bacterial Cell Structure",
      body: `Bacteria are **prokaryotic** cells — they are fundamentally different from animal and plant cells (which are eukaryotic). Key differences:

- **No membrane-bound nucleus** — DNA is a single circular chromosome that floats freely in the cytoplasm.
- **Plasmids** — small, circular pieces of DNA separate from the main chromosome; they often carry antibiotic-resistance genes.
- **Cell wall** — present, but made of murein (peptidoglycan), not cellulose.
- **No mitochondria, no chloroplasts** — respiration and (in photosynthetic bacteria) photosynthesis occur at the cell membrane or in membrane folds.
- **Ribosomes** — present but smaller (70S) than eukaryotic ribosomes (80S); this is why some antibiotics can target bacteria without harming our cells.
- Many bacteria also have a **flagellum** for movement and a **capsule** (slime layer) outside the cell wall.`,
      diagrams: [
        {
          caption: "Bacterial cell — prokaryotic features",
          svg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Labelled diagram of a bacterial cell showing circular DNA, plasmids, cell wall, cell membrane, ribosomes and flagellum">
  <!-- capsule hint -->
  <ellipse cx="155" cy="100" rx="135" ry="88" fill="none" stroke="#fb7185" stroke-width="1" stroke-dasharray="5 3"/>
  <text x="6" y="20" font-size="8" fill="#fb7185" font-family="sans-serif">Capsule</text>
  <line x1="37" y1="19" x2="65" y2="33" stroke="#fb7185" stroke-width="0.8"/>
  <!-- cell wall -->
  <ellipse cx="155" cy="100" rx="120" ry="76" fill="none" stroke="#fbbf24" stroke-width="3"/>
  <text x="248" y="196" font-size="8" fill="#fbbf24" font-family="sans-serif">Cell wall (murein)</text>
  <line x1="262" y1="188" x2="237" y2="157" stroke="#fbbf24" stroke-width="0.8"/>
  <!-- cell body -->
  <ellipse cx="155" cy="100" rx="113" ry="70" fill="#1e2a3a" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- circular DNA -->
  <circle cx="140" cy="95" r="25" fill="none" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 2"/>
  <text x="118" y="93" font-size="8" fill="#a78bfa" font-family="sans-serif">Circular</text>
  <text x="120" y="103" font-size="8" fill="#a78bfa" font-family="sans-serif">DNA</text>
  <!-- plasmids -->
  <ellipse cx="205" cy="80" rx="10" ry="7" fill="none" stroke="#34d399" stroke-width="1.5"/>
  <ellipse cx="210" cy="115" rx="8" ry="6" fill="none" stroke="#34d399" stroke-width="1.5"/>
  <text x="218" y="90" font-size="8" fill="#34d399" font-family="sans-serif">Plasmids</text>
  <!-- ribosomes -->
  <circle cx="170" cy="130" r="3" fill="#fbbf24"/>
  <circle cx="180" cy="122" r="3" fill="#fbbf24"/>
  <circle cx="160" cy="118" r="3" fill="#fbbf24"/>
  <text x="182" y="135" font-size="8" fill="#fbbf24" font-family="sans-serif">Ribosomes</text>
  <!-- flagellum -->
  <path d="M275 100 Q295 80 305 60 Q310 45 300 35" fill="none" stroke="#b7bce0" stroke-width="1.8"/>
  <text x="268" y="28" font-size="8" fill="#b7bce0" font-family="sans-serif">Flagellum</text>
  <!-- cell membrane label -->
  <text x="6" y="196" font-size="8" fill="#38bdf8" font-family="sans-serif">Cell membrane</text>
  <line x1="48" y1="188" x2="82" y2="154" stroke="#38bdf8" stroke-width="0.8"/>
</svg>`
        }
      ],
      keyPoints: [
        "Bacteria are prokaryotes — no membrane-bound nucleus.",
        "Genetic material is a single circular chromosome plus optional plasmids.",
        "Bacterial cell wall is made of murein, not cellulose.",
        "No mitochondria or chloroplasts — both are eukaryotic organelles.",
        "Ribosomes are present but smaller (70S) than in eukaryotic cells."
      ],
      discovery: {
        problem: "A student says 'All cells have a nucleus.' Is this correct? Try to name a type of cell that disproves this claim.",
        idea: "Bacteria disprove it — they have no membrane-bound nucleus. Additionally, mature red blood cells in mammals have lost their nucleus. The correct statement is: eukaryotic cells normally have a nucleus (mature red blood cells are an exception), but prokaryotic cells never do."
      },
      whyItWorks: "The distinction between prokaryote and eukaryote reflects fundamental evolutionary history. Mitochondria and chloroplasts are thought to have evolved from ancient bacteria engulfed by a host cell (endosymbiotic theory) — explaining why they have their own circular DNA and double membranes.",
      strategies: ["Pro vs Eu comparison table", "Remember: prokaryote = 'before nucleus'"]
    },

    {
      heading: "Specialised Cells and Their Adaptations",
      body: `Cells in multicellular organisms are **specialised** — their structure is modified to perform a specific function efficiently. This is a key principle: **structure relates to function**.

**Ciliated epithelial cell** — has many hair-like cilia on its surface that beat rhythmically to move mucus (and trapped particles/pathogens) up and away from the lungs. Rich in mitochondria to power cilia movement.

**Root hair cell** — has a long hair-like extension that increases the surface area for absorption of water (by osmosis) and mineral ions (by active transport) from the soil. No chloroplasts (underground). Large surface area, thin wall.

**Xylem vessel** — a dead, hollow tube with a thick lignified wall. Lignin (a waterproof polymer) strengthens the wall and prevents collapse under tension. No cross-walls (end walls broken down), forming a continuous pipe for water and mineral transport up the plant.

**Palisade mesophyll cell** — tall, column-shaped cells packed with chloroplasts and found in the upper leaf. Large surface area for CO2 absorption, maximum light capture for photosynthesis.

**Nerve cell (neurone)** — long axon to carry electrical impulses over long distances; myelin sheath for insulation and faster transmission; many dendrites to receive signals from other neurones.

**Red blood cell** — biconcave disc shape maximises surface area for oxygen diffusion; no nucleus (more space for haemoglobin); flexible membrane to squeeze through capillaries.

**Sperm cell** — streamlined head with an acrosome at its tip (contains enzymes to penetrate the egg); many mitochondria in the midpiece for energy; long flagellum for swimming.

**Egg cell (ovum)** — large (stores nutrients as yolk for the developing embryo); cytoplasm contains many mitochondria to supply energy for the early cell divisions; jelly coat (zona pellucida) prevents more than one sperm entering.`,
      keyPoints: [
        "Ciliated cells use mitochondria-powered cilia to sweep mucus in airways.",
        "Root hair cells have a large surface area to absorb water and minerals.",
        "Xylem vessels are dead, lignified, hollow tubes — no nucleus, no cytoplasm.",
        "Red blood cells are biconcave and anucleate to maximise haemoglobin and O2 capacity.",
        "Sperm cells have an acrosome, many mitochondria and a flagellum for fertilisation."
      ],
      thinkDeeper: "A xylem vessel cell dies during development and loses all its contents. Why is this an advantage rather than a waste? Consider what the cell's job is and what would block efficient transport.",
      strategies: ["For each cell: ask what its job is, then link each structural feature to that job."]
    },

    {
      heading: "Levels of Organisation",
      body: `In complex multicellular organisms, similar cells are grouped together and arranged into a hierarchy of increasing complexity:

**Organelle** → **Cell** → **Tissue** → **Organ** → **Organ System** → **Organism**

- **Organelle**: a structure within a cell that carries out a specific function (e.g. mitochondrion, chloroplast).
- **Cell**: the basic unit of life (e.g. a muscle cell, a nerve cell).
- **Tissue**: a group of similar cells working together to perform a function (e.g. muscle tissue, xylem tissue).
- **Organ**: a structure made of two or more different tissues that work together to perform a function (e.g. the heart contains muscle tissue, epithelial tissue and connective tissue).
- **Organ system**: a group of organs working together to perform a function (e.g. the circulatory system: heart, blood vessels, blood).
- **Organism**: the complete living individual (e.g. a human, a rose plant).

In plants: leaf cells → mesophyll tissue → leaf (organ) → shoot system (organ system) → plant (organism).`,
      keyPoints: [
        "The hierarchy: organelle → cell → tissue → organ → organ system → organism.",
        "A tissue is a group of similar cells with a shared function.",
        "An organ contains two or more different tissue types.",
        "Organ systems are groups of organs with a coordinated function.",
        "Both animals and plants follow this same organisational hierarchy."
      ],
      whyItWorks: "Hierarchical organisation allows division of labour — each level specialises in a task, while coordination between levels achieves complex functions no single cell could manage alone. Natural selection has repeatedly converged on this solution across the animal and plant kingdoms.",
      strategies: ["Use the acronym O-C-T-O-OS-O: Organelle, Cell, Tissue, Organ, Organ System, Organism"]
    },

    {
      heading: "Magnification and Actual Size Calculations",
      body: `Microscopes allow us to see cells far too small to see with the naked eye. The relationship between what you see and the real size is:

**Magnification = Image size / Actual size**

Or rearranged: **Actual size = Image size / Magnification**

The formula triangle is: Image size (top) | Actual size × Magnification (bottom).

**Unit conversions — essential:**
- 1 mm = 1000 µm (micrometres)
- 1 µm = 1000 nm (nanometres)
- Always check that Image size and Actual size are in the SAME unit before calculating.

**Worked example:** A cell appears 24 mm long in a drawing. The magnification is ×400. What is the actual cell length?

Actual size = Image size / Magnification = 24 mm / 400 = 0.06 mm = 60 µm.

**Scale bars:** Exam questions often give a scale bar instead of a stated magnification. Measure the scale bar length on the image (in mm), note the real length it represents (e.g. 10 µm), then calculate magnification from these two values.

**Total magnification of a microscope:** When using a compound light microscope, the total magnification is the product of the two lenses:

**Total magnification = magnification of eyepiece lens × magnification of objective lens**

For example, a ×10 eyepiece used with a ×40 objective gives a total magnification of ×400. The common objective lenses (×4, ×10, ×40) combined with a ×10 eyepiece therefore give ×40, ×100 and ×400.

**Magnification is NOT resolution.** Magnification is how many times larger the image appears. *Resolution* is the smallest distance between two points that can still be seen as separate. A light microscope has limited resolution (about 200 nm) because it uses visible light; magnifying beyond this point just gives a bigger, blurry image ("empty magnification"). Electron microscopes use electron beams of much shorter wavelength, giving far higher resolution and revealing tiny structures such as ribosomes and the internal detail of mitochondria — that is why a 25 nm ribosome can never be seen with a light microscope.`,
      keyPoints: [
        "Magnification = Image size ÷ Actual size (both in same units).",
        "1 mm = 1000 µm and 1 µm = 1000 nm; convert before calculating.",
        "Scale bars let you calculate magnification without it being stated.",
        "Image size and actual size must always be in the same unit.",
        "Rearrange the formula: Actual size = Image size ÷ Magnification.",
        "Total magnification = eyepiece lens × objective lens (e.g. ×10 × ×40 = ×400).",
        "Resolution (level of detail) is limited by wavelength — not the same as magnification."
      ],
      discovery: {
        problem: "A photograph shows a bacterium that is 15 mm long. The actual bacterium is 3 µm long. Before reading on, try to calculate the magnification. Watch your units!",
        idea: "Convert: 15 mm = 15 000 µm. Magnification = 15 000 µm / 3 µm = ×5000. The key step is converting to the same unit before dividing — many students forget this and get an answer 1000× too small."
      },
      whyItWorks: "Magnification is a pure (unitless) ratio, so it only works correctly when numerator and denominator carry the same unit. Writing out unit labels and cancelling them is the safest strategy to avoid errors in multi-step problems.",
      strategies: ["Unit analysis — always write and cancel units", "Formula triangle for magnification"],
      thinkDeeper: "A light microscope can magnify up to about ×1500. An electron microscope can reach ×500 000. Why can't a light microscope reveal ribosomes (~25 nm diameter)? Think about the wavelength of visible light (~400–700 nm) and the concept of resolution."
    },

    {
      heading: "Using a Light Microscope",
      body: `A **light (optical) microscope** uses glass lenses and a beam of light to magnify a thin specimen. You must be able to describe how to set one up and use it safely.

**Main parts:**
- **Eyepiece lens** — the lens you look through (commonly ×10).
- **Objective lenses** — mounted on a rotating turret (commonly ×4, ×10, ×40); the one selected sits closest to the slide.
- **Stage** — the platform where the slide is clipped in place; it has a hole to let light through.
- **Light source / mirror** — illuminates the specimen from below.
- **Coarse and fine focusing knobs** — move the stage (or lens tube) up and down to bring the image into focus.

**How to prepare a temporary slide:**
1. Place a thin specimen (e.g. a single layer of onion epidermis or cheek cells) on a clean glass slide.
2. Add a drop of **stain** (e.g. iodine for plant cells, methylene blue for animal cells) — stains add contrast so structures such as the nucleus become visible.
3. Lower a **coverslip** gently at an angle using a mounted needle, to avoid trapping air bubbles which would obscure the view.

**How to focus:**
1. Start with the **lowest-power objective** (×4) — this gives the widest field of view and is easiest to find the specimen with.
2. Using the **coarse focus**, move the stage and objective close together while watching from the side (so you do not crack the slide), then look down the eyepiece and turn the coarse focus to move them apart until the image is roughly sharp.
3. Switch to a higher-power objective and use only the **fine focus** to sharpen the image.

**Making a biological drawing:** use a sharp pencil, draw clear unbroken lines (no shading or sketchy lines), draw what you actually see (not a textbook version), use as much of the space as possible, and add a title, the magnification, and label lines drawn with a ruler that do not cross.`,
      diagrams: [
        {
          caption: "Light microscope — key parts",
          svg: `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of a light microscope showing eyepiece, objective lenses, stage, focusing knob and light source">
  <!-- base -->
  <rect x="70" y="190" width="160" height="16" rx="6" fill="#1e2a3a" stroke="#38bdf8" stroke-width="2"/>
  <!-- arm -->
  <path d="M84 191 Q58 130 104 62" fill="none" stroke="#38bdf8" stroke-width="3"/>
  <!-- eyepiece -->
  <rect x="100" y="20" width="22" height="30" rx="4" fill="#2d1f4a" stroke="#a78bfa" stroke-width="2"/>
  <text x="126" y="32" font-size="8" fill="#a78bfa" font-family="sans-serif">Eyepiece (×10)</text>
  <!-- body tube -->
  <rect x="104" y="50" width="14" height="35" fill="#1e2a3a" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- objective turret -->
  <ellipse cx="111" cy="92" rx="20" ry="8" fill="#1a2e20" stroke="#34d399" stroke-width="1.8"/>
  <rect x="105" y="96" width="6" height="14" fill="#34d399"/>
  <rect x="114" y="95" width="6" height="11" fill="#34d399"/>
  <text x="135" y="96" font-size="8" fill="#34d399" font-family="sans-serif">Objective lenses</text>
  <!-- stage -->
  <rect x="80" y="120" width="80" height="10" fill="#1e2a3a" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="163" y="128" font-size="8" fill="#38bdf8" font-family="sans-serif">Stage + slide</text>
  <!-- focus knob -->
  <circle cx="75" cy="150" r="11" fill="#1e2a3a" stroke="#fbbf24" stroke-width="2"/>
  <text x="36" y="153" font-size="8" fill="#fbbf24" font-family="sans-serif">Focus</text>
  <!-- light source -->
  <circle cx="111" cy="172" r="8" fill="#fde68a" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="135" y="176" font-size="8" fill="#fbbf24" font-family="sans-serif">Light source</text>
</svg>`
        }
      ],
      keyPoints: [
        "Stains (iodine, methylene blue) add contrast so organelles like the nucleus show up.",
        "Lower the coverslip at an angle to avoid trapping air bubbles.",
        "Always begin focusing with the lowest-power objective, using coarse focus first.",
        "On high power use only the fine focus; watch from the side whenever the coarse focus brings the lens and slide together, to protect the slide.",
        "A good biological drawing uses sharp pencil lines, a title, ruled labels and the magnification."
      ],
      discovery: {
        problem: "A student puts a slide on the stage, swings the ×40 objective into place and racks the stage right up using the coarse focus while looking down the eyepiece — and hears a crack. What two mistakes did they make?",
        idea: "They started on high power (×40) instead of low power, and they moved the stage and objective TOWARDS each other while looking down the eyepiece. The correct method is to start on low power and, when racking the objective close to the slide, watch from the side so you can see them almost touching — then focus by moving them apart."
      },
      strategies: ["Low power first, then build up", "Watch from the side when racking close to the slide"],
      whyItWorks: "Starting on low power gives the widest field of view, making the specimen far easier to locate; only once it is centred and focused do you move to higher power, where the field is narrower and the working distance to the slide is tiny."
    },

    {
      heading: "Stem Cells and Differentiation",
      body: `Most cells in a multicellular organism are **specialised** — but they all started as unspecialised cells. A **stem cell** is an unspecialised cell that can:
- **divide repeatedly** by mitosis, and
- **differentiate** — become specialised into different cell types.

**Differentiation** is the process by which an unspecialised cell develops the structure and features needed to carry out a specific function. During differentiation, particular genes are switched on (and others off), so the cell makes the specific proteins it needs. In animals, most cells differentiate at an early stage and lose the ability to change; cell division is then mainly for growth and repair/replacement.

**Types of stem cell (animals):**
- **Embryonic stem cells** — found in early embryos. They can differentiate into *any* type of cell, so they are very versatile.
- **Adult (tissue) stem cells** — found in some adult tissues such as **bone marrow**. They are more limited: for example, bone marrow stem cells can form different types of blood cell.

**Stem cells in plants:** plants keep unspecialised, dividing stem cells throughout life in regions called **meristems** (e.g. at the tips of roots and shoots). This is why plant cuttings can grow into whole new plants.

**Uses of stem cells (medicine):** stem cells can in principle be used to replace damaged or diseased cells — for example, producing new blood cells in a **bone marrow transplant** to treat leukaemia, or being researched to treat conditions such as diabetes and paralysis (spinal injury). Therapeutic use raises ethical issues, particularly around the source of embryonic stem cells.`,
      keyPoints: [
        "A stem cell is an unspecialised cell that can divide and differentiate.",
        "Differentiation = a cell developing the features to carry out a specific function (genes switched on/off).",
        "Embryonic stem cells can become any cell type; adult stem cells (e.g. bone marrow) are more limited.",
        "Plant stem cells stay active for life in meristems at root and shoot tips.",
        "Medical uses include bone marrow transplants and potential treatments for diabetes and paralysis."
      ],
      discovery: {
        problem: "Nearly every cell in your body contains the same complete set of genes, yet a nerve cell looks nothing like a muscle cell. How can identical instructions produce such different cells?",
        idea: "Through differentiation: different genes are switched on in different cells. A cell only makes the proteins coded by its active genes, so each cell type builds the structures it needs and ignores the rest — same instruction book, different pages read."
      },
      thinkDeeper: "Embryonic stem cells can become any cell type, which makes them medically powerful but ethically controversial. Why might adult stem cells be preferred in some treatments even though they are less versatile? Consider where they come from and the issue of rejection.",
      strategies: ["Link 'stem cell' to two abilities: divide + differentiate", "Compare embryonic (any cell) vs adult (limited)"]
    },
    {
      heading: "Characteristics (MRS C GREN) & Variety of Living Organisms",
      discovery: {
        problem: "A mushroom growing on a rotting log does not photosynthesise, yet its cells have cell walls. Why do biologists place it in its own kingdom (Fungi) rather than Plants or Animals — and why are viruses excluded from ALL kingdoms of living organisms?",
        idea: "Fungal cell walls are made of **chitin** (not cellulose), they lack chloroplasts, and they feed by **saprotrophic nutrition** — secreting digestive enzymes outside their hyphae onto dead organic matter and absorbing the soluble products. Viruses lack any cellular structure (just a protein coat around DNA or RNA) and cannot respire, feed, or excrete — they only replicate parasitically inside host cells, so Edexcel classifies them as **non-living**."
      },
      body: `**1. The Eight Characteristics of Living Organisms — MRS C GREN (Edexcel 1.1)**
All living organisms share **eight** life processes (notice Edexcel adds **Control** of internal conditions to classic MRS GREN):
- **M**ovement — action by an organism or part of an organism causing a change of position or place.
- **R**espiration — chemical reactions in cells that break down nutrient molecules to release energy in the form of **ATP**.
- **S**ensitivity — ability to detect and respond to stimuli in the surroundings.
- **C**ontrol — **homeostasis**: maintaining steady internal conditions (e.g. body temperature and water content).
- **G**rowth & development — permanent increase in size and dry mass (cell number and/or cell size) and complexity.
- **R**eproduction — processes producing offspring to continue the species.
- **E**xcretion — removal of **toxic metabolic waste** products (e.g. CO₂, urea, oxygen from photosynthesis — *not* egestion of undigested faeces).
- **N**utrition — taking in or making nutrients required for energy, growth and tissue repair.

**2. Eukaryotes (Cells WITH a True Membrane-Bound Nucleus — Edexcel 1.2)**
- **Plants:** multicellular; chloroplasts for photosynthesis; **cellulose** cell walls; store carbohydrate as **starch** or **sucrose**. Examples: *maize* (cereal), *pea/bean* (herbaceous legume).
- **Animals:** multicellular; **no** cell walls or chloroplasts; nervous coordination and movement; store carbohydrate as **glycogen**. Examples: *humans* (mammal), *housefly / mosquito* (insects).
- **Fungi:** multicellular thread-like **mycelium** built of multinucleate **hyphae** (e.g. *Mucor* bread mould) OR single-celled (*yeast*); **chitin** cell walls; no chloroplasts; store carbohydrate as **glycogen**; feed by **saprotrophic nutrition** (extracellular secretion of enzymes onto dead matter + absorption of dissolved products).
- **Protoctists:** mostly microscopic single-celled eukaryotes. *Amoeba* (pond water) is animal-like; *Chlorella* has chloroplasts (plant-like); *Plasmodium* is the pathogenic protoctist causing **malaria**.

**3. Prokaryotes & Non-Living Viruses (Edexcel 1.3–1.4)**
- **Bacteria (Prokaryotes):** microscopic single-celled organisms with a peptidoglycan cell wall, cell membrane, cytoplasm, ribosomes, a single **circular chromosome of DNA** (no nucleus), and **plasmids**; no mitochondria. Named Edexcel examples: ***Lactobacillus bulgaricus*** (rod-shaped bacterium that ferments lactose to lactic acid in yoghurt production) and ***Pneumococcus*** (spherical bacterium causing pneumonia).
- **Viruses (Non-living particles):** much smaller than bacteria; **no cellular structure** (no cytoplasm, cell membrane, or ribosomes) — only a **protein coat (capsid)** surrounding either **DNA or RNA**. Parasitic: reproduce only by hijacking living host cells. Named Edexcel examples: **Tobacco Mosaic Virus (TMV)** (prevents chloroplast formation, mottling leaves), **Influenza virus** (flu), and **HIV** (causes AIDS).`,
      diagrams: [
        {
          caption: "Edexcel 4BI1 classification summary: 4 Eukaryotic groups, Prokaryotes (Bacteria), and non-living Viruses",
          svg: `<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparison of Eukaryotes Prokaryotes and Viruses"><rect x="4" y="4" width="672" height="222" rx="12" fill="#131735" stroke="#2c3366"/><rect x="18" y="18" width="310" height="194" rx="8" fill="#182246" stroke="#34d399"/><text x="173" y="38" text-anchor="middle" fill="#34d399" font-size="13" font-weight="bold">EUKARYOTES (True Nucleus)</text><text x="30" y="62" fill="#e2e8f0" font-size="11">• Plants: cellulose wall, chloroplasts, starch (maize, pea)</text><text x="30" y="86" fill="#e2e8f0" font-size="11">• Animals: no wall, nervous system, glycogen (human)</text><text x="30" y="110" fill="#fbbf24" font-size="11">• Fungi: chitin wall, hyphae/mycelium, saprotrophic</text><text x="42" y="126" fill="#b7bce0" font-size="10">(Mucor mould, single-celled yeast; glycogen store)</text><text x="30" y="150" fill="#38bdf8" font-size="11">• Protoctists: unicellular — Amoeba (animal-like),</text><text x="42" y="166" fill="#b7bce0" font-size="10">Chlorella (chloroplasts), Plasmodium (malaria pathogen)</text><rect x="342" y="18" width="320" height="92" rx="8" fill="#182246" stroke="#a78bfa"/><text x="502" y="38" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="bold">PROKARYOTES (No Nucleus)</text><text x="354" y="60" fill="#e2e8f0" font-size="11">• Bacteria: circular DNA + plasmids, cell wall, no mito</text><text x="354" y="80" fill="#b7bce0" font-size="10">• Lactobacillus bulgaricus (yoghurt), Pneumococcus</text><rect x="342" y="120" width="320" height="92" rx="8" fill="#2a162a" stroke="#fb7185"/><text x="502" y="140" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="bold">VIRUSES (Non-Living Particles)</text><text x="354" y="162" fill="#e2e8f0" font-size="11">• No cell structure: protein coat + DNA OR RNA only</text><text x="354" y="182" fill="#b7bce0" font-size="10">• Parasitic only: TMV (leaf mosaic), Influenza, HIV</text></svg>`
        }
      ],
      keyPoints: [
        "MRS C GREN = Movement, Respiration, Sensitivity, Control (homeostasis), Growth, Reproduction, Excretion, Nutrition.",
        "Fungi (Mucor, yeast) have chitin cell walls, store glycogen, and feed by saprotrophic nutrition (extracellular enzyme secretion).",
        "Protoctists include Amoeba (animal-like), Chlorella (chloroplasts), and Plasmodium (malaria pathogen).",
        "Bacteria (Lactobacillus bulgaricus, Pneumococcus) are prokaryotes: circular DNA + plasmids, no nucleus or mitochondria.",
        "Viruses (TMV, HIV, influenza) are non-living particles with a protein coat and DNA or RNA, reproducing only inside host cells."
      ],
      whyItWorks: "Saprotrophic fungi cannot engulf solid food because their rigid chitin cell walls block phagocytosis; secreting hydrolytic enzymes outside the hyphae breaks polymers (starch, protein) into small soluble molecules (glucose, amino acids) that diffuse/transport across the membrane.",
      thinkDeeper: "Why are antibiotics completely ineffective against Tobacco Mosaic Virus or influenza? Antibiotics target bacterial machinery such as peptidoglycan cell wall synthesis or 70S bacterial ribosomes — viruses possess neither.",
      strategies: ["Use MRS C GREN so you never forget 'Control of internal conditions'", "Memorise Edexcel's exact named organisms: Mucor, yeast, Amoeba, Chlorella, Plasmodium, Lactobacillus bulgaricus, Pneumococcus, TMV, influenza virus, HIV"]
    }
  ],

  learn: {
    keyFacts: [
      "MRS C GREN = Movement, Respiration, Sensitivity, Control (homeostasis), Growth, Reproduction, Excretion, Nutrition.",
      "Fungi (Mucor, yeast) have chitin cell walls, store glycogen, and feed by saprotrophic nutrition (extracellular enzymes).",
      "Named Edexcel bacteria: Lactobacillus bulgaricus (yoghurt) and Pneumococcus (pneumonia); protoctists: Amoeba, Chlorella, Plasmodium; viruses: TMV, influenza, HIV.",
      "All cells have a cell membrane, cytoplasm and ribosomes (animal, plant and bacterial).",
      "Plant cells additionally have a cellulose cell wall, chloroplasts and a permanent sap vacuole.",
      "Bacteria are prokaryotes — no membrane-bound nucleus, no mitochondria, no chloroplasts.",
      "Bacterial DNA is a single circular chromosome; plasmids are extra small circles of DNA.",
      "Magnification = Image size / Actual size (same units). 1 mm = 1000 µm.",
      "Specialised cells are adapted in structure to perform a particular function.",
      "Red blood cells are biconcave and anucleate — maximising haemoglobin content.",
      "Xylem vessels are dead, hollow, lignified tubes for water transport.",
      "The levels of organisation: organelle → cell → tissue → organ → organ system → organism.",
      "Mitochondria are the site of aerobic respiration (ATP production).",
      "Eukaryotic cells (animal, plant, fungal) have a nucleus; prokaryotic cells (bacteria) do not.",
      "A bacterial cell wall is made of murein (peptidoglycan), not cellulose.",
      "Total magnification of a microscope = eyepiece lens × objective lens.",
      "Resolution is the smallest distance two points can be apart and still look separate — it is limited by wavelength, not magnification.",
      "A stem cell is unspecialised and can divide and then differentiate into specialised cells (Edexcel).",
      "Differentiation = a cell developing the features needed for a specific function, by switching genes on or off.",
      "Stains such as iodine and methylene blue add contrast so cell structures become visible under the microscope.",
      "1 µm = 1000 nm; a typical animal/plant cell is tens of micrometres across, a bacterium only a few micrometres."
    ],
    flashcards: [
      { front: "What is saprotrophic nutrition (as in Mucor)?", back: "Extracellular secretion of digestive enzymes onto dead organic matter, followed by absorption of the soluble digested products." },
      { front: "Name Edexcel's two required bacterial examples and their roles.", back: "Lactobacillus bulgaricus (rod-shaped, makes yoghurt from milk) and Pneumococcus (spherical pathogen causing pneumonia)." },
      { front: "What is the function of the nucleus?", back: "Controls cell activities; contains chromosomes (DNA) which carry genetic information for protein synthesis." },
      { front: "What is the function of mitochondria?", back: "Site of aerobic respiration — releases energy as ATP from glucose and oxygen." },
      { front: "What three structures does a plant cell have that an animal cell does NOT?", back: "Cell wall (cellulose), chloroplasts, permanent sap vacuole." },
      { front: "What is a plasmid?", back: "A small, circular piece of DNA found in bacterial cells, separate from the main circular chromosome." },
      { front: "What is the formula for magnification?", back: "Magnification = Image size ÷ Actual size (both measurements in the same unit)." },
      { front: "Name two adaptations of a red blood cell.", back: "Biconcave disc shape (large surface area for O2 diffusion); no nucleus (more space for haemoglobin)." },
      { front: "What makes xylem vessels efficient at water transport?", back: "Dead hollow tubes with no cross-walls (continuous pipe); lignified walls prevent collapse." },
      { front: "What is the difference between a prokaryote and a eukaryote?", back: "Prokaryotes (e.g. bacteria) have no membrane-bound nucleus; eukaryotes (animals, plants, fungi) do." },
      { front: "What organelle is the site of protein synthesis?", back: "Ribosome — found free in cytoplasm or on rough endoplasmic reticulum." },
      { front: "Put in order: organ system, cell, tissue, organelle, organism, organ.", back: "Organelle → cell → tissue → organ → organ system → organism." },
      { front: "How does a root hair cell maximise water absorption?", back: "Long hair-like extension greatly increases surface area for osmosis; thin cell wall for easy water entry." },
      { front: "Why does a sperm cell have many mitochondria in its midpiece?", back: "Aerobic respiration provides ATP to power the flagellum for swimming to the egg." },
      { front: "What is the function of the cytoplasm?", back: "A jelly-like fluid that fills the cell; the site of many chemical reactions and where organelles are held." },
      { front: "What is a bacterial cell wall made of?", back: "Murein (peptidoglycan) — not cellulose. Cellulose is the material of plant cell walls." },
      { front: "How do you calculate the total magnification of a light microscope?", back: "Total magnification = magnification of the eyepiece lens × magnification of the objective lens (e.g. ×10 × ×40 = ×400)." },
      { front: "What is the difference between magnification and resolution?", back: "Magnification = how many times larger the image appears. Resolution = the smallest distance between two points that can still be seen as separate." },
      { front: "What is a stem cell?", back: "An unspecialised cell that can divide repeatedly and differentiate into different specialised cell types." },
      { front: "What is differentiation?", back: "The process by which an unspecialised cell develops the structure and features needed to carry out a specific function (genes switched on/off)." },
      { front: "Compare embryonic and adult stem cells.", back: "Embryonic stem cells can become any cell type; adult stem cells (e.g. in bone marrow) are more limited in what they can form." },
      { front: "Where are stem cells found in plants?", back: "In meristems — regions of active cell division at the tips of roots and shoots." },
      { front: "Why start focusing a microscope on the lowest-power objective?", back: "It gives the widest field of view, making the specimen much easier to find and centre before switching to higher power." },
      { front: "Why add a stain when preparing a slide?", back: "Stains (e.g. iodine, methylene blue) add contrast so structures such as the nucleus become visible." },
      { front: "Name the adaptations of a palisade mesophyll cell.", back: "Tall column shape and many chloroplasts near the top of the leaf to absorb the maximum amount of light for photosynthesis." }
    ],
    keyTerms: [
      { term: "Saprotrophic nutrition", definition: "Feeding by secreting digestive enzymes outside the body onto dead organic material and absorbing the soluble products (fungi and many bacteria)." },
      { term: "Mycelium & Hyphae", definition: "A fungal body (mycelium) composed of a network of thread-like filaments (hyphae) with chitin walls and many nuclei." },
      { term: "Nucleus", definition: "A membrane-bound organelle containing chromosomes (DNA); controls cell activities and protein synthesis." },
      { term: "Cell membrane", definition: "The selectively permeable phospholipid bilayer surrounding all cells; controls movement of substances in and out." },
      { term: "Mitochondrion", definition: "Organelle with folded inner membrane (cristae); site of aerobic respiration producing ATP." },
      { term: "Ribosome", definition: "Tiny organelle (no membrane) that is the site of protein synthesis by translating mRNA." },
      { term: "Chloroplast", definition: "Membrane-bound plant organelle containing chlorophyll; site of photosynthesis." },
      { term: "Cell wall (plant)", definition: "Rigid outer layer of cellulose surrounding plant cells; provides structural support and prevents bursting." },
      { term: "Permanent sap vacuole", definition: "Large membrane-bound cavity in plant cells filled with cell sap; maintains turgor pressure." },
      { term: "Prokaryote", definition: "An organism (e.g. bacterium) whose cells lack a membrane-bound nucleus; DNA is circular and free in the cytoplasm." },
      { term: "Plasmid", definition: "Small circular DNA molecule in bacteria, separate from the main chromosome; often carries antibiotic-resistance genes." },
      { term: "Magnification", definition: "The ratio of image size to actual size; magnification = image size ÷ actual size (same units)." },
      { term: "Tissue", definition: "A group of similar cells working together to perform a specific function." },
      { term: "Organ", definition: "A structure composed of two or more different tissue types working together to perform a function." },
      { term: "Cytoplasm", definition: "The jelly-like fluid filling a cell where many chemical reactions occur and organelles are suspended." },
      { term: "Cell wall (bacterial)", definition: "Rigid outer layer of a bacterial cell made of murein (peptidoglycan), not cellulose." },
      { term: "Flagellum", definition: "A long whip-like structure on some cells (e.g. bacteria, sperm) that rotates or beats to move the cell." },
      { term: "Eukaryote", definition: "An organism whose cells have a membrane-bound nucleus and membrane-bound organelles (animals, plants, fungi, protoctists)." },
      { term: "Resolution", definition: "The smallest distance between two points that can still be seen as separate; limited by the wavelength used, not by magnification." },
      { term: "Total magnification", definition: "For a compound microscope, the eyepiece lens magnification multiplied by the objective lens magnification." },
      { term: "Stem cell", definition: "An unspecialised cell able to divide repeatedly and differentiate into specialised cell types (e.g. embryonic and adult stem cells)." },
      { term: "Differentiation", definition: "The process by which an unspecialised cell becomes specialised for a particular function as specific genes are switched on or off." },
      { term: "Meristem", definition: "A region of plant tissue (e.g. at root and shoot tips) containing actively dividing, unspecialised cells — the plant's stem cells." },
      { term: "Organ system", definition: "A group of organs that work together to carry out a particular function (e.g. the circulatory system)." },
      { term: "Specialised cell", definition: "A cell whose structure is adapted to carry out a specific function efficiently (e.g. red blood cell, root hair cell)." }
    ]
  },

  quiz: {
    mcq: [
      {
        id: "bio-cells-mcq-q01",
        question: "Which of the following is found in a plant cell but NOT in an animal cell?",
        options: ["Ribosome", "Cell membrane", "Chloroplast", "Mitochondrion"],
        answerIndex: 2,
        explanation: "Chloroplasts are present only in plant (and algal) cells. Ribosomes, cell membrane, and mitochondria are found in both animal and plant cells.",
        guideRef: "Plant Cell Structure",
        difficulty: "warmup"
      },
      {
        id: "bio-cells-mcq-q02",
        question: "A bacterial cell is described as prokaryotic. What does this mean?",
        options: [
          "It has a cell wall made of cellulose",
          "It has no membrane-bound nucleus",
          "It contains mitochondria but no chloroplasts",
          "It reproduces only by sexual reproduction"
        ],
        answerIndex: 1,
        explanation: "Prokaryotic means the cell has no membrane-bound nucleus — DNA floats freely as a circular chromosome. Bacteria do not have cellulose cell walls (they have murein), and they have no mitochondria or chloroplasts.",
        guideRef: "Bacterial Cell Structure",
        difficulty: "warmup"
      },
      {
        id: "bio-cells-mcq-q03",
        question: "A cell image measures 36 mm. The actual cell is 0.06 mm. What is the magnification?",
        options: ["×60", "×600", "×6000", "×216"],
        answerIndex: 1,
        explanation: "Magnification = image size / actual size = 36 mm / 0.06 mm = 600. Both values are already in mm so no conversion is needed.",
        guideRef: "Magnification and Actual Size Calculations",
        difficulty: "core",
        hints: [
          "Write out the formula: Magnification = Image size / Actual size.",
          "Both sizes are in mm — no conversion needed here.",
          "Divide 36 by 0.06.",
          "36 / 0.06 = 36 × (1/0.06) = 36 × 16.67 = 600."
        ],
        strategy: "Formula substitution"
      },
      {
        id: "bio-cells-mcq-q04",
        question: "Which specialised cell has a biconcave shape and no nucleus?",
        options: ["Sperm cell", "Palisade mesophyll cell", "Red blood cell", "Root hair cell"],
        answerIndex: 2,
        explanation: "Red blood cells are biconcave and anucleate (no nucleus). This maximises internal space for haemoglobin and provides a large surface area for efficient oxygen diffusion.",
        guideRef: "Specialised Cells and Their Adaptations",
        difficulty: "warmup"
      },
      {
        id: "bio-cells-mcq-q05",
        question: "Which sequence correctly represents the levels of organisation from smallest to largest?",
        options: [
          "Cell → Organelle → Tissue → Organ → Organ system → Organism",
          "Organelle → Cell → Tissue → Organ → Organ system → Organism",
          "Cell → Tissue → Organelle → Organ → Organism → Organ system",
          "Organelle → Tissue → Cell → Organ system → Organ → Organism"
        ],
        answerIndex: 1,
        explanation: "The correct hierarchy is: Organelle → Cell → Tissue → Organ → Organ system → Organism. Organelles are sub-cellular structures; cells are the basic units; tissues are groups of similar cells; organs contain multiple tissues; organ systems are groups of organs; the organism is the whole individual.",
        guideRef: "Levels of Organisation",
        difficulty: "warmup"
      },
      {
        id: "bio-cells-mcq-q06",
        question: "A student observes a cell with a large permanent vacuole, chloroplasts, and a rigid cell wall. Which type of cell is this most likely to be?",
        options: ["Bacterium", "Animal cell", "Plant cell", "Red blood cell"],
        answerIndex: 2,
        explanation: "The combination of a large permanent vacuole, chloroplasts AND a rigid cellulose cell wall is unique to plant cells. Bacteria have a cell wall (murein, not cellulose) but no chloroplasts or vacuole. Animal and red blood cells have neither.",
        guideRef: "Plant Cell Structure",
        difficulty: "core",
        hints: [
          "Which organelles on this list are exclusive to plants?",
          "Chloroplasts and permanent vacuole narrow it to plant cells.",
          "The cell wall confirms it — but check what it is made of to rule out bacteria."
        ],
        strategy: "Process of elimination"
      },
      {
        id: "bio-cells-mcq-ed01",
        question: "Which row correctly matches the organism to its group, cell wall material, and mode of nutrition in the Edexcel 4BI1 specification?",
        options: [
          "Mucor — Fungus — Chitin — Saprotrophic (extracellular enzymes)",
          "Mucor — Plant — Cellulose — Photosynthesis",
          "Lactobacillus — Protoctist — Chitin — Parasitic",
          "Chlorella — Bacterium — Peptidoglycan — Saprotrophic"
        ],
        answerIndex: 0,
        explanation: "Mucor is a multicellular hyphal fungus with chitin cell walls that feeds saprotrophically by secreting enzymes onto organic matter and absorbing the soluble products.",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
        difficulty: "core"
      },
      {
        id: "bio-cells-mcq-ed02",
        question: "Why does Edexcel classify viruses (such as TMV and HIV) as non-living particles rather than prokaryotes?",
        options: [
          "They have chitin cell walls instead of peptidoglycan and reproduce only by budding spores",
          "They lack cellular structure (just a protein coat and DNA or RNA) and carry out no life processes outside a host",
          "They store carbohydrates as starch rather than glycogen and carry out photosynthesis in light",
          "They contain chloroplasts and mitochondria but respire only anaerobically in living tissues",
        ],
        answerIndex: 1,
        explanation: "Viruses lack cytoplasm, cell membranes, ribosomes, and independent metabolism; they are little more than a protein coat around DNA or RNA, and they replicate only inside living host cells.",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
        difficulty: "warmup"
      }
  ],
    qa: [
      {
        id: "bio-cells-qa-q01",
        question: "Describe three ways in which a plant cell differs from an animal cell. [3]",
        marks: 3,
        modelAnswer: "A plant cell has a cellulose cell wall surrounding the cell membrane, whereas an animal cell does not. A plant cell contains chloroplasts for photosynthesis, which are absent from animal cells. A plant cell has a large permanent sap vacuole, while animal cells either lack a vacuole or have only small, temporary vacuoles.",
        markScheme: [
          "Cell wall (made of cellulose) present in plant cell / absent in animal cell",
          "Chloroplasts present in plant cell / absent in animal cell",
          "Large permanent sap/central vacuole present in plant cell / absent (or only small temporary vacuoles) in animal cell"
        ],
        commonError: "Stating 'plants have a nucleus and animals do not' — both cell types have a membrane-bound nucleus.",
        guideRef: "Plant Cell Structure",
        difficulty: "core",
        hints: [
          "Think about what you can see in a plant cell diagram that you cannot see in an animal cell diagram.",
          "There are three structures unique to plant cells in the IGCSE specification.",
          "Consider the outer boundary, the organelles for energy capture, and the large fluid-filled space."
        ],
        strategy: "Compare and contrast — list unique features systematically"
      },
      {
        id: "bio-cells-qa-q02",
        question: "A photograph of a cell shows it to be 45 mm in length. The magnification is ×750. Calculate the actual length of the cell in micrometres (µm). Show your working. [3]",
        marks: 3,
        modelAnswer: "Actual size = Image size / Magnification = 45 mm / 750 = 0.06 mm. Converting to µm: 0.06 mm × 1000 = 60 µm. The actual length of the cell is 60 µm.",
        markScheme: [
          "Correct use of formula: Actual size = Image size / Magnification",
          "Correct arithmetic: 45 / 750 = 0.06 mm (or equivalent)",
          "Correct unit conversion to µm: 0.06 × 1000 = 60 µm (accept 6 × 10¹ µm)"
        ],
        commonError: "Forgetting to convert mm to µm at the end, giving 0.06 as the final answer without units or with wrong units.",
        guideRef: "Magnification and Actual Size Calculations",
        difficulty: "core",
        hints: [
          "Write the magnification formula: Magnification = Image size / Actual size.",
          "Rearrange to find Actual size = Image size / Magnification.",
          "Substitute: 45 / 750 — calculate this in mm first.",
          "Remember: 1 mm = 1000 µm — multiply your mm answer by 1000 to convert."
        ],
        strategy: "Unit analysis — track units at every step",
        solutions: [
          {
            label: "Method 1: Rearrange formula then convert",
            steps: [
              "Formula: Magnification = Image size / Actual size",
              "Rearrange: Actual size = Image size / Magnification",
              "Substitute: Actual size = 45 mm / 750 = 0.06 mm",
              "Convert: 0.06 mm × 1000 µm/mm = 60 µm"
            ]
          },
          {
            label: "Method 2: Convert image size to µm first, then divide",
            steps: [
              "Convert image size: 45 mm = 45 × 1000 = 45 000 µm",
              "Apply formula: Actual size = 45 000 µm / 750",
              "Calculate: 45 000 / 750 = 60 µm",
              "Actual cell length = 60 µm (same answer, units correct throughout)"
            ]
          }
        ]
      },
      {
        id: "bio-cells-qa-q03",
        question: "Explain how the structure of a sperm cell is adapted to its function of fertilising an egg cell. [4]",
        marks: 4,
        modelAnswer: "The sperm cell has a streamlined head to reduce water resistance when swimming. The acrosome at the tip contains digestive enzymes that break down the egg cell's outer coat (zona pellucida) to allow entry. The midpiece is packed with mitochondria that carry out aerobic respiration to release ATP energy to power the beating of the flagellum. The long flagellum propels the sperm towards the egg.",
        markScheme: [
          "Streamlined head — reduces water resistance / aids swimming; OR haploid nucleus — so the fertilised egg gets the full number of chromosomes",
          "Acrosome contains enzymes — to digest / break down egg cell coat / zona pellucida",
          "Many mitochondria (in midpiece) — for aerobic respiration / release of energy (ATP)",
          "Flagellum / tail — for propulsion / swimming to the egg"
        ],
        commonError: "Describing the midpiece as 'containing chloroplasts' — chloroplasts are plant organelles; sperm use mitochondria for energy.",
        guideRef: "Specialised Cells and Their Adaptations",
        difficulty: "core",
        hints: [
          "Think about what the sperm must do: swim to the egg, and then get inside it.",
          "Two adaptations help with swimming — one reduces resistance, one provides propulsion.",
          "One organelle powers movement — which one releases energy?",
          "One structure at the tip helps the sperm enter the egg."
        ],
        strategy: "Structure → Function — state the structure, then state what it does"
      },
      {
        id: "bio-cells-qa-ed01",
        question: "Describe how a fungus such as Mucor obtains its nutrition from bread, and state two structural differences between a Mucor hypha and a plant palisade cell. [4]",
        marks: 4,
        modelAnswer: "Mucor feeds by saprotrophic nutrition: its hyphae secrete digestive enzymes extracellularly onto the bread (1), breaking insoluble polymers like starch and protein into soluble glucose and amino acids which are absorbed into the hyphae (1). Unlike a plant cell, Mucor has a cell wall made of chitin rather than cellulose (1) and lacks chloroplasts (and stores carbohydrate as glycogen rather than starch) (1).",
        markScheme: [
          "saprotrophic nutrition / secretes digestive enzymes extracellularly onto food",
          "digests large insoluble molecules into small soluble products that are absorbed",
          "structural difference 1, any one of: chitin cell wall (plant wall is cellulose) / no chloroplasts / many nuclei in a hypha, not one per cell / glycogen granules, not starch",
          "structural difference 2, a different one of: chitin cell wall (plant wall is cellulose) / no chloroplasts / many nuclei in a hypha, not one per cell / glycogen granules, not starch"
        ],
        commonError: "Saying fungi 'eat' or 'engulf' decaying matter — examiners require 'extracellular secretion of enzymes' and 'absorption of soluble products'.",
        guideRef: "Characteristics (MRS C GREN) & Variety of Living Organisms",
        difficulty: "core",
        hints: ["Name the feeding method starting with S.", "How do enzymes get onto the bread?", "Compare cell wall material and chloroplasts."]
      }
  ]
  },

  questionBank: {
    mcqPapers: [
      // ── MCQ PAPER 1 ── core organelles, animal vs plant, magnification basics
      {
        id: "bio-cells-bankmcq-1",
        title: "Question Bank — MCQ Paper 1",
        description: "Core organelle functions, animal vs plant cells, and basic magnification.",
        questions: [
          {
            id: "bio-cells-bm1-01",
            question: "Which organelle controls the activities of a cell and contains the chromosomes?",
            options: ["Mitochondrion", "Nucleus", "Ribosome", "Cell membrane"],
            answerIndex: 1,
            explanation:
              "The nucleus contains the chromosomes (DNA) and controls the cell's activities, including directing protein synthesis. Mitochondria release energy, ribosomes make proteins, and the cell membrane controls what enters and leaves.",
            difficulty: "warmup",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bm1-02",
            question: "Which structure controls the movement of substances into and out of a cell?",
            options: ["Cell wall", "Cytoplasm", "Cell membrane", "Nucleus"],
            answerIndex: 2,
            explanation:
              "The cell membrane is selectively permeable and controls which substances enter and leave the cell. The cell wall (in plants/bacteria) is freely permeable and provides support, not control of transport.",
            difficulty: "warmup",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bm1-03",
            question: "Which row correctly identifies structures present in a plant cell but absent from an animal cell?",
            options: [
              "Nucleus, ribosomes and mitochondria",
              "Cell membrane, cytoplasm and nucleus",
              "Cell wall, chloroplasts and permanent vacuole",
              "Mitochondria, chloroplasts and ribosomes",
            ],
            answerIndex: 2,
            explanation:
              "The three structures unique to plant cells in the IGCSE specification are the cellulose cell wall, chloroplasts and the permanent sap vacuole. Nucleus, ribosomes, mitochondria, cell membrane and cytoplasm are shared with animal cells.",
            difficulty: "core",
            hints: [
              "Eliminate any row that lists a structure found in animal cells.",
              "Nucleus, mitochondria and ribosomes are in BOTH cell types.",
              "Look for the row containing only plant-exclusive structures.",
            ],
            strategy: "Process of elimination",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bm1-04",
            question: "A cell image is 40 mm long and the actual cell is 0.1 mm long. What is the magnification?",
            options: ["×4", "×40", "×400", "×4000"],
            answerIndex: 2,
            explanation:
              "Magnification = image size / actual size = 40 mm / 0.1 mm = 400. Both values are in mm so no conversion is needed.",
            difficulty: "core",
            hints: [
              "Use Magnification = Image size / Actual size.",
              "Both lengths are already in mm — no conversion needed.",
              "Divide 40 by 0.1.",
            ],
            strategy: "Formula substitution",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm1-05",
            question: "What is the function of a ribosome?",
            options: [
              "Aerobic respiration to release energy",
              "Protein synthesis",
              "Storage of cell sap",
              "Photosynthesis",
            ],
            answerIndex: 1,
            explanation:
              "Ribosomes are the site of protein synthesis, translating mRNA into polypeptide chains. Respiration occurs in mitochondria, photosynthesis in chloroplasts, and cell sap is stored in the vacuole.",
            difficulty: "warmup",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bm1-06",
            question: "Why do cells that are very active, such as muscle cells, contain large numbers of mitochondria?",
            options: [
              "To store more genetic information",
              "To carry out more photosynthesis",
              "To release more energy by aerobic respiration",
              "To synthesise more cellulose for the cell wall",
            ],
            answerIndex: 2,
            explanation:
              "Mitochondria are the site of aerobic respiration, which releases energy as ATP. Cells with a high energy demand, such as muscle and sperm cells, have many mitochondria to meet that demand. Muscle cells do not photosynthesise or make cellulose.",
            difficulty: "core",
            hints: [
              "What process happens inside a mitochondrion?",
              "Active cells need a lot of energy.",
              "Link 'many mitochondria' to 'more of which process'.",
            ],
            strategy: "Structure → Function",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bm1-07",
            question: "A living cell from deep inside the stem of a plant has no chloroplasts. Which statement best explains this?",
            options: [
              "The cell is dead and has lost its organelles",
              "The cell does not receive light, so chloroplasts would serve no purpose",
              "The cell is a bacterial cell, not a plant cell",
              "The cell has converted its chloroplasts into mitochondria",
            ],
            answerIndex: 1,
            explanation:
              "Not all plant cells contain chloroplasts. Cells that are not exposed to light (e.g. root cells, cells deep inside a stem) cannot photosynthesise, so chloroplasts would be of no use to them. Chloroplasts cannot turn into mitochondria.",
            difficulty: "challenge",
            hints: [
              "Chloroplasts are the site of which process?",
              "That process needs light.",
              "If a cell never receives light, would chloroplasts be useful?",
              "Rule out the option that wrongly claims one organelle becomes another.",
            ],
            strategy: "Reasoning from function",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bm1-08",
            question: "Which sequence places the levels of organisation in order from smallest to largest?",
            options: [
              "Cell → organelle → tissue → organ",
              "Organelle → cell → tissue → organ",
              "Tissue → cell → organ → organelle",
              "Organelle → tissue → cell → organ",
            ],
            answerIndex: 1,
            explanation:
              "Organelles are sub-cellular structures inside cells, cells group into tissues, and tissues combine to form organs. The full hierarchy is organelle → cell → tissue → organ → organ system → organism.",
            difficulty: "warmup",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bm1-09",
            question: "An onion epidermal cell is drawn 90 mm wide. The magnification is ×300. What is the actual width of the cell?",
            options: ["0.3 mm", "0.03 mm", "3 mm", "30 mm"],
            answerIndex: 0,
            explanation:
              "Actual size = image size / magnification = 90 mm / 300 = 0.3 mm. (Equivalently 300 µm.)",
            difficulty: "core",
            hints: [
              "Rearrange: Actual size = Image size / Magnification.",
              "Substitute 90 mm and 300.",
              "90 / 300 = 0.3 mm.",
            ],
            strategy: "Formula rearrangement",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm1-10",
            question: "A light microscope can magnify up to about ×1500, but a ribosome (about 25 nm across) still cannot be seen with it. Which idea best explains this limitation?",
            options: [
              "The microscope's lenses are not powerful enough to magnify further",
              "The wavelength of visible light is too long to resolve such small structures",
              "Ribosomes are transparent and reflect no light at all",
              "Ribosomes only exist inside electron microscopes",
            ],
            answerIndex: 1,
            explanation:
              "The limit is resolution, not magnification. Visible light has a wavelength of about 400–700 nm, far larger than a 25 nm ribosome, so the light cannot resolve it. Electron microscopes use electron beams with much shorter wavelengths, giving far higher resolution.",
            difficulty: "challenge",
            hints: [
              "There is a difference between magnification and resolution.",
              "Compare the size of a ribosome (25 nm) with the wavelength of visible light (400–700 nm).",
              "You cannot resolve detail much smaller than the wavelength you are using (the limit is about half the wavelength, roughly 200 nm).",
              "Electron microscopes use a much shorter wavelength — that is the clue.",
            ],
            strategy: "Distinguish magnification from resolution",
            guideRef: "Magnification and Actual Size Calculations",
          },
        ],
      },
      // ── MCQ PAPER 2 ── bacteria, specialised cells, scale and units
      {
        id: "bio-cells-bankmcq-2",
        title: "Question Bank — MCQ Paper 2",
        description: "Bacterial cells, specialised cells and unit/scale reasoning.",
        questions: [
          {
            id: "bio-cells-bm2-01",
            question: "Where is the genetic material found in a bacterial cell?",
            options: [
              "Inside a membrane-bound nucleus",
              "As a single circular chromosome free in the cytoplasm",
              "Within the mitochondria",
              "Attached to the inside of the cell wall only",
            ],
            answerIndex: 1,
            explanation:
              "Bacteria are prokaryotes: they have no membrane-bound nucleus. Their main DNA is a single circular chromosome floating freely in the cytoplasm, often with extra small circular plasmids.",
            difficulty: "warmup",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bm2-02",
            question: "What is a plasmid?",
            options: [
              "A small circular piece of DNA separate from the main chromosome",
              "A folded inner membrane used for respiration",
              "A protein that makes up the bacterial cell wall",
              "The jelly-like fluid filling the cell",
            ],
            answerIndex: 0,
            explanation:
              "A plasmid is a small circular piece of DNA, separate from the main bacterial chromosome. Plasmids often carry useful genes such as those for antibiotic resistance, and can be passed between bacteria.",
            difficulty: "warmup",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bm2-03",
            question: "A red blood cell is biconcave and has no nucleus. How do these features help its function?",
            options: [
              "They allow it to photosynthesise more efficiently",
              "They increase surface area and make more room for haemoglobin to carry oxygen",
              "They let it divide rapidly to replace lost cells",
              "They allow it to produce its own antibodies",
            ],
            answerIndex: 1,
            explanation:
              "The biconcave shape gives a large surface area for oxygen diffusion, and the lack of a nucleus leaves more internal space for haemoglobin, increasing oxygen-carrying capacity. Red blood cells cannot divide or photosynthesise.",
            difficulty: "core",
            hints: [
              "Think about what a red blood cell carries.",
              "What does the biconcave shape do to surface area?",
              "Losing the nucleus frees up space for what molecule?",
            ],
            strategy: "Structure → Function",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bm2-04",
            question: "Which unit conversion is correct?",
            options: ["1 mm = 100 µm", "1 mm = 1000 µm", "1 µm = 1000 mm", "1 µm = 100 nm"],
            answerIndex: 1,
            explanation:
              "1 mm = 1000 µm, and 1 µm = 1000 nm. These conversions are essential for magnification calculations — image and actual sizes must be in the same unit before dividing.",
            difficulty: "core",
            hints: [
              "There are 1000 micrometres in a millimetre.",
              "The micrometre is the smaller unit, so a millimetre contains many of them.",
              "Also recall 1 µm = 1000 nm.",
            ],
            strategy: "Recall the metric ladder",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm2-05",
            question: "A xylem vessel is described as a dead cell. Which set of features fits this description?",
            options: [
              "Full of chloroplasts and a large nucleus",
              "Hollow tube with no cytoplasm, no nucleus and lignified walls",
              "Long tail and many mitochondria",
              "Biconcave disc shape full of haemoglobin",
            ],
            answerIndex: 1,
            explanation:
              "Mature xylem vessels are dead: they lose their cytoplasm, nucleus and end walls, leaving hollow tubes with lignified (strengthened, waterproof) walls — ideal for an unobstructed column of water moving up the plant.",
            difficulty: "core",
            hints: [
              "A dead cell has lost its living contents.",
              "What is removed to make a clear pipe for water?",
              "Lignin strengthens and waterproofs the walls.",
            ],
            strategy: "Structure → Function",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bm2-06",
            question: "Some antibiotics damage bacterial ribosomes (70S) but not human ribosomes (80S). What does this suggest?",
            options: [
              "Human cells have no ribosomes because they synthesise all proteins inside the nucleus",
              "The two types of ribosome differ in structure, so the drug binds only the bacterial type",
              "Antibiotics are too large to cross any eukaryotic plasma membrane into human cells",
              "Bacterial ribosomes are enclosed inside a double-membraned nucleus that traps the drug",
            ],
            answerIndex: 1,
            explanation:
              "Bacterial ribosomes (70S) and eukaryotic ribosomes (80S) differ in size and structure. An antibiotic shaped to bind the 70S ribosome will not fit the 80S ribosome, so it harms bacteria selectively. Human cells do have ribosomes.",
            difficulty: "challenge",
            hints: [
              "Do human cells have ribosomes? (Yes — rule out that option.)",
              "The numbers 70S and 80S signal a structural difference.",
              "A drug that fits one shape may not fit the other — like a key and lock.",
              "Selective targeting depends on a difference between the two cell types.",
            ],
            strategy: "Apply structure–function reasoning to a new context",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bm2-07",
            question: "A palisade mesophyll cell is found near the upper surface of a leaf. Which adaptation best suits its function?",
            options: [
              "A long flagellum and many mitochondria to swim towards light",
              "Many chloroplasts and a tall column shape to capture maximum light",
              "A thick lignified wall and hollow lumen to resist collapse under tension",
              "No nucleus and a biconcave shape, leaving space to carry haemoglobin",
            ],
            answerIndex: 1,
            explanation:
              "Palisade mesophyll cells are tall and column-shaped and packed with chloroplasts so they can absorb the maximum amount of light for photosynthesis near the top of the leaf. The other options describe a sperm cell, a xylem vessel and a red blood cell.",
            difficulty: "core",
            hints: [
              "Where in the leaf does this cell sit, and what does it do?",
              "Which organelle carries out photosynthesis?",
              "A tall shape packed with chloroplasts maximises light capture.",
            ],
            strategy: "Structure → Function",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bm2-08",
            question: "Which structure is found in BOTH a typical bacterial cell and a typical plant cell?",
            options: ["Chloroplast", "Membrane-bound nucleus", "Cell wall", "Mitochondrion"],
            answerIndex: 2,
            explanation:
              "Both bacterial and plant cells have a cell wall (though made of different materials — murein in bacteria, cellulose in plants). Chloroplasts, a membrane-bound nucleus and mitochondria are all eukaryotic features absent from bacteria.",
            difficulty: "core",
            hints: [
              "Bacteria are prokaryotes — rule out eukaryote-only organelles.",
              "Mitochondria, chloroplasts and a true nucleus are eukaryotic.",
              "What rigid outer layer do both cell types share?",
            ],
            strategy: "Venn diagram thinking",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bm2-09",
            question: "A typical bacterium is about 2 µm long. A typical plant cell is about 100 µm long. About how many times longer is the plant cell?",
            options: ["×5", "×50", "×500", "×2"],
            answerIndex: 1,
            explanation:
              "100 µm / 2 µm = 50. The plant cell is about 50 times longer than the bacterium. Both values are already in µm, so no conversion is needed.",
            difficulty: "core",
            hints: [
              "Both sizes are in the same unit (µm).",
              "Divide the larger length by the smaller length.",
              "100 / 2 = 50.",
            ],
            strategy: "Ratio of sizes",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm2-10",
            question: "A nerve cell can have an axon 1 m long, while a single mitochondrion is about 2 µm long. Roughly how many mitochondria placed end to end would span the axon? (1 m = 1 000 000 µm)",
            options: ["5000", "50 000", "500 000", "5 000 000"],
            answerIndex: 2,
            explanation:
              "1 m = 1 000 000 µm. Number = 1 000 000 µm / 2 µm = 500 000. This tests metre-to-micrometre conversion and the idea of biological scale.",
            difficulty: "challenge",
            hints: [
              "Convert 1 m to µm: 1 m = 1 000 000 µm.",
              "Divide the total length by the length of one mitochondrion.",
              "1 000 000 / 2 = 500 000.",
              "Check: 500 000 × 2 µm = 1 000 000 µm = 1 m.",
            ],
            strategy: "Unit conversion then division",
            guideRef: "Magnification and Actual Size Calculations",
          },
        ],
      },
      // ── MCQ PAPER 3 ── comparisons, applications, levels of organisation
      {
        id: "bio-cells-bankmcq-3",
        title: "Question Bank — MCQ Paper 3",
        description: "Cell comparisons, specialised cells in context and organisation hierarchy.",
        questions: [
          {
            id: "bio-cells-bm3-01",
            question: "Which structure is present in ALL cells — animal, plant and bacterial?",
            options: ["Cell wall", "Chloroplast", "Cell membrane", "Nucleus"],
            answerIndex: 2,
            explanation:
              "All cells have a cell membrane, cytoplasm and ribosomes. Cell walls are absent from animal cells; chloroplasts are only in some plant cells; a membrane-bound nucleus is absent from bacteria.",
            difficulty: "warmup",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bm3-02",
            question: "What is the function of the permanent sap vacuole in a plant cell?",
            options: [
              "It absorbs light energy as the main site of photosynthesis",
              "It stores cell sap and helps keep the cell turgid (firm)",
              "It breaks down glucose to release ATP by aerobic respiration",
              "It synthesises and lays down the outer cellulose cell wall",
            ],
            answerIndex: 1,
            explanation:
              "The permanent sap vacuole is filled with cell sap and, when full of water, pushes outward to keep the cell turgid, supporting the plant. Photosynthesis occurs in chloroplasts and respiration in mitochondria.",
            difficulty: "warmup",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bm3-03",
            question: "A ciliated epithelial cell in the windpipe is rich in mitochondria. Why?",
            options: [
              "To store oxygen gas before it diffuses into the blood in the lungs",
              "To provide ATP to power the constant beating of the cilia",
              "To carry out photosynthesis and release extra oxygen into the airway",
              "To synthesise and secrete the sticky mucus that traps dust particles",
            ],
            answerIndex: 1,
            explanation:
              "Cilia beat continuously to sweep mucus and trapped particles up and away from the lungs. This movement requires a constant supply of ATP, produced by aerobic respiration in the many mitochondria. The mucus itself is made by goblet cells, not by the cilia.",
            difficulty: "core",
            hints: [
              "What do the cilia do, and how often?",
              "Continuous movement needs a constant energy supply.",
              "Which organelle releases that energy?",
            ],
            strategy: "Structure → Function",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bm3-04",
            question: "Which of the following is an organ rather than a tissue?",
            options: ["Xylem", "Muscle tissue", "The leaf", "Epithelium"],
            answerIndex: 2,
            explanation:
              "An organ is made of two or more different tissues working together. A leaf contains palisade tissue, spongy tissue, epidermis, xylem and phloem, so it is an organ. Xylem, muscle and epithelium are each single tissue types.",
            difficulty: "core",
            hints: [
              "A tissue is a group of similar cells; an organ contains several tissue types.",
              "Which option is made of many different tissues?",
              "The leaf contains xylem, phloem, epidermis and mesophyll.",
            ],
            strategy: "Apply the definitions",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bm3-05",
            question: "A root hair cell has no chloroplasts but a very long hair-like extension. Which pair of reasons is correct?",
            options: [
              "It is underground (no light), and the extension increases surface area for absorption",
              "It is dead, and the extension stores water",
              "It photosynthesises at night, and the extension carries oxygen",
              "It is a bacterial cell, and the extension is a flagellum",
            ],
            answerIndex: 0,
            explanation:
              "Root hair cells are below ground where there is no light, so chloroplasts would be useless. The long extension greatly increases the surface area for absorbing water (by osmosis) and mineral ions (by active transport) from the soil.",
            difficulty: "core",
            hints: [
              "Why would an underground cell not need chloroplasts?",
              "What does a larger surface area help a root do?",
              "Link the hair extension to absorption of water and minerals.",
            ],
            strategy: "Two-part structure → function",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bm3-06",
            question: "Which statement correctly compares a bacterial cell wall with a plant cell wall?",
            options: [
              "Both are made of cellulose",
              "The bacterial wall is made of murein; the plant wall is made of cellulose",
              "The bacterial wall is made of cellulose; the plant wall is made of murein",
              "Neither cell type has a cell wall",
            ],
            answerIndex: 1,
            explanation:
              "Both cell types have a wall, but they are made of different materials: bacterial walls are made of murein (peptidoglycan), while plant walls are made of cellulose.",
            difficulty: "core",
            hints: [
              "Both have walls — but of what?",
              "Plant walls are cellulose.",
              "Bacterial walls are murein (peptidoglycan).",
            ],
            strategy: "Compare compositions",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bm3-07",
            question: "A cell drawing is 60 mm tall at a magnification of ×1500. What is the actual height in micrometres (µm)?",
            options: ["4 µm", "40 µm", "400 µm", "0.4 µm"],
            answerIndex: 1,
            explanation:
              "Actual size = 60 mm / 1500 = 0.04 mm. Convert to µm: 0.04 × 1000 = 40 µm.",
            difficulty: "core",
            hints: [
              "Actual size = Image size / Magnification.",
              "60 / 1500 = 0.04 mm.",
              "Convert mm to µm by multiplying by 1000.",
            ],
            strategy: "Calculate then convert units",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm3-08",
            question: "Which statement about mitochondria and chloroplasts is correct?",
            options: [
              "Both are found in all eukaryotic cells",
              "Mitochondria release energy by respiration; chloroplasts trap light energy in photosynthesis",
              "Chloroplasts release energy by respiration; mitochondria carry out photosynthesis",
              "Both are found in bacterial cells",
            ],
            answerIndex: 1,
            explanation:
              "Mitochondria are the site of aerobic respiration (releasing energy and making ATP), while chloroplasts are the site of photosynthesis (trapping light energy). Chloroplasts are only in plant/algal cells, and neither organelle is found in bacteria.",
            difficulty: "core",
            hints: [
              "Match each organelle to its process.",
              "Respiration releases energy; photosynthesis captures light energy.",
              "Animal cells have mitochondria but not chloroplasts — so not 'all eukaryotes' have both.",
            ],
            strategy: "Match organelle to process",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bm3-09",
            question: "A scientist measures a structure as 0.5 µm across and another as 0.5 mm across. How many times bigger is the second structure?",
            options: ["×10", "×100", "×1000", "×1"],
            answerIndex: 2,
            explanation:
              "Convert to the same unit: 0.5 mm = 500 µm. Ratio = 500 µm / 0.5 µm = 1000. The second structure is 1000 times bigger. (This reflects 1 mm = 1000 µm.)",
            difficulty: "challenge",
            hints: [
              "The two values use different units (µm and mm).",
              "Convert one so both are in the same unit: 0.5 mm = 500 µm.",
              "Divide: 500 / 0.5.",
              "The answer reflects the fact that 1 mm = 1000 µm.",
            ],
            strategy: "Convert before comparing",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm3-10",
            question: "A student says: 'All living things are made of cells with a nucleus.' Which example best disproves this statement?",
            options: [
              "A palisade cell, which has chloroplasts",
              "A bacterium, which has no membrane-bound nucleus",
              "A muscle cell, which has many mitochondria",
              "A root hair cell, which has no chloroplasts",
            ],
            answerIndex: 1,
            explanation:
              "Bacteria are living and made of cells, but they have no membrane-bound nucleus — their DNA is a free circular chromosome. (Mature mammalian red blood cells also lack a nucleus.) The correct statement is that eukaryotic cells normally have a nucleus, but prokaryotic cells never do.",
            difficulty: "challenge",
            hints: [
              "You need a living cell that lacks a nucleus.",
              "Think about prokaryotes.",
              "A bacterium has DNA but no membrane-bound nucleus.",
              "This is why we say only eukaryotic cells have a nucleus.",
            ],
            strategy: "Find the counter-example",
            guideRef: "Bacterial Cell Structure",
          },
        ],
      },
      // ── MCQ PAPER 4 ── challenge-weighted: synoptic, multi-step, evaluation
      {
        id: "bio-cells-bankmcq-4",
        title: "Question Bank — MCQ Paper 4",
        description: "Higher-challenge synoptic, multi-step and evaluation questions.",
        questions: [
          {
            id: "bio-cells-bm4-01",
            question: "Which organelle is correctly paired with its function?",
            options: [
              "Ribosome — aerobic respiration",
              "Nucleus — photosynthesis",
              "Mitochondrion — protein synthesis",
              "Chloroplast — photosynthesis",
            ],
            answerIndex: 3,
            explanation:
              "Chloroplasts are the site of photosynthesis. Ribosomes carry out protein synthesis, mitochondria carry out aerobic respiration, and the nucleus controls cell activities — so the other three pairings are all wrong.",
            difficulty: "warmup",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bm4-02",
            question: "Which feature is shared by a sperm cell and a ciliated epithelial cell?",
            options: [
              "Both contain chloroplasts to absorb light for photosynthesis",
              "Both have many mitochondria to provide energy for movement",
              "Both are dead, hollow cells reinforced with tough lignin walls",
              "Both lack a nucleus so there is extra room in the cytoplasm",
            ],
            answerIndex: 1,
            explanation:
              "Both cells move structures (the sperm's flagellum, the cilia of the epithelial cell) and so need many mitochondria to provide ATP for that movement. Neither has chloroplasts, both are alive, and both keep a nucleus.",
            difficulty: "core",
            hints: [
              "What do both cells need to do that costs energy?",
              "Movement requires ATP.",
              "Which organelle provides ATP in large amounts?",
            ],
            strategy: "Find the common adaptation",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bm4-03",
            question: "A microscope photograph has a scale bar labelled 10 µm that measures 20 mm long. What is the magnification?",
            options: ["×200", "×2000", "×20 000", "×2"],
            answerIndex: 1,
            explanation:
              "Convert the scale bar image length: 20 mm = 20 000 µm. Magnification = image length / real length = 20 000 µm / 10 µm = 2000.",
            difficulty: "core",
            hints: [
              "The scale bar gives both image length (20 mm) and real length (10 µm).",
              "Convert 20 mm to µm: × 1000 = 20 000 µm.",
              "Magnification = 20 000 / 10.",
            ],
            strategy: "Magnification from a scale bar",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm4-04",
            question: "An antibiotic targets the synthesis of murein. Why does it harm bacteria but not human cells?",
            options: [
              "Human cells have murein but repair it quickly",
              "Human cells have no cell wall and so no murein to target",
              "Antibiotics cannot pass through the human cell membrane",
              "Human cells replace murein with cellulose",
            ],
            answerIndex: 1,
            explanation:
              "Murein makes up the bacterial cell wall. Human (animal) cells have no cell wall at all, so they contain no murein for the antibiotic to act on. Disrupting murein causes the bacterium to burst, leaving human cells unaffected.",
            difficulty: "challenge",
            hints: [
              "What is murein, and which cells contain it?",
              "Do animal cells have a cell wall?",
              "If human cells have no murein, the drug has no target there.",
              "Selective toxicity depends on targeting something only bacteria have.",
            ],
            strategy: "Selective targeting",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bm4-05",
            question: "A cell is 0.05 mm in diameter. It is viewed at ×400. How large will it appear in the image, in mm?",
            options: ["2 mm", "20 mm", "8 mm", "0.2 mm"],
            answerIndex: 1,
            explanation:
              "Image size = actual size × magnification = 0.05 mm × 400 = 20 mm.",
            difficulty: "core",
            hints: [
              "This time you are finding the IMAGE size.",
              "Image size = Actual size × Magnification.",
              "0.05 × 400 = 20 mm.",
            ],
            strategy: "Rearrange the magnification formula",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm4-06",
            question: "Which row correctly matches the level of organisation to an example in a plant?",
            options: [
              "Tissue — a single chloroplast",
              "Organ — the leaf",
              "Cell — the xylem tissue",
              "Organ system — a palisade cell",
            ],
            answerIndex: 1,
            explanation:
              "The leaf is an organ made of several tissues (palisade, spongy, epidermis, xylem, phloem). A chloroplast is an organelle, xylem is a tissue, and a palisade cell is a cell — so the other rows are mismatched.",
            difficulty: "core",
            hints: [
              "Recall the hierarchy: organelle → cell → tissue → organ.",
              "A chloroplast is an organelle, not a tissue.",
              "Which option correctly labels a multi-tissue structure as an organ?",
            ],
            strategy: "Match level to example",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bm4-07",
            question: "Mitochondria and chloroplasts each have their own small circular DNA and a double membrane. Which idea does this evidence support?",
            options: [
              "They evolved from ancient bacteria taken inside a host cell (endosymbiosis)",
              "They are non-living mineral crystals that assemble spontaneously in cytoplasm",
              "They are rebuilt from scratch by the cell nucleus every time a cell divides",
              "They are found only inside prokaryotic bacteria and never in eukaryotic cells",
            ],
            answerIndex: 0,
            explanation:
              "The presence of their own circular DNA and a double membrane is evidence for the endosymbiotic theory — that mitochondria and chloroplasts descended from free-living bacteria engulfed by an early host cell, explaining their bacteria-like features.",
            difficulty: "challenge",
            hints: [
              "Circular DNA is also a feature of which type of cell?",
              "A double membrane hints at one cell being taken inside another.",
              "This is the basis of the endosymbiotic theory.",
              "The organelles resemble small bacteria living inside the cell.",
            ],
            strategy: "Interpret evidence",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bm4-08",
            question: "Two cells are measured. Cell X is drawn 30 mm long at ×500. Cell Y is drawn 45 mm long at ×1500. Which cell is actually larger, and by how much?",
            options: [
              "Cell X is larger, by 2 times",
              "Cell Y is larger, by 2 times",
              "They are the same actual size",
              "Cell X is larger, by 5 times",
            ],
            answerIndex: 0,
            explanation:
              "Cell X actual size = 30 / 500 = 0.06 mm. Cell Y actual size = 45 / 1500 = 0.03 mm. Cell X (0.06 mm) is twice the actual size of Cell Y (0.03 mm).",
            difficulty: "challenge",
            hints: [
              "Find the actual size of each cell separately: actual = image / magnification.",
              "Cell X: 30 / 500. Cell Y: 45 / 1500.",
              "Compare 0.06 mm with 0.03 mm.",
              "0.06 / 0.03 = 2, so X is twice as large.",
            ],
            strategy: "Compute both, then compare",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bm4-09",
            question: "Which is the best description of a tissue?",
            options: [
              "A specialised structure inside a cell",
              "A group of similar cells working together to perform a function",
              "Two or more different organs working together",
              "The complete living organism",
            ],
            answerIndex: 1,
            explanation:
              "A tissue is a group of similar cells that work together to carry out a particular function (e.g. muscle tissue, xylem tissue). The other options describe an organelle, an organ system and an organism.",
            difficulty: "warmup",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bm4-10",
            question: "A bacterium gains a plasmid carrying a gene for an enzyme that breaks down an antibiotic. Which statement best describes the consequence?",
            options: [
              "The bacterium develops a true nucleus and becomes a eukaryotic organism",
              "The bacterium becomes resistant to that antibiotic and can pass the plasmid to others",
              "The bacterium immediately loses its cell wall and bursts by osmosis in water",
              "The bacterium gains chloroplasts and can now carry out photosynthesis in light",
            ],
            answerIndex: 1,
            explanation:
              "Plasmids carry genes independently of the main chromosome. A plasmid gene encoding an antibiotic-destroying enzyme makes the bacterium resistant, and because plasmids can be transferred between bacteria, the resistance can spread.",
            difficulty: "challenge",
            hints: [
              "What does a plasmid carry?",
              "A gene for an enzyme that destroys the antibiotic gives what advantage?",
              "Plasmids can move between bacteria.",
              "Think about how antibiotic resistance spreads in populations.",
            ],
            strategy: "Trace gene → protein → effect",
            guideRef: "Bacterial Cell Structure",
          },
        ],
      },
    ],
    qaPapers: [
      // ── STRUCTURED PAPER 1 ── organelles, animal vs plant, magnification
      {
        id: "bio-cells-bankqa-1",
        title: "Question Bank — Structured Paper 1",
        description: "Organelle functions, animal vs plant cells and a magnification calculation.",
        questions: [
          {
            id: "bio-cells-bq1-01",
            question: "State the function of each structure:\n(a) Cell membrane [1]\n(b) Cytoplasm [1]\n(c) Nucleus [1]",
            marks: 3,
            modelAnswer:
              "(a) The cell membrane is selectively permeable and controls the movement of substances into and out of the cell.\n(b) The cytoplasm is the jelly-like fluid where many of the cell's chemical reactions take place.\n(c) The nucleus controls the cell's activities and contains the chromosomes (DNA) that carry the genetic information.",
            markScheme: [
              "(a) Controls movement of substances in/out / selectively permeable [1]",
              "(b) Site of chemical reactions / jelly-like fluid where reactions occur [1]",
              "(c) Controls cell activities / contains DNA / chromosomes / genetic material [1]",
            ],
            commonError:
              "Saying the cell membrane 'supports the cell' — that is the cell wall's job; the membrane controls transport.",
            difficulty: "warmup",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bq1-02",
            question: "Describe three ways in which a plant cell differs from an animal cell. [3]",
            marks: 3,
            modelAnswer:
              "A plant cell has a cellulose cell wall surrounding the cell membrane, whereas an animal cell does not. A plant cell contains chloroplasts for photosynthesis, which are absent from animal cells. A plant cell has a large permanent sap vacuole, while an animal cell has no permanent vacuole (only small temporary ones, if any).",
            markScheme: [
              "Cellulose cell wall present in plant / absent in animal [1]",
              "Chloroplasts present in plant / absent in animal [1]",
              "Large permanent sap vacuole present in plant / absent (or only small temporary) in animal [1]",
            ],
            commonError:
              "Writing 'plants have a nucleus but animals do not' — both have a membrane-bound nucleus.",
            difficulty: "core",
            hints: [
              "Picture a labelled plant cell next to an animal cell — what extras does the plant have?",
              "There are exactly three plant-only structures in the IGCSE specification.",
              "Think: outer wall, light-trapping organelle, large fluid-filled space.",
            ],
            strategy: "List unique features systematically",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bq1-03",
            question: "An image of a cell measures 60 mm across. The magnification of the image is ×1500. Calculate the actual diameter of the cell in micrometres (µm). Show your working. [3]",
            marks: 3,
            modelAnswer:
              "Actual size = image size / magnification = 60 mm / 1500 = 0.04 mm. Convert to µm: 0.04 mm × 1000 = 40 µm. The actual diameter of the cell is 40 µm.",
            markScheme: [
              "Correct rearrangement: Actual size = Image size / Magnification [1]",
              "Correct arithmetic: 60 / 1500 = 0.04 mm [1]",
              "Correct conversion to µm: 0.04 × 1000 = 40 µm [1]",
            ],
            commonError:
              "Leaving the answer as 0.04 with no conversion, or giving '40' without the unit µm.",
            difficulty: "core",
            hints: [
              "Magnification = Image size / Actual size — rearrange for actual size.",
              "Actual size = 60 / 1500 (in mm first).",
              "Remember 1 mm = 1000 µm — multiply your mm answer by 1000.",
            ],
            strategy: "Calculate in mm, then convert units",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Method 1: rearrange then convert",
                steps: [
                  "Magnification = Image size / Actual size",
                  "Rearrange: Actual size = Image size / Magnification",
                  "Actual size = 60 mm / 1500 = 0.04 mm",
                  "Convert: 0.04 mm × 1000 µm/mm = 40 µm",
                ],
              },
              {
                label: "Method 2: convert image to µm first",
                steps: [
                  "Convert image size: 60 mm = 60 000 µm",
                  "Actual size = 60 000 µm / 1500",
                  "60 000 / 1500 = 40 µm",
                  "Answer: 40 µm (units consistent throughout)",
                ],
              },
            ],
          },
          {
            id: "bio-cells-bq1-04",
            question: "Explain why mitochondria are described as the site of aerobic respiration, and why a muscle cell contains many of them. [3]",
            marks: 3,
            modelAnswer:
              "Aerobic respiration takes place inside the mitochondria, where glucose reacts with oxygen to release energy in the form of ATP. The folded inner membrane (cristae) provides a large surface area for the enzymes involved. A muscle cell needs a great deal of energy to contract, so it contains many mitochondria to release enough ATP to meet this high energy demand.",
            markScheme: [
              "Aerobic respiration (glucose reacting with oxygen) takes place inside the mitochondria [1]",
              "This releases energy / makes ATP (also accept: the folded inner membrane, cristae, gives a large surface area for the enzymes) [1]",
              "Muscle cells need much energy to contract, so need many mitochondria to release enough ATP [1]",
            ],
            commonError:
              "Saying mitochondria 'make energy' or 'store energy' — energy is released/transferred (as ATP), it is not created.",
            difficulty: "core",
            hints: [
              "What reaction happens inside a mitochondrion?",
              "Why does folding the inner membrane help?",
              "Link the high energy demand of muscle to the number of mitochondria.",
            ],
            strategy: "Function then link to demand",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bq1-05",
            question: "Consider a typical bacterial cell.\n(a) State two structures in the bacterial cell that are also found in plant cells. [2]\n(b) State two structures found in a plant cell that are NOT present in this bacterial cell. [2]",
            marks: 4,
            modelAnswer:
              "(a) Two structures found in both bacterial and plant cells: the cell wall and the ribosomes. (Both also have a cell membrane and cytoplasm.)\n(b) Two structures present in a plant cell but absent from the bacterial cell: a membrane-bound nucleus and chloroplasts (also acceptable: mitochondria or a permanent sap vacuole).",
            markScheme: [
              "(a) Any one of: cell wall / cell membrane / cytoplasm / ribosomes [1]",
              "(a) A second, different one of: cell wall / cell membrane / cytoplasm / ribosomes [1]",
              "(b) Any one of: membrane-bound nucleus / chloroplasts / mitochondria / permanent sap vacuole [1]",
              "(b) A second, different one of: membrane-bound nucleus / chloroplasts / mitochondria / permanent sap vacuole [1]",
            ],
            commonError:
              "Naming 'nucleus' for part (a) — bacteria have no membrane-bound nucleus, only free circular DNA.",
            difficulty: "core",
            hints: [
              "For (a): which structures do nearly all cells share?",
              "Both have a wall, a membrane, cytoplasm and ribosomes.",
              "For (b): what makes plant cells eukaryotic and able to photosynthesise?",
            ],
            strategy: "Venn diagram thinking — shared vs unique",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bq1-06",
            question: "Define the terms 'tissue' and 'organ', and give one example of each from a mammal. [4]",
            marks: 4,
            modelAnswer:
              "A tissue is a group of similar cells working together to perform a particular function; for example, muscle tissue. An organ is a structure made of two or more different tissues that work together to perform a function; for example, the heart (which contains muscle tissue, epithelial tissue and connective tissue).",
            markScheme: [
              "Tissue = group of similar cells working together / with a shared function [1]",
              "Example of tissue — e.g. muscle / epithelial / nervous tissue [1]",
              "Organ = structure of two or more different tissues working together [1]",
              "Example of organ — e.g. heart / stomach / lung / kidney [1]",
            ],
            commonError:
              "Giving 'a cell' as an example of a tissue, or defining an organ as 'a group of similar cells' (that is a tissue).",
            difficulty: "warmup",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bq1-07",
            question: "Explain how a root hair cell is adapted for the efficient absorption of water and mineral ions from the soil. [4]",
            marks: 4,
            modelAnswer:
              "The root hair cell has a long, narrow hair-like extension that greatly increases the surface area in contact with the soil, so more water and mineral ions can be absorbed at once. Water enters by osmosis through the thin cell wall and cell membrane, which offer little resistance. Mineral ions are absorbed by active transport, which requires energy from respiration, so the cell contains mitochondria. The cell has no chloroplasts because it is underground and cannot photosynthesise.",
            markScheme: [
              "Long hair-like extension increases surface area for absorption [1]",
              "Thin wall / membrane allows water to enter easily (by osmosis) [1]",
              "Mitochondria provide energy for active transport of mineral ions [1]",
              "Another correct feature, e.g. long, narrow shape reaches between soil particles / cell sap is concentrated, so water keeps entering by osmosis / no chloroplasts, as it is underground [1]",
            ],
            commonError:
              "Stating the root hair cell 'photosynthesises to make food' — it has no chloroplasts and is underground.",
            difficulty: "core",
            hints: [
              "What does the hair-like shape do to the surface area?",
              "By which process does water enter the cell?",
              "Active transport of minerals needs energy — which organelle supplies it?",
              "Why are there no chloroplasts?",
            ],
            strategy: "Structure → function for each feature",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq1-08",
            question: "A scale bar on a micrograph represents 20 µm and measures 8 mm long on the image.\n(a) Calculate the magnification of the micrograph. Show your working. [2]\n(b) A cell on the micrograph measures 24 mm across. Calculate its actual diameter in µm. [2]",
            marks: 4,
            modelAnswer:
              "(a) Convert the scale bar image length: 8 mm = 8000 µm. Magnification = image length / real length = 8000 µm / 20 µm = ×400.\n(b) Actual diameter = image size / magnification = 24 mm / 400 = 0.06 mm = 60 µm.",
            markScheme: [
              "(a) Convert scale bar: 8 mm = 8000 µm [1]",
              "(a) Magnification = 8000 / 20 = 400 [1]",
              "(b) Actual size = 24 / 400 = 0.06 mm [1]",
              "(b) Convert: 0.06 mm = 60 µm [1]",
            ],
            commonError:
              "Dividing 8 by 20 without converting units (giving 0.4), or forgetting to convert the final answer in (b) to µm.",
            difficulty: "challenge",
            hints: [
              "For (a): the scale bar gives the image length (8 mm) and the real length (20 µm).",
              "Convert 8 mm to µm before dividing: 8 mm = 8000 µm.",
              "Magnification = 8000 / 20.",
              "For (b): use that magnification — actual = image / magnification, then convert to µm.",
            ],
            strategy: "Two-step: magnification from scale bar, then apply it",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Part (a): magnification from scale bar",
                steps: [
                  "Image scale bar = 8 mm; real length = 20 µm",
                  "Convert: 8 mm = 8000 µm",
                  "Magnification = 8000 µm / 20 µm = 400",
                ],
              },
              {
                label: "Part (b): actual size of the cell",
                steps: [
                  "Actual size = Image size / Magnification",
                  "Actual size = 24 mm / 400 = 0.06 mm",
                  "Convert: 0.06 mm × 1000 = 60 µm",
                ],
              },
            ],
          },
          {
            id: "bio-cells-bq1-09",
            question: "Bacteria are described as prokaryotic cells. Explain what this means and describe two further features of a bacterial cell. [4]",
            marks: 4,
            modelAnswer:
              "Prokaryotic means the cell has no membrane-bound nucleus; instead, its genetic material is a single circular chromosome of DNA that lies free in the cytoplasm. Two further features of a bacterial cell are: it may contain one or more plasmids (small circular pieces of DNA separate from the main chromosome), and it has a cell wall made of murein (peptidoglycan) rather than cellulose. Bacterial cells also have no mitochondria or chloroplasts.",
            markScheme: [
              "Prokaryotic = no membrane-bound nucleus [1]",
              "Genetic material is a single circular chromosome / free DNA in cytoplasm [1]",
              "Further feature 1, any one of: plasmids / cell wall of murein (peptidoglycan), not cellulose / no mitochondria / no chloroplasts / smaller (70S) ribosomes / flagellum / capsule [1]",
              "Further feature 2, a different one of: plasmids / cell wall of murein (peptidoglycan), not cellulose / no mitochondria / no chloroplasts / smaller (70S) ribosomes / flagellum / capsule [1]",
            ],
            commonError:
              "Saying prokaryotes 'have no DNA' — they do have DNA, just not enclosed in a membrane-bound nucleus.",
            difficulty: "core",
            hints: [
              "What does 'pro-karyote' (before nucleus) tell you?",
              "Where is the DNA if there is no nucleus?",
              "Name a small extra piece of circular DNA bacteria can carry.",
              "What is the bacterial wall made of, compared with a plant wall?",
            ],
            strategy: "Define then add supporting features",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bq1-10",
            question: "CHALLENGE: A student writes: 'A xylem vessel is a cell, so it must be alive and contain a nucleus.' Evaluate this statement and explain how the structure of a xylem vessel suits its function. [5]",
            marks: 5,
            modelAnswer:
              "The student is incorrect. A mature xylem vessel is a dead cell: during development it loses its cytoplasm and nucleus, so it is not alive and contains no nucleus. This is actually an advantage. The end walls (cross-walls) between the cells break down, so the cells join to form one continuous hollow tube through which water can flow without obstruction. The walls are strengthened with lignin, which is waterproof and prevents the vessel from collapsing under the tension created as water is pulled up the plant. Together, these features make the xylem an efficient pathway for transporting water and dissolved mineral ions from the roots to the leaves.",
            markScheme: [
              "Student is wrong — mature xylem vessels are dead [1]",
              "They lose cytoplasm and nucleus during development [1]",
              "End walls break down to form a continuous hollow tube / unobstructed flow [1]",
              "Walls are lignified — strength / prevents collapse / waterproof [1]",
              "Adapted to transport water (and mineral ions) up the plant [1]",
            ],
            commonError:
              "Agreeing that the xylem vessel is alive, or claiming xylem 'pumps' water — water moves passively; xylem provides an open, strengthened pathway.",
            difficulty: "challenge",
            hints: [
              "Is the student's claim correct? Consider whether mature xylem is alive.",
              "What happens to the cytoplasm and nucleus as the vessel matures?",
              "Why is removing the end walls useful?",
              "What does lignin do for the walls?",
              "Finish by linking these features to the vessel's transport function.",
            ],
            strategy: "Evaluate the claim, then justify with structure → function",
            guideRef: "Specialised Cells and Their Adaptations",
          },
        ],
      },
      // ── STRUCTURED PAPER 2 ── specialised cells, organisation, calculation
      {
        id: "bio-cells-bankqa-2",
        title: "Question Bank — Structured Paper 2",
        description: "Specialised cells, levels of organisation and a scale calculation.",
        questions: [
          {
            id: "bio-cells-bq2-01",
            question: "State the function of each organelle:\n(a) Chloroplast [1]\n(b) Mitochondrion [1]\n(c) Ribosome [1]",
            marks: 3,
            modelAnswer:
              "(a) Chloroplast: the site of photosynthesis — it traps light energy using chlorophyll to make glucose.\n(b) Mitochondrion: the site of aerobic respiration — it releases energy as ATP from glucose and oxygen.\n(c) Ribosome: the site of protein synthesis — it translates mRNA to build proteins.",
            markScheme: [
              "(a) Photosynthesis / traps light energy (using chlorophyll) [1]",
              "(b) Aerobic respiration / releases energy / makes ATP from glucose and oxygen [1]",
              "(c) Protein synthesis / makes proteins [1]",
            ],
            commonError:
              "Swapping chloroplast and mitochondrion functions, or saying the ribosome 'makes energy'.",
            difficulty: "warmup",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bq2-02",
            question: "Place the following in order from the smallest to the largest level of organisation, then briefly define a 'tissue': cell, organ, organelle, organism, organ system, tissue. [4]",
            marks: 4,
            modelAnswer:
              "The order from smallest to largest is: organelle → cell → tissue → organ → organ system → organism. A tissue is a group of similar cells that work together to carry out a particular function.",
            markScheme: [
              "Organelle before cell, cell before tissue [1]",
              "Tissue before organ, organ before organ system [1]",
              "Organ system before organism (full correct order) [1]",
              "Tissue defined as a group of similar cells with a shared function [1]",
            ],
            commonError:
              "Placing 'organelle' after 'cell', or defining a tissue as 'different tissues working together' (that describes an organ).",
            difficulty: "warmup",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bq2-03",
            question: "Explain how the structure of a sperm cell is adapted to its function of reaching and fertilising an egg cell. [4]",
            marks: 4,
            modelAnswer:
              "The sperm cell has a long flagellum (tail) that beats to propel the cell, allowing it to swim towards the egg. The midpiece is packed with many mitochondria, which carry out aerobic respiration to release energy and make the ATP needed to power the flagellum. The head is streamlined to reduce resistance while swimming, and it contains an acrosome with digestive enzymes that break down the outer layer of the egg so the sperm can enter and fertilise it.",
            markScheme: [
              "Flagellum / tail — for swimming / propulsion towards the egg [1]",
              "Many mitochondria — release energy / make ATP for movement (aerobic respiration) [1]",
              "Streamlined head — reduces resistance / aids swimming; OR haploid nucleus — so the fertilised egg gets the full number of chromosomes [1]",
              "Acrosome contains enzymes — digest / break down egg coat to allow entry [1]",
            ],
            commonError:
              "Describing the midpiece as 'containing chloroplasts' — sperm use mitochondria, not chloroplasts.",
            difficulty: "core",
            hints: [
              "The sperm must do two things: swim to the egg and get inside it.",
              "Which structure provides propulsion, and which organelle powers it?",
              "How does the head shape help it swim?",
              "What at the tip of the head helps it enter the egg?",
            ],
            strategy: "Structure → function for each adaptation",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq2-04",
            question: "A photograph of a plant cell is taken. The actual length of the cell is 80 µm. In the photograph it measures 56 mm long.\n(a) Calculate the magnification of the photograph. Show your working. [3]\n(b) State one reason why it is important to express both measurements in the same unit before calculating. [1]",
            marks: 4,
            modelAnswer:
              "(a) Convert the actual size to mm (or the image to µm). Image = 56 mm = 56 000 µm. Magnification = image size / actual size = 56 000 µm / 80 µm = ×700.\n(b) Magnification is a ratio with no units, so it is only correct when the image size and actual size are measured in the same unit; otherwise the answer would be wrong by a factor of 1000.",
            markScheme: [
              "(a) Convert to same unit: 56 mm = 56 000 µm (or 80 µm = 0.08 mm) [1]",
              "(a) Magnification = image / actual = 56 000 / 80 [1]",
              "(a) Magnification = ×700 [1]",
              "(b) Magnification is a ratio / has no units, so units must match or the answer is out by ×1000 [1]",
            ],
            commonError:
              "Dividing 56 by 80 without converting (giving 0.7) — units must be made the same first.",
            difficulty: "core",
            hints: [
              "Magnification = Image size / Actual size — make units match first.",
              "Convert 56 mm to µm (× 1000) or 80 µm to mm.",
              "56 000 / 80 = 700.",
              "For (b): think about why a ratio needs the same units top and bottom.",
            ],
            strategy: "Convert, divide, then justify",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Method: convert image to µm",
                steps: [
                  "Image size = 56 mm = 56 × 1000 = 56 000 µm",
                  "Magnification = Image size / Actual size",
                  "Magnification = 56 000 µm / 80 µm",
                  "Magnification = ×700",
                ],
              },
            ],
          },
          {
            id: "bio-cells-bq2-05",
            question: "Explain how a red blood cell and a ciliated epithelial cell are each adapted to their functions. Give two adaptations of each. [4]",
            marks: 4,
            modelAnswer:
              "A red blood cell has a biconcave disc shape that gives it a large surface area for the diffusion of oxygen, and it has no nucleus, leaving more room for haemoglobin to carry oxygen. A ciliated epithelial cell has many cilia on its surface that beat to sweep mucus (and trapped particles) away from the lungs, and it contains many mitochondria to supply the ATP energy needed to power this continuous beating.",
            markScheme: [
              "Red blood cell: biconcave shape — large surface area for oxygen diffusion [1]",
              "Red blood cell: no nucleus — more space for haemoglobin/oxygen [1]",
              "Ciliated cell: cilia beat to move mucus / trapped particles [1]",
              "Ciliated cell: many mitochondria — provide ATP for cilia movement [1]",
            ],
            commonError:
              "Saying the red blood cell 'has no nucleus so it can divide faster' — in fact it cannot divide; the benefit is more space for haemoglobin.",
            difficulty: "core",
            hints: [
              "Red blood cell: link its shape and its missing nucleus to carrying oxygen.",
              "Ciliated cell: what do the cilia do, and what powers them?",
              "Give two clear adaptations for each cell.",
            ],
            strategy: "Two adaptations each, structure → function",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq2-06",
            question: "Describe the levels of organisation in a flowering plant, from the cell level to the organism level, giving a named example at each level. [5]",
            marks: 5,
            modelAnswer:
              "At the cell level, a palisade mesophyll cell is a specialised plant cell adapted for photosynthesis. Many similar palisade cells together form palisade mesophyll tissue. This tissue, along with other tissues such as spongy mesophyll, epidermis, xylem and phloem, makes up the leaf, which is an organ. The leaf works with other organs such as the stem and buds to form the shoot system, an organ system. Finally, all the organ systems together form the whole plant — the organism, for example a sunflower.",
            markScheme: [
              "Cell — named, e.g. palisade mesophyll cell / root hair cell [1]",
              "Tissue — named, e.g. palisade mesophyll tissue / xylem tissue [1]",
              "Organ — named, e.g. leaf / root / stem [1]",
              "Organ system — named, e.g. shoot system / root system [1]",
              "Organism — a named plant / the whole plant [1]",
            ],
            commonError:
              "Calling a group of cells an 'organ' — a tissue is similar cells; an organ contains several tissue types.",
            difficulty: "core",
            hints: [
              "Start with a specific named plant cell.",
              "A tissue is a group of SIMILAR cells — name one in a leaf.",
              "An organ has several tissue types — the leaf fits.",
              "What group of organs forms a system in a plant?",
            ],
            strategy: "Build the ladder with named examples",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bq2-07",
            question: "A plant cell placed in pure water becomes firm (turgid). Using your knowledge of plant cell structure, explain why the cell becomes firm but does not burst. [4]",
            marks: 4,
            modelAnswer:
              "Water enters the cell by osmosis and collects in the permanent sap vacuole, which swells and pushes the cytoplasm and cell membrane outward against the cell wall. This builds up turgor pressure inside the cell, making it firm (turgid). The cell does not burst because it is surrounded by a strong, rigid cellulose cell wall, which resists the outward pressure and prevents the membrane from rupturing.",
            markScheme: [
              "Water enters by osmosis [1]",
              "Water collects in the vacuole, which swells [1]",
              "This pushes the cell contents / membrane against the cell wall, raising the turgor pressure, which makes the cell firm [1]",
              "Rigid cellulose cell wall resists the pressure / stops the cell bursting [1]",
            ],
            commonError:
              "Saying the cell membrane stops the cell bursting — it is the strong cellulose cell wall that prevents bursting; the membrane alone would rupture.",
            difficulty: "core",
            hints: [
              "How does water enter the cell?",
              "Where does the water collect, and what does that do to the pressure?",
              "What is this firm state called?",
              "Which structure is strong enough to stop the cell bursting?",
            ],
            strategy: "Trace water in → pressure up → wall resists",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bq2-08",
            question: "A light microscope can magnify up to about ×1500. An electron microscope can reach about ×500 000.\n(a) Calculate how many times greater the maximum magnification of the electron microscope is than that of the light microscope. Show your working. [2]\n(b) Suggest why an electron microscope is needed to see a ribosome (about 25 nm across). [2]",
            marks: 4,
            modelAnswer:
              "(a) Ratio = 500 000 / 1500 = 333.3. The electron microscope can magnify about 333 times more than the light microscope.\n(b) A ribosome (about 25 nm) is far smaller than the wavelength of visible light (about 400–700 nm), so a light microscope cannot resolve it however much it magnifies. An electron microscope uses electrons, which have a much shorter wavelength, giving much higher resolution, so the ribosome can be seen.",
            markScheme: [
              "(a) Ratio = 500 000 / 1500 [1]",
              "(a) = 333 (accept ~333 / 330) [1]",
              "(b) Ribosome is smaller than the wavelength of visible light / light cannot resolve it [1]",
              "(b) Electrons have a shorter wavelength giving higher resolution [1]",
            ],
            commonError:
              "Confusing magnification with resolution — simply 'magnifying more' with a light microscope will not reveal a ribosome; resolution is limited by wavelength.",
            difficulty: "challenge",
            hints: [
              "For (a): divide the larger magnification by the smaller one.",
              "500 000 / 1500 ≈ 333.",
              "For (b): compare 25 nm with the wavelength of visible light (400–700 nm).",
              "Electrons have a much shorter wavelength — link this to higher resolution.",
            ],
            strategy: "Ratio first, then explain via resolution",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Part (a): ratio of magnifications",
                steps: [
                  "Ratio = electron magnification / light magnification",
                  "Ratio = 500 000 / 1500",
                  "Ratio ≈ 333 (to 3 significant figures)",
                ],
              },
            ],
          },
          {
            id: "bio-cells-bq2-09",
            question: "Compare a bacterial cell with an animal cell. Give two structures they have in common and two ways in which they differ. [4]",
            marks: 4,
            modelAnswer:
              "In common: both a bacterial cell and an animal cell have a cell membrane and ribosomes (and cytoplasm). Differences: a bacterial cell has a cell wall (made of murein) whereas an animal cell has no cell wall; and a bacterial cell has no membrane-bound nucleus (its DNA is a free circular chromosome) whereas an animal cell has a membrane-bound nucleus. Bacterial cells also lack mitochondria.",
            markScheme: [
              "In common, any one of: cell membrane / cytoplasm / ribosomes [1]",
              "In common, a second, different one of: cell membrane / cytoplasm / ribosomes [1]",
              "Difference 1, any one of: cell wall (bacterium only) / nucleus (animal cell only; the bacterium has free circular DNA) / mitochondria (animal cell only) / plasmids (bacterium only) [1]",
              "Difference 2, a different one of: cell wall (bacterium only) / nucleus (animal cell only; the bacterium has free circular DNA) / mitochondria (animal cell only) / plasmids (bacterium only) [1]",
            ],
            commonError:
              "Listing 'nucleus' as a shared structure — bacteria have no membrane-bound nucleus.",
            difficulty: "core",
            hints: [
              "What do almost all cells have in common?",
              "Cell membrane, cytoplasm and ribosomes are shared.",
              "For differences, think about the wall and the nucleus.",
              "Bacteria are prokaryotes; animal cells are eukaryotes.",
            ],
            strategy: "Two shared, two different — be specific",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bq2-10",
            question: "CHALLENGE: A diagram of an animal cell is drawn so that a mitochondrion, whose actual length is 3 µm, appears 30 mm long.\n(a) Calculate the magnification of the diagram. Show your working. [3]\n(b) On the same diagram (at the same magnification), the whole cell is drawn 200 mm wide. Calculate the actual width of the cell in µm. [3]",
            marks: 6,
            modelAnswer:
              "(a) Convert the image length: 30 mm = 30 000 µm. Magnification = image size / actual size = 30 000 µm / 3 µm = ×10 000.\n(b) Actual width = image size / magnification = 200 mm / 10 000 = 0.02 mm. Convert: 0.02 mm × 1000 = 20 µm. The actual width of the cell is 20 µm.",
            markScheme: [
              "(a) Convert image length: 30 mm = 30 000 µm [1]",
              "(a) Magnification = 30 000 / 3 [1]",
              "(a) Magnification = ×10 000 [1]",
              "(b) Actual width = image size / magnification = 200 / 10 000 [1]",
              "(b) = 0.02 mm (or converts first: 200 000 µm / 10 000) [1]",
              "(b) = 20 µm [1]",
            ],
            commonError:
              "Forgetting to convert mm to µm in (a), giving ×10 instead of ×10 000; or not converting the final answer in (b) to µm.",
            difficulty: "challenge",
            hints: [
              "For (a): both measurements must be in the same unit — convert 30 mm to µm.",
              "Magnification = 30 000 / 3.",
              "For (b): use the magnification from (a): actual = image / magnification.",
              "Convert your (b) answer from mm to µm at the end.",
            ],
            strategy: "Find magnification first, then reuse it",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Part (a): magnification of the diagram",
                steps: [
                  "Convert image length: 30 mm = 30 000 µm",
                  "Magnification = Image size / Actual size",
                  "Magnification = 30 000 µm / 3 µm = ×10 000",
                ],
              },
              {
                label: "Part (b): actual width of the cell",
                steps: [
                  "Actual width = Image size / Magnification",
                  "Actual width = 200 mm / 10 000 = 0.02 mm",
                  "Convert: 0.02 mm × 1000 = 20 µm",
                ],
              },
            ],
          },
        ],
      },
      // ── STRUCTURED PAPER 3 ── comparisons, adaptations, application
      {
        id: "bio-cells-bankqa-3",
        title: "Question Bank — Structured Paper 3",
        description: "Cell comparisons, adaptations and applied reasoning.",
        questions: [
          {
            id: "bio-cells-bq3-01",
            question: "Name the structure in a plant cell that carries out each of the following:\n(a) photosynthesis [1]\n(b) support and prevention of bursting [1]\n(c) maintaining turgor by storing cell sap [1]",
            marks: 3,
            modelAnswer:
              "(a) Chloroplast.\n(b) Cell wall (made of cellulose).\n(c) Permanent sap vacuole.",
            markScheme: [
              "(a) Chloroplast [1]",
              "(b) Cell wall / cellulose cell wall [1]",
              "(c) Permanent sap vacuole / vacuole [1]",
            ],
            commonError:
              "Naming the 'cell membrane' for support — support comes from the rigid cellulose cell wall.",
            difficulty: "warmup",
            guideRef: "Plant Cell Structure",
          },
          {
            id: "bio-cells-bq3-02",
            question: "Explain why a palisade mesophyll cell is well suited to photosynthesis. Give three points. [3]",
            marks: 3,
            modelAnswer:
              "A palisade mesophyll cell contains many chloroplasts, which absorb light and carry out photosynthesis. It is tall and column-shaped, and these cells are arranged near the upper surface of the leaf so they receive the maximum amount of light. The cell shape and arrangement also allow many chloroplasts to be exposed to the light at once, maximising the rate of photosynthesis.",
            markScheme: [
              "Many chloroplasts — to absorb light / carry out photosynthesis [1]",
              "Tall / column shape positioned near the upper surface of the leaf [1]",
              "Arrangement maximises light absorption / rate of photosynthesis; OR another correct feature, e.g. a large surface area for taking in carbon dioxide [1]",
            ],
            commonError:
              "Saying palisade cells have 'no chloroplasts' or confusing them with spongy mesophyll (whose main role is gas exchange).",
            difficulty: "core",
            hints: [
              "Which organelle does photosynthesis, and how many does this cell have?",
              "Where in the leaf are palisade cells found?",
              "How does their shape and position help capture light?",
            ],
            strategy: "Three linked structure → function points",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq3-03",
            question: "Compare a plant cell with a bacterial cell. Give two structures they share and two ways in which they differ. [4]",
            marks: 4,
            modelAnswer:
              "Shared: both a plant cell and a bacterial cell have a cell wall and ribosomes (and a cell membrane and cytoplasm). Differences: a plant cell has a membrane-bound nucleus whereas a bacterial cell has free circular DNA with no nucleus; and a plant cell has chloroplasts and mitochondria whereas a bacterial cell has neither. Also, the plant cell wall is cellulose while the bacterial wall is murein.",
            markScheme: [
              "Shared, any one of: cell wall / cell membrane / cytoplasm / ribosomes [1]",
              "Shared, a second, different one of: cell wall / cell membrane / cytoplasm / ribosomes [1]",
              "Difference 1, any one of: nucleus (plant only; the bacterium has free circular DNA) / chloroplasts (plant only) / mitochondria (plant only) / large permanent vacuole (plant only) / wall material (cellulose in plant, murein in bacterium) [1]",
              "Difference 2, a different one of: nucleus (plant only; the bacterium has free circular DNA) / chloroplasts (plant only) / mitochondria (plant only) / large permanent vacuole (plant only) / wall material (cellulose in plant, murein in bacterium) [1]",
            ],
            commonError:
              "Listing 'nucleus' as a shared structure, or forgetting that both have a cell wall (of different materials).",
            difficulty: "core",
            hints: [
              "Both have a wall — but of different materials.",
              "Ribosomes, membrane and cytoplasm are shared too.",
              "For differences, think nucleus and energy-related organelles.",
              "Plant = eukaryote; bacterium = prokaryote.",
            ],
            strategy: "Two shared, two different — be specific",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bq3-04",
            question: "The diagram of a cell is 75 mm long and the scale states the magnification is ×2500.\n(a) Calculate the actual length of the cell in micrometres. Show your working. [3]\n(b) Is this cell more likely to be a typical bacterium or a typical plant cell? Justify your answer using your result. [2]",
            marks: 5,
            modelAnswer:
              "(a) Actual length = image size / magnification = 75 mm / 2500 = 0.03 mm. Convert: 0.03 mm × 1000 = 30 µm.\n(b) The cell is about 30 µm long, which is the size of a typical plant cell (tens of micrometres). A typical bacterium is only about 1–3 µm long, far smaller than this, so the cell is more likely to be a plant cell.",
            markScheme: [
              "(a) Actual length = image size / magnification = 75 / 2500 [1]",
              "(a) = 0.03 mm (or converts first: 75 000 µm / 2500) [1]",
              "(a) = 30 µm [1]",
              "(b) States 30 µm is typical of a plant cell (tens of µm) [1]",
              "(b) Bacteria are much smaller (~1–3 µm), so it is a plant cell [1]",
            ],
            commonError:
              "Forgetting to convert mm to µm in (a); or in (b) giving no numerical comparison of the sizes.",
            difficulty: "challenge",
            hints: [
              "Actual size = Image size / Magnification.",
              "75 / 2500 = 0.03 mm, then convert to µm.",
              "Recall: a bacterium is about 1–3 µm; a plant cell is tens of µm.",
              "Compare your 30 µm answer with these typical sizes.",
            ],
            strategy: "Calculate then interpret against known sizes",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Part (a): actual length",
                steps: [
                  "Actual size = Image size / Magnification",
                  "Actual size = 75 mm / 2500 = 0.03 mm",
                  "Convert: 0.03 mm × 1000 = 30 µm",
                ],
              },
            ],
          },
          {
            id: "bio-cells-bq3-05",
            question: "Explain why disrupting the bacterial cell wall with an antibiotic can kill a bacterium without harming a human cell. [3]",
            marks: 3,
            modelAnswer:
              "The bacterial cell wall (made of murein) maintains the cell's shape and stops it bursting when water enters by osmosis. If an antibiotic disrupts the wall, the bacterium can no longer withstand the internal pressure and bursts, killing it. Human (animal) cells have no cell wall at all, so they contain no murein for the antibiotic to act on, and they are therefore unharmed.",
            markScheme: [
              "Bacterial cell wall prevents bursting / maintains shape (resists osmotic pressure) [1]",
              "Disrupting the wall causes the bacterium to burst / die [1]",
              "Human cells have no cell wall / no murein, so the antibiotic has no target [1]",
            ],
            commonError:
              "Saying the antibiotic 'cannot enter human cells' — the real reason is that human cells have no cell wall to target.",
            difficulty: "core",
            hints: [
              "What does the cell wall do for a bacterium?",
              "What happens if that wall is weakened while water keeps entering?",
              "Do human cells have a cell wall to be affected?",
            ],
            strategy: "Selective targeting reasoning",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bq3-06",
            question: "A muscle cell, a sperm cell and a ciliated epithelial cell all contain unusually large numbers of mitochondria. Explain what these three cells have in common that accounts for this. [3]",
            marks: 3,
            modelAnswer:
              "All three cells carry out processes that require a lot of energy: muscle cells must contract, sperm cells must swim using their flagellum, and ciliated epithelial cells must beat their cilia continuously. Movement of this kind needs a constant supply of ATP. Mitochondria are the site of aerobic respiration, which releases this ATP, so all three cells contain many mitochondria to meet their high energy demand.",
            markScheme: [
              "All three carry out energy-demanding movement (contraction / swimming / cilia beating) [1]",
              "Movement requires energy (ATP) [1]",
              "Mitochondria release ATP by aerobic respiration, so many are needed [1]",
            ],
            commonError:
              "Saying the cells 'store energy in mitochondria' — mitochondria release energy, they do not store it.",
            difficulty: "core",
            hints: [
              "What does each of these cells need to do that uses energy?",
              "What molecule supplies that energy?",
              "Which organelle releases it, and by what process?",
            ],
            strategy: "Find the common high-energy theme",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq3-07",
            question: "Define the term 'organ' and explain, using the heart as an example, why it is classed as an organ rather than a tissue. [3]",
            marks: 3,
            modelAnswer:
              "An organ is a structure made of two or more different tissues that work together to perform a particular function. The heart is an organ because it is built from several different tissues — for example muscle tissue (which contracts to pump blood), epithelial tissue (lining the chambers and vessels) and connective tissue — all working together to pump blood. Because it contains more than one tissue type, the heart is an organ, not a single tissue.",
            markScheme: [
              "Organ = made of two or more different tissues working together [1]",
              "Heart contains several tissue types — e.g. muscle, epithelial, connective [1]",
              "These work together to pump blood, so it is an organ not a tissue [1]",
            ],
            commonError:
              "Defining an organ as 'a group of similar cells' — that is a tissue; an organ needs different tissue types.",
            difficulty: "core",
            hints: [
              "How many tissue types must an organ contain?",
              "Name two or more tissues found in the heart.",
              "Link 'more than one tissue type' to why it counts as an organ.",
            ],
            strategy: "Define, then apply to the example",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bq3-08",
            question: "Describe how you could use a ruler and a scale bar on a micrograph to work out the real size of a structure shown on the micrograph. [4]",
            marks: 4,
            modelAnswer:
              "First, use the ruler to measure the length of the scale bar on the micrograph (in mm) and note the real length it represents (e.g. 10 µm). Convert both to the same unit and divide the measured length by the real length to find the magnification. Next, use the ruler to measure the structure of interest on the micrograph. Finally, divide that measured (image) size by the magnification to find the real size of the structure, converting units as needed.",
            markScheme: [
              "Measure the scale bar length with the ruler and note the real length it represents [1]",
              "Magnification = measured bar length / real length (same units) [1]",
              "Measure the structure of interest on the micrograph [1]",
              "Real size = measured size / magnification (convert units) [1]",
            ],
            commonError:
              "Forgetting to convert units to the same unit before dividing, or measuring the structure but not the scale bar.",
            difficulty: "core",
            hints: [
              "Start with the scale bar — it links image size to real size.",
              "Use it to find the magnification first.",
              "Then measure the structure you actually want.",
              "Divide its image size by the magnification to get the real size.",
            ],
            strategy: "Method: scale bar → magnification → real size",
            guideRef: "Magnification and Actual Size Calculations",
          },
          {
            id: "bio-cells-bq3-09",
            question: "Mature red blood cells have no nucleus, while most other body cells keep theirs. Suggest one advantage and one disadvantage to the red blood cell of having no nucleus. [2]",
            marks: 2,
            modelAnswer:
              "Advantage: losing the nucleus leaves more internal space for haemoglobin, so the cell can carry more oxygen. Disadvantage: without a nucleus (and its DNA) the cell cannot make new proteins or repair itself and cannot divide, so it has only a limited lifespan and must be replaced regularly.",
            markScheme: [
              "Advantage: more space for haemoglobin / carries more oxygen [1]",
              "Disadvantage: cannot make proteins / repair / divide, so short lifespan / must be replaced [1]",
            ],
            commonError:
              "Giving two advantages and no disadvantage — the question requires one of each.",
            difficulty: "core",
            hints: [
              "Advantage: what fills the freed-up space?",
              "Disadvantage: what does a cell need its nucleus and DNA for?",
              "Think about making proteins, repair and cell division.",
            ],
            strategy: "Weigh up benefit against cost",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq3-10",
            question: "CHALLENGE: Plasmids are used by scientists to insert useful genes into bacteria so the bacteria make a desired protein (such as insulin).\n(a) Describe what a plasmid is. [1]\n(b) Explain why a bacterium is a convenient cell in which to do this, referring to its structure. [2]\n(c) Suggest why the bacterium's ribosomes are essential for producing the insulin protein. [2]",
            marks: 5,
            modelAnswer:
              "(a) A plasmid is a small, circular piece of DNA found in bacteria, separate from the main chromosome.\n(b) A bacterium has its DNA, including plasmids, free in the cytoplasm and not enclosed in a nucleus, so a gene can be inserted into a plasmid relatively easily. Bacteria also reproduce very rapidly, so a large number of identical cells carrying the gene can be produced quickly.\n(c) Ribosomes are the site of protein synthesis. The inserted insulin gene is copied into mRNA, and the bacterial ribosomes translate this mRNA to build the insulin protein from amino acids, so without ribosomes the protein could not be made.",
            markScheme: [
              "(a) Small circular piece of DNA, separate from the main chromosome [1]",
              "(b) DNA/plasmid is free in cytoplasm (no nucleus), so gene can be inserted easily [1]",
              "(b) Bacteria reproduce rapidly, giving many cells carrying the gene [1]",
              "(c) Ribosomes are the site of protein synthesis [1]",
              "(c) They use the instructions from the inserted gene (carried by mRNA) to build the insulin protein [1]",
            ],
            commonError:
              "Confusing the plasmid (DNA carrying the instructions) with the ribosome (which builds the protein) — they have different roles.",
            difficulty: "challenge",
            hints: [
              "For (a): recall the definition of a plasmid.",
              "For (b): where is a bacterium's DNA, and how fast do bacteria reproduce?",
              "For (c): which organelle builds proteins, using the instructions in a gene?",
              "Link the inserted gene (copied into mRNA) to the ribosome that builds the protein.",
            ],
            strategy: "Gene (plasmid) → ribosome → protein chain of reasoning",
            guideRef: "Bacterial Cell Structure",
          },
        ],
      },
      // ── STRUCTURED PAPER 4 ── synoptic, multi-step, evaluation challenge
      {
        id: "bio-cells-bankqa-4",
        title: "Question Bank — Structured Paper 4",
        description: "Higher-challenge synoptic, multi-step and evaluation questions.",
        questions: [
          {
            id: "bio-cells-bq4-01",
            question: "Name the part of an animal cell described by each clue:\n(a) Site of aerobic respiration [1]\n(b) Controls what enters and leaves the cell [1]\n(c) Contains the chromosomes [1]",
            marks: 3,
            modelAnswer:
              "(a) Mitochondrion.\n(b) Cell membrane.\n(c) Nucleus.",
            markScheme: [
              "(a) Mitochondrion [1]",
              "(b) Cell membrane [1]",
              "(c) Nucleus [1]",
            ],
            commonError:
              "Writing 'cell wall' for (b) — animal cells have no cell wall; the cell membrane controls transport.",
            difficulty: "warmup",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bq4-02",
            question: "State two structures found in all cells (animal, plant and bacterial), and explain why each is essential to a living cell. [4]",
            marks: 4,
            modelAnswer:
              "All cells have a cell membrane, which is selectively permeable and controls the movement of substances into and out of the cell — essential for taking in nutrients and removing waste while keeping the cell's contents together. All cells also have ribosomes, which are the site of protein synthesis — essential because proteins (including enzymes) are needed for almost all of the cell's functions. (All cells also contain cytoplasm in which reactions occur.)",
            markScheme: [
              "First structure, any one of: cell membrane / ribosomes / cytoplasm [1]",
              "Why the first structure is essential: membrane controls what enters and leaves / ribosomes make proteins, including enzymes / cytoplasm is where chemical reactions take place [1]",
              "Second structure, a different one of: cell membrane / ribosomes / cytoplasm [1]",
              "Why the second structure is essential: membrane controls what enters and leaves / ribosomes make proteins, including enzymes / cytoplasm is where chemical reactions take place [1]",
            ],
            commonError:
              "Naming the nucleus or mitochondria as present in 'all cells' — bacteria have neither.",
            difficulty: "core",
            hints: [
              "Which structures are common to prokaryotes and eukaryotes alike?",
              "The cell membrane and ribosomes (and cytoplasm) are universal.",
              "For each, state what it does and why a cell could not function without it.",
            ],
            strategy: "Identify universal structures, then justify",
            guideRef: "Animal Cell Structure",
          },
          {
            id: "bio-cells-bq4-03",
            question: "CHALLENGE: A student measures a scale bar on a micrograph. The scale bar represents 5 µm and is 25 mm long on the image. A mitochondrion on the same micrograph is 10 mm long.\n(a) Calculate the magnification of the micrograph. Show your working. [2]\n(b) Calculate the actual length of the mitochondrion in µm. Show your working. [3]",
            marks: 5,
            modelAnswer:
              "(a) Convert the scale bar image length: 25 mm = 25 000 µm. Magnification = image length / real length = 25 000 µm / 5 µm = ×5000.\n(b) Actual length = image size / magnification = 10 mm / 5000 = 0.002 mm. Convert: 0.002 mm × 1000 = 2 µm. The mitochondrion is 2 µm long.",
            markScheme: [
              "(a) Convert scale bar: 25 mm = 25 000 µm [1]",
              "(a) Magnification = 25 000 / 5 = 5000 [1]",
              "(b) Actual length = image size / magnification = 10 / 5000 [1]",
              "(b) = 0.002 mm (or converts first: 10 000 µm / 5000) [1]",
              "(b) = 2 µm [1]",
            ],
            commonError:
              "In (a), dividing 25 by 5 without converting (giving 5 instead of 5000); in (b), not converting mm to µm.",
            difficulty: "challenge",
            hints: [
              "For (a): the scale bar gives image length (25 mm) and real length (5 µm) — convert to the same unit first.",
              "25 mm = 25 000 µm, then divide by 5.",
              "For (b): use that magnification — actual = image / magnification.",
              "Convert your (b) answer to µm at the end.",
            ],
            strategy: "Magnification from scale bar, then apply it",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Part (a): magnification",
                steps: [
                  "Image scale bar = 25 mm = 25 000 µm; real length = 5 µm",
                  "Magnification = 25 000 µm / 5 µm",
                  "Magnification = ×5000",
                ],
              },
              {
                label: "Part (b): actual length of mitochondrion",
                steps: [
                  "Actual length = Image size / Magnification",
                  "Actual length = 10 mm / 5000 = 0.002 mm",
                  "Convert: 0.002 mm × 1000 = 2 µm",
                ],
              },
            ],
          },
          {
            id: "bio-cells-bq4-04",
            question: "CHALLENGE: A newly discovered single-celled organism has a cell wall, ribosomes, a cell membrane and a single circular loop of DNA lying free in the cytoplasm, but no mitochondria and no membrane-bound nucleus.\n(a) State whether this organism is a prokaryote or a eukaryote, and give two pieces of evidence from the description. [3]\n(b) Suggest where in this cell aerobic respiration is most likely to occur, and explain why it happens there. [2]",
            marks: 5,
            modelAnswer:
              "(a) The organism is a prokaryote. The evidence is that it has no membrane-bound nucleus (its DNA is a single circular loop free in the cytoplasm) and it has no mitochondria — both are features of prokaryotic (bacterial) cells rather than eukaryotic cells.\n(b) As the cell has no mitochondria, aerobic respiration most likely takes place at the cell membrane (or on folds of the cell membrane), where the respiration enzymes can be located — this is how bacteria respire.",
            markScheme: [
              "(a) Prokaryote [1]",
              "(a) Evidence 1, any one of: no membrane-bound nucleus / a single circular loop of DNA lying free in the cytoplasm / no mitochondria [1]",
              "(a) Evidence 2, a different one of: no membrane-bound nucleus / a single circular loop of DNA lying free in the cytoplasm / no mitochondria [1]",
              "(b) Respiration occurs at the cell membrane / folds of the cell membrane [1]",
              "(b) The respiration enzymes are located on this membrane, as there are no mitochondria [1]",
            ],
            commonError:
              "Calling it a eukaryote because it 'has a cell wall' — plant and bacterial cells both have walls; the defining clue is the lack of a nucleus.",
            difficulty: "challenge",
            hints: [
              "Which features tell you whether a cell has a true nucleus?",
              "Free circular DNA and no nucleus point to one of the two groups.",
              "Prokaryotes also lack mitochondria.",
              "For (b): if respiration enzymes are not in mitochondria, where else could they sit?",
            ],
            strategy: "Classify from defining features, then reason about function",
            guideRef: "Bacterial Cell Structure",
          },
          {
            id: "bio-cells-bq4-05",
            question: "Explain fully how the structure of a xylem vessel is adapted to transport water up a plant. [4]",
            marks: 4,
            modelAnswer:
              "A xylem vessel is a dead cell that has lost its cytoplasm and nucleus, leaving a hollow space. The end walls between neighbouring cells break down so that the cells join end to end to form a long, continuous tube through which water can flow without obstruction. The walls are thickened and strengthened with lignin, which is waterproof (so the water stays in the tube) and prevents the vessel from collapsing inwards under the tension created as water is pulled upwards. Together these adaptations make the xylem an efficient pathway for carrying water and dissolved mineral ions from the roots up to the leaves.",
            markScheme: [
              "Dead, hollow cell with no cytoplasm/nucleus — provides a clear space for water [1]",
              "End walls broken down — forms a continuous tube / unobstructed flow [1]",
              "Walls thickened with lignin — strong / do not collapse inwards [1]",
              "Lignin is waterproof, so water stays in the tube; OR another correct feature, e.g. pits let water pass sideways between vessels [1]",
            ],
            commonError:
              "Saying the xylem 'pumps' water — water is pulled up passively; xylem provides a strengthened, open pathway.",
            difficulty: "core",
            hints: [
              "Why is being a dead, hollow cell useful here?",
              "What happens to the end walls between vessel cells?",
              "What does lignin add to the walls?",
              "Link these to the job of moving water upward.",
            ],
            strategy: "Each feature → its transport benefit",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq4-06",
            question: "A student writes: 'In the levels of organisation, a cell is bigger than a tissue because a tissue is just part of a cell.' Identify the error and write a corrected statement that uses the terms cell, tissue and organ correctly. [3]",
            marks: 3,
            modelAnswer:
              "The student has the hierarchy reversed. A tissue is not part of a cell; rather, a cell is the smaller unit and a tissue is made of many similar cells. A corrected statement is: a cell is the basic unit of life; a group of similar cells working together forms a tissue; and two or more different tissues working together form an organ. So the order of increasing size is cell → tissue → organ.",
            markScheme: [
              "Identifies the error: the order is reversed / a tissue is not part of a cell [1]",
              "States a cell is smaller; a tissue is made of many similar cells [1]",
              "Correct relationship: cell → tissue → organ (tissues form organs) [1]",
            ],
            commonError:
              "Just stating the correct order without explaining that a tissue is built FROM cells (not the reverse).",
            difficulty: "core",
            hints: [
              "Is a tissue part of a cell, or a cell part of a tissue?",
              "Which is the smaller unit?",
              "State the correct order: cell → tissue → organ.",
            ],
            strategy: "Spot the reversal, then restate correctly",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bq4-07",
            question: "CHALLENGE: The approximate sizes of three structures are: a ribosome (25 nm), a mitochondrion (2 µm) and a typical animal cell (20 µm).\n(a) Convert all three sizes to nanometres (nm). [2]\n(b) How many times larger is the animal cell than the ribosome? Show your working. [2]",
            marks: 4,
            modelAnswer:
              "(a) Ribosome = 25 nm. Mitochondrion = 2 µm = 2 × 1000 = 2000 nm. Animal cell = 20 µm = 20 × 1000 = 20 000 nm.\n(b) Ratio = animal cell size / ribosome size = 20 000 nm / 25 nm = 800. The animal cell is about 800 times larger than the ribosome.",
            markScheme: [
              "(a) Mitochondrion = 2000 nm [1]",
              "(a) Animal cell = 20 000 nm (ribosome stays 25 nm) [1]",
              "(b) Ratio = 20 000 / 25 [1]",
              "(b) = 800 [1]",
            ],
            commonError:
              "Mixing units when finding the ratio — both values must be in nm (or both in µm) before dividing.",
            difficulty: "challenge",
            hints: [
              "Recall: 1 µm = 1000 nm.",
              "Convert the mitochondrion and the cell from µm to nm.",
              "For (b), divide the cell size by the ribosome size, both in nm.",
              "20 000 / 25 = 800.",
            ],
            strategy: "Convert to a common unit, then take the ratio",
            guideRef: "Magnification and Actual Size Calculations",
            solutions: [
              {
                label: "Part (a): convert µm to nm (× 1000)",
                steps: [
                  "Ribosome = 25 nm (already in nm)",
                  "Mitochondrion = 2 µm × 1000 = 2000 nm",
                  "Animal cell = 20 µm × 1000 = 20 000 nm",
                ],
              },
              {
                label: "Part (b): size ratio",
                steps: [
                  "Ratio = animal cell / ribosome (same unit)",
                  "Ratio = 20 000 nm / 25 nm",
                  "Ratio = 800 times larger",
                ],
              },
            ],
          },
          {
            id: "bio-cells-bq4-08",
            question: "Both an egg cell and a sperm cell are specialised sex cells, yet they have very different structures. Describe two ways their structures differ, and explain how each difference relates to its function. [4]",
            marks: 4,
            modelAnswer:
              "Firstly, the sperm cell is small and has a flagellum (tail) for swimming, whereas the egg cell is large and has no means of swimming. This is because the sperm must travel to reach the egg, while the egg is moved passively along the oviduct. Secondly, the egg cell contains a large store of nutrients (food reserves) in its cytoplasm to nourish the developing embryo after fertilisation, whereas the sperm cell carries very little food and instead has many mitochondria to power its swimming. These differences reflect their roles: the sperm is adapted for movement, the egg for supplying the early embryo.",
            markScheme: [
              "Difference 1, e.g. sperm has a flagellum (tail), egg has none (accept: sperm has an acrosome / many mitochondria in a midpiece) [1]",
              "Function linked to difference 1, e.g. the sperm must travel / swim to the egg, which cannot move itself (accept: enzymes let the sperm into the egg / energy for swimming) [1]",
              "Difference 2, e.g. egg is large with a store of nutrients, sperm is small with very little [1]",
              "Function linked to difference 2, e.g. the store feeds the embryo after fertilisation [1]",
            ],
            commonError:
              "Listing differences without explaining the function, e.g. 'sperm has a tail, egg is big' with no reasoning.",
            difficulty: "core",
            hints: [
              "One difference involves how each cell moves (or does not).",
              "Another involves food stores for after fertilisation.",
              "For each difference, say why that suits the cell's job.",
            ],
            strategy: "Difference → linked function, twice",
            guideRef: "Specialised Cells and Their Adaptations",
          },
          {
            id: "bio-cells-bq4-09",
            question: "Give one example, in a mammal, of each level of organisation and show how they connect: cell, tissue, organ, organ system. [4]",
            marks: 4,
            modelAnswer:
              "A muscle cell is a single specialised cell. Many muscle cells together form muscle tissue. Muscle tissue, together with other tissues such as epithelial and connective tissue, makes up the heart, which is an organ. The heart, blood vessels and blood together form the circulatory system, which is an organ system. Each level is built from the level below it.",
            markScheme: [
              "Cell — named, e.g. muscle cell [1]",
              "Tissue — named, e.g. muscle tissue (made of many muscle cells) [1]",
              "Organ — named, e.g. heart (made of several tissues) [1]",
              "Organ system — named, e.g. circulatory system (heart + vessels + blood) [1]",
            ],
            commonError:
              "Giving examples that do not connect (e.g. muscle cell, then nervous tissue, then stomach) — the levels should build on one another.",
            difficulty: "core",
            hints: [
              "Pick a cell, then a tissue made of that same kind of cell.",
              "Then an organ containing that tissue.",
              "Then a system that organ belongs to.",
              "Keep the examples connected through the levels.",
            ],
            strategy: "Build one connected chain",
            guideRef: "Levels of Organisation",
          },
          {
            id: "bio-cells-bq4-10",
            question: "CHALLENGE: Mitochondria and chloroplasts both contain their own small circular DNA and are surrounded by a double membrane.\n(a) State one feature in this description that mitochondria and chloroplasts share with bacteria. [1]\n(b) Scientists use these similarities to support the endosymbiotic theory. State, in simple terms, what this theory proposes. [2]\n(c) Suggest why an animal cell contains mitochondria but no chloroplasts. [2]",
            marks: 5,
            modelAnswer:
              "(a) They contain their own small circular DNA, just as bacteria have a circular chromosome. (The double membrane is evidence that one cell was taken inside another; a bacterial cell has a single cell membrane inside its wall.)\n(b) The endosymbiotic theory proposes that mitochondria and chloroplasts evolved from ancient free-living bacteria that were taken inside (engulfed by) a larger host cell long ago, and then survived and reproduced inside it, eventually becoming permanent organelles.\n(c) An animal cell needs mitochondria to release energy by aerobic respiration, but it does not photosynthesise to make its own food (it obtains food by eating), so it has no need for chloroplasts and therefore does not contain them.",
            markScheme: [
              "(a) Their own (small) circular DNA [1]",
              "(b) Mitochondria/chloroplasts evolved from bacteria taken inside a host cell [1]",
              "(b) They survived/reproduced inside and became permanent organelles [1]",
              "(c) Animal cells respire so need mitochondria [1]",
              "(c) Animal cells do not photosynthesise (obtain food by eating), so no chloroplasts needed [1]",
            ],
            commonError:
              "In (c), saying animal cells 'cannot have chloroplasts' rather than explaining they have no need for them because they do not photosynthesise.",
            difficulty: "challenge",
            hints: [
              "For (a): which described feature is also found in bacteria?",
              "For (b): the word 'endo' means inside — one cell taken inside another.",
              "For (c): what do chloroplasts do, and do animals do that?",
              "Animals get food by eating, not by photosynthesis.",
            ],
            strategy: "Link evidence to theory, then reason about cell needs",
            guideRef: "Bacterial Cell Structure",
          },
        ],
      },
    ],
  },
};
