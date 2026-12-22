import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "bio-plant-nutrition",

  hook:
    "Almost every mouthful of food you eat traces back to a leaf, or an alga in the sea, catching sunlight — plants are the solar panels that power almost every food chain on Earth. Without photosynthesis, the oxygen in your next breath simply would not exist.",

  didYouKnow: [
    "A large tree that takes in about 100 kg of carbon dioxide in a year gives out only about 73 kg of oxygen, so it would take several trees like it to supply the oxygen that one adult uses.",
    "Plants do not 'eat' soil — the dry mass of a tree comes almost entirely from carbon dioxide in the air (plus water). Jan Baptist van Helmont's willow experiment, published in 1648, first showed that the mass does not come from the soil, although he wrongly concluded that it all came from water.",
    "Chlorophyll looks green because it absorbs red and blue light for photosynthesis but reflects green wavelengths back to your eyes — the colour is essentially the plant's waste light.",
    "The overall rate of photosynthesis on Earth is so vast that land plants alone take in well over 100 billion tonnes of carbon per year as carbon dioxide, and algae in the oceans take in tens of billions more.",
    "Some deep-sea bacteria perform chemosynthesis — producing organic molecules using chemical energy rather than light — proving that photosynthesis is not the only route into a food chain.",
    "Aquatic plants such as pondweed produce measurable streams of oxygen bubbles in bright light, making photosynthesis one of the few biological processes you can watch in real time."
  ],

  experiments: [
    {
      title: "Counting Oxygen Bubbles from Pondweed",
      materials: [
        "A sprig of aquatic pondweed (Elodea or Cabomba, from a pet shop)",
        "A clear glass or beaker of water",
        "A desk lamp with an adjustable distance",
        "A ruler",
        "A timer or stopwatch",
        "Optional: a small pinch of baking soda to add CO2 to the water"
      ],
      steps: [
        "Half-fill the beaker with tap water. If using baking soda, dissolve a small pinch to boost dissolved CO2.",
        "Place the pondweed upside down in the beaker, with the freshly cut end of the stem pointing up, so bubbles can rise freely from the cut end.",
        "Position the lamp 10 cm from the beaker and wait 2 minutes for the plant to acclimatise.",
        "Count the number of bubbles produced in 1 minute and record it as your result for 10 cm.",
        "Move the lamp to 20 cm, wait 1 minute, then count bubbles for 1 minute again.",
        "Repeat at 30 cm and 40 cm.",
        "Plot distance (x-axis) against bubbles per minute (y-axis) — you should see bubble rate fall as distance increases, because light intensity follows an inverse-square relationship."
      ],
      science:
        "The bubbles are rich in oxygen, a product of the light-dependent reactions where water molecules are split (photolysis). They are not pure oxygen: other gases that were dissolved in the water, such as nitrogen, get into them too. Light intensity decreases with the square of distance, so the rate of the light-dependent stage — and therefore oxygen output — drops as you move the lamp away. This is a classic demonstration of light intensity as a limiting factor for photosynthesis.",
      safety:
        "The lamp may become warm; do not leave it unattended and keep it away from water. Use a low-wattage LED lamp if possible."
    },
    {
      title: "Starch Test on a Variegated Leaf",
      materials: [
        "One variegated (green and white) leaf from a plant such as a pot geranium (Pelargonium), picked after the plant has had several hours of bright light",
        "Boiling water in a kettle (adult supervision required)",
        "A heatproof bowl",
        "A small heatproof glass, and a little ethanol or methylated spirits (for decolourising — adult only)",
        "Iodine solution (from a pharmacy or school kit)",
        "Tweezers"
      ],
      steps: [
        "Draw an outline of the leaf, shading in the green and white areas for comparison later.",
        "With adult help, dip the leaf in boiling water for 30 seconds to kill cells and stop enzyme reactions.",
        "With every hob, candle and other flame in the room turned off and a window open, an adult puts the softened leaf in the small glass, just covers it with ethanol, and stands the glass in the heatproof bowl of hot water from the kettle (never on a hob). Leave it until the leaf is pale yellow and the ethanol is green.",
        "Rinse the decolourised leaf gently in warm water to soften it.",
        "Spread the leaf flat and add drops of iodine solution across its surface.",
        "Observe: green areas should turn blue-black (starch present); white areas should remain orange-brown (no starch)."
      ],
      science:
        "Chloroplasts are only present in the green parts of a variegated leaf. Because photosynthesis requires chlorophyll, only the green regions can fix carbon dioxide into glucose and then convert it to stored starch. The white regions have no chlorophyll, so no starch is made there — exactly matching the pattern you coloured at the start. Iodine turns blue-black in the presence of starch (amylose), acting as a colour indicator.",
      safety:
        "Do not do this one alone: an adult must handle the boiling water and the ethanol. Ethanol gives off a vapour that catches fire easily, so turn off every flame and hob in the room first, and never heat ethanol on a hob or over a flame, even in a pan of water. Wear eye protection. Iodine can stain skin and fabrics."
    }
  ],

  interactive: "photosynthesis-rate"
};
