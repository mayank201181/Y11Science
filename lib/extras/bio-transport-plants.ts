import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "bio-transport-plants",

  hook:
    "A coast redwood, the tallest kind of tree on Earth, pulls water more than 100 metres straight up against gravity — with no pump, no heart, and no muscles. It does this using nothing but the physics of water molecules clinging to each other and evaporating from its leaves.",

  didYouKnow: [
    "Xylem vessels are dead at maturity — the living cell contents are broken down, leaving hollow tubes reinforced with lignin. Paradoxically, death is what makes them functional: living contents would obstruct water flow.",
    "The transpiration stream moves water upwards through a combination of three forces: cohesion (water molecules sticking to each other via hydrogen bonds), adhesion (water clinging to xylem walls), and tension created by evaporation at the leaf surface — collectively called the cohesion-tension theory.",
    "Phloem transport (translocation) is bidirectional — sugars produced in leaves travel both up to growing shoot tips and down to roots and storage organs, unlike xylem which is strictly one-way upward.",
    "A large tree can transpire more than 400 litres of water on a hot, sunny day — roughly five full baths — which is why forests significantly influence local rainfall patterns.",
    "Guard cells control stomatal opening using turgor pressure: when they absorb water by osmosis and become turgid, they bow outward and open the stoma; when they lose water they go flaccid and the stoma closes.",
    "Translocation in phloem is driven by a pressure difference: high sugar concentration at sources (leaves) draws in water by osmosis, raising pressure; low concentration at sinks (roots, fruit) loses water, lowering pressure — the resulting pressure gradient drives mass flow."
  ],

  experiments: [
    {
      title: "Coloured Water Uptake in Celery",
      materials: [
        "Two stalks of fresh celery with leaves still attached",
        "Two glasses or jars",
        "Red or blue food colouring",
        "Water",
        "A sharp knife (adult supervision for cutting)",
        "Optional: a magnifying glass or hand lens"
      ],
      steps: [
        "Fill one glass with plain water and one glass with water containing several drops of food colouring — enough to make a strong colour.",
        "With adult help, make a fresh diagonal cut across the base of each celery stalk to open the xylem vessels.",
        "Place one stalk in plain water (control) and one stalk in coloured water.",
        "Leave both in a bright location for 2–4 hours, or overnight for a stronger result.",
        "After waiting, remove the coloured-water stalk and make a cross-section cut through the stalk at several heights.",
        "Observe the cross-section — you should see small coloured dots in a curved row near the ridged outer edge: these are the xylem vessels that transported the dye upward. (A celery stick is a leaf stalk, not a stem, so its bundles do not make a complete ring.)",
        "Use a magnifying glass to see the individual vessels more clearly."
      ],
      science:
        "Food colouring dissolved in water is carried upward through the xylem by the transpiration stream. Evaporation of water from the leaves creates a lower water potential at the top of the plant, drawing water upward by cohesion-tension. Because xylem is restricted to specific vessels, the colour appears only in those structures in cross-section — a visual map of the vascular tissue. The control stalk in plain water should show no colouration.",
      safety:
        "Adult supervision required when cutting celery stalks. Food colouring may stain surfaces and clothing."
    },
    {
      title: "Measuring Transpiration Rate with a Plastic Bag",
      materials: [
        "A healthy potted houseplant with broad leaves",
        "A clear plastic bag large enough to hold the pot",
        "A rubber band or twist tie",
        "Kitchen scales",
        "A marker pen",
        "A timer"
      ],
      steps: [
        "Water the plant normally and allow it to drain, then pat the pot dry.",
        "Stand the pot inside the plastic bag and tie the bag closed around the base of the main stem with a rubber band or twist tie, so that the pot and soil are sealed in and all the leaves are left uncovered — firm enough to seal, loose enough not to damage the stem.",
        "Weigh the entire plant (pot and bag included) and record the mass. This is your starting mass.",
        "Place the plant in a well-lit spot for 30–60 minutes.",
        "Re-weigh the plant with the bag still in place.",
        "The difference in mass represents water lost through transpiration. Calculate the rate: grams lost per minute."
      ],
      science:
        "Plants lose water vapour through stomata on their leaf surfaces during transpiration. The plastic bag seals in the pot and soil, so water cannot evaporate from the soil; any loss in mass is therefore water vapour lost from the leaves and stem. The mass decrease of the plant corresponds directly to the water lost — a simple application of conservation of mass. You could repeat the experiment in a darker spot or on a cooler day to investigate how light and temperature affect transpiration rate.",
      safety:
        "Keep the plastic bag away from younger children. Take the bag off the pot when you have finished so that the soil can drain and air can reach the roots."
    }
  ]
};
