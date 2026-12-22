import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "chem-environment",
  hook:
    "The atmosphere you breathe today is a fragile chemical system that took 2.5 billion years of photosynthesis to build — and human industry has measurably altered it in just 200 years. Chemistry is not just in the lab; it is literally the air around you.",
  didYouKnow: [
    "Carbon dioxide makes up only about 0.043% of the atmosphere by volume (in 2026), yet it is one of the main gases responsible for the greenhouse effect that keeps Earth around 33°C warmer than it would otherwise be — without that effect, the oceans would be permanently frozen.",
    "Acid rain usually has a pH of about 4.2 to 4.4 — roughly as acidic as tomato juice — and values below 3 have been recorded. It is caused mainly by sulfur dioxide (from burning coal) and nitrogen oxides (from vehicle engines) dissolving in rainwater to form sulfuric and nitric acids.",
    "The hole in the ozone layer was first detected in 1985 over Antarctica. By the mid-1990s it was larger than the continental United States. The Montreal Protocol (agreed in 1987) led to a worldwide phase-out of CFCs, and the ozone layer is now slowly recovering — one of the few success stories of international environmental chemistry action.",
    "Oceans absorb roughly 25–30% of the CO2 humans emit each year. This forms carbonic acid in seawater, lowering ocean pH — a process called ocean acidification — which makes it harder for corals and shellfish to build their calcium carbonate skeletons and shells. If the pH falls low enough, these can even start to dissolve.",
    "Kilogram for kilogram, sulfur hexafluoride (SF6), used in electrical insulation, causes about 24,300 times as much warming as CO2 over 100 years, making it the most potent greenhouse gas the IPCC has assessed.",
    "Catalytic converters in car exhausts contain platinum, palladium, and rhodium as catalysts. They convert toxic carbon monoxide and nitrogen oxides into less harmful carbon dioxide and nitrogen gas — turning a chemistry problem into a chemistry solution.",
  ],
  experiments: [
    {
      title: "Make Acid Rain and Test Its Effect",
      materials: [
        "Red cabbage (quarter of a head)",
        "Water",
        "Saucepan or microwave-safe bowl",
        "Strainer",
        "3–4 clear glasses or jars",
        "Bicarbonate of soda (sodium bicarbonate)",
        "White vinegar",
        "Straw",
        "A small seashell or a piece of eggshell (many blackboard chalks are calcium sulfate, not calcium carbonate, so they will not fizz)",
      ],
      steps: [
        "Chop the red cabbage and simmer in water for 10 minutes (or microwave for 5 minutes). Let cool, then strain to collect the purple indicator liquid.",
        "Pour equal amounts of indicator liquid into 3 glasses.",
        "To glass 1: add a pinch of bicarbonate of soda (alkaline) — note the colour change.",
        "To glass 2: add a splash of vinegar (acidic) — note the colour change.",
        "To glass 3: blow through a straw into the liquid for 30 seconds — your breath contains CO2 which dissolves to form carbonic acid. Observe the colour shift.",
        "Drop the shell into the acidified glass 2 and observe what happens over 10 minutes.",
      ],
      science:
        "Red cabbage contains anthocyanin pigments that change colour across the pH scale (red in acid, purple in neutral, blue in weak alkali such as bicarbonate of soda, green/yellow in strong alkali). Blowing CO2 into the indicator mimics how CO2 dissolves in rainwater and ocean water to form carbonic acid (H2O + CO2 → H2CO3), lowering the pH — this is how ocean acidification works, and why even unpolluted rain is slightly acidic. (Acid rain itself is caused mainly by sulfur dioxide and nitrogen oxides, which form much stronger acids.) The shell (calcium carbonate) fizzes and slowly dissolves in the acid. This is how acid rain damages limestone buildings, and it shows why corals and shellfish struggle in more acidic sea water.",
      safety:
        "Adult supervision required when heating water. Vinegar and bicarbonate of soda are household safe. Avoid getting indicator liquid on clothes — it stains.",
    },
    {
      title: "Model the Greenhouse Effect with a Bottle and a Thermometer",
      materials: [
        "Two identical clear plastic bottles (2-litre)",
        "Two digital or liquid thermometers",
        "Bicarbonate of soda (3 tablespoons)",
        "White vinegar (100 mL)",
        "Funnel",
        "Bright desk lamp or sunny windowsill",
        "Cling film and rubber band",
        "Stopwatch",
      ],
      steps: [
        "Bottle A (control): pour in 100 mL of water so that both bottles hold the same amount of liquid, then seal with cling film and a rubber band. The gas inside is ordinary air.",
        "Bottle B (CO2): use the funnel to add 3 tablespoons of bicarbonate of soda. Then carefully pour in 100 mL of vinegar — this generates CO2. Quickly seal with cling film.",
        "Insert a thermometer into each bottle through a small hole in the cling film, sealing loosely around it.",
        "Wait until both bottles are at the same temperature (the fizzing reaction cools bottle B). Then place them equidistant from the lamp (or in sunlight) and record the starting temperatures.",
        "Record temperature every 2 minutes for 20 minutes.",
        "Compare the temperature rise in Bottle B (CO2-enriched) versus Bottle A (air).",
      ],
      science:
        "Carbon dioxide and water vapour are greenhouse gases — they absorb infrared radiation (heat) rather than letting it pass straight through. In the atmosphere, more CO2 absorbs more of the infrared given out by Earth's surface, which raises global temperatures. Be careful how you explain your result, though. The infrared effect is far too small to show up in one bottle. If bottle B does get slightly warmer, it is mostly because CO2 is denser than air and loses heat more slowly: argon, which does not absorb infrared at all, gives the same result. So this is a model to criticise, not proof. The effect is real in the atmosphere, where the air is many kilometres deep: a rise in CO2 from about 0.03% to 0.04% of the air has had measurable climate consequences.",
      safety:
        "Vinegar and bicarbonate of soda reaction is safe but can fizz vigorously — add vinegar slowly. Do not use a sealed, rigid container as CO2 pressure could build. Cling film allows slight pressure release. Keep a hot lamp at least 30 cm from the plastic and do not leave it unattended.",
    },
  ],
};
