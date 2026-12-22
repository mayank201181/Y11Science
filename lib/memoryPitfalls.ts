// Auto-generated high-yield Edexcel IGCSE Triple Science Memory Hooks & Examiner Pitfalls across all 37 topics.

export interface MemoryMnemonic {
  label: string;
  hook: string;
  detail: string;
}

export interface ExaminerPitfall {
  spec: string;
  wrong: string;
  verdict: string;
  why: string;
  right: string;
}

export interface RapidMarkCheck {
  q: string;
  marks: string;
  points: string[];
  hook: string;
}

export interface TopicMemoryVault {
  topicId: string;
  specCode: string;
  specRefs: string;
  epTitle: string;
  mnemonics: MemoryMnemonic[];
  pitfalls: ExaminerPitfall[];
  rapidChecks: RapidMarkCheck[];
}

export const MEMORY_PITFALLS: Record<string, TopicMemoryVault> = {
  "bio-cells": {
    "topicId": "bio-cells",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 1.1–1.4 & 2.1–2.6B",
    "epTitle": "VIP Velvet Ropes, Naked Bacterial DNA & Stem-Cell Drama",
    "mnemonics": [
      {
        "label": "Saprotrophic Fungi vs Plants (1.2)",
        "hook": "🍄 Bread Mould Rule: Chitin wall + Spit-out enzymes + Store glycogen!",
        "detail": "Mucor cell wall is <strong>chitin</strong> vs plant <strong>cellulose</strong>. · Mucor has <strong>no chloroplasts</strong> and forms multinucleate <strong>hyphae/mycelium</strong>."
      },
      {
        "label": "Prokaryotes vs Viruses (1.3–1.4)",
        "hook": "💊 Antibiotics smash bacterial walls — viruses don't own walls!",
        "detail": "<em>Pneumococcus</em> is a living <strong>bacterium</strong> with a peptidoglycan wall & bacterial ribosomes targeted by antibiotics. · Influenza is a <strong>non-living virus</strong> (protein coat + RNA, no cell wall or metabolism) replicating inside host cells."
      },
      {
        "label": "Stem Cells Evaluation (2.5B–2.6B)",
        "hook": "⚖️ 1 Clinical Pro + 1 Clinical Risk + 1 Ethical Point!",
        "detail": "<strong>Embryonic</strong> differentiate into <strong>any cell type</strong> (wider treatments) vs <strong>adult</strong> (limited cell types, painful bone-marrow extraction). · Risks/ethics: embryo destruction (ethical issue), <strong>immune rejection</strong> by host, or tumour risk from rapid division."
      },
      {
        "label": "Animal Cell Structure",
        "hook": "Draw and label from memory",
        "detail": "The nucleus houses DNA and directs all cellular activities."
      },
      {
        "label": "Plant Cell Structure",
        "hook": "Plant vs animal comparison table",
        "detail": "Cell wall (cellulose) provides rigidity and prevents the cell bursting."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 1.3",
        "wrong": "Bacteria are single-celled organisms with a small nucleus and plasmids in their cytoplasm.",
        "verdict": "🚨 RED-PEN TRAP! Zero Nucleus in Bacteria!",
        "why": "Did Lactobacillus sneak into the eukaryote lounge?!",
        "right": "Prokaryotes have NO nucleus — circular DNA floats free in cytoplasm alongside plasmids."
      },
      {
        "spec": "Edexcel 4BI1 · 2.1",
        "wrong": "Starch is stored inside fungal hyphae of Mucor to fuel respiration.",
        "verdict": "🚨 FUNGI STORE GLYCOGEN, NOT STARCH!",
        "why": "Plants own the patent on starch — animals and fungi store GLYCOGEN!",
        "right": "Animals & fungi store carbohydrate as insoluble glycogen; plants store starch."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A plant cell has a nucleus but an animal cell does not.",
        "verdict": "Common Exam Slip",
        "why": "Both cell types have a membrane-bound nucleus, so this scores nothing when you are asked how they differ. It is bacteria that have no nucleus.",
        "right": "A plant cell has a cellulose cell wall, chloroplasts and a large permanent vacuole. An animal cell has none of these."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Actual length = 45 ÷ 750 = 0.06 µm",
        "verdict": "Common Exam Slip",
        "why": "The photograph (45 mm long, ×750) was measured in mm, so 45 ÷ 750 gives an answer in mm. The question asks for µm, so there is one more step: × 1000.",
        "right": "Actual length = image size ÷ magnification = 45 mm ÷ 750 = 0.06 mm. Then 0.06 mm × 1000 = 60 µm."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The midpiece of a sperm cell contains chloroplasts, which give it energy for swimming.",
        "verdict": "Common Exam Slip",
        "why": "Chloroplasts carry out photosynthesis and are not found in animal cells. The organelle that releases energy in a sperm cell is the mitochondrion.",
        "right": "The midpiece is packed with mitochondria. They release energy by aerobic respiration, and this powers the beating of the tail (flagellum)."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Mucor eats the bread by engulfing small pieces of it.",
        "verdict": "Common Exam Slip",
        "why": "Hyphae have rigid chitin walls, so they cannot engulf food. Digestion happens outside them. Give both steps: enzymes secreted out, then soluble products absorbed.",
        "right": "Mucor feeds by saprotrophic nutrition: its hyphae secrete digestive enzymes onto the bread (extracellular secretion). These break large insoluble molecules into small soluble ones, which the hyphae absorb."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain two structural differences and one nutritional difference between Mucor and a palisade plant cell.",
        "marks": "4 Marks",
        "points": [
          "Mucor cell wall is <strong>chitin</strong> vs plant <strong>cellulose</strong>.",
          "Mucor has <strong>no chloroplasts</strong> and forms multinucleate <strong>hyphae/mycelium</strong>.",
          "Mucor uses <strong>saprotrophic nutrition</strong> (secretes <strong>extracellular enzymes</strong> onto organic matter and absorbs soluble products) vs plant photosynthesis."
        ],
        "hook": "🍄 Bread Mould Rule: Chitin wall + Spit-out enzymes + Store glycogen!"
      },
      {
        "q": "Why can antibiotics kill Pneumococcus without curing influenza?",
        "marks": "3 Marks",
        "points": [
          "<em>Pneumococcus</em> is a living <strong>bacterium</strong> with a peptidoglycan wall & bacterial ribosomes targeted by antibiotics.",
          "Influenza is a <strong>non-living virus</strong> (protein coat + RNA, no cell wall or metabolism) replicating inside host cells."
        ],
        "hook": "💊 Antibiotics smash bacterial walls — viruses don't own walls!"
      },
      {
        "q": "Evaluate embryonic vs adult stem cells in medicine.",
        "marks": "4 Marks",
        "points": [
          "<strong>Embryonic</strong> differentiate into <strong>any cell type</strong> (wider treatments) vs <strong>adult</strong> (limited cell types, painful bone-marrow extraction).",
          "Risks/ethics: embryo destruction (ethical issue), <strong>immune rejection</strong> by host, or tumour risk from rapid division."
        ],
        "hook": "⚖️ 1 Clinical Pro + 1 Clinical Risk + 1 Ethical Point!"
      }
    ]
  },
  "bio-transport-cell": {
    "topicId": "bio-transport-cell",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.15–2.17",
    "epTitle": "Shrivelled Fries, Exploding RBCs & The ATP Escalator",
    "mnemonics": [
      {
        "label": "SA:V Agar Cube Practical (2.15–2.17)",
        "hook": "🧊 Bigger SA:V + Shorter Trek = Faster Diffusion!",
        "detail": "1 cm cube SA:V = <strong>6:1</strong> vs 3 cm cube SA:V = <strong>2:1</strong>. · Smaller block has <strong>larger SA:V</strong> AND <strong>shorter diffusion pathway</strong> (0.5 cm vs 1.5 cm to centre), so the acid reaches the centre sooner."
      },
      {
        "label": "Osmosis vs Active Transport (2.15)",
        "hook": "🎢 Passive water slide vs Paid ATP escalator!",
        "detail": "Substance: Osmosis = <strong>water only</strong>; Active transport = <strong>ions/sugars</strong>. · Direction: Osmosis = <strong>down water potential gradient</strong>; Active = <strong>against concentration gradient</strong>."
      },
      {
        "label": "Turgor Support in Plants (2.15)",
        "hook": "🎈 Inflated vacuoles press firm against cellulose walls!",
        "detail": "Water enters vacuole by <strong>osmosis</strong> → vacuole swells and pushes cytoplasm/membrane outward against inelastic <strong>cellulose cell wall</strong> → <strong>turgid</strong> cells support stem."
      },
      {
        "label": "Diffusion",
        "hook": "Think about probability: more particles on one side → more likely to cross toward the other side.",
        "detail": "Diffusion is the net movement of particles from high to low concentration — down the concentration gradient."
      },
      {
        "label": "Osmosis in Plant and Animal Cells",
        "hook": "Label the solution concentration and cell contents, then apply the rule: water moves from high WP to low WP.",
        "detail": "Turgid plant cells have water-filled vacuoles pressing the membrane against the rigid wall — this gives plants structural support."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.15",
        "wrong": "Osmosis is the movement of glucose molecules from dilute to concentrated solution across a membrane.",
        "verdict": "🚨 OSMOSIS IS WATER ONLY!",
        "why": "Glucose doing osmosis?! Never on my planet!",
        "right": "Osmosis is the <strong>net movement of water molecules</strong> from a higher to a lower <strong>water potential</strong> through a <strong>partially permeable membrane</strong>."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The celery goes limp because the salt attracts the water and sucks it out of the cells.",
        "verdict": "Common Exam Slip",
        "why": "'Attracts' and 'sucks' earn nothing. Give the direction instead: water moves by osmosis from a higher to a lower <strong>water potential</strong> (from dilute to concentrated).",
        "right": "The salt solution has a lower <strong>water potential</strong> than the cells, so water leaves the cells by <strong>osmosis</strong>. They lose turgor (become flaccid), so the celery goes limp."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A potato cylinder goes from 4.0 g to 3.4 g, so its percentage change in mass is 15%.",
        "verdict": "Common Exam Slip",
        "why": "Work out final − initial, divide by the <strong>initial</strong> mass, and keep the minus sign to show a loss. A percentage lets you compare cylinders that started at different masses.",
        "right": "(3.4 − 4.0) ÷ 4.0 × 100 = <strong>−15%</strong>. The cylinder lost mass because water left its cells by osmosis."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Active transport moves substances from a high concentration to a low concentration.",
        "verdict": "Common Exam Slip",
        "why": "That is the direction for diffusion, which is passive. Active transport goes the other way, against the gradient, which is why it needs energy.",
        "right": "Active transport moves substances <strong>against the concentration gradient</strong>, from a low to a high concentration, using <strong>energy (ATP) from respiration</strong>."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Diffusion is when particles move from a low concentration to a high concentration.",
        "verdict": "Common Exam Slip",
        "why": "That is backwards. It is also good practice to say <strong>net</strong> movement: particles move randomly in every direction, but more of them go from high to low than from low to high.",
        "right": "Diffusion is the <strong>net movement</strong> of particles from a higher to a lower concentration, <strong>down the concentration gradient</strong>. It is passive, so the cell supplies no energy."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Concentration gradient, temperature, surface area and distance all affect diffusion, and more of any of them makes it faster.",
        "verdict": "Common Exam Slip",
        "why": "Naming a factor is not enough: say which way it changes the rate. Distance is the odd one out, because a longer distance makes diffusion slower.",
        "right": "Diffusion is faster with a <strong>steeper</strong> concentration gradient, a <strong>higher</strong> temperature, a <strong>larger</strong> surface area and a <strong>shorter</strong> diffusion distance."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain why HCl decolourises a 1 cm pink agar cube much faster than a 3 cm cube.",
        "marks": "4 Marks",
        "points": [
          "1 cm cube SA:V = <strong>6:1</strong> vs 3 cm cube SA:V = <strong>2:1</strong>.",
          "Smaller block has <strong>larger SA:V</strong> AND <strong>shorter diffusion pathway</strong> (0.5 cm vs 1.5 cm to centre), so the acid reaches the centre sooner."
        ],
        "hook": "🧊 Bigger SA:V + Shorter Trek = Faster Diffusion!"
      },
      {
        "q": "Contrast osmosis and active transport across four features.",
        "marks": "4 Marks",
        "points": [
          "Substance: Osmosis = <strong>water only</strong>; Active transport = <strong>ions/sugars</strong>.",
          "Direction: Osmosis = <strong>down water potential gradient</strong>; Active = <strong>against concentration gradient</strong>.",
          "Mechanism & Energy: Osmosis = passive (no ATP); Active = <strong>carrier proteins + ATP from respiration</strong>."
        ],
        "hook": "🎢 Passive water slide vs Paid ATP escalator!"
      },
      {
        "q": "Explain how osmosis keeps non-woody plant stems upright.",
        "marks": "3 Marks",
        "points": [
          "Water enters vacuole by <strong>osmosis</strong> → vacuole swells and pushes cytoplasm/membrane outward against inelastic <strong>cellulose cell wall</strong> → <strong>turgid</strong> cells support stem."
        ],
        "hook": "🎈 Inflated vacuoles press firm against cellulose walls!"
      }
    ]
  },
  "bio-molecules": {
    "topicId": "bio-molecules",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.7–2.9, 3.14, 3.16B–3.17B & 2.33B",
    "epTitle": "Boba Sugar Traps, Lilac Shakes & Flaming Crisps",
    "mnemonics": [
      {
        "label": "Complete Food Test Protocol (2.9)",
        "hook": "🎨 Only Benedict's needs the hot tub!",
        "detail": "Starch: <strong>Iodine</strong> (no heat) → <strong>blue-black</strong>. · Glucose: <strong>Benedict's + 80 °C heat</strong> → <strong>brick-red precipitate</strong>. · Protein: <strong>Biuret</strong> (no heat) → <strong>purple/lilac</strong>. · Fat: <strong>ethanol first, then cold water</strong> (no heat) → <strong>cloudy white emulsion</strong>."
      },
      {
        "label": "Calorimetry Error & Bomb Calorimeter (2.33B)",
        "hook": "🔥 Shield it, Stir it, Oxygenate it!",
        "detail": "Heat loss to air → add <strong>insulated jacket / draught shield & lid</strong>. · Incomplete combustion (soot) → supply <strong>oxygen</strong> and relight food if flame goes out."
      },
      {
        "label": "Monomers & Elements (2.7–2.8)",
        "hook": "🧱 Of the three food molecules, only proteins invite nitrogen to the party!",
        "detail": "Carbohydrates (C, H, O): simple sugars (glucose). · Proteins (C, H, O, <strong>N</strong>): amino acids."
      },
      {
        "label": "Elements in Biological Molecules",
        "hook": "List elements first, then consider ratios and proportions.",
        "detail": "Carbohydrates: C, H, O only (H:O ratio 2:1)."
      },
      {
        "label": "Small Molecules Building Large Ones",
        "hook": "Compare structure to function: what shape does the monomer arrangement create, and how does that suit its role?",
        "detail": "Condensation joins monomers and releases water; hydrolysis breaks polymers and adds water."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.9",
        "wrong": "Add Biuret solution and boil at 90 °C; protein turns brick-red.",
        "verdict": "🚨 MIXED UP BIURET & BENEDICT'S!",
        "why": "Biuret needs ZERO heat and turns PURPLE!",
        "right": "Biuret (no heat) → lilac/purple for protein; Benedict's (+ heat) → brick-red for glucose."
      },
      {
        "spec": "Edexcel 4BI1 · 2.9",
        "wrong": "To test crisps for lipid, shake with cold water first and then pour into ethanol.",
        "verdict": "🚨 BACKWARDS EMULSION ORDER!",
        "why": "Oil doesn't dissolve in water first — dissolve in ETHANOL first, THEN decant into cold water!",
        "right": "Dissolve lipid in ethanol first, then pour ethanol extract into cold water → milky-white emulsion."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Add iodine solution to the milk. If it turns blue-black, protein is present.",
        "verdict": "Common Exam Slip",
        "why": "Iodine solution tests for starch, not protein. Give the start colour as well as the end colour: Biuret goes from blue to purple, and stays blue if there is no protein.",
        "right": "Add Biuret reagent to the milk and mix, with no heating. It changes from blue to purple (lilac) if protein is present."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Starch stores energy but cellulose builds cell walls because they are made of different sugars.",
        "verdict": "Common Exam Slip",
        "why": "The sugar is the same in both. How the glucose units are joined sets the shape of the chain, and the shape sets the job.",
        "right": "Both are made of glucose. Starch chains coil and branch into a compact, insoluble store; cellulose chains are straight and line up as strong fibres held by hydrogen bonds."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The stored juice needed 20 drops instead of 8, so it contains no vitamin C.",
        "verdict": "Common Exam Slip",
        "why": "The more concentrated the vitamin C, the fewer drops it takes. A juice with none would never turn the DCPIP colourless. (The DCPIP test is an extra: 4BI1 2.9 names only glucose, starch, protein and fat.)",
        "right": "The stored juice did decolourise the DCPIP, so it still contains vitamin C, but at a lower concentration than fresh juice, because more drops were needed."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Carbohydrates contain carbon, hydrogen, oxygen and nitrogen. Proteins contain carbon, hydrogen and oxygen.",
        "verdict": "Common Exam Slip",
        "why": "That is the wrong way round: nitrogen is the element that sets proteins apart from carbohydrates and lipids.",
        "right": "Carbohydrates: carbon, hydrogen and oxygen only. Proteins: carbon, hydrogen, oxygen and nitrogen (most contain sulfur too)."
      }
    ],
    "rapidChecks": [
      {
        "q": "Give reagents, heating rules, and positive results for starch, glucose, protein, and lipid.",
        "marks": "4 Marks",
        "points": [
          "Starch: <strong>Iodine</strong> (no heat) → <strong>blue-black</strong>.",
          "Glucose: <strong>Benedict's + 80 °C heat</strong> → <strong>brick-red precipitate</strong>.",
          "Protein: <strong>Biuret</strong> (no heat) → <strong>purple/lilac</strong>.",
          "Lipid: shake with <strong>ethanol first</strong>, then pour into <strong>cold water</strong> (no heat) → <strong>cloudy white emulsion</strong>."
        ],
        "hook": "🎨 Only Benedict's needs the hot tub!"
      },
      {
        "q": "Explain any two sources of inaccuracy in test-tube food calorimetry and how to reduce each (1 mark for each source, 1 mark for each fix).",
        "marks": "4 Marks",
        "points": [
          "Heat loss to air → add <strong>insulated jacket / draught shield & lid</strong>.",
          "Incomplete combustion (soot) → supply <strong>oxygen</strong> and relight food if flame goes out.",
          "Uneven water temp → <strong>stir water</strong> before reading thermometer."
        ],
        "hook": "🔥 Shield it, Stir it, Oxygenate it!"
      },
      {
        "q": "State the elements and subunits of carbohydrates, proteins, and lipids.",
        "marks": "3 Marks",
        "points": [
          "Carbohydrates (C, H, O): simple sugars (glucose).",
          "Proteins (C, H, O, <strong>N</strong>): amino acids.",
          "Lipids (C, H, O): 1 glycerol + 3 fatty acids."
        ],
        "hook": "🧱 Of the three food molecules, only proteins invite nitrogen to the party!"
      }
    ]
  },
  "bio-enzymes": {
    "topicId": "bio-enzymes",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.10–2.14B",
    "epTitle": "37 °C Goldilocks, Melted Locks & The 'Dead Enzyme' Crime",
    "mnemonics": [
      {
        "label": "Rate vs Temperature Curve (2.11)",
        "hook": "🔑 Collisions up → 37 °C Peak → Active site warps!",
        "detail": "10 → 37 °C: more <strong>kinetic energy</strong> → faster molecular motion → <strong>more frequent successful collisions</strong> forming enzyme-substrate complexes. · Above 45 °C: thermal vibrations break bonds → <strong>active site changes shape irreversibly (denatures)</strong> → substrate no longer fits."
      },
      {
        "label": "Testing pH on Amylase (2.13–2.14B)",
        "hook": "🧪 Buffers vary pH; Water bath locks 37 °C!",
        "detail": "Use <strong>buffer solutions</strong> of pH 4, 6, 7, 8, 10 (independent variable). · Control temperature at 37 °C with a <strong>water bath</strong>, and control volumes/concentrations of starch & amylase."
      },
      {
        "label": "Biological Washing Powders (extension, using 2.10–2.11)",
        "hook": "👕 Dissolve stains at 35 °C — boiling ruins the active sites!",
        "detail": "Proteases digest insoluble blood/egg protein stains into <strong>soluble amino acids</strong>; lipases digest grease into fatty acids & glycerol. · 30–40 °C is near optimum (saves electricity!); 90 °C would <strong>denature</strong> the enzymes."
      },
      {
        "label": "The Lock-and-Key Model",
        "hook": "Visualise the 3D shape",
        "detail": "The active site has a precise 3D shape complementary to the substrate."
      },
      {
        "label": "Effect of Temperature on Enzyme Activity",
        "hook": "Sketch the rate–temperature curve first",
        "detail": "Rate increases with temperature up to the optimum (more kinetic energy → more collisions)."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.11",
        "wrong": "Above 60 °C the enzyme is killed so it cannot digest starch.",
        "verdict": "🚨 ZERO MARKS! Never say 'killed'!",
        "why": "Proteins do not have a pulse!",
        "right": "High temperature DENATURES the enzyme by changing the 3D shape of its active site."
      },
      {
        "spec": "Edexcel 4BI1 · 2.11",
        "wrong": "Putting amylase in a freezer at -10 °C permanently denatures its active site.",
        "verdict": "🚨 COLD NEVER DENATURES!",
        "why": "Freezing just steals kinetic energy — warm it to 37 °C and it works fine!",
        "right": "Low temperatures slow collisions reversibly; only high temp or extreme pH denatures active sites."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Amylase recognises starch and chooses to digest it, and it ignores protein.",
        "verdict": "Common Exam Slip",
        "why": "An enzyme is a molecule, so it cannot choose. The marks are for shape: use the words 'active site' and 'complementary'.",
        "right": "Amylase's active site has a shape complementary to starch, so starch fits and binds. Protein has a different shape, so it cannot bind and is not digested."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Above the optimum, the rate falls because the molecules have less kinetic energy and collide less often.",
        "verdict": "Common Exam Slip",
        "why": "Kinetic energy keeps rising with temperature, so it cannot explain the fall. Each side of the curve needs its own reason.",
        "right": "Below the optimum, more kinetic energy gives more frequent collisions. Above it, the active site changes shape (the enzyme is denatured), so the substrate no longer fits."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Amylase does not work at pH 2 because it does not like acid.",
        "verdict": "Common Exam Slip",
        "why": "Enzymes have no likes or dislikes: explain the change in shape. The enzyme that does work well at pH 2 is pepsin, in the stomach.",
        "right": "Amylase's optimum is pH 7. At pH 2 its active site changes shape (it is denatured), so starch no longer fits and no enzyme–substrate complexes form."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "An enzyme is a chemical that speeds up a reaction and is used up as it works.",
        "verdict": "Common Exam Slip",
        "why": "A catalyst is never used up. Say 'protein' and 'biological catalyst' too: 'a chemical' is too vague.",
        "right": "An enzyme is a protein that acts as a biological catalyst: it speeds up a reaction without being used up."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain why enzyme activity rises from 10 °C to 37 °C and falls sharply above 45 °C.",
        "marks": "4 Marks",
        "points": [
          "10 → 37 °C: more <strong>kinetic energy</strong> → faster molecular motion → <strong>more frequent successful collisions</strong> forming enzyme-substrate complexes.",
          "Above 45 °C: thermal vibrations break bonds → <strong>active site changes shape irreversibly (denatures)</strong> → substrate no longer fits."
        ],
        "hook": "🔑 Collisions up → 37 °C Peak → Active site warps!"
      },
      {
        "q": "Describe how to investigate the effect of pH on amylase activity validly.",
        "marks": "4 Marks",
        "points": [
          "Use <strong>buffer solutions</strong> of pH 4, 6, 7, 8, 10 (independent variable).",
          "Control temperature at 37 °C with a <strong>water bath</strong>, and control volumes/concentrations of starch & amylase.",
          "Sample every 15–30 s onto iodine tile until iodine stays yellow-brown; repeat & calculate mean rate = 1/t."
        ],
        "hook": "🧪 Buffers vary pH; Water bath locks 37 °C!"
      },
      {
        "q": "Why do biological washing powders contain proteases & lipases and work best at 30–40 °C rather than 90 °C?",
        "marks": "3 Marks",
        "points": [
          "Proteases digest insoluble blood/egg protein stains into <strong>soluble amino acids</strong>; lipases digest grease into fatty acids & glycerol.",
          "30–40 °C is near optimum (saves electricity!); 90 °C would <strong>denature</strong> the enzymes."
        ],
        "hook": "👕 Dissolve stains at 35 °C — boiling ruins the active sites!"
      }
    ]
  },
  "bio-plant-nutrition": {
    "topicId": "bio-plant-nutrition",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.18–2.23 & 2.40B–2.44B",
    "epTitle": "Solar Panel Leaves, Foil Tan-Lines & Purple Indicator Drama",
    "mnemonics": [
      {
        "label": "Leaf Adaptations (2.21)",
        "hook": "🌿 Waterproof top + Clear window + Solar palisade + Airy sponge!",
        "detail": "<strong>Waxy cuticle</strong>: reduces water loss by evaporation. · <strong>Upper epidermis</strong>: transparent to let light reach <strong>palisade cells</strong> packed vertically with chloroplasts. · <strong>Spongy mesophyll</strong>: large air spaces for rapid CO₂/O₂ diffusion."
      },
      {
        "label": "Nitrate vs Magnesium Ions (2.22)",
        "hook": "🧪 Nitrate = Tall Protein; Magnesium = Green Chlorophyll!",
        "detail": "<strong>NO₃⁻</strong>: source of nitrogen to make <strong>amino acids & proteins</strong> for growth (deficiency = stunted growth). · <strong>Mg²⁺</strong>: component of <strong>chlorophyll</strong> (deficiency = yellow chlorosis, less light absorbed)."
      },
      {
        "label": "Pondweed Gas Volume Precision (2.23)",
        "hook": "🫧 Bubbles vary in size — measure cm³ in a syringe!",
        "detail": "Bubbles have <strong>different sizes/volumes</strong>, and fast streams are easy to miscount; measuring <strong>volume of gas (cm³) per minute</strong> is accurate and precise."
      },
      {
        "label": "The Photosynthesis Equation",
        "hook": "6 – 6 – 1 – 6: six CO₂ + six H₂O → one glucose + six O₂",
        "detail": "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Light and chlorophyll go above or below the arrow: they are conditions, not reactants."
      },
      {
        "label": "Leaf Structure and Adaptations",
        "hook": "draw a diagram",
        "detail": "From the top down: waxy cuticle, upper epidermis, palisade mesophyll, spongy mesophyll, lower epidermis with stomata. Draw and label the layers in that order."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.44B",
        "wrong": "In bright sunlight a leaf stops respiring and only carries out photosynthesis.",
        "verdict": "🚨 RESPIRATION NEVER STOPS!",
        "why": "Living cells respire 24/7 — photosynthesis just goes faster in bright light!",
        "right": "Respiration is continuous; in bright light photosynthesis rate > respiration rate."
      },
      {
        "spec": "Edexcel 4BI1 · 2.22",
        "wrong": "Plants need nitrate ions to make chlorophyll and magnesium ions to make proteins.",
        "verdict": "🚨 MAGNESIUM MAKES CHLOROPHYLL!",
        "why": "The two jobs are swapped. A shortage of either ion turns older leaves yellow, so look for stunted growth as well: that points to nitrate.",
        "right": "Magnesium ions are needed to make chlorophyll (shortage: yellow leaves). Nitrate ions are needed to make amino acids and proteins (shortage: stunted growth, yellow older leaves)."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The waxy cuticle prevents all water loss from the leaf.",
        "verdict": "Common Exam Slip",
        "why": "Question: Explain why a leaf has a waxy cuticle on its upper surface but stomata mainly on its lower surface. [4] Write 'reduces', never 'prevents', and say why the underside helps.",
        "right": "The cuticle is waterproof, so it reduces water loss, and transparent, so light reaches the palisade cells. Stomata are on the cooler, shaded underside, so less water evaporates there."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The line goes flat because the plant is tired, or because it has used up all the light.",
        "verdict": "Common Exam Slip",
        "why": "Question: Pondweed gives 40 bubbles per minute with the lamp at 20 cm, and still 40 at 10 cm. Explain why. [2] Light is never used up: on a plateau, more of the factor on the x-axis makes no difference.",
        "right": "Light is no longer the limiting factor, so more light has no effect. Another factor, such as carbon dioxide concentration or temperature, is now limiting the rate."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A shortage of nitrate or of magnesium has the same effect: the leaves turn yellow.",
        "verdict": "Common Exam Slip",
        "why": "Question: Compare the deficiency symptoms and causes of nitrate and magnesium ions. [6] No nitrate → no proteins → no growth. No magnesium → no chlorophyll → no green colour.",
        "right": "No nitrate: too few amino acids and proteins, so stunted growth and yellow older leaves. No magnesium: too little chlorophyll, so yellow leaves, less photosynthesis, but less stunting."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "carbon dioxide + water + chlorophyll → glucose + oxygen",
        "verdict": "Common Exam Slip",
        "why": "Question: State the word equation for photosynthesis and name the two conditions needed for it to occur. [3] Chlorophyll is not used up, so it is a condition, not a reactant. Glucose and oxygen are products, so they never go on the left.",
        "right": "carbon dioxide + water → glucose + oxygen. The two conditions, light and chlorophyll, go above or below the arrow."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain how the palisade mesophyll, spongy mesophyll, upper epidermis and waxy cuticle adapt a leaf for photosynthesis.",
        "marks": "4 Marks",
        "points": [
          "<strong>Waxy cuticle</strong>: reduces water loss by evaporation.",
          "<strong>Upper epidermis</strong>: transparent to let light reach <strong>palisade cells</strong> packed vertically with chloroplasts.",
          "<strong>Spongy mesophyll</strong>: large air spaces for rapid CO₂/O₂ diffusion to/from stomata."
        ],
        "hook": "🌿 Waterproof top + Clear window + Solar palisade + Airy sponge!"
      },
      {
        "q": "Explain the role and deficiency symptom of NO3- and Mg2+ in plants.",
        "marks": "4 Marks",
        "points": [
          "<strong>NO₃⁻</strong>: source of nitrogen to make <strong>amino acids & proteins</strong> for growth (deficiency = stunted growth).",
          "<strong>Mg²⁺</strong>: component of <strong>chlorophyll</strong> (deficiency = yellow chlorosis, less light absorbed)."
        ],
        "hook": "🧪 Nitrate = Tall Protein; Magnesium = Green Chlorophyll!"
      },
      {
        "q": "In pondweed rate experiments, why is collecting O2 in a gas syringe or inverted measuring cylinder better than counting bubbles?",
        "marks": "3 Marks",
        "points": [
          "Bubbles have <strong>different sizes/volumes</strong>, and fast streams are easy to miscount; measuring <strong>volume of gas (cm³) per minute</strong> is accurate and precise."
        ],
        "hook": "🫧 Bubbles vary in size — measure cm³ in a syringe!"
      }
    ]
  },
  "bio-human-nutrition": {
    "topicId": "bio-human-nutrition",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.24–2.33B",
    "epTitle": "Bile Emulsifier Soap, Peristalsis Wave & Villi Carpet",
    "mnemonics": [
      {
        "label": "Origin & Dual Role of Bile (2.30–2.31)",
        "hook": "🧼 Liver makes dish-soap bile: Neutralise acid + Emulsify grease!",
        "detail": "Produced in <strong>liver</strong>, stored in <strong>gall bladder</strong>. · 1) Alkaline — <strong>neutralises stomach HCl</strong> to provide optimum alkaline pH for pancreatic enzymes. · 2) <strong>Emulsifies lipids</strong> into tiny droplets → bigger surface area for lipase."
      },
      {
        "label": "Adaptations of the Small Intestine (2.32)",
        "hook": "🖐️ Long + Microvilli + 1-Cell Thin + Capillaries & Lacteal!",
        "detail": "Very long + folded + <strong>villi & microvilli</strong> → huge surface area. · <strong>One-cell-thick</strong> wall → short diffusion path."
      },
      {
        "label": "Starch-to-Glucose Relay (2.29)",
        "hook": "✂️ Amylase → Maltose; Maltase → Glucose!",
        "detail": "<strong>Amylase</strong> (salivary glands & pancreas): starch → maltose. · <strong>Maltase</strong> (small intestine epithelium membrane): maltose → glucose."
      },
      {
        "label": "Balanced Diet and Nutrients",
        "hook": "Categorise by function (energy, structure, regulation) to remember which nutrient does what.",
        "detail": "A balanced diet supplies carbohydrates, fats, proteins, vitamins, minerals, fibre, and water in correct proportions."
      },
      {
        "label": "Energy Requirements",
        "hook": "When asked about factors, list them systematically: biological (age, sex, size) then lifestyle (activity, pregnancy, climate).",
        "detail": "Age, activity level, and pregnancy are major factors affecting daily energy requirements."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.31",
        "wrong": "Bile is an enzyme made in the gall bladder that chemically digests fat.",
        "verdict": "🚨 TRIPLE ERROR!",
        "why": "Made in LIVER, NOT an enzyme, physically EMULSIFIES!",
        "right": "Bile is made in the liver, stored in the gall bladder, and emulsifies lipids."
      },
      {
        "spec": "Edexcel 4BI1 · 2.25",
        "wrong": "Cellulose dietary fibre is digested in the colon to release slow-release glucose energy.",
        "verdict": "🚨 HUMANS CANNOT DIGEST CELLULOSE!",
        "why": "Your body makes no cellulase, so your own enzymes cannot digest fibre. It stays to give bulk for peristalsis!",
        "right": "Dietary fibre is indigestible in humans; provides bulk for peristalsis to prevent constipation."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Glucose is absorbed into the lacteal of the villus.",
        "verdict": "Common Exam Slip",
        "why": "Only fatty acids and glycerol go into the lacteal. For a glucose question, write about the blood capillaries.",
        "right": "Glucose (like amino acids) passes into the blood capillaries of the villus, which carry it away and keep the concentration gradient steep."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Hydrochloric acid digests the protein in the stomach.",
        "verdict": "Common Exam Slip",
        "why": "Acid is not an enzyme. Give it its two jobs: the right pH for pepsin, and killing bacteria.",
        "right": "Pepsin, a protease, digests the protein. Hydrochloric acid gives pepsin its optimum pH (about 2) and kills bacteria in the food."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Put milk, lipase and bile in one test tube and time how long the indicator takes to change colour.",
        "verdict": "Common Exam Slip",
        "why": "With only one tube you cannot tell whether the bile made any difference. Name the control and say what is in it.",
        "right": "Use two tubes that differ in one thing only: A has bile, B has the same volume of water (the control). Compare the two times."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A balanced diet contains carbohydrate, starch, glucose, protein, fat, vitamins and minerals.",
        "verdict": "Common Exam Slip",
        "why": "Starch and glucose are both carbohydrates, so listing them separately earns nothing extra. Don't leave out water and dietary fibre.",
        "right": "Carbohydrate, protein, lipid (fat), vitamins, minerals, water and dietary fibre."
      }
    ],
    "rapidChecks": [
      {
        "q": "State where bile is produced and stored, and explain both of its functions in digestion.",
        "marks": "4 Marks",
        "points": [
          "Produced in <strong>liver</strong>, stored in <strong>gall bladder</strong>.",
          "1) Alkaline — <strong>neutralises stomach HCl</strong> to provide optimum alkaline pH for pancreatic enzymes.",
          "2) <strong>Emulsifies lipids</strong> into tiny droplets, increasing surface area for faster digestion by <strong>lipase</strong>."
        ],
        "hook": "🧼 Liver makes dish-soap bile: Neutralise acid + Emulsify grease!"
      },
      {
        "q": "Explain four adaptations of the ileum for rapid absorption.",
        "marks": "4 Marks",
        "points": [
          "Very long + folded + <strong>villi & microvilli</strong> → huge surface area.",
          "<strong>One-cell-thick</strong> wall → short diffusion path.",
          "<strong>Blood capillaries</strong> maintain steep gradient (glucose/amino acids) + mitochondria for active transport.",
          "<strong>Lacteal</strong> absorbs fatty acids & glycerol."
        ],
        "hook": "🖐️ Long + Microvilli + 1-Cell Thin + Capillaries & Lacteal!"
      },
      {
        "q": "Name the two enzymes that convert starch completely into glucose (2 marks) and say where both are made (1 mark).",
        "marks": "3 Marks",
        "points": [
          "<strong>Amylase</strong> (salivary glands & pancreas): starch → maltose.",
          "<strong>Maltase</strong> (small intestine epithelium membrane): maltose → glucose."
        ],
        "hook": "✂️ Amylase → Maltose; Maltase → Glucose!"
      }
    ]
  },
  "bio-transport-plants": {
    "topicId": "bio-transport-plants",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.53–2.58B",
    "epTitle": "Dead Straw Xylem, Sugar-Courier Phloem & Potometer Bubbles",
    "mnemonics": [
      {
        "label": "Xylem vs Phloem Structure & Function (2.53–2.54)",
        "hook": "🪵 Dead Lignin Straw UP vs Living Sucrose Lift UP & DOWN!",
        "detail": "Xylem = <strong>dead</strong> hollow tubes vs Phloem = <strong>living</strong> sieve tubes + companion cells. · Xylem has <strong>lignin</strong> rings & no end walls vs Phloem has perforated <strong>sieve plates</strong>."
      },
      {
        "label": "Potometer Precautions (2.58B) & Xerophytes (extension)",
        "hook": "🌵 Spines + Wax + Sunken Stomata Pits!",
        "detail": "Potometer: cut stem <strong>underwater</strong> (no airlock in xylem) + seal joints <strong>airtight</strong>. · Desert xerophytes: leaves reduced to <strong>spines</strong> (small SA), <strong>thick waxy cuticle</strong>, <strong>fewer stomata</strong>, and <strong>sunken stomata</strong> that trap humid air."
      },
      {
        "label": "Stomatal Distribution & Guard Cells (2.43B & 2.57B)",
        "hook": "🌿 Shaded Underside + Night Lock = Zero Wasted Water!",
        "detail": "Lower epidermis is <strong>cooler / shaded from direct sun</strong> → reduces rate of evaporation & water loss by transpiration. · At night no light for photosynthesis → CO₂ not needed → <strong>guard cells become flaccid and close stomata</strong> to conserve water and prevent wilting."
      },
      {
        "label": "Xylem and Phloem — Structure and Function",
        "hook": "Draw a diagram",
        "detail": "Xylem carries water and mineral ions upward only; vessels are dead, hollow and lignified."
      },
      {
        "label": "Transpiration — Loss of Water Vapour",
        "hook": "Cause-and-effect chain",
        "detail": "Transpiration = loss of water vapour from leaves mainly through stomata by evaporation then diffusion."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.57B",
        "wrong": "Wind slows transpiration down by cooling the stomata shut.",
        "verdict": "🚨 WIND SPEEDS TRANSPIRATION UP!",
        "why": "Wind blows moist boundary air away, steepening the diffusion gradient!",
        "right": "Higher wind speed removes humid air around stomata, maintaining a steep concentration gradient and INCREASING transpiration."
      },
      {
        "spec": "Edexcel 4BI1 · 2.55B",
        "wrong": "Root hair cells contain many chloroplasts to make ATP for active transport of nitrates.",
        "verdict": "🚨 UNDERGROUND = ZERO CHLOROPLASTS!",
        "why": "Mitochondria make ATP underground — chloroplasts would sit in pitch darkness!",
        "right": "Root hair cells have NO chloroplasts and MANY mitochondria for aerobic respiration."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Water moves from the soil into the root hair cell by diffusion.",
        "verdict": "Common Exam Slip",
        "why": "Name osmosis and say which side has the lower water potential. The water then passes from cell to cell across the cortex and into the xylem.",
        "right": "Water enters the root hair cell by osmosis, down a water potential gradient, because the cell sap has a lower water potential than the soil water."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Rate of water uptake = π × 0.6² × 15 = 17.0 mm³",
        "verdict": "Common Exam Slip",
        "why": "The bubble moved 15 mm in 5 minutes in a tube of radius 0.6 mm. π × r² × distance gives a volume; divide by the time to get a rate. To explain slower uptake in humid air, name the smaller water vapour concentration gradient.",
        "right": "Volume = π × 0.6² × 15 = 17.0 mm³, so rate = 17.0 ÷ 5 = 3.4 mm³ min⁻¹"
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Guard cells pump water out to close the stomata.",
        "verdict": "Common Exam Slip",
        "why": "Water is never pumped by active transport. On a hot, dry, windy afternoon transpiration is faster than water uptake, so cells lose turgor and the plant wilts.",
        "right": "Guard cells lose water by osmosis and become flaccid, so the stomata close and less water vapour diffuses out."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Xylem vessels are living tubes with sieve plates; phloem sieve tubes are dead and lignified.",
        "verdict": "Common Exam Slip",
        "why": "When a question asks for structural differences, describe what each tube is made of. What it carries, or in which direction, earns nothing.",
        "right": "Xylem vessels are dead, lignified and have no end walls; phloem sieve tubes are living, not lignified and have sieve plates."
      }
    ],
    "rapidChecks": [
      {
        "q": "Give four differences between xylem vessels and phloem tissue.",
        "marks": "4 Marks",
        "points": [
          "Xylem = <strong>dead</strong> hollow tubes vs Phloem = <strong>living</strong> sieve tubes + companion cells.",
          "Xylem has <strong>lignin</strong> rings & no end walls vs Phloem has perforated <strong>sieve plates</strong>.",
          "Xylem carries <strong>water & mineral ions upward only</strong> vs Phloem carries <strong>sucrose & amino acids up & down</strong>."
        ],
        "hook": "🪵 Dead Lignin Straw UP vs Living Sucrose Lift UP & DOWN!"
      },
      {
        "q": "State two setup precautions for a potometer and two desert-plant adaptations reducing transpiration.",
        "marks": "4 Marks",
        "points": [
          "Potometer: cut stem <strong>underwater</strong> (no airlock in xylem) + seal joints <strong>airtight</strong>.",
          "Desert xerophytes: leaves reduced to <strong>spines</strong> (small SA), <strong>thick waxy cuticle</strong>, <strong>fewer stomata</strong>, and <strong>sunken stomata</strong> that trap humid air."
        ],
        "hook": "🌵 Spines + Wax + Sunken Stomata Pits!"
      },
      {
        "q": "Explain why having most stomata on the lower epidermis and closing them at night benefits a terrestrial plant.",
        "marks": "3 Marks",
        "points": [
          "Lower epidermis is <strong>cooler / shaded from direct sun</strong> → reduces rate of evaporation & water loss by transpiration.",
          "At night no light for photosynthesis → CO₂ not needed → <strong>guard cells become flaccid and close stomata</strong> to conserve water and prevent wilting."
        ],
        "hook": "🌿 Shaded Underside + Night Lock = Zero Wasted Water!"
      }
    ]
  },
  "bio-transport-animals": {
    "topicId": "bio-transport-animals",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.59–2.69",
    "epTitle": "Left-Ventricle Gym Bro, Biconcave Donuts & Memory-Cell Receipts",
    "mnemonics": [
      {
        "label": "Arteries vs Veins vs Capillaries (2.68)",
        "hook": "🩸 Elastic Hose → 1-Cell Exchange Mesh → Valved Return Pipe!",
        "detail": "<strong>Arteries</strong>: thick muscular & elastic walls + narrow lumen withstand & recoil with high-pressure pulses. · <strong>Veins</strong>: thin walls, wide lumen (low resistance) + <strong>valves</strong> prevent backflow at low pressure. · <strong>Capillaries</strong>: wall <strong>one cell thick</strong> → short diffusion distance."
      },
      {
        "label": "Blood Cells, Platelets & Plasma (2.59–2.64B)",
        "hook": "🍩 Donuts + Pac-Men + Snipers + Fibrin Net, all carried in Plasma!",
        "detail": "<strong>RBCs</strong>: biconcave, no nucleus, haemoglobin → O₂ transport. · <strong>Phagocytes</strong>: engulf & digest pathogens with enzymes. · <strong>Lymphocytes</strong>: secrete specific antibodies. · <strong>Platelets</strong>: clot wounds. · <strong>Plasma</strong>: liquid that carries them all, plus CO₂, digested food, urea, hormones & heat."
      },
      {
        "label": "Exercise & Heart Rate Control (2.66)",
        "hook": "🏃 More CO₂ → Lower Blood pH → Brain Medulla → Faster Heartbeat!",
        "detail": "Contracting muscles respire faster, releasing more <strong>CO₂ into blood</strong> (it forms a weak acid, so blood pH falls slightly). · Chemoreceptors in aorta/carotid arteries send impulses to the <strong>medulla</strong> in the brain → accelerator nerve makes the pacemaker fire faster and the ventricles contract harder, so heart rate & stroke volume rise. · <strong>Adrenaline</strong> does the same."
      },
      {
        "label": "Structure of the Heart",
        "hook": "Draw a diagram: sketch the heart from memory, label atria, ventricles, valves, and vessels before reading — then correct it.",
        "detail": "Four chambers: right atrium, right ventricle, left atrium, left ventricle."
      },
      {
        "label": "Blood Vessels: Structure and Function",
        "hook": "Mnemonic: 'Arteries Away, Veins Visit' — arteries carry blood away from the heart.",
        "detail": "Arteries: thick muscular/elastic walls, narrow lumen, no valves — high pressure, away from heart."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.69",
        "wrong": "All arteries carry oxygenated blood and all veins carry deoxygenated blood.",
        "verdict": "🚨 PULMONARY EXCEPTION TRAP!",
        "why": "Pulmonary artery carries DEOXYGENATED blood to lungs; pulmonary vein carries OXYGENATED blood back!",
        "right": "Arteries carry blood AWAY from the heart (pulmonary artery is deoxygenated); veins carry blood TO the heart."
      },
      {
        "spec": "Edexcel 4BI1 · 2.68",
        "wrong": "Capillaries have thick muscular walls to withstand high blood pressure from the aorta.",
        "verdict": "🚨 ARTERIES ARE THICK; CAPILLARIES ARE 1-CELL THIN!",
        "why": "A thick wall would make the diffusion distance far too long for rapid exchange!",
        "right": "Arteries have thick muscular/elastic walls; capillaries have permeable walls just one cell thick."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Muscles inside the heart valves pull them open and shut.",
        "verdict": "Common Exam Slip",
        "why": "Valves contain no muscle and nerves do not control them. Name the pressure difference instead. For example: pressure in the ventricle rises above pressure in the atrium, so the atrioventricular valve is pushed shut.",
        "right": "Valves are passive: a difference in blood pressure pushes them open or shut, and this stops blood flowing backwards."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Veins have thin walls because they carry deoxygenated blood.",
        "verdict": "Common Exam Slip",
        "why": "Wall thickness depends on blood pressure, not on oxygen. The pulmonary vein carries oxygenated blood and still has a thin wall.",
        "right": "Veins have thin walls because their blood is at low pressure after passing through the capillaries. Arteries need thick muscular, elastic walls to withstand high pressure from the heart."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "An athlete's heart beats more slowly at rest, so it pumps less blood each minute than an untrained person's.",
        "verdict": "Common Exam Slip",
        "why": "Cardiac output = heart rate × stroke volume. Trained runner: 50 × 105 cm³ = 5250 cm³ per minute. Untrained adult: 75 × 70 cm³ = 5250 cm³ per minute. At rest they pump the same amount.",
        "right": "Training makes the heart muscle stronger, so each beat pumps more blood (a larger stroke volume). The heart can then pump the same volume per minute with fewer beats."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "On a heart diagram, the chambers on the right of the page are the right atrium and the right ventricle.",
        "verdict": "Common Exam Slip",
        "why": "Heart diagrams are drawn as if the person is facing you, so left and right swap over. Quick check: the ventricle with the thicker wall is the left one.",
        "right": "The left atrium and left ventricle are on the right of the page and carry oxygenated blood. The right atrium and right ventricle are on the left of the page and carry deoxygenated blood."
      }
    ],
    "rapidChecks": [
      {
        "q": "Relate wall structure and lumen size to blood pressure and function in arteries, veins, and capillaries.",
        "marks": "4 Marks",
        "points": [
          "<strong>Arteries</strong>: thick muscular & elastic walls + narrow lumen withstand & recoil with high-pressure pulses.",
          "<strong>Veins</strong>: thin walls, wide lumen (low resistance) + <strong>valves</strong> prevent backflow at low pressure.",
          "<strong>Capillaries</strong>: <strong>one-cell-thick</strong> permeable wall gives a short diffusion distance; very narrow lumen slows the blood, giving time for exchange (2 marks)."
        ],
        "hook": "🩸 Elastic Hose → 1-Cell Exchange Mesh → Valved Return Pipe!"
      },
      {
        "q": "State the key adaptation and function of RBCs, phagocytes, lymphocytes, and platelets.",
        "marks": "4 Marks",
        "points": [
          "<strong>RBCs</strong>: biconcave, no nucleus, haemoglobin → O₂ transport.",
          "<strong>Phagocytes</strong>: engulf & digest pathogens with enzymes.",
          "<strong>Lymphocytes</strong>: secrete specific antibodies + form memory cells.",
          "<strong>Platelets</strong>: release chemicals that turn soluble fibrinogen → insoluble fibrin mesh, clotting wounds."
        ],
        "hook": "🍩 Donuts + Pac-Men + Snipers + Fibrin Net, all carried in Plasma!"
      },
      {
        "q": "Explain the physiological chain that increases heart rate during vigorous exercise.",
        "marks": "3 Marks",
        "points": [
          "Contracting muscles respire faster, releasing more <strong>CO₂ into blood</strong> (it forms a weak acid, so blood pH falls slightly).",
          "Chemoreceptors in aorta/carotid arteries detect this and send impulses to the <strong>medulla</strong> in the brain (1 mark) → accelerator nerve makes the pacemaker fire faster and the ventricles contract harder, so heart rate & stroke volume rise (1 mark)."
        ],
        "hook": "🏃 More CO₂ → Lower Blood pH → Brain Medulla → Faster Heartbeat!"
      }
    ]
  },
  "bio-disease-immunity": {
    "topicId": "bio-disease-immunity",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 1.3–1.4, 2.62–2.64B & 3.39",
    "epTitle": "Mosquito Uber, Mucus Escalators & Superbug Villain Origin Stories",
    "mnemonics": [
      {
        "label": "Antibiotic Resistance Natural Selection (3.39)",
        "hook": "🧬 Mutation → Antibiotic Filter → Survivors Multiply → Allele Passed!",
        "detail": "<strong>Random mutation</strong> produces an allele giving resistance to the antibiotic. · Frequent antibiotic use creates strong <strong>selection pressure</strong>, killing non-resistant bacteria."
      },
      {
        "label": "Trachea Defences & Vaccination (2.46 & 2.63B)",
        "hook": "🧹 Sticky Mucus + Beating Cilia Escalator!",
        "detail": "Goblet cells secrete <strong>mucus</strong> trapping pathogens/dust; <strong>cilia</strong> beat to sweep mucus up to throat to be swallowed into stomach HCl. · Vaccines introduce harmless pathogen <strong>antigens</strong> → lymphocytes produce antibodies + <strong>memory cells</strong> for rapid secondary response."
      },
      {
        "label": "HIV/AIDS & Opportunistic Infections (1.4 & 2.62)",
        "hook": "🦠 HIV wipes out the lymphocytes that switch ON antibody-making!",
        "detail": "HIV infects and <strong>destroys lymphocytes</strong> (helper T-cells). · Body can no longer produce sufficient <strong>specific antibodies</strong> when other pathogens invade, so infections it would normally fight off can become fatal (AIDS)."
      },
      {
        "label": "Pathogens and Transmissible Disease",
        "hook": "Classify the route before naming the disease",
        "detail": "Direct route (contact, droplets) or indirect (food or water, vectors)? Then name the pathogen group: bacterium, virus, fungus or protoctist."
      },
      {
        "label": "The Immune Response: Phagocytosis and Lymphocytes",
        "hook": "Lock-and-key analogy",
        "detail": "An antibody's binding site is complementary in shape to one antigen, like a key that fits one lock. Phagocytes need no match: they engulf any pathogen."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 3.39",
        "wrong": "Bacteria mutate because they want to survive the penicillin in the patient's blood.",
        "verdict": "🚨 TELEOLOGICAL MUTATION TRAP!",
        "why": "Bacteria don't sit around wishing for superpowers — mutations are RANDOM!",
        "right": "Mutations occur RANDOMLY; the antibiotic then selects for bacteria that already possess the resistance mutation."
      },
      {
        "spec": "Edexcel 4BI1 · 2.63B",
        "wrong": "Injecting dead cholera bacteria gives passive immunity because the bacteria are inactive.",
        "verdict": "🚨 VACCINES GIVE ACTIVE IMMUNITY!",
        "why": "Your own lymphocytes still do the work and build memory cells = ACTIVE!",
        "right": "Vaccines made from dead or weakened pathogens (or just their antigens) make the body's own lymphocytes produce antibodies and memory cells = artificial active immunity."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "White blood cells stop the inhaled pathogen from reaching the lungs.",
        "verdict": "Common Exam Slip",
        "why": "An inhaled pathogen meets mucus, cilia and stomach acid first. Phagocytes are non-specific too, but they act only on pathogens that get past these barriers.",
        "right": "Sticky mucus traps the pathogen (1). Cilia beat and sweep the mucus up to the throat (1). It is swallowed into the stomach (1), where hydrochloric acid kills the pathogen (1)."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The vaccine teaches the body about the virus, so it knows how to fight it next time.",
        "verdict": "Common Exam Slip",
        "why": "'Teaches the body' names no cell and no process. The marks are for lymphocytes, antibodies and memory cells.",
        "right": "Antigens in the vaccine make lymphocytes produce antibodies and memory cells. If the real virus enters later, the memory cells make antibodies sooner, faster and in greater quantity, so the virus is destroyed before the person becomes ill."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The second response is faster because the blood is still full of antibodies from the first infection.",
        "verdict": "Common Exam Slip",
        "why": "Antibody levels fall again after the first response. It is the memory CELLS that stay in the body and cause the fast second rise.",
        "right": "Memory cells made in the first response recognise the antigen at once, divide, and produce antibodies sooner, faster and in greater quantity."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A pathogen is a disease, such as malaria or cholera.",
        "verdict": "Common Exam Slip",
        "why": "Malaria and cholera are the diseases. Their pathogens are Plasmodium (a protoctist) and Vibrio cholerae (a bacterium).",
        "right": "A pathogen is an organism (often a microorganism) that causes disease (1)."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain step-by-step how antibiotic-resistant bacteria become common in hospitals.",
        "marks": "4 Marks",
        "points": [
          "<strong>Random mutation</strong> produces an allele giving resistance to the antibiotic.",
          "Frequent antibiotic use creates strong <strong>selection pressure</strong>, killing non-resistant bacteria.",
          "Resistant bacteria <strong>survive and reproduce</strong> without competition, <strong>passing the resistance allele</strong> to offspring."
        ],
        "hook": "🧬 Mutation → Antibiotic Filter → Survivors Multiply → Allele Passed!"
      },
      {
        "q": "Explain how goblet cells and cilia protect the lungs, and how vaccines prevent viral diseases.",
        "marks": "4 Marks",
        "points": [
          "Goblet cells secrete <strong>mucus</strong> trapping pathogens/dust; <strong>cilia</strong> beat to sweep mucus up to throat to be swallowed into stomach HCl.",
          "Vaccines introduce harmless pathogen <strong>antigens</strong> → lymphocytes produce antibodies + <strong>memory cells</strong> for rapid secondary response."
        ],
        "hook": "🧹 Sticky Mucus + Beating Cilia Escalator!"
      },
      {
        "q": "Explain how HIV leads to death from secondary infections such as tuberculosis or pneumonia.",
        "marks": "3 Marks",
        "points": [
          "HIV infects and <strong>destroys lymphocytes</strong> (helper T-cells).",
          "Body can no longer produce sufficient <strong>specific antibodies</strong> when other pathogens invade, so infections it would normally fight off can become fatal (AIDS)."
        ],
        "hook": "🦠 HIV wipes out the lymphocytes that switch ON antibody-making!"
      }
    ]
  },
  "bio-gas-respiration": {
    "topicId": "bio-gas-respiration",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.34–2.50",
    "epTitle": "Bell-Jar Lungs, Lactic-Acid Leg Burn & Fizzy Yeast Balloons",
    "mnemonics": [
      {
        "label": "Exhalation vs Inhalation (2.47)",
        "hook": "🫁 Expand Thorax = Drop Pressure; Squeeze Thorax = Push Air Out!",
        "detail": "<strong>Inhalation</strong>: external intercostals & diaphragm contract → ribs up/out, diaphragm flattens → volume increases → pressure drops below atmospheric → air in. · <strong>Exhalation</strong>: external intercostals & diaphragm relax (internal intercostals contract in forced exhalation) → ribs down/in, diaphragm domes up → volume decreases → pressure rises above atmospheric → air out."
      },
      {
        "label": "Thermos Flask Germinating Peas (2.39)",
        "hook": "🌡️ Disinfectant kills sneaky heat-making bacteria on boiled control seeds!",
        "detail": "Flask A: live peas carry out <strong>aerobic respiration</strong>, an exothermic reaction that releases <strong>heat</strong>; vacuum flask insulates against heat loss. · Flask B: boiling denatured pea enzymes (dead control); <strong>disinfectant kills bacteria/fungi</strong> on dead peas whose saprotrophic respiration would otherwise release heat!"
      },
      {
        "label": "Inhaled vs Exhaled Air Composition (2.50)",
        "hook": "😮‍💨 16% O₂ left + 4% CO₂ + Warm Steam!",
        "detail": "<strong>Lower O₂</strong> (21% → ~16%): absorbed into blood for aerobic respiration. · <strong>Higher CO₂</strong> (0.04% → ~4%): diffusing out of blood from cellular respiration."
      },
      {
        "label": "The Human Breathing System",
        "hook": "Draw and label the pathway — a simple flow diagram fixes the sequence.",
        "detail": "Air pathway: nose/mouth → trachea → bronchi → bronchioles → alveoli."
      },
      {
        "label": "Ventilation — Breathing In and Out",
        "hook": "Sequence the steps: muscle action → volume change → pressure change → air movement.",
        "detail": "Inspiration: diaphragm contracts (flattens) + external intercostals contract → ribs up/out → volume increases → pressure drops → air in."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 2.49",
        "wrong": "Carbon monoxide in cigarette smoke causes lung cancer, while tar binds to haemoglobin.",
        "verdict": "🚨 SWAPPED CO & TAR!",
        "why": "Other way round! CO hijacks haemoglobin; TAR contains carcinogens!",
        "right": "CO binds very strongly to haemoglobin reducing O2 transport; tar contains carcinogens causing lung cancer and paralyses cilia."
      },
      {
        "spec": "Edexcel 4BI1 · 2.34",
        "wrong": "Aerobic respiration creates energy from glucose and oxygen inside mitochondria.",
        "verdict": "🚨 NEVER WRITE 'CREATES ENERGY'!",
        "why": "Thermodynamics violation! Energy cannot be created — write RELEASES energy!",
        "right": "Respiration RELEASES energy from glucose (transferring chemical energy to ATP + heat)."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The lungs expand by themselves and pull the air in.",
        "verdict": "Common Exam Slip",
        "why": "The lungs have no muscle that can expand them. Give the steps in order: muscles, volume, pressure, air. For the volume change write 'thorax', not 'lungs': examiners ask for this.",
        "right": "The diaphragm and external intercostal muscles contract, so the volume of the thorax increases, the pressure inside falls below atmospheric pressure and air moves in."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Anaerobic respiration in human muscle produces carbon dioxide and water.",
        "verdict": "Common Exam Slip",
        "why": "Carbon dioxide and water are the products of AEROBIC respiration. Ethanol and carbon dioxide are made by yeast and plant cells, not by human muscle.",
        "right": "In human muscle: glucose → lactic acid. No CO₂ and no water are made. It needs no oxygen, happens in the cytoplasm and releases far less energy per glucose than aerobic respiration."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Breathing speeds up in exercise because receptors detect that the blood is low in oxygen.",
        "verdict": "Common Exam Slip",
        "why": "'The muscles need more oxygen' is correct and earns marks. The slip is naming low oxygen as the trigger: the receptors respond mainly to carbon dioxide.",
        "right": "Muscles respire faster and release more CO₂, which lowers blood pH. Receptors detect this, so breathing gets faster and deeper: more O₂ is taken in and CO₂ is removed."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Air passes from the trachea into the bronchioles and then into the bronchi.",
        "verdict": "Common Exam Slip",
        "why": "The ending '-iole' means small: bronchioles are the narrow branches that come after the bronchi.",
        "right": "Mouth or nose → trachea → bronchi → bronchioles → alveoli. The two bronchi are the wide tubes, one to each lung; the bronchioles branch from them."
      }
    ],
    "rapidChecks": [
      {
        "q": "Contrast muscle actions, volume, and pressure changes in inhalation vs forced exhalation.",
        "marks": "4 Marks",
        "points": [
          "<strong>Inhalation</strong>: external intercostals & diaphragm contract → ribs up/out, diaphragm flattens → volume increases → pressure drops below atmospheric → air in.",
          "<strong>Exhalation</strong>: external intercostals & diaphragm relax (internal intercostals contract in forced exhalation) → ribs down/in, diaphragm domes up → volume decreases → pressure rises above atmospheric → air out."
        ],
        "hook": "🫁 Expand Thorax = Drop Pressure; Squeeze Thorax = Push Air Out!"
      },
      {
        "q": "Live peas in Flask A reach 34 °C while boiled peas washed in disinfectant in Flask B stay at 20 °C. Explain both flasks.",
        "marks": "4 Marks",
        "points": [
          "Flask A: live peas carry out <strong>aerobic respiration</strong>, an exothermic reaction that releases <strong>heat</strong>; vacuum flask insulates against heat loss.",
          "Flask B: boiling denatured pea enzymes (dead control); <strong>disinfectant kills bacteria/fungi</strong> on dead peas whose saprotrophic respiration would otherwise release heat!"
        ],
        "hook": "🌡️ Disinfectant kills sneaky heat-making bacteria on boiled control seeds!"
      },
      {
        "q": "State and explain three differences between inhaled atmospheric air and exhaled air.",
        "marks": "3 Marks",
        "points": [
          "<strong>Lower O₂</strong> (21% → ~16%): absorbed into blood for aerobic respiration.",
          "<strong>Higher CO₂</strong> (0.04% → ~4%): diffusing out of blood from cellular respiration.",
          "<strong>Higher water vapour & warmer</strong>: evaporation from moist warm alveolar surfaces (N₂ stays ~78%)."
        ],
        "hook": "😮‍💨 16% O₂ left + 4% CO₂ + Warm Steam!"
      }
    ]
  },
  "bio-coordination": {
    "topicId": "bio-coordination",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 2.70–2.95B (Triple Kidney & ADH)",
    "epTitle": "92 °C Oat Lattes, Boba Spikes & Mock-Week Chaos",
    "mnemonics": [
      {
        "label": "Nerves vs. Hormones (Spec 2.82 & 2.86)",
        "hook": "📱 Teen-TV Hook: AirDrop emergency DM (nerve) vs. 24-hour Close Friends story (hormone)!",
        "detail": "Nervous system sends <strong>electrical impulses</strong> along neurones very <strong>rapidly</strong> to a specific muscle effector for an immediate, short-lived survival response. · Endocrine glands secrete <strong>chemical hormones</strong> into <strong>blood plasma</strong>: slower to act, but longer-lasting."
      },
      {
        "label": "Synapses & Drug Action (Spec 2.89–2.90)",
        "hook": "🧪 Bridge Rule: Electricity stops at the cliff if neurotransmitter ferries stay docked!",
        "detail": "Normally an impulse makes vesicles release <strong>neurotransmitter</strong>, which <strong>diffuses</strong> across the cleft and starts a new impulse. · A drug that stops the vesicles fusing means <strong>no neurotransmitter is released</strong>, so no impulse passes on, even though the skin receptors still fire."
      },
      {
        "label": "Antagonistic Iris Reflex (Spec 2.92)",
        "hook": "💍 Ring-Light Rule: Circular squeezes closed; R for Radial pulls open like bicycle spokes!",
        "detail": "Retina photoreceptors detect bright light → impulse travels via optic nerve to CNS → motor neurone to iris. · <strong>Circular iris muscles contract</strong> while <strong>radial iris muscles relax</strong> (antagonistic pair), so the <strong>pupil gets smaller</strong>."
      },
      {
        "label": "Eye Accommodation (C.C.S.L.) (Spec 2.92)",
        "hook": "🎯 Flip C-C-S-L: Close = Contract, Slacken, Thick Lens → Far = Relax, Taut, Thin Lens!",
        "detail": "Distant object: light rays arrive nearly parallel and need <strong>less refraction</strong>. · <strong>Ciliary muscles relax</strong> (wider ring) → suspensory ligaments pulled <strong>taut</strong> → lens pulled <strong>thin</strong>."
      },
      {
        "label": "Thermoregulation & Vasodilation (Spec 2.93)",
        "hook": "🚨 Sterling Warning: Capillaries have no muscle and NEVER move closer to skin!",
        "detail": "Thermoregulatory centre in the <strong>hypothalamus</strong> detects the rise in blood temperature. · <strong>Arterioles</strong> supplying skin capillaries widen (<strong>vasodilation</strong>), so <strong>more blood flows</strong> through fixed surface capillaries and more heat is lost by <strong>radiation</strong>."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · Edexcel 2.93",
        "wrong": "When a runner overheats, skin capillaries move closer to the surface of the skin so more heat is lost by radiation.",
        "verdict": "Examiner Mark-Scheme Trap",
        "why": "ZERO MARKS! Capillaries do not slither through your dermis like earthworms! My red pen just broke its nib.",
        "right": "Arterioles supplying skin capillaries dilate (vasodilation), increasing blood flow through capillaries near the skin surface so more heat is transferred by radiation."
      },
      {
        "spec": "Edexcel 4BI1 · Edexcel 2.92",
        "wrong": "To focus on a nearby book, the ciliary muscles relax and the suspensory ligaments contract to pull the lens fat.",
        "verdict": "Examiner Mark-Scheme Trap",
        "why": "DOUBLE ZERO! Everything is backwards AND suspensory ligaments are non-muscular cables — they CANNOT contract!",
        "right": "To focus on a near object the ciliary muscles contract, the suspensory ligaments slacken, and the elastic lens becomes fatter (more convex), refracting light more."
      },
      {
        "spec": "Edexcel 4BI1 · Triple 2.78B",
        "wrong": "On a hot day, the kidneys secrete more ADH, which makes the proximal tubule impermeable so urine becomes concentrated.",
        "verdict": "Examiner Mark-Scheme Trap",
        "why": "WRONG GLAND, WRONG TUBULE, WRONG PERMEABILITY! Three strikes in one sentence!",
        "right": "More ADH is released by the pituitary gland; it makes the collecting duct walls more permeable to water, so more water is reabsorbed into the blood and a smaller volume of more concentrated urine is produced."
      },
      {
        "spec": "Edexcel 4BI1 · Edexcel 2.85",
        "wrong": "Sunlight destroys all the auxin on the sunny side of the shoot, causing the shaded side to divide faster.",
        "verdict": "Examiner Mark-Scheme Trap",
        "why": "Classic urban myth! Light doesn't 'destroy' auxin, and tropism bends stems by cell ELONGATION, not mitosis!",
        "right": "Auxin accumulates on the shaded side of the shoot, where it makes the cells elongate more, so the shoot bends towards the light (positive phototropism)."
      },
      {
        "spec": "Edexcel 4BI1 · Edexcel 2.71",
        "wrong": "Egestion of undigested dietary fibre in faeces is an example of excretion by the digestive system.",
        "verdict": "Examiner Mark-Scheme Trap",
        "why": "TRAP TRIGGERED! Undigested cellulose never entered a body cell or took part in metabolism — that's egestion, NEVER excretion!",
        "right": "Egestion is the removal of undigested food as faeces; excretion is the removal of metabolic waste made by cells, such as carbon dioxide from the lungs and urea from the kidneys."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The electrical impulse jumps across the gap from one neurone to the next.",
        "verdict": "Common Exam Slip",
        "why": "Electricity stops at the gap. Only the chemical neurotransmitter crosses it, by diffusion.",
        "right": "The impulse makes the first neurone release neurotransmitter. This diffuses across the synaptic gap and binds to receptors on the next neurone, which starts a new impulse."
      }
    ],
    "rapidChecks": [
      {
        "q": "1. Why does pulling your hand off a hot pan use the nervous system, whereas puberty or blood glucose control uses hormones?",
        "marks": "4 Marks",
        "points": [
          "Nervous system sends <strong>electrical impulses</strong> along neurones very <strong>rapidly</strong> to a specific muscle effector for an immediate, short-lived survival response.",
          "Endocrine glands secrete <strong>chemical hormones</strong> into <strong>blood plasma</strong>.",
          "(2 marks) Hormones are <strong>slower</strong> to act but their effects are <strong>longer-lasting</strong>, and they can act on <strong>multiple target organs</strong> at once (ideal for sustained control of metabolism or growth)."
        ],
        "hook": "📱 Teen-TV Hook: AirDrop emergency DM (nerve) vs. 24-hour Close Friends story (hormone)!"
      },
      {
        "q": "2. Painkiller X prevents vesicles fusing with the presynaptic membrane in spinal synapses. Explain why a patient feels no pain even when skin pain receptors still fire.",
        "marks": "4 Marks",
        "points": [
          "Skin pain receptors still generate electrical impulses along the <strong>sensory neurone</strong> to the presynaptic knob.",
          "Because vesicles cannot fuse, <strong>no chemical neurotransmitters are released</strong> into the synaptic cleft.",
          "No neurotransmitters <strong>diffuse</strong> across the cleft or bind to <strong>receptor molecules</strong> on the relay/postsynaptic neurone.",
          "Therefore, <strong>no new electrical impulse</strong> is transmitted up the spinal cord to the conscious brain."
        ],
        "hook": "🧪 Bridge Rule: Electricity stops at the cliff if neurotransmitter ferries stay docked!"
      },
      {
        "q": "3. Maya walks out of a dark cinema into bright noon Singapore sunlight. Explain how the iris muscles prevent damage to her retina.",
        "marks": "3 Marks",
        "points": [
          "Retina photoreceptors detect bright light → impulse travels via optic nerve to CNS → motor neurone to iris.",
          "<strong>Circular iris muscles contract</strong> while <strong>radial iris muscles relax</strong> (antagonistic pair).",
          "The <strong>pupil constricts</strong> (becomes narrower), letting less light enter the eye so high-intensity light does not damage/bleach retina rods and cones."
        ],
        "hook": "💍 Ring-Light Rule: Circular squeezes closed; R for Radial pulls open like bicycle spokes!"
      },
      {
        "q": "4. Explain how the eye adjusts when looking up from a revision flashcard at 20 cm to a scoreboard 60 m away.",
        "marks": "4 Marks",
        "points": [
          "Viewing 60 m distant object: light rays arrive nearly parallel and require <strong>less refraction</strong>.",
          "<strong>Ciliary muscles relax</strong> (forming a wider ring).",
          "<strong>Suspensory ligaments are pulled taut</strong> (tight).",
          "The elastic <strong>lens is pulled thinner / flatter (less convex)</strong>, refracting light less so it focuses sharply on the retina."
        ],
        "hook": "🎯 Flip C-C-S-L: Close = Contract, Slacken, Thick Lens → Far = Relax, Taut, Thin Lens!"
      }
    ]
  },
  "bio-reproduction": {
    "topicId": "bio-reproduction",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 3.1–3.13 (3.10B is Paper 2 only)",
    "epTitle": "Bumblebee VIP vs Wind Pollen, WOW Seeds & The 4-Hormone Squad",
    "mnemonics": [
      {
        "label": "From Pollination to Seed & Fruit (3.3–3.4)",
        "hook": "🌸 Pollen Tube Tunnel → Nucleus Fusion → Ovule=Seed, Ovary=Fruit!",
        "detail": "Pollen grain grows a <strong>pollen tube</strong> down the style; the tube secretes digestive enzymes and enters the ovule via the micropyle. · Male gamete nucleus travels down tube and <strong>fuses with female egg nucleus (fertilisation)</strong> to form a diploid zygote."
      },
      {
        "label": "Menstrual Cycle Feedback (3.9 & 3.10B)",
        "hook": "🔁 Acronyms (FSH/LH) from Pituitary; Full Names from Ovary!",
        "detail": "Pituitary <strong>FSH</strong> matures follicle & stimulates ovarian <strong>oestrogen</strong>. · High oestrogen thickens uterus lining, <strong>inhibits FSH</strong>, and stimulates pituitary <strong>LH surge</strong> (ovulation)."
      },
      {
        "label": "Asexual Cuttings vs Sexual Seeds (3.1 & 3.7)",
        "hook": "🍓 Clones lock perfection; Sex buys insurance against new plagues!",
        "detail": "<strong>Asexual advantages</strong>: fast, requires only 1 parent plant, all offspring are <strong>genetically identical clones</strong> preserving high-yield/sweet fruit phenotype. · <strong>Sexual advantage / Asexual risk</strong>: clones have <strong>zero genetic variation</strong> so all are susceptible to the same new pathogen or climate shift; sexual meiosis creates variation for disease resistance."
      },
      {
        "label": "Asexual vs Sexual Reproduction",
        "hook": "Compare and contrast",
        "detail": "Asexual: no gametes, no fertilisation, offspring are clones. Sexual: a male and a female gamete fuse, offspring show genetic variation."
      },
      {
        "label": "Sexual Reproduction in Flowering Plants",
        "hook": "Identify structure-function links",
        "detail": "Stamen = anther + filament (male); carpel = stigma + style + ovary + ovule (female)."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 3.5",
        "wrong": "Seeds fail to germinate 3 cm underground because there is no sunlight for photosynthesis.",
        "verdict": "🚨 SEEDS DON'T NEED LIGHT!",
        "why": "If seeds needed sunlight underground, every farm on Earth would be barren!",
        "right": "Germination requires only Water, Oxygen, and Warmth (WOW); cotyledon food stores fuel growth until shoots reach light."
      },
      {
        "spec": "Edexcel 4BI1 · 3.8",
        "wrong": "Human fertilisation occurs when a sperm fuses with an egg inside the uterus.",
        "verdict": "🚨 FERTILISATION HAPPENS IN THE OVIDUCT!",
        "why": "By the time it reaches the uterus, it's already a dividing ball of cells ready to implant!",
        "right": "Fertilisation occurs in the oviduct (Fallopian tube); implantation occurs in the uterus lining."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The pollen travels down the style and fertilises the egg.",
        "verdict": "Common Exam Slip",
        "why": "The grain stays on the stigma; only its male nucleus goes down the tube. Pearson's June 2025 report (Paper 2BR) says weaker answers 'described the pollen as going down the style'.",
        "right": "The pollen grain grows a pollen tube down the style to the ovule. The male nucleus travels down the tube and fuses with the nucleus of the egg cell."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The mother's blood flows through the placenta into the fetus.",
        "verdict": "Common Exam Slip",
        "why": "Name the substances and the direction they move. Pearson's June 2024 report (Paper 2B) says 'movement of nutrients or waste' is too vague.",
        "right": "The mother's blood and the fetus's blood do not mix. Oxygen, glucose and amino acids pass to the fetus across the placenta; carbon dioxide and urea pass back to the mother."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A wind-pollinated flower has a feathery stigma so that it can catch the wind.",
        "verdict": "Common Exam Slip",
        "why": "The stigma catches pollen, not wind. Give the right reason with every feature: a list of features without reasons loses marks too.",
        "right": "The stigma is large and feathery, so it has a large surface area to catch pollen from the air. The pollen is light and smooth, so the wind can carry it."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Asexual reproduction needs one parent, but sexual reproduction always needs two.",
        "verdict": "Common Exam Slip",
        "why": "A plant that pollinates itself reproduces sexually on its own, and 'one parent' against 'two parents' scored nothing in June 2024 and June 2025. Don't repeat an idea either: 'clones' and 'identical' count once.",
        "right": "1. Asexual: no gametes fuse; sexual: a male and a female gamete fuse. 2. Asexual: offspring are genetically identical; sexual: offspring show genetic variation."
      }
    ],
    "rapidChecks": [
      {
        "q": "Describe events in a flower after a compatible pollen grain lands on the stigma.",
        "marks": "4 Marks",
        "points": [
          "Pollen grain grows a <strong>pollen tube</strong> down the style; the tube secretes digestive enzymes and enters the ovule via the micropyle.",
          "Male gamete nucleus travels down tube and <strong>fuses with female egg nucleus (fertilisation)</strong> to form a diploid zygote.",
          "Zygote divides by mitosis into embryo; <strong>ovule becomes seed</strong>; <strong>ovary wall becomes fruit</strong>."
        ],
        "hook": "🌸 Pollen Tube Tunnel → Nucleus Fusion → Ovule=Seed, Ovary=Fruit!"
      },
      {
        "q": "Explain the interactions between FSH, oestrogen, LH, and progesterone across the menstrual cycle.",
        "marks": "4 Marks",
        "points": [
          "Pituitary <strong>FSH</strong> matures follicle & stimulates ovarian <strong>oestrogen</strong>.",
          "High oestrogen thickens uterus lining, <strong>inhibits FSH</strong>, and stimulates pituitary <strong>LH surge</strong> (ovulation).",
          "Corpus luteum secretes <strong>progesterone</strong> to maintain lining & inhibit FSH/LH."
        ],
        "hook": "🔁 Acronyms (FSH/LH) from Pituitary; Full Names from Ovary!"
      },
      {
        "q": "Evaluate propagating commercial fruit crops by asexual cuttings versus sexual seeds.",
        "marks": "4 Marks",
        "points": [
          "<strong>Asexual advantages</strong>: fast, requires only 1 parent plant, all offspring are <strong>genetically identical clones</strong> preserving high-yield/sweet fruit phenotype.",
          "<strong>Sexual advantage / Asexual risk</strong>: clones have <strong>zero genetic variation</strong> so all are susceptible to the same new pathogen or climate shift; sexual meiosis creates variation for disease resistance."
        ],
        "hook": "🍓 Clones lock perfection; Sex buys insurance against new plagues!"
      }
    ]
  },
  "bio-inheritance": {
    "topicId": "bio-inheritance",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 3.14–3.39 & 5.10–5.20B",
    "epTitle": "mRNA Photocopies, Ribosome Boba-Readers & Punnett Drama",
    "mnemonics": [
      {
        "label": "Transcription, Translation & Mutation (3.17B, 3.18B, 3.35B & 3.36B)",
        "hook": "🧬 Base swap → Codon swap → Amino-acid swap → Warped active site (unless silent)!",
        "detail": "(a) Altered DNA base changes <strong>mRNA codon</strong> (transcription) → <strong>tRNA</strong> brings a different <strong>amino acid</strong> at ribosome (translation) → protein folds differently, changing <strong>3D active site shape</strong> so substrate no longer binds. · (b) Zero effect if mutation is in <strong>non-coding DNA</strong>, OR the new triplet still codes for the <strong>same amino acid</strong> (degenerate code), OR doesn't alter the active site."
      },
      {
        "label": "ABO Blood Group Cross (3.21B, 3.23 & 3.25)",
        "hook": "🩸 Hidden recessive Iᴼ + Iᴼ = 25% Group O surprise!",
        "detail": "Parental genotypes (Iᴼ is the allele the guide calls i): <strong>IᴬIᴼ × IᴮIᴼ</strong>; Gametes: (Iᴬ, Iᴼ) and (Iᴮ, Iᴼ). · Offspring genotypes: IᴬIᴮ (AB), IᴬIᴼ (A), IᴮIᴼ (B), <strong>IᴼIᴼ (Group O = 25% / 0.25 probability)</strong>."
      },
      {
        "label": "Genetic vs Environmental Variation (3.22 & 3.33)",
        "hook": "📊 Blood Group = Genes Only; Height = Genes + Diet!",
        "detail": "<strong>Discontinuous</strong> (e.g. ABO blood group): distinct categories, no intermediates, usually controlled by <strong>one or a few genes</strong>, with little effect of the environment. · <strong>Continuous</strong> (e.g. human height, leaf length): continuous range between extremes (normal distribution), controlled by <strong>multiple genes (polygenes) AND environment</strong> (diet, light, minerals)."
      },
      {
        "label": "Mitosis and Meiosis",
        "hook": "Compare and contrast",
        "detail": "<strong>Mitosis</strong>: one division → 2 genetically identical diploid (2n) cells; for growth, repair, cloning and asexual reproduction. · <strong>Meiosis</strong>: two divisions → 4 genetically different haploid (n) cells; makes gametes."
      },
      {
        "label": "Monohybrid Crosses and Punnett Squares",
        "hook": "Punnett square",
        "detail": "Dominant alleles (capital letter) mask recessive alleles (lower-case) when present."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 3.26",
        "wrong": "Because a couple already has three sons, there is an 87.5% chance their fourth baby will be a daughter.",
        "verdict": "🚨 GAMBLER'S FALLACY TRAP!",
        "why": "Sperm cells do not check family photo albums before fertilisation!",
        "right": "Each pregnancy is an independent event: half of sperm carry X and half carry Y, so probability is ALWAYS 50% (0.5)."
      },
      {
        "spec": "Edexcel 4BI1 · 3.14",
        "wrong": "A gene is an entire chromosome made of amino acids coiled inside the nucleus.",
        "verdict": "🚨 GENE = DNA SECTION, NOT AMINO ACIDS!",
        "why": "DNA is made of NUCLEOTIDES — it CODES for amino acids!",
        "right": "A gene is a section of a DNA molecule on a chromosome that codes for a specific protein."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Mitosis makes two haploid cells, and meiosis makes four gametes in a single division.",
        "verdict": "Common Exam Slip",
        "why": "Only meiosis halves the chromosome number, and it needs <strong>two</strong> divisions to do its job. In humans, cells made by mitosis have 46 chromosomes and gametes have 23.",
        "right": "<strong>Mitosis</strong>: one division makes two genetically identical <strong>diploid</strong> cells. <strong>Meiosis</strong>: two divisions make four genetically different <strong>haploid</strong> gametes."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A black guinea pig and a white one (bb) had only black offspring, so the black parent must be Bb.",
        "verdict": "Common Exam Slip",
        "why": "A Bb parent passes on b half the time, so Bb × bb should give about half white (bb) offspring. No white offspring at all points to BB.",
        "right": "The black parent is <strong>BB</strong> (homozygous dominant). It can only pass on B, so BB × bb gives all <strong>Bb</strong>, and every one is black."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The bacteria needed to survive, so the antibiotic made them mutate and become immune to it.",
        "verdict": "Common Exam Slip",
        "why": "The mutation is <strong>random</strong> and comes first; the antibiotic only selects. Write <strong>resistant</strong>, never 'immune': immunity comes from an immune system, and bacteria do not have white blood cells or antibodies.",
        "right": "A random <strong>mutation</strong> gives a few bacteria an allele for resistance. The antibiotic kills the others; the resistant ones <strong>survive, reproduce and pass on the allele</strong>, so it becomes more common over many generations."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "At the ribosome, each amino acid pairs with a codon on the mRNA.",
        "verdict": "Common Exam Slip",
        "why": "Only bases pair with bases. <strong>Codons</strong> are on mRNA and <strong>anticodons</strong> are on tRNA; the amino acid is carried at the other end of the tRNA.",
        "right": "At the ribosome, each <strong>tRNA anticodon</strong> pairs with its complementary <strong>mRNA codon</strong>. The tRNA brings a specific <strong>amino acid</strong>, and the amino acids join to form a polypeptide."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain how a base-substitution mutation in DNA might (a) alter an enzyme's activity, and (b) have no effect at all.",
        "marks": "5 Marks",
        "points": [
          "(a) Altered DNA base changes <strong>mRNA codon</strong> (transcription) → <strong>tRNA</strong> brings a different <strong>amino acid</strong> at ribosome (translation) → protein folds differently, changing <strong>3D active site shape</strong> so substrate no longer binds.",
          "(b) Zero effect if mutation is in <strong>non-coding DNA</strong>, OR the new triplet still codes for the <strong>same amino acid</strong> (degenerate code), OR doesn't alter the active site."
        ],
        "hook": "🧬 Base swap → Codon swap → Amino-acid swap → Warped active site (unless silent)!"
      },
      {
        "q": "Show with a genetic cross how parents with Blood Groups A and B can have a child with Blood Group O.",
        "marks": "4 Marks",
        "points": [
          "Parental genotypes (Iᴼ is the allele the guide calls i): <strong>IᴬIᴼ × IᴮIᴼ</strong>; Gametes: (Iᴬ, Iᴼ) and (Iᴮ, Iᴼ).",
          "Offspring genotypes: IᴬIᴮ (AB), IᴬIᴼ (A), IᴮIᴼ (B), <strong>IᴼIᴼ (Group O = 25% / 0.25 probability)</strong>."
        ],
        "hook": "🩸 Hidden recessive Iᴼ + Iᴼ = 25% Group O surprise!"
      },
      {
        "q": "Distinguish discontinuous and continuous variation with examples and state their causes.",
        "marks": "3 Marks",
        "points": [
          "<strong>Discontinuous</strong> (e.g. ABO blood group): distinct categories, no intermediates, usually controlled by <strong>one or a few genes</strong>, with little effect of the environment.",
          "<strong>Continuous</strong> (e.g. human height, leaf length): continuous range between extremes (normal distribution), controlled by <strong>multiple genes (polygenes) AND environment</strong> (diet, light, minerals)."
        ],
        "hook": "📊 Blood Group = Genes Only; Height = Genes + Diet!"
      }
    ]
  },
  "bio-ecology": {
    "topicId": "bio-ecology",
    "specCode": "Edexcel 4BI1",
    "specRefs": "Edexcel 4BI1 · 4.1–4.18B & 5.1–5.20B",
    "epTitle": "10% Energy Tax, Nitrogen Bacteria Squad & GM Insulin Vats",
    "mnemonics": [
      {
        "label": "Yoghurt & Industrial Fermenters (5.7 & 5.8)",
        "hook": "🥛 Heat to 90 °C → Cool to 45 °C → Lactose to Lactic Acid!",
        "detail": "Pasteurise milk (85–90 °C) to kill competing bacteria → <strong>cool to ~45 °C</strong> (optimum without denaturing) → add <em>Lactobacillus</em> → anaerobically converts <strong>lactose into lactic acid</strong> → lower pH coagulates milk proteins. · Fermenter <strong>cooling jacket</strong> removes heat from microbial respiration so enzymes don't denature."
      },
      {
        "label": "GM Plasmids vs Transgenic Mammalian Cloning (5.12–5.20B)",
        "hook": "🐑 Enucleated Egg + Diploid Nucleus + Electric Zap + Surrogate!",
        "detail": "(a) Cut gene & plasmid with <strong>restriction enzyme</strong> → join sticky ends with <strong>DNA ligase</strong> → insert recombinant plasmid vector into bacteria. · (b) Insert diploid nucleus of genetically modified cell into an <strong>enucleated egg cell</strong> → stimulate mitosis with an <strong>electric shock</strong> → implant embryo into <strong>surrogate mother's uterus</strong>."
      },
      {
        "label": "Consequences of Deforestation (4.18B)",
        "hook": "🌳 CO₂ Up + Soil Washed Out + Rain Disrupted + Habitats Lost!",
        "detail": "<strong>Global warming / CO₂ rise</strong>: burning/decaying trees releases CO₂ AND removes trees that absorb CO₂ by photosynthesis. · <strong>Soil erosion & leaching</strong>: removing canopy & roots exposes soil to heavy rain, washing away topsoil and mineral ions."
      },
      {
        "label": "Food Chains, Food Webs & Trophic Levels",
        "hook": "Trace the arrows",
        "detail": "An arrow means <strong>'is eaten by'</strong>, so it points the way the energy goes. Number along the arrows: producer TL1 → primary consumer TL2 → secondary consumer TL3 → tertiary consumer TL4."
      },
      {
        "label": "Energy Flow & Pyramids",
        "hook": "Apply 10% rule at each step",
        "detail": "Count the arrows and multiply by 0.1 once for <strong>each</strong> one. Producer to tertiary consumer is three arrows: 10 000 → 1 000 → 100 → 10 kJ."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4BI1 · 4.2",
        "wrong": "Stand in the middle of the field and throw the quadrat over your shoulder with your eyes shut so sampling is random.",
        "verdict": "🚨 BIASED QUADRAT SIN!",
        "why": "Never throw metal frames over your shoulder! Use X-Y tape axes and random numbers!",
        "right": "Set up a coordinate grid with two tape measures and generate coordinates using a random number generator."
      },
      {
        "spec": "Edexcel 4BI1 · 4.8",
        "wrong": "Arrows in a food chain point from the predator to the prey it eats.",
        "verdict": "🚨 ARROWS MEAN 'ENERGY TRANSFERRED TO'!",
        "why": "Grass → Rabbit → Fox shows energy flowing FROM grass INTO rabbit INTO fox!",
        "right": "Food-chain arrows represent the direction of energy and biomass transfer."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The algae use up all the oxygen in the water, so the fish suffocate.",
        "verdict": "Common Exam Slip",
        "why": "What the algae do is block the light. The mark for the oxygen goes to the bacteria that decompose the dead plants: they multiply and respire aerobically.",
        "right": "Algae block the light, so the plants below die. Bacteria decompose the dead plants, multiply and respire aerobically, using up the dissolved oxygen, so the fish die."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "The clover has 200 000 kJ, so the hawk at the end of the chain gets 200 000 × 0.1 = 20 000 kJ.",
        "verdict": "Common Exam Slip",
        "why": "That is the energy in the aphids, after only one transfer. Clover → aphid → ladybird → sparrow → hawk has four arrows, so multiply by 0.1 four times.",
        "right": "200 000 → 20 000 → 2 000 → 200 → 20, so 20 kJ reaches the hawk (200 000 × 0.1 × 0.1 × 0.1 × 0.1)."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "Ligase cuts the insulin gene out of the human DNA, and restriction enzymes join it into the plasmid.",
        "verdict": "Common Exam Slip",
        "why": "The two enzymes are the wrong way round: restriction enzymes cut, ligase joins. Do not say the gene goes into the bacterium's chromosome either: it stays in the plasmid, a separate ring of DNA.",
        "right": "A restriction enzyme cuts out the insulin gene and cuts the plasmid open, leaving matching sticky ends. DNA ligase then joins the gene into the plasmid."
      },
      {
        "spec": "Edexcel 4BI1 · Structured QA",
        "wrong": "A community is all the organisms of one species living in an area, such as all the oak trees in a wood.",
        "verdict": "Common Exam Slip",
        "why": "That is a population. One species = population; all the different species together = community. Say 'in an area' in both: Pearson's June 2025 report says a population definition without it loses the mark.",
        "right": "Population = all the organisms of one species in an area, e.g. all the oaks in a wood. Community = all the populations of different species in an area, e.g. its trees, birds and fungi."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain the steps of making yoghurt with Lactobacillus and why fermenters need a cooling jacket.",
        "marks": "4 Marks",
        "points": [
          "Pasteurise milk (85–90 °C) to kill competing bacteria → <strong>cool to ~45 °C</strong> (optimum without denaturing) → add <em>Lactobacillus</em> → anaerobically converts <strong>lactose into lactic acid</strong> → lower pH coagulates milk proteins.",
          "Fermenter <strong>cooling jacket</strong> removes heat from microbial respiration so enzymes don't denature."
        ],
        "hook": "🥛 Heat to 90 °C → Cool to 45 °C → Lactose to Lactic Acid!"
      },
      {
        "q": "Outline (a) inserting a human gene into bacteria and (b) producing cloned transgenic mammals that secrete human proteins in milk.",
        "marks": "5 Marks",
        "points": [
          "(a) Cut gene & plasmid with <strong>restriction enzyme</strong> → join sticky ends with <strong>DNA ligase</strong> → insert recombinant plasmid vector into bacteria.",
          "(b) Insert diploid nucleus of genetically modified cell into an <strong>enucleated egg cell</strong> → stimulate mitosis with an <strong>electric shock</strong> → implant embryo into <strong>surrogate mother's uterus</strong>."
        ],
        "hook": "🐑 Enucleated Egg + Diploid Nucleus + Electric Zap + Surrogate!"
      },
      {
        "q": "Explain four distinct environmental consequences of large-scale tropical deforestation.",
        "marks": "4 Marks",
        "points": [
          "<strong>Global warming / CO₂ rise</strong>: burning/decaying trees releases CO₂ AND removes trees that absorb CO₂ by photosynthesis.",
          "<strong>Soil erosion & leaching</strong>: removing canopy & roots exposes soil to heavy rain, washing away topsoil and mineral ions.",
          "<strong>Disturbed water cycle</strong>: less transpiration reduces local cloud formation & rainfall (plus flooding from rapid runoff) + <strong>loss of biodiversity</strong>."
        ],
        "hook": "🌳 CO₂ Up + Soil Washed Out + Rain Disrupted + Habitats Lost!"
      }
    ]
  },
  "chem-particles": {
    "topicId": "chem-particles",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 1.1–1.7C",
    "epTitle": "Flat Heating Curves, NH₃ vs HCl Smoke-Ring Race & Solubility Tea",
    "mnemonics": [
      {
        "label": "NH₃ + HCl Diffusion Experiment (1.3)",
        "hook": "💨 Light NH₃ (17) sprints past heavy HCl (36.5)!",
        "detail": "<strong>NH₃(g) + HCl(g) → NH₄Cl(s)</strong>. · Ring forms closer to HCl because <strong>NH₃ has lower Mr (17 vs 36.5)</strong> so diffuses faster."
      },
      {
        "label": "Measuring Solubility at 40 °C (1.5C–1.7C)",
        "hook": "⚖️ Saturated → Filter → Evaporate to Constant Mass → Scale to 100 g!",
        "detail": "Hold water bath at 40 °C; add excess solid to known mass of water with stirring until <strong>undissolved solid remains (saturated)</strong>. · Weigh empty evaporating basin → add known portion of filtered solution & reweigh → heat to <strong>constant mass</strong> to evaporate all water → calculate (mass of dry solid ÷ mass of water lost) × 100."
      },
      {
        "label": "Cooling Curve Freezing Plateau (1.1–1.2)",
        "hook": "❄️ Freezing makes intermolecular attractions → releases heat → flat line!",
        "detail": "As particles lock into a regular solid lattice, <strong>intermolecular attractions/bonds are formed</strong>. · Bond/attraction formation is <strong>exothermic</strong> — releasing thermal energy at the exact same rate heat is lost to the room, keeping temperature constant until all liquid freezes."
      },
      {
        "label": "The Effect of Temperature and Pressure on Gases",
        "hook": "particle collision model",
        "detail": "Increasing temperature increases gas pressure (at constant volume) because particles move faster and collide harder and more often."
      },
      {
        "label": "Diffusion",
        "hook": "Mr comparison",
        "detail": "Diffusion is net movement of particles from high to low concentration due to random motion."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 1.1",
        "wrong": "When liquid water boils at 100 °C, covalent O-H bonds inside H2O break into hydrogen and oxygen gases.",
        "verdict": "🚨 INTERMOLECULAR ≠ COVALENT!",
        "why": "Boiling kettle water does NOT fill your kitchen with explosive rocket fuel!",
        "right": "Boiling only overcomes weak INTERMOLECULAR forces between H2O molecules; covalent O-H bonds stay intact."
      },
      {
        "spec": "Edexcel 4CH1 · 1.3",
        "wrong": "In the NH3 + HCl tube, the white ring forms closer to NH3 because NH3 is lighter.",
        "verdict": "🚨 LIGHTER = FASTER = TRAVELS FURTHER!",
        "why": "Light NH3 sprints past halfway and meets slow heavy HCl near the HCl end!",
        "right": "NH3 (Mr=17) diffuses faster than HCl (Mr=36.5), so NH4Cl forms closer to the HCl end."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "When a solid is heated steadily until it becomes a gas, its temperature rises steadily the whole time.",
        "verdict": "Common Exam Slip",
        "why": "The heating curve goes flat twice: at the melting point and at the boiling point. Say what the energy is doing there.",
        "right": "The temperature stays constant while the solid melts and while the liquid boils, because the energy supplied is used to overcome the forces between particles, not to increase their kinetic energy."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "NH₃ diffuses faster than HCl because NH₃ is a gas.",
        "verdict": "Common Exam Slip",
        "why": "NH₃ and HCl are both gases in the tube, so that cannot explain a difference between them. Compare their Mr values, and write about molecules.",
        "right": "NH₃ has a lower Mr (17) than HCl (36.5), so at the same temperature NH₃ molecules move faster, diffuse faster and travel further along the tube."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "A gas expands when it is heated because its particles get bigger.",
        "verdict": "Common Exam Slip",
        "why": "Particles never change size when they are heated or squashed. Only their speed and their spacing change.",
        "right": "The particles gain kinetic energy and move faster, so they hit the plunger harder and more often. This pushes it out, and the volume increases."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "A liquid has no fixed shape and no fixed volume.",
        "verdict": "Common Exam Slip",
        "why": "Pour 50 cm³ of water into any container and it is still 50 cm³. Only a gas spreads out to fill its container.",
        "right": "A liquid has no fixed shape but it does have a fixed volume. A gas has neither a fixed shape nor a fixed volume."
      }
    ],
    "rapidChecks": [
      {
        "q": "Write the balanced symbol equation, with state symbols, for the white ring (1 mark). Explain why it forms nearer the HCl end (2 marks) and why it takes a few minutes to appear (1 mark).",
        "marks": "4 Marks",
        "points": [
          "<strong>NH₃(g) + HCl(g) → NH₄Cl(s)</strong>.",
          "Ring forms closer to HCl because <strong>NH₃ has lower Mr (17 vs 36.5)</strong> so diffuses faster.",
          "Takes several minutes because gas molecules repeatedly <strong>collide with air particles</strong>."
        ],
        "hook": "💨 Light NH₃ (17) sprints past heavy HCl (36.5)!"
      },
      {
        "q": "Describe how to find the solubility of potassium chloride in g per 100 g water at 40 °C.",
        "marks": "4 Marks",
        "points": [
          "Hold water bath at 40 °C; add excess solid to known mass of water with stirring until <strong>undissolved solid remains (saturated)</strong>.",
          "Weigh empty evaporating basin → add known portion of filtered solution & reweigh → heat to <strong>constant mass</strong> to evaporate all water → calculate (mass of dry solid ÷ mass of water lost) × 100."
        ],
        "hook": "⚖️ Saturated → Filter → Evaporate to Constant Mass → Scale to 100 g!"
      },
      {
        "q": "Explain why the temperature of liquid stearic acid stays constant at 69 °C while it freezes into a solid.",
        "marks": "3 Marks",
        "points": [
          "As particles lock into a regular solid lattice, <strong>intermolecular attractions/bonds are formed</strong>.",
          "Bond/attraction formation is <strong>exothermic</strong> — releasing thermal energy at the exact same rate heat is lost to the room, keeping temperature constant until all liquid freezes."
        ],
        "hook": "❄️ Freezing makes intermolecular attractions → releases heat → flat line!"
      }
    ]
  },
  "chem-atoms": {
    "topicId": "chem-atoms",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 1.8, 1.14–1.17, 1.19, 1.22–1.24 & 1.37",
    "epTitle": "Twin Isotopes, Chlorine's 35.5 Decimal & 2.8.8 VIP Shells",
    "mnemonics": [
      {
        "label": "Isotopes & Weighted Ar (1.16–1.17)",
        "hook": "⚖️ Algebra hack: x and (100 - x) cracks reverse Ar questions every time!",
        "detail": "<strong>Isotopes</strong>: atoms of the same element with the <strong>same number of protons</strong> and <strong>different numbers of neutrons</strong>. · Let % of ⁶³Cu = x, then ⁶⁵Cu = (100 - x): [63x + 65(100 - x)] / 100 = 63.5 → 6500 - 2x = 6350 → 2x = 150 → <strong>75% ⁶³Cu and 25% ⁶⁵Cu</strong>."
      },
      {
        "label": "Electronic Configuration & Periodic Position (1.19 & 1.22)",
        "hook": "🔢 Count the numbers = Period; Last number = Group (1 to 7)!",
        "detail": "6 outer electrons → <strong>Group 6</strong>; 3 occupied shells → <strong>Period 3</strong>; total electrons = 16 → Sulfur (Z = 16); gains 2 electrons → <strong>S²⁻</strong>."
      },
      {
        "label": "Subatomic Table & Ion Charges (1.15–1.16 & 1.37)",
        "hook": "⚡ 3+ Cation = LOST 3 negative electrons!",
        "detail": "Proton: mass 1, charge +1; Neutron: mass 1, charge 0; Electron: mass 1/1836 (negligible), charge −1. · ²⁷₁₃Al³⁺ has <strong>13 protons</strong>, 27 − 13 = <strong>14 neutrons</strong>, and 13 − 3 = <strong>10 electrons</strong> (2.8)."
      },
      {
        "label": "Inside the Atom: Nucleus and Sub-atomic Particles",
        "hook": "A = Z + neutrons, so neutrons = A − Z. It is a sum, not a formula triangle!",
        "detail": "Protons: relative charge +1, relative mass 1 (in the nucleus)."
      },
      {
        "label": "Isotopes and Their Properties",
        "hook": "Check Z to identify the element, check A to identify the specific isotope.",
        "detail": "Isotopes: same element (same Z), different A (different neutron count)."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 1.16",
        "wrong": "Isotopes of carbon have the same number of neutrons and different numbers of protons.",
        "verdict": "🚨 CHANGE PROTONS = DIFFERENT ELEMENT!",
        "why": "Change 6 protons to 7 and Carbon literally turns into Nitrogen!",
        "right": "Isotopes have the SAME number of protons (atomic number) and DIFFERENT numbers of neutrons."
      },
      {
        "spec": "Edexcel 4CH1 · 1.19",
        "wrong": "Potassium (atomic number 19) has electronic configuration 2.8.9.",
        "verdict": "🚨 THIRD SHELL CAPS AT 8 FOR FIRST 20 ELEMENTS!",
        "why": "Write 2.8.8.1 — putting Potassium cleanly in Group 1, Period 4!",
        "right": "Potassium (Z=19) has electronic configuration 2.8.8.1."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "A Ca²⁺ ion has 18 protons and 20 electrons, because calcium has lost 2 protons.",
        "verdict": "Common Exam Slip",
        "why": "The 2+ charge means 2 negative electrons have been lost. The nucleus never changes when an ion forms; with 18 protons it would be argon, not calcium.",
        "right": "A Ca²⁺ ion has 20 protons, 20 neutrons and 18 electrons (2.8.8)."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Ar of silicon = 28 × 92.2 + 29 × 4.7 + 30 × 3.1 = 2810.9",
        "verdict": "Common Exam Slip",
        "why": "The percentages add up to 100, so divide by 100, not by the number of isotopes. Check: Ar must lie between the lightest and heaviest isotope, here 28 and 30.",
        "right": "Ar = (28 × 92.2 + 29 × 4.7 + 30 × 3.1) ÷ 100 = 28.1 (3 s.f.)"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "¹²C and ¹⁴C have different chemical properties because they have different numbers of neutrons.",
        "verdict": "Common Exam Slip",
        "why": "Electrons control chemical reactions. Extra neutrons only change the mass, so only physical properties such as density differ slightly.",
        "right": "¹²C and ¹⁴C have identical chemical properties because they have the same number of electrons (6) in the same arrangement (2.4)."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "An electron has a relative mass of −1.",
        "verdict": "Common Exam Slip",
        "why": "−1 is the electron's charge. A mass can never be negative.",
        "right": "An electron has a relative charge of −1 and a relative mass of about 1/1836 (negligible)."
      }
    ],
    "rapidChecks": [
      {
        "q": "Define isotopes and calculate the % abundance of ⁶³Cu and ⁶⁵Cu given Ar(Cu) = 63.5.",
        "marks": "4 Marks",
        "points": [
          "<strong>Isotopes</strong>: atoms of the same element with the <strong>same number of protons</strong> and <strong>different numbers of neutrons</strong>.",
          "Let % of ⁶³Cu = x, then ⁶⁵Cu = (100 - x): [63x + 65(100 - x)] / 100 = 63.5 → 6500 - 2x = 6350 → 2x = 150 → <strong>75% ⁶³Cu and 25% ⁶⁵Cu</strong>."
        ],
        "hook": "⚖️ Algebra hack: x and (100 - x) cracks reverse Ar questions every time!"
      },
      {
        "q": "Element X has electronic configuration 2.8.6. State its place in the Periodic Table (group and period), its atomic number, and the formula of its ion.",
        "marks": "3 Marks",
        "points": [
          "6 outer electrons → <strong>Group 6</strong>; 3 occupied shells → <strong>Period 3</strong>; total electrons = 16 → Sulfur (Z = 16); gains 2 electrons → <strong>S²⁻</strong>."
        ],
        "hook": "🔢 Count the numbers = Period; Last number = Group (1 to 7)!"
      },
      {
        "q": "State relative mass and charge of a proton, neutron, and electron, and deduce p, n, e in ²⁷₁₃Al³⁺.",
        "marks": "3 Marks",
        "points": [
          "Proton: mass 1, charge +1; Neutron: mass 1, charge 0; Electron: mass 1/1836 (negligible), charge −1.",
          "²⁷₁₃Al³⁺ has <strong>13 protons</strong>, 27 − 13 = <strong>14 neutrons</strong>, and 13 − 3 = <strong>10 electrons</strong> (2.8)."
        ],
        "hook": "⚡ 3+ Cation = LOST 3 negative electrons!"
      }
    ]
  },
  "chem-periodic": {
    "topicId": "chem-periodic",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 1.18–1.24 & 2.1–2.8C",
    "epTitle": "Exploding Potassium, Halogen Muggers & Unbothered Noble Gases",
    "mnemonics": [
      {
        "label": "Group 1 vs Group 7 Reactivity Trends (2.4C vs 2.8C)",
        "hook": "🧲 Same weaker nuclear pull — makes Losing easier (G1) and Gaining harder (G7)!",
        "detail": "Both groups gain extra electron shells down the group → <strong>greater distance from positive nucleus</strong> and more inner-electron <strong>shielding</strong> → <strong>weaker electrostatic attraction</strong>. · Group 1 reacts by <strong>losing 1 outer electron</strong> (easier when attraction is weaker → more reactive down group). · Group 7 reacts by <strong>gaining 1 electron</strong> (harder when attraction is weaker → less reactive down group)."
      },
      {
        "label": "Astatine Predictions (2.6)",
        "hook": "📈 Gas (Cl₂) → Liquid (Br₂) → Solid (I₂, At₂) darker & higher BP!",
        "detail": "Diatomic molecule <strong>At₂</strong>; <strong>black/very dark solid</strong> at room temperature (BP increases down Group 7 due to stronger intermolecular forces); less reactive than iodine."
      },
      {
        "label": "HCl in Water vs Methylbenzene (extension: not in 4CH1; see 2.31 for acids and H⁺)",
        "hook": "💧 No Water = No H⁺ Ions = Not Acidic!",
        "detail": "In <strong>water</strong>, HCl molecules dissociate/ionise to form <strong>mobile H⁺(aq) and Cl⁻(aq) ions</strong> → mobile ions carry charge, and H⁺(aq) reacts with Mg to form H₂ gas. · In <strong>methylbenzene</strong>, HCl remains as neutral <strong>simple covalent molecules</strong> → no mobile ions and no H⁺ ions (not acidic)."
      },
      {
        "label": "Arrangement of the Periodic Table",
        "hook": "Group = outer electrons, Period = shells",
        "detail": "The group number (1 to 7) is the number of outer electrons; the period number is the number of occupied shells. Elements are in order of increasing proton (atomic) number, not atomic mass."
      },
      {
        "label": "Group I — The Alkali Metals",
        "hook": "More shells → further out → weaker pull → lost more easily",
        "detail": "Li, Na and K each have 1 outer electron, so they react in similar ways. Down the group the outer electron is further from the nucleus and more shielded, so it is lost more easily and reactivity increases."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 1.20",
        "wrong": "Sulfur dioxide dissolves in rainwater to form an alkaline solution because sulfur is in Period 3.",
        "verdict": "🚨 NON-METAL OXIDES ARE ACIDIC!",
        "why": "SO₂ dissolves to form sulfurous acid, which helps to make rain acidic (pH below 7).",
        "right": "Sulfur is a non-metal, so sulfur dioxide (SO₂) is an acidic oxide and the solution has a pH below 7. (Metal oxides are basic.)"
      },
      {
        "spec": "Edexcel 4CH1 · 1.25",
        "wrong": "Br₂ + I⁻ → Br⁻ + I₂",
        "verdict": "🚨 BALANCE THE ATOMS AND THE CHARGES!",
        "why": "Br₂ gains two electrons and each I⁻ loses one, so two iodide ions are needed. Leave out the spectator ion, K⁺, and add state symbols when the question asks for them.",
        "right": "Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Potassium is more reactive than lithium because it has more electrons in its outer shell.",
        "verdict": "Common Exam Slip",
        "why": "Every Group 1 atom has one outer electron. Follow the chain: more shells → further from the nucleus → weaker attraction → electron lost more easily (2.4C).",
        "right": "Potassium has more shells, so its outer electron is further from the nucleus and more shielded. It is attracted less strongly, so it is lost more easily."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Bromine water does not react with sodium chloride because bromide is less reactive than chloride.",
        "verdict": "Common Exam Slip",
        "why": "Compare the elements (bromine, chlorine), not the ions: 'bromide is less reactive' loses the mark. A halogen cannot displace itself either, so bromine water and KBr do not react.",
        "right": "There is no reaction because bromine is less reactive than chlorine, so it cannot displace chlorine. The mixture just stays orange."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Like sodium, iron forms only one ion, and its compounds are white.",
        "verdict": "Common Exam Slip",
        "why": "One fixed ion charge and white compounds are typical of Groups 1 and 2. When a question says 'with an example', name one for each property.",
        "right": "Iron forms two ions, Fe²⁺ and Fe³⁺, and its compounds are coloured. (Extension, not in 4CH1: this is typical of transition elements, many of which are also catalysts.)"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "An atom with the configuration 2,8,8,1 has four shells, so it is in Group 4, Period 1.",
        "verdict": "Common Exam Slip",
        "why": "Group number = number of outer electrons. Period number = number of occupied shells.",
        "right": "It has 1 outer electron, so it is in Group 1. It has 4 occupied shells, so it is in Period 4. It is potassium, a metal that forms K⁺ ions."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain why reactivity increases down Group 1 yet decreases down Group 7.",
        "marks": "5 Marks",
        "points": [
          "Both groups gain extra electron shells down the group → <strong>greater distance from positive nucleus</strong> and more inner-electron <strong>shielding</strong> → <strong>weaker electrostatic attraction</strong>.",
          "Group 1 reacts by <strong>losing 1 outer electron</strong> (easier when attraction is weaker → more reactive down group).",
          "Group 7 reacts by <strong>gaining 1 electron</strong> into outer shell (harder when attraction is weaker → less reactive down group)."
        ],
        "hook": "🧲 Same weaker nuclear pull — makes Losing easier (G1) and Gaining harder (G7)!"
      },
      {
        "q": "Predict the physical state, colour, and formula of Astatine (below Iodine in Group 7).",
        "marks": "3 Marks",
        "points": [
          "Diatomic molecule <strong>At₂</strong>; <strong>black/very dark solid</strong> at room temperature (BP increases down Group 7 due to stronger intermolecular forces); less reactive than iodine."
        ],
        "hook": "📈 Gas (Cl₂) → Liquid (Br₂) → Solid (I₂, At₂) darker & higher BP!"
      },
      {
        "q": "Extension (not in 4CH1): Explain why hydrogen chloride dissolved in water conducts electricity and reacts with magnesium, whereas HCl in methylbenzene does neither.",
        "marks": "4 Marks",
        "points": [
          "In <strong>water</strong>, HCl molecules dissociate/ionise to form <strong>mobile H⁺(aq) and Cl⁻(aq) ions</strong> → mobile ions carry charge, and H⁺(aq) reacts with Mg to form H₂ gas.",
          "In <strong>methylbenzene</strong>, HCl remains as neutral <strong>simple covalent molecules</strong> → no mobile ions and no H⁺ ions (not acidic)."
        ],
        "hook": "💧 No Water = No H⁺ Ions = Not Acidic!"
      }
    ]
  },
  "chem-bonding": {
    "topicId": "chem-bonding",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 1.37–1.54C",
    "epTitle": "Electron Muggers, Slippery Graphite, C₆₀ Footballs & Mobile Ions",
    "mnemonics": [
      {
        "label": "Diamond vs Graphite vs C60 Fullerene (1.49–1.51)",
        "hook": "💎 4-Bond Drill · ✏️ 3-Bond + Free e⁻ Layers · ⚽ C₆₀ Simple Cage!",
        "detail": "<strong>Diamond</strong>: giant covalent, 4 C–C bonds per C → very high MP, very hard, does NOT conduct (no delocalised e⁻). · <strong>Graphite</strong>: giant covalent layers, each C bonded to 3 other C → very high MP, soft/slippery (weak forces between layers, so layers slide), <strong>conducts</strong> (1 delocalised e⁻ per C moves along layers)."
      },
      {
        "label": "MgO vs NaCl Melting Point & Conductivity (1.41–1.43)",
        "hook": "⚡ 2+ / 2- = Double Charge = Super-Glue Lattice!",
        "detail": "Both are giant ionic lattices; <strong>Mg²⁺ and O²⁻ have double the charge</strong> of Na⁺ and Cl⁻ → much stronger electrostatic attraction requiring more heat energy to overcome. · In solid MgO, ions are held in <strong>fixed lattice positions</strong> and cannot move to carry charge."
      },
      {
        "label": "Dot-and-Cross & Boiling Trend in Simple Molecules (1.46–1.48)",
        "hook": "📈 Bigger Mr = Stronger Intermolecular Grip = Higher BP!",
        "detail": "Both have <strong>simple molecular structures</strong>. · C₆H₁₄ has a larger relative molecular mass / larger molecules → <strong>stronger intermolecular forces of attraction</strong> between molecules → more thermal energy required to overcome them."
      },
      {
        "label": "Ionic Bonding",
        "hook": "Identify group number to find charge",
        "detail": "Ionic bonding is the strong electrostatic attraction between oppositely charged ions, formed when electrons transfer from metal atoms to non-metal atoms."
      },
      {
        "label": "Properties of Ionic Compounds",
        "hook": "Link each property back to the strength and number of electrostatic attractions",
        "detail": "Ionic compounds have high melting and boiling points due to the many strong electrostatic forces in the lattice."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 1.47",
        "wrong": "Methane (CH4) is a gas at room temperature because very little energy is needed to break its weak C-H covalent bonds.",
        "verdict": "🚨 NUMBER ONE CHEMISTRY EXAM TRAP!",
        "why": "C-H covalent bonds are rock-solid! You overcome weak INTERMOLECULAR forces!",
        "right": "CH4 is simple molecular: weak intermolecular forces of attraction between CH4 molecules require little thermal energy to overcome."
      },
      {
        "spec": "Edexcel 4CH1 · 1.43",
        "wrong": "Solid sodium chloride conducts electricity because it contains charged Na+ and Cl- ions.",
        "verdict": "🚨 FIXED IONS CANNOT FLOW!",
        "why": "Having ions isn't enough — in a SOLID lattice they vibrate on one spot! Must be MOLTEN or AQUEOUS!",
        "right": "Solid ionic lattices do not conduct because ions are fixed in position and cannot move."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Methane has a low boiling point because its C–H bonds are weak and break easily when it boils.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Draw a dot-and-cross diagram for a molecule of methane (CH₄) and explain why methane has a very low boiling point (−161 °C). [4 marks]",
        "right": "Methane is simple molecular. Its C–H covalent bonds are strong and are not broken on boiling; only the weak intermolecular forces between CH₄ molecules are overcome, which needs little energy."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Solid NaCl does not conduct because it has no electrons.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Compare the electrical conductivity of (i) solid NaCl, (ii) molten NaCl, and (iii) graphite. Explain each answer in terms of structure and bonding. [6 marks]",
        "right": "Solid NaCl does not conduct because its ions are fixed in the lattice and cannot move. Molten NaCl conducts because its ions are free to move; graphite conducts because its delocalised electrons are free to move."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "SiO₂ has a higher melting point than ice because its covalent bonds are stronger than those in H₂O.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Silicon(IV) oxide (SiO₂) and ice (H₂O) are both oxides that can exist as solids. However, SiO₂ has a melting point of 1710 °C while ice melts at 0 °C. Explain this large difference in melting points in terms of structure and bonding. [5 marks]",
        "right": "Ice is simple molecular: melting it overcomes only weak intermolecular forces, which needs little energy. SiO₂ is giant covalent: melting it breaks many strong covalent bonds, which needs a lot of energy."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "An ionic bond is the attraction between a metal atom and a non-metal atom.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: State what is meant by an ionic bond. [2 marks]",
        "right": "An ionic bond is the strong electrostatic attraction between oppositely charged ions."
      }
    ],
    "rapidChecks": [
      {
        "q": "Compare bonding, melting point, hardness, and electrical conductivity across diamond, graphite, and C60 fullerene.",
        "marks": "5 Marks",
        "points": [
          "<strong>Diamond</strong>: giant covalent, 4 C–C bonds per C → very high MP, very hard, does NOT conduct (no delocalised e⁻).",
          "<strong>Graphite</strong>: giant covalent layers, each C bonded to 3 other C → very high MP, soft/slippery (weak forces between layers, so layers slide), <strong>conducts</strong> (1 delocalised e⁻ per C moves along layers).",
          "<strong>C₆₀ Fullerene</strong>: <strong>simple molecular</strong> cages → lower MP/sublimation point & soft (weak intermolecular forces between C₆₀ molecules), poor conductor (delocalised e⁻ trapped on each molecule)."
        ],
        "hook": "💎 4-Bond Drill · ✏️ 3-Bond + Free e⁻ Layers · ⚽ C₆₀ Simple Cage!"
      },
      {
        "q": "Explain why MgO has a higher melting point than NaCl and why solid MgO does not conduct electricity.",
        "marks": "4 Marks",
        "points": [
          "Both are giant ionic lattices; <strong>Mg²⁺ and O²⁻ have double the charge</strong> of Na⁺ and Cl⁻ → much stronger electrostatic attraction requiring more heat energy to overcome.",
          "In solid MgO, ions are held in <strong>fixed lattice positions</strong> and cannot move to carry charge."
        ],
        "hook": "⚡ 2+ / 2- = Double Charge = Super-Glue Lattice!"
      },
      {
        "q": "Why does hexane (C₆H₁₄) have a higher boiling point than methane (CH₄)?",
        "marks": "3 Marks",
        "points": [
          "Both have <strong>simple molecular structures</strong>.",
          "C₆H₁₄ has a larger relative molecular mass / larger molecules → <strong>stronger intermolecular forces of attraction</strong> between molecules → more thermal energy required to overcome them."
        ],
        "hook": "📈 Bigger Mr = Stronger Intermolecular Grip = Higher BP!"
      }
    ]
  },
  "chem-stoichiometry": {
    "topicId": "chem-stoichiometry",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 1.25–1.36",
    "epTitle": "Boba-Pearl Moles, MgO Crucible Lid Lifts & 24 dm³ Balloons",
    "mnemonics": [
      {
        "label": "MgO Crucible Experimental Errors (1.36)",
        "hook": "🏺 Peek for O₂, shut for smoke, heat to constant mass!",
        "detail": "(a) White MgO smoke escaping makes final crucible mass <strong>too low</strong> → apparent mass of O₂ gained seems lower. · (b) Incomplete reaction (lid kept shut, so too little O₂ gets in) leaves unreacted Mg → less O₂ is gained, so the calculated oxygen mass is <strong>too low</strong> as well → reheat & reweigh to <strong>constant mass</strong>."
      },
      {
        "label": "Sulfuric Acid 1:2 Titration Calculation (1.34C)",
        "hook": "🧪 Watch diprotic H₂SO₄'s 2:1 mole ratio!",
        "detail": "n(H₂SO₄) = 0.100 × (20.0/1000) = <strong>0.00200 mol</strong>. · 2:1 ratio → n(NaOH) = 2 × 0.00200 = <strong>0.00400 mol</strong>."
      },
      {
        "label": "Finding x in Hydrated Salt MgSO₄·xH₂O (1.31, 1.33)",
        "hook": "💧 Mass lost = H₂O → Divide by 18 → Ratio to anhydrous salt!",
        "detail": "Mass of H₂O driven off = 2.46 − 1.20 = <strong>1.26 g</strong>. · n(MgSO₄) = 1.20 / 120 = <strong>0.010 mol</strong>; n(H₂O) = 1.26 / 18 = <strong>0.070 mol</strong>."
      },
      {
        "label": "Chemical Symbols, Formulae and Equations",
        "hook": "Balance largest formula first",
        "detail": "Symbols are 1–2 letters; first letter always capitalised (e.g. Co ≠ CO)."
      },
      {
        "label": "Relative Mass and the Mole",
        "hook": "Unit analysis (g ÷ g/mol = mol)",
        "detail": "Aᵣ is dimensionless; read it from the periodic table."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 1.34C",
        "wrong": "Moles of NaOH in 25 cm³ of 0.2 mol/dm³ solution = 0.2 × 25 = 5.0 moles.",
        "verdict": "🚨 FORGOT ÷ 1000 INTO dm³!",
        "why": "Five whole moles in one tiny pipette?! Divide 25 by 1,000 → 0.005 moles!",
        "right": "V(dm³) = V(cm³) / 1000 → n = 0.2 × 0.025 = 0.005 mol."
      },
      {
        "spec": "Edexcel 4CH1 · 1.28",
        "wrong": "In NH4NO3, there is 1 nitrogen atom so % N = (14 / 80) × 100 = 17.5%.",
        "verdict": "🚨 MISSED THE SECOND NITROGEN IN NH4NO3!",
        "why": "NH4 + NO3 has TWO nitrogen atoms (2 × 14 = 28 → 35%)!",
        "right": "Count every atom of the element across the entire formula."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "4.40 g of CO₂ is 4.40 mol, so 4.40 mol of CaCO₃ is needed.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: what mass of CaCO₃ gives 4.40 g of CO₂? CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). Grams are not moles: divide by Mᵣ(CO₂) = 44 first.",
        "right": "n(CO₂) = 4.40/44 = 0.100 mol [1]; n(CaCO₃) = 0.100 mol (by 1:1 ratio) [1]; mass of CaCO₃ = 0.100 × 100 = 10.0 g [1]"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Iron is in excess because there is more of it: 4.00 g of Fe but only 3.20 g of S.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: which reactant is limiting when 4.00 g of iron reacts with 3.20 g of sulfur? Fe(s) + S(s) → FeS(s) (Aᵣ: Fe = 56, S = 32). You must compare moles, not masses.",
        "right": "n(Fe) = 4.00/56 = 0.0714 mol [1]; n(S) = 3.20/32 = 0.100 mol [1]; the ratio is 1:1 and 0.0714 is smaller than 0.100, so Fe is the limiting reactant and S is in excess [1]"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "n(H₂SO₄) = n(NaOH) = 0.00240 mol, so c(H₂SO₄) = 0.120 mol/dm³.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: 20.0 cm³ of sulfuric acid is neutralised by 24.00 cm³ of 0.100 mol/dm³ NaOH. Find the concentration of the acid. Each H₂SO₄ reacts with 2 NaOH, so halve the moles.",
        "right": "n(NaOH) = 0.100 × 0.02400 = 0.00240 mol [1]; n(H₂SO₄) = 0.00240/2 = 0.00120 mol [1]; c(H₂SO₄) = 0.00120/0.0200 = 0.0600 mol/dm³ [1]"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Relative atomic mass is the mass of an atom.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Define the term relative atomic mass (Aᵣ). [2]",
        "right": "weighted mean / average mass of an atom (of the element) [1]; compared with / relative to 1/12 the mass of a carbon-12 atom [1]"
      }
    ],
    "rapidChecks": [
      {
        "q": "In finding the empirical formula of MgO in a crucible, explain how (a) losing white smoke and (b) incomplete reaction affect calculated oxygen mass.",
        "marks": "4 Marks",
        "points": [
          "(a) White MgO smoke escaping makes final crucible mass <strong>too low</strong> → apparent mass of O₂ gained seems lower.",
          "(b) Incomplete reaction (lid kept shut, so too little O₂ gets in) leaves unreacted Mg → less O₂ is gained, so the calculated oxygen mass is <strong>too low</strong> as well → reheat & reweigh to <strong>constant mass</strong>."
        ],
        "hook": "🏺 Peek for O₂, shut for smoke, heat to constant mass!"
      },
      {
        "q": "25.0 cm³ of NaOH is neutralised by 20.0 cm³ of 0.100 mol/dm³ H₂SO₄ (2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O). Calculate c(NaOH) in mol/dm³ and g/dm³ (Mr=40).",
        "marks": "4 Marks",
        "points": [
          "n(H₂SO₄) = 0.100 × (20.0/1000) = <strong>0.00200 mol</strong>.",
          "2:1 ratio → n(NaOH) = 2 × 0.00200 = <strong>0.00400 mol</strong>.",
          "c(NaOH) = 0.00400 ÷ 0.0250 = <strong>0.160 mol/dm³</strong> = 0.160 × 40 = <strong>6.40 g/dm³</strong>."
        ],
        "hook": "🧪 Watch diprotic H₂SO₄'s 2:1 mole ratio!"
      },
      {
        "q": "2.46 g of MgSO₄·xH₂O is heated to constant mass giving 1.20 g of anhydrous MgSO₄ (Mr = 120; Mr H₂O = 18). Find x.",
        "marks": "4 Marks",
        "points": [
          "Mass of H₂O driven off = 2.46 − 1.20 = <strong>1.26 g</strong>.",
          "n(MgSO₄) = 1.20 / 120 = <strong>0.010 mol</strong>; n(H₂O) = 1.26 / 18 = <strong>0.070 mol</strong>.",
          "Ratio 0.010 : 0.070 = 1 : 7 → <strong>x = 7</strong> (MgSO₄·7H₂O)."
        ],
        "hook": "💧 Mass lost = H₂O → Divide by 18 → Ratio to anhydrous salt!"
      }
    ]
  },
  "chem-electrochemistry": {
    "topicId": "chem-electrochemistry",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 1.55C–1.60C",
    "epTitle": "PANIC at the Electrodes, OIL RIG & The Aqueous Brine Plot Twist",
    "mnemonics": [
      {
        "label": "Electrolysis of Aqueous NaCl (Brine) (1.58C–1.59C)",
        "hook": "🧂 Brine Trio: H₂ + Cl₂ + NaOH left in the tub!",
        "detail": "Cathode (-): <strong>Hydrogen gas</strong>, <strong>2H⁺ + 2e⁻ → H₂</strong> (H less reactive than Na). · Anode (+): <strong>Chlorine gas</strong>, <strong>2Cl⁻ → Cl₂ + 2e⁻</strong> (halide ion present)."
      },
      {
        "label": "The Non-Halide Anode Half-Equation (1.59C)",
        "hook": "🫧 Memorise 4OH⁻ → 2H₂O + O₂ + 4e⁻ cold!",
        "detail": "No halide ion present, so OH⁻ is oxidised: <strong>4OH⁻ → 2H₂O + O₂ + 4e⁻</strong> (or, starting from water, <strong>2H₂O → O₂ + 4H⁺ + 4e⁻</strong>). · Observation: bubbles/effervescence of colourless gas (relights a glowing splint)."
      },
      {
        "label": "Electroplating a Spoon with Silver (stretch — not required for 4CH1)",
        "hook": "🥄 Object to coat ALWAYS goes on the Negative Cathode!",
        "detail": "<strong>Cathode (−)</strong>: iron spoon → <strong>Ag⁺ + e⁻ → Ag</strong>. · <strong>Anode (+)</strong>: pure silver rod → <strong>Ag → Ag⁺ + e⁻</strong>."
      },
      {
        "label": "What is Electrolysis?",
        "hook": "Identify charges of ions first",
        "detail": "The electrolyte must be molten or dissolved in water so ions can move freely."
      },
      {
        "label": "Electrolysis of Molten Compounds",
        "hook": "Write the ions present first",
        "detail": "Molten compounds contain only the ions of that compound — no water, so no competition."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 1.56C",
        "wrong": "During electrolysis of molten lead bromide, electrons swim through the molten liquid from cathode to anode.",
        "verdict": "🚨 ELECTRONS NEVER SWIM IN ELECTROLYTES!",
        "why": "Electrons stay in the metal wires! Mobile Pb²⁺ and Br⁻ IONS carry charge in the liquid!",
        "right": "Ions move through the electrolyte; electrons flow only in the external circuit."
      },
      {
        "spec": "Edexcel 4CH1 · 1.58C",
        "wrong": "Electrolysing aqueous potassium bromide (KBr) produces shiny potassium metal at the cathode.",
        "verdict": "🚨 POTASSIUM IN WATER?!",
        "why": "K is way above H in reactivity — H⁺ discharges to make H₂ gas instead!",
        "right": "In aqueous electrolysis, metals more reactive than hydrogen stay in solution while H₂ gas forms at the cathode."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Anode: Br⁻ → Br + e⁻",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Molten lead(II) bromide is electrolysed using carbon electrodes. (a) State which ions are present and where each moves. ",
        "right": "Anode: 2Br⁻ → Br₂ + 2e⁻. Bromine is diatomic, so two Br⁻ ions are needed and two electrons are lost."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Very dilute potassium bromide gives oxygen because the bromide ions have run out.",
        "verdict": "Common Exam Slip",
        "why": "Explain it by low concentration and preferential discharge, not by the ions being used up.",
        "right": "In very dilute solution [Br⁻] is so low that OH⁻ ions are discharged in preference to Br⁻ ions, so oxygen forms."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Connect the spoon to one of the electrodes.",
        "verdict": "Common Exam Slip",
        "why": "Stretch only: electroplating is not required for 4CH1. Always say WHICH electrode the object is.",
        "right": "The spoon is the cathode (negative electrode), pure silver is the anode (positive electrode) and silver nitrate solution is the electrolyte."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Solid lead(II) bromide does not conduct because it has no ions.",
        "verdict": "Common Exam Slip",
        "why": "Melting or dissolving does not make the ions; it frees them to move.",
        "right": "Solid lead(II) bromide does contain ions, but they are held in fixed positions in the lattice, so they cannot move and carry charge."
      }
    ],
    "rapidChecks": [
      {
        "q": "Name all three products of electrolysing concentrated NaCl(aq) and write half-equations for both electrodes.",
        "marks": "4 Marks",
        "points": [
          "Cathode (-): <strong>Hydrogen gas</strong>, <strong>2H⁺ + 2e⁻ → H₂</strong> (H less reactive than Na).",
          "Anode (+): <strong>Chlorine gas</strong>, <strong>2Cl⁻ → Cl₂ + 2e⁻</strong> (halide ion present).",
          "Remaining solution: <strong>Sodium hydroxide, NaOH(aq)</strong> (from Na⁺ and OH⁻ left behind)."
        ],
        "hook": "🧂 Brine Trio: H₂ + Cl₂ + NaOH left in the tub!"
      },
      {
        "q": "Write the balanced half-equation at an inert anode during electrolysis of aqueous sodium sulfate, Na₂SO₄(aq), and state the observation.",
        "marks": "3 Marks",
        "points": [
          "No halide ion present, so OH⁻ is oxidised: <strong>4OH⁻ → 2H₂O + O₂ + 4e⁻</strong> (or, starting from water, <strong>2H₂O → O₂ + 4H⁺ + 4e⁻</strong>).",
          "Observation: bubbles/effervescence of colourless gas (relights a glowing splint)."
        ],
        "hook": "🫧 Memorise 4OH⁻ → 2H₂O + O₂ + 4e⁻ cold!"
      },
      {
        "q": "State the anode, cathode, electrolyte, and both half-equations to silver-plate an iron spoon.",
        "marks": "4 Marks",
        "points": [
          "<strong>Cathode (−)</strong>: iron spoon → <strong>Ag⁺ + e⁻ → Ag</strong>.",
          "<strong>Anode (+)</strong>: pure silver rod → <strong>Ag → Ag⁺ + e⁻</strong>.",
          "<strong>Electrolyte</strong>: aqueous silver nitrate, <strong>AgNO₃(aq)</strong>."
        ],
        "hook": "🥄 Object to coat ALWAYS goes on the Negative Cathode!"
      }
    ]
  },
  "chem-energetics": {
    "topicId": "chem-energetics",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 3.1–3.8 & 3.12–3.14C",
    "epTitle": "Polystyrene Boba-Cup Calorimetry & MEXOBENDO Breakup Drama",
    "mnemonics": [
      {
        "label": "Explaining Exothermic via Bonds (3.6C)",
        "hook": "💥 MEXOBENDO: Making is EXO, Breaking is ENDO. Exothermic overall when the payout from making beats the cost of breaking!",
        "detail": "Energy is absorbed to <strong>break bonds</strong> in CH₄ and O₂ (endothermic), and energy is released when <strong>new bonds are made</strong> in CO₂ and H₂O (exothermic). · <strong>More energy is released making new bonds than is absorbed breaking old bonds</strong>, so overall ΔH is negative."
      },
      {
        "label": "Polystyrene Cup Neutralisation Practical (3.2–3.3 & 3.8)",
        "hook": "📈 Add both volumes (25+25=50 g) + extrapolate cooling line!",
        "detail": "Combined volume = 50 cm³ → assume density = 1 g/cm³, so <strong>m = 50 g</strong>. · Plot temp vs time before & after mixing and <strong>extrapolate the cooling line back to time of mixing</strong> to find true maximum ΔT."
      },
      {
        "label": "Spirit-Burner Combustion Calorimetry (3.2–3.4)",
        "hook": "🕯️ Cap the wick immediately so ethanol doesn't evaporate unburned!",
        "detail": "Measure known mass/volume of water into copper can & record initial temp; weigh spirit burner + cap before lighting. · Burn beneath draught-shielded can, stirring water until temp rises ~20 °C; extinguish with cap & <strong>reweigh burner immediately</strong> (prevents evaporation loss)."
      },
      {
        "label": "Energy Level Diagrams",
        "hook": "draw a diagram",
        "detail": "An energy level diagram shows the reactants and products levels and ΔH. A reaction profile also shows the curve, its peak (the transition state) and Ea."
      },
      {
        "label": "Calculating ΔH from Bond Energies",
        "hook": "draw a diagram — sketch structural formulae to count bonds accurately",
        "detail": "ΔH = Σ(bond energies of bonds broken) − Σ(bond energies of bonds formed)."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 3.6C",
        "wrong": "Combustion is exothermic because breaking C-H bonds releases large amounts of heat energy.",
        "verdict": "🚨 BOND BREAKING NEVER RELEASES ENERGY!",
        "why": "Breaking bonds ALWAYS takes energy in. In June 2025 (4CH1/2CR) an answer saying that breaking bonds releases energy scored 0 out of 2.",
        "right": "Breaking bonds takes in energy; making bonds gives out energy. Combustion is exothermic because more energy is given out making the C=O and O–H bonds than is taken in breaking the C–H and O=O bonds."
      },
      {
        "spec": "Edexcel 4CH1 · 3.8",
        "wrong": "When ammonium nitrate dissolves in water, the temperature drops from 21 °C to 14 °C, so ΔH is -28 kJ/mol.",
        "verdict": "🚨 TEMP DROP = ENDOTHERMIC = POSITIVE +ΔH!",
        "why": "Surroundings got colder because the reaction absorbed heat → ΔH MUST BE POSITIVE (+28 kJ/mol)!",
        "right": "Temperature decrease = endothermic = positive ΔH."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Sulfuric acid is added to sodium hydroxide and the temperature goes UP by 8 °C, so ΔH is positive.",
        "verdict": "Common Exam Slip",
        "why": "The thermometer shows the surroundings gaining heat energy. That energy came from the reacting chemicals, so they end up with less energy.",
        "right": "The temperature rises, so heat energy is given out: the reaction is exothermic and ΔH is negative."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "The reactants are at 80 kJ mol⁻¹ and the peak is at 200 kJ mol⁻¹, so Ea = 200 kJ mol⁻¹.",
        "verdict": "Common Exam Slip",
        "why": "200 is the height of the peak above zero. The reactants already start at 80, so they only have to climb from 80 to 200.",
        "right": "Ea = peak − reactants = 200 − 80 = 120 kJ mol⁻¹."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "N₂ + 3H₂ → 2NH₃. Bonds made = 3 × N–H = 3 × 391 = 1173 kJ, so ΔH = 2253 − 1173 = +1080 kJ mol⁻¹.",
        "verdict": "Common Exam Slip",
        "why": "That counts the bonds in only one NH₃. The equation makes 2NH₃, and each has 3 N–H bonds, so 6 N–H bonds are made.",
        "right": "Bonds made = 6 × N–H = 6 × 391 = 2346 kJ, so ΔH = 2253 − 2346 = −93 kJ mol⁻¹ (exothermic)."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Neutralising 0.050 mol of acid gives out 2.856 kJ, so ΔH = 2.856 ÷ 0.050 = 57.1 kJ mol⁻¹.",
        "verdict": "Common Exam Slip",
        "why": "The number is right but the minus sign is missing. In recent 4CH1 calorimetry questions the sign was worth a mark of its own.",
        "right": "ΔH = −(2.856 ÷ 0.050) = −57.1 kJ mol⁻¹. Heat energy is given out, so the reaction is exothermic and ΔH is negative."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain in terms of bond breaking and bond making why methane combustion is exothermic.",
        "marks": "3 Marks",
        "points": [
          "Energy is absorbed to <strong>break bonds</strong> in CH₄ and O₂ (endothermic), and energy is released when <strong>new bonds are made</strong> in CO₂ and H₂O (exothermic).",
          "<strong>More energy is released making new bonds than is absorbed breaking old bonds</strong>, so overall ΔH is negative."
        ],
        "hook": "💥 MEXOBENDO: Making is EXO, Breaking is ENDO. Exothermic overall when the payout from making beats the cost of breaking!"
      },
      {
        "q": "In mixing 25 cm³ HCl with 25 cm³ NaOH in a polystyrene cup, what total mass m is used in Q = mcΔT, and how do you account for cooling?",
        "marks": "4 Marks",
        "points": [
          "Combined volume = 50 cm³ → assume density = 1 g/cm³, so <strong>m = 50 g</strong>.",
          "Plot temp vs time before & after mixing and <strong>extrapolate the cooling line back to time of mixing</strong> to find true maximum ΔT."
        ],
        "hook": "📈 Add both volumes (25+25=50 g) + extrapolate cooling line!"
      },
      {
        "q": "Describe how to measure the molar enthalpy of combustion of ethanol using a spirit burner and copper calorimeter can.",
        "marks": "4 Marks",
        "points": [
          "Measure known mass/volume of water into copper can & record initial temp; weigh spirit burner + cap before lighting.",
          "Burn beneath draught-shielded can, stirring water until temp rises ~20 °C; extinguish with cap & <strong>reweigh burner immediately</strong> (prevents evaporation loss).",
          "Calculate Q = mcΔT, convert to kJ, divide by moles burned (mass loss ÷ 46), attach <strong>negative sign</strong>."
        ],
        "hook": "🕯️ Cap the wick immediately so ethanol doesn't evaporate unburned!"
      }
    ]
  },
  "chem-rates": {
    "topicId": "chem-rates",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 3.9–3.22C",
    "epTitle": "Disappearing X-Cross, Catalyst Shortcuts & Stubborn Le Chatelier",
    "mnemonics": [
      {
        "label": "Temperature & Catalysts via Collision Theory (3.11 & 3.13)",
        "hook": "🏔️ Temp jumps higher over the wall; Catalyst builds a lower tunnel through it!",
        "detail": "(a) Particles gain <strong>kinetic energy</strong> → move faster (more frequent collisions) AND a much <strong>larger proportion of collisions have energy ≥ activation energy (Ea)</strong>. · (b) Catalyst provides an <strong>alternative reaction pathway with a lower activation energy</strong>, so more colliding particles exceed Ea (chemically unchanged at end)."
      },
      {
        "label": "Dynamic Equilibrium & Le Chatelier (3.20C & 3.22C)",
        "hook": "❄️ Cool it down → Shifts Exothermic to warm back up!",
        "detail": "Dynamic equilibrium (closed system): <strong>rate of forward reaction = rate of reverse reaction</strong>, and <strong>concentrations of reactants and products remain constant</strong>. · Forward is exothermic (-58 kJ/mol) → cooling shifts equilibrium <strong>right (exothermic direction)</strong> → mixture turns <strong>paler / less brown</strong> as more colourless N₂O₄ forms."
      },
      {
        "label": "Drawing Tangents & Why Reactions Slow Down (3.11 & 3.15)",
        "hook": "📉 High Conc → Used Up → Limiting Reactant Gone (Flat)!",
        "detail": "<strong>Steepest at t = 0</strong>: reactant concentration is highest → maximum collision frequency. · <strong>Gets shallower</strong>: reactants are used up → concentration falls → fewer collisions per second."
      },
      {
        "label": "Factors Affecting Rate of Reaction",
        "hook": "Identify which variable changes, then explain using collision frequency OR collision energy OR both.",
        "detail": "Higher concentration/pressure → more particles per unit volume → more frequent collisions → faster rate."
      },
      {
        "label": "Measuring Rate & Interpreting Rate Graphs",
        "hook": "When comparing rate graphs: check (1) initial gradient — tells you relative rate; (2) final plateau — tells you how much product formed (amount of reactant).",
        "detail": "Rate = change in quantity of product (or reactant) ÷ time taken."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 3.20C",
        "wrong": "At dynamic equilibrium, the reactions stop and the concentrations of reactants and products are equal.",
        "verdict": "🚨 DOUBLE EQUILIBRIUM SIN!",
        "why": "Neither stops NOR equal! Both reactions keep going at EQUAL RATES, and concentrations stay CONSTANT!",
        "right": "Forward and reverse reactions continue at equal rates; concentrations remain constant."
      },
      {
        "spec": "Edexcel 4CH1 · 3.21C",
        "wrong": "Adding powdered iron catalyst to N2 + 3H2 ⇌ 2NH3 shifts equilibrium to the right and increases % yield of ammonia.",
        "verdict": "🚨 CATALYSTS NEVER SHIFT EQUILIBRIUM!",
        "why": "Catalysts speed up forward AND backward reactions equally — reaches equilibrium faster, SAME yield!",
        "right": "A catalyst increases rates equally in both directions and has NO effect on equilibrium position/yield."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "At a higher temperature the reaction is faster only because the particles collide more often.",
        "verdict": "Common Exam Slip",
        "why": "Edexcel gives separate marks for more kinetic energy, more frequent collisions, and more collisions with at least the activation energy. Give all three.",
        "right": "At a higher temperature the particles have more kinetic energy, so they collide more often and, more importantly, a greater proportion of collisions have energy ≥ the activation energy. There are more successful collisions per second."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "2SO₂ + O₂ ⇌ 2SO₃ is exothermic, so a high temperature gives a better yield of SO₃.",
        "verdict": "Common Exam Slip",
        "why": "Rate is how fast you get the product; yield is how much product there is at equilibrium. Heating always helps the rate, but it lowers the yield when the forward reaction is exothermic.",
        "right": "A high temperature gives a faster rate but a LOWER yield of SO₃, because the forward reaction is exothermic and the equilibrium shifts in the endothermic (reverse) direction. About 450 °C is a compromise."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "At a higher concentration the cross disappears sooner because less sulfur is needed to hide it.",
        "verdict": "Common Exam Slip",
        "why": "Comparing 1/time is only fair because the end point is the same amount of sulfur each time. That is why the depth of liquid and the flask must stay the same.",
        "right": "The cross disappears when the same amount of sulfur has formed each time. At a higher concentration there are more particles in the same volume, so collisions are more frequent and that amount forms sooner. Rate ∝ 1/time."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "To make magnesium react faster, add a bigger volume of the same acid.",
        "verdict": "Common Exam Slip",
        "why": "A bigger volume at the same concentration has the same number of acid particles in each cm³, so the starting rate is the same. Say 'more concentrated', not 'more acid'.",
        "right": "Use more concentrated acid, or use magnesium powder instead of ribbon. Both make collisions between the acid particles and the magnesium more frequent."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain using collision theory and activation energy how (a) raising temperature and (b) adding a catalyst increase reaction rate.",
        "marks": "4 Marks",
        "points": [
          "(a) Particles gain <strong>kinetic energy</strong> → move faster (more frequent collisions) AND a much <strong>larger proportion of collisions have energy ≥ activation energy (Ea)</strong>.",
          "(b) Catalyst provides an <strong>alternative reaction pathway with a lower activation energy</strong>, so more colliding particles exceed Ea (chemically unchanged at end)."
        ],
        "hook": "🏔️ Temp jumps higher over the wall; Catalyst builds a lower tunnel through it!"
      },
      {
        "q": "State two features of dynamic equilibrium and explain how cooling affects 2NO₂(g, brown) ⇌ N₂O₄(g, colourless), ΔH = -58 kJ/mol.",
        "marks": "4 Marks",
        "points": [
          "Dynamic equilibrium (closed system): <strong>rate of forward reaction = rate of reverse reaction</strong>, and <strong>concentrations of reactants and products remain constant</strong>.",
          "Forward is exothermic (-58 kJ/mol) → cooling shifts equilibrium <strong>right (exothermic direction)</strong> → mixture turns <strong>paler / less brown</strong> as more colourless N₂O₄ forms."
        ],
        "hook": "❄️ Cool it down → Shifts Exothermic to warm back up!"
      },
      {
        "q": "Explain why the gradient of a gas-volume vs time curve starts steep, gets shallower, and becomes horizontal.",
        "marks": "3 Marks",
        "points": [
          "<strong>Steepest at t = 0</strong>: reactant concentration is highest → maximum collision frequency.",
          "<strong>Gets shallower</strong>: reactants are used up → concentration falls → fewer collisions per second.",
          "<strong>Horizontal plateau</strong>: <strong>limiting reactant is completely used up</strong> → reaction stops."
        ],
        "hook": "📉 High Conc → Used Up → Limiting Reactant Gone (Flat)!"
      }
    ]
  },
  "chem-acids-bases": {
    "topicId": "chem-acids-bases",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 2.28–2.43C",
    "epTitle": "Hot-Pink Phenolphthalein, Excess Copper Oxide & Precipitate Matchmaking",
    "mnemonics": [
      {
        "label": "Comparing All 3 Salt Preparation Methods (2.39, 2.40C & 2.41C)",
        "hook": "🧂 Excess Base · Titration (SNAP: Na⁺, K⁺, NH₄⁺ salts) · Precipitation (Insoluble)!",
        "detail": "(a) <strong>Excess insoluble base/carbonate</strong>: warm H₂SO₄(aq) + excess MgO or MgCO₃ → filter excess solid → heat to crystallisation point, cool, filter & pat dry. · (b) <strong>Titration</strong> (K⁺ salt, soluble alkali): KOH(aq) + HNO₃(aq) with phenolphthalein to find exact titre → repeat without indicator → crystallise. · (c) <strong>Precipitation</strong> (insoluble salt): mix AgNO₃(aq) + NaCl(aq) → filter white AgCl(s) → <strong>wash with distilled water</strong> → dry in a warm oven."
      },
      {
        "label": "Brønsted-Lowry Proton Transfer (2.35–2.36)",
        "hook": "⚾ Proton Donor = Acid; Proton Catcher = Base!",
        "detail": "<strong>H₂O donates H⁺</strong> → acts as the <strong>acid</strong>; <strong>NH₃ accepts H⁺</strong> → acts as the <strong>base</strong>."
      },
      {
        "label": "Titration Apparatus Rinsing & Precision (2.33C)",
        "hook": "🧪 Burette ±0.05 cm³ · Flask = Distilled H₂O Only!",
        "detail": "Burette has much finer graduations (reads to ±0.05 cm³) and a tap for drop-by-drop addition near the end-point. · (a) Rinse pipette with the <strong>solution it will measure</strong> (water droplets would dilute it); (b) Rinse conical flask with <strong>distilled water</strong> (does not change the exact number of moles already pipetted in)."
      },
      {
        "label": "Acids and Alkalis: Ion Definitions",
        "hook": "Identify the characteristic ion",
        "detail": "Acids produce H⁺(aq) in solution; the H⁺ ion (proton) is what makes solutions acidic."
      },
      {
        "label": "The pH Scale and Indicators",
        "hook": "Read the colour, estimate the pH range",
        "detail": "pH scale: 0–14; pH < 7 acidic, pH = 7 neutral, pH > 7 alkaline."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 2.39",
        "wrong": "To make copper(II) sulfate, add excess copper metal to dilute sulfuric acid until fizzing stops.",
        "verdict": "🚨 COPPER IS BELOW HYDROGEN!",
        "why": "You'll be waiting till retirement — copper doesn't displace hydrogen from dilute acid! Use CuO or CuCO3!",
        "right": "Copper is less reactive than hydrogen so does not react with dilute H2SO4; use copper(II) oxide or carbonate."
      },
      {
        "spec": "Edexcel 4CH1 · 2.33C",
        "wrong": "Universal indicator is the best indicator for an acid-alkali titration because it shows every pH value.",
        "verdict": "🚨 WORST INDICATOR FOR TITRATIONS!",
        "why": "Gradual rainbow = impossible to spot the exact drop! Use phenolphthalein or methyl orange!",
        "right": "Universal indicator has no sharp single-drop colour change; use methyl orange or phenolphthalein."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Mg + HCl → MgCl + H₂",
        "verdict": "Common Exam Slip",
        "why": "Magnesium forms Mg²⁺ ions, so each one needs two Cl⁻ ions: the salt is MgCl₂. When state symbols are asked for, they carry a mark of their own.",
        "right": "Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Ethanoic acid has a higher pH than hydrochloric acid because it is less concentrated.",
        "verdict": "Common Exam Slip",
        "why": "Strength is how fully the acid splits into ions. Concentration is how many moles are dissolved in each dm³. Here the concentrations are the same, so only the strength differs.",
        "right": "Both are 0.1 mol/dm³. HCl has the lower pH because it is fully dissociated, so it makes more H⁺ ions; ethanoic acid is only partially dissociated."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Add excess sulfuric acid to the copper(II) oxide, then heat the solution until it is completely dry.",
        "verdict": "Common Exam Slip",
        "why": "Leftover copper(II) oxide can be filtered off, but leftover acid cannot. Heating to dryness drives off the water of crystallisation, so you get a white powder, not blue crystals.",
        "right": "Add excess copper(II) oxide to the warm acid, then filter. Heat the filtrate until crystals start to form, leave it to cool, filter, and dry the crystals in a warm oven."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "An acid is a corrosive, sour substance and an alkali is any base.",
        "verdict": "Common Exam Slip",
        "why": "The question asks about ions, so 'corrosive' and 'sour' score nothing. An alkali is a base that dissolves in water: copper(II) oxide is a base but not an alkali.",
        "right": "An acid produces H⁺(aq) ions in aqueous solution. An alkali produces OH⁻(aq) ions in aqueous solution."
      }
    ],
    "rapidChecks": [
      {
        "q": "State the method and reagents needed to prepare pure dry samples of (a) MgSO₄·7H₂O, (b) KNO₃, and (c) AgCl.",
        "marks": "6 Marks",
        "points": [
          "(a) <strong>Excess insoluble base/carbonate</strong>: warm H₂SO₄(aq) + excess MgO or MgCO₃ → filter excess solid → heat to crystallisation point, cool, filter & pat dry.",
          "(b) <strong>Titration</strong> (K⁺ salt, soluble alkali): KOH(aq) + HNO₃(aq) with phenolphthalein to find exact titre → repeat without indicator → crystallise.",
          "(c) <strong>Precipitation</strong> (insoluble salt): mix AgNO₃(aq) + NaCl(aq) → filter white AgCl(s) → <strong>wash with distilled water</strong> → dry in a warm oven."
        ],
        "hook": "🧂 Excess Base · Titration (SNAP: Na⁺, K⁺, NH₄⁺ salts) · Precipitation (Insoluble)!"
      },
      {
        "q": "Identify the acid and base in NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq).",
        "marks": "2 Marks",
        "points": [
          "<strong>H₂O donates H⁺</strong> → acts as the <strong>acid</strong>; <strong>NH₃ accepts H⁺</strong> → acts as the <strong>base</strong>."
        ],
        "hook": "⚾ Proton Donor = Acid; Proton Catcher = Base!"
      },
      {
        "q": "Explain why a burette outperforms a measuring cylinder and what liquid should rinse (a) the pipette and (b) the conical flask.",
        "marks": "4 Marks",
        "points": [
          "Burette has much finer graduations (reads to ±0.05 cm³) and a tap for drop-by-drop addition near the end-point.",
          "(a) Rinse pipette with the <strong>solution it will measure</strong> (water droplets would dilute it); (b) Rinse conical flask with <strong>distilled water</strong> (does not change the exact number of moles already pipetted in)."
        ],
        "hook": "🧪 Burette ±0.05 cm³ · Flask = Distilled H₂O Only!"
      }
    ]
  },
  "chem-metals": {
    "topicId": "chem-metals",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 2.15–2.27C",
    "epTitle": "Displacement Muggers, Blast-Furnace Slag & Cryolite Aluminium",
    "mnemonics": [
      {
        "label": "Blast Furnace Equations & Slag (background to 2.23C: 4CH1 does not ask you to memorise these)",
        "hook": "🔥 Coke heats + makes CO; Limestone mops up sandy SiO₂ as slag!",
        "detail": "Coke burns exothermically: <strong>C + O₂ → CO₂</strong>, then forms reducing agent: <strong>CO₂ + C → 2CO</strong>. · Reduction of ore: <strong>Fe₂O₃ + 3CO → 2Fe + 3CO₂</strong>."
      },
      {
        "label": "Why Alloys Are Harder Than Pure Metals (2.27C)",
        "hook": "🧱 Different-sized atoms jam the sliding layers!",
        "detail": "Pure iron has regular rows of identical-sized Fe²⁺ ions that slide easily when force is applied. · Steel contains <strong>different-sized carbon atoms</strong> that <strong>distort/disrupt the regular layers</strong>, making it much <strong>harder for layers to slide</strong> over one another."
      },
      {
        "label": "Thermite Redox & Metal Uses (2.20 & 2.25C)",
        "hook": "⚡ Say LOW DENSITY (never 'lightweight')!",
        "detail": "<strong>Fe₂O₃ is the oxidising agent</strong> because it gives oxygen to Al (or Fe³⁺ accepts electrons from Al, oxidising Al). · Overhead cables: <strong>good electrical conductor</strong> AND <strong>low density</strong> (doesn't sag pylons heavily)."
      },
      {
        "label": "The Reactivity Series",
        "hook": "Rank by observations — water, acid, oxygen reactions each give evidence",
        "detail": "Order (most reactive first): K, Na, Li, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au."
      },
      {
        "label": "Displacement Reactions and Links to Extraction",
        "hook": "Check position in reactivity series before predicting displacement",
        "detail": "A more reactive metal displaces a less reactive metal from its salt solution or oxide."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 2.19",
        "wrong": "Zinc-coated garden buckets last longer because zinc rusts instead of the iron underneath.",
        "verdict": "🚨 ZINC CANNOT 'RUST'!",
        "why": "ONLY IRON AND STEEL RUST! Say 'zinc oxidises / corrodes preferentially'!",
        "right": "More reactive zinc loses electrons / oxidises (corrodes) in preference to iron."
      },
      {
        "spec": "Edexcel 4CH1 · 2.25C",
        "wrong": "Overhead electricity cables are made of aluminium because aluminium is light and strong.",
        "verdict": "🚨 VAGUE 'LIGHT' SCORES ZERO!",
        "why": "Say LOW DENSITY and GOOD ELECTRICAL CONDUCTOR!",
        "right": "Use scientific properties: low density + good conductor of electricity."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Magnesium fizzes in dilute sulfuric acid because carbon dioxide is given off.",
        "verdict": "Common Exam Slip",
        "why": "A metal and a dilute acid give a salt and hydrogen. Carbon dioxide comes from a carbonate and an acid.",
        "right": "The magnesium fizzes and disappears as hydrogen is given off, and the mixture gets warm: Mg + H₂SO₄ → MgSO₄ + H₂."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Iron has to be extracted by electrolysis because it is more reactive than carbon.",
        "verdict": "Common Exam Slip",
        "why": "Compare each metal with carbon. Below carbon: reduction with carbon. Above carbon: electrolysis of a molten compound.",
        "right": "Iron is below carbon, so carbon can reduce its oxide. Aluminium is above carbon, so its oxide is too stable for carbon to reduce and electrolysis is needed."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Copper and silver are so unreactive that they have to be extracted by electrolysis.",
        "verdict": "Common Exam Slip",
        "why": "'Unreactive' does not mean 'hard to extract'. The least reactive metals form the least stable compounds, so they need the least energy to extract.",
        "right": "Very unreactive metals are the easiest to extract: some are found uncombined (native), and copper oxide can be reduced by heating it with carbon."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Metals conduct electricity because their positive ions move and carry the current.",
        "verdict": "Common Exam Slip",
        "why": "The positive ions in a solid metal stay in fixed positions and only vibrate. Moving ions carry the current in molten or dissolved ionic compounds, not in metals.",
        "right": "Metals conduct electricity because their delocalised electrons are free to move through the structure and carry the charge."
      }
    ],
    "rapidChecks": [
      {
        "q": "Background only (4CH1 does not ask you to memorise these): give the five key equations for extracting iron in the blast furnace, and explain the role of coke and limestone.",
        "marks": "5 Marks",
        "points": [
          "Coke burns exothermically: <strong>C + O₂ → CO₂</strong>, then forms reducing agent: <strong>CO₂ + C → 2CO</strong>.",
          "Reduction of ore: <strong>Fe₂O₃ + 3CO → 2Fe + 3CO₂</strong>.",
          "Removing acidic sand (SiO₂): <strong>CaCO₃ → CaO + CO₂</strong>, then neutralisation <strong>CaO + SiO₂ → CaSiO₃ (slag)</strong>."
        ],
        "hook": "🔥 Coke heats + makes CO; Limestone mops up sandy SiO₂ as slag!"
      },
      {
        "q": "Explain with particle-layer structure why steel is much harder than pure iron.",
        "marks": "3 Marks",
        "points": [
          "Pure iron has regular rows of identical-sized Fe²⁺ ions that slide easily when force is applied.",
          "Steel contains <strong>different-sized carbon atoms</strong> that <strong>distort/disrupt the regular layers</strong>, making it much <strong>harder for layers to slide</strong> over one another."
        ],
        "hook": "🧱 Different-sized atoms jam the sliding layers!"
      },
      {
        "q": "In Fe₂O₃ + 2Al → 2Fe + Al₂O₃, identify the oxidising agent with reason, and give two properties making aluminium suitable for overhead power cables.",
        "marks": "4 Marks",
        "points": [
          "<strong>Fe₂O₃ is the oxidising agent</strong> because it gives oxygen to Al (or Fe³⁺ accepts electrons from Al, oxidising Al).",
          "Overhead cables: <strong>good electrical conductor</strong> AND <strong>low density</strong> (doesn't sag pylons heavily)."
        ],
        "hook": "⚡ Say LOW DENSITY (never 'lightweight')!"
      }
    ]
  },
  "chem-environment": {
    "topicId": "chem-environment",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 2.9–2.14, 2.18–2.19, 2.49–2.50 & 4.12–4.16",
    "epTitle": "21% Copper-Syringe Air, CO Haemoglobin Hijack & Acid Rain",
    "mnemonics": [
      {
        "label": "% Oxygen in Air Practical (2.10 & 2.14)",
        "hook": "🔥 Excess Copper + Cool Before Reading = Exact 21%!",
        "detail": "<strong>Insufficient copper</strong>: all the Cu is oxidised before all the O₂ has reacted, so the volume falls by too little (some pink-brown Cu must be left at the end to prove it was in excess). · Apparatus was <strong>not cooled back to room temperature</strong> before reading the final volume: hot gas takes up more space, so the volume seems to fall by too little. (Also correct: heating stopped too early, or air leaked in.)"
      },
      {
        "label": "Origins of CO, SO₂, and NOₓ (4.12–4.15)",
        "hook": "🚗 CO = Limited O₂ · SO₂ = Dirty Fuel · NOₓ = Scorching Air!",
        "detail": "<strong>CO</strong>: incomplete combustion of hydrocarbon fuel in a <strong>limited supply of oxygen</strong>. · <strong>SO₂</strong>: sulfur impurities naturally present in fossil fuels react with oxygen. · <strong>NOₓ</strong>: N₂ and O₂ <strong>from the air</strong> react at the <strong>high temperature</strong> inside the engine."
      },
      {
        "label": "Properties & Uses of Carbon Dioxide (extra: not in the current 4CH1 specification)",
        "hook": "🧯 Heavy + Non-flammable smothers O₂; Pressure dissolves fizz!",
        "detail": "(a) CO₂ is <strong>denser than air</strong> and <strong>does not support combustion</strong>, forming a heavy blanket over fire that excludes oxygen. · (b) CO₂ is moderately <strong>soluble in water under pressure</strong> and reacts slightly to form weakly acidic <strong>carbonic acid (H₂CO₃)</strong> giving tangy fizz."
      },
      {
        "label": "Treatment of the Domestic Water Supply (extra: not in the 4CH1 specification)",
        "hook": "🚰 Filter out the bits, then chlorinate the bugs!",
        "detail": "<strong>Filtration</strong> through sand and gravel removes suspended solids and some microorganisms; <strong>chlorination</strong> then kills the bacteria. Dissolved salts stay in, so tap water is safe to drink but not pure."
      },
      {
        "label": "Air Pollutants: Sources and Adverse Effects",
        "hook": "🩸 CO robs the blood of oxygen · 🌧️ SO₂ and NOₓ make acid rain!",
        "detail": "<strong>CO</strong> reduces the blood's capacity to carry oxygen (it binds to haemoglobin). <strong>SO₂</strong> and <strong>NOₓ</strong> react with water and oxygen in the air to form acids."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 2.13",
        "wrong": "Carbon dioxide causes global warming by creating a hole in the ozone layer that lets extra UV light in.",
        "verdict": "🚨 GREENHOUSE ≠ OZONE HOLE!",
        "why": "CFCs damaged ozone; CO2 absorbs outgoing INFRARED radiation!",
        "right": "Greenhouse gases absorb long-wavelength infrared radiation emitted from Earth's surface and re-emit it."
      },
      {
        "spec": "Edexcel 4CH1 · 4.14",
        "wrong": "Nitrogen oxides in car exhausts form when nitrogen impurities inside petrol burn.",
        "verdict": "🚨 PETROL HAS ALMOST ZERO NITROGEN!",
        "why": "N2 and O2 come from ordinary AIR reacting at extreme engine spark temperatures!",
        "right": "High temperature inside car engines causes nitrogen and oxygen from the AIR to react."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "The liquid turned anhydrous copper(II) sulfate blue, so it is pure water.",
        "verdict": "Common Exam Slip",
        "why": "The colour change only shows that water is present; salty water gives it too. For purity (4CH1 2.50) describe a test: heat the sample and measure its boiling point (or find its melting point).",
        "right": "White anhydrous copper(II) sulfate turns blue, so the liquid contains water. To see whether it is pure, heat it and measure the boiling point: pure water boils at exactly 100 °C at 1 atm, and dissolved impurities raise the boiling point."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Sulfur from the coal dissolves in rain to make acid rain.",
        "verdict": "Common Exam Slip",
        "why": "Sulfur has to burn to sulfur dioxide first (4CH1 4.15–4.16). If you give equations they must balance: S + O₂ → SO₂, then 2SO₂ + O₂ → 2SO₃ and SO₃ + H₂O → H₂SO₄. SO₂ + H₂O → H₂SO₃ (sulfurous acid) is also correct.",
        "right": "Sulfur impurities in the coal burn to form sulfur dioxide. The sulfur dioxide reacts with oxygen and water in the air to form sulfuric acid, which falls as acid rain."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Greenhouse gases trap the Sun's heat like a blanket.",
        "verdict": "Common Exam Slip",
        "why": "'Like a blanket' does not explain how it works, and it is not the Sun's heat that is trapped. Say infrared, say that it comes from the Earth's surface, and say that the gases absorb and re-emit it. The natural greenhouse effect is essential for life; the problem is the extra warming from rising CO₂ (4CH1 2.13).",
        "right": "Visible light and UV from the Sun pass through the atmosphere and warm the Earth's surface. The surface gives out infrared radiation. Greenhouse gases such as CO₂ absorb this infrared and re-emit it in all directions, some of it back to the surface."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Copper(II) sulfate turns pink with water, and cobalt(II) chloride paper turns blue.",
        "verdict": "Common Exam Slip",
        "why": "Give the colour before AND after, and say 'anhydrous': hydrated copper(II) sulfate is blue already. 4CH1 2.49 asks for the copper(II) sulfate test; the cobalt(II) chloride test is a useful extra.",
        "right": "Anhydrous copper(II) sulfate turns from white to blue. Cobalt(II) chloride paper turns from blue to pink."
      }
    ],
    "rapidChecks": [
      {
        "q": "A student's copper-syringe experiment gives 17% O₂ instead of 21%. Give two possible reasons and explain how each one lowers the result.",
        "marks": "4 Marks",
        "points": [
          "<strong>Insufficient copper</strong>: all the Cu is oxidised before all the O₂ has reacted, so the volume falls by too little (some pink-brown Cu must be left at the end to prove it was in excess).",
          "Apparatus was <strong>not cooled back to room temperature</strong> before reading the final volume: hot gas takes up more space, so the volume seems to fall by too little. (Also correct: heating stopped too early, or air leaked in.)"
        ],
        "hook": "🔥 Excess Copper + Cool Before Reading = Exact 21%!"
      },
      {
        "q": "State exactly how carbon monoxide, sulfur dioxide and oxides of nitrogen form when fuels burn in car engines and power stations.",
        "marks": "4 Marks",
        "points": [
          "<strong>CO</strong>: incomplete combustion of hydrocarbon fuel in a <strong>limited supply of oxygen</strong>.",
          "<strong>SO₂</strong>: sulfur impurities naturally present in fossil fuels react with oxygen.",
          "<strong>NOₓ</strong>: <strong>high temperature</strong> inside internal combustion engines provides Ea for <strong>N₂ and O₂ from the air</strong> to react."
        ],
        "hook": "🚗 CO = Limited O₂ · SO₂ = Dirty Fuel · NOₓ = Scorching Air!"
      },
      {
        "q": "Extra (not in the current 4CH1 specification): explain why CO₂ is used in (a) fire extinguishers and (b) carbonated drinks.",
        "marks": "3 Marks",
        "points": [
          "(a) CO₂ is <strong>denser than air</strong> and <strong>does not support combustion</strong>, forming a heavy blanket over fire that excludes oxygen.",
          "(b) CO₂ is moderately <strong>soluble in water under pressure</strong> and reacts slightly to form weakly acidic <strong>carbonic acid (H₂CO₃)</strong> giving tangy fizz."
        ],
        "hook": "🧯 Heavy + Non-flammable smothers O₂; Pressure dissolves fizz!"
      }
    ]
  },
  "chem-organic": {
    "topicId": "chem-organic",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 4.1–4.50C",
    "epTitle": "Crude-Oil Towers, Bromine-Water Glow-Downs & Fruity Ester Perfumes",
    "mnemonics": [
      {
        "label": "Fermentation vs Hydration of Ethene (4.32C–4.33C)",
        "hook": "🍞 Eco Slow Batch (Yeast 30 °C) vs ⚡ Fast Pure Fossil (Ethene 300 °C, 65 atm, H₃PO₄)!",
        "detail": "<strong>Fermentation</strong> (30 °C, anaerobic, yeast enzymes): uses <strong>renewable</strong> sugar crops & low energy/temp, but is a <strong>slow batch process</strong> yielding impure (~15%) aqueous ethanol needing fractional distillation. · <strong>Hydration of ethene</strong> (300 °C, 60–70 atm, H₃PO₄ catalyst): <strong>fast continuous</strong> process with 100% atom economy & pure product, but uses <strong>non-renewable</strong> crude-oil ethene and high energy."
      },
      {
        "label": "Addition vs Condensation Polymerisation (4.44–4.50C)",
        "hook": "🔗 C=C Single Product vs Diol+Diacid + Water Out!",
        "detail": "Monomers: Addition uses 1 monomer type with a <strong>C=C double bond</strong>; Condensation uses monomers with <strong>two functional groups, one at each end</strong> (e.g. diol + dicarboxylic acid). · Products: Addition forms <strong>1 product only</strong> (polymer); Condensation eliminates a <strong>small molecule (H₂O)</strong> alongside the polyester."
      },
      {
        "label": "Structural Isomers & UV Alkane Substitution (4.3 & 4.22)",
        "hook": "☀️ Alkanes need UV sunbeds for Br₂ substitution; Alkenes add Br₂ in the dark!",
        "detail": "<strong>Structural isomers</strong>: same molecular formula, different structural formulae — e.g. butane (CH₃CH₂CH₂CH₃) and methylpropane (CH₃CH(CH₃)CH₃). · Substitution under <strong>ultraviolet (UV) light</strong>: <strong>CH₄ + Br₂ → CH₃Br + HBr</strong> (bromomethane + hydrogen bromide)."
      },
      {
        "label": "Naming, Formulae and Structural Isomerism",
        "hook": "To find isomers: keep the atom count fixed, then redraw the carbon skeleton with a branch or move the functional group.",
        "detail": "Names = stem (carbon count: meth, eth, prop, but…) + suffix (-ane, -ene, -ol, -oic acid)."
      },
      {
        "label": "Alkenes, Cracking and Addition Reactions",
        "hook": "Balance cracking equations by counting C and H atoms on each side.",
        "detail": "Alkenes are unsaturated (contain C=C); general formula CₙH₂ₙ."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 4.28",
        "wrong": "Shaking ethene with bromine water turns it from orange to clear.",
        "verdict": "🚨 NEVER WRITE 'CLEAR'!",
        "why": "Clear means see-through! Write COLOURLESS!",
        "right": "Unsaturated alkenes turn bromine water from orange to COLOURLESS."
      },
      {
        "spec": "Edexcel 4CH1 · 4.41C",
        "wrong": "Warming methanol with propanoic acid and acid catalyst forms propyl methanoate.",
        "verdict": "🚨 BACKWARDS ESTER NAME!",
        "why": "Methanol gives METHYL; propanoic acid gives PROPANOATE → METHYL PROPANOATE!",
        "right": "Alcohol → alkyl (-yl) prefix; Carboxylic acid → alkanoate (-oate) suffix."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Saying the solution turns brown or black — bromine water goes colourless, not brown. Also, some students forget to specify 'in the dark', which excludes the UV-driven radical substitution that would occur with alkanes in bright light.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Describe the test you would carry out to distinguish between ethane and ethene, and state the result for each gas. (3 marks)",
        "right": "Reagent: bromine water / bromine solution (must not say 'bromine gas'); Observation for ethene: decolourises / turns colourless / orange to colourless"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Confusing the two routes — e.g., saying fermentation uses a phosphoric acid catalyst, or that hydration uses yeast. Also, omitting 'anaerobic' for fermentation conditions.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Compare the manufacture of ethanol by fermentation and by hydration of ethene. In your answer, include the raw materials, conditions, and one advantage of each method.",
        "right": "Fermentation raw material: glucose / sugars / sugar cane / biomass (renewable); Fermentation conditions: yeast / enzyme zymase; about 30 °C; anaerobic/no air"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "For (b), students often draw ethene (forgetting the Cl atoms) or draw the repeat unit instead of restoring the C=C. Always check: the monomer must contain a double bond.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A polymer has the repeat unit shown: [–CH₂–CCl₂–]ₙ. (a) Name the type of polymerisation that produced this polymer. (b) Draw the displayed formula of the monomer.",
        "right": "(a) Addition polymerisation (1 mark); (b) Monomer: CH₂=CCl₂ / 1,1-dichloroethene — must show C=C double bond (1 mark)"
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Saying crude oil is a 'compound'. It is a mixture, which is why a physical method works.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: State what is meant by a hydrocarbon and explain why crude oil can be separated by fractional distillation rather than by a chemical reaction.",
        "right": "Hydrocarbon = compound of carbon and hydrogen only (1); Crude oil is a mixture / hydrocarbons not chemically bonded together (1)"
      }
    ],
    "rapidChecks": [
      {
        "q": "Evaluate making ethanol by yeast fermentation vs catalytic hydration of ethene.",
        "marks": "4 Marks",
        "points": [
          "<strong>Fermentation</strong> (30 °C, anaerobic, yeast enzymes): uses <strong>renewable</strong> sugar crops & low energy/temp, but is a <strong>slow batch process</strong> yielding impure (~15%) aqueous ethanol needing fractional distillation.",
          "<strong>Hydration of ethene</strong> (300 °C, 60–70 atm, H₃PO₄ catalyst): <strong>fast continuous</strong> process with 100% atom economy & pure product, but uses <strong>non-renewable</strong> crude-oil ethene and high energy."
        ],
        "hook": "🍞 Eco Slow Batch (Yeast 30 °C) vs ⚡ Fast Pure Fossil (Ethene 300 °C, 65 atm, H₃PO₄)!"
      },
      {
        "q": "Compare addition polymerisation with condensation polymerisation: monomers, products and disposal.",
        "marks": "4 Marks",
        "points": [
          "Monomers: Addition uses 1 monomer type with a <strong>C=C double bond</strong>; Condensation uses monomers with <strong>two functional groups, one at each end</strong> (e.g. diol + dicarboxylic acid).",
          "Products: Addition forms <strong>1 product only</strong> (polymer); Condensation eliminates a <strong>small molecule (H₂O)</strong> alongside the polyester.",
          "Disposal: Addition polymers are inert/non-biodegradable; <strong>biopolyesters are biodegradable</strong>."
        ],
        "hook": "🔗 C=C Single Product vs Diol+Diacid + Water Out!"
      },
      {
        "q": "Define structural isomers (giving both isomers of C₄H₁₀) and write the equation + condition for methane reacting with bromine.",
        "marks": "4 Marks",
        "points": [
          "<strong>Structural isomers</strong>: same molecular formula, different structural formulae — e.g. butane (CH₃CH₂CH₂CH₃) and methylpropane (CH₃CH(CH₃)CH₃).",
          "Substitution under <strong>ultraviolet (UV) light</strong>: <strong>CH₄ + Br₂ → CH₃Br + HBr</strong> (bromomethane + hydrogen bromide)."
        ],
        "hook": "☀️ Alkanes need UV sunbeds for Br₂ substitution; Alkenes add Br₂ in the dark!"
      }
    ]
  },
  "chem-analysis": {
    "topicId": "chem-analysis",
    "specCode": "Edexcel 4CH1",
    "specRefs": "Edexcel 4CH1 · 1.8–1.13 & 2.44–2.50",
    "epTitle": "Forensic Rf Pencils, Lilac Fireworks & Halide Cream-Cheese Shades",
    "mnemonics": [
      {
        "label": "Complete Cation Identification Master Key (2.46–2.47)",
        "hook": "🎆 Crimson Li · Yellow Na · Lilac K · Orange-Red Ca · Blue-Green Cu!",
        "detail": "Flames: <strong>Li⁺ = red/crimson, Na⁺ = yellow, K⁺ = lilac, Ca²⁺ = orange-red, Cu²⁺ = blue-green</strong>. · NaOH(aq): <strong>Cu²⁺ = blue ppt, Fe²⁺ = green ppt, Fe³⁺ = brown/red-brown ppt</strong>; <strong>NH₄⁺</strong> + warm NaOH → NH₃ gas turns damp red litmus blue."
      },
      {
        "label": "Complete Anion Identification Master Key (2.48)",
        "hook": "🥛 Milk (White Cl⁻) → Cream (Br⁻) → Butter (Yellow I⁻)!",
        "detail": "<strong>CO₃²⁻</strong>: dilute HCl → effervescence, gas turns limewater cloudy. · <strong>SO₄²⁻</strong>: dilute HCl + BaCl₂(aq) → <strong>white ppt</strong>. · <strong>Cl⁻ / Br⁻ / I⁻</strong>: dilute HNO₃ + AgNO₃(aq) → <strong>white / cream / yellow ppt</strong>."
      },
      {
        "label": "Simple vs Fractional Distillation & Rf (1.9–1.13)",
        "hook": "🌡️ Close BPs need a Fractionating Column; Rf = Spot ÷ Solvent Front!",
        "detail": "Liquids are miscible with relatively close boiling points → glass-bead <strong>fractionating column</strong> gives repeated condensation/evaporation so the lower-BP ethanol distils over first at about 78 °C. · <strong>Rf = distance moved by spot from baseline ÷ distance moved by solvent front from baseline</strong>."
      },
      {
        "label": "Purity and Why It Matters",
        "hook": "Compare to a literature value",
        "detail": "A pure substance has a sharp, fixed melting point and boiling point."
      },
      {
        "label": "Separation and Purification Techniques",
        "hook": "Match technique to physical property (solubility, boiling point, particle size)",
        "detail": "Filtration: separates insoluble solid from liquid — residue stays on paper, filtrate passes through."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4CH1 · 1.10",
        "wrong": "Draw the chromatography baseline in blue ballpoint pen 2 cm from the bottom of the paper.",
        "verdict": "🚨 INK DISSOLVES IN SOLVENT!",
        "why": "Your baseline will race up the paper with the samples! Use PENCIL!",
        "right": "Draw baseline in pencil because graphite is insoluble in the solvent."
      },
      {
        "spec": "Edexcel 4CH1 · 2.44",
        "wrong": "Test for chlorine gas by holding dry blue litmus paper in the gas; it turns blue to purple.",
        "verdict": "🚨 DAMP LITMUS → RED THEN BLEACHED WHITE!",
        "why": "Dry chlorine doesn't form bleach acid, and Cl2 bleaches litmus WHITE!",
        "right": "Chlorine turns DAMP blue litmus paper red and then bleaches it white."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Add dilute hydrochloric acid, then silver nitrate solution. A white precipitate shows that chloride ions are present.",
        "verdict": "Common Exam Slip",
        "why": "Hydrochloric acid contains chloride ions, so it gives a white precipitate with silver nitrate whatever the sample is. Nitric acid removes carbonate ions, which would also form a precipitate, without adding any chloride.",
        "right": "Add dilute nitric acid, then silver nitrate solution. A white precipitate (silver chloride) shows that chloride ions are present."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "Measure both distances from the bottom edge of the paper: Rf = 6.5 ÷ 11.5 = 0.57.",
        "verdict": "Common Exam Slip",
        "why": "The dye starts on the baseline, not at the edge of the paper. In this example the baseline is 1.5 cm above the bottom edge. Measure to the middle of the spot.",
        "right": "Measure both distances from the pencil baseline: Rf = 5.0 ÷ 10.0 = 0.50."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "A pure substance is natural and has had nothing added to it.",
        "verdict": "Common Exam Slip",
        "why": "That is the everyday meaning. 'Pure' orange juice is a mixture of water, sugars and acids, so a chemist would not call it pure. A mixture melts or boils over a range of temperatures.",
        "right": "A pure substance is a single element or a single compound, not mixed with anything else. It has a fixed melting point and boiling point."
      },
      {
        "spec": "Edexcel 4CH1 · Structured QA",
        "wrong": "The solid left in the filter paper is the filtrate and the liquid that runs through is the residue.",
        "verdict": "Common Exam Slip",
        "why": "Residue = what remains on the paper; filtrate = what has gone through the filter. If you are asked what is ON the paper, name the substance (for example sand), not just 'residue'.",
        "right": "The insoluble solid trapped on the filter paper is the residue. The liquid that passes through is the filtrate."
      }
    ],
    "rapidChecks": [
      {
        "q": "List the five flame-test colours and four NaOH(aq) cation tests required by Edexcel.",
        "marks": "5 Marks",
        "points": [
          "Flames: <strong>Li⁺ = red/crimson, Na⁺ = yellow, K⁺ = lilac, Ca²⁺ = orange-red, Cu²⁺ = blue-green</strong>.",
          "NaOH(aq): <strong>Cu²⁺ = blue ppt, Fe²⁺ = green ppt, Fe³⁺ = brown/red-brown ppt</strong>; <strong>NH₄⁺</strong> + warm NaOH → NH₃ gas turns damp red litmus blue."
        ],
        "hook": "🎆 Crimson Li · Yellow Na · Lilac K · Orange-Red Ca · Blue-Green Cu!"
      },
      {
        "q": "Give reagents and positive observations for CO₃²⁻, SO₄²⁻, Cl⁻, Br⁻, and I⁻.",
        "marks": "4 Marks",
        "points": [
          "<strong>CO₃²⁻</strong>: dilute HCl → effervescence, gas turns limewater cloudy.",
          "<strong>SO₄²⁻</strong>: dilute HCl + BaCl₂(aq) → <strong>white ppt</strong>.",
          "<strong>Cl⁻ / Br⁻ / I⁻</strong>: dilute <strong>HNO₃ + AgNO₃(aq)</strong> → <strong>white / cream / yellow ppt</strong> (milk → cream → butter!)."
        ],
        "hook": "🥛 Milk (White Cl⁻) → Cream (Br⁻) → Butter (Yellow I⁻)!"
      },
      {
        "q": "When separating ethanol (BP 78 °C) from water (BP 100 °C), why use fractional distillation instead of simple distillation, and how is Rf calculated?",
        "marks": "4 Marks",
        "points": [
          "Liquids are miscible with relatively close boiling points → glass-bead <strong>fractionating column</strong> gives repeated condensation/evaporation so the lower-BP ethanol distils over first at about 78 °C.",
          "<strong>Rf = distance moved by spot from baseline ÷ distance moved by solvent front from baseline</strong>."
        ],
        "hook": "🌡️ Close BPs need a Fractionating Column; Rf = Spot ÷ Solvent Front!"
      }
    ]
  },
  "phys-motion": {
    "topicId": "phys-motion",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 1.1–1.10, 1.13 & 1.19–1.21",
    "epTitle": "Velocity-Time Area Triangles, SUVAT Traps & Hairdryer Skydivers",
    "mnemonics": [
      {
        "label": "Skydiver Terminal Velocity Narrative (1.21)",
        "hook": "🪂 Speed ↑ → Drag ↑ → Resultant ↓ → Drag = Weight = Zero Acceleration!",
        "detail": "Initially only <strong>weight acts downward</strong> (drag = 0), so large downward resultant force causes acceleration. · As speed increases, <strong>air resistance (drag) increases</strong> upward, reducing downward resultant force and decreasing acceleration."
      },
      {
        "label": "Thinking vs Braking Distance (1.19–1.20)",
        "hook": "🚗 Brain = Thinking; Tyres/Brakes/Mass = Braking; Speed = BOTH!",
        "detail": "<strong>Tiredness</strong>: increases reaction time → increases <strong>thinking distance only</strong>. · <strong>Icy roads / heavier mass</strong>: less friction / larger KE → increases <strong>braking distance only</strong>."
      },
      {
        "label": "Light-Gate Trolley Acceleration Practical (1.5 & 1.6)",
        "hook": "🚦 Card width ÷ block time = Instant Speed at each Gate!",
        "detail": "Measure width <strong>L</strong> of interrupt card on trolley with a ruler. · Gate 1 records block time t₁ → initial velocity <strong>u = L / t₁</strong>; Gate 2 records t₂ → final velocity <strong>v = L / t₂</strong>."
      },
      {
        "label": "Distance, Displacement, Speed and Velocity",
        "hook": "Draw a number line or sketch and mark start/finish to identify displacement direction.",
        "detail": "Distance is a scalar (magnitude only); displacement is a vector (magnitude + direction)."
      },
      {
        "label": "Acceleration",
        "hook": "Always define a positive direction first, then assign signs to u and v.",
        "detail": "a = (v − u) / t, units m/s²."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 1.7",
        "wrong": "On a velocity-time graph, a flat horizontal line at 15 m/s shows the car has stopped at traffic lights.",
        "verdict": "🚨 v-t ≠ d-t GRAPH TRAP!",
        "why": "Stopped at 15 metres per second?! That's running a red light at 54 km/h!",
        "right": "Horizontal line on v-t graph = constant velocity (zero acceleration); stopped requires v = 0 on the x-axis."
      },
      {
        "spec": "Edexcel 4PH1 · 1.21",
        "wrong": "When the skydiver opens her parachute, air resistance exceeds weight so she moves upwards for 3 seconds.",
        "verdict": "🚨 SHE NEVER FLIES UPWARDS!",
        "why": "Upward resultant force while moving DOWNWARD means she DECELERATES (slows down while still falling)!",
        "right": "Resultant force acts upward opposite to downward velocity, causing rapid deceleration to a lower downward terminal velocity."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Using base × height (72 m) instead of ½ × base × height for the triangular area, doubling the acceleration-phase distance.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A cyclist starts from rest and accelerates uniformly to 12 m/s in 6 s. She then travels at constant speed for 10 s. Calculate the total distance travelled.",
        "right": "Distance while accelerating = area of the triangle = ½ × 6 × 12 = 36 m. Then add 12 × 10 = 120 m at constant speed: total 156 m."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Stating that 'forces balance so the drop stops' — it stops accelerating, not stops moving; it continues at terminal velocity.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Describe, in terms of forces, the motion of a raindrop falling from a cloud to the ground.",
        "right": "When drag has grown to equal weight, the resultant force is zero, so the acceleration is zero and the raindrop keeps falling at a constant speed: its terminal velocity."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Total distance = 5 × 20 + 4 × 20 = 180 m (forgetting the ½ for each triangle, which doubles the distance).",
        "verdict": "Common Exam Slip",
        "why": "Question focus: The velocity–time graph for an object rises in a straight line from (0, 0) to (5 s, 20 m/s), then falls in a straight line to (9 s, 0 m/s). Calculate the total distance travelled.",
        "right": "Distance = area under the graph = ½ × 5 × 20 + ½ × 4 × 20 = 50 + 40 = 90 m (one triangle, ½ × 9 × 20 = 90 m, is also correct)."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Calling velocity a scalar — it is a vector because it specifies a direction as well as a magnitude.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: State the difference between a scalar and a vector, and say which of these are which: speed, velocity, distance, acceleration.",
        "right": "Scalar = magnitude only (1 mark); Vector = magnitude and direction (1 mark)"
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain in terms of forces why a falling ball reaches a constant terminal velocity.",
        "marks": "5 Marks",
        "points": [
          "Initially only <strong>weight acts downward</strong> (drag = 0), so large downward resultant force causes acceleration.",
          "As speed increases, <strong>air resistance (drag) increases</strong> upward, reducing downward resultant force and decreasing acceleration.",
          "Eventually <strong>air resistance equals weight</strong> → <strong>resultant force is zero</strong> → zero acceleration → constant <strong>terminal velocity</strong>."
        ],
        "hook": "🪂 Speed ↑ → Drag ↑ → Resultant ↓ → Drag = Weight = Zero Acceleration!"
      },
      {
        "q": "Categorise tiredness, icy roads, heavier car load, and higher speed by whether they increase thinking distance, braking distance, or both.",
        "marks": "4 Marks",
        "points": [
          "<strong>Tiredness</strong>: increases reaction time → increases <strong>thinking distance only</strong>.",
          "<strong>Icy roads / heavier mass</strong>: less friction / larger KE → increases <strong>braking distance only</strong>.",
          "<strong>Higher speed</strong>: increases <strong>BOTH</strong> (d_think ∝ v, d_brake ∝ v²)."
        ],
        "hook": "🚗 Brain = Thinking; Tyres/Brakes/Mass = Braking; Speed = BOTH!"
      },
      {
        "q": "Describe how to use a single card and two light gates connected to a data logger to find the acceleration of a trolley on a ramp.",
        "marks": "4 Marks",
        "points": [
          "Measure width <strong>L</strong> of interrupt card on trolley with a ruler.",
          "Gate 1 records block time t₁ → initial velocity <strong>u = L / t₁</strong>; Gate 2 records t₂ → final velocity <strong>v = L / t₂</strong>.",
          "Timer records travel time <strong>T</strong> from Gate 1 to Gate 2 → calculate <strong>a = (v − u) / T</strong>."
        ],
        "hook": "🚦 Card width ÷ block time = Instant Speed at each Gate!"
      }
    ]
  },
  "phys-forces": {
    "topicId": "phys-forces",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 1.11–1.33P",
    "epTitle": "g = 10 N/kg Law, Stretched Springs, Seesaw Moments & Egg Crumple Zones",
    "mnemonics": [
      {
        "label": "Crumple Zones & Seatbelts (F = Δp/Δt) (1.26P, 1.28P)",
        "hook": "🛡️ Longer Time Δt → Smaller Rate of Δp → Smaller Force F!",
        "detail": "Passenger/car undergoes the same change in momentum (Δp = mv − mu to zero). · Deforming crumple zone <strong>increases the time taken (Δt)</strong> to come to rest."
      },
      {
        "label": "Hooke's Law Practical (1.22–1.24)",
        "hook": "📏 Subtract original length + Eye-level pointer avoids parallax!",
        "detail": "Measure unstretched length with ruler (+ pointer at eye level to avoid parallax); hang slotted masses in 1 N steps and record new length → calculate <strong>extension = new − original length</strong>. · Plot Force vs Extension: <strong>straight line through the origin</strong> confirms Hooke's Law up to limit of proportionality. <strong>Elastic</strong> = returns to original length when force removed."
      },
      {
        "label": "Cannon / Skater Recoil Conservation of Momentum (1.25P, 1.27P)",
        "hook": "⛸️ Zero Before = Zero After → Heavy skater moves 10× slower backwards!",
        "detail": "Total momentum before = <strong>0 kg m/s</strong> (both stationary). · By conservation of momentum, total momentum after = 0: (5 × 8.0) + (50 × v) = 0 → 40 + 50v = 0 → <strong>v = −0.80 m/s (0.80 m/s backwards)</strong>."
      },
      {
        "label": "Newton's Laws of Motion",
        "hook": "draw a free-body diagram first",
        "detail": "N1L: zero resultant → constant velocity (including rest)."
      },
      {
        "label": "Hooke's Law and Force–Extension Graphs",
        "hook": "read gradient carefully — rise/run in correct units (N and m)",
        "detail": "F = kx, where k is the spring constant in N/m."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 1.26P",
        "wrong": "Seatbelts protect drivers because they absorb the momentum so the driver doesn't lose as much momentum.",
        "verdict": "🚨 SAME Δp — LONGER TIME!",
        "why": "Whether you hit the windscreen or stretch a seatbelt, your velocity drops from 20 m/s to 0 — SAME Δp! It increases TIME!",
        "right": "Same change in momentum occurs over a longer time (F = Δp/t), reducing force."
      },
      {
        "spec": "Edexcel 4PH1 · 1.22",
        "wrong": "A spring has unstretched length 12 cm and stretches to 18 cm under a 3 N load, so spring constant k = 3 / 18 N/cm.",
        "verdict": "🚨 DIVIDED BY TOTAL LENGTH INSTEAD OF EXTENSION!",
        "why": "Extension = 18 − 12 = 6 cm → k = 3 / 6 = 0.5 N/cm!",
        "right": "Always subtract original unstretched length to find extension e = l - l0."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "The graph stops being straight at 8 N, so 8 N is the elastic limit.",
        "verdict": "Common Exam Slip",
        "why": "The graph is a straight line through the origin up to 8 N and then curves. The end of the straight line marks the limit of proportionality.",
        "right": "8 N is the limit of proportionality. The elastic limit, where permanent deformation begins, is usually slightly beyond it."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "10 × d = 18, so the third weight goes 1.8 m from the pivot.",
        "verdict": "Common Exam Slip",
        "why": "30 N at 0.6 m on the left gives 18 N m; 20 N is already at 0.5 m on the right. Count every moment on that side before finding d.",
        "right": "The 20 N weight already gives 10 N m clockwise, so 10 × d = 18 − 10 = 8 and d = 0.8 m from the pivot."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Two cars are now moving instead of one, so v = 15/2 = 7.5 m/s.",
        "verdict": "Common Exam Slip",
        "why": "A 1200 kg car at 15 m/s hits a stationary 800 kg car and they stick together. Halving the speed only works if the two masses are equal.",
        "right": "Momentum is conserved: 1200 × 15 = (1200 + 800) × v, so v = 18 000/2000 = 9 m/s."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Two effects of a force: it can speed an object up, and it can slow an object down.",
        "verdict": "Common Exam Slip",
        "why": "Speeding up and slowing down are both changes of speed, so they count as one effect and earn one mark.",
        "right": "Two different effects, e.g. a force can change an object's speed, and it can change its shape (or its direction)."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain using momentum why a car crumple zone reduces injury in a crash.",
        "marks": "3 Marks",
        "points": [
          "Passenger/car undergoes the same change in momentum (Δp = mv − mu to zero).",
          "Deforming crumple zone <strong>increases the time taken (Δt)</strong> to come to rest.",
          "Since <strong>F = (mv − mu) / t</strong>, larger Δt <strong>reduces the rate of change of momentum / resultant force</strong> acting on passengers."
        ],
        "hook": "🛡️ Longer Time Δt → Smaller Rate of Δp → Smaller Force F!"
      },
      {
        "q": "Describe how to test whether a spring obeys Hooke's Law and define elastic behaviour.",
        "marks": "4 Marks",
        "points": [
          "Measure unstretched length with ruler (+ pointer at eye level to avoid parallax); hang slotted masses in 1 N steps and record new length → calculate <strong>extension = new − original length</strong>.",
          "Plot Force vs Extension: <strong>straight line through the origin</strong> confirms Hooke's Law up to limit of proportionality. <strong>Elastic</strong> = returns to original length when force removed."
        ],
        "hook": "📏 Subtract original length + Eye-level pointer avoids parallax!"
      },
      {
        "q": "A stationary 50 kg ice skater throws a 5 kg medicine ball forward at +8.0 m/s. Calculate the skater's recoil velocity.",
        "marks": "4 Marks",
        "points": [
          "Total momentum before = <strong>0 kg m/s</strong> (both stationary).",
          "By conservation of momentum, total momentum after = 0: (5 × 8.0) + (50 × v) = 0 → 40 + 50v = 0 → <strong>v = −0.80 m/s (0.80 m/s backwards)</strong>."
        ],
        "hook": "⛸️ Zero Before = Zero After → Heavy skater moves 10× slower backwards!"
      }
    ]
  },
  "phys-energy": {
    "topicId": "phys-energy",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 4.1–4.19P",
    "epTitle": "Speed-Squared KE Trap, Sankey Fat Arrows & Matte-Black Boba Mugs",
    "mnemonics": [
      {
        "label": "Loft Insulation Design (4.6–4.10)",
        "hook": "🏠 Trapped Air cuts Conduction & Convection; Shiny Foil bounces IR!",
        "detail": "Fibreglass traps small pockets of air: air is a poor <strong>conductor</strong> (insulator), and trapping it in tiny pockets prevents <strong>convection currents</strong> circulating. · Shiny silver foil has low emissivity & high reflectivity, reflecting <strong>infrared radiation</strong> back into the room."
      },
      {
        "label": "Crane Motor Efficiency & Power (4.4, 4.11–4.17)",
        "hook": "🏗️ Useful mgh ÷ Input Pt = Clean % Efficiency!",
        "detail": "Useful output = GPE = mgh = 150 × 10 × 2.0 = <strong>3,000 J</strong>. · Total electrical input = P × t = 500 × 8 = <strong>4,000 J</strong>."
      },
      {
        "label": "Comparing IR Absorption of Matte Black vs Shiny Cans (4.8–4.9)",
        "hook": "🥫 Same Distance + Same Water Mass + Lids On = Fair IR Test!",
        "detail": "Use identical metal cans filled with <strong>equal volume/mass of water at the same starting temperature</strong>. · Place both at the <strong>exact same distance</strong> from a central radiant heater (equal IR intensity) with insulated lids (preventing convection/evaporation difference) → measure ΔT after 10 min; matte black shows larger temp rise."
      },
      {
        "label": "Energy Stores and Transfers",
        "hook": "List all stores at each stage",
        "detail": "There are 8 key energy stores: kinetic, GPE, chemical, elastic, nuclear, internal (thermal), electrostatic, magnetic."
      },
      {
        "label": "Conservation of Energy and Key Equations",
        "hook": "Identify the energy stores at start and end",
        "detail": "Conservation of energy: total energy is always constant in a closed system."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 4.7",
        "wrong": "When water at the bottom of a pan is heated, the water particles expand, become less dense, and float to the top.",
        "verdict": "🚨 PARTICLES NEVER EXPAND!",
        "why": "Individual H2O molecules do not puff up like marshmallows! Particles move faster and further apart so the FLUID becomes less dense!",
        "right": "Heated water molecules move faster & further apart → bulk liquid expands → becomes less dense and rises."
      },
      {
        "spec": "Edexcel 4PH1 · 4.3",
        "wrong": "A lamp is 25% efficient because 25% of the electrical energy stays useful light and 75% is destroyed.",
        "verdict": "🚨 ENERGY IS NEVER DESTROYED!",
        "why": "75% is dissipated/transferred to the thermal store of the surroundings!",
        "right": "Conservation of energy: energy cannot be created or destroyed, only transferred/dissipated."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "v² = 28 000 ÷ 70 = 400, so v = 20 m/s.",
        "verdict": "Common Exam Slip",
        "why": "Skier question (70 kg, slope 40 m high, no friction). This forgets the ½ in ½mv²: double the energy before you divide by the mass.",
        "right": "½mv² = 28 000 J, so v² = 2 × 28 000 ÷ 70 = 800 and v = 28.3 m/s."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Multiplying by efficiency instead of dividing: 30 000 × 0.60 = 18 000 W (incorrect — this would be less than useful output).",
        "verdict": "Common Exam Slip",
        "why": "Pump question (200 kg of water per second, 15 m deep, 60% efficient). The input power must come out bigger than the useful 30 000 W.",
        "right": "Input power = useful power ÷ efficiency = 30 000 ÷ 0.60 = 50 000 W (50 kW)."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Saying wind produces 'no pollution' without qualification — manufacturing turbines and transmitting electricity do have environmental impacts.",
        "verdict": "Common Exam Slip",
        "why": "Examiners ignore vague words such as 'no pollution' or 'clean'. Name the gas and say when.",
        "right": "Wind turbines release no carbon dioxide (a greenhouse gas) while they are generating."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Calling electricity an energy 'store' — it is a transfer mechanism (electrical working), not a store.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A torch contains a battery, a bulb and a switch. (a) Name the energy store in the battery. (b) Describe the sequence of energy transfers.",
        "right": "Chemical store (1 mark); Energy transferred electrically / by electrical working from battery to bulb (1 mark)"
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain how trapped air in fibreglass loft insulation AND shiny foil backing reduce household heat loss.",
        "marks": "4 Marks",
        "points": [
          "Fibreglass traps small pockets of air: air is a poor <strong>conductor</strong> (insulator), and trapping it in tiny pockets prevents <strong>convection currents</strong> circulating.",
          "Shiny silver foil has low emissivity & high reflectivity, reflecting <strong>infrared radiation</strong> back into the room."
        ],
        "hook": "🏠 Trapped Air cuts Conduction & Convection; Shiny Foil bounces IR!"
      },
      {
        "q": "An electric motor draws 500 W for 8 s to lift a 150 kg crate by 2.0 m (g = 10 N/kg). Calculate useful GPE gained, total input energy, and % efficiency.",
        "marks": "4 Marks",
        "points": [
          "Useful output = GPE = mgh = 150 × 10 × 2.0 = <strong>3,000 J</strong>.",
          "Total electrical input = P × t = 500 × 8 = <strong>4,000 J</strong>.",
          "Efficiency = (3,000 ÷ 4,000) × 100% = <strong>75%</strong> (1,000 J dissipated as heat via friction & wire resistance)."
        ],
        "hook": "🏗️ Useful mgh ÷ Input Pt = Clean % Efficiency!"
      },
      {
        "q": "Describe a fair test comparing infrared absorption by a matte black can and a shiny silver can placed near a radiant heater.",
        "marks": "4 Marks",
        "points": [
          "Use identical metal cans filled with <strong>equal volume/mass of water at the same starting temperature</strong>.",
          "Place both at the <strong>exact same distance</strong> from a central radiant heater (equal IR intensity) with insulated lids (preventing convection/evaporation difference) → measure ΔT after 10 min; matte black shows larger temp rise."
        ],
        "hook": "🥫 Same Distance + Same Water Mass + Lids On = Fair IR Test!"
      }
    ]
  },
  "phys-thermal": {
    "topicId": "phys-thermal",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 4.6–4.10 & 5.3–5.22",
    "epTitle": "−273 °C Absolute Zero, Kelvin Traps & Piston Gas Laws",
    "mnemonics": [
      {
        "label": "Particle Explanation of Gas Pressure vs T (5.15–5.21)",
        "hook": "🔥 Faster molecules = Hit Oftener + Hit Harder → Bigger F/A!",
        "detail": "Higher Kelvin temperature increases the <strong>average kinetic energy and speed</strong> of gas molecules. · Molecules collide with the container walls <strong>more frequently</strong> AND each collision exerts a <strong>greater force (larger change in momentum)</strong>."
      },
      {
        "label": "Liquid Pressure p = hρg (5.7)",
        "hook": "🌊 Total Pressure = Air on top + hρg water column!",
        "detail": "Water pressure ΔP = hρg = 15 × 1,030 × 10 = <strong>154,500 Pa</strong>. · Total pressure = P_atm + hρg = 101,000 + 154,500 = <strong>255,500 Pa (256 kPa)</strong>."
      },
      {
        "label": "Density of an Irregular Solid Practical (5.3–5.4)",
        "hook": "🪨 Weigh DRY first + Eye-Level Meniscus!",
        "detail": "Measure mass <strong>m</strong> of the <strong>dry</strong> pebble on an electronic balance. · Fill a measuring cylinder partly with water, record initial volume V₁ at eye level (bottom of meniscus); gently lower pebble on thin thread until submerged, record V₂ → <strong>V = V₂ − V₁</strong>."
      },
      {
        "label": "The Kinetic Particle Model",
        "hook": "visualise particle scale",
        "detail": "Solids: closely packed, regular lattice, vibrate about fixed positions."
      },
      {
        "label": "Temperature, Internal Energy and Thermal Expansion",
        "hook": "link macroscopic observation to particle-level explanation",
        "detail": "Temperature measures average kinetic energy of particles; it is NOT the same as internal energy."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 5.19",
        "wrong": "Heating a gas from 20 °C to 40 °C doubles the average kinetic energy of its molecules.",
        "verdict": "🚨 CELSIUS RATIO CRIME!",
        "why": "293 K to 313 K is barely a 7% bump! Average KE is proportional to KELVIN temperature!",
        "right": "Average KE ∝ Kelvin temperature (T in K = °C + 273)."
      },
      {
        "spec": "Edexcel 4PH1 · 5.5",
        "wrong": "Sharpening a knife increases the force your hand applies to the tomato.",
        "verdict": "🚨 SAME FORCE — SMALLER AREA!",
        "why": "Blade edge has tiny surface area A → since P = F/A, smaller A produces HUGE PRESSURE!",
        "right": "Sharp edge reduces contact area A so the same force F creates much larger pressure P = F/A."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Many students describe only lattice vibration and forget the crucial role of free electrons in metals — the primary reason metals conduct so much better than non-metals.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Explain how thermal energy is transferred through a metal rod when one end is heated, using the kinetic particle model. ",
        "right": "Particles at the hot end gain kinetic energy / vibrate more vigorously; Energy transferred to neighbours by collisions / lattice vibration"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Using the final temperature (100 °C) instead of the temperature change (ΔT = 80 °C) — always subtract initial from final temperature.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A student heats 0.25 kg of water in a kettle. The water starts at 20 °C and reaches 100 °C. Calculate the energy transferred to the water.",
        "right": "ΔT = 80 °C / 80 K (correct temperature change); Correct substitution into E = mcΔT"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Students often state that the vacuum 'stops radiation' — it does not. The vacuum eliminates conduction and convection; the silvered walls reduce radiation.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A vacuum flask keeps hot liquids hot and cold liquids cold. Explain how the design of a vacuum flask reduces heat transfer by conduction, convection, and radiation.",
        "right": "Conduction: vacuum has no / very few particles, so conduction cannot occur (1 mark); Conduction: glass is a poor conductor (1 mark)"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Confusing liquids and gases by saying liquid particles are 'far apart' — liquid particles are close together (only the arrangement is random), it is gas particles that are widely separated.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Using the kinetic particle model, describe the arrangement, separation and motion of the particles in (a) a solid, (b) a liquid, and (c) a gas.",
        "right": "Solid: regularly arranged / lattice and closely packed (1); Solid: vibrate about fixed positions / cannot move past each other (1)"
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain in terms of particles why heating a fixed mass of gas in a rigid container increases its pressure.",
        "marks": "4 Marks",
        "points": [
          "Higher Kelvin temperature increases the <strong>average kinetic energy and speed</strong> of gas molecules.",
          "Molecules collide with the container walls <strong>more frequently</strong> AND each collision exerts a <strong>greater force (larger change in momentum)</strong>.",
          "Since <strong>Pressure = Force / Area</strong> (and area is constant), pressure increases."
        ],
        "hook": "🔥 Faster molecules = Hit Oftener + Hit Harder → Bigger F/A!"
      },
      {
        "q": "A diver descends 15 m in seawater (ρ = 1,030 kg/m³, g = 10 N/kg) where atmospheric pressure is 101,000 Pa. Calculate total pressure on the diver.",
        "marks": "4 Marks",
        "points": [
          "Water pressure ΔP = hρg = 15 × 1,030 × 10 = <strong>154,500 Pa</strong>.",
          "Total pressure = P_atm + hρg = 101,000 + 154,500 = <strong>255,500 Pa (256 kPa)</strong>."
        ],
        "hook": "🌊 Total Pressure = Air on top + hρg water column!"
      },
      {
        "q": "Describe how to determine the density of a small irregular pebble accurately.",
        "marks": "4 Marks",
        "points": [
          "Measure mass <strong>m</strong> of the <strong>dry</strong> pebble on an electronic balance.",
          "Fill a measuring cylinder partly with water, record initial volume V₁ at eye level (bottom of meniscus); gently lower pebble on thin thread until submerged, record V₂ → <strong>V = V₂ − V₁</strong>.",
          "Calculate <strong>ρ = m / V</strong>."
        ],
        "hook": "🪨 Weigh DRY first + Eye-Level Meniscus!"
      }
    ]
  },
  "phys-waves": {
    "topicId": "phys-waves",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 3.1–3.7, 3.9 & 3.14–3.22 (Doppler effect, 3.8: see Sound & the EM Spectrum)",
    "epTitle": "Ripple-Tank Wavefronts, Snell's Ray-Box & Diamond Critical Angles",
    "mnemonics": [
      {
        "label": "Two Conditions & Optical Fibre Cladding (3.20–3.21)",
        "hook": "💡 Denser-to-Less-Dense + i > c = 100% Bounce!",
        "detail": "Condition 1: Light must travel from a <strong>more optically dense medium (higher n core) toward a less optically dense medium (lower n cladding/air)</strong>. · Condition 2: Angle of incidence <strong>i must be greater than the critical angle c</strong> (sin c = 1/n) at every bounce along the inner core wall, so <strong>all the light is reflected back into the core</strong> each time and the pulse follows the fibre round the bend."
      },
      {
        "label": "Refraction Practical Precision (3.17 & 3.19)",
        "hook": "📐 Narrow beam + Sharp X crosses + sin i vs sin r gradient!",
        "detail": "Use a <strong>narrow single slit / thin beam</strong> and mark the <strong>centre</strong> of the beam with sharp pencil crosses far apart. · Repeat for <strong>at least 5 different angles of incidence</strong> (e.g. 20° to 70°) and plot <strong>sin i vs sin r</strong> so gradient averages out random protractor errors."
      },
      {
        "label": "Role of Cladding in Optical Fibres (3.20 & 3.21)",
        "hook": "🔬 High-n Core + Lower-n Cladding = Leak-Proof TIR!",
        "detail": "TIR requires light to meet a boundary with a <strong>less optically dense medium (n_core > n_cladding)</strong>. · Cladding protects the core surface from scratches/moisture and prevents light leaking between touching fibres in a bundle."
      },
      {
        "label": "Wave Quantities and the Wave Equation",
        "hook": "unit analysis",
        "detail": "T = 1/f: period and frequency are reciprocals."
      },
      {
        "label": "Reflection of Light",
        "hook": "draw a diagram",
        "detail": "Angles of incidence and reflection are measured from the normal, not the surface."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 3.5 & 3.14",
        "wrong": "When red light enters glass from air, its speed and frequency both decrease while wavelength stays constant.",
        "verdict": "🚨 FREQUENCY NEVER CHANGES IN REFRACTION!",
        "why": "If frequency changed, red light would change colour inside your spectacles!",
        "right": "Frequency f stays CONSTANT; wave speed v decreases so wavelength λ decreases (v = fλ)."
      },
      {
        "spec": "Edexcel 4PH1 · 3.3",
        "wrong": "When measuring wavelength in a ripple tank, measure from one crest to the adjacent trough.",
        "verdict": "🚨 CREST-TO-TROUGH IS ONLY HALF A WAVELENGTH (½λ)!",
        "why": "Measure CREST-TO-CREST (or across 10 wavelengths and divide by 10)!",
        "right": "Wavelength λ is the distance between two consecutive points in phase (crest to next crest)."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Confusing period and frequency — e.g. writing T = 40/8 = 5 s instead of using T = 1/f. Also forgetting units on the final answer.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A student measures that 40 complete water waves pass a fixed point in 8 seconds, and adjacent crests are 0.25 m apart. Find the frequency, period and speed.",
        "right": "f = 40/8 = 5 Hz (1 mark); T = 1/5 = 0.2 s (1 mark)"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Inverting Snell's law and writing n = sin r / sin i (giving n less than 1 for glass). Also: forgetting to check whether TIR occurs by comparing angles.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A ray of light in air strikes a glass block at an angle of incidence of 48°. The angle of refraction inside the glass is 30°. Find the refractive index.",
        "right": "n = sin 48° / sin 30° (correct substitution) (1 mark); n = 1.49 (accept 1.48–1.50) with no unit (1 mark)"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "For part (b): dividing the wrong way round (object distance ÷ image distance = 0.4), or mixing a height with a distance in the same ratio. For part (c): saying light is reflected by mirrors inside the fibre, rather than TIR.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A student uses a converging lens of focal length 5 cm to examine a postage stamp placed 3 cm from the lens. (a) State whether the image is real or virtual, and upright or inverted, and explain why.",
        "right": "Virtual and upright (1 mark); Because the object is inside F / inside the focal length (3 cm < 5 cm) (1 mark)"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Saying waves transfer 'particles' or matter — they transfer energy (and information), not matter.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: (a) State one difference between a transverse wave and a longitudinal wave. [1] (b) Give one example of each type of wave. [2]",
        "right": "Transverse = oscillation perpendicular to travel; longitudinal = oscillation parallel to travel (1 mark); Correct transverse example, e.g. light / water surface / string (1 mark)"
      }
    ],
    "rapidChecks": [
      {
        "q": "State both conditions required for Total Internal Reflection and explain how an optical fibre transmits light pulses round bends.",
        "marks": "4 Marks",
        "points": [
          "Condition 1: Light must travel from a <strong>more optically dense medium (higher n core) toward a less optically dense medium (lower n cladding/air)</strong>.",
          "Condition 2: Angle of incidence <strong>i must be greater than the critical angle c</strong> (sin c = 1/n) at every bounce along the inner core wall, so <strong>all the light is reflected back into the core</strong> each time and the pulse follows the fibre round the bend."
        ],
        "hook": "💡 Denser-to-Less-Dense + i > c = 100% Bounce!"
      },
      {
        "q": "Give four ways to improve accuracy when measuring refractive index with a ray box and Perspex block.",
        "marks": "4 Marks",
        "points": [
          "Use a <strong>narrow single slit / thin beam</strong> and mark the <strong>centre</strong> of the beam with sharp pencil crosses far apart.",
          "Repeat for <strong>at least 5 different angles of incidence</strong> (e.g. 20° to 70°) and plot <strong>sin i vs sin r</strong> so gradient averages out random protractor errors."
        ],
        "hook": "📐 Narrow beam + Sharp X crosses + sin i vs sin r gradient!"
      },
      {
        "q": "Explain why optical fibres in endoscopes have a high-refractive-index glass core surrounded by a lower-refractive-index glass cladding.",
        "marks": "3 Marks",
        "points": [
          "TIR requires light to meet a boundary with a <strong>less optically dense medium (n_core > n_cladding)</strong>.",
          "Cladding protects the core surface from scratches/moisture and prevents light leaking between touching fibres in a bundle."
        ],
        "hook": "🔬 High-n Core + Lower-n Cladding = Leak-Proof TIR!"
      }
    ]
  },
  "phys-sound-em": {
    "topicId": "phys-sound-em",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 3.8–3.13 & 3.23–3.29P",
    "epTitle": "Ambulance Wavefront Squash, Oscilloscope Pitch & Gamma Sterilisers",
    "mnemonics": [
      {
        "label": "EM Spectrum Dangers & Precautions (3.10–3.13)",
        "hook": "☢️ Short λ = High f = High Ionising Punch!",
        "detail": "Higher frequency = <strong>greater energy per wave/photon</strong> = more ionising. · <strong>UV</strong>: damages surface cells (sunburn, skin cancer, snow blindness) → wear sunscreen & UV-absorbing glasses."
      },
      {
        "label": "Two-Microphone Speed of Sound Practical (3.25P)",
        "hook": "🎤 Two Mics + Electronic Timer = Zero Reaction-Time Error!",
        "detail": "Place two microphones a measured distance <strong>d</strong> apart (e.g. 2.00 m with metre rule) connected to a fast <strong>digital timer / dual-beam oscilloscope</strong>. · Tap two metal blocks near Mic 1 (starts timer) → stops at Mic 2 → record time <strong>t</strong>, repeat for several distances, and find gradient of d vs t (<strong>v = d / t</strong>)."
      },
      {
        "label": "Ultrasound Echo Depth Calculation (3.23–3.25P)",
        "hook": "🐬 Echoes go Down AND Up — Always ÷ 2!",
        "detail": "Total distance = v × t = 1,520 × 0.80 = 1,216 m → Depth = 1,216 ÷ 2 = <strong>608 m</strong>. · Ultrasound frequency is <strong>above 20,000 Hz (20 kHz)</strong>, exceeding the upper limit of human hearing (20 Hz – 20 kHz)."
      },
      {
        "label": "Sound as a Longitudinal Wave",
        "hook": "Visualise particle motion",
        "detail": "Sound is a longitudinal wave — particle vibrations are parallel to the direction of wave travel."
      },
      {
        "label": "Speed of Sound and Measuring It",
        "hook": "Use v = f × λ",
        "detail": "Speed of sound in air ≈ 330–340 m/s; faster in liquids and solids."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 3.10",
        "wrong": "Gamma rays reach Earth from a distant supernova much earlier than radio waves because gamma rays have higher frequency so travel faster in space.",
        "verdict": "🚨 ALL EM WAVES HAVE IDENTICAL VACUUM SPEED!",
        "why": "3.0 × 10^8 m/s for every single member of the EM family in a vacuum!",
        "right": "All electromagnetic waves travel at the same speed (3 × 10^8 m/s) in a vacuum."
      },
      {
        "spec": "Edexcel 4PH1 · 3.12",
        "wrong": "Microwave ovens cook food by emitting radioactive nuclear waves into water.",
        "verdict": "🚨 MICROWAVES ARE NON-IONISING EM WAVES, NOT NUCLEAR!",
        "why": "Zero radioactivity in your kitchen microwave — water molecules simply absorb microwave energy and heat up!",
        "right": "Microwaves are non-ionising electromagnetic waves absorbed by water/fat molecules in food."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Stating that light travels faster than sound without explaining WHY sound cannot travel through a vacuum at all.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Explain why sound cannot travel through a vacuum, but light can.",
        "right": "Sound needs a medium: particles that vibrate and pass the energy on. A vacuum has no particles, so nothing carries it. Light is an electromagnetic wave (oscillating electric and magnetic fields), so it needs no medium."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Forgetting to divide by 2 in part (a), giving 0.123 m instead of 0.0616 m.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A doctor uses an ultrasound scanner to find a kidney stone. A pulse is sent into the body and an echo is detected 80 × 10^-6 s later. The speed of ultrasound in the body is 1540 m/s. Calculate the depth of the stone.",
        "right": "depth = (v × t) / 2 = (1540 × 80 × 10^-6) / 2 = 0.0616 m (about 6.2 cm)"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Confusing infrared with ultraviolet, or placing visible light at the wrong position relative to UV and IR.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: State the order of the electromagnetic spectrum from lowest to highest frequency, and for any TWO regions, describe one use and one hazard.",
        "right": "Radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays. Infrared is just below visible light in frequency; ultraviolet is just above it."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Describing the particles as travelling along with the wave, rather than vibrating about a fixed rest position.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Describe how a vibrating loudspeaker cone produces a sound wave in the air in front of it. Use the words compression and rarefaction in your answer.",
        "right": "Cone moves forward: particles are pushed together, making a compression (high pressure). Cone moves back: particles spread apart, making a rarefaction (low pressure). The particles only vibrate to and fro about fixed positions, parallel to the wave direction; they do not travel along with it."
      }
    ],
    "rapidChecks": [
      {
        "q": "Link increasing frequency across the EM spectrum to hazard severity, naming hazards and precautions for UV and X-rays/Gamma.",
        "marks": "4 Marks",
        "points": [
          "Higher frequency = <strong>greater energy per wave/photon</strong> = more ionising.",
          "<strong>UV</strong>: damages surface cells (sunburn, skin cancer, snow blindness) → wear sunscreen & UV-absorbing glasses.",
          "<strong>X-rays & Gamma</strong>: penetrating ionising radiation mutates DNA / causes cancer → lead shielding, stand behind screen, film-badge dosimeters."
        ],
        "hook": "☢️ Short λ = High f = High Ionising Punch!"
      },
      {
        "q": "Describe an accurate lab method to measure the speed of sound in air without relying on human reaction time.",
        "marks": "4 Marks",
        "points": [
          "Place two microphones a measured distance <strong>d</strong> apart (e.g. 2.00 m with metre rule) connected to a fast <strong>digital timer / dual-beam oscilloscope</strong>.",
          "Tap two metal blocks near Mic 1 (starts timer) → stops at Mic 2 → record time <strong>t</strong>, repeat for several distances, and find gradient of d vs t (<strong>v = d / t</strong>)."
        ],
        "hook": "🎤 Two Mics + Electronic Timer = Zero Reaction-Time Error!"
      },
      {
        "q": "A ship sends an ultrasound pulse into water (v = 1,520 m/s) and detects the seabed echo 0.80 s later. Calculate seabed depth and state why humans can't hear ultrasound.",
        "marks": "3 Marks",
        "points": [
          "Total distance = v × t = 1,520 × 0.80 = 1,216 m → Depth = 1,216 ÷ 2 = <strong>608 m</strong>.",
          "Ultrasound frequency is <strong>above 20,000 Hz (20 kHz)</strong>, exceeding the upper limit of human hearing (20 Hz – 20 kHz)."
        ],
        "hook": "🐬 Echoes go Down AND Up — Always ÷ 2!"
      }
    ]
  },
  "phys-electricity": {
    "topicId": "phys-electricity",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 2.1–2.28P",
    "epTitle": "E=QV Volt-Backpacks, Filament S-Curves & Balloon Hair Static",
    "mnemonics": [
      {
        "label": "Earth Wire + Fuse Fault Chain (2.2–2.3)",
        "hook": "🔌 Live hits Metal → Earth Surge → Fuse Melts → Safe!",
        "detail": "Current flows through the very low-resistance <strong>earth wire</strong> to ground, causing a <strong>very large surge in current</strong>. · Large current heats and <strong>melts the thin fuse wire</strong> in the live line, breaking the circuit so casing cannot electrocute user."
      },
      {
        "label": "Electrostatic Spray Painting (2.27P–2.28P)",
        "hook": "🎨 Like charges spread mist; Opposite charges hug the frame!",
        "detail": "Paint droplets all have the <strong>same (+) charge so they repel each other</strong>, spreading into a fine, even mist (no clumps). · Opposite charges attract: (+) paint is <strong>attracted to the (−) metal frame</strong>, coating evenly into awkward corners/back surfaces with far less wasted overspray."
      },
      {
        "label": "Thermistor / LDR Sensing Circuits (2.11–2.13)",
        "hook": "🌡️ Hotter → Thermistor R ↓ → Current I ↑ → V_fixed = IR ↑!",
        "detail": "As temperature increases, <strong>resistance of the thermistor decreases</strong> (TURD). · Total circuit resistance decreases → <strong>circuit current I increases</strong>."
      },
      {
        "label": "Current, Charge and EMF",
        "hook": "Write out what you know (I, Q, t, W, V)",
        "detail": "I = Q / t; current (A) = charge (C) ÷ time (s)."
      },
      {
        "label": "Resistance and Ohm's Law",
        "hook": "Sketch the I–V graph shape first before calculating",
        "detail": "R = V / I; unit is ohm (Ω)."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 2.24P",
        "wrong": "Rubbing an acetate rod with a cloth makes the rod positive because positive protons rub off the cloth onto the rod.",
        "verdict": "🚨 PROTON MOVEMENT CRIME!",
        "why": "If protons rubbed off your jumper, you'd be performing nuclear transmutation in your bedroom!",
        "right": "Acetate becomes positive because negative ELECTRONS transfer from the rod onto the cloth."
      },
      {
        "spec": "Edexcel 4PH1 · 2.7 and 2.10",
        "wrong": "Adding a second lamp in parallel with the first lamp increases the total resistance of the circuit.",
        "verdict": "🚨 PARALLEL PATHS LOWER TOTAL RESISTANCE!",
        "why": "Opening a second checkout lane at FairPrice reduces the bottleneck — total R drops and battery current rises!",
        "right": "Adding components in parallel provides an extra current path, decreasing total resistance."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Students often calculate the total p.d. (9 V) divided by one resistor alone, ignoring that p.d. is shared in series.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A battery of e.m.f. 9 V is connected to a 6 Ω resistor and a 3 Ω resistor in series. Calculate the total resistance, then the current.",
        "right": "R_T = 9 Ω (1 mark); I = V / R_T with V = 9 V / correct substitution (1 mark)"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Choosing the 5 A fuse without checking if it exceeds the operating current (5.2 A > 5 A means it would blow immediately).",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A 1200 W kettle and a 60 W lamp are both connected to the 230 V mains supply. (a) Calculate the current drawn by the kettle. (c) Choose its fuse from 3 A, 5 A or 13 A.",
        "right": "The kettle takes I = P / V = 1200 / 230 = 5.2 A, so a 3 A or 5 A fuse would blow in normal use. Fit the 13 A fuse, the next size above the normal current."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Saying 'the lamp is non-ohmic because it uses alternating current' — the non-linear behaviour is due to temperature change, not AC/DC.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Explain, using ideas about electrons, why a filament lamp has a non-linear (curved) I–V characteristic.",
        "right": "Graph curves / becomes less steep at higher voltage (not a straight line) (1 mark); As current increases, filament temperature increases / the lamp gets hotter (1 mark)"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Saying protons were transferred from rod to cloth — protons are fixed in the nucleus.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Name the type of charge on a polythene rod after it has been rubbed with a woollen cloth, and state which particles were transferred.",
        "right": "Negatively charged (1 mark); Electrons transferred from cloth to rod (1 mark)"
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain how an earth wire and fuse work together if a frayed live wire touches a toaster's metal casing, and why plastic hairdryers lack an earth wire.",
        "marks": "4 Marks",
        "points": [
          "Current flows through the very low-resistance <strong>earth wire</strong> to ground, causing a <strong>very large surge in current</strong>.",
          "Large current heats and <strong>melts the thin fuse wire</strong> in the live line, breaking the circuit so casing cannot electrocute user.",
          "Plastic casing is an electrical insulator (<strong>double insulation</strong>) — cannot become live, so no earth wire needed."
        ],
        "hook": "🔌 Live hits Metal → Earth Surge → Fuse Melts → Safe!"
      },
      {
        "q": "Explain two advantages of giving paint droplets a positive charge and a bicycle frame a negative charge.",
        "marks": "4 Marks",
        "points": [
          "Paint droplets all have the <strong>same (+) charge so they repel each other</strong>, spreading into a fine, even mist (no clumps).",
          "Opposite charges attract: (+) paint is <strong>attracted to the (−) metal frame</strong>, coating evenly into awkward corners/back surfaces with far less wasted overspray."
        ],
        "hook": "🎨 Like charges spread mist; Opposite charges hug the frame!"
      },
      {
        "q": "Explain how an NTC thermistor in series with a fixed resistor can produce an increasing voltmeter reading across the fixed resistor when a room gets hotter.",
        "marks": "4 Marks",
        "points": [
          "As temperature increases, <strong>resistance of the thermistor decreases</strong> (TURD).",
          "Total circuit resistance decreases → <strong>circuit current I increases</strong>.",
          "For the fixed resistor (constant R), <strong>V = I × R increases</strong> (it takes a larger share of the supply voltage)."
        ],
        "hook": "🌡️ Hotter → Thermistor R ↓ → Current I ↑ → V_fixed = IR ↑!"
      }
    ]
  },
  "phys-magnetism": {
    "topicId": "phys-magnetism",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 6.1–6.20P",
    "epTitle": "Left-Hand Gang Signs, Split-Ring Motors & High-Voltage Grid Math",
    "mnemonics": [
      {
        "label": "How a Transformer Works & Grid Efficiency (6.17P & 6.18P)",
        "hook": "⚡ AC Primary → Changing Iron Flux → Secondary Cut; V ↑ means I ↓ means I²R Loss ↓↓!",
        "detail": "<strong>AC in primary coil</strong> produces a <strong>changing magnetic field</strong> in the laminated <strong>soft-iron core</strong>, which cuts the secondary coil (more turns Ns > Np) to <strong>induce a larger AC voltage</strong>. · For fixed power (P = VI), stepping up voltage <strong>reduces current I</strong> in transmission cables → reduces thermal energy wasted via <strong>P = I²R</strong> (step-down lowers V to a safer 230 V for homes)."
      },
      {
        "label": "DC Motor & Split-Ring Commutator (6.12–6.14)",
        "hook": "🔄 Split-Ring flips current every 180° = non-stop spin!",
        "detail": "Current flows in opposite directions along opposite sides of the coil perpendicular to B-field → <strong>equal and opposite forces</strong> (up on one side, down on the other via Fleming's LHR) produce turning moment. · <strong>Split-ring commutator reverses current direction in the coil every half-turn (180°)</strong> so force keeps pushing rotation in the same continuous direction."
      },
      {
        "label": "Moving-Coil Loudspeaker vs Microphone (6.12 & 6.15)",
        "hook": "🔊 Speaker = Motor Effect; 🎤 Mic = Generator Induction!",
        "detail": "<strong>Loudspeaker (Motor effect)</strong>: AC in coil inside permanent magnetic field experiences a reversing force (Fleming's LHR) → vibrates cone → creates longitudinal sound waves. · <strong>Microphone (Electromagnetic induction)</strong>: sound waves vibrate diaphragm & coil inside magnetic field → coil cuts field lines → induces alternating voltage of matching frequency."
      },
      {
        "label": "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
        "hook": "Compare and contrast permanent vs temporary magnets using concrete examples.",
        "detail": "Soft iron loses magnetism easily (temporary); steel retains it (permanent)."
      },
      {
        "label": "The Motor Effect and Fleming's Left-Hand Rule",
        "hook": "Use FLHR mnemonic FBI: thuMb = Force (motion), First finger = B (field), seCond finger = I (current).",
        "detail": "Motor effect: a current-carrying conductor in a magnetic field experiences a force (F = BIL is extension only — not on the 4PH1 equation list)."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 6.15",
        "wrong": "Placing a very strong neodymium magnet stationary inside a 10,000-turn coil induces a large continuous voltage.",
        "verdict": "🚨 NO RELATIVE MOTION = ZERO VOLTS!",
        "why": "Stationary flux cuts nothing! Move the magnet or spin the coil!",
        "right": "Voltage is induced only when magnetic field lines are CUT (changing flux)."
      },
      {
        "spec": "Edexcel 4PH1 · 6.17P",
        "wrong": "A transformer steps 12 V DC from a car battery straight up to 240 V DC.",
        "verdict": "🚨 TRANSFORMERS DO NOT WORK WITH STEADY DC!",
        "why": "DC creates a constant magnetic field — zero changing flux, zero continuous induced voltage!",
        "right": "Transformers require AC so a continuously changing magnetic field cuts the secondary coil."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Doubling the current and then simply stating the force doubles — forgetting that the force becomes zero because the wire is now parallel to the field.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Extension (beyond 4PH1): A straight wire carries 4.0 A at right angles to a field of flux density 0.25 T, with 0.30 m of it in the field. The current is then doubled and the wire is turned parallel to the field.",
        "right": "Extension (beyond 4PH1): F = BIL = 0.25 × 4.0 × 0.30 = 0.30 N when perpendicular; 0 N when parallel to field"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Describing the relay as passing the large current through the electromagnet itself — the key point is that the two circuits are electrically isolated.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: Describe how a relay uses an electromagnet to allow a small control current to switch a large current in a separate circuit.",
        "right": "Only the small control current flows in the electromagnet's coil. The armature it attracts closes the contacts of a separate circuit, and the large current flows only in that circuit."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Using P = VI to calculate cable power loss instead of P = I²R — V here is the voltage drop across the cables (not the transmission voltage).",
        "verdict": "Common Exam Slip",
        "why": "Question focus: A power station generates 500 MW at 25 kV. A step-up transformer raises this to 400 kV for transmission along cables of total resistance 4.0 Ω. Calculate the power wasted in the cables.",
        "right": "Current first: I = P/V = 500×10⁶ / 400×10³ = 1250 A. Then cable loss: P_loss = I²R = 1250² × 4.0 = 6.25×10⁶ W (6.25 MW)."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Writing 'opposite poles repel' — it is opposite (unlike) poles that attract.",
        "verdict": "Common Exam Slip",
        "why": "Question focus: State the basic law of magnetic poles, and use it to explain what happens when the north pole of one bar magnet is brought close to the south pole of another.",
        "right": "Like poles repel / unlike poles attract; North and south are unlike poles"
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain how a step-up transformer works and why high-voltage transmission improves National Grid efficiency.",
        "marks": "5 Marks",
        "points": [
          "<strong>AC in primary coil</strong> produces a <strong>changing magnetic field</strong> in the laminated <strong>soft-iron core</strong>, which cuts the secondary coil (more turns Ns > Np) to <strong>induce a larger AC voltage</strong>.",
          "For fixed power (P = VI), stepping up voltage <strong>reduces current I</strong> in transmission cables → reduces thermal energy wasted via <strong>P = I²R</strong> (step-down lowers V to a safer 230 V for homes)."
        ],
        "hook": "⚡ AC Primary → Changing Iron Flux → Secondary Cut; V ↑ means I ↓ means I²R Loss ↓↓!"
      },
      {
        "q": "Explain why a current-carrying coil turns in a magnetic field and state the role of the split-ring commutator.",
        "marks": "4 Marks",
        "points": [
          "Current flows in opposite directions along opposite sides of the coil perpendicular to B-field → <strong>equal and opposite forces</strong> (up on one side, down on the other via Fleming's LHR) produce turning moment.",
          "<strong>Split-ring commutator reverses current direction in the coil every half-turn (180°)</strong> so force keeps pushing rotation in the same continuous direction."
        ],
        "hook": "🔄 Split-Ring flips current every 180° = non-stop spin!"
      },
      {
        "q": "Contrast the physics principles operating a moving-coil loudspeaker and a moving-coil microphone.",
        "marks": "4 Marks",
        "points": [
          "<strong>Loudspeaker (Motor effect)</strong>: AC in coil inside permanent magnetic field experiences a reversing force (Fleming's LHR) → vibrates cone → creates longitudinal sound waves.",
          "<strong>Microphone (Electromagnetic induction)</strong>: sound waves vibrate diaphragm & coil inside magnetic field → coil cuts field lines → induces alternating voltage of matching frequency."
        ],
        "hook": "🔊 Speaker = Motor Effect; 🎤 Mic = Generator Induction!"
      }
    ]
  },
  "phys-nuclear": {
    "topicId": "phys-nuclear",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 7.1–7.26",
    "epTitle": "Gold-Foil Ricochets, Half-Life Strawberries & Control-Rod Brakes",
    "mnemonics": [
      {
        "label": "Moderator vs Control Rods vs Shielding (7.21–7.22)",
        "hook": "🛑 Moderator = Speed Bump (Slows); Boron = Sponge (Absorbs)!",
        "detail": "<strong>Moderator (graphite/water)</strong>: <strong>slows down</strong> fast neutrons so they are readily absorbed by U-235 nuclei. · <strong>Control rods (boron/cadmium)</strong>: <strong>absorb</strong> surplus neutrons to keep the chain reaction steady (lowered fully to shut down)."
      },
      {
        "label": "Conditions for Nuclear Fusion (7.24–7.26)",
        "hook": "☀️ Positive + Positive Repel → Need Million-Degree KE Slam!",
        "detail": "Two positively charged hydrogen nuclei experience strong <strong>electrostatic repulsion</strong>. · Very <strong>high temperature</strong> gives nuclei huge <strong>kinetic energy</strong> to get close enough to fuse, and <strong>high pressure/density</strong> increases collision frequency (hard to contain plasma on Earth)."
      },
      {
        "label": "Choosing Isotopes for Industrial Foil Rollers vs Smoke Alarms (7.14)",
        "hook": "🏭 Beta = Foil Gauge; 🔥 Alpha = Smoke Gap Ioniser!",
        "detail": "(a) <strong>Beta + long half-life</strong>: alpha is stopped completely, gamma passes unaffected, whereas beta count varies sensitively with small changes in Al thickness; long half-life avoids frequent replacement/recalibration. · (b) <strong>Alpha + long half-life</strong> (Americium-241): alpha strongly ionises air in gap to carry tiny current; smoke particles absorb alpha → current drops → alarm sounds (safe outside case as stopped by a few cm of air)."
      },
      {
        "label": "Proton Number, Nucleon Number and Isotopes",
        "hook": "Read A and Z directly from nuclide notation; compute N = A − Z.",
        "detail": "Z (proton number) = number of protons; defines the element."
      },
      {
        "label": "Types of Nuclear Radiation",
        "hook": "Charge tells you deflection direction: in the same field, alpha (+) deflects one way, beta (−) deflects the opposite way, gamma (0) goes straight.",
        "detail": "Alpha: helium nucleus (+2), stopped by paper, very high ionisation — most dangerous if ingested."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 7.7–7.8",
        "wrong": "In Carbon-14 beta-minus decay (¹⁴₆C -> β⁻), the daughter nucleus is Boron-14 (¹⁴₅B).",
        "verdict": "🚨 SUBTRACTED −1 BACKWARDS!",
        "why": "6 minus (−1) is SEVEN — Nitrogen-14 (¹⁴₇N)! Neutron became a PROTON!",
        "right": "¹⁴₆C → ¹⁴₇N + ⁰₋₁e (mass stays 14, atomic number increases by +1 to 7)."
      },
      {
        "spec": "Edexcel 4PH1 · 7.21",
        "wrong": "Graphite control rods are lowered into the reactor to slow down fast neutrons.",
        "verdict": "🚨 SWAPPED MODERATOR & CONTROL RODS!",
        "why": "Graphite MODERATOR slows neutrons; Boron CONTROL RODS absorb neutrons!",
        "right": "Moderator slows fast neutrons; boron/cadmium control rods absorb neutrons to control reaction rate."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Some alpha particles bounce back because the electrons in the gold atoms repel them.",
        "verdict": "Common Exam Slip",
        "why": "Electrons are negative, so they attract alpha particles, and they are about 8000 times lighter, so they cannot turn one back. It is the nucleus that matters.",
        "right": "The tiny, dense, positive nucleus repels the few alpha particles that come very close to it. Most pass straight through because the atom is mostly empty space."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Beta-minus decay of strontium-90: ⁹⁰₃₈Sr → ⁹⁰₃₈Sr + ⁰₋₁e",
        "verdict": "Common Exam Slip",
        "why": "Z must go up by 1 in beta-minus decay, because a neutron becomes a proton, so the daughter is a different element.",
        "right": "⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁e (A stays 90; Z goes up from 38 to 39, so the daughter is yttrium)."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Gamma radiation is completely stopped by a sheet of lead.",
        "verdict": "Common Exam Slip",
        "why": "Lead only reduces the intensity of gamma; no practical thickness stops it completely.",
        "right": "Gamma is greatly reduced, but not completely stopped, by several centimetres of lead or metres of concrete."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "The nucleus contains protons, neutrons and electrons, and neutrons are charged.",
        "verdict": "Common Exam Slip",
        "why": "Neutrons are neutral, and electrons orbit outside the nucleus.",
        "right": "The nucleus contains protons (+1) and neutrons (0); electrons (−1) orbit outside it."
      }
    ],
    "rapidChecks": [
      {
        "q": "Explain the distinct roles of the moderator, boron control rods, and concrete biological shield in a U-235 fission reactor.",
        "marks": "4 Marks",
        "points": [
          "<strong>Moderator (graphite/water)</strong>: <strong>slows down</strong> fast neutrons so they are readily absorbed by U-235 nuclei.",
          "<strong>Control rods (boron/cadmium)</strong>: <strong>absorb</strong> surplus neutrons to keep the chain reaction steady (lowered fully to shut down).",
          "<strong>Thick concrete/lead shield</strong>: absorbs penetrating gamma rays and neutrons to protect workers."
        ],
        "hook": "🛑 Moderator = Speed Bump (Slows); Boron = Sponge (Absorbs)!"
      },
      {
        "q": "Explain why nuclear fusion requires extreme temperature and pressure and is difficult to sustain on Earth.",
        "marks": "3 Marks",
        "points": [
          "Two positively charged hydrogen nuclei experience strong <strong>electrostatic repulsion</strong>.",
          "Very <strong>high temperature</strong> gives nuclei huge <strong>kinetic energy</strong> to get close enough to fuse, and <strong>high pressure/density</strong> increases collision frequency (hard to contain plasma on Earth)."
        ],
        "hook": "☀️ Positive + Positive Repel → Need Million-Degree KE Slam!"
      },
      {
        "q": "Justify the radiation type and half-life required for (a) an aluminium-foil thickness gauge and (b) a household smoke detector.",
        "marks": "4 Marks",
        "points": [
          "(a) <strong>Beta + long half-life</strong>: alpha is stopped completely, gamma passes unaffected, whereas beta count varies sensitively with small changes in Al thickness; long half-life avoids frequent replacement/recalibration.",
          "(b) <strong>Alpha + long half-life</strong> (Americium-241): alpha strongly ionises air in gap to carry tiny current; smoke particles absorb alpha → current drops → alarm sounds (safe outside case as stopped by a few cm of air)."
        ],
        "hook": "🏭 Beta = Foil Gauge; 🔥 Alpha = Smoke Gap Ioniser!"
      }
    ]
  },
  "phys-space": {
    "topicId": "phys-space",
    "specCode": "Edexcel 4PH1",
    "specRefs": "Edexcel 4PH1 · 8.1–8.18P",
    "epTitle": "Comet Ellipses, Supernova Bling, HR Diagrams & Big Bang Redshift",
    "mnemonics": [
      {
        "label": "Solar-Mass vs Massive Star Lifecycles (8.9–8.10)",
        "hook": "🌟 Sun → Red Giant → White Dwarf; Giant → Supernova → Neutron Star / Black Hole!",
        "detail": "<strong>Sun-mass star</strong>: expands & cools into a <strong>Red Giant</strong> → sheds outer shells → hot dense core remains as a <strong>White Dwarf</strong> → cools to a dark <strong>Black Dwarf</strong>. · <strong>Massive star</strong>: expands into a <strong>Red Supergiant</strong> → explodes violently as a <strong>Supernova</strong> (fusing elements heavier than iron & scattering them) → core collapses into an ultra-dense <strong>Neutron Star</strong> or (if massive enough) a <strong>Black Hole</strong>."
      },
      {
        "label": "Redshift & CMBR Evidence for the Big Bang (8.13P–8.18P)",
        "hook": "🌌 Redshift proves Expansion; CMBR proves the Hot Beginning!",
        "detail": "<strong>Redshift</strong>: more distant galaxies show greater shift to longer wavelengths → receding faster → Universe is expanding, so it was once all squeezed into one tiny, hot, dense point. · <strong>CMBR</strong>: uniform microwave radiation from all directions is stretched remnant gamma radiation from the hot, dense early Universe — <strong>predicted ONLY by Big Bang</strong> (Steady State has no hot origin)."
      },
      {
        "label": "Comet Elliptical Orbit Energy & Speed (8.4–8.6)",
        "hook": "☄️ Dive In: GPE → KE = Max Speed near Sun!",
        "detail": "Comet has a highly <strong>elliptical orbit</strong> with the Sun at one focus (not at the centre). · As comet approaches the Sun, gravitational pull increases and <strong>gravitational potential energy (GPE) transfers into kinetic energy (KE)</strong> → reaches <strong>maximum speed closest to the Sun</strong> (reversing as it moves away)."
      },
      {
        "label": "Orbits and Gravitational Force",
        "hook": "Use v = 2πr / T; always convert T to seconds first.",
        "detail": "Gravitational attraction provides the centripetal force that keeps planets, moons and satellites in circular orbits."
      },
      {
        "label": "Galaxies and the Scale of the Universe",
        "hook": "To convert light-years to metres, use distance = c × time with time in seconds (1 year ≈ 3.15 × 10⁷ s).",
        "detail": "A galaxy is a collection of billions of stars held together by gravity."
      }
    ],
    "pitfalls": [
      {
        "spec": "Edexcel 4PH1 · 8.7",
        "wrong": "Red supergiant stars have a higher surface temperature than blue main-sequence stars because red means hot.",
        "verdict": "🚨 BATHROOM-TAP COLOUR TRAP!",
        "why": "Physics isn't plumbing! Blue-white stars (~25,000 K) are WAY hotter than red stars (~3,000 K)!",
        "right": "Star colour order from hottest to coolest: Blue-white → White → Yellow → Orange → Red."
      },
      {
        "spec": "Edexcel 4PH1 · 8.14P",
        "wrong": "Both the Steady State theory and the Big Bang theory predict Cosmic Microwave Background Radiation (CMBR).",
        "verdict": "🚨 ONLY BIG BANG EXPLAINS CMBR!",
        "why": "Steady State has no hot dense beginning — CMBR is the smoking gun of the Big Bang!",
        "right": "CMBR is cooled remnant radiation from the hot early Universe, predicted ONLY by the Big Bang theory."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Forgetting to convert the period from days to seconds — using T = 365.25 gives an answer in m/day rather than m/s.",
        "verdict": "Common Exam Slip",
        "why": "The radius is in metres and the speed is wanted in m/s, so T must be in seconds: 365.25 × 24 × 3600 = 3.156 × 10⁷ s.",
        "right": "T converted to seconds correctly (3.156 × 10⁷ s or equivalent) [1]; Correct substitution into v = 2πr / T [1]"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Confusing the fate of massive stars with Sun-like stars — a common error is to say the massive star becomes a red giant and then a white dwarf.",
        "verdict": "Common Exam Slip",
        "why": "Red giant then white dwarf is the path of a star of similar mass to the Sun. A much more massive star becomes a red supergiant and explodes.",
        "right": "Nebula → protostar → main-sequence star → red supergiant → supernova → neutron star or black hole."
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Stating that redshift means the light itself becomes red, rather than that the wavelength is longer than it would be from a stationary source.",
        "verdict": "Common Exam Slip",
        "why": "Every wavelength in the light is stretched, so the spectral lines move towards the red end. The light does not simply turn red.",
        "right": "Redshift: observed wavelength longer than expected / shifted toward red end of spectrum [1]; Caused by galaxies moving away from us / Doppler effect for a receding source [1]"
      },
      {
        "spec": "Edexcel 4PH1 · Structured QA",
        "wrong": "Dividing Δλ by the observed wavelength 689 nm instead of the reference laboratory wavelength λ₀ = 656 nm.",
        "verdict": "Common Exam Slip",
        "why": "λ₀ is the wavelength measured in the laboratory. The fractional change is always worked out from that reference value.",
        "right": "Δλ / λ₀ = 33 / 656 = v / c, so v = (33 / 656) × 3.0 × 10⁸ = 1.5 × 10⁷ m/s."
      }
    ],
    "rapidChecks": [
      {
        "q": "Compare the future evolution of the Sun with a star 15 times more massive after leaving the Main Sequence.",
        "marks": "5 Marks",
        "points": [
          "<strong>Sun-mass star</strong>: expands & cools into a <strong>Red Giant</strong> → sheds outer shells → hot dense core remains as a <strong>White Dwarf</strong> → cools to a dark <strong>Black Dwarf</strong>.",
          "<strong>Massive star</strong>: expands into a <strong>Red Supergiant</strong> → explodes violently as a <strong>Supernova</strong> (fusing elements heavier than iron & scattering them) → core collapses into an ultra-dense <strong>Neutron Star</strong> or (if massive enough) a <strong>Black Hole</strong>."
        ],
        "hook": "🌟 Sun → Red Giant → White Dwarf; Giant → Supernova → Neutron Star / Black Hole!"
      },
      {
        "q": "Explain how galactic redshift and CMBR each support the Big Bang theory, and why CMBR (but not redshift) counts against the Steady State theory.",
        "marks": "4 Marks",
        "points": [
          "<strong>Redshift</strong>: more distant galaxies show greater shift to longer wavelengths → receding faster → Universe is expanding, so it was once all squeezed into one tiny, hot, dense point.",
          "<strong>CMBR</strong>: uniform microwave radiation from all directions is stretched remnant gamma radiation from the hot, dense early Universe — <strong>predicted ONLY by Big Bang</strong> (Steady State has no hot origin)."
        ],
        "hook": "🌌 Redshift proves Expansion; CMBR proves the Hot Beginning!"
      },
      {
        "q": "Describe the shape of a comet's orbit around the Sun and explain using energy conservation why its speed changes.",
        "marks": "4 Marks",
        "points": [
          "Comet has a highly <strong>elliptical orbit</strong> with the Sun at one focus (not at the centre).",
          "As comet approaches the Sun, gravitational pull increases and <strong>gravitational potential energy (GPE) transfers into kinetic energy (KE)</strong> → reaches <strong>maximum speed closest to the Sun</strong> (reversing as it moves away)."
        ],
        "hook": "☄️ Dive In: GPE → KE = Max Speed near Sun!"
      }
    ]
  }
};

export function getMemoryVault(topicId: string): TopicMemoryVault | null {
  return MEMORY_PITFALLS[topicId] || null;
}
