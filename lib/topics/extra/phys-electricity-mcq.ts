import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-electricity-bm1-11",
    question:
      "Which statement correctly describes the electric field lines around a charged object?",
    options: [
      "They point from negative to positive, and wider spacing shows a stronger field",
      "They point from positive to negative, and wider spacing shows a stronger field",
      "They point from negative to positive, and closer spacing shows a stronger field",
      "They point from positive to negative, and closer spacing shows a stronger field",
    ],
    answerIndex: 3,
    explanation:
      "Electric field lines show the direction of force on a small positive test charge, so they always point from positive to negative. Closer field lines indicate a stronger electric field. A common trap is reversing the arrow direction because electrons are negative, or assuming wider lines represent a stronger region.",
    difficulty: "warmup",
    hints: [
      "Electric field direction is defined using a small positive test charge.",
      "Where is the electric force stronger — where field lines are crowded together or spread far apart?",
    ],
    strategy: "Recall the positive test-charge rule for field direction and line density for strength",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm1-12",
    question:
      "A negatively charged plastic comb is held just above tiny neutral scraps of paper, and the scraps jump up to stick to it. Why does the charged comb attract the neutral paper?",
    options: [
      "Electrons in the paper are pushed to the far side, leaving the nearer side positive so attraction exceeds repulsion",
      "Protons in the paper move rapidly to the nearer side, making the whole scrap of paper permanently positive",
      "Electrons jump across the air gap onto the comb first, giving the paper an overall positive charge before it moves",
      "The comb creates a magnetic field that aligns the paper fibres and pulls them upward regardless of charge",
    ],
    answerIndex: 0,
    explanation:
      "This is electrostatic induction: the negative comb repels electrons in each neutral paper scrap to the far side, leaving a net positive charge on the near side. Because the attracting unlike charges on the near side are slightly closer to the comb than the repelling like charges on the far side, the net force is attraction. A frequent misconception is saying protons move across the paper — protons stay locked in atomic nuclei.",
    difficulty: "warmup",
    hints: [
      "Only electrons can shift within the neutral paper — protons remain fixed in nuclei.",
      "Compare the distance from the comb to the near side of the paper versus the far side.",
    ],
    strategy: "Apply electrostatic induction: induced separation plus inverse distance gives net attraction",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm1-13",
    question:
      "A student wants to measure both the current through a resistor and the potential difference across it. How should the ammeter and voltmeter be connected, and what resistance should each meter have?",
    options: [
      "Ammeter in parallel (high resistance); voltmeter in series (low resistance)",
      "Ammeter in series (high resistance); voltmeter in parallel (low resistance)",
      "Ammeter in series (low resistance); voltmeter in parallel (high resistance)",
      "Ammeter in parallel (low resistance); voltmeter in series (high resistance)",
    ],
    answerIndex: 2,
    explanation:
      "An ammeter must be placed in series so all the circuit current passes through it, and it needs very low resistance so it does not reduce the current. A voltmeter must be placed in parallel across the component to compare the two points, and it needs very high resistance so it draws virtually no current away from the component. Students often swap the resistance properties or confuse series and parallel placement.",
    difficulty: "warmup",
    hints: [
      "Current flows through a component, whereas potential difference is measured between two points across it.",
      "Neither meter should alter the circuit it is measuring — think what resistance achieves this.",
    ],
    strategy: "Match meter connection (series vs parallel) to the non-disturbing resistance requirement",
    guideRef: "Current, Charge and EMF",
  },
  {
    id: "phys-electricity-bm1-14",
    question:
      "In electrostatic spray painting of a metal bicycle frame, the paint droplets are given a negative charge and the metal frame is given a positive charge. Why does this produce an even coat with very little wasted paint?",
    options: [
      "The negative droplets attract each other into a narrow jet and stick by gravity to the frame",
      "The negative droplets repel each other into an even spray and are attracted around the positive frame",
      "The positive frame repels excess paint droplets back to the nozzle so only one layer can form",
      "The charged paint droplets discharge in mid-air and fall vertically onto all sides of the frame",
    ],
    answerIndex: 1,
    explanation:
      "Because like charges repel, the negatively charged paint droplets push apart to form a fine, even mist. Because unlike charges attract, the droplets are pulled strongly toward the positively charged metal frame — even curving around to coat the back ('wrap-around'), which cuts waste. A common trap is thinking the droplets attract each other to stay concentrated, which would cause clumping instead of an even spread.",
    difficulty: "core",
    hints: [
      "Use both rules of electrostatics: how do similarly charged droplets interact with each other?",
      "Now consider how the negatively charged droplets interact with the positively charged metal frame.",
    ],
    strategy: "Combine like-charge repulsion (even spread) with unlike-charge attraction (wrap-around)",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm1-15",
    question:
      "Before aviation fuel is pumped from a tanker into an aircraft, a conducting metal cable connects the tanker to the aircraft and to the ground. What is the main purpose of this earthing (bonding) cable?",
    options: [
      "To supply electrical power from the ground to operate the fuel pump motor safely",
      "To stop friction from occurring between the flowing liquid fuel and the rubber hose",
      "To magnetise the aircraft hull so static charges remain trapped inside the fuel tank",
      "To let static charge built up by fuel friction flow safely away and prevent sparks",
    ],
    answerIndex: 3,
    explanation:
      "Friction between fast-flowing fuel and the delivery pipe transfers electrons and builds up static charge. Without earthing, a sudden spark between the nozzle and aircraft could ignite flammable fuel vapour and cause an explosion. The conducting bonding wire allows charge to flow safely away to earth. A common misconception is claiming earthing prevents friction itself — friction still happens, but charge cannot accumulate to a sparking voltage.",
    difficulty: "core",
    hints: [
      "What builds up when insulating fuel rubs rapidly against a delivery pipe?",
      "Does a conducting earth wire stop friction, or does it prevent charge from accumulating?",
    ],
    strategy: "Trace hazard to prevention: friction → charge build-up → earthing removes charge → no spark",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm1-16",
    question:
      "A battery charger supplies a steady current of 2.5 A until a total charge of 4500 C has flowed into a cell. For how many minutes was the charger running?",
    options: ["30 minutes", "180 minutes", "187.5 minutes", "1800 minutes"],
    answerIndex: 0,
    explanation:
      "Rearranging I = Q / t gives t = Q / I = 4500 C / 2.5 A = 1800 s. Converting seconds to minutes: 1800 / 60 = 30 minutes. A classic exam trap is stopping after dividing 4500 by 2.5 and selecting 1800 minutes without converting seconds into minutes.",
    difficulty: "core",
    hints: [
      "Rearrange I = Q / t to make time t the subject.",
      "The formula gives time in seconds — remember to divide by 60 to convert to minutes.",
    ],
    strategy: "Rearrange t = Q / I, then check the required time unit",
    guideRef: "Current, Charge and EMF",
  },
  {
    id: "phys-electricity-bm1-17",
    question:
      "A buzzer in a circuit has a potential difference of 12 V across its terminals. What does this value of 12 V mean?",
    options: [
      "12 C of charge pass through the buzzer every second it is switched on",
      "12 J of energy are transferred by the buzzer every second it operates",
      "12 J of energy are transferred for every 1 C of charge passing through the buzzer",
      "12 C of charge are needed to transfer 1 J of energy through the buzzer",
    ],
    answerIndex: 2,
    explanation:
      "By definition, voltage (potential difference) is the energy transferred per unit charge passed, and 1 V = 1 J/C. Therefore 12 V means 12 J of electrical energy are transferred for every 1 C of charge passing through the buzzer. Common traps include confusing volts with amperes (coulombs per second) or with watts (joules per second).",
    difficulty: "core",
    hints: [
      "Recall the defining equation V = E / Q and the unit identity 1 V = 1 J/C.",
      "Distinguish carefully between 'per second' (power or current) and 'per coulomb' (voltage).",
    ],
    strategy: "Translate 1 V = 1 J/C directly into a plain-English statement",
    guideRef: "Voltage as Joules per Coulomb & E = Q × V (Edexcel 2.20–2.21)",
  },
  {
    id: "phys-electricity-bm1-18",
    question:
      "A 24 V heating pad transfers 3600 J of electrical energy to thermal energy while switched on. What total charge passes through the heating pad?",
    options: ["0.0067 C", "15 C", "86 400 C", "150 C"],
    answerIndex: 3,
    explanation:
      "Using E = Q × V and rearranging for charge gives Q = E / V = 3600 J / 24 V = 150 C. Common student traps include multiplying E × V to get 86 400 C, or inverting the division (24 / 3600) to get 0.0067 C.",
    difficulty: "core",
    hints: [
      "Write down the equation linking energy E, charge Q, and voltage V.",
      "Rearrange E = Q × V so that Q is on its own.",
    ],
    strategy: "Rearrange E = Q × V to Q = E / V and verify the order of division",
    guideRef: "Voltage as Joules per Coulomb & E = Q × V (Edexcel 2.20–2.21)",
  },
  {
    id: "phys-electricity-bm1-19",
    question:
      "Three suspended insulating rods X, Y and Z are tested. Rod X is known to be negatively charged. Rod X repels rod Y, rod Y attracts rod Z, and rod Z attracts a small neutral aluminium foil ball. What are the charges on Y and Z?",
    options: [
      "Y is negatively charged, and Z must be neutral",
      "Y is negatively charged, and Z must be positively charged",
      "Y is positively charged, and Z must be negatively charged",
      "Y is negatively charged, and Z could be either positive or neutral",
    ],
    answerIndex: 1,
    explanation:
      "Only like charges repel, so since negative X repels Y, rod Y must be negatively charged. Because Y attracts Z, Z could initially be positive or neutral. However, Z also attracts a neutral foil ball — two neutral objects do not attract each other, so Z must be charged (attracting the foil by induction). Therefore Z must be positively charged. The key trap is ignoring the foil-ball clue and concluding Z could still be neutral.",
    difficulty: "challenge",
    hints: [
      "Start with repulsion: repulsion always proves both objects carry the same sign of charge.",
      "Ask yourself whether a neutral rod Z could attract a neutral aluminium foil ball.",
    ],
    strategy: "Use repulsion to fix signs, then use attraction of a neutral object to rule out neutrality",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm1-20",
    question:
      "A 15 V battery pushes a steady current of 0.40 A through a small electric motor for 5 minutes. How much electrical energy is transferred by the battery?",
    options: ["1800 J", "30 J", "120 J", "4500 J"],
    answerIndex: 0,
    explanation:
      "First convert time to seconds: t = 5 × 60 = 300 s. The charge transferred is Q = I × t = 0.40 × 300 = 120 C. Then E = Q × V = 120 × 15 = 1800 J (equivalently E = I × V × t = 0.40 × 15 × 300 = 1800 J). A very common trap is forgetting to convert 5 minutes into seconds, which gives 30 J, or stopping at the charge value of 120 C.",
    difficulty: "challenge",
    hints: [
      "Convert 5 minutes into seconds before calculating charge.",
      "Find Q = I × t first, then substitute Q and V into E = Q × V.",
    ],
    strategy: "Chain Q = I × t into E = Q × V with all quantities in SI base units",
    guideRef: "Voltage as Joules per Coulomb & E = Q × V (Edexcel 2.20–2.21)",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-electricity-bm2-11",
    question:
      "A light-dependent resistor (LDR) is moved from a completely dark cupboard into bright outdoor sunlight. How does its electrical resistance change?",
    options: [
      "It decreases sharply from millions of ohms to a few hundred ohms",
      "It increases sharply from a few hundred ohms to millions of ohms",
      "It stays constant because all resistors obey Ohm's Law at constant temperature",
      "It drops to zero ohms instantly because sunlight produces an electric current",
    ],
    answerIndex: 0,
    explanation:
      "An LDR has a very high resistance (millions of ohms) in the dark and a low resistance (a few hundred ohms) in bright light: more light means lower resistance. A frequent student trap is inverting the relationship and assuming brighter light makes the resistance higher.",
    difficulty: "warmup",
    hints: [
      "Remember the rule for an LDR: bright light means low resistance.",
      "Think about the huge range of an LDR from dark (megaohms) to bright light (hundreds of ohms).",
    ],
    strategy: "Link LDR light level inversely to resistance (more light → lower R)",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm2-12",
    question:
      "Which statement accurately describes how a standard IGCSE negative temperature coefficient (NTC) thermistor behaves and where it is used?",
    options: [
      "Its resistance rises as temperature rises; it is used to switch street lights on at dusk",
      "Its resistance falls as light intensity rises; it is used inside solar-powered garden lamps",
      "Its resistance stays fixed at all temperatures; it is used to limit current in filament lamps",
      "Its resistance falls as temperature rises; it is used in thermostats and fire alarms",
    ],
    answerIndex: 3,
    explanation:
      "An NTC thermistor's resistance is high when cold and low when hot (higher temperature → lower resistance), making it ideal as a temperature sensor in thermostats, fire alarms, ovens and car engines. A common misconception is confusing a thermistor with a metal wire, whose resistance increases with temperature, or mixing up thermistor and LDR applications.",
    difficulty: "warmup",
    hints: [
      "Notice the words 'negative temperature coefficient' — resistance moves in the opposite direction to temperature.",
      "Match the sensor to temperature-sensing devices rather than light-sensing devices.",
    ],
    strategy: "Contrast NTC thermistor (hot → low R) against metal wire (hot → high R)",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm2-13",
    question:
      "Two identical lamps are connected in parallel across a 6 V battery. One lamp filament breaks, creating an open circuit in its branch. What happens to the remaining lamp and the total current from the battery?",
    options: [
      "The remaining lamp goes out completely, and the total battery current drops to zero",
      "The remaining lamp stays at the same brightness, and the total battery current halves",
      "The remaining lamp shines twice as brightly, and the total battery current stays the same",
      "The remaining lamp becomes half as bright, and the total battery current doubles",
    ],
    answerIndex: 1,
    explanation:
      "In a parallel circuit, each branch is connected directly across the full 6 V supply independently. When one branch breaks, the other lamp still has 6 V across it, so its current and brightness are unchanged. Because only one of the two identical branches now draws current, the total current from the battery halves. A common trap is thinking the remaining lamp gets 'all the current' and glows twice as brightly.",
    difficulty: "warmup",
    hints: [
      "In a parallel circuit, does the potential difference across the working branch change when the other branch opens?",
      "Since I_total = I₁ + I₂ and one branch current becomes zero, what happens to I_total?",
    ],
    strategy: "Check branch voltage first in parallel circuits — constant V means constant branch current",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm2-14",
    question:
      "A uniform cylindrical copper wire of diameter d has a resistance of 16 Ω. A second copper wire of the same length and temperature has a diameter of 2d. What is the resistance of the second wire?",
    options: ["32 Ω", "8 Ω", "4 Ω", "64 Ω"],
    answerIndex: 2,
    explanation:
      "Wire resistance is inversely proportional to cross-sectional area (R ∝ 1 / CSA). For a circular cross-section, CSA = πr² = πd² / 4, so doubling the diameter increases the cross-sectional area by a factor of 2² = 4. Four times the area means one quarter of the resistance: 16 Ω / 4 = 4 Ω. A very common exam trap is halving 16 Ω to 8 Ω, forgetting that area scales with the square of diameter.",
    difficulty: "core",
    hints: [
      "How does the cross-sectional area of a circle change when its diameter is doubled?",
      "Since R ∝ 1 / area, divide the original resistance by the area scale factor.",
    ],
    strategy: "Convert diameter change into area factor (d × 2 → A × 4), then apply R ∝ 1/A",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm2-15",
    question:
      "A silicon diode is connected in reverse bias in series with a 12 Ω resistor, an ammeter, and a 6.0 V battery. What reading does the ammeter show?",
    options: ["0 A", "0.50 A", "0.45 A", "2.0 A"],
    answerIndex: 0,
    explanation:
      "A diode allows current to flow in one direction only (forward bias). When connected in reverse bias, its resistance is extremely high and the current is effectively 0 A. A classic student trap is ignoring the diode's orientation and calculating I = V / R = 6.0 / 12 = 0.50 A using the resistor alone.",
    difficulty: "core",
    hints: [
      "Check the bias direction of the diode before doing any Ohm's Law calculation.",
      "What does the I–V graph of a diode show in the reverse-bias (negative voltage) region?",
    ],
    strategy: "Inspect diode orientation first: reverse bias blocks current completely",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm2-16",
    question:
      "In a potential divider circuit, an NTC thermistor of resistance 3000 Ω is connected in series with a 1000 Ω fixed resistor across a 12 V supply. What is the output potential difference across the 1000 Ω fixed resistor?",
    options: ["9.0 V", "4.0 V", "6.0 V", "3.0 V"],
    answerIndex: 3,
    explanation:
      "Using the potential divider formula V_out = V_s × R₂ / (R₁ + R₂) = 12 × 1000 / (3000 + 1000) = 12 × 1000 / 4000 = 3.0 V. Common traps include computing the p.d. across the thermistor instead (9.0 V), or dividing 12 V by 3000/1000 = 3 to get 4.0 V instead of using the total series resistance R₁ + R₂.",
    difficulty: "core",
    hints: [
      "Use V_out = V_s × R₂ / (R₁ + R₂), where R₂ is the resistor across which V_out is taken.",
      "Find the total series resistance (3000 + 1000) first.",
    ],
    strategy: "Apply V_out = V_s × R_target / R_total",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm2-17",
    question:
      "Three resistors with resistances of 12 Ω, 6 Ω and 4 Ω are connected in parallel. What is their combined resistance?",
    options: ["0.5 Ω", "2.0 Ω", "3.0 Ω", "22 Ω"],
    answerIndex: 1,
    explanation:
      "In parallel, 1 / R_T = 1/12 + 1/6 + 1/4 = 1/12 + 2/12 + 3/12 = 6/12 = 1/2, so taking the reciprocal gives R_T = 2.0 Ω. Note that 2.0 Ω is less than the smallest branch resistor (4 Ω), as required. The classic student trap is forgetting the final reciprocal step and picking 0.5 Ω (which is 1 / R_T), or adding the resistances in series to get 22 Ω.",
    difficulty: "core",
    hints: [
      "Write 1 / R_T = 1/12 + 1/6 + 1/4 using a common denominator of 12.",
      "Do not forget to invert your fraction at the end to find R_T!",
    ],
    strategy: "Sum reciprocals with a common denominator, then invert and verify R_T < R_min",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm2-18",
    question:
      "A 9.0 Ω resistor is connected in series with an unknown resistor X across an 18 V supply. A voltmeter connected across the 9.0 Ω resistor reads 6.0 V. What is the resistance of X?",
    options: ["18 Ω", "4.5 Ω", "12 Ω", "27 Ω"],
    answerIndex: 0,
    explanation:
      "In series, the supply voltage is shared: V_X = 18 − 6.0 = 12 V. The current through both resistors is I = V / R = 6.0 / 9.0 = 2/3 A, so R_X = V_X / I = 12 / (2/3) = 18 Ω. Equivalently, since X has twice the p.d. of the 9.0 Ω resistor (12 V vs 6 V), its resistance must be twice as large: 2 × 9.0 = 18 Ω. A common trap is confusing V_X = 12 V with the resistance value itself and choosing 12 Ω.",
    difficulty: "core",
    hints: [
      "Find the potential difference across X using V_total = V₁ + V₂.",
      "Since the same current flows through both resistors, p.d. is directly proportional to resistance.",
    ],
    strategy: "Use series voltage sharing (V_X = V_s − V₁) and either I = V₁/R₁ or voltage ratios",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm2-19",
    question:
      "A 10 Ω resistor is connected in parallel with an unknown resistor Y. The combined resistance of the parallel pair is 6.0 Ω. What is the resistance of Y?",
    options: ["4.0 Ω", "3.75 Ω", "16 Ω", "15 Ω"],
    answerIndex: 3,
    explanation:
      "Using 1 / R_T = 1 / R₁ + 1 / Y gives 1 / Y = 1/6 − 1/10 = 5/30 − 3/30 = 2/30 = 1/15, so Y = 15 Ω. Check: (10 × 15) / (10 + 15) = 150 / 25 = 6.0 Ω. Common student traps include subtracting resistances directly (10 − 6 = 4.0 Ω) or adding reciprocals instead of subtracting them (giving 3.75 Ω).",
    difficulty: "challenge",
    hints: [
      "Start from 1 / R_T = 1 / 10 + 1 / Y and rearrange for 1 / Y.",
      "Subtract 1/10 from 1/6 using a common denominator of 30, then invert.",
    ],
    strategy: "Rearrange the parallel reciprocal equation for the unknown branch, then check with product/sum",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm2-20",
    question:
      "An automatic street-light circuit connects an LDR in series with a fixed resistor across a 9 V supply, with V_out taken across the LDR so the lamp switches on when V_out becomes high. What happens as dusk falls and light levels drop?",
    options: [
      "The LDR resistance drops, so V_out across the LDR decreases and triggers the lamp",
      "The LDR resistance rises, so the fixed resistor takes a larger share of the 9 V and V_out falls",
      "The LDR resistance rises, so the LDR takes a larger share of the 9 V and V_out rises",
      "Both resistances rise together, keeping V_out constant at 4.5 V regardless of darkness",
    ],
    answerIndex: 2,
    explanation:
      "As light intensity decreases at dusk, the LDR's resistance increases greatly. In a series potential divider, voltage is shared in proportion to resistance, so the larger LDR resistance takes a larger fraction of the 9 V supply, making V_out across the LDR rise to switch on the street light. A common trap is mixing up which component V_out is measured across and predicting V_out will fall.",
    difficulty: "challenge",
    hints: [
      "First decide whether the LDR's resistance increases or decreases as it gets dark.",
      "In a series circuit, does the component with the larger resistance get a larger or smaller share of the supply voltage?",
    ],
    strategy: "Trace stimulus → sensor R change → voltage share across the specific output component",
    guideRef: "Sensors: LDRs and Thermistors",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-electricity-bm3-11",
    question:
      "A desk fan has a power rating of 45 W printed on its label. What does a power rating of 45 W mean?",
    options: [
      "The fan transfers 45 J of electrical energy in one minute of operation",
      "The fan requires a potential difference of 45 V to operate normally",
      "The fan draws 45 C of electric charge through its motor every second",
      "The fan transfers 45 J of electrical energy every second it operates",
    ],
    answerIndex: 3,
    explanation:
      "Electrical power is the rate of energy transfer, measured in watts where 1 W = 1 J/s. A 45 W rating therefore means the fan transfers 45 J of electrical energy every second. Common misconceptions include confusing watts with amperes (coulombs per second) or thinking the time base is one minute instead of one second.",
    difficulty: "warmup",
    hints: [
      "Recall the definition of the watt: 1 W = 1 joule per second.",
      "Power measures energy transferred per unit time, not charge or voltage.",
    ],
    strategy: "Use the SI identity 1 W = 1 J/s to interpret power ratings",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-12",
    question:
      "A 12 V car headlamp draws a steady current of 4.0 A for 2 minutes. How much electrical energy is transferred by the headlamp?",
    options: ["5760 J", "96 J", "720 J", "2880 J"],
    answerIndex: 0,
    explanation:
      "Using E = I × V × t with t converted to seconds (2 × 60 = 120 s): E = 4.0 × 12 × 120 = 5760 J. The most frequent student trap is leaving time in minutes (4.0 × 12 × 2 = 96 J) instead of converting minutes into seconds.",
    difficulty: "warmup",
    hints: [
      "Use E = I × V × t.",
      "Convert 2 minutes to seconds before multiplying.",
    ],
    strategy: "Convert time to seconds first, then apply E = IVt",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-13",
    question:
      "A domestic tumble dryer transfers 2.5 kWh of electrical energy during a drying cycle. How much energy is this in megajoules (MJ)?",
    options: ["0.69 MJ", "9.0 MJ", "2.5 MJ", "90 MJ"],
    answerIndex: 1,
    explanation:
      "Since 1 kWh = 3 600 000 J = 3.6 MJ, 2.5 kWh = 2.5 × 3.6 MJ = 9.0 MJ. A common trap is dividing 2.5 by 3.6 (giving 0.69 MJ) or making a factor-of-ten slip to get 90 MJ.",
    difficulty: "warmup",
    hints: [
      "Recall how many megajoules equal 1 kWh: 1 kWh = 1000 W × 3600 s = 3.6 MJ.",
      "Multiply 2.5 by 3.6.",
    ],
    strategy: "Apply the conversion factor 1 kWh = 3.6 MJ",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-14",
    question:
      "A 5.0 Ω heating element dissipates 180 W of thermal power during normal operation. What current flows through the element?",
    options: ["36 A", "30 A", "6.0 A", "18 A"],
    answerIndex: 2,
    explanation:
      "Using P = I²R, rearrange for I² = P / R = 180 / 5.0 = 36 A². Taking the square root gives I = √36 = 6.0 A. The classic student trap is forgetting the final square root and picking 36 A (which is I², not I).",
    difficulty: "core",
    hints: [
      "Choose the power equation that contains P, I and R: P = I²R.",
      "Divide P by R to get I², then remember to take the square root.",
    ],
    strategy: "Rearrange P = I²R to I = √(P / R)",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-15",
    question:
      "An 8.0 Ω loudspeaker coil operates at an electrical power of 32 W. What potential difference is across the coil?",
    options: ["4.0 V", "256 V", "64 V", "16 V"],
    answerIndex: 3,
    explanation:
      "Using P = V² / R, rearrange for V² = P × R = 32 × 8.0 = 256 V². Taking the square root gives V = √256 = 16 V. Common traps include forgetting to take the square root (256 V) or dividing 32 by 8 instead of multiplying (4.0 V).",
    difficulty: "core",
    hints: [
      "Select the power equation linking P, V and R: P = V² / R.",
      "Multiply P by R to find V², then take the square root.",
    ],
    strategy: "Rearrange P = V² / R to V = √(PR)",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-16",
    question:
      "A 1.5 kW electric kettle transfers 450 kJ of electrical energy while heating water. For how many seconds is the kettle switched on?",
    options: ["300 s", "0.30 s", "675 s", "30 s"],
    answerIndex: 0,
    explanation:
      "Convert both prefixes to standard units: P = 1.5 kW = 1500 W and E = 450 kJ = 450 000 J. Rearranging E = Pt gives t = E / P = 450 000 / 1500 = 300 s. (Because both are in kilo-units, 450 / 1.5 = 300 s directly.) A common trap is converting kW to W while leaving 450 kJ unconverted, giving 450 / 1500 = 0.30 s.",
    difficulty: "core",
    hints: [
      "Convert 1.5 kW to watts and 450 kJ to joules so units match.",
      "Rearrange E = P × t for time t = E / P.",
    ],
    strategy: "Match SI prefixes (kJ and kW) before rearranging t = E / P",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-17",
    question:
      "Combining the charge equation Q = I × t with the energy–voltage equation E = Q × V directly derives which formula for electrical energy transferred?",
    options: ["E = V / (I × t)", "E = I × t / V", "E = I × V × t", "E = V × t / I"],
    answerIndex: 2,
    explanation:
      "Substituting Q = I × t directly into E = Q × V replaces Q with I × t to give E = I × V × t (and dividing both sides by t immediately gives P = E / t = I × V). A common algebraic trap is putting V or I in the denominator by confusing E = QV with V = E/Q.",
    difficulty: "core",
    hints: [
      "Start with E = Q × V and replace the symbol Q with the expression I × t.",
      "Check dimensions: (C/s) × (J/C) × s = J.",
    ],
    strategy: "Substitute Q = It directly into E = QV and check unit cancellation",
    guideRef: "Voltage as Joules per Coulomb & E = Q × V (Edexcel 2.20–2.21)",
  },
  {
    id: "phys-electricity-bm3-18",
    question:
      "A 3.0 kW electric oven is switched on for 40 minutes and costs $0.56 to run. What is the price of electricity per kWh?",
    options: ["$0.0047 per kWh", "$0.28 per kWh", "$1.12 per kWh", "$0.14 per kWh"],
    answerIndex: 1,
    explanation:
      "Convert 40 minutes to hours: t = 40 / 60 = 2/3 h. Energy used is E = 3.0 kW × (2/3) h = 2.0 kWh. Rearranging Cost = Energy × Price gives Price = $0.56 / 2.0 kWh = $0.28 per kWh. Common traps include forgetting to convert 40 minutes into hours (giving 120 kWh and $0.0047/kWh) or multiplying $0.56 by 2 instead of dividing ($1.12/kWh).",
    difficulty: "core",
    hints: [
      "First calculate the energy transferred in kWh by converting 40 minutes into hours.",
      "Divide the total cost ($0.56) by the energy in kWh.",
    ],
    strategy: "Find E in kWh first, then rearrange Price = Cost / E",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-19",
    question:
      "Two identical 12 Ω resistors are connected first in series, and then reconnected in parallel, across the same 24 V battery. How many times greater is the total power delivered by the battery in the parallel circuit than in the series circuit?",
    options: ["4 times greater", "2 times greater", "3 times greater", "8 times greater"],
    answerIndex: 0,
    explanation:
      "In series, R_series = 12 + 12 = 24 Ω, so P_series = V² / R_series = 24² / 24 = 24 W. In parallel, R_parallel = (12 × 12) / (12 + 12) = 6 Ω, so P_parallel = V² / R_parallel = 24² / 6 = 96 W. The ratio is 96 / 24 = 4 times greater. A frequent misconception is thinking parallel merely halves the resistance compared with series and choosing 2 times greater, forgetting that series doubles R while parallel halves R (a total factor of 4).",
    difficulty: "challenge",
    hints: [
      "Calculate the total resistance in series and the total resistance in parallel.",
      "Use P = V² / R for each circuit with V = 24 V, then divide P_parallel by P_series.",
    ],
    strategy: "Compare total resistance in both layouts using P = V² / R at fixed supply voltage",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm3-20",
    question:
      "A fully charged 12 V battery stores 129.6 kJ of electrical energy and powers a camping lamp that draws a constant current of 1.5 A. For how many hours can the battery run the lamp before it is fully discharged?",
    options: ["0.50 hours", "1.2 hours", "7.2 hours", "2.0 hours"],
    answerIndex: 3,
    explanation:
      "The lamp's power is P = I × V = 1.5 × 12 = 18 W. Converting stored energy to joules gives E = 129 600 J, so the run time is t = E / P = 129 600 / 18 = 7200 s. Converting seconds to hours: 7200 / 3600 = 2.0 hours. (Check via charge: Q = E / V = 10 800 C, t = Q / I = 7200 s = 2.0 h.) A common trap is dividing 7200 by 1000 to get 7.2 hours instead of dividing by 3600 s/h.",
    difficulty: "challenge",
    hints: [
      "Find the power drawn by the lamp using P = I × V.",
      "Use t = E / P (with E in joules) to get seconds, then divide by 3600 to convert to hours.",
    ],
    strategy: "Calculate P = IV, find time in seconds with t = E/P, then convert to hours",
    guideRef: "Electrical Power and Energy",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-electricity-bm4-11",
    question:
      "What are the standard voltage, current type, and frequency of the UK and Singapore domestic mains electricity supply?",
    options: [
      "230 V d.c. at 50 Hz",
      "230 V a.c. at 50 Hz",
      "110 V a.c. at 60 Hz",
      "230 V a.c. at 230 Hz",
    ],
    answerIndex: 1,
    explanation:
      "The UK and Singapore domestic mains supply is approximately 230 V alternating current (a.c.) at a frequency of 50 Hz, meaning the current goes through 50 complete cycles every second (so it reverses direction 100 times a second). Common traps include labelling mains electricity as d.c. (direct current has 0 Hz frequency) or confusing the voltage value with the frequency.",
    difficulty: "warmup",
    hints: [
      "Does domestic mains electricity use direct current or alternating current?",
      "Recall both standard figures for UK/Singapore mains: voltage in volts and frequency in hertz.",
    ],
    strategy: "Recall standard mains constants: 230 V, a.c., 50 Hz",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-12",
    question:
      "Which statement accurately contrasts direct current (d.c.) and alternating current (a.c.)?",
    options: [
      "Direct current reverses direction 50 times a second, whereas alternating current stays steady",
      "Direct current comes from power-station generators, whereas alternating current comes from cells",
      "Direct current carries no voltage drop, whereas alternating current carries energy only in one half-cycle",
      "Direct current flows in one direction only, whereas alternating current repeatedly reverses direction",
    ],
    answerIndex: 3,
    explanation:
      "Direct current (d.c.), supplied by cells and batteries, flows steadily in one direction only from fixed positive and negative terminals. Alternating current (a.c.), supplied by generators and the mains, repeatedly reverses direction many times each second. Students sometimes wrongly associate batteries with a.c. or think a.c. delivers energy only in the positive half-cycle.",
    difficulty: "warmup",
    hints: [
      "Think about the literal meanings of 'direct' (one way) and 'alternating' (back and forth).",
      "Match batteries/cells to one type and mains/generators to the other.",
    ],
    strategy: "Pair definition (direction behaviour) with typical source for d.c. vs a.c.",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-13",
    question:
      "Which statement correctly identifies the insulation colour and electrical potential of the live wire in a UK mains cable?",
    options: [
      "Brown insulation; carries the alternating potential of about 230 V",
      "Blue insulation; carries the alternating potential of about 230 V",
      "Brown insulation; connects the metal outer case directly to ground at 0 V",
      "Green and yellow insulation; completes the normal return path at 0 V",
    ],
    answerIndex: 0,
    explanation:
      "In a UK mains plug and cable, the live wire has brown insulation and carries the dangerous alternating potential (~230 V). Blue is the neutral wire (~0 V, completing the circuit) and green/yellow is the earth wire (0 V, safety path to ground). A common trap is mixing up brown (live) and blue (neutral).",
    difficulty: "warmup",
    hints: [
      "Memory aid: 'bRown' goes to the Right (Live), 'bLue' goes to the Left (Neutral).",
      "Which wire is at the dangerous ~230 V alternating potential?",
    ],
    strategy: "Recall the three UK wire colours paired with their potentials and roles",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-14",
    question:
      "Why is mains electricity distributed as alternating current (a.c.) rather than direct current (d.c.)?",
    options: [
      "Alternating current produces zero heating effect in overhead power cables during transmission",
      "Alternating current travels much faster through copper wires than direct current does",
      "Alternating current voltages are easily stepped up and down using transformers for efficient transmission",
      "Alternating current cannot give a fatal electric shock because the current keeps reversing direction",
    ],
    answerIndex: 2,
    explanation:
      "Mains supplies use a.c. because transformers require a changing current to operate, making it easy to step voltages up for low-loss long-distance transmission and step them back down for safe domestic use. A dangerous misconception is thinking a.c. causes no cable heating or cannot cause lethal electric shocks.",
    difficulty: "core",
    hints: [
      "Think about how grid voltages are changed between power stations, pylons, and homes.",
      "Which electrical device changes voltage efficiently and requires alternating current?",
    ],
    strategy: "Link a.c. mains distribution directly to transformer voltage step-up and step-down",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-15",
    question:
      "A 230 V kitchen blender has a power rating of 920 W. From standard UK cartridge fuses rated at 3 A, 5 A and 13 A, which fuse should be fitted in its plug?",
    options: [
      "3 A, because a lower fuse rating always gives safer protection against overheating",
      "13 A, because kitchen appliances with electric motors should always use the largest fuse",
      "No fuse is needed because 920 W is well below the 230 V mains threshold",
      "5 A, because the normal current is 4.0 A and the fuse must be just above this value",
    ],
    answerIndex: 3,
    explanation:
      "The normal operating current is I = P / V = 920 W / 230 V = 4.0 A. A fuse must be rated just above the normal current, so 5 A is correct. A 3 A fuse would blow as soon as the blender is switched on, while a 13 A fuse would allow a dangerous fault current of up to 13 A to flow without blowing, risking cable overheating and fire.",
    difficulty: "core",
    hints: [
      "Calculate the normal operating current using I = P / V.",
      "Select the smallest standard fuse rating that is strictly greater than this operating current.",
    ],
    strategy: "Compute I = P / V, then pick the next standard fuse rating above I",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-16",
    question:
      "Inside a metal-cased washing machine, the live wire breaks loose and touches the metal casing. How do the earth wire and fuse work together to protect a user?",
    options: [
      "The earth wire provides a low-resistance path to ground, causing a large current surge that melts the fuse",
      "The earth wire adds high resistance to the casing, reducing the casing voltage to a harmless 12 V",
      "The earth wire absorbs the excess electrons until the machine finishes its cycle without blowing the fuse",
      "The earth wire redirects current into the neutral wire so the washing machine continues running safely",
    ],
    answerIndex: 0,
    explanation:
      "Because the earth wire connects the metal case directly to ground through a very low-resistance path, a live-to-case fault causes a huge surge of current through the live wire and earth wire. This large current immediately exceeds the fuse rating, melting the fuse in the live wire and disconnecting the appliance from the 230 V supply. A common misconception is thinking the earth wire works by having high resistance to block current.",
    difficulty: "core",
    hints: [
      "Does the earth wire have high resistance or low resistance?",
      "What happens to the current in the live wire — and therefore to the fuse — when a very low-resistance fault path forms?",
    ],
    strategy: "Chain the fault sequence: live touches metal case → low-R earth path → huge current → fuse melts",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-17",
    question:
      "What is a key practical advantage of a circuit breaker compared with a cartridge fuse in a household consumer unit?",
    options: [
      "A circuit breaker replaces the need for an earth wire on all metal-cased appliances",
      "A circuit breaker trips open automatically when current is too high and can simply be reset",
      "A circuit breaker melts at a lower temperature so it is cheaper to throw away and replace",
      "A circuit breaker reduces the mains voltage smoothly instead of cutting off the circuit",
    ],
    answerIndex: 1,
    explanation:
      "A circuit breaker is an electromagnetic or electronic switch that trips and opens the circuit when current exceeds its set limit; once the fault is cleared, it can be reset at the flick of a switch, unlike a fuse which melts and must be replaced. A common trap is thinking a circuit breaker eliminates the need for earthing metal-cased appliances.",
    difficulty: "core",
    hints: [
      "Compare what you have to do after a fuse blows versus after a circuit breaker trips.",
      "Check whether a circuit breaker melts like a fuse or opens a mechanical/electromagnetic switch.",
    ],
    strategy: "Contrast resettable trip switch (circuit breaker) vs single-use melting wire (fuse)",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-18",
    question:
      "Why must the wall switch for a ceiling light be wired into the live wire rather than the neutral wire?",
    options: [
      "The neutral wire carries zero current during normal operation, so a switch there cannot turn the lamp off",
      "A switch placed in the neutral wire causes the lamp to run at half brightness even when closed",
      "The live wire has thicker insulation, so switches only fit mechanically onto brown cables",
      "Opening a switch in the neutral wire leaves the lamp fitting connected to the dangerous 230 V live wire",
    ],
    answerIndex: 3,
    explanation:
      "If the switch were in the neutral wire, switching it off would break the loop and extinguish the lamp, yet the lamp holder would remain directly connected to the 230 V live wire — posing a severe electric shock hazard to anyone changing the bulb. Placing the switch in the live wire isolates the fitting from 230 V when off. A common trap is believing the neutral wire carries no current when the lamp is on — it carries the exact same current as the live wire.",
    difficulty: "core",
    hints: [
      "Suppose the switch is opened while placed in the neutral wire: which wire is still joined to the lamp socket?",
      "Remember this follows the exact same safety rule as fuse placement.",
    ],
    strategy: "Check whether the appliance remains at 230 V live potential when the switch is open",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm4-19",
    question:
      "A 12 V battery is connected to a 4.0 Ω resistor in series with two parallel branches, each containing an 8.0 Ω resistor. One 8.0 Ω branch includes an open switch. When this switch is closed, how does the reading on an ammeter next to the battery change?",
    options: [
      "It decreases from 1.5 A to 1.0 A",
      "It stays constant at 1.0 A",
      "It increases from 1.0 A to 1.5 A",
      "It doubles from 1.0 A to 2.0 A",
    ],
    answerIndex: 2,
    explanation:
      "With the switch open, only one 8.0 Ω resistor is connected in series with the 4.0 Ω resistor, so R_T = 4.0 + 8.0 = 12 Ω and I = 12 / 12 = 1.0 A. Closing the switch puts the two 8.0 Ω resistors in parallel (R_p = 8.0 / 2 = 4.0 Ω), making R_T = 4.0 + 4.0 = 8.0 Ω and I = 12 / 8.0 = 1.5 A. A common student trap is thinking closing an identical parallel branch always doubles total current (to 2.0 A), forgetting that the 4.0 Ω series resistor stays unchanged.",
    difficulty: "challenge",
    hints: [
      "Find R_total and current with the switch open (simple series circuit).",
      "Then find R_total and current with the switch closed (two 8.0 Ω resistors in parallel, in series with 4.0 Ω).",
    ],
    strategy: "Analyse the circuit twice — before and after closing the switch — using total resistance",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm4-20",
    question:
      "A 12 V supply is connected across an NTC thermistor in series with a 400 Ω fixed resistor. At 20 °C the thermistor has a resistance of 800 Ω, and at 60 °C its resistance drops to 200 Ω. By how much does the potential difference across the 400 Ω fixed resistor increase from 20 °C to 60 °C?",
    options: ["4.0 V", "8.0 V", "2.0 V", "6.0 V"],
    answerIndex: 0,
    explanation:
      "At 20 °C: V₁ = 12 × 400 / (800 + 400) = 12 × 400 / 1200 = 4.0 V. At 60 °C: V₂ = 12 × 400 / (200 + 400) = 12 × 400 / 600 = 8.0 V. The increase in p.d. across the 400 Ω resistor is 8.0 − 4.0 = 4.0 V. A common trap is reporting the final voltage (8.0 V) instead of the increase (V₂ − V₁).",
    difficulty: "challenge",
    hints: [
      "Calculate V_out across the 400 Ω resistor at 20 °C using V_out = V_s × R₂ / (R₁ + R₂).",
      "Repeat at 60 °C, then subtract the initial voltage from the final voltage.",
    ],
    strategy: "Compute V_out at both temperatures and take the difference ΔV",
    guideRef: "Sensors: LDRs and Thermistors",
  },
];

const paper5Questions: MCQ[] = [
  {
    id: "phys-electricity-bm5-01",
    question:
      "How does an electrostatic smoke precipitator inside a factory chimney remove soot and dust particles from exhaust gases?",
    options: [
      "It heats the chimney walls so soot particles evaporate before reaching the open air",
      "It uses neutral metal meshes that push uncharged dust particles back down the flue",
      "It gives smoke particles an electric charge so they are attracted to oppositely charged collector plates",
      "It passes alternating current through the exhaust gas to neutralise all smoke particles into water",
    ],
    answerIndex: 2,
    explanation:
      "In an electrostatic precipitator, rising smoke and dust particles are given an electric charge and then pass by oppositely charged metal plates. Unlike charges attract, pulling the smoke particles onto the plates so cleaner exhaust gas leaves the chimney. A common trap is confusing electrostatic attraction with neutral mechanical filtration or thermal evaporation.",
    difficulty: "warmup",
    hints: [
      "Recall how static electricity is used to clean exhaust gases in chimneys.",
      "What rule of electrostatics causes charged particles to move onto collector plates?",
    ],
    strategy: "Apply charging + unlike-charge attraction to electrostatic precipitators",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm5-02",
    question:
      "In an inkjet printer, tiny droplets of liquid ink are given an electric charge just before passing between two charged metal plates. What is the function of these charged plates?",
    options: [
      "They exert an electric force that deflects each droplet so it lands at the exact spot on the paper",
      "They heat the ink droplets rapidly so the printed letters dry instantly on the paper",
      "They neutralise the charged ink droplets so the droplets do not stick to the paper fibres",
      "They push ink upward back into the cartridge whenever the page margin is blank",
    ],
    answerIndex: 0,
    explanation:
      "In an inkjet printer, charged ink droplets experience an electric force as they pass between charged deflection plates. Varying the charge on the plates steers each tiny droplet to land accurately at the intended position on the paper. A common misconception is mixing up the inkjet printer with a photocopier's heat-fixing roller, which fuses dry toner powder rather than steering liquid droplets.",
    difficulty: "warmup",
    hints: [
      "What happens when a charged particle enters the electric field between charged plates?",
      "Distinguish inkjet printers (deflecting charged droplets) from photocopiers (toner fixed by heat).",
    ],
    strategy: "Link charged droplets + charged plates → controlled electrostatic deflection",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm5-03",
    question:
      "A mains electric drill has a symbol showing one square inside another square printed on its casing. What does this double-square symbol indicate?",
    options: [
      "The drill contains two separate fuses wired into both the live and neutral cables",
      "The drill operates safely on both 110 V and 230 V supplies without a transformer",
      "The drill has a metal outer body that must be connected to two earth wires",
      "The drill is double insulated (Class II) and does not require an earth wire",
    ],
    answerIndex: 3,
    explanation:
      "The double-square symbol marks a Class II (double-insulated) appliance, which has two independent layers of insulation around live parts and a non-conducting (typically plastic) outer casing. Because the exterior cannot become live even during an internal fault, no earth wire is needed. A common trap is thinking the two squares mean two fuses or two earth wires.",
    difficulty: "warmup",
    hints: [
      "Recall which safety feature is represented by a square inside a square on appliances with plastic cases.",
      "Does a plastic-cased Class II appliance need an earth wire?",
    ],
    strategy: "Identify the double-square icon as Class II double insulation (no earth wire)",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm5-04",
    question:
      "When a simple torch circuit containing a dry cell and a lamp is switched on, in which direction do electrons actually travel through the connecting wires?",
    options: [
      "From the positive terminal of the cell, through the lamp, to the negative terminal",
      "From the negative terminal of the cell, through the lamp, to the positive terminal",
      "Back and forth 50 times every second between the cell terminals and the lamp",
      "Outward from both terminals simultaneously until they meet inside the lamp filament",
    ],
    answerIndex: 1,
    explanation:
      "Because electrons are negatively charged, they are repelled from the negative terminal and attracted toward the positive terminal, flowing externally from negative to positive. Conventional current is drawn in the opposite direction (positive to negative) only because the convention was chosen before electrons were discovered. Mixing up electron flow with conventional current is one of the most frequent exam errors.",
    difficulty: "warmup",
    hints: [
      "Check whether the question asks for conventional current or actual electron flow.",
      "Electrons carry negative charge — which battery terminal repels them and which attracts them?",
    ],
    strategy: "Separate actual electron flow (− to +) from conventional current (+ to −)",
    guideRef: "Current, Charge and EMF",
  },
  {
    id: "phys-electricity-bm5-05",
    question:
      "Factories assembling sensitive microchips often maintain humid air, use conductive flooring, and apply anti-static sprays. How do these measures protect the electronic components?",
    options: [
      "They allow static charge to leak away gradually so sudden damaging discharges do not occur",
      "They increase the electrical resistance of the room so electrons cannot leave people's shoes",
      "They remove all electrons from the air so insulators can never become charged by friction",
      "They step down the mains voltage across workbenches so circuit breakers cannot trip",
    ],
    answerIndex: 0,
    explanation:
      "Sudden electrostatic discharges can destroy sensitive electronic components. Conductive flooring, anti-static sprays, and humid (damp) air provide gentle conducting paths that allow static charge to leak away continuously before high voltages can build up. A common trap is thinking anti-static measures work by increasing resistance — higher insulation actually traps static charge and makes shocks worse.",
    difficulty: "core",
    hints: [
      "Does static charge build up more easily in very dry insulating conditions or slightly conductive conditions?",
      "Think about how damp air and conductive floors prevent charge from accumulating.",
    ],
    strategy: "Link anti-static controls to gradual charge leakage preventing sudden discharge",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm5-06",
    question:
      "Which statement accurately compares electromotive force (e.m.f.) and potential difference (p.d.) in a circuit?",
    options: [
      "e.m.f. is measured in newtons because it is a force, while p.d. is measured in volts",
      "e.m.f. is energy transferred per second by a battery, while p.d. is charge per second in a resistor",
      "e.m.f. is the energy taken from charge by a resistor, while p.d. is energy supplied by a battery",
      "Both equal W / Q in volts, but e.m.f. is energy supplied by a source and p.d. is energy transferred by a component",
    ],
    answerIndex: 3,
    explanation:
      "Both e.m.f. and p.d. are defined by V = W / Q and measured in volts (J/C). The distinction is direction of energy transfer: e.m.f. is the electrical energy transferred per unit charge BY a source (such as a battery or generator) TO the circuit, whereas p.d. is the energy transferred per unit charge BY a component (such as a lamp or resistor) between two circuit points. A classic trap is taking the word 'force' in e.m.f. literally and picking newtons.",
    difficulty: "core",
    hints: [
      "Despite the historical word 'force', check the formula ε = W / Q and unit of e.m.f.",
      "Compare which part of the circuit puts energy in (source) versus transfers energy out (component).",
    ],
    strategy: "Distinguish e.m.f. (source input, W/Q) from p.d. (component output, W/Q)",
    guideRef: "Current, Charge and EMF",
  },
  {
    id: "phys-electricity-bm5-07",
    question:
      "An electric motor transfers 4.8 kJ of energy while 400 C of charge flows through it. What is the potential difference across the motor?",
    options: ["0.012 V", "83 V", "12 V", "1.2 V"],
    answerIndex: 2,
    explanation:
      "Convert 4.8 kJ to joules: E = 4800 J. Rearranging E = Q × V gives V = E / Q = 4800 J / 400 C = 12 V. A very common student trap is forgetting to convert kilojoules into joules, computing 4.8 / 400 = 0.012 V, or dividing charge by energy to get 83 V.",
    difficulty: "core",
    hints: [
      "Convert 4.8 kJ into joules before substituting into the equation.",
      "Use V = E / Q.",
    ],
    strategy: "Convert kJ to J, then calculate V = E / Q",
    guideRef: "Voltage as Joules per Coulomb & E = Q × V (Edexcel 2.20–2.21)",
  },
  {
    id: "phys-electricity-bm5-08",
    question:
      "A student records four voltage–current pairs for an electrical component: (2.0 V, 0.40 A), (4.0 V, 0.80 A), (6.0 V, 1.00 A), and (8.0 V, 1.15 A). What can be concluded about this component?",
    options: [
      "It is an ohmic conductor across the entire 0–8.0 V range with constant resistance 5.0 Ω",
      "Its resistance is 5.0 Ω up to 4.0 V, then increases above 4.0 V so it is non-ohmic overall",
      "Its resistance decreases steadily as voltage increases, matching an NTC thermistor",
      "It conducts in one direction only, matching a silicon diode below its threshold voltage",
    ],
    answerIndex: 1,
    explanation:
      "Calculating R = V / I at each reading gives: 2.0/0.40 = 5.0 Ω, 4.0/0.80 = 5.0 Ω, 6.0/1.00 = 6.0 Ω, and 8.0/1.15 ≈ 7.0 Ω. Because R is constant up to 4.0 V and then increases as current rises (typical of a filament lamp heating up), the component is non-ohmic over the full range. A common student trap is seeing current increase with voltage and wrongly concluding resistance is decreasing.",
    difficulty: "core",
    hints: [
      "Calculate R = V / I for each of the four pairs of readings.",
      "Check whether R stays constant, increases, or decreases as voltage rises from 2.0 V to 8.0 V.",
    ],
    strategy: "Compute R = V / I at every data point to test for ohmic behaviour",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm5-09",
    question:
      "A uniform constantan wire of length 0.50 m and cross-sectional area 0.20 mm² has a resistance of 1.2 Ω. What is the resistance of a second constantan wire at the same temperature with length 1.50 m and cross-sectional area 0.10 mm²?",
    options: ["1.8 Ω", "3.6 Ω", "0.20 Ω", "7.2 Ω"],
    answerIndex: 3,
    explanation:
      "Since R ∝ L / CSA for the same material and temperature: tripling the length (0.50 m → 1.50 m) multiplies R by 3, and halving the cross-sectional area (0.20 mm² → 0.10 mm²) multiplies R by 2. The combined factor is 3 × 2 = 6, giving 1.2 Ω × 6 = 7.2 Ω. A common trap is multiplying by 1/2 instead of 2 when the area halves, giving 1.8 Ω.",
    difficulty: "core",
    hints: [
      "Find the factor by which length changes (1.50 / 0.50) and the factor by which area changes (0.10 / 0.20).",
      "Longer wire means higher R; thinner wire ALSO means higher R.",
    ],
    strategy: "Multiply the separate length factor and inverse-area factor together",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm5-10",
    question:
      "An NTC thermistor and a fixed resistor are connected in series across a 9 V supply to build a fire alarm that triggers when V_out rises above 6 V. Where should V_out be connected, and why?",
    options: [
      "Across the fixed resistor, because rising temperature lowers the thermistor's resistance so the fixed resistor gets a larger share of 9 V",
      "Across the thermistor, because rising temperature increases the thermistor's resistance so it gets a larger share of 9 V",
      "Across the thermistor, because rising temperature lowers the thermistor's resistance so it takes a larger share of 9 V",
      "Across the fixed resistor, because rising temperature increases the fixed resistor's resistance above that of the thermistor",
    ],
    answerIndex: 0,
    explanation:
      "When a fire raises the temperature, the NTC thermistor's resistance falls. In a series potential divider, the p.d. across the thermistor decreases while the p.d. across the fixed resistor rises to keep V₁ + V₂ = 9 V. Taking V_out across the fixed resistor therefore produces a rising output voltage when hot to trigger the alarm. A common misconception is assuming lower resistance takes a larger share of the supply voltage.",
    difficulty: "core",
    hints: [
      "What happens to an NTC thermistor's resistance during a fire?",
      "If one resistor in a series divider drops in resistance, which resistor receives the rising share of the 9 V supply?",
    ],
    strategy: "Hot → lower R_thermistor → lower V_thermistor → higher V_fixed",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm5-11",
    question:
      "A 6.0 V supply is connected across an LDR in series with a 2.0 kΩ fixed resistor. In dim light, the LDR has a resistance of 6.0 kΩ. What is the potential difference across the LDR?",
    options: ["1.5 V", "4.5 V", "2.0 V", "3.0 V"],
    answerIndex: 1,
    explanation:
      "The total series resistance is 6.0 + 2.0 = 8.0 kΩ. The p.d. across the LDR is V_LDR = 6.0 × (6.0 / 8.0) = 4.5 V. (Check: p.d. across the 2.0 kΩ resistor is 6.0 × 2.0 / 8.0 = 1.5 V; 4.5 + 1.5 = 6.0 V.) A frequent trap is calculating the p.d. across the fixed resistor instead and picking 1.5 V.",
    difficulty: "core",
    hints: [
      "Check which component the question asks for: the p.d. across the LDR (6.0 kΩ).",
      "Apply V_LDR = V_s × R_LDR / (R_LDR + R_fixed).",
    ],
    strategy: "Confirm target component before applying V_out = V_s × R_target / R_total",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm5-12",
    question:
      "Five identical 30 Ω resistors are connected in parallel across a 12 V power supply. What is the total current drawn from the supply?",
    options: ["0.080 A", "0.40 A", "2.0 A", "12.5 A"],
    answerIndex: 2,
    explanation:
      "Each parallel branch has 12 V across it, so the current in one branch is I_branch = 12 / 30 = 0.40 A. With 5 identical branches, I_total = 5 × 0.40 = 2.0 A. (Alternatively, R_T = 30 / 5 = 6.0 Ω and I_total = 12 / 6.0 = 2.0 A.) Common student traps include giving the current in just one branch (0.40 A) or connecting the five resistors in series (R_T = 150 Ω, giving 0.080 A).",
    difficulty: "core",
    hints: [
      "Either find the current through one 30 Ω branch at 12 V and multiply by 5, or find R_T = 30 / 5 first.",
      "Remember that parallel currents add together.",
    ],
    strategy: "For n identical parallel branches, use I_total = n × (V / R) or R_T = R / n",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm5-13",
    question:
      "A 230 V electric kettle rated at 2.3 kW boils a mug of water in 90 seconds. What total charge passes through the heating element during those 90 seconds?",
    options: ["900 C", "10 C", "0.90 C", "207 000 C"],
    answerIndex: 0,
    explanation:
      "First convert power to watts: P = 2.3 kW = 2300 W. The current is I = P / V = 2300 / 230 = 10 A, so the charge transferred in 90 s is Q = I × t = 10 × 90 = 900 C. (Check using energy: E = 2300 × 90 = 207 000 J, and Q = E / V = 207 000 / 230 = 900 C.) Common traps include forgetting to convert kW to W (giving 0.90 C), stopping at the current of 10 A, or selecting the energy in joules (207 000).",
    difficulty: "core",
    hints: [
      "Convert 2.3 kW to watts and find the current using I = P / V.",
      "Then multiply current by time in seconds: Q = I × t.",
    ],
    strategy: "Bridge power to charge via I = P / V followed by Q = I × t",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm5-14",
    question:
      "A student compares current–time graphs for a 1.5 V dry cell and for the 230 V, 50 Hz mains supply connected to a resistor. How do the two graphs look?",
    options: [
      "Both graphs are steady flat lines above zero, with the mains trace simply plotted higher up",
      "The cell trace is a wave crossing positive and negative; the mains trace is a steady flat line",
      "Both traces are waves staying wholly above zero, pulsing on and off 50 times each second",
      "The cell trace is a steady flat line on one side of zero; the mains trace alternates positive and negative",
    ],
    answerIndex: 3,
    explanation:
      "A cell supplies steady direct current (d.c.), which appears as a constant horizontal line on one side of the zero axis. The 50 Hz mains supplies alternating current (a.c.), which appears as a wave swinging symmetrically positive and negative 50 full cycles every second. A frequent trap is thinking a.c. stays above zero and merely pulses up and down without reversing sign.",
    difficulty: "core",
    hints: [
      "What does crossing the horizontal (zero) axis on a current–time graph represent?",
      "Match a steady one-direction current to a flat line and a reversing current to a wave crossing zero.",
    ],
    strategy: "Link sign reversal of current to crossing the zero axis on an I–t graph",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm5-15",
    question:
      "When a potential difference of 2.0 V is applied across a filament lamp, the current is 0.40 A. When the potential difference is raised to 6.0 V, the current rises to 0.75 A. By how much does the filament's resistance increase?",
    options: ["5.0 Ω", "8.0 Ω", "3.0 Ω", "11.4 Ω"],
    answerIndex: 2,
    explanation:
      "Calculate resistance at each voltage using R = V / I: at 2.0 V, R₁ = 2.0 / 0.40 = 5.0 Ω; at 6.0 V, R₂ = 6.0 / 0.75 = 8.0 Ω. The increase in resistance is R₂ − R₁ = 8.0 − 5.0 = 3.0 Ω. A common trap is finding ΔV / ΔI = (6.0 − 2.0) / (0.75 − 0.40) = 11.4 Ω, which is the inverse slope of the secant rather than the change in resistance R = V / I, or stopping at R₂ = 8.0 Ω.",
    difficulty: "challenge",
    hints: [
      "Resistance at any point on a non-linear I–V curve is always R = V / I at that point (not ΔV / ΔI).",
      "Find R₁ at 2.0 V and R₂ at 6.0 V separately, then subtract.",
    ],
    strategy: "Compute R = V / I individually at each operating point before taking ΔR",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm5-16",
    question:
      "A technician builds a circuit using a 20 V power pack connected to a 2.0 Ω ballast resistor in series with two parallel heater branches of 12 Ω and 4.0 Ω. How much electrical power is dissipated in the 4.0 Ω branch?",
    options: ["12 W", "36 W", "64 W", "100 W"],
    answerIndex: 1,
    explanation:
      "First find the parallel pair's resistance: R_p = (12 × 4) / (12 + 4) = 48 / 16 = 3.0 Ω. Total resistance is R_T = 2.0 + 3.0 = 5.0 Ω, so total current is I = 20 / 5.0 = 4.0 A. The p.d. across the 2.0 Ω ballast resistor is 4.0 × 2.0 = 8.0 V, leaving V_p = 20 − 8.0 = 12 V across both parallel branches. Therefore P(4.0 Ω) = V_p² / R = 12² / 4.0 = 144 / 4.0 = 36 W. Common traps include using the full 20 V supply across the 4.0 Ω branch (giving 100 W), using the total 4.0 A current through it (giving 64 W), or finding the power in the 12 Ω branch instead (12 W).",
    difficulty: "challenge",
    hints: [
      "Combine the 12 Ω and 4.0 Ω parallel branches first, then add 2.0 Ω to find total current.",
      "Find the p.d. across the parallel pair (V_p = I_total × R_p), then apply P = V_p² / R to the 4.0 Ω branch.",
    ],
    strategy: "Reduce parallel block → find I_total → find V_parallel → compute branch power",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm5-17",
    question:
      "A 9.0 V battery powers a 1.5 kΩ fixed resistor in series with an LDR. At dusk, a voltmeter connected across the 1.5 kΩ fixed resistor reads 3.0 V. What is the resistance of the LDR at this light level?",
    options: ["0.75 kΩ", "4.5 kΩ", "3.0 kΩ", "6.0 kΩ"],
    answerIndex: 2,
    explanation:
      "Because the supply is 9.0 V and the fixed resistor has 3.0 V across it, the p.d. across the LDR is 9.0 − 3.0 = 6.0 V. Since the same current flows through both in series, resistance is proportional to p.d.: V_LDR is twice V_fixed (6.0 V vs 3.0 V), so R_LDR = 2 × 1.5 kΩ = 3.0 kΩ. Common traps include reporting the total circuit resistance (4.5 kΩ), inverting the ratio (0.75 kΩ), or mistaking 6.0 V directly for 6.0 kΩ.",
    difficulty: "challenge",
    hints: [
      "Find the p.d. across the LDR by subtracting 3.0 V from the 9.0 V supply.",
      "Compare the ratio V_LDR : V_fixed with R_LDR : R_fixed.",
    ],
    strategy: "Use the series potential divider ratio R_LDR / R_fixed = V_LDR / V_fixed",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm5-18",
    question:
      "A shop replaces ten 50 W halogen spotlights with ten 5 W LED spotlights. All ten lights run for 10 hours every day, and electricity costs $0.30 per kWh. How much money does the shop save on electricity each day?",
    options: ["$0.14", "$0.15", "$1.50", "$1.35"],
    answerIndex: 3,
    explanation:
      "Each replacement saves 50 W − 5 W = 45 W, so ten lamps save 10 × 45 W = 450 W = 0.45 kW. Over 10 hours, daily energy saved is 0.45 kW × 10 h = 4.5 kWh. At $0.30 per kWh, the daily saving is 4.5 × $0.30 = $1.35. Common student traps include calculating the full cost of the old halogen lamps without subtracting the LEDs ($1.50), calculating only the LED running cost ($0.15), or forgetting to multiply by 10 lamps ($0.135 ≈ $0.14).",
    difficulty: "challenge",
    hints: [
      "Find the total power saved across all ten lamps in kilowatts first.",
      "Multiply saved power (kW) × 10 hours × $0.30 per kWh.",
    ],
    strategy: "Compute net power saved ΔP in kW first, then ΔCost = ΔP × t × rate",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm5-19",
    question:
      "When a steady current of 0.25 A flows through a small heating coil for 80 s, the coil transfers 120 J of thermal energy. What is the resistance of the coil?",
    options: ["6.0 Ω", "24 Ω", "1.5 Ω", "48 Ω"],
    answerIndex: 1,
    explanation:
      "First find the charge passed: Q = I × t = 0.25 × 80 = 20 C. Next find the p.d. across the coil using E = Q × V: V = E / Q = 120 / 20 = 6.0 V. Finally apply Ohm's Law: R = V / I = 6.0 / 0.25 = 24 Ω. (Check via power: P = 120 / 80 = 1.5 W, and R = P / I² = 1.5 / 0.0625 = 24 Ω.) Common traps include stopping at the voltage value of 6.0 V or the power value of 1.5 W.",
    difficulty: "challenge",
    hints: [
      "Use Q = I × t to find the charge that passed in 80 s, then find V = E / Q.",
      "Once you have V and I, calculate resistance with R = V / I (or use P = E / t and R = P / I²).",
    ],
    strategy: "Chain Q = It → V = E/Q → R = V/I (and verify with R = P/I²)",
    guideRef: "Voltage as Joules per Coulomb & E = Q × V (Edexcel 2.20–2.21)",
  },
  {
    id: "phys-electricity-bm5-20",
    question:
      "A student accidentally connects a voltmeter in series with a 6.0 V battery and a 12 Ω lamp instead of in parallel across the lamp. What will she observe?",
    options: [
      "The lamp does not light because the voltmeter's very high resistance reduces current almost to zero, and the voltmeter reads nearly 6.0 V",
      "The lamp glows normally at 0.50 A because a voltmeter lets all current pass unchanged, and the voltmeter reads 0 V",
      "The lamp glows far brighter than normal because the voltmeter adds extra energy, and the voltmeter reads 12 V",
      "A dangerous short circuit occurs because the voltmeter has very low resistance, causing the connecting wires to overheat",
    ],
    answerIndex: 0,
    explanation:
      "A voltmeter is built with a very high resistance so it normally draws negligible current when connected in parallel. Placed in series instead, its huge resistance dominates the loop, reducing current practically to zero so the lamp cannot light — and nearly all of the 6.0 V supply drops across the voltmeter itself. A frequent misconception is confusing a voltmeter's very high resistance with an ammeter's very low resistance and predicting a short circuit.",
    difficulty: "challenge",
    hints: [
      "Recall whether a voltmeter has very high resistance or very low resistance.",
      "In a series circuit where one component has resistance of millions of ohms and the lamp has 12 Ω, how much current flows and where does the 6.0 V drop?",
    ],
    strategy: "Treat a miswired voltmeter as an extreme high-resistance element in a series divider",
    guideRef: "Current, Charge and EMF",
  },
];

const paper6Questions: MCQ[] = [
  {
    id: "phys-electricity-bm6-01",
    question:
      "Inside a photocopier, an image of a dark-text page is projected onto a positively charged drum before negatively charged toner powder is sprayed near it. Why does toner stick only to the text areas of the drum?",
    options: [
      "Heat from the bright light melts the plastic drum on the white areas so toner bounces off",
      "Light discharges the bright white regions, leaving positive charge only on the dark image so negative toner sticks there",
      "The dark text regions become negatively charged by light and attract the negative toner powder",
      "Toner powder is magnetic and sticks only where black ink from the original page touches the drum",
    ],
    answerIndex: 1,
    explanation:
      "In a photocopier, light reflected from the white parts of the original page discharges those regions of the drum, leaving charge only on the dark regions corresponding to the text. Oppositely charged toner powder is then attracted solely to the charged regions, transferred onto paper, and fixed by heat. A common misconception is thinking the light charges the dark parts or that like charges attract the toner.",
    difficulty: "warmup",
    hints: [
      "Which parts of the original page reflect light onto the drum — the white background or the black text?",
      "Toner sticks by unlike-charge attraction only where charge remains on the drum.",
    ],
    strategy: "Follow the photocopier steps: charge drum → expose to image → toner sticks to charged regions → transfer and heat-fix",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm6-02",
    question:
      "How does an earthed metal lightning conductor mounted at the top of a tall building protect the structure during a thunderstorm?",
    options: [
      "It repels negatively charged thunderclouds upward so lightning can never form near the building",
      "It insulates the roof from the atmosphere so electric charge cannot reach the walls",
      "It stores the lightning's charge permanently inside the copper rod for later building use",
      "It provides a low-resistance conducting path so charge from a strike flows safely to earth",
    ],
    answerIndex: 3,
    explanation:
      "Lightning is a massive electrostatic discharge between a charged cloud and the ground. An earthed metal lightning conductor offers a continuous low-resistance conducting path to ground, guiding the huge discharge current safely to earth instead of through the building's masonry or wiring. A common misconception is believing a lightning rod insulates a roof or pushes thunderclouds away.",
    difficulty: "warmup",
    hints: [
      "Recall how earthing reduces the danger of any large electrostatic discharge.",
      "Is a lightning conductor made of an insulator or a low-resistance metal conductor connected to ground?",
    ],
    strategy: "Link lightning protection to earthing: low-resistance conducting path to ground",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm6-03",
    question:
      "During normal, fault-free operation, a metal-cased 230 V electric kettle draws a steady current of 10 A. What currents flow in its live, neutral, and earth wires?",
    options: [
      "Live: 10 A; neutral: 10 A; earth: 0 A",
      "Live: 10 A; neutral: 0 A; earth: 0 A",
      "Live: 10 A; neutral: 5 A; earth: 5 A",
      "Live: 5 A; neutral: 5 A; earth: 10 A",
    ],
    answerIndex: 0,
    explanation:
      "In a normal working appliance, the live and neutral wires form a complete closed loop so the exact same 10 A flows through both, while the earth wire is connected only to the metal casing and carries 0 A unless a fault occurs. A very common misconception is assuming the neutral wire carries 0 A simply because its potential is close to 0 V.",
    difficulty: "warmup",
    hints: [
      "Think about which two wires complete the normal working circuit loop.",
      "Remember that the earth wire carries current only if a live-to-case fault occurs.",
    ],
    strategy: "Separate voltage (~0 V on neutral) from current (same current in live and neutral during normal use)",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm6-04",
    question:
      "After walking across a synthetic carpet in dry weather, a person gets a brief electric shock when touching a metal door handle. Which explanation is physically correct?",
    options: [
      "Protons rubbed off the carpet onto the person's shoes and then jumped into the metal door handle",
      "The metal door handle generated a mains voltage that flowed rapidly into the person's fingertips",
      "Friction transferred electrons between carpet and person, and touching metal let charge discharge",
      "The synthetic carpet magnetised the person's shoes, inducing a shock when approaching steel",
    ],
    answerIndex: 2,
    explanation:
      "Walking across an insulating carpet causes friction that transfers electrons between the carpet and your shoes, leaving your body electrostatically charged. Touching a conducting metal door handle provides a path for that charge to discharge suddenly, producing a tiny spark and shock. A classic student trap is saying protons are transferred during rubbing — protons remain fixed inside nuclei.",
    difficulty: "core",
    hints: [
      "Remember which particles move during charging by friction.",
      "Why does the discharge happen specifically when touching a conducting metal handle?",
    ],
    strategy: "Explain everyday static shocks as electron transfer by friction followed by rapid discharge",
    guideRef: "Static Electricity",
  },
  {
    id: "phys-electricity-bm6-05",
    question:
      "A student accidentally connects an ammeter in parallel across a 10 Ω resistor powered by a 12 V battery, instead of in series with it. What is the most likely result?",
    options: [
      "The ammeter reads 1.2 A accurately because parallel branches share the same current",
      "The ammeter reads 0 A because its very high resistance prevents any current entering it",
      "The ammeter reads 12 V because an ammeter automatically switches to measuring voltage in parallel",
      "A dangerously large current flows through the ammeter because its very low resistance shorts out the resistor",
    ],
    answerIndex: 3,
    explanation:
      "An ammeter is designed to have very low resistance so it does not impede current when connected in series. Placing it in parallel across a resistor creates an almost zero-resistance bypass path directly across the 12 V battery, causing a huge short-circuit current that can damage the ammeter or blow its fuse. A common trap is confusing an ammeter's low resistance with a voltmeter's high resistance.",
    difficulty: "core",
    hints: [
      "Does an ammeter have very low resistance or very high resistance?",
      "What happens to total current if you connect a very low-resistance path directly across a 12 V battery?",
    ],
    strategy: "Treat a parallel-wired ammeter as a near-zero-resistance short circuit",
    guideRef: "Current, Charge and EMF",
  },
  {
    id: "phys-electricity-bm6-06",
    question:
      "Which combination of SI units is exactly equivalent to one ampere (1 A)?",
    options: [
      "1 joule per coulomb (1 J C⁻¹)",
      "1 coulomb per second (1 C s⁻¹)",
      "1 joule per second (1 J s⁻¹)",
      "1 coulomb-second (1 C s)",
    ],
    answerIndex: 1,
    explanation:
      "Because current is the rate of flow of charge (I = Q / t), 1 ampere equals 1 coulomb per second (1 C s⁻¹). Common traps are the definitions of the other two main electrical units: 1 J C⁻¹ is 1 volt (voltage), 1 J s⁻¹ is 1 watt (power), and 1 C s multiplies instead of dividing.",
    difficulty: "core",
    hints: [
      "Write down the defining equation for electric current in terms of charge and time.",
      "Substitute the SI unit of charge (C) and time (s) into I = Q / t.",
    ],
    strategy: "Derive derived SI units directly from the defining formula I = Q / t",
    guideRef: "Current, Charge and EMF",
  },
  {
    id: "phys-electricity-bm6-07",
    question:
      "A copper wire and an NTC thermistor are both warmed in a water bath from 20 °C to 80 °C. How do their electrical resistances change?",
    options: [
      "The copper wire's resistance increases, whereas the NTC thermistor's resistance decreases",
      "The copper wire's resistance decreases, whereas the NTC thermistor's resistance increases",
      "Both the copper wire and the NTC thermistor increase in resistance as temperature rises",
      "Both the copper wire and the NTC thermistor decrease in resistance as temperature rises",
    ],
    answerIndex: 0,
    explanation:
      "For a metallic conductor such as copper, higher temperature causes higher resistance. In contrast, an NTC (negative temperature coefficient) thermistor has high resistance when cold and low resistance when hot, so its resistance decreases as temperature increases. Students often mistakenly assume all components respond to temperature in the same direction.",
    difficulty: "core",
    hints: [
      "Recall how heating affects a metal filament or copper wire.",
      "Now recall the opposite behaviour of an NTC thermistor when heated.",
    ],
    strategy: "Keep the contrast sharp: metal hot → higher R; NTC thermistor hot → lower R",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm6-08",
    question:
      "A student connects a silicon diode in forward bias to a variable power supply and sets the potential difference across the diode to +0.20 V. The ammeter reads almost 0 A. Why is virtually no current flowing?",
    options: [
      "A diode conducts only when connected in reverse bias with negative voltage",
      "A diode obeys Ohm's Law, so 0.20 V is simply too small for any resistor to show current",
      "A silicon diode needs a forward threshold voltage of about 0.6–0.7 V before current rises steeply",
      "The diode must be warmed up to red heat before its resistance drops enough to conduct",
    ],
    answerIndex: 2,
    explanation:
      "On a silicon diode's I–V characteristic graph, current remains essentially zero in forward bias until the threshold voltage of about 0.6–0.7 V is exceeded, after which current rises very steeply. At +0.20 V the diode is still below this threshold. A common student trap is thinking forward bias guarantees large current at any positive voltage, however small.",
    difficulty: "core",
    hints: [
      "Picture the forward-bias (positive voltage) side of a silicon diode's I–V graph near the origin.",
      "Around what voltage does the steep upward curve of a silicon diode begin?",
    ],
    strategy: "Check whether forward voltage exceeds the ~0.6–0.7 V silicon threshold",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm6-09",
    question:
      "Why can light-dependent resistors (LDRs) and NTC thermistors be used as sensors in a circuit, when an ordinary fixed resistor cannot?",
    options: [
      "Their resistance depends on external conditions like light or temperature rather than remaining constant",
      "They allow electric current to flow in only one direction around a circuit",
      "They generate their own electromotive force without needing a battery or power supply",
      "Their resistance is always zero ohms whenever they are placed in a potential divider",
    ],
    answerIndex: 0,
    explanation:
      "A fixed resistor keeps the same resistance. An LDR's resistance changes with light intensity and an NTC thermistor's resistance changes with temperature, so the current and p.d.s in the circuit change when the surroundings change. That is what a sensor has to do. A common trap is confusing sensors with diodes (one-way conduction) or solar cells (which generate an e.m.f.).",
    difficulty: "core",
    hints: [
      "What stays the same in a fixed resistor but changes in an LDR or a thermistor?",
      "Do LDRs and thermistors generate voltage themselves, or do they change their resistance?",
    ],
    strategy: "Remember sensors vary resistance with surroundings — they are neither batteries nor diodes",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm6-10",
    question:
      "A greenhouse cooling fan is controlled by an NTC thermistor in series with a 1500 Ω fixed resistor across a 6.0 V supply. The fan switches on when V_out across the 1500 Ω fixed resistor reaches 4.0 V. What is the thermistor's resistance at the exact switch-on temperature?",
    options: ["3000 Ω", "1000 Ω", "2250 Ω", "750 Ω"],
    answerIndex: 3,
    explanation:
      "When V_fixed = 4.0 V, the p.d. across the thermistor is V_therm = 6.0 − 4.0 = 2.0 V. Because voltage is shared in proportion to resistance in series, R_therm / 1500 = 2.0 / 4.0 = 0.5, giving R_therm = 750 Ω. Check: V_out = 6.0 × 1500 / (750 + 1500) = 4.0 V. Common traps include inverting the ratio to get 3000 Ω, taking 4/6 of 1500 to get 1000 Ω, or reporting the total circuit resistance of 2250 Ω.",
    difficulty: "core",
    hints: [
      "Find the p.d. across the thermistor when V_out across the 1500 Ω resistor is 4.0 V.",
      "Use the series voltage ratio: R_therm / R_fixed = V_therm / V_fixed.",
    ],
    strategy: "Find V_therm = V_s − V_fixed, then scale R_fixed by V_therm / V_fixed",
    guideRef: "Sensors: LDRs and Thermistors",
  },
  {
    id: "phys-electricity-bm6-11",
    question:
      "Three 1.5 V cells are connected in series with a 5.0 Ω resistor and a 10 Ω resistor in series. What is the potential difference across the 5.0 Ω resistor?",
    options: ["0.50 V", "3.0 V", "1.5 V", "4.5 V"],
    answerIndex: 2,
    explanation:
      "Three 1.5 V cells in series give a total supply e.m.f. of 3 × 1.5 = 4.5 V. Total resistance is 5.0 + 10 = 15 Ω, so the series current is I = 4.5 / 15 = 0.30 A. The p.d. across the 5.0 Ω resistor is V = I × R = 0.30 × 5.0 = 1.5 V. Common traps include finding the p.d. across the 10 Ω resistor instead (3.0 V) or forgetting to add the three cells and using 1.5 V total (giving 0.50 V).",
    difficulty: "core",
    hints: [
      "First find the total voltage of three 1.5 V cells connected in series.",
      "Find the total series resistance, calculate current I = V_total / R_total, then find V = I × 5.0.",
    ],
    strategy: "Sum series cell voltages first, then share total p.d. proportionally to resistance",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm6-12",
    question:
      "A 3.0 Ω resistor and a 9.0 Ω resistor are connected in series to a 12 V battery. Which resistor dissipates more power, and how much power does it dissipate?",
    options: [
      "The 3.0 Ω resistor dissipates more power, at 48 W",
      "The 9.0 Ω resistor dissipates more power, at 9.0 W",
      "The 9.0 Ω resistor dissipates more power, at 16 W",
      "Both resistors dissipate the same power of 6.0 W",
    ],
    answerIndex: 1,
    explanation:
      "Total series resistance is 3.0 + 9.0 = 12 Ω, so the current through both resistors is I = 12 / 12 = 1.0 A. Using P = I²R: P(3.0 Ω) = 1.0² × 3.0 = 3.0 W and P(9.0 Ω) = 1.0² × 9.0 = 9.0 W. Because current is identical in series, the larger resistor dissipates more power (9.0 W). The classic trap is applying P = V² / R with the full 12 V battery voltage across one resistor, yielding 48 W for 3.0 Ω or 16 W for 9.0 Ω.",
    difficulty: "core",
    hints: [
      "Find the single series current I = V / R_total first.",
      "Use P = I²R for each resistor — do NOT plug the full 12 V battery voltage into V² / R for a single series resistor!",
    ],
    strategy: "In series circuits, compare powers with P = I²R because I is shared",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm6-13",
    question:
      "A 230 V bedside lamp is rated at 46 W, and a 230 V room heater is rated at 2300 W. Using standard UK plug fuses (3 A, 5 A and 13 A), which pair of fuses should be fitted?",
    options: [
      "5 A for the lamp and 5 A for the heater",
      "13 A for the lamp and 13 A for the heater",
      "3 A for the lamp and 5 A for the heater",
      "3 A for the lamp and 13 A for the heater",
    ],
    answerIndex: 3,
    explanation:
      "Calculate each operating current using I = P / V: the lamp draws 46 / 230 = 0.20 A, so the smallest standard fuse just above 0.20 A is 3 A. The heater draws 2300 / 230 = 10 A, so 3 A and 5 A fuses would blow immediately and a 13 A fuse is required. A common trap is fitting a 13 A fuse to low-power lighting cords, which leaves thin flex cables unprotected against overheating faults.",
    difficulty: "core",
    hints: [
      "Use I = P / V separately for the 46 W lamp and the 2300 W heater.",
      "Choose the fuse rated just above each appliance's normal current.",
    ],
    strategy: "Calculate operating currents individually and match each to the next standard fuse up",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm6-14",
    question:
      "Two lamps X and Y are connected in series across a 12 V battery. While 50 C of charge flows around the circuit, lamp X transfers 200 J of energy. How much energy does lamp Y transfer during the same interval?",
    options: ["400 J", "200 J", "600 J", "100 J"],
    answerIndex: 0,
    explanation:
      "The total energy supplied by the 12 V battery to 50 C of charge is E_total = Q × V = 50 × 12 = 600 J. Because the same 50 C passes through both lamps in series, the remaining energy must be transferred by lamp Y: E_Y = 600 − 200 = 400 J. (Equivalently, V_X = 200 / 50 = 4.0 V, so V_Y = 12 − 4.0 = 8.0 V and E_Y = 50 × 8.0 = 400 J.) Common traps include assuming series lamps always transfer equal energy (200 J) or picking the total circuit energy (600 J).",
    difficulty: "challenge",
    hints: [
      "Calculate the total energy supplied by the 12 V battery using E = Q × V.",
      "In a series circuit, the sum of energies transferred by the two lamps equals the total energy supplied.",
    ],
    strategy: "Use conservation of energy with E_total = Q × V_supply = E_X + E_Y",
    guideRef: "Voltage as Joules per Coulomb & E = Q × V (Edexcel 2.20–2.21)",
  },
  {
    id: "phys-electricity-bm6-15",
    question:
      "Three identical 12 Ω lamps are connected in parallel across a 12 V battery, with an ammeter placed in the main supply branch. One lamp blows and becomes an open circuit. What are the ammeter readings before and after the lamp blows?",
    options: [
      "0.33 A before, rising to 0.50 A after",
      "3.0 A before, falling to 2.0 A after",
      "3.0 A before, staying at 3.0 A after",
      "1.0 A before, falling to 0.67 A after",
    ],
    answerIndex: 1,
    explanation:
      "Each 12 Ω branch sits directly across 12 V and draws I_branch = 12 / 12 = 1.0 A. With all three lamps working, the main supply current is 3 × 1.0 = 3.0 A. When one lamp blows, the other two branches remain at 12 V and each still draws 1.0 A, so the supply current falls to 2 × 1.0 = 2.0 A. Common traps include thinking the battery pushes a fixed 3.0 A no matter how many branches are connected, or computing series resistances (36 Ω and 24 Ω) to get 0.33 A and 0.50 A.",
    difficulty: "challenge",
    hints: [
      "Find the current in a single 12 Ω branch across 12 V.",
      "Add the branch currents for 3 working lamps, then for 2 working lamps.",
    ],
    strategy: "Sum independent branch currents before and after the open-circuit fault",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm6-16",
    question:
      "A 24 V battery delivers a total current of 3.0 A to a circuit made of a 5.0 Ω resistor in series with a parallel pair consisting of a 6.0 Ω resistor and an unknown resistor R. What is the resistance of R?",
    options: ["3.0 Ω", "2.0 Ω", "6.0 Ω", "11 Ω"],
    answerIndex: 2,
    explanation:
      "First find total circuit resistance: R_T = V / I = 24 / 3.0 = 8.0 Ω. Subtracting the 5.0 Ω series resistor leaves the parallel combination resistance: R_p = 8.0 − 5.0 = 3.0 Ω. Using 1 / R_p = 1 / 6.0 + 1 / R gives 1 / R = 1/3 − 1/6 = 1/6, so R = 6.0 Ω. A frequent trap is stopping once R_p = 3.0 Ω is found and assuming R itself equals 3.0 Ω, or adding reciprocals instead of subtracting (giving 2.0 Ω).",
    difficulty: "challenge",
    hints: [
      "Calculate total resistance from the battery voltage and total current: R_T = V / I.",
      "Subtract the 5.0 Ω series resistor to get R_parallel, then solve 1 / R_parallel = 1 / 6 + 1 / R.",
    ],
    strategy: "Work backwards: R_T = V/I → subtract series R → solve parallel reciprocal for unknown R",
    guideRef: "Series and Parallel Circuits",
  },
  {
    id: "phys-electricity-bm6-17",
    question:
      "Two uniform wires P and Q are made of the same metal at the same temperature. Wire P has length L, cross-sectional area A, and resistance 8.0 Ω. Wire Q has length 3L and cross-sectional area 1.5A. If P and Q are connected in parallel across a 16 V supply, what is the total current from the supply?",
    options: ["3.0 A", "0.67 A", "2.5 A", "6.0 A"],
    answerIndex: 0,
    explanation:
      "Since R ∝ L / A, wire Q has resistance R_Q = 8.0 × (3 / 1.5) = 8.0 × 2 = 16 Ω. Connected in parallel across 16 V, wire P carries I_P = 16 / 8.0 = 2.0 A and wire Q carries I_Q = 16 / 16 = 1.0 A, giving a total supply current of 2.0 + 1.0 = 3.0 A. Common traps include combining P and Q in series instead of parallel (16 / 24 = 0.67 A) or inverting the area factor when scaling R_Q.",
    difficulty: "challenge",
    hints: [
      "First find R_Q using R ∝ L / A: length is ×3 and area is ×1.5.",
      "With both wires in parallel across 16 V, find I_P = 16 / R_P and I_Q = 16 / R_Q, then add them.",
    ],
    strategy: "Scale wire resistance using R ∝ L/A first, then sum parallel branch currents",
    guideRef: "Resistance and Ohm's Law",
  },
  {
    id: "phys-electricity-bm6-18",
    question:
      "Two mains lamps are both designed for 230 V: lamp P is rated at 115 W and lamp Q is rated at 23 W. What is the ratio of lamp Q's operating resistance to lamp P's operating resistance (R_Q / R_P)?",
    options: ["0.20", "5.0", "25", "1.0"],
    answerIndex: 1,
    explanation:
      "At a fixed voltage V, P = V² / R rearranges to R = V² / P, so resistance is inversely proportional to power rating (R ∝ 1 / P). Therefore R_Q / R_P = P_P / P_Q = 115 / 23 = 5.0. (Check numerically: R_P = 230² / 115 = 460 Ω and R_Q = 230² / 23 = 2300 Ω; 2300 / 460 = 5.0.) A very common student trap is assuming higher power means higher resistance and inverting the ratio to 0.20.",
    difficulty: "challenge",
    hints: [
      "Rearrange P = V² / R to express R in terms of V and P.",
      "At the same 230 V supply, does the lower-power lamp have a higher or lower resistance?",
    ],
    strategy: "Use R = V² / P to see that at fixed V, lower power means proportionally higher resistance",
    guideRef: "Electrical Power and Energy",
  },
  {
    id: "phys-electricity-bm6-19",
    question:
      "An electric lawnmower draws 5.0 A from the 230 V mains and is protected by both a 13 A plug fuse and a 30 mA RCD. A damp hand touches a damaged live wire, causing 40 mA (0.040 A) to leak through the person to earth. Which safety device disconnects the supply, and why?",
    options: [
      "The 13 A fuse blows first because any leak to earth causes an infinite current through the mains plug",
      "Both devices disconnect together because 5.04 A exceeds the combined trip threshold of the fuse and RCD",
      "Neither device disconnects because 40 mA is much smaller than the lawnmower's normal 5.0 A current",
      "Only the RCD trips quickly because the 40 mA live–neutral imbalance exceeds 30 mA while total current stays below 13 A",
    ],
    answerIndex: 3,
    explanation:
      "With 0.040 A leaking through the person to earth, the live wire carries 5.04 A while the neutral wire returns 5.00 A. Because 5.04 A is far below 13 A, the plug fuse does not melt. However, the 40 mA imbalance between live and neutral exceeds the RCD's 30 mA threshold, so the RCD detects the leak and cuts off the supply in milliseconds. A common trap is thinking a fault current smaller than the appliance's normal 5.0 A cannot trip an RCD.",
    difficulty: "challenge",
    hints: [
      "Compare the new total live current (5.04 A) with the 13 A fuse rating.",
      "Now compare the live–neutral current difference (40 mA) with the 30 mA RCD trip level.",
    ],
    strategy: "Check fuse against total live current, and check RCD against live-minus-neutral imbalance",
    guideRef: "Mains Electricity & Safety",
  },
  {
    id: "phys-electricity-bm6-20",
    question:
      "During one evening, a household runs a 2.0 kW electric heater for 1 hour 30 minutes and five 40 W lamps for 5 hours each. If electricity costs $0.25 per kWh, what is the total electricity cost?",
    options: ["$0.75", "$0.80", "$1.00", "$0.90"],
    answerIndex: 2,
    explanation:
      "Heater energy: 2.0 kW × 1.5 h = 3.0 kWh. Total lamp power: 5 × 40 W = 200 W = 0.20 kW, so lamp energy is 0.20 kW × 5 h = 1.0 kWh. Total energy used is 3.0 + 1.0 = 4.0 kWh, and total cost is 4.0 × $0.25 = $1.00. Common student traps include writing 1 hour 30 minutes as 1.3 hours (giving 3.6 kWh and $0.90), counting only one lamp instead of five ($0.80), or omitting the lamps altogether ($0.75).",
    difficulty: "challenge",
    hints: [
      "Convert 1 hour 30 minutes to 1.5 hours (not 1.3 hours!) and find the heater's kWh.",
      "Find the combined kW of all five 40 W lamps, multiply by 5 hours, add both kWh values, and multiply by $0.25.",
    ],
    strategy: "Convert each appliance to kW and decimal hours, sum kWh totals, then multiply by unit price",
    guideRef: "Electrical Power and Energy",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-electricity-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Twenty mixed exam-style questions spanning static applications, sensors, potential dividers, circuit analysis and E = Q × V.",
    questions: paper5Questions,
  },
  {
    id: "phys-electricity-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Twenty exam-style synthesis questions testing static electricity, meters, sensors, combined circuits, power and mains safety.",
    questions: paper6Questions,
  },
];

export const extraMcq: ExtraMcqBundle = {
  p1Extra,
  p2Extra,
  p3Extra,
  p4Extra,
  extraPapers,
};
