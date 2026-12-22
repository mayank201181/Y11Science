import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "bio-gas-respiration",

  hook:
    "Every breath you draw feeds an ancient chemical engine running inside trillions of your cells. In the time it takes you to read this sentence, your cells will have split countless billions of ATP molecules to power your heartbeat, thoughts, and the tiny movements of your eyes — and your mitochondria must rebuild them almost at once, or you would be dead within minutes.",

  didYouKnow: [
    "At rest, a human body produces roughly its own body weight in ATP every single day — the same ATP molecules are recycled hundreds of times, constantly being broken down and rebuilt.",
    "The oxygen debt (now more accurately called excess post-exercise oxygen consumption, EPOC) after intense exercise can persist for up to 24 hours, meaning you continue burning extra calories long after you stop working out.",
    "People have used anaerobic respiration in yeast for thousands of years: traces in old pots show that a fermented drink was being made in China about 9,000 years ago. The ancient Egyptians later used yeast to make both bread and beer, though they had no idea microorganisms were responsible.",
    "In a flat-out sprint, stored ATP and phosphocreatine supply much of the energy for the first few seconds, and anaerobic respiration (which makes lactic acid) supplies most of the rest. This is why 100 m sprinters can breathe very little during the race itself.",
    "Mitochondria have their own DNA and reproduce by splitting in two — evidence that they were once free-living bacteria engulfed by a larger cell around 1.5 billion years ago (the endosymbiotic theory).",
    "At the top of Mount Everest, atmospheric oxygen concentration is still about 21%, but the air pressure is so low that each breath delivers only about a third as much oxygen as at sea level — so climbers breathe very fast even at rest, and most of them carry bottled oxygen."
  ],

  experiments: [
    {
      title: "Limewater Breath Test: Comparing Inspired and Expired Air",
      materials: [
        "2 boiling tubes or small glass jars",
        "Limewater (ready-made dilute calcium hydroxide solution from your school science department — never make it from builder's lime or whitewash, which can burn skin and eyes)",
        "1 drinking straw",
        "A clean syringe, pipette bulb or bicycle pump (to bubble room air through the first tube)",
        "Stopwatch",
        "Marker pen for labelling"
      ],
      steps: [
        "Pour equal volumes (about 20 cm³) of limewater into both boiling tubes. Label one 'inspired air' and one 'expired air'.",
        "For the 'inspired air' tube: use a clean syringe, pipette bulb or bicycle pump to bubble room air through the limewater (do not blow — anything from your mouth is expired air). Give 30 pumps.",
        "For the 'expired air' tube: breathe in through your nose, then blow out gently through the straw into the limewater (only blow, never suck). Count your breaths and stop as soon as the limewater turns milky: if you carry on, the extra CO2 makes it go clear again. Rest if you feel dizzy.",
        "Observe and compare the cloudiness (turbidity) of both tubes. Record how many breaths it took for the expired-air tube to turn noticeably milky.",
        "If available, hold both tubes up to a light source and judge which is more opaque."
      ],
      science:
        "Limewater (Ca(OH)2 solution) reacts with carbon dioxide to form insoluble calcium carbonate (CaCO3), turning the solution milky white: Ca(OH)2 + CO2 → CaCO3 + H2O. Expired air contains approximately 4% CO2 compared to 0.04% in inspired air — 100 times more — so the expired-air tube turns milky far faster. This directly demonstrates that aerobic respiration in body cells produces carbon dioxide, which diffuses into the blood and is exhaled from the lungs.",
      safety:
        "Limewater is a strongly alkaline solution (about pH 12) and an irritant, so wear eye protection and have an adult with you. Only blow out through the straw; never suck limewater up. Do not share straws. Wash your hands afterwards."
    },
    {
      title: "Yeast and Sugar Fermentation — Measuring CO2 Production",
      materials: [
        "Dried active yeast (from a supermarket baking aisle)",
        "White granulated sugar",
        "Warm water (about 35–40 °C — use a thermometer if possible)",
        "3 small plastic bottles (500 mL)",
        "3 balloons",
        "Measuring spoons",
        "Ruler",
        "Stopwatch or phone timer"
      ],
      steps: [
        "Prepare three bottles with 200 mL of warm water each.",
        "Add 1 teaspoon of yeast to each bottle. To bottle 1 add NO sugar, to bottle 2 add 1 teaspoon of sugar, and to bottle 3 add 3 teaspoons of sugar.",
        "Quickly stretch a balloon over the neck of each bottle and stand them in a warm location (near (but not on) a radiator, or in a bowl of warm water).",
        "After 15 minutes, 30 minutes, and 60 minutes, measure the circumference or diameter of each balloon at its widest point using a ruler.",
        "Record results in a table and plot a bar chart comparing balloon sizes across the three conditions at each time point.",
        "Optional: to test temperature, set up identical bottles (same yeast, same sugar) and stand one in the fridge, one at room temperature and one in a bowl of water at 40 °C."
      ],
      science:
        "Yeast cells carry out anaerobic respiration (fermentation) in the absence of oxygen, converting glucose into ethanol and carbon dioxide: C6H12O6 → 2C2H5OH + 2CO2. The CO2 gas produced inflates the balloon. The bottle with no sugar produces little or no gas because yeast cannot respire without a substrate. The bottle with more sugar produces more CO2 (up to a point), showing that the rate of fermentation depends on substrate concentration. This is the same process used in bread-making (CO2 makes dough rise) and brewing.",
      safety:
        "Use water no hotter than 40 °C to avoid scalding. Do not screw lids on the bottles: the trapped gas could burst them. The balloon stretches to hold the gas. Dispose of yeast mixture by rinsing down the sink with plenty of water."
    }
  ]
};
