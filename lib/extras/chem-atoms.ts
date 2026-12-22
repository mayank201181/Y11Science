import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "chem-atoms",
  hook:
    "The carbon in your DNA, the iron in your blood and the calcium in your bones were all made by stars that died before the Earth formed. Only your hydrogen is older: it was made in the Big Bang. You are, quite literally, made of stardust.",
  didYouKnow: [
    "Atoms are almost entirely empty space. If a hydrogen atom's nucleus were the size of a marble (about 1 cm), the electron would orbit roughly 500 metres away — the atom itself would be about 1 km across.",
    "In 1909 Hans Geiger and Ernest Marsden, working in Ernest Rutherford's laboratory, fired alpha particles at thin gold foil. They expected them all to pass almost straight through — instead a tiny fraction bounced back. In 1911 Rutherford explained why: an atom has a tiny, dense, positively charged nucleus.",
    "The number of protons in an atom (its atomic number) defines which element it is — change even one proton and you have a completely different element with different chemical properties.",
    "Electrons occupy energy levels (shells) rather than random positions. The first shell holds up to 2 electrons and, for the first 20 elements, the second and third up to 8 each — this arrangement directly explains why elements in the same group of the periodic table behave similarly.",
    "Isotopes are atoms of the same element with different numbers of neutrons. Carbon-14 has 2 extra neutrons compared to the common Carbon-12, making it slightly unstable and radioactive — this is the basis of carbon-14 dating used to date ancient organic material.",
    "Atoms are unimaginably small: a single human hair is roughly half a million carbon atoms wide, and yet almost every one of those carbon atoms contains 6 protons, 6 neutrons, and 6 electrons interacting through fundamental forces."
  ],
  experiments: [
    {
      title: "Model an atom with household materials",
      materials: [
        "A large sheet of paper or cardboard",
        "Coins, marbles, or beads (two different types/colours)",
        "String or drawn circles for electron shells",
        "Marker pen",
        "A printed or hand-drawn periodic table"
      ],
      steps: [
        "Choose an element from the first three periods of the periodic table (e.g. sodium, Na, atomic number 11).",
        "Look up its atomic number (the number of protons) on the periodic table. The table gives the relative atomic mass, not a mass number, so round that to the nearest whole number to get the mass number of the commonest isotope (for chlorine, use 35). Then neutrons = mass number − atomic number.",
        "Use one type of bead/coin for protons and another for neutrons. Arrange them in a tight cluster in the centre of the paper to form the nucleus.",
        "Draw concentric circles around the nucleus for electron shells: shell 1, shell 2, shell 3.",
        "Place beads or draw dots for electrons: fill shell 1 with 2, shell 2 with up to 8, then the rest in shell 3.",
        "Label each part. Repeat for two or three other elements and compare the electron arrangements of elements in the same group."
      ],
      science:
        "This model makes the abstract structure of an atom concrete. Comparing different elements shows why atoms in the same group have the same number of outer (valence) electrons — and therefore similar chemical properties. It also reinforces the relationship between proton count, electron count, and the position of an element in the periodic table.",
      safety: "No hazards. This is a purely physical modelling activity."
    },
    {
      title: "Flame test for sodium at home (with an adult)",
      materials: [
        "Table salt (sodium chloride, NaCl)",
        "Safety glasses and an oven glove",
        "A gas hob (a lighter or a burning splint is no use: its own flame is yellow)",
        "Metal skewer or long-handled metal spoon",
        "A small dish and a little water"
      ],
      steps: [
        "Dissolve a small pinch of table salt in a few drops of water in a dish.",
        "Darken the room slightly if possible.",
        "With an adult present, put on the safety glasses. Hold the far end of the skewer with the oven glove, keeping the glove well away from the flame, and heat the tip in the hob flame until it adds no colour of its own (it is 'clean'). Then let it cool: a red-hot skewer makes the salt water spit.",
        "Dip the skewer into the salt solution and hold it at the edge of the blue flame. Observe the colour produced.",
        "Let the skewer cool, then repeat to check that you see the same colour each time. To see other metals, such as copper (blue-green), watch your teacher's demonstration or a video.",
        "Record the colour produced by each substance and look up which metal ion is responsible."
      ],
      science:
        "Heat gives electrons in metal ions energy, exciting them to higher energy levels. When they fall back to lower levels they release that energy as visible light of specific wavelengths — sodium produces a vivid yellow (589 nm) and copper produces blue-green. Each element has a unique set of energy levels, producing a characteristic colour — this is the basis of atomic emission spectroscopy.",
      safety:
        "Do this only with an adult. Wear safety glasses, tie back long hair, and keep loose sleeves and the oven glove away from the flame. The whole skewer gets hot, so put it down on something heatproof and don't touch it until it has cooled. Use table salt only: copper sulfate and other laboratory chemicals must never be used in a kitchen."
    }
  ]
};
