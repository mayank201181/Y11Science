import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-particles-bm1-11",
    question:
      "When white potassium nitrate crystals are stirred into pure water and disappear completely to form a clear liquid, which term correctly identifies the potassium nitrate?",
    options: [
      "The solute",
      "The solvent",
      "The solution",
      "The suspension",
    ],
    answerIndex: 0,
    explanation:
      "The solute is the substance that dissolves (here, potassium nitrate). A common student trap is mixing up solute and solvent — the water is the solvent (the liquid doing the dissolving), and the uniform mixture of both is the solution.",
    difficulty: "warmup",
    hints: [
      "Recall the three core vocabulary words for dissolving: solute, solvent, and solution.",
      "Which word names the solid substance that dissolves into the liquid?",
    ],
    strategy: "Match dissolving vocabulary to role",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm1-12",
    question:
      "On a freezing winter night, feathery white frost forms directly on a cold car windscreen from water vapour in the air without any liquid dew forming first. What is this change of state called?",
    options: [
      "Sublimation",
      "Condensation",
      "Evaporation",
      "Deposition",
    ],
    answerIndex: 3,
    explanation:
      "Deposition (also called desublimation) is the direct change from gas to solid without passing through the liquid state, as when water vapour forms frost on a freezing surface. Students frequently pick sublimation by mistake, but sublimation is the reverse process (solid directly to gas).",
    difficulty: "warmup",
    hints: [
      "Identify the starting state (water vapour = gas) and the finishing state (frost = solid).",
      "No liquid is formed at any point, so this is the reverse of sublimation.",
    ],
    strategy: "Trace starting state → finishing state",
    guideRef: "Changes of State",
  },
  {
    id: "chem-particles-bm1-13",
    question:
      "Why does solid iron have a far greater density than the same substance in the gaseous state?",
    options: [
      "Individual iron atoms become heavier when cooled into a solid",
      "Individual iron atoms grow larger when packed into a solid lattice",
      "Iron atoms in a solid are packed much closer together with far less empty space",
      "Iron atoms in a solid vibrate rapidly enough to pull extra mass inwards",
    ],
    answerIndex: 2,
    explanation:
      "Density depends on how much mass is packed into a given volume. In a solid, the particles touch in a closely packed lattice, whereas gas particles are widely separated by empty space. A very common misconception is thinking solid particles are individually heavier or larger — the mass and size of each atom never change with state.",
    difficulty: "warmup",
    hints: [
      "Density is mass per unit volume — think about how many particles fit inside 1 cm³.",
      "Does a single iron atom change its own mass when iron melts or boils?",
    ],
    strategy: "Particle spacing determines density",
    guideRef: "The Three States of Matter",
  },
  {
    id: "chem-particles-bm1-14",
    question:
      "A student dissolves 18 g of solid sodium chloride completely in 150 g of distilled water inside a covered beaker. What is the mass of the resulting salt solution?",
    options: [
      "168 g",
      "150 g",
      "132 g",
      "159 g",
    ],
    answerIndex: 0,
    explanation:
      "Mass is conserved during dissolving: mass of solution = mass of solute + mass of solvent = 18 g + 150 g = 168 g. A common trap is choosing 150 g because the solid crystals can no longer be seen, mistakenly thinking the salt has disappeared or lost its mass.",
    difficulty: "core",
    hints: [
      "Dissolving spreads solute particles among solvent particles without destroying them.",
      "Apply conservation of mass: add the mass of the solute and the mass of the solvent.",
    ],
    strategy: "Conservation of mass in solutions",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm1-15",
    question:
      "Pure substance W has a melting point of −39 °C and a boiling point of 357 °C. What is the physical state of substance W at room temperature (20 °C)?",
    options: [
      "A solid with particles vibrating in a lattice",
      "A liquid with particles sliding past each other",
      "A gas with widely separated moving particles",
      "A solid and gas mixture undergoing sublimation",
    ],
    answerIndex: 1,
    explanation:
      "Because 20 °C lies above the melting point (−39 °C) and well below the boiling point (357 °C), substance W has already melted but has not yet boiled, so it is a liquid. Students sometimes misread negative temperatures and think −39 °C is higher than 20 °C, wrongly predicting a solid.",
    difficulty: "core",
    hints: [
      "Place 20 °C on a number line alongside −39 °C and 357 °C.",
      "A substance is solid below its melting point, liquid between its melting and boiling points, and gas above its boiling point.",
    ],
    strategy: "Number-line state check (mp vs T vs bp)",
    guideRef: "The Three States of Matter",
  },
  {
    id: "chem-particles-bm1-16",
    question:
      "Pure stearic acid has a melting point of 69 °C. At what temperature does pure molten stearic acid freeze when allowed to cool slowly?",
    options: [
      "0 °C",
      "34.5 °C",
      "100 °C",
      "69 °C",
    ],
    answerIndex: 3,
    explanation:
      "For any pure substance, the freezing point is the exact same temperature as the melting point, so pure stearic acid freezes at 69 °C. A frequent student trap is picking 0 °C by confusing every substance's freezing point with that of pure water.",
    difficulty: "core",
    hints: [
      "Freezing is the exact reverse of melting for a pure substance.",
      "Do not assume all substances freeze at the same temperature as water.",
    ],
    strategy: "Melting point equals freezing point for pure substances",
    guideRef: "Changes of State",
  },
  {
    id: "chem-particles-bm1-17",
    question:
      "In a chemical equation, calcium chloride is written as CaCl₂(aq). What does the state symbol (aq) specifically mean?",
    options: [
      "Pure liquid calcium chloride obtained by melting the solid crystals",
      "Solid calcium chloride crystals stored in a damp sealed container",
      "An aqueous solution of calcium chloride dissolved in water",
      "Gaseous calcium chloride vapour mixed evenly with warm steam",
    ],
    answerIndex: 2,
    explanation:
      "The state symbol (aq) stands for aqueous and means the substance is dissolved in water to form an aqueous solution. Students often confuse (aq) with (l) — pure melted liquid calcium chloride would be written as CaCl₂(l), not CaCl₂(aq).",
    difficulty: "core",
    hints: [
      "The abbreviation 'aq' comes from the Latin word for water (aqua).",
      "Distinguish carefully between a molten pure liquid (l) and a substance dissolved in water (aq).",
    ],
    strategy: "Interpret chemical state symbols",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm1-18",
    question:
      "In the gas-jar diffusion demonstration, a jar of dense brown bromine vapour is placed underneath an inverted jar of colourless air and the glass cover plate is removed. Why is the denser bromine placed in the lower jar rather than the upper jar?",
    options: [
      "To keep the glass plate cool so bromine does not react with the glass",
      "To show that bromine spreads upwards by random motion rather than merely sinking under gravity",
      "To stop colourless air particles from diffusing downwards into the bromine vapour",
      "To increase the air pressure so bromine vapour condenses back into liquid droplets",
    ],
    answerIndex: 1,
    explanation:
      "Because bromine vapour is much denser than air, placing it at the bottom proves that the brown colour moving upwards into the top jar must be driven by continuous random particle motion (diffusion), not by gravity making a heavy gas sink. If bromine were placed on top, a critic could argue it simply fell downwards due to its greater density.",
    difficulty: "core",
    hints: [
      "Bromine vapour is much denser than air — what would happen simply due to gravity if it were placed on top?",
      "Think about what upward spreading of a dense gas proves about particle movement.",
    ],
    strategy: "Evaluate experimental design for diffusion",
    guideRef: "Diffusion",
  },
  {
    id: "chem-particles-bm1-19",
    question:
      "Which pair of changes of state are BOTH exothermic (release energy to the surroundings)?",
    options: [
      "Deposition and condensation",
      "Melting and evaporation",
      "Sublimation and boiling",
      "Evaporation and freezing",
    ],
    answerIndex: 0,
    explanation:
      "Both deposition (gas → solid) and condensation (gas → liquid) form stronger forces between particles, so both release energy to the surroundings (exothermic). A common mistake is grouping evaporation with freezing, forgetting that evaporation requires energy input (endothermic) to let surface particles escape.",
    difficulty: "challenge",
    hints: [
      "When particles move closer together and forces re-form, energy is released (exothermic).",
      "Check both processes in each pair: which pair moves strictly from gas towards liquid or solid?",
    ],
    strategy: "Classify energy direction by force formation vs breaking",
    guideRef: "Changes of State",
  },
  {
    id: "chem-particles-bm1-20",
    question:
      "A pure solid is heated steadily from 10 °C to 150 °C. Its heating curve shows a flat plateau at 55 °C and a second flat plateau at 128 °C. Which statement correctly describes the sample when its temperature is 100 °C?",
    options: [
      "Both solid and liquid are present together while lattice forces break",
      "The substance is a solid whose particles vibrate faster as temperature rises",
      "Both liquid and gas are present together as intermolecular forces break",
      "The substance is a liquid whose particles are gaining kinetic energy",
    ],
    answerIndex: 3,
    explanation:
      "The first plateau at 55 °C is the melting point and the second plateau at 128 °C is the boiling point. At 100 °C, the sample lies on the rising slope between the two plateaus, so it is purely a liquid whose particles are gaining kinetic energy. A common trap is thinking two states coexist throughout the entire region between 55 °C and 128 °C — two states coexist only on the horizontal plateaus.",
    difficulty: "challenge",
    hints: [
      "Identify the melting point and boiling point from the two flat plateaus.",
      "Compare 100 °C with 55 °C and 128 °C: is the curve flat or rising at 100 °C?",
      "Two states coexist only during a horizontal plateau, not on a rising slope.",
    ],
    strategy: "Read states from heating-curve plateaus",
    guideRef: "Heating and Cooling Curves",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-particles-bm2-11",
    question:
      "Dark-grey iodine crystals dissolve readily in liquid ethanol to form a uniform brown liquid. In this mixture, what is the role of the ethanol?",
    options: [
      "The solute",
      "The precipitate",
      "The suspension",
      "The solvent",
    ],
    answerIndex: 3,
    explanation:
      "The solvent is the liquid in which a solute dissolves — here ethanol dissolves the iodine crystals. Students sometimes hesitate because water is not involved, wrongly thinking only water can be a solvent; ethanol is a non-aqueous solvent.",
    difficulty: "warmup",
    hints: [
      "Which substance is the liquid that dissolves the solid crystals?",
      "Water is the most common solvent, but other liquids can act as solvents too.",
    ],
    strategy: "Identify solvent in non-aqueous mixtures",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm2-12",
    question:
      "Which row correctly describes both the particle arrangement and the particle motion in a gas?",
    options: [
      "Widely separated and disordered; moving rapidly and randomly in all directions",
      "Close together and disordered; sliding freely past one another within the bulk",
      "Packed tightly in a regular lattice; vibrating continuously about fixed positions",
      "Widely separated in regular layers; vibrating slowly without changing neighbours",
    ],
    answerIndex: 0,
    explanation:
      "Gas particles are widely separated in a completely random, disordered arrangement and move rapidly in all directions with negligible forces between them. Describing particles as close together and sliding past one another describes a liquid, while a regular vibrating lattice describes a solid.",
    difficulty: "warmup",
    hints: [
      "Check both halves of each description: spacing/order AND type of movement.",
      "In a gas, particles fill the entire container because they are far apart and move freely.",
    ],
    strategy: "Pair particle spacing with particle motion",
    guideRef: "The Three States of Matter",
  },
  {
    id: "chem-particles-bm2-13",
    question:
      "A pure substance starts as a hot gas and is cooled steadily until it becomes a cold solid. Which change of state occurs along the FIRST (higher-temperature) horizontal plateau on its cooling curve?",
    options: [
      "Freezing",
      "Condensation",
      "Melting",
      "Sublimation",
    ],
    answerIndex: 1,
    explanation:
      "Starting from a gas and cooling down, the substance first reaches its boiling point, where it turns from gas into liquid — condensation — producing the higher-temperature plateau. Freezing occurs later at the lower-temperature plateau (the melting/freezing point), which is a frequent mix-up when students read a cooling curve in the same order as a heating curve.",
    difficulty: "warmup",
    hints: [
      "Trace the cooling sequence from highest temperature to lowest: gas → liquid → solid.",
      "What is the name of the change from gas to liquid?",
    ],
    strategy: "Trace cooling curve from high T to low T",
    guideRef: "Heating and Cooling Curves",
  },
  {
    id: "chem-particles-bm2-14",
    question:
      "A student adds potassium chloride to 100 cm³ of water at 25 °C while stirring until no more solid dissolves and some undissolved crystals remain resting at the bottom. What term describes the clear liquid above the undissolved crystals?",
    options: [
      "A dilute aqueous mixture",
      "A pure distilled solvent",
      "A saturated solution",
      "An insoluble suspension",
    ],
    answerIndex: 2,
    explanation:
      "A saturated solution contains the maximum amount of dissolved solute that the solvent can hold at that temperature, so any extra solute stays undissolved. Calling the clear liquid an insoluble suspension is a common misconception — potassium chloride is soluble, and the solution is simply full at 25 °C.",
    difficulty: "core",
    hints: [
      "Can the water at 25 °C dissolve any more potassium chloride once solid remains on the bottom?",
      "Recall the exact term for a solution holding its maximum possible solute at a given temperature.",
    ],
    strategy: "Recognise saturation from experimental evidence",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm2-15",
    question:
      "Purple iodine vapour rises inside a warmed beaker and strikes the cold underside of an ice-filled watch glass, forming shiny dark crystals directly without any liquid droplets appearing. Which change of state occurs on the watch glass, and what is its energy direction?",
    options: [
      "Deposition; energy is released to the surroundings",
      "Sublimation; energy is absorbed from the surroundings",
      "Condensation; energy is released to the surroundings",
      "Freezing; energy is absorbed from the surroundings",
    ],
    answerIndex: 0,
    explanation:
      "Iodine vapour (gas) turns directly into solid crystals on the cold surface, which is deposition. Because forces between particles re-form to build the solid lattice, energy is released (exothermic). Students often select sublimation because iodine is famous for subliming, forgetting that sublimation happens at the hot bottom of the beaker while deposition happens on the cold watch glass.",
    difficulty: "core",
    hints: [
      "Focus on what happens at the COLD watch glass: iodine goes from vapour (gas) directly to solid crystals.",
      "When a gas forms a solid, are forces between particles being broken or formed?",
    ],
    strategy: "Identify direction of direct gas-solid transition",
    guideRef: "Changes of State",
  },
  {
    id: "chem-particles-bm2-16",
    question:
      "A sealed, rigid steel canister of nitrogen gas is transferred from a warm laboratory into an ice bath so its volume cannot change. Why does the gas pressure inside the canister decrease?",
    options: [
      "The nitrogen molecules shrink in diameter, leaving wider gaps between them",
      "The nitrogen molecules condense into liquid puddles on the canister floor",
      "The total number of nitrogen molecules decreases inside the cooled canister",
      "The nitrogen molecules move more slowly, hitting the walls less often and with less force",
    ],
    answerIndex: 3,
    explanation:
      "Cooling lowers the kinetic energy of the nitrogen molecules so they move more slowly. At constant volume, slower particles collide with the rigid container walls less frequently and with less force, so the pressure drops. Thinking the molecules themselves shrink in size or decrease in number inside a sealed vessel are classic particle-model misconceptions.",
    difficulty: "core",
    hints: [
      "The canister is sealed and rigid, so particle number, particle size, and volume are all fixed.",
      "How does lowering temperature change particle speed and wall collisions?",
    ],
    strategy: "Temperature → kinetic energy → wall collisions → pressure",
    guideRef: "The Effect of Temperature and Pressure on Gases",
  },
  {
    id: "chem-particles-bm2-17",
    question:
      "A student looks through a light microscope at a small glass cell containing air and smoke and sees tiny bright specks moving continuously in random, jerky zig-zag paths. What are the bright specks that are actually visible?",
    options: [
      "Individual nitrogen and oxygen molecules bouncing directly off each other",
      "Much larger smoke particles being unevenly bombarded by invisible air molecules",
      "Microscopic water droplets condensing out of the air onto the warm glass lens",
      "Air particles vibrating back and forth about fixed positions in a gas lattice",
    ],
    answerIndex: 1,
    explanation:
      "In Brownian motion, the visible specks are smoke particles, which are far too large to be molecules. They are knocked randomly first one way and then another by uneven collisions with tiny, fast-moving, invisible air molecules. A very common exam trap is claiming that you can see individual air molecules under a school microscope.",
    difficulty: "core",
    hints: [
      "Can a school light microscope show individual gas molecules like N₂ or O₂?",
      "Distinguish between the visible suspended specks and the invisible fluid molecules hitting them.",
    ],
    strategy: "Separate visible specks from invisible bombarding molecules",
    guideRef: "Diffusion",
  },
  {
    id: "chem-particles-bm2-18",
    question:
      "During the freezing plateau on a cooling curve of pure stearic acid (a waxy solid), heat continues to flow out of the acid into the cooler room, yet the thermometer reading stays completely constant. Why does the temperature not fall during this stage?",
    options: [
      "The thermometer bulb stops sensing temperature changes once solid coats the glass",
      "Heat stops escaping to the cooler room until the entire sample has solidified",
      "Energy released as forces between particles re-form balances the heat lost to the room",
      "The liquid particles gain kinetic energy at the exact rate heat leaves the tube",
    ],
    answerIndex: 2,
    explanation:
      "Freezing is exothermic: as liquid particles lock back into a solid lattice, forces between particles re-form and release energy. This released energy balances the heat escaping to the surroundings, so the average kinetic energy — and therefore temperature — stays constant until freezing is complete. Thinking heat loss temporarily stops is a common misconception.",
    difficulty: "core",
    hints: [
      "Is freezing exothermic (releases energy) or endothermic (absorbs energy)?",
      "Since temperature stays constant, average kinetic energy is constant — what balances the heat lost to the room?",
    ],
    strategy: "Energy balance on a cooling plateau",
    guideRef: "Heating and Cooling Curves",
  },
  {
    id: "chem-particles-bm2-19",
    question:
      "A sealed, flexible packet of crisps is carried onto an aeroplane. As the aircraft climbs, the surrounding cabin air pressure decreases while the temperature stays constant, and the crisp packet puffs up tightly. Which particle explanation accounts for this?",
    options: [
      "Gas particles inside the packet gain kinetic energy and collide harder with the foil",
      "Individual gas molecules inside the packet swell in size as altitude increases",
      "Cabin air molecules diffuse inward through the sealed foil until the packet swells",
      "Lower external pressure lets the trapped gas expand until internal and external pressures balance",
    ],
    answerIndex: 3,
    explanation:
      "At constant temperature, gas volume and pressure are inversely related. When the external air pressure falls, the inward force on the flexible packet decreases, so collisions from the trapped gas push the walls outwards until the larger volume reduces the internal collision frequency to match the lower external pressure. Because temperature is constant, the gas particles do not speed up or grow larger.",
    difficulty: "challenge",
    hints: [
      "Notice that the temperature stays constant — so particle speed does not increase.",
      "How does decreasing the pressure on a fixed mass of gas affect its volume?",
      "As the packet expands, what happens to the collision rate per unit area inside?",
    ],
    strategy: "Pressure–volume balance in a flexible container",
    guideRef: "The Effect of Temperature and Pressure on Gases",
  },
  {
    id: "chem-particles-bm2-20",
    question:
      "Nitrogen gas (N₂, Mr = 28) and carbon monoxide gas (CO, Mr = 28) are released simultaneously at the same temperature from identical porous plugs. How do their rates of diffusion compare?",
    options: [
      "They diffuse at the same rate because their relative molecular masses are equal",
      "Carbon monoxide diffuses faster because it is a compound of two different elements",
      "Nitrogen diffuses faster because identical atoms experience fewer collisions",
      "Carbon monoxide diffuses slower because oxygen atoms are heavier than nitrogen atoms",
    ],
    answerIndex: 0,
    explanation:
      "At the same temperature, the rate of diffusion of a gas depends on its relative molecular mass (rate ∝ 1/√Mr). Because N₂ (14 × 2 = 28) and CO (12 + 16 = 28) have identical Mr values, their molecules have the same average speed and diffuse at the same rate. Students often get distracted by CO containing a heavier oxygen atom and overlook that the total molecular mass is the same.",
    difficulty: "challenge",
    hints: [
      "What property of a molecule determines its rate of diffusion at a fixed temperature?",
      "Compare the Mr values given for N₂ and CO.",
    ],
    strategy: "Compare total Mr rather than individual atoms",
    guideRef: "Diffusion",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-particles-bm3-11",
    question:
      "What is the specific name given to the energy supplied to melt a pure solid at its melting point without raising its temperature?",
    options: [
      "Latent heat of vaporisation",
      "Latent heat of fusion",
      "Kinetic activation energy",
      "Thermal conduction energy",
    ],
    answerIndex: 1,
    explanation:
      "The energy absorbed to break lattice forces during melting at constant temperature is called the latent heat of fusion. Students frequently confuse it with the latent heat of vaporisation, which is the energy absorbed during boiling (liquid → gas).",
    difficulty: "warmup",
    hints: [
      "Energy absorbed during a change of state without a temperature rise is called latent heat.",
      "Match the two latent heats: vaporisation is for turning to vapour (gas), while the other is for melting.",
    ],
    strategy: "Distinguish latent heat of fusion vs vaporisation",
    guideRef: "Changes of State",
  },
  {
    id: "chem-particles-bm3-12",
    question:
      "Which statement accurately describes the appearance of a true aqueous solution, such as copper(II) sulfate dissolved in water?",
    options: [
      "It is always colourless and completely free of dissolved particles",
      "It looks cloudy because solid solute crystals scatter light as they float",
      "It is transparent and uniform throughout, even though it may be coloured",
      "It separates into a darker bottom layer and clear top layer if left undisturbed",
    ],
    answerIndex: 2,
    explanation:
      "In a true solution, solute particles mix evenly at the particle level among solvent particles, making the mixture completely uniform and transparent (you can see straight through it), although it may be coloured (like blue copper(II) sulfate or purple KMnO₄). A common misconception is confusing 'clear/transparent' with 'colourless' or mistaking a cloudy suspension for a solution.",
    difficulty: "warmup",
    hints: [
      "Can a solution have a colour while still being transparent (see-through)?",
      "Think about copper(II) sulfate solution or potassium manganate(VII) solution.",
    ],
    strategy: "Distinguish transparent from colourless",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm3-13",
    question:
      "Why does liquid water pour easily to match the shape of any glass while keeping the same total volume?",
    options: [
      "Its particles are close together so volume stays fixed, yet they can slide past one another",
      "Its particles are widely separated and fly rapidly in all directions with negligible forces",
      "Its particles are locked in a regular lattice that bends whenever the glass is tilted",
      "Its particles shrink and stretch in size so they always fit neatly inside a new container",
    ],
    answerIndex: 0,
    explanation:
      "In a liquid, particles are still touching (close together), which gives a definite volume, but they are disordered and free to slide past one another, which lets the liquid flow and adopt the container's shape. Saying particles are widely separated describes a gas, which has neither fixed shape nor fixed volume.",
    difficulty: "warmup",
    hints: [
      "Link each bulk property separately: what causes fixed volume, and what allows changing shape?",
      "Close packing fixes volume; disordered sliding allows flow.",
    ],
    strategy: "Link bulk properties to particle packing and motion",
    guideRef: "The Three States of Matter",
  },
  {
    id: "chem-particles-bm3-14",
    question:
      "A student gently heats a cold saturated solution of potassium nitrate that has undissolved crystals on the bottom and observes that the extra crystals now dissolve completely. Why does heating usually allow more solid solute to dissolve?",
    options: [
      "Heating permanently changes the potassium nitrate into a brand-new liquid compound",
      "Heating decreases the size of the solute particles so they fit into smaller spaces",
      "Heating breaks the solvent into hydrogen and oxygen gases that absorb the solid",
      "Raising the temperature usually increases the maximum amount of solute a solvent can hold",
    ],
    answerIndex: 3,
    explanation:
      "The solubility limit of most solid solutes increases with temperature, so warmer water can hold more dissolved solute than cold water (just as hot tea dissolves sugar more readily than iced tea). No chemical reaction occurs, and the solute particles do not shrink in size.",
    difficulty: "core",
    hints: [
      "Compare dissolving sugar in hot tea versus cold water.",
      "Does warming change the chemical identity of the solute, or does it change how much solute the solvent can hold?",
    ],
    strategy: "Connect temperature to saturation limit",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm3-15",
    question:
      "A classmate claims that stirring solid table salt into cold water until it disappears is an example of melting. Why is the classmate incorrect?",
    options: [
      "Melting happens only to pure metals, whereas ionic salts can never be melted",
      "Melting is a change of state of a pure solid on heating, whereas dissolving mixes solute particles among solvent particles",
      "Dissolving is a permanent chemical reaction making a new substance, whereas melting is physical",
      "Salt disappears because it reacts with water to form an invisible gas at room temperature",
    ],
    answerIndex: 1,
    explanation:
      "Melting requires heating a solid to its melting point (with no solvent needed) so its particles break free from the lattice into a pure liquid. Dissolving is a physical mixing process in which solute particles spread out among solvent particles at temperatures far below the solid's melting point. Calling dissolving a chemical reaction is another common trap — no new substance is made.",
    difficulty: "core",
    hints: [
      "Does melting require adding a solvent like water?",
      "Both melting and dissolving are physical changes, yet only one is a change of state.",
    ],
    strategy: "Contrast dissolving with melting",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm3-16",
    question:
      "A fixed mass of gas is trapped inside a syringe at constant temperature. The plunger is pushed inwards until the gas pressure triples from 100 kPa to 300 kPa. How does the volume of the gas change?",
    options: [
      "It increases to three times its original volume",
      "It decreases to one-half of its original volume",
      "It decreases to one-third of its original volume",
      "It stays unchanged because the temperature is constant",
    ],
    answerIndex: 2,
    explanation:
      "At constant temperature, pressure and volume are inversely proportional (Boyle's law): tripling the pressure compresses the gas into one-third of its original volume, packing three times as many particles into each cm³ so wall collisions occur three times as often. Predicting that volume triples confuses inverse proportionality with direct proportionality.",
    difficulty: "core",
    hints: [
      "When you push a syringe plunger in to raise pressure, does the volume get larger or smaller?",
      "Pressure and volume are inversely proportional at constant temperature: if P multiplies by 3, what happens to V?",
    ],
    strategy: "Apply inverse proportionality (Boyle's law)",
    guideRef: "The Effect of Temperature and Pressure on Gases",
  },
  {
    id: "chem-particles-bm3-17",
    question:
      "Identical purple crystals of potassium manganate(VII) are placed at the bottom of two identical beakers of still water — one at 10 °C and one at 60 °C. Neither beaker is stirred. What is observed and why?",
    options: [
      "Both turn purple at the exact same speed because liquid particles are tightly packed",
      "The 10 °C beaker turns purple faster because slower water molecules cause fewer blockages",
      "Neither beaker turns purple without stirring because diffusion occurs only in gases",
      "The 60 °C beaker turns purple faster because higher temperature gives particles greater kinetic energy",
    ],
    answerIndex: 3,
    explanation:
      "At 60 °C, both the water molecules and the dissolved ions from the KMnO₄ have greater average kinetic energy, so they move faster and diffuse through the water more rapidly than at 10 °C. Thinking that diffusion happens only in gases, or that stirring is required for colour to spread, are common exam misconceptions.",
    difficulty: "core",
    hints: [
      "How does raising temperature affect the kinetic energy and speed of particles in a liquid?",
      "Faster random motion leads to a higher rate of diffusion.",
    ],
    strategy: "Temperature → kinetic energy → diffusion rate",
    guideRef: "Diffusion",
  },
  {
    id: "chem-particles-bm3-18",
    question:
      "In which pair of processes must thermal energy be supplied from the surroundings to weaken or break intermolecular forces?",
    options: [
      "Condensation and freezing",
      "Sublimation and evaporation",
      "Deposition and melting",
      "Boiling and condensation",
    ],
    answerIndex: 1,
    explanation:
      "Sublimation (solid → gas) and evaporation (liquid → gas) both require energy input to weaken or completely overcome forces between particles, so both are endothermic. A frequent student mistake is forgetting that sublimation absorbs energy, or pairing melting with deposition (which is exothermic).",
    difficulty: "core",
    hints: [
      "Endothermic changes break or weaken forces between particles, moving towards the gas state.",
      "Check both processes in each pair to be sure neither one releases energy.",
    ],
    strategy: "Identify endothermic pairs by particle separation",
    guideRef: "Changes of State",
  },
  {
    id: "chem-particles-bm3-19",
    question:
      "A 50 g sample of pure solid P is heated steadily at 40 W, giving a melting plateau at 62 °C that lasts 90 seconds. The experiment is repeated with a 100 g sample of pure solid P heated at the same steady power of 40 W. How does the melting plateau change?",
    options: [
      "It stays at 62 °C and lasts 180 seconds",
      "It rises to 124 °C and lasts 180 seconds",
      "It stays at 62 °C and lasts 45 seconds",
      "It rises to 124 °C and lasts 90 seconds",
    ],
    answerIndex: 0,
    explanation:
      "Melting point is a fixed property of a pure substance, so doubling the mass does not change the melting temperature (still 62 °C). However, twice the mass contains twice as many particles and requires twice the total latent heat of fusion; at the same constant heating power (40 W), supplying twice the energy takes twice as long (180 seconds). Students often mistakenly double the melting temperature alongside the mass.",
    difficulty: "challenge",
    hints: [
      "Does a 100 g block of ice melt at a higher temperature than a 50 g block of ice?",
      "Doubling the mass doubles the total energy required to break all the lattice forces.",
      "At the same power (energy per second), how does doubling energy needed affect the time?",
    ],
    strategy: "Separate intensive melting point from extensive energy",
    guideRef: "Heating and Cooling Curves",
  },
  {
    id: "chem-particles-bm3-20",
    question:
      "Four pure substances have the following melting and boiling points: P (mp −114 °C, bp 78 °C), Q (mp −210 °C, bp −196 °C), R (mp 44 °C, bp 280 °C), and S (mp −7 °C, bp 59 °C). Which substance is a liquid at BOTH −10 °C and 70 °C?",
    options: [
      "Substance Q",
      "Substance R",
      "Substance P",
      "Substance S",
    ],
    answerIndex: 2,
    explanation:
      "To be a liquid at both −10 °C and 70 °C, the melting point must be below −10 °C and the boiling point must be above 70 °C. Only substance P (−114 °C < −10 °C and 70 °C < 78 °C) meets both conditions. Substance S is a popular distractor, but at −10 °C it is below −7 °C (solid) and at 70 °C it is above 59 °C (gas).",
    difficulty: "challenge",
    hints: [
      "For a substance to be liquid at both temperatures, its mp must be lower than −10 °C and its bp must be higher than 70 °C.",
      "Watch negative numbers carefully: −10 °C is colder than −7 °C, not warmer.",
    ],
    strategy: "Check interval containment on a temperature line",
    guideRef: "The Three States of Matter",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-particles-bm4-11",
    question:
      "When sugar dissolves in warm water, the solid sugar crystals can later be recovered unchanged by gently evaporating off all the water. What does this demonstrate about dissolving?",
    options: [
      "Dissolving is an irreversible chemical reaction between solute and solvent",
      "Sugar breaks down into carbon and water vapour whenever it is warmed",
      "Dissolving is a physical change in which no new substance is formed",
      "Water and sugar bond permanently to produce a single pure compound",
    ],
    answerIndex: 2,
    explanation:
      "Because the original sugar can be recovered simply by evaporating the solvent, no new substance was created — dissolving is a reversible physical change involving particle-level mixing. Students sometimes confuse dissolving with a chemical reaction because the solid seems to vanish.",
    difficulty: "warmup",
    hints: [
      "If you get the exact same substance back by evaporation, was a new substance formed?",
      "Recall the difference between a physical change and a chemical reaction.",
    ],
    strategy: "Recovery by evaporation proves physical change",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm4-12",
    question:
      "A bottle of perfume is opened in a sealed, draught-free room and eventually the scent becomes completely uniform throughout the room. Once the concentration is uniform, what happens to the perfume molecules?",
    options: [
      "They stop moving altogether once they are spread evenly across the room",
      "They keep moving randomly in all directions, with zero net movement overall",
      "They settle onto the floor in a thin layer because they are denser than air",
      "They slowly drift back into the open bottle because of intermolecular forces",
    ],
    answerIndex: 1,
    explanation:
      "Particles are always in constant random motion. When the concentration becomes uniform, diffusion reaches equilibrium: perfume molecules continue moving randomly everywhere, but just as many move one way as the other, so there is zero net movement. A widespread misconception is thinking particles freeze in place once diffusion finishes.",
    difficulty: "warmup",
    hints: [
      "Do gas molecules ever stop moving at room temperature?",
      "Distinguish between individual particle motion and NET movement from high to low concentration.",
    ],
    strategy: "Dynamic equilibrium after diffusion completes",
    guideRef: "Diffusion",
  },
  {
    id: "chem-particles-bm4-13",
    question:
      "During boiling, bubbles of vapour form inside the liquid and rise to the top, whereas during evaporation no bubbles form. Why is there this difference?",
    options: [
      "Evaporation only releases dissolved air, whereas boiling releases pure steam",
      "Boiling occurs only at low pressure, whereas evaporation occurs at high pressure",
      "Evaporation happens only in mixtures, whereas boiling happens only in pure liquids",
      "Boiling occurs throughout the bulk liquid at the boiling point, whereas evaporation occurs only at the surface",
    ],
    answerIndex: 3,
    explanation:
      "At the boiling point, particles throughout the bulk of the liquid have enough energy to overcome intermolecular forces and form bubbles of gas inside the liquid. Evaporation happens only at the liquid surface at temperatures below the boiling point, so bubbles do not form within the bulk.",
    difficulty: "core",
    hints: [
      "Compare WHERE in the liquid particles turn into gas during boiling versus evaporation.",
      "What is inside the bubbles seen in boiling water — air, or vapour of the liquid itself?",
    ],
    strategy: "Contrast bulk vaporisation with surface escape",
    guideRef: "Changes of State",
  },
  {
    id: "chem-particles-bm4-14",
    question:
      "Two molten samples of a waxy solid — one completely pure and one containing a small dissolved impurity — are allowed to cool steadily until both solidify. How will their cooling curves differ as they freeze?",
    options: [
      "The pure sample gives a sharp, horizontal plateau, whereas the impure sample gives a sloped, blurred transition",
      "The impure sample gives a sharp, horizontal plateau, whereas the pure sample cools along a single smooth slope",
      "Both samples give identical flat plateaus at the exact same temperature because the impurity is small",
      "Neither sample shows a flat plateau because cooling curves only have plateaus during condensation",
    ],
    answerIndex: 0,
    explanation:
      "Just as on a heating curve, a pure substance changes state at a single sharp temperature, producing a flat horizontal plateau on its cooling curve. An impure substance or mixture solidifies gradually over a range of temperatures, giving a sloped, blurred transition — which is why sharp melting and freezing points test purity.",
    difficulty: "core",
    hints: [
      "A cooling curve is the mirror image of a heating curve.",
      "Compare the freezing behaviour of a pure substance with that of a mixture.",
    ],
    strategy: "Purity test from cooling-curve shape",
    guideRef: "Heating and Cooling Curves",
  },
  {
    id: "chem-particles-bm4-15",
    question:
      "A student stirs dry sand vigorously into a beaker of water. As soon as stirring stops, the sand sinks back to the bottom while clear water remains above it. Which statement best classifies sand in water?",
    options: [
      "Sand is a soluble solute that quickly forms a saturated solution",
      "Sand is a dense solvent with a very high boiling point",
      "Sand is insoluble in water and does not form a solution",
      "Sand sublimes inside water before its particles can dissolve",
    ],
    answerIndex: 2,
    explanation:
      "Because sand particles do not separate and mix evenly among the water particles — instead settling back to the bottom — sand is insoluble in water and does not form a solution. Students sometimes wrongly label any beaker with solid at the bottom a 'saturated solution', overlooking that an insoluble solid never dissolves at all.",
    difficulty: "core",
    hints: [
      "Did any of the sand dissolve to form a uniform mixture with the water?",
      "Recall the exact word for a substance that will not dissolve in a particular solvent.",
    ],
    strategy: "Distinguish insoluble solids from saturated solutions",
    guideRef: "Dissolving and Solutions",
  },
  {
    id: "chem-particles-bm4-16",
    question:
      "A smoke cell is viewed under a microscope to observe Brownian motion. The glass cell is then gently warmed so the air inside becomes hotter. How does the observed motion of the smoke specks change, and why?",
    options: [
      "The smoke specks move more slowly because warm air molecules cling to them",
      "The smoke specks jiggle more rapidly because hotter air molecules move faster and hit them harder",
      "The smoke specks stop jiggling randomly and travel in smooth straight lines",
      "The smoke specks show no change because temperature does not affect invisible gas molecules",
    ],
    answerIndex: 1,
    explanation:
      "Warming the air raises the kinetic energy of the invisible air molecules, so they move faster and bombard the smoke specks more frequently and with greater force. Consequently, the random jerky jiggling of the smoke specks becomes faster and more vigorous. Thinking heating makes random motion turn into straight lines is a common misconception.",
    difficulty: "core",
    hints: [
      "What causes the smoke specks to jiggle in the first place?",
      "How does raising temperature change the speed and force of collisions by air molecules?",
    ],
    strategy: "Link temperature to Brownian bombardment vigour",
    guideRef: "Diffusion",
  },
  {
    id: "chem-particles-bm4-17",
    question:
      "A scuba diver releases an air bubble deep underwater where the pressure is high. As the bubble rises to the surface through water of constant temperature, the surrounding pressure decreases. What happens to the bubble's volume and the spacing of the air molecules inside it?",
    options: [
      "The bubble expands and the air molecules become further apart",
      "The bubble shrinks and the air molecules become closer together",
      "The bubble stays the same size because the water temperature is constant",
      "The bubble expands because individual air molecules swell in size",
    ],
    answerIndex: 0,
    explanation:
      "At constant temperature, decreasing pressure on a fixed amount of gas causes the gas to expand (volume increases), so the air molecules spread further apart with more empty space between them. Choosing that individual molecules swell in size is a classic trap — particle spacing increases, not particle diameter.",
    difficulty: "core",
    hints: [
      "What happens to the volume of a fixed amount of gas when external pressure decreases at constant temperature?",
      "Remember that gas particles themselves never grow or shrink in size.",
    ],
    strategy: "Pressure decrease → expansion → greater particle spacing",
    guideRef: "The Effect of Temperature and Pressure on Gases",
  },
  {
    id: "chem-particles-bm4-18",
    question:
      "In the ammonia (NH₃, Mr = 17) and concentrated hydrochloric acid (HCl, Mr = 36.5) diffusion-tube experiment, the entire glass tube and both pads are warmed from 20 °C to 45 °C before starting. Compared with 20 °C, how do the time taken and the position of the white NH₄Cl ring change?",
    options: [
      "The ring forms more slowly and shifts closer to the ammonia end",
      "The ring forms more quickly and shifts to the exact centre of the tube",
      "The ring forms in the same time but shifts closer to the hydrochloric acid end",
      "The ring forms more quickly at approximately the same position nearer the HCl end",
    ],
    answerIndex: 3,
    explanation:
      "Raising the temperature gives BOTH NH₃ and HCl molecules greater kinetic energy, so both diffuse faster and meet sooner. However, the ratio of their speeds depends on √(Mr(HCl)/Mr(NH₃)) = √(36.5/17), which does not change with temperature, so the ring forms at approximately the same relative position closer to the HCl end. A common trap is thinking higher temperature makes the ring move to the centre.",
    difficulty: "challenge",
    hints: [
      "At 45 °C, BOTH gases are warmed — not just one of them.",
      "Faster diffusion means they meet in less time.",
      "Does raising temperature change the Mr of NH₃ or HCl?",
    ],
    strategy: "Separate rate increase from relative-rate ratio",
    guideRef: "Diffusion",
  },
  {
    id: "chem-particles-bm4-19",
    question:
      "A sealed gas syringe holds 150 cm³ of helium at a pressure of 80 kPa. Keeping the temperature constant, the plunger is pulled outwards until the pressure drops to 50 kPa. What is the new volume of the helium?",
    options: [
      "94 cm³",
      "240 cm³",
      "180 cm³",
      "300 cm³",
    ],
    answerIndex: 1,
    explanation:
      "At constant temperature, P₁V₁ = P₂V₂, so 80 × 150 = 50 × V₂. That gives 12 000 = 50 × V₂, so V₂ = 12 000 / 50 = 240 cm³. A common calculation trap is inverting the ratio (150 × 50/80 = 93.75 ≈ 94 cm³), which wrongly gives a smaller volume even though the pressure decreased.",
    difficulty: "challenge",
    hints: [
      "Temperature is constant, so apply P₁V₁ = P₂V₂.",
      "Since pressure decreased from 80 kPa to 50 kPa, the new volume must be LARGER than 150 cm³.",
      "Compute (80 × 150) ÷ 50.",
    ],
    strategy: "Boyle's law calculation with sense-check",
    guideRef: "The Effect of Temperature and Pressure on Gases",
  },
  {
    id: "chem-particles-bm4-20",
    question:
      "At the same temperature, an unknown gas X diffuses exactly twice as fast as sulfur dioxide (SO₂, Mr = 64). Using Graham's law (rate ∝ 1/√Mr), what is the relative molecular mass of gas X?",
    options: [
      "32",
      "128",
      "16",
      "256",
    ],
    answerIndex: 2,
    explanation:
      "By Graham's law, rate(X)/rate(SO₂) = √(Mr(SO₂)/Mr(X)). Substituting gives 2 = √(64/Mr(X)). Squaring both sides gives 4 = 64/Mr(X), so Mr(X) = 64/4 = 16 (methane). The classic trap is dividing 64 by 2 to get 32, forgetting to square the speed ratio because rate is inversely proportional to √Mr, not Mr.",
    difficulty: "challenge",
    hints: [
      "Gas X diffuses faster than SO₂, so its Mr must be SMALLER than 64.",
      "Write rate(X)/rate(SO₂) = √(64 / Mr(X)) = 2.",
      "Square both sides before rearranging for Mr(X).",
    ],
    strategy: "Graham's law square-and-solve",
    guideRef: "Diffusion",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-particles-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied particle theory: state tables, dissolving & saturation, heating/cooling analysis and diffusion.",
    questions: [
      {
        id: "chem-particles-bm5-01",
        question:
          "Which row correctly compares the compressibility and particle spacing of a solid and a gas?",
        options: [
          "Solid: virtually incompressible, particles touching; Gas: highly compressible, particles widely separated",
          "Solid: highly compressible, particles touching; Gas: virtually incompressible, particles widely separated",
          "Solid: virtually incompressible, particles widely separated; Gas: highly compressible, particles touching",
          "Solid: easily compressed, particles disordered; Gas: almost incompressible, particles in a lattice",
        ],
        answerIndex: 0,
        explanation:
          "Solids are virtually incompressible because their particles are already touching with almost no empty space between them. Gases are highly compressible because their particles are widely separated by large empty spaces. Reversing the spacing or compressibility of the two states is a common slip when reading comparison rows quickly.",
        difficulty: "warmup",
        hints: [
          "Compressibility depends on whether there is empty space between particles.",
          "Check both the solid description and the gas description before choosing.",
        ],
        strategy: "Cross-check both columns in a comparison row",
        guideRef: "The Three States of Matter",
      },
      {
        id: "chem-particles-bm5-02",
        question:
          "When colourless magnesium sulfate crystals dissolve completely in water, which term best describes the uniform liquid mixture produced?",
        options: [
          "A pure solid solute",
          "A pure liquid solvent",
          "An aqueous solution",
          "An insoluble suspension",
        ],
        answerIndex: 2,
        explanation:
          "A uniform mixture formed when a solute dissolves in water is an aqueous solution (state symbol aq). Calling the mixture a pure solvent overlooks the dissolved magnesium sulfate particles evenly mixed throughout the water.",
        difficulty: "warmup",
        hints: [
          "The liquid now contains BOTH dissolved magnesium sulfate and water mixed evenly.",
          "What special adjective describes a solution whose solvent is water?",
        ],
        strategy: "Identify aqueous solution terminology",
        guideRef: "Dissolving and Solutions",
      },
      {
        id: "chem-particles-bm5-03",
        question:
          "Which row correctly pairs two changes of state with their exact reverse processes?",
        options: [
          "Melting ↔ Condensation; Sublimation ↔ Freezing",
          "Boiling ↔ Freezing; Deposition ↔ Evaporation",
          "Condensation ↔ Sublimation; Melting ↔ Deposition",
          "Melting ↔ Freezing; Sublimation ↔ Deposition",
        ],
        answerIndex: 3,
        explanation:
          "Melting (solid → liquid) is the exact reverse of freezing (liquid → solid), and sublimation (solid → gas) is the exact reverse of deposition (gas → solid). Students often confuse deposition with condensation, forgetting that condensation produces a liquid rather than a solid.",
        difficulty: "warmup",
        hints: [
          "Check the start and end states of each pair: the reverse process must swap them exactly.",
          "Solid ↔ liquid is one pair; solid ↔ gas is the other pair.",
        ],
        strategy: "Match bidirectional state pairs",
        guideRef: "Changes of State",
      },
      {
        id: "chem-particles-bm5-04",
        question:
          "On a standard heating curve for a pure solid heated steadily until it becomes a gas, which region represents BOTH solid and liquid coexisting in the container at the same time?",
        options: [
          "The initial rising slope before the first flat section",
          "The lower-temperature horizontal plateau",
          "The middle rising slope between the two flat sections",
          "The higher-temperature horizontal plateau",
        ],
        answerIndex: 1,
        explanation:
          "During the lower-temperature horizontal plateau (at the melting point), the solid is turning into liquid, so both solid and liquid coexist at constant temperature. The initial rising slope is solid only, the middle rising slope is liquid only, and the higher-temperature plateau contains liquid and gas together.",
        difficulty: "warmup",
        hints: [
          "Two states coexist while a change of state is actively taking place.",
          "Which plateau corresponds to melting rather than boiling?",
        ],
        strategy: "Map heating-curve sections to phases present",
        guideRef: "Heating and Cooling Curves",
      },
      {
        id: "chem-particles-bm5-05",
        question:
          "Four pure substances have the following melting and boiling points: W (mp 115 °C, bp 445 °C), X (mp −95 °C, bp 69 °C), Y (mp −182 °C, bp −161 °C), and Z (mp 17 °C, bp 118 °C). Which substance is a gas at 25 °C?",
        options: [
          "Substance W",
          "Substance X",
          "Substance Y",
          "Substance Z",
        ],
        answerIndex: 2,
        explanation:
          "A substance is a gas at 25 °C if its boiling point is below 25 °C. Substance Y boils at −161 °C, which is far below 25 °C, so it is a gas at room temperature. Students sometimes misjudge negative boiling points and overlook Y, or pick X because its melting point is negative even though its boiling point (69 °C) is above 25 °C (making X a liquid).",
        difficulty: "core",
        hints: [
          "For a substance to be a gas at 25 °C, it must already have boiled at a temperature below 25 °C.",
          "Compare each boiling point against 25 °C carefully, paying attention to minus signs.",
        ],
        strategy: "Gas check: T > boiling point",
        guideRef: "The Three States of Matter",
      },
      {
        id: "chem-particles-bm5-06",
        question:
          "Why can wet laundry dry outdoors on a breezy 15 °C day even though pure water does not boil until 100 °C?",
        options: [
          "The fastest-moving surface water particles have enough kinetic energy to escape as vapour at any temperature below 100 °C",
          "Moving air lowers the boiling point of water to 15 °C so vapour bubbles form throughout the wet cloth",
          "Water molecules break apart chemically into invisible hydrogen and oxygen gases when exposed to fresh air",
          "Liquid water trapped in cotton fibres sublimes straight into gas whenever the temperature is below 100 °C",
        ],
        answerIndex: 0,
        explanation:
          "Evaporation occurs at the surface of a liquid at ANY temperature below the boiling point because a fraction of surface particles always have enough kinetic energy to escape into the air. A common trap is thinking liquid water can only turn into gas by reaching 100 °C, or confusing evaporation with sublimation (which starts from a solid).",
        difficulty: "core",
        hints: [
          "Recall the key temperature difference between boiling and evaporation.",
          "Which liquid particles are able to break away from the surface even at 15 °C?",
        ],
        strategy: "Distinguish surface evaporation from boiling",
        guideRef: "Changes of State",
      },
      {
        id: "chem-particles-bm5-07",
        question:
          "A student dissolves 24 g of sodium chloride in 200 g of water, then gently heats the solution in an evaporating basin until all the water has evaporated. Assuming no solid is lost by spitting, what mass of solid sodium chloride remains?",
        options: [
          "224 g",
          "176 g",
          "12 g",
          "24 g",
        ],
        answerIndex: 3,
        explanation:
          "Dissolving is a physical change and mass is conserved: the 200 g of water evaporates away into the air, leaving behind the exact 24 g of solid solute originally dissolved. Picking 224 g forgets that the water has evaporated off, while subtracting (176 g) mixes up the solvent mass with the solute mass.",
        difficulty: "core",
        hints: [
          "Which substance leaves the evaporating basin as vapour, and which stays behind?",
          "Does dissolving create or destroy any solute particles?",
        ],
        strategy: "Track solute mass through dissolving and evaporation",
        guideRef: "Dissolving and Solutions",
      },
      {
        id: "chem-particles-bm5-08",
        question:
          "A sealed, rigid metal aerosol canister is accidentally left beside a hot radiator. Why do safety labels warn that heating a sealed canister can cause it to burst?",
        options: [
          "Gas particles inside swell in diameter until they push the rigid metal seams apart",
          "Gas particles gain kinetic energy, striking the rigid walls more often and harder so pressure rises",
          "Thermal energy creates extra gas molecules inside the canister, increasing its internal mass",
          "Forces between gas particles strengthen on heating, pulling the walls outwards from within",
        ],
        answerIndex: 1,
        explanation:
          "Because the steel canister is rigid, the gas volume stays constant. Heating increases the average kinetic energy of the gas particles, so they move faster and strike the walls more frequently and with greater force, driving the internal pressure dangerously high. Thinking the particles swell in size or multiply in number are common exam traps.",
        difficulty: "core",
        hints: [
          "In a rigid canister, which variable stays fixed: volume or pressure?",
          "Link rising temperature → particle speed → collision frequency and force → pressure.",
        ],
        strategy: "Constant-volume heating collision model",
        guideRef: "The Effect of Temperature and Pressure on Gases",
      },
      {
        id: "chem-particles-bm5-09",
        question:
          "Which list arranges the gases helium (He, Mr = 4), ammonia (NH₃, Mr = 17), nitrogen (N₂, Mr = 28), and chlorine (Cl₂, Mr = 71) in order of INCREASING rate of diffusion at the same temperature (slowest first, fastest last)?",
        options: [
          "Cl₂, N₂, NH₃, He",
          "He, NH₃, N₂, Cl₂",
          "N₂, NH₃, Cl₂, He",
          "Cl₂, NH₃, N₂, He",
        ],
        answerIndex: 0,
        explanation:
          "At the same temperature, heavier molecules (higher Mr) diffuse more slowly and lighter molecules (lower Mr) diffuse faster. Ranking from slowest to fastest therefore runs from highest Mr to lowest Mr: Cl₂ (71) → N₂ (28) → NH₃ (17) → He (4). A frequent exam trap is rushing and ranking from lowest Mr to highest Mr (He first), which gives decreasing rate instead of increasing rate.",
        difficulty: "core",
        hints: [
          "Read the required order carefully: slowest diffuser FIRST, fastest diffuser LAST.",
          "Remember that a higher Mr means a slower diffusion rate.",
        ],
        strategy: "Rank diffusion rates inversely to Mr",
        guideRef: "Diffusion",
      },
      {
        id: "chem-particles-bm5-10",
        question:
          "A student cools liquid salol from 70 °C to 20 °C and records its temperature every minute. Between minute 3 and minute 7, the temperature stays completely steady at 42 °C before falling again. What is the melting point of pure salol, and what is happening between minutes 3 and 7?",
        options: [
          "Melting point 70 °C; liquid salol is cooling steadily towards room temperature",
          "Melting point 20 °C; solid salol is losing kinetic energy at a constant rate",
          "Melting point 42 °C; solid salol is absorbing energy from the room to melt",
          "Melting point 42 °C; liquid salol is freezing and releasing energy as forces re-form",
        ],
        answerIndex: 3,
        explanation:
          "The flat plateau at 42 °C marks freezing, and for a pure substance the freezing point equals the melting point (42 °C). During this cooling plateau, liquid salol is freezing into a solid, releasing energy as intermolecular forces re-form. A common slip is reading the word 'melting point' in the stem and wrongly stating that salol is melting during a cooling experiment.",
        difficulty: "core",
        hints: [
          "For a pure substance, how are the freezing point and melting point related?",
          "Is the sample being heated or cooled between minutes 3 and 7?",
        ],
        strategy: "Interpret temperature-time cooling data",
        guideRef: "Heating and Cooling Curves",
      },
      {
        id: "chem-particles-bm5-11",
        question:
          "A hot saturated aqueous solution of sodium nitrate is left to cool undisturbed to room temperature. What is most likely to be observed as the solution cools?",
        options: [
          "The solution turns completely cloudy as water molecules freeze into tiny ice crystals",
          "The total mass of the beaker and contents drops sharply as the solute vanishes",
          "Solid sodium nitrate crystals form out of the solution because cooler water holds less solute",
          "More sodium nitrate can dissolve because cooler water has wider gaps between particles",
        ],
        answerIndex: 2,
        explanation:
          "Because a solvent usually dissolves less solid solute at a lower temperature, cooling a hot saturated solution reduces its solubility limit. The excess solute can no longer stay dissolved and separates out as solid crystals (crystallisation). Thinking cooler water dissolves more solid reverses the normal temperature trend for solid solutes.",
        difficulty: "core",
        hints: [
          "How does lowering the temperature generally affect the amount of solid solute water can hold?",
          "Where must the extra dissolved solute go if the cooler water can no longer hold all of it?",
        ],
        strategy: "Predict crystallisation on cooling a saturated solution",
        guideRef: "Dissolving and Solutions",
      },
      {
        id: "chem-particles-bm5-12",
        question:
          "Why is Brownian motion considered strong evidence for kinetic particle theory rather than simply being caused by draughts or air currents in the laboratory?",
        options: [
          "All the smoke particles drift smoothly together in one steady direction across the slide",
          "Individual specks change direction abruptly and randomly from moment to moment due to uneven collisions with invisible molecules",
          "The microscope magnifies strongly enough to show individual nitrogen molecules bouncing off the glass",
          "The smoke specks stop moving completely as soon as the cell is sealed against outside draughts",
        ],
        answerIndex: 1,
        explanation:
          "A draught would sweep all nearby specks smoothly in the same direction. Instead, Brownian motion shows each speck following its own abrupt, random, zig-zag path — even in a sealed cell — proving continuous, uneven bombardment by tiny, fast-moving, invisible surrounding molecules. Claiming the microscope resolves individual nitrogen molecules is a classic misconception.",
        difficulty: "core",
        hints: [
          "How would smoke particles move in a steady air current compared with Brownian motion?",
          "Think about what uneven random hits from all sides do to a tiny speck.",
        ],
        strategy: "Contrast random bombardment with bulk draught",
        guideRef: "Diffusion",
      },
      {
        id: "chem-particles-bm5-13",
        question:
          "Which statement accurately compares the forces between particles in solid iodine, liquid water, and oxygen gas at room temperature?",
        options: [
          "Forces are strongest in oxygen gas, moderate in liquid water, and virtually negligible in solid iodine crystals",
          "Forces are identical in strength across all three states because individual particle mass never changes with state",
          "Forces are completely absent in both liquid water and oxygen gas, acting only between vibrating solid iodine particles",
          "Forces lock solid iodine in a lattice, allow liquid water particles to slide past each other, and are negligible in oxygen gas",
        ],
        answerIndex: 3,
        explanation:
          "In a solid (iodine), forces hold particles in fixed vibrating lattice positions; in a liquid (water), forces keep particles close together while still allowing them to slide past one another; in a gas (oxygen), particles are widely separated with negligible forces between them. Claiming liquids have zero forces between particles is a common misconception — without intermolecular forces, a liquid would immediately disperse as a gas.",
        difficulty: "core",
        hints: [
          "Why do liquid particles stay touching each other instead of flying apart to fill the room?",
          "Compare force strength from solid → liquid → gas.",
        ],
        strategy: "Compare intermolecular forces across the three states",
        guideRef: "The Three States of Matter",
      },
      {
        id: "chem-particles-bm5-14",
        question:
          "A fixed sample of gas is held in a cylinder fitted with a frictionless, freely moving piston so that the gas pressure stays constant at 100 kPa. When the cylinder is cooled from 80 °C to 20 °C, how do the gas volume and average particle speed change?",
        options: [
          "Volume decreases and average particle speed decreases",
          "Volume increases and average particle speed decreases",
          "Volume stays constant and average particle speed decreases",
          "Volume decreases and average particle speed stays constant",
        ],
        answerIndex: 0,
        explanation:
          "Cooling lowers the kinetic energy of the gas particles, so their average speed decreases. Because the slower particles strike the moveable piston less hard and less often, the constant external pressure pushes the piston inwards until the volume decreases enough to restore the 100 kPa internal pressure. Saying volume stays constant forgets that the piston is free to move.",
        difficulty: "core",
        hints: [
          "First check particle speed: cooling lowers kinetic energy.",
          "Next check volume: the piston is free to move at constant pressure, so does the gas expand or contract when cooled?",
        ],
        strategy: "Constant-pressure cooling (Charles's law qualitatively)",
        guideRef: "The Effect of Temperature and Pressure on Gases",
      },
      {
        id: "chem-particles-bm5-15",
        question:
          "Four pure substances have the melting and boiling points below: P (mp −189 °C, bp −186 °C), Q (mp −78 °C, bp −33 °C), R (mp −39 °C, bp 357 °C), and S (mp 115 °C, bp 445 °C). Which substance exists as a liquid over the WIDEST range of temperatures?",
        options: [
          "Substance P",
          "Substance R",
          "Substance Q",
          "Substance S",
        ],
        answerIndex: 1,
        explanation:
          "The liquid temperature range equals (boiling point − melting point). Calculating each gives: P = −186 − (−189) = 3 °C; Q = −33 − (−78) = 45 °C; R = 357 − (−39) = 396 °C; S = 445 − 115 = 330 °C. Substance R has the widest liquid range (396 °C). The classic exam trap is computing 357 − 39 = 318 °C (dropping the minus sign) and wrongly choosing substance S (330 °C).",
        difficulty: "challenge",
        hints: [
          "Liquid range = boiling point minus melting point.",
          "Be very careful when subtracting a negative melting point: subtracting −39 means adding 39.",
          "Compare the four ranges carefully, especially R and S.",
        ],
        strategy: "Compute (bp − mp) carefully with negative numbers",
        guideRef: "The Three States of Matter",
      },
      {
        id: "chem-particles-bm5-16",
        question:
          "A pure solid is heated steadily at constant power from time t = 0 min. Its temperature rises from 20 °C to 80 °C between 0 min and 3 min, stays flat at 80 °C until 7 min, rises to 218 °C by 13 min, stays flat at 218 °C until 23 min, and then rises again. Which row correctly gives the duration of melting and the duration of boiling?",
        options: [
          "Melting: 3 min; Boiling: 6 min",
          "Melting: 7 min; Boiling: 23 min",
          "Melting: 4 min; Boiling: 10 min",
          "Melting: 10 min; Boiling: 4 min",
        ],
        answerIndex: 2,
        explanation:
          "Melting occurs along the first flat plateau from 3 min to 7 min, lasting 7 − 3 = 4 min. Boiling occurs along the second flat plateau from 13 min to 23 min, lasting 23 − 13 = 10 min (longer than melting because more energy is needed to separate particles completely). Common traps are quoting the finish times (7 min and 23 min) or quoting the rising-slope durations (3 min and 6 min).",
        difficulty: "challenge",
        hints: [
          "Melting and boiling occur ONLY during the horizontal (flat) time intervals.",
          "Subtract the start time from the end time for each flat section.",
          "Check your answer: the boiling plateau should be longer than the melting plateau.",
        ],
        strategy: "Calculate plateau durations by subtracting timestamps",
        guideRef: "Heating and Cooling Curves",
      },
      {
        id: "chem-particles-bm5-17",
        question:
          "Two reacting gases — gas X (Mr = 4) and gas Y (Mr = 64) — are released simultaneously from opposite ends of a 100 cm horizontal glass tube at the same temperature. Using Graham's law (rate ∝ 1/√Mr), how far from the gas X end do the two gases first meet?",
        options: [
          "80 cm",
          "20 cm",
          "50 cm",
          "94 cm",
        ],
        answerIndex: 0,
        explanation:
          "By Graham's law, rate(X)/rate(Y) = √(64/4) = √16 = 4, so gas X diffuses 4 times as fast as gas Y. Together they cover 4 + 1 = 5 equal parts of the 100 cm tube, so gas X travels (4/5) × 100 = 80 cm from its end (meeting 20 cm from the Y end). Choosing 20 cm measures from the wrong end, while 94 cm comes from forgetting the square root (64/(64+4) × 100 ≈ 94 cm).",
        difficulty: "challenge",
        hints: [
          "Find the speed ratio first using √(Mr(Y)/Mr(X)) = √(64/4).",
          "Split the 100 cm tube in that ratio (4 parts to 1 part = 5 parts total).",
          "Gas X is the lighter, faster gas — does it travel more or less than half the tube?",
        ],
        strategy: "Graham's law ratio split along a tube",
        guideRef: "Diffusion",
      },
      {
        id: "chem-particles-bm5-18",
        question:
          "At 20 °C, a maximum of 36 g of sodium chloride can dissolve in 100 g of water. A student adds 45 g of sodium chloride to 100 g of water at 20 °C, stirs thoroughly, and then filters off the undissolved solid. What is the mass of the clear saturated solution that passes through the filter paper?",
        options: [
          "145 g",
          "100 g",
          "109 g",
          "136 g",
        ],
        answerIndex: 3,
        explanation:
          "Only the maximum 36 g of sodium chloride can dissolve in 100 g of water at 20 °C; the extra 9 g (45 − 36) remains undissolved and is trapped on the filter paper. The clear filtrate therefore has mass 100 g + 36 g = 136 g. Common traps are adding all 45 g (145 g, ignoring the filtered-off residue) or forgetting the dissolved salt altogether (100 g).",
        difficulty: "challenge",
        hints: [
          "How many grams of the 45 g of salt actually dissolve in 100 g of water at 20 °C?",
          "The undissolved excess stays behind on the filter paper — only the water and dissolved solute pass through.",
        ],
        strategy: "Combine saturation limit with mass conservation",
        guideRef: "Dissolving and Solutions",
      },
      {
        id: "chem-particles-bm5-19",
        question:
          "A fixed mass of gas in a sealed syringe occupies 80 cm³ at a pressure of 150 kPa and 25 °C. Keeping the temperature at 25 °C, the gas is compressed to a volume of 30 cm³. What is the new pressure of the gas?",
        options: [
          "56 kPa",
          "200 kPa",
          "400 kPa",
          "600 kPa",
        ],
        answerIndex: 2,
        explanation:
          "At constant temperature, P₁V₁ = P₂V₂, so 150 × 80 = P₂ × 30. Thus 12 000 = 30 × P₂, giving P₂ = 12 000 / 30 = 400 kPa. A common trap is computing 150 × (30/80) = 56.25 ≈ 56 kPa, which wrongly makes the pressure fall even though the gas was compressed into a smaller space.",
        difficulty: "challenge",
        hints: [
          "Temperature stays constant at 25 °C, so use P₁V₁ = P₂V₂.",
          "Compressing the gas to a smaller volume must INCREASE its pressure above 150 kPa.",
          "Calculate (150 × 80) ÷ 30.",
        ],
        strategy: "Boyle's law compression calculation",
        guideRef: "The Effect of Temperature and Pressure on Gases",
      },
      {
        id: "chem-particles-bm5-20",
        question:
          "A fixed volume of an unknown vapour Z takes exactly 3 times as long to escape through a fine porous plug as the same volume of hydrogen gas (H₂, Mr = 2) at the same temperature. Using Graham's law (rate ∝ 1/√Mr), what is the relative molecular mass of vapour Z?",
        options: [
          "6",
          "18",
          "12",
          "36",
        ],
        answerIndex: 1,
        explanation:
          "Taking 3 times as long means vapour Z diffuses at one-third the rate of hydrogen, so rate(H₂)/rate(Z) = 3 = √(Mr(Z)/2). Squaring both sides gives 9 = Mr(Z)/2, so Mr(Z) = 18. The most frequent student mistake is multiplying 2 × 3 = 6 without squaring the factor of 3.",
        difficulty: "challenge",
        hints: [
          "Taking 3 times longer to escape means vapour Z diffuses 3 times slower than H₂, so its Mr must be greater than 2.",
          "Set up rate(H₂)/rate(Z) = √(Mr(Z)/2) = 3.",
          "Square both sides to eliminate the square root before multiplying by 2.",
        ],
        strategy: "Rearrange Graham's law for unknown Mr",
        guideRef: "Diffusion",
      },
    ],
  },
  {
    id: "chem-particles-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Exam-style mastery: particle misconceptions, purity testing, multi-step diffusion and gas behaviour.",
    questions: [
      {
        id: "chem-particles-bm6-01",
        question:
          "A spoonful of sugar is stirred into warm water until no crystals remain visible, forming sweet water. Which row correctly identifies the solute, solvent, and solution?",
        options: [
          "Solute: water; Solvent: sugar; Solution: sweet water",
          "Solute: sweet water; Solvent: water; Solution: sugar",
          "Solute: sugar; Solvent: water; Solution: sweet water",
          "Solute: sugar; Solvent: sweet water; Solution: water",
        ],
        answerIndex: 2,
        explanation:
          "Sugar is the solute (the substance that dissolves), water is the solvent (the liquid it dissolves in), and sweet water is the solution (the uniform mixture formed). Swapping solute and solvent is the most frequent vocabulary slip on foundation questions.",
        difficulty: "warmup",
        hints: [
          "Remember: solute dissolves IN solvent TO FORM solution.",
          "Check all three labels together before locking in your choice.",
        ],
        strategy: "Verify all three dissolving terms simultaneously",
        guideRef: "Dissolving and Solutions",
      },
      {
        id: "chem-particles-bm6-02",
        question:
          "Why is it virtually impossible to compress a sealed syringe completely filled with liquid cooking oil?",
        options: [
          "The oil particles are already touching with almost no empty space between them",
          "The oil particles are locked in a rigid regular lattice that cannot shift",
          "The oil particles move too rapidly to be pushed inwards by the plunger",
          "The oil particles expand slightly whenever pressure is applied to them",
        ],
        answerIndex: 0,
        explanation:
          "Liquid particles are already close together and touching, leaving virtually no empty space to squeeze out when pressure is applied. Choosing a rigid regular lattice confuses a liquid with a solid — liquid particles are disordered and can slide past one another, yet they are still almost incompressible.",
        difficulty: "warmup",
        hints: [
          "What feature of a gas allows it to be compressed, and is that feature present in a liquid?",
          "Be careful not to describe a solid lattice when explaining a liquid.",
        ],
        strategy: "Link low compressibility to close particle packing",
        guideRef: "The Three States of Matter",
      },
      {
        id: "chem-particles-bm6-03",
        question:
          "Which everyday observation is an example of condensation?",
        options: [
          "Solid air-freshener blocks shrinking gradually without leaving any liquid behind",
          "Tiny water droplets forming on the cold outside surface of an iced drink glass",
          "A damp paint roller drying out overnight after being left on an open tray",
          "Molten candle wax hardening into a solid ring around the base of a candle",
        ],
        answerIndex: 1,
        explanation:
          "Water vapour (gas) in the warm air cools when it hits the cold glass and turns into liquid water droplets — this is condensation (gas → liquid). A shrinking solid block is sublimation, a drying roller is evaporation, and hardening wax is freezing.",
        difficulty: "warmup",
        hints: [
          "Condensation means gas turning into liquid.",
          "Identify the starting and ending states in each everyday scenario.",
        ],
        strategy: "Classify real-life observations by state transition",
        guideRef: "Changes of State",
      },
      {
        id: "chem-particles-bm6-04",
        question:
          "On a heating curve for a pure substance heated steadily from a cold solid to a hot gas, what is happening to the particles during each of the RISING slopes?",
        options: [
          "Intermolecular forces are completely overcome while kinetic energy stays constant",
          "Two different states of matter coexist together at one fixed temperature",
          "Energy is released to the surroundings as particles lock into tighter lattices",
          "Particles stay in a single state and gain kinetic energy so temperature rises",
        ],
        answerIndex: 3,
        explanation:
          "Along each rising slope (solid warming, liquid warming, or gas warming), the substance exists in a single state and the supplied energy increases the average kinetic energy of the particles, raising the temperature. Breaking intermolecular forces while two states coexist at constant temperature describes the flat plateaus, not the rising slopes.",
        difficulty: "core",
        hints: [
          "If the line on a temperature-time graph is rising, what is happening to average kinetic energy?",
          "Contrast the rising slopes against the horizontal plateaus.",
        ],
        strategy: "Contrast sloping regions with flat plateaus",
        guideRef: "Heating and Cooling Curves",
      },
      {
        id: "chem-particles-bm6-05",
        question:
          "A pure substance has a melting point of −20 °C and a boiling point of 65 °C. It is cooled gradually from 100 °C down to −100 °C. In what order of states does the substance exist during this cooling?",
        options: [
          "Gas, then liquid, then solid",
          "Solid, then liquid, then gas",
          "Liquid, then solid, then gas",
          "Gas, then solid directly with no liquid stage",
        ],
        answerIndex: 0,
        explanation:
          "At 100 °C (above its 65 °C boiling point), the substance starts as a gas. As it cools past 65 °C it condenses into a liquid, and as it cools past −20 °C it freezes into a solid (remaining solid at −100 °C). Picking solid → liquid → gas is a classic slip from reading the order as warming instead of cooling.",
        difficulty: "core",
        hints: [
          "Check the starting state at 100 °C relative to the boiling point (65 °C).",
          "Trace the temperature downwards past 65 °C and then past −20 °C to −100 °C.",
        ],
        strategy: "Trace state transitions along a cooling path",
        guideRef: "The Three States of Matter",
      },
      {
        id: "chem-particles-bm6-06",
        question:
          "Why is the latent heat of vaporisation of a pure substance much greater than its latent heat of fusion?",
        options: [
          "Because gas particles have a much greater mass than solid or liquid particles",
          "Because boiling takes place at a lower temperature than melting for pure substances",
          "Because completely separating liquid particles into gas breaks all intermolecular forces, whereas melting only partially frees them",
          "Because boiling heats up the surrounding air as well as the substance, whereas melting heats only the solid",
        ],
        answerIndex: 2,
        explanation:
          "During melting, particles only need enough energy to break out of fixed lattice positions while still staying close together in the liquid. During boiling, particles must completely overcome all remaining intermolecular forces to separate far apart as a gas, which demands much more energy — hence the longer boiling plateau on a heating curve.",
        difficulty: "core",
        hints: [
          "Compare how much particle separation happens during melting (solid → liquid) versus boiling (liquid → gas).",
          "In which change must intermolecular forces be completely overcome rather than merely weakened?",
        ],
        strategy: "Relate latent heat magnitude to force breaking",
        guideRef: "Changes of State",
      },
      {
        id: "chem-particles-bm6-07",
        question:
          "A student represents the dissolving of solid potassium bromide crystals in water using state symbols. Which equation correctly shows this physical change?",
        options: [
          "KBr(s) → KBr(l)",
          "KBr(s) —(water)→ KBr(aq)",
          "KBr(s) + H₂O(l) → KBr(g)",
          "KBr(aq) → KBr(s)",
        ],
        answerIndex: 1,
        explanation:
          "Solid potassium bromide, KBr(s), dissolves in water to form an aqueous solution, KBr(aq). Writing KBr(s) → KBr(l) is a very common exam trap — (l) represents pure molten liquid potassium bromide obtained by heating to a high temperature, NOT a solution in water.",
        difficulty: "core",
        hints: [
          "Start with solid potassium bromide: state symbol (s).",
          "Which state symbol specifically means dissolved in water, as opposed to pure molten liquid?",
        ],
        strategy: "Distinguish (aq) from (l) in state equations",
        guideRef: "Dissolving and Solutions",
      },
      {
        id: "chem-particles-bm6-08",
        question:
          "A sealed, rigid glass flask containing air at 20 °C is warmed to 90 °C. Which row correctly describes what happens to the number of air molecules, the size of each molecule, and the frequency of collisions with the flask walls?",
        options: [
          "Number increases; size stays constant; collision frequency increases",
          "Number stays constant; size increases; collision frequency increases",
          "Number stays constant; size stays constant; collision frequency decreases",
          "Number stays constant; size stays constant; collision frequency increases",
        ],
        answerIndex: 3,
        explanation:
          "Because the flask is sealed, no molecules enter or leave (number stays constant). Molecules themselves never expand when heated (size stays constant). Higher temperature increases molecular kinetic energy and speed, so molecules hit the rigid walls more often (collision frequency increases) and harder, raising pressure.",
        difficulty: "core",
        hints: [
          "In a sealed flask, can the number of molecules change? Can an individual molecule swell up?",
          "Check how faster movement changes how often molecules strike the walls.",
        ],
        strategy: "Eliminate particle-size and particle-count misconceptions",
        guideRef: "The Effect of Temperature and Pressure on Gases",
      },
      {
        id: "chem-particles-bm6-09",
        question:
          "Ammonia gas is released at one end of a horizontal tube filled with air at 20 °C, and the test is then repeated in an identical tube containing a vacuum (all air removed) at 20 °C. Why does ammonia reach the far end far more quickly in the vacuum?",
        options: [
          "Ammonia molecules have a smaller relative molecular mass inside a vacuum",
          "Removing the air raises the average kinetic energy of the ammonia molecules",
          "There are no air molecules in the way to collide with and deflect the ammonia molecules",
          "A vacuum exerts a strong pulling force that accelerates ammonia along the tube",
        ],
        answerIndex: 2,
        explanation:
          "In air, fast-moving ammonia molecules constantly collide with nitrogen and oxygen molecules, knocking them off course into a slow random zig-zag path. In a vacuum, those obstructing collisions are absent, so ammonia molecules travel unhindered straight down the tube. Removing air does not change temperature, kinetic energy, or molecular mass.",
        difficulty: "core",
        hints: [
          "Both tubes are at 20 °C, so the ammonia molecules start with the exact same Mr and kinetic energy.",
          "Why does a smell take time to cross a still air-filled room even though gas molecules move at hundreds of metres per second?",
        ],
        strategy: "Collision obstruction explains diffusion speed",
        guideRef: "Diffusion",
      },
      {
        id: "chem-particles-bm6-10",
        question:
          "After stepping out of a swimming pool on a breezy 28 °C afternoon, a swimmer feels chilly until they dry off with a towel. Which particle-level explanation accounts for this cooling effect?",
        options: [
          "The highest-energy surface water particles escape as vapour, lowering the average kinetic energy of the remaining water on the skin",
          "The warm breeze condenses water vapour onto the swimmer's skin, absorbing thermal energy from the body",
          "Evaporation reduces the mass of every water molecule left on the skin, causing their temperature to drop",
          "The slowest-moving surface water particles escape first, leaving behind faster molecules that cool the skin",
        ],
        answerIndex: 0,
        explanation:
          "Only the fastest (highest-energy) surface water molecules escape during evaporation, lowering the average kinetic energy — and temperature — of the remaining water film, which then draws thermal energy from the skin. Claiming the slowest particles leave first reverses the physics, and condensation releases heat rather than absorbing it.",
        difficulty: "core",
        hints: [
          "Which water molecules have enough kinetic energy to break free from the surface?",
          "When the highest-energy molecules leave, what happens to the average kinetic energy of those left behind?",
        ],
        strategy: "Apply evaporative cooling to a real-life context",
        guideRef: "Changes of State",
      },
      {
        id: "chem-particles-bm6-11",
        question:
          "Two white solid samples — pure benzoic acid (melting point 122 °C) and benzoic acid contaminated with a little of another organic acid — are heated steadily while recording temperature. Which observation identifies the pure sample?",
        options: [
          "It melts gradually between 114 °C and 120 °C along a sloped section of the curve",
          "It shows no flat section at all because pure solids always sublime when heated gently",
          "It melts steadily between 122 °C and 130 °C as kinetic energy increases continuously",
          "It melts sharply at 122 °C, producing a clear horizontal plateau on the heating curve",
        ],
        answerIndex: 3,
        explanation:
          "A pure substance melts sharply at a single fixed temperature, giving a flat horizontal plateau at 122 °C on its heating curve. An impure sample melts over a blurred, sloped temperature range (typically lowered below 122 °C). Confusing a wide melting range with purity reverses the standard IGCSE purity test.",
        difficulty: "core",
        hints: [
          "How does a pure substance's heating curve look at its melting point compared with an impure mixture?",
          "Look for a sharp, fixed temperature and a flat horizontal plateau.",
        ],
        strategy: "Use sharp melting plateau as a purity test",
        guideRef: "Heating and Cooling Curves",
      },
      {
        id: "chem-particles-bm6-12",
        question:
          "A student has a saturated aqueous solution of potassium nitrate at 25 °C with a few undissolved crystals resting at the bottom. Keeping the temperature fixed at 25 °C, the student adds 5 g more solid potassium nitrate and stirs thoroughly. What happens to the mass of undissolved solid at the bottom?",
        options: [
          "It stays unchanged because vigorous stirring forces the extra 5 g to dissolve",
          "It increases by 5 g because the saturated solution cannot hold any more solute at 25 °C",
          "It decreases by 5 g because adding extra crystals shifts the saturation limit upwards",
          "It falls to zero because stirring supplies enough heat to dissolve all the solid",
        ],
        answerIndex: 1,
        explanation:
          "A saturated solution already contains the maximum amount of dissolved solute it can hold at 25 °C. At constant temperature, stirring speeds up dissolving only while a solution is unsaturated — it cannot increase the saturation limit, so all 5 g of added solid remains undissolved at the bottom. Thinking vigorous stirring makes more solute dissolve past saturation is a very common misconception.",
        difficulty: "core",
        hints: [
          "The solution is ALREADY saturated at 25 °C, and the temperature does not change.",
          "Does stirring increase the maximum mass of solute a saturated solution can hold?",
        ],
        strategy: "Stirring changes speed, not saturation limit",
        guideRef: "Dissolving and Solutions",
      },
      {
        id: "chem-particles-bm6-13",
        question:
          "Which laboratory investigation specifically demonstrates Brownian motion rather than bulk diffusion down a concentration gradient?",
        options: [
          "Viewing pollen grains suspended in a drop of still water through a microscope and observing random zig-zag jiggling",
          "Placing a purple crystal of potassium manganate(VII) at the bottom of still water and watching the colour spread upwards",
          "Removing a glass plate separating a jar of brown bromine vapour from a jar of air until both jars look uniform",
          "Placing cotton wool soaked in ammonia and hydrochloric acid at opposite ends of a glass tube to form a white ring",
        ],
        answerIndex: 0,
        explanation:
          "Brownian motion is the continuous, random, jerky movement of tiny visible suspended specks (such as pollen grains in water or smoke particles in air) viewed under a microscope as they are bombarded unevenly by invisible fluid molecules. The KMnO₄, bromine-jar, and NH₃/HCl experiments all demonstrate bulk diffusion from higher to lower concentration.",
        difficulty: "core",
        hints: [
          "Both Brownian motion and diffusion are evidence for random particle motion, but only one requires a microscope to watch suspended specks.",
          "Which setup observes pollen grains or smoke specks rather than colour or gas spreading across a vessel?",
        ],
        strategy: "Distinguish Brownian motion setups from diffusion setups",
        guideRef: "Diffusion",
      },
      {
        id: "chem-particles-bm6-14",
        question:
          "In the standard diffusion tube, ammonia (NH₃, Mr = 17) and hydrogen chloride (HCl, Mr = 36.5) react to form a white ring nearer the HCl end. Suppose ammonia is replaced by methylamine gas (CH₃NH₂, Mr = 31), which also reacts with HCl to form a white solid ring. How does the ring's position change compared with the standard experiment?",
        options: [
          "It forms even closer to the HCl end because methylamine is heavier than ammonia",
          "It forms on the methylamine side of the centre because HCl is now the lighter gas",
          "It still forms slightly nearer the HCl end, but much closer to the centre of the tube than before",
          "It forms in the exact same position as before because the relative molecular mass of HCl did not change",
        ],
        answerIndex: 2,
        explanation:
          "Methylamine (Mr = 31) is still lighter than HCl (Mr = 36.5), so methylamine still diffuses slightly faster and the ring still forms on the HCl side of the midpoint. However, because 31 is much closer to 36.5 than 17 is, methylamine diffuses significantly more slowly than ammonia did, shifting the ring much closer to the middle of the tube. Placing the ring on the methylamine side of the centre overlooks that 31 is still less than 36.5.",
        difficulty: "challenge",
        hints: [
          "First compare Mr(methylamine) = 31 with Mr(HCl) = 36.5: which gas is still slightly lighter?",
          "Next compare the gap between 31 and 36.5 with the original gap between 17 and 36.5.",
          "Two gases of more similar Mr diffuse at more similar speeds, so where do they meet?",
        ],
        strategy: "Compare relative Mr ratios across two experiments",
        guideRef: "Diffusion",
      },
      {
        id: "chem-particles-bm6-15",
        question:
          "A fixed mass of gas inside a sealed syringe is compressed at constant temperature from a volume of 400 cm³ down to 100 cm³. Which statement correctly describes BOTH the average speed of the gas particles and the frequency of collisions per unit area on the syringe walls?",
        options: [
          "Average particle speed quadruples; wall collision frequency per unit area quadruples",
          "Average particle speed halves; wall collision frequency per unit area doubles",
          "Average particle speed doubles; wall collision frequency per unit area stays constant",
          "Average particle speed stays constant; wall collision frequency per unit area quadruples",
        ],
        answerIndex: 3,
        explanation:
          "Because temperature stays constant, the average kinetic energy — and therefore average speed — of the gas particles does not change. Compressing the volume to one-quarter (400 cm³ → 100 cm³) packs 4 times as many particles into each cm³, so collisions per unit area on the walls occur 4 times as frequently (quadrupling the pressure). Claiming particles speed up when compressed at constant temperature is a very common exam trap.",
        difficulty: "challenge",
        hints: [
          "What single variable controls the average kinetic energy and speed of gas particles?",
          "If volume is divided by 4 at constant temperature, by what factor does the number of particles per cm³ change?",
        ],
        strategy: "Separate temperature-driven speed from volume-driven collision rate",
        guideRef: "The Effect of Temperature and Pressure on Gases",
      },
      {
        id: "chem-particles-bm6-16",
        question:
          "A 100 g sample of pure solid X is heated using a 50 W heater, and its melting plateau at 75 °C lasts 120 seconds. If the same 100 g sample of solid X is instead heated using a 100 W heater (twice the power), how does the melting plateau change?",
        options: [
          "It occurs at 150 °C and lasts 60 seconds",
          "It occurs at 75 °C and lasts 60 seconds",
          "It occurs at 75 °C and lasts 240 seconds",
          "It occurs at 37.5 °C and lasts 120 seconds",
        ],
        answerIndex: 1,
        explanation:
          "The melting point of pure solid X is fixed at 75 °C regardless of heater power. Because the sample mass (100 g) is unchanged, the same total latent heat of fusion is required (50 W × 120 s = 6000 J). A 100 W heater delivers energy twice as fast, so melting finishes in half the time (6000 J ÷ 100 W = 60 s). Students often mistakenly double the plateau time or double the melting temperature when heater power doubles.",
        difficulty: "challenge",
        hints: [
          "Does using a stronger heater change the melting point of a pure substance?",
          "The same 100 g sample needs the exact same total energy to melt.",
          "If energy is supplied twice as fast (100 W instead of 50 W), does melting take longer or shorter?",
        ],
        strategy: "Fixed melting energy delivered at double power",
        guideRef: "Heating and Cooling Curves",
      },
      {
        id: "chem-particles-bm6-17",
        question:
          "Four pure substances have the melting and boiling points below: W (mp −101 °C, bp −35 °C), X (mp −7 °C, bp 59 °C), Y (mp 29 °C, bp 671 °C), and Z (mp 114 °C, bp 184 °C). If all four are warmed steadily from −120 °C to 100 °C, which substance undergoes ONLY ONE change of state?",
        options: [
          "Substance W",
          "Substance X",
          "Substance Y",
          "Substance Z",
        ],
        answerIndex: 2,
        explanation:
          "Count how many melting or boiling points fall inside the interval −120 °C to 100 °C: W melts at −101 °C and boils at −35 °C (two changes); X melts at −7 °C and boils at 59 °C (two changes); Y melts at 29 °C but its boiling point of 671 °C is above 100 °C (only ONE change, solid → liquid); Z has mp 114 °C, above 100 °C (zero changes). A common slip is picking Z without checking whether it melts at all below 100 °C.",
        difficulty: "challenge",
        hints: [
          "A change of state occurs each time the warming temperature crosses a substance's mp or bp.",
          "Count how many transition points (mp and/or bp) lie between −120 °C and 100 °C for each substance.",
        ],
        strategy: "Count phase boundaries crossed in a temperature window",
        guideRef: "The Three States of Matter",
      },
      {
        id: "chem-particles-bm6-18",
        question:
          "A porous vessel contains a mixture of oxygen (O₂, Mr = 32), carbon dioxide (CO₂, Mr = 44), sulfur dioxide (SO₂, Mr = 64), and hydrogen iodide (HI, Mr = 128) at the same temperature. Which gas diffuses out through the pores fastest, and how many times faster than hydrogen iodide does it diffuse?",
        options: [
          "Oxygen (O₂); 2 times faster than hydrogen iodide",
          "Oxygen (O₂); 4 times faster than hydrogen iodide",
          "Hydrogen iodide (HI); 2 times faster than oxygen",
          "Sulfur dioxide (SO₂); 2 times faster than hydrogen iodide",
        ],
        answerIndex: 0,
        explanation:
          "The gas with the lowest relative molecular mass diffuses fastest, which is oxygen (Mr = 32). Using Graham's law, rate(O₂)/rate(HI) = √(128/32) = √4 = 2, so oxygen diffuses twice as fast as hydrogen iodide. Choosing 4 times faster is the classic trap of computing 128/32 = 4 without taking the square root.",
        difficulty: "challenge",
        hints: [
          "First identify the gas with the smallest Mr — that gas escapes fastest.",
          "Apply Graham's law: rate(fastest)/rate(HI) = √(Mr(HI)/Mr(fastest)).",
          "Do not forget to take the square root of 128 ÷ 32.",
        ],
        strategy: "Identify lowest Mr then apply Graham's law",
        guideRef: "Diffusion",
      },
      {
        id: "chem-particles-bm6-19",
        question:
          "A sealed cylinder contains 360 cm³ of argon gas at a pressure of 125 kPa and 20 °C. Keeping the temperature constant, a valve is opened to connect an evacuated vessel so the total volume occupied by the argon becomes 900 cm³. What is the final pressure of the argon?",
        options: [
          "312.5 kPa",
          "50 kPa",
          "75 kPa",
          "25 kPa",
        ],
        answerIndex: 1,
        explanation:
          "At constant temperature, P₁V₁ = P₂V₂, so 125 × 360 = P₂ × 900. Multiplying gives 45 000 = 900 × P₂, so P₂ = 45 000 / 900 = 50 kPa. A frequent trap is inverting the ratio (125 × 900/360 = 312.5 kPa), which fails the quick sense-check that expanding into a larger volume must lower the pressure below 125 kPa.",
        difficulty: "challenge",
        hints: [
          "Expanding the gas from 360 cm³ to 900 cm³ at constant temperature must LOWER the pressure.",
          "Use P₁V₁ = P₂V₂: set 125 × 360 = P₂ × 900.",
          "Simplify 360/900 = 2/5, then multiply 125 × 2/5.",
        ],
        strategy: "Boyle's law expansion with fraction simplification",
        guideRef: "The Effect of Temperature and Pressure on Gases",
      },
      {
        id: "chem-particles-bm6-20",
        question:
          "At 60 °C, 100 g of water dissolves a maximum of 110 g of potassium nitrate. At 20 °C, 100 g of water dissolves a maximum of 32 g of potassium nitrate. A student makes a saturated solution of potassium nitrate in 50 g of water at 60 °C and cools it to 20 °C. What mass of solid potassium nitrate crystallises out?",
        options: [
          "78 g",
          "55 g",
          "16 g",
          "39 g",
        ],
        answerIndex: 3,
        explanation:
          "Because the student uses 50 g of water (half of 100 g), the maximum mass dissolved is halved at both temperatures: 55 g at 60 °C and 16 g at 20 °C. On cooling, the excess that crystallises out is 55 g − 16 g = 39 g. Choosing 78 g is the classic exam trap of subtracting 110 − 32 for 100 g of water and forgetting to scale down to 50 g of water.",
        difficulty: "challenge",
        hints: [
          "Notice the solvent mass carefully: the data are per 100 g of water, but the student used only 50 g of water.",
          "Find how much solute dissolves in 50 g of water at 60 °C and at 20 °C.",
          "Subtract the 20 °C mass from the 60 °C mass to find the mass that crystallises out.",
        ],
        strategy: "Scale solubility to solvent mass before subtracting",
        guideRef: "Dissolving and Solutions",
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
