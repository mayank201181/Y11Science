import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "bio-ecology-bm1-11",
    question:
      "Which group consists ONLY of biotic factors that can affect the survival of organisms in a woodland ecosystem?",
    options: [
      "Soil pH, light intensity, predation, and mineral ions",
      "Temperature, water availability, competition, and oxygen level",
      "Light intensity, parasitism, mutualism, and soil moisture",
      "Competition, predation, parasitism, and mutualism",
    ],
    answerIndex: 3,
    explanation:
      "Biotic factors are living interactions between organisms, including competition, predation, parasitism, and mutualism. A common trap is including physical or chemical conditions such as soil pH, light intensity, temperature, or mineral ions, which are abiotic (non-living) factors.",
    difficulty: "warmup",
    hints: [
      "Biotic factors involve living organisms interacting with one another.",
      "Eliminate any list that includes physical or chemical conditions like pH, temperature, or light.",
    ],
    strategy: "Separate living interactions (biotic) from physical conditions (abiotic)",
    guideRef: "Ecosystem Vocabulary",
  },
  {
    id: "bio-ecology-bm1-12",
    question:
      "On a rocky seashore, all the limpets, barnacles, crabs, seaweeds, and shorebirds living and interacting together form a:",
    options: [
      "Community",
      "Population",
      "Habitat",
      "Trophic level",
    ],
    answerIndex: 0,
    explanation:
      "A community consists of all the populations of different species living and interacting in the same area. Students often confuse community with population, but a population includes only individuals of one single species (for example, all the limpets alone), while a habitat is the physical place where organisms live.",
    difficulty: "warmup",
    hints: [
      "Count whether the list describes one species or many different species.",
      "Recall which ecological term means all the living species interacting in an area, without the abiotic environment.",
    ],
    strategy: "One species = population; many species = community",
    guideRef: "Ecosystem Vocabulary",
  },
  {
    id: "bio-ecology-bm1-13",
    question:
      "Why are microscopic green algae in a freshwater lake classified as producers at trophic level 1?",
    options: [
      "They feed on dead organic waste to release dissolved mineral ions",
      "They obtain chemical energy by digesting tiny swimming animals",
      "They convert light energy into chemical energy in organic molecules",
      "They absorb heat energy directly from warm water to build proteins",
    ],
    answerIndex: 2,
    explanation:
      "Producers are photosynthetic organisms such as plants and algae that capture light energy and convert it into chemical energy stored in organic molecules like glucose and starch. A common misconception is thinking producers absorb heat or digest dead matter, which describes decomposers rather than photosynthetic producers.",
    difficulty: "warmup",
    hints: [
      "Think about the biological process that plants and green algae carry out using sunlight.",
      "Every food chain begins with an organism that makes its own organic food molecules.",
    ],
    strategy: "Link producer (TL1) to photosynthesis",
    guideRef: "Food Chains, Food Webs & Trophic Levels",
  },
  {
    id: "bio-ecology-bm1-14",
    question:
      "In the coastal food chain kelp → sea urchin → sea otter → orca, which statement correctly describes the sea otter?",
    options: [
      "It is a primary consumer at trophic level 2 that grazes on kelp",
      "It is a secondary consumer at trophic level 3 that eats herbivores",
      "It is a tertiary consumer at trophic level 4 at the top of the chain",
      "It is a producer at trophic level 1 that converts sunlight into food",
    ],
    answerIndex: 1,
    explanation:
      "Kelp is the producer (TL1), sea urchins are herbivores and primary consumers (TL2), and sea otters eat sea urchins, making them carnivores and secondary consumers at trophic level 3. Students frequently mislabel secondary consumers as TL2 by forgetting that producers occupy TL1.",
    difficulty: "core",
    hints: [
      "Number the organisms starting with the producer as trophic level 1.",
      "Primary consumers are TL2, so the carnivore eating the primary consumer is one level higher.",
    ],
    strategy: "Map producer = TL1, primary = TL2, secondary = TL3",
    guideRef: "Food Chains, Food Webs & Trophic Levels",
  },
  {
    id: "bio-ecology-bm1-15",
    question:
      "Nitrogen-fixing Rhizobium bacteria live inside legume root nodules: the bacteria receive carbohydrates and shelter, while the plant receives usable nitrogen compounds. Which biotic interaction is this?",
    options: [
      "Parasitism, because one organism lives inside the tissues of another",
      "Predation, because nutrients move from one species to another",
      "Intraspecific competition, because both species share the same root",
      "Mutualism, because both species gain a survival benefit from living together",
    ],
    answerIndex: 3,
    explanation:
      "Mutualism is a close biotic relationship between two different species in which both partners benefit — here Rhizobium gains carbohydrates and protection while the legume gains fixed nitrogen. A common error is calling any organism living inside a host a parasite, whereas parasitism harms the host rather than benefiting it.",
    difficulty: "core",
    hints: [
      "Check whether each partner is helped or harmed in this relationship.",
      "In parasitism one partner is harmed; which biotic term describes a win-win partnership?",
    ],
    strategy: "Classify biotic interactions by who benefits or is harmed",
    guideRef: "Ecosystem Vocabulary",
  },
  {
    id: "bio-ecology-bm1-16",
    question:
      "When saprotrophic bacteria and fungi break down a dead badger on a woodland floor, what happens to the mineral ions and carbon in its tissues?",
    options: [
      "Mineral ions return to the soil while carbon is released as CO₂ via decomposer respiration",
      "Mineral ions evaporate into the air while carbon turns directly into liquid soil water",
      "Mineral ions are destroyed permanently while carbon stays locked inside animal bones",
      "Mineral ions convert into glucose while carbon is absorbed directly by badger predators",
    ],
    answerIndex: 0,
    explanation:
      "Decomposers (bacteria and fungi) digest dead organic matter, releasing mineral ions back into the soil for plants to absorb and oxidising organic carbon compounds during their own respiration to return CO₂ to the atmosphere. Students often forget that decomposers respire and release CO₂ as well as recycling soil minerals.",
    difficulty: "core",
    hints: [
      "Think about both the mineral cycle and the carbon cycle when dead matter decays.",
      "Decomposers are living organisms — which gas do they release when they respire organic food?",
    ],
    strategy: "Track both mineral ions and carbon during decomposition",
    guideRef: "Food Chains, Food Webs & Trophic Levels",
  },
  {
    id: "bio-ecology-bm1-17",
    question:
      "A lake food web includes the chain algae → water flea → stickleback → perch. If a disease wipes out all the perch, what is the most likely immediate effect on sticklebacks and water fleas?",
    options: [
      "Both stickleback and water flea populations increase rapidly",
      "Stickleback numbers fall, allowing water flea numbers to rise",
      "Stickleback numbers rise, causing water flea numbers to fall",
      "Both stickleback and water flea populations decrease together",
    ],
    answerIndex: 2,
    explanation:
      "Removing perch removes predation on sticklebacks, so the stickleback population increases. More sticklebacks then eat more water fleas, causing the water flea population to decrease. A frequent trap is assuming that removing the top predator helps every species lower down the food chain, ignoring the alternating knock-on effects of a trophic cascade.",
    difficulty: "core",
    hints: [
      "Start one step below the missing predator: what happens to sticklebacks without perch eating them?",
      "Now trace one step further down: if there are more sticklebacks, what happens to their prey?",
    ],
    strategy: "Trace trophic cascades one link at a time",
    guideRef: "Food Chains, Food Webs & Trophic Levels",
  },
  {
    id: "bio-ecology-bm1-18",
    question:
      "A tawny owl hunts wood mice in an oak forest at night, while a kestrel hunts wood mice in the same forest during the day. Why can both predators coexist in the same habitat?",
    options: [
      "They belong to the same population and therefore share food peacefully",
      "They occupy different niches because they are active at different times",
      "Wood mice are producers, so their energy supply can never run low",
      "Owls and kestrels are abiotic factors that do not compete for prey",
    ],
    answerIndex: 1,
    explanation:
      "An organism's niche includes not only what it eats and where it lives, but also when it is active. Because owls hunt nocturnally and kestrels hunt diurnally, their niches differ enough to reduce direct competition in the same habitat. Students often mistake habitat (the oak forest) for niche (the full ecological role).",
    difficulty: "core",
    hints: [
      "Remember the three parts of a niche: what an organism eats, where it lives, and when it is active.",
      "Do the owl and kestrel share the same habitat, the same niche, or both?",
    ],
    strategy: "Distinguish shared habitat from distinct niche",
    guideRef: "Ecosystem Vocabulary",
  },
  {
    id: "bio-ecology-bm1-19",
    question:
      "In a river ecosystem, a brown bear eats wild berries (producers) and also catches salmon from the chain algae → mayfly larvae → minnows → salmon. Which two trophic levels does the brown bear occupy?",
    options: [
      "Trophic level 2 and trophic level 5",
      "Trophic level 1 and trophic level 4",
      "Trophic level 2 and trophic level 4",
      "Trophic level 3 and trophic level 5",
    ],
    answerIndex: 0,
    explanation:
      "When eating berries (producers, TL1), the bear acts as a primary consumer at TL2. In the aquatic chain, algae are TL1, mayfly larvae are TL2, minnows are TL3, and salmon are TL4, so eating salmon places the bear at TL5. A common mistake is counting salmon as TL3 by skipping algae as TL1, which shifts the answer down to TL4.",
    difficulty: "challenge",
    hints: [
      "Work out the bear's trophic level separately for each of the two food chains.",
      "Count carefully along algae (1) → mayfly larvae (2) → minnows (3) → salmon (4) → bear (?).",
      "Berries are producers (TL1), so an animal eating berries is one level above TL1.",
    ],
    strategy: "Number every link from TL1 in each separate pathway",
    guideRef: "Food Chains, Food Webs & Trophic Levels",
  },
  {
    id: "bio-ecology-bm1-20",
    question:
      "During a heatwave, a shallow pond warms up and its dissolved oxygen concentration falls; trout die out while pond snails survive. What does this observation show about the pond ecosystem?",
    options: [
      "Abiotic conditions never affect consumers as long as food is abundant",
      "Pond snails are producers that do not need oxygen for cellular respiration",
      "Trout died solely because of increased competition from pond snails",
      "Species in the same community have different tolerances to abiotic factors",
    ],
    answerIndex: 3,
    explanation:
      "Temperature and dissolved oxygen concentration are abiotic factors, and different species within a community tolerate different ranges of these conditions — trout require cooler, oxygen-rich water whereas pond snails survive lower oxygen levels. A common misconception is assuming all animals in one habitat respond identically to abiotic changes or blaming biotic competition without evidence.",
    difficulty: "challenge",
    hints: [
      "Identify whether temperature and oxygen concentration are biotic or abiotic factors.",
      "Ask why one species survived the exact same physical change that killed the other.",
    ],
    strategy: "Connect species survival to abiotic tolerance ranges",
    guideRef: "Ecosystem Vocabulary",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "bio-ecology-bm2-11",
    question:
      "In an ecological pyramid of biomass, what does the width of each horizontal bar represent?",
    options: [
      "The total count of individual organisms present at that trophic level",
      "The total volume of liquid water stored inside organisms at that level",
      "The average lifespan of each species feeding at that trophic level",
      "The total dry mass of living organisms at that trophic level in an area",
    ],
    answerIndex: 3,
    explanation:
      "A pyramid of biomass shows the total dry mass of organic material in organisms at each trophic level per unit area. Students frequently confuse it with a pyramid of numbers (which counts individuals regardless of size) or mistakenly think fresh mass including water is used.",
    difficulty: "warmup",
    hints: [
      "Focus on the root word 'mass' in biomass.",
      "Remember that water content fluctuates, so ecologists measure organic mass after drying.",
    ],
    strategy: "Match pyramid type to its measured quantity",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-12",
    question:
      "A deer passes undigested plant cellulose out in its faeces, and eliminates nitrogenous waste as urea in its urine. Which pair of terms correctly identifies these two routes of energy loss?",
    options: [
      "Respiration for faeces and photosynthesis for urine",
      "Egestion for faeces and excretion for urine",
      "Excretion for faeces and egestion for urine",
      "Assimilation for faeces and transpiration for urine",
    ],
    answerIndex: 1,
    explanation:
      "Egestion is the removal of undigested food material such as cellulose in faeces, whereas excretion is the removal of metabolic waste products such as urea in urine. Reversing egestion and excretion is one of the most frequent IGCSE Biology exam errors.",
    difficulty: "warmup",
    hints: [
      "Undigested material was never absorbed into body cells; metabolic waste like urea was made inside cells.",
      "Match 'undigested faeces' to egestion and 'nitrogenous urea' to excretion.",
    ],
    strategy: "Distinguish egestion (undigested) from excretion (metabolic waste)",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-13",
    question:
      "In a meadow, 2 000 000 kJ/m²/yr of sunlight strikes the grass, and the grass fixes 24 000 kJ/m²/yr into chemical energy by photosynthesis. What percentage of the incident sunlight energy is captured by the grass?",
    options: [
      "12%",
      "0.12%",
      "1.2%",
      "8.3%",
    ],
    answerIndex: 2,
    explanation:
      "Percentage captured = (24 000 ÷ 2 000 000) × 100 = 0.012 × 100 = 1.2%. Producers capture only a tiny fraction of incoming sunlight. A common calculation slip is dropping a zero when dividing by two million, which gives 12% or 0.12% instead of 1.2%.",
    difficulty: "core",
    hints: [
      "Use percentage captured = (energy fixed ÷ sunlight energy received) × 100.",
      "Cancel three zeros first: 24 ÷ 2 000 = 0.012.",
      "Multiply 0.012 by 100 to convert to a percentage.",
    ],
    strategy: "Cancel matching zeros before dividing",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-14",
    question:
      "Herbivorous caterpillars ingest 4 500 kJ of energy from leaves, and 540 kJ becomes new caterpillar biomass. How much energy is lost via respiration, egestion, and excretion?",
    options: [
      "3 960 kJ",
      "540 kJ",
      "4 060 kJ",
      "5 040 kJ",
    ],
    answerIndex: 0,
    explanation:
      "All ingested energy that is not converted into new tissue is lost through respiration (heat), egestion (faeces), and excretion (waste): 4 500 − 540 = 3 960 kJ. Common traps include reporting the energy stored (540 kJ), adding instead of subtracting (5 040 kJ), or making a borrowing slip to get 4 060 kJ.",
    difficulty: "core",
    hints: [
      "Energy ingested = energy stored in new biomass + energy lost.",
      "Subtract the energy stored as new tissue from the total energy ingested.",
      "Check your subtraction: 3 960 + 540 should equal 4 500.",
    ],
    strategy: "Energy lost = energy in − energy converted to new biomass",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-15",
    question:
      "A woodland food chain consists of 5 mature beech trees, 12 000 leaf-eating beetles, 300 shrews, and 6 owls. How do its pyramid of numbers and pyramid of biomass compare?",
    options: [
      "Both pyramids are completely inverted, with owls forming the widest bar",
      "Both pyramids have identical regular upright shapes narrowing from TL1 to TL4",
      "The pyramid of biomass has a tiny base while the pyramid of numbers is upright",
      "The pyramid of numbers has a narrow base that widens at TL2, while biomass is upright",
    ],
    answerIndex: 3,
    explanation:
      "Because 5 huge beech trees support 12 000 tiny beetles, the pyramid of numbers starts with a very narrow producer bar, widens dramatically at TL2, and then narrows at TL3 and TL4. However, the enormous dry mass of 5 mature beech trees far exceeds that of the beetles, so the pyramid of biomass is a regular upright pyramid. Students often wrongly assume an irregular pyramid of numbers means the biomass pyramid must also be irregular.",
    difficulty: "core",
    hints: [
      "Compare the COUNT of organisms (5 → 12 000 → 300 → 6) separately from their DRY MASS.",
      "Five mature trees are few in number, yet they weigh far more than thousands of small beetles.",
    ],
    strategy: "Evaluate numbers and total dry mass independently",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-16",
    question:
      "In the grassland food chain grass → grasshopper → frog → snake, snakes receive 18 kJ/m²/yr. Assuming 10% energy transfer at every step, how much energy was fixed by the grass?",
    options: [
      "180 kJ/m²/yr",
      "1 800 kJ/m²/yr",
      "18 000 kJ/m²/yr",
      "180 000 kJ/m²/yr",
    ],
    answerIndex: 2,
    explanation:
      "Working backwards across three transfers (×10 at each step): snakes (TL4) = 18 kJ/m²/yr → frogs (TL3) = 180 kJ/m²/yr → grasshoppers (TL2) = 1 800 kJ/m²/yr → grass (TL1) = 18 000 kJ/m²/yr. A frequent mistake is counting the four organisms instead of the three arrows, multiplying by 10 four times to get 180 000 kJ/m²/yr.",
    difficulty: "core",
    hints: [
      "To go backwards down a food chain with 10% efficiency, multiply by 10 at each arrow.",
      "Count the arrows between grass and snake: grass → grasshopper → frog → snake is 3 steps.",
      "Calculate 18 × 10 × 10 × 10.",
    ],
    strategy: "Reverse a 10% chain by multiplying by 10 for each arrow",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-17",
    question:
      "Why does a mammal such as a fox typically lose a greater proportion of its assimilated food energy as heat than a small insect consumer does?",
    options: [
      "Foxes cannot digest animal protein and therefore egest nearly all of their meals",
      "Foxes respire rapidly to maintain a constant warm body temperature, releasing more heat",
      "Insects carry out photosynthesis to replace the heat energy lost during movement",
      "Foxes store all their chemical energy as urea rather than building new muscle tissue",
    ],
    answerIndex: 1,
    explanation:
      "Mammals use a large share of the energy released during aerobic respiration to maintain a constant warm body temperature, dissipating much heat to the surroundings and leaving a smaller percentage for new biomass. A common trap is thinking mammals lose more energy solely through egestion, when carnivore meat is actually well digested and respiratory heat loss is the major factor.",
    difficulty: "core",
    hints: [
      "Recall the metabolic processes listed under respiratory heat loss in the energy flow section.",
      "Unlike insects, mammals actively maintain a high, stable body temperature.",
    ],
    strategy: "Link thermoregulation to higher respiration and heat dissipation",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-18",
    question:
      "Why are pyramids of energy plotted in units of energy per unit area per unit time (such as kJ m⁻² yr⁻¹) rather than simply total kilojoules (kJ)?",
    options: [
      "Including area and time measures flow rate fairly and prevents snapshot inversions",
      "Including time removes the need to measure energy lost during cellular respiration",
      "Including area ensures that pyramids of numbers and pyramids of energy look identical",
      "Including time converts chemical energy in animal waste back into usable sunlight",
    ],
    answerIndex: 0,
    explanation:
      "Measuring energy transferred per unit area per unit time standardises for habitat size and captures total energy flow over a full year, avoiding the snapshot inversion seen in marine biomass pyramids when producers turn over rapidly. Students often think the time unit is arbitrary rather than recognising it measures productivity rate.",
    difficulty: "challenge",
    hints: [
      "Remember why a marine pyramid of biomass can invert: it is taken at a single instant in time.",
      "How does measuring flow over a full year per square metre solve both habitat-size and turnover problems?",
    ],
    strategy: "Contrast instantaneous standing crop with annual energy flow",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-19",
    question:
      "In a rocky-shore food chain, seaweeds fix 80 000 kJ/m²/yr. Energy transfer efficiency is 15% from seaweeds to sea snails, and 8% from sea snails to shore crabs. How much energy reaches the shore crabs?",
    options: [
      "12 000 kJ/m²/yr",
      "6 400 kJ/m²/yr",
      "960 kJ/m²/yr",
      "18 400 kJ/m²/yr",
    ],
    answerIndex: 2,
    explanation:
      "First calculate the energy reaching sea snails: 80 000 × 0.15 = 12 000 kJ/m²/yr. Then apply the second transfer efficiency to sea snails: 12 000 × 0.08 = 960 kJ/m²/yr. Common traps are stopping after step 1 (12 000), applying 8% directly to the seaweeds (6 400), or adding 15% + 8% = 23% (18 400).",
    difficulty: "challenge",
    hints: [
      "Apply the two percentages sequentially, not by adding them together.",
      "Step 1 (sea snails): 80 000 × 0.15 = 12 000 kJ/m²/yr.",
      "Step 2 (shore crabs): find 8% of 12 000.",
    ],
    strategy: "Multiply sequential transfer efficiencies step by step",
    guideRef: "Energy Flow & Pyramids",
  },
  {
    id: "bio-ecology-bm2-20",
    question:
      "Ecologists state that energy FLOWS through an ecosystem whereas carbon and nitrogen CYCLE within it. What explains this fundamental difference?",
    options: [
      "Producers destroy carbon atoms during photosynthesis while creating new energy",
      "Consumers recycle respiratory heat back into sunlight to drive new plant growth",
      "Decomposers break down energy into mineral ions that plants absorb through roots",
      "Heat dissipated from respiration cannot be reused by producers, whereas atoms are reused",
    ],
    answerIndex: 3,
    explanation:
      "At every trophic level, chemical energy is dissipated as heat during respiration and radiates away into the surroundings, so ecosystems depend on a continuous fresh supply of sunlight. By contrast, atoms of carbon and nitrogen pass repeatedly between biotic organisms and the abiotic air, soil, and water. A classic misconception is claiming that decomposers recycle energy back to producers.",
    difficulty: "challenge",
    hints: [
      "Can plants absorb waste heat lost from animal respiration to carry out photosynthesis?",
      "Contrast the fate of heat energy with the fate of carbon and nitrogen atoms after decomposition.",
    ],
    strategy: "Energy = one-way flow (lost as heat); matter = closed cycle",
    guideRef: "Energy Flow & Pyramids",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "bio-ecology-bm3-11",
    question:
      "In the water cycle, what process occurs as warm, moist air rises high into the atmosphere and cools?",
    options: [
      "Condensation of water vapour into tiny droplets that form clouds",
      "Percolation of liquid water downwards through soil and permeable rock",
      "Transpiration of water vapour through leaf stomata into dry air",
      "Evaporation of liquid ocean water caused by heating from the Sun",
    ],
    answerIndex: 0,
    explanation:
      "As moist air rises and cools, water vapour loses thermal energy and condenses into tiny liquid droplets, forming clouds. Students sometimes confuse condensation with precipitation (droplets falling as rain, snow, or hail) or evaporation (liquid turning into vapour at the surface).",
    difficulty: "warmup",
    hints: [
      "Think about what state change happens when a gas cools into tiny liquid droplets.",
      "Which stage of the water cycle produces clouds before rain falls?",
    ],
    strategy: "Sequence the water cycle state changes",
    guideRef: "The Carbon, Nitrogen & Water Cycles",
  },
  {
    id: "bio-ecology-bm3-12",
    question:
      "How do terrestrial plants play a major direct role in returning soil water to the atmosphere in the water cycle?",
    options: [
      "They pump liquid water directly into clouds through their woody stems",
      "They convert all absorbed soil water into mineral ions during respiration",
      "They absorb water through roots and release most of it as vapour via transpiration",
      "They prevent evaporation by converting rainwater permanently into soil rock",
    ],
    answerIndex: 2,
    explanation:
      "Plants take up soil water through their roots; a small fraction is used in photosynthesis, while most travels up the plant and exits the leaves as water vapour by transpiration. A common misconception is assuming most water absorbed by roots is permanently used up in photosynthesis.",
    difficulty: "warmup",
    hints: [
      "Remember the name of the process by which water vapour evaporates from plant leaves.",
      "Compare how much absorbed water is used in photosynthesis versus lost from leaves.",
    ],
    strategy: "Connect root uptake to leaf transpiration in the water cycle",
    guideRef: "The Carbon, Nitrogen & Water Cycles",
  },
  {
    id: "bio-ecology-bm3-13",
    question:
      "Under which condition will the size of a wild deer population INCREASE over a five-year period?",
    options: [
      "When deaths plus emigration exceed births plus immigration",
      "When births equal deaths and there is no migration in or out",
      "When emigration equals births and immigration is completely zero",
      "When births plus immigration exceed deaths plus emigration",
    ],
    answerIndex: 3,
    explanation:
      "Population size rises whenever individuals entering the population (births + immigration) outnumber individuals leaving it (deaths + emigration). Students sometimes consider only births and deaths, forgetting that immigration adds individuals while emigration removes them.",
    difficulty: "warmup",
    hints: [
      "Group the four processes into two 'gains' and two 'losses'.",
      "For total numbers to grow, total gains must be larger than total losses.",
    ],
    strategy: "Population change = (births + immigration) − (deaths + emigration)",
    guideRef: "Population Size & Growth",
  },
  {
    id: "bio-ecology-bm3-14",
    question:
      "How can lightning add usable nitrogen compounds to soil without the involvement of nitrogen-fixing bacteria?",
    options: [
      "Its high energy combines N₂ and O₂ into nitrogen oxides that dissolve in rain as nitrate",
      "Its electrical charge splits plant proteins directly into atmospheric nitrogen gas",
      "Its heat kills denitrifying fungi and converts liquid rainwater into solid ammonia",
      "Its light energy enables plant leaves to absorb unreactive N₂ gas through stomata",
    ],
    answerIndex: 0,
    explanation:
      "Lightning supplies enough energy to force unreactive atmospheric N₂ and O₂ to combine into oxides of nitrogen, which dissolve in rainwater and wash into the soil as nitrate ions that plants can absorb. A common trap is thinking lightning lets plants absorb N₂ gas directly through leaves.",
    difficulty: "core",
    hints: [
      "Air contains both nitrogen (N₂) and oxygen (O₂), which normally do not react at room temperature.",
      "What happens when oxides of nitrogen dissolve in falling rain?",
    ],
    strategy: "Trace lightning: N₂ + O₂ → nitrogen oxides → nitrate in rain",
    guideRef: "The Carbon, Nitrogen & Water Cycles",
  },
  {
    id: "bio-ecology-bm3-15",
    question:
      "When animals excrete nitrogenous waste and dead organisms decay in soil, which chemical conversion do decomposer (putrefying) bacteria carry out?",
    options: [
      "Atmospheric nitrogen gas (N₂) → nitrate ions (NO₃⁻)",
      "Nitrate ions (NO₃⁻) → atmospheric nitrogen gas (N₂)",
      "Dead organic matter and excretory products → ammonium ions (NH₄⁺)",
      "Ammonium ions (NH₄⁺) → atmospheric nitrogen gas (N₂)",
    ],
    answerIndex: 2,
    explanation:
      "Decomposer (putrefying) bacteria carry out ammonification, breaking down proteins in dead organic matter and nitrogenous waste into ammonium ions (NH₄⁺). Students commonly confuse ammonification with nitrification (NH₄⁺ → NO₃⁻) or denitrification (NO₃⁻ → N₂).",
    difficulty: "core",
    hints: [
      "Recall the alternative name for decomposition in the nitrogen cycle: ammonification.",
      "Which ion is produced first from dead proteins before nitrifying bacteria act?",
    ],
    strategy: "Match each nitrogen-cycle bacterium to its exact input and output",
    guideRef: "The Carbon, Nitrogen & Water Cycles",
  },
  {
    id: "bio-ecology-bm3-16",
    question:
      "Which pair of bacterial groups BOTH increase the total supply of usable nitrogen compounds entering the soil for plants?",
    options: [
      "Denitrifying bacteria and aerobic nitrifying bacteria",
      "Denitrifying bacteria and root-nodule Rhizobium bacteria",
      "Photosynthetic bacteria and anaerobic denitrifying bacteria",
      "Nitrogen-fixing bacteria (such as Azotobacter) and decomposer bacteria",
    ],
    answerIndex: 3,
    explanation:
      "Only nitrogen-fixing bacteria (such as free-living Azotobacter and root-nodule Rhizobium, converting N₂ → NH₄⁺) and decomposer/putrefying bacteria (releasing NH₄⁺ from dead matter) increase the supply of usable soil nitrogen. Denitrifying bacteria reduce soil fertility by converting nitrate back into N₂ gas, while nitrifying bacteria convert existing ammonium into nitrate rather than adding new nitrogen.",
    difficulty: "core",
    hints: [
      "Rule out any pair containing denitrifying bacteria, which remove usable nitrogen from soil.",
      "Identify which two bacterial groups add ammonium ions from either the air or dead organic matter.",
    ],
    strategy: "Check whether each bacterial group adds, converts, or removes usable soil nitrogen",
    guideRef: "The Carbon, Nitrogen & Water Cycles",
  },
  {
    id: "bio-ecology-bm3-17",
    question:
      "A small population of yeast is introduced into a flask with plentiful sugar and ideal temperature. Why does the population grow at its fastest rate during the log (exponential) phase of the sigmoid curve?",
    options: [
      "Organisms are still adjusting to the new medium and have not started reproducing yet",
      "Resources are abundant and competition or disease is minimal, so growth accelerates rapidly",
      "The population has reached carrying capacity and the birth rate now equals the death rate",
      "Toxic waste has built up completely, forcing cells to divide faster to escape starvation",
    ],
    answerIndex: 1,
    explanation:
      "During the log (exponential) phase, resources are plentiful and limiting factors such as competition, predation, waste, and disease are very low, so the birth rate greatly exceeds the death rate and population size accelerates rapidly. Students sometimes confuse this with the lag phase (slow adjustment at the start) or stationary phase (plateau where birth rate equals death rate).",
    difficulty: "core",
    hints: [
      "Recall the three main phases of the S-shaped (sigmoid) curve in order: lag, log, stationary.",
      "Which phase corresponds to the steepest upward slope on the population graph?",
    ],
    strategy: "Match sigmoid curve slope to birth rate vs death rate",
    guideRef: "Population Size & Growth",
  },
  {
    id: "bio-ecology-bm3-18",
    question:
      "When a wild rabbit population reaches the stationary phase (plateau) of a sigmoid growth curve at its carrying capacity, what is true about its birth rate and death rate?",
    options: [
      "The birth rate equals the death rate because limiting factors prevent further net growth",
      "Both the birth rate and the death rate fall to zero so no new rabbits are born",
      "The birth rate stays far higher than the death rate while immigration doubles",
      "The death rate drops below the birth rate because food supply becomes unlimited",
    ],
    answerIndex: 0,
    explanation:
      "At carrying capacity (the stationary phase), density-dependent limiting factors such as food shortage, competition, predation, and disease keep the death rate equal to the birth rate, so population size levels off. A very common misconception is thinking reproduction stops completely at the plateau (zero births and zero deaths).",
    difficulty: "core",
    hints: [
      "A flat horizontal line on a population graph means net change is zero, not that organisms stop reproducing.",
      "What balance between births and deaths keeps population size constant?",
    ],
    strategy: "Plateau = dynamic equilibrium where birth rate equals death rate",
    guideRef: "Population Size & Growth",
  },
  {
    id: "bio-ecology-bm3-19",
    question:
      "A sudden severe frost kills 40% of aphids in both a sparse field and a crowded field, whereas a fungal infection kills 5% in the sparse field and 65% in the crowded field. How are these two factors classified?",
    options: [
      "Both frost and fungal infection are density-dependent biotic limiting factors",
      "Frost is density-dependent, whereas the fungal infection is density-independent",
      "Frost is a density-independent abiotic factor, whereas fungal disease is density-dependent",
      "Both frost and fungal infection are density-independent abiotic limiting factors",
    ],
    answerIndex: 2,
    explanation:
      "Abiotic weather events such as frost, drought, or flood affect a similar proportion of individuals regardless of crowding, making them density-independent. Disease spreads much faster and kills a higher proportion in dense populations, making it a density-dependent biotic factor. Students often misclassify all lethal factors as density-dependent.",
    difficulty: "challenge",
    hints: [
      "Compare the percentage killed in the sparse field versus the crowded field for each factor.",
      "A density-dependent factor has a stronger percentage effect when individuals are packed closer together.",
    ],
    strategy: "Test whether impact scales with population crowding",
    guideRef: "Population Size & Growth",
  },
  {
    id: "bio-ecology-bm3-20",
    question:
      "In a sealed laboratory flask of nutrient broth with no fresh food added, a bacterial population enters a death phase after the stationary phase. What causes numbers to fall?",
    options: [
      "Predators enter the sealed flask and consume bacteria faster than they divide",
      "Bacteria switch from asexual division to slow sexual reproduction in old broth",
      "Oxygen levels become too high because bacteria start photosynthesising rapidly",
      "Nutrients become exhausted and toxic waste builds up, so death rate exceeds birth rate",
    ],
    answerIndex: 3,
    explanation:
      "In a closed culture where no fresh nutrients are supplied and wastes are not removed, food runs out and toxic metabolic waste products accumulate, pushing the death rate above the birth rate during the death phase. A common trap is blaming external predators in a sealed laboratory culture.",
    difficulty: "challenge",
    hints: [
      "Remember the flask is sealed, so nothing can enter or leave.",
      "Think about what gets used up and what builds up inside a closed broth culture over time.",
    ],
    strategy: "Closed culture death phase = nutrient depletion + toxic waste build-up",
    guideRef: "Population Size & Growth",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "bio-ecology-bm4-11",
    question:
      "Which pair of human agricultural activities are major contributors to rising atmospheric methane (CH₄) concentrations?",
    options: [
      "Cattle farming and rice paddy cultivation",
      "Planting shelterbelt forests and glasshouse heating",
      "Commercial wind farming and selective logging",
      "Hydroelectric dams and recycling scrap glass",
    ],
    answerIndex: 0,
    explanation:
      "Cattle farming (fermentation in ruminant stomachs and manure) and waterlogged rice paddies (anaerobic microbial decay) release large quantities of methane, a potent greenhouse gas that enhances global warming. Students often associate greenhouse gas emissions solely with fossil-fuel CO₂ and overlook agricultural methane sources.",
    difficulty: "warmup",
    hints: [
      "Recall the two main farming sources of methane named alongside fossil fuel combustion.",
      "Think about livestock digestion and flooded crop fields where anaerobic bacteria thrive.",
    ],
    strategy: "Link methane (CH₄) to cattle farming and rice paddies",
    guideRef: "Human Impact on the Environment",
  },
  {
    id: "bio-ecology-bm4-12",
    question:
      "During eutrophication of a freshwater lake, why do submerged aquatic plants die soon after a thick surface algal bloom develops?",
    options: [
      "Algae directly eat the roots and leaves of the submerged aquatic plants",
      "Excess nitrate ions turn the lake water so acidic that plant roots dissolve",
      "The surface algal layer blocks light, preventing submerged plants from photosynthesising",
      "Fish consume all the submerged plants to escape the layer of surface algae",
    ],
    answerIndex: 2,
    explanation:
      "A dense algal bloom across the water surface blocks sunlight from penetrating downwards, so submerged water plants can no longer photosynthesise and die. A frequent exam error is claiming that fertiliser nitrates directly poison the submerged plants or that algae consume them.",
    difficulty: "warmup",
    hints: [
      "Recall step 4 of the eutrophication sequence immediately after the algal bloom forms.",
      "What essential resource do plants growing on the lake bed need from above the surface?",
    ],
    strategy: "Algal bloom → blocks light → submerged plants cannot photosynthesise → die",
    guideRef: "Human Impact on the Environment",
  },
  {
    id: "bio-ecology-bm4-13",
    question:
      "Which forestry management approach best keeps timber as a sustainable renewable resource while protecting woodland soils and wildlife habitats?",
    options: [
      "Clear-felling entire valleys at once and leaving the bare soil untouched",
      "Harvesting only the oldest forest reserves without planting any young trees",
      "Replacing all natural woodland with concrete roads to speed up timber transport",
      "Selective cutting or coppicing combined with replanting new trees in rotation",
    ],
    answerIndex: 3,
    explanation:
      "Sustainable forestry uses selective cutting or coppicing instead of clear-felling to preserve habitats and prevent soil erosion, combined with replanting (at least one tree per tree felled) and rotation so regrowth matches removal. Students sometimes confuse sustainable forestry with banning timber harvesting altogether rather than balancing felling with regrowth.",
    difficulty: "warmup",
    hints: [
      "A sustainable resource is produced as rapidly as it is removed.",
      "Which method avoids stripping the whole habitat bare while ensuring new trees replace harvested ones?",
    ],
    strategy: "Match sustainable forestry to replanting, rotation, and selective cutting",
    guideRef: "Conservation, Biotechnology & Genetic Modification",
  },
  {
    id: "bio-ecology-bm4-14",
    question:
      "Clearing large tracts of tropical forest frequently leads to drier regional climates and lower local rainfall. Which change in the water cycle explains this?",
    options: [
      "Fewer trees carry out transpiration, reducing water vapour entering the air for clouds",
      "Bare soil reflects all clouds away and stops ocean water from evaporating anywhere",
      "Tree roots stop carrying out condensation, preventing rainwater from forming droplets",
      "Cutting trees removes oxygen from the atmosphere so water vapour cannot freeze",
    ],
    answerIndex: 0,
    explanation:
      "Forest trees take up vast amounts of soil water and release water vapour into the air by transpiration, feeding local cloud formation and rainfall. Deforestation reduces transpiration and disrupts the regional water cycle. A common misconception is blaming reduced condensation by roots rather than reduced transpiration from leaves.",
    difficulty: "core",
    hints: [
      "Recall how forests move water from the soil back up into the atmosphere.",
      "If fewer leaves release water vapour, what happens to local cloud formation and rain?",
    ],
    strategy: "Deforestation → less transpiration → less atmospheric vapour → less local rainfall",
    guideRef: "Human Impact on the Environment",
  },
  {
    id: "bio-ecology-bm4-15",
    question:
      "How does legally increasing the minimum mesh size of commercial fishing nets help overfished populations recover?",
    options: [
      "Wider mesh traps more plankton so wild adult fish have extra food to eat",
      "Wider mesh prevents boats from travelling into deep open-ocean waters",
      "Smaller immature fish escape through the gaps so they can grow and breed",
      "Wider mesh catches only marine mammals and lets every adult fish escape",
    ],
    answerIndex: 2,
    explanation:
      "Larger net mesh sizes allow small, young, immature fish to swim through and escape, so they survive to reach reproductive maturity and breed before being caught. Students sometimes get mesh size backwards, mistakenly arguing that smaller mesh holes help protect fish stocks.",
    difficulty: "core",
    hints: [
      "Compare the body size of young juvenile fish with mature adult fish.",
      "For a fish stock to replenish itself, young fish must survive long enough to reproduce.",
    ],
    strategy: "Larger mesh holes → juveniles escape → survive to breed",
    guideRef: "Conservation, Biotechnology & Genetic Modification",
  },
  {
    id: "bio-ecology-bm4-16",
    question:
      "Besides reducing landfill waste, why is recycling metals such as aluminium and copper environmentally advantageous compared with extracting them from raw ores?",
    options: [
      "Recycling converts non-renewable metal atoms into biodegradable plant nutrients",
      "Recycling removes all carbon dioxide directly from the atmosphere by photosynthesis",
      "Recycling eliminates the need for any electrical energy during metal melting",
      "Recycling conserves finite mineral ores and saves the huge energy cost of extraction",
    ],
    answerIndex: 3,
    explanation:
      "Metal ores are finite non-renewable resources and extracting pure metals from them requires very large amounts of energy (often from fossil fuels). Recycling aluminium and copper conserves limited ores and drastically cuts extraction energy and associated pollution. A common misconception is thinking recycling uses zero energy rather than much less energy than raw extraction.",
    difficulty: "core",
    hints: [
      "Think about both the supply of metal ores in the Earth's crust and the energy needed to extract metals.",
      "Does recycling require zero energy, or significantly less energy than mining and smelting?",
    ],
    strategy: "Recycling metals saves finite ores + cuts extraction energy cost",
    guideRef: "Conservation, Biotechnology & Genetic Modification",
  },
  {
    id: "bio-ecology-bm4-17",
    question:
      "Untreated domestic sewage leaks into a river. Immediately downstream of the sewage pipe, dissolved oxygen concentration drops sharply even without an algal bloom. What causes this?",
    options: [
      "Sewage water physically freezes the river surface so air cannot touch the water",
      "Aerobic bacteria feed on the organic sewage waste, multiply, and consume dissolved oxygen",
      "Fish immediately breathe faster to filter solid sewage particles out of their gills",
      "Submerged river plants absorb all dissolved oxygen to photosynthesise the sewage",
    ],
    answerIndex: 1,
    explanation:
      "Untreated sewage is rich in organic matter that provides an immediate food source for decomposer bacteria; these bacteria reproduce rapidly and respire aerobically, using up dissolved oxygen in the river water. Students often assume deoxygenation can only happen after fertiliser causes an algal bloom, missing the direct effect of organic sewage.",
    difficulty: "core",
    hints: [
      "What type of living organisms feed directly on organic matter in sewage?",
      "Which gas do aerobic decomposers consume as their numbers explode?",
    ],
    strategy: "Organic sewage → rapid bacterial respiration → dissolved O₂ depletion",
    guideRef: "Human Impact on the Environment",
  },
  {
    id: "bio-ecology-bm4-18",
    question:
      "Why do international conservation programmes store thousands of dried seeds from endangered wild plant species inside cold, dry seed banks?",
    options: [
      "To preserve genetic diversity and gene pools so species can be regrown if lost in the wild",
      "To speed up aerobic respiration in the seeds so they germinate inside storage vaults",
      "To increase global methane emissions by decomposing rare agricultural crop varieties",
      "To replace all wild rainforests so natural habitats no longer need legal protection",
    ],
    answerIndex: 0,
    explanation:
      "Seed banks protect plant biodiversity and preserve valuable gene pools (alleles) under cold, dry conditions that keep seeds dormant, providing an insurance backup to reintroduce species if wild populations are destroyed. A common misconception is thinking seed banks make habitat conservation unnecessary, whereas protecting natural habitats remains essential.",
    difficulty: "core",
    hints: [
      "Why are seeds kept cold and dry instead of warm and moist?",
      "Think about what biological resource (alleles / species) a seed bank safeguards for the future.",
    ],
    strategy: "Seed banks preserve dormant gene pools as a biodiversity backup",
    guideRef: "Conservation, Biotechnology & Genetic Modification",
  },
  {
    id: "bio-ecology-bm4-19",
    question:
      "As average global temperatures rise due to the enhanced greenhouse effect, ecologists find that many butterfly and tree species are now living further towards the poles and higher up mountains than 50 years ago. What explains this shift?",
    options: [
      "Higher latitudes now receive no infrared radiation from the Earth's warmed surface",
      "Rising sea levels have pushed all land plants directly up mountain slopes",
      "Species shift towards cooler latitudes and higher altitudes to remain in suitable temperatures",
      "Mountain tops now contain higher concentrations of greenhouse gases than lowlands",
    ],
    answerIndex: 2,
    explanation:
      "As global warming raises temperatures in a species' original habitat, populations shift their geographical distributions polewards or to higher altitudes where conditions remain cooler and closer to their optimum temperature range. A common trap is confusing rising sea levels (a coastal effect) with temperature-driven range shifts inland and up mountains.",
    difficulty: "challenge",
    hints: [
      "How does average air temperature change as you move towards the poles or climb higher up a mountain?",
      "Match that temperature gradient to how organisms respond to a warming climate.",
    ],
    strategy: "Warming climate → species migrate polewards or uphill to track cooler zones",
    guideRef: "Human Impact on the Environment",
  },
  {
    id: "bio-ecology-bm4-20",
    question:
      "To restore depleted wild fish stocks, authorities ban fishing in shallow coastal bays during spring while allowing regulated catches offshore. Why are closed seasons in coastal bays effective?",
    options: [
      "Coastal bays contain no dissolved oxygen in spring so adult fish cannot survive there",
      "Banning fishing in bays causes offshore seawater to cool and stop algal blooms",
      "Adult fish never enter shallow coastal bays, so the ban only protects seaweed beds",
      "Shallow bays act as breeding nurseries where spawning adults and juveniles are protected",
    ],
    answerIndex: 3,
    explanation:
      "Closed seasons and protected marine reserves safeguard fish during breeding periods and protect coastal nursery habitats where eggs hatch and juvenile fish grow, allowing populations to rebuild. Students sometimes overlook why timing (breeding season) and location (nurseries) matter alongside catch quotas.",
    difficulty: "challenge",
    hints: [
      "Recall the third sustainable fishing measure alongside quotas and larger mesh sizes.",
      "Why is protecting fish during their breeding season in nursery zones vital for stock recovery?",
    ],
    strategy: "Link closed seasons & nurseries to protecting breeding adults and young",
    guideRef: "Conservation, Biotechnology & Genetic Modification",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-ecology-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Ecological sampling (quadrats and transects), traditional biotechnology, industrial fermenters, and genetic modification.",
    questions: [
      {
        id: "bio-ecology-bm5-01",
        question:
          "Which group of organisms is a square quadrat frame most suitable for sampling in an ecological survey?",
        options: [
          "Fast-flying woodland birds and migrating insects",
          "Non-motile plants and slow-moving animals like limpets",
          "Deep-swimming ocean tuna and hunting sharks",
          "Nocturnal mammals that travel kilometres each night",
        ],
        answerIndex: 1,
        explanation:
          "A quadrat is a fixed square frame laid on the ground or rock surface, so it works accurately only for organisms that do not move away when approached, such as plants (daisies, grass) or very slow-moving animals (limpets, snails). Fast-moving animals escape the quadrat, making quadrat counts invalid for them.",
        difficulty: "warmup",
        hints: [
          "Think about what happens when you place a wooden or metal square frame onto the ground.",
          "Which organisms stay put inside the frame so you can count them accurately?",
        ],
        strategy: "Quadrats sample stationary or very slow-moving organisms",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-02",
        question:
          "When estimating the total population of dandelions across a meadow, why should a student generate random coordinates to place each quadrat rather than choosing spots by eye?",
        options: [
          "Random coordinates guarantee that every quadrat lands on the densest flower patch",
          "Choosing by eye takes much longer and changes the area of the square frame",
          "Random coordinates make every dandelion grow to the exact same dry mass",
          "Random coordinates prevent human bias and produce a representative sample",
        ],
        answerIndex: 3,
        explanation:
          "Generating random coordinates eliminates unconscious human bias — such as aiming towards attractive patches with lots of flowers or avoiding bare areas — ensuring the sample fairly represents the whole meadow. Students often wrongly believe tossing a quadrat 'blindly' or picking 'typical-looking' patches is truly random.",
        difficulty: "warmup",
        hints: [
          "What subconscious mistake do people make when they look at a field and pick a place to sample?",
          "Why does an unbiased estimate require every square of the field to have an equal chance of being chosen?",
        ],
        strategy: "Random coordinates = removes sampling bias",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-03",
        question:
          "A student places ten 0.5 m × 0.5 m quadrats randomly across a 120 m² lawn and finds a mean of 4.5 clover plants per quadrat. What is the estimated total clover population on the lawn?",
        options: [
          "2 160 clover plants",
          "1 080 clover plants",
          "540 clover plants",
          "135 clover plants",
        ],
        answerIndex: 0,
        explanation:
          "First find the area of one quadrat: 0.5 m × 0.5 m = 0.25 m². Next find how many quadrats fit into the lawn: 120 ÷ 0.25 = 480. Finally multiply by the mean per quadrat: 4.5 × 480 = 2 160 clover plants. Common traps are using 0.5 m² instead of 0.25 m² (giving 1 080) or forgetting to divide by quadrat area at all (4.5 × 120 = 540).",
        difficulty: "core",
        hints: [
          "Calculate the area of ONE quadrat carefully: 0.5 m × 0.5 m = 0.25 m², not 0.5 m².",
          "Use: estimated total = mean per quadrat × (total area ÷ quadrat area).",
          "Compute 4.5 × (120 ÷ 0.25) = 4.5 × 480.",
        ],
        strategy: "Always compute quadrat area = side × side before scaling up",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-04",
        question:
          "Why do ecologists estimate percentage cover inside a quadrat rather than counting individual plants when surveying lawn grass or moss?",
        options: [
          "Grass and moss contain too much chlorophyll to be observed through a frame",
          "Percentage cover automatically converts fresh plant mass into dry biomass",
          "Individual shoots grow in dense mats, making separate plants hard to count",
          "Quadrat frames cannot be placed randomly on habitats that contain grasses",
        ],
        answerIndex: 2,
        explanation:
          "Species such as grass and moss grow in dense, intertwined mats where individual plants cannot be separated and counted reliably, so ecologists estimate the percentage of the quadrat area covered by the species. A common misconception is thinking percentage cover measures biomass rather than surface area occupied.",
        difficulty: "core",
        hints: [
          "Imagine trying to count every single separate grass plant inside a 0.25 m² square.",
          "What visual estimate works better when individual organisms blend together in a mat?",
        ],
        strategy: "Discrete plants → count individuals; dense mats → percentage cover",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-05",
        question:
          "A student wants to investigate how the abundance of bluebells changes from a bright woodland path into deep shade under beech trees. Which sampling method is most appropriate?",
        options: [
          "Lay a belt transect from the path into the shade and place quadrats at regular intervals",
          "Place a single 0.25 m² quadrat at the sunniest spot on the path and multiply by forest area",
          "Count all flying insects along the woodland edge using random coordinates only",
          "Uproot every bluebell in the woodland and measure their combined fresh mass",
        ],
        answerIndex: 0,
        explanation:
          "A belt transect (a tape laid across an environmental gradient with quadrats placed at regular intervals) systematically measures how species abundance changes alongside an abiotic gradient such as light intensity. Purely random quadrats are used for overall population totals, not for mapping change along a gradient.",
        difficulty: "core",
        hints: [
          "Does the student want a total population size across the whole wood, or a pattern across a light gradient?",
          "Which sampling technique places quadrats at regular distances along a line across changing conditions?",
        ],
        strategy: "Total population → random quadrats; environmental gradient → transect",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-06",
        question:
          "How does a belt transect differ from a line transect when surveying species distribution up a rocky shore?",
        options: [
          "A belt transect uses random coordinates everywhere, whereas a line transect stays straight",
          "A belt transect measures only abiotic factors, whereas a line transect counts all fish",
          "A belt transect is used only in woodlands, whereas a line transect is used only on beaches",
          "A belt transect places quadrats at intervals for abundance, while a line transect records organisms touching the tape",
        ],
        answerIndex: 3,
        explanation:
          "In a line transect, only organisms directly touching the stretched tape are recorded (showing presence/distribution), whereas a belt transect places quadrats at regular intervals along the line to measure abundance or percentage cover across a strip. Students often confuse the two by thinking a belt transect is random rather than systematic.",
        difficulty: "core",
        hints: [
          "Visualise a thin string ('line') versus a wider strip of squares ('belt').",
          "Which method gives quantitative abundance or percentage cover at each interval?",
        ],
        strategy: "Line = touching tape; Belt = quadrats along the tape",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-07",
        question:
          "A student places only 3 quadrats in a 600 m² meadow and counts 0, 15, and 3 buttercups. Which action would most effectively improve the reliability of the estimated population size?",
        options: [
          "Removing the zero count so the average appears closer to the maximum value",
          "Taking many more randomly placed quadrats of the same size and recalculating the mean",
          "Switching to a smaller quadrat half-way through and combining both sets of raw counts",
          "Moving the 3 quadrats into the middle of the thickest buttercup patch in the field",
        ],
        answerIndex: 1,
        explanation:
          "Increasing the number of randomly placed samples reduces the impact of patchy distribution and anomalies, giving a much more reliable mean; quadrat dimensions must also stay constant throughout. A common mistake is discarding zero counts, which seriously overestimates the true population.",
        difficulty: "core",
        hints: [
          "Are zero counts valid data in a real patchy meadow?",
          "What two practices make a quadrat survey reliable: sample size and consistent frame size?",
        ],
        strategy: "Reliability = larger random sample + constant quadrat size",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-08",
        question:
          "A rectangular field measures 25 m by 16 m. Five randomly placed 1 m × 1 m quadrats contain 3, 7, 5, 4, and 6 plantain plants. What is the estimated total plantain population in the field?",
        options: [
          "400 plantain plants",
          "1 000 plantain plants",
          "2 000 plantain plants",
          "10 000 plantain plants",
        ],
        answerIndex: 2,
        explanation:
          "Total field area = 25 m × 16 m = 400 m². Mean per 1 m² quadrat = (3 + 7 + 5 + 4 + 6) ÷ 5 = 25 ÷ 5 = 5 plants/m². Estimated total = 5 × (400 ÷ 1) = 2 000 plantain plants. A common exam error is multiplying the sum (25) directly by the area (400) without dividing by 5 first, giving 10 000.",
        difficulty: "challenge",
        hints: [
          "First find the total area of the field: length × width.",
          "Next calculate the MEAN number of plants per quadrat by adding all five counts and dividing by 5.",
          "Multiply the mean by (total area ÷ 1 m²).",
        ],
        strategy: "Find total area → find mean per quadrat → scale up",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm5-09",
        question:
          "Which two products are formed when yeast carries out anaerobic fermentation of glucose?",
        options: [
          "Lactic acid and oxygen",
          "Water and carbon dioxide",
          "Ethanol and carbon dioxide",
          "Glucose and nitrogen gas",
        ],
        answerIndex: 2,
        explanation:
          "During anaerobic respiration (fermentation), yeast converts glucose into ethanol and carbon dioxide (glucose → ethanol + CO₂). A classic student trap is writing lactic acid (the product of anaerobic respiration in animal muscle cells) or water (a product of aerobic respiration).",
        difficulty: "warmup",
        hints: [
          "Recall the equation for alcoholic fermentation in yeast.",
          "Do not confuse yeast fermentation with anaerobic respiration in human muscles.",
        ],
        strategy: "Yeast anaerobic: glucose → ethanol + CO₂",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-10",
        question:
          "During bread-making, why does adding live baker's yeast to warm dough cause the dough to expand and rise before it is baked?",
        options: [
          "Yeast releases carbon dioxide bubbles during fermentation that become trapped in dough",
          "Yeast produces oxygen gas by photosynthesis, pushing the flour grains apart",
          "Yeast cells grow to several centimetres wide as they absorb warm water",
          "Yeast digests flour starch directly into solid fat layers that swell the loaf",
        ],
        answerIndex: 0,
        explanation:
          "Yeast ferments sugars in the dough anaerobically, releasing carbon dioxide gas; the bubbles of CO₂ become trapped inside the elastic dough, making it rise (while ethanol evaporates during baking). Students sometimes mistakenly say oxygen makes bread rise or claim yeast photosynthesises.",
        difficulty: "warmup",
        hints: [
          "Which gas is produced by yeast fermentation?",
          "Why does a spongy network of air pockets form inside risen dough?",
        ],
        strategy: "Link CO₂ from yeast fermentation to rising dough",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-11",
        question:
          "A laboratory coat is stained with egg yolk (containing protein and fat) and potato gravy (containing starch). Which set of enzymes in a biological washing powder digests all three stain components?",
        options: [
          "Amylases, restriction enzymes, and DNA ligase",
          "Lipases, nitrogenase, and denitrifying enzymes",
          "Proteases, chlorophyll, and insulin enzymes",
          "Proteases, lipases, and amylases",
        ],
        answerIndex: 3,
        explanation:
          "Biological washing powders contain proteases to digest protein stains, lipases to break down fats/lipids, and amylases to break down starch into soluble molecules that wash away easily. A frequent trap is mixing digestive enzymes with genetic modification enzymes like ligase or restriction enzymes.",
        difficulty: "core",
        hints: [
          "Match each macromolecule to its enzyme: protein → ?, fat/lipid → ?, starch → ?.",
          "Ignore enzymes that work on DNA rather than food stains.",
        ],
        strategy: "Protein = protease, lipid = lipase, starch = amylase",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-12",
        question:
          "Why do biological washing powders clean stains effectively at 30–40 °C, whereas washing at 85 °C drastically reduces their enzyme cleaning action?",
        options: [
          "Low temperatures speed up random boiling so stains dissolve without enzymes",
          "Their enzymes work well at low temperatures but denature at very high temperatures",
          "At 85 °C the detergent enzymes multiply too rapidly and clog the fabric weave",
          "Stains become permanently frozen to cotton fibres when wash water reaches 85 °C",
        ],
        answerIndex: 1,
        explanation:
          "Enzymes in biological washing powders are selected to digest stains efficiently at low temperatures (saving electrical heating energy), but at very high temperatures such as 85 °C the protein enzymes denature and lose their functional active-site shape. Students sometimes incorrectly state that high heat 'kills' enzymes — enzymes are non-living protein molecules, so they denature rather than die.",
        difficulty: "core",
        hints: [
          "Recall what extreme heat does to the shape of an enzyme's active site.",
          "Remember that enzymes are proteins, not living cells.",
        ],
        strategy: "Low temp = saves energy; excessive heat = enzyme denaturation",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-13",
        question:
          "What is the primary purpose of an industrial fermenter in modern biotechnology?",
        options: [
          "To cross-pollinate large fields of wild plants to make new crop species",
          "To combust fossil fuels at high pressure to extract pure metals from ores",
          "To filter micro-plastics out of deep ocean sediments on a commercial scale",
          "To grow microorganisms under controlled conditions to manufacture useful products",
        ],
        answerIndex: 3,
        explanation:
          "Industrial fermenters are large, tightly controlled vessels (regulating temperature, pH, nutrients, and oxygen) used to culture bacteria or fungi at scale to produce useful substances such as antibiotics, enzymes, citric acid, and GM human insulin. Students sometimes confuse fermenters with traditional composting pits or chemical combustion chambers.",
        difficulty: "core",
        hints: [
          "Think about what organisms live inside an industrial fermenter (bacteria or fungi).",
          "Recall products listed in the guide: enzymes, antibiotics, citric acid, and insulin.",
        ],
        strategy: "Industrial fermenter = controlled large-scale microbial culture",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-14",
        question:
          "When producing a recombinant plasmid carrying the human insulin gene, what are the respective roles of restriction enzymes and DNA ligase?",
        options: [
          "Restriction enzymes join DNA strands together, while DNA ligase cuts plasmids open",
          "Restriction enzymes cut DNA to isolate the gene and open the plasmid, while DNA ligase joins them",
          "Both restriction enzymes and DNA ligase digest bacterial plasmids into amino acids",
          "Restriction enzymes copy the insulin protein, while DNA ligase transfers plasmids into humans",
        ],
        answerIndex: 1,
        explanation:
          "Restriction enzymes act like molecular scissors to cut out the human insulin gene and cut open the circular bacterial plasmid, while DNA ligase acts like molecular glue to join the gene into the plasmid, forming a recombinant plasmid. Swapping restriction enzymes and ligase is one of the most common exam mistakes in genetic modification.",
        difficulty: "core",
        hints: [
          "Think 'restriction = cut' and 'ligase = link/join'.",
          "Check which enzyme cuts first and which enzyme seals the recombinant plasmid afterwards.",
        ],
        strategy: "Restriction enzyme cuts DNA; ligase seals DNA",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-15",
        question:
          "In the genetic modification of E. coli bacteria to manufacture human insulin, what is the role of the bacterial plasmid?",
        options: [
          "It serves as a circular DNA vector carrying the human insulin gene into the bacterium",
          "It digests glucose anaerobically inside the fermenter to release bubbles of CO₂",
          "It acts as an enzyme that cuts the human chromosome at specific base sequences",
          "It provides an outer cellulose wall that protects the bacterium from antibiotics",
        ],
        answerIndex: 0,
        explanation:
          "A plasmid is a small circular ring of bacterial DNA used as a vector to carry the inserted human insulin gene into E. coli cells so the bacteria can express the gene and make human insulin. Students often mistakenly claim the plasmid is an enzyme or think the gene is placed directly into a plant cell wall.",
        difficulty: "core",
        hints: [
          "What chemical molecule is a plasmid made of?",
          "Once the human insulin gene is sealed inside the plasmid, where is the recombinant plasmid placed?",
        ],
        strategy: "Plasmid = circular DNA vector for gene transfer",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-16",
        question:
          "Golden Rice is a genetically modified crop engineered to produce beta-carotene in its edible grains. Which potential benefit of GM crops does Golden Rice best illustrate?",
        options: [
          "Tolerance to broad-spectrum chemical herbicides sprayed over farmland",
          "Direct resistance against insect larvae through built-in Bt toxin",
          "Enhanced nutritional content to help combat vitamin deficiencies in diets",
          "Ability to fix atmospheric nitrogen gas directly without soil bacteria",
        ],
        answerIndex: 2,
        explanation:
          "Golden Rice is engineered to synthesise beta-carotene (which the human body converts to vitamin A) in its grains, illustrating enhanced nutritional value rather than pest or herbicide resistance. Students often mix up GM crop examples, attributing Bt insect resistance or herbicide resistance to Golden Rice.",
        difficulty: "core",
        hints: [
          "Remember what beta-carotene is used for in human nutrition.",
          "Match Golden Rice to nutrition rather than weeds or insects.",
        ],
        strategy: "Match named GM crops: Golden Rice = nutrition; Bt crops = pest resistance",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-17",
        question:
          "Certain genetically modified crops express a bacterial gene for Bt toxin in their leaves. What is the main agricultural advantage of growing these Bt crops?",
        options: [
          "The crops resist insect pest attack directly, reducing chemical pesticide spraying",
          "The crops require zero water or mineral ions to carry out photosynthesis",
          "The crops grow twice as fast at 0 °C without needing any sunlight energy",
          "The crops eliminate all soil bacteria so nitrogen stays locked inside humus",
        ],
        answerIndex: 0,
        explanation:
          "Bt toxin kills target insect pests that feed on the GM plant, protecting yields while reducing the need to spray broad-spectrum chemical insecticides across fields. A common misconception is confusing pest-resistant Bt crops with drought-tolerant or herbicide-resistant GM varieties.",
        difficulty: "core",
        hints: [
          "What kind of organism is harmed when it eats leaves containing Bt toxin?",
          "If the crop defends itself against insect pests, which farm input can the farmer reduce?",
        ],
        strategy: "Bt toxin in GM crops → pest resistance → less insecticide spraying",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-18",
        question:
          "A farmer plants herbicide-resistant GM crops in fields bordering closely related wild weed species. Which ecological concern is most directly raised by this situation?",
        options: [
          "The GM crops will immediately convert soil nitrate into nitrogen gas by denitrification",
          "Pollen from the wild weeds will turn the GM crop into an animal consumer",
          "The herbicide will stop water vapour from condensing into clouds above the farm",
          "Cross-pollination could allow the resistance gene to escape, creating 'superweeds'",
        ],
        answerIndex: 3,
        explanation:
          "A key ecological concern with herbicide-resistant GM crops is gene escape: pollen carrying the resistance gene can fertilise closely related wild plants, producing herbicide-resistant 'superweeds' that are very hard to control. Students sometimes overlook gene flow via pollen when discussing GM risks.",
        difficulty: "challenge",
        hints: [
          "How can genes travel naturally from a crop plant to a closely related wild species nearby?",
          "What happens if a wild weed inherits a gene that makes it survive herbicide sprays?",
        ],
        strategy: "Cross-pollination → gene escape → herbicide-resistant superweeds",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-19",
        question:
          "When engineering a recombinant plasmid for human insulin production, why must both the human DNA and the bacterial plasmid be cut using the SAME restriction enzyme?",
        options: [
          "Using the same enzyme prevents the bacterium from dividing inside the fermenter",
          "Using the same enzyme produces matching complementary ends that can pair before joining",
          "Using the same enzyme destroys the bacterial cell wall so insulin leaks out immediately",
          "Using the same enzyme converts the plasmid DNA directly into human insulin protein",
        ],
        answerIndex: 1,
        explanation:
          "Each restriction enzyme cuts DNA at a specific base sequence, leaving matching complementary (sticky) ends on both the isolated insulin gene and the opened plasmid so they can base-pair accurately before DNA ligase seals the strands. Cutting with two different enzymes would produce mismatched ends that cannot fit together cleanly.",
        difficulty: "challenge",
        hints: [
          "Think about how puzzle pieces fit together — what must match at the cut edges of two DNA molecules?",
          "Why does cutting both pieces at the same recognition sequence help DNA ligase join them?",
        ],
        strategy: "Same restriction enzyme → complementary sticky ends → accurate ligation",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
      {
        id: "bio-ecology-bm5-20",
        question:
          "Conservationists warn that widespread planting of herbicide-resistant GM crops could lower farmland biodiversity even if no genes escape into wild plants. Which mechanism explains this concern?",
        options: [
          "GM crops do not photosynthesise, so they remove oxygen from the surrounding air",
          "Herbicide-resistant plants release sulfur dioxide that causes severe local acid rain",
          "Heavier spraying of broad-spectrum herbicides eliminates wild plants supporting insects and birds",
          "GM seeds are completely sterile, so soil decomposers starve and cease recycling minerals",
        ],
        answerIndex: 2,
        explanation:
          "Because the GM crop tolerates broad-spectrum herbicides, farmers may spray more frequently or heavily to clear all weeds, removing wild meadow flowers and seeds that form the base of food webs for farmland insects and birds. Students often focus only on gene escape and miss this direct food-web impact of heavier herbicide use.",
        difficulty: "challenge",
        hints: [
          "If a crop cannot be harmed by a weedkiller, how might a farmer change how thoroughly they spray weeds?",
          "Trace the food web knock-on effect if wild plants disappear from field margins.",
        ],
        strategy: "More herbicide spraying → fewer wild plants → less food/shelter for wildlife",
        guideRef: "Conservation, Biotechnology & Genetic Modification",
      },
    ],
  },
  {
    id: "bio-ecology-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Crop yield in glasshouses, fertilisers, chemical vs biological pest control, fish farming (Edexcel 5.9B), and synoptic ecology.",
    questions: [
      {
        id: "bio-ecology-bm6-01",
        question:
          "How does the transparent covering of a glasshouse or polythene tunnel help keep the air around crops warmer than outside?",
        options: [
          "It generates mineral ions directly from sunlight to warm the plant roots",
          "It blocks all visible sunlight so leaves never lose heat by transpiration",
          "It lets short-wavelength solar radiation enter and traps warm air by stopping convection",
          "It pulls warm air up from deep underground water tables into the crop canopy",
        ],
        answerIndex: 2,
        explanation:
          "Transparent glass or polythene lets short-wavelength sunlight enter to warm the soil and plants, and encloses the warmed air so heat is not carried away by wind and convection currents. A common misconception is claiming the glass itself generates thermal energy rather than trapping solar-warmed air.",
        difficulty: "warmup",
        hints: [
          "Why must the roof be transparent rather than opaque?",
          "Once sunlight warms the air inside, what prevents that warm air from blowing away?",
        ],
        strategy: "Solar radiation in + enclosed air prevents convection heat loss",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-02",
        question:
          "Why do commercial growers often burn paraffin heaters inside a glasshouse on cool, bright spring mornings?",
        options: [
          "Burning paraffin supplies heat for enzymes and releases extra CO₂ for photosynthesis",
          "Burning paraffin removes carbon dioxide from air so stomata stay tightly closed",
          "Burning paraffin releases liquid nitrate fertiliser directly onto the crop leaves",
          "Burning paraffin cools the glasshouse roof so photosynthetic enzymes never denature",
        ],
        answerIndex: 0,
        explanation:
          "Combusting paraffin releases thermal energy (warming the glasshouse towards the optimum temperature for photosynthetic enzymes) AND produces carbon dioxide gas, simultaneously tackling two key limiting factors of photosynthesis. Students often remember the heating effect while forgetting the valuable CO₂ enrichment.",
        difficulty: "warmup",
        hints: [
          "Think about the two main outputs when a hydrocarbon fuel like paraffin burns in air.",
          "How does each output affect the rate of photosynthesis inside a glasshouse?",
        ],
        strategy: "Paraffin burner = dual boost (heat + CO₂)",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-03",
        question:
          "On a bright, warm midday inside a sealed glasshouse packed with growing tomato plants, why do growers pump extra CO₂ from cylinders into the air?",
        options: [
          "High CO₂ prevents plants from absorbing water and minerals through their roots",
          "Extra CO₂ replaces oxygen gas so leaves stop carrying out cellular respiration",
          "CO₂ cools the glasshouse down below 10 °C to keep fruit fresh on the vine",
          "Normal air has only about 0.04% CO₂, so enrichment removes the CO₂ bottleneck",
        ],
        answerIndex: 3,
        explanation:
          "Normal atmospheric air contains only around 0.04% CO₂, and actively photosynthesising crops in a closed glasshouse quickly lower this further; enriching CO₂ removes this limiting factor so photosynthesis and crop yield increase. A common trap is thinking plants stop respiring when CO₂ is elevated.",
        difficulty: "core",
        hints: [
          "Recall the normal percentage of carbon dioxide in Earth's atmosphere.",
          "When light and temperature are already high at midday, which remaining factor limits photosynthesis?",
        ],
        strategy: "Bright + warm → CO₂ (normally 0.04%) becomes the limiting factor",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-04",
        question:
          "Why do automated glasshouse systems open roof vents when internal air temperature begins to rise above 35–40 °C?",
        options: [
          "Above 40 °C sunlight stops entering through transparent glass roof panels",
          "Above the optimum temperature, photosynthetic enzymes start to denature and yield falls",
          "Opening vents traps extra carbon dioxide inside so the air becomes 100% CO₂",
          "Above 40 °C plant roots convert nitrate ions back into unreactive nitrogen gas",
        ],
        answerIndex: 1,
        explanation:
          "Higher temperature speeds up enzyme-substrate collisions only up to the optimum; above ~40 °C, photosynthetic enzymes such as rubisco begin to denature, causing photosynthesis and crop yield to plummet. A frequent misconception is assuming that hotter temperatures always keep increasing photosynthesis indefinitely.",
        difficulty: "core",
        hints: [
          "Photosynthesis is controlled by enzymes such as rubisco.",
          "What happens to enzyme activity when temperature climbs past the optimum (~40 °C)?",
        ],
        strategy: "Enzyme curve: rises to optimum, then falls steeply due to denaturation",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-05",
        question:
          "Tomato plants grown in a glasshouse develop yellowing leaves because they lack a mineral ion specifically required to make chlorophyll. Which mineral ion is deficient?",
        options: [
          "Potassium ions, needed mainly for enzyme function",
          "Magnesium ions, required for making chlorophyll",
          "Phosphate ions, required for building DNA and ATP",
          "Nitrate ions, required for building amino acids and proteins",
        ],
        answerIndex: 1,
        explanation:
          "Magnesium ions are an essential component of the chlorophyll molecule, so magnesium deficiency prevents chlorophyll synthesis and causes yellowing leaves (chlorosis). Students frequently mix up mineral roles, confusing magnesium (chlorophyll) with nitrate (amino acids/proteins), phosphate (DNA/ATP), or potassium (enzymes).",
        difficulty: "core",
        hints: [
          "Match each mineral ion in fertilisers to its exact biological molecule.",
          "Which metal ion sits at the centre of chlorophyll?",
        ],
        strategy: "Mg²⁺ = chlorophyll; NO₃⁻ = proteins; PO₄³⁻ = DNA/ATP; K⁺ = enzymes",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-06",
        question:
          "Why do winter glasshouse growers combine artificial lighting with irrigation water containing nitrate and phosphate fertilisers?",
        options: [
          "Artificial light replaces soil water while nitrates reflect excess infrared heat",
          "Nitrates produce light energy at night while phosphates block insect pests from entering",
          "Artificial light prevents transpiration while fertilisers stop glucose from being made",
          "Extra light extends photosynthesis for glucose, while nitrate and phosphate build proteins, DNA, and ATP",
        ],
        answerIndex: 3,
        explanation:
          "Extending daylight hours with artificial lights lets crops photosynthesise longer to make glucose, while dissolved nitrate ions supply nitrogen for amino acids and proteins and phosphate ions support DNA and ATP synthesis for rapid growth. A common error is claiming that plants absorb food or energy directly from mineral fertilisers instead of using minerals alongside glucose from photosynthesis.",
        difficulty: "core",
        hints: [
          "What organic molecule do plants make using light energy in photosynthesis?",
          "Recall what nitrate and phosphate ions are used to build inside growing plant cells.",
        ],
        strategy: "Combine light (glucose production) with mineral roles (growth molecules)",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-07",
        question:
          "A glasshouse grower releases tiny Encarsia parasitic wasps to reduce a whitefly infestation on tomato plants without using synthetic sprays. What is this pest-control method called?",
        options: [
          "Biological control using a natural parasite",
          "Chemical control using a non-specific insecticide",
          "Genetic modification using a recombinant plasmid",
          "Eutrophication using mineral-rich fertilisers",
        ],
        answerIndex: 0,
        explanation:
          "Biological control uses a natural predator, parasite, or pathogen (such as ladybirds eating aphids or Encarsia wasps parasitising whitefly) to suppress pest populations without chemical residues. Students sometimes confuse releasing a natural enemy with genetic modification, which alters an organism's DNA instead.",
        difficulty: "warmup",
        hints: [
          "Notice that a living natural enemy (a parasitic wasp) is being used rather than a synthetic spray.",
          "Recall the Edexcel 5.4 name for introducing a natural predator, parasite, or pathogen.",
        ],
        strategy: "Living natural enemy (predator/parasite/pathogen) = biological control",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-08",
        question:
          "An orchard farmer sprays the same broad-spectrum chemical insecticide repeatedly over several years. Which combination of disadvantages is most likely to result?",
        options: [
          "The spray becomes completely species-specific and reproduces naturally without re-application",
          "Only target pests are killed while bees multiply faster and chemical residues vanish instantly",
          "Pollinators and predators are harmed, pests evolve resistance, and toxins bioaccumulate",
          "Pests disappear permanently worldwide after one spray, eliminating all food chains",
        ],
        answerIndex: 2,
        explanation:
          "Chemical pesticides are often non-specific (harming beneficial pollinators such as bees and natural predators), persistent toxins bioaccumulate/biomagnify up food chains, and repeated spraying selects for resistant pests requiring costly repeat applications. A common trap is confusing pesticide properties with biological control (which is species-specific and self-sustaining).",
        difficulty: "core",
        hints: [
          "Recall the key disadvantages of chemical pesticides under Edexcel 5.4.",
          "Think about non-target species (like bees), food-chain build-up, and evolution in pest populations.",
        ],
        strategy: "Pesticide drawbacks: non-specific + bioaccumulation + resistance + repeat cost",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-09",
        question:
          "When a sudden, severe insect outbreak threatens to ruin a whole lettuce crop within days, why might a farmer choose a chemical pesticide instead of biological control?",
        options: [
          "Chemical pesticides act rapidly and can eradicate an immediate outbreak across the crop",
          "Chemical pesticides reproduce on their own so they never need to be sprayed again",
          "Chemical pesticides never harm pollinating bees or accumulate in food chains",
          "Chemical pesticides are always slower-acting than releasing predatory insects",
        ],
        answerIndex: 0,
        explanation:
          "The main advantages of chemical pesticides are that they act very quickly, are easy to apply, and can eradicate an entire pest outbreak immediately, whereas biological control takes longer to build up and reduces pests rather than eliminating 100%. Students sometimes assume biological control beats pesticides in every single situation, ignoring speed of action.",
        difficulty: "core",
        hints: [
          "Look at the time urgency in the stem: the crop is threatened within days.",
          "Compare how quickly a chemical spray acts versus a newly introduced predator population.",
        ],
        strategy: "Pesticide strength = fast action & complete knockdown",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-10",
        question:
          "When ladybirds are released into a glasshouse to control aphids, why does biological control normally keep aphids at a low level rather than eliminating 100% of them?",
        options: [
          "Ladybirds are completely unable to detect aphids once temperatures exceed 15 °C",
          "Aphids immediately evolve genetic resistance to being eaten by ladybirds within hours",
          "As aphids become scarce, the ladybirds run short of food and their numbers fall, so a few aphids survive",
          "Ladybirds switch to digesting glasshouse glass instead of hunting remaining aphids",
        ],
        answerIndex: 2,
        explanation:
          "The fewer aphids there are, the less food the ladybirds find, so ladybird numbers fall and the last few aphids survive. This is useful: those few aphids keep some ladybirds alive. If every aphid were eaten, the ladybirds would starve and any aphids that arrived later would multiply unchecked. Students often wrongly view the persistence of a few pests as chemical resistance rather than normal predator-prey dynamics.",
        difficulty: "core",
        hints: [
          "Think back to predator-prey relationships: what happens to predators when their prey becomes scarce?",
          "Why does a self-sustaining predator population require a tiny surviving number of pests?",
        ],
        strategy: "Apply predator-prey balance to biological control",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-11",
        question:
          "Before introducing an exotic predatory beetle from another continent to control a crop pest, why must biologists carry out strict host-specificity trials first?",
        options: [
          "To verify that the exotic beetle can photosynthesise if crop pests become scarce",
          "To ensure the beetle will quickly develop resistance to agricultural fertilisers",
          "To confirm that the beetle converts soil nitrates into atmospheric nitrogen gas",
          "To check that the exotic predator will not attack native species and become invasive",
        ],
        answerIndex: 3,
        explanation:
          "A major risk of biological control using an exotic species is that it may feed on non-target native organisms, multiply without natural enemies of its own, and become an invasive pest itself. Students often assume biological control has zero ecological risks, forgetting the danger of untested exotic introductions.",
        difficulty: "challenge",
        hints: [
          "Remember the key disadvantage of introducing a non-native biological control agent.",
          "What could go wrong if an introduced predator eats native wildlife as well as the crop pest?",
        ],
        strategy: "Exotic biological control risk = becoming an invasive species",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-12",
        question:
          "In commercial fish farming (Edexcel 5.9B), why are paddlewheels and air pumps operated continuously in densely stocked fish ponds?",
        options: [
          "To stir solid fertilisers into the pond to trigger a dense surface algal bloom",
          "To aerate the water and maintain high dissolved oxygen for aerobic respiration",
          "To chill the water down to 0 °C so fish metabolism stops completely",
          "To frighten predatory birds away without needing any overhead cage nets",
        ],
        answerIndex: 1,
        explanation:
          "Densely stocked fish consume dissolved oxygen rapidly, so pumps and paddlewheels aerate the water to keep oxygen concentration high for aerobic respiration (the water-quality pillar of 5.9B). A common misconception is thinking paddlewheels are used primarily to feed fish or cool water rather than maintain dissolved O₂.",
        difficulty: "warmup",
        hints: [
          "High numbers of fish packed into a pond quickly deplete one essential dissolved gas.",
          "What does splashing and bubbling air through water increase?",
        ],
        strategy: "Fish farm aeration → high dissolved O₂ → aerobic respiration",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-13",
        question:
          "Why are marine salmon cages positioned in areas with steady tidal currents, and indoor fish tanks fitted with water filtration systems?",
        options: [
          "To keep large and small salmon mixed together inside a single crowded cage",
          "To stop overhead seabirds from landing on the surface of the water",
          "To flush away toxic ammonia, faeces, and uneaten food so bacteria do not deplete oxygen",
          "To add dissolved carbon dioxide that salmon use directly for photosynthesis",
        ],
        answerIndex: 2,
        explanation:
          "Circulating or filtering water flushes out toxic nitrogenous waste (ammonia), faeces, and uneaten pellets; if left to accumulate, decomposers would multiply on the waste and deplete dissolved oxygen (organic pollution), suffocating the fish. Students often mention cleanliness vaguely without linking waste removal to ammonia toxicity and bacterial oxygen depletion.",
        difficulty: "core",
        hints: [
          "Think about the waste products produced by thousands of fed fish in a cage.",
          "What happens to water toxicity and dissolved oxygen if ammonia, faeces, and uneaten pellets pile up?",
        ],
        strategy: "Flush waste (ammonia/faeces/food) → prevent toxicity & bacterial O₂ depletion",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-14",
        question:
          "Some commercial salmon farms place small cleaner fish called wrasse inside their salmon cages. What specific management problem do the wrasse help solve?",
        options: [
          "They act as biological control by eating parasitic sea lice off the salmon",
          "They form an underwater barrier that blocks seals and otters from biting cages",
          "They digest excess ammonia directly into high-protein food pellets for salmon",
          "They sort larger adult salmon away from smaller juveniles to stop cannibalism",
        ],
        answerIndex: 0,
        explanation:
          "Wrasse are cleaner fish used as biological control inside salmon farms to eat parasitic sea lice off the salmon, helping control disease while reducing reliance on chemical treatments. A common trap is confusing wrasse with interspecific predator barriers (nets/enclosures) or intraspecific size-sorting.",
        difficulty: "core",
        hints: [
          "Recall the disease-control pillar of Edexcel 5.9B fish farming.",
          "Which external parasite commonly infects farmed salmon in crowded sea cages?",
        ],
        strategy: "Wrasse cleaner fish = biological control of sea lice on salmon",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-15",
        question:
          "Why do fish farmers give farmed fish small, frequent meals rich in protein and lipid rather than one large daily dump of low-protein pellets?",
        options: [
          "Large single meals cause fish to stop swimming and sink permanently to the bottom",
          "High-protein meals maximise growth while small frequent feeds minimise rotting uneaten waste",
          "Fish cannot absorb dissolved oxygen while digesting any meal larger than one gram",
          "Low-protein pellets float upwards and attract overhead predatory birds onto the nets",
        ],
        answerIndex: 1,
        explanation:
          "High-protein, high-lipid feed supplies the amino acids and energy needed for rapid muscle growth, while delivering small, frequent portions ensures fish eat nearly everything before pellets sink to rot and cause bacterial oxygen depletion. Students often state only half the reason, missing either growth efficiency or waste prevention.",
        difficulty: "core",
        hints: [
          "Address BOTH features in the question: why high protein/lipid, and why small frequent meals?",
          "Think about what happens to uneaten pellets that sink to the cage floor.",
        ],
        strategy: "High protein = fast growth; small frequent meals = less wasted food rotting",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-16",
        question:
          "Over several generations, a fish farm selectively breeds only the fastest-growing, most disease-resistant, and most docile fish. Why is docile behaviour a useful trait to select?",
        options: [
          "Docile fish stop needing dissolved oxygen and survive without aeration pumps",
          "Docile fish photosynthesise in bright cages, removing the need for protein pellets",
          "Docile fish swim out through net holes to hunt wild predators outside the cage",
          "Docile fish fight less in crowded cages, reducing injuries and wasted respiratory energy",
        ],
        answerIndex: 3,
        explanation:
          "Selecting docile (less aggressive) fish reduces intraspecific fighting, stress, and skin injuries (which invite infection), and ensures more food energy goes into new muscle biomass instead of being wasted on aggressive movement. A common misconception is thinking selective breeding changes a fish's basic biological need for oxygen or food.",
        difficulty: "core",
        hints: [
          "What does 'docile' mean in terms of animal behaviour in a crowded enclosure?",
          "Link calmer behaviour to both intraspecific predation/injury and energy efficiency.",
        ],
        strategy: "Selective breeding for docility → less fighting → more energy for growth",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-17",
        question:
          "High stocking density in fish farms encourages infectious disease, leading some farms to add antibiotics to feed. Which pair of practices reduces disease spread while limiting antibiotic use?",
        options: [
          "Avoiding overcrowding in cages and using biological control such as wrasse alongside clean water",
          "Turning off water pumps overnight and feeding one massive meal per week",
          "Mixing fish of all ages together and removing overhead anti-predator nets",
          "Stopping selective breeding and letting uneaten food settle on the tank bottom",
        ],
        answerIndex: 0,
        explanation:
          "Pathogens spread fastest in dense, stressed populations, so avoiding overcrowding, maintaining clean well-filtered water, and using biological controls like wrasse cleaner fish keep disease low while cutting antibiotic reliance. Students sometimes overlook how density-dependent disease transmission connects population ecology directly to fish-farm management.",
        difficulty: "challenge",
        hints: [
          "Remember from population ecology that disease is a density-dependent limiting factor.",
          "Combine lowering stocking density with another non-antibiotic disease measure from 5.9B.",
        ],
        strategy: "Link density-dependent disease control to fish-farm management",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
      },
      {
        id: "bio-ecology-bm6-18",
        question:
          "In a leafy woodland, atmospheric CO₂ concentration just above the trees is consistently lower at 2 pm on a sunny July afternoon than at 2 am on the same night. What best explains this daily pattern?",
        options: [
          "Trees respire only at night and completely stop respiring during daytime hours",
          "Soil decomposers cease breaking down leaf litter whenever sunlight strikes the canopy",
          "By afternoon photosynthesis exceeds respiration removing net CO₂; at night only respiration releases CO₂",
          "Sunlight directly breaks carbon dioxide molecules apart into nitrogen and water vapour",
        ],
        answerIndex: 2,
        explanation:
          "All living woodland organisms (including trees) respire continuously day and night, releasing CO₂. On a sunny afternoon, the rate of photosynthesis exceeds total respiration, so net CO₂ is removed from the air; at night photosynthesis stops while respiration continues, raising CO₂ again. A classic trap is claiming plants only respire at night.",
        difficulty: "challenge",
        hints: [
          "Check which carbon-cycle process occurs ONLY in the light and which occurs 24 hours a day.",
          "Compare the net balance of CO₂ uptake versus CO₂ release at 2 pm versus 2 am.",
        ],
        strategy: "Day: photosynthesis > respiration (net CO₂ drop); night: respiration only (CO₂ rises)",
        guideRef: "The Carbon, Nitrogen & Water Cycles",
      },
      {
        id: "bio-ecology-bm6-19",
        question:
          "Along a belt transect running inland from the high-tide line across coastal sand dunes, the number of plant species increases as soil salinity drops and moisture-holding organic matter rises. What does this demonstrate?",
        options: [
          "Random quadrats should always replace transects whenever abiotic factors vary across space",
          "Marram grass is an animal consumer that migrates inland away from predatory shore crabs",
          "Percentage cover cannot be recorded along a transect when soil salinity is measured",
          "Species distribution shifts along an environmental gradient as abiotic factors change with distance",
        ],
        answerIndex: 3,
        explanation:
          "Belt transects combined with abiotic measurements reveal how species abundance and distribution change systematically across an environmental gradient — here decreasing salt stress and improving moisture inland allow more plant species to grow. Students sometimes confuse transect correlation across a gradient with random total-population estimation.",
        difficulty: "challenge",
        hints: [
          "Identify what is changing steadily with distance inland: salinity and soil moisture.",
          "Recall the exact ecological purpose of a belt transect.",
        ],
        strategy: "Belt transect + abiotic data = distribution across an environmental gradient",
        guideRef: "Sampling: Quadrats & Transects",
      },
      {
        id: "bio-ecology-bm6-20",
        question:
          "A freshwater fish farm discharges unfiltered effluent rich in fish faeces and uneaten high-protein pellets into a slow-moving river. Which downstream sequence of ecological effects is most likely?",
        options: [
          "River oxygen rises sharply as bacteria photosynthesise the faeces into fresh glucose",
          "Decomposers multiply on waste and release mineral ions, driving algal blooms and oxygen depletion that kills wild fish",
          "Wild river fish double in population because toxic ammonia strengthens gill membranes",
          "Submerged river weeds grow thicker under the cloudy waste and remove all bacteria",
        ],
        answerIndex: 1,
        explanation:
          "Unfiltered fish-farm effluent adds organic waste and minerals: aerobic decomposer bacteria rapidly multiply on the waste (consuming dissolved oxygen directly) and release mineral ions (ammonium, which nitrifying bacteria turn into nitrate) that trigger eutrophication (algal bloom → light blocked → submerged plants die → further bacterial O₂ depletion), causing wild river fish to suffocate. A common misconception is assuming extra organic waste simply feeds wild fish harmlessly.",
        difficulty: "challenge",
        hints: [
          "Connect fish-farm waste removal (5.9B) with eutrophication and organic pollution.",
          "Trace what happens to aerobic bacteria, dissolved oxygen, and wild aquatic life downstream.",
        ],
        strategy: "Connect fish-farm effluent to bacterial O₂ depletion and eutrophication",
        guideRef:
          "Crop Yield in Glasshouses, Pest Control & Fish Farming (Edexcel 5.1–5.4 & 5.9B)",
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
