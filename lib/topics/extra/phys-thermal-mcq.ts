import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-thermal-bm1-11",
    question:
      "A liquid flows to take the shape of the bottom of its container, yet it cannot easily be squashed into a smaller volume. Which particle description best explains both properties?",
    options: [
      "Particles are closely packed with little space between them, but arranged irregularly so they can slide past one another",
      "Particles are widely separated with weak forces between them, so they move rapidly in random directions to fill space",
      "Particles are closely packed in a rigid, regular lattice and vibrate continuously about fixed positions in the container",
      "Particles are moderately far apart in regular rows, allowing them to glide freely while resisting any change in shape",
    ],
    answerIndex: 0,
    explanation:
      "In a liquid, particles remain almost as closely packed as in a solid (explaining why liquids are nearly incompressible and have a similar density to solids), but their random arrangement and weaker intermolecular forces allow them to slide past one another and flow. A common trap is picturing liquid particles as far apart because liquids can flow.",
    difficulty: "warmup",
    hints: [
      "Think separately about what prevents compression and what allows flowing.",
      "Are particles in a liquid close together or widely separated?",
      "Unlike a solid lattice, how can liquid particles move relative to their neighbours?",
    ],
    strategy: "Link macroscopic properties to particle spacing and motion",
    guideRef: "The Kinetic Particle Model",
  },
  {
    id: "phys-thermal-bm1-12",
    question:
      "Pollen grains suspended in water are observed under a microscope exhibiting Brownian motion. If the water is gently warmed, how does the motion of the pollen grains change, and why?",
    options: [
      "It slows down, because warmer water molecules stick to the pollen grains and increase drag",
      "It becomes smooth and straight, because warm water molecules all move together in one direction",
      "It becomes faster and more vigorous, because faster water molecules bombard the grains harder and more frequently",
      "It stays unchanged, because Brownian motion depends only on the mass of the visible pollen grains",
    ],
    answerIndex: 2,
    explanation:
      "Raising the water's temperature increases the average kinetic energy and speed of the invisible water molecules. They therefore strike the pollen grains harder and more frequently from random directions, producing faster, more vigorous jittery movement. Students often mistakenly assume warming makes the motion orderly or straight rather than faster and still random.",
    difficulty: "core",
    hints: [
      "What does raising temperature do to the average speed of the surrounding water molecules?",
      "Brownian motion is caused by unequal collisions from invisible fluid molecules.",
      "If those molecules move faster, how will their collisions with the pollen grains change?",
    ],
    strategy: "Connect temperature to molecular speed and bombardment",
    guideRef: "The Kinetic Particle Model",
  },
  {
    id: "phys-thermal-bm1-13",
    question:
      "Liquid nitrogen boils at −196 °C at standard atmospheric pressure. What is this temperature on the kelvin scale?",
    options: ["−469 K", "77 K", "196 K", "469 K"],
    answerIndex: 1,
    explanation:
      "To convert degrees Celsius to kelvin, add 273: T(K) = −196 + 273 = 77 K. A very common mistake is ignoring the minus sign and adding 196 + 273 = 469 K, or subtracting 273 instead of adding it to get an impossible negative kelvin temperature.",
    difficulty: "warmup",
    hints: [
      "Recall the conversion equation: T(K) = T(°C) + 273.",
      "Keep the negative sign when substituting −196 °C into the equation.",
      "Remember that kelvin temperatures can never be below 0 K.",
    ],
    strategy: "Apply T(K) = T(°C) + 273 carefully with negative signs",
    guideRef: "Temperature, Internal Energy and Thermal Expansion",
  },
  {
    id: "phys-thermal-bm1-14",
    question:
      "Compare 1 kg of liquid water at 100 °C with 1 kg of steam at 100 °C. Which statement correctly compares their average molecular kinetic energy and their total internal energy?",
    options: [
      "Steam has greater average molecular kinetic energy and greater total internal energy than the liquid water",
      "Steam has greater average molecular kinetic energy, while both samples have the exact same internal energy",
      "Both have the same average molecular kinetic energy and the same internal energy because their masses match",
      "Both have the same average molecular kinetic energy, while the steam has much greater total internal energy",
    ],
    answerIndex: 3,
    explanation:
      "Temperature is a measure of the average kinetic energy of the particles, so at the same temperature (100 °C) both water and steam have the same average molecular kinetic energy. However, turning water into steam requires energy to separate the molecules against intermolecular forces, greatly increasing their potential energy and therefore the steam's total internal energy. A common trap is assuming steam at 100 °C must have faster molecules because it causes worse burns.",
    difficulty: "core",
    hints: [
      "What physical quantity directly determines the average kinetic energy of particles?",
      "Internal energy is the sum of both kinetic energy and potential energy of all particles.",
      "Which state has its molecules separated much further apart against intermolecular forces?",
    ],
    strategy: "Separate kinetic energy (temperature) from potential energy (state)",
    guideRef: "Temperature, Internal Energy and Thermal Expansion",
  },
  {
    id: "phys-thermal-bm1-15",
    question:
      "Extension (beyond 4PH1): A straight bimetallic strip is made of copper bonded to steel. Copper expands and contracts more than steel for the same temperature change. When this strip is cooled in a freezer, how does it bend?",
    options: [
      "It curves with the copper on the inside of the bend because copper shortens more than steel",
      "It curves with the copper on the outside of the bend because copper shortens more than steel",
      "It stays completely straight because both metals contract together at the exact same rate",
      "It curves with the steel on the inside of the bend because steel always contracts faster",
    ],
    answerIndex: 0,
    explanation:
      "On cooling, the metal with the greater rate of expansion also contracts by the greater amount. Copper therefore becomes shorter than steel, so it must lie on the shorter, inner side of the curve while steel forms the longer outer side. Students often memorise 'the more expansive metal goes on the outside' from heating examples and forget that cooling reverses the bend.",
    difficulty: "core",
    hints: [
      "Cooling causes metals to contract — the opposite of thermal expansion.",
      "Which metal becomes shorter when both are cooled by the same amount?",
      "In a curved strip, is the shorter side on the inside or the outside of the curve?",
    ],
    strategy: "Match shorter length to the inner curve on cooling",
    guideRef: "Temperature, Internal Energy and Thermal Expansion",
  },
  {
    id: "phys-thermal-bm1-16",
    question:
      "A student seals the nozzle of two identical plastic syringes — one filled with air and the other filled with water — and pushes both plungers firmly. The air syringe compresses easily, whereas the water syringe barely moves. What is the main reason?",
    options: [
      "Air molecules are much softer and shrink in diameter when squeezed, whereas water molecules are rigid",
      "Water molecules exert strong repulsive electrical charges at long range, whereas air molecules attract each other",
      "Air molecules are widely separated with large empty spaces between them, whereas water molecules are already closely packed",
      "Air molecules move slowly enough to be pushed together, whereas water molecules vibrate too fast to compress",
    ],
    answerIndex: 2,
    explanation:
      "In a gas such as air, particles are typically separated by around ten times their own diameter, leaving vast empty space to push them closer together. In liquid water, particles are already closely packed in contact, so very little compression is possible. A common misconception is thinking the individual gas molecules themselves shrink when compressed.",
    difficulty: "core",
    hints: [
      "Compare the typical spacing between particles in a gas and in a liquid.",
      "Do individual atoms or molecules change size when a substance is compressed?",
      "Where does the reduced volume come from when you squash a gas?",
    ],
    strategy: "Contrast empty inter-particle space in gases versus liquids",
    guideRef: "The Kinetic Particle Model",
  },
  {
    id: "phys-thermal-bm1-17",
    question:
      "A tight metal lid on a glass jam jar is difficult to unscrew. Holding the lid briefly under hot running water makes it easy to twist off. Which explanation is correct?",
    options: [
      "Hot water melts the rim of the glass jar slightly, allowing the metal threads to slip freely",
      "The glass jar contracts when warmed by the water, pulling away from the stationary metal lid",
      "Hot water enters the jar and raises the air pressure enough to push the lid straight off",
      "The metal lid warms up first and expands more than the glass jar, loosening its tight grip",
    ],
    answerIndex: 3,
    explanation:
      "Metals expand more than glass for the same temperature rise, and the metal lid also heats up first when held under hot water. The lid therefore expands slightly more than the glass neck underneath it, loosening the grip so it unscrews easily. A common trap is thinking the glass must shrink for the lid to loosen.",
    difficulty: "core",
    hints: [
      "Both solids expand when heated, but do different materials expand by the same amount?",
      "Which part receives the heat from the hot water first?",
      "If a ring or lid expands more than the neck inside it, does the gap become tighter or looser?",
    ],
    strategy: "Apply differential thermal expansion to everyday situations",
    guideRef: "Temperature, Internal Energy and Thermal Expansion",
  },
  {
    id: "phys-thermal-bm1-18",
    question:
      "A solid block of copper is heated from 20 °C to 80 °C without melting. Which statement correctly describes what happens to the particles inside the copper block?",
    options: [
      "Their average kinetic energy stays constant while only their potential energy increases",
      "Their average kinetic energy increases and their total internal energy increases",
      "Their average kinetic energy increases while the number of copper atoms increases",
      "Their average kinetic energy decreases as thermal energy is stored as potential energy",
    ],
    answerIndex: 1,
    explanation:
      "Raising the temperature from 20 °C to 80 °C directly increases the average kinetic energy of the vibrating copper atoms, and supplying thermal energy increases the total internal energy stored by all the particles (with the number of atoms fixed). Students often confuse heating a single state with melting, where temperature and average kinetic energy stay constant.",
    difficulty: "challenge",
    hints: [
      "Does the temperature change between 20 °C and 80 °C?",
      "What does a rise in temperature tell you about the average kinetic energy of the particles?",
      "Can heating a sealed solid ever create new atoms?",
    ],
    strategy: "Track kinetic energy and internal energy during single-phase heating",
    guideRef: "Temperature, Internal Energy and Thermal Expansion",
  },
  {
    id: "phys-thermal-bm1-19",
    question:
      "Extension (beyond 4PH1): A liquid-in-glass thermometer is redesigned with a larger liquid bulb and a much narrower glass bore, so the liquid column moves further along the scale for every 1 °C rise in temperature. Which thermometer characteristic has been increased?",
    options: ["Sensitivity", "Linearity", "Range", "Responsiveness"],
    answerIndex: 0,
    explanation:
      "Sensitivity is how large a change in the thermometric property (here, the distance the liquid thread moves) occurs per degree of temperature change. A larger bulb expands by more volume per degree and a narrower bore stretches that expansion further along the tube. A frequent student trap is confusing sensitivity with responsiveness (how fast the thermometer reaches thermal equilibrium).",
    difficulty: "core",
    hints: [
      "Notice the question describes how far the liquid moves per 1 °C, not how quickly it reacts.",
      "Review the four thermometer criteria: range, sensitivity, linearity, and responsiveness.",
      "Which term measures the size of the reading change per degree?",
    ],
    strategy: "Match thermometer design features to the exact technical term",
    guideRef: "Temperature, Thermometers and Thermometric Properties",
  },
  {
    id: "phys-thermal-bm1-20",
    question:
      "A fixed mass of solid candle wax is heated until it has completely melted into liquid wax. Which row correctly compares the liquid wax with the original solid wax at the particle level?",
    options: [
      "Arrangement becomes regular; particles vibrate in place; spacing becomes ten times larger",
      "Arrangement stays regular; particles slide past each other; spacing stays closely packed",
      "Arrangement becomes irregular; particles slide past each other; spacing remains closely packed",
      "Arrangement becomes irregular; particles fly freely apart; spacing becomes ten times larger",
    ],
    answerIndex: 2,
    explanation:
      "Melting turns a regular solid lattice into an irregular, random liquid arrangement in which particles can slide past one another. Crucially, particles in a liquid remain closely packed with a density similar to the solid — they only spread out to around ten particle diameters when boiling into a gas. A classic misconception is thinking melting already separates particles widely like a gas.",
    difficulty: "challenge",
    hints: [
      "Check all three features: arrangement, type of motion, and particle separation.",
      "Does melting produce a liquid or a gas?",
      "Remember that liquids have nearly the same density as solids — what does that imply about spacing?",
    ],
    strategy: "Check arrangement, motion, and separation independently",
    guideRef: "The Kinetic Particle Model",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-thermal-bm2-11",
    question:
      "Which statement accurately describes the physical meaning of absolute zero (0 K, or −273 °C)?",
    options: [
      "The temperature at which pure water freezes and gas pressure equals standard atmospheric pressure",
      "The lowest theoretically possible temperature, at which particles have minimum kinetic energy and gas pressure reaches zero",
      "The temperature at which all gases condense into dense liquids while their molecules keep moving rapidly",
      "The arbitrary midpoint of the kelvin scale where intermolecular forces switch from attractive to repulsive",
    ],
    answerIndex: 1,
    explanation:
      "Absolute zero (−273 °C = 0 K) is the theoretical lower limit of temperature at which particle kinetic energy is at its minimum possible value and an ideal gas would exert zero pressure. Students sometimes confuse absolute zero with 0 °C (the freezing point of pure water), where air molecules still move rapidly and exert normal atmospheric pressure.",
    difficulty: "warmup",
    hints: [
      "Link 0 K to molecular kinetic energy and gas pressure.",
      "At 0 °C, do gas molecules stop exerting pressure?",
      "Identify the lowest temperature theoretically possible on the kelvin scale.",
    ],
    strategy: "Anchor absolute zero to minimum kinetic energy and zero pressure",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-12",
    question:
      "A sealed rigid cylinder contains argon gas at a pressure of 120 kPa and a temperature of 27 °C. The cylinder is heated until the gas temperature reaches 177 °C. What is the new pressure of the gas?",
    options: ["80 kPa", "150 kPa", "180 kPa", "787 kPa"],
    answerIndex: 2,
    explanation:
      "First convert both temperatures to kelvin: T₁ = 27 + 273 = 300 K and T₂ = 177 + 273 = 450 K. At constant volume, p₁ / T₁ = p₂ / T₂, so p₂ = 120 × (450 / 300) = 180 kPa. The most common exam trap is forgetting to convert to kelvin and calculating 120 × (177 / 27) ≈ 787 kPa.",
    difficulty: "core",
    hints: [
      "Constant volume means p₁ / T₁ = p₂ / T₂, with T always in kelvin.",
      "Convert 27 °C and 177 °C to kelvin by adding 273 to each.",
      "Find the ratio T₂ / T₁ and multiply it by 120 kPa.",
    ],
    strategy: "Convert °C to K before applying p₁/T₁ = p₂/T₂",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-13",
    question:
      "A rigid sealed aerosol can contains gas at a pressure of 150 kPa when its temperature is 27 °C. Its safety valve opens when the internal pressure reaches 250 kPa. At what temperature in °C does the valve open?",
    options: ["227 °C", "45 °C", "500 °C", "773 °C"],
    answerIndex: 0,
    explanation:
      "Convert T₁ = 27 + 273 = 300 K. Using p₁ / T₁ = p₂ / T₂ gives T₂ = T₁ × (p₂ / p₁) = 300 × (250 / 150) = 500 K. Converting back to Celsius gives 500 − 273 = 227 °C. Two classic traps are stopping at 500 K without subtracting 273, or working directly in Celsius (27 × 250 / 150 = 45 °C).",
    difficulty: "core",
    hints: [
      "Convert 27 °C to kelvin first: T₁ = 27 + 273.",
      "Rearrange p₁ / T₁ = p₂ / T₂ to find T₂ in kelvin.",
      "The question asks for °C — remember to subtract 273 at the very end.",
    ],
    strategy: "Convert to K, solve for T₂, then convert back to °C",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-14",
    question:
      "A student measures the pressure p and volume V of a fixed mass of gas at constant temperature and plots the product pV on the vertical axis against pressure p on the horizontal axis. What shape of graph should be obtained?",
    options: [
      "A straight line sloping upwards from the origin as pressure increases",
      "A steep downward curve approaching both axes without ever touching them",
      "A straight line sloping downwards until it crosses the horizontal axis",
      "A flat horizontal straight line at a constant value above the horizontal axis",
    ],
    answerIndex: 3,
    explanation:
      "Boyle's law states that pV = constant for a fixed mass of gas at constant temperature. Therefore, whatever value of pressure p is chosen, the product pV remains identical, producing a horizontal straight line. Students often confuse this plot with a graph of p against V (which is a downward curve) or p against 1/V (which is a straight line through the origin).",
    difficulty: "core",
    hints: [
      "Write down Boyle's law as an equation involving pV.",
      "Does the value of pV change when p increases at constant temperature?",
      "What does a graph look like when the y-axis quantity stays fixed for every x-axis value?",
    ],
    strategy: "Read both axes carefully before predicting graph shape",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-15",
    question:
      "A scuba diver's steel cylinder holds 0.015 m³ of air at a pressure of 1.6 × 10⁷ Pa. If all this air were released at constant temperature into a flexible bag at atmospheric pressure (1.0 × 10⁵ Pa), what volume would it occupy?",
    options: ["0.24 m³", "2.4 m³", "16 m³", "24 m³"],
    answerIndex: 1,
    explanation:
      "Applying Boyle's law p₁V₁ = p₂V₂: (1.6 × 10⁷)(0.015) = (1.0 × 10⁵)V₂, so 2.4 × 10⁵ = 1.0 × 10⁵ × V₂, giving V₂ = 2.4 m³. A common trap is slipping a power of ten when dividing 10⁷ by 10⁵ (the ratio is 160, and 160 × 0.015 = 2.4).",
    difficulty: "core",
    hints: [
      "Temperature is constant, so use p₁V₁ = p₂V₂.",
      "First simplify the pressure ratio: (1.6 × 10⁷) / (1.0 × 10⁵) = 160.",
      "Multiply that factor by 0.015 m³ and check your decimal place.",
    ],
    strategy: "Simplify powers of ten before multiplying",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-16",
    question:
      "A rigid steel flask contains dry air at a pressure of 2.4 × 10⁵ Pa and a temperature of 127 °C. The flask is cooled to −73 °C. What is the new pressure of the air inside?",
    options: ["6.0 × 10⁴ Pa", "1.4 × 10⁵ Pa", "1.2 × 10⁵ Pa", "4.8 × 10⁵ Pa"],
    answerIndex: 2,
    explanation:
      "Convert to kelvin: T₁ = 127 + 273 = 400 K and T₂ = −73 + 273 = 200 K. Because the kelvin temperature halves at constant volume, the pressure also halves: p₂ = (2.4 × 10⁵) × (200 / 400) = 1.2 × 10⁵ Pa. A common trap is attempting to form a ratio with 127 °C and −73 °C directly, which gives the wrong ratio (and an unphysical negative sign).",
    difficulty: "challenge",
    hints: [
      "Convert both 127 °C and −73 °C into kelvin by adding 273.",
      "Compare T₂ and T₁ — by what simple fraction has the kelvin temperature changed?",
      "Since p ∝ T (in kelvin) at constant volume, change the pressure by the same fraction.",
    ],
    strategy: "Check for clean kelvin ratios after adding 273",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-17",
    question:
      "A sealed rigid jar of gas is warmed from 20 °C to 40 °C. Why does the pressure of the gas NOT double even though the Celsius temperature number has doubled?",
    options: [
      "Because gas pressure is proportional to kelvin temperature, and 293 K to 313 K is only a small fractional rise",
      "Because gas molecules only begin moving faster once the temperature rises above 100 °C",
      "Because rigid containers prevent any increase in molecular collision rate when gases are warmed",
      "Because heating a gas at constant volume doubles the mass of gas rather than its pressure",
    ],
    answerIndex: 0,
    explanation:
      "At constant volume, pressure is directly proportional to absolute (kelvin) temperature, not Celsius temperature. Converting gives 20 °C = 293 K and 40 °C = 313 K — an increase of only about 7%, so the pressure rises by about 7% rather than doubling. Students frequently fall for the 'doubled °C means doubled pressure' trap.",
    difficulty: "core",
    hints: [
      "Convert both 20 °C and 40 °C into kelvin.",
      "Does 313 K equal twice 293 K?",
      "Which temperature scale is gas pressure directly proportional to?",
    ],
    strategy: "Test proportionality claims on the kelvin scale",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-18",
    question:
      "A technician doubles the pressure of a gas at constant temperature in two different ways: in Trial 1, the volume of a fixed mass of gas is halved; in Trial 2, twice as many gas molecules are pumped into a fixed volume. What happens in BOTH trials?",
    options: [
      "The average molecular speed doubles while the wall collision frequency stays constant",
      "Both the average molecular speed and the wall collision frequency double together",
      "The average distance between molecules increases while the force per collision doubles",
      "The wall collision frequency doubles while the average molecular speed stays unchanged",
    ],
    answerIndex: 3,
    explanation:
      "Because temperature is kept constant in both trials, the average kinetic energy and average speed of the molecules do not change in either case. Both halving the volume and doubling the number of molecules double the number of molecules per unit volume, so the frequency of collisions with the walls doubles. A common trap is assuming higher pressure always requires faster-moving molecules.",
    difficulty: "challenge",
    hints: [
      "Temperature is held constant in both trials — what does that tell you about average molecular speed?",
      "If average speed is unchanged, how must the molecules produce twice the pressure?",
      "Compare the concentration of molecules (molecules per unit volume) in both trials.",
    ],
    strategy: "Separate speed changes (temperature) from collision-rate changes (density)",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-19",
    question:
      "A cylinder fitted with a smooth piston traps 450 cm³ of gas at 80 kPa. The piston is pushed in slowly at constant temperature until the pressure reaches 120 kPa. By how much does the volume of the gas decrease?",
    options: ["300 cm³", "150 cm³", "225 cm³", "675 cm³"],
    answerIndex: 1,
    explanation:
      "Using Boyle's law p₁V₁ = p₂V₂: (80)(450) = (120)V₂, so V₂ = 36 000 / 120 = 300 cm³. The question asks by how much the volume decreases: ΔV = 450 − 300 = 150 cm³. Many students stop immediately after finding V₂ = 300 cm³ without noticing the stem asks for the decrease in volume.",
    difficulty: "core",
    hints: [
      "First calculate the final volume V₂ using p₁V₁ = p₂V₂.",
      "Re-read the final sentence carefully: does it ask for the final volume or the decrease in volume?",
      "Subtract V₂ from the initial volume of 450 cm³.",
    ],
    strategy: "Re-read whether the question asks for final value or change",
    guideRef: "Gas Pressure and Boyle's Law",
  },
  {
    id: "phys-thermal-bm2-20",
    question:
      "A rigid 4.0 L tank of helium at 300 kPa is connected by a closed valve to an empty (evacuated) rigid 2.0 L tank. The valve is opened so the helium fills both tanks at constant temperature. What is the final pressure?",
    options: ["150 kPa", "450 kPa", "200 kPa", "600 kPa"],
    answerIndex: 2,
    explanation:
      "When the valve opens, the helium expands to fill the combined volume of both tanks: V₂ = 4.0 + 2.0 = 6.0 L. Applying p₁V₁ = p₂V₂ gives (300)(4.0) = p₂(6.0), so p₂ = 1200 / 6.0 = 200 kPa. A classic exam trap is substituting only the empty tank's volume (2.0 L) as V₂, which mistakenly predicts the pressure rises to 600 kPa.",
    difficulty: "challenge",
    hints: [
      "After the valve opens, does the helium leave the first tank completely or fill both tanks?",
      "Add the two volumes to find the total final volume V₂.",
      "Use p₁V₁ = p₂V₂ with V₁ = 4.0 L and your combined V₂.",
    ],
    strategy: "Find total combined volume when connected tanks open",
    guideRef: "Gas Pressure and Boyle's Law",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-thermal-bm3-11",
    question:
      "The specific heat capacity of aluminium is 900 J/(kg·°C). What is its specific heat capacity expressed in J/(kg·K), and why?",
    options: [
      "1173 J/(kg·K), because 273 must always be added to convert any °C quantity into kelvin",
      "627 J/(kg·K), because 273 must be subtracted when converting °C in the denominator to kelvin",
      "3.30 J/(kg·K), because specific heat capacity must be divided by 273 to convert to kelvin",
      "900 J/(kg·K), because a temperature change of 1 °C is identical in size to a change of 1 K",
    ],
    answerIndex: 3,
    explanation:
      "Specific heat capacity depends on temperature change ΔT, not on an absolute temperature reading. Because one degree Celsius and one kelvin have the exact same step size (ΔT in °C = ΔT in K), the numerical value is unchanged: 900 J/(kg·K). Adding 273 to a temperature change or to specific heat capacity is a very common error.",
    difficulty: "warmup",
    hints: [
      "Think about what ΔT represents in E = mcΔT.",
      "If a block warms from 20 °C (293 K) to 21 °C (294 K), what is ΔT in °C and in K?",
      "Does a 1 °C rise equal a 1 K rise?",
    ],
    strategy: "Distinguish temperature change ΔT from absolute temperature T",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-12",
    question:
      "A student measures the specific heat capacity of a metal block using an electrical immersion heater and c = Pt / (mΔT), but forgets to wrap the block in insulation. How does heat loss to the surroundings affect the calculated value of c?",
    options: [
      "The calculated value of c is too high, because heat loss makes the measured ΔT smaller than it should be",
      "The calculated value of c is too low, because heat loss makes the measured ΔT larger than it should be",
      "The calculated value of c is unaffected, because electrical power P and heating time t are still measured accurately",
      "The calculated value of c is too low, because energy escaping to the air reduces the mass m of the block",
    ],
    answerIndex: 0,
    explanation:
      "Some of the electrical energy Pt escapes into the room instead of warming the metal, so the measured temperature rise ΔT is smaller than the ideal rise. Since ΔT is in the denominator of c = Pt / (mΔT), dividing by a smaller ΔT makes the calculated value of c too high. Students frequently guess 'too low' because energy is lost, forgetting how ΔT sits in the denominator.",
    difficulty: "core",
    hints: [
      "If heat escapes to the surroundings, is the measured temperature rise ΔT larger or smaller than ideal?",
      "Look at where ΔT appears in c = Pt / (mΔT).",
      "What happens to a fraction when its denominator gets smaller?",
    ],
    strategy: "Trace experimental error through numerator and denominator",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-13",
    question:
      "A 1.5 kg iron saucepan (specific heat capacity = 450 J/(kg·°C)) starts at 20 °C and absorbs 27 000 J of thermal energy. Assuming no energy is lost, what is its final temperature?",
    options: ["30 °C", "40 °C", "80 °C", "60 °C"],
    answerIndex: 3,
    explanation:
      "First calculate the temperature rise using ΔT = E / (mc) = 27 000 / (1.5 × 450) = 27 000 / 675 = 40 °C. Then add the starting temperature: final temperature = 20 + 40 = 60 °C. A very common exam trap is reporting ΔT = 40 °C as the final temperature without adding the initial 20 °C.",
    difficulty: "core",
    hints: [
      "Rearrange E = mcΔT to solve for the temperature rise ΔT.",
      "Substitute E = 27 000 J, m = 1.5 kg, and c = 450 J/(kg·°C).",
      "Remember that ΔT is the rise in temperature — add it to the starting 20 °C.",
    ],
    strategy: "Add starting temperature after computing ΔT",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-14",
    question:
      "Equal masses of water (c = 4200 J/(kg·°C)) and cooking oil (c = 2100 J/(kg·°C)) both start at 20 °C and receive the exact same quantity of thermal energy. When the water reaches 40 °C, what temperature has the cooking oil reached?",
    options: ["30 °C", "60 °C", "40 °C", "80 °C"],
    answerIndex: 1,
    explanation:
      "The water's temperature rises by ΔT = 40 − 20 = 20 °C. Because cooking oil has half the specific heat capacity of water (2100 vs 4200), the same mass receiving the same energy experiences twice the temperature rise: ΔT = 40 °C. Adding this to the initial 20 °C gives 60 °C. A classic trap is doubling the final reading (2 × 40 = 80 °C) instead of doubling ΔT.",
    difficulty: "core",
    hints: [
      "Find the water's temperature rise ΔT first, not just its final temperature.",
      "Oil has half the specific heat capacity of water — will its ΔT be half as large or twice as large?",
      "Add the oil's temperature rise ΔT to its starting temperature of 20 °C.",
    ],
    strategy: "Scale temperature change ΔT inversely with specific heat capacity",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-15",
    question:
      "Molten wax cools steadily in a laboratory from 80 °C down to 25 °C. Its temperature stays constant at 54 °C for six minutes before dropping again. What is happening during those six minutes?",
    options: [
      "The liquid wax is freezing into a solid, releasing latent heat as intermolecular bonds form",
      "The wax has reached thermal equilibrium with the room and stopped losing thermal energy",
      "The liquid wax is evaporating rapidly, absorbing thermal energy from the cooler room air",
      "The average kinetic energy of the wax molecules is falling while potential energy rises",
    ],
    answerIndex: 0,
    explanation:
      "A horizontal plateau on a cooling curve represents a change of state — here, freezing from liquid to solid at the freezing point (54 °C). Thermal energy continues to leave the wax, but it comes from decreasing particle potential energy as bonds form (releasing latent heat of fusion), so kinetic energy and temperature stay constant until all the wax is solid. Students often mistakenly think a flat line means no heat is being lost.",
    difficulty: "core",
    hints: [
      "Is the wax still warmer than the 25 °C room during those six minutes?",
      "During a change of state while cooling, which form of internal energy decreases?",
      "Which change of state happens as a hot liquid cools into a solid?",
    ],
    strategy: "Link cooling-curve plateaus to bond formation and latent heat release",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-16",
    question:
      "Which statement accurately identifies a key difference between boiling and evaporation of a liquid?",
    options: [
      "Boiling takes place only at the liquid surface, whereas evaporation forms bubbles throughout the liquid",
      "Boiling causes the remaining liquid to cool down, whereas evaporation always keeps temperature rising",
      "Boiling can happen at any temperature above freezing, whereas evaporation happens only at the boiling point",
      "Boiling occurs throughout the liquid at a fixed temperature, whereas evaporation occurs at the surface at any temperature",
    ],
    answerIndex: 3,
    explanation:
      "Boiling happens throughout the bulk of a liquid at one specific temperature (the boiling point), whereas evaporation happens only at the exposed surface and can occur at any temperature while the substance is liquid (causing cooling). Students frequently swap 'surface vs bulk' or assume evaporation only occurs close to 100 °C.",
    difficulty: "core",
    hints: [
      "Compare where each process takes place: surface only, or throughout the liquid?",
      "Can a puddle evaporate on a 15 °C day without boiling?",
      "Match both 'where' and 'at what temperature' carefully.",
    ],
    strategy: "Compare boiling and evaporation by location and temperature",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-17",
    question:
      "Extension (beyond 4PH1): How much total thermal energy is required to melt 0.50 kg of ice at 0 °C and then warm the resulting water to 50 °C? (L_f = 3.34 × 10⁵ J/kg; c_water = 4200 J/(kg·°C))",
    options: ["1.05 × 10⁵ J", "1.67 × 10⁵ J", "2.72 × 10⁵ J", "4.39 × 10⁵ J"],
    answerIndex: 2,
    explanation:
      "This is a two-stage process. Stage 1 (melting at 0 °C): E₁ = mL_f = 0.50 × 3.34 × 10⁵ = 1.67 × 10⁵ J. Stage 2 (warming water from 0 °C to 50 °C): E₂ = mcΔT = 0.50 × 4200 × 50 = 1.05 × 10⁵ J. Total energy = 1.67 × 10⁵ + 1.05 × 10⁵ = 2.72 × 10⁵ J. Students often forget to add both stages and pick only the melting energy (1.67 × 10⁵ J) or only the warming energy (1.05 × 10⁵ J).",
    difficulty: "challenge",
    hints: [
      "Split the calculation into two stages: melting at 0 °C, then warming from 0 °C to 50 °C.",
      "Use E₁ = mL_f for melting and E₂ = mcΔT for warming.",
      "Add E₁ and E₂ together, checking that m = 0.50 kg is used in both terms.",
    ],
    strategy: "Sum separate E = mL and E = mcΔT stages",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-18",
    question:
      "Extension (beyond 4PH1): To measure the specific latent heat of fusion of ice, a student places an electrical heater in a funnel of melting ice and sets up a second identical funnel of ice with an unpowered heater beside it. What is the purpose of the second (control) funnel?",
    options: [
      "To measure the mass of ice melted by heat from the room so it can be subtracted from the heated funnel's mass",
      "To double the total mass of melted water collected so that the balance reading has less percentage error",
      "To keep the air temperature around the first funnel at 0 °C so no heat enters from the laboratory",
      "To find the specific heat capacity of the glass funnel so it can be added to the latent heat value",
    ],
    answerIndex: 0,
    explanation:
      "Even without electrical heating, thermal energy from the warm laboratory melts some ice. Measuring the mass of water collected in the identical unpowered control funnel over the same time tells you how much ice melted due to the room, which is subtracted from the heated funnel's total so only electrically melted ice is used in L_f = Pt / m. Students often overlook room-temperature melting and overestimate the mass melted by the heater.",
    difficulty: "challenge",
    hints: [
      "What happens to ice sitting in a funnel in a 20 °C room even when no heater is switched on?",
      "If both room heat and the heater melt ice in the first funnel, how can you isolate the heater's effect?",
      "Compare the masses of melted water collected in the two funnels over the same time.",
    ],
    strategy: "Identify how a control setup removes systematic background heat gain",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-19",
    question:
      "A 2000 W electric kettle heats 1.0 kg of water from 20 °C to 100 °C. Assuming all electrical energy heats the water (c = 4200 J/(kg·°C)), how long does this take?",
    options: ["42 s", "168 s", "210 s", "336 s"],
    answerIndex: 1,
    explanation:
      "First find the energy needed: ΔT = 100 − 20 = 80 °C, so E = mcΔT = 1.0 × 4200 × 80 = 336 000 J. Then time t = E / P = 336 000 / 2000 = 168 s. A frequent trap is using the final temperature 100 °C instead of ΔT = 80 °C, which yields 420 000 / 2000 = 210 s.",
    difficulty: "core",
    hints: [
      "Calculate the thermal energy required using E = mcΔT with ΔT = 100 − 20.",
      "Relate energy, power, and time using E = P × t.",
      "Divide your energy in joules by the power of 2000 W.",
    ],
    strategy: "Combine E = mcΔT with t = E / P",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
  {
    id: "phys-thermal-bm3-20",
    question:
      "Extension (beyond 4PH1): For water, the specific latent heat of vaporisation (2.26 × 10⁶ J/kg) is nearly seven times larger than the specific latent heat of fusion (3.34 × 10⁵ J/kg). What is the best particle-level explanation for this difference?",
    options: [
      "Water molecules have seven times as much mass in the gaseous state as they do in solid ice",
      "Boiling raises the temperature of the molecules much further than melting does during the change of state",
      "Melting releases energy as the solid lattice breaks, whereas boiling absorbs energy to heat the steam",
      "Vaporisation must overcome all intermolecular attractions to separate molecules widely, whereas melting only weakens the solid lattice",
    ],
    answerIndex: 3,
    explanation:
      "During melting, molecules remain closely packed and only enough bonds are loosened for them to slide past one another. During vaporisation, every intermolecular attraction must be completely overcome so molecules separate widely into a gas, which requires far more energy. A common misconception is thinking vaporisation takes more energy because boiling happens at a higher temperature (100 °C vs 0 °C).",
    difficulty: "challenge",
    hints: [
      "Compare how far apart molecules move during melting versus during boiling.",
      "In liquid water, are intermolecular attractions completely gone or still holding particles close?",
      "Which change of state requires breaking all intermolecular attractions completely?",
    ],
    strategy: "Compare extent of bond breaking in melting versus vaporisation",
    guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-thermal-bm4-11",
    question:
      "When one end of a solid glass rod is held in a flame, thermal energy travels slowly along the rod to the cooler end. How does conduction take place in a non-metal such as glass?",
    options: [
      "Free delocalised electrons stream rapidly along the glass lattice and collide with cooler atoms",
      "Heated glass particles expand, become less dense, and flow in bulk currents towards the cool end",
      "Energetic particles at the hot end vibrate more vigorously and pass energy to neighbouring particles by collision",
      "Infrared waves bounce between free electrons inside the glass until the entire rod reaches one temperature",
    ],
    answerIndex: 2,
    explanation:
      "Non-metals like glass have no free (delocalised) electrons, so they conduct solely through lattice vibrations: hotter particles vibrate more vigorously and transfer kinetic energy to neighbouring particles via collisions, which is a relatively slow process. A common trap is attributing free electrons to all solids rather than metals specifically.",
    difficulty: "warmup",
    hints: [
      "Is glass a metal or a non-metal — does it have free electrons?",
      "Can particles in a solid flow from place to place like a fluid?",
      "How do vibrating particles in a lattice pass kinetic energy along a chain?",
    ],
    strategy: "Distinguish non-metal lattice conduction from metallic conduction",
    guideRef: "Conduction and Convection",
  },
  {
    id: "phys-thermal-bm4-12",
    question:
      "Why is thermal convection unable to occur inside a solid block of iron?",
    options: [
      "Particles in a solid are fixed in a regular lattice and cannot move from place to place to form a fluid current",
      "Iron atoms are too dense to expand at all when heated, so their density never decreases with temperature",
      "Free electrons in iron block infrared waves and stop warm atoms from moving upwards through the metal",
      "Solid iron has too high a specific heat capacity for temperature differences to develop inside the block",
    ],
    answerIndex: 0,
    explanation:
      "Convection transfers energy by the bulk movement of a fluid (liquid or gas) driven by density differences. In a solid, particles only vibrate about fixed lattice positions and cannot migrate from one region to another, so convection is impossible. A common misconception is thinking solids do not expand on heating — solids do expand slightly, they simply cannot flow.",
    difficulty: "warmup",
    hints: [
      "Recall the definition of thermal convection: what has to move in bulk?",
      "Can atoms inside solid iron flow past one another like water or air?",
      "Check whether solid iron expands on heating — it does, so rule out claims that it cannot expand.",
    ],
    strategy: "Link inability to flow to the impossibility of convection in solids",
    guideRef: "Conduction and Convection",
  },
  {
    id: "phys-thermal-bm4-13",
    question:
      "In a domestic refrigerator, the cold cooling element (ice box) is positioned near the top of the compartment rather than at the bottom. What is the physics reason for placing it at the top?",
    options: [
      "Cold infrared radiation can only travel downwards through air and cannot reach the upper shelves",
      "Warm air is denser and sinks to the bottom, forcing the refrigerator's shelves to stay cool",
      "Air is a better thermal conductor near the top of an enclosed cabinet than near the bottom",
      "Air cooled at the top becomes denser and sinks, while warmer less-dense air rises to be cooled in a convection current",
    ],
    answerIndex: 3,
    explanation:
      "Air cooled near the top element contracts, increases in density, and sinks downwards through the fridge. Warmer, less dense air rises from the lower shelves to replace it and is cooled in turn, establishing a convection current that cools the entire compartment. If the cooling element were at the bottom, cold dense air would stay pooled at the bottom and fail to cool the top.",
    difficulty: "core",
    hints: [
      "What happens to the density of air when it is cooled?",
      "Does denser cold air rise or sink?",
      "Trace the loop: what would happen if the cooling unit were placed on the floor of the fridge?",
    ],
    strategy: "Trace sinking dense cold fluid to explain top-mounted coolers",
    guideRef: "Conduction and Convection",
  },
  {
    id: "phys-thermal-bm4-14",
    question:
      "Two identical thermometers — one with its bulb painted dull black and the other wrapped in shiny aluminium foil — are placed at the same distance from a glowing electric heater. Which thermometer rises in temperature faster, and why?",
    options: [
      "The foil-wrapped bulb, because aluminium is a good conductor that pulls radiation into the glass",
      "The dull black bulb, because matt black surfaces are the best absorbers of infrared radiation",
      "Both rise at the exact same rate, because surface colour affects only emission and not absorption",
      "The foil-wrapped bulb, because shiny surfaces trap incoming infrared waves inside the thermometer",
    ],
    answerIndex: 1,
    explanation:
      "Dull (matt) black surfaces are both the best emitters and the best absorbers of thermal radiation, so the black bulb absorbs far more incoming infrared energy and warms faster. Shiny aluminium foil is a poor absorber (a good reflector) and reflects most of the radiation away. Students are sometimes misled into picking aluminium simply because it is a metal conductor.",
    difficulty: "core",
    hints: [
      "Which mode of heat transfer carries energy directly across the air from a glowing heater?",
      "Compare how dull black and shiny silver surfaces treat incoming infrared radiation.",
      "Remember that good emitters are also good absorbers.",
    ],
    strategy: "Apply 'dull black = best absorber, shiny = best reflector'",
    guideRef: "Thermal Radiation and Applications",
  },
  {
    id: "phys-thermal-bm4-15",
    question:
      "Central heating panels in homes are called 'radiators', yet they are usually painted glossy white rather than dull black. Why does painting them white still allow them to heat a room effectively?",
    options: [
      "Glossy white paint is actually a better emitter of infrared radiation than matt black paint",
      "White paint increases the electrical conduction of the hot water flowing inside the metal panel",
      "Most thermal energy from a household radiator is transferred to the room by convection currents, not radiation",
      "The walls of a room absorb white light from the panel and convert it directly into conduction",
    ],
    answerIndex: 2,
    explanation:
      "Despite its misleading name, a household central heating radiator transfers most of its thermal energy by heating the air in contact with it, setting up convection currents around the room. Because radiation accounts for a smaller share of the transfer, painting radiators white rather than black has only a minor effect. A common trap is taking the word 'radiator' literally and assuming radiation is the dominant mode.",
    difficulty: "core",
    hints: [
      "How does a hot metal panel transfer most of its thermal energy into the air of a room?",
      "Is glossy white a good emitter or a poor emitter of infrared radiation?",
      "If white is a poor emitter yet the radiator still heats the room well, which other mechanism dominates?",
    ],
    strategy: "Separate everyday names ('radiator') from the dominant transfer mechanism",
    guideRef: "Thermal Radiation and Applications",
  },
  {
    id: "phys-thermal-bm4-16",
    question:
      "An electric grill heating element is turned up from warm to bright orange-hot. How do the rate of thermal radiation emission and the peak wavelength of the emitted radiation change?",
    options: [
      "The rate of emission increases, and the peak wavelength becomes longer",
      "The rate of emission increases, and the peak wavelength becomes shorter",
      "The rate of emission stays constant, while the peak wavelength becomes shorter",
      "The rate of emission decreases, while the peak wavelength becomes longer",
    ],
    answerIndex: 1,
    explanation:
      "Hotter objects emit thermal radiation at a much higher rate and at shorter peak wavelengths (shifting from invisible infrared into visible red/orange light as temperature rises). A common mistake is thinking higher temperature produces a longer wavelength rather than a shorter, higher-frequency wavelength.",
    difficulty: "core",
    hints: [
      "Does a hotter object emit more or less thermal radiation per second?",
      "Visible light has a shorter wavelength than infrared radiation.",
      "As the element heats from invisible infrared to glowing orange, which way has its peak wavelength shifted?",
    ],
    strategy: "Link higher temperature to higher emission rate and shorter peak wavelength",
    guideRef: "Thermal Radiation and Applications",
  },
  {
    id: "phys-thermal-bm4-17",
    question:
      "A homeowner places a sheet of shiny aluminium-coated foil on the inside of an external wall behind a central heating radiator. Which mode of thermal energy transfer is the shiny surface specifically designed to reduce?",
    options: [
      "Radiation, by reflecting infrared waves back into the room instead of letting the wall absorb them",
      "Conduction, because thin aluminium foil is one of the poorest thermal conductors available",
      "Convection, by trapping large volumes of moving air inside the solid metal sheet",
      "Evaporation, by stopping water vapour from condensing on the outside of the metal pipes",
    ],
    answerIndex: 0,
    explanation:
      "Shiny metallic surfaces are poor absorbers and good reflectors of infrared radiation. Placing shiny foil behind a radiator reflects infrared waves back into the room rather than allowing the outer wall to absorb and conduct that energy outside. A common trap is calling aluminium foil a poor conductor — aluminium is actually an excellent conductor; its insulating role here is reflection of radiation.",
    difficulty: "core",
    hints: [
      "Is aluminium a good or poor conductor of heat?",
      "So why is a shiny aluminium surface useful in house insulation?",
      "Which heat transfer mode is reflected by a polished silver surface?",
    ],
    strategy: "Match reflective foil to infrared radiation reduction",
    guideRef: "Thermal Radiation and Applications",
  },
  {
    id: "phys-thermal-bm4-18",
    question:
      "Why does the air inside a glass greenhouse (and Earth's lower atmosphere containing carbon dioxide) warm up strongly in sunlight?",
    options: [
      "Glass and CO₂ reflect short-wave sunlight downwards while conducting long-wave heat straight into space",
      "Glass and CO₂ absorb all short-wave sunlight directly and block any infrared radiation from forming inside",
      "Glass and CO₂ stop all thermal radiation from entering, heating the interior purely by conduction from air",
      "Glass and CO₂ transmit short-wave solar radiation in, but absorb long-wave infrared radiation re-emitted by the warm surfaces",
    ],
    answerIndex: 3,
    explanation:
      "In the greenhouse effect, glass (or atmospheric CO₂) is transparent to incoming short-wavelength solar radiation, which warms the ground or greenhouse interior. The warmed surfaces re-emit longer-wavelength infrared radiation, which glass and CO₂ absorb and trap rather than letting escape freely. Students often reverse the two wavelengths, claiming glass blocks short-wave light and transmits long-wave infrared.",
    difficulty: "challenge",
    hints: [
      "Does sunlight pass through glass easily or get blocked by it?",
      "Compare the wavelength of radiation from the very hot Sun with the infrared re-emitted by a warm Earth or floor.",
      "Which wavelength passes through, and which wavelength gets absorbed and trapped?",
    ],
    strategy: "Contrast short-wave incoming solar radiation with long-wave re-emitted infrared",
    guideRef: "Thermal Radiation and Applications",
  },
  {
    id: "phys-thermal-bm4-19",
    question:
      "A piece of ice is held at the bottom of a long glass test tube filled with water using a small piece of wire gauze. The water near the top of the tube is heated strongly until it boils, yet the ice at the bottom barely melts. What does this experiment show?",
    options: [
      "Water is an excellent conductor of heat, but ice reflects all thermal energy upwards",
      "Water is a poor conductor of heat, and heating at the top prevents convection currents from carrying warm water downwards",
      "Glass conducts all the heat from the flame away before the water near the top can transfer energy",
      "Convection currents carry cold water up to the flame, which cools the top while protecting the bottom",
    ],
    answerIndex: 1,
    explanation:
      "Warm water at the top is less dense and stays at the top, so no convection current can circulate hot water downwards to the ice. Because the ice barely melts despite boiling water just centimetres above it, the demonstration also proves that liquid water is a very poor thermal conductor. Students often wrongly assume all liquids are good conductors because they heat up quickly from below by convection.",
    difficulty: "challenge",
    hints: [
      "When you heat water at the top, does the warm, less-dense water sink or stay at the top?",
      "With convection prevented, which remaining mode would have to carry heat down through the water?",
      "If the ice barely melts, is water a good or poor conductor?",
    ],
    strategy: "Rule out convection first to evaluate water's thermal conductivity",
    guideRef: "Conduction and Convection",
  },
  {
    id: "phys-thermal-bm4-20",
    question:
      "A vacuum flask filled with ice-cold lemonade is left outdoors on a hot sunny day. How do the silvered inner glass walls specifically help keep the lemonade cold?",
    options: [
      "They prevent coldness from escaping outwards through the vacuum by conduction",
      "They absorb incoming infrared radiation rapidly so it cannot pass through to the drink",
      "They reflect incoming infrared radiation and emit very little radiation towards the cold lemonade",
      "They stop warm air outside the flask from forming convection currents inside the vacuum",
    ],
    answerIndex: 2,
    explanation:
      "On a hot day, net thermal energy tries to enter the cold flask. The vacuum blocks conduction and convection inwards, while the silvered walls tackle radiation: shiny silver is a poor emitter (so the warmer outer wall radiates very little across the gap) and a poor absorber/good reflector (so the inner wall reflects incoming infrared away from the drink). A common misconception is thinking silvered walls only work when the liquid inside is hot.",
    difficulty: "challenge",
    hints: [
      "Thermal energy always transfers naturally from hotter surroundings to a colder drink.",
      "Remember that the vacuum stops conduction and convection, NOT radiation.",
      "How do shiny silver surfaces interact with infrared radiation trying to cross the vacuum inwards?",
    ],
    strategy: "Track inward heat transfer for cold contents in a vacuum flask",
    guideRef: "Thermal Radiation and Applications",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-thermal-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Thermometers, thermometric properties, calibration, kelvin gas law calculations, and thermal energy experiments.",
    questions: [
      {
        id: "phys-thermal-bm5-01",
        question:
          "Extension (beyond 4PH1): What is required for a physical property of a substance to be used as a thermometric property?",
        options: [
          "It must vary steadily and reproducibly with temperature",
          "It must stay strictly constant across all temperatures",
          "It must change only at the melting and boiling points of water",
          "It must depend on the mass of the object being measured",
        ],
        answerIndex: 0,
        explanation:
          "A thermometric property is any physical property (such as liquid volume, thermistor resistance, thermocouple e.m.f., or gas pressure) that changes steadily and reproducibly as temperature changes, allowing a reliable temperature scale to be calibrated. A common trap is thinking the property should remain constant or only jump at fixed points.",
        difficulty: "warmup",
        hints: [
          "To read any temperature along a scale, how must the chosen property behave as temperature changes?",
          "If the property stayed constant or behaved unpredictably, could you use it to measure temperature?",
        ],
        strategy: "Recall the defining criteria of a thermometric property",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-02",
        question:
          "Extension (beyond 4PH1): Which pair of standard conditions defines the lower fixed point (0 °C) and the upper fixed point (100 °C) when calibrating a Celsius thermometer?",
        options: [
          "Frozen salt water at 0 °C, and liquid water heated strongly in a closed pressure cooker at 100 °C",
          "Cold tap water mixed with ice cubes at 0 °C, and hot air above a Bunsen burner flame at 100 °C",
          "Pure melting ice at 0 °C, and steam above water boiling at standard atmospheric pressure at 100 °C",
          "Solid ice directly from a domestic freezer at 0 °C, and warm water evaporating rapidly at 100 °C",
        ],
        answerIndex: 2,
        explanation:
          "The lower fixed point (ice point, 0 °C) is the temperature of pure melting ice, and the upper fixed point (steam point, 100 °C) is the temperature of steam above pure water boiling at standard atmospheric pressure. A frequent trap is using ice straight from a freezer (which is well below 0 °C, often around −18 °C) or impure salty water (which changes the freezing point).",
        difficulty: "warmup",
        hints: [
          "Why must the ice be pure AND actively melting rather than straight from a freezer?",
          "Is the upper fixed point measured in steam above boiling water at standard pressure, or in a pressurised vessel?",
        ],
        strategy: "Verify purity, phase equilibrium, and standard pressure for fixed points",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-03",
        question:
          "Extension (beyond 4PH1): An unmarked liquid-in-glass thermometer has a liquid thread length of 4.0 cm in pure melting ice (0 °C) and 24.0 cm in steam above boiling water (100 °C). Assuming a linear scale, what temperature gives a thread length of 11.0 cm?",
        options: ["29 °C", "35 °C", "46 °C", "55 °C"],
        answerIndex: 1,
        explanation:
          "The full 100 °C span corresponds to 24.0 − 4.0 = 20.0 cm. The rise above the 0 °C mark is 11.0 − 4.0 = 7.0 cm. Therefore T = (7.0 / 20.0) × 100 = 35 °C. Two common calculation traps are forgetting to subtract the 4.0 cm zero offset from 11.0 cm (giving 11/20 × 100 = 55 °C) or dividing 11.0 by 24.0 directly (giving 46 °C).",
        difficulty: "core",
        hints: [
          "First find the total length change between 0 °C and 100 °C: 24.0 − 4.0 cm.",
          "Next find how far 11.0 cm sits above the 0 °C mark: 11.0 − 4.0 cm.",
          "Use T = ((l − l₀) / (l₁₀₀ − l₀)) × 100 °C.",
        ],
        strategy: "Subtract the 0 °C baseline length before taking the fraction",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-04",
        question:
          "Extension (beyond 4PH1): An engineer needs to measure the temperature inside an industrial furnace operating at roughly 900 °C. Which thermometer is most suitable, and what thermometric property does it rely on?",
        options: [
          "An alcohol-in-glass thermometer, relying on the volume expansion of coloured alcohol",
          "A mercury-in-glass thermometer, relying on the linear volume expansion of liquid mercury",
          "A standard glass-bulb liquid thermometer, relying on the expansion of the glass tube",
          "A thermocouple, relying on the e.m.f. (voltage) produced across a junction of two different metals",
        ],
        answerIndex: 3,
        explanation:
          "A thermocouple joins two different metals and produces an e.m.f. (voltage) that varies with the junction temperature; it is ideal for very high temperatures such as furnaces. Liquid-in-glass thermometers cannot reach 900 °C (mercury reads only up to about 350 °C, and alcohol has an even lower upper limit). Students sometimes wrongly assume mercury works at any high temperature because it is a metal.",
        difficulty: "core",
        hints: [
          "Check the upper temperature limit of mercury-in-glass thermometers (~350 °C).",
          "Which electrical thermometer uses two different metals joined at a junction?",
          "Match that device to the physical property it generates.",
        ],
        strategy: "Select thermocouples for very high furnace temperatures",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-05",
        question:
          "Extension (beyond 4PH1): A technician needs to measure two very different temperatures using liquid-in-glass thermometers: an Arctic air sample at −70 °C and a heated oil bath at 250 °C. Based on their operating ranges, which choice is suitable?",
        options: [
          "Mercury-in-glass for both temperatures, because mercury remains liquid from −115 °C to 350 °C",
          "Alcohol-in-glass for both temperatures, because alcohol works from −115 °C up to 350 °C",
          "Alcohol-in-glass for −70 °C, and mercury-in-glass for 250 °C",
          "Mercury-in-glass for −70 °C, and alcohol-in-glass for 250 °C",
        ],
        answerIndex: 2,
        explanation:
          "Alcohol-in-glass thermometers operate down to very low temperatures (about −115 °C), making alcohol suitable for −70 °C, whereas mercury-in-glass thermometers cover high liquid temperatures up to about 350 °C, making mercury suitable for 250 °C. A frequent student trap is reversing which liquid suits very cold temperatures versus high temperatures.",
        difficulty: "core",
        hints: [
          "Recall the typical ranges of alcohol and mercury thermometers.",
          "Which liquid works down to about −115 °C?",
          "Which liquid reads up to about 350 °C?",
        ],
        strategy: "Match alcohol to very low temperatures and mercury to high temperatures",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-06",
        question:
          "Extension (beyond 4PH1): Why is a thermistor widely used as the temperature sensor inside digital thermometers and electronic data loggers?",
        options: [
          "Its electrical resistance falls sharply as temperature rises, giving high sensitivity and easy circuit connection",
          "Its electrical resistance stays strictly zero below 100 °C, eliminating all measurement uncertainty",
          "Its volume expands more than alcohol, producing a very visible liquid column on a digital screen",
          "Its resistance rises linearly up to 2000 °C, making it the only sensor suitable for industrial furnaces",
        ],
        answerIndex: 0,
        explanation:
          "A thermistor has an electrical resistance that drops sharply as temperature increases, making it very sensitive over a useful range and straightforward to connect directly into electronic circuits and data loggers. Students sometimes confuse a thermistor with a normal metal wire (whose resistance increases gently with temperature) or with a thermocouple.",
        difficulty: "core",
        hints: [
          "What electrical property of a thermistor changes with temperature, and in which direction?",
          "Why does a sharp change per degree make a sensor useful in electronic circuits?",
        ],
        strategy: "Link falling thermistor resistance to high electronic sensitivity",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-07",
        question:
          "Extension (beyond 4PH1): A thick-walled thermometer is dipped into a beaker of hot water, and the student has to wait almost a full minute before the reading stops rising and settles at the true temperature. Which thermometer characteristic is poor in this instrument?",
        options: ["Linearity", "Range", "Sensitivity", "Responsiveness"],
        answerIndex: 3,
        explanation:
          "Responsiveness describes how quickly a thermometer reaches the temperature of the object being measured. Taking almost a minute to settle indicates poor responsiveness (often caused by thick glass slowing heat conduction into the bulb). A common trap is confusing responsiveness (speed of reaction) with sensitivity (size of scale movement per degree).",
        difficulty: "core",
        hints: [
          "Notice the issue described is the time taken to reach the final reading.",
          "Distinguish between 'how fast it responds' and 'how far the column moves per degree'.",
        ],
        strategy: "Associate time to reach equilibrium with responsiveness",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-08",
        question:
          "Extension (beyond 4PH1): Why is good linearity an important property when calibrating a thermometer by marking 0 °C and 100 °C and dividing the gap into 100 equally spaced degree marks?",
        options: [
          "It ensures the thermometer reaches the temperature of the liquid almost instantaneously",
          "It ensures equal temperature intervals correspond to equal changes in the thermometric property along the whole scale",
          "It ensures the thermometer can measure temperatures far below −100 °C and above 350 °C",
          "It ensures the liquid column moves as many centimetres as possible for every 1 °C rise",
        ],
        answerIndex: 1,
        explanation:
          "Linearity means the thermometric property changes evenly with temperature, so equal degree steps produce equal spacings between markings along the scale. Without linearity, equally spaced graduations between 0 °C and 100 °C would give inaccurate readings in between. Students often mix up linearity with sensitivity or range.",
        difficulty: "core",
        hints: [
          "What happens if you place evenly spaced marks along a scale whose property changes unevenly?",
          "Match each distractor to the other three terms: responsiveness, range, and sensitivity.",
        ],
        strategy: "Connect linearity to uniform scale spacing between fixed points",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-09",
        question:
          "Extension (beyond 4PH1): A constant-volume gas thermometer records a gas pressure of 100.0 kPa at 0 °C and 136.6 kPa at 100 °C. Using this linear scale, what temperature corresponds to a pressure reading of 118.3 kPa?",
        options: ["50 °C", "18.3 °C", "62.5 °C", "86.6 °C"],
        answerIndex: 0,
        explanation:
          "The pressure rise across the 100 °C interval is 136.6 − 100.0 = 36.6 kPa. At 118.3 kPa, the rise above the 0 °C pressure is 118.3 − 100.0 = 18.3 kPa, which is exactly half of 36.6 kPa. Thus T = (18.3 / 36.6) × 100 = 50 °C. A common trap is reading off the pressure increase (18.3) directly as 18.3 °C without dividing by the 100 °C span.",
        difficulty: "challenge",
        hints: [
          "Find the pressure change between 0 °C and 100 °C: 136.6 − 100.0.",
          "Find the pressure change between 0 °C and the unknown temperature: 118.3 − 100.0.",
          "Compare those two numbers — what fraction of the full 100 °C interval is it?",
        ],
        strategy: "Apply linear fixed-point interpolation to any thermometric property",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm5-10",
        question:
          "A sample of oxygen gas in a cryogenics laboratory is cooled to 150 K. What is this temperature in degrees Celsius?",
        options: ["+123 °C", "−423 °C", "−123 °C", "+423 °C"],
        answerIndex: 2,
        explanation:
          "Since T(K) = T(°C) + 273, rearranging gives T(°C) = T(K) − 273 = 150 − 273 = −123 °C. Students often add 273 in the wrong direction to get +423 °C, or drop the minus sign and pick +123 °C even though 150 K is well below the freezing point of water (273 K).",
        difficulty: "warmup",
        hints: [
          "Recall that 0 °C equals 273 K.",
          "Is 150 K warmer or colder than 273 K (0 °C)?",
          "Calculate T(°C) = 150 − 273 carefully.",
        ],
        strategy: "Check whether the kelvin value is above or below 273 K",
        guideRef: "Gas Pressure and Boyle's Law",
      },
      {
        id: "phys-thermal-bm5-11",
        question:
          "A sealed rigid cylinder holds helium gas at a pressure of 1.8 × 10⁵ Pa and a temperature of −23 °C. The cylinder is warmed to 102 °C. What is the new pressure of the helium?",
        options: ["1.2 × 10⁵ Pa", "2.7 × 10⁵ Pa", "3.6 × 10⁵ Pa", "8.0 × 10⁵ Pa"],
        answerIndex: 1,
        explanation:
          "Convert both temperatures to kelvin: T₁ = −23 + 273 = 250 K and T₂ = 102 + 273 = 375 K. Using p₁ / T₁ = p₂ / T₂ gives p₂ = (1.8 × 10⁵) × (375 / 250) = (1.8 × 10⁵) × 1.5 = 2.7 × 10⁵ Pa. A common trap is inverting the fraction (250 / 375), which gives 1.2 × 10⁵ Pa even though heating must increase pressure.",
        difficulty: "core",
        hints: [
          "Convert −23 °C and 102 °C to kelvin by adding 273 to each.",
          "Heating at constant volume must increase the pressure above 1.8 × 10⁵ Pa.",
          "Evaluate p₂ = p₁ × (T₂ / T₁) with T₁ = 250 K and T₂ = 375 K.",
        ],
        strategy: "Sanity-check direction of pressure change after kelvin conversion",
        guideRef: "Gas Pressure and Boyle's Law",
      },
      {
        id: "phys-thermal-bm5-12",
        question:
          "A pneumatic tool canister holds 0.080 m³ of nitrogen at a pressure of 4.5 × 10⁵ Pa. Before being pumped into the canister at constant temperature, the same nitrogen filled a flexible storage bag of volume 0.36 m³. What was the nitrogen's pressure in the storage bag?",
        options: ["1.6 × 10⁵ Pa", "2.5 × 10⁵ Pa", "2.0 × 10⁶ Pa", "1.0 × 10⁵ Pa"],
        answerIndex: 3,
        explanation:
          "Using Boyle's law p₁V₁ = p₂V₂: p₁ × 0.36 = (4.5 × 10⁵) × 0.080 = 3.6 × 10⁴. Dividing by 0.36 gives p₁ = 3.6 × 10⁴ / 0.36 = 1.0 × 10⁵ Pa. A common mistake is multiplying by 0.36 / 0.080 instead of dividing, giving 2.0 × 10⁶ Pa — which contradicts the fact that the larger initial volume in the bag must have the lower pressure.",
        difficulty: "challenge",
        hints: [
          "In the storage bag, the nitrogen occupied a larger volume — was its pressure higher or lower than 4.5 × 10⁵ Pa?",
          "Write p₁ × 0.36 = (4.5 × 10⁵) × 0.080.",
          "Compute 4.5 × 0.080 = 0.36, then divide both sides by 0.36.",
        ],
        strategy: "Check inverse proportionality direction before choosing an answer",
        guideRef: "Gas Pressure and Boyle's Law",
      },
      {
        id: "phys-thermal-bm5-13",
        question:
          "An immersion heater transfers 42 000 J of thermal energy into a beaker of water (c = 4200 J/(kg·°C)), raising its temperature from 15 °C to 40 °C. Ignoring heat losses, what is the mass of the water?",
        options: ["0.25 kg", "0.67 kg", "2.5 kg", "0.40 kg"],
        answerIndex: 3,
        explanation:
          "First find ΔT = 40 − 15 = 25 °C. Rearranging E = mcΔT gives m = E / (cΔT) = 42 000 / (4200 × 25) = 10 / 25 = 0.40 kg. Common student traps include substituting the final temperature 40 °C instead of ΔT (giving 0.25 kg), using 15 °C (giving 0.67 kg), or inverting the fraction to get 2.5 kg.",
        difficulty: "core",
        hints: [
          "Calculate the temperature change ΔT = 40 − 15 °C.",
          "Rearrange E = mcΔT to make mass m the subject: m = E / (cΔT).",
          "Notice 42 000 / 4200 simplifies neatly to 10 before you divide by ΔT.",
        ],
        strategy: "Cancel common factors cleanly after rearranging E = mcΔT",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm5-14",
        question:
          "During a calorimetry practical, a 12 V immersion heater drawing a steady current of 2.5 A runs for 5.0 minutes inside a well-insulated 1.0 kg aluminium cylinder. A thermometer records a temperature rise of 10 °C. Assuming negligible thermal losses, what value of specific heat capacity do these measurements give?",
        options: ["900 J/(kg·°C)", "15 J/(kg·°C)", "450 J/(kg·°C)", "9000 J/(kg·°C)"],
        answerIndex: 0,
        explanation:
          "First convert time into seconds: t = 5.0 × 60 = 300 s. Electrical energy supplied is E = VIt = 12 × 2.5 × 300 = 9000 J. Then c = E / (mΔT) = 9000 / (1.0 × 10) = 900 J/(kg·°C). Two frequent exam traps are forgetting to convert 5.0 minutes into seconds (giving 15 J/(kg·°C)) or forgetting to divide by ΔT = 10 °C (giving 9000 J/(kg·°C)).",
        difficulty: "core",
        hints: [
          "Convert the heating time from minutes into seconds first.",
          "Calculate the electrical energy supplied using E = V × I × t.",
          "Substitute E, m = 1.0 kg, and ΔT = 10 °C into c = E / (mΔT).",
        ],
        strategy: "Convert minutes to seconds, then link E = VIt to c = E / (mΔT)",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm5-15",
        question:
          "Extension (beyond 4PH1): A 500 W immersion heater is placed in water that is already boiling at 100 °C. After 452 s, assuming all electrical energy turns water into steam (L_v = 2.26 × 10⁶ J/kg), what mass of water has boiled away?",
        options: ["0.050 kg", "0.10 kg", "0.20 kg", "1.0 kg"],
        answerIndex: 1,
        explanation:
          "Electrical energy supplied is E = Pt = 500 × 452 = 226 000 J = 2.26 × 10⁵ J. Using E = mL_v gives m = E / L_v = (2.26 × 10⁵) / (2.26 × 10⁶) = 0.10 kg. Students often misplace a factor of 10 when dividing 10⁵ by 10⁶, picking 1.0 kg instead of 0.10 kg.",
        difficulty: "challenge",
        hints: [
          "Calculate the energy supplied by the heater: E = P × t.",
          "Because the water is already boiling at 100 °C, use E = mL_v.",
          "Rearrange for m = E / L_v and compare powers of ten carefully.",
        ],
        strategy: "Equate Pt = mL_v and check powers of ten",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm5-16",
        question:
          "Coastal cities experience milder winters and cooler summers than inland cities at the same latitude. Which thermal property of sea water primarily explains this effect?",
        options: [
          "Sea water is a shiny reflector that prevents any solar radiation from warming the ocean",
          "Sea water has a very low specific heat capacity, so its temperature changes rapidly with little energy",
          "Sea water has a very high specific heat capacity, so it absorbs or releases huge amounts of energy with only a small temperature change",
          "Sea water conducts thermal energy faster than solid rock, immediately equalising temperatures across continents",
        ],
        answerIndex: 2,
        explanation:
          "Water has a remarkably high specific heat capacity (4200 J/(kg·°C)). The ocean therefore absorbs vast amounts of solar energy in summer without warming up sharply, and releases large amounts of stored energy in winter while cooling only slowly, moderating nearby coastal climates. A common trap is confusing high specific heat capacity with rapid temperature change.",
        difficulty: "core",
        hints: [
          "Recall the specific heat capacity of water (4200 J/(kg·°C)) — is that high or low?",
          "If a substance has a high specific heat capacity, does a large energy transfer cause a big or small ΔT?",
        ],
        strategy: "Connect high specific heat capacity to thermal stability",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm5-17",
        question:
          "A pure substance is heated at a steady power from a cold solid into a warm liquid. On its temperature–time heating curve, the sloping line for the solid phase is noticeably steeper than the sloping line for the liquid phase. What can be deduced?",
        options: [
          "The solid has a lower specific heat capacity than the liquid",
          "The solid has a higher specific heat capacity than the liquid",
          "The heater supplied more energy per second while warming the solid",
          "The mass of the substance increased substantially after it melted",
        ],
        answerIndex: 0,
        explanation:
          "With constant heating power P and fixed mass m, the rate of temperature rise (gradient ΔT / Δt) equals P / (mc). A steeper gradient means the temperature rises faster for the same energy supplied each second, so the solid must have a smaller specific heat capacity c than the liquid. Students frequently make the opposite inference, wrongly associating a steeper line with a higher specific heat capacity.",
        difficulty: "challenge",
        hints: [
          "The heater power P and mass m stay constant throughout.",
          "Since P × Δt = m × c × ΔT, write an expression for the graph gradient ΔT / Δt.",
          "Does a steeper temperature rise per second mean c is larger or smaller?",
        ],
        strategy: "Interpret heating-curve gradient as P / (mc)",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm5-18",
        question:
          "Extension (beyond 4PH1): Suppose a hypothetical thermometer were built from a glass bulb and a liquid that both expanded by the exact same percentage volume for every 1 °C rise in temperature. What would happen when this thermometer was placed into hot water?",
        options: [
          "The liquid column would rise twice as high as normal because both materials expand together",
          "The liquid column would fall rapidly downwards as the liquid was squeezed back into the bulb",
          "The glass bulb would crack immediately because equal expansion creates maximum internal stress",
          "The liquid level in the capillary stem would stay unchanged because the bulb's capacity grows at the same rate as the liquid",
        ],
        answerIndex: 3,
        explanation:
          "A liquid-in-glass thermometer only works because liquids expand much more than solids (glass) for the same temperature rise. If both expanded by the exact same fractional volume, the extra liquid volume would fit completely inside the expanded bulb and the thread level would not move. Students sometimes assume both expanding means the readings add together rather than cancel out.",
        difficulty: "core",
        hints: [
          "Why does the liquid normally rise up the narrow stem when a thermometer warms up?",
          "Compare how much the liquid's volume grows with how much the bulb's internal space grows.",
          "If both grow by the exact same fraction, is any extra liquid forced up the stem?",
        ],
        strategy: "Analyse relative expansion of container versus liquid",
        guideRef: "Temperature, Internal Energy and Thermal Expansion",
      },
      {
        id: "phys-thermal-bm5-19",
        question:
          "A 0.20 kg block of copper (c = 390 J/(kg·°C)) at 95 °C is lowered into an insulated cup of cold water and cools down to 25 °C. How much thermal energy is transferred out of the copper block?",
        options: ["1950 J", "7410 J", "5460 J", "27 300 J"],
        answerIndex: 2,
        explanation:
          "The temperature drop of the copper is ΔT = 95 − 25 = 70 °C. Using E = mcΔT gives E = 0.20 × 390 × 70 = 5460 J. Common traps are substituting 95 °C instead of ΔT (giving 7410 J), substituting 25 °C (giving 1950 J), or omitting the 0.20 kg mass (giving 27 300 J).",
        difficulty: "core",
        hints: [
          "Find the temperature decrease ΔT = 95 − 25 °C.",
          "Substitute m = 0.20 kg, c = 390 J/(kg·°C), and ΔT = 70 °C into E = mcΔT.",
          "Multiply 0.20 × 390 = 78 first, then multiply by 70.",
        ],
        strategy: "Use ΔT = T_initial − T_final for cooling energy loss",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm5-20",
        question:
          "Water (c = 4200 J/(kg·°C)) is widely used as a coolant in car engines rather than an oil with c = 1400 J/(kg·°C). For the same mass of liquid and the same temperature rise passing through the engine, how does water compare with this oil?",
        options: [
          "Water absorbs one third as much thermal energy, keeping the radiator lighter",
          "Water absorbs three times as much thermal energy from the engine",
          "Water warms up three times faster, reaching boiling point more quickly",
          "Water loses three times less mass through thermal contraction in the pipes",
        ],
        answerIndex: 1,
        explanation:
          "From E = mcΔT, for identical mass m and temperature rise ΔT, energy absorbed E is directly proportional to c. Since 4200 / 1400 = 3, each kilogram of water carries away three times as much thermal energy from the engine as the oil does for the same temperature rise. A common misconception is thinking a higher specific heat capacity makes a liquid heat up faster.",
        difficulty: "core",
        hints: [
          "Compare the ratio of the two specific heat capacities: 4200 / 1400.",
          "In E = mcΔT, if m and ΔT are the same, how does E depend on c?",
          "A good coolant must absorb lots of energy without overheating.",
        ],
        strategy: "Use direct proportionality E ∝ c at fixed m and ΔT",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
    ],
  },
  {
    id: "phys-thermal-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic Thermal Physics challenge: multi-step calculations, particle-model reasoning, heat transfer applications, and experimental evaluation.",
    questions: [
      {
        id: "phys-thermal-bm6-01",
        question:
          "In a Brownian motion smoke-cell experiment viewed through a light microscope, why do we see moving bright specks of smoke rather than the air molecules themselves?",
        options: [
          "Air molecules are stationary in a closed cell, while smoke specks propel themselves randomly",
          "Air molecules are far too tiny to see under a microscope, but their uneven, rapid collisions visibly jerk the larger smoke grains",
          "Smoke grains are much smaller than air molecules, so they reflect light brightly when pushed by gravity",
          "Air molecules are transparent only when warm, whereas smoke grains are pushed smoothly upwards by conduction",
        ],
        answerIndex: 1,
        explanation:
          "Air molecules are vastly smaller than the wavelength of light and invisible under a light microscope. Smoke grains are large enough to scatter light and appear as bright specks, yet small enough that unequal bombardment by fast-moving air molecules on opposite sides produces a visible, constantly changing net force. Students often mistakenly claim that the bright specks seen under the microscope ARE the air molecules.",
        difficulty: "core",
        hints: [
          "Can a standard optical microscope show individual gas molecules?",
          "What are the bright specks you actually see through the eyepiece?",
          "Explain how invisible fast molecules can make a much larger grain jitter.",
        ],
        strategy: "Distinguish visible smoke grains from invisible colliding air molecules",
        guideRef: "The Kinetic Particle Model",
      },
      {
        id: "phys-thermal-bm6-02",
        question:
          "A solid brass piston ring warms up from room temperature to 200 °C inside a running engine while remaining completely solid. Which row correctly gives what happens to the ring's mass, volume, and density?",
        options: [
          "Mass increases; volume increases; density stays constant",
          "Mass stays constant; volume decreases; density increases",
          "Mass decreases; volume increases; density decreases",
          "Mass stays constant; volume increases; density decreases",
        ],
        answerIndex: 3,
        explanation:
          "Warming the brass ring neither adds nor removes atoms, so its mass stays strictly constant. Because the atoms vibrate with greater amplitude, their average separation grows and the ring's volume increases. Since density = mass / volume, a constant mass divided by a larger volume gives a lower density. A common trap is assuming mass increases when a metal expands.",
        difficulty: "core",
        hints: [
          "Does warming a solid metal ring change the number of atoms inside it?",
          "What does thermal expansion do to the ring's volume?",
          "Apply density = mass / volume to decide how density changes.",
        ],
        strategy: "Combine conservation of mass with density = mass / volume",
        guideRef: "Temperature, Internal Energy and Thermal Expansion",
      },
      {
        id: "phys-thermal-bm6-03",
        question:
          "A fixed mass of nitrogen gas inside a rigid steel tank is cooled from 327 °C to 27 °C. Which statement correctly describes the changes inside the tank?",
        options: [
          "The kelvin temperature halves, the gas pressure halves, and the molecules strike the walls less often and less hard",
          "The gas pressure drops to roughly one twelfth of its initial value because 27 °C is about one twelfth of 327 °C",
          "The gas pressure stays constant because the rigid steel tank keeps the volume of nitrogen fixed",
          "The average speed of the molecules halves, while the gas pressure stays constant because no gas escaped",
        ],
        answerIndex: 0,
        explanation:
          "Converting to kelvin gives T₁ = 327 + 273 = 600 K and T₂ = 27 + 273 = 300 K, so the absolute temperature halves. At constant volume, p ∝ T(K), meaning the pressure also halves because the cooler, slower molecules collide with the walls both less frequently and with less force. Computing 27 / 327 directly in Celsius is a classic exam error.",
        difficulty: "core",
        hints: [
          "Convert 327 °C and 27 °C to kelvin first.",
          "By what factor does the kelvin temperature change?",
          "Connect that change to both pressure and molecular wall collisions.",
        ],
        strategy: "Convert temperatures to kelvin before comparing ratios",
        guideRef: "Gas Pressure and Boyle's Law",
      },
      {
        id: "phys-thermal-bm6-04",
        question:
          "A fixed mass of gas occupies volume V at pressure p. The gas is compressed at constant temperature until its pressure reaches 4p. What are its new volume and the change in the average speed of its molecules?",
        options: [
          "New volume = 4V; average molecular speed stays unchanged",
          "New volume = V / 4; average molecular speed becomes four times greater",
          "New volume = V / 4; average molecular speed stays unchanged",
          "New volume = V / 2; average molecular speed doubles",
        ],
        answerIndex: 2,
        explanation:
          "By Boyle's law (pV = constant at constant temperature), increasing pressure by a factor of 4 reduces the volume to V / 4. Because the temperature stays constant, the average kinetic energy — and hence the average speed — of the molecules remains unchanged; the higher pressure comes entirely from a fourfold increase in wall collision frequency. Students often mistakenly think higher pressure always means faster molecules.",
        difficulty: "challenge",
        hints: [
          "Use p₁V₁ = p₂V₂ with p₂ = 4p to find V₂.",
          "Look at the phrase 'at constant temperature'.",
          "What does constant temperature tell you about the average kinetic energy and speed of molecules?",
        ],
        strategy: "Use Boyle's law for volume and temperature for molecular speed",
        guideRef: "Gas Pressure and Boyle's Law",
      },
      {
        id: "phys-thermal-bm6-05",
        question:
          "A sealed rigid flask contains air at 27 °C and a pressure of 100 kPa. By how many degrees Celsius must the air be heated for its pressure to increase to 150 kPa?",
        options: ["150 °C", "13.5 °C", "177 °C", "450 °C"],
        answerIndex: 0,
        explanation:
          "Convert T₁ = 27 + 273 = 300 K. Using p₁ / T₁ = p₂ / T₂ gives T₂ = 300 × (150 / 100) = 450 K (which is 177 °C). The required temperature rise is 450 − 300 = 150 K = 150 °C (equivalently 177 − 27 = 150 °C). Common student traps are reporting the final temperature 177 °C, reporting 450 K, or taking 50% of 27 °C to get 13.5 °C.",
        difficulty: "challenge",
        hints: [
          "Convert 27 °C to kelvin (300 K) and find the new kelvin temperature T₂.",
          "Notice the question asks 'by how many degrees Celsius must it be heated' — that is ΔT, not T₂.",
          "Remember that a rise of 1 K equals a rise of 1 °C.",
        ],
        strategy: "Find T₂ in kelvin, then subtract T₁ to obtain ΔT",
        guideRef: "Gas Pressure and Boyle's Law",
      },
      {
        id: "phys-thermal-bm6-06",
        question:
          "Extension (beyond 4PH1): A manufacturer replaces the glass capillary tube of a mercury-in-glass thermometer with a narrower bore of the exact same total length, while keeping the same bulb volume. How do the thermometer's sensitivity and range change?",
        options: [
          "Both sensitivity and range increase",
          "Sensitivity decreases and range increases",
          "Both sensitivity and range decrease",
          "Sensitivity increases and range decreases",
        ],
        answerIndex: 3,
        explanation:
          "A narrower bore makes the mercury column travel a greater distance for each 1 °C rise, so sensitivity increases. However, because the tube length is unchanged and each degree uses up more length of tube, fewer degrees fit before the mercury hits the top, so the range decreases. Students often assume improving sensitivity also improves range, missing the trade-off.",
        difficulty: "core",
        hints: [
          "For the same volume expansion of mercury per °C, does a narrower tube give a bigger or smaller movement?",
          "If each 1 °C takes up more centimetres of the same fixed tube length, can the scale cover more or fewer degrees?",
        ],
        strategy: "Check the sensitivity–range trade-off for a fixed tube length",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm6-07",
        question:
          "Extension (beyond 4PH1): Which pairing correctly matches a type of thermometer to the thermometric property it uses?",
        options: [
          "Liquid-in-glass thermometer — electrical resistance of mercury or alcohol",
          "Thermocouple — e.m.f. (voltage) across a junction of two different metals",
          "Thermistor thermometer — volume expansion of a solid semiconductor wire",
          "Constant-volume gas thermometer — total mass of gas trapped in the bulb",
        ],
        answerIndex: 1,
        explanation:
          "A thermocouple generates an e.m.f. (voltage) between two joined dissimilar metals that varies with temperature. Liquid-in-glass thermometers use liquid volume, thermistors use electrical resistance, and gas thermometers use gas pressure (or volume) for a fixed mass of gas. Mixing up electrical resistance with volume expansion or mass is a classic revision trap.",
        difficulty: "challenge",
        hints: [
          "Check each device against its actual changing physical quantity.",
          "Does the mass of a fixed sample of gas ever change with temperature?",
          "Recall what a junction of two different metals produces when heated.",
        ],
        strategy: "Pair each thermometer directly with its defining physical property",
        guideRef: "Temperature, Thermometers and Thermometric Properties",
      },
      {
        id: "phys-thermal-bm6-08",
        question:
          "Equal small drops of ethanol (a more volatile liquid with weaker intermolecular forces) and water are placed on the back of a student's hand in a warm room. Why does the ethanol feel noticeably colder than the water?",
        options: [
          "Ethanol has a much lower initial room temperature than water before touching the skin",
          "Ethanol conducts thermal energy from the hand into the air much faster than metals do",
          "Ethanol molecules escape from the surface more rapidly, removing thermal energy from the skin faster by evaporation",
          "Ethanol freezes on contact with warm skin and absorbs latent heat of fusion from the hand",
        ],
        answerIndex: 2,
        explanation:
          "Because ethanol is more volatile (weaker intermolecular forces and lower boiling point), a larger fraction of its surface molecules have enough kinetic energy to escape at room temperature. Faster evaporation lowers the liquid's average kinetic energy more quickly, drawing thermal energy rapidly from the skin so it feels colder. A common misconception is thinking volatile liquids are naturally colder in the bottle.",
        difficulty: "core",
        hints: [
          "Both liquids start at the same room temperature in their bottles.",
          "What does 'more volatile' (weaker intermolecular forces) do to the rate of evaporation?",
          "Remember that evaporation removes the fastest molecules and causes cooling.",
        ],
        strategy: "Connect weaker intermolecular forces to faster evaporative cooling",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm6-09",
        question:
          "On a hot, very humid day, sweating cools a runner far less effectively than on a hot, dry day at the same air temperature. What is the best particle-level explanation?",
        options: [
          "Humid air blocks sweat glands physically so liquid sweat cannot reach the skin surface",
          "High humidity raises the boiling point of sweat so it cannot reach 100 °C on the skin",
          "Dry air is a much better thermal conductor than humid air and conducts heat straight off the skin",
          "Humid air already holds lots of water vapour, so vapour molecules return to the skin almost as fast as sweat molecules escape",
        ],
        answerIndex: 3,
        explanation:
          "Low humidity speeds up evaporation because dry air can take up more vapour. When humidity is high, the air above the skin is already crowded with water vapour molecules, so many collide with and return to the liquid sweat, drastically reducing net evaporation and evaporative cooling. A common trap is thinking sweat has to boil to cool the body.",
        difficulty: "challenge",
        hints: [
          "Sweat cools the skin by evaporation, not by boiling.",
          "Recall how humidity affects the rate of evaporation from a liquid surface.",
          "If the air above the skin is already saturated with water vapour, what happens to escaping molecules?",
        ],
        strategy: "Explain humidity effects via net rate of escape versus return",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm6-10",
        question:
          "Extension (beyond 4PH1): A 0.50 kg block of ice at −10 °C is heated steadily by a constant-power heater until it has completely turned into steam at 110 °C. On the temperature–time graph, how does the horizontal plateau at 100 °C compare with the plateau at 0 °C?",
        options: [
          "The boiling plateau at 100 °C is much longer because water's latent heat of vaporisation is far larger than its latent heat of fusion",
          "The melting plateau at 0 °C is much longer because solid ice has stronger bonds than liquid water",
          "Both horizontal plateaus have the exact same duration because the mass of water and heater power are unchanged",
          "There is a flat plateau only at 0 °C, because boiling takes place instantaneously once water reaches 100 °C",
        ],
        answerIndex: 0,
        explanation:
          "The time spent on a change-of-state plateau is t = E / P = mL / P. With the same mass m and constant heater power P, the duration is proportional to L. Because L_v (2.26 × 10⁶ J/kg) is nearly seven times larger than L_f (3.34 × 10⁵ J/kg), the boiling plateau at 100 °C is nearly seven times longer than the melting plateau at 0 °C. Students often assume equal mass means equal plateau lengths.",
        difficulty: "challenge",
        hints: [
          "Express the duration of each plateau using t = mL / P.",
          "Compare water's specific latent heat of fusion (3.34 × 10⁵ J/kg) with vaporisation (2.26 × 10⁶ J/kg).",
          "Which plateau needs roughly seven times more energy at the same heater power?",
        ],
        strategy: "Relate plateau length on a heating curve to t = mL / P",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm6-11",
        question:
          "A 1.2 kg copper block (c = 390 J/(kg·°C)) is heated by a 60 W heater for 200 s. Only 78% of the electrical energy heats the copper, while the rest is lost to the surroundings. What is the temperature rise of the copper block?",
        options: ["5.6 °C", "26 °C", "20 °C", "33 °C"],
        answerIndex: 2,
        explanation:
          "Total electrical energy supplied is E = Pt = 60 × 200 = 12 000 J. Useful energy entering the copper is 0.78 × 12 000 = 9360 J. Using ΔT = E_useful / (mc) gives ΔT = 9360 / (1.2 × 390) = 9360 / 468 = 20 °C. Common exam traps are ignoring the 78% efficiency (getting 25.6 °C ≈ 26 °C) or mistakenly using the 22% wasted fraction (getting 5.6 °C).",
        difficulty: "challenge",
        hints: [
          "First find the total electrical energy supplied: E = P × t.",
          "Multiply by 0.78 to find the useful thermal energy transferred into the copper block.",
          "Calculate ΔT = E_useful / (m × c) with m = 1.2 kg and c = 390 J/(kg·°C).",
        ],
        strategy: "Apply efficiency fraction before solving E = mcΔT",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm6-12",
        question:
          "Extension (beyond 4PH1): An electric heating element is immersed in water already boiling at 100 °C on a top-pan balance. In 100 s, the balance reading drops by 0.050 kg as steam escapes. Ignoring heat losses (L_v = 2.26 × 10⁶ J/kg), what is the power of the heater?",
        options: ["113 W", "1130 W", "2260 W", "11 300 W"],
        answerIndex: 1,
        explanation:
          "The energy required to vaporise 0.050 kg of boiling water is E = mL_v = 0.050 × 2.26 × 10⁶ = 113 000 J. Dividing by the time gives P = E / t = 113 000 / 100 = 1130 W. Students often drop a factor of ten when converting 0.050 × 2.26 × 10⁶ or when dividing by 100 s.",
        difficulty: "challenge",
        hints: [
          "Find the latent heat energy needed to boil away 0.050 kg of water using E = mL_v.",
          "Divide that energy by the time t = 100 s to find power P = E / t.",
          "Double-check powers of ten: 0.050 × 2.26 = 0.113, times 10⁶ is 113 000 J.",
        ],
        strategy: "Combine E = mL_v with P = E / t",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
      },
      {
        id: "phys-thermal-bm6-13",
        question:
          "On a cool morning, a ceramic bathroom floor tile feels much colder to bare feet than a woollen bathmat sitting right beside it, even though a thermometer shows both are at 18 °C. Why does the tile feel colder?",
        options: [
          "Ceramic tile is a much better thermal conductor than wool, so it conducts heat away from warm feet much faster",
          "Wool generates its own thermal energy internally, raising the skin temperature above 37 °C",
          "Ceramic tile emits far more cold radiation upwards into the feet than a dull woollen mat",
          "The thermometer is unreliable on solids; the tile must actually be several degrees cooler than the rug",
        ],
        answerIndex: 0,
        explanation:
          "Human skin senses the rate at which thermal energy leaves the foot, not simply the object's temperature. Both surfaces are at 18 °C, but ceramic conducts thermal energy away from warm feet rapidly, whereas wool (full of trapped air) is a poor conductor and slows heat loss from the foot. A very common misconception is believing a colder-feeling material must be at a lower temperature.",
        difficulty: "core",
        hints: [
          "Both the tile and the woollen mat are in the same room at 18 °C.",
          "What does your skin actually detect when touching a cooler object — its temperature or the rate of heat flow?",
          "Compare how quickly ceramic and wool (with trapped air) conduct heat away from your foot.",
        ],
        strategy: "Link sensation of coldness to rate of heat conduction from skin",
        guideRef: "Conduction and Convection",
      },
      {
        id: "phys-thermal-bm6-14",
        question:
          "A copper rod and a glass rod of identical length and diameter are heated equally at one end. Which statement accurately compares how thermal energy travels through the two rods?",
        options: [
          "Copper conducts only via free electrons with no lattice vibration, whereas glass conducts via convection currents",
          "Glass conducts via free electrons moving slowly, whereas copper conducts via molecules sliding past each other",
          "Both transfer energy by lattice vibrations, while copper conducts much faster because free electrons carry kinetic energy rapidly",
          "Both conduct at nearly the same rate because their solid lattices have closely packed particles of similar spacing",
        ],
        answerIndex: 2,
        explanation:
          "In all solids, hotter particles vibrate more vigorously and pass energy to neighbours via lattice vibrations. Metals like copper also possess free (delocalised) electrons that move rapidly through the lattice and transfer kinetic energy far faster than vibrations alone, explaining why copper vastly outperforms glass. Students sometimes wrongly think lattice vibrations stop occurring in metals.",
        difficulty: "core",
        hints: [
          "Does lattice vibration happen in metals as well as in non-metals?",
          "What extra energy carriers do metals have that non-metals like glass lack?",
        ],
        strategy: "Include both lattice vibration and free electrons for metals",
        guideRef: "Conduction and Convection",
      },
      {
        id: "phys-thermal-bm6-15",
        question:
          "A glass-fronted convection box has two vertical chimneys, Left and Right, with a lit candle placed directly underneath the Left chimney. When a smoking taper is held just above the Right chimney, which path does the smoke follow, and why?",
        options: [
          "Straight up out of the Right chimney, because warm smoke always rises immediately regardless of airflow",
          "Across the outside of the box directly into the Left chimney, because flames pull smoke horizontally by radiation",
          "Down the Left chimney towards the flame, because hot air above the candle becomes denser and sinks",
          "Down the Right chimney, across the box, and up the Left chimney, because heated less-dense air rises above the candle and draws cool air in",
        ],
        answerIndex: 3,
        explanation:
          "Air warmed by the candle expands, becomes less dense, and rises up the Left chimney. Cooler, denser air is drawn down the Right chimney to replace it, carrying the visible smoke down the Right chimney, across the box, and up the Left chimney in a convection current. Students often pick 'straight up' because they expect smoke to rise without considering the stronger downward inflow of cool air.",
        difficulty: "core",
        hints: [
          "What happens to the density of the air heated directly above the lit candle?",
          "As warm air leaves up the Left chimney, where must replacement air enter the box?",
          "Follow the smoke as a tracer showing the moving air current.",
        ],
        strategy: "Trace rising warm air first, then follow incoming replacement air",
        guideRef: "Conduction and Convection",
      },
      {
        id: "phys-thermal-bm6-16",
        question:
          "A hollow copper cube filled with boiling water has one vertical face painted dull black and the opposite face polished shiny silver. An infrared detector held 10 cm from each face gives a much higher reading opposite the black face. What does this prove?",
        options: [
          "The dull black face is at a much higher temperature than the shiny silver face",
          "At the same temperature, a dull black surface emits thermal radiation faster than a polished silver surface",
          "Air conducts thermal energy much faster away from a black painted layer than from bare silver",
          "Boiling water forms stronger convection currents against the painted side of a metal container",
        ],
        answerIndex: 1,
        explanation:
          "Because the cube is made of copper (an excellent conductor) filled with the same boiling water, both faces are at the same temperature. The higher reading facing the dull black surface demonstrates directly that dull black surfaces are much better emitters of infrared radiation than polished silver surfaces. A common misconception is claiming the black side must be hotter than the silver side.",
        difficulty: "core",
        hints: [
          "Both faces form the walls of the same copper container holding boiling water — compare their temperatures.",
          "What does an infrared detector measure across a 10 cm air gap?",
          "Match the observation to surface emission properties.",
        ],
        strategy: "Hold temperature equal to isolate surface emissivity effects",
        guideRef: "Thermal Radiation and Applications",
      },
      {
        id: "phys-thermal-bm6-17",
        question:
          "A dull black metal plate is placed in steady bright sunlight. Its temperature climbs from 20 °C to 55 °C and then stays completely constant at 55 °C. What is true once the plate reaches 55 °C?",
        options: [
          "The plate has stopped absorbing solar radiation because its temperature has reached a limit",
          "The plate has stopped emitting infrared radiation so all its internal energy stays locked inside",
          "The plate is emitting thermal energy to its surroundings at the exact same rate as it absorbs energy from the Sun",
          "The plate's specific heat capacity has increased to infinity so further heating produces no temperature rise",
        ],
        answerIndex: 2,
        explanation:
          "As the plate gets hotter, its rate of radiation emission (and heat loss to surrounding air) increases rapidly. Once it reaches 55 °C, its rate of energy loss matches its rate of solar energy absorption, so net energy transfer is zero and its temperature stays steady. Students frequently make the trap error of thinking steady temperature means absorption or emission has stopped.",
        difficulty: "challenge",
        hints: [
          "Does the Sun stop shining on the plate once it hits 55 °C?",
          "As an object gets hotter, what happens to its rate of thermal emission?",
          "When is there zero net gain or loss of internal energy?",
        ],
        strategy: "Explain constant temperature via dynamic balance of absorption and emission",
        guideRef: "Thermal Radiation and Applications",
      },
      {
        id: "phys-thermal-bm6-18",
        question:
          "Double-glazed windows reduce heat loss using an air gap between two panes of glass, typically only 1–2 cm wide. Why would making the air gap much wider (for example, 15 cm) actually reduce the window's insulating performance?",
        options: [
          "A wide gap allows convection currents to circulate freely between the warm inner pane and cold outer pane",
          "A wider layer of air becomes a better thermal conductor than solid glass once it exceeds a few centimetres",
          "A wide gap increases infrared radiation dramatically because air molecules emit bright sunlight",
          "A wider air gap freezes solid in winter and transfers heat rapidly by free electrons",
        ],
        answerIndex: 0,
        explanation:
          "Air is a good insulator only when trapped so it cannot circulate. In a narrow 1–2 cm double-glazing gap, air movement is restricted and convection is suppressed; in a wide 15 cm gap, warm air rises near the inner pane and cool air sinks near the outer pane, setting up convection currents that transfer heat across the window. A common trap is thinking 'more air always means better insulation'.",
        difficulty: "core",
        hints: [
          "Why does loft insulation trap air in tiny pockets rather than leaving a big open cavity?",
          "Which heat transfer mode starts up easily when air has plenty of room to circulate?",
        ],
        strategy: "Distinguish trapped air (no convection) from open air cavities (convection)",
        guideRef: "Conduction and Convection",
      },
      {
        id: "phys-thermal-bm6-19",
        question:
          "A hot mug of tea sits uncovered on a wooden table in a cool room. Which row correctly matches each heat-loss pathway to its main transfer mechanism?",
        options: [
          "Into the table: convection; warm air rising from the surface: radiation; infrared waves from the sides: conduction",
          "Into the table: radiation; warm air rising from the surface: conduction; infrared waves from the sides: convection",
          "Into the table: conduction; warm air rising from the surface: radiation; infrared waves from the sides: convection",
          "Into the table: conduction; warm air rising from the surface: convection; infrared waves from the sides: radiation",
        ],
        answerIndex: 3,
        explanation:
          "Energy entering the solid wooden table through direct contact transfers by conduction; heated less-dense air rising above the open liquid surface transfers energy by convection; and electromagnetic infrared waves leaving the mug's sides transfer energy by radiation. Students often confuse rising warm air above a hot drink with radiation.",
        difficulty: "core",
        hints: [
          "Transfer between two touching solids (mug base and wooden table) is which mechanism?",
          "Rising warm air is bulk fluid movement — which mechanism is that?",
          "Electromagnetic infrared waves moving outwards without needing air movement is which mechanism?",
        ],
        strategy: "Classify each pathway by solid contact, fluid flow, or EM waves",
        guideRef: "Thermal Radiation and Applications",
      },
      {
        id: "phys-thermal-bm6-20",
        question:
          "A student heats an insulated 0.80 kg metal cylinder using a 40 W electrical heater and plots temperature against time. The temperature rises steadily from 20 °C at t = 0 s to 45 °C at t = 250 s. Ignoring heat losses, what is the specific heat capacity of the metal?",
        options: ["278 J/(kg·°C)", "500 J/(kg·°C)", "400 J/(kg·°C)", "625 J/(kg·°C)"],
        answerIndex: 1,
        explanation:
          "Electrical energy supplied is E = Pt = 40 × 250 = 10 000 J, and the temperature rise is ΔT = 45 − 20 = 25 °C. Substituting into c = E / (mΔT) gives c = 10 000 / (0.80 × 25) = 10 000 / 20 = 500 J/(kg·°C). Common traps include forgetting to divide by m = 0.80 kg (giving 400), using the final temperature 45 °C (giving 278), or using the initial temperature 20 °C (giving 625).",
        difficulty: "challenge",
        hints: [
          "Find the energy supplied in 250 s using E = P × t.",
          "Calculate the temperature change ΔT = 45 − 20 °C.",
          "Substitute into c = E / (m × ΔT) with m = 0.80 kg.",
        ],
        strategy: "Extract Δt and ΔT cleanly from heating data before solving for c",
        guideRef: "Specific Heat Capacity ΔQ = mcΔT (with Latent Heat Extension)",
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
