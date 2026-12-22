import type { TopicExtras } from "../types";

export const extras: TopicExtras = {
  topicId: "chem-electrochemistry",

  hook:
    "The phone in your pocket is powered by lithium ions shuttling between electrodes — the same fundamental process Michael Faraday described in 1833 using a jar of acid and two metal plates. Electrochemistry underpins every rechargeable battery, every piece of chrome-plated jewellery, and the entire aluminium industry: without electrolysis, aluminium would still be a rare luxury metal.",

  didYouKnow: [
    "Aluminium is the most abundant metal in Earth's crust, yet before the Hall-Héroult electrolysis process was invented independently in 1886 by Charles Hall and Paul Héroult (both born in 1863), aluminium was so expensive to extract that Napoleon III is said to have reserved aluminium cutlery for his most honoured guests — everyone else used gold or silver.",
    "The electroplating industry deposits metals at rates governed by Faraday's laws: the mass deposited equals (current × time × molar mass) / (Faraday constant × number of charges on each ion). A factory can calculate to the milligram exactly how much gold will coat each piece of jewellery before switching on the power.",
    "During the electrolysis of water, twice as much hydrogen gas is produced as oxygen gas by volume — this is a direct, visible consequence of the balanced equation 2H₂O → 2H₂ + O₂, where the mole ratio 2:1 becomes a volume ratio 2:1 at the same temperature and pressure.",
    "Copper is purified industrially by electrolysis: an impure copper anode dissolves into solution while pure copper deposits on the cathode. Precious metal impurities (gold, silver) are too unreactive to dissolve and fall as valuable 'anode sludge' collected beneath the anode.",
    "Electrolysis of brine (sodium chloride solution) produces three industrially vital products simultaneously: chlorine gas at the anode, hydrogen gas at the cathode, and sodium hydroxide solution remaining in the electrolyte — the basis of the chlor-alkali industry that produces PVC, bleach, and soap.",
    "The Faraday constant (96,485 C mol⁻¹) represents the charge carried by one mole of electrons. It is named after Michael Faraday, whose electrolysis experiments in the 1830s — using balances and a clock, long before the electron was discovered — showed that the mass deposited is proportional to the charge passed."
  ],

  experiments: [
    {
      title: "Electroplating a metal key with copper",
      materials: [
        "A strip of copper or some thick copper wire (the anode)",
        "An old brass or nickel-plated key you no longer need (the object to plate). A magnet should not stick to it: steel and zinc-coated metal get a layer of copper in this solution by displacement, even without the battery. Do not use coins (altering them can be an offence in Singapore) or cutlery",
        "Copper sulfate solution (dissolve 20 g of blue copper sulfate crystals from a school kit in 200 cm³ of water)",
        "9 V battery and two wires with crocodile clips",
        "A glass or plastic container",
        "A balance that reads to 0.01 g (optional: the gain in mass is well under 1 g, too small for kitchen scales)"
      ],
      steps: [
        "Pour the copper sulfate solution into the container.",
        "Connect one wire from the positive terminal of the battery to the copper strip or wire — this is the anode (positive electrode).",
        "Connect the other wire from the negative terminal to the key — this is the cathode (negative electrode, the object to be plated).",
        "Submerge both electrodes in the copper sulfate solution so they do not touch each other.",
        "Leave for 10–15 minutes, then remove the cathode and rinse it gently.",
        "Observe the reddish-brown copper coating on the cathode surface.",
        "Optional: weigh the cathode before and after to measure the mass of copper deposited."
      ],
      science:
        "At the cathode (negative electrode), Cu²⁺ ions from solution gain two electrons and are reduced to copper metal: Cu²⁺ + 2e⁻ → Cu. At the anode (positive electrode), copper atoms lose two electrons and dissolve into solution as Cu²⁺ ions: Cu → Cu²⁺ + 2e⁻. The copper anode gradually dissolves to replenish the solution, while pure copper builds up on the cathode. Industrial electroplating uses the same idea — for example gold on jewellery and silver on cutlery.",
      safety:
        "Do this in a school lab or with an adult helping, not on your own. Copper sulfate can seriously damage your eyes and is harmful if swallowed — wear safety goggles and gloves, and wash your hands afterwards. Use only a 9 V battery; higher voltages increase the risk of electric shock. Keep the solution, the container and the plated object out of the kitchen and away from food. Do not pour the solution down the sink: copper ions are toxic to water life. Keep it in a labelled bottle and give it to your teacher to dispose of."
    },
    {
      title: "Electrolysis of water — collecting hydrogen and oxygen",
      materials: [
        "Small glass or bowl",
        "Distilled water or tap water",
        "A pinch of baking soda (sodium bicarbonate) to improve conductivity",
        "9 V battery",
        "Two pencils sharpened at both ends (the graphite core acts as electrodes)",
        "Two small test tubes or clear plastic syringes",
        "Two wires with crocodile clips"
      ],
      steps: [
        "Dissolve a small pinch of baking soda in the water (this increases ion concentration and conductivity without harmful products).",
        "Sharpen both ends of two pencils to expose the graphite. Connect a crocodile clip to the exposed graphite at one end of each pencil.",
        "Connect the other ends of the wires to the positive and negative terminals of the 9 V battery.",
        "Submerge both pencil tips in the solution and observe bubbles forming on each graphite electrode.",
        "To collect the gases, fill two small test tubes with the solution and invert them over each electrode, trapping gas as it rises.",
        "After a few minutes, observe that the tube over the negative terminal (cathode) has collected approximately twice as much gas as the tube over the positive terminal (anode).",
        "The larger volume of gas at the cathode is hydrogen; the smaller volume at the anode is oxygen."
      ],
      science:
        "Water is split into its elements by passing electrical energy through it: 2H₂O → 2H₂ + O₂. At the cathode (negative): 2H₂O + 2e⁻ → H₂ + 2OH⁻. At the anode (positive): 4OH⁻ → O₂ + 2H₂O + 4e⁻. The 2:1 volume ratio of hydrogen to oxygen is a direct experimental demonstration of the mole ratio in the balanced equation — at the same temperature and pressure, equal moles of gas occupy equal volumes. This ratio was used historically as evidence for the formula of water being H₂O rather than HO.",
      safety:
        "Hydrogen gas is flammable — keep away from open flames during the experiment and allow gases to disperse before bringing any flame nearby. Use only a low-voltage battery. Baking soda solution is safe; do not swap it for table salt (salt water gives off toxic chlorine gas), acids or bleach. Work in a well-ventilated room."
    }
  ]
};
