import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-nuclear-bm1-11",
    question:
      "Extension (beyond 4PH1): Before 1911, physicists used J. J. Thomson's plum-pudding model of the atom. What did this model predict would happen when alpha particles were fired at a thin gold foil?",
    options: [
      "Roughly half of the alpha particles would bounce straight back toward the source",
      "All of the alpha particles would be absorbed inside the gold foil without emerging",
      "Most alpha particles would curve into circular orbits around the gold atoms",
      "Alpha particles would pass through with only tiny deflections from the diffuse charge",
    ],
    answerIndex: 3,
    explanation:
      "In Thomson's plum-pudding model, positive charge was spread thinly throughout the entire atom, so it could not exert a strong enough repulsive force to cause large-angle scattering — only tiny deflections were predicted. A common misconception is assuming the plum-pudding model predicted total absorption or frequent back-scattering, when in fact back-scattering is what disproved it.",
    difficulty: "warmup",
    hints: [
      "Recall how positive charge was distributed in the plum-pudding model.",
      "A diffuse, spread-out positive charge can only push weakly on a fast, heavy alpha particle.",
    ],
    strategy: "Connect charge concentration in a model to expected deflection angles",
    guideRef: "The Nuclear Model of the Atom",
  },
  {
    id: "phys-nuclear-bm1-12",
    question:
      "A neutral atom of radium is represented by the nuclide notation ²²⁶₈₈Ra. How many electrons orbit its nucleus?",
    options: ["88", "138", "226", "314"],
    answerIndex: 0,
    explanation:
      "In a neutral atom, the number of negatively charged orbiting electrons equals the proton number Z so the total charge is zero; for ²²⁶₈₈Ra, Z = 88. Students often mistakenly give 138 (the neutron number A − Z) or 226 (the nucleon number A), confusing nuclear mass counts with electrical charge balance.",
    difficulty: "warmup",
    hints: [
      "Which subatomic particle cancels the positive charge of the protons in a neutral atom?",
      "Read the bottom-left subscript (proton number Z) rather than the top-left nucleon number A.",
    ],
    strategy: "Match orbiting electrons to proton number Z in a neutral atom",
    guideRef: "Proton Number, Nucleon Number and Isotopes",
  },
  {
    id: "phys-nuclear-bm1-13",
    question:
      "Which row correctly names the SI unit of radioactive activity and defines one unit?",
    options: [
      "Sievert (Sv) — one million unstable nuclei remaining in a sample",
      "Coulomb (C) — one alpha particle absorbed by a detector each second",
      "Becquerel (Bq) — one unstable nuclear decay taking place per second",
      "Hertz (Hz) — one half-life completed by a radioactive isotope per minute",
    ],
    answerIndex: 2,
    explanation:
      "Radioactive activity is the number of unstable nuclear decays per second, measured in becquerels (Bq), where 1 Bq = 1 decay per second. A frequent error is confusing activity with wave frequency in hertz (Hz) or with radiation dose units, or forgetting that becquerels are measured per second rather than per minute.",
    difficulty: "warmup",
    hints: [
      "Recall the definition of activity: decays per second.",
      "Look for the unit symbol Bq paired with 'per second'.",
    ],
    strategy: "Pair physical quantities directly with their SI base definitions",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm1-14",
    question:
      "How does a Geiger–Müller (GM) tube detect incoming ionising radiation so that a connected counter registers a count?",
    options: [
      "Incoming radiation heats a metal filament inside the tube until it emits visible sparks",
      "Incoming radiation ionises low-pressure gas inside the tube, triggering a brief pulse of current",
      "Incoming radiation darkens a strip of photographic film sealed behind the tube window",
      "Incoming radiation reflects off a rotating zinc-sulfide screen to produce flashes of light",
    ],
    answerIndex: 1,
    explanation:
      "Radiation entering a GM tube ionises the low-pressure gas inside; the freed electric charges accelerate and create a brief pulse of electric current that the counter records as one count. Students frequently confuse the GM tube with photographic film badges (which darken) or the zinc-sulfide screen used in Rutherford's scattering experiment.",
    difficulty: "core",
    hints: [
      "Think about what makes alpha, beta and gamma 'ionising' radiation when they hit gas atoms.",
      "A counter needs an electrical signal — a short current pulse — for each detected event.",
    ],
    strategy: "Trace detection from ionisation of gas to an electrical pulse",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm1-15",
    question:
      "An excited nucleus of barium-137 (¹³⁷₅₆Ba) releases excess energy by emitting a gamma ray. What are its nucleon number A and proton number Z immediately after emission?",
    options: [
      "A = 133 and Z = 54",
      "A = 137 and Z = 57",
      "A = 136 and Z = 56",
      "A = 137 and Z = 56",
    ],
    answerIndex: 3,
    explanation:
      "Gamma radiation is an electromagnetic photon with zero mass and zero charge, so emitting a gamma ray leaves both nucleon number A (137) and proton number Z (56) completely unchanged — no new element is formed. A common mistake is subtracting 4 and 2 (alpha decay) or increasing Z by 1 (beta-minus decay) whenever any radiation is emitted.",
    difficulty: "core",
    hints: [
      "What are the relative mass and charge of a gamma ray?",
      "If zero nucleons and zero charge leave the nucleus, check whether A or Z can change.",
    ],
    strategy: "Apply A and Z conservation with zero mass and charge for gamma",
    guideRef: "Radioactive Decay and Nuclear Equations",
  },
  {
    id: "phys-nuclear-bm1-16",
    question:
      "On a corrected decay curve, the count rate of a source falls from 1 200 counts/min to 600 counts/min in 7 minutes. How much additional time is needed for the count rate to fall from 600 counts/min to 150 counts/min?",
    options: ["14 minutes", "7 minutes", "21 minutes", "28 minutes"],
    answerIndex: 0,
    explanation:
      "Falling from 1 200 to 600 counts/min is one halving, so the half-life is 7 minutes. Falling from 600 to 150 requires two further halvings (600 → 300 → 150), taking 2 × 7 = 14 additional minutes. A classic exam trap is quoting 21 minutes, which is the total time elapsed from t = 0 rather than the additional time from 600 counts/min.",
    difficulty: "core",
    hints: [
      "First read the half-life from the drop between 1 200 and 600 counts/min.",
      "Count how many times 600 must be halved to reach 150.",
      "Multiply that number of half-lives by 7 minutes — do not add the first 7 minutes again.",
    ],
    strategy: "Count halving steps strictly between the stated start and end rates",
    guideRef: "Half-Life",
  },
  {
    id: "phys-nuclear-bm1-17",
    question:
      "What is the primary purpose of the moderator (such as water or graphite) inside a nuclear fission reactor?",
    options: [
      "To absorb surplus neutrons completely so the chain reaction can be shut down",
      "To absorb escaping gamma rays around the outside of the reactor building",
      "To slow down fast neutrons so they are more readily absorbed by uranium-235",
      "To carry steam directly from the fuel rods to spin the electrical generator",
    ],
    answerIndex: 2,
    explanation:
      "Fission releases fast-moving neutrons that are unlikely to trigger further fissions; the moderator (water or graphite) slows them down through collisions so uranium-235 nuclei absorb them readily. Students very commonly confuse the moderator (which slows neutrons) with the boron control rods (which absorb neutrons).",
    difficulty: "core",
    hints: [
      "Distinguish carefully between slowing neutrons down and removing neutrons completely.",
      "Uranium-235 undergoes fission much more easily when struck by slow neutrons.",
    ],
    strategy: "Separate reactor roles: moderator slows, control rods absorb",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm1-18",
    question:
      "Why is gamma radiation used to sterilise single-use plastic syringes after they have been sealed inside sterile packets?",
    options: [
      "Gamma rays gently warm the plastic until bacteria inside the packet are boiled away",
      "Gamma rays stay inside the syringe afterwards to keep preventing bacterial growth",
      "Gamma rays are strongly ionising over short ranges so they never leave the packet",
      "Gamma rays penetrate the sealed packaging and kill microbes without heating the plastic",
    ],
    answerIndex: 3,
    explanation:
      "Gamma rays have high penetrating power, so they pass straight through sealed packaging to kill bacteria and viruses without heating fragile plastic instruments or leaving any radioactive contamination behind. A widespread misconception is believing sterilisation works by heating or that gamma radiation remains trapped inside the syringes.",
    difficulty: "core",
    hints: [
      "Consider why steam or heat sterilisation would damage plastic medical equipment.",
      "Think about which radiation penetrates sealed packets without making objects radioactive.",
    ],
    strategy: "Match high penetration and cold sterilisation to heat-sensitive packaging",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm1-19",
    question:
      "Fresh strawberries are exposed to gamma rays from an external cobalt-60 source to kill surface microbes and extend shelf life. Why are the strawberries safe to eat afterwards?",
    options: [
      "The gamma source has a short half-life, so the cobalt atoms inside the fruit decay rapidly",
      "Irradiation exposes food to external radiation without transferring radioactive atoms into it",
      "Gamma rays are absorbed harmlessly by strawberry skin and cannot reach the fruit inside",
      "Washing the strawberries removes the gamma rays before the fruit is packaged for sale",
    ],
    answerIndex: 1,
    explanation:
      "Exposing an object to an external radiation source is irradiation, which does NOT transfer radioactive atoms and does NOT make the food radioactive; exposure ends the instant the fruit leaves the beam. The classic misconception is confusing irradiation with radioactive contamination and thinking irradiated food becomes radioactive itself.",
    difficulty: "challenge",
    hints: [
      "Decide whether exposing fruit to an external beam is irradiation or contamination.",
      "Ask whether any radioactive nuclei enter or touch the strawberries during the process.",
    ],
    strategy: "Apply the irradiation rule: external beam leaves zero radioactive atoms",
    guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
  },
  {
    id: "phys-nuclear-bm1-20",
    question:
      "A laboratory ratemeter registers 672 counts/min next to a freshly delivered isotope whose half-life is 6 hours. Away from the isotope, the room background count rate is 32 counts/min. What reading on the ratemeter (including background) is expected 24 hours later?",
    options: ["72 counts/min", "40 counts/min", "42 counts/min", "192 counts/min"],
    answerIndex: 0,
    explanation:
      "First subtract background to get the initial corrected rate: 672 − 32 = 640 counts/min. Over 24 hours, 24 / 6 = 4 half-lives elapse, reducing the source's corrected rate to 640 × (1/2)⁴ = 640 / 16 = 40 counts/min. Adding background back gives a ratemeter reading of 40 + 32 = 72 counts/min. Forgetting to add background back gives 40 counts/min, while halving the raw 672 reading four times without subtracting background first gives 42 counts/min.",
    difficulty: "challenge",
    hints: [
      "Subtract the 32 counts/min background from 672 counts/min before halving.",
      "Find how many 6-hour half-lives occur in 24 hours, then divide the corrected count rate by 2ⁿ.",
      "Add the 32 counts/min background back at the end to find the total ratemeter reading.",
    ],
    strategy: "Subtract background → divide by 2ⁿ → add background back",
    guideRef: "Half-Life",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-nuclear-bm2-11",
    question:
      "Extension (beyond 4PH1): In the Geiger–Marsden alpha-scattering experiment, which force causes positively charged alpha particles to deflect away from gold nuclei?",
    options: [
      "Repulsive electrostatic (Coulomb) force between positive alpha particles and positive nuclei",
      "Attractive gravitational force between the dense gold nuclei and incoming alpha particles",
      "Magnetic deflection caused by spinning electrons travelling around the gold foil",
      "Nuclear friction between alpha particles and the uniform positive pudding of the atom",
    ],
    answerIndex: 0,
    explanation:
      "Both the alpha particle (+2) and the gold nucleus carry positive charge, so like charges repel via the electrostatic (Coulomb) force, bending nearby alpha trajectories through large angles. Students sometimes guess gravitational attraction (which is far too weak and attractive, not repulsive) or magnetic deflection.",
    difficulty: "warmup",
    hints: [
      "Check the electrical charge on both an alpha particle and a gold nucleus.",
      "Recall how two like electrical charges interact when they approach closely.",
    ],
    strategy: "Identify the charge-repulsion mechanism behind large-angle scattering",
    guideRef: "The Nuclear Model of the Atom",
  },
  {
    id: "phys-nuclear-bm2-12",
    question:
      "An unstable nucleus of iodine contains 53 protons and 78 neutrons. What are its proton number Z and nucleon number A?",
    options: [
      "Z = 53 and A = 78",
      "Z = 78 and A = 131",
      "Z = 25 and A = 131",
      "Z = 53 and A = 131",
    ],
    answerIndex: 3,
    explanation:
      "Proton number Z equals the number of protons (53), while nucleon number A is the total of protons plus neutrons: A = 53 + 78 = 131. A very frequent error is setting A equal to the neutron number alone (78) instead of adding protons and neutrons together.",
    difficulty: "warmup",
    hints: [
      "Proton number Z is simply the proton count.",
      "Nucleon number A includes every particle inside the nucleus: protons plus neutrons.",
    ],
    strategy: "Compute A = Z + N rather than equating A to N",
    guideRef: "Proton Number, Nucleon Number and Isotopes",
  },
  {
    id: "phys-nuclear-bm2-13",
    question:
      "Which artificial (man-made) source contributes the largest share of background radiation for most people?",
    options: [
      "Radioactive fallout from nuclear weapons testing",
      "Medical procedures such as X-rays and radiotherapy",
      "Routine emissions from nuclear power stations",
      "Radon gas seeping from granite rocks and soil",
    ],
    answerIndex: 1,
    explanation:
      "Medical applications (diagnostic X-rays and radiotherapy) make up the largest artificial contribution to background radiation, whereas nuclear power and weapons fallout form only a very small fraction. A classic exam trap is choosing radon gas (which is the largest NATURAL source, not artificial) or overestimating nuclear power emissions.",
    difficulty: "warmup",
    hints: [
      "Notice the word 'artificial' — exclude natural sources such as radon gas.",
      "Compare the everyday exposure from hospital imaging with the very small share from nuclear power.",
    ],
    strategy: "Separate natural background sources from artificial ones before ranking",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm2-14",
    question:
      "Radiation workers wear a photographic film badge clipped to their uniform. How does this badge monitor a worker's radiation exposure?",
    options: [
      "The film absorbs all gamma rays striking the body so the worker receives zero dose",
      "The film triggers a loud buzzer whenever the background count rate exceeds 50 Bq",
      "Ionising radiation darkens the film, and the degree of fogging indicates cumulative dose",
      "The film neutralises radioactive contamination that accidentally settles on clothing",
    ],
    answerIndex: 2,
    explanation:
      "Ionising radiation fogs (darkens) photographic film, and the amount of darkening shows the cumulative radiation dose received over time when the film is developed. A common misconception is thinking a film badge shields the worker from radiation or gives an active real-time alarm, when it is a passive cumulative dose monitor.",
    difficulty: "core",
    hints: [
      "Think about what ionising radiation physically does to photographic film.",
      "Does a small clipped badge protect the whole body, or does it record exposure over time?",
    ],
    strategy: "Distinguish passive dose monitoring from active shielding",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm2-15",
    question:
      "A sample of radioactive carbon-14 is heated from 20 °C to 600 °C and burned in oxygen to form carbon dioxide gas. How does the rate of radioactive decay of the carbon-14 nuclei change?",
    options: [
      "It stays completely unchanged because decay is spontaneous and unaffected by external conditions",
      "It increases sharply because higher temperature gives nuclei more energy to break apart",
      "It decreases because bonding chemically with oxygen stabilises the carbon-14 nucleus",
      "It stops temporarily while the carbon changes state from a solid to a gas",
    ],
    answerIndex: 0,
    explanation:
      "Radioactive decay is spontaneous: it arises purely from instability inside the nucleus and is unaffected by temperature, pressure, physical state or chemical bonding. Students often transfer intuition from chemical reaction rates (which speed up when heated) to nuclear decay, where thermal energies are far too tiny to alter the nucleus.",
    difficulty: "core",
    hints: [
      "Recall the exact meaning of 'spontaneous' in radioactive decay.",
      "Chemical reactions involve outer electrons, whereas radioactive decay happens deep inside the nucleus.",
    ],
    strategy: "Separate nuclear spontaneity from chemical rate factors like temperature",
    guideRef: "Radioactive Decay and Nuclear Equations",
  },
  {
    id: "phys-nuclear-bm2-16",
    question:
      "After 30 minutes, a radioactive source with a half-life of 10 minutes has a corrected count rate of 45 counts/s. What was its corrected count rate at t = 0?",
    options: ["135 counts/s", "180 counts/s", "270 counts/s", "360 counts/s"],
    answerIndex: 3,
    explanation:
      "In 30 minutes, 30 / 10 = 3 half-lives have elapsed, so working backwards means doubling the count rate three times: 45 → 90 → 180 → 360 counts/s (45 × 2³ = 360). A frequent trap is multiplying by 3 (giving 135 counts/s) or multiplying by 2 × 3 = 6 (giving 270 counts/s) instead of using powers of 2.",
    difficulty: "core",
    hints: [
      "Calculate how many 10-minute half-lives fit into 30 minutes.",
      "Going backwards in time reverses halving — double the count rate once for each half-life.",
    ],
    strategy: "Work backwards by multiplying by 2ⁿ, not by n",
    guideRef: "Half-Life",
  },
  {
    id: "phys-nuclear-bm2-17",
    question:
      "When a uranium-235 nucleus splits during nuclear fission in a power-station reactor, into which form of energy does the lost mass (E = mc²) primarily appear at the moment of fission?",
    options: [
      "Gravitational potential energy stored in the fuel rods above the coolant pipes",
      "Chemical potential energy stored inside newly formed uranium oxide molecules",
      "Kinetic energy of the daughter fragments and neutrons, which heats the reactor core",
      "Electrical energy conducted directly along the boron control rods to the grid",
    ],
    answerIndex: 2,
    explanation:
      "The mass lost during fission converts via E = mc² primarily into kinetic energy of the fast-moving daughter nuclei and released neutrons; their collisions heat the reactor core so coolant can boil water into steam. A common trap is thinking fission produces electrical energy directly without going through thermal heating, steam and a turbine.",
    difficulty: "core",
    hints: [
      "Think about how the two positively charged daughter fragments fly apart after splitting.",
      "Moving fragments collide with surrounding atoms, raising the core temperature.",
    ],
    strategy: "Trace fission energy: mass loss → kinetic energy of fragments → heat",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm2-18",
    question:
      "In an industrial rolling mill, a beta source and detector monitor the thickness of aluminium foil. The detected count rate suddenly drops below the target value. What does this indicate, and how should the automatic system respond?",
    options: [
      "The foil is too thick, so the rollers move closer together to squeeze it thinner",
      "The foil is too thin, so the rollers move closer together to compress it further",
      "The foil is too thick, so the rollers move further apart to let more foil through",
      "The foil is too thin, so the rollers move further apart to increase its thickness",
    ],
    answerIndex: 0,
    explanation:
      "A lower beta count rate means more beta particles are being absorbed, showing that the aluminium foil has become too thick; the feedback controller presses the rollers closer together to roll it thinner until the count rate returns to normal. Students frequently invert the relationship and assume a lower reading means thinner foil.",
    difficulty: "core",
    hints: [
      "Does thicker aluminium absorb more beta radiation or less beta radiation?",
      "If fewer beta particles reach the detector, decide whether the foil needs to be squeezed thinner or made thicker.",
    ],
    strategy: "Link count-rate drop → extra absorption → thicker sheet → squeeze rollers",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm2-19",
    question:
      "During external-beam radiotherapy for a deep cancerous tumour, why are multiple gamma beams directed from different angles around the patient so that they intersect at the tumour?",
    options: [
      "Gamma rays from a single beam are stopped by skin and cannot reach deep organs",
      "Each beam gives a low dose to healthy tissue while overlapping to give the tumour a lethal dose",
      "Intersecting beams convert gamma radiation into alpha particles right inside the tumour",
      "Rotating the source shortens the half-life of the gamma isotope inside the hospital machine",
    ],
    answerIndex: 1,
    explanation:
      "Directing weaker gamma beams from multiple angles ensures that surrounding healthy cells along any one path receive only a small, survivable dose, whereas the tumour at the intersection receives the combined lethal dose from every beam. Thinking a single gamma beam cannot penetrate skin confuses gamma with alpha radiation.",
    difficulty: "challenge",
    hints: [
      "Think about how to maximise radiation dose at one target point while minimising harm to surrounding healthy cells.",
      "Where do all the rotated beams overlap, and where do they travel separately?",
    ],
    strategy: "Explain beam rotation through dose concentration at the intersection",
    guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
  },
  {
    id: "phys-nuclear-bm2-20",
    question:
      "An unknown parent nuclide X emits a single alpha particle (⁴₂He) to form thorium-230 (²³⁰₉₀Th). What were the nucleon number A and proton number Z of the parent nuclide X?",
    options: [
      "A = 226 and Z = 88",
      "A = 230 and Z = 91",
      "A = 234 and Z = 88",
      "A = 234 and Z = 92",
    ],
    answerIndex: 3,
    explanation:
      "Write ᴬᴢX → ²³⁰₉₀Th + ⁴₂He and conserve both numbers: A = 230 + 4 = 234 and Z = 90 + 2 = 92 (uranium-234). The most common exam slip is subtracting 4 and 2 to get A = 226, Z = 88, which calculates the daughter of thorium-230 instead of its parent.",
    difficulty: "challenge",
    hints: [
      "Write the equation with the unknown parent on the left and both products (²³⁰₉₀Th and ⁴₂He) on the right.",
      "Add the nucleon numbers and proton numbers on the right-hand side to find the parent's A and Z.",
    ],
    strategy: "Write the full equation first so parent vs daughter direction is clear",
    guideRef: "Radioactive Decay and Nuclear Equations",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-nuclear-bm3-11",
    question:
      "According to the modern nuclear model of the atom, which pair of values gives the approximate diameters of an atom and its nucleus?",
    options: [
      "Atom ≈ 10⁻⁶ m and nucleus ≈ 10⁻¹⁰ m",
      "Atom ≈ 10⁻¹⁴ m and nucleus ≈ 10⁻¹⁰ m",
      "Atom ≈ 10⁻¹⁰ m and nucleus ≈ 10⁻¹⁴ m",
      "Atom ≈ 10⁻¹⁰ m and nucleus ≈ 10⁻¹² m",
    ],
    answerIndex: 2,
    explanation:
      "An atom has a diameter of roughly 10⁻¹⁰ m, whereas its central nucleus is about 10⁻¹⁴ m across — roughly 10 000 times smaller. Students often reverse the two negative exponents, forgetting that 10⁻¹⁴ m is smaller than 10⁻¹⁰ m, or underestimate the factor as 100 (10⁻¹² m).",
    difficulty: "warmup",
    hints: [
      "Remember that a more negative power of 10 represents a much smaller length.",
      "The nucleus is about 10 000 (10⁴) times smaller than the atom.",
    ],
    strategy: "Check both the order of magnitude and the 10⁴ nuclear-to-atomic ratio",
    guideRef: "The Nuclear Model of the Atom",
  },
  {
    id: "phys-nuclear-bm3-12",
    question:
      "Carbon-12 is stable while carbon-14 is radioactive, yet both isotopes react with oxygen in the exact same way. Why do they have identical chemical properties?",
    options: [
      "They have the same proton number, so neutral atoms have the same electron arrangement",
      "They have the same nucleon number, so their outer shells share identical nuclear mass",
      "Neutrons inside the nucleus repel oxygen atoms equally in both isotopes of carbon",
      "Radioactive decay occurs too slowly to alter the atomic number during combustion",
    ],
    answerIndex: 0,
    explanation:
      "Chemical properties depend on the number and arrangement of orbiting electrons. Because isotopes of an element have the same proton number Z, their neutral atoms have identical electron arrangements, even though differing neutron numbers give different nuclear masses and stabilities. Confusing nucleon number A with proton number Z is a common mistake.",
    difficulty: "warmup",
    hints: [
      "Which subatomic particles determine how an atom forms chemical bonds?",
      "Check which nuclear quantity is identical for all isotopes of carbon.",
    ],
    strategy: "Link same Z → same electron arrangement → identical chemistry",
    guideRef: "Proton Number, Nucleon Number and Isotopes",
  },
  {
    id: "phys-nuclear-bm3-13",
    question:
      "A long-lived radioactive source has an approximately constant activity of 350 Bq. How many unstable nuclei decay in 20 seconds?",
    options: ["17.5 decays", "370 decays", "3 500 decays", "7 000 decays"],
    answerIndex: 3,
    explanation:
      "Because 1 Bq = 1 decay per second, an activity of 350 Bq means 350 nuclei decay every second. Over 20 seconds, total decays = 350 × 20 = 7 000 decays. Dividing instead of multiplying (350 / 20 = 17.5) or adding the numbers (370) ignores that activity is a rate per second.",
    difficulty: "warmup",
    hints: [
      "Recall what 350 Bq means in words: 350 decays each second.",
      "Multiply the decay rate per second by the total time in seconds.",
    ],
    strategy: "Use total decays = activity (Bq) × time (s)",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm3-14",
    question:
      "Why do commercial airline pilots and cabin crew typically receive a slightly higher annual background radiation dose than people living at sea level?",
    options: [
      "Aircraft cabins accumulate concentrated radon gas from the engines during flight",
      "At high altitude there is less atmosphere overhead to absorb cosmic rays from space",
      "Aluminium aircraft fuselages emit beta radiation when flying through thin cold air",
      "Food served aboard aircraft contains much higher levels of potassium-40 than normal food",
    ],
    answerIndex: 1,
    explanation:
      "Cosmic rays are high-energy particles arriving from space that are partially absorbed by Earth's atmosphere; at aircraft cruising altitudes there is less air above the plane, so cosmic-ray intensity is higher. Blaming radon gas misses that radon seeps from rocks and soil at ground level, not high in the sky.",
    difficulty: "core",
    hints: [
      "Identify which background radiation source originates from outer space.",
      "Think about how much shielding atmosphere lies above an aircraft at high altitude compared with sea level.",
    ],
    strategy: "Match altitude increase to reduced atmospheric shielding of cosmic rays",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm3-15",
    question:
      "When a carbon-14 nucleus (¹⁴₆C) undergoes beta-minus decay to form nitrogen-14 (¹⁴₇N), how do the numbers of protons and neutrons in the nucleus change?",
    options: [
      "Protons increase by 1 while the number of neutrons stays constant at 8",
      "Protons stay constant at 6 while the number of neutrons increases by 1",
      "Protons increase by 1 (from 6 to 7) while neutrons decrease by 1 (from 8 to 7)",
      "Protons decrease by 1 (from 6 to 5) while neutrons increase by 1 (from 8 to 9)",
    ],
    answerIndex: 2,
    explanation:
      "In beta-minus decay, a neutron inside the nucleus converts into a proton and emits a fast electron: protons rise from 6 to 7 while neutrons drop from 8 to 7, keeping the total nucleon number A unchanged at 14. A frequent mistake is remembering Z increases by 1 while forgetting that N must decrease by 1 to keep A constant.",
    difficulty: "core",
    hints: [
      "Calculate the neutron number N = A − Z for both ¹⁴₆C and ¹⁴₇N.",
      "Recall which nuclear particle transforms into which during beta-minus decay.",
    ],
    strategy: "Track both Z and N = A − Z before and after beta-minus decay",
    guideRef: "Radioactive Decay and Nuclear Equations",
  },
  {
    id: "phys-nuclear-bm3-16",
    question:
      "Sample P contains 10 g of pure iodine-131, which has a half-life of 8 days. Sample Q contains 40 g of the same pure isotope under identical conditions. What is the half-life of Sample Q?",
    options: [
      "2 days, because four times as many nuclei decay each second so it finishes faster",
      "32 days, because four times as much mass takes four times longer to halve",
      "16 days, because doubling the radius of the sample doubles the decay time",
      "8 days, because half-life is a constant property of an isotope regardless of mass",
    ],
    answerIndex: 3,
    explanation:
      "Half-life is an intrinsic constant for a given isotope and does not depend on sample size, mass, temperature or chemical state; Sample Q has four times the initial activity, so half of its 40 g still decays in exactly 8 days. Students often fall into the trap of scaling half-life proportionally (32 days) or inversely (2 days) with sample mass.",
    difficulty: "core",
    hints: [
      "Sample Q starts with 4 times as many unstable nuclei, so its decay rate is also 4 times higher.",
      "If both the amount to halve and the rate of decay are 4 times larger, what happens to the time taken to halve?",
    ],
    strategy: "Remember half-life is invariant with sample size, temperature and state",
    guideRef: "Half-Life",
  },
  {
    id: "phys-nuclear-bm3-17",
    question:
      "In a nuclear power station, which particle must a uranium-235 nucleus absorb to trigger induced nuclear fission?",
    options: [
      "A slow-moving neutron",
      "A high-energy gamma photon",
      "A fast-moving beta particle",
      "A positively charged alpha particle",
    ],
    answerIndex: 0,
    explanation:
      "Induced fission occurs when a heavy uranium-235 nucleus absorbs a slow-moving neutron, becoming unstable and splitting into two smaller daughter nuclei plus 2 or 3 fast neutrons. Positively charged particles such as alpha particles are repelled electrostatically by the positive uranium nucleus, whereas an uncharged neutron can enter without electrostatic repulsion.",
    difficulty: "core",
    hints: [
      "Think about which subatomic particle has zero charge, so the positive uranium nucleus does not repel it.",
      "Recall why a reactor uses a moderator to adjust this particle's speed.",
    ],
    strategy: "Link zero charge and moderator action to slow-neutron absorption",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm3-18",
    question:
      "Why does nuclear fusion in the core of stars require extremely high temperatures (above 10⁷ K) and high pressures?",
    options: [
      "High temperatures are needed to melt solid hydrogen fuel rods inside the star's core",
      "High temperatures slow down light nuclei so they stay close together long enough to join",
      "Positively charged light nuclei must move fast enough to overcome electrostatic repulsion",
      "High temperatures break heavy uranium nuclei apart before hydrogen atoms can combine",
    ],
    answerIndex: 2,
    explanation:
      "Light nuclei such as hydrogen isotopes are positively charged and strongly repel one another electrostatically; temperatures above 10⁷ K give them enough kinetic energy and speed to overcome this repulsion and get close enough to fuse. Thinking nuclei must be slowed down confuses fusion conditions with the slow neutrons needed for fission.",
    difficulty: "core",
    hints: [
      "What electrical charge do two approaching hydrogen nuclei both carry?",
      "To force two like-charged nuclei close together, do they need low speed or very high speed?",
    ],
    strategy: "Connect > 10⁷ K temperature to overcoming positive-nucleus repulsion",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm3-19",
    question:
      "A laboratory worker accidentally inhales dust containing an alpha-emitting isotope. Why does immediately leaving the laboratory NOT stop the radiation hazard to this worker?",
    options: [
      "Alpha radiation travels kilometres through air and follows the worker outside the building",
      "External irradiation from the lab turned the worker's own bone atoms permanently radioactive",
      "Inhaled alpha particles convert into penetrating gamma rays once inside the bloodstream",
      "Internal contamination keeps emitting strongly ionising alpha particles until decayed or excreted",
    ],
    answerIndex: 3,
    explanation:
      "Inhaling radioactive dust causes internal contamination: radioactive atoms are now lodged inside the lungs and continue decaying and irradiating living cells directly until the isotope decays away or is excreted. Assuming leaving the room solves the problem applies only to external irradiation, not internal contamination.",
    difficulty: "challenge",
    hints: [
      "Identify whether inhaling radioactive dust is irradiation or contamination.",
      "Ask where the radioactive atoms are located after the worker walks out of the room.",
    ],
    strategy: "Distinguish persistent internal contamination from removable external irradiation",
    guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
  },
  {
    id: "phys-nuclear-bm3-20",
    question:
      "A Geiger counter placed near a source records 670 counts/min at t = 0 and 110 counts/min after 12 hours. The background count rate is 30 counts/min. What is the half-life of the source?",
    options: ["2 hours", "4 hours", "6 hours", "8 hours"],
    answerIndex: 1,
    explanation:
      "Subtract background from both readings first: initial corrected count rate = 670 − 30 = 640 counts/min, and final corrected count rate = 110 − 30 = 80 counts/min. Since 640 → 320 → 160 → 80 is 3 half-lives (640 / 80 = 8 = 2³), the half-life is 12 / 3 = 4 hours. Skipping background subtraction gives a misleading ratio (670 / 110 ≈ 6.1) that does not match a clean power of 2.",
    difficulty: "challenge",
    hints: [
      "Subtract the 30 counts/min background from both 670 and 110 counts/min.",
      "Count how many times the initial corrected count rate must halve to reach 80 counts/min.",
      "Divide the 12-hour interval by the number of half-lives.",
    ],
    strategy: "Subtract background from EVERY reading before counting half-lives",
    guideRef: "Half-Life",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-nuclear-bm4-11",
    question:
      "How does a nucleus of uranium-238 (²³⁸₉₂U) differ in composition from a nucleus of uranium-235 (²³⁵₉₂U)?",
    options: [
      "Uranium-238 contains 3 more protons and the same number of neutrons",
      "Uranium-238 contains 3 more protons and 3 more electrons in its nucleus",
      "Uranium-238 contains 3 fewer neutrons and 3 more protons in its nucleus",
      "Uranium-238 contains 3 more neutrons and the same number of protons",
    ],
    answerIndex: 3,
    explanation:
      "Both nuclides have proton number Z = 92 (defining uranium), while their nucleon numbers differ by 238 − 235 = 3; therefore uranium-238 has 146 neutrons compared with 143 neutrons in uranium-235 — 3 more neutrons. Students sometimes forget that changing proton number would change the element entirely.",
    difficulty: "warmup",
    hints: [
      "Compare the bottom-left proton numbers (Z) of the two nuclides first.",
      "Find the neutron number N = A − Z for both ²³⁸₉₂U and ²³⁵₉₂U.",
    ],
    strategy: "Compare Z first (element) and A − Z second (neutron difference)",
    guideRef: "Proton Number, Nucleon Number and Isotopes",
  },
  {
    id: "phys-nuclear-bm4-12",
    question:
      "All living organisms contain tiny amounts of natural background radioactivity taken in through food and drink. Which pair of radioactive isotopes accounts for this biological source?",
    options: [
      "Uranium-238 and thorium-232",
      "Americium-241 and technetium-99m",
      "Potassium-40 and carbon-14",
      "Plutonium-239 and cobalt-60",
    ],
    answerIndex: 2,
    explanation:
      "Living organisms absorb small natural amounts of potassium-40 and carbon-14 through food and drink. A common error is picking uranium-238 and thorium-232 (which occur in rocks and granite building materials) or synthetic isotopes like americium-241 and technetium-99m (used in smoke detectors and hospital scans).",
    difficulty: "warmup",
    hints: [
      "Think about elements naturally essential to food and living tissue (such as carbon and potassium).",
      "Eliminate synthetic medical/industrial isotopes and heavy rock-based elements.",
    ],
    strategy: "Match background isotopes to their environmental reservoirs",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm4-13",
    question:
      "A student moves a GM tube from 2 cm to 15 cm away from a radioactive source in air with no solid absorber between them. The count rate drops sharply to background level. Which radiation was the source emitting?",
    options: [
      "Alpha radiation only, because alpha particles travel only a few centimetres in air",
      "Beta radiation only, because beta particles are completely absorbed within 5 cm of air",
      "Gamma radiation only, because gamma intensity drops to zero beyond 10 cm in air",
      "Beta and gamma together, because both have shorter ranges in air than alpha particles",
    ],
    answerIndex: 0,
    explanation:
      "Alpha particles have a range of only a few centimetres in air, so moving the detector out to 15 cm stops them from reaching the GM tube. By contrast, beta particles travel up to about 1 m in air and gamma rays have effectively unlimited range in air, making both still easily detectable at 15 cm.",
    difficulty: "core",
    hints: [
      "Compare the range in air of alpha (a few cm), beta (up to ~1 m), and gamma (effectively unlimited).",
      "At 15 cm in air, which radiation can no longer reach the detector?",
    ],
    strategy: "Use range-in-air thresholds to identify radiation without solid absorbers",
    guideRef: "Types of Nuclear Radiation",
  },
  {
    id: "phys-nuclear-bm4-14",
    question:
      "A student measures the count rate of a long-lived radioactive source five consecutive times for one minute each and records 84, 79, 88, 81 and 83 counts/min. Why do these readings vary slightly?",
    options: [
      "The half-life of the source keeps lengthening and shortening from minute to minute",
      "Small room temperature fluctuations speed up and slow down nuclear decay randomly",
      "The GM tube counter is faulty because a long-lived source must give identical counts",
      "Radioactive decay is random, so individual nuclei decay at unpredictable moments",
    ],
    answerIndex: 3,
    explanation:
      "Radioactive decay is a random process — it is impossible to predict which nucleus will decay next or exactly when, so counts measured over equal intervals naturally fluctuate around an average value. Assuming the readings must be identical or blaming room temperature contradicts the random, spontaneous nature of decay.",
    difficulty: "core",
    hints: [
      "Recall the definition of 'random' in radioactive decay.",
      "Can external temperature or a constant half-life produce up-and-down scatter like 84, 79, 88, 81, 83?",
    ],
    strategy: "Recognise count-rate scatter as experimental evidence of randomness",
    guideRef: "Radioactive Decay and Nuclear Equations",
  },
  {
    id: "phys-nuclear-bm4-15",
    question:
      "A radioactive sample has a half-life of 6 hours. A student claims that because half of the nuclei decay in the first 6 hours, all of the remaining nuclei will decay in the next 6 hours so none remain at 12 hours. Why is the student wrong?",
    options: [
      "Decay slows down as the sample cools, so the second half takes 12 hours instead of 6",
      "In the second 6 hours, half of the remaining nuclei decay, leaving one quarter undecayed",
      "Only one quarter of the sample decays in the first 6 hours and another quarter in the next",
      "Radioactive samples never fall below half of their starting activity after the first half-life",
    ],
    answerIndex: 1,
    explanation:
      "Each half-life halves the CURRENT number of undecayed nuclei, not the original amount: after 6 hours 1/2 remains, and after another 6 hours half of that 1/2 decays, leaving 1/4 of the original sample. Treating decay as linear (losing a fixed 50% of the initial sample each half-life) is one of the most common half-life misconceptions.",
    difficulty: "core",
    hints: [
      "After the first 6 hours, what fraction of nuclei is left?",
      "Apply the definition of half-life again to that remaining 1/2 over the next 6 hours.",
    ],
    strategy: "Apply exponential halving to the current amount, never linear subtraction",
    guideRef: "Half-Life",
  },
  {
    id: "phys-nuclear-bm4-16",
    question:
      "When a nuclear power reactor is operating steadily at constant power output, how many neutrons released by each fission event must, on average, go on to cause another fission?",
    options: [
      "Zero neutrons, because fission continues spontaneously once the core is hot",
      "Three neutrons, so every released neutron triggers a new uranium-235 fission",
      "One neutron, so the chain reaction proceeds at a steady, controlled rate",
      "Half a neutron, so the reactor's power output remains safely below zero",
    ],
    answerIndex: 2,
    explanation:
      "In a steady controlled reactor, boron control rods absorb surplus neutrons so that on average exactly one neutron from each fission triggers the next fission, keeping the reaction rate constant. If more than one neutron per fission continued (such as all 2 or 3 neutrons), the reaction would grow rapidly and become uncontrolled.",
    difficulty: "core",
    hints: [
      "Think about what happens to the fission rate per second if each fission triggers 2 or 3 more fissions.",
      "What average number of continuing neutrons keeps the fission rate neither growing nor dying out?",
    ],
    strategy: "Balance chain-reaction neutron multiplication: <1 dies, 1 steady, >1 escalates",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm4-17",
    question:
      "At the cellular level, how does long-term exposure to ionising radiation increase a person's risk of developing cancer?",
    options: [
      "It turns stable carbon atoms inside cell membranes into radioactive uranium nuclei",
      "It blocks oxygen molecules from dissolving in blood plasma during respiration",
      "It raises core body temperature above 42 °C and permanently denatures all enzymes",
      "It ionises atoms inside living cells and damages DNA, which can trigger genetic mutations",
    ],
    answerIndex: 3,
    explanation:
      "Ionising radiation knocks electrons off atoms inside living cells, damaging DNA molecules; this can cause genetic mutations and uncontrolled cell division (cancer), while high doses cause cell death and radiation sickness. Thinking radiation works by turning body carbon into uranium or by boiling enzymes confuses biological ionisation with transmutation or thermal heating.",
    difficulty: "core",
    hints: [
      "Focus on the word 'ionising' and the molecule inside cells that controls cell division.",
      "Recall the link between DNA damage, genetic mutation and cancer risk.",
    ],
    strategy: "Trace biological hazard: ionisation → DNA damage → mutation/cancer",
    guideRef: "Uses, Dangers and Safety of Radioactivity",
  },
  {
    id: "phys-nuclear-bm4-18",
    question:
      "Alpha particles cannot penetrate the outer dead layer of human skin, yet radon gas collecting in poorly ventilated basements is a serious health hazard. Why?",
    options: [
      "Radon emits gamma rays inside basements that are far more ionising than alpha particles",
      "Inhaled radon causes internal contamination, letting intensely ionising alpha damage lung cells",
      "Basement air gives alpha particles enough energy to penetrate bone and reach internal organs",
      "Radon reacts with moisture on the skin to convert alpha radiation into penetrating beta rays",
    ],
    answerIndex: 1,
    explanation:
      "Because radon is a radioactive gas, people can breathe it directly into their lungs (internal contamination); once inside soft lung tissue with no dead-skin barrier, its intensely ionising alpha particles deposit all their energy into living cells, damaging DNA. Dismissing radon because alpha is stopped by skin forgets the crucial external vs internal hazard distinction.",
    difficulty: "core",
    hints: [
      "Notice that radon is a gas — how can it enter the human body?",
      "Compare alpha's harm outside dead skin with its high ionising power inside delicate lung tissue.",
    ],
    strategy: "Contrast external skin barrier with internal alpha contamination in lungs",
    guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
  },
  {
    id: "phys-nuclear-bm4-19",
    question:
      "In a typical nuclear fission reaction of uranium-235: ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + k ¹₀n. Using conservation of nucleon number, how many neutrons k are released?",
    options: ["3 neutrons", "2 neutrons", "1 neutron", "4 neutrons"],
    answerIndex: 0,
    explanation:
      "Total nucleon number on the left is 235 + 1 = 236. On the right, the two daughter nuclei have 141 + 92 = 233 nucleons, leaving 236 − 233 = 3 neutrons (each with A = 1, Z = 0). Proton numbers also balance: 92 + 0 = 56 + 36 + 0. A common error is forgetting to include the incoming neutron (+1) on the left-hand side, which wrongly gives 2 neutrons.",
    difficulty: "challenge",
    hints: [
      "Sum ALL nucleon numbers on the left side — do not forget the absorbed neutron (A = 1).",
      "Subtract (141 + 92) from the left-hand total to find the number of released neutrons k.",
    ],
    strategy: "Include the triggering neutron when conserving A in fission equations",
    guideRef: "Radioactive Decay and Nuclear Equations",
  },
  {
    id: "phys-nuclear-bm4-20",
    question:
      "Living wood gives a corrected carbon-14 count rate of 16 counts/min per gram of carbon. An archaeological timber beam gives 2 counts/min per gram. Taking the half-life of carbon-14 as 5 700 years, what is the estimated age of the beam?",
    options: ["11 400 years", "14 250 years", "17 100 years", "22 800 years"],
    answerIndex: 2,
    explanation:
      "Count the halvings from 16 to 2: 16 → 8 → 4 → 2, which is 3 half-lives (16 / 2 = 8 = 2³). Multiplying by the half-life of carbon-14 gives 3 × 5 700 = 17 100 years. Students often miscount the steps as 2 (11 400 years) or 4 (22 800 years) by counting the numbers listed instead of the arrows between them.",
    difficulty: "challenge",
    hints: [
      "Halve 16 repeatedly until you reach 2, counting each halving step carefully.",
      "Multiply the number of half-lives by 5 700 years.",
    ],
    strategy: "Count halving transitions (arrows), not endpoints, before multiplying by t½",
    guideRef: "Half-Life",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-nuclear-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied nuclear physics covering scattering models, nuclide structure, radiation detection, decay equations, half-life analysis and reactor components.",
    questions: [
      {
        id: "phys-nuclear-bm5-01",
        question:
          "Extension (beyond 4PH1): In the Geiger–Marsden scattering experiment, why was the zinc-sulfide detector screen mounted so that it could rotate all the way around the gold foil, including back toward the alpha source?",
        options: [
          "To keep the zinc-sulfide coating cool by moving it away from the alpha beam",
          "To detect alpha particles deflected through large angles (> 90°) and back-scattered",
          "To measure the mass of orbiting gold electrons knocked forward out of the foil",
          "To prevent gamma rays emitted by the gold foil from reaching the microscope",
        ],
        answerIndex: 1,
        explanation:
          "Rotating the zinc-sulfide screen all the way around allowed Geiger and Marsden to count scintillations at every angle, discovering that about 1 in 8 000 alpha particles were deflected through large angles (> 90°), a very few of them almost straight back (~180°). Had the screen stayed fixed behind the foil, the decisive evidence for a dense central nucleus would have been missed.",
        difficulty: "warmup",
        hints: [
          "Recall the three main observations from the Geiger–Marsden experiment.",
          "Where must the detector be positioned to spot particles bouncing nearly straight back (≈ 180°)?",
        ],
        strategy: "Connect apparatus design directly to the unexpected back-scatter observation",
        guideRef: "The Nuclear Model of the Atom",
      },
      {
        id: "phys-nuclear-bm5-02",
        question:
          "If a scale model of an atom were built with its nucleus represented by a marble of diameter 1 cm, approximately how wide would the entire atom be?",
        options: ["10 cm", "1 m", "10 m", "100 m"],
        answerIndex: 3,
        explanation:
          "Because an atom (≈ 10⁻¹⁰ m) is roughly 10 000 times wider than its nucleus (≈ 10⁻¹⁴ m), scaling a 1 cm nucleus up by 10 000 gives 10 000 cm = 100 m — about the length of a football pitch. Choosing 1 m or 10 m underestimates the huge ratio of empty space inside an atom by factors of 100 or 10.",
        difficulty: "core",
        hints: [
          "Recall the ratio of atomic diameter (≈ 10⁻¹⁰ m) to nuclear diameter (≈ 10⁻¹⁴ m).",
          "Multiply 1 cm by 10 000, then convert centimetres into metres (100 cm = 1 m).",
        ],
        strategy: "Scale the 10⁴ atomic-to-nuclear ratio and convert cm to m cleanly",
        guideRef: "The Nuclear Model of the Atom",
      },
      {
        id: "phys-nuclear-bm5-03",
        question:
          "Which pair of hypothetical nuclides represents two isotopes of the same chemical element?",
        options: [
          "¹²₆X and ¹⁴₆Y",
          "¹⁴₆X and ¹⁴₇Y",
          "¹⁴₆X and ¹⁶₈Y",
          "²³⁵₉₂X and ²³⁹₉₄Y",
        ],
        answerIndex: 0,
        explanation:
          "Isotopes have the exact same proton number Z (bottom-left subscript) and different nucleon numbers A (top-left superscript); ¹²₆X and ¹⁴₆Y both have Z = 6, with 6 and 8 neutrons respectively. A very common trap is selecting ¹⁴₆X and ¹⁴₇Y (same A, different Z) or ¹⁴₆X and ¹⁶₈Y (same neutron count 8, different Z), neither of which are the same element.",
        difficulty: "core",
        hints: [
          "Which number in nuclide notation defines the chemical element — the top number A or the bottom number Z?",
          "Look for the pair with identical bottom-left subscripts and different top-left superscripts.",
        ],
        strategy: "Check isotopes using the rule: same bottom Z, different top A",
        guideRef: "Proton Number, Nucleon Number and Isotopes",
      },
      {
        id: "phys-nuclear-bm5-04",
        question:
          "Why are carbon-14 (¹⁴₆C) and nitrogen-14 (¹⁴₇N) NOT isotopes of the same element, even though both have a nucleon number of 14?",
        options: [
          "Carbon-14 is radioactive whereas isotopes of the same element must both be stable",
          "Carbon-14 contains fewer orbiting electrons than protons in a neutral atom",
          "They have different proton numbers (6 vs 7), so they are atoms of different elements",
          "They have the same neutron number, whereas isotopes must have identical nucleon counts",
        ],
        answerIndex: 2,
        explanation:
          "Element identity is defined strictly by proton number Z. Because ¹⁴₆C has 6 protons and ¹⁴₇N has 7 protons, they are different elements despite sharing the same nucleon number A = 14. Assuming equal mass numbers imply isotopes is a classic syllabus confusion.",
        difficulty: "core",
        hints: [
          "Compare the proton numbers of ¹⁴₆C and ¹⁴₇N.",
          "Recall the two conditions in the definition of isotopes: same Z, different A (and different N).",
        ],
        strategy: "Test definitions against Z first before looking at A",
        guideRef: "Proton Number, Nucleon Number and Isotopes",
      },
      {
        id: "phys-nuclear-bm5-05",
        question:
          "A narrow beam of alpha, beta and gamma radiation enters a uniform magnetic field at right angles, and the alpha particles curve upward. How do the beta particles and gamma rays behave inside the same magnetic field?",
        options: [
          "Beta particles curve downward in the opposite direction, while gamma rays travel straight on",
          "Beta particles also curve upward with alpha, while gamma rays curve downward in opposition",
          "Gamma rays curve downward in the opposite direction, while beta particles travel straight on",
          "Both beta particles and gamma rays travel straight on because magnetic fields deflect only alpha",
        ],
        answerIndex: 0,
        explanation:
          "Magnetic fields deflect moving charged particles, with opposite charges curving in opposite directions. Because beta-minus particles carry negative charge (−1) opposite to alpha's positive charge (+2), beta curves downward while uncharged gamma rays (charge 0) experience zero magnetic force and pass straight through. Claiming beta bends the same way as alpha ignores their opposite charges.",
        difficulty: "core",
        hints: [
          "Compare the signs of the charges on alpha (+2), beta (−1) and gamma (0).",
          "In a magnetic field, opposite charges deflect in opposite directions while uncharged waves are unaffected.",
        ],
        strategy: "Use opposite charge signs to predict opposite magnetic deflection",
        guideRef: "Types of Nuclear Radiation",
      },
      {
        id: "phys-nuclear-bm5-06",
        question:
          "During a laboratory measurement, 7 200 unstable nuclei in a radioactive sample decay over a period of 2 minutes. What is the average activity of the sample in becquerels (Bq)?",
        options: ["3 600 Bq", "1 440 Bq", "120 Bq", "60 Bq"],
        answerIndex: 3,
        explanation:
          "Activity in becquerels equals decays per SECOND. First convert 2 minutes into 2 × 60 = 120 seconds, then divide: 7 200 / 120 = 60 Bq. The classic exam error is dividing 7 200 by 2 minutes to obtain 3 600 counts/min and mistakenly attaching the unit Bq.",
        difficulty: "core",
        hints: [
          "Recall that 1 Bq means 1 decay per SECOND, not per minute.",
          "Convert 2 minutes to seconds before dividing the total number of decays by the time.",
        ],
        strategy: "Convert time to seconds before computing activity in Bq",
        guideRef: "Types of Nuclear Radiation",
      },
      {
        id: "phys-nuclear-bm5-07",
        question:
          "A student tests an unknown source with absorbers where the background count rate is 20 counts/min. Readings are: no absorber = 620 counts/min; paper = 420 counts/min; 5 mm aluminium = 170 counts/min; 5 cm lead = 45 counts/min. Which radiations does the source emit?",
        options: [
          "Alpha and beta only",
          "Alpha, beta and gamma",
          "Beta and gamma only",
          "Alpha and gamma only",
        ],
        answerIndex: 1,
        explanation:
          "Paper reduces the count rate from 620 to 420 (a drop of 200), proving alpha is present. Adding 5 mm aluminium reduces it further from 420 to 170 (a drop of 250), proving beta is present. Because 170 counts/min is still 150 above the 20 counts/min background and thick lead reduces it sharply to 45, gamma is also present — all three types. Ignoring the background level often leads students to misread the post-aluminium reading.",
        difficulty: "core",
        hints: [
          "Check each absorber in turn: did paper cause a big drop? Did aluminium cause a second big drop?",
          "Compare the post-aluminium count rate (170 counts/min) with the 20 counts/min background to see if radiation still gets through.",
        ],
        strategy: "Diagnose alpha (paper drop), beta (aluminium drop) and gamma (above background after Al)",
        guideRef: "Types of Nuclear Radiation",
      },
      {
        id: "phys-nuclear-bm5-08",
        question:
          "Why does alpha radiation have a much shorter range in air (only a few centimetres) than beta or gamma radiation?",
        options: [
          "Alpha particles decay into harmless helium gas within milliseconds of leaving the nucleus",
          "Alpha particles carry zero electric charge, so air molecules immediately reflect them backward",
          "Alpha particles are strongly ionising, losing all their kinetic energy over a short path in air",
          "Alpha particles travel at the speed of light and quickly spread out by the inverse-square law",
        ],
        answerIndex: 2,
        explanation:
          "With a large relative mass (4) and double positive charge (+2), alpha particles strip electrons from many air molecules per centimetre (very high ionising ability), transferring all their kinetic energy rapidly and stopping within a few centimetres. Confusing short range with radioactive decay of the alpha particle itself is a common misconception.",
        difficulty: "core",
        hints: [
          "Link alpha's very high ionising ability to how quickly it loses kinetic energy in collisions.",
          "Each ionisation event removes energy from the moving alpha particle.",
        ],
        strategy: "Relate strong ionisation directly to rapid energy loss and short range",
        guideRef: "Types of Nuclear Radiation",
      },
      {
        id: "phys-nuclear-bm5-09",
        question:
          "Tritium decays according to the balanced nuclear equation: ³₁H → ³₂He + X. Using conservation of nucleon and proton numbers, identify particle X.",
        options: [
          "An alpha particle (⁴₂He)",
          "A free neutron (¹₀n)",
          "A gamma photon (γ)",
          "A beta-minus particle (⁰₋₁e)",
        ],
        answerIndex: 3,
        explanation:
          "Conserving nucleon number gives A(X) = 3 − 3 = 0, and conserving proton number gives Z(X) = 1 − 2 = −1. A particle with A = 0 and Z = −1 is a beta-minus particle (⁰₋₁e), formed as a neutron converts to a proton. Choosing a gamma photon ignores that Z increased from 1 to 2, which requires a −1 charge to balance.",
        difficulty: "core",
        hints: [
          "Find the missing top number A and bottom number Z needed to make both sides equal.",
          "Which radiation has nucleon number 0 and charge −1?",
        ],
        strategy: "Solve A and Z algebraically to identify the emitted particle",
        guideRef: "Radioactive Decay and Nuclear Equations",
      },
      {
        id: "phys-nuclear-bm5-10",
        question:
          "An unknown parent nuclide undergoes beta-minus decay to produce calcium-40 (⁴⁰₂₀Ca). What were the nucleon number A and proton number Z of the parent nuclide?",
        options: [
          "A = 40 and Z = 19",
          "A = 40 and Z = 21",
          "A = 39 and Z = 19",
          "A = 44 and Z = 22",
        ],
        answerIndex: 0,
        explanation:
          "Write ᴬᴢX → ⁴⁰₂₀Ca + ⁰₋₁e. Conserving nucleon number gives A = 40 + 0 = 40, and conserving proton number gives Z = 20 + (−1) = 19 (potassium-40). The classic mistake is adding 1 to Z to get 21 — forgetting that beta-minus emission INCREASES Z from parent to daughter, so the parent had one fewer proton.",
        difficulty: "core",
        hints: [
          "Put the unknown parent on the left and both ⁴⁰₂₀Ca and ⁰₋₁e on the right.",
          "Remember that Z(left) = 20 + (−1), not 20 + 1.",
        ],
        strategy: "Balance reverse beta-minus carefully using Z(parent) = Z(daughter) − 1",
        guideRef: "Radioactive Decay and Nuclear Equations",
      },
      {
        id: "phys-nuclear-bm5-11",
        question:
          "When determining half-life from a decay graph of corrected count rate against time, why should a student draw a smooth best-fit curve through the plotted points rather than joining adjacent points with straight lines?",
        options: [
          "Straight line segments cannot show a decreasing count rate on a time graph",
          "Joining points with straight lines automatically adds background radiation back in",
          "Random decay causes readings to scatter, and a smooth curve averages out that scatter",
          "A smooth curve forces the half-life to change smoothly as the sample decays away",
        ],
        answerIndex: 2,
        explanation:
          "Because radioactive decay is random, experimental count-rate readings naturally scatter above and below the true exponential trend; drawing a smooth best-fit curve averages out random fluctuations so halving intervals can be read reliably. Thinking half-life changes over time is a key misconception — half-life stays constant.",
        difficulty: "core",
        hints: [
          "Why do real GM-tube measurements not fall perfectly onto a mathematical curve?",
          "Think about what a best-fit curve does to random experimental scatter.",
        ],
        strategy: "Link random decay scatter to the need for a smooth best-fit curve",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm5-12",
        question:
          "A hospital receives a radioactive isotope with an initial activity of 4 800 MBq and a half-life of 6 hours. After how many hours will its activity have fallen to 300 MBq?",
        options: ["18 hours", "24 hours", "30 hours", "96 hours"],
        answerIndex: 1,
        explanation:
          "Find the ratio of activities: 4 800 / 300 = 16 = 2⁴, meaning 4 half-lives have elapsed (4 800 → 2 400 → 1 200 → 600 → 300). Multiplying by the 6-hour half-life gives 4 × 6 = 24 hours. A common trap is multiplying 16 × 6 = 96 hours without converting 16 into a power of 2, or miscounting as 3 half-lives (18 hours).",
        difficulty: "challenge",
        hints: [
          "Divide 4 800 by 300, or halve 4 800 repeatedly until you reach 300.",
          "Express the reduction factor (16) as a power of 2 to find the number of half-lives.",
          "Multiply the number of half-lives by 6 hours.",
        ],
        strategy: "Convert activity ratio into 2ⁿ before multiplying n by t½",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm5-13",
        question:
          "A radioactive isotope has a half-life of 3 days. What fraction of the original unstable nuclei has DECAYED after 9 days?",
        options: ["7/8", "1/8", "3/4", "1/3"],
        answerIndex: 0,
        explanation:
          "In 9 days, 9 / 3 = 3 half-lives pass, so the fraction REMAINING undecayed is (1/2)³ = 1/8. The fraction that has DECAYED is therefore 1 − 1/8 = 7/8. The classic exam trap is stopping at 1/8, which answers 'fraction remaining' instead of 'fraction decayed'.",
        difficulty: "challenge",
        hints: [
          "First find how many 3-day half-lives occur in 9 days and compute the fraction remaining: (1/2)ⁿ.",
          "Read the wording carefully: the question asks for the fraction DECAYED, not remaining.",
          "Subtract the remaining fraction from 1.",
        ],
        strategy: "Check remaining vs decayed: decayed fraction = 1 − (1/2)ⁿ",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm5-14",
        question:
          "How does smoke entering an americium-241 smoke detector trigger the alarm?",
        options: [
          "Smoke particles become radioactive and emit gamma rays to a detector circuit",
          "Smoke heats the americium-241 source until it speeds up its alpha decay rate",
          "Smoke blocks light from reaching a photographic film strip inside the alarm",
          "Smoke particles disrupt the small ionisation current maintained in air by alpha particles",
        ],
        answerIndex: 3,
        explanation:
          "Alpha particles from americium-241 continuously ionise the air between two electrodes, allowing a tiny steady current to flow; when smoke enters the chamber, smoke particles absorb alpha particles and ions, reducing this current and triggering the alarm. Thinking smoke speeds up radioactive decay contradicts spontaneous decay.",
        difficulty: "core",
        hints: [
          "Recall what strongly ionising alpha particles do to the air between the two electrodes.",
          "Think about what happens to that tiny current when smoke particles enter the gap.",
        ],
        strategy: "Trace smoke detection: alpha ionises air → steady current → smoke drops current",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm5-15",
        question:
          "What is the primary role of the coolant circulating through the core of a nuclear fission power reactor?",
        options: [
          "To absorb excess neutrons so the chain reaction stays at a steady rate",
          "To block escaping gamma rays from reaching workers outside the reactor",
          "To carry heat away from the core to boil water into steam for a turbine",
          "To provide hydrogen nuclei that fuse with uranium inside the fuel rods",
        ],
        answerIndex: 2,
        explanation:
          "The coolant transfers thermal energy away from the hot reactor core to a heat exchanger where it boils water into high-pressure steam; the steam spins a turbine connected to an electrical generator. Confusing the coolant with boron control rods (absorbing neutrons) or concrete shielding (blocking gamma) mixes up distinct reactor subsystems.",
        difficulty: "core",
        hints: [
          "Follow the power-station energy chain from hot reactor core to spinning turbine.",
          "Think of how heat gets from the fuel rods to the water that turns into steam.",
        ],
        strategy: "Match coolant to heat transfer → steam → turbine → generator",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm5-16",
        question:
          "In a nuclear fusion reaction used in experimental fusion reactors: ²₁H + ³₁H → ⁴₂He + X. Using conservation of nucleon and proton numbers, what is particle X?",
        options: [
          "A proton (¹₁p)",
          "A neutron (¹₀n)",
          "A beta-minus particle (⁰₋₁e)",
          "An alpha particle (⁴₂He)",
        ],
        answerIndex: 1,
        explanation:
          "Conserving nucleon number gives A(X) = (2 + 3) − 4 = 1, and conserving proton number gives Z(X) = (1 + 1) − 2 = 0. A nucleon with A = 1 and Z = 0 is a neutron (¹₀n). Choosing a proton (¹₁p) violates proton conservation because the left side totals Z = 2, which is already fully accounted for by ⁴₂He.",
        difficulty: "core",
        hints: [
          "Sum A on the left (2 + 3) and subtract 4 to get A for particle X.",
          "Sum Z on the left (1 + 1) and subtract 2 to get Z for particle X.",
        ],
        strategy: "Conserve both A and Z to identify unknown products in fusion equations",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm5-17",
        question:
          "Why is the core of a nuclear fission power reactor enclosed within thick walls of concrete?",
        options: [
          "Concrete reflects fast neutrons back into the fuel rods to double the reactor power",
          "Concrete acts as the coolant that boils water into steam to drive the generator",
          "Concrete slows down beta particles so they convert into harmless heat inside the core",
          "Concrete absorbs escaping gamma rays and neutrons to protect workers from radiation",
        ],
        answerIndex: 3,
        explanation:
          "Gamma radiation and neutrons emitted inside the core are highly penetrating, so several metres of thick concrete shielding surround the reactor to absorb escaping radiation and keep workers safe. Confusing biological shielding with the coolant or moderator mixes up safety barriers with core thermal/neutron systems.",
        difficulty: "core",
        hints: [
          "Recall which material is listed alongside thick lead for stopping penetrating gamma radiation.",
          "Think about the main safety hazard immediately outside an operating reactor core.",
        ],
        strategy: "Match thick concrete shielding to absorbing penetrating escaping radiation",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm5-18",
        question:
          "Nuclear fission splits heavy nuclei whereas nuclear fusion joins light nuclei. Why do BOTH processes release enormous amounts of energy?",
        options: [
          "In both reactions the products have less mass than the starting nuclei, converted via E = mc²",
          "In both reactions the products have greater mass than the starting nuclei, creating extra heat",
          "Both reactions burn oxygen gas rapidly inside the nucleus to release chemical energy",
          "Both reactions destroy protons completely so that nucleon number drops to zero",
        ],
        answerIndex: 0,
        explanation:
          "In both fission and fusion, the total mass of the resulting product nuclei and particles is slightly less than the total mass of the starting nuclei; this 'lost' mass is converted into vast energy according to E = mc². Thinking products gain mass or that nucleon number disappears contradicts mass-energy equivalence and nucleon conservation.",
        difficulty: "core",
        hints: [
          "Compare the total mass before the reaction with the total mass afterwards.",
          "Recall Einstein's mass-energy equation E = mc².",
        ],
        strategy: "Link energy release in both fission and fusion to mass loss (E = mc²)",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm5-19",
        question:
          "A hospital needs an injected radioactive tracer for an organ scan lasting 1 hour. Four isotopes are considered: P (alpha, 6 hours), Q (gamma, 6 hours), R (gamma, 30 years), and S (gamma, 15 seconds). Which candidate is suitable?",
        options: [
          "Candidate P — alpha stays inside the organ and 6 hours limits patient dose",
          "Candidate Q — gamma escapes to the camera with low ionisation, and 6 hours suits scanning",
          "Candidate R — gamma escapes to the camera and 30 years keeps count rate steady",
          "Candidate S — gamma escapes to the camera and 15 seconds gives zero radiation dose",
        ],
        answerIndex: 1,
        explanation:
          "An injected tracer must emit gamma (escapes the body to an external gamma camera while causing minimal ionisation, never alpha) and have a short half-life of hours (long enough to prepare, circulate and scan, yet decaying rapidly afterwards to minimise dose). Candidate R lingers in the patient for decades, while Candidate S decays away before the scan can even begin.",
        difficulty: "challenge",
        hints: [
          "First eliminate any radiation type that cannot leave the body and strongly ionises internal tissue.",
          "Compare each remaining half-life against the 1-hour scan time: reject both 'far too short' and 'far too long'.",
        ],
        strategy: "Filter medical tracers by two criteria: gamma emission AND half-life of hours",
        guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
      },
      {
        id: "phys-nuclear-bm5-20",
        question:
          "While preparing an isotope, a technician accidentally spills a drop of radioactive liquid onto their lab coat, while a colleague stands 2 m away observing without shielding. Which statement correctly classifies their hazards?",
        options: [
          "Both the technician and the colleague have suffered permanent internal contamination",
          "The technician's coat is only irradiated, while the colleague is contaminated through the air",
          "The technician's coat is contaminated with radioactive atoms, while the colleague is irradiated",
          "Neither person is at risk because liquid isotopes cannot emit ionising radiation",
        ],
        answerIndex: 2,
        explanation:
          "Radioactive liquid physically transferred onto the lab coat is contamination — radioactive atoms remain on the fabric and keep emitting radiation until removed or decayed. The colleague 2 m away is merely exposed to radiation from an external source (irradiation), which stops immediately once they step away or shield the source.",
        difficulty: "challenge",
        hints: [
          "Ask who actually has radioactive atoms on them and who is only receiving rays from a distance.",
          "Match 'radioactive atoms present on an object' to contamination, and 'external exposure only' to irradiation.",
        ],
        strategy: "Test whether radioactive atoms transferred physically to classify contamination",
        guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
      },
    ],
  },
  {
    id: "phys-nuclear-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Higher-tier nuclear physics challenge featuring multi-step decay chains, background-corrected half-life tables, inverse-square intensity, fission-fusion comparisons and medical safety.",
    questions: [
      {
        id: "phys-nuclear-bm6-01",
        question:
          "Extension (beyond 4PH1): In the Rutherford alpha-scattering experiment, why could the gold atoms' orbiting electrons NOT account for the large-angle deflections of incoming alpha particles?",
        options: [
          "Electrons carry no electric charge, so they exert zero electrostatic force on alpha particles",
          "Electrons sit tightly packed inside the gold nucleus where alpha particles cannot reach them",
          "Alpha particles (mass 4) are vastly heavier than electrons (~1/2000), so electrons barely deflect them",
          "Electrons move in the same direction as the alpha beam, cancelling out every collision",
        ],
        answerIndex: 2,
        explanation:
          "An alpha particle has a relative mass of 4 whereas an electron has a relative mass of only ~1/2000 (about 8 000 times lighter), so colliding with orbiting electrons barely alters a fast alpha particle's path — just as a bowling ball is hardly deflected by ping-pong balls. Only a dense, massive, positively charged nucleus can scatter alphas through large angles.",
        difficulty: "challenge",
        hints: [
          "Compare the relative mass of an alpha particle (4) with that of an electron (~1/2000).",
          "Think about what happens when a very heavy fast object encounters a tiny, lightweight particle.",
        ],
        strategy: "Compare alpha and electron relative masses to rule out electron scattering",
        guideRef: "The Nuclear Model of the Atom",
      },
      {
        id: "phys-nuclear-bm6-02",
        question:
          "Two alpha particles travel toward a gold nucleus at the same speed: Particle X passes much closer to the nucleus than Particle Y. How do their deflection angles compare?",
        options: [
          "Particle X deflects through a larger angle because the repulsive Coulomb force is stronger closer in",
          "Particle Y deflects through a larger angle because it spends more time near orbiting electrons",
          "Both particles deflect through the exact same angle because they carry the same +2 charge",
          "Particle X passes straight through undeflected while Particle Y bounces almost straight back",
        ],
        answerIndex: 0,
        explanation:
          "The repulsive electrostatic (Coulomb) force between the positive gold nucleus and a positive alpha particle increases dramatically as separation decreases. Therefore Particle X, passing closer to the nucleus, experiences a much stronger repulsive force and deflects through a larger angle than Particle Y. Assuming equal charge gives equal deflection ignores the dependence on distance.",
        difficulty: "core",
        hints: [
          "How does the strength of electrostatic repulsion change when two positive charges get closer together?",
          "A stronger sideways or backward repulsive force causes a greater change in direction.",
        ],
        strategy: "Link closer approach to stronger Coulomb repulsion and larger deflection",
        guideRef: "The Nuclear Model of the Atom",
      },
      {
        id: "phys-nuclear-bm6-03",
        question:
          "Which two of the following nuclides contain the exact same number of neutrons: ¹⁴₆C, ¹⁴₇N, ¹⁶₈O and ¹⁹₉F?",
        options: [
          "¹⁴₆C and ¹⁴₇N",
          "¹⁴₇N and ¹⁶₈O",
          "¹⁶₈O and ¹⁹₉F",
          "¹⁴₆C and ¹⁶₈O",
        ],
        answerIndex: 3,
        explanation:
          "Use neutron number N = A − Z for each nuclide: ¹⁴₆C has 14 − 6 = 8 neutrons; ¹⁴₇N has 14 − 7 = 7 neutrons; ¹⁶₈O has 16 − 8 = 8 neutrons; ¹⁹₉F has 19 − 9 = 10 neutrons. Thus ¹⁴₆C and ¹⁶₈O both have 8 neutrons. Students often grab ¹⁴₆C and ¹⁴₇N without subtracting because both show the top number 14.",
        difficulty: "core",
        hints: [
          "Calculate N = A − Z separately for all four nuclides.",
          "Do not assume that sharing the same nucleon number A means sharing the same neutron count.",
        ],
        strategy: "Compute N = A − Z explicitly for every candidate before matching",
        guideRef: "Proton Number, Nucleon Number and Isotopes",
      },
      {
        id: "phys-nuclear-bm6-04",
        question:
          "A mixed beam of alpha and beta particles enters a uniform electric field at right angles to the field lines. Why do beta particles curve in the opposite direction AND bend more sharply than alpha particles?",
        options: [
          "Beta particles have greater charge than alpha particles and travel more slowly through the field",
          "Beta particles have opposite charge (−1 vs +2) and a tiny mass (~1/2000 vs 4), so they accelerate more",
          "Beta particles are electromagnetic waves that refract strongly whenever they enter an electric field",
          "Beta particles lose all their charge midway through the plates while alpha particles gain electrons",
        ],
        answerIndex: 1,
        explanation:
          "Opposite charge signs (−1 for beta vs +2 for alpha) make them deflect toward opposite plates. Although alpha has twice the charge magnitude, beta's mass (~1/2000) is roughly 8 000 times smaller than alpha's mass (4), so beta experiences a vastly greater acceleration and curves much more sharply. Many students wrongly assume alpha curves more because its +2 charge is larger.",
        difficulty: "challenge",
        hints: [
          "First explain opposite directions using the charge signs of alpha (+2) and beta (−1).",
          "Next compare their relative masses (4 vs ~1/2000): which particle is far easier to deflect?",
        ],
        strategy: "Combine charge sign (direction) with charge-to-mass ratio (curvature)",
        guideRef: "Types of Nuclear Radiation",
      },
      {
        id: "phys-nuclear-bm6-05",
        question:
          "An engineer inspects an unlabelled radioactive capsule in a room where background is 30 counts/min. With nothing in the way the detector reads 530 counts/min; inserting thin card drops it to 230 counts/min; adding a 4 mm aluminium plate leaves it at 230 counts/min; placing a thick lead block lowers it to 50 counts/min. Which radiations leave the capsule?",
        options: [
          "Alpha and beta only",
          "Beta and gamma only",
          "Alpha, beta and gamma",
          "Alpha and gamma only",
        ],
        answerIndex: 3,
        explanation:
          "Thin card cuts the count rate by 300 counts/min (530 → 230), proving alpha is present. Adding 4 mm aluminium causes zero further drop (230 → 230), proving NO beta radiation is emitted. Because 230 counts/min is still 200 above the 30 counts/min background and thick lead cuts it to 50, gamma is also present — alpha and gamma only. Assuming every source that drops with card and lead also contains beta overlooks the unchanged aluminium reading.",
        difficulty: "challenge",
        hints: [
          "Check each absorber step separately: card drops 530 to 230; what does aluminium change?",
          "If aluminium causes zero drop, can beta radiation be present?",
          "Compare 230 counts/min with the 30 counts/min background, and note the drop caused by thick lead.",
        ],
        strategy: "Require an actual drop across each specific absorber before claiming that radiation",
        guideRef: "Types of Nuclear Radiation",
      },
      {
        id: "phys-nuclear-bm6-06",
        question:
          "A point gamma source produces a corrected count rate of 720 counts/s at a distance of 1.0 m. Using the inverse-square law for gamma intensity (intensity ∝ 1/d²), what corrected count rate is expected at a distance of 3.0 m?",
        options: ["80 counts/s", "240 counts/s", "180 counts/s", "90 counts/s"],
        answerIndex: 0,
        explanation:
          "Tripling the distance from 1.0 m to 3.0 m multiplies d by 3, so by the inverse-square law intensity falls by a factor of 3² = 9: 720 / 9 = 80 counts/s. The most common error is dividing linearly by 3 (giving 240 counts/s) instead of squaring the distance factor.",
        difficulty: "challenge",
        hints: [
          "Find the factor by which the distance d increases from 1.0 m to 3.0 m.",
          "Because intensity ∝ 1/d², square that distance factor before dividing 720 counts/s.",
        ],
        strategy: "Square the distance multiplier when applying inverse-square attenuation",
        guideRef: "Types of Nuclear Radiation",
      },
      {
        id: "phys-nuclear-bm6-07",
        question:
          "A nucleus of uranium-238 (²³⁸₉₂U) undergoes 1 alpha decay followed by 2 beta-minus decays. How does the final nuclide compare with the original uranium-238?",
        options: [
          "It is a different element with proton number 90 and nucleon number 234",
          "It is an identical nucleus of uranium-238 with both A and Z unchanged",
          "It is a lighter isotope of uranium (²³⁴₉₂U) with the same proton number 92",
          "It is a heavier element with proton number 94 and nucleon number 234",
        ],
        answerIndex: 2,
        explanation:
          "The alpha decay changes A by −4 (238 → 234) and Z by −2 (92 → 90). Each of the two beta-minus decays leaves A unchanged and increases Z by +1 (90 → 91 → 92). The product is ²³⁴₉₂U — the same element (Z = 92) with 4 fewer neutrons, so a lighter isotope of uranium. Forgetting that 1 alpha (−2) and 2 beta-minus (+2) cancel in Z is a frequent slip.",
        difficulty: "challenge",
        hints: [
          "Track A step by step: −4 for alpha, then +0 and +0 for the two beta-minus decays.",
          "Track Z step by step: −2 for alpha, then +1 and +1 for the two beta-minus decays.",
          "Compare the final Z with the original Z = 92 to decide whether it is the same element.",
        ],
        strategy: "Recognise 1 α + 2 β⁻ returns to the original Z (lighter isotope)",
        guideRef: "Radioactive Decay and Nuclear Equations",
      },
      {
        id: "phys-nuclear-bm6-08",
        question:
          "Thorium-232 (²³²₉₀Th) decays through a sequence of alpha and beta-minus emissions to form radon-220 (²²⁰₈₆Rn). How many alpha particles and how many beta-minus particles are emitted in total?",
        options: [
          "3 alpha particles and 4 beta-minus particles",
          "3 alpha particles and 2 beta-minus particles",
          "2 alpha particles and 2 beta-minus particles",
          "4 alpha particles and 2 beta-minus particles",
        ],
        answerIndex: 1,
        explanation:
          "Only alpha decay changes nucleon number A (by −4 each): ΔA = 232 − 220 = 12, so 12 / 4 = 3 alpha particles are emitted. Those 3 alphas alone would reduce Z from 90 to 90 − 6 = 84. Because the final Z is 86 (2 higher than 84), exactly 2 beta-minus decays (+1 each) must also occur. Check: 220 + 3(4) = 232 and 86 + 3(2) + 2(−1) = 90.",
        difficulty: "challenge",
        hints: [
          "Find the number of alpha decays FIRST using ΔA / 4, since beta-minus does not change A.",
          "Calculate what Z would be after those alpha decays alone.",
          "Compare that intermediate Z with 86 to find how many beta-minus decays (+1 each) are needed.",
        ],
        strategy: "Solve alpha count from ΔA first, then beta count from remaining ΔZ",
        guideRef: "Radioactive Decay and Nuclear Equations",
      },
      {
        id: "phys-nuclear-bm6-09",
        question:
          "In another fission pathway for uranium-235: ²³⁵₉₂U + ¹₀n → ¹⁴⁴₅₆Ba + ᴬᴢKr + 2 ¹₀n. What are the nucleon number A and proton number Z of the krypton daughter nucleus?",
        options: [
          "A = 90 and Z = 36",
          "A = 91 and Z = 36",
          "A = 92 and Z = 36",
          "A = 90 and Z = 35",
        ],
        answerIndex: 0,
        explanation:
          "Conserve nucleon number: 235 + 1 = 144 + A + 2(1), so 236 = 146 + A → A = 90. Conserve proton number: 92 + 0 = 56 + Z + 2(0), so Z = 92 − 56 = 36. Students commonly forget to multiply the released neutron's nucleon number by 2 (getting A = 91) or omit the absorbed neutron on the left (getting A = 89).",
        difficulty: "challenge",
        hints: [
          "Total A on the left is 235 + 1 = 236.",
          "Total A on the right is 144 + A + 2 (remembering the coefficient 2 in front of ¹₀n).",
          "Solve for Z using 92 = 56 + Z.",
        ],
        strategy: "Account for neutron coefficients on BOTH sides when balancing fission",
        guideRef: "Radioactive Decay and Nuclear Equations",
      },
      {
        id: "phys-nuclear-bm6-10",
        question:
          "A nucleus of radon-220 (²²⁰₈₆Rn) undergoes 2 alpha decays followed by 1 beta-minus decay. What are the nucleon number A and proton number Z of the resulting nucleus?",
        options: [
          "A = 212 and Z = 81",
          "A = 216 and Z = 83",
          "A = 212 and Z = 82",
          "A = 212 and Z = 83",
        ],
        answerIndex: 3,
        explanation:
          "Two alpha decays reduce A by 2 × 4 = 8 (220 − 8 = 212) and reduce Z by 2 × 2 = 4 (86 − 4 = 82). The subsequent beta-minus decay keeps A at 212 and increases Z by 1 (82 + 1 = 83). Subtracting 1 for beta-minus instead of adding 1 wrongly gives Z = 81, while forgetting the beta step leaves Z = 82.",
        difficulty: "challenge",
        hints: [
          "Apply 2 alpha decays first: subtract 8 from A and 4 from Z.",
          "Then apply 1 beta-minus decay: keep A unchanged and add 1 to Z.",
        ],
        strategy: "Apply sequential decay deltas cleanly: α (−4, −2), β⁻ (0, +1)",
        guideRef: "Radioactive Decay and Nuclear Equations",
      },
      {
        id: "phys-nuclear-bm6-11",
        question:
          "A Geiger counter records uncorrected count rates near a source at 4-minute intervals: t = 0 min: 350; t = 4 min: 190; t = 8 min: 110; t = 12 min: 70; t = 16 min: 50 counts/min. Hours later the reading settles at 30 counts/min. What is the half-life of the source?",
        options: ["2 minutes", "4 minutes", "6 minutes", "8 minutes"],
        answerIndex: 1,
        explanation:
          "The steady reading of 30 counts/min hours later is the background count rate. Subtracting 30 from every reading gives corrected count rates of 320 (t = 0), 160 (t = 4), 80 (t = 8), 40 (t = 12), and 20 (t = 16) counts/min — halving cleanly every 4 minutes. Reading the uncorrected table directly (350 → 190) hides the exact halving interval because background has not been removed.",
        difficulty: "challenge",
        hints: [
          "Identify the background count rate from the steady level reached hours later (30 counts/min).",
          "Subtract 30 from each recorded reading to build the corrected count-rate table.",
          "Check the time interval required for the corrected count rate to halve at each step.",
        ],
        strategy: "Use the long-time asymptote as background before reading a decay table",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm6-12",
        question:
          "On the same corrected decay graph, Isotope X starts at 800 Bq and falls to 200 Bq after 10 minutes, while Isotope Y starts at 400 Bq and falls to 200 Bq after 10 minutes. How do their half-lives compare?",
        options: [
          "Both isotopes have the exact same half-life of 10 minutes because both reach 200 Bq together",
          "Isotope X has a half-life of 10 minutes, which is twice the 5-minute half-life of Isotope Y",
          "Isotope Y has a half-life of 10 minutes, which is twice the 5-minute half-life of Isotope X",
          "Isotope X has a half-life of 2.5 minutes and Isotope Y has a half-life of 5 minutes",
        ],
        answerIndex: 2,
        explanation:
          "Isotope X drops from 800 to 200 Bq — two halvings (800 → 400 → 200) in 10 minutes — so its half-life is 10 / 2 = 5 minutes. Isotope Y drops from 400 to 200 Bq — one halving in 10 minutes — so its half-life is 10 minutes, twice that of X. A classic graph trap is assuming two curves crossing at the same point (10 min, 200 Bq) share the same half-life.",
        difficulty: "challenge",
        hints: [
          "Count how many times Isotope X's activity halves between 800 Bq and 200 Bq in 10 minutes.",
          "Count how many times Isotope Y's activity halves between 400 Bq and 200 Bq in 10 minutes.",
          "Divide 10 minutes by each isotope's number of half-lives and compare.",
        ],
        strategy: "Compute each curve's halving count separately — curve crossings do not mean equal t½",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm6-13",
        question:
          "A sealed 16 g solid block of a pure radioactive isotope has a half-life of 10 days. After 20 days, what mass of the original isotope remains undecayed, and what has happened to the rest?",
        options: [
          "4 g of the original isotope remains, and the other 12 g has vanished into empty space",
          "8 g of the original isotope remains, and the other 8 g has turned into daughter nuclei",
          "2 g of the original isotope remains, and the other 14 g has evaporated as gamma rays",
          "4 g of the original isotope remains, and the other 12 g has decayed into daughter nuclei",
        ],
        answerIndex: 3,
        explanation:
          "In 20 days, 20 / 10 = 2 half-lives pass, leaving 16 × (1/2)² = 4 g of the original isotope. The remaining 12 g does not vanish — those unstable nuclei have transmuted into daughter nuclei inside the sealed block. Students often assume the entire block loses 75% of its physical mass, forgetting that decay produces daughter atoms of nearly the same mass.",
        difficulty: "challenge",
        hints: [
          "Find how many 10-day half-lives pass in 20 days and calculate the remaining mass of the original isotope.",
          "Recall what happens to a parent nucleus when it undergoes alpha or beta decay: does it disappear or form a daughter nucleus?",
        ],
        strategy: "Distinguish remaining parent mass from total block mass (parent + daughters)",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm6-14",
        question:
          "Two fresh samples contain the exact same number of unstable nuclei: Isotope P has a half-life of 2 minutes, while Isotope Q has a half-life of 20 years. Which sample has the greater initial activity, and why?",
        options: [
          "Isotope Q, because its longer half-life means it stores much more total nuclear energy",
          "Isotope P, because its shorter half-life means far more nuclei decay each second",
          "Both have the same initial activity because they start with equal numbers of unstable nuclei",
          "Isotope Q, because unstable nuclei with long half-lives emit gamma rays continuously",
        ],
        answerIndex: 1,
        explanation:
          "Activity is the number of decays per second. With equal starting numbers of nuclei, Isotope P loses half of its nuclei in just 2 minutes (120 s) whereas Isotope Q takes 20 years to lose half — so Isotope P's initial decay rate per second is enormously higher. Assuming equal numbers of nuclei always give equal activity overlooks the inverse link between half-life and decay rate.",
        difficulty: "challenge",
        hints: [
          "Compare how many nuclei decay in the first 2 minutes in Sample P versus Sample Q.",
          "Recall that activity measures decays per second.",
        ],
        strategy: "Link shorter half-life (for equal N) directly to higher initial activity",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm6-15",
        question:
          "An igneous rock originally contained uranium-238 (half-life 4.5 × 10⁹ years) and no lead daughter atoms. Today the rock contains equal numbers of uranium-238 atoms and stable lead daughter atoms (ratio 1 : 1). What is the approximate age of the rock?",
        options: [
          "4.5 × 10⁹ years",
          "2.25 × 10⁹ years",
          "9.0 × 10⁹ years",
          "1.125 × 10⁹ years",
        ],
        answerIndex: 0,
        explanation:
          "A 1 : 1 ratio of remaining parent (uranium-238) to decayed daughter (lead) means that out of every 2 original uranium-238 atoms, 1 remains undecayed and 1 has decayed — exactly 1/2 remaining. That corresponds to 1 half-life = 4.5 × 10⁹ years. A common mistake is thinking a 1 : 1 ratio means 2 half-lives (9.0 × 10⁹ years) or half a half-life (2.25 × 10⁹ years).",
        difficulty: "challenge",
        hints: [
          "Remember that every lead daughter atom was originally a uranium-238 atom.",
          "If there is 1 uranium-238 atom for every 1 lead atom, what fraction of the original uranium-238 remains?",
        ],
        strategy: "Convert parent : daughter ratio into fraction remaining = parent / (parent + daughter)",
        guideRef: "Half-Life",
      },
      {
        id: "phys-nuclear-bm6-16",
        question:
          "Why must the alpha-emitting source (such as americium-241) inside a domestic smoke detector have a long half-life of many years rather than a few days?",
        options: [
          "Only isotopes with long half-lives emit alpha particles strongly enough to penetrate smoke",
          "A long half-life ensures alpha particles escape the casing to warn everyone in the room",
          "A long half-life keeps the ionisation current steady for years without frequent replacement",
          "A short half-life would make the alpha source emit penetrating gamma rays instead",
        ],
        answerIndex: 2,
        explanation:
          "If the smoke detector source had a short half-life of a few days, its activity and ionisation current would rapidly drop, triggering constant false alarms and requiring replacement every few days. A long half-life keeps the activity nearly constant for the working life of the detector. Confusing smoke-detector needs with medical tracers (which require a short half-life) is a classic exam slip.",
        difficulty: "core",
        hints: [
          "Think about what happens to the steady ionisation current if the source's activity halves every few days.",
          "Contrast a smoke detector mounted on a ceiling for years with a medical tracer injected into a patient.",
        ],
        strategy: "Match required half-life to operational lifespan of the device",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm6-17",
        question:
          "An operator needs to decrease the power output of a nuclear fission reactor quickly. Which adjustment to the boron control rods achieves this, and why?",
        options: [
          "Lower the control rods further into the core so they absorb more neutrons and slow fission",
          "Raise the control rods further out of the core so they absorb more neutrons and slow fission",
          "Lower the control rods further into the core so they slow fast neutrons into thermal neutrons",
          "Raise the control rods further out of the core so coolant can flow more slowly past the fuel",
        ],
        answerIndex: 0,
        explanation:
          "Boron control rods absorb neutrons; lowering them deeper into the reactor core removes more neutrons from the chain reaction so fewer uranium-235 nuclei undergo fission per second, reducing power output. Reversing the direction (raising rods speeds up the reaction) or claiming control rods slow neutrons (the moderator's job) are the two classic traps.",
        difficulty: "core",
        hints: [
          "First recall what boron control rods do to neutrons: absorb them, not slow them.",
          "To reduce the fission rate, do you need MORE neutron absorption inside the core or LESS?",
        ],
        strategy: "Link control-rod insertion depth directly to neutron absorption rate",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm6-18",
        question:
          "Which statement accurately contrasts nuclear fission with nuclear fusion?",
        options: [
          "Fission joins light hydrogen nuclei in stars; fusion splits heavy uranium nuclei in reactors",
          "Fission converts mass into energy; fusion conserves total mass exactly without mass loss",
          "Fission requires temperatures above 10⁷ K; fusion operates easily at room temperature",
          "Fission splits a heavy nucleus into smaller daughters plus neutrons; fusion joins light nuclei",
        ],
        answerIndex: 3,
        explanation:
          "Nuclear fission splits a heavy unstable nucleus (such as uranium-235) into two smaller daughter nuclei and 2–3 neutrons, whereas nuclear fusion joins light nuclei (such as hydrogen isotopes in stars) into a heavier nucleus like helium. Reversing the two definitions or assigning >10⁷ K temperatures to fission instead of fusion are frequent exam errors.",
        difficulty: "core",
        hints: [
          "Use word roots: 'fission' means splitting apart, while 'fusion' means fusing/joining together.",
          "Check which process uses heavy nuclei and which uses light nuclei at extreme stellar temperatures.",
        ],
        strategy: "Anchor fission = split heavy and fusion = join light at > 10⁷ K",
        guideRef: "Uses, Dangers and Safety of Radioactivity",
      },
      {
        id: "phys-nuclear-bm6-19",
        question:
          "A technician uses long-handled tongs behind a lead screen to place a sealed gamma source quickly into a lead-lined container. Which statement best explains why these precautions control the hazard?",
        options: [
          "They wash radioactive contamination off the technician's hands before it decays inside skin",
          "They convert penetrating gamma rays into harmless alpha particles that stop in air",
          "They minimise external irradiation via distance, shielding and short time; once stored, it stops",
          "They prevent the tongs and lead screen from becoming radioactive emitters after exposure",
        ],
        answerIndex: 2,
        explanation:
          "Handling a sealed source from outside is an external irradiation hazard: tongs maximise distance (reducing intensity via 1/d²), lead shielding absorbs gamma rays, working briskly minimises exposure time, and irradiation ceases immediately once the source is sealed in its lead-lined container. Thinking irradiation makes the tongs radioactive confuses irradiation with contamination.",
        difficulty: "challenge",
        hints: [
          "Classify the hazard from a sealed external source: irradiation or contamination?",
          "Match tongs, lead screen and speed to the three core irradiation precautions (distance, shielding, time).",
        ],
        strategy: "Apply distance, shielding and time to external irradiation hazards",
        guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
      },
      {
        id: "phys-nuclear-bm6-20",
        question:
          "A sealed alpha source and a sealed gamma source of equal activity sit 1 metre away from a student. How do their hazards compare at that distance, and how would the risk change if a tiny amount of each isotope were accidentally swallowed?",
        options: [
          "Alpha is more hazardous at 1 m because it ionises strongly, whereas gamma is worse if swallowed",
          "Gamma is far more hazardous at 1 m, whereas alpha becomes far more hazardous if swallowed",
          "Gamma is far more hazardous both at 1 m and if swallowed because it is always most penetrating",
          "Alpha is harmless both at 1 m and if swallowed because its range is only a few centimetres",
        ],
        answerIndex: 1,
        explanation:
          "Externally at 1 metre, alpha particles are completely stopped by a few centimetres of air and dead skin, whereas penetrating gamma rays reach deep organs — making gamma the main external hazard. If swallowed (internal contamination), alpha particles deposit all their intensely ionising energy directly into living internal cells, making alpha far more destructive inside the body.",
        difficulty: "challenge",
        hints: [
          "First check whether alpha or gamma can travel 1 metre through air and penetrate outer dead skin.",
          "Next imagine both isotopes inside soft internal tissue: which one is intensely ionising right next to living cells?",
        ],
        strategy: "Flip the dominant hazard between external (gamma) and internal (alpha)",
        guideRef: "Contamination vs Irradiation & Medical Applications (Edexcel 7.14–7.16)",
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
