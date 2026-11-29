import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-bonding-bm1-11",
    question:
      "When a chlorine atom (Group 7) gains one electron during ionic bond formation, what type of particle does it become?",
    options: [
      "A negatively charged ion (anion)",
      "A positively charged ion (cation)",
      "A neutral simple covalent molecule",
      "A positive metal ion with a full shell",
    ],
    answerIndex: 0,
    explanation:
      "A non-metal atom such as chlorine gains electrons, giving it more negatively charged electrons than positively charged protons, so it becomes a negative ion called an anion (Cl⁻). A common trap is mixing up cation (positive ion formed when metals lose electrons) and anion (negative ion formed when non-metals gain electrons).",
    difficulty: "warmup",
    hints: [
      "Electrons carry a negative charge — what happens to an atom's overall charge when it gains one?",
      "Recall the specific name for a negative ion as opposed to a positive cation.",
    ],
    strategy: "Link electron gain to charge sign and ion name",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-12",
    question:
      "Sulfur is a Group 6 non-metal with the atomic electron configuration 2,8,6. What is the electron configuration of a sulfide ion, S²⁻?",
    options: ["2,8,4", "2,8,6", "2,8", "2,8,8"],
    answerIndex: 3,
    explanation:
      "Sulfur has 6 outer-shell electrons and needs 2 more to complete its third shell of 8, achieving the stable noble-gas configuration 2,8,8 (S²⁻). Students often fall into the trap of subtracting 2 electrons to get 2,8,4 because they misread the minus sign in 2− as losing electrons instead of gaining negatively charged electrons.",
    difficulty: "warmup",
    hints: [
      "A 2− charge means the atom has gained two extra electrons.",
      "Add 2 electrons to sulfur's outer shell of 6.",
    ],
    strategy: "Adjust outer-shell electron count for ion charge",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-13",
    question:
      "When drawing a dot-and-cross diagram for magnesium chloride (MgCl₂), why are dots used for one element's electrons and crosses for the other's?",
    options: [
      "To show that metal electrons carry a positive charge while non-metal electrons are negative",
      "To separate inner-shell electrons from outer-shell electrons inside the same atom",
      "To show which element each outer-shell electron originally came from during transfer",
      "To show that one element forms covalent bonds while the other forms ionic bonds",
    ],
    answerIndex: 2,
    explanation:
      "All electrons are physically identical, so dots and crosses are simply a visual convention in dot-and-cross diagrams to track which element each outer-shell electron started on before transfer. A common misconception is thinking dots and crosses represent different kinds or charges of electrons, or inner versus outer shells (only outer-shell electrons are drawn).",
    difficulty: "core",
    hints: [
      "Are electrons from magnesium physically different from electrons from chlorine?",
      "Think about what a dot-and-cross diagram is designed to help you trace.",
    ],
    strategy: "Recall dot-and-cross diagram conventions",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-14",
    question:
      "Potassium (Group 1) reacts with sulfur (Group 6) to form the ionic compound potassium sulfide. What is its chemical formula?",
    options: ["K₂S", "KS", "KS₂", "K₂S₃"],
    answerIndex: 0,
    explanation:
      "Potassium is in Group 1 so it loses 1 electron to form K⁺, while sulfur is in Group 6 so it gains 2 electrons to form S²⁻. Two K⁺ ions are needed to balance one S²⁻ ion (+2 and −2 sum to zero), giving K₂S. Students frequently swap the subscripts and write KS₂ by putting the 2 next to sulfur instead of potassium.",
    difficulty: "core",
    hints: [
      "Use the Periodic Table groups to determine the ion charges of potassium and sulfur.",
      "Potassium forms K⁺ and sulfur forms S²⁻ — how many K⁺ ions cancel one S²⁻ ion?",
    ],
    strategy: "Balance total positive and negative charges to zero",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-15",
    question:
      "When one magnesium atom (Group 2) reacts with one oxygen atom (Group 6) to form magnesium oxide (MgO), how are the electrons transferred?",
    options: [
      "1 electron is transferred from oxygen to magnesium",
      "2 electrons are transferred from magnesium to oxygen",
      "2 electrons are transferred from oxygen to magnesium",
      "1 electron is transferred from magnesium to oxygen",
    ],
    answerIndex: 1,
    explanation:
      "Magnesium is a Group 2 metal with 2 outer electrons and loses both to become Mg²⁺, while oxygen (Group 6, 6 outer electrons) gains those 2 electrons to complete its outer shell as O²⁻. A frequent mistake is reversing the direction of transfer or thinking only 1 electron moves because the formula MgO has a 1:1 ratio.",
    difficulty: "core",
    hints: [
      "In ionic bonding, electrons always move from the metal atom to the non-metal atom.",
      "Check how many outer electrons a Group 2 metal loses to achieve a full shell.",
    ],
    strategy: "Match group number to electrons lost and gained",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-16",
    question:
      "Which pair of ions both have the noble-gas electron configuration 2,8 (matching neon, atomic number 10)?",
    options: [
      "Li⁺ and Cl⁻",
      "K⁺ and F⁻",
      "Ca²⁺ and O²⁻",
      "Mg²⁺ and F⁻",
    ],
    answerIndex: 3,
    explanation:
      "A magnesium atom (2,8,2) loses 2 electrons to form Mg²⁺ (2,8), and a fluorine atom (2,7) gains 1 electron to form F⁻ (2,8) — both have 10 electrons matching neon. A common trap is choosing pairs like Ca²⁺ and O²⁻ without counting shells: Ca²⁺ has 18 electrons (2,8,8, argon), whereas O²⁻ has 10 electrons (2,8, neon).",
    difficulty: "core",
    hints: [
      "Count the total number of electrons in each ion after electrons have been lost or gained.",
      "An electron configuration of 2,8 means exactly 10 electrons in total.",
    ],
    strategy: "Count electrons after ion formation",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-17",
    question:
      "During an ionic reaction, a neutral chlorine atom gains an electron to form a chloride ion. Which equation correctly represents this change?",
    options: [
      "Cl → Cl⁻ + e⁻",
      "Cl + 2e⁻ → Cl²⁻",
      "Cl + e⁻ → Cl⁻",
      "Cl − e⁻ → Cl⁺",
    ],
    answerIndex: 2,
    explanation:
      "A Group 7 chlorine atom has 7 outer electrons and gains 1 electron to reach a full shell of 8, forming Cl⁻: Cl + e⁻ → Cl⁻. Students often confuse gaining and losing equations and write Cl → Cl⁻ + e⁻, which incorrectly shows an electron being released on the product side and fails to balance electrical charge.",
    difficulty: "core",
    hints: [
      "If an atom gains an electron, should the electron appear on the reactant (left) or product (right) side?",
      "Check that total charge on the left side equals total charge on the right side.",
    ],
    strategy: "Balance both atoms and total charge in ionic equations",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-18",
    question:
      "One magnesium atom (dots) reacts with two chlorine atoms (crosses) to form magnesium chloride (MgCl₂). Which description of the resulting dot-and-cross diagram is correct?",
    options: [
      "One Mg²⁺ ion with an empty outer shell and two Cl⁻ ions each showing 7 crosses and 1 dot",
      "One Mg²⁺ ion sharing two overlapping pairs of electrons directly with two chlorine atoms",
      "Two Mg⁺ ions with full outer shells and one Cl²⁻ ion showing 6 crosses and 2 transferred dots",
      "One Mg²⁺ ion with 2 dots still in its outer shell and two Cl⁻ ions each showing 8 crosses",
    ],
    answerIndex: 0,
    explanation:
      "Magnesium transfers 1 outer electron (dot) to each of the two chlorine atoms, producing one Mg²⁺ ion (empty third shell) and two Cl⁻ ions, each now having 7 original crosses plus 1 transferred dot to complete an octet of 8. A common error is drawing overlapping electron circles as if MgCl₂ were covalent, or placing both of magnesium's dots onto a single chlorine atom.",
    difficulty: "challenge",
    hints: [
      "Magnesium has 2 outer electrons to give away, and each chlorine atom can accept only 1.",
      "Because MgCl₂ is ionic, the ions are drawn separately with charges, not with overlapping shared pairs.",
    ],
    strategy: "Track every transferred dot from metal to non-metal",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-19",
    question:
      "An unknown metal X reacts with oxygen to form an ionic oxide with the formula X₂O. Which group of the Periodic Table is metal X most likely in?",
    options: [
      "Group 2, because each atom of X loses two electrons to balance oxygen",
      "Group 1, because two +1 ions are needed to balance one O²⁻ ion",
      "Group 6, because each atom of X gains two electrons from oxygen",
      "Group 7, because each atom of X forms a −1 ion with a full shell",
    ],
    answerIndex: 1,
    explanation:
      "Oxygen is in Group 6 and forms O²⁻ ions. Since the neutral formula is X₂O, two X ions must supply a total charge of +2, meaning each ion is X⁺ — typical of a Group 1 metal losing 1 outer electron. Students often fall for the trap of reading the subscript 2 in X₂O as the charge on X and picking Group 2.",
    difficulty: "challenge",
    hints: [
      "Start with the known charge on the oxide ion: oxygen is in Group 6, so it forms O²⁻.",
      "Set up 2 × (charge on X) + (−2) = 0 and solve for the charge on one X ion.",
    ],
    strategy: "Work backwards from formula subscripts to ion charge",
    guideRef: "Ionic Bonding",
  },
  {
    id: "chem-bonding-bm1-20",
    question:
      "A metal M forms M³⁺ ions and reacts with a Group 6 non-metal Y to form a neutral ionic compound. What is its formula, and how many electrons are transferred per formula unit?",
    options: [
      "M₃Y₂, with 3 electrons transferred in total",
      "MY, with 2 electrons transferred in total",
      "M₂Y₃, with 3 electrons transferred in total",
      "M₂Y₃, with 6 electrons transferred in total",
    ],
    answerIndex: 3,
    explanation:
      "A Group 6 non-metal forms Y²⁻ ions. To cancel charges between M³⁺ and Y²⁻, you need two M³⁺ ions (+6) and three Y²⁻ ions (−6), giving M₂Y₃. Because each of the two M atoms loses 3 electrons (and each of the three Y atoms gains 2), exactly 6 electrons are transferred per formula unit. A classic trap is finding M₂Y₃ correctly but quoting only 3 electrons (the loss from one M atom) instead of 6.",
    difficulty: "challenge",
    hints: [
      "First find the charge on Y from Group 6, then find the lowest common multiple of 3 and 2.",
      "Multiply the number of M atoms in the formula by the number of electrons each M atom loses.",
    ],
    strategy: "Use lowest common multiple for both formula and electron count",
    guideRef: "Ionic Bonding",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-bonding-bm2-11",
    question:
      "Why does a crystal of potassium chloride (KCl) shatter when hit sharply with a hammer instead of bending into a new shape?",
    options: [
      "Displacing a layer brings identically charged ions into alignment, causing repulsion that splits the crystal",
      "Hammering snaps the weak intermolecular forces holding separate KCl molecules loosely together",
      "Impact drives the delocalised electrons out of the layers so the positive potassium ions collapse",
      "Striking the crystal converts strong ionic attractions into weak single covalent bonds along the crack",
    ],
    answerIndex: 0,
    explanation:
      "Ionic crystals are brittle because shifting one layer of ions by a single step aligns positive ions next to positive ions and negative ions next to negative ions; these like charges strongly repel each other and cleave the lattice apart. Students often mistakenly blame weak intermolecular forces, forgetting that ionic compounds are giant lattices rather than molecules.",
    difficulty: "warmup",
    hints: [
      "Picture a neat alternating grid of + and − ions, then slide the top row one place sideways.",
      "What happens when a + ion sits directly next to another + ion?",
    ],
    strategy: "Trace ion alignment after a mechanical shift",
    guideRef: "Properties of Ionic Compounds",
  },
  {
    id: "chem-bonding-bm2-12",
    question:
      "When hydrogen atoms form covalent bonds in molecules such as H₂, HCl, or H₂O, how many outer-shell electrons does each hydrogen atom need for a full shell?",
    options: [
      "8 electrons, to match neon",
      "6 electrons, to match carbon",
      "4 electrons, to match beryllium",
      "2 electrons, to match helium",
    ],
    answerIndex: 3,
    explanation:
      "Hydrogen only has the first electron shell, which holds a maximum of 2 electrons (matching helium). By sharing one pair of electrons in a single covalent bond, hydrogen achieves its full shell of 2. A very common exam mistake is applying the octet rule of 8 to hydrogen and drawing lone pairs around H atoms.",
    difficulty: "warmup",
    hints: [
      "Which noble gas sits at the end of Period 1 next to hydrogen?",
      "Remember how many electrons fit in the first electron shell.",
    ],
    strategy: "Recall Period 1 shell capacity",
    guideRef: "Covalent Bonding & Simple Molecules",
  },
  {
    id: "chem-bonding-bm2-13",
    question:
      "Many ionic compounds such as sodium chloride dissolve readily in water. Which statement best explains why this happens?",
    options: [
      "Water molecules react with the ions to convert them into neutral covalent gas molecules",
      "Water molecules slip inside the crystal while keeping the giant ionic lattice rigidly intact",
      "Polar water molecules are attracted to the ions and pull them away from the giant ionic lattice",
      "Water donates free electrons to the metal ions so they separate into neutral solid atoms",
    ],
    answerIndex: 2,
    explanation:
      "Water is a polar solvent: its molecules are attracted to the oppositely charged ions on the surface of the ionic crystal and pull them away from the lattice so they disperse as free-moving ions in solution. A common misconception is thinking ionic solids remain intact as tiny crystal grains or react to turn into neutral molecules when dissolved.",
    difficulty: "core",
    hints: [
      "What property of water molecules allows them to interact with charged ions?",
      "To dissolve an ionic lattice, the ions must be pulled away from one another.",
    ],
    strategy: "Connect solvent polarity to ion separation",
    guideRef: "Properties of Ionic Compounds",
  },
  {
    id: "chem-bonding-bm2-14",
    question:
      "In a dot-and-cross diagram of a water molecule (H₂O), how many bonding pairs and how many lone pairs surround the oxygen atom?",
    options: [
      "2 bonding pairs and 2 lone pairs",
      "4 bonding pairs and 0 lone pairs",
      "2 bonding pairs and 1 lone pair",
      "1 bonding pair and 3 lone pairs",
    ],
    answerIndex: 0,
    explanation:
      "Oxygen (Group 6) has 6 outer-shell electrons. It uses 2 of them to form two single covalent bonds with the two hydrogen atoms (2 bonding pairs), leaving 4 unused outer electrons arranged as 2 lone pairs. Students often forget oxygen's unused electrons or mix up water (2 bonding, 2 lone) with ammonia (3 bonding, 1 lone).",
    difficulty: "core",
    hints: [
      "Oxygen is in Group 6, so it starts with 6 outer-shell electrons.",
      "Count how many electrons oxygen uses to bond to two H atoms, then group the leftover electrons into pairs.",
    ],
    strategy: "Subtract bonding electrons from outer-shell total to find lone pairs",
    guideRef: "Covalent Bonding & Simple Molecules",
  },
  {
    id: "chem-bonding-bm2-15",
    question:
      "Which description accurately matches the dot-and-cross diagram of a chlorine molecule (Cl₂)?",
    options: [
      "Two shared pairs forming a double bond, with two lone pairs left on each chlorine atom",
      "One shared pair forming a single bond, with three lone pairs left on each chlorine atom",
      "One shared pair forming a single bond, with no lone pairs left on either chlorine atom",
      "Three shared pairs forming a triple bond, with one lone pair left on each chlorine atom",
    ],
    answerIndex: 1,
    explanation:
      "Each Group 7 chlorine atom has 7 outer electrons and needs just 1 more to reach 8, so the two Cl atoms share 1 pair of electrons (a single bond) and each retains its remaining 6 outer electrons as 3 lone pairs. A frequent exam error is omitting the three lone pairs on each chlorine atom, leaving only 2 electrons drawn around each Cl.",
    difficulty: "core",
    hints: [
      "Chlorine is in Group 7 — how many more electrons does each atom need to reach 8?",
      "After sharing 1 electron in the bond, how many of chlorine's 7 outer electrons remain unbonded?",
    ],
    strategy: "Verify each atom reaches an octet including lone pairs",
    guideRef: "Covalent Bonding & Simple Molecules",
  },
  {
    id: "chem-bonding-bm2-16",
    question:
      "In a dot-and-cross diagram of an oxygen molecule (O₂), how many electrons in total sit inside the overlapping region between the two oxygen atoms?",
    options: [
      "2 electrons, representing a single bond",
      "6 electrons, representing a triple bond",
      "8 electrons, representing a full outer shell",
      "4 electrons, representing a double bond",
    ],
    answerIndex: 3,
    explanation:
      "Each oxygen atom (Group 6) needs 2 more electrons to achieve an octet, so the two atoms share 2 pairs of electrons — a double bond consisting of 4 shared electrons in total inside the overlap. A common trap is confusing the number of shared pairs (2) with the total number of shared electrons (4).",
    difficulty: "core",
    hints: [
      "Oxygen forms a double bond (O=O) — how many shared pairs is a double bond?",
      "Each shared pair contains 2 electrons, so multiply the number of pairs by 2.",
    ],
    strategy: "Distinguish shared pairs from individual electrons",
    guideRef: "Covalent Bonding & Simple Molecules",
  },
  {
    id: "chem-bonding-bm2-17",
    question:
      "Liquid ammonia (NH₃) boils at −33 °C to become ammonia gas. Which bonds or forces are overcome when liquid ammonia boils?",
    options: [
      "The strong N–H covalent bonds inside every ammonia molecule",
      "The strong electrostatic attractions between N³⁻ and H⁺ ions",
      "The weak intermolecular forces between separate NH₃ molecules",
      "Both the N–H covalent bonds and the weak intermolecular forces",
    ],
    answerIndex: 2,
    explanation:
      "Ammonia is a simple molecular substance. Boiling separates whole NH₃ molecules from one another by overcoming only the weak intermolecular forces between them — the strong N–H covalent bonds inside each molecule remain completely intact. The classic trap is thinking boiling breaks covalent bonds inside molecules, which would decompose NH₃ into N₂ and H₂ instead of forming ammonia gas.",
    difficulty: "core",
    hints: [
      "Does boiling ammonia turn it into nitrogen and hydrogen elements, or does it stay as NH₃ molecules?",
      "Distinguish forces inside each molecule from forces between separate molecules.",
    ],
    strategy: "Separate intramolecular bonds from intermolecular forces",
    guideRef: "Covalent Bonding & Simple Molecules",
  },
  {
    id: "chem-bonding-bm2-18",
    question:
      "A student tests three samples in a lamp circuit: dry potassium bromide crystals, potassium bromide dissolved in water, and pure liquid water. The lamp lights brightly only with the potassium bromide solution. Why?",
    options: [
      "Dissolving breaks the lattice into free-moving K⁺ and Br⁻ ions, whereas solid KBr has fixed ions and pure water is molecular",
      "Water strips delocalised electrons from potassium atoms, whereas solid KBr locks those electrons inside covalent bonds",
      "Dry KBr consists of neutral molecules with no charged particles, which split into mobile electrons only in water",
      "Pure water has fixed positive ions in a rigid lattice that are unlocked only when solid potassium bromide is stirred in",
    ],
    answerIndex: 0,
    explanation:
      "Potassium bromide is an ionic compound: its ions are locked in fixed lattice positions when dry, so it cannot conduct, whereas dissolving in water dissociates the lattice into mobile K⁺ and Br⁻ ions that carry electric current. Pure water consists of simple covalent molecules without mobile ions or delocalised electrons. A common misconception is claiming that ionic solutions conduct via free electrons rather than mobile ions.",
    difficulty: "challenge",
    hints: [
      "Identify the structure type of potassium bromide and of pure water.",
      "Electrical conduction requires charged particles that are free to move — which sample provides mobile ions?",
    ],
    strategy: "Check both presence and mobility of charge carriers",
    guideRef: "Properties of Ionic Compounds",
  },
  {
    id: "chem-bonding-bm2-19",
    question:
      "Which of these simple covalent molecules has NO lone pairs of electrons on any of its atoms?",
    options: [
      "Water (H₂O)",
      "Methane (CH₄)",
      "Hydrogen chloride (HCl)",
      "Nitrogen (N₂)",
    ],
    answerIndex: 1,
    explanation:
      "In methane (CH₄), carbon (Group 4) uses all 4 of its outer electrons to form four single covalent bonds with four hydrogen atoms, leaving 0 lone pairs on carbon and 0 on each hydrogen. Water has 2 lone pairs on oxygen, HCl has 3 lone pairs on chlorine, and N₂ has 1 lone pair on each nitrogen — students often forget lone pairs on nitrogen in N₂ because they focus only on the triple bond.",
    difficulty: "challenge",
    hints: [
      "Check how many outer electrons the non-hydrogen atom has, and subtract how many it uses in covalent bonds.",
      "Which Group 4 atom uses all four of its outer electrons to form single bonds?",
    ],
    strategy: "Check every atom in each molecule for unbonded outer pairs",
    guideRef: "Covalent Bonding & Simple Molecules",
  },
  {
    id: "chem-bonding-bm2-20",
    question:
      "Calcium oxide (CaO) has a much higher melting point than potassium chloride (KCl). Which factor best explains this difference?",
    options: [
      "CaO is a giant covalent network of shared electron pairs, whereas KCl is a simple molecular solid",
      "CaO has weak covalent bonds inside molecules, whereas KCl has weaker intermolecular forces",
      "CaO contains twice as many ions per formula unit as KCl, creating a much denser giant lattice",
      "Ca²⁺ and O²⁻ carry larger charges than K⁺ and Cl⁻, creating stronger electrostatic attractions",
    ],
    answerIndex: 3,
    explanation:
      "Both CaO and KCl form giant ionic lattices with a 1:1 ion ratio, but CaO is made of doubly charged Ca²⁺ and O²⁻ ions whereas KCl is made of singly charged K⁺ and Cl⁻ ions. Because electrostatic attraction increases with ion charge, much more thermal energy is required to overcome the attractions in CaO. Students often mistakenly reclassify high-melting ionic oxides like CaO as giant covalent structures.",
    difficulty: "challenge",
    hints: [
      "First confirm that both compounds are metal + non-metal, so both are giant ionic lattices.",
      "Compare the charges on Ca²⁺ and O²⁻ with the charges on K⁺ and Cl⁻.",
    ],
    strategy: "Compare ion charge magnitudes in ionic lattices",
    guideRef: "Properties of Ionic Compounds",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-bonding-bm3-11",
    question:
      "In the giant covalent network of silicon(IV) oxide (SiO₂), how many silicon atoms is each oxygen atom covalently bonded to?",
    options: ["1", "3", "4", "2"],
    answerIndex: 3,
    explanation:
      "In silicon(IV) oxide, each silicon atom forms 4 covalent bonds to oxygen atoms and each oxygen atom bridges between 2 silicon atoms, giving the overall Si:O ratio of 1:2. A common trap is answering 4 by mixing up the number of bonds formed by silicon (4) with the number formed by oxygen (2).",
    difficulty: "warmup",
    hints: [
      "Oxygen is in Group 6 — how many covalent bonds does an oxygen atom normally form to complete its outer shell?",
      "Remember that in SiO₂ each silicon bonds to 4 oxygens while each oxygen bridges between silicon atoms.",
    ],
    strategy: "Use oxygen's bonding capacity in the SiO₂ network",
    guideRef: "Giant Covalent Structures",
  },
  {
    id: "chem-bonding-bm3-12",
    question:
      "Diamond, graphite, and Buckminsterfullerene (C₆₀) are described as allotropes of carbon. What are allotropes?",
    options: [
      "Different structural forms of the same element in the same physical state",
      "Atoms of the same element containing different numbers of neutrons",
      "Compounds made when carbon bonds with different non-metal elements",
      "Samples of the same substance existing as a solid, liquid, and gas",
    ],
    answerIndex: 0,
    explanation:
      "Allotropes are different structural arrangements of atoms of the same element in the same physical state — here solid carbon arranged as diamond, graphite, or C₆₀ spheres. A very common misconception is confusing allotropes (different structures of an element) with isotopes (atoms of the same element with different neutron numbers).",
    difficulty: "warmup",
    hints: [
      "Are diamond, graphite, and C₆₀ compounds, or are they all pure carbon?",
      "Do they differ in the nucleus (neutrons) or in how the atoms are bonded together?",
    ],
    strategy: "Distinguish allotropes from isotopes and states of matter",
    guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
  },
  {
    id: "chem-bonding-bm3-13",
    question:
      "Graphite is soft enough to leave grey marks on paper, yet it has a very high melting point. Why does graphite need so much energy to melt?",
    options: [
      "Strong electrostatic attractions between alternating carbon ions throughout the layers must be overcome",
      "Many strong covalent bonds linking carbon atoms within the giant hexagonal layers must be broken",
      "A dense metallic sea of delocalised electrons holds adjacent hexagonal sheets rigidly bonded together",
      "Unusually strong intermolecular forces between small discrete hexagonal carbon molecules must be overcome",
    ],
    answerIndex: 1,
    explanation:
      "Although only weak forces act between graphite's layers (allowing layers to slide easily so it feels soft), graphite is still a giant covalent lattice. Melting it requires breaking enormous numbers of strong C–C covalent bonds within the giant layers, demanding a very high temperature. Students often assume that because graphite is soft, its covalent bonds must be weak or its melting point must be low.",
    difficulty: "core",
    hints: [
      "Softness depends on layers sliding past each other, whereas melting breaks down the giant layers themselves.",
      "What type of strong bond holds carbon atoms together inside each hexagonal layer?",
    ],
    strategy: "Separate interlayer sliding from intralayer bond breaking",
    guideRef: "Giant Covalent Structures",
  },
  {
    id: "chem-bonding-bm3-14",
    question:
      "Silicon(IV) oxide (SiO₂) is used to make glass and optical fibres. Which set of properties matches its giant covalent network structure?",
    options: [
      "Low melting point, soft slippery texture, and good electrical conductivity when molten",
      "High melting point, malleable bending layers, and strong electrical conductivity when solid",
      "Very high melting point, great hardness, and no electrical conductivity in any state",
      "Low melting point, brittle crystal structure, and good electrical conductivity in water",
    ],
    answerIndex: 2,
    explanation:
      "Because silicon(IV) oxide consists of a rigid 3D giant covalent lattice with all outer electrons localised in strong Si–O covalent bonds, it is very hard, has a very high melting point (around 1710 °C), and has no free ions or delocalised electrons to conduct electricity. Students sometimes think molten SiO₂ conducts like an ionic compound, forgetting that it contains neutral covalently bonded atoms, not ions.",
    difficulty: "core",
    hints: [
      "Compare silicon(IV) oxide's 3D network with diamond — both have rigid covalent networks and no delocalised electrons.",
      "Check whether SiO₂ contains any mobile ions or free electrons.",
    ],
    strategy: "Map giant covalent network features to macroscopic properties",
    guideRef: "Giant Covalent Structures",
  },
  {
    id: "chem-bonding-bm3-15",
    question:
      "Why is graphite widely used to make inert electrodes for electrolysis?",
    options: [
      "It has a very high melting point and conducts electricity via delocalised electrons",
      "It melts easily at low temperatures and releases mobile carbon ions into solution",
      "It forms a rigid tetrahedral lattice where all four outer electrons carry current",
      "It consists of discrete molecules whose weak forces allow electrons to jump between cages",
    ],
    answerIndex: 0,
    explanation:
      "Graphite is ideal for electrodes because it conducts electricity well (one delocalised electron per carbon atom moves freely along its layers) and has a very high melting point due to its giant covalent layers, allowing it to withstand hot molten electrolytes. A common trap is saying graphite conducts via mobile carbon ions, or confusing its layered structure with diamond's tetrahedral lattice.",
    difficulty: "core",
    hints: [
      "What two key physical properties does an electrolysis electrode need, especially in molten salts?",
      "Recall which particle carries electric charge through solid graphite.",
    ],
    strategy: "Link industrial use to structure-derived properties",
    guideRef: "Giant Covalent Structures",
  },
  {
    id: "chem-bonding-bm3-16",
    question:
      "How are the carbon atoms arranged in Buckminsterfullerene (C₆₀)?",
    options: [
      "In a continuous three-dimensional tetrahedral lattice where every carbon bonds to four neighbours",
      "In flat infinite sheets of hexagonal rings extending continuously throughout the entire crystal",
      "In long unbranched chains of sixty carbon atoms linked by alternating triple and single bonds",
      "In discrete hollow spherical molecules of sixty carbon atoms arranged in pentagons and hexagons",
    ],
    answerIndex: 3,
    explanation:
      "Buckminsterfullerene (C₆₀) is a simple molecular allotrope of carbon made of discrete football-shaped hollow spheres, each containing exactly 60 carbon atoms arranged in rings of pentagons and hexagons with every carbon bonded to 3 neighbours. A common error is describing C₆₀ as a giant covalent lattice like diamond or graphite.",
    difficulty: "core",
    hints: [
      "Think about the famous football-like geometry of a C₆₀ molecule.",
      "Remember that C₆₀ consists of discrete 60-atom molecules, not an infinite lattice.",
    ],
    strategy: "Contrast C₆₀ discrete cages with giant covalent lattices",
    guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
  },
  {
    id: "chem-bonding-bm3-17",
    question:
      "Which pairing correctly describes the geometric arrangement of covalently bonded carbon atoms in diamond and in graphite?",
    options: [
      "Diamond: flat hexagonal layers; Graphite: rigid 3D tetrahedral network",
      "Diamond: hollow spherical cages; Graphite: alternating 3D ionic lattice",
      "Diamond: rigid 3D tetrahedral network; Graphite: flat hexagonal layers",
      "Diamond: linear diatomic chains; Graphite: rigid 3D tetrahedral network",
    ],
    answerIndex: 2,
    explanation:
      "In diamond, each carbon forms 4 covalent bonds in a rigid 3D tetrahedral network, giving extreme hardness. In graphite, each carbon forms 3 covalent bonds within flat hexagonal layers stacked on top of each other. Students occasionally swap the two geometries under exam pressure, placing hexagonal layers in diamond instead of graphite.",
    difficulty: "core",
    hints: [
      "Four bonds pointing evenly in 3D space around a carbon atom form a tetrahedral arrangement.",
      "Three bonds in a flat plane around each carbon atom tile into flat six-sided rings.",
    ],
    strategy: "Match coordination number (4 vs 3) to 3D vs 2D geometry",
    guideRef: "Giant Covalent Structures",
  },
  {
    id: "chem-bonding-bm3-18",
    question:
      "Why is solid Buckminsterfullerene (C₆₀) soft and slippery?",
    options: [
      "Its covalent bonds inside each C₆₀ sphere are unusually weak and break under light pressure",
      "Its discrete spherical C₆₀ molecules roll over one another easily due to weak intermolecular forces",
      "Its continuous flat hexagonal sheets slide over each other across the whole crystal lattice",
      "Its positive carbon ions slide smoothly through a mobile sea of delocalised metallic electrons",
    ],
    answerIndex: 1,
    explanation:
      "Solid C₆₀ consists of discrete spherical molecules held together only by weak intermolecular forces, so the spheres can roll over one another easily, making the solid soft and slippery. Two classic traps are claiming C₆₀ has weak covalent bonds (false — C–C bonds inside each cage are strong) or confusing C₆₀'s rolling spheres with graphite's flat sliding sheets.",
    difficulty: "challenge",
    hints: [
      "First classify C₆₀: is it made of flat giant sheets or discrete ball-shaped molecules?",
      "What type of attraction exists between neighbouring C₆₀ spheres?",
    ],
    strategy: "Link molecular shape and weak IMFs to softness",
    guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
  },
  {
    id: "chem-bonding-bm3-19",
    question:
      "Silicon(IV) oxide has the formula SiO₂, yet it does NOT consist of individual SiO₂ molecules. What does the formula SiO₂ represent?",
    options: [
      "The simplest 1:2 ratio of silicon to oxygen atoms in a continuous giant covalent network",
      "The exact number of atoms joined by two double bonds inside one independent molecule",
      "The charge balance between one Si⁴⁺ cation and two O²⁻ anions in a giant ionic lattice",
      "The ratio of delocalised electrons to silicon atoms spread across flat hexagonal layers",
    ],
    answerIndex: 0,
    explanation:
      "Like other giant structures, silicon(IV) oxide has no discrete molecules; its formula SiO₂ states the simplest whole-number ratio of atoms (1 Si : 2 O) across the continuous macromolecular lattice where every silicon bonds to 4 oxygens and every oxygen bonds to 2 silicons. A frequent misconception is treating SiO₂ as a linear double-bonded molecule like CO₂ simply because both formulas look similar.",
    difficulty: "challenge",
    hints: [
      "Compare the giant covalent network of SiO₂ with simple molecular CO₂.",
      "If millions of atoms are joined together, what can a short formula like SiO₂ tell us?",
    ],
    strategy: "Interpret chemical formulae of giant vs molecular structures",
    guideRef: "Giant Covalent Structures",
  },
  {
    id: "chem-bonding-bm3-20",
    question:
      "A tiny crystal of pure graphite contains 6 × 10²⁰ carbon atoms. How many delocalised electrons are present in this crystal, and how many covalent bonds does each carbon atom form?",
    options: [
      "2 × 10²⁰ delocalised electrons, with each carbon forming 4 covalent bonds",
      "1.8 × 10²¹ delocalised electrons, with each carbon forming 1 covalent bond",
      "1.2 × 10²¹ delocalised electrons, with each carbon forming 2 covalent bonds",
      "6 × 10²⁰ delocalised electrons, with each carbon forming 3 covalent bonds",
    ],
    answerIndex: 3,
    explanation:
      "Every carbon atom has 4 outer-shell electrons. In graphite, each carbon forms 3 strong covalent bonds within its hexagonal layer, leaving exactly 1 delocalised electron per carbon atom — so 6 × 10²⁰ carbon atoms provide 6 × 10²⁰ delocalised electrons. A common mistake is multiplying by 3 (giving 1.8 × 10²¹), which counts the bonding electrons per carbon instead of the 1 delocalised electron.",
    difficulty: "challenge",
    hints: [
      "Carbon is in Group 4 (4 outer electrons) and uses 3 of them in covalent bonds in graphite.",
      "Multiply the number of carbon atoms by how many delocalised electrons each single carbon contributes.",
    ],
    strategy: "Count bonding vs delocalised electrons per carbon atom",
    guideRef: "Giant Covalent Structures",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-bonding-bm4-11",
    question:
      "Copper is used for the bases of cooking pans because it is an excellent thermal conductor. What feature of metallic bonding explains this rapid heat transfer?",
    options: [
      "Its positive copper ions detach from the lattice and flow through the solid pan",
      "Weak intermolecular forces between copper molecules vibrate easily at low temperatures",
      "Its mobile delocalised electrons transfer kinetic energy rapidly through the lattice",
      "Strong directional covalent bonds carry thermal energy along rigid chains of atoms",
    ],
    answerIndex: 2,
    explanation:
      "In metals, the sea of delocalised electrons is free to move rapidly throughout the giant metallic lattice, transferring kinetic (thermal) energy quickly from the hot region to cooler regions. A common misconception is thinking the positive metal ions leave their lattice positions to flow through the solid metal.",
    difficulty: "warmup",
    hints: [
      "Which particles in a solid metal are free to move from one region to another?",
      "Think about how those same mobile particles explain both electrical and thermal conductivity.",
    ],
    strategy: "Connect delocalised electron mobility to energy transfer",
    guideRef: "Metallic Bonding",
  },
  {
    id: "chem-bonding-bm4-12",
    question:
      "Pure aluminium can be stretched into long, thin electrical cables without snapping (it is ductile). Why does the metal stretch smoothly rather than shattering?",
    options: [
      "Layers of positive ions slide over each other while the electron sea reforms around them",
      "Aluminium atoms share directional covalent bonds that stretch like springs without breaking",
      "Alternating positive and negative aluminium ions attract each other more strongly when pulled",
      "Weak intermolecular forces between discrete aluminium molecules let them slide apart easily",
    ],
    answerIndex: 0,
    explanation:
      "Both malleability and ductility arise because metallic bonding is non-directional: layers of positive metal ions can slide past each other while the mobile sea of delocalised electrons moves with them and immediately reforms around the new ion positions. Students often confuse metallic lattices with covalent or molecular structures, claiming metals have elastic covalent bonds or weak intermolecular forces.",
    difficulty: "warmup",
    hints: [
      "Think about what happens to the regular layers of positive ions when a metal is pulled.",
      "Why do the layers stay bonded together even after they move to new positions?",
    ],
    strategy: "Explain ductility via non-directional metallic bonding",
    guideRef: "Metallic Bonding",
  },
  {
    id: "chem-bonding-bm4-13",
    question:
      "Substance Y is a colourless solid with a melting point above 1700 °C. It is extremely hard, insoluble in water, and does not conduct electricity when solid or when molten. What is the structure of Y?",
    options: [
      "Giant ionic lattice",
      "Simple molecular structure",
      "Giant metallic lattice",
      "Giant covalent structure",
    ],
    answerIndex: 3,
    explanation:
      "A very high melting point (>1700 °C) and extreme hardness indicate a giant structure, while failing to conduct electricity both when solid and when molten rules out metals (conduct solid and molten) and ionic compounds (conduct when molten), leaving a giant covalent structure such as silicon(IV) oxide or diamond. Students often pick giant ionic from the high melting point alone without checking the molten conductivity clue.",
    difficulty: "core",
    hints: [
      "A melting point above 1700 °C immediately eliminates simple molecular substances.",
      "Ask which giant structure still fails to conduct electricity even when melted.",
    ],
    strategy: "Eliminate structure types step by step using property data",
    guideRef: "Structure, Bonding & Properties — Putting It Together",
  },
  {
    id: "chem-bonding-bm4-14",
    question:
      "Substance Z is a white brittle solid that melts at 845 °C. It does not conduct electricity when solid, but conducts well both when molten and when dissolved in water. Which bonding type does Z have?",
    options: [
      "Metallic bonding",
      "Ionic bonding",
      "Giant covalent bonding",
      "Simple molecular covalent bonding",
    ],
    answerIndex: 1,
    explanation:
      "A high melting point, brittleness, non-conductivity in the solid state, and good conductivity when molten or aqueous are the unmistakable signature of a giant ionic lattice: its ions are fixed in the solid but become free to move on melting or dissolving. A common trap is confusing metallic and ionic conductivity — metals conduct in the solid state too, whereas ionic compounds do not.",
    difficulty: "core",
    hints: [
      "Which type of substance is non-conducting as a solid yet conducts once melted or dissolved?",
      "Check whether brittleness and an 845 °C melting point fit a giant ionic lattice.",
    ],
    strategy: "Match conductivity profile across states to bonding type",
    guideRef: "Structure, Bonding & Properties — Putting It Together",
  },
  {
    id: "chem-bonding-bm4-15",
    question:
      "Why does a pure metal bend when hammered, whereas an ionic crystal shatters?",
    options: [
      "In metals the delocalised electron sea reforms around sliding positive ion layers, whereas shifting an ionic lattice aligns like charges that repel",
      "In metals weak intermolecular forces let atoms roll smoothly, whereas ionic crystals contain rigid directional covalent bonds that snap",
      "In metals negative metal ions separate cleanly without force, whereas ionic crystals have no charged particles to absorb an impact",
      "In metals the metallic bonds melt briefly during hammering, whereas ionic crystals cannot rearrange into new shapes at any temperature",
    ],
    answerIndex: 0,
    explanation:
      "In a pure metal, all lattice ions are positive and surrounded by a mobile sea of delocalised electrons that adjusts smoothly as layers slide. In an ionic crystal, positive and negative ions alternate, so displacing one layer forces like charges (+ next to +, − next to −) into alignment, causing repulsion that shatters the crystal. Students often wrongly claim ionic crystals shatter because ionic bonds are weak.",
    difficulty: "core",
    hints: [
      "Compare what happens to the charges in adjacent layers when you shift a metallic lattice versus an ionic lattice.",
      "Why do like charges NOT end up repelling and shattering a pure metal?",
    ],
    strategy: "Contrast sliding layers in metallic vs ionic lattices",
    guideRef: "Metallic Bonding",
  },
  {
    id: "chem-bonding-bm4-16",
    question:
      "Which row correctly names the forces overcome when melting (1) magnesium chloride, (2) methane, and (3) diamond?",
    options: [
      "(1) Weak intermolecular forces; (2) strong covalent bonds; (3) strong metallic attractions",
      "(1) Strong covalent bonds; (2) strong electrostatic attractions; (3) weak intermolecular forces",
      "(1) Strong electrostatic attractions between ions; (2) weak intermolecular forces; (3) strong covalent bonds",
      "(1) Strong metallic bonds; (2) weak intermolecular forces; (3) strong electrostatic attractions",
    ],
    answerIndex: 2,
    explanation:
      "Magnesium chloride (metal + non-metal) is giant ionic, so melting overcomes strong electrostatic attractions between ions; methane (CH₄) is simple molecular, so melting overcomes only weak intermolecular forces between molecules; diamond is giant covalent, so melting breaks strong C–C covalent bonds. A common error is saying melting methane breaks its covalent bonds.",
    difficulty: "core",
    hints: [
      "Classify each of the three substances first: ionic, simple molecular, or giant covalent.",
      "Match each structure type to the exact force broken on melting.",
    ],
    strategy: "Classify structure first, then identify forces broken on melting",
    guideRef: "Structure, Bonding & Properties — Putting It Together",
  },
  {
    id: "chem-bonding-bm4-17",
    question:
      "Bronze is an alloy made by mixing copper with tin. Compared with pure copper, which statement about bronze is correct?",
    options: [
      "Bronze cannot conduct electricity because tin atoms remove all delocalised electrons",
      "Bronze is softer than pure copper because tin atoms widen gaps so layers slide faster",
      "Bronze forms a brittle ionic compound because copper transfers electrons to tin atoms",
      "Bronze is harder than pure copper because different-sized atoms disrupt the regular layers",
    ],
    answerIndex: 3,
    explanation:
      "Tin atoms are a different size from copper atoms, so mixing them distorts the regular layers of the metallic lattice and makes it harder for layers to slide past each other — making bronze harder and stronger than pure copper. A common misconception is assuming alloys stop conducting electricity or turn into ionic compounds; alloys still have metallic bonding with delocalised electrons.",
    difficulty: "core",
    hints: [
      "Pure metals are relatively soft because their regular layers of identical atoms slide easily.",
      "What happens to those neat rows when atoms of a different size are mixed in?",
    ],
    strategy: "Explain alloy hardness via lattice distortion",
    guideRef: "Metallic Bonding",
  },
  {
    id: "chem-bonding-bm4-18",
    question:
      "Which of these substances conducts electricity when molten, yet does NOT conduct electricity when solid?",
    options: [
      "Potassium iodide",
      "Pure magnesium",
      "Graphite",
      "Silicon(IV) oxide",
    ],
    answerIndex: 0,
    explanation:
      "Potassium iodide (KI) is an ionic compound: in the solid state its K⁺ and I⁻ ions are locked in the lattice so it cannot conduct, whereas melting frees the ions to move and carry charge. Pure magnesium and graphite already conduct in the solid state, and silicon(IV) oxide does not conduct in either state. Students often overlook that KI is ionic (metal + non-metal) or forget that metals conduct when solid too.",
    difficulty: "challenge",
    hints: [
      "Identify which structure type switches from insulator to conductor when melted.",
      "Look for the compound made of a metal and a non-metal.",
    ],
    strategy: "Match state-dependent conductivity to ionic compounds",
    guideRef: "Structure, Bonding & Properties — Putting It Together",
  },
  {
    id: "chem-bonding-bm4-19",
    question:
      "When a voltage is applied across a solid copper wire, which particles move through the wire to produce the electric current?",
    options: [
      "Both positive copper ions and delocalised electrons flow rapidly along the wire",
      "Delocalised electrons drift through the lattice while positive copper ions stay in fixed positions",
      "Positive copper ions travel along the wire while all electrons remain fixed on individual atoms",
      "Neutral copper atoms slide past each other carrying electric charge through covalent bonds",
    ],
    answerIndex: 1,
    explanation:
      "In a solid metal, the positive ions stay vibrating around fixed positions in the metallic lattice while the delocalised electrons drift smoothly through the lattice under the applied voltage to carry charge. A very frequent misconception is claiming that the metal ions move through a solid wire alongside the electrons — even in a molten metal the current is carried by the delocalised electrons, not by the metal ions.",
    difficulty: "challenge",
    hints: [
      "In a solid metal wire, does the copper physically migrate from one end of the wire to the other?",
      "Distinguish the stationary lattice ions from the mobile electron sea.",
    ],
    strategy: "Identify the exact mobile charge carrier in solid metals",
    guideRef: "Metallic Bonding",
  },
  {
    id: "chem-bonding-bm4-20",
    question:
      "Which pair of substances consists ONLY of materials that conduct electricity in the solid state?",
    options: [
      "Diamond and sodium chloride",
      "Silicon(IV) oxide and aluminium",
      "Magnesium oxide and Buckminsterfullerene",
      "Graphite and zinc",
    ],
    answerIndex: 3,
    explanation:
      "Only metals (such as zinc) and graphite conduct electricity in the solid state because both contain mobile delocalised electrons able to travel continuously through the solid structure. Diamond, silicon(IV) oxide, solid ionic compounds (NaCl, MgO), and Buckminsterfullerene (where electrons cannot jump between C₆₀ cages) all fail to conduct as solids.",
    difficulty: "challenge",
    hints: [
      "Recall the two classes of material in this topic that contain mobile electrons in the solid state.",
      "Eliminate any pair containing an ionic solid, diamond, SiO₂, or C₆₀ fullerene.",
    ],
    strategy: "Filter for solid-state mobile electron conductors",
    guideRef: "Structure, Bonding & Properties — Putting It Together",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-bonding-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Comprehensive mixed practice across ionic, covalent, metallic and giant structures, including dot-and-cross mastery and carbon allotropes.",
    questions: [
      {
        id: "chem-bonding-bm5-01",
        question:
          "A neutral sodium atom has 11 protons and electron configuration 2,8,1. What changes when it becomes a Na⁺ ion?",
        options: [
          "It loses 1 proton and keeps all 11 electrons",
          "It gains 1 proton and keeps all 11 electrons",
          "It keeps all 11 protons and loses 1 electron",
          "It keeps all 11 protons and gains 1 electron",
        ],
        answerIndex: 2,
        explanation:
          "Chemical bonding involves only outer-shell electrons; the nucleus (protons) never changes. Sodium keeps its 11 protons and loses 1 outer electron (leaving 10 electrons, 2,8), giving a net charge of +11 − 10 = +1. A widespread student trap is thinking a positive ion forms by gaining a proton instead of losing a negatively charged electron.",
        difficulty: "warmup",
        hints: [
          "Do protons in the nucleus change during chemical reactions?",
          "Subtract the new number of electrons from 11 protons to get a +1 charge.",
        ],
        strategy: "Keep nuclear protons constant during ion formation",
        guideRef: "Ionic Bonding",
      },
      {
        id: "chem-bonding-bm5-02",
        question:
          "Which statement accurately describes how a covalent bond is formed?",
        options: [
          "Two non-metal atoms share one or more pairs of outer-shell electrons",
          "A metal atom transfers outer-shell electrons completely to a non-metal atom",
          "Metal atoms release outer-shell electrons into a shared sea around positive ions",
          "A noble gas atom donates its full outer shell to an adjacent non-metal atom",
        ],
        answerIndex: 0,
        explanation:
          "Covalent bonding occurs between non-metal atoms that share pairs of outer-shell electrons so both atoms achieve full outer shells without forming ions. A common trap is confusing sharing electrons (covalent) with transferring electrons (ionic) or releasing electrons into a delocalised sea (metallic).",
        difficulty: "warmup",
        hints: [
          "Focus on which types of elements bond covalently and what happens to their outer electrons.",
          "Contrast sharing pairs of electrons with full electron transfer.",
        ],
        strategy: "Match bonding type to element types and electron behaviour",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm5-03",
        question:
          "How are the particles arranged inside a solid crystal of magnesium fluoride (MgF₂)?",
        options: [
          "As discrete MgF₂ molecules attracted to each other by weak intermolecular forces",
          "As flat hexagonal layers of ions sliding smoothly over weak interlayer forces",
          "As positive magnesium ions held together by a mobile sea of delocalised electrons",
          "As a regular giant three-dimensional ionic lattice of alternating oppositely charged ions",
        ],
        answerIndex: 3,
        explanation:
          "Magnesium fluoride is an ionic compound formed from a metal (Mg) and a non-metal (F), so millions of Mg²⁺ and F⁻ ions pack into a regular 3D giant ionic lattice held by strong electrostatic attractions in all directions. Students often mistakenly imagine an ionic formula like MgF₂ represents small isolated three-atom molecules.",
        difficulty: "warmup",
        hints: [
          "Identify whether magnesium and fluorine are metals or non-metals.",
          "Do ionic compounds form small separate molecules or a continuous lattice?",
        ],
        strategy: "Identify giant ionic lattice from metal + non-metal formula",
        guideRef: "Properties of Ionic Compounds",
      },
      {
        id: "chem-bonding-bm5-04",
        question:
          "In which molecule do two identical atoms share exactly two pairs of electrons to complete both outer shells?",
        options: [
          "Hydrogen (H₂)",
          "Oxygen (O₂)",
          "Chlorine (Cl₂)",
          "Nitrogen (N₂)",
        ],
        answerIndex: 1,
        explanation:
          "Each oxygen atom (Group 6) needs 2 more electrons to complete its octet, so two oxygen atoms share two pairs of electrons to form a double bond (O=O). Hydrogen (H₂) and chlorine (Cl₂) each share only one pair (single bond), whereas nitrogen (N₂) shares three pairs (triple bond) — a frequent trap when students rush through diatomic gases.",
        difficulty: "warmup",
        hints: [
          "Use each element's group to see how many extra electrons each atom needs for a full outer shell.",
          "An atom needing 2 extra electrons will share 2 pairs (a double bond) with an identical partner.",
        ],
        strategy: "Match electron deficit to single, double, or triple bond",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm5-05",
        question:
          "Barium is in Group 2 and iodine is in Group 7. What is the formula of barium iodide and what ions does it contain?",
        options: [
          "BaI₂, containing Ba²⁺ and I⁻ ions",
          "Ba₂I, containing Ba⁺ and I²⁻ ions",
          "BaI, containing Ba²⁺ and I²⁻ ions",
          "BaI₃, containing Ba³⁺ and I⁻ ions",
        ],
        answerIndex: 0,
        explanation:
          "Group 2 metals lose 2 outer electrons to form +2 ions (Ba²⁺), and Group 7 non-metals gain 1 electron to form −1 ions (I⁻). Balancing +2 with two −1 ions gives the neutral formula BaI₂. Students frequently get caught by reversing the subscript onto the metal (Ba₂I) or assigning Group 7 a −2 charge.",
        difficulty: "core",
        hints: [
          "Group 2 metals always form 2+ ions, and Group 7 halogens always form 1− ions.",
          "How many I⁻ ions are needed to balance one Ba²⁺ ion?",
        ],
        strategy: "Derive ion charges from group numbers, then balance to zero",
        guideRef: "Ionic Bonding",
      },
      {
        id: "chem-bonding-bm5-06",
        question:
          "How are the outer-shell electrons arranged around the two atoms in one molecule of hydrogen chloride (HCl)?",
        options: [
          "2 electrons shared in the overlap, with 2 lone pairs on chlorine and 1 lone pair on hydrogen",
          "4 electrons shared in the overlap, with 2 lone pairs on chlorine and 0 lone pairs on hydrogen",
          "2 electrons shared in the overlap, with 3 lone pairs on chlorine and 0 lone pairs on hydrogen",
          "2 electrons shared in the overlap, with 0 lone pairs on chlorine and 3 lone pairs on hydrogen",
        ],
        answerIndex: 2,
        explanation:
          "Hydrogen has 1 electron, which it contributes to the single H–Cl shared pair (2 electrons in the overlap), reaching its full shell of 2 with 0 lone pairs. Chlorine (Group 7) contributes 1 of its 7 outer electrons to the shared pair and keeps the remaining 6 outer electrons as 3 lone pairs, reaching 8. A common exam mistake is placing lone pairs on hydrogen or forgetting chlorine's three lone pairs.",
        difficulty: "core",
        hints: [
          "Hydrogen has only 1 electron in total — can it have any lone pairs after forming a single bond?",
          "Chlorine starts with 7 outer electrons and shares 1 with hydrogen; pair up the remaining electrons.",
        ],
        strategy: "Count shared electrons and remaining non-bonding pairs",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm5-07",
        question:
          "Which row correctly matches carbon dioxide (CO₂), water (H₂O), and methane (CH₄) to their molecular shapes?",
        options: [
          "CO₂: bent; H₂O: tetrahedral; CH₄: linear",
          "CO₂: linear; H₂O: bent; CH₄: tetrahedral",
          "CO₂: tetrahedral; H₂O: linear; CH₄: bent",
          "CO₂: linear; H₂O: tetrahedral; CH₄: bent",
        ],
        answerIndex: 1,
        explanation:
          "Carbon dioxide (O=C=O) is a linear molecule, water (H₂O, with 2 bonds and 2 lone pairs on oxygen) is a bent molecule, and methane (CH₄, with 4 single bonds around carbon) is a tetrahedral molecule. Students often mistakenly think H₂O is linear like CO₂ because both formulas contain three atoms (AB₂).",
        difficulty: "core",
        hints: [
          "Compare O=C=O (no lone pairs on C) with H₂O (two lone pairs on O).",
          "Four single bonds evenly arranged in 3D space around carbon give a tetrahedral shape.",
        ],
        strategy: "Recall the required molecular geometries from the guide",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm5-08",
        question:
          "Why does diamond have such a very high melting point (above 3500 °C)?",
        options: [
          "Its carbon ions carry very high charges that create enormous ionic attractions",
          "Its discrete carbon molecules are packed tightly by very strong intermolecular forces",
          "Its delocalised electron sea binds positive carbon ions with extreme metallic strength",
          "Every carbon atom is joined to four others by strong covalent bonds in a giant lattice",
        ],
        answerIndex: 3,
        explanation:
          "Diamond has a melting point above 3500 °C because it is a giant covalent structure where every carbon atom forms 4 strong covalent bonds throughout a continuous 3D tetrahedral network; melting requires huge energy to break countless strong C–C bonds. A common misconception is describing diamond as containing carbon ions or discrete molecules with strong intermolecular forces.",
        difficulty: "core",
        hints: [
          "Identify diamond's structure type and the bond broken during melting.",
          "Remember that diamond contains neutral covalently bonded carbon atoms — no ions and no molecules.",
        ],
        strategy: "Link giant covalent bond network to extreme melting point",
        guideRef: "Giant Covalent Structures",
      },
      {
        id: "chem-bonding-bm5-09",
        question:
          "Inside a single molecule of Buckminsterfullerene (C₆₀), how many neighbouring carbon atoms is each carbon atom covalently bonded to?",
        options: ["2", "4", "3", "6"],
        answerIndex: 2,
        explanation:
          "Just like in graphite, every carbon atom in a C₆₀ fullerene sphere forms strong covalent bonds to 3 neighbouring carbon atoms, leaving 1 outer electron per carbon delocalised over its own 60-atom cage. A common trap is answering 4 (confusing C₆₀ with diamond) or 6 (confusing the number of bonds with hexagonal rings).",
        difficulty: "core",
        hints: [
          "Each carbon in C₆₀ leaves one outer electron delocalised over the surface of the sphere.",
          "Subtract 1 delocalised electron from carbon's 4 outer electrons.",
        ],
        strategy: "Use carbon's 4 outer electrons to deduce bonding count",
        guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
      },
      {
        id: "chem-bonding-bm5-10",
        question:
          "What force holds a piece of solid magnesium metal together?",
        options: [
          "Strong electrostatic attraction between positive metal ions and a sea of delocalised electrons",
          "Localised shared pairs of electrons strictly between adjacent pairs of magnesium atoms",
          "Strong electrostatic attraction between alternating Mg²⁺ cations and Mg²⁻ anions",
          "Weak intermolecular forces acting between separate neutral magnesium molecules",
        ],
        answerIndex: 0,
        explanation:
          "In solid magnesium, atoms release their outer electrons into a shared sea of delocalised electrons, leaving a regular lattice of positive magnesium ions; the strong electrostatic attraction between these positive ions and the mobile electron sea is metallic bonding. Students sometimes invent negative metal ions (Mg²⁻), forgetting that metals only form positive ions.",
        difficulty: "core",
        hints: [
          "What particles remain when metal atoms release their outer electrons?",
          "Name the attraction between those positive particles and the mobile electrons.",
        ],
        strategy: "Define metallic bonding accurately by particle and force",
        guideRef: "Metallic Bonding",
      },
      {
        id: "chem-bonding-bm5-11",
        question:
          "A sample of solid sodium bromide (NaBr) is heated strongly in a crucible until it completely melts. What happens to its structure during melting?",
        options: [
          "The strong covalent bonds between Na and Br atoms break to form separate gas molecules",
          "The Na⁺ and Br⁻ ions convert back into neutral atoms that float freely as liquid metal",
          "Delocalised electrons leave the bromide ions and spread across the liquid crystal",
          "Many strong electrostatic attractions are overcome so the Na⁺ and Br⁻ ions move freely",
        ],
        answerIndex: 3,
        explanation:
          "Melting an ionic compound supplies enough thermal energy to overcome many of the strong electrostatic attractions holding the giant lattice rigid, allowing the Na⁺ and Br⁻ ions to break free from fixed positions and move throughout the liquid. A common misconception is thinking melting turns ions back into neutral atoms or breaks covalent bonds.",
        difficulty: "core",
        hints: [
          "Do the ions stop being charged when an ionic compound melts?",
          "Think about why molten NaBr conducts electricity while solid NaBr does not.",
        ],
        strategy: "Track particle identity and mobility during melting",
        guideRef: "Properties of Ionic Compounds",
      },
      {
        id: "chem-bonding-bm5-12",
        question:
          "Which molecule achieves an octet around its central atom by forming two double covalent bonds (four shared pairs in total)?",
        options: [
          "Methane gas (CH₄)",
          "Carbon dioxide (CO₂)",
          "Oxygen gas (O₂)",
          "Nitrogen gas (N₂)",
        ],
        answerIndex: 1,
        explanation:
          "In carbon dioxide (O=C=O), the central carbon atom forms one double bond (2 shared pairs) with each of the two oxygen atoms, totalling 4 shared pairs (8 electrons) around carbon. A common trap is picking methane (CH₄), which also has 4 shared pairs around carbon, but made of four single bonds rather than two double bonds.",
        difficulty: "core",
        hints: [
          "Look carefully at BOTH requirements: four shared pairs AND two double bonds.",
          "Eliminate molecules with only single bonds or with only two atoms.",
        ],
        strategy: "Read both bond-type and pair-count constraints carefully",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm5-13",
        question:
          "Which property is shared by BOTH graphite and Buckminsterfullerene (C₆₀), but NOT by diamond?",
        options: [
          "Being soft and slippery in texture",
          "Having a melting point above 3500 °C",
          "Being a strong bulk electrical conductor",
          "Having a continuous giant covalent lattice",
        ],
        answerIndex: 0,
        explanation:
          "Both graphite (flat hexagonal layers sliding over weak interlayer forces) and C₆₀ fullerene (spherical molecules rolling over weak intermolecular forces) are soft and slippery, whereas diamond is extremely hard due to its rigid 3D network. A frequent trap is choosing strong bulk electrical conductivity, forgetting that C₆₀ is a poor bulk conductor because electrons cannot easily jump between separate cages.",
        difficulty: "core",
        hints: [
          "Check each property against all three allotropes: diamond, graphite, and C₆₀.",
          "Remember that C₆₀ is simple molecular with a lower melting point and poor bulk conductivity.",
        ],
        strategy: "Compare all three carbon allotropes systematically",
        guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
      },
      {
        id: "chem-bonding-bm5-14",
        question:
          "Which group of three substances consists ONLY of giant structures (giant ionic, giant covalent, or giant metallic)?",
        options: [
          "Sodium chloride, carbon dioxide, and diamond",
          "Water, silicon(IV) oxide, and copper",
          "Buckminsterfullerene, graphite, and iron",
          "Potassium bromide, silicon(IV) oxide, and aluminium",
        ],
        answerIndex: 3,
        explanation:
          "Potassium bromide is giant ionic, silicon(IV) oxide is giant covalent, and aluminium is giant metallic — all three are giant lattice structures. The other groups each hide a simple molecular substance: carbon dioxide (CO₂), water (H₂O), and Buckminsterfullerene (C₆₀) — students very frequently misclassify C₆₀ as a giant covalent structure alongside graphite.",
        difficulty: "core",
        hints: [
          "Spot and eliminate any group that contains a simple molecular substance.",
          "Watch out for C₆₀ fullerene — remember it is simple molecular, not giant covalent.",
        ],
        strategy: "Classify every substance in each list to eliminate simple molecules",
        guideRef: "Structure, Bonding & Properties — Putting It Together",
      },
      {
        id: "chem-bonding-bm5-15",
        question:
          "An atom of element Q has electron configuration 2,8,2 and an atom of element R has electron configuration 2,7. What are the electron configurations of their ions and the formula of the compound formed?",
        options: [
          "Q²⁺ is 2,8,2 and R⁻ is 2,8; formula QR",
          "Q⁺ is 2,8,1 and R⁻ is 2,8; formula QR",
          "Q²⁺ is 2,8 and R⁻ is 2,8; formula QR₂",
          "Q²⁻ is 2,8,4 and R⁺ is 2,6; formula Q₂R",
        ],
        answerIndex: 2,
        explanation:
          "Element Q (Group 2, 2,8,2) loses 2 outer electrons to form Q²⁺ with configuration 2,8. Element R (Group 7, 2,7) gains 1 electron to form R⁻ with configuration 2,8. One Q²⁺ ion balances two R⁻ ions, giving the formula QR₂. A common error is forgetting to remove the lost electrons from Q's configuration or pairing Q²⁺ and R⁻ in a 1:1 formula QR.",
        difficulty: "challenge",
        hints: [
          "Check the outer shell of Q (2 electrons) and R (7 electrons) to see which loses and which gains.",
          "Write the new full-shell configuration for each ion, then balance the charges to find the formula.",
        ],
        strategy: "Deduce ion configurations first, then balance charges",
        guideRef: "Ionic Bonding",
      },
      {
        id: "chem-bonding-bm5-16",
        question:
          "A student draws a dot-and-cross diagram for ammonia (NH₃) showing three shared pairs between nitrogen and the three hydrogens, but forgets to draw any non-bonding electrons on nitrogen. What is wrong with this diagram?",
        options: [
          "Each hydrogen atom is shown with 4 outer electrons instead of its full shell of 2",
          "Nitrogen is shown with only 6 outer electrons instead of the 8 needed for a full shell",
          "Nitrogen is shown with a triple covalent bond instead of three separate single bonds",
          "The diagram shows ionic electron transfer rather than shared pairs of electrons",
        ],
        answerIndex: 1,
        explanation:
          "Three shared pairs supply 6 electrons around nitrogen (3 from nitrogen and 3 from hydrogen). Because nitrogen (Group 5) has 5 outer electrons, omitting its 1 remaining lone pair leaves nitrogen with only 6 electrons instead of its complete octet of 8. Students often forget to check the total electron count around the central atom after drawing the bonds.",
        difficulty: "challenge",
        hints: [
          "Count how many electrons surround nitrogen when only three shared pairs are drawn.",
          "Remember that nitrogen is in Group 5 and needs a full octet of 8 outer electrons.",
        ],
        strategy: "Audit central-atom electron count to spot missing lone pairs",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm5-17",
        question:
          "In an exam, a student writes: 'Buckminsterfullerene (C₆₀) has a much lower melting point than diamond because the covalent bonds inside C₆₀ are much weaker than in diamond.' Why does this answer earn zero marks?",
        options: [
          "Because C₆₀ is an ionic lattice whose electrostatic attractions are weaker than covalent bonds",
          "Because C₆₀ actually has a higher melting point than diamond due to its closed spherical shape",
          "Because every carbon atom in C₆₀ forms four strong covalent bonds just like diamond",
          "Because melting C₆₀ overcomes weak intermolecular forces between molecules, not its strong covalent bonds",
        ],
        answerIndex: 3,
        explanation:
          "The C–C covalent bonds inside each C₆₀ cage are strong and are NOT broken on melting or sublimation. C₆₀ has a much lower melting point than diamond because it is a simple molecular structure where only weak intermolecular forces between separate C₆₀ spheres need to be overcome. Blaming 'weak covalent bonds' is the single most common mark-losing exam error on C₆₀.",
        difficulty: "challenge",
        hints: [
          "Ask whether the C–C bonds inside a C₆₀ sphere actually break when solid C₆₀ turns to liquid or gas.",
          "Identify what weak force acts between separate C₆₀ molecules.",
        ],
        strategy: "Spot the 'weak covalent bonds' exam trap on simple molecules",
        guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
      },
      {
        id: "chem-bonding-bm5-18",
        question:
          "Pure gold (24-carat) is too soft for everyday rings, so jewellers mix it with copper or silver to make 18-carat gold. How does adding copper atoms strengthen the gold?",
        options: [
          "Different-sized copper atoms distort the regular lattice, making it harder for layers of ions to slide",
          "Copper atoms form rigid covalent bonds with gold atoms, converting the metal into a giant covalent solid",
          "Copper atoms take electrons from gold atoms, producing a hard alternating ionic crystal lattice",
          "Copper atoms trap the delocalised electron sea completely so the alloy stops conducting electricity",
        ],
        answerIndex: 0,
        explanation:
          "18-carat gold is a metallic alloy: copper atoms are a different size from gold atoms, so they disrupt the neat, regular layers of the metallic lattice and hinder layers from sliding over each other under force. A common trap is thinking alloying creates covalent or ionic bonds, or eliminates metallic conductivity.",
        difficulty: "challenge",
        hints: [
          "What makes pure gold soft in terms of its atomic layers?",
          "Think about the effect of inserting atoms of a different radius into regular metal rows.",
        ],
        strategy: "Apply alloy lattice-distortion reasoning to a real-world example",
        guideRef: "Metallic Bonding",
      },
      {
        id: "chem-bonding-bm5-19",
        question:
          "Four sets of experimental observations for unknown pure substances are listed below. Which set of properties is IMPOSSIBLE for any of the four bonding types?",
        options: [
          "Melts at 1085 °C, is malleable, and conducts electricity both when solid and when molten",
          "Melts at −150 °C, boils at −110 °C, and conducts electricity strongly both when solid and when molten",
          "Melts at 1710 °C, is extremely hard, and does not conduct electricity in any state",
          "Melts at 801 °C, forms brittle crystals, and conducts electricity only when molten or dissolved",
        ],
        answerIndex: 1,
        explanation:
          "A substance melting at −150 °C and boiling at −110 °C must be simple molecular (only weak intermolecular forces hold the particles together), and simple molecular substances have no free ions or delocalised electrons so they cannot conduct electricity in any state. The other three rows match real structures: metallic (copper), giant covalent (SiO₂), and giant ionic (NaCl). Students often miss the contradiction between ultra-low melting/boiling points and strong electrical conductivity.",
        difficulty: "challenge",
        hints: [
          "Check each row against the signature properties of ionic, simple molecular, giant covalent, and metallic structures.",
          "Can a substance with a melting point of −150 °C have mobile ions or a metallic electron sea?",
        ],
        strategy: "Cross-check melting point against conductivity to spot contradictions",
        guideRef: "Structure, Bonding & Properties — Putting It Together",
      },
      {
        id: "chem-bonding-bm5-20",
        question:
          "In both graphite and Buckminsterfullerene (C₆₀), each carbon atom forms three covalent bonds and leaves one outer electron delocalised. Why does graphite conduct electricity well whereas solid C₆₀ is a poor conductor?",
        options: [
          "Graphite contains mobile positive carbon ions between layers, whereas C₆₀ contains only neutral atoms",
          "C₆₀ locks its fourth electron into ionic bonds, whereas graphite keeps its fourth electron in a metallic lattice",
          "In graphite delocalised electrons move freely along continuous giant layers, whereas in C₆₀ they cannot easily jump between separate cages",
          "In graphite every carbon atom releases all four outer electrons, whereas in C₆₀ each carbon releases only one electron",
        ],
        answerIndex: 2,
        explanation:
          "Graphite consists of continuous giant layers across which delocalised electrons travel freely when a voltage is applied. In C₆₀, each carbon's fourth electron is delocalised only over its own discrete 60-atom sphere and cannot move easily across the gaps from one molecule to the next, making bulk C₆₀ a poor conductor. Students often wrongly assume that having 1 delocalised electron per carbon guarantees electrical conductivity in bulk.",
        difficulty: "challenge",
        hints: [
          "To conduct across a solid piece of material, electrons must travel continuously from one end to the other.",
          "Compare electron movement along an infinite sheet versus across separate hollow balls.",
        ],
        strategy: "Link bulk conductivity to continuous charge-carrier pathways",
        guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
      },
    ],
  },
  {
    id: "chem-bonding-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Exam-style application, error spotting, structure deduction from experimental data and triple-science carbon allotrope comparisons.",
    questions: [
      {
        id: "chem-bonding-bm6-01",
        question:
          "Which pair of elements will react by transferring electrons to form an ionic compound?",
        options: [
          "Carbon and oxygen",
          "Magnesium and bromine",
          "Hydrogen and chlorine",
          "Nitrogen and hydrogen",
        ],
        answerIndex: 1,
        explanation:
          "Ionic bonding occurs between a metal and a non-metal: magnesium (Group 2 metal) transfers electrons to bromine (Group 7 non-metal) to form MgBr₂. Carbon with oxygen (CO₂), hydrogen with chlorine (HCl), and nitrogen with hydrogen (NH₃) are all pairs of non-metals that share electrons covalently — students often forget that hydrogen is a non-metal when forming HCl or NH₃.",
        difficulty: "warmup",
        hints: [
          "Recall which combination of element types produces ionic bonding rather than covalent bonding.",
          "Locate each pair on the Periodic Table to find the metal + non-metal pair.",
        ],
        strategy: "Classify elements as metal vs non-metal before predicting bond type",
        guideRef: "Ionic Bonding",
      },
      {
        id: "chem-bonding-bm6-02",
        question:
          "In a molecule of methane (CH₄), how many electrons in total are shared between the central carbon atom and all four hydrogen atoms combined?",
        options: [
          "2 electrons",
          "4 electrons",
          "6 electrons",
          "8 electrons",
        ],
        answerIndex: 3,
        explanation:
          "Methane has 4 single covalent bonds (one to each hydrogen atom), and each single bond consists of 1 shared pair = 2 electrons, giving 4 × 2 = 8 shared electrons in total around carbon. A classic exam trap is counting the 4 covalent bonds and writing 4 electrons instead of multiplying by 2 electrons per pair.",
        difficulty: "warmup",
        hints: [
          "How many single covalent bonds surround the carbon atom in CH₄?",
          "Each single bond is a shared pair containing 2 electrons.",
        ],
        strategy: "Multiply shared pairs by 2 to count shared electrons",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm6-03",
        question:
          "An oxygen atom has 8 protons in its nucleus. How many electrons does an oxide ion (O²⁻) contain, and what is its electron configuration?",
        options: [
          "10 electrons with configuration 2,8",
          "6 electrons with configuration 2,4",
          "8 electrons with configuration 2,6",
          "12 electrons with configuration 2,8,2",
        ],
        answerIndex: 0,
        explanation:
          "A neutral oxygen atom has 8 electrons (2,6). To form the O²⁻ ion it gains 2 negatively charged electrons, bringing its total to 10 electrons arranged as 2,8 (matching neon). Students commonly fall for the trap of subtracting 2 from 8 to get 6 electrons (2,4) because of the minus sign in O²⁻.",
        difficulty: "core",
        hints: [
          "Start with a neutral oxygen atom: 8 protons means 8 electrons (2,6).",
          "A 2− charge means 2 extra electrons have been gained.",
        ],
        strategy: "Add gained electrons to the neutral atom's electron count",
        guideRef: "Ionic Bonding",
      },
      {
        id: "chem-bonding-bm6-04",
        question:
          "Why is a very high temperature needed to boil molten sodium chloride, even after the solid lattice has already melted?",
        options: [
          "Weak intermolecular forces between molten NaCl molecules grow stronger on heating",
          "Boiling must snap strong covalent bonds inside every Na–Cl molecule in the liquid",
          "Strong electrostatic attractions still act between mobile Na⁺ and Cl⁻ ions in the liquid",
          "Boiling must remove delocalised electrons from every positive sodium ion in the melt",
        ],
        answerIndex: 2,
        explanation:
          "Even when molten, Na⁺ and Cl⁻ ions remain closely packed and strongly attracted to oppositely charged neighbours by electrostatic forces. Boiling requires a very large amount of energy to overcome these strong electrostatic attractions completely so ions can separate into a vapour. A frequent misconception is thinking all electrostatic forces vanish the moment an ionic crystal melts.",
        difficulty: "core",
        hints: [
          "When NaCl melts, the ions can move past each other — do they stop attracting one another?",
          "Identify the force still pulling opposite ions together inside the hot liquid.",
        ],
        strategy: "Extend electrostatic lattice reasoning from melting to boiling",
        guideRef: "Properties of Ionic Compounds",
      },
      {
        id: "chem-bonding-bm6-05",
        question:
          "Which statement correctly explains why hydrogen chloride (HCl) is a gas at room temperature?",
        options: [
          "The single covalent bond between H and Cl is very weak and breaks at room temperature",
          "H⁺ and Cl⁻ ions carry small charges, giving weak electrostatic lattice attractions",
          "The three lone pairs on chlorine repel hydrogen strongly and split the molecule apart",
          "Only weak intermolecular forces exist between separate HCl molecules, needing little energy to overcome",
        ],
        answerIndex: 3,
        explanation:
          "Hydrogen chloride is a simple molecular substance: the covalent bond inside each HCl molecule is strong, but the intermolecular forces acting between separate HCl molecules are weak and easily overcome at room temperature. Students frequently lose marks by calling the H–Cl covalent bond weak or mistaking dry HCl gas for an ionic solid.",
        difficulty: "core",
        hints: [
          "Is pure hydrogen chloride an ionic lattice or a simple molecular substance?",
          "State clearly whether the forces overcome at room temperature act inside or between molecules.",
        ],
        strategy: "Link low boiling point of simple molecules to weak IMFs",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm6-06",
        question:
          "How does the number of shared electron pairs in one oxygen molecule (O₂) compare with the number in one nitrogen molecule (N₂)?",
        options: [
          "O₂ has 1 shared pair and N₂ has 2 shared pairs",
          "O₂ has 2 shared pairs and N₂ has 3 shared pairs",
          "O₂ has 4 shared pairs and N₂ has 6 shared pairs",
          "O₂ has 2 shared pairs and N₂ has 4 shared pairs",
        ],
        answerIndex: 1,
        explanation:
          "Oxygen (O=O) contains a double covalent bond made of 2 shared pairs (4 electrons), whereas nitrogen (N≡N) contains a triple covalent bond made of 3 shared pairs (6 electrons). A very common trap is choosing 4 and 6, which confuses the total number of shared electrons with the number of shared pairs.",
        difficulty: "core",
        hints: [
          "Recall the bond type in O₂ (double) and in N₂ (triple).",
          "Check carefully whether the question asks for shared PAIRS or individual electrons.",
        ],
        strategy: "Check units: shared pairs vs individual electrons",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm6-07",
        question:
          "Which statement correctly describes a structural feature shared by BOTH silicon(IV) oxide (SiO₂) and diamond?",
        options: [
          "Both consist of atoms bonded in flat hexagonal layers that slide easily over one another",
          "Both conduct electricity strongly because each central atom leaves one delocalised electron",
          "Both are hard giant covalent networks in which each central atom forms four covalent bonds",
          "Both are simple molecular solids whose strong intermolecular forces give high melting points",
        ],
        answerIndex: 2,
        explanation:
          "Both diamond and silicon(IV) oxide are hard, non-conducting giant covalent networks: every carbon atom in diamond bonds covalently to 4 carbons, and every silicon atom in SiO₂ bonds covalently to 4 oxygens (with each oxygen bridging 2 silicons). A common trap is confusing SiO₂ with graphite's layered conducting structure or with simple molecular CO₂.",
        difficulty: "core",
        hints: [
          "Count how many covalent bonds each carbon forms in diamond and how many each silicon forms in SiO₂.",
          "Check whether either substance has layers or delocalised electrons.",
        ],
        strategy: "Compare giant covalent structures by bonding network",
        guideRef: "Giant Covalent Structures",
      },
      {
        id: "chem-bonding-bm6-08",
        question:
          "Why do metals conduct electricity well both when solid and when molten?",
        options: [
          "Delocalised electrons remain free to move and carry charge in both the solid and liquid states",
          "Positive metal ions travel rapidly from end to end through both the solid lattice and the liquid",
          "Metals dissolve into positive and negative ions whenever an electrical voltage is applied",
          "Heating a metal breaks covalent bonds between atoms to generate new charge-carrying electrons",
        ],
        answerIndex: 0,
        explanation:
          "A metal's sea of delocalised electrons is mobile in the solid metallic lattice and stays mobile when the metal melts, so charge is carried in both states. A common trap is confusing metallic conduction with ionic conduction and claiming positive metal ions move through a solid metal, or claiming melting is needed to create delocalised electrons.",
        difficulty: "core",
        hints: [
          "Are a metal's delocalised electrons already free to move before melting?",
          "Do those electrons stay delocalised once the metal becomes liquid?",
        ],
        strategy: "Track charge-carrier mobility in solid vs liquid metals",
        guideRef: "Metallic Bonding",
      },
      {
        id: "chem-bonding-bm6-09",
        question:
          "Which row correctly classifies the structure type of diamond, graphite, and Buckminsterfullerene (C₆₀)?",
        options: [
          "Diamond: giant covalent; Graphite: simple molecular; C₆₀: simple molecular",
          "Diamond: giant covalent; Graphite: giant covalent; C₆₀: simple molecular",
          "Diamond: giant covalent; Graphite: giant metallic; C₆₀: giant covalent",
          "Diamond: simple molecular; Graphite: giant covalent; C₆₀: giant ionic",
        ],
        answerIndex: 1,
        explanation:
          "Diamond and graphite are both giant covalent (macromolecular) lattices, whereas Buckminsterfullerene (C₆₀) is a simple molecular substance made of discrete 60-atom hollow spheres. Two frequent exam traps are misclassifying graphite as metallic (because it conducts electricity) or misclassifying C₆₀ as giant covalent (because it is pure carbon).",
        difficulty: "core",
        hints: [
          "Graphite conducts electricity, yet is made purely of covalently bonded carbon atoms in infinite sheets.",
          "Each C₆₀ unit has a fixed count of exactly 60 atoms — is that giant or simple molecular?",
        ],
        strategy: "Classify each carbon allotrope cleanly before predicting properties",
        guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
      },
      {
        id: "chem-bonding-bm6-10",
        question:
          "An unknown substance W is a colourless gas at 20 °C, boils at −183 °C, and does not conduct electricity in any state. Which particles make up substance W?",
        options: [
          "Alternating positive and negative ions held in a giant lattice",
          "Positive metal ions surrounded by a mobile sea of delocalised electrons",
          "Millions of non-metal atoms covalently bonded into one continuous network",
          "Small, discrete covalent molecules attracted by weak intermolecular forces",
        ],
        answerIndex: 3,
        explanation:
          "An ultra-low boiling point (−183 °C, like oxygen gas) and complete lack of electrical conductivity show that W is made of small, discrete covalent molecules held together only by weak intermolecular forces, with no mobile ions or delocalised electrons. All three giant structures (ionic, metallic, giant covalent) have high or very high melting and boiling points.",
        difficulty: "core",
        hints: [
          "A gas at room temperature with a boiling point of −183 °C requires very little energy to separate its particles.",
          "Which of the four structure types has weak attractions between particles and no mobile charge carriers?",
        ],
        strategy: "Deduce particle type from boiling point and conductivity data",
        guideRef: "Structure, Bonding & Properties — Putting It Together",
      },
      {
        id: "chem-bonding-bm6-11",
        question:
          "Sodium (Group 1) reacts with oxygen (Group 6) to form sodium oxide (Na₂O). Which statement accurately describes the electron transfer for one formula unit of Na₂O?",
        options: [
          "Each of two sodium atoms transfers 1 electron to one oxygen atom, forming two Na⁺ ions and one O²⁻ ion",
          "One sodium atom transfers 2 electrons to one oxygen atom, forming one Na²⁺ ion and one O²⁻ ion",
          "One oxygen atom transfers 2 electrons to two sodium atoms, forming one O²⁺ ion and two Na⁻ ions",
          "Two sodium atoms each share 1 pair of electrons with an oxygen atom to form two single covalent bonds",
        ],
        answerIndex: 0,
        explanation:
          "Each Group 1 sodium atom has only 1 outer electron to lose (forming Na⁺), while oxygen (Group 6) needs 2 electrons to complete its octet (forming O²⁻). Therefore two sodium atoms each transfer 1 electron to a single oxygen atom, giving two Na⁺ ions and one O²⁻ ion (Na₂O). Common traps include giving sodium a +2 charge or describing the metal–non-metal bond as covalent sharing.",
        difficulty: "core",
        hints: [
          "How many outer electrons does a single Group 1 sodium atom have available to donate?",
          "How many sodium atoms are needed to supply the 2 electrons required by one oxygen atom?",
        ],
        strategy: "Match electrons lost by metal atoms to electrons gained by non-metal",
        guideRef: "Ionic Bonding",
      },
      {
        id: "chem-bonding-bm6-12",
        question:
          "Why does solid calcium chloride (CaCl₂) not conduct electricity, whereas aqueous calcium chloride solution conducts well?",
        options: [
          "Water generates new delocalised electrons around calcium atoms that were absent in the solid",
          "Solid calcium chloride contains neutral covalent molecules that turn into ions only in water",
          "In the solid Ca²⁺ and Cl⁻ ions are fixed in the lattice, whereas in water they are free to move",
          "Dissolving snaps strong covalent bonds inside CaCl₂, releasing free electrons into the water",
        ],
        answerIndex: 2,
        explanation:
          "Calcium chloride is ionic, so both the solid and the solution contain Ca²⁺ and Cl⁻ ions. In the solid lattice these ions are locked in fixed positions and cannot move, whereas dissolving in water separates the ions so they are free to move and carry electrical charge. A classic student trap is saying solid CaCl₂ 'has no ions' or claiming aqueous ionic solutions conduct via free electrons.",
        difficulty: "core",
        hints: [
          "Do the Ca²⁺ and Cl⁻ ions already exist in the solid crystal?",
          "Focus on what changes about ion mobility when water dissolves the lattice.",
        ],
        strategy: "Emphasise fixed ions (solid) vs free-moving ions (aqueous)",
        guideRef: "Properties of Ionic Compounds",
      },
      {
        id: "chem-bonding-bm6-13",
        question:
          "Which of these simple covalent molecules contains the GREATEST total number of lone pairs of electrons across the entire molecule?",
        options: [
          "Ammonia (NH₃)",
          "Chlorine (Cl₂)",
          "Carbon dioxide (CO₂)",
          "Nitrogen (N₂)",
        ],
        answerIndex: 1,
        explanation:
          "Count all non-bonding outer electron pairs on every atom: Cl₂ has 3 lone pairs on each chlorine atom = 6 lone pairs in total; CO₂ has 2 lone pairs on each oxygen atom (0 on C) = 4 lone pairs; N₂ has 1 lone pair on each nitrogen atom = 2 lone pairs; NH₃ has 1 lone pair on nitrogen (0 on H) = 1 lone pair. A frequent trap is counting lone pairs on only one atom or forgetting oxygen's lone pairs in CO₂.",
        difficulty: "challenge",
        hints: [
          "Determine the lone pairs on EVERY atom in each molecule, then add them up.",
          "Remember that each Group 7 Cl atom keeps 3 lone pairs, each Group 6 O keeps 2, and each Group 5 N keeps 1.",
        ],
        strategy: "Sum lone pairs across all atoms in the molecule",
        guideRef: "Covalent Bonding & Simple Molecules",
      },
      {
        id: "chem-bonding-bm6-14",
        question:
          "An ionic oxide has the formula M₂O₃. If the metal ion in M₂O₃ has the noble-gas electron configuration 2,8, what is the electron configuration of a neutral atom of metal M?",
        options: ["2,8,3", "2,8,2", "2,5", "2,8,5"],
        answerIndex: 0,
        explanation:
          "In M₂O₃, three O²⁻ ions contribute a total charge of −6, so two M ions must total +6, meaning each ion is M³⁺. Since M³⁺ has 10 electrons (2,8) after losing 3 outer electrons, the neutral atom M has 10 + 3 = 13 electrons with configuration 2,8,3 (aluminium). Common traps are misreading the subscript 2 as a +2 charge (giving 2,8,2) or subtracting 3 electrons instead of adding them back (giving 2,5).",
        difficulty: "challenge",
        hints: [
          "Use O²⁻ and the formula M₂O₃ to deduce the charge on each ion of M.",
          "To get back from the positive ion (2,8) to the neutral atom, add back the electrons that were lost.",
        ],
        strategy: "Reverse ion formation from formula to neutral configuration",
        guideRef: "Ionic Bonding",
      },
      {
        id: "chem-bonding-bm6-15",
        question:
          "Three oxides are compared: carbon dioxide (CO₂), magnesium oxide (MgO), and silicon(IV) oxide (SiO₂). Which statement correctly identifies the forces overcome when EACH oxide melts?",
        options: [
          "All three require breaking strong covalent bonds throughout a giant network",
          "CO₂ breaks weak covalent bonds; MgO breaks intermolecular forces; SiO₂ breaks ionic attractions",
          "CO₂ breaks ionic attractions; MgO breaks metallic bonds; SiO₂ overcomes weak intermolecular forces",
          "CO₂ overcomes weak intermolecular forces; MgO overcomes strong electrostatic attractions; SiO₂ breaks strong covalent bonds",
        ],
        answerIndex: 3,
        explanation:
          "Despite all three being oxides, they have three different structure types: CO₂ is simple molecular (weak intermolecular forces overcome on melting), MgO is giant ionic (strong electrostatic attractions between Mg²⁺ and O²⁻ overcome), and SiO₂ is giant covalent (many strong covalent bonds broken). Students often mistakenly group CO₂ and SiO₂ together because carbon and silicon are both in Group 4.",
        difficulty: "challenge",
        hints: [
          "Classify each oxide separately: CO₂ (non-metal simple molecular), MgO (metal + non-metal ionic), SiO₂ (giant covalent).",
          "Match each structure type to the exact attractive force broken during melting.",
        ],
        strategy: "Distinguish structure types even among compounds with similar formulae",
        guideRef: "Giant Covalent Structures",
      },
      {
        id: "chem-bonding-bm6-16",
        question:
          "An engineer needs a metal component that is harder than pure iron yet still conducts heat and electricity well. Which modification best achieves this, and why?",
        options: [
          "React iron with oxygen to make an ionic oxide lattice that resists bending while conducting as a solid",
          "Remove all delocalised electrons from pure iron so the remaining atoms pack into a rigid non-sliding block",
          "Mix iron with atoms of a different size to form an alloy that hinders layer sliding while keeping delocalised electrons",
          "Replace iron with silicon(IV) oxide because its giant covalent network is harder and conducts electricity better",
        ],
        answerIndex: 2,
        explanation:
          "Making an alloy (such as steel) by mixing iron with differently sized atoms disrupts the regular metallic lattice so layers cannot slide easily, increasing hardness and strength while retaining the sea of delocalised electrons needed for thermal and electrical conductivity. Ionic oxides and SiO₂ do not conduct electricity in the solid state, and removing delocalised electrons would destroy metallic bonding itself.",
        difficulty: "challenge",
        hints: [
          "Both hardness AND solid-state electrical/thermal conductivity are required.",
          "Think about how alloys modify metallic structure without removing the delocalised electron sea.",
        ],
        strategy: "Select material modification satisfying multiple property constraints",
        guideRef: "Metallic Bonding",
      },
      {
        id: "chem-bonding-bm6-17",
        question:
          "Solid Buckminsterfullerene (C₆₀) is heated until it turns directly into a gas (sublimes). What happens to the covalent bonds inside each C₆₀ sphere during this change of state?",
        options: [
          "The strong C–C covalent bonds inside each 60-atom sphere stay intact while weak intermolecular forces between spheres are overcome",
          "Every C–C covalent bond inside each 60-atom sphere breaks, releasing separate single carbon atoms as a gas",
          "One covalent bond per carbon atom breaks so the hollow spheres flatten into conducting graphite layers",
          "Extra covalent bonds form between adjacent spheres to convert the solid into a tetrahedral diamond network",
        ],
        answerIndex: 0,
        explanation:
          "Because C₆₀ is a simple molecular substance, heating it until it sublimes supplies just enough energy to overcome the weak intermolecular forces between separate C₆₀ spheres, leaving the strong C–C covalent bonds inside each 60-atom cage completely unbroken. A common misconception is assuming that turning a carbon allotrope into vapour must break its C–C covalent bonds.",
        difficulty: "challenge",
        hints: [
          "When simple molecular substances change state, do the covalent bonds inside each molecule break?",
          "Picture whole C₆₀ football-shaped molecules separating from neighbouring C₆₀ molecules.",
        ],
        strategy: "Apply simple molecular change-of-state rules to C₆₀",
        guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
      },
      {
        id: "chem-bonding-bm6-18",
        question:
          "Three solids (P, Q, and R) all melt above 800 °C. Solid P conducts electricity and bends without snapping; solid Q does not conduct when solid but conducts when dissolved in water; solid R never conducts and scratches glass easily. Which identities match P, Q, and R?",
        options: [
          "P: graphite; Q: silicon(IV) oxide; R: sodium chloride",
          "P: copper; Q: sodium chloride; R: diamond",
          "P: diamond; Q: copper; R: graphite",
          "P: sodium chloride; Q: copper; R: silicon(IV) oxide",
        ],
        answerIndex: 1,
        explanation:
          "P conducts as a solid and is malleable (bends without snapping), identifying a metal (copper). Q conducts only when dissolved in water, identifying a soluble ionic compound (sodium chloride). R has a very high melting point, never conducts, and is extremely hard, identifying a rigid giant covalent structure (diamond). Students sometimes jump to graphite for P after seeing 'conducts as a solid', overlooking that graphite is soft and flaky rather than malleable.",
        difficulty: "challenge",
        hints: [
          "Use the bending clue on P to distinguish a malleable metal from soft layered graphite.",
          "Match Q's aqueous conductivity to an ionic compound and R's extreme hardness to diamond.",
        ],
        strategy: "Use all property clues simultaneously to identify three unknowns",
        guideRef: "Structure, Bonding & Properties — Putting It Together",
      },
      {
        id: "chem-bonding-bm6-19",
        question:
          "Both solid graphite and aqueous potassium chloride (KCl) conduct electricity. How do the mobile charge carriers in these two conductors compare?",
        options: [
          "Graphite uses mobile positive carbon ions, whereas aqueous potassium chloride uses mobile delocalised electrons",
          "Both graphite and aqueous potassium chloride conduct solely by using mobile delocalised electrons",
          "Graphite uses mobile delocalised electrons, whereas aqueous potassium chloride uses mobile K⁺ and Cl⁻ ions",
          "Both graphite and aqueous potassium chloride conduct solely by using mobile positive and negative ions",
        ],
        answerIndex: 2,
        explanation:
          "In solid graphite, each carbon forms 3 covalent bonds leaving 1 delocalised electron free to move along the layers and carry charge. In aqueous potassium chloride, water has broken down the ionic lattice into mobile K⁺ and Cl⁻ ions that carry charge through the solution. A classic exam error is writing 'free electrons' for aqueous ionic solutions or 'free ions' for graphite.",
        difficulty: "challenge",
        hints: [
          "Remember that graphite is pure covalent carbon (no ions) and KCl is ionic (no delocalised electrons).",
          "Name the specific mobile charged particle inside each substance.",
        ],
        strategy: "Identify exact charge carrier for each distinct conductor",
        guideRef: "Structure, Bonding & Properties — Putting It Together",
      },
      {
        id: "chem-bonding-bm6-20",
        question:
          "A student writes four statements comparing carbon allotropes in a revision table. Which statement is FALSE?",
        options: [
          "Diamond does not conduct electricity because all four outer electrons of each carbon are fixed in covalent bonds",
          "Graphite has a very high melting point because melting requires breaking many strong covalent bonds in its layers",
          "Buckminsterfullerene has a lower melting point than diamond because only weak intermolecular forces act between C₆₀ molecules",
          "Buckminsterfullerene conducts electricity as well as graphite because every carbon in C₆₀ has one free delocalised electron",
        ],
        answerIndex: 3,
        explanation:
          "Although each carbon atom in C₆₀ has one delocalised electron over its own 60-atom sphere, electrons cannot move easily from one discrete C₆₀ molecule to the next, so solid C₆₀ is a poor conductor (unlike graphite, where delocalised electrons move freely along continuous giant layers). The other three statements accurately describe diamond's localised electrons, graphite's strong intralayer covalent bonds, and C₆₀'s weak intermolecular forces.",
        difficulty: "challenge",
        hints: [
          "Evaluate each statement carefully for hidden traps about melting point or conductivity.",
          "Remember how bulk electrical conductivity differs between giant layered graphite and discrete C₆₀ cages.",
        ],
        strategy: "Verify every claim against the three-way carbon allotrope comparison",
        guideRef: "Carbon Allotropes Compared: Diamond, Graphite & C₆₀ Fullerene (Triple 1.52C–1.54C)",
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
