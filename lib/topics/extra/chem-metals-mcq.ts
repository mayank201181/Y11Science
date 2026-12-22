import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-metals-bm1-11",
    question:
      "Why can pure metals be hammered and rolled into thin sheets (malleability) without cracking or shattering?",
    options: [
      "Weak intermolecular forces between metal molecules break and re-form easily under pressure",
      "Layers of positive ions slide over each other while the sea of delocalised electrons holds them together",
      "Individual metal atoms shrink in volume when struck, packing more tightly without shifting layers",
      "Strong covalent bonds between neighbouring atoms stretch permanently without snapping apart",
    ],
    answerIndex: 1,
    explanation:
      "In a giant metallic lattice, regular layers of positive ions can slide over one another when a force is applied, and the mobile sea of delocalised electrons adjusts around the new positions so metallic bonding is never broken. A common misconception is thinking metals contain simple molecules held by weak intermolecular forces or covalent bonds.",
    difficulty: "warmup",
    hints: [
      "Picture the giant metallic lattice as neat rows of positive ions bathed in delocalised electrons.",
      "What happens to those rows when a hammer pushes one layer sideways?",
    ],
    strategy: "Link bulk physical properties directly to the giant metallic lattice model",
    guideRef: "Physical Properties of Metals",
  },
  {
    id: "chem-metals-bm1-12",
    question:
      "Most metals are solids with high melting points at room temperature. Which metal is the well-known exception that is a liquid at room temperature?",
    options: ["Magnesium", "Aluminium", "Potassium", "Mercury"],
    answerIndex: 3,
    explanation:
      "Mercury is exceptional among metals because it has a melting point below room temperature (−39 °C) and exists as a liquid at room temperature. Students sometimes pick potassium because it is soft and has a relatively low melting point for a metal (63 °C), yet potassium is still a solid at room temperature.",
    difficulty: "warmup",
    hints: [
      "Think of the silvery metallic liquid traditionally used inside laboratory thermometers.",
      "Potassium is soft and has a low melting point for a metal, but it is still solid at 20 °C.",
    ],
    strategy: "Distinguish typical metallic trends from specific syllabus exceptions",
    guideRef: "Physical Properties of Metals",
  },
  {
    id: "chem-metals-bm1-13",
    question:
      "Which physical property specifically describes a metal's ability to be stretched and drawn out into long, thin wires?",
    options: ["Ductility", "Malleability", "Sonority", "Lustre"],
    answerIndex: 0,
    explanation:
      "Ductility is the ability of a metal to be drawn out into thin wires without breaking, arising because layers of positive ions can slide past each other in the electron sea. A frequent exam mix-up is confusing ductility (drawn into wires) with malleability (hammered or rolled into sheets), while sonority refers to ringing when struck and lustre to shininess.",
    difficulty: "warmup",
    hints: [
      "Both this property and malleability come from sliding ion layers, but each refers to a different shape.",
      "Malleability means hammering into flat sheets; recall the specific word for drawing into wires.",
    ],
    strategy: "Match precise vocabulary terms to their exact physical definitions",
    guideRef: "Physical Properties of Metals",
  },
  {
    id: "chem-metals-bm1-14",
    question:
      "Why do most metals have high melting points and high boiling points?",
    options: [
      "Metal atoms share pairs of electrons in a giant network of rigid covalent bonds",
      "Strong metallic bonds between positive ions and delocalised electrons require much energy to overcome",
      "Positive and negative metal ions attract each other in an alternating ionic lattice",
      "Delocalised electrons repel the metal nuclei, forcing extra heat to be supplied before melting",
    ],
    answerIndex: 1,
    explanation:
      "Most metals have high melting and boiling points because the electrostatic attraction (metallic bonding) between the lattice of positive ions and the sea of delocalised electrons is very strong, so large amounts of thermal energy are needed to break down the lattice. A common error is confusing metallic bonding with giant covalent networks or with ionic lattices containing alternating positive and negative ions.",
    difficulty: "core",
    hints: [
      "High melting points always signal strong forces holding the particles together.",
      "Identify the exact particles attracting each other inside a metallic lattice.",
    ],
    strategy: "Relate melting point to bond strength and energy required to disrupt the lattice",
    guideRef: "Physical Properties of Metals",
  },
  {
    id: "chem-metals-bm1-15",
    question:
      "A small piece of potassium is dropped onto the surface of cold water in a trough. Which observation specifically distinguishes potassium from sodium in this reaction?",
    options: [
      "It sinks immediately to the bottom and gives off a slow, steady stream of bubbles",
      "It turns the water milky white as an insoluble hydroxide precipitate forms",
      "It reacts so violently that the hydrogen gas produced often ignites with a lilac flame",
      "It shows no visible change in cold water and reacts only when heated in steam",
    ],
    answerIndex: 2,
    explanation:
      "Potassium sits above sodium at the top of the reactivity series and reacts most violently with cold water (`2K(s) + 2H₂O(l) → 2KOH(aq) + H₂(g)`), generating enough heat to ignite the hydrogen gas with a characteristic lilac flame. Students often confuse potassium's lilac flame with calcium's milky solution (sparingly soluble `Ca(OH)₂`) or with magnesium's steam-only vigorous reaction.",
    difficulty: "core",
    hints: [
      "Potassium is at the very top of the reactivity series, above sodium and calcium.",
      "Recall the distinctive flame colour seen when potassium reacts violently on cold water.",
    ],
    strategy: "Match each reactive metal to its diagnostic cold-water observation",
    guideRef: "The Reactivity Series",
  },
  {
    id: "chem-metals-bm1-16",
    question:
      "A piece of calcium metal is dropped into a beaker of cold water. Which products are formed, and what visible change occurs in the water?",
    options: [
      "Calcium oxide and hydrogen gas; the water remains completely clear and colourless",
      "Calcium hydroxide and hydrogen gas; a steady stream of bubbles forms and the liquid turns milky",
      "Calcium hydroxide and oxygen gas; the metal ignites immediately with a bright white flame",
      "Calcium oxide and oxygen gas; a thick black solid settles at the bottom of the beaker",
    ],
    answerIndex: 1,
    explanation:
      "Calcium reacts steadily with cold water according to `Ca(s) + 2H₂O(l) → Ca(OH)₂(aq) + H₂(g)`, producing bubbles of hydrogen gas and calcium hydroxide, which makes the solution turn milky. A common trap is predicting calcium oxide (`CaO`), which forms with steam rather than cold water, or confusing hydrogen with oxygen gas.",
    difficulty: "core",
    hints: [
      "Cold water reactions with K, Na, and Ca always produce a metal hydroxide and hydrogen.",
      "Calcium hydroxide is only slightly soluble, which changes the appearance of the solution.",
    ],
    strategy: "Recall cold-water products (hydroxide + H₂) and characteristic observations",
    guideRef: "The Reactivity Series",
  },
  {
    id: "chem-metals-bm1-17",
    question:
      "How does the metal compound produced when a metal reacts with cold water compare with the metal compound produced when a metal reacts with steam?",
    options: [
      "Cold water produces a metal hydroxide, whereas steam produces a metal oxide",
      "Cold water produces a metal oxide, whereas steam produces a metal hydroxide",
      "Both cold water and steam always produce a metal hydroxide plus oxygen gas",
      "Cold water produces a metal salt, whereas steam produces a metal carbonate",
    ],
    answerIndex: 0,
    explanation:
      "Metals that react with cold water (K, Na, Li, Ca) form a metal hydroxide and hydrogen gas, whereas metals reacting with steam (such as Mg, Zn, and Fe) form a metal oxide and hydrogen gas (e.g. `Mg + H₂O(g) → MgO + H₂`). Students frequently reverse these two products or write `Mg(OH)₂` for the reaction of magnesium with steam.",
    difficulty: "core",
    hints: [
      "Compare `2Na + 2H₂O(l) → 2NaOH + H₂` with `Mg + H₂O(g) → MgO + H₂`.",
      "Notice the difference between `-OH` (hydroxide) and `-O` (oxide) in those two equations.",
    ],
    strategy: "Contrast cold-water equations against steam equations directly",
    guideRef: "The Reactivity Series",
  },
  {
    id: "chem-metals-bm1-18",
    question:
      "Which balanced symbol equation correctly represents iron filings reacting with dilute hydrochloric acid?",
    options: [
      "2Fe(s) + 6HCl(aq) → 2FeCl₃(aq) + 3H₂(g)",
      "Fe(s) + HCl(aq) → FeCl(aq) + H(g)",
      "Fe(s) + 2HCl(aq) → FeCl₂(aq) + 2H(g)",
      "Fe(s) + 2HCl(aq) → FeCl₂(aq) + H₂(g)",
    ],
    answerIndex: 3,
    explanation:
      "Iron lies above hydrogen in the reactivity series and reacts with dilute hydrochloric acid to form iron(II) chloride and diatomic hydrogen gas: `Fe(s) + 2HCl(aq) → FeCl₂(aq) + H₂(g)`. Two classic traps are forming iron(III) chloride (`FeCl₃`, which does not form with dilute HCl) and writing hydrogen gas as individual `H` atoms instead of `H₂` molecules.",
    difficulty: "core",
    hints: [
      "Dilute hydrochloric acid oxidises iron to the iron(II) ion, Fe²⁺, not Fe³⁺.",
      "Hydrogen gas is always diatomic (H₂), never single H atoms.",
    ],
    strategy: "Check salt formula (FeCl₂), diatomic gas (H₂), and atom balance",
    guideRef: "The Reactivity Series",
  },
  {
    id: "chem-metals-bm1-19",
    question:
      "A clean strip of copper foil is heated strongly in a Bunsen flame in air. What is observed, and which balanced equation represents the reaction?",
    options: [
      "Copper burns with a brilliant white flame leaving white ash; 2Cu(s) + O₂(g) → 2CuO(s)",
      "Copper remains completely shiny and unchanged because copper never reacts with oxygen",
      "Copper turns black on its surface without bursting into flame; 2Cu(s) + O₂(g) → 2CuO(s)",
      "Copper melts and turns black as copper(I) dioxide forms; Cu(s) + O₂(g) → CuO₂(s)",
    ],
    answerIndex: 2,
    explanation:
      "Although copper is below hydrogen and does not react with water or dilute acids, it still reacts slowly with oxygen on strong heating to form a black surface coating of copper(II) oxide without catching fire: `2Cu(s) + O₂(g) → 2CuO(s)`. Students often mistakenly assume that because copper does not react with dilute acid it is completely inert like gold, or confuse its observation with magnesium's brilliant white flame.",
    difficulty: "challenge",
    hints: [
      "Copper is unreactive with water and dilute acids, but what happens when you heat it in air?",
      "Copper(II) oxide (CuO) is a black solid; balance `Cu + O₂ → CuO`.",
    ],
    strategy: "Distinguish copper (forms black CuO on heating) from totally unreactive gold",
    guideRef: "The Reactivity Series",
  },
  {
    id: "chem-metals-bm1-20",
    question:
      "In a school laboratory investigation comparing metal reactivities with dilute hydrochloric acid, why are potassium and sodium excluded from the test?",
    options: [
      "They are coated in a thick oxide layer that completely stops dilute acid from reacting",
      "They react too violently and dangerously with dilute acid, risking explosions and acid splashes",
      "They sit below hydrogen in the reactivity series, so no reaction would be observed",
      "They dissolve calmly to form insoluble chloride crusts that halt fizzing immediately",
    ],
    answerIndex: 1,
    explanation:
      "Potassium and sodium sit at the top of the reactivity series and react dangerously violently with dilute acids, releasing intense heat and rapid bursts of flammable hydrogen gas that can spray corrosive acid. A common misconception is confusing this safety exclusion with unreactivity or with aluminium's protective oxide coating.",
    difficulty: "challenge",
    hints: [
      "Consider how violently potassium and sodium already react with cold water alone.",
      "Dilute acid reacts even more vigorously with metals than cold water does.",
    ],
    strategy: "Connect top-of-series reactivity to laboratory safety limits",
    guideRef: "The Reactivity Series",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-metals-bm2-11",
    question:
      "Magnesium ribbon reacts with aqueous copper(II) sulfate: Mg(s) + CuSO₄(aq) → MgSO₄(aq) + Cu(s). Which ion is the spectator ion in this reaction?",
    options: ["SO₄²⁻(aq)", "Cu²⁺(aq)", "Mg²⁺(aq)", "H⁺(aq)"],
    answerIndex: 0,
    explanation:
      "Spectator ions remain dissolved and chemically unchanged on both sides of the equation; here, sulfate ions (`SO₄²⁻(aq)`) appear identically in `CuSO₄(aq)` and `MgSO₄(aq)`, so they cancel out to leave `Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)`. Students frequently pick `Cu²⁺` or `Mg²⁺`, forgetting that both metal species actually change charge during electron transfer.",
    difficulty: "warmup",
    hints: [
      "Write out all dissolved ionic compounds as separate aqueous ions.",
      "Identify the ion that appears in the exact same form on both the reactant and product sides.",
    ],
    strategy: "Cancel unchanged aqueous ions to identify spectator ions",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-12",
    question:
      "When analysing electron transfer in metal displacement reactions, what does the redox mnemonic OIL RIG stand for?",
    options: [
      "Oxidation Is Loss of protons, Reduction Is Gain of protons",
      "Oxidation Is Gain of electrons, Reduction Is Loss of electrons",
      "Oxidation Is Loss of oxygen, Reduction Is Gain of oxygen",
      "Oxidation Is Loss of electrons, Reduction Is Gain of electrons",
    ],
    answerIndex: 3,
    explanation:
      "In terms of electrons, OIL RIG stands for Oxidation Is Loss (of electrons) and Reduction Is Gain (of electrons). A very common student trap is mixing up the oxygen definition (where oxidation is GAIN of oxygen) with the electron definition (where oxidation is LOSS of electrons).",
    difficulty: "warmup",
    hints: [
      "OIL RIG specifically tracks negatively charged particles transferred during redox.",
      "When zinc becomes Zn²⁺, it has been oxidised — did it lose or gain electrons?",
    ],
    strategy: "Keep electron transfer (OIL RIG) distinct from oxygen transfer",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-13",
    question:
      "A clean coil of copper wire is placed in colourless aqueous silver nitrate, AgNO₃(aq), and left for several minutes. What is observed?",
    options: [
      "No visible change occurs because copper is too unreactive to displace any other metal",
      "The colourless solution turns blue and a shiny silver-grey deposit grows on the copper",
      "Vigorous bubbles of hydrogen gas escape and the copper wire turns completely black",
      "The solution turns pale green and a reddish-brown solid settles at the bottom",
    ],
    answerIndex: 1,
    explanation:
      "Copper is above silver in the reactivity series, so copper displaces silver: `Cu(s) + 2AgNO₃(aq) → Cu(NO₃)₂(aq) + 2Ag(s)`. As `Cu²⁺(aq)` ions enter the solution it turns blue, while silvery-grey crystals of silver metal coat the copper wire. Many students wrongly assume copper never reacts in displacement reactions because it sits below hydrogen and does not react with dilute acids.",
    difficulty: "core",
    hints: [
      "Check where copper and silver sit relative to each other in the reactivity series.",
      "What colour is an aqueous solution containing copper(II) ions, Cu²⁺?",
    ],
    strategy: "Compare the two metals directly on the series even if both sit below hydrogen",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-14",
    question:
      "Which balanced ionic equation correctly represents copper displacing silver from aqueous silver nitrate?",
    options: [
      "Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)",
      "Cu(s) + Ag⁺(aq) → Cu²⁺(aq) + Ag(s)",
      "Cu²⁺(aq) + 2Ag(s) → Cu(s) + 2Ag⁺(aq)",
      "2Cu(s) + Ag²⁺(aq) → 2Cu⁺(aq) + Ag(s)",
    ],
    answerIndex: 0,
    explanation:
      "Each copper atom loses two electrons to become `Cu²⁺`, while each silver ion (`Ag⁺`) gains only one electron to become `Ag`, so two `Ag⁺` ions are needed per copper atom: `Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)`. Checking total charge (+2 on both sides) catches the frequent trap of writing `Cu + Ag⁺ → Cu²⁺ + Ag`, which is unbalanced in charge.",
    difficulty: "core",
    hints: [
      "An ionic equation must balance BOTH atoms AND total electrical charge on each side.",
      "Copper forms Cu²⁺ (losing 2 electrons), whereas silver ions are Ag⁺ (gaining 1 electron each).",
    ],
    strategy: "Balance both atom counts and net ionic charge across the arrow",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-15",
    question:
      "Magnesium displaces iron from iron(II) sulfate according to the ionic equation Mg(s) + Fe²⁺(aq) → Mg²⁺(aq) + Fe(s). Which half-equation represents the REDUCTION step?",
    options: [
      "Mg → Mg²⁺ + 2e⁻",
      "Fe → Fe²⁺ + 2e⁻",
      "Fe²⁺ + 2e⁻ → Fe",
      "Mg²⁺ + 2e⁻ → Mg",
    ],
    answerIndex: 2,
    explanation:
      "Reduction is the gain of electrons (OIL RIG). Here, `Fe²⁺` ions in solution gain two electrons each to form neutral iron atoms: `Fe²⁺ + 2e⁻ → Fe`. A common mistake is selecting `Mg → Mg²⁺ + 2e⁻`, which is the oxidation half-equation, or choosing `Mg²⁺ + 2e⁻ → Mg`, which runs backwards compared with the actual reaction.",
    difficulty: "core",
    hints: [
      "In a reduction half-equation, electrons appear on the left-hand (reactant) side.",
      "Look at the main ionic equation to see which ion is turning into a neutral metal atom.",
    ],
    strategy: "Read reactant-to-product charge changes to separate oxidation and reduction half-equations",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-16",
    question:
      "Which mixture of a solid metal and a solid metal oxide will undergo a displacement reaction when strongly heated?",
    options: [
      "Copper powder heated with magnesium oxide",
      "Iron filings heated with aluminium oxide",
      "Zinc granules heated with magnesium oxide",
      "Magnesium powder heated with copper(II) oxide",
    ],
    answerIndex: 3,
    explanation:
      "Magnesium is far above copper in the reactivity series, so magnesium readily removes oxygen from copper(II) oxide: `Mg(s) + CuO(s) → MgO(s) + Cu(s)`. In the other three mixtures, the free metal is less reactive than the metal already bonded to oxygen, so no displacement can take place — a classic trap when students check only whether both metals are familiar without checking which one starts combined with oxygen.",
    difficulty: "core",
    hints: [
      "For displacement to occur, the FREE metal must be higher in the reactivity series than the metal in the oxide.",
      "Check the order Mg > Al > Zn > Fe > Cu for each pair.",
    ],
    strategy: "Verify that the uncombined metal sits above the combined metal in the series",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-17",
    question:
      "In the displacement reaction Zn(s) + FeSO₄(aq) → ZnSO₄(aq) + Fe(s), why is zinc called the reducing agent?",
    options: [
      "Zinc donates electrons to Fe²⁺ ions, reducing them to Fe while zinc itself is oxidised",
      "Zinc accepts electrons from Fe²⁺ ions, so zinc is reduced while iron is oxidised",
      "Zinc removes sulfate ions permanently from solution so iron precipitates unchanged",
      "Zinc lowers the temperature of the solution, slowing down the oxidation of iron",
    ],
    answerIndex: 0,
    explanation:
      "A reducing agent causes another substance to be reduced by donating electrons to it, and is itself oxidised in the process. Here zinc atoms lose electrons (`Zn → Zn²⁺ + 2e⁻`) and donate them to `Fe²⁺` ions (`Fe²⁺ + 2e⁻ → Fe`). Students very often fall into the trap of thinking a 'reducing agent' is the substance that gets reduced rather than the substance that causes reduction.",
    difficulty: "core",
    hints: [
      "Think of 'agent' as meaning 'helper' — a reducing agent causes something ELSE to be reduced.",
      "Which species supplies the electrons that Fe²⁺ ions need to become iron atoms?",
    ],
    strategy: "Remember: reducing agent = electron donor (gets oxidised itself)",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-18",
    question:
      "Equal moles of powdered magnesium, zinc, and iron are stirred separately into equal volumes of excess copper(II) sulfate solution in insulated cups. Which metal produces the largest temperature rise?",
    options: [
      "Iron, because iron sits closest to copper in the reactivity series",
      "Magnesium, because it has the greatest gap in reactivity above copper",
      "Zinc, because zinc forms the heaviest sulfate crystals in solution",
      "All three give the exact same temperature rise because equal moles of copper are displaced",
    ],
    answerIndex: 1,
    explanation:
      "The larger the difference in reactivity between the displacing metal and the metal being displaced, the more energy is released per mole and the greater the temperature rise. Because magnesium sits highest above copper (`Mg > Zn > Fe > Cu`), magnesium produces the largest temperature rise. A tempting trap is assuming equal moles of displaced copper always release equal heat regardless of the displacing metal.",
    difficulty: "challenge",
    hints: [
      "Compare the positions of Mg, Zn, and Fe relative to Cu in the reactivity series.",
      "A bigger gap in reactivity means a greater gain in compound stability and more heat released.",
    ],
    strategy: "Link reactivity gap size to the magnitude of the exothermic temperature rise",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-19",
    question:
      "In the thermite reaction, 2Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2Fe(l), why is the iron product written with the liquid state symbol (l)?",
    options: [
      "The reactants are first dissolved in boiling water before mixing together",
      "Iron has an unusually low melting point below room temperature like mercury",
      "Aluminium oxide acts as a solvent that melts iron without raising the temperature",
      "The displacement releases enormous heat that raises the temperature above iron's melting point",
    ],
    answerIndex: 3,
    explanation:
      "Because aluminium is much more reactive than iron, the thermite displacement is extremely exothermic, releasing so much thermal energy that the iron formed melts into a glowing liquid (`Fe(l)`), which is why the reaction is used to weld railway rails. Students sometimes misinterpret `(l)` as meaning aqueous (`aq`) or wrongly assume iron has a low melting point.",
    difficulty: "challenge",
    hints: [
      "Note that `(l)` means pure liquid (molten), NOT dissolved in water (`aq`).",
      "Think about how much heat is released when aluminium displaces iron from its oxide.",
    ],
    strategy: "Interpret state symbols physically using energy changes in the reaction",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
  {
    id: "chem-metals-bm2-20",
    question:
      "Four unknown metals D, E, F, and G are each tested with aqueous nitrate solutions of the other three metals. The total number of displacement reactions observed is: D = 2, E = 0, F = 3, G = 1. What is their order from MOST to LEAST reactive?",
    options: [
      "F > D > G > E",
      "E > G > D > F",
      "F > G > D > E",
      "D > F > E > G",
    ],
    answerIndex: 0,
    explanation:
      "A metal can displace every metal positioned below it in the reactivity series, so the most reactive metal causes the most displacement reactions (F displaces all 3 others), followed by D (2), G (1), and finally least reactive E (displaces 0). A frequent careless error is reversing the count order and placing the metal with 0 reactions at the top.",
    difficulty: "challenge",
    hints: [
      "A metal at the top of a four-metal list can displace all three of the other metals.",
      "Rank the four letters directly from the highest number of successful displacements down to zero.",
    ],
    strategy: "Count successful displacements to rank metals cleanly from most to least reactive",
    guideRef: "Displacement Reactions and Links to Extraction",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-metals-bm3-11",
    question:
      "What is the name of the main iron ore fed into the blast furnace, and what is the chemical formula of the iron compound it mainly contains?",
    options: [
      "Bauxite, mainly FeO",
      "Limestone, mainly FeCO₃",
      "Haematite, mainly Fe₂O₃",
      "Cryolite, mainly Fe₃O₄",
    ],
    answerIndex: 2,
    explanation:
      "Iron is extracted in the blast furnace from haematite ore, which consists mainly of iron(III) oxide, `Fe₂O₃`. Students often confuse haematite with bauxite (aluminium ore, `Al₂O₃`) or cryolite (`Na₃AlF₆`, used to lower the melting point of alumina), or pick `Fe₃O₄` from the iron-plus-steam equation.",
    difficulty: "warmup",
    hints: [
      "Bauxite and cryolite belong to aluminium extraction, not iron extraction.",
      "Recall both the ore name starting with 'H' and the formula of iron(III) oxide.",
    ],
    strategy: "Pair each industrial metal with its exact ore name and formula",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-12",
    question:
      "Alongside the solid charge of haematite, coke, and limestone added at the top of the blast furnace, what is blasted in near the bottom?",
    options: [
      "Hot air to supply oxygen for burning the coke",
      "Steam to react directly with iron(III) oxide",
      "Pure carbon dioxide to cool the molten iron",
      "Hydrogen gas to displace iron from haematite",
    ],
    answerIndex: 0,
    explanation:
      "Hot air is blown into the bottom of the blast furnace so its oxygen reacts exothermically with coke (`C + O₂ → CO₂`), heating the furnace and producing the `CO₂` that subsequently forms the reducing agent `CO`. A common trap is thinking carbon dioxide or steam is blown in at the base, when `CO₂` is actually a product made inside the furnace.",
    difficulty: "warmup",
    hints: [
      "What gas is needed for coke (carbon) to burn at the base of the furnace?",
      "The furnace takes its name from a 'blast' of this heated gas mixture.",
    ],
    strategy: "Track where each raw material enters the blast furnace and why",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-13",
    question:
      "During the electrolytic extraction of aluminium from molten aluminium oxide, which half-equation takes place at the positive ANODE?",
    options: [
      "Al³⁺ + 3e⁻ → Al",
      "O²⁻ → O + 2e⁻",
      "2O²⁻ + 4e⁻ → O₂",
      "2O²⁻ → O₂ + 4e⁻",
    ],
    answerIndex: 3,
    explanation:
      "At the positive anode, negative oxide ions (`O²⁻`) are oxidised by losing electrons to form diatomic oxygen molecules: `2O²⁻ → O₂ + 4e⁻`. Common student traps include putting electrons on the wrong side (`+ 4e⁻` on the left, which breaks charge balance), forgetting that oxygen is diatomic (`O₂`), or writing the cathode reduction equation (`Al³⁺ + 3e⁻ → Al`).",
    difficulty: "core",
    hints: [
      "Oxidation (loss of electrons) always occurs at the anode, so electrons belong on the product side.",
      "Two O²⁻ ions combine to form one O₂ molecule — count the total electrons lost.",
    ],
    strategy: "Place electrons on the product side for anode oxidation and check charge balance",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-14",
    question:
      "Pure aluminium oxide melts at about 2072 °C. To roughly what operating temperature is the melting point lowered when aluminium oxide is dissolved in molten cryolite (Na₃AlF₆)?",
    options: ["About 100 °C", "About 970 °C", "About 1850 °C", "About 2500 °C"],
    answerIndex: 1,
    explanation:
      "Dissolving aluminium oxide in molten cryolite lowers its melting point from around 2072 °C to around 970 °C, drastically cutting the energy needed to keep the electrolyte molten. Students sometimes guess 100 °C by confusing molten electrolysis with boiling water, or 1850 °C by underestimating how effectively cryolite lowers the melting point.",
    difficulty: "core",
    hints: [
      "The cell still operates very hot — hot enough for carbon anodes to burn away in oxygen.",
      "Cryolite cuts the melting point roughly in half from ~2072 °C.",
    ],
    strategy: "Recall benchmark industrial temperatures for the aluminium electrolysis cell",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-15",
    question:
      "Why must aluminium oxide be melted (in cryolite) before electrolysis can extract aluminium from it?",
    options: [
      "Solid aluminium oxide is covalent and only forms ions above 900 °C",
      "Melting removes oxygen atoms thermally before the electric current is switched on",
      "Ions in solid aluminium oxide are fixed in a lattice and can only move to electrodes when molten",
      "Graphite electrodes cannot conduct electricity until they are immersed in a hot liquid",
    ],
    answerIndex: 2,
    explanation:
      "Aluminium oxide is an ionic compound whose `Al³⁺` and `O²⁻` ions are held tightly in fixed positions in the solid state; melting frees the ions so they can migrate to the electrodes and conduct electricity. A common misconception is claiming that solid ionic compounds contain no ions or that graphite only conducts when hot.",
    difficulty: "core",
    hints: [
      "Think about what must move through an electrolyte for electrolysis to occur.",
      "Are ions already present in solid Al₂O₃, or are they merely locked in place?",
    ],
    strategy: "Link ionic conductivity directly to mobile ions in the molten state",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-16",
    question:
      "Which balanced chemical equation correctly represents the reduction of iron(III) oxide by carbon monoxide inside the blast furnace?",
    options: [
      "Fe₂O₃ + CO → 2Fe + CO₂",
      "FeO + CO → Fe + CO₂",
      "2Fe₂O₃ + 3CO → 4Fe + 3CO₂",
      "Fe₂O₃ + 3CO → 2Fe + 3CO₂",
    ],
    answerIndex: 3,
    explanation:
      "Each `Fe₂O₃` formula unit contains three oxygen atoms, and each `CO` molecule accepts one oxygen atom to become `CO₂`, so three `CO` molecules are required: `Fe₂O₃ + 3CO → 2Fe + 3CO₂` (2 Fe, 3 C, and 6 O on each side). A frequent exam error is forgetting to count the oxygen atoms already inside `CO`, leading to unbalanced equations like `2Fe₂O₃ + 3CO → 4Fe + 3CO₂`.",
    difficulty: "core",
    hints: [
      "Iron(III) oxide has the formula Fe₂O₃, containing 3 oxygen atoms per unit.",
      "Each CO molecule can take only 1 oxygen atom to turn into CO₂.",
    ],
    strategy: "Match each oxygen atom removed from Fe₂O₃ to one CO → CO₂ conversion",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-17",
    question:
      "At the bottom of the blast furnace, both molten iron (pig iron) and molten slag (calcium silicate, CaSiO₃) collect. How are these two liquids separated?",
    options: [
      "Molten slag is less dense than molten iron, so it floats on top and is tapped off separately",
      "Molten iron is less dense than molten slag, so iron floats to the top and overflows first",
      "Molten slag solidifies immediately inside the furnace and is scraped out through the top",
      "Strong electromagnets pull the liquid slag sideways away from the non-magnetic iron",
    ],
    answerIndex: 0,
    explanation:
      "Molten slag (`CaSiO₃`) has a lower density than molten iron, so it forms a distinct liquid layer floating on top of the molten iron; the two immiscible layers are drained through separate tap holes at different heights. Students sometimes reverse the densities and assume the 'waste' slag sinks beneath the metal.",
    difficulty: "core",
    hints: [
      "Metals like iron typically have higher densities than silicate rocks and slag.",
      "Think about which liquid floats above the other when two immiscible liquids settle.",
    ],
    strategy: "Use density differences to explain separation of molten iron and slag",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-18",
    question:
      "Inside the blast furnace, calcium oxide reacts with sandy silica impurities: CaO(s) + SiO₂(s) → CaSiO₃(l). How is this reaction chemically classified?",
    options: [
      "Thermal decomposition of a metal carbonate into a simpler oxide",
      "Redox reduction of an iron ore by hot carbon monoxide gas",
      "Neutralisation between a basic metal oxide and an acidic oxide",
      "Displacement of silicon metal by a more reactive alkaline metal",
    ],
    answerIndex: 2,
    explanation:
      "Calcium oxide (`CaO`) is a basic metal oxide and silica (`SiO₂`) is an acidic non-metal oxide; they combine in an acid-base neutralisation reaction to form the salt calcium silicate (`CaSiO₃`, slag). A common trap is calling this step thermal decomposition — thermal decomposition is the earlier step (`CaCO₃ → CaO + CO₂`), not the slag-forming step.",
    difficulty: "challenge",
    hints: [
      "Metal oxides such as CaO are basic, whereas non-metal oxides such as SiO₂ are acidic.",
      "What type of reaction takes place when a base reacts with an acid to form a salt?",
    ],
    strategy: "Distinguish the limestone decomposition step from the CaO + SiO₂ neutralisation step",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-19",
    question:
      "Why is aluminium extracted from molten aluminium oxide rather than by electrolysing a much cooler aqueous solution of an aluminium salt?",
    options: [
      "Aqueous solutions of aluminium salts do not contain mobile ions and cannot conduct electricity",
      "Aluminium is above hydrogen in the reactivity series, so hydrogen gas would form at the cathode instead",
      "Water reacts explosively with graphite electrodes whenever a direct current is passed",
      "Aluminium metal dissolves instantly into water to form solid bauxite on the cathode",
    ],
    answerIndex: 1,
    explanation:
      "In an aqueous solution, water provides `H⁺` ions alongside `Al³⁺` ions. Because aluminium is more reactive than hydrogen, `H⁺` ions are reduced preferentially at the cathode to produce hydrogen gas rather than aluminium metal. Students often mistakenly think aluminium salts fail to conduct in water, when the real issue is preferential discharge of hydrogen.",
    difficulty: "challenge",
    hints: [
      "When an aqueous salt is electrolysed, two cations compete at the cathode: the metal ion and H⁺ from water.",
      "Compare aluminium's position with hydrogen in the reactivity series to see which is discharged.",
    ],
    strategy: "Apply the reactivity series rule for cathode discharge in aqueous vs molten electrolysis",
    guideRef: "Extraction of Metals",
  },
  {
    id: "chem-metals-bm3-20",
    question:
      "Aluminium is the most abundant metal in Earth's crust, yet extracting a tonne of aluminium costs far more than extracting a tonne of iron. Which explanation is best?",
    options: [
      "Bauxite can only be mined from deep ocean trenches, whereas haematite is found everywhere",
      "Aluminium requires a much taller blast furnace that burns ten times as much limestone",
      "Aluminium must be purified twice by displacement with sodium before it can be cast",
      "Electrolysis of molten Al₂O₃ consumes huge amounts of electricity and burns away carbon anodes",
    ],
    answerIndex: 3,
    explanation:
      "Because aluminium lies above carbon in the reactivity series, it cannot be reduced cheaply with coke in a blast furnace; instead it requires continuous, energy-intensive electrolysis of molten `Al₂O₃` plus regular replacement of the consumed graphite anodes. A common misconception is assuming higher price always means a metal is rarer in Earth's crust.",
    difficulty: "challenge",
    hints: [
      "Compare the energy source of the blast furnace (coke) with that of the aluminium cell.",
      "Remember that the graphite anodes also have to be replaced regularly during operation.",
    ],
    strategy: "Link extraction cost to energy demand and electrode consumption rather than crustal abundance",
    guideRef: "Extraction of Metals",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-metals-bm4-11",
    question:
      "In the laboratory experiment proving the conditions needed for iron to rust, why is the water in the oil-sealed tube boiled first before the iron nail is added?",
    options: [
      "To kill bacteria that would otherwise corrode the iron surface",
      "To drive out dissolved oxygen gas from the water",
      "To remove mineral salts that would stop the nail from rusting",
      "To soften the iron nail so that it reacts more rapidly",
    ],
    answerIndex: 1,
    explanation:
      "Normal tap water contains dissolved oxygen from the air, which would allow the nail to rust even under an oil seal; boiling drives out the dissolved oxygen so the tube tests water WITHOUT oxygen. Students sometimes wrongly think boiling is done to sterilise the water or to remove dissolved salts (boiling does not remove salts).",
    difficulty: "warmup",
    hints: [
      "Think about which of the two essential rusting ingredients is being excluded from this control tube.",
      "Gases become much less soluble in water when heated to boiling point.",
    ],
    strategy: "Identify which condition each control step in the rusting experiment removes",
    guideRef: "Rusting of Iron and Prevention",
  },
  {
    id: "chem-metals-bm4-12",
    question:
      "In the rusting control tube containing freshly boiled water and an iron nail, what is the purpose of pouring a layer of oil on top of the water?",
    options: [
      "To coat the iron nail directly with a slippery barrier at the bottom of the tube",
      "To absorb any excess water vapour produced as the boiled water cools down",
      "To prevent oxygen from the air redissolving into the cooled water",
      "To react chemically with any rust that starts forming on the nail",
    ],
    answerIndex: 2,
    explanation:
      "Once the boiled water cools, oxygen from the air above would quickly dissolve back into it; the floating oil layer acts as a seal to stop air (oxygen) re-entering the water. A common error is saying the oil coats the nail itself — oil is less dense than water and stays floating at the top surface, away from the submerged nail.",
    difficulty: "warmup",
    hints: [
      "Oil floats on top of water rather than sinking onto the nail.",
      "What gas from the air above would otherwise dissolve back into the water as it cools?",
    ],
    strategy: "Connect each part of an experimental apparatus to its exact scientific purpose",
    guideRef: "Rusting of Iron and Prevention",
  },
  {
    id: "chem-metals-bm4-13",
    question:
      "Bronze is a very hard alloy traditionally used for statues, ship propellers, and bearings. Which two metals are mixed together to make bronze?",
    options: [
      "Copper and tin",
      "Copper and zinc",
      "Iron and chromium",
      "Aluminium and magnesium",
    ],
    answerIndex: 0,
    explanation:
      "Bronze is an alloy of copper and tin, valued for its high hardness and durability in statues, bearings, and ship propellers. The most frequent student mistake is swapping bronze (`Cu + Sn`) with brass (`Cu + Zn`).",
    difficulty: "warmup",
    hints: [
      "Both brass and bronze are copper-based alloys — remember which second metal belongs to each.",
      "Brass contains zinc; bronze contains the other common alloy partner of copper.",
    ],
    strategy: "Keep brass (Cu + Zn) and bronze (Cu + Sn) clearly distinct",
    guideRef: "Alloys, Uses of Metals, and Recycling",
  },
  {
    id: "chem-metals-bm4-14",
    question:
      "Steel pier legs standing in sea water rust much more rapidly than identical steel posts in fresh river water. How does dissolved salt accelerate rusting?",
    options: [
      "Salt reacts directly with iron as an essential reactant to form hydrated iron(III) chloride",
      "Salt increases the water's electrical conductivity, speeding up electrochemical oxidation without being a reactant",
      "Salt raises the concentration of dissolved oxygen in sea water to three times that of fresh water",
      "Salt dissolves the pure iron metal mechanically before any oxygen can reach the surface",
    ],
    answerIndex: 1,
    explanation:
      "Rusting is an electrochemical process, and dissolved ions from salt (such as `Na⁺` and `Cl⁻`) make the water a much better electrolyte, accelerating electron/ion transfer even though salt itself is NOT a reactant in `Fe₂O₃·xH₂O`. A very common trap is treating salt as one of the required chemical reactants alongside water and oxygen.",
    difficulty: "core",
    hints: [
      "Check the chemical formula of rust (`Fe₂O₃·xH₂O`) — does it contain sodium or chlorine?",
      "Rusting is an electrochemical process; how do dissolved ions affect a liquid's electrical conductivity?",
    ],
    strategy: "Distinguish essential reactants (water + O₂) from an electrolyte accelerator (salt)",
    guideRef: "Rusting of Iron and Prevention",
  },
  {
    id: "chem-metals-bm4-15",
    question:
      "Both iron and aluminium react with oxygen in air, yet an unpainted iron gate eventually rusts right through while an unpainted aluminium greenhouse frame stays strong for decades. Why?",
    options: [
      "Aluminium lies below iron in the reactivity series and never reacts with oxygen in damp air",
      "Iron forms a sealed, dense oxide film that traps moisture permanently inside the metal core",
      "Aluminium reacts only with carbon dioxide in air to produce a thick waterproof carbonate layer",
      "Rust is flaky and exposes fresh iron underneath, whereas aluminium's oxide layer is dense and protective",
    ],
    answerIndex: 3,
    explanation:
      "Rust (`Fe₂O₃·xH₂O`) is flaky and porous, falling off to expose fresh iron to ongoing corrosion, whereas aluminium instantly forms a thin, dense, tightly adhering layer of `Al₂O₃` that seals the surface and stops further attack. Students commonly misremember aluminium as being less reactive than iron because it does not visibly corrode away.",
    difficulty: "core",
    hints: [
      "Aluminium is actually MORE reactive than iron, so its corrosion resistance cannot come from low reactivity.",
      "Compare the physical texture of rust with the surface oxide film formed on aluminium.",
    ],
    strategy: "Contrast non-protective flaky rust with aluminium's dense passivating oxide film",
    guideRef: "Rusting of Iron and Prevention",
  },
  {
    id: "chem-metals-bm4-16",
    question:
      "Besides iron (and a small amount of carbon), which two additional metals are alloyed in stainless steel to give it strong resistance to corrosion?",
    options: [
      "Copper and tin",
      "Chromium and nickel",
      "Zinc and magnesium",
      "Sodium and aluminium",
    ],
    answerIndex: 1,
    explanation:
      "Stainless steel is an alloy of iron with chromium and nickel, which makes it highly resistant to rusting and suitable for cutlery and surgical instruments. Students sometimes mix up stainless steel's alloying metals with bronze (`Cu + Sn`) or with sacrificial metals (`Zn` and `Mg`).",
    difficulty: "core",
    hints: [
      "One of these metals is also used in shiny electroplating on bathroom taps.",
      "Rule out copper alloys (brass/bronze) and sacrificial coating metals (zinc/magnesium).",
    ],
    strategy: "Memorise the exact alloying elements of steel, stainless steel, brass, and bronze",
    guideRef: "Alloys, Uses of Metals, and Recycling",
  },
  {
    id: "chem-metals-bm4-17",
    question:
      "How do the properties and uses of mild steel (about 0.25% carbon) compare with those of high-carbon steel (up to about 1.5% carbon)?",
    options: [
      "Mild steel is very hard and brittle for drill bits; high-carbon steel is soft and flexible for wire",
      "Both grades have identical hardness, differing only in whether they are magnetic",
      "Mild steel is softer and easily shaped for car body panels; high-carbon steel is very hard but brittle for cutting tools",
      "Mild steel is completely rust-proof for surgical tools; high-carbon steel dissolves rapidly in water",
    ],
    answerIndex: 2,
    explanation:
      "Adding small amounts of carbon (~0.25%) gives mild steel that is stronger than pure iron yet still malleable enough to press into car body panels, nails, and wire; increasing carbon up to ~1.5% disrupts layer sliding far more strongly, making high-carbon steel very hard (ideal for chisels and drill bits) but brittle. A common trap is reversing the two or confusing mild steel with rust-resistant stainless steel.",
    difficulty: "core",
    hints: [
      "More carbon atoms disrupt the iron lattice more strongly — increasing hardness but reducing flexibility.",
      "Match 'easily pressed into sheets' with car panels and 'very hard edge' with chisels and drill bits.",
    ],
    strategy: "Link increasing carbon percentage to increasing hardness and brittleness in steel",
    guideRef: "Alloys, Uses of Metals, and Recycling",
  },
  {
    id: "chem-metals-bm4-18",
    question:
      "Why is copper chosen for hot- and cold-water plumbing pipes in houses?",
    options: [
      "It is malleable, ductile, and does not react with water because it lies below hydrogen",
      "It has a lower density than aluminium and forms a flaky protective rust layer",
      "It is harder than high-carbon steel and attracts limescale magnetically",
      "It reacts slowly with cold water to seal any small leaks with copper hydroxide",
    ],
    answerIndex: 0,
    explanation:
      "Copper is malleable and ductile (easily shaped into pipes and bends) and sits below hydrogen in the reactivity series, so it does not react with cold or hot water. A common student error is confusing copper's properties with aluminium's low density or forgetting that copper does not react with water.",
    difficulty: "core",
    hints: [
      "A plumbing pipe must be easy to bend into shape AND must not corrode in contact with water.",
      "Check where copper sits in the reactivity series regarding reactions with water.",
    ],
    strategy: "Link each metal's practical use to specific chemical and physical properties",
    guideRef: "Alloys, Uses of Metals, and Recycling",
  },
  {
    id: "chem-metals-bm4-19",
    question:
      "A food can is made of tin-plated steel, while a roofing sheet is made of galvanised (zinc-coated) steel. Tin is LESS reactive than iron, whereas zinc is MORE reactive than iron. If both coatings are deeply scratched in damp air, what happens?",
    options: [
      "Neither sheet rusts because both tin and zinc continue to provide sacrificial protection when scratched",
      "The galvanised sheet rusts rapidly while the tin-plated steel stays protected by the unreactive tin",
      "Both sheets rust at the exact same speed because both physical barriers have been broken equally",
      "Tin-plated steel rusts faster as iron oxidises first, whereas zinc sacrifices itself to protect the steel",
    ],
    answerIndex: 3,
    explanation:
      "Tin-plating is purely a barrier method: once scratched, iron is MORE reactive than tin, so iron oxidises preferentially and rusts even faster. By contrast, zinc is MORE reactive than iron, so even when scratched the zinc oxidises preferentially (sacrificial protection) and protects the exposed steel. Students often fall into the trap of assuming all metal coatings protect scratched steel equally.",
    difficulty: "challenge",
    hints: [
      "When two different metals touch in damp air, the MORE reactive metal oxidises preferentially.",
      "Compare the reactivity of iron against tin, and then iron against zinc.",
    ],
    strategy: "Compare coating metal vs iron on the reactivity series to predict scratched behaviour",
    guideRef: "Rusting of Iron and Prevention",
  },
  {
    id: "chem-metals-bm4-20",
    question:
      "Steel is the most widely recycled metal in the world. Which physical property of iron makes sorting scrap steel from mixed household waste especially quick and inexpensive?",
    options: [
      "Steel floats on water while aluminium and glass sink to the bottom",
      "Steel is magnetic, so powerful magnets can separate it easily from non-magnetic waste",
      "Steel melts at a lower temperature than plastics, so it drains out on gentle warming",
      "Steel dissolves in dilute acid washes while aluminium and copper remain intact",
    ],
    answerIndex: 1,
    explanation:
      "Iron (the main component of steel) is magnetic, allowing large electromagnets at recycling centres to lift steel cans and scrap effortlessly out of mixed waste containing non-magnetic aluminium, copper, glass, and plastic. Students sometimes wrongly believe all metals are magnetic and forget that aluminium and copper are non-magnetic.",
    difficulty: "challenge",
    hints: [
      "Think of a distinctive physical property of iron also used in electromagnets and transformers.",
      "Remember that aluminium and copper are NOT attracted by a magnet.",
    ],
    strategy: "Connect iron's magnetic property to industrial recycling separation",
    guideRef: "Alloys, Uses of Metals, and Recycling",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-metals-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Mixed exam-style applications across metallic structure, reactivity, displacement, extraction, rusting, and alloys.",
    questions: [
      {
        id: "chem-metals-bm5-01",
        question:
          "Why does a metal saucepan base conduct heat from a stove much faster than a wooden or plastic handle?",
        options: [
          "Positive metal ions travel freely from the hot base all the way up to the cool rim",
          "Metal atoms are spaced much further apart, letting heat waves pass unimpeded",
          "Delocalised electrons move freely through the metallic lattice, carrying kinetic energy rapidly",
          "Metals undergo exothermic oxidation whenever they are warmed on a stove",
        ],
        answerIndex: 2,
        explanation:
          "Metals are excellent thermal conductors because their delocalised electrons absorb kinetic energy at the hot end and move rapidly throughout the giant metallic lattice, transferring energy swiftly by collisions. A frequent misconception is claiming that the positive metal ions themselves migrate through the solid, when the ions only vibrate in fixed lattice positions.",
        difficulty: "core",
        hints: [
          "The same mobile particles responsible for electrical conductivity also drive fast thermal conduction.",
          "In a solid metallic lattice, positive ions vibrate in place — they do not travel across the metal.",
        ],
        strategy: "Attribute both electrical and thermal conductivity in metals to delocalised electrons",
        guideRef: "Physical Properties of Metals",
      },
      {
        id: "chem-metals-bm5-02",
        question:
          "When a block of sodium is freshly sliced with a knife, the newly exposed surface shines brightly, but within seconds in air it turns dull grey. What explains both observations?",
        options: [
          "Delocalised electrons reflect light to give lustre; surface reaction with oxygen in air then tarnishes it",
          "Sodium melts instantly when cut to form a mirror; cooling then cracks the smooth surface",
          "Fresh sodium emits visible light chemically; the glow stops once nitrogen coats the metal",
          "Regular crystal facets sparkle when cut; moisture dissolves the outer delocalised electrons",
        ],
        answerIndex: 0,
        explanation:
          "Freshly cut metals display a shiny lustre because free (delocalised) electrons reflect light across the visible spectrum, while exposure to air causes rapid tarnishing as reactive sodium combines with oxygen to form dull surface sodium oxide (`4Na + O₂ → 2Na₂O`). Students often confuse tarnishing with melting or assume the dull grey layer is dirt rather than an oxide formed by reaction with air.",
        difficulty: "core",
        hints: [
          "Recall why freshly cut metals look shiny in terms of their electron sea.",
          "Sodium is near the top of the reactivity series — what gas in air reacts immediately with its surface?",
        ],
        strategy: "Pair metallic lustre (free electrons) with tarnishing (surface oxidation)",
        guideRef: "Physical Properties of Metals",
      },
      {
        id: "chem-metals-bm5-03",
        question:
          "Which distinctive physical property of metals makes alloys such as bronze and brass ideal for constructing church bells and musical cymbals?",
        options: ["High ductility", "High magnetism", "Low density", "Sonority"],
        answerIndex: 3,
        explanation:
          "Sonority is the property of producing a clear ringing sound when struck, which is characteristic of metals and makes bronze and brass prized for bells and musical instruments. Students sometimes guess ductility (drawing into wires) or magnetism (bronze and brass are non-magnetic copper alloys).",
        difficulty: "warmup",
        hints: [
          "Think about the specific term that describes ringing clearly when struck.",
          "The word shares its Latin root with 'sound' and 'sonic'.",
        ],
        strategy: "Match everyday acoustic uses to the physical property of sonority",
        guideRef: "Physical Properties of Metals",
      },
      {
        id: "chem-metals-bm5-04",
        question:
          "A pea-sized piece of sodium dropped onto cold water floats on the surface and quickly melts into a shiny silvery ball while fizzing. Which two properties of sodium explain floating and melting?",
        options: [
          "Higher density than water and an endothermic reaction with water",
          "Lower density than water and a low melting point exceeded by the exothermic reaction",
          "High surface tension and an unusually high melting point above 1000 °C",
          "Magnetic repulsion from water molecules and instant boiling of the sodium metal",
        ],
        answerIndex: 1,
        explanation:
          "Sodium is an exception to typical metals: it has a lower density than water (so it floats) and a relatively low melting point, so the heat released by the exothermic reaction melts it into a silvery ball. A common mistake is thinking all metals sink because most metals are dense, or forgetting that the reaction itself supplies the heat that melts the sodium.",
        difficulty: "core",
        hints: [
          "What must be true about a solid's density for it to float on water?",
          "Why does a solid turn into a liquid ball during a vigorous chemical reaction?",
        ],
        strategy: "Infer physical properties directly from experimental observations",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm5-05",
        question:
          "Which balanced symbol equation correctly represents sodium reacting with oxygen gas to form solid sodium oxide?",
        options: [
          "2Na(s) + O₂(g) → 2NaO(s)",
          "Na(s) + O₂(g) → NaO₂(s)",
          "4Na(s) + O₂(g) → 2Na₂O(s)",
          "2Na(s) + O(g) → Na₂O(s)",
        ],
        answerIndex: 2,
        explanation:
          "Sodium forms `Na⁺` ions and oxygen forms `O²⁻` ions, so sodium oxide has the formula `Na₂O`; balancing with diatomic `O₂` gives `4Na(s) + O₂(g) → 2Na₂O(s)` (4 Na and 2 O on each side). Students frequently slip into writing `NaO` by copying `MgO` without checking ionic charges, or writing monatomic `O` instead of `O₂`.",
        difficulty: "core",
        hints: [
          "Sodium is in Group 1 (Na⁺) and oxygen is in Group 6 (O²⁻) — deduce the formula of sodium oxide first.",
          "Oxygen gas is diatomic (O₂), so you need 2 formula units of Na₂O to balance the oxygen atoms.",
        ],
        strategy: "Determine exact ionic formulas before balancing diatomic reactants",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm5-06",
        question:
          "In a horizontal test tube, zinc granules are heated strongly as steam passes over them from wet mineral wool. Which balanced equation shows the reaction occurring?",
        options: [
          "Zn(s) + H₂O(g) → ZnO(s) + H₂(g)",
          "Zn(s) + 2H₂O(g) → Zn(OH)₂(s) + H₂(g)",
          "2Zn(s) + H₂O(g) → Zn₂O(s) + H₂(g)",
          "Zn(s) + H₂O(g) → ZnH₂(s) + O₂(g)",
        ],
        answerIndex: 0,
        explanation:
          "Metals reacting with steam produce a metal oxide and hydrogen gas; since zinc forms `Zn²⁺` ions, zinc oxide is `ZnO`, giving the balanced equation `Zn(s) + H₂O(g) → ZnO(s) + H₂(g)`. A classic exam trap is writing the hydroxide `Zn(OH)₂` (hydroxides form in cold-water reactions, such as those of K, Na, Li and Ca) or writing an incorrect formula like `Zn₂O`.",
        difficulty: "core",
        hints: [
          "Recall the rule: metal + steam → metal oxide + hydrogen.",
          "Zinc forms Zn²⁺ ions, so zinc oxide has the formula ZnO.",
        ],
        strategy: "Use steam-reaction product rules and Zn²⁺ charge to check the equation",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm5-07",
        question:
          "Aluminium sits above zinc and iron in the reactivity series, yet when a strip of unpolished aluminium foil is placed in dilute hydrochloric acid, there is little fizzing at first before vigorous bubbling suddenly begins. What explains this delay?",
        options: [
          "Aluminium has to warm up to its melting point before it can displace hydrogen",
          "A thin, tough layer of aluminium oxide (Al₂O₃) initially blocks the acid until it dissolves",
          "Hydrochloric acid must first react with air to form a stronger acid before attacking aluminium",
          "Aluminium sits below hydrogen until its outer electrons are excited by light",
        ],
        answerIndex: 1,
        explanation:
          "Aluminium instantly forms a tough, impermeable surface film of aluminium oxide (`Al₂O₃`) in air; the dilute acid reacts slowly with this protective oxide layer first, and once the underlying aluminium metal is exposed, vigorous fizzing begins. Students often misinterpret the initial lack of fizzing as evidence that aluminium belongs below zinc in the reactivity series.",
        difficulty: "core",
        hints: [
          "Remember why aluminium drink cans do not corrode despite aluminium's high reactivity.",
          "What surface layer sits between the acid and the pure aluminium metal at the start?",
        ],
        strategy: "Explain apparent low reactivity of aluminium using its passivating Al₂O₃ coating",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm5-08",
        question:
          "A student drops a strip of magnesium ribbon into dilute hydrochloric acid and tests the gas evolved with a lit splint. Which balanced equation and gas-test result are both correct?",
        options: [
          "Mg(s) + HCl(aq) → MgCl(aq) + H(g); the gas relights a glowing splint",
          "Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g); the gas turns limewater milky",
          "2Mg(s) + 2HCl(aq) → 2MgCl(aq) + H₂(g); the gas bleaches damp litmus paper",
          "Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g); the gas burns with a squeaky pop",
        ],
        answerIndex: 3,
        explanation:
          "Magnesium forms `Mg²⁺` ions, so magnesium chloride is `MgCl₂`, giving `Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)`, and hydrogen gas burns with a squeaky pop when tested with a lit splint. Common errors include writing `MgCl` instead of `MgCl₂` or confusing the hydrogen pop test with the tests for oxygen (relights glowing splint) or carbon dioxide (turns limewater milky).",
        difficulty: "core",
        hints: [
          "Magnesium is in Group 2 (Mg²⁺) and chloride is Cl⁻, so check the formula of magnesium chloride.",
          "Metal + dilute acid produces hydrogen gas — recall its standard laboratory test.",
        ],
        strategy: "Verify both the balanced salt equation and the diagnostic gas test",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm5-09",
        question:
          "0.10 mol of zinc reacts completely with excess dilute sulfuric acid: Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g). Given Ar: Zn = 65, S = 32, O = 16, what maximum mass of anhydrous zinc sulfate (ZnSO₄) is formed?",
        options: ["16.1 g", "6.5 g", "9.7 g", "32.2 g"],
        answerIndex: 0,
        explanation:
          "The mole ratio of `Zn` to `ZnSO₄` is 1 : 1, so 0.10 mol of zinc forms 0.10 mol of `ZnSO₄`. The relative formula mass is `Mr(ZnSO₄) = 65 + 32 + (4 × 16) = 161`, giving `0.10 × 161 = 16.1 g`. Common calculation traps include forgetting the four oxygen atoms (`65 + 32 = 97 → 9.7 g`), computing only the mass of zinc (`6.5 g`), or doubling the answer by mistake (`32.2 g`).",
        difficulty: "challenge",
        hints: [
          "Use the balanced equation to find how many moles of ZnSO₄ form from 0.10 mol of Zn.",
          "Calculate Mr(ZnSO₄) = 65 + 32 + (4 × 16), then multiply by the moles.",
        ],
        strategy: "Follow moles → ratio → Mr → mass carefully, checking subscript counts",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm5-10",
        question:
          "A piece of clean magnesium ribbon is added to pale green aqueous iron(II) sulfate, FeSO₄(aq). Which observation is expected?",
        options: [
          "No reaction occurs because magnesium cannot displace a transition metal",
          "The pale green solution turns bright blue and reddish-brown copper forms",
          "The pale green colour fades to colourless and a dark grey iron deposit forms",
          "A white precipitate of magnesium sulfate drops out while yellow chlorine gas bubbles off",
        ],
        answerIndex: 2,
        explanation:
          "Magnesium is above iron in the reactivity series, so it displaces iron: `Mg(s) + FeSO₄(aq) → MgSO₄(aq) + Fe(s)`. Removing pale green `Fe²⁺(aq)` ions leaves colourless `Mg²⁺(aq)` solution while grey iron metal deposits on the ribbon. A frequent error is memorising only the blue-to-colourless `CuSO₄` observation and applying 'blue' or 'reddish-brown' to every displacement reaction.",
        difficulty: "core",
        hints: [
          "Check whether magnesium sits above or below iron in the reactivity series.",
          "Pale green Fe²⁺ ions are replaced in solution by colourless Mg²⁺ ions, and iron metal is grey.",
        ],
        strategy: "Match solution and deposit colours to the specific metal ions in the question",
        guideRef: "Displacement Reactions and Links to Extraction",
      },
      {
        id: "chem-metals-bm5-11",
        question:
          "In the displacement reaction Mg(s) + CuCl₂(aq) → MgCl₂(aq) + Cu(s), which species acts as the OXIDISING agent?",
        options: [
          "Mg(s), because magnesium atoms lose two electrons and are oxidised to Mg²⁺",
          "Cl⁻(aq), because chloride ions remain unchanged in aqueous solution throughout",
          "Mg²⁺(aq), because magnesium ions carry a positive charge after the reaction ends",
          "Cu²⁺(aq), because copper(II) ions accept electrons from Mg and are reduced to Cu",
        ],
        answerIndex: 3,
        explanation:
          "An oxidising agent causes another substance to be oxidised by accepting electrons from it, and is itself reduced. Here, `Cu²⁺(aq)` takes two electrons from magnesium (`Mg → Mg²⁺ + 2e⁻`, oxidation) and is itself reduced (`Cu²⁺ + 2e⁻ → Cu`). Students very often fall into the trap of naming `Mg(s)` as the oxidising agent because magnesium is the species that gets oxidised.",
        difficulty: "core",
        hints: [
          "An oxidising agent causes ANOTHER species to lose electrons — so the oxidising agent itself GAINS electrons.",
          "Identify which reactant gains electrons during `Mg + Cu²⁺ → Mg²⁺ + Cu`.",
        ],
        strategy: "Remember: oxidising agent = electron acceptor (is itself reduced)",
        guideRef: "Displacement Reactions and Links to Extraction",
      },
      {
        id: "chem-metals-bm5-12",
        question:
          "Heating copper(II) oxide with powdered carbon produces copper metal and carbon dioxide (2CuO + C → 2Cu + CO₂), whereas heating magnesium oxide with carbon produces no reaction. Why?",
        options: [
          "Copper(II) oxide is an unstable liquid, whereas magnesium oxide is a gaseous compound",
          "Carbon sits above copper in the reactivity series so it can displace copper, but sits below magnesium",
          "Magnesium oxide is not an oxide of a metal, so carbon cannot remove oxygen from it",
          "Carbon only reacts with black solids and cannot react with white powders like MgO",
        ],
        answerIndex: 1,
        explanation:
          "In the reactivity series `Mg > Al > (C) > Zn > Fe > Cu`, carbon is more reactive than copper so it removes oxygen from `CuO`, but carbon is less reactive than magnesium so it cannot reduce the far more stable `MgO`. A common trap is attributing the difference to physical colour or state rather than relative reactivity to carbon.",
        difficulty: "core",
        hints: [
          "Locate magnesium, carbon, and copper on the reactivity series ladder.",
          "Carbon can only displace metals that lie BELOW carbon in the series.",
        ],
        strategy: "Treat carbon as a reference rung on the reactivity series when comparing oxide reductions",
        guideRef: "Displacement Reactions and Links to Extraction",
      },
      {
        id: "chem-metals-bm5-13",
        question:
          "Limestone (calcium carbonate) is heated strongly inside the blast furnace to produce the calcium oxide needed to remove silica impurities. Which balanced equation shows this thermal decomposition?",
        options: [
          "CaCO₃(s) → CaO(s) + CO₂(g)",
          "CaCO₃(s) + C(s) → CaO(s) + 2CO(g)",
          "CaCO₃(s) → Ca(s) + CO₂(g) + O(g)",
          "2CaCO₃(s) + O₂(g) → 2CaO(s) + 2CO₂(g)",
        ],
        answerIndex: 0,
        explanation:
          "Thermal decomposition breaks a single compound down using heat alone: `CaCO₃(s) → CaO(s) + CO₂(g)` (1 Ca, 1 C, and 3 O on each side). Students sometimes mistakenly add oxygen or carbon as a reactant on the left-hand side, forgetting that thermal decomposition involves only one reactant breaking apart.",
        difficulty: "core",
        hints: [
          "Thermal decomposition has only ONE reactant breaking down when heated.",
          "Count Ca, C, and O atoms on both sides to verify the balance.",
        ],
        strategy: "Recognise thermal decomposition as a single reactant splitting into simpler products",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm5-14",
        question:
          "Coke (carbon) is one of the solid raw materials added to the blast furnace. Which two roles does coke perform during iron extraction?",
        options: [
          "It neutralises silica into slag and lowers the melting point of iron ore like cryolite",
          "It acts as the cathode lining and absorbs excess nitrogen from the hot air blast",
          "It burns exothermically to heat the furnace and reacts with CO₂ to generate the reducing agent CO",
          "It cools the molten iron at the base and alloys with calcium to make stainless steel",
        ],
        answerIndex: 2,
        explanation:
          "Coke serves two crucial roles in the blast furnace: first it burns in the hot air blast (`C + O₂ → CO₂`) releasing heat to maintain the high furnace temperature, and second it reduces carbon dioxide higher up (`CO₂ + C → 2CO`) to generate carbon monoxide, the main reducing agent. A common trap is mixing up coke's role with limestone's role (forming slag) or cryolite's role in aluminium extraction.",
        difficulty: "core",
        hints: [
          "Recall the two blast-furnace equations that contain solid carbon `C`.",
          "One reaction releases heat at the bottom; the other creates the key reducing gas.",
        ],
        strategy: "Separate the exact functions of coke, limestone, haematite, and hot air",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm5-15",
        question:
          "In an industrial electrolysis cell extracting aluminium from molten Al₂O₃, which part acts as the cathode and where does the molten aluminium collect?",
        options: [
          "The hanging graphite blocks are the cathode, and aluminium floats on top as a light foam",
          "The graphite lining of the steel tank is the cathode, and molten aluminium sinks to the bottom",
          "The cryolite solvent acts as the cathode, and aluminium escapes as a hot vapour from the top",
          "The oxygen gas stream acts as the cathode, and solid aluminium powder coats the upper walls",
        ],
        answerIndex: 1,
        explanation:
          "In the aluminium electrolysis cell, the steel tank is lined with graphite to form the negative cathode (`Al³⁺ + 3e⁻ → Al`), while hanging graphite blocks act as the positive anodes; denser molten aluminium collects at the bottom of the tank and is siphoned or tapped off. Students frequently swap the cathode and anodes, assuming the suspended carbon blocks are the cathode.",
        difficulty: "core",
        hints: [
          "The hanging graphite blocks are the positive anodes that burn away in oxygen.",
          "Think about the tank lining and whether liquid aluminium is denser than molten cryolite/alumina.",
        ],
        strategy: "Map the geometry of the aluminium cell: hanging anodes, graphite-lined tank cathode",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm5-16",
        question:
          "Aluminium is extracted from purified aluminium oxide according to 2Al₂O₃ → 4Al + 3O₂. Given Ar: Al = 27 and O = 16, what is the maximum mass of aluminium obtainable from 510 tonnes of pure Al₂O₃?",
        options: ["135 tonnes", "240 tonnes", "340 tonnes", "270 tonnes"],
        answerIndex: 3,
        explanation:
          "First find `Mr(Al₂O₃) = (2 × 27) + (3 × 16) = 54 + 48 = 102`. Therefore every 102 tonnes of `Al₂O₃` yields `2 × 27 = 54` tonnes of aluminium. Since `510 / 102 = 5`, the maximum mass of aluminium is `5 × 54 = 270` tonnes. Two classic traps are forgetting the subscript 2 in `Al₂` (`5 × 27 = 135` tonnes) or calculating the mass of oxygen instead (`5 × 48 = 240` tonnes).",
        difficulty: "challenge",
        hints: [
          "Calculate Mr(Al₂O₃) = (2 × 27) + (3 × 16) = 102.",
          "Find what fraction of Al₂O₃'s mass is aluminium (54 out of 102), then multiply by 510 tonnes.",
        ],
        strategy: "Use mass-proportion (mass of metal in 1 formula unit ÷ Mr) × total ore mass",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm5-17",
        question:
          "Engineers wish to protect a buried steel pipeline from rusting using sacrificial protection. Which metal block should be connected to the steel pipeline?",
        options: [
          "Copper, because it sits below hydrogen and resists corrosion in wet soil",
          "Potassium, because it sits at the top of the series and loses electrons fast",
          "Magnesium, because it sits above iron without reacting violently with water",
          "Silver, because it conducts electric current better than iron in damp ground",
        ],
        answerIndex: 2,
        explanation:
          "Sacrificial protection requires a metal above iron in the reactivity series — specifically magnesium or zinc — so it oxidises preferentially to protect the steel. Copper and silver are below iron and would accelerate steel rusting instead, while potassium is a classic trap: although it is above iron, it reacts far too violently and dangerously with water to be used in soil or sea water.",
        difficulty: "core",
        hints: [
          "A sacrificial metal must be MORE reactive than iron so it corrodes first.",
          "Among metals above iron, reject any that react explosively with cold water.",
        ],
        strategy: "Select sacrificial metals that sit above Fe without being dangerously water-reactive",
        guideRef: "Rusting of Iron and Prevention",
      },
      {
        id: "chem-metals-bm5-18",
        question:
          "Bicycle chains and steel gear wheels are protected from rusting by oiling or greasing rather than painting. Why is oil or grease better suited to these components?",
        options: [
          "Oil provides sacrificial protection by oxidising preferentially instead of iron",
          "Oil excludes air and water while lubricating moving parts that would quickly scrape paint off",
          "Oil converts the outer iron surface permanently into rust-proof stainless steel",
          "Oil reacts with oxygen in air to generate a hard, brittle ceramic coating",
        ],
        answerIndex: 1,
        explanation:
          "Oiling and greasing act as a physical barrier that excludes water and oxygen while simultaneously reducing friction between moving metal parts, whereas paint would quickly flake or rub off moving gears and chains. A common misconception is confusing oiling (a barrier method) with sacrificial protection or alloying.",
        difficulty: "core",
        hints: [
          "What would happen to a rigid coat of paint on the teeth of moving bicycle gears?",
          "Oil acts as a barrier against air and water and serves a second mechanical purpose.",
        ],
        strategy: "Match barrier methods to the mechanical conditions of the object being protected",
        guideRef: "Rusting of Iron and Prevention",
      },
      {
        id: "chem-metals-bm5-19",
        question:
          "Steel is made from iron and carbon, yet chemists classify steel as a mixture (alloy) rather than a chemical compound. Why?",
        options: [
          "Its composition can be varied over a range (e.g. 0.1–1.5% carbon) rather than having a fixed chemical ratio",
          "Iron and carbon are both non-metals, and non-metals can never form chemical compounds together",
          "Steel is made by melting solids together, and melting can never produce a chemical compound",
          "The carbon floats as an unmixed powder layer sitting loosely on top of the iron",
        ],
        answerIndex: 0,
        explanation:
          "A chemical compound has elements chemically combined in fixed, definite proportions, whereas an alloy is a mixture whose composition can be adjusted (for example, ~0.25% carbon for mild steel up to ~1.5% carbon for high-carbon steel) to tailor hardness and flexibility. Students sometimes wrongly assume that melting elements together cannot produce a compound, or that mixtures must look visibly separate.",
        difficulty: "core",
        hints: [
          "Compare the defining rule of a compound (fixed formula/ratio) with how different grades of steel are made.",
          "Think about mild steel (~0.25% C) versus high-carbon steel (~1.5% C).",
        ],
        strategy: "Use variable composition to distinguish alloys (mixtures) from compounds",
        guideRef: "Alloys, Uses of Metals, and Recycling",
      },
      {
        id: "chem-metals-bm5-20",
        question:
          "Overhead electricity transmission cables consist of outer strands of aluminium wrapped around a central steel core. Why is the steel core included?",
        options: [
          "Steel conducts electricity much better than aluminium so it carries most of the current",
          "Steel lowers the overall density of the cable so it weighs less between pylons",
          "Steel melts faster in lightning strikes, safely disconnecting the power grid",
          "Steel provides high tensile strength so the lightweight aluminium cable does not snap under tension",
        ],
        answerIndex: 3,
        explanation:
          "Aluminium is chosen for overhead cables because of its low density and good electrical conductivity, while the inner steel core supplies extra strength so the heavy spans hanging between tall pylons do not stretch or snap. Students often fall into the trap of assuming steel is added to improve conductivity or reduce density — in fact steel is denser and a poorer electrical conductor than aluminium.",
        difficulty: "core",
        hints: [
          "Aluminium is lightweight and conducts electricity well, but pure aluminium is relatively soft.",
          "What mechanical force pulls on long cables suspended between distant pylons?",
        ],
        strategy: "Identify the complementary role of each material in a composite engineering use",
        guideRef: "Alloys, Uses of Metals, and Recycling",
      },
    ],
  },
  {
    id: "chem-metals-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Higher-tier reasoning, calculations, experimental design, and synthesis across all Metals subtopics.",
    questions: [
      {
        id: "chem-metals-bm6-01",
        question:
          "Sodium is soft enough to slice with a knife and floats on water, whereas copper is hard and dense. Which statement accurately compares their structure and bonding?",
        options: [
          "Copper has a giant metallic lattice, whereas sodium consists of simple covalent molecules",
          "Both have giant metallic lattices with delocalised electrons, but sodium is an exception to high density and hardness",
          "Sodium conducts electricity via moving ions only, whereas copper conducts via delocalised electrons",
          "Copper has stronger ionic bonds between opposite charges, whereas sodium has no bonding at all",
        ],
        answerIndex: 1,
        explanation:
          "Both sodium and copper are metals with giant metallic structures of positive ions surrounded by delocalised electrons, so both conduct heat and electricity well; sodium (like potassium) is simply a notable exception to the typical metallic properties of high density, hardness, and high melting point. A common misconception is assuming soft, low-density metals like sodium must be non-metallic or molecular.",
        difficulty: "core",
        hints: [
          "Is sodium still a metal with metallic bonding despite being soft and low-density?",
          "Recall which typical metallic properties sodium and potassium are exceptions to.",
        ],
        strategy: "Separate universal metallic bonding features from typical-trend exceptions",
        guideRef: "Physical Properties of Metals",
      },
      {
        id: "chem-metals-bm6-02",
        question:
          "At the atomic level, what fundamentally explains why potassium is placed much higher than zinc in the reactivity series?",
        options: [
          "Potassium atoms have more protons in their nuclei than zinc atoms do",
          "Potassium atoms gain electrons much more readily than zinc atoms to form negative ions",
          "Potassium forms stronger covalent bonds with oxygen than zinc forms",
          "Potassium atoms lose outer electrons more readily than zinc atoms to form positive ions",
        ],
        answerIndex: 3,
        explanation:
          "Metal reactivity measures how readily a metal atom loses outer electron(s) to form a positive ion (oxidation). Potassium loses its single outer electron far more easily than zinc loses its two outer electrons, making potassium much more reactive. Students frequently fall into the trap of saying reactive metals gain electrons easily (that applies to reactive non-metals like fluorine, not metals).",
        difficulty: "core",
        hints: [
          "Do metals form positive ions or negative ions when they react?",
          "Higher metal reactivity means losing outer electron(s) more easily.",
        ],
        strategy: "Define metal reactivity in terms of ease of electron loss to form cations",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm6-03",
        question:
          "Equal surface areas of four metals P, Q, R, and S are placed into separate equal volumes of dilute hydrochloric acid starting at 20 °C. The maximum temperatures reached are: P = 20 °C, Q = 34 °C, R = 25 °C, S = 49 °C. Which statement is correct?",
        options: [
          "The decreasing order of reactivity is S > Q > R > P, and metal P lies below hydrogen",
          "The decreasing order of reactivity is P > R > Q > S, and metal S lies below hydrogen",
          "The decreasing order of reactivity is S > Q > R > P, and all four metals lie above hydrogen",
          "The decreasing order of reactivity is Q > S > R > P, and metal R reacts most violently",
        ],
        answerIndex: 0,
        explanation:
          "Because metal + dilute acid is exothermic, a larger temperature rise signals a faster, more reactive metal: S (+29 °C) > Q (+14 °C) > R (+5 °C) > P (0 °C). Since P caused zero temperature rise (no reaction with dilute HCl), P sits below hydrogen in the reactivity series. A subtle exam trap is ranking `S > Q > R > P` correctly yet claiming all four lie above hydrogen, overlooking that P stayed at 20 °C.",
        difficulty: "challenge",
        hints: [
          "Calculate the temperature rise (final − 20 °C) for each of the four metals.",
          "What does a temperature rise of 0 °C in dilute HCl tell you about metal P's position relative to hydrogen?",
        ],
        strategy: "Compute temperature changes and check for zero-change (unreactive) entries",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm6-04",
        question:
          "How is the thermal and chemical stability of a metal's oxide linked to the metal's position in the reactivity series?",
        options: [
          "More reactive metals form less stable oxides that break down easily on gentle warming",
          "Oxide stability is identical for every metal and depends only on the oxygen pressure",
          "More reactive metals form more stable oxides that are harder to reduce back to the metal",
          "Only metals below hydrogen form stable oxides; metals above carbon cannot form oxides",
        ],
        answerIndex: 2,
        explanation:
          "The higher a metal sits in the reactivity series, the more strongly it bonds with oxygen and the more stable its oxide is — which is precisely why oxides of metals above carbon (like `Al₂O₃` and `MgO`) cannot be reduced by carbon and require electrolysis. Students often get this backwards, thinking 'more reactive metal' must mean 'more reactive (less stable) compound'.",
        difficulty: "challenge",
        hints: [
          "Think about why sodium and aluminium are the hardest metals to extract from their ores.",
          "A reactive element reacts vigorously BECAUSE its resulting compound is very stable.",
        ],
        strategy: "Link high element reactivity to high compound stability (harder extraction)",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm6-05",
        question:
          "6.35 g of copper powder is heated strongly in excess oxygen until completely converted to copper(II) oxide: 2Cu(s) + O₂(g) → 2CuO(s). Given Ar: Cu = 63.5 and O = 16, what mass of copper(II) oxide is produced?",
        options: ["4.75 g", "7.95 g", "9.55 g", "15.90 g"],
        answerIndex: 1,
        explanation:
          "Moles of copper = `6.35 / 63.5 = 0.10 mol`. From the 2 : 2 (i.e. 1 : 1) ratio, `0.10 mol` of `CuO` is formed. Since `Mr(CuO) = 63.5 + 16 = 79.5`, the mass of `CuO` is `0.10 × 79.5 = 7.95 g`. Common calculation traps are adding a full `O₂` molecule (`3.20 g` → `9.55 g`), doubling `7.95 g` because of the coefficient 2 in `2CuO` (`15.90 g`), or subtracting the oxygen mass (`4.75 g`).",
        difficulty: "challenge",
        hints: [
          "First find moles of copper: mass ÷ Ar(Cu) = 6.35 ÷ 63.5.",
          "Note that 2 mol Cu produces 2 mol CuO (a 1 : 1 ratio), and Mr(CuO) = 63.5 + 16.",
        ],
        strategy: "Convert mass to moles, apply the simplified 1:1 ratio, then multiply by Mr(CuO)",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm6-06",
        question:
          "An unknown metal X shows four laboratory results: (1) no reaction with cold water, (2) reacts slowly with steam, (3) fizzes gently in dilute hydrochloric acid, and (4) is displaced from its sulfate solution by zinc. Which metal matches X?",
        options: ["Calcium", "Magnesium", "Copper", "Iron"],
        answerIndex: 3,
        explanation:
          "Result (3) places X above hydrogen (ruling out copper); result (1) places X below calcium (ruling out calcium); result (4) shows zinc displaces X, placing X below zinc (ruling out magnesium). Iron lies between zinc and hydrogen (`Zn > Fe > H`), reacts with steam and gently with dilute HCl, and matches all four clues.",
        difficulty: "challenge",
        hints: [
          "Use each clue to eliminate metals on the ladder: K, Na, Li, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au.",
          "Fizzes in dilute HCl means above H; displaced by zinc means below Zn.",
        ],
        strategy: "Bracket the unknown metal using upper and lower reactivity boundaries",
        guideRef: "The Reactivity Series",
      },
      {
        id: "chem-metals-bm6-07",
        question:
          "Why does adding clean copper turnings to pale green iron(II) sulfate solution cause NO change in colour and NO temperature rise?",
        options: [
          "Copper turns instantly into an insoluble oxide coat whenever placed in water",
          "Iron(II) sulfate is a covalent liquid that contains no Fe²⁺ ions to displace",
          "Copper lies below iron in the reactivity series, so copper atoms cannot reduce Fe²⁺ ions",
          "Sulfate ions react preferentially with copper to stop any metal displacement",
        ],
        answerIndex: 2,
        explanation:
          "Because copper is less reactive than iron, copper atoms hold onto their electrons more tightly than iron does and cannot donate electrons to reduce `Fe²⁺` ions to iron metal, so no reaction happens. Students sometimes mistakenly invoke an oxide coating (like aluminium's `Al₂O₃`) or claim sulfate ions block the reaction.",
        difficulty: "core",
        hints: [
          "Compare copper and iron on the reactivity series.",
          "Remember that displacement requires the added metal to donate electrons to the dissolved metal ion.",
        ],
        strategy: "Explain non-reactions by comparing electron-donating tendency on the series",
        guideRef: "Displacement Reactions and Links to Extraction",
      },
      {
        id: "chem-metals-bm6-08",
        question:
          "Once its surface oxide layer is removed, aluminium displaces copper from aqueous copper(II) sulfate. Which balanced ionic equation correctly represents this reaction?",
        options: [
          "2Al(s) + 3Cu²⁺(aq) → 2Al³⁺(aq) + 3Cu(s)",
          "Al(s) + Cu²⁺(aq) → Al³⁺(aq) + Cu(s)",
          "3Al(s) + 2Cu²⁺(aq) → 3Al³⁺(aq) + 2Cu(s)",
          "2Al³⁺(aq) + 3Cu(s) → 2Al(s) + 3Cu²⁺(aq)",
        ],
        answerIndex: 0,
        explanation:
          "Each aluminium atom loses 3 electrons (`Al → Al³⁺ + 3e⁻`) while each `Cu²⁺` ion gains 2 electrons (`Cu²⁺ + 2e⁻ → Cu`). Balancing electrons transferred (least common multiple = 6 electrons) requires 2 Al and 3 `Cu²⁺`: `2Al(s) + 3Cu²⁺(aq) → 2Al³⁺(aq) + 3Cu(s)` (+6 net charge on both sides). Students commonly pick `Al + Cu²⁺ → Al³⁺ + Cu`, forgetting that total ionic charge must balance as well as atoms.",
        difficulty: "challenge",
        hints: [
          "Al loses 3 electrons per atom; Cu²⁺ gains 2 electrons per ion — find the lowest common multiple of 3 and 2.",
          "Check that total positive charge on the left equals total positive charge on the right.",
        ],
        strategy: "Equalise electrons lost and gained to balance uneven-charge ionic equations",
        guideRef: "Displacement Reactions and Links to Extraction",
      },
      {
        id: "chem-metals-bm6-09",
        question:
          "0.050 mol of copper reacts completely with excess silver nitrate solution: Cu(s) + 2AgNO₃(aq) → Cu(NO₃)₂(aq) + 2Ag(s). Given Ar: Ag = 108, what mass of silver metal is deposited?",
        options: ["5.4 g", "10.8 g", "2.7 g", "21.6 g"],
        answerIndex: 1,
        explanation:
          "From the balanced equation, 1 mol of `Cu` displaces 2 mol of `Ag`, so `0.050 mol` of `Cu` produces `2 × 0.050 = 0.100 mol` of silver. Multiplying by `Ar(Ag) = 108` gives `0.100 × 108 = 10.8 g`. The biggest trap is forgetting the 1 : 2 stoichiometry and computing `0.050 × 108 = 5.4 g`, or halving instead of doubling (`2.7 g`).",
        difficulty: "challenge",
        hints: [
          "Look closely at the coefficient in front of Ag in the balanced equation.",
          "Multiply the moles of Cu by 2 to get moles of Ag, then multiply by Ar(Ag) = 108.",
        ],
        strategy: "Apply the 1 : 2 stoichiometric ratio before converting moles to mass",
        guideRef: "Displacement Reactions and Links to Extraction",
      },
      {
        id: "chem-metals-bm6-10",
        question:
          "Three metal oxides (MO, NO, and PO) are heated separately with powdered carbon and with powdered iron. MO is reduced by carbon only; NO is reduced by neither carbon nor iron; PO is reduced by both carbon and iron. What is the order of DECREASING reactivity of M, N, and P?",
        options: [
          "P > M > N",
          "M > N > P",
          "N > P > M",
          "N > M > P",
        ],
        answerIndex: 3,
        explanation:
          "Because carbon cannot reduce NO, metal N must lie ABOVE carbon. Because carbon reduces MO but iron cannot, metal M lies BELOW carbon and ABOVE iron (`C > M > Fe`). Because both carbon and iron reduce PO, metal P lies BELOW iron. Combining these gives `N > (C) > M > Fe > P`, so decreasing reactivity is `N > M > P`. A common mistake is thinking the oxide easiest to reduce belongs to the most reactive metal.",
        difficulty: "challenge",
        hints: [
          "If an oxide IS reduced by carbon or iron, that metal sits BELOW the reducing agent.",
          "Place each of M, N, and P relative to carbon and iron on the ladder `above C > C > between C and Fe > Fe > below Fe`.",
        ],
        strategy: "Map oxide-reduction outcomes onto reference rungs (C and Fe) to order reactivity",
        guideRef: "Displacement Reactions and Links to Extraction",
      },
      {
        id: "chem-metals-bm6-11",
        question:
          "In the electrolysis of molten aluminium oxide (cathode: Al³⁺ + 3e⁻ → Al; anode: 2O²⁻ → O₂ + 4e⁻), how many moles of oxygen gas (O₂) are produced at the anode for every 4 moles of aluminium formed at the cathode?",
        options: ["3 moles", "2 moles", "4 moles", "6 moles"],
        answerIndex: 0,
        explanation:
          "Forming 4 moles of aluminium consumes `4 × 3 = 12` moles of electrons at the cathode. The exact same 12 moles of electrons must be released at the anode; since 1 mole of `O₂` releases 4 moles of electrons, `12 ÷ 4 = 3` moles of `O₂` are produced (matching the overall equation `2Al₂O₃ → 4Al + 3O₂`). Students frequently guess 4 moles by assuming a 1 : 1 ratio, or 6 moles by forgetting oxygen is diatomic (`O₂`).",
        difficulty: "challenge",
        hints: [
          "Total electrons gained at the cathode must equal total electrons lost at the anode.",
          "Alternatively, check the balanced overall equation `2Al₂O₃ → 4Al + 3O₂`.",
        ],
        strategy: "Balance electron flow between cathode and anode (or check the overall equation)",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm6-12",
        question:
          "In the blast furnace, iron(III) oxide is reduced according to Fe₂O₃ + 3CO → 2Fe + 3CO₂. Given Ar: Fe = 56 and O = 16, what maximum mass of iron can be extracted from 80 tonnes of pure Fe₂O₃?",
        options: ["28 tonnes", "40 tonnes", "56 tonnes", "112 tonnes"],
        answerIndex: 2,
        explanation:
          "The relative formula mass of `Fe₂O₃` is `(2 × 56) + (3 × 16) = 112 + 48 = 160`, so 160 tonnes of pure `Fe₂O₃` yields 112 tonnes of iron. Since 80 tonnes is exactly half of 160 tonnes, the maximum mass of iron is `112 ÷ 2 = 56` tonnes. Common calculation errors include forgetting the 2 in `Fe₂` (`28` tonnes), halving 80 directly (`40` tonnes), or giving the mass for 160 tonnes instead of 80 tonnes (`112` tonnes).",
        difficulty: "challenge",
        hints: [
          "Calculate Mr(Fe₂O₃) = (2 × 56) + (3 × 16) = 160.",
          "Notice that 80 tonnes is half of 160 tonnes, and each formula unit contains 2 Fe atoms (mass 112).",
        ],
        strategy: "Scale the formula mass proportion (112 Fe per 160 Fe₂O₃) directly to the given tonnage",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm6-13",
        question:
          "A newly discovered metallic element Q reacts violently with cold water to form an alkaline hydroxide solution and hydrogen gas. How would Q have to be extracted industrially from its ore?",
        options: [
          "Collected uncombined as a native metal requiring physical panning and washing only",
          "Heated strongly in a blast furnace with coke and limestone to reduce its oxide",
          "Displaced cleanly from an aqueous chloride solution by adding scrap iron filings",
          "Electrolysed from a molten compound because Q sits above carbon in the series",
        ],
        answerIndex: 3,
        explanation:
          "Violent reaction with cold water places metal Q at the very top of the reactivity series (alongside K, Na, and Ca), well above carbon; its compounds are far too stable for carbon reduction or displacement by iron, so industrial extraction requires electrolysis of a molten compound of Q. Students sometimes choose aqueous displacement or blast-furnace reduction without first locating Q relative to carbon.",
        difficulty: "challenge",
        hints: [
          "Which band of the reactivity series reacts vigorously with cold water?",
          "Is that band above or below carbon, and which extraction method matches that position?",
        ],
        strategy: "Deduce position relative to carbon from reactivity clues, then pick the extraction method",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm6-14",
        question:
          "In the blast furnace reaction Fe₂O₃ + 3CO → 2Fe + 3CO₂, which statement correctly identifies what is oxidised and what is reduced?",
        options: [
          "Iron(III) oxide is oxidised to iron, and carbon monoxide is reduced to carbon dioxide",
          "Carbon monoxide is oxidised to carbon dioxide, and iron(III) oxide is reduced to iron",
          "Both iron(III) oxide and carbon monoxide are reduced because gas is released",
          "Neither substance undergoes redox because only oxygen atoms are rearranged",
        ],
        answerIndex: 1,
        explanation:
          "In terms of oxygen transfer, oxidation is gain of oxygen and reduction is loss of oxygen: carbon monoxide (`CO`) gains oxygen to become `CO₂` (oxidised), while iron(III) oxide (`Fe₂O₃`) loses oxygen to become iron (reduced). A common exam slip is reversing oxidation and reduction or claiming that because oxygen is just moving between compounds, no redox occurred.",
        difficulty: "core",
        hints: [
          "Track which reactant LOSES oxygen (reduction) and which reactant GAINS oxygen (oxidation).",
          "Notice `Fe₂O₃ → Fe` loses O, while `CO → CO₂` gains O.",
        ],
        strategy: "Use oxygen gain/loss cleanly to assign oxidation and reduction in furnace equations",
        guideRef: "Extraction of Metals",
      },
      {
        id: "chem-metals-bm6-15",
        question:
          "Rusting is an electrochemical corrosion process in which iron atoms are oxidised at anodic sites on the metal surface. Which half-equation represents this initial oxidation of iron?",
        options: [
          "Fe → Fe²⁺ + 2e⁻",
          "Fe²⁺ + 2e⁻ → Fe",
          "Fe + 2e⁻ → Fe²⁻",
          "2Fe + O₂ → 2FeO + 4e⁻",
        ],
        answerIndex: 0,
        explanation:
          "At anodic sites on wet iron, iron atoms lose electrons (OIL RIG) to form aqueous iron(II) ions: `Fe → Fe²⁺ + 2e⁻`, which subsequently react with hydroxide ions and oxygen to produce hydrated iron(III) oxide (`Fe₂O₃·xH₂O`). Students often reverse the arrow (`Fe²⁺ + 2e⁻ → Fe`, which is reduction) or wrongly give metal ions a negative charge (`Fe²⁻`).",
        difficulty: "challenge",
        hints: [
          "Oxidation is LOSS of electrons, so the electrons belong on the right-hand side of the arrow.",
          "Iron atoms start neutral (Fe) and form positive cations (Fe²⁺).",
        ],
        strategy: "Write oxidation half-equations with neutral metal losing electrons to form cations",
        guideRef: "Rusting of Iron and Prevention",
      },
      {
        id: "chem-metals-bm6-16",
        question:
          "Four identical iron nails are left for one week in four tubes: Tube 1 has dry air over anhydrous calcium chloride; Tube 2 has boiled distilled water sealed under oil; Tube 3 has tap water open to air; Tube 4 has salty water open to air. Which outcome is predicted?",
        options: [
          "Only Tube 4 rusts because salt is an essential reactant for rusting",
          "Tubes 2, 3, and 4 all rust equally because all three nails are submerged in water",
          "Tubes 1 and 2 show no rust, Tube 3 rusts moderately, and Tube 4 rusts most heavily",
          "Tube 1 and Tube 3 rust because both contain oxygen, while Tubes 2 and 4 stay clean",
        ],
        answerIndex: 2,
        explanation:
          "Tube 1 lacks water (absorbed by anhydrous calcium chloride) and Tube 2 lacks oxygen (removed by boiling and excluded by oil), so neither rusts. Both Tube 3 and Tube 4 have water AND oxygen, so both rust, with Tube 4 rusting most heavily because dissolved salt acts as an electrolyte that speeds up rusting. A frequent trap is predicting that ONLY salty water rusts or that submerged nails in boiled water still rust.",
        difficulty: "challenge",
        hints: [
          "Check each tube for BOTH water and oxygen — rust forms only when both are present.",
          "Between two tubes that both have water and oxygen, remember the electrolyte effect of salt.",
        ],
        strategy: "Audit every tube against a water/oxygen/salt checklist before predicting rust severity",
        guideRef: "Rusting of Iron and Prevention",
      },
      {
        id: "chem-metals-bm6-17",
        question:
          "A boat owner attaches solid copper blocks to a steel ship's hull thinking they will provide sacrificial protection in sea water. Why is this a serious mistake?",
        options: [
          "Copper melts in sea water and poisons the steel alloy",
          "Copper is magnetic and pulls salt ions away from the hull",
          "Copper is far above iron in the series, so it will explode on contact with sea water",
          "Copper is less reactive than iron, so the steel hull will oxidise preferentially and rust faster",
        ],
        answerIndex: 3,
        explanation:
          "Sacrificial protection only works when the attached metal is MORE reactive than iron (such as zinc or magnesium). Because copper sits BELOW iron in the reactivity series, attaching copper to steel makes the iron act as the sacrificial metal instead — causing the steel hull to oxidise preferentially and rust even faster! A common misconception is thinking any corrosion-resistant metal bolted to steel will protect it.",
        difficulty: "challenge",
        hints: [
          "In an electrical pair of two metals in sea water, the MORE reactive metal corrodes first.",
          "Check which of iron and copper sits higher in the reactivity series.",
        ],
        strategy: "Verify the attached metal sits ABOVE iron before approving sacrificial protection",
        guideRef: "Rusting of Iron and Prevention",
      },
      {
        id: "chem-metals-bm6-18",
        question:
          "Aluminium is rolled into thin kitchen foil, shaped into outdoor greenhouse frames, and used in aircraft fuselages. Which set of properties respectively explains these three uses?",
        options: [
          "Malleability for foil, corrosion-resistant oxide layer for greenhouse frames, and low density for aircraft",
          "High density for foil, magnetic attraction for greenhouse frames, and high reactivity for aircraft",
          "Brittleness for foil, electrical conductivity for greenhouse frames, and sonority for aircraft",
          "Low melting point for foil, flaky oxide layer for greenhouse frames, and high density for aircraft",
        ],
        answerIndex: 0,
        explanation:
          "Aluminium's malleability allows it to be rolled into thin kitchen foil; its tough, self-protecting `Al₂O₃` surface layer gives corrosion resistance for outdoor greenhouse frames; and its low density keeps aircraft fuselages lightweight and fuel-efficient. Students often mix up low density with high density or give electrical conductivity where corrosion resistance or malleability is the key property.",
        difficulty: "core",
        hints: [
          "Match each of the three applications one by one: thin sheet → outdoor weather → flying aircraft.",
          "Which property keeps an aircraft light, and which stops outdoor frames corroding?",
        ],
        strategy: "Pair every listed application with its single most directly relevant property",
        guideRef: "Alloys, Uses of Metals, and Recycling",
      },
      {
        id: "chem-metals-bm6-19",
        question:
          "Although aluminium is lighter and cheaper than copper, copper is still preferred for internal electrical wiring inside houses. Which property best explains this choice?",
        options: [
          "Copper is magnetic, allowing electricians to locate wires behind walls easily",
          "Copper has a much lower density than aluminium, making indoor wiring lighter",
          "Copper is a better electrical conductor than aluminium and is ductile enough for thin wiring",
          "Copper reacts readily with moisture to form an insulating rust coat around live cables",
        ],
        answerIndex: 2,
        explanation:
          "Copper is an even better electrical conductor than aluminium (minimising resistive heating and energy loss) and is very ductile, making it ideal for household wiring inside walls where cable weight is less critical than on overhead pylons. Students sometimes assume aluminium is the better conductor simply because aluminium is used in overhead power cables — overhead lines use aluminium primarily for its low density.",
        difficulty: "core",
        hints: [
          "Compare copper and aluminium specifically on electrical conductivity versus density.",
          "Inside a building, cables are supported by walls rather than hanging across huge pylons.",
        ],
        strategy: "Contrast copper (best conductivity for indoor wires) with aluminium (low density for overhead lines)",
        guideRef: "Alloys, Uses of Metals, and Recycling",
      },
      {
        id: "chem-metals-bm6-20",
        question:
          "Extracting 1 tonne of aluminium from bauxite by electrolysis requires about 14,000 kWh of electrical energy. Recycling aluminium uses approximately 5% of this energy. Roughly how much electrical energy is SAVED by recycling 1 tonne of aluminium?",
        options: ["700 kWh", "13,300 kWh", "7,000 kWh", "13,930 kWh"],
        answerIndex: 1,
        explanation:
          "Recycling uses `5%` of `14,000 kWh`, which is `0.05 × 14,000 = 700 kWh`. Therefore the energy SAVED is `14,000 − 700 = 13,300 kWh` (`95%` of the extraction energy). The classic exam trap here is selecting `700 kWh`, which is the energy USED to recycle rather than the energy SAVED, or misplacing a decimal point (`0.5%` → `13,930 kWh`).",
        difficulty: "challenge",
        hints: [
          "Read the question carefully: it asks for the energy SAVED, not the energy USED.",
          "First find 5% of 14,000 kWh (the energy used), then subtract that from 14,000 kWh.",
        ],
        strategy: "Distinguish percentage used (5%) from percentage saved (95%) in recycling calculations",
        guideRef: "Alloys, Uses of Metals, and Recycling",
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
