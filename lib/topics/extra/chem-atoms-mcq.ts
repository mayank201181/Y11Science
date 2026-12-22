import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-atoms-bm1-11",
    question:
      "Why does the nucleus of every atom carry an overall positive electrical charge?",
    options: [
      "It contains positively charged protons and electrically neutral neutrons",
      "It contains positively charged electrons orbiting tightly packed neutrons",
      "It contains more positively charged protons than negatively charged electrons inside it",
      "It contains positively charged neutrons alongside uncharged protons",
    ],
    answerIndex: 0,
    explanation:
      "The nucleus holds only protons (relative charge +1) and neutrons (relative charge 0), so its net charge is always positive. A common trap is placing electrons inside the nucleus, whereas electrons occupy shells outside the nucleus, or confusing neutrons with positively charged particles.",
    guideRef: "Inside the Atom: Nucleus and Sub-atomic Particles",
    difficulty: "warmup",
    hints: [
      "Recall which two sub-atomic particles live inside the nucleus.",
      "Check the relative charge of each of those two nuclear particles.",
    ],
    strategy: "Recall particle location and relative charge",
  },
  {
    id: "chem-atoms-bm1-12",
    question:
      "Why is virtually all the mass of an atom concentrated in its tiny central nucleus?",
    options: [
      "Electrons are pushed out of the atom whenever mass is measured",
      "Protons and electrons are in the nucleus while light neutrons orbit outside",
      "The shells contain empty space filled with negatively charged neutrons",
      "Protons and neutrons each have relative mass 1, while electrons have negligible mass",
    ],
    answerIndex: 3,
    explanation:
      "Protons and neutrons sit in the nucleus and each have a relative mass of 1, whereas electrons occupy the surrounding shells and have a relative mass of only about 1/1836 (negligible). Students sometimes mistakenly think neutrons are outside the nucleus or that electrons contribute significantly to atomic mass.",
    guideRef: "Inside the Atom: Nucleus and Sub-atomic Particles",
    difficulty: "warmup",
    hints: [
      "Compare the relative masses of protons, neutrons and electrons.",
      "Identify which particles are in the nucleus and which are in the outer shells.",
    ],
    strategy: "Link relative mass to sub-atomic location",
  },
  {
    id: "chem-atoms-bm1-13",
    question:
      "A neutral silver atom has the nuclear symbol ¹⁰⁸₄₇Ag. How many protons, neutrons and electrons does it contain?",
    options: [
      "47 protons, 61 neutrons, 47 electrons",
      "47 protons, 108 neutrons, 47 electrons",
      "61 protons, 47 neutrons, 61 electrons",
      "47 protons, 61 neutrons, 108 electrons",
    ],
    answerIndex: 0,
    explanation:
      "The bottom number Z = 47 gives 47 protons, and because the atom is neutral it also has 47 electrons. Neutrons = A − Z = 108 − 47 = 61. A classic exam trap is reading the top nucleon number (108) directly as the number of neutrons without subtracting Z.",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "core",
    hints: [
      "In a nuclear symbol, the bottom number is the proton number, Z.",
      "For a neutral atom, electrons equal protons, and neutrons = A − Z.",
      "Calculate 108 − 47 to find the neutron count.",
    ],
    strategy: "Read Z from the bottom and compute A − Z for neutrons",
  },
  {
    id: "chem-atoms-bm1-14",
    question:
      "A neutral atom contains 14 electrons and 15 neutrons. What are its proton number (Z) and nucleon number (A)?",
    options: [
      "Z = 15 and A = 29",
      "Z = 14 and A = 29",
      "Z = 14 and A = 43",
      "Z = 15 and A = 14",
    ],
    answerIndex: 1,
    explanation:
      "In a neutral atom, protons equal electrons, so Z = 14. The nucleon (mass) number is protons plus neutrons: A = 14 + 15 = 29. Students often fall into the trap of adding electrons into the nucleon number (14 + 15 + 14 = 43) or swapping the proton and neutron counts.",
    guideRef: "Inside the Atom: Nucleus and Sub-atomic Particles",
    difficulty: "core",
    hints: [
      "Because the atom is electrically neutral, how many protons must balance 14 electrons?",
      "Nucleon number A is the sum of protons and neutrons only.",
    ],
    strategy: "Use neutrality to find Z, then add neutrons for A",
  },
  {
    id: "chem-atoms-bm1-15",
    question:
      "Which pair of neutral atoms contains the exact same number of neutrons?",
    options: [
      "³⁵₁₇Cl and ³⁷₁₇Cl",
      "¹⁴₇N and ¹⁶₈O",
      "³⁹₁₉K and ³²₁₆S",
      "²³₁₁Na and ²⁴₁₂Mg",
    ],
    answerIndex: 3,
    explanation:
      "Using neutrons = A − Z: ²³₁₁Na has 23 − 11 = 12 neutrons and ²⁴₁₂Mg has 24 − 12 = 12 neutrons, so both contain 12 neutrons. A common misconception is picking isotopes such as ³⁵₁₇Cl and ³⁷₁₇Cl, which share the same proton number (17) rather than the same neutron number (18 vs 20).",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "core",
    hints: [
      "Calculate neutrons = A − Z for each atom in every pair.",
      "Remember that isotopes have different neutron numbers, not equal ones.",
    ],
    strategy: "Compute A − Z systematically for each nuclide",
  },
  {
    id: "chem-atoms-bm1-16",
    question:
      "An uncharged atom of element X contains 16 protons, 18 neutrons and 16 electrons. Which nuclear symbol correctly represents this atom?",
    options: ["¹⁸₁₆X", "¹⁶₃₄X", "³⁴₁₆X", "⁵⁰₁₆X"],
    answerIndex: 2,
    explanation:
      "The proton number Z = 16 goes at the bottom, and the mass number A = protons + neutrons = 16 + 18 = 34 goes at the top, giving ³⁴₁₆X. Common errors include putting the neutron count (18) on top, reversing A and Z to write ¹⁶₃₄X, or adding the 16 electrons to get 50.",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "core",
    hints: [
      "The top number is A = protons + neutrons, not neutrons alone.",
      "The bottom number is the proton number Z.",
      "Check that the larger number (A) sits above the smaller number (Z).",
    ],
    strategy: "Place A = p + n at the top and Z = p at the bottom",
  },
  {
    id: "chem-atoms-bm1-17",
    question:
      "For a neutral magnesium atom represented as ²⁴₁₂Mg, what is the relative charge on its nucleus and the overall relative charge on the whole atom?",
    options: [
      "Nucleus charge = +12; overall atom charge = 0",
      "Nucleus charge = +24; overall atom charge = 0",
      "Nucleus charge = +12; overall atom charge = +2",
      "Nucleus charge = 0; overall atom charge = −12",
    ],
    answerIndex: 0,
    explanation:
      "The nucleus holds 12 protons (+1 each) and 12 uncharged neutrons (0 each), giving a nuclear charge of +12. In the neutral atom, 12 surrounding electrons (−1 each) cancel this to give an overall charge of 0. Students often mistakenly use the nucleon number (+24) for the nuclear charge or give the Mg²⁺ ion charge (+2) for a neutral atom.",
    guideRef: "Inside the Atom: Nucleus and Sub-atomic Particles",
    difficulty: "core",
    hints: [
      "Only protons contribute charge inside the nucleus; neutrons are neutral.",
      "A neutral atom always has zero overall charge because protons balance electrons.",
    ],
    strategy: "Distinguish nuclear charge (+Z) from overall neutral charge (0)",
  },
  {
    id: "chem-atoms-bm1-18",
    question:
      "Which neutral atom contains a total of 40 sub-atomic particles (protons, neutrons and electrons combined)?",
    options: ["⁴⁰₂₀Ca", "⁴⁰₁₈Ar", "²⁸₁₄Si", "²⁷₁₃Al"],
    answerIndex: 3,
    explanation:
      "A neutral ²⁷₁₃Al atom has 13 protons, 14 neutrons (27 − 13) and 13 electrons, giving 13 + 14 + 13 = 40 sub-atomic particles in total. The major trap is choosing ⁴⁰₂₀Ca or ⁴⁰₁₈Ar because their nucleon number is 40, forgetting that neutral atoms also contain Z electrons (giving 60 and 58 total particles respectively).",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "challenge",
    hints: [
      "Total sub-atomic particles = protons + neutrons + electrons.",
      "Since protons + neutrons = A and electrons = Z for a neutral atom, total particles = A + Z.",
      "Find which symbol satisfies A + Z = 40.",
    ],
    strategy: "Use total particles = A + Z for a neutral atom",
  },
  {
    id: "chem-atoms-bm1-19",
    question:
      "How many protons, neutrons and electrons are present in a zinc ion written as ⁶⁵₃₀Zn²⁺?",
    options: [
      "30 protons, 35 neutrons, 28 electrons",
      "30 protons, 35 neutrons, 32 electrons",
      "28 protons, 35 neutrons, 28 electrons",
      "30 protons, 65 neutrons, 28 electrons",
    ],
    answerIndex: 0,
    explanation:
      "From ⁶⁵₃₀Zn²⁺, Z = 30 gives 30 protons and A − Z = 65 − 30 = 35 neutrons; neither changes when the ion forms. The 2+ charge means 2 electrons were lost, leaving 30 − 2 = 28 electrons. A frequent mistake is adding 2 electrons (getting 32) because of the plus sign in 2+.",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "challenge",
    hints: [
      "Protons = Z and neutrons = A − Z are unaffected by the ionic charge.",
      "A positive 2+ charge means the atom lost 2 negatively charged electrons.",
      "Calculate electrons = 30 − 2.",
    ],
    strategy: "Subtract the positive charge magnitude from Z to get electrons",
  },
  {
    id: "chem-atoms-bm1-20",
    question:
      "An unknown neutral atom has a nucleon number of 52 and contains 4 more neutrons than protons. What is its proton number (Z)?",
    options: ["28", "26", "22", "24"],
    answerIndex: 3,
    explanation:
      "Let proton number = Z, so neutrons = Z + 4. Since A = protons + neutrons, Z + (Z + 4) = 52 → 2Z = 48 → Z = 24 (chromium, ⁵²₂₄Cr, with 24 protons and 28 neutrons). A common trap is reporting 28 (the neutron count) instead of the proton number Z, or dividing 52 by 2 to get 26.",
    guideRef: "Inside the Atom: Nucleus and Sub-atomic Particles",
    difficulty: "challenge",
    hints: [
      "Write neutrons in terms of Z: neutrons = Z + 4.",
      "Substitute into A = protons + neutrons: Z + (Z + 4) = 52.",
      "Solve 2Z + 4 = 52 for Z and check that Z is smaller than the neutron count.",
    ],
    strategy: "Set up a simple linear equation using A = Z + neutrons",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-atoms-bm2-11",
    question:
      "Why do all isotopes of the same element occupy the exact same position in the Periodic Table?",
    options: [
      "They all have the same nucleon number",
      "They all have the same number of neutrons",
      "They all have identical physical properties",
      "They all have the same proton number",
    ],
    answerIndex: 3,
    explanation:
      "Elements in the Periodic Table are ordered by proton number (Z). Because isotopes of an element share the exact same proton number, they occupy the same box. Students sometimes confuse proton number with nucleon number, which actually differs between isotopes.",
    guideRef: "Isotopes and Their Properties",
    difficulty: "warmup",
    hints: [
      "Which atomic quantity determines an element's place in the Periodic Table?",
      "Check which particle count is identical across all isotopes of one element.",
    ],
    strategy: "Link Periodic Table position to proton number Z",
  },
  {
    id: "chem-atoms-bm2-12",
    question:
      "Which radioactive isotope is correctly paired with its real-world application?",
    options: [
      "Iodine-131 used in medical thyroid treatment",
      "Carbon-12 used for archaeological carbon dating",
      "Chlorine-35 used to sterilise thyroid tissue",
      "Neon-20 used to measure the age of ancient wood",
    ],
    answerIndex: 0,
    explanation:
      "Iodine-131 is a radioactive isotope (radioisotope) used medically in thyroid treatment, while carbon-14 (not carbon-12) is used in carbon dating. A common trap is picking carbon-12 for carbon dating, forgetting that carbon-12 is the stable reference isotope rather than the radioactive one.",
    guideRef: "Isotopes and Their Properties",
    difficulty: "warmup",
    hints: [
      "Recall which isotopes are unstable radioisotopes rather than stable reference isotopes.",
      "Carbon-12 is stable; carbon-14 is the one used in carbon dating.",
    ],
    strategy: "Distinguish stable isotopes from radioisotopes and their uses",
  },
  {
    id: "chem-atoms-bm2-13",
    question:
      "Which pair of nuclear symbols represents two isotopes of the same element?",
    options: [
      "⁴⁰₁₈X and ⁴⁰₂₀Y",
      "¹⁴₆X and ¹⁴₇Y",
      "³²₁₆X and ³⁴₁₆Y",
      "²³₁₁X and ²⁴₁₂Y",
    ],
    answerIndex: 2,
    explanation:
      "Isotopes must have the same bottom number (proton number Z) and different top numbers (mass number A). Only ³²₁₆X and ³⁴₁₆Y share Z = 16 while differing in A (16 vs 18 neutrons). Classic distractors match the top mass number (⁴⁰₁₈X and ⁴⁰₂₀Y) or match the neutron count (²³₁₁X and ²⁴₁₂Y), both of which are different elements.",
    guideRef: "Isotopes and Their Properties",
    difficulty: "core",
    hints: [
      "Isotopes are atoms of the same element, so their bottom numbers (Z) must match.",
      "Their top numbers (A) must differ so they have different neutron counts.",
    ],
    strategy: "Check same bottom Z and different top A",
  },
  {
    id: "chem-atoms-bm2-14",
    question:
      "Hydrogen has a light isotope ¹₁H and a heavier isotope ²₁H. How do ¹₁H and ²₁H compare in their chemical reaction with oxygen and their rate of diffusion?",
    options: [
      "They react differently with oxygen and diffuse at the exact same rate",
      "They react identically with oxygen and diffuse at the exact same rate",
      "They react differently with oxygen, and ²₁H diffuses more slowly than ¹₁H",
      "They react identically with oxygen, and ²₁H diffuses more slowly than ¹₁H",
    ],
    answerIndex: 3,
    explanation:
      "Both isotopes have 1 proton and 1 electron, so their identical electronic configuration gives them identical chemical reactions with oxygen. However, ²₁H atoms are heavier due to their extra neutron, so physical properties such as rate of diffusion differ — heavier particles diffuse more slowly. Students often mistakenly think extra mass alters chemical reactivity as well.",
    guideRef: "Isotopes and Their Properties",
    difficulty: "core",
    hints: [
      "Decide which property is chemical (depends on electrons) and which is physical (depends on mass).",
      "Heavier gas particles diffuse more slowly than lighter ones.",
    ],
    strategy: "Separate chemical properties (electrons) from physical properties (mass)",
  },
  {
    id: "chem-atoms-bm2-15",
    question:
      "What makes an isotope such as carbon-14 unstable and liable to undergo radioactive decay?",
    options: [
      "It has too many electrons occupying its outer shell",
      "It has an unstable neutron-to-proton ratio due to excess neutrons",
      "It has fewer protons than needed to stay in Group 4",
      "It has an incomplete first electron shell close to the nucleus",
    ],
    answerIndex: 1,
    explanation:
      "Nuclear stability requires a suitable neutron-to-proton ratio; when a nucleus contains excess neutrons, it becomes unstable and decays by emitting radiation. A frequent misconception is blaming radioactivity on outer-shell electrons, whereas radioactive decay is purely a nuclear process.",
    guideRef: "Isotopes and Their Properties",
    difficulty: "core",
    hints: [
      "Radioactivity comes from the nucleus, not from the electron shells.",
      "Compare the balance of neutrons and protons in ¹⁴C versus stable ¹²C.",
    ],
    strategy: "Connect nuclear instability to neutron-to-proton ratio",
  },
  {
    id: "chem-atoms-bm2-16",
    question:
      "Silver consists of two naturally occurring isotopes: ¹⁰⁷Ag (52%) and ¹⁰⁹Ag (48%). What is its relative atomic mass (Ar)?",
    options: ["107.96", "108.00", "108.04", "107.48"],
    answerIndex: 0,
    explanation:
      "Ar = (107 × 52 + 109 × 48) ÷ 100 = (5564 + 5232) ÷ 100 = 10796 ÷ 100 = 107.96. Because ¹⁰⁷Ag (52%) is slightly more abundant than ¹⁰⁹Ag (48%), Ar must sit just below the midpoint of 108.00. Swapping the percentages gives the tempting distractor 108.04, while taking a simple unweighted average gives 108.00.",
    guideRef: "Relative Atomic Mass from Isotopic Abundances",
    difficulty: "core",
    hints: [
      "Use Ar = (mass₁ × %₁ + mass₂ × %₂) ÷ 100.",
      "Substitute (107 × 52 + 109 × 48) ÷ 100.",
      "Check your answer: since ¹⁰⁷Ag is over 50%, Ar must be slightly below 108.",
    ],
    strategy: "Compute weighted mean and sanity-check against the midpoint",
  },
  {
    id: "chem-atoms-bm2-17",
    question:
      "Using Ar(C) = 12 and Ar(O) = 16, what is the relative molecular mass (Mr) of carbon dioxide, CO₂, and what are its units?",
    options: [
      "28, with no units",
      "44 g per molecule",
      "28 g per molecule",
      "44, with no units",
    ],
    answerIndex: 3,
    explanation:
      "Mr(CO₂) = 12 + (2 × 16) = 44. Like relative atomic mass (Ar), Mr is measured on the carbon-12 relative scale and therefore has no units. Two common traps are forgetting to multiply oxygen's Ar by 2 (getting 28) and attaching a mass unit such as grams to a relative quantity.",
    guideRef: "Relative Atomic Mass from Isotopic Abundances",
    difficulty: "core",
    hints: [
      "Count every atom in CO₂: one carbon atom and two oxygen atoms.",
      "Relative atomic mass and relative molecular mass are ratios on the carbon-12 scale — do ratios have units?",
    ],
    strategy: "Sum Ar values for every atom in the formula and omit units",
  },
  {
    id: "chem-atoms-bm2-18",
    question:
      "Rubidium has two isotopes: ⁸⁵Rb with fractional abundance 0.72 and ⁸⁷Rb with fractional abundance 0.28. What is the relative atomic mass (Ar) of rubidium?",
    options: ["0.8556", "86.00", "85.56", "86.44"],
    answerIndex: 2,
    explanation:
      "When abundances are already given as fractions summing to 1, use Ar = Σ(isotopic mass × fractional abundance) = (85 × 0.72) + (87 × 0.28) = 61.20 + 24.36 = 85.56. Dividing by 100 a second time is a major trap that produces 0.8556, while swapping the fractions gives 86.44.",
    guideRef: "Relative Atomic Mass from Isotopic Abundances",
    difficulty: "challenge",
    hints: [
      "Notice that 0.72 + 0.28 = 1.00 — these are fractional abundances, not percentages.",
      "Use Ar = (85 × 0.72) + (87 × 0.28) without dividing by 100.",
      "Since ⁸⁵Rb is much more abundant, the answer must lie well below 86.",
    ],
    strategy: "Do not divide by 100 when abundances are already decimals",
  },
  {
    id: "chem-atoms-bm2-19",
    question:
      "Element Q has only two naturally occurring isotopes, ¹⁰Q and ¹¹Q, and its relative atomic mass is 10.2. What is the percentage abundance of the heavier isotope, ¹¹Q?",
    options: ["20%", "80%", "50%", "10%"],
    answerIndex: 0,
    explanation:
      "Let the percentage abundance of ¹¹Q be x%, so ¹⁰Q is (100 − x)%. Then (11x + 10(100 − x)) ÷ 100 = 10.2 → 11x + 1000 − 10x = 1020 → x = 20%. Because Ar = 10.2 is much closer to 10 than to 11, the lighter isotope dominates (80%) and the heavier isotope is 20%. Giving 80% is the classic trap of answering for the wrong isotope.",
    guideRef: "Relative Atomic Mass from Isotopic Abundances",
    difficulty: "challenge",
    hints: [
      "Look at Ar = 10.2: is it closer to 10 or to 11? That tells you whether ¹¹Q is below or above 50%.",
      "Set up (11x + 10(100 − x)) ÷ 100 = 10.2 where x is the % of ¹¹Q.",
      "Solve x + 1000 = 1020.",
    ],
    strategy: "Assign x to the requested isotope and check qualitatively",
  },
  {
    id: "chem-atoms-bm2-20",
    question:
      "A sample of iron contains three isotopes: ⁵⁴Fe (6%), ⁵⁶Fe (92%) and ⁵⁷Fe (2%). What is the relative atomic mass (Ar) of this sample?",
    options: ["55.67", "56.10", "55.00", "55.90"],
    answerIndex: 3,
    explanation:
      "Ar = (54 × 6 + 56 × 92 + 57 × 2) ÷ 100 = (324 + 5152 + 114) ÷ 100 = 5590 ÷ 100 = 55.90. Because ⁵⁴Fe (6%) pulls Ar slightly below 56 more than ⁵⁷Fe (2%) pulls it above 56, the answer is just under 56. Taking the unweighted mean of 54, 56 and 57 gives the distractor 55.67.",
    guideRef: "Relative Atomic Mass from Isotopic Abundances",
    difficulty: "challenge",
    hints: [
      "Multiply each isotopic mass by its percentage abundance: 54×6, 56×92 and 57×2.",
      "Add the three products together and divide the total by 100.",
      "Since ⁵⁶Fe is 92% and ⁵⁴Fe exceeds ⁵⁷Fe, expect a result just below 56.",
    ],
    strategy: "Sum all three weighted terms before dividing by 100",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-atoms-bm3-11",
    question:
      "What is the electronic configuration of a neutral fluorine atom (Z = 9)?",
    options: ["2,7", "7,2", "2,8", "2,5,2"],
    answerIndex: 0,
    explanation:
      "Fill shells from the innermost outward: 2 electrons fill the first shell, leaving 9 − 2 = 7 electrons for the second shell, giving 2,7. Writing 7,2 reverses the shell order, while 2,8 is the configuration of the fluoride ion F⁻ (10 electrons), not the neutral atom.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "warmup",
    hints: [
      "The innermost shell fills first with a maximum of 2 electrons.",
      "Place the remaining electrons into the second shell so the total equals 9.",
    ],
    strategy: "Fill inside outward with maxima 2, 8, 8",
  },
  {
    id: "chem-atoms-bm3-12",
    question:
      "What does the period number of an element in the Periodic Table tell you about a neutral atom of that element?",
    options: [
      "The number of outer-shell electrons",
      "The total number of neutrons in the nucleus",
      "The maximum charge of its positive ion",
      "The number of occupied electron shells",
    ],
    answerIndex: 3,
    explanation:
      "The period number equals the number of occupied electron shells in a neutral atom (for instance, sodium 2,8,1 has 3 shells and lies in Period 3). A very common exam error is mixing up period and group: the group number gives the outer-shell electron count, not the period number.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "warmup",
    hints: [
      "Compare periods (horizontal rows) with groups (vertical columns).",
      "Recall what increases by one as you move down each row of the Periodic Table.",
    ],
    strategy: "Remember: Period = shells, Group = outer electrons",
  },
  {
    id: "chem-atoms-bm3-13",
    question:
      "Which pair of neutral atoms belongs to the SAME group of the Periodic Table?",
    options: [
      "Z = 6 and Z = 8",
      "Z = 11 and Z = 12",
      "Z = 8 and Z = 16",
      "Z = 9 and Z = 18",
    ],
    answerIndex: 2,
    explanation:
      "Writing electronic configurations: Z = 8 is 2,6 and Z = 16 is 2,8,6; both have 6 outer-shell electrons, placing them in Group 6 (oxygen and sulfur). Students often mistakenly choose consecutive elements like Z = 11 (2,8,1) and Z = 12 (2,8,2), which are in the same period rather than the same group.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "core",
    hints: [
      "Write the electronic configuration for both atoms in each pair.",
      "Elements in the same group have the same number of outer-shell electrons.",
    ],
    strategy: "Convert Z to configuration and compare outer-shell digits",
  },
  {
    id: "chem-atoms-bm3-14",
    question:
      "Which pair of neutral atoms belongs to the SAME period of the Periodic Table?",
    options: [
      "Z = 5 and Z = 9",
      "Z = 3 and Z = 11",
      "Z = 2 and Z = 10",
      "Z = 12 and Z = 20",
    ],
    answerIndex: 0,
    explanation:
      "Z = 5 has configuration 2,3 and Z = 9 has configuration 2,7; both have 2 occupied shells, so both are in Period 2 (boron and fluorine). The other pairs (Z = 3 & 11; Z = 2 & 10; Z = 12 & 20) share the same group instead, differing in their number of shells.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "core",
    hints: [
      "Write the electronic configuration for each atom and count how many shells are occupied.",
      "Same period means the same number of occupied shells, not the same outer-shell digit.",
    ],
    strategy: "Count occupied shells from each electronic configuration",
  },
  {
    id: "chem-atoms-bm3-15",
    question:
      "Nitrogen has electronic configuration 2,5 and phosphorus has electronic configuration 2,8,5. Why do they show similar chemical behaviour?",
    options: [
      "Both atoms have the exact same total number of occupied shells",
      "Both atoms contain the same number of protons in their nuclei",
      "Both atoms have five neutrons in their central nuclei",
      "Both atoms have five electrons in their outer electron shell",
    ],
    answerIndex: 3,
    explanation:
      "Both nitrogen (2,5) and phosphorus (2,8,5) have 5 valence (outer-shell) electrons, placing them in Group 5. Because outer-shell electrons govern how atoms react, elements with the same outer-shell electron count show similar chemistry. They do not share the same shell count (2 vs 3) or proton number (7 vs 15).",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "core",
    hints: [
      "Compare the last number in 2,5 and 2,8,5.",
      "Recall which electrons determine an element's chemical reactions.",
    ],
    strategy: "Link similar chemistry to equal valence electron counts",
  },
  {
    id: "chem-atoms-bm3-16",
    question:
      "Element Y lies in Period 2 and Group 4 of the Periodic Table. How many protons does a neutral atom of Y contain?",
    options: ["4", "6", "8", "14"],
    answerIndex: 1,
    explanation:
      "Period 2 means 2 occupied shells and Group 4 means 4 outer-shell electrons, giving the configuration 2,4. Summing the electrons gives 2 + 4 = 6, so a neutral atom has Z = 6 protons (carbon). Common mistakes are giving just the group number (4) or adding an extra full shell to get Period 3, Group 4 (silicon, Z = 14).",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "core",
    hints: [
      "Use Period 2 to determine how many shells to draw.",
      "Fill the first shell completely (2), then put the Group 4 number in the outer shell.",
      "Sum the electrons to find Z for the neutral atom.",
    ],
    strategy: "Build the configuration from Period and Group, then sum electrons",
  },
  {
    id: "chem-atoms-bm3-17",
    question:
      "Which of the following electronic configurations is NOT valid for a neutral atom among the first 20 elements?",
    options: ["2,8,3", "2,8,8,1", "2,7,2", "2,6"],
    answerIndex: 2,
    explanation:
      "Electron shells fill strictly from the innermost outward: Shell 2 can hold up to 8 electrons, so it must be completely filled before any electron enters Shell 3. Therefore 2,7,2 is impossible for a ground-state atom (11 electrons must be arranged as 2,8,1). Some students mistakenly reject 2,8,8,1, forgetting that for Z ≤ 20 the third shell stops at 8 before the fourth begins.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "core",
    hints: [
      "Check whether every inner shell has reached its maximum capacity before the next shell begins.",
      "Recall the shell capacities for the first 20 elements: 2, then 8, then 8.",
    ],
    strategy: "Verify each inner shell is full before a further shell opens",
  },
  {
    id: "chem-atoms-bm3-18",
    question:
      "A neutral atom has 3 occupied electron shells and needs to gain 3 electrons to achieve a full outer shell of 8. What are its electronic configuration and proton number?",
    options: [
      "2,8,3 and Z = 13",
      "2,5 and Z = 7",
      "2,8,8 and Z = 18",
      "2,8,5 and Z = 15",
    ],
    answerIndex: 3,
    explanation:
      "Needing 3 electrons to reach 8 means the atom currently has 8 − 3 = 5 outer electrons. With 3 occupied shells, its configuration is 2,8,5, giving 2 + 8 + 5 = 15 electrons and Z = 15 (phosphorus). A common trap is putting 3 in the outer shell (2,8,3, which loses 3 instead of gaining 3) or reporting the resulting ion configuration 2,8,8.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "challenge",
    hints: [
      "If gaining 3 electrons brings the outer shell to 8, how many outer electrons are present now?",
      "Combine 3 shells (2, 8, ?) with your outer-shell count.",
      "Add all three numbers to find the proton number Z.",
    ],
    strategy: "Subtract electrons needed from 8 to find outer-shell count",
  },
  {
    id: "chem-atoms-bm3-19",
    question:
      "Element M forms an M²⁺ ion with the electronic configuration 2,8. In which period and group of the Periodic Table is element M found?",
    options: [
      "Period 3, Group 2",
      "Period 2, Group 0",
      "Period 2, Group 2",
      "Period 3, Group 4",
    ],
    answerIndex: 0,
    explanation:
      "The M²⁺ ion has 2 + 8 = 10 electrons after losing 2 electrons, so a neutral atom of M has 10 + 2 = 12 electrons, arranged as 2,8,2 (magnesium). Three occupied shells put M in Period 3 and 2 outer electrons put it in Group 2. Reading directly off the ion's 2,8 configuration causes the classic trap of answering Period 2, Group 0.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "challenge",
    hints: [
      "Always find the Periodic Table position from the NEUTRAL atom, not the ion.",
      "M²⁺ lost 2 electrons to reach 2,8 (10 electrons), so add those 2 electrons back.",
      "Write the configuration for 12 electrons and read off its shells and outer digit.",
    ],
    strategy: "Reconstruct the neutral atom before finding Period and Group",
  },
  {
    id: "chem-atoms-bm3-20",
    question:
      "Helium (configuration 2) has only 2 outer electrons whereas neon (configuration 2,8) has 8 outer electrons. Why are both elements chemically unreactive noble gases?",
    options: [
      "Both atoms have the exact same proton number and nuclear mass",
      "Both atoms can only form positive ions by losing inner electrons",
      "Both atoms have equal numbers of protons and neutrons in every shell",
      "Both atoms have completely full outer electron shells, which are stable",
    ],
    answerIndex: 3,
    explanation:
      "Shell 1 holds a maximum of 2 electrons and Shell 2 holds a maximum of 8 electrons, so both helium (2) and neon (2,8) have completely full outer shells. This stable arrangement means neither readily loses or gains electrons. A common mistake is thinking an outer shell is only full when it contains 8 electrons, overlooking Shell 1's maximum of 2.",
    guideRef: "Electronic Configuration and Electron Shells",
    difficulty: "challenge",
    hints: [
      "Check the maximum electron capacity of Shell 1 versus Shell 2.",
      "What makes any noble-gas electronic configuration stable?",
    ],
    strategy: "Compare outer-shell occupancy against that shell's maximum capacity",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-atoms-bm4-11",
    question:
      "Which equation correctly represents a Group 2 magnesium atom forming a magnesium ion?",
    options: [
      "Mg + 2e⁻ → Mg²⁺",
      "Mg → Mg²⁻ + 2e⁻",
      "Mg → Mg²⁺ + 2e⁻",
      "Mg + 2e⁻ → Mg²⁻",
    ],
    answerIndex: 2,
    explanation:
      "Magnesium is a Group 2 metal atom (2,8,2), so it loses 2 outer electrons to form a positive cation Mg²⁺; the lost electrons appear on the product (right) side: Mg → Mg²⁺ + 2e⁻. Students often mistakenly put + 2e⁻ on the left side when forming a positive ion, which would not balance charge (0 − 2 ≠ +2).",
    guideRef: "Ion Formation: Electron Loss and Gain",
    difficulty: "warmup",
    hints: [
      "Metals lose electrons to form positive ions — which side of the arrow do lost electrons go on?",
      "Check that the total charge on the left side equals the total charge on the right side.",
    ],
    strategy: "Verify charge conservation across both sides of the ion equation",
  },
  {
    id: "chem-atoms-bm4-12",
    question:
      "A sulfur atom (Z = 16) gains two electrons to form the ion S²⁻. How is this S²⁻ particle correctly described?",
    options: [
      "A negative ion (anion) containing 18 electrons",
      "A positive ion (cation) containing 18 electrons",
      "A negative ion (anion) containing 14 electrons",
      "A positive ion (cation) containing 14 electrons",
    ],
    answerIndex: 0,
    explanation:
      "Non-metal atoms gain electrons to form negative ions called anions. Sulfur starts with 16 electrons and gains 2 to form S²⁻, giving 16 + 2 = 18 electrons (the noble-gas configuration 2,8,8). Two frequent slips are mixing up the words anion and cation, or subtracting 2 instead of adding 2.",
    guideRef: "Ion Formation: Electron Loss and Gain",
    difficulty: "warmup",
    hints: [
      "Recall whether negative ions are called anions or cations.",
      "Gaining 2 electrons increases the electron count from Z = 16.",
    ],
    strategy: "Match negative ion = anion and use electrons = Z + n",
  },
  {
    id: "chem-atoms-bm4-13",
    question:
      "Which equation correctly represents a Group 6 oxygen atom forming an oxide ion?",
    options: [
      "O → O²⁻ + 2e⁻",
      "O + 2e⁻ → O²⁺",
      "O → O²⁺ + 2e⁻",
      "O + 2e⁻ → O²⁻",
    ],
    answerIndex: 3,
    explanation:
      "Oxygen (2,6) is a non-metal that gains 2 electrons to complete its outer shell, forming the negative oxide anion O²⁻: O + 2e⁻ → O²⁻. Notice total charge balances on both sides (0 + 2(−1) = −2). Writing O → O²⁻ + 2e⁻ is a classic error that fails charge balance (0 ≠ −4).",
    guideRef: "Ion Formation: Electron Loss and Gain",
    difficulty: "core",
    hints: [
      "Oxygen is a non-metal in Group 6, so does it gain or lose 2 electrons?",
      "Gained electrons are reactants (on the left of the arrow) and make the ion negative.",
    ],
    strategy: "Place gained electrons on the left and verify total charge",
  },
  {
    id: "chem-atoms-bm4-14",
    question:
      "A single particle contains 13 protons, 14 neutrons and 10 electrons. Which formula and description match this particle?",
    options: [
      "Al³⁻ (an aluminium anion)",
      "Ne (a neutral neon atom)",
      "Al³⁺ (an aluminium cation)",
      "Al (a neutral aluminium atom)",
    ],
    answerIndex: 2,
    explanation:
      "Proton number Z = 13 uniquely identifies the element as aluminium (Al). Comparing protons and electrons gives charge = 13 − 10 = +3, so it is the aluminium cation Al³⁺. A common trap is identifying the element from its 10 electrons as neon (Z = 10) or writing Al³⁻ by reversing the sign.",
    guideRef: "Ion Formation: Electron Loss and Gain",
    difficulty: "core",
    hints: [
      "Use the proton number (13), not the electron count (10), to identify the element.",
      "Calculate charge = protons − electrons = 13 − 10.",
    ],
    strategy: "Identify element from Z, then compute charge = p − e",
  },
  {
    id: "chem-atoms-bm4-15",
    question:
      "Which ion is isoelectronic with a neutral helium atom (Z = 2)?",
    options: [
      "Li⁺ (Z = 3)",
      "Na⁺ (Z = 11)",
      "F⁻ (Z = 9)",
      "Mg²⁺ (Z = 12)",
    ],
    answerIndex: 0,
    explanation:
      "A neutral helium atom has 2 electrons (configuration 2). A lithium ion Li⁺ has 3 − 1 = 2 electrons (configuration 2), making it isoelectronic with helium. Na⁺, F⁻ and Mg²⁺ each have 10 electrons (2,8), so they are isoelectronic with neon instead — a common distractor if you only check for a full outer shell without matching the electron count.",
    guideRef: "Ion Formation: Electron Loss and Gain",
    difficulty: "core",
    hints: [
      "How many electrons does a neutral helium atom have?",
      "Work out electrons = Z − charge (for cations) or Z + charge (for anions) for each choice.",
    ],
    strategy: "Match exact electron count to the target noble gas",
  },
  {
    id: "chem-atoms-bm4-16",
    question:
      "How many protons, neutrons and electrons are present in a chloride ion written as ³⁷₁₇Cl⁻?",
    options: [
      "17 protons, 20 neutrons, 16 electrons",
      "17 protons, 37 neutrons, 18 electrons",
      "18 protons, 20 neutrons, 18 electrons",
      "17 protons, 20 neutrons, 18 electrons",
    ],
    answerIndex: 3,
    explanation:
      "From ³⁷₁₇Cl⁻: protons = Z = 17, neutrons = A − Z = 37 − 17 = 20, and electrons = 17 + 1 = 18 because the 1− charge indicates 1 gained electron. Students often slip by subtracting 1 electron due to the minus sign (giving 16) or changing protons to 18 as well.",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "core",
    hints: [
      "Only electrons change when an ion forms; protons stay 17 and neutrons stay 37 − 17.",
      "A 1− ion has gained 1 negatively charged electron, so add 1 to Z.",
    ],
    strategy: "Keep p and n from the nuclear symbol; add 1 to Z for a 1− ion",
  },
  {
    id: "chem-atoms-bm4-17",
    question:
      "Which general relationship always gives the net electrical charge on an ion?",
    options: [
      "Ion charge = number of electrons − number of protons",
      "Ion charge = number of protons − number of electrons",
      "Ion charge = nucleon number − number of electrons",
      "Ion charge = number of protons − number of neutrons",
    ],
    answerIndex: 1,
    explanation:
      "Each proton has charge +1 and each electron has charge −1 (neutrons have charge 0), so net charge = (+1)(protons) + (−1)(electrons) = protons − electrons. When protons > electrons the ion is positive; when electrons > protons it is negative. Reversing this to electrons − protons gives the opposite sign every time.",
    guideRef: "Ion Formation: Electron Loss and Gain",
    difficulty: "core",
    hints: [
      "Test each formula with a known ion such as Na⁺ (11 protons, 10 electrons, charge +1).",
      "Neutrons are uncharged, so they cannot appear in a charge formula.",
    ],
    strategy: "Check a general formula against a simple example like Na⁺",
  },
  {
    id: "chem-atoms-bm4-18",
    question:
      "An ion X³⁻ contains 10 electrons and 7 neutrons. What is the nuclear symbol of a neutral atom of element X?",
    options: ["¹⁷₁₀Ne", "¹⁰₇N", "¹⁴₇N", "²⁰₁₃Al"],
    answerIndex: 2,
    explanation:
      "Because X³⁻ gained 3 electrons to reach 10, a neutral atom of X has 10 − 3 = 7 protons (Z = 7, nitrogen). Adding the 7 neutrons gives nucleon number A = 7 + 7 = 14, so the neutral atom is ¹⁴₇N. Common traps are taking the 10 electrons as protons (¹⁷₁₀Ne) or adding 3 instead of subtracting 3 (giving Z = 13, aluminium).",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "challenge",
    hints: [
      "A 3− ion has 3 MORE electrons than protons, so protons = electrons − 3.",
      "Find Z = 10 − 3, then compute nucleon number A = Z + neutrons.",
    ],
    strategy: "Work backwards from anion: Z = electrons − negative charge",
  },
  {
    id: "chem-atoms-bm4-19",
    question:
      "Which set of three ions are ALL isoelectronic with an argon atom (Z = 18)?",
    options: [
      "K⁺ (Z = 19), Ca²⁺ (Z = 20) and Cl⁻ (Z = 17)",
      "Na⁺ (Z = 11), K⁺ (Z = 19) and Cl⁻ (Z = 17)",
      "Ca²⁺ (Z = 20), Mg²⁺ (Z = 12) and S²⁻ (Z = 16)",
      "P³⁻ (Z = 15), O²⁻ (Z = 8) and Cl⁻ (Z = 17)",
    ],
    answerIndex: 0,
    explanation:
      "Argon has 18 electrons (2,8,8). Checking electron counts: K⁺ = 19 − 1 = 18, Ca²⁺ = 20 − 2 = 18, and Cl⁻ = 17 + 1 = 18 — all three match argon. Each distractor sneaks in one 10-electron (neon-like) ion — Na⁺, Mg²⁺ or O²⁻ — to catch students who assume every common ion has 18 electrons.",
    guideRef: "Ion Formation: Electron Loss and Gain",
    difficulty: "challenge",
    hints: [
      "Compute the electron count for every single ion in each set.",
      "Eliminate any set containing a Period 2 or Period 3 metal/non-metal ion with only 10 electrons.",
    ],
    strategy: "Calculate electrons = Z ∓ charge for all three ions in a set",
  },
  {
    id: "chem-atoms-bm4-20",
    question:
      "Iron forms two different ions from the same isotope: ⁵⁶₂₆Fe²⁺ and ⁵⁶₂₆Fe³⁺. Which statement accurately compares these two ions?",
    options: [
      "Both have 26 protons and 30 neutrons, but Fe³⁺ has one more electron than Fe²⁺",
      "Both have 30 neutrons and 23 electrons, but Fe³⁺ has one more proton than Fe²⁺",
      "Both have 26 protons and 24 electrons, but Fe³⁺ has one fewer neutron than Fe²⁺",
      "Both have 26 protons and 30 neutrons, but Fe³⁺ has one fewer electron than Fe²⁺",
    ],
    answerIndex: 3,
    explanation:
      "Both ions come from ⁵⁶₂₆Fe, so both have 26 protons and 56 − 26 = 30 neutrons. Fe²⁺ has lost 2 electrons (26 − 2 = 24), whereas Fe³⁺ has lost 3 electrons (26 − 3 = 23), meaning Fe³⁺ has one fewer electron than Fe²⁺. Students often wrongly assume a larger positive charge (3+ vs 2+) means one more proton or one more electron.",
    guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
    difficulty: "challenge",
    hints: [
      "Do protons or neutrons ever change when iron forms Fe²⁺ versus Fe³⁺?",
      "Work out the electron count of Fe²⁺ (26 − 2) and Fe³⁺ (26 − 3) and compare them.",
    ],
    strategy: "Higher positive charge means MORE electrons lost (fewer left)",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-atoms-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Elements, compounds, mixtures, relative formula mass, and applying atomic structure to substances.",
    questions: [
      {
        id: "chem-atoms-bm5-01",
        question:
          "Which statement gives the best chemical definition of an element?",
        options: [
          "A substance made of two or more atoms bonded in a fixed ratio",
          "A substance made of only one type of atom that cannot be broken down chemically",
          "A substance made of single unbonded atoms mixed in variable proportions",
          "A substance whose components keep their own properties and separate physically",
        ],
        answerIndex: 1,
        explanation:
          "An element consists of only one type of atom (all with the same proton number) and cannot be broken down into anything simpler by chemical means. A common trap is saying an element must consist of single unbonded atoms, which wrongly excludes molecular elements like O₂ and S₈.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "warmup",
        hints: [
          "Think about how many types of atom make up an element.",
          "Can an element be broken down into simpler substances by chemical reactions?",
        ],
        strategy: "Match the precise definition of element vs compound vs mixture",
      },
      {
        id: "chem-atoms-bm5-02",
        question:
          "Oxygen gas exists as O₂ molecules and sulfur exists as S₈ rings. Why are both classified as elements rather than compounds?",
        options: [
          "Their atoms are held together only by physical mixing rather than chemical bonds",
          "They are found naturally in air and rocks without needing laboratory synthesis",
          "They can easily be broken down into simpler substances by filtration",
          "Every atom joined within an O₂ or S₈ molecule is of the exact same type",
        ],
        answerIndex: 3,
        explanation:
          "Even though the atoms in O₂ and S₈ are chemically bonded into molecules, every atom in the molecule has the same proton number (all oxygen or all sulfur), so both are elements. A very common student misconception is thinking that any formula with a subscript number (like O₂) must be a compound.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "warmup",
        hints: [
          "Does a compound require more than one atom, or more than one TYPE of atom?",
          "Check how many different element symbols appear in O₂ and S₈.",
        ],
        strategy: "Distinguish multiple atoms of one element from multiple elements",
      },
      {
        id: "chem-atoms-bm5-03",
        question:
          "Which list contains ONLY elements?",
        options: [
          "He, O₂, S₈, Fe",
          "H₂O, O₂, Fe, He",
          "Air, Fe, He, S₈",
          "NaCl, O₂, Fe, S₈",
        ],
        answerIndex: 0,
        explanation:
          "He (single atoms), O₂ (diatomic molecules), S₈ (eight-atom molecules) and Fe (metal atoms) each contain only one type of atom, so all four are elements. Each distractor includes either a compound (H₂O or NaCl) or a mixture (air). Many students hesitate over O₂ and S₈ because of their subscripts.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "warmup",
        hints: [
          "Eliminate any list that contains a compound (two or more different symbols) or a mixture.",
          "Remember that molecules of identical atoms (like O₂ and S₈) are still elements.",
        ],
        strategy: "Check each formula for one symbol only and reject mixtures",
      },
      {
        id: "chem-atoms-bm5-04",
        question:
          "Clean dry air contains nitrogen (N₂), oxygen (O₂), carbon dioxide (CO₂) and noble gases such as argon (Ar), with no chemical bonds between these gases. How is air classified?",
        options: [
          "A single compound of four gaseous elements",
          "A pure element made of atmospheric molecules",
          "A mixture containing both elements and compounds",
          "A mixture containing only gaseous compounds",
        ],
        answerIndex: 2,
        explanation:
          "Air is a mixture because its gases are not chemically bonded together and can vary in proportion. Specifically, N₂, O₂ and Ar are elements while CO₂ is a compound, so air is a mixture of elements and compounds. A frequent error is calling air a mixture of compounds only, forgetting that N₂, O₂ and Ar are elements.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "warmup",
        hints: [
          "Are the different gases in air chemically bonded to one another?",
          "Classify N₂, O₂ and Ar individually versus CO₂.",
        ],
        strategy: "Classify each component first, then check if they are bonded",
      },
      {
        id: "chem-atoms-bm5-05",
        question:
          "Brass (copper and zinc) and steel (iron with a little carbon, and often other metals) are alloys: their elements are blended without being chemically combined in a fixed ratio. How are alloys classified?",
        options: [
          "Mixtures, because their elements are mixed together in variable proportions",
          "Compounds, because melting metals together forms a new pure substance",
          "Elements, because all alloys consist entirely of metallic atoms",
          "Molecules, because different metal atoms bond in fixed whole-number ratios",
        ],
        answerIndex: 0,
        explanation:
          "Alloys such as brass and steel are mixtures: their components are not chemically combined in a fixed ratio and can be blended in different proportions to tune properties. A common student trap is assuming that because an alloy looks uniform and solid, it must be a chemical compound.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "warmup",
        hints: [
          "Look closely at the clues in the stem: not chemically combined, no fixed ratio.",
          "Which category of matter allows variable proportions without chemical bonding?",
        ],
        strategy: "Use fixed ratio + chemical bonding as the compound test",
      },
      {
        id: "chem-atoms-bm5-06",
        question:
          "Sodium is a soft, reactive metal and chlorine is a poisonous green gas, yet sodium chloride (NaCl) is a harmless white crystalline solid. What key property of compounds does this demonstrate?",
        options: [
          "A compound retains the combined physical properties of its elements",
          "A compound can contain its elements in any variable proportion",
          "A compound can be separated back into its elements by filtration",
          "A compound has completely different properties from the elements that form it",
        ],
        answerIndex: 3,
        explanation:
          "When elements chemically bond to form a compound, the resulting substance has completely new properties unrelated to the individual elements — just as liquid water differs completely from H₂ and O₂ gases. Thinking a compound behaves as an average of its elements is a classic misconception that actually describes a mixture.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "Compare the appearance and hazard of Na and Cl₂ with NaCl.",
          "Does a compound keep its constituent elements' properties or gain new ones?",
        ],
        strategy: "Contrast compound (new properties) with mixture (kept properties)",
      },
      {
        id: "chem-atoms-bm5-07",
        question:
          "How can pure liquid water (H₂O) be separated into its constituent elements hydrogen and oxygen?",
        options: [
          "By simple distillation to boil off the lighter hydrogen first",
          "Only by a chemical reaction such as electrolysis to break the bonds",
          "By paper chromatography using a suitable organic solvent",
          "By filtration through fine filter paper under reduced pressure",
        ],
        answerIndex: 1,
        explanation:
          "Water is a compound in which hydrogen and oxygen atoms are chemically bonded in a fixed 2:1 ratio. Physical methods (distillation, filtration, chromatography) cannot break chemical bonds; a chemical reaction such as electrolysis is required. Students often mistakenly choose distillation because water is a liquid.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "First classify water: is H₂O a mixture or a compound?",
          "Can physical separation techniques break chemical bonds between atoms?",
        ],
        strategy: "Compound separation always requires a chemical reaction",
      },
      {
        id: "chem-atoms-bm5-08",
        question:
          "Which statement best explains how pure water and solid salt can be recovered from sea water?",
        options: [
          "By electrolysis, because salt and water are chemically bonded in a fixed ratio",
          "By thermal decomposition, because sea water is a pure liquid compound",
          "By physical methods such as distillation and crystallisation, because sea water is a mixture",
          "By nuclear reactions, because the sodium and chlorine atoms must be split apart",
        ],
        answerIndex: 2,
        explanation:
          "Sea water is a mixture of dissolved salt (NaCl) and water (H₂O) with no chemical bonds joining salt to water and no fixed composition. Therefore physical separation methods — distillation to collect pure water, or crystallisation/evaporation to recover salt — separate them. Confusing dissolving with forming a chemical compound is a frequent trap.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "Is salt chemically bonded to water in sea water, or physically mixed?",
          "Match the substance type (mixture) to physical versus chemical separation.",
        ],
        strategy: "Dissolved solutions are mixtures and separate physically",
      },
      {
        id: "chem-atoms-bm5-09",
        question:
          "Which comparison between a compound and a mixture is completely accurate?",
        options: [
          "Compound: fixed ratio of bonded elements; Mixture: variable proportions, not bonded",
          "Compound: variable proportions of elements; Mixture: fixed ratio of bonded components",
          "Compound: keeps the properties of its elements; Mixture: has completely new properties",
          "Compound: separated by physical means; Mixture: separated only by chemical reactions",
        ],
        answerIndex: 0,
        explanation:
          "A compound consists of two or more elements chemically bonded in a fixed ratio (giving new properties and requiring chemical reactions to separate), whereas a mixture contains substances physically combined in any proportion without chemical bonds. Each distractor swaps one of these core contrasts between compounds and mixtures.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "Check both halves of each option: composition (fixed vs variable) and bonding.",
          "Eliminate any option that reverses compound and mixture properties.",
        ],
        strategy: "Check every contrast: fixed/variable, bonded/unbonded, chemical/physical",
      },
      {
        id: "chem-atoms-bm5-10",
        question:
          "Hydrogen gas (H₂) and oxygen gas (O₂) are placed in a sealed flask at room temperature without reacting. An electrical spark then ignites them to form pure water (H₂O). How does the classification of the flask's contents change?",
        options: [
          "From a pure compound before the spark to a mixture of two elements afterwards",
          "From a mixture of two elements before the spark to a pure compound afterwards",
          "From a mixture of two compounds before the spark to a single element afterwards",
          "From a single element before the spark to a mixture of two compounds afterwards",
        ],
        answerIndex: 1,
        explanation:
          "Before the spark, H₂ and O₂ are two separate elements simply mixed together without bonding (a mixture of two elements). After the chemical reaction, hydrogen and oxygen are chemically bonded in a fixed 2:1 ratio as H₂O (a pure compound). Students sometimes mistakenly call H₂ and O₂ 'compounds' because each molecule has two atoms.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "Classify H₂ and O₂ individually before they react: elements or compounds?",
          "Once they react chemically to form only H₂O, what type of substance is present?",
        ],
        strategy: "Track bonding before and after the chemical reaction",
      },
      {
        id: "chem-atoms-bm5-11",
        question:
          "Which statement about molecules is scientifically correct?",
        options: [
          "Every molecule must contain at least two different elements chemically bonded together",
          "Only compounds exist as molecules, whereas all elements exist as single separate atoms",
          "A molecule is any physical mixture of two or more substances in a sealed container",
          "A molecule can belong either to an element (such as O₂) or to a compound (such as H₂O)",
        ],
        answerIndex: 3,
        explanation:
          "A molecule is formed whenever atoms are chemically joined together: if all joined atoms are the same type (e.g. O₂, S₈) it is a molecule of an element; if two or more different types of atom are joined (e.g. H₂O, CO₂) it is a molecule of a compound. Equating 'molecule' exclusively with 'compound' is one of the most common IGCSE misconceptions.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "Think of examples of molecules: O₂, H₂, H₂O, CO₂.",
          "Are all of those examples compounds, or are some of them elements?",
        ],
        strategy: "Test definitions against both O₂ (element) and H₂O (compound)",
      },
      {
        id: "chem-atoms-bm5-12",
        question:
          "A student stirs grey iron filings and yellow sulfur powder together in a dish without heating. Holding a magnet over the dish lifts out all the iron filings cleanly. What does this prove?",
        options: [
          "Iron and sulfur have chemically reacted to form a new magnetic compound",
          "Sulfur atoms have gained electrons from iron atoms to form an ionic salt",
          "Iron and sulfur form a mixture, keeping their own properties and separating physically",
          "Iron and sulfur have formed an element because both remain solid powders",
        ],
        answerIndex: 2,
        explanation:
          "Because iron keeps its magnetic property and can be separated from sulfur by a simple physical method (using a magnet), the two elements are only physically mixed and not chemically bonded. If heated strongly to form iron sulfide (a compound), the product loses iron's magnetism and cannot be separated with a magnet.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "Using a magnet is a physical separation technique, not a chemical reaction.",
          "Did iron keep its original magnetic property?",
        ],
        strategy: "Use kept properties + physical separation to identify a mixture",
      },
      {
        id: "chem-atoms-bm5-13",
        question:
          "Using Ar(H) = 1, Ar(S) = 32 and Ar(O) = 16, what is the relative formula mass (Mr) of sulfuric acid, H₂SO₄?",
        options: ["49", "98", "97", "66"],
        answerIndex: 1,
        explanation:
          "Mr(H₂SO₄) = (2 × 1) + 32 + (4 × 16) = 2 + 32 + 64 = 98. Common calculation traps include ignoring the subscripts (1 + 32 + 16 = 49), forgetting to multiply H by 2 (1 + 32 + 64 = 97), or multiplying O by 2 instead of 4 (2 + 32 + 32 = 66).",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "core",
        hints: [
          "Count each type of atom in H₂SO₄: 2 hydrogen, 1 sulfur and 4 oxygen.",
          "Compute (2 × 1) + (1 × 32) + (4 × 16).",
        ],
        strategy: "Multiply each Ar by its subscript before summing",
      },
      {
        id: "chem-atoms-bm5-14",
        question:
          "Using Ar(Na) = 23 and Ar(Cl) = 35.5, what is the relative formula mass (Mr) of sodium chloride, NaCl?",
        options: ["58.5", "58.0", "59.0", "28.0"],
        answerIndex: 0,
        explanation:
          "Mr(NaCl) = Ar(Na) + Ar(Cl) = 23 + 35.5 = 58.5 (with no units). Always keep the exact Periodic Table Ar value of 35.5 for chlorine rather than rounding to 35 or 36. A classic exam error is adding proton numbers instead of Ar values (11 + 17 = 28.0).",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "core",
        hints: [
          "Add the Ar of one sodium atom and one chlorine atom.",
          "Do not round Ar(Cl) = 35.5 to a whole number, and do not use proton numbers (11 and 17).",
        ],
        strategy: "Sum exact Ar values (never proton numbers Z) to get Mr",
      },
      {
        id: "chem-atoms-bm5-15",
        question:
          "Argon (Z = 18, electronic configuration 2,8,8) exists in air as single unbonded atoms rather than diatomic molecules or compounds. Why?",
        options: [
          "Its atoms contain no neutrons to hold chemical bonds together",
          "Its proton number is too large for electrons to leave the first shell",
          "It is a metallic element whose atoms repel one another in air",
          "Its outer electron shell is already full, so it does not readily gain or lose electrons",
        ],
        answerIndex: 3,
        explanation:
          "Argon's configuration 2,8,8 has a full outer shell of 8 electrons, which is energetically stable. Because it has no tendency to gain, lose or share electrons, it remains unreactive as single monatomic atoms. Neutrons do not form chemical bonds, and argon is a non-metal noble gas rather than a metal.",
        guideRef: "Electronic Configuration and Electron Shells",
        difficulty: "core",
        hints: [
          "Look at the outer shell of argon's configuration 2,8,8.",
          "Explain how a full outer shell affects whether an atom reacts to form bonds.",
        ],
        strategy: "Connect full outer shell (noble-gas config) to lack of reactivity",
      },
      {
        id: "chem-atoms-bm5-16",
        question:
          "A sealed vessel contains carbon dioxide molecules (CO₂) and unbonded helium atoms (He) mixed uniformly without reacting. How should the vessel's entire contents be classified?",
        options: [
          "A single pure compound containing three different elements",
          "A mixture of two different gaseous elements",
          "A mixture of a compound and an element",
          "A pure element because helium atoms do not bond",
        ],
        answerIndex: 2,
        explanation:
          "Carbon dioxide (CO₂) is a compound (carbon and oxygen chemically bonded in a 1:2 ratio), while helium (He) is an element (single atoms of one type). Because CO₂ and He are physically mixed without chemical bonds between them, the entire sample is a mixture of a compound and an element. Students often wrongly treat the three element symbols (C, O, He) as one compound.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "challenge",
        hints: [
          "Classify CO₂ on its own, then classify He on its own.",
          "Now decide how two unbonded substances sharing one container are classified.",
        ],
        strategy: "Classify each separate species, then note they are unbonded",
      },
      {
        id: "chem-atoms-bm5-17",
        question:
          "Strong heating causes calcium carbonate (CaCO₃) to undergo thermal decomposition into calcium oxide (CaO) and carbon dioxide (CO₂). What does this confirm about calcium carbonate?",
        options: [
          "It is a compound, because a chemical reaction is needed to break the bonds between its elements",
          "It is a mixture of calcium oxide and carbon dioxide separated by gentle evaporation",
          "It is an element, because heating cannot alter the identity of its three types of atom",
          "It is an alloy, because calcium is a metal blended physically with non-metal gases",
        ],
        answerIndex: 0,
        explanation:
          "Thermal decomposition is a chemical reaction that breaks the chemical bonds inside a compound to produce simpler substances; physical separation cannot break down CaCO₃. A frequent trap is confusing thermal decomposition with physical evaporation or distillation, which only separate mixtures.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "challenge",
        hints: [
          "Is thermal decomposition a physical method or a chemical reaction?",
          "Which type of substance requires a chemical reaction to split it into simpler substances?",
        ],
        strategy: "Recognise thermal decomposition and electrolysis as chemical separation",
      },
      {
        id: "chem-atoms-bm5-18",
        question:
          "A metal oxide has the formula X₂O and a relative formula mass (Mr) of 62. Given Ar(O) = 16, what is the relative atomic mass (Ar) of element X?",
        options: ["46", "23", "31", "39"],
        answerIndex: 1,
        explanation:
          "From X₂O: 2 × Ar(X) + Ar(O) = 62 → 2 × Ar(X) + 16 = 62 → 2 × Ar(X) = 46 → Ar(X) = 23 (sodium, forming Na₂O). The most common exam slip is stopping at 62 − 16 = 46 and forgetting to divide by 2 for the two X atoms in X₂O, or dividing 62 by 2 first to get 31.",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "challenge",
        hints: [
          "Write an equation for Mr(X₂O): 2 × Ar(X) + 16 = 62.",
          "Subtract 16 from 62 first to find the combined Ar of the two X atoms.",
          "Divide the result by 2 to get Ar for a single atom of X.",
        ],
        strategy: "Subtract known Ar values first, then divide by the subscript",
      },
      {
        id: "chem-atoms-bm5-19",
        question:
          "Natural chlorine gas contains molecules made from both ³⁵Cl and ³⁷Cl atoms (such as ³⁵Cl–³⁷Cl). Why is natural chlorine gas still classified as a single element rather than a compound?",
        options: [
          "Because ³⁵Cl and ³⁷Cl have identical masses and identical densities",
          "Because the two chlorine atoms in a molecule are not chemically bonded",
          "Because chlorine gas can be separated into ³⁵Cl and ³⁷Cl by simple filtration",
          "Because every atom present has the same proton number (Z = 17), so only one element is present",
        ],
        answerIndex: 3,
        explanation:
          "An element is defined by proton number: every atom in natural chlorine has Z = 17, making ³⁵Cl and ³⁷Cl isotopes of the same element rather than different elements. A compound requires two or more DIFFERENT elements (different Z) chemically bonded together. Students often mistakenly think different mass numbers mean different elements.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "challenge",
        hints: [
          "Check the proton number Z of ³⁵Cl and ³⁷Cl.",
          "Does having different numbers of neutrons create a different element?",
        ],
        strategy: "Use proton number Z as the sole test for whether atoms are the same element",
      },
      {
        id: "chem-atoms-bm5-20",
        question:
          "Using Ar(Mg) = 24 and Ar(Cl) = 35.5, what is the relative formula mass (Mr) of magnesium chloride, MgCl₂, and why is it a whole number?",
        options: [
          "59.5, because one magnesium Ar and one chlorine Ar are added together",
          "94, because relative formula mass always uses the lighter ³⁵Cl isotope",
          "95, because two chlorine Ar values of 35.5 add to the whole number 71",
          "96, because chlorine's Ar must be rounded up to 36 before multiplying",
        ],
        answerIndex: 2,
        explanation:
          "Mr(MgCl₂) = 24 + (2 × 35.5) = 24 + 71 = 95. Even though Ar(Cl) = 35.5 is not a whole number, multiplying 35.5 by 2 gives the exact whole number 71, so the sum 24 + 71 = 95 is a whole number. Common errors are ignoring the subscript 2 (giving 59.5) or rounding Ar(Cl) before multiplying (giving 94 or 96).",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "challenge",
        hints: [
          "MgCl₂ contains 1 magnesium atom and 2 chlorine atoms.",
          "Multiply 35.5 by 2 first, without rounding, and then add 24.",
        ],
        strategy: "Never round Ar(Cl) = 35.5; compute 2 × 35.5 = 71 exactly",
      },
    ],
  },
  {
    id: "chem-atoms-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic atomic structure: multi-step calculations, particle deductions, Periodic Table reasoning, and classic exam traps.",
    questions: [
      {
        id: "chem-atoms-bm6-01",
        question:
          "An atom of beryllium has the nuclear symbol ⁹₄Be. Which set of particles accounts for virtually its entire relative mass of 9?",
        options: [
          "4 protons and 4 electrons, because neutrons carry zero electrical charge",
          "9 protons inside the nucleus, because nucleon number equals proton count",
          "4 protons and 5 neutrons in the nucleus, each with relative mass 1",
          "5 protons and 4 neutrons in the nucleus, because protons outnumber neutrons",
        ],
        answerIndex: 2,
        explanation:
          "From ⁹₄Be, Z = 4 protons and A − Z = 5 neutrons sit in the nucleus; each has relative mass 1, giving 4 + 5 = 9. The 4 electrons have negligible relative mass (≈1/1836). Students often confuse charge with mass (thinking neutral neutrons have zero mass) or reverse Z and the neutron count.",
        guideRef: "Inside the Atom: Nucleus and Sub-atomic Particles",
        difficulty: "core",
        hints: [
          "Does having zero charge mean a neutron has zero mass?",
          "Find protons (Z) and neutrons (A − Z) from ⁹₄Be.",
        ],
        strategy: "Separate relative mass (p = 1, n = 1, e ≈ 0) from relative charge",
      },
      {
        id: "chem-atoms-bm6-02",
        question:
          "A particle Q contains 20 protons, 22 neutrons and 18 electrons. What is the correct nuclear symbol (with charge) for particle Q?",
        options: ["⁴²₂₀Ca²⁺", "⁴²₂₀Ca²⁻", "⁴⁰₁₈Ar²⁺", "²²₂₀Ca²⁺"],
        answerIndex: 0,
        explanation:
          "Z = 20 protons identifies calcium (Ca); A = protons + neutrons = 20 + 22 = 42; charge = protons − electrons = 20 − 18 = +2, giving ⁴²₂₀Ca²⁺. Classic exam traps include reversing the charge sign to Ca²⁻, putting the neutron count (22) at the top instead of A = 42, or using the 18 electrons to pick argon.",
        guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
        difficulty: "core",
        hints: [
          "Find the element from Z = 20, the mass number from A = 20 + 22, and the charge from 20 − 18.",
          "More protons than electrons means a positive cation.",
        ],
        strategy: "Determine Z, A = p + n, and charge = p − e in three separate steps",
      },
      {
        id: "chem-atoms-bm6-03",
        question:
          "Atom J has 15 protons and 16 neutrons, while Atom K has 16 protons and 16 neutrons. Which statement correctly describes J and K?",
        options: [
          "They are isotopes of phosphorus because both have 16 neutrons",
          "They are isotopes of sulfur because both have mass number 32",
          "They are identical atoms with different ionic charges",
          "They are atoms of different elements that happen to have the same neutron count",
        ],
        answerIndex: 3,
        explanation:
          "Atom J has Z = 15 (phosphorus, ³¹₁₅P) and Atom K has Z = 16 (sulfur, ³²₁₆S). Because their proton numbers differ, they are different elements and CANNOT be isotopes, even though both contain 16 neutrons. Calling atoms with equal neutron counts 'isotopes' is a very common exam trap.",
        guideRef: "Isotopes and Their Properties",
        difficulty: "core",
        hints: [
          "Check whether J and K have the same proton number Z.",
          "Remember the definition of isotopes: same protons, different neutrons.",
        ],
        strategy: "Check Z first — different Z always means different elements",
      },
      {
        id: "chem-atoms-bm6-04",
        question:
          "In a neutral sulfur atom (Z = 16), how many electrons occupy the second shell and how many occupy the outermost shell?",
        options: [
          "6 in the second shell and 8 in the outermost shell",
          "8 in the second shell and 6 in the outermost shell",
          "8 in the second shell and 2 in the outermost shell",
          "2 in the second shell and 6 in the outermost shell",
        ],
        answerIndex: 1,
        explanation:
          "Sulfur (Z = 16) has the electronic configuration 2,8,6: 2 electrons in Shell 1, 8 electrons in Shell 2, and 6 electrons in Shell 3 (the outermost shell). A common error is confusing Shell 2 with Shell 1 (saying 2 in the second shell) or reversing the second and third shell counts (6 and 8).",
        guideRef: "Electronic Configuration and Electron Shells",
        difficulty: "core",
        hints: [
          "Write the full electronic configuration of Z = 16 starting from Shell 1.",
          "Read off the middle digit (Shell 2) and the last digit (outermost shell).",
        ],
        strategy: "Write shell-by-shell configuration (2,8,6) before answering",
      },
      {
        id: "chem-atoms-bm6-05",
        question:
          "When a neutral chlorine atom (³⁵₁₇Cl) gains one electron to form a chloride ion (³⁵₁₇Cl⁻), which quantities change and which remain constant?",
        options: [
          "Protons increase to 18, while neutrons stay 18 and electrons stay 17",
          "Electrons decrease to 16, while protons stay 17 and nucleon number stays 35",
          "Electrons increase to 18, while protons stay 17 and nucleon number stays 35",
          "Nucleon number increases to 36, while protons stay 17 and electrons stay 18",
        ],
        answerIndex: 2,
        explanation:
          "Ion formation only transfers electrons: gaining 1 electron raises the electron count from 17 to 18, while the nucleus (17 protons and 18 neutrons, giving nucleon number 35) is completely unchanged. Students frequently fall into the trap of raising the mass number to 36 or subtracting 1 electron to get 16.",
        guideRef: "Ion Formation: Electron Loss and Gain",
        difficulty: "core",
        hints: [
          "Does gaining an electron change the nucleus (protons or neutrons)?",
          "Does gaining an electron increase or decrease the electron count?",
        ],
        strategy: "Nucleus stays fixed during ion formation; only electrons change",
      },
      {
        id: "chem-atoms-bm6-06",
        question:
          "Lithium has two naturally occurring isotopes, ⁶Li and ⁷Li, and its relative atomic mass is 6.9. Without doing algebra, what does this value immediately tell you?",
        options: [
          "⁷Li is by far the more abundant isotope, pulling Ar very close to 7",
          "⁶Li is by far the more abundant isotope, keeping Ar below 7",
          "⁶Li and ⁷Li occur in nearly equal 50% proportions in nature",
          "Lithium must contain a third isotope heavier than ⁷Li to reach 6.9",
        ],
        answerIndex: 0,
        explanation:
          "The midpoint of 6 and 7 is 6.5. Because Ar = 6.9 lies very close to 7 (well above 6.5), the weighted mean is dominated by ⁷Li (about 90% abundant). A common student slip is seeing '6.9 is less than 7' and concluding that ⁶Li must be more abundant, ignoring where 6.9 sits relative to the 6.5 midpoint.",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "core",
        hints: [
          "Find the midpoint between 6 and 7.",
          "Is 6.9 much closer to 6 or much closer to 7?",
        ],
        strategy: "Compare Ar to the midpoint of the two isotopic masses",
      },
      {
        id: "chem-atoms-bm6-07",
        question:
          "An atom of silicon has proton number Z = 14. Which other element will have chemical properties most similar to silicon?",
        options: [
          "Aluminium (Z = 13)",
          "Phosphorus (Z = 15)",
          "Nitrogen (Z = 7)",
          "Carbon (Z = 6)",
        ],
        answerIndex: 3,
        explanation:
          "Silicon (Z = 14) has configuration 2,8,4 — 4 outer-shell electrons (Group 4). Carbon (Z = 6) has configuration 2,4 — also 4 outer-shell electrons (Group 4) — so it shares similar chemical behaviour. A frequent trap is picking immediate horizontal neighbours aluminium (Z = 13, Group 3) or phosphorus (Z = 15, Group 5), which lie in the same period rather than the same group.",
        guideRef: "Electronic Configuration and Electron Shells",
        difficulty: "core",
        hints: [
          "Write the electronic configuration of silicon (Z = 14) to find its outer-shell electron count.",
          "Find which candidate element has the exact same number of outer-shell electrons.",
        ],
        strategy: "Similar chemistry follows vertical groups, not horizontal neighbours",
      },
      {
        id: "chem-atoms-bm6-08",
        question:
          "Which particle-level description represents a pure compound?",
        options: [
          "Identical molecules, each made of two nitrogen atoms bonded together",
          "Identical molecules, each made of one sulfur atom bonded to two oxygen atoms",
          "Unbonded neon atoms mixed evenly with unbonded argon atoms in a gas jar",
          "Two different kinds of molecules mixed together without chemically reacting",
        ],
        answerIndex: 1,
        explanation:
          "A pure compound contains only one kind of substance made of two or more different elements chemically bonded in a fixed ratio — matching identical SO₂ molecules (1 S bonded to 2 O). Identical N₂ molecules are an element, while unbonded Ne + Ar or two different unbonded molecules are mixtures.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "core",
        hints: [
          "A pure compound must have only ONE type of molecule/unit, not two mixed together.",
          "Each molecule must contain at least two DIFFERENT types of atom chemically bonded.",
        ],
        strategy: "Check both 'pure' (one species) and 'compound' (different atoms bonded)",
      },
      {
        id: "chem-atoms-bm6-09",
        question:
          "Potassium (Z = 19) reacts with sulfur (Z = 16) to form an ionic compound. What are the charges on the potassium and sulfide ions formed?",
        options: [
          "K⁺ and S²⁻",
          "K²⁺ and S⁻",
          "K⁺ and S⁶⁺",
          "K⁻ and S²⁺",
        ],
        answerIndex: 0,
        explanation:
          "Potassium (2,8,8,1, Group 1 metal) loses 1 outer electron to achieve 2,8,8 and form K⁺. Sulfur (2,8,6, Group 6 non-metal) gains 2 electrons to achieve 2,8,8 and form S²⁻. Common traps include giving sulfur a 6+ charge from its group number (ignoring that non-metals gain electrons to reach 8) or swapping cation and anion signs.",
        guideRef: "Ion Formation: Electron Loss and Gain",
        difficulty: "core",
        hints: [
          "Write the electronic configurations of K (Z = 19) and S (Z = 16).",
          "Decide how many electrons K loses and how many S gains to reach a full outer shell of 8.",
        ],
        strategy: "Metals lose Group-number electrons; non-metals gain (8 − Group) electrons",
      },
      {
        id: "chem-atoms-bm6-10",
        question:
          "A neutral lead atom has 82 protons and 125 neutrons. Which statement about this atom is correct?",
        options: [
          "Its nucleon number is 125, and it contains 82 electrons in its shells",
          "Its nucleon number is 207, and it contains 125 electrons in its shells",
          "Its nucleon number is 207, and it contains 82 electrons in its shells",
          "Its nucleon number is 289, and it contains 82 electrons in its shells",
        ],
        answerIndex: 2,
        explanation:
          "Nucleon number A = protons + neutrons = 82 + 125 = 207, and because the atom is neutral, electrons = protons = 82. Students commonly err by adding electrons into the nucleon number (82 + 125 + 82 = 289), setting electrons equal to neutrons (125), or taking neutrons alone as the nucleon number.",
        guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
        difficulty: "core",
        hints: [
          "Calculate nucleon number A = protons + neutrons.",
          "In a neutral atom, which particle count equals the number of electrons?",
        ],
        strategy: "Use A = p + n and neutral electrons = p",
      },
      {
        id: "chem-atoms-bm6-11",
        question:
          "Antimony has two naturally occurring isotopes: ¹²¹Sb (57%) and ¹²³Sb (43%). What is the relative atomic mass (Ar) of antimony?",
        options: ["122.00", "122.14", "121.43", "121.86"],
        answerIndex: 3,
        explanation:
          "Ar = (121 × 57 + 123 × 43) ÷ 100 = (6897 + 5289) ÷ 100 = 12186 ÷ 100 = 121.86. Since ¹²¹Sb (57%) is more abundant than ¹²³Sb (43%), Ar must lie below the 122.00 midpoint. Swapping the percentages gives 122.14, while forgetting that the mass gap between 121 and 123 is 2 (not 1) produces the trap 121.43.",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "challenge",
        hints: [
          "Apply Ar = (121 × 57 + 123 × 43) ÷ 100.",
          "Quick check: the heavier isotope is 43% and is 2 mass units heavier, so Ar = 121 + 2 × 0.43.",
        ],
        strategy: "Double-check weighted mean using base mass + (gap × heavier fraction)",
      },
      {
        id: "chem-atoms-bm6-12",
        question:
          "Element Z has only two isotopes, ¹⁹¹Z and ¹⁹³Z, and its relative atomic mass is 192.2. What is the percentage abundance of the lighter isotope, ¹⁹¹Z?",
        options: ["60%", "40%", "20%", "50%"],
        answerIndex: 1,
        explanation:
          "Let ¹⁹¹Z = x% and ¹⁹³Z = (100 − x)%. Then (191x + 193(100 − x)) ÷ 100 = 192.2 → 191x + 19300 − 193x = 19220 → −2x = −80 → x = 40%. Because Ar = 192.2 lies above the 192.0 midpoint, ¹⁹³Z (60%) is more abundant and ¹⁹¹Z is 40%. Reporting 60% is the classic error of solving for the wrong isotope, while 20% comes from reading the 0.2 in 192.2 as a percentage.",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "challenge",
        hints: [
          "Since 192.2 is above the midpoint of 192, must the lighter isotope ¹⁹¹Z be below or above 50%?",
          "Set up (191x + 193(100 − x)) ÷ 100 = 192.2 and solve for x.",
        ],
        strategy: "Check whether the requested isotope is below or above 50% first",
      },
      {
        id: "chem-atoms-bm6-13",
        question:
          "Element X is in the same period as sodium (Z = 11) and in the same group as oxygen (Z = 8). What is the electronic configuration of a neutral atom of X, and what ion does X typically form?",
        options: [
          "Configuration 2,6 and ion X²⁻",
          "Configuration 2,8,1 and ion X⁺",
          "Configuration 2,8,6 and ion X²⁻",
          "Configuration 2,8,6 and ion X²⁺",
        ],
        answerIndex: 2,
        explanation:
          "Sodium (2,8,1) has 3 occupied shells (Period 3), and oxygen (2,6) has 6 outer electrons (Group 6). Combining Period 3 and Group 6 gives X = 2,8,6 (sulfur, Z = 16). To complete its outer shell of 8, X gains 2 electrons to form X²⁻. Students often drop a shell (writing oxygen's 2,6) or give the wrong sign (X²⁺).",
        guideRef: "Electronic Configuration and Electron Shells",
        difficulty: "challenge",
        hints: [
          "Write the configurations of Na (Z = 11) for the period and O (Z = 8) for the group.",
          "Combine Na's number of shells with O's outer-shell electron count.",
          "Determine whether an atom with 6 outer electrons gains or loses 2 electrons.",
        ],
        strategy: "Extract Period from one reference atom and Group from the other",
      },
      {
        id: "chem-atoms-bm6-14",
        question:
          "Four particles have these compositions — W: 12p, 12n, 12e; X: 12p, 14n, 12e; Y: 12p, 12n, 10e; Z: 9p, 10n, 10e. Which pair are isotopes of the same element, and which pair are isoelectronic ions?",
        options: [
          "Isotopes: W and X; Isoelectronic ions: Y and Z",
          "Isotopes: W and Y; Isoelectronic ions: X and Z",
          "Isotopes: Y and Z; Isoelectronic ions: W and X",
          "Isotopes: X and Z; Isoelectronic ions: W and Y",
        ],
        answerIndex: 0,
        explanation:
          "W (²⁴₁₂Mg) and X (²⁶₁₂Mg) are neutral atoms with the same proton number (12) and different neutron numbers (12 vs 14), so they are isotopes. Y (Mg²⁺, 10e⁻) and Z (F⁻, 10e⁻) are both ions containing 10 electrons, so they are isoelectronic ions. A classic trap is calling W and Y isotopes when they have the same neutron count and differ only in electrons.",
        guideRef: "Ion Formation: Electron Loss and Gain",
        difficulty: "challenge",
        hints: [
          "Isotopes must have the same protons and different neutrons.",
          "Isoelectronic ions must both be charged particles (protons ≠ electrons) with the same electron count.",
        ],
        strategy: "Separate isotopes (same p, diff n) from isoelectronic ions (charged, same e)",
      },
      {
        id: "chem-atoms-bm6-15",
        question:
          "An ion M³⁺ contains 23 electrons and 30 neutrons. What are the proton number (Z) and nucleon number (A) of element M?",
        options: [
          "Z = 20 and A = 50",
          "Z = 26 and A = 56",
          "Z = 23 and A = 53",
          "Z = 26 and A = 53",
        ],
        answerIndex: 1,
        explanation:
          "Because M³⁺ has lost 3 electrons to leave 23, neutral M has Z = 23 + 3 = 26 protons (iron). Adding the 30 neutrons gives A = 26 + 30 = 56 (⁵⁶₂₆Fe³⁺). Three classic traps are subtracting 3 instead of adding (Z = 20), ignoring the charge completely (Z = 23), or adding 23 electrons + 30 neutrons instead of 26 protons + 30 neutrons (A = 53).",
        guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
        difficulty: "challenge",
        hints: [
          "A 3+ cation has 3 FEWER electrons than protons, so Z = electrons + 3.",
          "Once you have Z, calculate A = Z + neutrons (not electrons + neutrons).",
        ],
        strategy: "Recover Z = electrons + positive charge before computing A = Z + n",
      },
      {
        id: "chem-atoms-bm6-16",
        question:
          "An ion Y²⁻ contains 18 electrons and has a nucleon number of 34. How many protons and how many neutrons are in this ion?",
        options: [
          "20 protons and 14 neutrons",
          "18 protons and 16 neutrons",
          "16 protons and 34 neutrons",
          "16 protons and 18 neutrons",
        ],
        answerIndex: 3,
        explanation:
          "A 2− anion has gained 2 electrons, so protons Z = 18 − 2 = 16 (sulfur). Neutrons = A − Z = 34 − 16 = 18. Common traps are adding 2 electrons to get Z = 20 (treating 2− like 2+), assuming protons equal the 18 electrons, or forgetting to subtract Z from A = 34.",
        guideRef: "The Nuclear Symbol and Calculations: Pulling It All Together",
        difficulty: "challenge",
        hints: [
          "A 2− charge means 2 extra electrons were gained, so protons = 18 − 2.",
          "Then subtract your proton number from the nucleon number 34 to find neutrons.",
        ],
        strategy: "Recover Z = electrons − negative charge, then find n = A − Z",
      },
      {
        id: "chem-atoms-bm6-17",
        question:
          "A student claims that ³⁷Cl reacts faster with sodium than ³⁵Cl because ³⁷Cl atoms have extra neutrons and greater mass. Why is this claim incorrect?",
        options: [
          "Chemical reactivity depends on electron arrangement, and both isotopes share 2,8,7",
          "³⁵Cl actually reacts faster because lighter nuclei always pull in outer electrons faster",
          "³⁷Cl has more outer-shell electrons than ³⁵Cl, which makes it less reactive with sodium",
          "Extra neutrons change the nuclear charge of ³⁷Cl, stopping it from forming a Cl⁻ ion",
        ],
        answerIndex: 0,
        explanation:
          "Chemical properties are controlled by the number and arrangement of electrons, especially outer-shell electrons. Both ³⁵Cl and ³⁷Cl have 17 protons and 17 electrons arranged as 2,8,7, so they react identically with sodium. Extra neutrons change mass (affecting physical properties like density and diffusion) without changing nuclear charge or electron configuration.",
        guideRef: "Isotopes and Their Properties",
        difficulty: "challenge",
        hints: [
          "Compare the electronic configurations of ³⁵Cl and ³⁷Cl.",
          "Does the number of neutrons in the nucleus alter chemical behaviour?",
        ],
        strategy: "Refute isotope reactivity myths using identical electron configurations",
      },
      {
        id: "chem-atoms-bm6-18",
        question:
          "Element T has three isotopes: ⁴⁶T (80%), ⁴⁸T (15%) and ⁵⁰T (5%). A student calculates Ar as (46 + 48 + 50) ÷ 3 = 48.0. What mistake did the student make, and what is the true Ar?",
        options: [
          "Used an unweighted mean instead of weighting by abundance; the true Ar is 47.5",
          "Forgot to divide by 100 after weighting the masses; the true Ar is 46.5",
          "Used an unweighted mean instead of weighting by abundance; the true Ar is 46.5",
          "Included the mass of the electrons in the average; the true Ar is 48.0",
        ],
        answerIndex: 2,
        explanation:
          "Adding the three masses and dividing by 3 treats all three isotopes as equally abundant (33.3% each). Using the weighted mean formula: Ar = (46 × 80 + 48 × 15 + 50 × 5) ÷ 100 = (3680 + 720 + 250) ÷ 100 = 4650 ÷ 100 = 46.5. Because ⁴⁶T dominates at 80%, the true Ar sits close to 46 rather than at 48.0.",
        guideRef: "Relative Atomic Mass from Isotopic Abundances",
        difficulty: "challenge",
        hints: [
          "Why can you not just average 46, 48 and 50 equally when ⁴⁶T makes up 80%?",
          "Compute (46 × 80 + 48 × 15 + 50 × 5) ÷ 100.",
        ],
        strategy: "Always weight each isotopic mass by its natural abundance",
      },
      {
        id: "chem-atoms-bm6-19",
        question:
          "Neutral atom A has electronic configuration 2,8,8,2 and neutral atom B has electronic configuration 2,8,7. Which option correctly predicts the ions they form and the formula of their compound?",
        options: [
          "A forms A²⁻, B forms B⁺, and the compound formula is AB₂",
          "A forms A²⁺, B forms B⁻, and the compound formula is AB₂",
          "A forms A²⁺, B forms B⁻, and the compound formula is A₂B",
          "A forms A⁺, B forms B²⁻, and the compound formula is A₂B",
        ],
        answerIndex: 1,
        explanation:
          "Atom A (2,8,8,2; calcium) loses 2 outer electrons to reach the stable 2,8,8 shell, forming A²⁺. Atom B (2,8,7; chlorine) gains 1 electron to reach 2,8,8, forming B⁻. Two B⁻ ions (total charge 2−) are needed to balance one A²⁺ ion (2+), giving the formula AB₂ (like CaCl₂). A frequent slip is writing A₂B by putting the 2 on the cation instead of the anion.",
        guideRef: "Ion Formation: Electron Loss and Gain",
        difficulty: "challenge",
        hints: [
          "Find the ion charge for A (2 outer electrons) and B (7 outer electrons).",
          "How many B⁻ ions are needed to cancel the charge of one A²⁺ ion?",
        ],
        strategy: "Balance total positive and negative ionic charges to get the formula",
      },
      {
        id: "chem-atoms-bm6-20",
        question:
          "Compare three substances: pure liquid water (H₂O), oxygen gas (O₂) and sea water (salt dissolved in water). Which summary correctly classifies all three and identifies which can be separated by physical methods?",
        options: [
          "H₂O = compound, O₂ = compound, sea water = mixture; H₂O and sea water separate physically",
          "H₂O = mixture, O₂ = element, sea water = compound; only H₂O separates physically",
          "H₂O = compound, O₂ = element, sea water = mixture; all three separate physically",
          "H₂O = compound, O₂ = element, sea water = mixture; only sea water separates physically",
        ],
        answerIndex: 3,
        explanation:
          "H₂O is a compound (two elements chemically bonded; needs a chemical reaction like electrolysis to split), O₂ is a molecular element (only one type of atom; cannot be split into simpler substances), and sea water is a mixture (salt and water are not chemically bonded, so physical methods like distillation or crystallisation separate them). Common traps are calling O₂ a compound because of the subscript 2 or thinking H₂O separates physically.",
        guideRef: "Elements, Compounds and Mixtures",
        difficulty: "challenge",
        hints: [
          "Classify each of H₂O, O₂ and sea water as an element, compound or mixture.",
          "Remember that ONLY mixtures can be separated into their components by physical methods.",
        ],
        strategy: "Classify each substance first, then apply the physical-separation rule only to mixtures",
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
