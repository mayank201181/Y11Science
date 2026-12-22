import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "chem-analysis",
  hook:
    "Forensic scientists, food-safety labs, drug-purity checks and customs officers hunting fake gold all rely on the idea behind this topic: working out exactly what a substance is from the signals it gives.",
  didYouKnow: [
    "Flame tests work because electrons in metal ions absorb heat energy and jump to higher energy levels. When they fall back, they release that exact energy as light of a specific wavelength — lithium gives vivid crimson (670 nm), sodium gives intense yellow (589 nm), potassium gives lilac (a mix of deep red light near 767 nm and violet light near 404 nm), and copper gives blue-green (515 nm).",
    "In 1836 the chemist James Marsh published a very sensitive test for arsenic. In 1840 it was used at the famous trial of Marie Lafarge in France, who was convicted of poisoning her husband. Arsenic had been nicknamed 'inheritance powder': it was so hard to detect that people could poison a relative, inherit the money and not be caught.",
    "Chromatography was invented in 1900 by Russian botanist Mikhail Tsvet, who used it to separate plant pigments — the word comes from the Greek for 'colour writing' (chroma + graphe). Modern variants like HPLC and GC-MS can detect substances present at only a few parts per trillion.",
    "The Rf value in thin-layer chromatography (Rf = distance moved by substance / distance moved by solvent) is a fixed constant for a given compound in a given solvent system — it does not change with the amount of substance, making it a reliable identification tool.",
    "Sodium hydroxide solution is used in qualitative analysis to identify metal ions in solution by the colour of the precipitate formed: Cu2+ gives blue, Fe2+ gives green, Fe3+ gives red-brown, and, as extension, Al3+ gives white (which dissolves in excess NaOH, unlike the white precipitate from Ca2+).",
    "Mass spectrometry — used by forensic and anti-doping laboratories to identify drugs — works by ionising molecules and measuring the mass-to-charge ratio of the fragments. It can identify a compound from just a few nanograms of sample and is so sensitive it can detect a single drop of perfume in an Olympic-sized swimming pool.",
  ],
  experiments: [
    {
      title: "Paper Chromatography — Separate the Colours in Ink",
      materials: [
        "Coffee filter paper or blotting paper (cut into strips about 2 cm wide, 15 cm long)",
        "Water-soluble felt-tip pens (black and other colours — must be water-soluble, not permanent)",
        "A pencil",
        "A tall glass or jar",
        "Water",
        "Ruler",
        "Tape",
      ],
      steps: [
        "Draw a pencil line 2 cm from the bottom of each paper strip (pencil does not run in water).",
        "Using a felt-tip pen, make a small dot (about 3 mm across) on the pencil line. Let it dry.",
        "Pour water into the glass to a depth of about 1 cm.",
        "Tape the strip to a pencil laid across the top of the glass so the bottom of the strip just dips into the water, but the ink dot is above the water surface.",
        "Wait 10–15 minutes without disturbing the jar. Watch the water creep up the paper.",
        "Remove the strip when the water front is near the top. Mark the water front with a pencil line straight away, because it disappears as the paper dries, then let the strip dry flat.",
        "Measure both distances from the start line (the first pencil line, where you put the ink dot): how far each colour moved and how far the water front moved. Calculate Rf for each component: Rf = distance moved by spot / distance moved by solvent front.",
      ],
      science:
        "Paper chromatography separates mixtures based on two competing interactions: each component's attraction to the stationary phase (the paper, which is coated with water) and its attraction to the mobile phase (the solvent moving up the paper). Compounds that are more soluble in the solvent (and less strongly attracted to the paper) travel further. A 'black' ink is rarely pure — it is typically a mixture of cyan, magenta, yellow, and sometimes blue dyes, each with a different Rf value. This is how forensic chemists compare inks on questioned documents.",
      safety:
        "Completely safe. Water-soluble ink pens and water only. Avoid getting ink on skin or clothes.",
    },
    {
      title: "Identify Mystery Solutions with Red Cabbage Indicator",
      materials: [
        "Red cabbage indicator (simmer chopped cabbage in water, strain and cool)",
        "5–6 small glasses or egg cups",
        "Household chemicals to test: lemon juice, milk, bicarbonate of soda solution, washing soda solution, cola, plain water",
        "White labels and a pen",
        "Pipette or teaspoon",
      ],
      steps: [
        "Label each glass with a number and keep a secret record of which substance is in each glass.",
        "Pour about 2 tablespoons of each test substance into its numbered glass.",
        "Add 1 tablespoon of red cabbage indicator to each glass and swirl.",
        "Record the colour in each glass: red/pink = strongly acidic, purple = neutral, blue/green = alkaline, yellow/green = strongly alkaline.",
        "Order the samples from most acidic to most alkaline using your colour observations.",
        "Cross-reference with the key — how many did you identify correctly?",
      ],
      science:
        "Red cabbage contains anthocyanins, which are pH-sensitive pigments that act as a natural indicator across the full pH scale. This is a qualitative chemical analysis technique — you are identifying an unknown property (pH/acidity) of unknown substances from observable chemical signals. Real analytical chemistry uses the same principle: specific reagents produce characteristic, observable responses that allow identification. This experiment also demonstrates why chemists always run a known control (the plain water gives the neutral purple reference colour).",
      safety:
        "Do not taste anything. Washing soda (sodium carbonate) is not a food: its solution irritates skin and can seriously irritate eyes, so ask an adult to help, wear gloves and eye protection, and wash the glasses and your hands well afterwards. Do not mix any of the test substances together outside the experiment.",
    },
  ],
};
