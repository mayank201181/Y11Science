import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-electrochemistry-bm1-11",
    question:
      "Why must a direct current (d.c.) power supply be used instead of an alternating current (a.c.) supply for electrolysis?",
    options: [
      "D.c. keeps each electrode at a fixed charge so ions migrate steadily to separate electrodes.",
      "A.c. cannot pass through any liquid because water blocks oscillating electric fields.",
      "D.c. heats the electrolyte to a much higher temperature than an a.c. supply can reach.",
      "A.c. supplies only positive charge, so anions would never be attracted to an electrode.",
    ],
    answerIndex: 0,
    explanation:
      "A d.c. supply keeps the anode permanently positive and the cathode permanently negative, so cations always move to the cathode and anions always move to the anode to give pure, separated products. With a.c., the polarity reverses continuously so ions oscillate back and forth rather than separating cleanly. A common trap is assuming a.c. cannot flow through liquids at all or only carries positive charge.",
    difficulty: "warmup",
    hints: [
      "Think about how the charges on the two electrodes behave under d.c. compared with a.c.",
      "For pure products to form separately at each electrode, must each electrode stay fixed as positive or negative?",
    ],
    strategy: "Link fixed electrode polarity in d.c. to one-way ion migration",
    guideRef: "What is Electrolysis?",
  },
  {
    id: "chem-electrochemistry-bm1-12",
    question:
      "Four liquids are tested separately in an electrolysis cell fitted with inert graphite electrodes and a lamp. For which liquid will the lamp remain completely unlit?",
    options: [
      "Molten potassium bromide (ionic compound)",
      "Aqueous sodium sulfate solution",
      "Dilute aqueous sulfuric acid",
      "Pure liquid ethanol (covalent compound)",
    ],
    answerIndex: 3,
    explanation:
      "Electrolysis requires mobile charged ions to carry electric current through the liquid. Pure liquid ethanol consists of neutral covalent molecules with no mobile ions, so it is a non-electrolyte and the lamp stays off. A common student trap is thinking any liquid conducts simply because its particles can move freely, forgetting those particles must be charged ions.",
    difficulty: "warmup",
    hints: [
      "Which type of particle carries electrical charge through an electrolyte?",
      "Check which liquid is made of neutral covalent molecules rather than ions.",
    ],
    strategy: "Distinguish mobile ions (electrolytes) from neutral covalent molecules (non-electrolytes)",
    guideRef: "What is Electrolysis?",
  },
  {
    id: "chem-electrochemistry-bm1-13",
    question:
      "During the electrolysis of a molten ionic salt, what carries electric charge through the external copper wires and through the molten electrolyte?",
    options: [
      "Mobile ions in the external wires and delocalised electrons in the molten electrolyte",
      "Delocalised electrons in both the external wires and the molten electrolyte",
      "Delocalised electrons in the external wires and mobile ions in the molten electrolyte",
      "Mobile ions in both the external wires and the molten electrolyte",
    ],
    answerIndex: 2,
    explanation:
      "In the solid metal wires and graphite electrodes, delocalised electrons carry the current. Inside the molten salt (electrolyte), there are no free electrons; instead, positively and negatively charged ions move towards opposite electrodes to carry charge. A very frequent exam mistake is stating that free electrons swim through the molten or aqueous electrolyte.",
    difficulty: "core",
    hints: [
      "How does a solid copper wire conduct electricity?",
      "What charged particles are freed when an ionic compound melts?",
    ],
    strategy: "Separate electronic conduction in wires from ionic conduction in the electrolyte",
    guideRef: "What is Electrolysis?",
  },
  {
    id: "chem-electrochemistry-bm1-14",
    question:
      "In electrochemistry, what happens when an ion is 'discharged' at an electrode?",
    options: [
      "The ion dissolves into the surrounding liquid to raise the electrolyte concentration.",
      "The ion gains or loses electrons at the electrode to become electrically neutral.",
      "The ion splits into free protons and neutrons when it strikes the electrode surface.",
      "The ion bounces away from the electrode back into the middle of the electrolyte.",
    ],
    answerIndex: 1,
    explanation:
      "Discharge means an ion loses its electrical charge by transferring electrons at the electrode: cations gain electrons at the cathode (reduction) and anions lose electrons at the anode (oxidation) to form neutral atoms or molecules. A common trap is confusing 'discharge' with dissolving into the solution or being repelled from the electrode.",
    difficulty: "core",
    hints: [
      "Focus on the root word 'charge' in 'dis-charge' — what happens to the ion's charge?",
      "Recall what ions do with electrons when they arrive at the cathode or anode.",
    ],
    strategy: "Connect 'discharge' directly to electron gain/loss forming a neutral species",
    guideRef: "What is Electrolysis?",
  },
  {
    id: "chem-electrochemistry-bm1-15",
    question:
      "During the industrial extraction of aluminium from molten aluminium oxide, why must the carbon anodes be replaced regularly?",
    options: [
      "Hot oxygen formed at the anodes reacts with the carbon to produce carbon dioxide gas.",
      "Molten aluminium reacts with the carbon anodes to form solid aluminium carbide.",
      "Molten cryolite rapidly dissolves the carbon anodes to form sodium carbonate.",
      "The large direct current melts the graphite anodes into liquid carbon droplets.",
    ],
    answerIndex: 0,
    explanation:
      "At the high operating temperature (~950 °C), oxygen gas released at the anodes (2O²⁻ → O₂ + 4e⁻) reacts with the hot carbon (graphite) blocks, burning them away as carbon dioxide: C + O₂ → CO₂. This steadily shrinks the anodes and is a major running cost. Students often mistakenly think the high temperature melts graphite or that cryolite dissolves the carbon.",
    difficulty: "core",
    hints: [
      "Which gas is produced at the positive carbon anodes during aluminium extraction?",
      "What happens when carbon is strongly heated in the presence of that gas?",
    ],
    strategy: "Combine the anode product (O₂) with the hot electrode material (C) to get C + O₂ → CO₂",
    guideRef: "Electrolysis of Molten Compounds",
  },
  {
    id: "chem-electrochemistry-bm1-16",
    question:
      "In the electrolytic cell used for the industrial extraction of aluminium, where does molten aluminium form and how is it removed?",
    options: [
      "It forms at the suspended carbon anodes and floats on top of the molten cryolite.",
      "It forms as hot aluminium vapour at the cell lining and condenses in an exhaust pipe.",
      "It forms at the suspended carbon anodes and is scraped off as solid metal flakes.",
      "It forms at the carbon cell lining (cathode) and sinks to the bottom to be tapped off.",
    ],
    answerIndex: 3,
    explanation:
      "In the industrial cell, the carbon lining of the tank acts as the negative cathode, while carbon blocks dipped in from above are the positive anodes. Al³⁺ ions are reduced at the cathode lining (Al³⁺ + 3e⁻ → Al), and molten aluminium sinks to the bottom of the cell where it is periodically tapped off. A frequent trap is swapping the cell lining and the suspended blocks.",
    difficulty: "core",
    hints: [
      "Aluminium ions are positive (Al³⁺), so they are discharged at which electrode?",
      "Recall which part of the aluminium cell is the cathode and whether molten Al sinks or floats.",
    ],
    strategy: "Match Al³⁺ reduction to the cathode lining and collection at the base of the cell",
    guideRef: "Electrolysis of Molten Compounds",
  },
  {
    id: "chem-electrochemistry-bm1-17",
    question:
      "Molten potassium iodide (KI) is electrolysed using inert graphite electrodes. What is produced at each electrode?",
    options: [
      "Hydrogen at the cathode and iodine at the anode",
      "Potassium at the cathode and oxygen at the anode",
      "Potassium at the cathode and iodine at the anode",
      "Iodine at the cathode and potassium at the anode",
    ],
    answerIndex: 2,
    explanation:
      "Because potassium iodide is molten, only K⁺ and I⁻ ions are present (no water, so neither hydrogen nor oxygen can form). Positive K⁺ ions are reduced at the cathode to potassium metal (K⁺ + e⁻ → K), and negative I⁻ ions are oxidised at the anode to iodine (2I⁻ → I₂ + 2e⁻). A classic trap is applying the aqueous reactivity rule and wrongly predicting hydrogen for a molten salt.",
    difficulty: "core",
    hints: [
      "Check the state of the compound carefully: is any water present in molten KI?",
      "Send the positive metal cation to the cathode and the negative halide anion to the anode.",
    ],
    strategy: "For molten binary salts, ignore water completely — metal at cathode, non-metal at anode",
    guideRef: "Electrolysis of Molten Compounds",
  },
  {
    id: "chem-electrochemistry-bm1-18",
    question:
      "Pure aluminium oxide melts at about 2050 °C. Approximately what operating temperature is achieved when it is dissolved in molten cryolite (Na₃AlF₆), and why is this valuable?",
    options: [
      "About 950 °C, which greatly reduces energy consumption and operating cost.",
      "About 100 °C, which allows the aluminium oxide to dissolve easily in water.",
      "About 3500 °C, which raises the reaction rate enough to double output.",
      "About 2050 °C, because cryolite acts only as a catalyst without lowering temperature.",
    ],
    answerIndex: 0,
    explanation:
      "Dissolving purified Al₂O₃ in molten cryolite (Na₃AlF₆) lowers the operating temperature from ~2050 °C down to about 950 °C while producing a good conducting liquid, dramatically saving thermal energy and money. A common misconception is claiming cryolite is a catalyst that leaves the melting temperature unchanged.",
    difficulty: "challenge",
    hints: [
      "Cryolite is added specifically to make melting aluminium oxide far less energy-intensive.",
      "Recall the approximate operating temperature of the cryolite–alumina mixture (~950 °C).",
    ],
    strategy: "Recall key industrial process data: Al₂O₃ (~2050 °C) in cryolite (~950 °C)",
    guideRef: "Electrolysis of Molten Compounds",
  },
  {
    id: "chem-electrochemistry-bm1-19",
    question:
      "A student dips graphite electrode X (connected to the positive terminal) and graphite electrode Y (connected to the negative terminal) of a d.c. battery into molten sodium bromide. In which direction do electrons move in the external circuit?",
    options: [
      "From electrode Y through the molten sodium bromide directly to electrode X.",
      "From electrode X through the external wire and battery to electrode Y.",
      "From electrode Y through the external wire and battery to electrode X.",
      "Equally in both directions along the wire between electrode X and electrode Y.",
    ],
    answerIndex: 1,
    explanation:
      "Electrode X is the positive anode, where bromide ions lose electrons (2Br⁻ → Br₂ + 2e⁻). Those released electrons travel out of electrode X, through the external wire and d.c. battery, and into negative cathode Y, where Na⁺ ions gain them (Na⁺ + e⁻ → Na). Common traps are reversing the direction by confusing electrons with conventional current, or stating that electrons flow through the molten salt.",
    difficulty: "challenge",
    hints: [
      "Which electrode is the site where ions LOSE electrons (anode), and which is where ions GAIN electrons (cathode)?",
      "Electrons leave the electrode where they are released and travel through the external wire to where they are needed.",
    ],
    strategy: "Trace electrons from oxidation at the anode → external wire → reduction at the cathode",
    guideRef: "What is Electrolysis?",
  },
  {
    id: "chem-electrochemistry-bm1-20",
    question:
      "Molten lithium oxide (Li₂O) is electrolysed using inert electrodes. Which pair of half-equations correctly represents the reactions at the cathode and the anode?",
    options: [
      "Cathode: 2O²⁻ → O₂ + 4e⁻; Anode: Li⁺ + e⁻ → Li",
      "Cathode: Li → Li⁺ + e⁻; Anode: O₂ + 4e⁻ → 2O²⁻",
      "Cathode: Li²⁺ + 2e⁻ → Li; Anode: 2O⁻ → O₂ + 2e⁻",
      "Cathode: Li⁺ + e⁻ → Li; Anode: 2O²⁻ → O₂ + 4e⁻",
    ],
    answerIndex: 3,
    explanation:
      "From the formula Li₂O, two lithium ions balance one oxide ion, so the ions are Li⁺ and O²⁻. At the cathode, Li⁺ is reduced (Li⁺ + e⁻ → Li); at the anode, O²⁻ is oxidised to diatomic oxygen (2O²⁻ → O₂ + 4e⁻). A frequent trap is misreading the subscript '2' in Li₂O as the charge on lithium (writing Li²⁺ and O⁻), or swapping the cathode and anode reactions.",
    difficulty: "challenge",
    hints: [
      "Deduce the charges on lithium (Group 1) and oxygen (Group 6) ions from Li₂O.",
      "Cathode = reduction (electrons on the left); anode = oxidation (electrons on the right).",
      "Remember that oxygen gas is diatomic (O₂), so two O²⁻ ions must lose 4 electrons in total.",
    ],
    strategy: "Deduce ion charges first, then assign reduction to cathode and oxidation to anode",
    guideRef: "Electrolysis of Molten Compounds",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-electrochemistry-bm2-11",
    question:
      "Four aqueous salt solutions are electrolysed separately using inert graphite electrodes. From which solution is a solid metal deposited at the cathode?",
    options: [
      "Aqueous sodium nitrate (NaNO₃)",
      "Aqueous magnesium sulfate (MgSO₄)",
      "Aqueous silver nitrate (AgNO₃)",
      "Aqueous potassium chloride (KCl)",
    ],
    answerIndex: 2,
    explanation:
      "At the cathode in aqueous electrolysis, a metal is deposited only if it is less reactive than hydrogen. Silver is below hydrogen in the reactivity series, so Ag⁺ is reduced to silver metal (Ag⁺ + e⁻ → Ag). Sodium, magnesium, and potassium are all more reactive than hydrogen, so H₂ gas is evolved instead. Students often forget that a metal is deposited from solution only if it is below hydrogen.",
    difficulty: "warmup",
    hints: [
      "Recall the cathode rule for aqueous solutions: compare each metal's reactivity with hydrogen.",
      "Which of Na, Mg, Ag, and K lies below hydrogen in the reactivity series?",
    ],
    strategy: "Check reactivity relative to hydrogen: below H → metal; above H → H₂",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
  {
    id: "chem-electrochemistry-bm2-12",
    question:
      "Under what condition will a metal anode dissolve during the electrolysis of an aqueous salt solution instead of releasing a gas?",
    options: [
      "When the anode is made of the same metal as the metal cation present in the electrolyte.",
      "When the anode is made of graphite and the electrolyte contains concentrated chloride ions.",
      "When the anode is made of platinum and the electrolyte is a dilute sulfuric acid solution.",
      "When the anode is connected to the negative terminal of the direct current power supply.",
    ],
    answerIndex: 0,
    explanation:
      "When the anode is made of the same metal as the cation in solution (such as a copper anode in copper(II) sulfate solution), it acts as an active electrode and dissolves (e.g. Cu → Cu²⁺ + 2e⁻) instead of hydroxide or halide ions being oxidised. Graphite and platinum are inert electrodes, and connecting to the negative terminal makes an electrode a cathode, not an anode.",
    difficulty: "warmup",
    hints: [
      "Compare inert electrodes (graphite, platinum) with active metal electrodes.",
      "Think about copper electrodes in copper(II) sulfate or silver electrodes in silver nitrate.",
    ],
    strategy: "Recall the active-anode condition: anode metal matches electrolyte cation",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
  {
    id: "chem-electrochemistry-bm2-13",
    question:
      "Concentrated aqueous copper(II) chloride (CuCl₂) is electrolysed using inert graphite electrodes. What is produced at the cathode and at the anode?",
    options: [
      "Hydrogen at the cathode and oxygen at the anode",
      "Hydrogen at the cathode and chlorine at the anode",
      "Copper at the cathode and oxygen at the anode",
      "Copper at the cathode and chlorine at the anode",
    ],
    answerIndex: 3,
    explanation:
      "The ions present are Cu²⁺, Cl⁻, H⁺, and OH⁻. At the cathode, copper is less reactive than hydrogen, so copper metal is deposited (Cu²⁺ + 2e⁻ → Cu). At the anode, chloride is a concentrated halide, so chlorine gas is evolved (2Cl⁻ → Cl₂ + 2e⁻). Common traps are forgetting that Cu lies below hydrogen or forgetting that concentrated Cl⁻ outcompetes OH⁻.",
    difficulty: "core",
    hints: [
      "List all four ions present: Cu²⁺, Cl⁻, H⁺, and OH⁻.",
      "Apply the cathode reactivity rule to Cu²⁺ vs H⁺, and the anode halide concentration rule to Cl⁻ vs OH⁻.",
    ],
    strategy: "Apply cathode reactivity rule and anode halide rule independently",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
  {
    id: "chem-electrochemistry-bm2-14",
    question:
      "A student dilutes concentrated copper(II) chloride solution with a large volume of distilled water and electrolyses it with graphite electrodes. How do the products compare with the concentrated solution?",
    options: [
      "The cathode changes from copper to hydrogen, while the anode still releases chlorine.",
      "The cathode still deposits copper, while the anode changes from chlorine to oxygen.",
      "Both electrodes change, producing hydrogen at the cathode and oxygen at the anode.",
      "Neither electrode changes, producing copper at the cathode and chlorine at the anode.",
    ],
    answerIndex: 1,
    explanation:
      "At the cathode, discharge depends on reactivity relative to hydrogen, so Cu²⁺ still wins over H⁺ and copper metal is deposited. At the anode, concentration is the key variable: in very dilute chloride solution, OH⁻ ions outcompete Cl⁻ ions so oxygen (4OH⁻ → O₂ + 2H₂O + 4e⁻) replaces chlorine. A common error is assuming dilution switches the cathode product as well.",
    difficulty: "core",
    hints: [
      "Which electrode's product is affected by halide concentration — the cathode or the anode?",
      "Does diluting the solution change the position of copper relative to hydrogen in the reactivity series?",
    ],
    strategy: "Concentration changes the halide/oxygen choice at the anode, not the reactivity rule at the cathode",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
  {
    id: "chem-electrochemistry-bm2-15",
    question:
      "Why does electrolysing aqueous aluminium sulfate (Al₂(SO₄)₃) with inert electrodes fail to produce aluminium metal?",
    options: [
      "Aluminium sulfate is completely insoluble in water and forms no mobile ions.",
      "Sulfate ions react with aluminium ions before they can reach the cathode.",
      "Aluminium is more reactive than hydrogen, so H⁺ ions are reduced to H₂ instead.",
      "Aluminium ions are negatively charged and move toward the positive anode instead.",
    ],
    answerIndex: 2,
    explanation:
      "In aqueous solution, H⁺ ions from water compete with Al³⁺ ions at the cathode. Because aluminium is much more reactive than hydrogen, Al³⁺ ions strongly 'prefer' to remain in solution and H⁺ is reduced to hydrogen gas (2H⁺ + 2e⁻ → H₂) instead — which is why aluminium must be extracted from molten Al₂O₃. A common trap is blaming insolubility or ion attraction rather than cathode selectivity.",
    difficulty: "core",
    hints: [
      "Which two positive ions compete at the cathode in aqueous Al₂(SO₄)₃?",
      "Where is aluminium placed relative to hydrogen in the reactivity series?",
    ],
    strategy: "Use the reactivity series to explain why reactive metals cannot be plated from water",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
  {
    id: "chem-electrochemistry-bm2-16",
    question:
      "When concentrated sodium chloride solution is electrolysed with inert electrodes, why does the remaining solution become alkaline?",
    options: [
      "Sodium metal forms at the cathode and then dissolves quietly into the water.",
      "Chlorine gas dissolves at the anode to produce an alkaline solution of bleach.",
      "Extra OH⁻ ions are released from the graphite electrodes into the electrolyte.",
      "H⁺ and Cl⁻ ions are discharged, leaving an excess of Na⁺ and OH⁻ ions in solution.",
    ],
    answerIndex: 3,
    explanation:
      "In concentrated brine, H⁺ ions are removed at the cathode as H₂ and Cl⁻ ions are removed at the anode as Cl₂. The ions left behind in solution are Na⁺ and OH⁻, which form alkaline sodium hydroxide (NaOH) solution. A frequent misconception is claiming that sodium metal forms at the cathode first and reacts with water.",
    difficulty: "core",
    hints: [
      "List the four ions initially in brine: Na⁺, Cl⁻, H⁺, and OH⁻.",
      "Cross out the two ions discharged as gases at the electrodes — which two ions remain in solution?",
    ],
    strategy: "Cross off discharged ions from the initial ion list to identify the remaining solution",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
  {
    id: "chem-electrochemistry-bm2-17",
    question:
      "Aqueous calcium nitrate (Ca(NO₃)₂) is electrolysed for 30 minutes using inert platinum electrodes. Which gases are evolved, and what happens to the concentration of calcium nitrate?",
    options: [
      "Hydrogen at the cathode and oxygen at the anode; the solution becomes more concentrated.",
      "Calcium at the cathode and nitrogen dioxide at the anode; the solution becomes more dilute.",
      "Hydrogen at the cathode and nitrogen dioxide at the anode; the concentration stays constant.",
      "Oxygen at the cathode and hydrogen at the anode; the solution becomes more concentrated.",
    ],
    answerIndex: 0,
    explanation:
      "Calcium is more reactive than hydrogen, so H₂ forms at the cathode; nitrate is not a halide, so OH⁻ is discharged to give O₂ at the anode. Because only water is decomposed while Ca²⁺ and NO₃⁻ remain behind, the volume of water decreases and the calcium nitrate solution becomes more concentrated. Students often wrongly predict NO₂ from nitrate ions or think gas loss dilutes the salt.",
    difficulty: "core",
    hints: [
      "Check Ca vs H at the cathode, and check whether NO₃⁻ is a halide at the anode.",
      "If water is gradually turned into H₂ and O₂ while Ca²⁺ and NO₃⁻ stay in the beaker, what happens to the concentration?",
    ],
    strategy: "Identify net electrolysis of water → water is removed → remaining salt becomes more concentrated",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
  {
    id: "chem-electrochemistry-bm2-18",
    question:
      "Three cells with inert graphite electrodes contain: (1) molten NaCl, (2) concentrated NaCl(aq), and (3) very dilute NaCl(aq). Which cells produce chlorine at the anode, and which produce hydrogen at the cathode?",
    options: [
      "Chlorine at anode in (1) only; hydrogen at cathode in (2) and (3).",
      "Chlorine at anode in (1), (2) and (3); hydrogen at cathode in (3) only.",
      "Chlorine at anode in (1) and (2); hydrogen at cathode in (2) and (3).",
      "Chlorine at anode in (2) only; hydrogen at cathode in (1), (2) and (3).",
    ],
    answerIndex: 2,
    explanation:
      "In (1) molten NaCl, only Na⁺ and Cl⁻ are present, giving Na at the cathode and Cl₂ at the anode. In (2) concentrated NaCl(aq), H₂ forms at the cathode and concentrated Cl⁻ gives Cl₂ at the anode. In (3) very dilute NaCl(aq), H₂ forms at the cathode and OH⁻ gives O₂ at the anode. Thus Cl₂ forms in (1) and (2), while H₂ forms in (2) and (3). A common trap is missing Cl₂ in molten NaCl or predicting Cl₂ in very dilute NaCl.",
    difficulty: "challenge",
    hints: [
      "Work out the cathode and anode products for each of the three cells separately.",
      "Cell (1) has no water; cells (2) and (3) have water, differing only in chloride concentration.",
    ],
    strategy: "Build a quick 3-row table (molten / conc aq / dilute aq) before comparing options",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
  {
    id: "chem-electrochemistry-bm2-19",
    question:
      "Aqueous copper(II) sulfate is electrolysed for a long period using inert graphite electrodes. Besides the blue colour fading, how does the pH of the solution change and why?",
    options: [
      "The pH increases because Cu²⁺ ions and H⁺ ions are both removed at the cathode.",
      "The pH decreases because Cu²⁺ and OH⁻ are discharged, leaving H⁺ and SO₄²⁻ ions.",
      "The pH stays at 7 because water is decomposed into equal amounts of H⁺ and OH⁻.",
      "The pH increases because sulfate ions are oxidised at the anode to form alkali.",
    ],
    answerIndex: 1,
    explanation:
      "With inert electrodes, Cu²⁺ is removed at the cathode (Cu²⁺ + 2e⁻ → Cu) and OH⁻ is removed at the anode (4OH⁻ → O₂ + 2H₂O + 4e⁻). The remaining ions in solution are H⁺ and SO₄²⁻ (effectively sulfuric acid), so the solution becomes more acidic and its pH decreases. A common trap is confusing this with brine electrolysis, where the solution turns alkaline instead.",
    difficulty: "challenge",
    hints: [
      "Start with all four ions in CuSO₄(aq): Cu²⁺, SO₄²⁻, H⁺, and OH⁻.",
      "Identify which two ions are discharged at the inert electrodes, and inspect the acidity of the two ions left behind.",
    ],
    strategy: "Remove the discharged ions (Cu²⁺ and OH⁻) to see the remaining acid (H⁺ and SO₄²⁻)",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
  {
    id: "chem-electrochemistry-bm2-20",
    question:
      "Aqueous silver nitrate is electrolysed first with graphite electrodes and then with silver electrodes. Which statement correctly compares the anode reaction in the two experiments?",
    options: [
      "Both anodes release oxygen gas because nitrate ions are never discharged from solution.",
      "The carbon anode dissolves to form CO₂, while the silver anode releases oxygen gas.",
      "Both anodes deposit shiny silver metal because silver is less reactive than hydrogen.",
      "The carbon anode releases oxygen gas, while the silver anode dissolves to form Ag⁺ ions.",
    ],
    answerIndex: 3,
    explanation:
      "Carbon is an inert electrode and nitrate is not a halide, so with graphite electrodes OH⁻ is oxidised to oxygen at the anode (4OH⁻ → O₂ + 2H₂O + 4e⁻). A silver anode matches the Ag⁺ cation in solution, so it is an active electrode and dissolves instead (Ag → Ag⁺ + e⁻). Students often forget to check whether the anode is inert or active before applying the aqueous anion rules.",
    difficulty: "challenge",
    hints: [
      "First decide which anode is inert and which anode is active (same metal as the cation in solution).",
      "Inert anode without halide → oxygen; active metal anode → anode dissolves into ions.",
    ],
    strategy: "Always check inert vs active anode before predicting the anode product",
    guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-electrochemistry-bm3-11",
    question:
      "A pale yellow-green gas with a choking smell forms at the anode during electrolysis of concentrated sodium chloride solution. Which test confirms the identity of this gas?",
    options: [
      "A glowing wooden splint relights immediately when held in the gas.",
      "A lit wooden splint goes out with a sharp squeaky pop sound.",
      "Bubbling the gas through clear limewater turns the liquid milky white.",
      "Damp blue litmus paper turns red and is then bleached white.",
    ],
    answerIndex: 3,
    explanation:
      "Chlorine (Cl₂) is a pale yellow-green gas with a sharp, choking smell that bleaches damp litmus or indicator paper white (often turning blue litmus red first because chlorine forms an acidic solution with water). A common trap is confusing the gas tests: relighting a glowing splint tests for oxygen, a squeaky pop with a lit splint tests for hydrogen, and limewater tests for carbon dioxide.",
    difficulty: "warmup",
    hints: [
      "Identify the pale yellow-green halogen gas evolved at the anode in brine.",
      "Recall the standard IGCSE indicator-paper test for chlorine.",
    ],
    strategy: "Match gas appearance and smell to its diagnostic lab test",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
  {
    id: "chem-electrochemistry-bm3-12",
    question:
      "During the electrolysis of dilute sulfuric acid with platinum electrodes, gas X collects at the cathode and gas Y collects at the anode. Which pair of test results correctly identifies X and Y?",
    options: [
      "X gives a squeaky pop with a lit splint; Y relights a glowing splint.",
      "X relights a glowing splint; Y gives a squeaky pop with a lit splint.",
      "X bleaches damp litmus paper; Y gives a squeaky pop with a lit splint.",
      "X gives a squeaky pop with a lit splint; Y bleaches damp litmus paper.",
    ],
    answerIndex: 0,
    explanation:
      "In dilute sulfuric acid, hydrogen (X) forms at the cathode (2H⁺ + 2e⁻ → H₂) and gives a squeaky pop with a lit splint; oxygen (Y) forms at the anode (4OH⁻ → O₂ + 2H₂O + 4e⁻) and relights a glowing splint. Two classic student traps are swapping the cathode and anode gases or confusing 'lit splint' (H₂) with 'glowing splint' (O₂).",
    difficulty: "warmup",
    hints: [
      "Name the gas formed at the cathode (from H⁺) and the gas formed at the anode (from OH⁻).",
      "Match hydrogen to the lit-splint test and oxygen to the glowing-splint test.",
    ],
    strategy: "Identify cathode/anode gases first, then pair each with its splint test",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
  {
    id: "chem-electrochemistry-bm3-13",
    question:
      "Which ionic half-equation is balanced for both atoms and charge for the discharge of oxide ions at the anode in molten aluminium oxide?",
    options: [
      "2O²⁻ → O₂ + 2e⁻",
      "2O²⁻ → O₂ + 4e⁻",
      "O²⁻ → O₂ + 2e⁻",
      "2O²⁻ + 4e⁻ → O₂",
    ],
    answerIndex: 1,
    explanation:
      "Oxygen gas is diatomic (O₂), so two O²⁻ ions are needed. Each O²⁻ ion loses 2 electrons to become neutral, giving 4 electrons released on the right: 2O²⁻ → O₂ + 4e⁻ (atoms: 2 O each side; charge: 4- each side). The most frequent trap is writing '2O²⁻ → O₂ + 2e⁻', forgetting to double the electron count when doubling the oxide ion.",
    difficulty: "core",
    hints: [
      "Oxygen is diatomic (O₂), so start with 2O²⁻ on the left.",
      "Calculate the total charge on 2O²⁻ and place electrons on the right to balance that charge.",
    ],
    strategy: "Balance atoms first (2O²⁻ → O₂), then match total charge with electrons (4e⁻)",
    guideRef: "Writing Ionic Half-Equations",
  },
  {
    id: "chem-electrochemistry-bm3-14",
    question:
      "A student writes four electrode half-equations. Which half-equation is balanced for atoms, yet INCORRECT because the total electrical charge does not balance?",
    options: [
      "Al³⁺ + 3e⁻ → Al",
      "2I⁻ → I₂ + 2e⁻",
      "Fe³⁺ + 2e⁻ → Fe",
      "Cu → Cu²⁺ + 2e⁻",
    ],
    answerIndex: 2,
    explanation:
      "In 'Fe³⁺ + 2e⁻ → Fe', there is 1 Fe atom on each side, but the total charge on the left is (+3) + 2(-1) = +1 whereas the right side is 0 — it needs 3e⁻ (Fe³⁺ + 3e⁻ → Fe). All three other half-equations have identical total charge on both sides (0 = 0 for Al, 2- = 2- for I₂, and 0 = 0 for Cu). A common trap is glancing only at atom counts and skipping the charge check.",
    difficulty: "core",
    hints: [
      "Add up the total electrical charge on the left side and compare it with the right side for every equation.",
      "Check how many electrons are required to neutralise an Fe³⁺ ion.",
    ],
    strategy: "Sum total charge on LHS and RHS independently for every half-equation",
    guideRef: "Writing Ionic Half-Equations",
  },
  {
    id: "chem-electrochemistry-bm3-15",
    question:
      "Which half-equation and process correctly describe what happens to aluminium ions at the cathode during the extraction of aluminium?",
    options: [
      "Al³⁺ + 3e⁻ → Al, which is reduction because aluminium ions gain electrons.",
      "Al³⁺ + 3e⁻ → Al, which is oxidation because aluminium ions gain electrons.",
      "Al³⁺ → Al + 3e⁻, which is reduction because aluminium ions lose electrons.",
      "Al → Al³⁺ + 3e⁻, which is oxidation because aluminium atoms lose electrons.",
    ],
    answerIndex: 0,
    explanation:
      "At the negative cathode, Al³⁺ cations gain 3 electrons to form liquid aluminium metal: Al³⁺ + 3e⁻ → Al. By OIL RIG (Reduction Is Gain), gaining electrons is reduction, and electrons are written on the left-hand side. Common traps include calling electron gain 'oxidation' or placing electrons on the product side during reduction.",
    difficulty: "core",
    hints: [
      "Apply OIL RIG: is gaining electrons oxidation or reduction?",
      "In a reduction half-equation, which side of the arrow do the electrons appear on?",
    ],
    strategy: "Verify all three parts together: reactant/product, electron side, and OIL RIG label",
    guideRef: "Writing Ionic Half-Equations",
  },
  {
    id: "chem-electrochemistry-bm3-16",
    question:
      "Aqueous copper(II) sulfate is electrolysed using two pre-weighed inert graphite electrodes. After 15 minutes, how have the masses of the cathode and anode changed?",
    options: [
      "The cathode loses mass and the anode gains an equal amount of mass.",
      "The cathode gains mass (copper deposited) and the anode mass stays unchanged.",
      "Both the cathode and the anode keep their exact original masses.",
      "The cathode mass stays unchanged and the anode loses mass as oxygen escapes.",
    ],
    answerIndex: 1,
    explanation:
      "At the cathode, Cu²⁺ ions are reduced to solid copper metal (Cu²⁺ + 2e⁻ → Cu), increasing the cathode's mass. At the inert graphite anode, oxygen gas is released from OH⁻ ions in solution (4OH⁻ → O₂ + 2H₂O + 4e⁻) without the carbon electrode reacting at room temperature, so the anode's mass stays unchanged. A common trap is thinking the graphite anode loses mass (confusing it with an active copper anode or hot aluminium extraction).",
    difficulty: "core",
    hints: [
      "What solid product coats the cathode in CuSO₄(aq)?",
      "Does an inert graphite anode at room temperature dissolve, or does O₂ come from OH⁻ ions in solution?",
    ],
    strategy: "Check whether solid is deposited or dissolved at each electrode separately",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
  {
    id: "chem-electrochemistry-bm3-17",
    question:
      "During electroplating with a silver anode and silver nitrate solution, which pair of half-equations correctly represents the anode and cathode reactions?",
    options: [
      "Anode: Ag⁺ + e⁻ → Ag; Cathode: Ag → Ag⁺ + e⁻",
      "Anode: 4OH⁻ → O₂ + 2H₂O + 4e⁻; Cathode: Ag⁺ + e⁻ → Ag",
      "Anode: Ag → Ag²⁺ + 2e⁻; Cathode: Ag²⁺ + 2e⁻ → Ag",
      "Anode: Ag → Ag⁺ + e⁻; Cathode: Ag⁺ + e⁻ → Ag",
    ],
    answerIndex: 3,
    explanation:
      "Because the silver anode is an active electrode, silver atoms are oxidised and dissolve into solution (Ag → Ag⁺ + e⁻), replacing the Ag⁺ ions that are reduced and deposited on the cathode object (Ag⁺ + e⁻ → Ag). Common traps are swapping anode and cathode equations, using the inert-anode OH⁻ equation, or assuming silver forms a 2+ ion like copper.",
    difficulty: "core",
    hints: [
      "Silver forms a singly charged ion, Ag⁺.",
      "Anode = oxidation (electrons on the right, silver dissolves); cathode = reduction (electrons on the left, silver deposits).",
    ],
    strategy: "Check ion charge (Ag⁺) and assign oxidation to active anode, reduction to cathode",
    guideRef: "Writing Ionic Half-Equations",
  },
  {
    id: "chem-electrochemistry-bm3-18",
    question:
      "In the electrolysis of molten aluminium oxide, the half-equations are Al³⁺ + 3e⁻ → Al and 2O²⁻ → O₂ + 4e⁻. How many electrons are cancelled when combining them, and what is the balanced overall ionic equation?",
    options: [
      "4 electrons; Al³⁺ + 2O²⁻ → Al + O₂",
      "6 electrons; 2Al³⁺ + 3O²⁻ → 2Al + O₂",
      "12 electrons; 4Al³⁺ + 6O²⁻ → 4Al + 3O₂",
      "12 electrons; 3Al³⁺ + 4O²⁻ → 3Al + 2O₂",
    ],
    answerIndex: 2,
    explanation:
      "The lowest common multiple of 3e⁻ and 4e⁻ is 12e⁻. Multiplying the cathode equation by 4 gives 4Al³⁺ + 12e⁻ → 4Al, and multiplying the anode equation by 3 gives 6O²⁻ → 3O₂ + 12e⁻. Adding and cancelling 12e⁻ produces 4Al³⁺ + 6O²⁻ → 4Al + 3O₂ (4 Al, 6 O, total charge 0 on both sides). Students often swap the multipliers (3 and 4) onto the wrong equations, giving an equation in which the atoms balance but the charge does not.",
    difficulty: "challenge",
    hints: [
      "Find the lowest common multiple (LCM) of 3 electrons and 4 electrons.",
      "Multiply the aluminium half-equation by 4 and the oxide half-equation by 3, then add.",
      "Double-check that both atom counts and total charge balance on both sides.",
    ],
    strategy: "Match electron counts using LCM(3, 4) = 12, add, cancel e⁻, then verify atoms and charge",
    guideRef: "Writing Ionic Half-Equations",
  },
  {
    id: "chem-electrochemistry-bm3-19",
    question:
      "Aqueous silver nitrate is electrolysed with inert platinum electrodes (cathode: Ag⁺ + e⁻ → Ag; anode: 4OH⁻ → O₂ + 2H₂O + 4e⁻). What is the balanced overall ionic equation?",
    options: [
      "4Ag⁺ + 4OH⁻ → 4Ag + O₂ + 2H₂O",
      "2Ag⁺ + 4OH⁻ → 2Ag + O₂ + 2H₂O",
      "Ag⁺ + 4OH⁻ → Ag + O₂ + 2H₂O",
      "4Ag⁺ + 2OH⁻ → 4Ag + O₂ + H₂O",
    ],
    answerIndex: 0,
    explanation:
      "The anode equation releases 4e⁻ whereas the cathode equation uses 1e⁻, so multiply the cathode equation by 4 (4Ag⁺ + 4e⁻ → 4Ag) before adding and cancelling 4e⁻: 4Ag⁺ + 4OH⁻ → 4Ag + O₂ + 2H₂O (charge: 4+ and 4- give 0 on left, 0 on right). A common trap is multiplying the cathode by 2 out of habit from copper(II) sulfate, which leaves an unbalanced net charge of 2- on the left.",
    difficulty: "challenge",
    hints: [
      "How many electrons are in the cathode equation (1e⁻) versus the anode equation (4e⁻)?",
      "Scale the Ag⁺ half-equation so it also uses 4 electrons, then add and cancel 4e⁻.",
    ],
    strategy: "Equalise electrons (×4 on Ag⁺ equation), add, cancel 4e⁻, and check charge neutrality",
    guideRef: "Writing Ionic Half-Equations",
  },
  {
    id: "chem-electrochemistry-bm3-20",
    question:
      "Two beakers of blue copper(II) sulfate solution are electrolysed for 20 minutes: Beaker P uses graphite electrodes and Beaker Q uses copper electrodes. Which statement accurately compares both beakers?",
    options: [
      "Both beakers release oxygen bubbles at the anode, and both solutions fade to colourless.",
      "Both cathodes gain a pink-brown copper coat, but only Beaker P fades and evolves oxygen.",
      "Beaker Q fades faster than Beaker P because copper dissolves into the solution at the cathode.",
      "Beaker P deposits copper at the anode while Beaker Q deposits copper at the cathode.",
    ],
    answerIndex: 1,
    explanation:
      "In both beakers, Cu²⁺ ions are reduced at the cathode (Cu²⁺ + 2e⁻ → Cu), giving a pink-brown copper deposit. In Beaker P (inert graphite anode), OH⁻ is oxidised to oxygen bubbles and [Cu²⁺] drops so the blue colour fades; in Beaker Q (active copper anode), the anode dissolves (Cu → Cu²⁺ + 2e⁻), so no gas forms and the blue colour stays constant. A common trap is thinking oxygen forms in both cells.",
    difficulty: "challenge",
    hints: [
      "Does changing the anode material change the cathode reaction in CuSO₄(aq)?",
      "Compare what happens at an inert graphite anode versus an active copper anode — both for gas bubbles and [Cu²⁺].",
    ],
    strategy: "Keep the cathode reaction identical, then contrast inert vs active anode effects",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-electrochemistry-bm4-11",
    question:
      "Which list gives ONLY genuine industrial uses of chlorine obtained from the electrolysis of concentrated brine?",
    options: [
      "Making soap, purifying bauxite ore, and manufacturing paper",
      "Making ammonia in the Haber process, hydrogenating oils for margarine, and fuel",
      "Sterilising drinking water, making household bleach, and manufacturing PVC plastic",
      "Electroplating steel spoons, purifying blister copper, and powering fuel-cell buses",
    ],
    answerIndex: 2,
    explanation:
      "Chlorine from the chlor-alkali process is used to sterilise drinking water and swimming pools, make bleach, produce hydrochloric acid, and manufacture PVC plastic. A common exam trap is mixing up the three chlor-alkali products: making soap, paper, and purifying bauxite are uses of sodium hydroxide, while making ammonia, margarine, and fuel are uses of hydrogen.",
    difficulty: "warmup",
    hints: [
      "Remember the three separate products of brine electrolysis: Cl₂, H₂, and NaOH.",
      "Which uses involve killing microbes in water, bleaching, or chlorine-containing plastic (PVC)?",
    ],
    strategy: "Match chlor-alkali uses specifically to Cl₂ (water treatment, bleach, HCl, PVC)",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
  {
    id: "chem-electrochemistry-bm4-12",
    question:
      "Sodium hydroxide solution is formed in the cell during the chlor-alkali process. Which industrial application relies directly on this sodium hydroxide?",
    options: [
      "Sterilising swimming-pool water and bleaching wood pulp white",
      "Manufacturing soaps and detergents, making paper, and purifying bauxite",
      "Synthesising ammonia gas in the Haber process and making margarine",
      "Manufacturing PVC plastic piping and producing hydrochloric acid",
    ],
    answerIndex: 1,
    explanation:
      "Sodium hydroxide (an alkali) is used industrially to make soaps and detergents, purify bauxite (aluminium ore), make paper, and control pH. Students frequently confuse these with the uses of chlorine (water sterilisation, bleach, PVC, HCl) or hydrogen (Haber process for ammonia, hydrogenation for margarine).",
    difficulty: "warmup",
    hints: [
      "Sodium hydroxide is a strong alkali used in soap-making and aluminium ore purification.",
      "Eliminate uses that belong to chlorine gas or hydrogen gas.",
    ],
    strategy: "Match chlor-alkali uses specifically to NaOH (soap, detergents, paper, bauxite)",
    guideRef: "Worked Examples — Aqueous Electrolysis",
  },
  {
    id: "chem-electrochemistry-bm4-13",
    question:
      "A manufacturer wants to electroplate a steel key with a protective coat of nickel. Which combination of cathode, anode, and electrolyte should be used?",
    options: [
      "Cathode: steel key; Anode: pure nickel; Electrolyte: aqueous nickel(II) sulfate",
      "Cathode: pure nickel; Anode: steel key; Electrolyte: aqueous nickel(II) sulfate",
      "Cathode: steel key; Anode: pure nickel; Electrolyte: aqueous iron(II) sulfate",
      "Cathode: steel key; Anode: inert carbon; Electrolyte: molten sodium chloride",
    ],
    answerIndex: 0,
    explanation:
      "In electroplating, the object to be coated (the steel key) must be the cathode so metal ions are reduced onto its surface; the plating metal (pure nickel) is the anode so it dissolves to replenish the bath; and the electrolyte must be a soluble salt of the plating metal (aqueous nickel(II) sulfate). Common traps are placing the key at the anode or choosing a salt of the base metal (iron) instead of the plating metal (nickel).",
    difficulty: "core",
    hints: [
      "Recall the three rules of electroplating: object = cathode, plating metal = anode, electrolyte = salt of plating metal.",
      "Which metal is being deposited onto the key — iron or nickel?",
    ],
    strategy: "Apply the electroplating triad: object = cathode, plating metal = anode, salt of plating metal = electrolyte",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
  {
    id: "chem-electrochemistry-bm4-14",
    question:
      "While trying to copper-plate an iron nail using a copper strip and copper(II) sulfate solution, a student accidentally connects the iron nail to the positive terminal. What is the immediate result?",
    options: [
      "Copper deposits twice as rapidly onto the iron nail because positive charge attracts Cu²⁺.",
      "No current can flow through the circuit because the terminals are connected backwards.",
      "The copper strip dissolves as usual while the iron nail stays completely unchanged.",
      "The iron nail acts as the anode and oxidises instead of gaining a copper coating.",
    ],
    answerIndex: 3,
    explanation:
      "Connecting the iron nail to the positive terminal makes it the anode, where oxidation occurs (atoms lose electrons and dissolve/corrode) instead of reduction. Meanwhile, Cu²⁺ ions migrate to the negative copper strip and deposit there rather than on the nail. A common misconception is thinking a positive charge attracts Cu²⁺ ions — like charges repel, so cations only deposit at the negative cathode.",
    difficulty: "core",
    hints: [
      "Which electrode is connected to the positive terminal — anode or cathode?",
      "Does oxidation (dissolving) or reduction (plating) happen at the anode?",
    ],
    strategy: "Positive terminal = anode = oxidation; plating only occurs by reduction at the cathode",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
  {
    id: "chem-electrochemistry-bm4-15",
    question:
      "How does a hydrogen–oxygen fuel cell generate electricity compared with a conventional internal combustion engine?",
    options: [
      "It burns hydrogen gas in a cylinder to spin a turbine at roughly 25% efficiency.",
      "It splits liquid water using an external battery to release stored electrical charge.",
      "It converts chemical energy directly into electrical energy without combustion, at around 60% efficiency.",
      "It relies on burning petrol mixed with oxygen to heat water into high-pressure steam.",
    ],
    answerIndex: 2,
    explanation:
      "A hydrogen–oxygen fuel cell converts the chemical energy of hydrogen and oxygen directly into electrical energy via electrode reactions without burning the fuel, achieving higher efficiency (~60% vs ~25% for combustion) with no moving parts and water as the only product. A common trap is confusing a fuel cell with combustion or with electrolysis (which splits water using electricity).",
    difficulty: "core",
    hints: [
      "Does a fuel cell burn hydrogen, or does it convert chemical energy directly into electrical energy?",
      "Compare the typical efficiency of a fuel cell (~60%) with a combustion engine (~25%).",
    ],
    strategy: "Distinguish direct electrochemical conversion in fuel cells from heat-engine combustion",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
  {
    id: "chem-electrochemistry-bm4-16",
    question:
      "Despite releasing only water at the point of use, why are hydrogen–oxygen fuel-cell cars not yet completely emission-free and inexpensive to roll out?",
    options: [
      "Fuel cells emit large amounts of sulfur dioxide and nitrogen oxides from their exhaust.",
      "Hydrogen is often produced using fossil fuels, is hard to store safely, and cells need costly platinum catalysts.",
      "Fuel cells contain many heavy moving pistons that wear out and require frequent oil changes.",
      "Fuel cells stop working after one cycle and cannot run continuously even when supplied with gas.",
    ],
    answerIndex: 1,
    explanation:
      "The key practical disadvantages of hydrogen–oxygen fuel cells are that hydrogen is flammable and difficult to store or transport, hydrogen is currently often manufactured from fossil fuels (generating indirect CO₂), expensive platinum catalysts are required, and refuelling infrastructure is not yet widespread. Students often confuse tailpipe emissions (zero CO₂, water only) with whole-lifecycle emissions from H₂ manufacture.",
    difficulty: "core",
    hints: [
      "Think beyond the tailpipe: where does most industrial hydrogen gas currently come from?",
      "Recall the storage, catalyst cost, and infrastructure challenges listed for fuel cells.",
    ],
    strategy: "Check practical fuel-cell drawbacks: H₂ storage/flammability, fossil-fuel H₂ source, costly Pt catalysts",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
  {
    id: "chem-electrochemistry-bm4-17",
    question:
      "In a hydrogen–oxygen fuel cell using an acidic electrolyte, which half-equation occurs at the negative electrode (anode)?",
    options: [
      "H₂ → 2H⁺ + 2e⁻",
      "2H⁺ + 2e⁻ → H₂",
      "O₂ + 4H⁺ + 4e⁻ → 2H₂O",
      "2H₂O → O₂ + 4H⁺ + 4e⁻",
    ],
    answerIndex: 0,
    explanation:
      "In an acidic hydrogen–oxygen fuel cell, hydrogen gas is oxidised at the negative electrode (anode), losing electrons to form hydrogen ions: H₂ → 2H⁺ + 2e⁻. The reduction of oxygen (O₂ + 4H⁺ + 4e⁻ → 2H₂O) occurs at the positive cathode. A common trap is picking '2H⁺ + 2e⁻ → H₂', which is the cathode reaction during electrolysis of acids rather than the oxidation of fuel in a fuel cell.",
    difficulty: "core",
    hints: [
      "At the anode of a fuel cell, hydrogen fuel is oxidised (loses electrons).",
      "Because it is oxidation, electrons must appear on the right-hand side of the equation.",
    ],
    strategy: "Fuel cell anode oxidises H₂ (electrons on right); acidic electrolyte uses H⁺ ions",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
  {
    id: "chem-electrochemistry-bm4-18",
    question:
      "In a hydrogen–oxygen fuel cell with an alkaline electrolyte, oxygen is reduced at the positive electrode (cathode). Which balanced half-equation represents this reaction?",
    options: [
      "4OH⁻ → O₂ + 2H₂O + 4e⁻",
      "H₂ + 2OH⁻ → 2H₂O + 2e⁻",
      "O₂ + 2H₂O → 4OH⁻ + 4e⁻",
      "O₂ + 2H₂O + 4e⁻ → 4OH⁻",
    ],
    answerIndex: 3,
    explanation:
      "At the positive cathode in an alkaline fuel cell, O₂ gains electrons (reduction, electrons on the left) with water to form hydroxide ions: O₂ + 2H₂O + 4e⁻ → 4OH⁻ (atoms: 4 O and 4 H each side; charge: 4- each side). A very common trap is selecting '4OH⁻ → O₂ + 2H₂O + 4e⁻', which is the exact reverse (the electrolysis anode reaction), or putting 4e⁻ on the right so charge fails to balance.",
    difficulty: "challenge",
    hints: [
      "Oxygen is REDUCED at the cathode — which side must the electrons appear on?",
      "Check both atom balance (4 O, 4 H) and charge balance (4- on both sides).",
    ],
    strategy: "Reduction puts e⁻ on the left; verify O, H, and charge balance in alkaline medium",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
  {
    id: "chem-electrochemistry-bm4-19",
    question:
      "During the electrolytic purification of copper, the impure copper anode decreases in mass by 10.0 g, while the pure copper cathode increases in mass by 9.4 g. What best explains the 0.6 g difference?",
    options: [
      "0.6 g of copper evaporated as vapour because the electrolyte heated up.",
      "0.6 g of pure copper dissolved off the cathode back into the sulfate solution.",
      "0.6 g of unreactive impurities dropped off the anode as anode sludge instead of plating.",
      "0.6 g of sulfate ions were deposited on the anode before the cell was switched off.",
    ],
    answerIndex: 2,
    explanation:
      "Only copper atoms from the impure anode are oxidised to Cu²⁺ and transferred onto the pure copper cathode. Less reactive impurities such as silver, gold, and platinum do not dissolve; as the surrounding copper dissolves away, they fall to the bottom as 'anode sludge', making the anode lose more total mass than the cathode gains. Students often wrongly assume the anode mass loss must always equal the cathode mass gain even when the anode is impure.",
    difficulty: "challenge",
    hints: [
      "Remember that the anode is IMPURE copper, while the deposit on the cathode is PURE copper.",
      "What happens to precious-metal impurities like Ag, Au, and Pt as the copper around them dissolves?",
    ],
    strategy: "Account for mass lost as insoluble anode sludge in addition to transferred copper",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
  {
    id: "chem-electrochemistry-bm4-20",
    question:
      "A workshop attempts to copper-plate a brass badge in CuSO₄(aq), but uses a graphite rod as the anode instead of a copper bar. What happens as electrolysis continues?",
    options: [
      "The graphite dissolves to form carbon ions, keeping the blue colour constant.",
      "Oxygen bubbles form at the anode, the blue colour fades, and plating slows as [Cu²⁺] falls.",
      "Hydrogen bubbles form at the anode, while the Cu²⁺ concentration steadily rises.",
      "No copper deposits on the brass badge at all because graphite cannot conduct d.c.",
    ],
    answerIndex: 1,
    explanation:
      "Copper initially plates onto the cathode badge (Cu²⁺ + 2e⁻ → Cu), but because graphite is an inert anode, OH⁻ ions are oxidised to oxygen gas (4OH⁻ → O₂ + 2H₂O + 4e⁻) rather than copper dissolving to replace Cu²⁺. As a result, [Cu²⁺] falls, the blue colour fades, and plating slows down. A common trap is thinking plating cannot start at all with a graphite anode, or thinking graphite dissolves into the electrolyte.",
    difficulty: "challenge",
    hints: [
      "At the start of the experiment, are Cu²⁺ ions already present in the CuSO₄(aq) bath?",
      "With an inert graphite anode instead of copper, what forms at the anode and what happens to [Cu²⁺] over time?",
    ],
    strategy: "Track both electrodes over time: Cu²⁺ deposits at cathode, O₂ evolves at inert anode, [Cu²⁺] depletes",
    guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-electrochemistry-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Industrial electrolysis, gas tests, pH and concentration changes, and electrode mass analysis.",
    questions: [
      {
        id: "chem-electrochemistry-bm5-01",
        question:
          "How does passing a direct current through molten lead(II) bromide differ fundamentally from passing a direct current through a solid copper wire?",
        options: [
          "Molten lead(II) bromide conducts using electrons and stays chemically unchanged.",
          "Molten lead(II) bromide conducts using mobile ions and is chemically decomposed.",
          "Solid copper conducts using moving copper ions and decomposes into new elements.",
          "Both substances conduct using mobile ions and produce gases at their surfaces.",
        ],
        answerIndex: 1,
        explanation:
          "Metallic conduction in solid copper relies on delocalised electrons and causes no chemical change. Electrolytic conduction in molten lead(II) bromide relies on mobile Pb²⁺ and Br⁻ ions and chemically decomposes the compound into lead and bromine at the electrodes. A common trap is assuming both forms of conduction involve the same charge carriers or leave the substance unchanged.",
        difficulty: "warmup",
        hints: [
          "Does a copper wire turn into new substances when electricity flows through it?",
          "What particles move inside molten lead(II) bromide, and what happens to the compound?",
        ],
        strategy: "Contrast metallic conduction (electrons, physical) with electrolysis (ions, chemical decomposition)",
        guideRef: "What is Electrolysis?",
      },
      {
        id: "chem-electrochemistry-bm5-02",
        question:
          "Hydrogen gas is one of three valuable products of the industrial electrolysis of concentrated brine. Which set lists genuine industrial uses of this hydrogen?",
        options: [
          "Making PVC plastic, treating swimming-pool water, and making bleach",
          "Purifying bauxite ore, manufacturing soap, and controlling wastewater pH",
          "Electroplating jewellery, extracting aluminium, and removing anode sludge",
          "Making ammonia (Haber process), making margarine (hydrogenation), and use as a fuel",
        ],
        answerIndex: 3,
        explanation:
          "Hydrogen produced in the chlor-alkali process is used to make ammonia in the Haber process, hydrogenate vegetable oils to make margarine, and serve as a clean fuel. A common student trap is selecting the industrial uses of chlorine (PVC, water treatment, bleach) or sodium hydroxide (purifying bauxite, soap, pH control).",
        difficulty: "warmup",
        hints: [
          "Think of major reactions that specifically consume H₂ gas (such as N₂ + 3H₂ ⇌ 2NH₃).",
          "Eliminate lists that describe uses of chlorine or sodium hydroxide.",
        ],
        strategy: "Match chlor-alkali uses specifically to H₂ (ammonia, margarine, fuel)",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm5-03",
        question:
          "Iron is extracted from iron oxide by heating with carbon in a blast furnace, whereas aluminium must be extracted from aluminium oxide by electrolysis. What is the reason for this difference?",
        options: [
          "Aluminium is more reactive than carbon, so carbon cannot reduce aluminium oxide.",
          "Aluminium oxide is a covalent liquid that does not react with solid carbon.",
          "Iron is more reactive than aluminium, so iron cannot be obtained by electrolysis.",
          "Aluminium has a lower melting point than iron, making electrolysis cheaper than carbon.",
        ],
        answerIndex: 0,
        explanation:
          "Aluminium sits above carbon in the reactivity series, so carbon cannot displace or reduce aluminium from aluminium oxide — electrolysis must be used instead, despite its higher electricity cost. Iron is below carbon, so cheaper carbon reduction works. Common traps are reversing the reactivity order or thinking electrolysis is chosen because it is cheaper.",
        difficulty: "warmup",
        hints: [
          "Compare the positions of aluminium, carbon, and iron in the reactivity series.",
          "Can a less reactive element (carbon) take oxygen away from a more reactive metal's oxide?",
        ],
        strategy: "Link extraction method to position relative to carbon in the reactivity series",
        guideRef: "Electrolysis of Molten Compounds",
      },
      {
        id: "chem-electrochemistry-bm5-04",
        question:
          "Molten calcium bromide (CaBr₂) is electrolysed using inert graphite electrodes. Which row correctly states the product and electrode reaction at each electrode?",
        options: [
          "Cathode: Ca²⁺ oxidised to calcium; Anode: Br⁻ reduced to bromine",
          "Cathode: H⁺ reduced to hydrogen; Anode: Br⁻ oxidised to bromine",
          "Cathode: Ca²⁺ reduced to calcium; Anode: Br⁻ oxidised to bromine",
          "Cathode: Br⁻ reduced to bromine; Anode: Ca²⁺ oxidised to calcium",
        ],
        answerIndex: 2,
        explanation:
          "Molten CaBr₂ contains only Ca²⁺ and Br⁻ ions (no water, so no H⁺ is present). At the negative cathode, Ca²⁺ ions gain electrons (reduction: Ca²⁺ + 2e⁻ → Ca) to form calcium metal; at the positive anode, Br⁻ ions lose electrons (oxidation: 2Br⁻ → Br₂ + 2e⁻) to form bromine. Common traps are predicting hydrogen by forgetting the salt is molten, or swapping oxidation and reduction.",
        difficulty: "core",
        hints: [
          "Because the compound is molten, only Ca²⁺ and Br⁻ ions exist.",
          "Cathode always reduces cations (gain e⁻); anode always oxidises anions (lose e⁻).",
        ],
        strategy: "Cross-check ion, electrode, and OIL RIG for a molten binary salt",
        guideRef: "Electrolysis of Molten Compounds",
      },
      {
        id: "chem-electrochemistry-bm5-05",
        question:
          "A student electrolyses concentrated hydrochloric acid (HCl) with graphite electrodes and then repeats the test with extremely dilute hydrochloric acid. Which anode products are obtained?",
        options: [
          "Chlorine from concentrated HCl; oxygen from extremely dilute HCl.",
          "Hydrogen from concentrated HCl; chlorine from extremely dilute HCl.",
          "Oxygen from concentrated HCl; chlorine from extremely dilute HCl.",
          "Chlorine from both concentrated HCl and extremely dilute HCl.",
        ],
        answerIndex: 0,
        explanation:
          "In aqueous HCl, Cl⁻ and OH⁻ compete at the inert anode. In concentrated HCl, abundant Cl⁻ ions are preferentially discharged to give chlorine (2Cl⁻ → Cl₂ + 2e⁻). In extremely dilute HCl, Cl⁻ concentration is too low, so OH⁻ ions are discharged instead to give oxygen (4OH⁻ → O₂ + 2H₂O + 4e⁻). A common trap is assuming any chloride solution always gives chlorine regardless of dilution.",
        difficulty: "core",
        hints: [
          "Which two anions compete at the positive anode in aqueous hydrochloric acid?",
          "Apply the halide concentration rule for concentrated versus very dilute chloride solutions.",
        ],
        strategy: "Concentrated halide → halogen; very dilute halide → oxygen from OH⁻",
        guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
      },
      {
        id: "chem-electrochemistry-bm5-06",
        question:
          "Dilute sulfuric acid is electrolysed using platinum electrodes until 18 cm³ of oxygen gas has been collected at the anode. What volume of hydrogen gas is collected at the cathode under the same conditions?",
        options: ["9 cm³", "36 cm³", "18 cm³", "72 cm³"],
        answerIndex: 1,
        explanation:
          "Electrolysing dilute sulfuric acid decomposes water according to 2H₂O → 2H₂ + O₂, giving a 2 : 1 volume ratio of hydrogen (cathode) to oxygen (anode). Therefore, 18 cm³ of oxygen is accompanied by 2 × 18 = 36 cm³ of hydrogen. Common traps are halving to 9 cm³ (inverting the ratio) or choosing 18 cm³ by assuming equal gas volumes.",
        difficulty: "core",
        hints: [
          "Recall the balanced overall equation for the decomposition of water: 2H₂O → 2H₂ + O₂.",
          "Which gas has the larger volume — hydrogen at the cathode or oxygen at the anode?",
        ],
        strategy: "Use the 2 : 1 volume ratio of H₂ (cathode) to O₂ (anode) from 2H₂O → 2H₂ + O₂",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm5-07",
        question:
          "Why is a small amount of dilute sulfuric acid added to pure water before electrolysing it to obtain hydrogen and oxygen?",
        options: [
          "The sulfuric acid decomposes directly into hydrogen gas and oxygen gas.",
          "The sulfuric acid prevents hydrogen ions from moving toward the cathode.",
          "The sulfuric acid reacts with the platinum electrodes to release electrons.",
          "Pure water contains very few ions, so H₂SO₄ increases conductivity without being used up.",
        ],
        answerIndex: 3,
        explanation:
          "Pure water only partially ionises (H₂O ⇌ H⁺ + OH⁻), so it has very few ions and conducts electricity poorly. Adding dilute sulfuric acid supplies mobile ions so current flows easily, while the overall net change is still the decomposition of water into H₂ and O₂ and the H₂SO₄ is not consumed. A common misconception is thinking the sulfuric acid itself breaks down into the gases.",
        difficulty: "core",
        hints: [
          "Why is pure distilled water a very poor conductor of electricity?",
          "Check what the guide states happens to H₂SO₄ overall during the electrolysis of dilute sulfuric acid.",
        ],
        strategy: "Recognise H₂SO₄ as an ion-providing electrolyte that is not consumed overall",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm5-08",
        question:
          "Aqueous sodium hydroxide (NaOH) is electrolysed using inert platinum electrodes. Which products are released at the cathode and at the anode?",
        options: [
          "Sodium at the cathode and oxygen at the anode",
          "Sodium at the cathode and hydrogen at the anode",
          "Hydrogen at the cathode and oxygen at the anode",
          "Hydrogen at the cathode and sodium at the anode",
        ],
        answerIndex: 2,
        explanation:
          "The ions present are Na⁺, H⁺ (from water), and OH⁻. Because sodium is more reactive than hydrogen, H⁺ is preferentially discharged at the cathode to give hydrogen gas (2H⁺ + 2e⁻ → H₂). At the anode, OH⁻ is the only anion present and is oxidised to oxygen gas (4OH⁻ → O₂ + 2H₂O + 4e⁻). A common trap is predicting sodium metal because Na⁺ is the main cation in the formula NaOH.",
        difficulty: "core",
        hints: [
          "Remember that water is present, providing H⁺ ions alongside Na⁺ ions.",
          "Compare sodium with hydrogen in the reactivity series, and note that OH⁻ is the only anion.",
        ],
        strategy: "Apply aqueous cathode reactivity rule even in alkaline solutions: Na > H → H₂",
        guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
      },
      {
        id: "chem-electrochemistry-bm5-09",
        question:
          "Neutral aqueous potassium sulfate containing green universal indicator is electrolysed with inert electrodes. What colour changes appear immediately around the cathode and the anode?",
        options: [
          "Red/orange (acidic) around the cathode; blue/purple (alkaline) around the anode.",
          "Blue/purple (alkaline) around the cathode; red/orange (acidic) around the anode.",
          "Blue/purple (alkaline) around both the cathode and the anode.",
          "The indicator stays completely green around both electrodes throughout.",
        ],
        answerIndex: 1,
        explanation:
          "At the cathode, H⁺ ions are removed as H₂ (2H⁺ + 2e⁻ → H₂), leaving a local excess of OH⁻ ions so the solution turns alkaline (blue/purple). At the anode, OH⁻ ions are removed as O₂ (4OH⁻ → O₂ + 2H₂O + 4e⁻), leaving a local excess of H⁺ ions so the solution turns acidic (red/orange). A very common student trap is reversing the colours by assuming H⁺ discharge makes the cathode acidic.",
        difficulty: "core",
        hints: [
          "Water ionises as H₂O ⇌ H⁺ + OH⁻. When H⁺ is removed at the cathode, which water ion is left in excess?",
          "When OH⁻ is removed at the anode, which water ion is left in excess?",
        ],
        strategy: "Track which water ion is LEFT BEHIND at each electrode: excess OH⁻ = alkaline, excess H⁺ = acidic",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm5-10",
        question:
          "Concentrated aqueous sodium iodide is electrolysed with graphite electrodes, forming a brown colour around the anode. Which half-equation accounts for this observation?",
        options: [
          "2I⁻ → I₂ + 2e⁻",
          "2I⁻ + 2e⁻ → I₂",
          "I⁻ → I + e⁻",
          "I₂ + 2e⁻ → 2I⁻",
        ],
        answerIndex: 0,
        explanation:
          "In concentrated sodium iodide solution, iodide anions are oxidised at the anode, losing electrons to form diatomic iodine molecules (which give a brown solution): 2I⁻ → I₂ + 2e⁻. Common traps are writing electrons on the left ('2I⁻ + 2e⁻ → I₂'), writing the reverse reduction ('I₂ + 2e⁻ → 2I⁻'), or forgetting that iodine is diatomic ('I⁻ → I + e⁻').",
        difficulty: "core",
        hints: [
          "Anode reactions are oxidations — on which side do the electrons appear?",
          "Halogens such as iodine form diatomic molecules (I₂).",
        ],
        strategy: "Anode oxidation of a halide always follows the pattern 2X⁻ → X₂ + 2e⁻",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm5-11",
        question:
          "Industrial aluminium extraction releases carbon dioxide gas even though aluminium oxide (Al₂O₃) contains no carbon. How is this carbon dioxide formed?",
        options: [
          "Cryolite decomposes at 950 °C to release carbon dioxide and sodium metal.",
          "Aluminium ions reduce dissolved carbonate impurities inside the molten bauxite.",
          "Oxygen from the air reacts with the molten aluminium tapped from the cell floor.",
          "Oxygen produced at the anodes reacts with the hot graphite anodes (C + O₂ → CO₂).",
        ],
        answerIndex: 3,
        explanation:
          "The carbon comes from the graphite anodes, not from the ore or cryolite. At ~950 °C, oxygen gas discharged at the anodes (2O²⁻ → O₂ + 4e⁻) burns the hot carbon anodes directly to form carbon dioxide (C + O₂ → CO₂), creating an environmental drawback as well as a replacement cost. Students often wrongly assume cryolite (Na₃AlF₆) contains carbon.",
        difficulty: "core",
        hints: [
          "Check the formula of cryolite (Na₃AlF₆) and aluminium oxide (Al₂O₃) — neither contains carbon.",
          "Which part of the electrolysis cell is made of carbon and contacts hot oxygen gas?",
        ],
        strategy: "Identify the carbon source in the cell (graphite anodes) reacting with anode O₂",
        guideRef: "Electrolysis of Molten Compounds",
      },
      {
        id: "chem-electrochemistry-bm5-12",
        question:
          "In the electrolysis of concentrated sodium chloride solution, the electrode half-equations are 2H⁺ + 2e⁻ → H₂ and 2Cl⁻ → Cl₂ + 2e⁻. Assuming neither gas dissolves, what is the theoretical volume ratio of hydrogen to chlorine produced?",
        options: [
          "2 : 1 (twice as much hydrogen as chlorine)",
          "1 : 2 (twice as much chlorine as hydrogen)",
          "1 : 1 (equal volumes of hydrogen and chlorine)",
          "4 : 1 (four times as much hydrogen as chlorine)",
        ],
        answerIndex: 2,
        explanation:
          "Both half-equations transfer exactly 2 moles of electrons per 1 mole of gas produced (2e⁻ → 1 H₂ and 2e⁻ → 1 Cl₂). Because the same electric charge passes through both electrodes, equal moles — and therefore equal volumes — of hydrogen and chlorine are produced (1 : 1). A very common trap is answering 2 : 1 out of habit from the electrolysis of dilute sulfuric acid.",
        difficulty: "core",
        hints: [
          "Compare how many electrons are required to make 1 mol of H₂ versus 1 mol of Cl₂.",
          "Equal moles of electrons pass both electrodes — so what is the mole (and volume) ratio of H₂ : Cl₂?",
        ],
        strategy: "Match electrons per mole of gas (2e⁻ for H₂, 2e⁻ for Cl₂) → 1 : 1 mole and volume ratio",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm5-13",
        question:
          "During the electrolytic refining of impure copper in aqueous copper(II) sulfate, which row correctly describes the cathode, the anode, and the solution colour?",
        options: [
          "Pure copper cathode grows; impure copper anode shrinks; blue colour stays constant.",
          "Impure copper cathode grows; pure copper anode shrinks; blue colour fades steadily.",
          "Pure copper cathode shrinks; impure copper anode grows; blue colour stays constant.",
          "Pure copper cathode grows; impure copper anode shrinks; blue colour fades steadily.",
        ],
        answerIndex: 0,
        explanation:
          "In copper purification, the impure copper anode dissolves (Cu → Cu²⁺ + 2e⁻) and shrinks, while pure copper deposits onto the pure copper cathode (Cu²⁺ + 2e⁻ → Cu) so it grows. Because Cu²⁺ ions removed at the cathode are replaced from the anode, [Cu²⁺] and the blue colour remain constant. Common traps are swapping pure/impure electrodes or predicting that the blue colour fades (which only happens with inert anodes).",
        difficulty: "core",
        hints: [
          "Which electrode is made of impure copper and dissolves, and which is pure copper and grows?",
          "With an active copper anode replacing Cu²⁺ ions, does the blue colour fade or stay constant?",
        ],
        strategy: "Check all three details: impure anode shrinks, pure cathode grows, [Cu²⁺] stays constant",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
      },
      {
        id: "chem-electrochemistry-bm5-14",
        question:
          "Unlike a standard disposable battery, why can a hydrogen–oxygen fuel cell supply electricity continuously for many hours without needing to be recharged?",
        options: [
          "Its platinum electrodes slowly regenerate hydrogen gas from the surrounding air.",
          "Water produced inside the cell splits back into hydrogen and oxygen automatically.",
          "It converts heat from burning hydrogen directly into permanent magnetic energy.",
          "Fresh hydrogen and oxygen reactants are fed continuously to the porous electrodes.",
        ],
        answerIndex: 3,
        explanation:
          "A disposable battery stops working once the fixed supply of chemicals sealed inside it is used up. A hydrogen–oxygen fuel cell operates continuously as long as hydrogen and oxygen gases are supplied to its two porous electrodes. A common misconception is thinking the cell recycles its own water back into hydrogen without extra energy input.",
        difficulty: "core",
        hints: [
          "Why does a normal sealed battery eventually go flat?",
          "How are the reactants supplied to a fuel cell during operation?",
        ],
        strategy: "Contrast a sealed finite battery with continuous external reactant supply in a fuel cell",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
      },
      {
        id: "chem-electrochemistry-bm5-15",
        question:
          "An aqueous solution of a magnesium halide is electrolysed with graphite electrodes. The cathode gas gives a squeaky pop with a lit splint, and the anode gas relights a glowing splint. What must be true about the electrolyte?",
        options: [
          "It is a concentrated magnesium halide solution, because magnesium is above hydrogen.",
          "It is a very dilute magnesium halide solution, so OH⁻ is oxidised instead of the halide.",
          "It is molten magnesium halide, because no halogen vapour appeared at the anode.",
          "It is contaminated with copper ions, which prevented the halogen from forming.",
        ],
        answerIndex: 1,
        explanation:
          "A squeaky pop with a lit splint identifies hydrogen at the cathode (expected since Mg is more reactive than H), and relighting a glowing splint identifies oxygen at the anode. Even though the salt is a halide, oxygen forms at an inert anode only when the halide solution is very dilute, allowing OH⁻ ions to be discharged instead. A common trap is assuming any halide salt produces a halogen at the anode.",
        difficulty: "challenge",
        hints: [
          "Identify the two gases first using the splint tests: lit splint pop = ?, glowing splint relights = ?.",
          "Under what concentration condition does a halide solution produce oxygen rather than a halogen at the anode?",
        ],
        strategy: "Decode gas tests (H₂ and O₂) → deduce very dilute halide concentration",
        guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
      },
      {
        id: "chem-electrochemistry-bm5-16",
        question:
          "Two pure copper strips are weighed before being used as electrodes in aqueous copper(II) sulfate: cathode = 14.20 g, anode = 15.80 g. After electrolysis, the cathode weighs 14.95 g. What should the anode weigh?",
        options: ["16.55 g", "15.80 g", "15.05 g", "14.95 g"],
        answerIndex: 2,
        explanation:
          "The cathode gained 14.95 − 14.20 = 0.75 g of copper (Cu²⁺ + 2e⁻ → Cu). Because the anode is also pure copper and carries the exact same charge, an equal mass of copper (0.75 g) dissolves from it (Cu → Cu²⁺ + 2e⁻): 15.80 − 0.75 = 15.05 g. Common traps are adding 0.75 g to get 16.55 g, assuming the anode is inert (15.80 g), or assuming both electrodes end at the same mass (14.95 g).",
        difficulty: "challenge",
        hints: [
          "Calculate the exact mass of copper deposited on the cathode: final mass minus initial mass.",
          "Because both electrodes are pure copper, the anode loses the same mass of copper that the cathode gains.",
        ],
        strategy: "Find cathode mass gain Δm, then subtract Δm from the initial pure copper anode mass",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm5-17",
        question:
          "Aqueous copper(II) nitrate (Cu(NO₃)₂) is electrolysed with inert graphite electrodes. Which ions are discharged at the electrodes, and which ions remain in the solution?",
        options: [
          "H⁺ and NO₃⁻ are discharged; Cu²⁺ and OH⁻ remain in solution.",
          "Cu²⁺ and NO₃⁻ are discharged; H⁺ and OH⁻ remain in solution.",
          "H⁺ and OH⁻ are discharged; Cu²⁺ and NO₃⁻ remain in solution.",
          "Cu²⁺ and OH⁻ are discharged; H⁺ and NO₃⁻ remain in solution.",
        ],
        answerIndex: 3,
        explanation:
          "The four ions present are Cu²⁺, NO₃⁻, H⁺, and OH⁻. At the cathode, Cu is less reactive than H, so Cu²⁺ is discharged as copper metal. At the inert anode, NO₃⁻ is not a halide, so OH⁻ is discharged as oxygen. That leaves H⁺ and NO₃⁻ (dilute nitric acid) behind in solution. Common traps include thinking NO₃⁻ is discharged at the anode or that H⁺ is discharged ahead of Cu²⁺.",
        difficulty: "challenge",
        hints: [
          "List the four ions present in Cu(NO₃)₂(aq): Cu²⁺, NO₃⁻, H⁺, and OH⁻.",
          "Apply the cathode rule (Cu vs H) and the inert anode rule (NO₃⁻ is not a halide) to see which two leave.",
        ],
        strategy: "Identify the two discharged ions first; the remaining two ions stay in solution",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm5-18",
        question:
          "To extract 1.0 mol of each metal by electrolysing its molten compound, which order ranks the metals from LEAST to MOST moles of electrons required?",
        options: [
          "Sodium (1 mol e⁻) < magnesium (2 mol e⁻) < aluminium (3 mol e⁻)",
          "Aluminium (1 mol e⁻) < magnesium (2 mol e⁻) < sodium (3 mol e⁻)",
          "Sodium (1 mol e⁻) = magnesium (1 mol e⁻) = aluminium (1 mol e⁻)",
          "Magnesium (2 mol e⁻) < sodium (3 mol e⁻) < aluminium (4 mol e⁻)",
        ],
        answerIndex: 0,
        explanation:
          "From the cathode half-equations: Na⁺ + e⁻ → Na requires 1 mol of electrons per mol of Na; Mg²⁺ + 2e⁻ → Mg requires 2 mol of electrons per mol of Mg; Al³⁺ + 3e⁻ → Al requires 3 mol of electrons per mol of Al. Therefore, aluminium requires three times as much electrical charge per mole as sodium. A frequent trap is assuming 1 mol of any metal needs 1 mol of electrons regardless of ionic charge.",
        difficulty: "challenge",
        hints: [
          "Write the cathode half-equation for Na⁺, Mg²⁺, and Al³⁺.",
          "The number of moles of electrons needed per mole of metal equals the positive charge on its ion.",
        ],
        strategy: "Moles of electrons per mole of metal = ionic charge (+1, +2, +3)",
        guideRef: "Electrolysis of Molten Compounds",
      },
      {
        id: "chem-electrochemistry-bm5-19",
        question:
          "When concentrated aqueous copper(II) bromide is electrolysed with graphite electrodes, what is the balanced overall ionic equation for the electrolysis?",
        options: [
          "2H⁺ + 2Br⁻ → H₂ + Br₂",
          "2Cu²⁺ + 4OH⁻ → 2Cu + O₂ + 2H₂O",
          "Cu²⁺ + 2Br⁻ → Cu + Br₂",
          "Cu²⁺ + Br⁻ → Cu + Br",
        ],
        answerIndex: 2,
        explanation:
          "At the cathode, Cu is below hydrogen so Cu²⁺ + 2e⁻ → Cu. At the inert anode, concentrated Br⁻ is discharged: 2Br⁻ → Br₂ + 2e⁻. Both half-equations involve 2e⁻, so adding and cancelling 2e⁻ gives Cu²⁺ + 2Br⁻ → Cu + Br₂. Common traps are picking H⁺ instead of Cu²⁺, picking OH⁻ instead of concentrated Br⁻, or failing to write diatomic Br₂.",
        difficulty: "challenge",
        hints: [
          "First select the discharged ion at each electrode: Cu²⁺ vs H⁺, and concentrated Br⁻ vs OH⁻.",
          "Write both half-equations, check that electrons match (2e⁻ each), and add them together.",
        ],
        strategy: "Select discharged ions → write half-equations → cancel 2e⁻ → verify diatomic Br₂",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm5-20",
        question:
          "How does the charge on the anode compare between an electrolysis cell and a hydrogen–oxygen fuel cell, and which chemical process occurs at the anode in each?",
        options: [
          "Positive in both cells; oxidation occurs in electrolysis, but reduction occurs in a fuel cell.",
          "Positive in an electrolysis cell, negative in a fuel cell; oxidation occurs at the anode in both.",
          "Negative in an electrolysis cell, positive in a fuel cell; reduction occurs at the anode in both.",
          "Positive in an electrolysis cell, negative in a fuel cell; reduction occurs at the anode in both.",
        ],
        answerIndex: 1,
        explanation:
          "By definition, oxidation (loss of electrons) ALWAYS occurs at the anode and reduction at the cathode in every electrochemical cell. In electrolysis, an external power supply forces the anode to be positive; in a hydrogen–oxygen fuel cell, hydrogen is oxidised at the negative electrode (anode), releasing electrons into the external circuit. A common trap is assuming 'anode' always means positive, or swapping oxidation and reduction in a fuel cell.",
        difficulty: "challenge",
        hints: [
          "Check the guide's fuel cell section: is H₂ oxidised at the positive or negative electrode?",
          "Remember that the anode is ALWAYS the site of oxidation in both electrolysis and fuel cells.",
        ],
        strategy: "Anode = oxidation in ALL cells; polarity flips between electrolysis (+) and fuel cell (−)",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
      },
    ],
  },
  {
    id: "chem-electrochemistry-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic problem-solving: quantitative electron stoichiometry, multi-cell series circuits, active anodes, and fuel cells.",
    questions: [
      {
        id: "chem-electrochemistry-bm6-01",
        question:
          "A student melts two white solids separately and tests each molten liquid in an electrolysis cell with graphite electrodes. Solid X conducts and produces a shiny metal and a gas; solid Y does not conduct. What can be deduced?",
        options: [
          "Solid X is a metal and solid Y is an ionic compound.",
          "Both X and Y are ionic compounds, but Y contains too few electrons.",
          "Solid X is a covalent compound and solid Y is an ionic compound.",
          "Solid X is an ionic compound with mobile ions when molten; solid Y is covalent.",
        ],
        answerIndex: 3,
        explanation:
          "Melting an ionic compound frees its positive metal ions and negative non-metal ions, so it conducts and decomposes into a metal (at the cathode) and a non-metal (at the anode). A simple covalent solid melts into neutral molecules with no mobile ions, so it does not conduct. A common trap is calling X a metal — a molten metal conducts without decomposing into a metal and a gas.",
        difficulty: "warmup",
        hints: [
          "Which type of compound conducts when molten AND decomposes into two different elements?",
          "Why does a molten simple covalent substance fail to conduct electricity?",
        ],
        strategy: "Use conduction + chemical decomposition when molten as the diagnostic signature of an ionic compound",
        guideRef: "What is Electrolysis?",
      },
      {
        id: "chem-electrochemistry-bm6-02",
        question:
          "During the electrolysis of molten aluminium oxide, 0.90 mol of electrons passes through the cell. Given that the relative atomic mass of aluminium is 27, what is the maximum mass of aluminium produced?",
        options: ["8.1 g", "24.3 g", "72.9 g", "12.2 g"],
        answerIndex: 0,
        explanation:
          "From the cathode half-equation Al³⁺ + 3e⁻ → Al, 3 mol of electrons produces 1 mol of Al. So moles of Al = 0.90 ÷ 3 = 0.30 mol, and mass = 0.30 × 27 = 8.1 g. Common calculation traps are forgetting to divide by 3 (0.90 × 27 = 24.3 g), dividing by 2 by assuming Al²⁺ (12.2 g), or multiplying by 3 instead of dividing (72.9 g).",
        difficulty: "core",
        hints: [
          "Write the cathode half-equation for Al³⁺ to find how many moles of electrons make 1 mol of Al.",
          "Divide 0.90 mol of electrons by 3 to get moles of Al, then multiply by Ar = 27.",
        ],
        strategy: "n(metal) = n(e⁻) ÷ ion charge; mass = n(metal) × Ar",
        guideRef: "Electrolysis of Molten Compounds",
      },
      {
        id: "chem-electrochemistry-bm6-03",
        question:
          "In the electrolysis of molten aluminium oxide, the anode half-equation is 2O²⁻ → O₂ + 4e⁻. If 1.20 mol of electrons passes through the cell, how many moles of O₂ gas are produced?",
        options: ["1.20 mol", "0.60 mol", "0.30 mol", "4.80 mol"],
        answerIndex: 2,
        explanation:
          "According to 2O²⁻ → O₂ + 4e⁻, 4 mol of electrons is released for every 1 mol of O₂ molecules formed. Therefore, moles of O₂ = 1.20 ÷ 4 = 0.30 mol. A very frequent trap is dividing by 2 (giving 0.60 mol) because each oxide ion has a 2- charge, forgetting that each O₂ molecule comes from two O²⁻ ions (4 electrons total).",
        difficulty: "core",
        hints: [
          "Read the mole ratio of O₂ to e⁻ directly from 2O²⁻ → O₂ + 4e⁻.",
          "Since 4 mol of electrons yields 1 mol of O₂, divide 1.20 by 4.",
        ],
        strategy: "Use the stoichiometric ratio n(O₂) = n(e⁻) ÷ 4 from 2O²⁻ → O₂ + 4e⁻",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm6-04",
        question:
          "Concentrated aqueous magnesium bromide (MgBr₂) and aqueous magnesium sulfate (MgSO₄) are electrolysed in separate cells with graphite electrodes. Which electrode products are identical in both cells, and which differ?",
        options: [
          "Both deposit magnesium at the cathode; the anodes give bromine and oxygen respectively.",
          "Both evolve hydrogen at the cathode; the anodes give bromine and oxygen respectively.",
          "Both evolve oxygen at the anode; the cathodes give magnesium and hydrogen respectively.",
          "Both evolve hydrogen at the cathode; the anodes give bromine and sulfur dioxide respectively.",
        ],
        answerIndex: 1,
        explanation:
          "Magnesium is more reactive than hydrogen, so H₂ is evolved at the cathode in both aqueous solutions. At the inert anode, concentrated Br⁻ in MgBr₂(aq) gives bromine (2Br⁻ → Br₂ + 2e⁻), whereas sulfate in MgSO₄(aq) is not a halide so OH⁻ gives oxygen (4OH⁻ → O₂ + 2H₂O + 4e⁻). Common traps are thinking magnesium deposits from aqueous solution or predicting sulfur dioxide from sulfate ions.",
        difficulty: "core",
        hints: [
          "Where is magnesium relative to hydrogen in the reactivity series?",
          "Compare a concentrated halide anion (Br⁻) with a sulfate anion (SO₄²⁻) at an inert anode.",
        ],
        strategy: "Apply aqueous cathode and anode selectivity rules independently to both solutions",
        guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
      },
      {
        id: "chem-electrochemistry-bm6-05",
        question:
          "Dilute sulfuric acid is electrolysed with inert electrodes until the combined total volume of gas collected from both electrodes is 45 cm³. What volume was collected at each electrode?",
        options: [
          "Cathode: 15 cm³ of hydrogen; Anode: 30 cm³ of oxygen",
          "Cathode: 22.5 cm³ of hydrogen; Anode: 22.5 cm³ of oxygen",
          "Cathode: 30 cm³ of oxygen; Anode: 15 cm³ of hydrogen",
          "Cathode: 30 cm³ of hydrogen; Anode: 15 cm³ of oxygen",
        ],
        answerIndex: 3,
        explanation:
          "Electrolysing dilute sulfuric acid decomposes water (2H₂O → 2H₂ + O₂), giving hydrogen at the cathode and oxygen at the anode in a 2 : 1 volume ratio (3 parts in total). One part = 45 ÷ 3 = 15 cm³ (oxygen at the anode), and two parts = 30 cm³ (hydrogen at the cathode). Common traps are reversing the 2 : 1 ratio, splitting 45 cm³ equally, or swapping the gases between electrodes.",
        difficulty: "core",
        hints: [
          "Recall that cathode (H₂) : anode (O₂) = 2 : 1 by volume, which makes 2 + 1 = 3 equal parts.",
          "Divide the total volume of 45 cm³ by 3 to find the oxygen volume, then double it for hydrogen.",
        ],
        strategy: "Share total gas volume in a 2 : 1 ratio (cathode H₂ : anode O₂)",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm6-06",
        question:
          "During the electrolysis of a molten metal chloride, 0.75 mol of electrons deposits 0.25 mol of metal M at the cathode. What is the charge on the metal ion and the formula of its chloride?",
        options: [
          "M⁺ and MCl",
          "M²⁺ and MCl₂",
          "M³⁺ and MCl₃",
          "M⁴⁺ and MCl₄",
        ],
        answerIndex: 2,
        explanation:
          "Each mole of metal M required 0.75 ÷ 0.25 = 3 mol of electrons, so the cathode half-equation is M³⁺ + 3e⁻ → M. A 3+ metal ion balances three Cl⁻ ions to give the formula MCl₃. A common student trap is taking 0.25 mol to mean a 2+ ion or inverting the ratio (0.25 ÷ 0.75).",
        difficulty: "core",
        hints: [
          "Find how many moles of electrons are needed per 1 mol of metal M: divide n(e⁻) by n(M).",
          "That electron-to-metal ratio equals the positive charge on the ion of M.",
        ],
        strategy: "Ion charge = n(e⁻) ÷ n(metal), then balance with Cl⁻ ions",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm6-07",
        question:
          "A student wants to silver-plate a copper medallion using a silver anode. Why is aqueous silver nitrate used as the electrolyte instead of aqueous sodium nitrate?",
        options: [
          "Silver nitrate supplies Ag⁺ ions immediately so silver is reduced at the cathode from the start.",
          "Sodium nitrate does not dissolve in water and therefore cannot conduct an electric current.",
          "Silver nitrate lowers the melting point of the silver anode so it melts onto the medallion.",
          "Sodium nitrate would deposit solid sodium onto the medallion instead of silver metal.",
        ],
        answerIndex: 0,
        explanation:
          "Electroplating requires an electrolyte containing ions of the plating metal (Ag⁺) so that Ag⁺ + e⁻ → Ag occurs immediately at the cathode medallion while the silver anode dissolves to keep [Ag⁺] constant. With sodium nitrate, no Ag⁺ ions are initially present (and Na⁺ is too reactive to deposit, so H₂ bubbles would form at the cathode instead). A common trap is claiming NaNO₃ would plate sodium metal from aqueous solution.",
        difficulty: "core",
        hints: [
          "Which metal ion must already be in solution to deposit silver onto the cathode?",
          "Check why the sodium-plating distractor violates the aqueous cathode reactivity rule.",
        ],
        strategy: "Electrolyte must provide cations of the plating metal; reactive Na⁺ never plates from water",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
      },
      {
        id: "chem-electrochemistry-bm6-08",
        question:
          "In an alkaline hydrogen–oxygen fuel cell, the half-equations are H₂ + 2OH⁻ → 2H₂O + 2e⁻ and O₂ + 2H₂O + 4e⁻ → 4OH⁻. What happens to the OH⁻ ions when these two half-equations are combined?",
        options: [
          "Four OH⁻ ions remain on the product side, making the exhaust liquid strongly alkaline.",
          "Four OH⁻ ions appear on both sides and cancel out, leaving 2H₂ + O₂ → 2H₂O.",
          "Two OH⁻ ions remain on the reactant side because the alkali is steadily consumed.",
          "OH⁻ ions are converted into hydrogen peroxide alongside the water product.",
        ],
        answerIndex: 1,
        explanation:
          "Doubling the anode half-equation to match 4e⁻ gives 2H₂ + 4OH⁻ → 4H₂O + 4e⁻. Adding the cathode half-equation (O₂ + 2H₂O + 4e⁻ → 4OH⁻) puts 4OH⁻, 4e⁻, and 2H₂O on both sides; cancelling them leaves 2H₂ + O₂ → 2H₂O. This shows why OH⁻ acts only as the electrolyte carrier and is not consumed overall. A common trap is forgetting to double the first equation, leaving 2OH⁻ uncancelled.",
        difficulty: "core",
        hints: [
          "First multiply the H₂ half-equation by 2 so both half-equations involve 4 electrons.",
          "Add both equations together and cancel species that appear identically on both sides (4e⁻, 4OH⁻, and 2H₂O).",
        ],
        strategy: "Scale to 4e⁻, sum both half-equations, and cancel common terms (e⁻, OH⁻, H₂O)",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
      },
      {
        id: "chem-electrochemistry-bm6-09",
        question:
          "In the extraction of aluminium, 4 mol of aluminium is formed alongside 3 mol of oxygen gas (2Al₂O₃ → 4Al + 3O₂). If all of this oxygen reacts with the hot carbon anodes (C + O₂ → CO₂), how many moles of carbon are burned away?",
        options: ["1.5 mol", "2.0 mol", "3.0 mol", "6.0 mol"],
        answerIndex: 2,
        explanation:
          "From C + O₂ → CO₂, 1 mol of carbon reacts with 1 mol of O₂ molecules. Since 3 mol of O₂ is produced at the anodes, exactly 3.0 mol of carbon is burned away to form 3.0 mol of CO₂. Common traps are doubling to 6.0 mol (confusing O atoms with O₂ molecules), halving to 1.5 mol, or using the coefficient 2 from 2Al₂O₃.",
        difficulty: "core",
        hints: [
          "Look at the mole ratio of C to O₂ in the balanced equation C + O₂ → CO₂.",
          "Apply that 1 : 1 ratio to the 3 mol of O₂ produced.",
        ],
        strategy: "Chain the balanced equations: 3 mol O₂ → 1 : 1 with C in C + O₂ → CO₂",
        guideRef: "Electrolysis of Molten Compounds",
      },
      {
        id: "chem-electrochemistry-bm6-10",
        question:
          "An aqueous solution is electrolysed with graphite electrodes. A pink-brown solid coats the cathode, a pale yellow-green gas that bleaches damp litmus evolves at the anode, and the blue solution fades. What is the electrolyte?",
        options: [
          "Aqueous copper(II) sulfate",
          "Concentrated aqueous sodium chloride",
          "Very dilute aqueous copper(II) chloride",
          "Concentrated aqueous copper(II) chloride",
        ],
        answerIndex: 3,
        explanation:
          "A pink-brown cathode deposit and a fading blue solution identify Cu²⁺ ions being removed as copper metal. A pale yellow-green gas that bleaches damp litmus is chlorine (Cl₂), which only forms at an inert anode when Cl⁻ is concentrated. Therefore, the electrolyte is concentrated aqueous copper(II) chloride. A common trap is choosing very dilute CuCl₂ (which would release oxygen, not chlorine) or CuSO₄ (which has no chloride).",
        difficulty: "core",
        hints: [
          "Which metal forms a blue solution and deposits as a pink-brown solid at the cathode?",
          "Which gas is pale yellow-green and bleaches damp litmus, and what concentration condition does it require?",
        ],
        strategy: "Identify cation from cathode deposit + colour, then anion + concentration from anode gas test",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm6-11",
        question:
          "Two electrolysis cells with inert electrodes are connected in series: Cell 1 contains AgNO₃(aq) and Cell 2 contains CuSO₄(aq). If 2.16 g of silver (Ar = 108) is deposited in Cell 1, what mass of copper (Ar = 64) is deposited in Cell 2?",
        options: ["0.64 g", "1.28 g", "2.56 g", "0.32 g"],
        answerIndex: 0,
        explanation:
          "In Cell 1, moles of Ag = 2.16 ÷ 108 = 0.020 mol. From Ag⁺ + e⁻ → Ag, moles of electrons passed = 0.020 mol. Because the cells are in series, the same 0.020 mol of electrons passes through Cell 2. From Cu²⁺ + 2e⁻ → Cu, moles of Cu = 0.020 ÷ 2 = 0.010 mol, giving mass = 0.010 × 64 = 0.64 g. The classic trap is forgetting to divide by 2 for Cu²⁺, giving 1.28 g.",
        difficulty: "challenge",
        hints: [
          "Calculate moles of Ag deposited (2.16 ÷ 108) and use Ag⁺ + e⁻ → Ag to find moles of electrons.",
          "In a series circuit, the exact same moles of electrons pass through Cell 2.",
          "Use Cu²⁺ + 2e⁻ → Cu to find moles of Cu (divide by 2), then multiply by Ar = 64.",
        ],
        strategy: "Series circuit → equal n(e⁻) → n(Ag) = n(e⁻) → n(Cu) = n(e⁻) ÷ 2 → mass(Cu)",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm6-12",
        question:
          "A steel component is electroplated with nickel from a solution containing Ni²⁺ ions. If 0.40 mol of electrons passes through the cell (relative atomic mass of Ni = 59), what maximum mass of nickel is deposited?",
        options: ["5.9 g", "11.8 g", "23.6 g", "47.2 g"],
        answerIndex: 1,
        explanation:
          "The cathode half-equation is Ni²⁺ + 2e⁻ → Ni, so 2 mol of electrons deposits 1 mol of nickel. Moles of Ni = 0.40 ÷ 2 = 0.20 mol, and maximum mass = 0.20 × 59 = 11.8 g. Common traps are forgetting the 2 : 1 electron ratio (0.40 × 59 = 23.6 g) or multiplying by 2 instead of dividing (47.2 g).",
        difficulty: "challenge",
        hints: [
          "Write the cathode half-equation for Ni²⁺ gaining electrons.",
          "Divide 0.40 mol of electrons by 2 to find moles of Ni, then multiply by Ar = 59.",
        ],
        strategy: "Write Ni²⁺ + 2e⁻ → Ni → n(Ni) = n(e⁻) ÷ 2 → mass = n × Ar",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm6-13",
        question:
          "Aqueous copper(II) sulfate is electrolysed with inert graphite electrodes until 0.40 mol of copper is deposited on the cathode. How many moles of oxygen gas are evolved at the anode?",
        options: ["0.80 mol", "0.40 mol", "0.10 mol", "0.20 mol"],
        answerIndex: 3,
        explanation:
          "From Cu²⁺ + 2e⁻ → Cu, depositing 0.40 mol of Cu uses 0.40 × 2 = 0.80 mol of electrons. At the inert anode (4OH⁻ → O₂ + 2H₂O + 4e⁻), 4 mol of electrons produces 1 mol of O₂, so moles of O₂ = 0.80 ÷ 4 = 0.20 mol (matching the overall equation 2Cu²⁺ + 4OH⁻ → 2Cu + O₂ + 2H₂O, where Cu : O₂ = 2 : 1). A common trap is dividing 0.40 directly by 4 (giving 0.10 mol) without first doubling for 2e⁻ per Cu.",
        difficulty: "challenge",
        hints: [
          "First find how many moles of electrons are needed to deposit 0.40 mol of Cu (Cu²⁺ + 2e⁻ → Cu).",
          "Then use 4OH⁻ → O₂ + 2H₂O + 4e⁻ (divide moles of electrons by 4) to find moles of O₂.",
        ],
        strategy: "Bridge cathode and anode through n(e⁻) (or use overall 2Cu : 1O₂ ratio)",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm6-14",
        question:
          "Concentrated aqueous sodium chloride is electrolysed with graphite electrodes for a very long time until the chloride ion concentration becomes extremely low. How does the anode product change?",
        options: [
          "It switches from chlorine gas to oxygen gas because OH⁻ ions outcompete scarce Cl⁻ ions.",
          "It switches from chlorine gas to hydrogen gas because H⁺ ions move to the anode.",
          "It switches from oxygen gas to chlorine gas as the solution becomes more concentrated.",
          "It stops completely because water contains no ions that can be oxidised at the anode.",
        ],
        answerIndex: 0,
        explanation:
          "Initially, concentrated Cl⁻ ions are discharged at the anode to give chlorine gas (2Cl⁻ → Cl₂ + 2e⁻). Once nearly all Cl⁻ ions have been used up, the solution behaves like a very dilute halide / aqueous NaOH solution, so OH⁻ ions are preferentially oxidised instead to release oxygen gas (4OH⁻ → O₂ + 2H₂O + 4e⁻). A common misconception is thinking electrolysis stops completely once Cl⁻ runs out.",
        difficulty: "challenge",
        hints: [
          "Which two anions are present at the anode in brine, and what decides which one wins?",
          "Once Cl⁻ becomes very dilute, apply the dilute-halide anode rule.",
        ],
        strategy: "Track concentration shift over time: concentrated Cl⁻ (Cl₂) → depleted Cl⁻ (O₂ from OH⁻)",
        guideRef: "Electrolysis of Aqueous Solutions — Selectivity Rules",
      },
      {
        id: "chem-electrochemistry-bm6-15",
        question:
          "In a hydrogen–oxygen fuel cell (anode: H₂ → 2H⁺ + 2e⁻; overall: 2H₂ + O₂ → 2H₂O), 1.50 mol of hydrogen gas is completely reacted. How many moles of oxygen are consumed and how many moles of electrons flow through the external circuit?",
        options: [
          "1.50 mol of O₂ consumed and 1.50 mol of electrons flow",
          "3.00 mol of O₂ consumed and 1.50 mol of electrons flow",
          "0.75 mol of O₂ consumed and 3.00 mol of electrons flow",
          "0.75 mol of O₂ consumed and 1.50 mol of electrons flow",
        ],
        answerIndex: 2,
        explanation:
          "From 2H₂ + O₂ → 2H₂O, the ratio H₂ : O₂ is 2 : 1, so 1.50 mol of H₂ reacts with 1.50 ÷ 2 = 0.75 mol of O₂. From H₂ → 2H⁺ + 2e⁻, each mole of H₂ releases 2 mol of electrons, so 1.50 × 2 = 3.00 mol of electrons flow through the circuit (also confirmed by O₂ + 4H⁺ + 4e⁻ → 2H₂O: 0.75 × 4 = 3.00 mol e⁻). Students often forget to multiply H₂ moles by 2 when finding moles of electrons.",
        difficulty: "challenge",
        hints: [
          "Use the 2 : 1 ratio in 2H₂ + O₂ → 2H₂O to find moles of O₂ from 1.50 mol of H₂.",
          "Use H₂ → 2H⁺ + 2e⁻ to find how many moles of electrons 1.50 mol of H₂ releases.",
        ],
        strategy: "Compute n(O₂) = n(H₂) ÷ 2 and n(e⁻) = 2 × n(H₂), then cross-check with 4 × n(O₂)",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
      },
      {
        id: "chem-electrochemistry-bm6-16",
        question:
          "In an aluminium smelter, 54 g of aluminium (relative atomic mass = 27) is extracted from molten aluminium oxide (overall: 2Al₂O₃ → 4Al + 3O₂). How many moles of oxygen gas are produced at the anodes?",
        options: ["0.75 mol", "1.50 mol", "2.00 mol", "2.67 mol"],
        answerIndex: 1,
        explanation:
          "First find moles of aluminium: 54 ÷ 27 = 2.00 mol Al. From 2Al₂O₃ → 4Al + 3O₂, the mole ratio Al : O₂ is 4 : 3, so moles of O₂ = 2.00 × (3 ÷ 4) = 1.50 mol (equivalently, 2.00 mol Al requires 6.00 mol e⁻, and 6.00 ÷ 4 = 1.50 mol O₂). Common traps are inverting the ratio to 4/3 (2.67 mol) or assuming a 1 : 1 ratio (2.00 mol).",
        difficulty: "challenge",
        hints: [
          "Convert 54 g of Al to moles using n = mass ÷ Ar (Ar = 27).",
          "Use the 4 : 3 ratio of Al to O₂ from 2Al₂O₃ → 4Al + 3O₂ (or convert via moles of electrons).",
        ],
        strategy: "mass(Al) → n(Al) → scale by 3/4 from 4Al : 3O₂ to find n(O₂)",
        guideRef: "Electrolysis of Molten Compounds",
      },
      {
        id: "chem-electrochemistry-bm6-17",
        question:
          "An impure copper anode contains trace impurities of silver and gold. Why do silver and gold collect unchanged in the anode sludge rather than dissolving into the copper(II) sulfate solution?",
        options: [
          "Silver and gold are less reactive than copper, so copper is preferentially oxidised at the anode.",
          "Silver and gold are more reactive than copper, so they react with sulfate ions to precipitate.",
          "Silver and gold form negatively charged ions that are repelled into the bottom of the tank.",
          "Silver and gold cannot conduct electricity, so no current passes near them on the anode.",
        ],
        answerIndex: 0,
        explanation:
          "Silver, gold, and platinum are less reactive than copper, meaning they lose electrons far less readily. At the operating voltage of the refining cell, copper is oxidised to Cu²⁺ while silver and gold remain as unoxidised metal particles that fall to the floor as valuable anode sludge. Common traps are reversing the reactivity order or claiming silver and gold are non-conductors.",
        difficulty: "challenge",
        hints: [
          "Compare the positions of silver and gold with copper in the reactivity series.",
          "Metals that are less reactive are harder to oxidise into positive ions.",
        ],
        strategy: "Link low reactivity of Ag/Au/Pt to resistance to oxidation at the copper anode",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
      },
      {
        id: "chem-electrochemistry-bm6-18",
        question:
          "Four aqueous solutions are electrolysed separately with inert platinum electrodes. Three of them produce ONLY hydrogen at the cathode and oxygen at the anode. Which solution is the EXCEPTION?",
        options: [
          "Dilute sulfuric acid (H₂SO₄)",
          "Aqueous potassium nitrate (KNO₃)",
          "Aqueous silver nitrate (AgNO₃)",
          "Very dilute aqueous sodium chloride (NaCl)",
        ],
        answerIndex: 2,
        explanation:
          "Dilute H₂SO₄, KNO₃(aq) (K > H, no halide), and very dilute NaCl(aq) (Na > H, dilute halide) all evolve H₂ at the cathode and O₂ at the anode. In AgNO₃(aq), however, silver is less reactive than hydrogen, so solid silver metal is deposited at the cathode instead of hydrogen gas. A common trap is overlooking very dilute NaCl and assuming any NaCl solution gives chlorine.",
        difficulty: "challenge",
        hints: [
          "Test each solution against BOTH aqueous rules: cathode reactivity vs H, and anode halide concentration.",
          "Remember that VERY DILUTE NaCl gives oxygen at the anode, not chlorine.",
        ],
        strategy: "Eliminate every solution that reduces H⁺ and oxidises OH⁻ to spot the one metal below H",
        guideRef: "Worked Examples — Aqueous Electrolysis",
      },
      {
        id: "chem-electrochemistry-bm6-19",
        question:
          "A cell containing molten lead(II) bromide is connected in series with a cell containing dilute sulfuric acid (both with inert electrodes). While 0.50 mol of lead deposits in the first cell, what amounts of hydrogen and oxygen form in the second cell?",
        options: [
          "1.00 mol of hydrogen and 0.50 mol of oxygen",
          "0.25 mol of hydrogen and 0.50 mol of oxygen",
          "0.50 mol of hydrogen and 0.50 mol of oxygen",
          "0.50 mol of hydrogen and 0.25 mol of oxygen",
        ],
        answerIndex: 3,
        explanation:
          "In Cell 1 (Pb²⁺ + 2e⁻ → Pb), 0.50 mol of Pb corresponds to 0.50 × 2 = 1.00 mol of electrons. In series, the same 1.00 mol of electrons passes through dilute H₂SO₄: at the cathode (2H⁺ + 2e⁻ → H₂), n(H₂) = 1.00 ÷ 2 = 0.50 mol; at the anode (4OH⁻ → O₂ + 2H₂O + 4e⁻), n(O₂) = 1.00 ÷ 4 = 0.25 mol. Common traps are forgetting that Pb²⁺ and H₂ both require 2e⁻ per mole (giving equal moles of Pb and H₂) or failing to keep the 2 : 1 ratio of H₂ to O₂.",
        difficulty: "challenge",
        hints: [
          "Use Pb²⁺ + 2e⁻ → Pb to find how many moles of electrons flow when 0.50 mol of Pb forms.",
          "Pass that exact same number of moles of electrons through 2H⁺ + 2e⁻ → H₂ and 4OH⁻ → O₂ + 2H₂O + 4e⁻.",
        ],
        strategy: "Find n(e⁻) from Cell 1 (1.00 mol e⁻), then apply 2e⁻ per H₂ and 4e⁻ per O₂ in Cell 2",
        guideRef: "Writing Ionic Half-Equations",
      },
      {
        id: "chem-electrochemistry-bm6-20",
        question:
          "Which row correctly matches an industrial electrochemical process with the oxidation reaction that occurs at its anode?",
        options: [
          "Chlor-alkali electrolysis of brine — oxidation of hydroxide ions to oxygen gas",
          "Electrolytic purification of copper — oxidation of impure copper metal to Cu²⁺ ions",
          "Industrial extraction of aluminium — oxidation of cryolite to fluorine gas",
          "Hydrogen–oxygen fuel cell — oxidation of oxygen gas to liquid water",
        ],
        answerIndex: 1,
        explanation:
          "In copper purification, the impure copper anode dissolves via oxidation: Cu → Cu²⁺ + 2e⁻. Each of the other rows misidentifies the anode reaction: concentrated brine oxidises Cl⁻ to Cl₂ (not OH⁻ to O₂); aluminium extraction oxidises O²⁻ to O₂ while cryolite acts only as a solvent; and a fuel cell oxidises H₂ at its anode while O₂ is reduced at its cathode.",
        difficulty: "challenge",
        hints: [
          "Check the actual substance oxidised at the anode in each of the four processes.",
          "Remember: cryolite is only a solvent, brine is concentrated Cl⁻, and in a fuel cell H₂ is oxidised while O₂ is reduced.",
        ],
        strategy: "Audit the true anode oxidation species across all four industrial processes",
        guideRef: "Electroplating, Copper Purification, and the Hydrogen–Oxygen Fuel Cell",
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
