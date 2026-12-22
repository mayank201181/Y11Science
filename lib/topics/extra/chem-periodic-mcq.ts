import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-periodic-bm1-11",
    question:
      "Period 1 of the periodic table contains only two elements (hydrogen and helium), whereas Period 2 contains eight elements. What explains this difference?",
    options: [
      "The first electron shell holds at most 2 electrons, whereas the second shell holds up to 8",
      "Period 1 elements have only 2 protons each, whereas Period 2 elements have 8 protons each",
      "The first electron shell contains only non-metals, whereas the second shell contains metals",
      "Period 1 atoms have 2 neutrons in the nucleus, whereas Period 2 atoms have 8 neutrons",
    ],
    answerIndex: 0,
    explanation:
      "A period ends when an electron shell becomes full. Shell 1 can hold a maximum of 2 electrons (H has 1, He has 2), while shell 2 holds up to 8 electrons (Li through Ne). A common mistake is thinking the period size matches a fixed number of protons or neutrons rather than shell capacity.",
    guideRef: "Arrangement of the Periodic Table",
    difficulty: "warmup",
    hints: [
      "Recall what each horizontal row (period) represents about electron shells.",
      "How many electrons fit into the first shell compared with the second shell?",
    ],
    strategy: "Link period length to maximum electron shell capacity",
  },
  {
    id: "chem-periodic-bm1-12",
    question:
      "When a lump of sodium is freshly cut with a knife, the shiny silver surface turns dull within seconds. What causes this rapid tarnishing?",
    options: [
      "Sodium melts immediately because room temperature exceeds its melting point",
      "Sodium absorbs nitrogen from the air to form a coating of sodium nitride",
      "Sodium evaporates quickly at room temperature, leaving a rough grey residue",
      "Sodium reacts readily with oxygen in the air to form a layer of sodium oxide",
    ],
    answerIndex: 3,
    explanation:
      "Group I metals are very reactive and rapidly combine with oxygen in the air to form a dull surface layer of metal oxide (4Na + O₂ → 2Na₂O). Students sometimes mistakenly think sodium melts at room temperature, but its melting point is 98 °C.",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "warmup",
    hints: [
      "Think about which reactive gas in air attacks an exposed alkali metal surface.",
      "What compound forms when sodium reacts directly with oxygen?",
    ],
  },
  {
    id: "chem-periodic-bm1-13",
    question:
      "Which pair of physical properties is shared by lithium, sodium and potassium, distinguishing them from most transition metals?",
    options: [
      "High density so they sink in water, and very high hardness so they cannot be cut",
      "Soft enough to be cut with a knife, and low density so they float on water",
      "Brittle crystalline solids that shatter easily, and very high melting points",
      "Liquid at room temperature, and unable to conduct electricity as solids",
    ],
    answerIndex: 1,
    explanation:
      "Lithium, sodium and potassium are all unusually soft (easily cut with a knife) and less dense than water, which is why they float while reacting. A common misconception is assuming all metals are hard and sink in water like iron or copper.",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "warmup",
    hints: [
      "Remember how a teacher prepares a small piece of sodium before putting it in water.",
      "Where does sodium sit in the trough during its reaction with water — at the bottom or the surface?",
    ],
  },
  {
    id: "chem-periodic-bm1-14",
    question:
      "Heated sodium reacts vigorously with chlorine gas. Which balanced equation and bonding description for the product are correct?",
    options: [
      "Na + Cl₂ → NaCl₂; forms a simple covalent liquid",
      "2Na + Cl₂ → 2NaCl; forms a covalent gas",
      "2Na + Cl₂ → 2NaCl; forms an ionic chloride",
      "Na₂ + Cl₂ → 2NaCl; forms a metallic alloy",
    ],
    answerIndex: 2,
    explanation:
      "Sodium (Group I) forms Na⁺ ions and chlorine (Group VII) forms Cl⁻ ions, producing the ionic chloride NaCl according to 2Na + Cl₂ → 2NaCl. Common traps are writing NaCl₂ (confusing Group I with Group II) or writing sodium as diatomic Na₂.",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "core",
    hints: [
      "Sodium forms a 1+ ion and chlorine forms a 1− ion, so find the formula of sodium chloride first.",
      "Chlorine gas is diatomic (Cl₂), while metallic sodium is written as Na.",
      "A metal reacting with a non-metal transfers electrons — what type of compound forms?",
    ],
  },
  {
    id: "chem-periodic-bm1-15",
    question:
      "At room temperature, bromine is a red-brown liquid and iodine is a grey-black solid. What colours are the vapours given off by bromine and iodine respectively?",
    options: [
      "Bromine gives an orange-brown vapour; iodine gives a purple vapour",
      "Bromine gives a pale green vapour; iodine gives a red-brown vapour",
      "Bromine gives a purple vapour; iodine gives an orange-brown vapour",
      "Bromine gives a colourless vapour; iodine gives a grey-black vapour",
    ],
    answerIndex: 0,
    explanation:
      "Liquid bromine readily gives off an orange-brown vapour, whereas grey-black solid iodine sublimes to give a distinctive purple vapour. Students frequently swap the vapour colours or assume iodine vapour is grey-black like the solid.",
    guideRef: "Group VII — The Halogens",
    difficulty: "core",
    hints: [
      "Bromine's vapour is a lighter version of its red-brown liquid colour.",
      "Recall the striking colour seen when grey-black iodine crystals are gently warmed.",
    ],
  },
  {
    id: "chem-periodic-bm1-16",
    question:
      "How does the reaction of chlorine with hydrogen compare with the reaction of iodine with hydrogen?",
    options: [
      "Both react at the same slow rate because both are Group VII non-metals",
      "Iodine reacts explosively in sunlight, whereas chlorine reacts only slowly on heating",
      "Neither reacts with hydrogen because halogens only combine with reactive metals",
      "Chlorine reacts rapidly and explosively in sunlight, whereas iodine reacts slowly and reversibly",
    ],
    answerIndex: 3,
    explanation:
      "Reactivity decreases down Group VII, so chlorine combines readily with hydrogen (explosively in sunlight: H₂ + Cl₂ → 2HCl), whereas iodine reacts only slowly and reversibly. A frequent error is reversing the reactivity trend down Group VII.",
    guideRef: "Group VII — The Halogens",
    difficulty: "core",
    hints: [
      "Check which halogen is more reactive: chlorine or iodine.",
      "A more reactive halogen combines much more readily with hydrogen.",
    ],
  },
  {
    id: "chem-periodic-bm1-17",
    question:
      "Four atoms have the electron configurations W (2,1), X (2,7), Y (2,8,2) and Z (2,8,8,1). Which two elements will show very similar chemical properties?",
    options: [
      "W and X, because both atoms have the same number of occupied electron shells",
      "X and Y, because both atoms have a total of two electrons in inner shells",
      "W and Z, because both atoms have the same number of electrons in their outer shell",
      "Y and Z, because both atoms are reactive metals with more than ten electrons",
    ],
    answerIndex: 2,
    explanation:
      "W (2,1 — lithium) and Z (2,8,8,1 — potassium) both have 1 outer electron, placing them in Group I with very similar chemistry. A classic trap is pairing W and X simply because they share the same number of shells (Period 2), even though one is a Group I metal and the other a Group VII non-metal.",
    guideRef: "Arrangement of the Periodic Table",
    difficulty: "core",
    hints: [
      "Look at the final number in each electron configuration — that gives the outer electrons.",
      "Elements with the same number of outer electrons belong to the same group.",
    ],
    strategy: "Match outer-shell counts, not total shell counts",
  },
  {
    id: "chem-periodic-bm1-18",
    question:
      "Which balanced symbol equation correctly shows sodium reacting with oxygen in the air to form sodium oxide?",
    options: [
      "2Na + O₂ → 2NaO",
      "4Na + O₂ → 2Na₂O",
      "2Na + O₂ → Na₂O₂",
      "Na + O₂ → NaO₂",
    ],
    answerIndex: 1,
    explanation:
      "Sodium forms Na⁺ and oxygen forms O²⁻, so sodium oxide has the formula Na₂O. Balancing with diatomic O₂ requires 4Na + O₂ → 2Na₂O (4 Na and 2 O on both sides). A common mistake is writing NaO by forgetting that oxide ions carry a 2− charge. (Na₂O₂ is sodium peroxide, a different compound.)",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "core",
    hints: [
      "Work out the formula of sodium oxide from Na⁺ and O²⁻ ions first.",
      "Oxygen gas is O₂, so you need enough Na₂O units to use both oxygen atoms.",
      "Count sodium atoms on the product side to find the coefficient for Na.",
    ],
  },
  {
    id: "chem-periodic-bm1-19",
    question:
      "Extension (beyond 4CH1): Hydrogen chloride gas is dissolved in water in beaker 1 and in methylbenzene (a non-aqueous solvent) in beaker 2. Why is only the solution in beaker 1 acidic?",
    options: [
      "Water reacts with chlorine atoms to make sodium hydroxide, whereas methylbenzene stays neutral",
      "Hydrogen chloride is insoluble in methylbenzene, so no molecules enter beaker 2 at all",
      "Methylbenzene destroys hydrogen ions immediately by reacting with them to form hydrogen gas",
      "Hydrogen chloride ionises in water to release H⁺ ions, whereas in methylbenzene it does not ionise",
    ],
    answerIndex: 3,
    explanation:
      "In water, covalent HCl molecules ionise (HCl → H⁺ + Cl⁻), releasing H⁺ ions that make the solution acidic (hydrochloric acid). In methylbenzene, HCl dissolves as intact covalent molecules without forming H⁺ ions. Students often mistakenly think HCl cannot dissolve in methylbenzene.",
    guideRef: "Group VII — The Halogens",
    difficulty: "challenge",
    hints: [
      "Which specific ion must be present for a solution to be acidic?",
      "What happens to covalent HCl molecules when they enter water compared with a non-aqueous solvent?",
    ],
    strategy: "Connect acidity directly to ionisation producing H⁺ ions",
  },
  {
    id: "chem-periodic-bm1-20",
    question:
      "Mendeleev originally arranged elements by atomic mass, whereas the modern periodic table arranges them by proton number. Why is proton number the better basis for periodicity?",
    options: [
      "Proton number fixes the electron configuration of neutral atoms, avoiding anomalies caused by differing neutron numbers",
      "Proton number always equals the relative atomic mass, so both tables place every pair of elements identically",
      "Proton number counts the outer valence electrons directly, so every element in a group has the same proton number",
      "Proton number measures the density of the solid element, which increases smoothly across every period",
    ],
    answerIndex: 0,
    explanation:
      "In a neutral atom, the proton number equals the number of electrons, which determines electron configuration and chemical behaviour; atomic mass varies with neutron number and occasionally reverses two elements. A common misconception is confusing proton number with outer-electron count.",
    guideRef: "Arrangement of the Periodic Table",
    difficulty: "challenge",
    hints: [
      "What subatomic particle matches the proton number in every neutral atom?",
      "Why can an element with more protons sometimes have a lower relative atomic mass?",
    ],
    strategy: "Link atomic number → electron count → chemical periodicity",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-periodic-bm2-11",
    question:
      "Helium has only 2 electrons in its outer shell, yet it is placed in Group 0 with neon and argon rather than in Group II with magnesium. Why?",
    options: [
      "Helium easily loses 2 electrons to form He²⁺ ions just like argon does",
      "Helium is a liquid at room temperature, unlike all the Group II metals",
      "Helium's first shell is completely full with 2 electrons, making it unreactive like the other noble gases",
      "Helium forms diatomic He₂ molecules that behave chemically like Group 0 gases",
    ],
    answerIndex: 2,
    explanation:
      "Group 0 contains elements with full outer electron shells. Because shell 1 holds a maximum of 2 electrons, helium's shell is completely full, making it chemically inert like neon (2,8) and argon (2,8,8). A frequent trap is assuming Group 0 strictly requires 8 outer electrons.",
    guideRef: "Group 0 — The Noble Gases",
    difficulty: "warmup",
    hints: [
      "How many electrons completely fill the first shell of an atom?",
      "What chemical property puts helium alongside neon and argon rather than beryllium and magnesium?",
    ],
  },
  {
    id: "chem-periodic-bm2-12",
    question:
      "Extension (beyond 4CH1): Where in the periodic table are the transition elements located?",
    options: [
      "In the central block between Groups II and III, starting from Period 4 onwards",
      "In the vertical column on the far left of the table, from Period 2 onwards",
      "In the horizontal row across Period 2 and Period 3, between boron and neon",
      "In the far-right column next to the halogens, from Period 1 onwards",
    ],
    answerIndex: 0,
    explanation:
      "The transition elements (d-block metals such as Fe, Cu, Cr, Mn, Ni and Co) occupy the central block between Groups II and III from Period 4 onwards. Students sometimes misplace them in Periods 2 and 3, which contain no transition block.",
    guideRef: "Transition Elements",
    difficulty: "warmup",
    hints: [
      "Picture the shape of the periodic table: which section forms the wide middle bridge?",
      "Remember that Periods 1, 2 and 3 have a gap between Group II and Group III.",
    ],
  },
  {
    id: "chem-periodic-bm2-13",
    question:
      "Neon is sealed inside electric discharge tubes (neon signs) because it glows brightly red-orange when electricity passes through. What happens chemically to the neon gas while the sign is switched on?",
    options: [
      "Neon combines with the metal electrodes to form a glowing red-orange ionic compound",
      "Neon atoms pair up into diatomic Ne₂ molecules that release orange heat energy",
      "Neon oxidises in air inside the tube to produce bright red-orange neon oxide",
      "Neon remains chemically unchanged because its full outer shell makes it completely inert",
    ],
    answerIndex: 3,
    explanation:
      "Passing electricity excites the monatomic neon atoms so they emit red-orange light, but no chemical reaction occurs because neon has a full outer shell (2,8) and is inert. A common misconception is assuming light emission in a neon sign involves burning or chemical reaction.",
    guideRef: "Group 0 — The Noble Gases",
    difficulty: "warmup",
    hints: [
      "Think about the defining chemical property of all Group 0 gases.",
      "If a gas reacted inside a sealed sign, would the sign keep working for years?",
    ],
  },
  {
    id: "chem-periodic-bm2-14",
    question:
      "The melting points of lithium, sodium and potassium are 181 °C, 98 °C and 63 °C respectively. What is the best prediction for rubidium (below potassium in Group I), and why?",
    options: [
      "Above 181 °C, because larger atoms have stronger metallic bonds requiring more heat to break",
      "Below 63 °C, because melting point decreases down Group I as larger ions weaken the metallic bond",
      "Around 140 °C, because melting points alternate high and low down Group I",
      "Exactly 63 °C, because all Group I metals have the same outer electron count and identical melting points",
    ],
    answerIndex: 1,
    explanation:
      "Down Group I, melting point steadily decreases (181 °C → 98 °C → 63 °C → Rb around 39 °C) because increasing ion size weakens the metallic bonding. Students often confuse the Group I melting-point trend (decreases down the group) with Group VII or Group 0 (where melting/boiling points increase down the group).",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "core",
    hints: [
      "Follow the numerical sequence: 181 °C, 98 °C, 63 °C — is it rising or falling?",
      "As ions get bigger down Group I, does the attraction in the metallic lattice get stronger or weaker?",
    ],
    strategy: "Extrapolate numerical trend and match to metallic bond strength",
  },
  {
    id: "chem-periodic-bm2-15",
    question:
      "Going down Group 0 from helium to radon, the boiling points of the noble gases increase steadily. What is the best explanation for this trend?",
    options: [
      "Stronger covalent bonds form between pairs of atoms inside diatomic noble-gas molecules",
      "Stronger ionic attractions pull positive and negative noble-gas ions closer together",
      "Intermolecular forces (London dispersion forces) grow stronger as the atoms have more electrons",
      "Metallic bonding becomes stronger down Group 0 as atoms gain more outer shells",
    ],
    answerIndex: 2,
    explanation:
      "Noble gases exist as monatomic atoms held together in the liquid state only by weak intermolecular forces (London dispersion forces). Going down Group 0, atoms have more electrons, strengthening these forces so more energy is needed to boil them. A common trap is mentioning covalent bonds, even though noble gases are monatomic.",
    guideRef: "Group 0 — The Noble Gases",
    difficulty: "core",
    hints: [
      "Noble gases are monatomic — are there any covalent or ionic bonds between their atoms?",
      "What weak forces act between neighbouring atoms, and how do they change when atoms have more electrons?",
    ],
  },
  {
    id: "chem-periodic-bm2-16",
    question:
      "Three aqueous solutions contain Cu²⁺, Fe²⁺ and Fe³⁺ ions separately. Which row lists their typical colours in the order Cu²⁺, Fe²⁺, Fe³⁺?",
    options: [
      "Blue, pale green, yellow-brown",
      "Pale green, blue, purple",
      "Yellow-brown, blue, pale green",
      "Blue, yellow-brown, pale green",
    ],
    answerIndex: 0,
    explanation:
      "In aqueous solution, Cu²⁺ is blue, Fe²⁺ (iron(II)) is pale green, and Fe³⁺ (iron(III)) is yellow-brown. A very common exam mistake is swapping the colours of Fe²⁺ and Fe³⁺, or confusing either ion with purple MnO₄⁻.",
    guideRef: "Transition Elements",
    difficulty: "core",
    hints: [
      "Think of copper(II) sulfate solution for Cu²⁺.",
      "Iron(II) ions give a pale green tint, whereas iron(III) ions resemble rust in colour.",
    ],
  },
  {
    id: "chem-periodic-bm2-17",
    question:
      "Hydrogen is even less dense than helium, yet helium is used instead of hydrogen to fill airships and party balloons. Which pair of properties justifies choosing helium?",
    options: [
      "Helium is denser than air and reacts slowly with oxygen to produce lift",
      "Helium has very low density and is non-flammable because it is chemically inert",
      "Helium forms strong covalent bonds with balloon rubber and conducts heat poorly",
      "Helium is cheaper to make from water and burns with a cooler flame than hydrogen",
    ],
    answerIndex: 1,
    explanation:
      "Helium provides lift because its density is much lower than air, and its full outer shell makes it completely non-flammable and inert — avoiding the explosion risk of flammable hydrogen. A common error is claiming helium is denser than air.",
    guideRef: "Group 0 — The Noble Gases",
    difficulty: "core",
    hints: [
      "Why is hydrogen dangerous inside an airship?",
      "Which two properties of helium are listed in the guide for balloons and airships?",
    ],
  },
  {
    id: "chem-periodic-bm2-18",
    question:
      "Extension (beyond 4CH1): In the Haber process, nitrogen reacts reversibly with hydrogen to manufacture ammonia (N₂ + 3H₂ ⇌ 2NH₃). Which transition metal acts as the catalyst, and what happens to its mass during the process?",
    options: [
      "Vanadium(V) oxide, and its mass decreases steadily as ammonia forms",
      "Nickel, and its mass increases as hydrogen attaches permanently to it",
      "Iron, and its mass decreases as it reacts to form iron nitride",
      "Iron, and its mass remains unchanged because a catalyst is not used up",
    ],
    answerIndex: 3,
    explanation:
      "Iron (Fe) is the transition-metal catalyst in the Haber process, speeding up the reaction without being chemically consumed so its mass remains unchanged. Students frequently mix up iron (Haber) with V₂O₅ (Contact) or nickel (hydrogenation), or think catalysts are used up.",
    guideRef: "Transition Elements",
    difficulty: "core",
    hints: [
      "Match the three classic IGCSE industrial catalysts: Haber, Contact, and hydrogenation.",
      "Does a catalyst get consumed in the overall chemical reaction?",
    ],
  },
  {
    id: "chem-periodic-bm2-19",
    question:
      "Chlorine water displaces iodine from potassium iodide solution: Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq). Which pair of half-equations correctly identifies the reduction and oxidation steps?",
    options: [
      "Reduction: Cl₂ + 2e⁻ → 2Cl⁻; Oxidation: 2I⁻ → I₂ + 2e⁻",
      "Reduction: 2I⁻ → I₂ + 2e⁻; Oxidation: Cl₂ + 2e⁻ → 2Cl⁻",
      "Reduction: Cl₂ → 2Cl⁻ + 2e⁻; Oxidation: 2I⁻ + 2e⁻ → I₂",
      "Reduction: I₂ + 2e⁻ → 2I⁻; Oxidation: 2Cl⁻ → Cl₂ + 2e⁻",
    ],
    answerIndex: 0,
    explanation:
      "Reduction is gain of electrons: Cl₂ gains 2 electrons to become 2Cl⁻ (Cl₂ + 2e⁻ → 2Cl⁻). Oxidation is loss of electrons: 2I⁻ ions lose 2 electrons to form I₂ (2I⁻ → I₂ + 2e⁻). Common traps include reversing oxidation and reduction or writing electrons on the wrong side so charges do not balance.",
    guideRef: "Group VII — The Halogens",
    difficulty: "challenge",
    hints: [
      "Use OIL RIG: Oxidation Is Loss, Reduction Is Gain of electrons.",
      "Check which species starts neutral (Cl₂) and ends up negative (Cl⁻) — did it gain or lose electrons?",
      "Verify that total charge on the left equals total charge on the right in each half-equation.",
    ],
    strategy: "Apply OIL RIG and check charge balance in both half-equations",
  },
  {
    id: "chem-periodic-bm2-20",
    question:
      "Extension (beyond 4CH1): Which statement accurately explains BOTH why transition metals show variable oxidation states and why their aqueous ions are often coloured?",
    options: [
      "Electrons are shared covalently with water, and the ions reflect only ultraviolet light",
      "Outer electrons are gained from Group I atoms, and colour comes from dissolved oxygen gas",
      "Electrons can be removed from more than one sub-shell, and the ions absorb specific wavelengths of visible light",
      "Protons can leave the nucleus in stages, and colour arises from radioactive emission of light",
    ],
    answerIndex: 2,
    explanation:
      "Transition metals exhibit variable oxidation states because electrons can be removed from more than one sub-shell, and their ions appear coloured because they absorb specific wavelengths of visible light. A common error is imagining that nuclear changes or dissolved gases cause transition-metal colours.",
    guideRef: "Transition Elements",
    difficulty: "challenge",
    hints: [
      "Why can iron lose either 2 or 3 electrons while sodium only ever loses 1?",
      "When white light passes through a coloured solution, what does the transition metal ion do to certain wavelengths?",
    ],
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-periodic-bm3-11",
    question:
      "Which classification of electrical conductivity across Period 3 (magnesium, silicon, sulfur) is correct?",
    options: [
      "Magnesium: insulator; Silicon: good conductor; Sulfur: semiconductor",
      "Magnesium: semiconductor; Silicon: insulator; Sulfur: good conductor",
      "Magnesium: good conductor; Silicon: insulator; Sulfur: semiconductor",
      "Magnesium: good conductor; Silicon: semiconductor; Sulfur: non-conductor",
    ],
    answerIndex: 3,
    explanation:
      "In Period 3, Na, Mg and Al are metallic conductors (delocalised electrons), Si is a semiconductor, and P, S, Cl and Ar do not conduct electricity (no free electrons or mobile ions). Students often wrongly classify silicon as either a full metal conductor or a complete insulator.",
    guideRef: "Trends Across a Period",
    difficulty: "warmup",
    hints: [
      "Identify which of the three elements is a metal and which is a classic non-metal.",
      "Think of silicon chips in electronics — what special conductivity class does silicon belong to?",
    ],
  },
  {
    id: "chem-periodic-bm3-12",
    question:
      "A broad diagonal line on the periodic table separates metals (left and centre) from non-metals (right). Which row accurately contrasts general properties of metals and non-metals?",
    options: [
      "Metals: poor conductors forming negative ions; Non-metals: malleable forming positive ions",
      "Metals: malleable good conductors forming positive ions; Non-metals: generally poor conductors forming negative ions or covalent compounds",
      "Metals: brittle insulators forming covalent gases; Non-metals: shiny solids forming only positive ions",
      "Metals: unreactive monatomic gases; Non-metals: soft low-density solids that float on water",
    ],
    answerIndex: 1,
    explanation:
      "Metals on the left and centre are good conductors, malleable, and lose electrons to form positive ions. Non-metals on the right are generally poor conductors and form negative ions or covalent compounds. A frequent error is stating that non-metals only form negative ions and forgetting covalent bonding.",
    guideRef: "Arrangement of the Periodic Table",
    difficulty: "warmup",
    hints: [
      "Think about how metals behave when hammered (malleability) and in circuits.",
      "Remember that non-metals can react with metals (forming negative ions) or with other non-metals (covalent bonds).",
    ],
  },
  {
    id: "chem-periodic-bm3-13",
    question:
      "Which Period 3 oxide dissolves in water to form sulfuric acid (H₂SO₄)?",
    options: [
      "SO₃, an acidic non-metal oxide",
      "MgO, a basic metal oxide",
      "Al₂O₃, an amphoteric oxide",
      "Na₂O, a strongly basic oxide",
    ],
    answerIndex: 0,
    explanation:
      "Sulfur trioxide (SO₃) is an acidic non-metal oxide on the right of Period 3 that dissolves in water to form sulfuric acid (H₂SO₄). Students sometimes forget that oxides on the right of Period 3 (P₄O₁₀, SO₃, Cl₂O₇) are acidic, whereas metal oxides on the left (Na₂O, MgO) are basic.",
    guideRef: "Trends Across a Period",
    difficulty: "warmup",
    hints: [
      "Which element must be present in the oxide to form sulfuric acid?",
      "Are non-metal oxides on the right of Period 3 acidic or basic?",
    ],
  },
  {
    id: "chem-periodic-bm3-14",
    question:
      "The melting point increases markedly across the first three elements of Period 3: sodium (98 °C), magnesium (650 °C) and aluminium (660 °C). What causes this rise?",
    options: [
      "The elements change from simple molecules in sodium to giant covalent networks in aluminium",
      "More electron shells are added from Na to Al, increasing the distance between nuclei",
      "Metallic bonding becomes stronger due to smaller ions with higher charge and more delocalised electrons",
      "Van der Waals forces grow stronger as atomic radius increases from sodium to aluminium",
    ],
    answerIndex: 2,
    explanation:
      "From Na to Al, each atom contributes more delocalised electrons (1 → 2 → 3) and forms a smaller, more positively charged ion (Na⁺ → Mg²⁺ → Al³⁺), making metallic bonding much stronger. A common trap is claiming aluminium has a giant covalent structure (that applies to silicon, not aluminium).",
    guideRef: "Trends Across a Period",
    difficulty: "core",
    hints: [
      "Na, Mg and Al all have metallic bonding — what happens to the ion charge and number of delocalised electrons?",
      "Also remember how atomic and ionic radius changes from left to right across a period.",
    ],
    strategy: "Compare ion charge, ion size, and delocalised electrons for metallic bonding",
  },
  {
    id: "chem-periodic-bm3-15",
    question:
      "Why is there a steep drop in melting point between silicon and the non-metals phosphorus (P₄), sulfur (S₈) and chlorine (Cl₂)?",
    options: [
      "The covalent bonds inside P₄, S₈ and Cl₂ molecules are extremely weak and snap easily on warming",
      "Phosphorus, sulfur and chlorine have metallic structures with only one delocalised electron per atom",
      "Silicon is an ionic compound, whereas phosphorus, sulfur and chlorine are monatomic noble gases",
      "P₄, S₈ and Cl₂ have simple molecular structures with only weak van der Waals forces between molecules",
    ],
    answerIndex: 3,
    explanation:
      "Melting silicon requires breaking many strong covalent bonds in a giant covalent lattice, whereas melting P₄, S₈ or Cl₂ only overcomes weak van der Waals forces between separate molecules. The biggest exam trap here is claiming that covalent bonds inside the molecules break when simple molecular substances melt.",
    guideRef: "Trends Across a Period",
    difficulty: "core",
    hints: [
      "When a simple molecular solid like sulfur melts, do the covalent bonds inside S₈ break?",
      "Contrast giant covalent silicon with simple molecular P₄, S₈ and Cl₂.",
    ],
    strategy: "Never confuse intermolecular forces with intramolecular covalent bonds",
  },
  {
    id: "chem-periodic-bm3-16",
    question:
      "Element X is a metal in Group III and element Y is a non-metal in Group VI. Using their group numbers to deduce ion charges, what is the formula of the ionic compound formed between X and Y?",
    options: [
      "XY₂",
      "X₂Y₃",
      "X₃Y₂",
      "X₃Y₆",
    ],
    answerIndex: 1,
    explanation:
      "A Group III metal loses 3 electrons to form X³⁺, while a Group VI non-metal gains 2 electrons to form Y²⁻. Balancing charges requires two X³⁺ ions (+6) and three Y²⁻ ions (−6), giving X₂Y₃ (just like Al₂O₃). Students often reverse the subscripts to write X₃Y₂.",
    guideRef: "Arrangement of the Periodic Table",
    difficulty: "core",
    hints: [
      "Find the charge on ion X (Group III loses 3 electrons) and ion Y (Group VI gains 2 electrons).",
      "Choose the smallest whole numbers of X³⁺ and Y²⁻ whose charges cancel to zero.",
    ],
    strategy: "Deduce ion charges from group numbers, then balance total charge to zero",
  },
  {
    id: "chem-periodic-bm3-17",
    question:
      "Extension (beyond 4CH1): Across Period 3, the maximum oxidation state shown by the elements in their oxides (Na₂O, MgO, Al₂O₃, SiO₂, P₄O₁₀, SO₃, Cl₂O₇) follows a regular pattern. What is the oxidation state of chlorine in Cl₂O₇, and what is the trend?",
    options: [
      "+1; oxidation state stays constant at +1 across the period",
      "−1; oxidation state decreases from +1 at sodium to −1 at chlorine",
      "+5; oxidation state peaks at silicon and falls toward chlorine",
      "+7; oxidation state increases across the period from +1 at Na to +7 at Cl",
    ],
    answerIndex: 3,
    explanation:
      "Across Period 3, the oxidation state in the highest oxide rises steadily from +1 (Na in Na₂O) through +2 (Mg), +3 (Al) up to +7 for Cl in Cl₂O₇ (since 7 × −2 = −14, balanced by 2 × +7 = +14). A common trap is assigning Cl its usual halide charge of −1 even when bonded to more electronegative oxygen.",
    guideRef: "Trends Across a Period",
    difficulty: "core",
    hints: [
      "Each oxygen in an oxide has an oxidation state of −2; there are 7 oxygens in Cl₂O₇.",
      "Compare the highest oxidation state with the group number of each Period 3 element from Group I to Group VII.",
    ],
  },
  {
    id: "chem-periodic-bm3-18",
    question:
      "Both sulfur (S₈) and chlorine (Cl₂) are simple molecular non-metals in Period 3, yet sulfur is a solid at room temperature (melting point 115 °C) while chlorine is a gas. Why?",
    options: [
      "Larger S₈ molecules have more electrons and stronger van der Waals forces between molecules than smaller Cl₂ molecules",
      "Sulfur forms a giant covalent network like silicon, whereas chlorine forms simple diatomic molecules",
      "Sulfur is a metal with delocalised electrons, whereas chlorine is a non-metal insulator",
      "The S−S covalent bonds inside S₈ must be broken during melting, whereas Cl₂ melts without breaking bonds",
    ],
    answerIndex: 0,
    explanation:
      "Both S₈ and Cl₂ are simple molecular substances, so melting overcomes only intermolecular (van der Waals) forces. Because S₈ molecules are much larger with far more electrons than Cl₂ molecules, their intermolecular forces are stronger, giving a higher melting point. A frequent misconception is mistaking solid sulfur for a giant covalent structure.",
    guideRef: "Trends Across a Period",
    difficulty: "core",
    hints: [
      "Compare the size of an S₈ molecule with a Cl₂ molecule.",
      "How does molecule size affect the strength of van der Waals forces between molecules?",
    ],
  },
  {
    id: "chem-periodic-bm3-19",
    question:
      "Extension (beyond 4CH1): Separate samples of MgO, Al₂O₃ and P₄O₁₀ are tested with dilute hydrochloric acid and with aqueous sodium hydroxide. Which description accurately matches the reactions of all three oxides?",
    options: [
      "MgO reacts with alkali only; Al₂O₃ reacts with acid only; P₄O₁₀ reacts with both acid and alkali",
      "MgO reacts with acid only; Al₂O₃ reacts with both acid and alkali; P₄O₁₀ reacts with alkali (and dissolves in water to form H₃PO₄)",
      "MgO and Al₂O₃ both react with acid only; P₄O₁₀ reacts with neither acid nor alkali",
      "All three oxides react with both acid and alkali because Period 3 oxides are all amphoteric",
    ],
    answerIndex: 1,
    explanation:
      "Across Period 3, oxide character shifts from basic (MgO, reacts with acids) to amphoteric (Al₂O₃, reacts with both acids and bases) to acidic (P₄O₁₀, reacts with alkalis and dissolves in water to form H₃PO₄). A common error is forgetting that Al₂O₃ is the unique amphoteric oxide in Period 3.",
    guideRef: "Trends Across a Period",
    difficulty: "challenge",
    hints: [
      "Classify each oxide first as basic, amphoteric, or acidic.",
      "Recall: basic oxides neutralise acids; acidic oxides neutralise alkalis; amphoteric oxides react with both.",
    ],
    strategy: "Classify oxides across Period 3 before predicting acid/alkali reactivity",
  },
  {
    id: "chem-periodic-bm3-20",
    question:
      "Period 2 (Li to Ne) and Period 3 (Na to Ar) both shift from reactive metals on the left to non-metals and an inert gas on the right. What fundamental reason explains this repeating pattern (periodicity)?",
    options: [
      "Elements in the same period all have identical proton numbers and therefore identical chemical behaviour",
      "Elements in each new period have the exact same atomic mass sequence as the period above it",
      "As each new shell fills across a period, outer-electron counts repeat from 1 to a full shell, recreating matching group chemistry",
      "Neutron numbers repeat in cycles of eight, causing melting points and valencies to repeat automatically",
    ],
    answerIndex: 2,
    explanation:
      "Periodicity arises because each new period fills a new electron shell with outer-electron counts stepping from 1 (Group I) to a full shell (Group 0), so elements stacked in the same column share outer-electron configurations and analogous chemistry. Students often confuse neutron or mass numbers with the electronic origin of periodicity.",
    guideRef: "Arrangement of the Periodic Table",
    difficulty: "challenge",
    hints: [
      "Compare the outer electron count of Li and Na, then F and Cl, then Ne and Ar.",
      "What repeats every time a new horizontal row begins?",
    ],
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-periodic-bm4-11",
    question:
      "In school laboratories, lithium, sodium and potassium are kept submerged in bottles of oil. What is the purpose of the oil?",
    options: [
      "It dissolves the metal oxide layer so the surface stays permanently shiny",
      "It prevents the metals reacting with oxygen and water vapour present in the air",
      "It lowers the melting point of the metals so they can be cut more easily",
      "It reacts slowly with the metals to convert them into safer neutral hydroxides",
    ],
    answerIndex: 1,
    explanation:
      "Alkali metals react readily with both oxygen and water vapour in the air, so storing them under oil acts as a barrier keeping air and moisture away. A common misconception is thinking the oil is there to keep the metal soft or dissolve oxide coatings.",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "warmup",
    hints: [
      "Which two substances in ordinary laboratory air react readily with Group I metals?",
      "Does oil react with alkali metals, or simply keep air and moisture out?",
    ],
  },
  {
    id: "chem-periodic-bm4-12",
    question:
      "Which noble gas is used both as a protective shield gas during metal welding and as the filling inside double-glazed windows, and which property makes it a good shield gas?",
    options: [
      "Helium, because it glows red-orange when heated and reacts with steel",
      "Neon, because it forms a tough oxide barrier over hot metal surfaces",
      "Argon, because its full outer shell makes it chemically inert and unreactive",
      "Chlorine, because it prevents oxygen from reaching the heated weld joint",
    ],
    answerIndex: 2,
    explanation:
      "Argon is used as a welding shield gas, inside light bulbs, and inside double-glazed windows. It protects the hot metal from oxidation because it is chemically inert: its outer shell is full (2,8,8). (In double glazing it is chosen mainly because it lets less heat through than air.) Students sometimes pick neon (used in discharge signs) or helium (used in balloons and cooling).",
    guideRef: "Group 0 — The Noble Gases",
    difficulty: "warmup",
    hints: [
      "Recall the three main applications listed for argon in the study guide.",
      "All noble-gas industrial shield uses rely on one key chemical property.",
    ],
  },
  {
    id: "chem-periodic-bm4-13",
    question:
      "Small pieces of lithium and potassium are placed into separate troughs of cold water. Which comparison of the observations is completely accurate?",
    options: [
      "Lithium fizzes steadily and stays solid; potassium reacts very rapidly and ignites the hydrogen with a lilac flame",
      "Lithium melts into a ball with a lilac flame; potassium sinks and fizzes gently without catching fire",
      "Both metals sink to the bottom immediately and release oxygen gas at the same moderate rate",
      "Lithium produces an acidic solution with slow fizzing; potassium produces a neutral solution with sparks",
    ],
    answerIndex: 0,
    explanation:
      "Reactivity increases down Group I: lithium fizzes steadily and remains solid, whereas potassium reacts very vigorously, generating enough heat to ignite the hydrogen with a purple/lilac flame. Both float and form strongly alkaline hydroxides. A common trap is assigning the lilac flame to lithium or claiming oxygen gas is produced.",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "core",
    hints: [
      "Check which metal is further down Group I and therefore much more reactive.",
      "Recall the exact observations for Li (stays solid) versus K (lilac flame).",
    ],
  },
  {
    id: "chem-periodic-bm4-14",
    question:
      "Extension (beyond 4CH1): Sulfuric acid (H₂SO₄) is manufactured industrially by the Contact process. Which transition-element compound is used as the catalyst in this process?",
    options: [
      "Manganese(IV) oxide (MnO₂)",
      "Iron(III) oxide (Fe₂O₃)",
      "Copper(II) oxide (CuO)",
      "Vanadium(V) oxide (V₂O₅)",
    ],
    answerIndex: 3,
    explanation:
      "Vanadium(V) oxide (V₂O₅) is the transition-metal compound catalyst used in the Contact process to manufacture sulfuric acid. Students frequently confuse it with iron (used in the Haber process) or MnO₂ (used to decompose hydrogen peroxide).",
    guideRef: "Transition Elements",
    difficulty: "core",
    hints: [
      "Eliminate catalysts you know belong to other reactions (Haber process and H₂O₂ decomposition).",
      "Look for the oxide of vanadium in the +5 oxidation state.",
    ],
  },
  {
    id: "chem-periodic-bm4-15",
    question:
      "A student adds aqueous iodine solution separately to potassium chloride solution and to potassium bromide solution. What is observed in the two test tubes, and why?",
    options: [
      "Both tubes turn pale yellow-green because iodine displaces chlorine and bromine",
      "No displacement occurs in either tube because iodine is less reactive than both chlorine and bromine",
      "The potassium bromide tube turns orange-brown, while potassium chloride shows no reaction",
      "A grey-black precipitate of potassium forms in both tubes as iodide replaces potassium",
    ],
    answerIndex: 1,
    explanation:
      "Halogen reactivity decreases down Group VII (Cl₂ > Br₂ > I₂). Because iodine is less reactive than both chlorine and bromine, it cannot displace either Cl⁻ or Br⁻ from solution, so no displacement takes place in either tube. A common trap is forgetting the direction of the reactivity order and thinking iodine displaces bromine.",
    guideRef: "Group VII — The Halogens",
    difficulty: "core",
    hints: [
      "Write down the Group VII reactivity order: Cl₂, Br₂, I₂.",
      "Can a less reactive halogen ever displace a more reactive halogen from its salt?",
    ],
  },
  {
    id: "chem-periodic-bm4-16",
    question:
      "A negative ion X⁻ has the electron configuration 2,8,8. In which group and period of the periodic table is the neutral element X found?",
    options: [
      "Group 0, Period 3",
      "Group I, Period 4",
      "Group VII, Period 3",
      "Group VII, Period 4",
    ],
    answerIndex: 2,
    explanation:
      "The ion X⁻ was formed by gaining 1 electron, so the neutral atom X has one fewer electron: 2,8,7. That gives 3 occupied shells (Period 3) and 7 outer electrons (Group VII — chlorine). The classic exam trap is reading 2,8,8 directly as Group 0 (argon) without removing the extra gained electron.",
    guideRef: "Arrangement of the Periodic Table",
    difficulty: "core",
    hints: [
      "A 1− charge means the atom has GAINED 1 electron to reach 2,8,8.",
      "Remove that 1 extra electron to find the electron configuration of the neutral atom X.",
      "Read shells (period) and outer electrons (group) from the neutral atom.",
    ],
    strategy: "Always convert an ion back to its neutral atom before finding group and period",
  },
  {
    id: "chem-periodic-bm4-17",
    question:
      "Which transition-metal compound is the usual laboratory catalyst for the decomposition of hydrogen peroxide (2H₂O₂ → 2H₂O + O₂), and what is the oxidation state of the transition metal in it?",
    options: [
      "Manganese(IV) oxide (MnO₂), in which manganese has an oxidation state of +4",
      "Vanadium(V) oxide (V₂O₅), in which vanadium has an oxidation state of +5",
      "Manganese(II) oxide (MnO), in which manganese has an oxidation state of +2",
      "Manganese(IV) oxide (MnO₂), in which manganese has an oxidation state of +2",
    ],
    answerIndex: 0,
    explanation:
      "Manganese(IV) oxide (MnO₂) catalyses the decomposition of hydrogen peroxide into water and oxygen; the Roman numeral (IV) and the two O²⁻ ions confirm manganese is in the +4 oxidation state. Students often confuse MnO₂ with V₂O₅ (Contact process) or misread the oxidation state as +2.",
    guideRef: "Transition Elements",
    difficulty: "core",
    hints: [
      "Recall which black oxide powder is added to hydrogen peroxide to release oxygen rapidly.",
      "Two O²⁻ ions carry a total charge of 4−, so what must the oxidation state of Mn be?",
    ],
  },
  {
    id: "chem-periodic-bm4-18",
    question:
      "0.23 g of sodium (Ar = 23) reacts completely with excess water: 2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g). What volume of hydrogen gas is produced at RTP? (Molar gas volume = 24 000 cm³/mol.)",
    options: [
      "60 cm³",
      "120 cm³",
      "240 cm³",
      "480 cm³",
    ],
    answerIndex: 1,
    explanation:
      "Moles of Na = 0.23 ÷ 23 = 0.010 mol. From the balanced equation, the Na : H₂ mole ratio is 2 : 1, so moles of H₂ = 0.010 ÷ 2 = 0.0050 mol. Volume = 0.0050 × 24 000 = 120 cm³. The most common error is forgetting the 2 : 1 ratio and calculating 0.010 × 24 000 = 240 cm³.",
    guideRef: "Group I — The Alkali Metals",
    difficulty: "challenge",
    hints: [
      "First calculate moles of sodium using moles = mass ÷ Ar.",
      "Look at the equation coefficients: 2 mol of Na produce only 1 mol of H₂.",
      "Multiply moles of H₂ by 24 000 cm³/mol to get the gas volume.",
    ],
    strategy: "Moles of metal → apply 2:1 ratio → multiply by molar gas volume",
  },
  {
    id: "chem-periodic-bm4-19",
    question:
      "Excess chlorine gas is bubbled into aqueous potassium bromide containing 0.040 mol of KBr: Cl₂(aq) + 2KBr(aq) → 2KCl(aq) + Br₂(aq). What mass of bromine (Br₂) is formed? (Ar of Br = 80.)",
    options: [
      "0.80 g",
      "1.6 g",
      "6.4 g",
      "3.2 g",
    ],
    answerIndex: 3,
    explanation:
      "From the 2 : 1 ratio of KBr to Br₂, moles of Br₂ = 0.040 ÷ 2 = 0.020 mol. Because bromine is diatomic, Mr(Br₂) = 2 × 80 = 160, so mass = 0.020 × 160 = 3.2 g. Classic traps are using Ar = 80 instead of Mr = 160 (giving 1.6 g) or skipping the 2 : 1 ratio (giving 6.4 g).",
    guideRef: "Group VII — The Halogens",
    difficulty: "challenge",
    hints: [
      "Use the equation ratio (2 KBr : 1 Br₂) to find moles of Br₂ produced.",
      "Remember that bromine molecules are diatomic (Br₂), so Mr = 2 × 80.",
      "Multiply moles of Br₂ by Mr(Br₂) to find the mass in grams.",
    ],
    strategy: "Check both the equation ratio and diatomic Mr for halogens",
  },
  {
    id: "chem-periodic-bm4-20",
    question:
      "Four Period 3 elements have the following properties: J (melts at 98 °C, conducts), K (melts at 660 °C, conducts), L (melts at 1414 °C, semiconductor), M (melts at 115 °C, non-conductor). Which statement correctly identifies the structures of L and M?",
    options: [
      "L has a metallic structure; M has a giant covalent structure",
      "L has a simple molecular structure; M has a metallic structure",
      "L has a giant covalent structure; M has a simple molecular structure",
      "Both L and M have giant covalent structures with strong bonds",
    ],
    answerIndex: 2,
    explanation:
      "L is silicon (melting point 1414 °C, semiconductor), which has a giant covalent structure. M is sulfur (melting point 115 °C, non-conductor), which has a simple molecular structure (S₈). Students are often tricked by sulfur melting slightly higher than sodium (98 °C) into assuming M must be metallic or giant covalent.",
    guideRef: "Trends Across a Period",
    difficulty: "challenge",
    hints: [
      "Identify which Period 3 element is the semiconductor with the peak melting point.",
      "A non-conducting Period 3 solid with a relatively low melting point is a simple molecular non-metal.",
    ],
    strategy: "Use melting point + conductivity together to diagnose structure",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-periodic-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied periodic trends, ion electron configurations, redox displacements and predictions.",
    questions: [
      {
        id: "chem-periodic-bm5-01",
        question:
          "A positive ion M²⁺ has the electron configuration 2,8. Which element is M, and where is it located in the periodic table?",
        options: [
          "Neon, located in Period 2, Group 0",
          "Oxygen, located in Period 2, Group VI",
          "Magnesium, located in Period 3, Group II",
          "Calcium, located in Period 4, Group II",
        ],
        answerIndex: 2,
        explanation:
          "Because M²⁺ formed when a neutral atom lost 2 electrons, the neutral atom M has configuration 2,8,2 — 3 occupied shells (Period 3) and 2 outer electrons (Group II), which is magnesium. A very common mistake is reading 2,8 directly as neon (Period 2, Group 0) without restoring the 2 lost electrons.",
        guideRef: "Arrangement of the Periodic Table",
        difficulty: "warmup",
        hints: [
          "A 2+ charge means the neutral atom LOST 2 electrons to become 2,8.",
          "Add those 2 electrons back into the next shell to get the neutral atom's configuration.",
        ],
        strategy: "Restore lost electrons to a cation before reading period and group",
      },
      {
        id: "chem-periodic-bm5-02",
        question:
          "Why are the Group I elements (lithium, sodium and potassium) called the alkali metals?",
        options: [
          "They react with water to form metal hydroxides that dissolve to give strongly alkaline solutions",
          "They occur naturally as pure uncombined metals floating on alkaline lakes",
          "They react with acids to produce neutral hydrogen gas and insoluble oxides",
          "They are soft non-metals that turn universal indicator red when added to water",
        ],
        answerIndex: 0,
        explanation:
          "Group I metals react with water (2M + 2H₂O → 2MOH + H₂) to form soluble metal hydroxides (MOH), which are strong alkalis with pH > 7. A common trap is thinking they are found uncombined in nature, whereas they are far too reactive to exist as free elements.",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "warmup",
        hints: [
          "Think about the pH of the water after sodium or potassium has reacted with it.",
          "Which compound formed in the reaction causes that high pH?",
        ],
      },
      {
        id: "chem-periodic-bm5-03",
        question:
          "How are the atoms arranged inside chlorine, bromine and iodine under normal room conditions?",
        options: [
          "As single unbonded monatomic atoms like the Group 0 gases",
          "As positive metal ions surrounded by a sea of delocalised electrons",
          "As giant ionic lattices of alternating 1+ and 1− halogen ions",
          "As diatomic molecules (Cl₂, Br₂, I₂) in which pairs of atoms share electrons covalently",
        ],
        answerIndex: 3,
        explanation:
          "Each halogen atom has 7 outer electrons, so two atoms share one pair of electrons to form a covalent diatomic molecule (Cl₂, Br₂, I₂). Students sometimes confuse pure halogen elements with monatomic noble gases or with ionic halide salts.",
        guideRef: "Group VII — The Halogens",
        difficulty: "warmup",
        hints: [
          "Look at the chemical formulas always written for elemental chlorine, bromine and iodine.",
          "Two non-metal atoms needing 1 electron each achieve full shells by sharing a pair.",
        ],
      },
      {
        id: "chem-periodic-bm5-04",
        question:
          "Under normal room conditions, which description applies to all the elements of Group 0 (helium, neon, argon, krypton)?",
        options: [
          "Coloured diatomic gases that react slowly with water",
          "Unreactive monatomic gases whose atoms exist singly",
          "Reactive non-metals that readily gain one electron",
          "Low-density liquids held together by ionic bonds",
        ],
        answerIndex: 1,
        explanation:
          "Because Group 0 elements already have full outer electron shells, their atoms do not bond even to each other and exist as chemically inert monatomic gases under all normal conditions. A common trap is describing noble gases as diatomic like O₂, N₂ or Cl₂.",
        guideRef: "Group 0 — The Noble Gases",
        difficulty: "warmup",
        hints: [
          "Do noble gas atoms need to share electrons with another atom of the same element?",
          "Recall the exact term meaning 'single atoms': monatomic or diatomic?",
        ],
      },
      {
        id: "chem-periodic-bm5-05",
        question:
          "Rubidium (Rb) lies directly below potassium in Group I. Which pair of predictions for rubidium compared with potassium is most reliable?",
        options: [
          "Lower melting point than potassium, and a more vigorous reaction with water",
          "Higher melting point than potassium, and a more vigorous reaction with water",
          "Lower melting point than potassium, and a slower reaction with water",
          "Higher melting point than potassium, and no visible reaction with cold water",
        ],
        answerIndex: 0,
        explanation:
          "Down Group I, melting points decrease (Li 181 °C → Na 98 °C → K 63 °C → Rb even lower) while reactivity increases (outer electron is further from the nucleus and more shielded). Students frequently get caught assuming melting point and reactivity change in the same direction down Group I.",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "core",
        hints: [
          "Check the two Group I trends separately: melting point down the group, and reactivity down the group.",
          "Remember that these two trends move in OPPOSITE directions down Group I.",
        ],
        strategy: "Track melting point and reactivity as separate trends down Group I",
      },
      {
        id: "chem-periodic-bm5-06",
        question:
          "Fluorine (F₂) sits above chlorine at the top of Group VII. Which set of predictions for fluorine is most accurate?",
        options: [
          "A dark solid at room temperature that is less reactive than iodine",
          "A red-brown liquid at room temperature that cannot displace chloride ions",
          "A gas at room temperature that is more reactive than chlorine and reacts vigorously with hydrogen",
          "An unreactive gas at room temperature that forms 2− ions with metals",
        ],
        answerIndex: 2,
        explanation:
          "Moving UP Group VII (I₂ solid → Br₂ liquid → Cl₂ gas), fluorine at the top is a gas at room temperature and the most reactive halogen of all, combining violently with hydrogen. A frequent error is thinking reactivity increases down Group VII like Group I.",
        guideRef: "Group VII — The Halogens",
        difficulty: "core",
        hints: [
          "Reverse the downward Group VII trend (solid ← liquid ← gas) to move above chlorine.",
          "Remember that Group VII reactivity is highest at the TOP of the group.",
        ],
      },
      {
        id: "chem-periodic-bm5-07",
        question:
          "When potassium reacts with water, a flame appears above the fizzing metal. What substance is actually burning in air, and what colour is the flame?",
        options: [
          "Oxygen gas burning with a bright green flame",
          "Hydrogen gas ignited by the reaction heat, coloured lilac by potassium",
          "Water vapour igniting with a pale yellow-green flame",
          "Potassium hydroxide burning with a deep blue flame",
        ],
        answerIndex: 1,
        explanation:
          "The vigorous exothermic reaction produces hydrogen gas (2K + 2H₂O → 2KOH + H₂) and enough heat to ignite that hydrogen in air, while potassium colours the flame purple/lilac. A common mistake is thinking oxygen or potassium hydroxide is the flammable gas.",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "core",
        hints: [
          "Which flammable gas is produced whenever a Group I metal reacts with water?",
          "Recall the signature flame colour seen during potassium's reaction with water.",
        ],
      },
      {
        id: "chem-periodic-bm5-08",
        question:
          "Which balanced ionic equation correctly represents bromine water reacting with aqueous potassium iodide?",
        options: [
          "Br₂(aq) + I⁻(aq) → Br⁻(aq) + I₂(aq)",
          "2Br⁻(aq) + I₂(aq) → Br₂(aq) + 2I⁻(aq)",
          "Br₂(aq) + 2I⁻(aq) → 2Br(aq) + I₂⁻(aq)",
          "Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)",
        ],
        answerIndex: 3,
        explanation:
          "Bromine (more reactive) displaces iodide ions to form bromide ions and iodine: Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq), with both atoms (2 Br, 2 I) and charges (2− on each side) balanced. Common errors are forgetting the 2 in front of I⁻ and Br⁻, or writing the reverse non-occurring reaction.",
        guideRef: "Group VII — The Halogens",
        difficulty: "core",
        hints: [
          "Start with the reactants: elemental Br₂ and aqueous iodide ions (I⁻).",
          "Potassium ions (K⁺) are spectators and do not appear in the ionic equation.",
          "Check that BOTH atom counts and total ionic charges match on left and right.",
        ],
      },
      {
        id: "chem-periodic-bm5-09",
        question:
          "The boiling points of four noble gases are: He −269 °C, Ne −246 °C, Ar −186 °C and Kr −153 °C. Which value is the most reasonable estimate for the boiling point of xenon (Xe), directly below krypton in Group 0?",
        options: [
          "−290 °C",
          "−170 °C",
          "−108 °C",
          "+108 °C",
        ],
        answerIndex: 2,
        explanation:
          "Boiling points rise (become less negative) down Group 0 as atoms gain more electrons and London dispersion forces strengthen, yet xenon is still a gas at room temperature (around 20 °C). Thus −108 °C fits both the rising trend above −153 °C and xenon's gaseous state. Traps include choosing −290 °C (going more negative) or +108 °C (making xenon a room-temperature liquid).",
        guideRef: "Group 0 — The Noble Gases",
        difficulty: "core",
        hints: [
          "Check whether the boiling point numbers get less negative (higher) or more negative going down Group 0.",
          "Remember that all Group 0 elements are gases at room temperature (about 20 °C), so xenon's boiling point must still be well below 0 °C.",
        ],
        strategy: "Check both trend direction and room-temperature physical state",
      },
      {
        id: "chem-periodic-bm5-10",
        question:
          "Extension (beyond 4CH1): Chromium(III) sulfate forms a green solution (Cr³⁺), whereas magnesium sulfate forms a colourless solution (Mg²⁺). What explains this difference?",
        options: [
          "Chromium is a transition metal whose ions absorb specific visible wavelengths, whereas magnesium is a Group II metal",
          "Chromium is a Group I metal that turns green in water, whereas magnesium is an unreactive noble gas",
          "Sulfate ions turn green only when combined with 3+ ions and stay colourless with 2+ ions",
          "Magnesium ions cannot dissolve in water, whereas chromium(III) ions react with water to release green chlorine",
        ],
        answerIndex: 0,
        explanation:
          "Coloured ions (such as green Cr³⁺, blue Cu²⁺, and yellow-brown Fe³⁺) are a hallmark of transition elements, caused by the ion absorbing specific wavelengths of visible light; Group I and II metals such as magnesium form colourless/white compounds. A common misconception is attributing the colour to the sulfate anion rather than the transition metal cation.",
        guideRef: "Transition Elements",
        difficulty: "core",
        hints: [
          "Both solutions contain the same sulfate ion — so which ion must be responsible for the colour?",
          "Compare the periodic-table blocks of chromium and magnesium.",
        ],
      },
      {
        id: "chem-periodic-bm5-11",
        question:
          "Separate samples of solid sodium oxide (Na₂O) and sulfur trioxide (SO₃) are added to water containing universal indicator. What indicator colours are seen, and why?",
        options: [
          "Both samples turn universal indicator green because all metal and non-metal oxides are neutral",
          "Na₂O turns indicator red (acidic solution); SO₃ turns indicator purple (strongly alkaline solution)",
          "Both samples turn universal indicator red because all Period 3 oxides dissolve to form acids",
          "Na₂O turns indicator purple (alkaline solution); SO₃ turns indicator red (acidic, forming H₂SO₄)",
        ],
        answerIndex: 3,
        explanation:
          "Sodium oxide (Na₂O) is a basic metal oxide that forms an alkaline hydroxide solution in water (turning universal indicator purple), whereas sulfur trioxide (SO₃) is an acidic non-metal oxide that dissolves in water to form sulfuric acid, H₂SO₄ (turning indicator red). A common mistake is reversing basic and acidic oxides across Period 3.",
        guideRef: "Trends Across a Period",
        difficulty: "core",
        hints: [
          "Classify Na₂O (far left of Period 3) and SO₃ (far right of Period 3) as basic or acidic.",
          "Match basic/alkaline and acidic solutions to universal indicator colours.",
        ],
      },
      {
        id: "chem-periodic-bm5-12",
        question:
          "Element R is a non-metal found in Period 3, Group V. How many protons does a neutral atom of R contain, and how many electrons does it need to gain or share to fill its outer shell?",
        options: [
          "13 protons; needs 5 electrons to complete its outer shell",
          "15 protons; needs 3 electrons to complete its outer shell",
          "15 protons; needs 5 electrons to complete its outer shell",
          "17 protons; needs 1 electron to complete its outer shell",
        ],
        answerIndex: 1,
        explanation:
          "Period 3 means 3 occupied shells and Group V means 5 outer electrons, giving electron configuration 2,8,5 — a total of 15 electrons and therefore 15 protons (phosphorus). With 5 outer electrons, it needs 8 − 5 = 3 more electrons to achieve a full outer shell. A frequent slip is quoting the outer-electron count (5) as the number of electrons needed.",
        guideRef: "Arrangement of the Periodic Table",
        difficulty: "core",
        hints: [
          "Build the electron configuration from Period 3 (3 shells) and Group V (5 outer electrons): 2, 8, 5.",
          "Add up the electrons to find the proton number, then subtract the outer electrons from 8.",
        ],
        strategy: "Position → electron configuration → proton number and valency",
      },
      {
        id: "chem-periodic-bm5-13",
        question:
          "Hydrogen bromide (HBr) is a covalent hydrogen halide gas formed when hydrogen reacts with bromine. What happens when HBr gas is bubbled into pure water?",
        options: [
          "The pH rises above 12 because HBr releases hydroxide ions in water",
          "The pH stays at 7 because covalent gases never form ions in water",
          "An orange-brown precipitate of bromine forms immediately as HBr decomposes",
          "The pH falls below 7 because HBr ionises in water to release H⁺ ions",
        ],
        answerIndex: 3,
        explanation:
          "Like HCl, hydrogen bromide is a covalent gas that ionises when dissolved in water (HBr → H⁺ + Br⁻), releasing H⁺ ions to form an acidic solution (pH < 7). A common misconception is assuming that because HBr is a covalent gas it cannot ionise in water.",
        guideRef: "Group VII — The Halogens",
        difficulty: "core",
        hints: [
          "Recall how hydrogen chloride behaves when dissolved in water.",
          "All hydrogen halides behave similarly in water — what ion makes a solution acidic?",
        ],
      },
      {
        id: "chem-periodic-bm5-14",
        question:
          "Copper forms two different oxides with formulas Cu₂O and CuO. What are the copper ions in Cu₂O and CuO respectively, and which transition-element property does this illustrate?",
        options: [
          "Cu⁺ in Cu₂O and Cu²⁺ in CuO; illustrates variable oxidation states",
          "Cu²⁺ in Cu₂O and Cu⁺ in CuO; illustrates high electrical conductivity",
          "Cu²⁺ in Cu₂O and Cu³⁺ in CuO; illustrates catalytic activity",
          "Cu⁻ in Cu₂O and Cu²⁻ in CuO; illustrates coloured compound formation",
        ],
        answerIndex: 0,
        explanation:
          "Since each oxide ion is O²⁻, balancing charge gives Cu⁺ (copper(I)) in Cu₂O and Cu²⁺ (copper(II)) in CuO, demonstrating variable oxidation states (variable valency). Students frequently misread the subscript '2' in Cu₂O as meaning Cu²⁺ instead of realising two 1+ ions are needed to balance one 2− oxide ion.",
        guideRef: "Transition Elements",
        difficulty: "core",
        hints: [
          "Every oxide ion carries a 2− charge (O²⁻).",
          "In Cu₂O, TWO copper ions share the job of balancing ONE O²⁻ ion — what charge does each copper ion have?",
        ],
        strategy: "Work out ion charges from O²⁻ rather than reading subscripts as charges",
      },
      {
        id: "chem-periodic-bm5-15",
        question:
          "Equal small masses of lithium and sodium are added to separate troughs of water, and sodium reacts far more vigorously. Which explanation in terms of atomic structure is correct?",
        options: [
          "Sodium has fewer protons than lithium, so its nucleus pulls the outer electron less strongly",
          "Sodium has more outer-shell electrons than lithium, allowing it to transfer electrons faster",
          "Sodium has more electron shells, so its outer electron is further from the nucleus, more shielded, and lost more easily",
          "Sodium has a smaller atomic radius than lithium, making its outer electron easier to attract",
        ],
        answerIndex: 2,
        explanation:
          "Sodium (2,8,1) has 3 shells compared with lithium's 2 shells (2,1). Its outer electron is further from the nucleus and shielded by more inner shells, weakening nuclear attraction so it is lost more easily. A common trap is claiming sodium has more outer electrons (both Group I atoms have 1) or fewer protons (sodium has 11, lithium has 3).",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "challenge",
        hints: [
          "Compare the electron configurations of Li (2,1) and Na (2,8,1).",
          "Focus on three linked factors: number of shells, distance from the nucleus, and inner-shell shielding.",
        ],
        strategy: "Use shells → distance → shielding → ease of electron loss",
      },
      {
        id: "chem-periodic-bm5-16",
        question:
          "When chlorine water is mixed with aqueous sodium bromide, the solution turns orange-brown. Which statement correctly identifies what is oxidised and what is reduced, with the right reason?",
        options: [
          "Chlorine is oxidised because it gains electrons to form Cl⁻; bromide is reduced because it loses electrons",
          "Chlorine is reduced because it gains electrons to form Cl⁻; bromide ions are oxidised because they lose electrons to form Br₂",
          "Sodium ions are reduced to sodium metal; chlorine is oxidised by gaining protons from water",
          "Bromide ions are reduced because they gain electrons from chlorine; chlorine is oxidised to Cl⁺ ions",
        ],
        answerIndex: 1,
        explanation:
          "In Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂, Cl₂ gains electrons (reduction) while Br⁻ loses electrons (oxidation); Na⁺ is merely a spectator ion. The most frequent mistake is reversing oxidation and reduction by forgetting OIL RIG (Oxidation Is Loss, Reduction Is Gain).",
        guideRef: "Group VII — The Halogens",
        difficulty: "challenge",
        hints: [
          "Write the ionic equation: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂.",
          "Check which species gains electrons (reduced) and which loses electrons (oxidised).",
        ],
      },
      {
        id: "chem-periodic-bm5-17",
        question:
          "Across Period 3, sodium, magnesium and aluminium conduct electricity well as solids, whereas phosphorus, sulfur and chlorine do not conduct at all. What structural difference explains this?",
        options: [
          "Na, Mg and Al are metals containing mobile delocalised electrons, whereas P, S and Cl consist of simple covalent molecules with no free electrons or ions",
          "Na, Mg and Al contain free-moving positive and negative ions in solid lattices, whereas P, S and Cl contain only fixed nuclei",
          "Na, Mg and Al have giant covalent structures that pass current along bonds, whereas P, S and Cl have metallic bonds that trap electrons",
          "P, S and Cl have too few electrons per atom to carry an electric charge, whereas Na, Mg and Al have more electrons per atom",
        ],
        answerIndex: 0,
        explanation:
          "Electrical conduction requires mobile charged particles. Period 3 metals (Na, Mg, Al) have delocalised electrons free to move through the lattice, whereas simple covalent non-metals (P₄, S₈, Cl₂) have all electrons fixed in atoms or covalent bonds and no mobile ions. Students often mistakenly claim solid metals conduct because their metal ions move.",
        guideRef: "Trends Across a Period",
        difficulty: "challenge",
        hints: [
          "What mobile charged particles carry electric current in a solid metal?",
          "Why can neither electrons nor ions move freely in solid sulfur or liquid chlorine?",
        ],
      },
      {
        id: "chem-periodic-bm5-18",
        question:
          "A neutral argon atom (Ar), a potassium ion (K⁺) and a chloride ion (Cl⁻) all have the electron configuration 2,8,8. Which statement correctly compares these three species?",
        options: [
          "All three species contain 18 protons in their nuclei, so all three belong to Group 0",
          "Argon easily gains one more electron to become stable, whereas K⁺ and Cl⁻ are unstable",
          "Argon has 8 occupied shells, while K⁺ and Cl⁻ each have only 3 occupied shells",
          "All three share a stable full-outer-shell 2,8,8 arrangement, which neutral argon already has without reacting",
        ],
        answerIndex: 3,
        explanation:
          "Ar (18p), K⁺ (19p) and Cl⁻ (17p) have different proton numbers but the same stable 2,8,8 electron arrangement. Neutral potassium (2,8,8,1) and chlorine (2,8,7) must react to achieve this configuration, whereas argon already has it and is inert. A common trap is assuming identical electron configurations mean identical proton numbers.",
        guideRef: "Group 0 — The Noble Gases",
        difficulty: "challenge",
        hints: [
          "Compare the proton numbers of Cl (17), Ar (18) and K (19) — does forming an ion change the number of protons?",
          "Why do K and Cl react while Ar does not, even though K⁺, Cl⁻ and Ar end up with the same 2,8,8 arrangement?",
        ],
        strategy: "Distinguish electron configuration from nuclear proton number",
      },
      {
        id: "chem-periodic-bm5-19",
        question:
          "What mass of lithium (Ar = 7) must react completely with excess water (2Li + 2H₂O → 2LiOH + H₂) to produce 0.050 mol of hydrogen gas?",
        options: [
          "0.35 g",
          "0.70 g",
          "1.40 g",
          "0.175 g",
        ],
        answerIndex: 1,
        explanation:
          "From 2Li + 2H₂O → 2LiOH + H₂, the Li : H₂ mole ratio is 2 : 1, so 0.050 mol of H₂ requires 2 × 0.050 = 0.10 mol of Li. Mass = 0.10 × 7 = 0.70 g. Students often skip the 2 : 1 ratio (getting 0.35 g) or divide by 2 instead of multiplying (getting 0.175 g).",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "challenge",
        hints: [
          "From the balanced equation, how many moles of Li are needed for every 1 mole of H₂?",
          "Calculate moles of Li required for 0.050 mol of H₂.",
          "Use mass = moles × Ar with Ar(Li) = 7.",
        ],
        strategy: "Check whether the mole ratio multiplies or divides before converting to mass",
      },
      {
        id: "chem-periodic-bm5-20",
        question:
          "Extension (beyond 4CH1): In Period 3 (Na to Ar), which pair of elements sits at the boundary between metals and non-metals, showing an amphoteric oxide and semiconductor electrical conductivity respectively?",
        options: [
          "Sodium (amphoteric oxide) and magnesium (semiconductor)",
          "Phosphorus (amphoteric oxide) and sulfur (semiconductor)",
          "Aluminium (amphoteric oxide) and silicon (semiconductor)",
          "Magnesium (amphoteric oxide) and aluminium (semiconductor)",
        ],
        answerIndex: 2,
        explanation:
          "Moving across Period 3, Na and Mg are metals with basic oxides, aluminium is a metal forming the amphoteric oxide Al₂O₃, and silicon is a semiconductor (with a giant covalent structure) before the insulating non-metals P, S and Cl. A common trap is assuming magnesium oxide is amphoteric or aluminium is a semiconductor.",
        guideRef: "Trends Across a Period",
        difficulty: "challenge",
        hints: [
          "Recall which Period 3 element forms an oxide reacting with both acids and bases.",
          "Recall which Period 3 element is famous as a semiconductor in electronics.",
        ],
      },
    ],
  },
  {
    id: "chem-periodic-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Experimental deduction, unknown-element identification, quantitative stoichiometry and exam-trap mastery.",
    questions: [
      {
        id: "chem-periodic-bm6-01",
        question:
          "Elements X and Y have proton numbers 11 and 19 respectively. Which statement correctly compares X and Y?",
        options: [
          "Both are in Period 3, and X is more reactive than Y because X has a smaller radius",
          "Both have 1 outer electron and react vigorously with water, with Y reacting more violently than X",
          "X is a reactive metal while Y is a non-metal halogen that forms 1− ions",
          "Both are unreactive gases because their outer shells are completely full",
        ],
        answerIndex: 1,
        explanation:
          "Proton number 11 gives 2,8,1 (sodium, Period 3 Group I) and 19 gives 2,8,8,1 (potassium, Period 4 Group I). Both have 1 outer electron and react vigorously with water, with Y (K) more reactive than X (Na) because it has an extra shell. A common error is writing 19 as 2,8,9 instead of 2,8,8,1.",
        guideRef: "Arrangement of the Periodic Table",
        difficulty: "core",
        hints: [
          "Write the electron configurations for 11 electrons and 19 electrons (shell 3 fills to 8 before shell 4 begins).",
          "Once you identify the group, apply that group's reactivity trend.",
        ],
        strategy: "Convert proton numbers into electron configurations first",
      },
      {
        id: "chem-periodic-bm6-02",
        question:
          "A teacher adds universal indicator to a trough of water before dropping in a small piece of potassium. Besides rapid fizzing and a lilac flame, what colour change occurs and which ion is responsible?",
        options: [
          "Green to red, caused by H⁺ ions formed as hydrogen gas dissolves",
          "Purple to green, caused by K⁺ ions neutralising the water",
          "Green to blue-black, caused by potassium oxide reacting with indicator",
          "Green to purple/violet, caused by OH⁻ ions from the strong alkali KOH",
        ],
        answerIndex: 3,
        explanation:
          "Neutral water starts green with universal indicator and turns purple/violet (high pH) because potassium forms potassium hydroxide (KOH), a strong alkali that releases hydroxide ions (OH⁻). A common trap is thinking hydrogen gas turns the solution acidic (red).",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "core",
        hints: [
          "What colour is universal indicator in pure neutral water, and what colour in a strong alkali?",
          "Which specific ion makes a metal hydroxide solution alkaline?",
        ],
      },
      {
        id: "chem-periodic-bm6-03",
        question:
          "Why is iodine a solid at room temperature whereas chlorine is a gas?",
        options: [
          "Iodine molecules are larger with more electrons, so the intermolecular forces between I₂ molecules are stronger than between Cl₂ molecules",
          "Iodine has a giant ionic structure of I⁻ ions, whereas chlorine consists of simple covalent Cl₂ molecules",
          "The covalent bond inside an I₂ molecule is much stronger than the covalent bond inside a Cl₂ molecule",
          "Iodine is more reactive than chlorine, so its atoms pull together tightly into a solid crystal",
        ],
        answerIndex: 0,
        explanation:
          "Both Cl₂ and I₂ are simple diatomic molecules; state changes overcome intermolecular forces, not covalent bonds. Larger I₂ molecules have more electrons and stronger intermolecular attractions, raising the melting and boiling points so iodine is solid at room temperature. Claiming that the I−I covalent bond is stronger is a classic IGCSE trap.",
        guideRef: "Group VII — The Halogens",
        difficulty: "core",
        hints: [
          "Do covalent bonds inside I₂ break when solid iodine melts or sublimes?",
          "Compare the size and electron count of I₂ molecules with Cl₂ molecules.",
        ],
        strategy: "Explain melting/boiling trends of simple molecules using intermolecular forces",
      },
      {
        id: "chem-periodic-bm6-04",
        question:
          "Helium is used in airships, in cooling superconducting magnets, and in breathing gas mixtures for deep-sea divers. Which combination of properties explains these uses?",
        options: [
          "High density, ability to form strong covalent compounds, and high boiling point",
          "Moderate reactivity with oxygen, bright red-orange glow, and solubility in water",
          "Very low density, very low boiling point, and chemical inertness (non-flammability)",
          "Good electrical conductivity, high melting point, and catalytic activity",
        ],
        answerIndex: 2,
        explanation:
          "Helium's chemical inertness (non-flammability) makes it safe in airships and breathing mixtures, its very low density gives lift, and its extremely low boiling point (−269 °C) makes liquid helium ideal for cooling superconducting magnets. Students sometimes confuse helium's properties with neon's red-orange glow.",
        guideRef: "Group 0 — The Noble Gases",
        difficulty: "core",
        hints: [
          "Think about why liquid helium can cool magnets to extreme cold without freezing easily.",
          "What chemical property do most noble-gas uses rely on?",
        ],
      },
      {
        id: "chem-periodic-bm6-05",
        question:
          "Iron has a melting point of 1538 °C and high density, whereas sodium melts at 98 °C and floats on water. What structural reason accounts for iron's much higher melting point?",
        options: [
          "Iron consists of giant covalent chains of atoms, whereas sodium consists of simple Na₂ molecules",
          "Iron atoms have fewer protons than sodium atoms, allowing iron atoms to pack closer together",
          "Iron forms ionic bonds with oxygen throughout the pure metal, whereas sodium has no bonding",
          "Iron has much stronger metallic bonding than sodium, requiring far more energy to separate its atoms",
        ],
        answerIndex: 3,
        explanation:
          "Transition metals such as iron have much stronger metallic bonding and tighter packing than Group I metals such as sodium, giving far higher melting points, greater hardness, and higher density. A common misconception is assuming iron's high melting point comes from covalent or ionic bonding.",
        guideRef: "Transition Elements",
        difficulty: "core",
        hints: [
          "Pure iron and pure sodium are both metals — what type of bonding holds every metal lattice together?",
          "Compare the strength of that bonding in a transition metal versus a Group I alkali metal.",
        ],
      },
      {
        id: "chem-periodic-bm6-06",
        question:
          "Extension (beyond 4CH1): Moving across Period 2 from lithium to neon, how do the number of occupied electron shells and the atomic radius change?",
        options: [
          "Occupied shells increase from 1 to 8, while atomic radius increases steadily",
          "Occupied shells stay constant at 2, while atomic radius decreases due to stronger nuclear pull",
          "Occupied shells decrease from 8 to 2, while atomic radius stays completely unchanged",
          "Occupied shells stay constant at 2, while atomic radius increases as more electrons repel outward",
        ],
        answerIndex: 1,
        explanation:
          "Every element in Period 2 has 2 occupied electron shells. Across the period, proton number increases while electrons enter the same second shell, so the stronger positive nuclear charge pulls that shell closer and atomic radius decreases. A frequent trap is thinking adding more electrons across a period must make the atom bigger.",
        guideRef: "Trends Across a Period",
        difficulty: "core",
        hints: [
          "What does the period number tell you about the number of occupied shells?",
          "As more protons are added to the nucleus while the outer shell stays shell 2, what happens to the pull on the shell?",
        ],
      },
      {
        id: "chem-periodic-bm6-07",
        question:
          "A student has two unlabelled colourless solutions known to be potassium chloride and potassium bromide. Adding bromine water causes no displacement in either tube. Which halogen reagent should be added to fresh samples next, and what result distinguishes them?",
        options: [
          "Iodine solution: potassium chloride turns purple while potassium bromide stays colourless",
          "Iodine solution: potassium bromide turns dark brown while potassium chloride shows no change",
          "Chlorine water: potassium bromide turns orange-brown as bromine forms, while potassium chloride shows no displacement",
          "Chlorine water: potassium chloride turns pale green while potassium bromide turns purple",
        ],
        answerIndex: 2,
        explanation:
          "Chlorine is more reactive than bromine (Cl₂ > Br₂ > I₂), so chlorine water displaces Br₂ from KBr (turning orange-brown: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂) while giving no displacement with KCl. Adding iodine solution fails because iodine is less reactive than both chlorine and bromine.",
        guideRef: "Group VII — The Halogens",
        difficulty: "core",
        hints: [
          "You need a halogen MORE reactive than bromine so that it reacts with KBr but not with KCl.",
          "Check the colour of the bromine (Br₂) displaced when that halogen reacts with KBr.",
        ],
        strategy: "Pick a halogen that is more reactive than one of the two but not the other",
      },
      {
        id: "chem-periodic-bm6-08",
        question:
          "When an aqueous solution of iron(II) ions (Fe²⁺) is oxidised to iron(III) ions (Fe³⁺), what colour change and electron transfer take place?",
        options: [
          "Pale green to yellow-brown, as each Fe²⁺ ion loses one electron",
          "Yellow-brown to pale green, as each Fe²⁺ ion gains one electron",
          "Pale green to blue, as each Fe²⁺ ion loses two electrons",
          "Blue to yellow-brown, as each Fe²⁺ ion gains one electron",
        ],
        answerIndex: 0,
        explanation:
          "Aqueous Fe²⁺ is pale green and Fe³⁺ is yellow-brown. Going from Fe²⁺ to Fe³⁺ increases the positive charge by 1, meaning each ion loses one electron (oxidation: Fe²⁺ → Fe³⁺ + e⁻). Common errors are swapping the colours of Fe²⁺ and Fe³⁺, or thinking a higher positive charge means gaining electrons.",
        guideRef: "Transition Elements",
        difficulty: "core",
        hints: [
          "Recall the aqueous colours of Fe²⁺ (iron(II)) and Fe³⁺ (iron(III)).",
          "Electrons are negatively charged — does losing an electron make an ion more positive or less positive?",
        ],
      },
      {
        id: "chem-periodic-bm6-09",
        question:
          "Heated potassium burns brightly in chlorine gas to form a white ionic solid. Which balanced equation correctly represents this reaction?",
        options: [
          "K(s) + Cl₂(g) → KCl₂(s)",
          "2K(s) + Cl₂(g) → 2KCl(s)",
          "K(s) + Cl(g) → KCl(s)",
          "2K(s) + Cl₂(g) → K₂Cl₂(s)",
        ],
        answerIndex: 1,
        explanation:
          "Potassium (Group I) forms K⁺ and chlorine (Group VII) forms Cl⁻, giving the ionic formula KCl. Balancing with diatomic Cl₂ gives 2K(s) + Cl₂(g) → 2KCl(s). Common traps are writing chlorine as monatomic Cl, writing KCl₂, or doubling the formula unit into K₂Cl₂.",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "core",
        hints: [
          "Determine the formula of potassium chloride from K⁺ and Cl⁻ first.",
          "Remember that chlorine gas is always diatomic (Cl₂), and ionic formulas use the simplest ratio.",
        ],
      },
      {
        id: "chem-periodic-bm6-10",
        question:
          "Extension (beyond 4CH1): Which statement correctly compares silicon dioxide (SiO₂) and chlorine(VII) oxide (Cl₂O₇) within the Period 3 oxide trend?",
        options: [
          "SiO₂ is strongly basic while Cl₂O₇ is amphoteric, showing basicity increases to the right",
          "Both SiO₂ and Cl₂O₇ are neutral oxides that never react with acids or bases",
          "SiO₂ is strongly acidic while Cl₂O₇ is basic because chlorine has seven outer electrons",
          "SiO₂ is weakly acidic while Cl₂O₇ is acidic and dissolves in water to form HClO₄",
        ],
        answerIndex: 3,
        explanation:
          "Across Period 3, oxide character moves from basic (Na₂O, MgO) through amphoteric (Al₂O₃) to weakly acidic (SiO₂) and strongly acidic (P₄O₁₀, SO₃, Cl₂O₇, where Cl₂O₇ dissolves in water to form HClO₄). A common trap is assuming SiO₂ is amphoteric like Al₂O₃.",
        guideRef: "Trends Across a Period",
        difficulty: "core",
        hints: [
          "Recall the Period 3 oxide progression from left to right: basic → amphoteric → weakly acidic → acidic.",
          "Check which acid forms when Cl₂O₇ dissolves in water.",
        ],
      },
      {
        id: "chem-periodic-bm6-11",
        question:
          "Unknown element T has 4 occupied electron shells, forms a basic oxide TO, and reacts with chlorine to form the ionic chloride TCl₂. What is the electron configuration of an atom of T, and which group is it in?",
        options: [
          "2,8,8,2; Group II",
          "2,8,2; Group II",
          "2,8,4; Group IV",
          "2,8,8,1; Group I",
        ],
        answerIndex: 0,
        explanation:
          "Formulas TO (with O²⁻) and TCl₂ (with two Cl⁻) show that T forms T²⁺ ions, placing it in Group II (2 outer electrons). Having 4 occupied shells puts T in Period 4, giving configuration 2,8,8,2 (calcium). A common slip is choosing 2,8,2 (magnesium, only 3 shells) or confusing 4 shells with 4 outer electrons.",
        guideRef: "Arrangement of the Periodic Table",
        difficulty: "challenge",
        hints: [
          "From TCl₂ (containing two Cl⁻ ions) and TO (containing one O²⁻ ion), find the charge on ion T.",
          "Match that ion charge to the group number, and match 4 shells to the number of numbers in the configuration.",
        ],
        strategy: "Deduce ion charge from formulas, then combine with shell count",
      },
      {
        id: "chem-periodic-bm6-12",
        question:
          "When equal small pieces of lithium, sodium and potassium are placed on water, sodium and potassium melt into spheres on the surface whereas lithium stays solid. Which explanation best accounts for this?",
        options: [
          "Lithium reacts endothermically with water, cooling itself below freezing point",
          "Lithium is denser than water and sinks immediately so it cannot absorb reaction heat",
          "Lithium has a much higher melting point (181 °C) and releases heat more slowly because it is less reactive",
          "Lithium is coated in an unreactive layer of oil that permanently prevents melting",
        ],
        answerIndex: 2,
        explanation:
          "Lithium melts at 181 °C (much higher than Na at 98 °C and K at 63 °C) AND reacts more gently, so the reaction temperature stays below lithium's melting point. Students sometimes wrongly think lithium's reaction is endothermic, whereas all Group I + water reactions are exothermic.",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "challenge",
        hints: [
          "Compare the melting points of Li (181 °C), Na (98 °C) and K (63 °C).",
          "Also compare how rapidly heat is released by Li versus Na and K.",
        ],
      },
      {
        id: "chem-periodic-bm6-13",
        question:
          "An unknown halogen G is a shiny grey-black solid at room temperature. It reacts only slowly and reversibly with hydrogen gas and fails to displace bromine from aqueous NaBr. Which halogen is G, and what happens when chlorine water is added to aqueous NaG?",
        options: [
          "G is iodine; chlorine water displaces iodine from NaI(aq), turning the solution dark brown",
          "G is bromine; chlorine water gives no reaction with NaBr(aq) because bromine is more reactive",
          "G is iodine; chlorine water gives no reaction with NaI(aq) because iodine is already a solid",
          "G is chlorine; chlorine water turns NaCl(aq) purple as excess chlorine condenses to a solid",
        ],
        answerIndex: 0,
        explanation:
          "A shiny grey-black solid halogen that reacts slowly and reversibly with hydrogen and cannot displace Br⁻ is iodine (I₂). Because chlorine is more reactive than iodine (Cl₂ > Br₂ > I₂), adding chlorine water to NaI(aq) displaces iodine (Cl₂ + 2I⁻ → 2Cl⁻ + I₂), turning the solution dark brown. A common error is assuming a solid halogen cannot be displaced from its aqueous salt.",
        guideRef: "Group VII — The Halogens",
        difficulty: "challenge",
        hints: [
          "Use the room-temperature appearance (shiny grey-black solid) and slow reversible reaction with H₂ to identify G.",
          "Check whether chlorine is more or less reactive than G to predict the displacement outcome.",
        ],
        strategy: "Combine physical state, hydrogen-halide reactivity and displacement clues",
      },
      {
        id: "chem-periodic-bm6-14",
        question:
          "Samples of NaCl, MgCl₂, ZnCl₂ and CuCl₂ are dissolved in four separate beakers of water. How many of the four solutions will be coloured, and which one(s)?",
        options: [
          "Two solutions — ZnCl₂ and CuCl₂, because both metals sit in the d-block",
          "Three solutions — MgCl₂, ZnCl₂ and CuCl₂, because only Group I salts are colourless",
          "One solution — CuCl₂ only (blue), because Na and Mg are main-group metals and Zn²⁺ compounds are colourless",
          "All four solutions, because chloride ions give a pale yellow-green colour in water",
        ],
        answerIndex: 2,
        explanation:
          "Only CuCl₂ gives a coloured (blue) solution due to Cu²⁺ ions. NaCl (Group I) and MgCl₂ (Group II) are colourless, and although zinc sits in the d-block, it is an exception that forms only Zn²⁺ and white/colourless compounds. Counting ZnCl₂ as coloured is a classic IGCSE exam trap.",
        guideRef: "Transition Elements",
        difficulty: "challenge",
        hints: [
          "Check which of Na, Mg, Zn and Cu are main-group metals versus d-block metals.",
          "Recall the important IGCSE exception note about zinc's compounds.",
        ],
        strategy: "Watch out for the zinc exception among d-block compounds",
      },
      {
        id: "chem-periodic-bm6-15",
        question:
          "0.015 mol of chlorine gas reacts completely with excess hydrogen gas: H₂(g) + Cl₂(g) → 2HCl(g). What volume of hydrogen chloride gas is produced at RTP? (Molar gas volume = 24 000 cm³/mol.)",
        options: [
          "180 cm³",
          "360 cm³",
          "1440 cm³",
          "720 cm³",
        ],
        answerIndex: 3,
        explanation:
          "From H₂(g) + Cl₂(g) → 2HCl(g), the Cl₂ : HCl mole ratio is 1 : 2, so 0.015 mol of Cl₂ produces 2 × 0.015 = 0.030 mol of HCl gas. Volume = 0.030 × 24 000 = 720 cm³. The most common error is forgetting the 1 : 2 stoichiometry and computing 0.015 × 24 000 = 360 cm³.",
        guideRef: "Group VII — The Halogens",
        difficulty: "challenge",
        hints: [
          "Look closely at the balanced equation: 1 mol of Cl₂ produces how many moles of HCl?",
          "Multiply moles of HCl gas by the molar gas volume (24 000 cm³/mol).",
        ],
        strategy: "Apply the 1:2 gas mole ratio before multiplying by molar gas volume",
      },
      {
        id: "chem-periodic-bm6-16",
        question:
          "0.46 g of sodium (Ar = 23) is heated in excess chlorine gas: 2Na(s) + Cl₂(g) → 2NaCl(s). What volume of chlorine gas reacts completely at RTP? (Molar gas volume = 24 000 cm³/mol.)",
        options: [
          "120 cm³",
          "240 cm³",
          "480 cm³",
          "960 cm³",
        ],
        answerIndex: 1,
        explanation:
          "Moles of Na = 0.46 ÷ 23 = 0.020 mol. From the 2 : 1 ratio of Na to Cl₂, moles of Cl₂ = 0.020 ÷ 2 = 0.010 mol. Volume of Cl₂ = 0.010 × 24 000 = 240 cm³. Skipping the 2 : 1 ratio gives the tempting distractor 480 cm³, while multiplying instead of dividing by 2 gives 960 cm³.",
        guideRef: "Group I — The Alkali Metals",
        difficulty: "challenge",
        hints: [
          "Find moles of sodium using moles = mass ÷ Ar.",
          "Use the 2 : 1 ratio in 2Na + Cl₂ → 2NaCl to find moles of Cl₂ gas consumed.",
          "Convert moles of Cl₂ to cm³ using 24 000 cm³/mol.",
        ],
        strategy: "Mass → moles of Na → halve for Cl₂ → multiply by 24 000",
      },
      {
        id: "chem-periodic-bm6-17",
        question:
          "With fluorine, the most reactive non-metal, and energy from light or heat, xenon can be made to form XeF₂ and XeF₄. A student concludes that noble gases are therefore just as reactive as halogens. Which evaluation is correct?",
        options: [
          "The student is correct, because xenon has 7 outer electrons like iodine and reacts readily at room temperature",
          "The student is wrong only because xenon is a transition element rather than a Group 0 noble gas",
          "The student is wrong, because inertness describes behaviour under ordinary conditions where noble gases' full outer shells prevent reaction",
          "The student is correct, because helium and neon also react explosively with fluorine at room temperature",
        ],
        answerIndex: 2,
        explanation:
          "Saying noble gases are chemically inert means they do not normally form bonds or ions, because of their full outer shells. Making heavy xenon atoms react with fluorine in special conditions does not make them reactive like halogens. A common trap is thinking that one exception disproves the entire Group 0 pattern.",
        guideRef: "Group 0 — The Noble Gases",
        difficulty: "challenge",
        hints: [
          "Notice the phrase 'under normal/ordinary conditions' in the definition of noble-gas inertness.",
          "Does making one heavy noble gas react with fluorine make Group 0 behave like Group VII?",
        ],
      },
      {
        id: "chem-periodic-bm6-18",
        question:
          "Manganese(IV) oxide (MnO₂) catalyses the decomposition of hydrogen peroxide: 2H₂O₂(aq) → 2H₂O(l) + O₂(g). If 0.050 mol of H₂O₂ decomposes completely at RTP (molar gas volume = 24 000 cm³/mol), what volume of O₂ forms, and how does adding extra MnO₂ affect the final volume?",
        options: [
          "600 cm³, and adding extra MnO₂ leaves the final oxygen volume unchanged",
          "1200 cm³, and adding extra MnO₂ leaves the final oxygen volume unchanged",
          "600 cm³, and adding extra MnO₂ increases the final oxygen volume produced",
          "1200 cm³, and adding extra MnO₂ increases the final oxygen volume produced",
        ],
        answerIndex: 0,
        explanation:
          "From 2H₂O₂ → 2H₂O + O₂, the H₂O₂ : O₂ ratio is 2 : 1, so moles of O₂ = 0.050 ÷ 2 = 0.025 mol, giving 0.025 × 24 000 = 600 cm³ of oxygen. Adding extra catalyst speeds up the reaction rate but does NOT change the total amount of product formed from 0.050 mol of H₂O₂. Both forgetting the 2 : 1 ratio (1200 cm³) and believing more catalyst yields more product are classic exam traps.",
        guideRef: "Transition Elements",
        difficulty: "challenge",
        hints: [
          "Use the 2 : 1 ratio of H₂O₂ to O₂ to calculate moles of O₂, then multiply by 24 000 cm³/mol.",
          "Does a catalyst increase the total yield of product, or only how fast that product forms?",
        ],
        strategy: "Separate reaction rate (catalyst effect) from total stoichiometry (moles of reactant)",
      },
      {
        id: "chem-periodic-bm6-19",
        question:
          "Consider four consecutive Period 3 elements in order of increasing proton number: magnesium, aluminium, silicon and phosphorus. Which property increases from magnesium to silicon and then falls sharply at phosphorus?",
        options: [
          "Number of outer-shell electrons",
          "Atomic radius of the neutral atoms",
          "Acidity of the highest oxide",
          "Melting point of the pure element",
        ],
        answerIndex: 3,
        explanation:
          "Melting point rises from Mg to Al (stronger metallic bonding), peaks at silicon (giant covalent lattice), and drops steeply at phosphorus (simple molecular P₄ with weak van der Waals forces). By contrast, outer electrons and oxide acidity keep rising to phosphorus, while atomic radius decreases steadily across the entire period.",
        guideRef: "Trends Across a Period",
        difficulty: "challenge",
        hints: [
          "Check each property across Mg → Al → Si → P: which one shows a dramatic peak at giant covalent silicon?",
          "Eliminate properties that change smoothly in one direction all the way across Period 3.",
        ],
      },
      {
        id: "chem-periodic-bm6-20",
        question:
          "Four elements are described by laboratory clues: (1) soft metal that melts into a ball on water; (2) red-brown liquid that displaces iodine from KI; (3) inert gas glowing red-orange in discharge tubes; (4) hard metal catalysing the Haber process. Which ordered list identifies (1), (2), (3) and (4)?",
        options: [
          "Lithium, bromine, argon, nickel",
          "Sodium, bromine, neon, iron",
          "Potassium, chlorine, neon, iron",
          "Sodium, iodine, helium, vanadium",
        ],
        answerIndex: 1,
        explanation:
          "Sodium melts into a ball on water (whereas lithium stays solid and potassium ignites with a lilac flame); bromine is the red-brown liquid halogen that displaces I₂ from KI; neon glows red-orange in electric discharge tubes; and iron catalyses the Haber process. Every distractor swaps at least one signature clue from a neighbouring element.",
        guideRef: "Arrangement of the Periodic Table",
        difficulty: "challenge",
        hints: [
          "Match each clue one by one: which halogen is a red-brown liquid at room temperature?",
          "Which Group I metal melts to a ball on water without necessarily catching fire with a lilac flame?",
          "Confirm the discharge-tube gas (red-orange glow) and the Haber catalyst.",
        ],
        strategy: "Eliminate distractors clue by clue across all four groups/blocks",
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
