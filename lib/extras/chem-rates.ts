import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "chem-rates",

  hook:
    "Iron rusts over years, but TNT explodes in microseconds — both are chemical reactions, yet their rates differ by a factor of trillions. Understanding what controls reaction rate is what lets chemists brew medicines in hours, keep food fresh for months, and engineer catalytic converters that clean car exhaust in milliseconds.",

  didYouKnow: [
    "Collision theory requires not just any collision but one with sufficient energy (the activation energy) and the correct orientation of molecules — most collisions in a gas at room temperature are simply not energetic enough to react.",
    "Increasing temperature by just 10 °C typically doubles the rate of many reactions, because the Maxwell–Boltzmann distribution shifts so that a much larger fraction of molecules exceed the activation energy.",
    "Catalysts work by providing an alternative reaction pathway with a lower activation energy — they are chemically unchanged at the end of the reaction, which is why a tiny amount can process enormous quantities of reactant.",
    "The enzyme catalase, found in almost every living cell, can decompose up to about 40 million hydrogen peroxide molecules per second per enzyme molecule — one of the fastest known biological catalysts.",
    "Powdered sugar can explode in the right conditions: when dispersed as fine dust in air, the hugely increased surface area allows combustion to propagate almost instantaneously — a real hazard in food factories.",
    "A glow stick shows temperature controlling rate: in a freezer its chemiluminescent reaction slows so much that it glows dimly for days, while in hot water it glows brightly but is used up within minutes.",
  ],

  experiments: [
    {
      title: "Alka-Seltzer race: surface area and temperature",
      materials: [
        "4 effervescent vitamin C tablets, or 4 Alka-Seltzer tablets (these contain aspirin: use them for the experiment only, never drink them)",
        "4 clear glasses or beakers",
        "Cold water, room-temperature water, and hot water from the tap (about 45–50 °C, not from a kettle)",
        "Stopwatch or phone timer",
        "Pestle and mortar, or a spoon and hard surface to crush one tablet",
      ],
      steps: [
        "Label your glasses: 'cold whole', 'room whole', 'hot whole', 'room crushed'.",
        "Pour 200 ml of the appropriate water into each glass.",
        "Drop a whole tablet into the cold water glass and start the timer. Stop when fizzing completely stops. Record the time.",
        "Repeat with room-temperature water and a whole tablet.",
        "Repeat with hot water and a whole tablet.",
        "Crush one tablet into a fine powder, then add to room-temperature water and time it.",
        "Record all four times in a table and write a conclusion about the effect of temperature and surface area on rate.",
      ],
      science:
        "The tablet contains citric acid and sodium hydrogencarbonate. They can only react once they dissolve in the water, and the reaction makes CO₂ gas (the fizzing). At a higher temperature the particles have more kinetic energy, so they collide more often and a greater proportion of collisions have enough energy to react, and the reaction is faster. Crushing the tablet greatly increases the surface area touching the water, so the tablet dissolves and reacts sooner. Both observations are explained by collision theory.",
      safety:
        "Use hot tap water only, never water from a kettle: water at 60 °C can scald badly in a few seconds. Do not drink any of the mixtures. Alka-Seltzer contains aspirin, which under-16s must not take unless a doctor tells them to. Keep your face away from the fizz and rinse splashes out of your eyes with plenty of water.",
    },
    {
      title: "Disappearing cross: concentration and rate (school lab with a teacher only, NOT at home)",
      materials: [
        "Sodium thiosulfate solution (about 50 g/dm³, made up in the school lab)",
        "Dilute hydrochloric acid (1 mol/dm³)",
        "3–4 small beakers or conical flasks (never drinking glasses)",
        "Black marker pen, white paper and safety goggles",
        "Measuring cylinders",
        "Stopwatch",
      ],
      steps: [
        "Draw a bold X on a piece of white paper and place it on a flat surface.",
        "Mix 50 ml of sodium thiosulfate solution with 10 ml of dilute acid in a beaker placed over the X. Start the timer.",
        "Look down through the liquid at the X. Stop the timer when the X is no longer visible.",
        "Repeat with a more dilute sodium thiosulfate solution (add water to halve the concentration) and the same amount of acid.",
        "Compare the two times and discuss which was faster and why.",
        "Optional: your teacher can warm the thiosulfate solution first, to no more than about 50 °C. Repeat and note the difference.",
      ],
      science:
        "When sodium thiosulfate reacts with acid, sulfur precipitates as a cloudy yellow-white solid, obscuring the X. The more concentrated the thiosulfate, the more particles are present per unit volume, so collisions with acid particles happen more frequently. This increases the reaction rate, so the X disappears sooner. The experiment provides a measurable proxy (time for the X to vanish) for comparing rates at different concentrations — a classic demonstration of how concentration affects rate via collision frequency.",
      safety:
        "Do this only in a school lab with your teacher, not at home. The reaction gives off sulfur dioxide, a toxic gas that can trigger asthma, so tell your teacher first if you have asthma. Always wear eye protection, work in a well-ventilated room or fume cupboard, do not breathe in the gas, and wash the mixture away with plenty of water as soon as you have your time.",
    },
  ],

  interactive: "reaction-rate",
};
