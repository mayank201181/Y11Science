import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "bio-ecology",

  hook:
    "Take away every insect on Earth and most land ecosystems would be in deep trouble: crops that need insect pollinators would fail, dead matter would break down more slowly, and many birds would starve. Ecology reveals that the most inconspicuous organisms are often holding everything else together.",

  didYouKnow: [
    "A single teaspoon of healthy garden soil can contain up to a billion individual bacteria, spanning thousands of species forming complex decomposer food webs.",
    "The world's largest known fungus is a honey fungus in the Malheur National Forest, Oregon. It feeds on tree roots as a parasite and decomposer, and its underground network spans about 9.6 km² and is between 2,400 and 8,650 years old. It was also the largest known organism by area until 2022, when a seagrass meadow of about 200 km² off Western Australia turned out to be one single plant.",
    "Wolves were brought back to Yellowstone National Park in 1995. Elk numbers later fell, and in some places willows and aspens grew taller: a possible trophic cascade. You may see videos saying the wolves even changed the rivers, but scientists still argue about this. A 20-year study published in 2024 found only a weak effect.",
    "Only about 10% of energy transfers between trophic levels (the 10% rule). This is why food chains rarely exceed five links — so much energy is lost as heat through cellular respiration at each level that there is not enough left to support a sixth trophic level.",
    "The carbon atoms in your body have cycled through thousands of other organisms. A carbon atom you exhale today may have been in a Cretaceous fern 100 million years ago, locked in coal, burned in a power station, absorbed by an oak tree, and eaten by a caterpillar — all before reaching you.",
    "Lichens, which appear to be single organisms, are actually a mutualistic partnership between a fungus and a photosynthetic partner (an alga or cyanobacterium). They are pioneer species that can colonise bare rock, secreting acids that begin soil formation — making later plant succession possible.",
  ],

  experiments: [
    {
      title: "Quadrat sampling — estimating population size in a garden or park",
      materials: [
        "4 tent pegs or sticks",
        "About 4 metres of string",
        "A ruler or tape measure",
        "Paper and pencil, and a phone or calculator that gives random numbers",
        "Optional: a key for identifying common plants (a free app such as PlantNet works well)",
      ],
      steps: [
        "Choose a grassy or weedy area (garden lawn, verge, or park). Pick the first position with random numbers: start at one corner of the area, and let the numbers tell you how many steps to go along and how many to go across. Mark out a 1 m × 1 m square there using your sticks and string — this is one quadrat.",
        "Count and record every individual of each plant species you can see within the quadrat (dandelion, clover and so on). Record grass as percentage cover instead: single grass plants cannot be told apart, and a lawn is usually a mix of grass species.",
        "Choose the next position with random numbers in the same way. Do not throw a stick or the quadrat, because where it lands is not truly random. Repeat the count there.",
        "Repeat at 5–10 random locations in total.",
        "Calculate mean number of individuals per species per quadrat. Multiply by the total area of the habitat (in m²) to estimate population size.",
        "Record species richness (total number of species found) and compare quadrats. Is the community uniform or patchy?",
        "Write up: what abiotic factors (light, soil moisture, compaction) might explain where each species was most common?",
      ],
      science:
        "Quadrat sampling is a standard ecological field method for estimating the distribution and abundance of non-motile or slow-moving organisms. Random placement avoids sampling bias — ecologists use random number tables or GPS coordinates in real surveys. Because only about 10% of the energy passes on at each step, the plants in a habitat usually have far more biomass than the herbivores that eat them, which in turn have more than the carnivores. This is about mass, not numbers: one tree can feed thousands of insects. Biodiversity is the variety of organisms in an ecosystem: the number of different species (species richness) and their relative abundance (evenness). It is a key measure of ecosystem health.",
      safety:
        "Work in a familiar outdoor area with another person if possible. Wash hands after handling soil. Avoid areas with dog fouling. No chemical hazards.",
    },
    {
      title: "Yeast as a model decomposer — CO₂ production and temperature",
      materials: [
        "2 small plastic bottles or glass jars (250–500 ml)",
        "1 sachet (7 g) of dried baker's yeast",
        "Sugar (glucose or plain white sugar)",
        "Warm water (approx. 35–40 °C — comfortably warm, not boiling)",
        "Cold water (from the fridge, approx. 5–10 °C)",
        "2 balloons",
        "Ruler",
        "Clock or timer",
      ],
      steps: [
        "Label the bottles 'Warm' and 'Cold'. Add 1 teaspoon of sugar and half a teaspoon of yeast to each.",
        "Fill the 'Warm' bottle with 200 ml of warm water (35–40 °C) and the 'Cold' bottle with 200 ml of cold water. Swirl gently to dissolve.",
        "Quickly stretch a balloon over the mouth of each bottle, sealing them.",
        "Set both bottles in the same location and record the diameter of each balloon every 5 minutes for 30 minutes.",
        "Sketch a results table and plot a graph: time (x-axis) vs balloon diameter (y-axis) for both conditions.",
        "Conclusion: which temperature produced more CO₂? Why? Link your answer to enzyme activity and rate of respiration.",
      ],
      science:
        "Yeast are decomposers (fungi) that break down organic molecules through anaerobic respiration (fermentation): glucose → ethanol + carbon dioxide. The CO₂ inflates the balloon. Higher temperatures increase the kinetic energy of molecules, causing more frequent and successful enzyme–substrate collisions, so the rate of respiration increases. This mirrors what happens in compost heaps — warm, moist conditions accelerate decomposer activity, cycling carbon and nutrients back into the ecosystem faster. Below about 10 °C, enzyme activity slows markedly; above 45 °C, yeast enzymes denature and respiration stops — other decomposers follow the same pattern, but each has its own best temperature: some compost-heap bacteria thrive at 50–55 °C.",
      safety:
        "Use warm (not boiling) water — test on your wrist before adding yeast. The yeast–sugar mixture is non-toxic and the gases produced (CO₂ and trace ethanol vapour) are safe in a well-ventilated room. Do not seal bottles without the balloon pressure-relief — balloons will simply inflate rather than allow pressure to build. No adult supervision required.",
    },
  ],
};
