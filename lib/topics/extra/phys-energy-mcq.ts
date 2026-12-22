import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-energy-bm1-11",
    question:
      "Two negatively charged polythene rods are pushed closer together against their mutual repulsion. Which energy store increases as the rods are brought closer?",
    options: [
      "Chemical energy store",
      "Gravitational potential store",
      "Magnetic energy store",
      "Electrostatic energy store",
    ],
    answerIndex: 3,
    explanation:
      "Work is done pushing like charges closer together in an electric field, increasing the electrostatic energy store between the charged rods. A common misconception is choosing the magnetic energy store, which applies to magnets or magnetic materials in a magnetic field rather than static electric charges.",
    difficulty: "warmup",
    hints: [
      "Identify whether the rods interact via a magnetic field, a gravitational field, or an electric field.",
      "Recall which of the eight energy stores is associated with charged objects.",
    ],
    strategy: "Match the interacting objects to the correct field store",
    guideRef: "Energy Stores and Transfers",
  },
  {
    id: "phys-energy-bm1-12",
    question:
      "A battery-powered desk fan is switched on so its blades spin steadily. Which sequence correctly identifies the starting energy store, the transfer to the motor, and the main useful final store?",
    options: [
      "Chemical store → electrical working → kinetic store of moving blades and air",
      "Electrical store → mechanical work → thermal store of the battery casing",
      "Chemical store → heating transfer → gravitational potential store of the blades",
      "Elastic store → radiation transfer → kinetic store of moving blades and air",
    ],
    answerIndex: 0,
    explanation:
      "A battery holds energy in its chemical store, transfers it by electrical working through the circuit to the motor, and the motor transfers energy into the kinetic store of the spinning blades and moving air. A frequent trap is calling electricity an 'electrical store' — electrical working is a transfer mechanism, not one of the eight energy stores.",
    difficulty: "warmup",
    hints: [
      "Start by naming the energy store inside a battery.",
      "Remember that charge flowing through a potential difference is a transfer mechanism, not a store.",
    ],
    strategy: "Build the store → transfer → store chain step by step",
    guideRef: "Energy Stores and Transfers",
  },
  {
    id: "phys-energy-bm1-13",
    question:
      "A remote-controlled boat moves at a steady speed and has 18 J of kinetic energy. Its speed is then tripled while its mass stays constant. What is its new kinetic energy?",
    options: ["36 J", "54 J", "162 J", "108 J"],
    answerIndex: 2,
    explanation:
      "Because Ek = ½mv², kinetic energy is proportional to the square of speed (v²). Tripling the speed multiplies the kinetic energy by 3² = 9, giving 9 × 18 = 162 J. A very common student trap is multiplying linearly by 3 to get 54 J, forgetting that speed is squared in the kinetic energy equation.",
    difficulty: "warmup",
    hints: [
      "Look at how speed v appears in the equation Ek = ½mv².",
      "If v becomes 3v, what happens to v²?",
    ],
    strategy: "Use proportional scaling with Ek ∝ v²",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm1-14",
    question:
      "A forklift raises a pallet vertically by 3.5 m, increasing its gravitational potential energy by 2100 J. What is the mass of the pallet? (g = 10 N/kg)",
    options: ["600 kg", "60 kg", "6.0 kg", "735 kg"],
    answerIndex: 1,
    explanation:
      "Rearranging ΔGPE = mgΔh gives m = ΔGPE / (gΔh) = 2100 / (10 × 3.5) = 2100 / 35 = 60 kg. A classic trap is omitting g = 10 N/kg and calculating 2100 / 3.5 = 600 kg, which actually finds the pallet's weight in newtons rather than its mass in kilograms.",
    difficulty: "core",
    hints: [
      "Write down ΔGPE = mgΔh and rearrange it to make mass m the subject.",
      "Substitute ΔGPE = 2100 J, g = 10 N/kg, and Δh = 3.5 m.",
    ],
    strategy: "Rearrange ΔGPE = mgΔh for mass before substituting",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm1-15",
    question:
      "A camera drone flying horizontally at 12 m/s has 180 J of kinetic energy. What is the mass of the drone?",
    options: ["1.25 kg", "15 kg", "30 kg", "2.5 kg"],
    answerIndex: 3,
    explanation:
      "Rearranging Ek = ½mv² for mass gives m = 2Ek / v² = (2 × 180) / 12² = 360 / 144 = 2.5 kg. Students often fall into the trap of forgetting the factor of 2 (getting 180 / 144 = 1.25 kg) or forgetting to square the speed (getting 360 / 12 = 30 kg).",
    difficulty: "core",
    hints: [
      "Start from Ek = ½mv² and multiply both sides by 2 first.",
      "Divide 2Ek by v², making sure to square 12 m/s.",
    ],
    strategy: "Rearrange Ek = ½mv² to m = 2Ek / v²",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm1-16",
    question:
      "A waiter carries a tray of weight 15 N horizontally across a flat dining room for 8.0 m at constant speed and constant height. How much mechanical work does the upward supporting force from the waiter's hand do on the tray?",
    options: ["120 J", "1200 J", "0 J", "60 J"],
    answerIndex: 2,
    explanation:
      "Work is only done by the component of force in the direction of motion. Because the upward supporting force is vertical while the tray's displacement is purely horizontal (perpendicular to the force), no work is done by that force: W = 0 J. A common trap is blindly multiplying 15 N × 8.0 m = 120 J without checking the angle between force and displacement.",
    difficulty: "core",
    hints: [
      "Compare the direction of the upward force with the direction in which the tray moves.",
      "Recall what W = Fd gives when force and displacement are perpendicular.",
    ],
    strategy: "Check whether force and motion are in the same direction",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm1-17",
    question:
      "A 0.40 kg pendulum bob is pulled aside until it is 0.45 m vertically above its lowest point and released from rest. Ignoring air resistance, what is its speed as it passes through the lowest point? (g = 10 N/kg)",
    options: ["3.0 m/s", "9.0 m/s", "2.1 m/s", "1.8 m/s"],
    answerIndex: 0,
    explanation:
      "At the lowest point, all the GPE lost has become kinetic energy: mgh = ½mv², so v = √(2gh) = √(2 × 10 × 0.45) = √9.0 = 3.0 m/s. Common traps include forgetting to take the square root (giving 9.0 m/s) or dropping the factor of 2 (giving √4.5 ≈ 2.1 m/s).",
    difficulty: "core",
    hints: [
      "Set GPE lost equal to kinetic energy gained: mgh = ½mv².",
      "Notice that the mass cancels, leaving v² = 2gh.",
      "Take the square root of 2 × 10 × 0.45.",
    ],
    strategy: "Equate GPE lost to KE gained and solve v = √(2gh)",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm1-18",
    question:
      "A wooden crate is dragged 6.0 m across a rough horizontal floor at constant speed against a steady friction force of 45 N. How much energy is transferred to the internal (thermal) store of the crate and floor?",
    options: ["0 J", "270 J", "7.5 J", "2700 J"],
    answerIndex: 1,
    explanation:
      "Work done against the friction force transfers energy directly to the internal (thermal) store of the rubbing surfaces: W = Fd = 45 × 6.0 = 270 J. A frequent trap is thinking 0 J is transferred because the crate moves at constant speed (no change in kinetic energy), overlooking the work continuously done against friction.",
    difficulty: "core",
    hints: [
      "When surfaces rub at constant speed, where does all the work done against friction go?",
      "Use W = Fd with the friction force and distance moved.",
    ],
    strategy: "Compute work done against friction using W = Fd",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm1-19",
    question:
      "A 1 kg iron ball and a 4 kg iron ball are dropped from rest from the same height of 5.0 m inside a vacuum chamber. Just before impact, how do their speeds and kinetic energies compare? (g = 10 N/kg)",
    options: [
      "The 4 kg ball moves twice as fast and has twice the kinetic energy",
      "The 4 kg ball moves four times as fast and has the same kinetic energy",
      "Both balls hit at the same speed and have the same kinetic energy",
      "Both balls hit at the same speed, but the 4 kg ball has four times the kinetic energy",
    ],
    answerIndex: 3,
    explanation:
      "From mgh = ½mv², mass cancels so both balls reach the same speed v = √(2gh) = √(2 × 10 × 5.0) = 10 m/s. However, Ek = mgh is directly proportional to mass, so the 4 kg ball has 200 J compared with 50 J for the 1 kg ball — four times as much. A common trap is assuming heavier objects fall faster in a vacuum, or thinking equal speeds mean equal kinetic energies.",
    difficulty: "challenge",
    hints: [
      "Check whether mass cancels when finding speed from mgh = ½mv².",
      "Now check whether mass cancels when calculating the actual kinetic energy Ek = mgh.",
    ],
    strategy: "Separate mass-independent speed from mass-dependent energy",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm1-20",
    question:
      "A 2.0 kg model trolley starts from rest at the top of a smooth frictionless track 8.0 m high. What is its speed as it passes a checkpoint 3.0 m above the ground? (g = 10 N/kg)",
    options: ["12.6 m/s", "7.7 m/s", "10 m/s", "7.1 m/s"],
    answerIndex: 2,
    explanation:
      "Only the vertical drop converts into kinetic energy: Δh = 8.0 − 3.0 = 5.0 m. Thus v = √(2gΔh) = √(2 × 10 × 5.0) = √100 = 10 m/s. Students commonly err by substituting the starting height 8.0 m (giving 12.6 m/s) or the remaining height 3.0 m (giving 7.7 m/s) instead of the change in height Δh.",
    difficulty: "challenge",
    hints: [
      "Find the vertical height the trolley has actually descended from 8.0 m to 3.0 m.",
      "Set GPE lost (mgΔh) equal to kinetic energy gained (½mv²).",
      "Solve v = √(2gΔh) using Δh = 5.0 m.",
    ],
    strategy: "Use the change in height Δh, not the height above ground",
    guideRef: "Conservation of Energy and Key Equations",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-energy-bm2-11",
    question: "Which pair of SI unit equivalences is completely correct?",
    options: [
      "1 J = 1 N/m and 1 W = 1 J × s",
      "1 J = 1 N/s and 1 W = 1 N m",
      "1 J = 1 N m and 1 W = 1 J/s",
      "1 J = 1 W/s and 1 W = 1 N/m",
    ],
    answerIndex: 2,
    explanation:
      "From W = Fd, work in joules equals force in newtons multiplied by distance in metres (1 J = 1 N m). From P = E/t, power in watts equals energy in joules divided by time in seconds (1 W = 1 J/s). A common slip is inverting the fraction to write 1 W = 1 J × s or 1 J = 1 W/s.",
    difficulty: "warmup",
    hints: [
      "Use W = Fd to express 1 joule in terms of newtons and metres.",
      "Use P = E/t to express 1 watt in terms of joules and seconds.",
    ],
    strategy: "Derive unit equivalences directly from W = Fd and P = E/t",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm2-12",
    question:
      "A microwave oven has a useful power output of 800 W. How long does it take to transfer 48 000 J of energy to a bowl of soup?",
    options: ["6.0 s", "600 s", "0.017 s", "60 s"],
    answerIndex: 3,
    explanation:
      "Rearranging P = E/t for time gives t = E/P = 48 000 / 800 = 60 s. A frequent exam mistake is dividing the wrong way round (800 / 48 000 ≈ 0.017 s) or miscounting the zeros to get 6.0 s or 600 s.",
    difficulty: "warmup",
    hints: [
      "Rearrange P = E/t to make time t the subject.",
      "Cancel two zeros from both 48 000 and 800 before dividing.",
    ],
    strategy: "Rearrange P = E/t to t = E/P",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm2-13",
    question:
      "A racing cyclist fits smooth aerodynamic fairings to a bicycle and oils the chain before a time trial. Which two sources of wasted energy do these measures reduce respectively?",
    options: [
      "Air resistance (drag) and mechanical friction between moving parts",
      "Mechanical friction in the wheel bearings and thermal conduction in the frame",
      "Gravitational potential loss on hills and sound radiation from the tyres",
      "Thermal radiation to the surroundings and electrical resistance in the chain",
    ],
    answerIndex: 0,
    explanation:
      "Streamlining with smooth aerodynamic shapes reduces air resistance (drag), while lubrication with oil reduces friction between moving metal parts such as chain links. Both cut energy wasted as heat. A common error is swapping the roles of streamlining and lubrication or confusing mechanical losses with thermal conduction.",
    difficulty: "warmup",
    hints: [
      "Think about what an aerodynamic shape changes as the bicycle moves through air.",
      "Recall why oil or grease is applied between rubbing metal surfaces.",
    ],
    strategy: "Match each waste-reduction method to the resistive force it lowers",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm2-14",
    question:
      "An inventor claims to have built an electric fan with an efficiency of 115%. Why must this claim be impossible?",
    options: [
      "Because electric motors can only transfer chemical energy into sound waves",
      "Because useful energy output cannot exceed total energy input without creating energy",
      "Because efficiency is measured in watts and cannot be written as a percentage",
      "Because air resistance increases the input power whenever the fan spins faster",
    ],
    answerIndex: 1,
    explanation:
      "Efficiency = (useful output / total input) × 100%. Exceeding 100% would mean getting more useful energy out than total energy put in, violating the principle of conservation of energy because energy cannot be created. A common trap is confusing efficiency percentages with watts or blaming air resistance alone.",
    difficulty: "core",
    hints: [
      "What does an efficiency greater than 100% imply about useful output compared with total input?",
      "Connect this to the principle of conservation of energy.",
    ],
    strategy: "Test efficiency claims against conservation of energy",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm2-15",
    question:
      "On a scale Sankey diagram for a television, the total electrical input arrow is 40 mm wide, the useful light arrow is 12 mm wide, and the useful sound arrow is 4 mm wide. What is the overall efficiency of the television?",
    options: ["30%", "60%", "10%", "40%"],
    answerIndex: 3,
    explanation:
      "Arrow widths are directly proportional to energy. For a television, both light and sound are useful outputs, so the total useful width is 12 + 4 = 16 mm. Efficiency = (16 / 40) × 100% = 40%. A very common trap is counting only light (12 / 40 = 30%) or calculating the wasted thermal fraction instead (24 / 40 = 60%).",
    difficulty: "core",
    hints: [
      "Identify ALL useful output energies for a television.",
      "Add the widths of the useful arrows, then divide by the 40 mm input width.",
    ],
    strategy: "Sum all useful Sankey arrow widths before dividing by total width",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm2-16",
    question:
      "A speedboat cruises at a constant velocity of 15 m/s while its engine delivers 45 kW of useful mechanical power. What constant resistive drag force acts against the boat?",
    options: ["3.0 N", "675 000 N", "3000 N", "300 N"],
    answerIndex: 2,
    explanation:
      "At constant velocity, driving force equals drag force. Convert 45 kW to 45 000 W, then rearrange P = Fv to get F = P / v = 45 000 / 15 = 3000 N. A classic exam trap is forgetting to convert kilowatts to watts (getting 45 / 15 = 3.0 N) or multiplying P by v instead of dividing.",
    difficulty: "core",
    hints: [
      "First convert 45 kW into watts (1 kW = 1000 W).",
      "Use P = Fv and rearrange to solve for F.",
    ],
    strategy: "Convert kW to W, then apply F = P / v",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm2-17",
    question:
      "A hot mug of tea cools down to room temperature on a table, and its lost thermal energy is described as dissipated. What does this mean?",
    options: [
      "It has spread out into the thermal store of the surroundings and is harder to reuse",
      "It has been gradually destroyed so the total energy in the room has decreased",
      "It has turned back into chemical energy stored inside the air molecules",
      "It has remained concentrated inside the ceramic mug as elastic strain energy",
    ],
    answerIndex: 0,
    explanation:
      "Dissipation means energy spreads out into the thermal (internal) store of the surroundings, becoming less concentrated and harder to use again, while total energy remains strictly conserved. The biggest student misconception is assuming dissipated energy has been destroyed or lost from the universe.",
    difficulty: "core",
    hints: [
      "Remember that conservation of energy always holds, even when energy becomes less useful.",
      "Where does thermal energy go when a hot object cools down in a room?",
    ],
    strategy: "Distinguish spreading out (dissipation) from destruction",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm2-18",
    question:
      "A vacuum cleaner has an efficiency of 65% and draws 2000 W of electrical power from the mains. How much energy does it waste as unwanted heat and sound in 10 s?",
    options: ["13 000 J", "7000 J", "700 J", "1300 J"],
    answerIndex: 1,
    explanation:
      "Total electrical energy supplied in 10 s is E = Pt = 2000 × 10 = 20 000 J. Because 65% is useful, 100% − 65% = 35% is wasted, so wasted energy = 0.35 × 20 000 = 7000 J. Common traps are finding the useful energy (13 000 J) instead of wasted energy, or forgetting to multiply by 10 s (getting 700 W, which is wasted power).",
    difficulty: "core",
    hints: [
      "Calculate the total electrical energy supplied in 10 s using E = Pt.",
      "Find the wasted percentage: 100% − 65%.",
      "Multiply the wasted fraction by the total energy.",
    ],
    strategy: "Find total energy first, then apply the wasted percentage",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm2-19",
    question:
      "Winch X and Winch Y each lift an identical 200 kg steel girder vertically through 12 m at constant speed. Winch X takes 8 s while Winch Y takes 16 s. Ignoring friction, how do their useful work done and useful power compare? (g = 10 N/kg)",
    options: [
      "Winch X does twice as much work and develops twice the useful power",
      "Winch X does half as much work and develops half the useful power",
      "Both winches do the same work, and Winch Y develops twice the power",
      "Both winches do the same work, and Winch X develops twice the power",
    ],
    answerIndex: 3,
    explanation:
      "Both winches lift the same mass through the same vertical height, so both do the exact same useful work: W = mgh = 200 × 10 × 12 = 24 000 J. Because power is P = W/t and Winch X does this work in half the time (8 s vs 16 s), Winch X develops twice the power (3000 W vs 1500 W). A frequent misconception is thinking a faster or more powerful machine does more total work.",
    difficulty: "challenge",
    hints: [
      "Does work done against gravity (mgh) depend on how quickly the girder is lifted?",
      "Use P = W/t to compare the power when the same work takes half as much time.",
    ],
    strategy: "Separate total work (mgh) from rate of working (W/t)",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm2-20",
    question:
      "Before oiling its bearings, a conveyor motor needs 4000 J of electrical input to perform 2400 J of useful mechanical work. After oiling, wasted thermal energy is halved while the useful work stays 2400 J. What is the motor's new efficiency?",
    options: ["60%", "80%", "75%", "85%"],
    answerIndex: 2,
    explanation:
      "Originally, wasted energy = 4000 − 2400 = 1600 J (60% efficiency). Halving the waste cuts it to 800 J, so the new total input needed for the same 2400 J useful job is 2400 + 800 = 3200 J. New efficiency = (2400 / 3200) × 100% = 75%. A subtle trap is keeping the input fixed at 4000 J and calculating (4000 − 800) / 4000 = 80%, ignoring that useful work stayed at 2400 J.",
    difficulty: "challenge",
    hints: [
      "First calculate the original wasted energy: 4000 J − 2400 J.",
      "Halve that wasted energy to find the new wasted energy.",
      "Add the new wasted energy to 2400 J to find the new total input, then compute efficiency.",
    ],
    strategy: "Recalculate new total input = useful output + new wasted energy",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-energy-bm3-11",
    question:
      "In a gas-fired power station, which sequence correctly shows the main energy transfers from fuel to the electricity grid?",
    options: [
      "Chemical store → thermal store of steam → kinetic store of turbine → electrical working",
      "Nuclear store → kinetic store of water → elastic store of turbine → electrical working",
      "Chemical store → electrical working → kinetic store of turbine → thermal store of steam",
      "Thermal store of steam → chemical store → kinetic store of generator → nuclear store",
    ],
    answerIndex: 0,
    explanation:
      "Natural gas holds chemical energy, which is released by combustion to heat water into steam (thermal store); the steam spins a turbine (kinetic store), which turns a generator to transfer energy by electrical working. Students sometimes put electrical working before the turbine, forgetting that the generator is the final stage.",
    difficulty: "warmup",
    hints: [
      "What store holds energy in a fossil fuel like natural gas?",
      "Follow the physical order of components: boiler → turbine → generator.",
    ],
    strategy: "Trace the fuel → steam → turbine → generator chain",
    guideRef: "Non-Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm3-12",
    question:
      "Which two polluting gases released when coal burns in a power station contribute directly to global warming and acid rain respectively?",
    options: [
      "Nitrogen gas and oxygen gas",
      "Sulfur dioxide and carbon dioxide",
      "Carbon monoxide and nitrogen gas",
      "Carbon dioxide and sulfur dioxide",
    ],
    answerIndex: 3,
    explanation:
      "Burning coal releases carbon dioxide (CO₂), a greenhouse gas contributing to global warming, and sulfur dioxide (SO₂), which dissolves in rainwater to form acid rain. A common exam trap is picking 'sulfur dioxide and carbon dioxide' — the right gases, but in the reverse order to 'respectively'.",
    difficulty: "warmup",
    hints: [
      "Match global warming to the main greenhouse gas produced by combustion.",
      "Check the order carefully — the question says 'respectively'.",
    ],
    strategy: "Match each environmental effect to its gas in the asked order",
    guideRef: "Non-Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm3-13",
    question:
      "How do solar photovoltaic (PV) cells differ from solar thermal panels mounted on a roof?",
    options: [
      "Solar PV cells heat water directly, whereas solar thermal panels generate alternating current",
      "Solar PV cells operate only at night, whereas solar thermal panels operate only in winter",
      "Solar PV cells convert light directly into electricity, whereas solar thermal panels heat water",
      "Solar PV cells burn stored biofuel, whereas solar thermal panels spin a miniature steam turbine",
    ],
    answerIndex: 2,
    explanation:
      "Photovoltaic (PV) cells convert light energy directly into electrical energy without moving parts, whereas solar thermal panels absorb solar radiation to heat water flowing through pipes. A frequent trap is confusing the two technologies and assigning water heating to PV cells.",
    difficulty: "warmup",
    hints: [
      "Look at the word 'thermal' (heat) versus 'photovoltaic' (light → voltage/electricity).",
      "Neither roof panel uses a steam turbine or fuel combustion.",
    ],
    strategy: "Use the names photovoltaic (electricity) and thermal (heating)",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm3-14",
    question:
      "Why is nuclear power classified as a non-renewable energy resource even though it releases very little carbon dioxide during operation?",
    options: [
      "Because nuclear reactors can only operate during windy weather conditions",
      "Because uranium and plutonium supplies are finite and cannot be replenished on a human timescale",
      "Because splitting heavy nuclei destroys energy faster than generators can replace it",
      "Because nuclear turbines burn natural gas alongside uranium to produce high-pressure steam",
    ],
    answerIndex: 1,
    explanation:
      "Renewable versus non-renewable depends on whether the resource is naturally replenished on a human timescale, not on CO₂ emissions. Uranium ore is finite and will eventually run out (plutonium is made from uranium inside reactors), making nuclear non-renewable. Many students wrongly assume 'low CO₂' automatically means 'renewable'.",
    difficulty: "core",
    hints: [
      "Recall the strict definition of a non-renewable resource.",
      "Can mined uranium ore be naturally replaced on a human timescale?",
    ],
    strategy: "Separate 'low-carbon' from 'renewable'",
    guideRef: "Non-Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm3-15",
    question:
      "Which chain of reasoning correctly explains why hydroelectric power ultimately originates from the Sun?",
    options: [
      "Solar heating evaporates sea water → vapour condenses as rain on high ground → reservoir stores GPE",
      "Sunlight strikes reservoir water → heats water to steam → steam spins underground turbines directly",
      "The Sun's gravity pulls ocean water uphill → fills mountain valleys → water falls through barrages",
      "Solar radiation heats mountain rocks → water boils underground → steam turns hydroelectric blades",
    ],
    answerIndex: 0,
    explanation:
      "Solar radiation drives the water cycle: it evaporates water from oceans, which later falls as rain on hills and collects in high reservoirs as gravitational potential energy before falling through turbines. A common misconception is linking hydroelectric reservoirs to gravity pulling ocean water uphill (which describes tides, not hydroelectricity).",
    difficulty: "core",
    hints: [
      "How does water naturally get lifted to high mountain reservoirs in the first place?",
      "Think about which stage of the water cycle is powered by solar heating.",
    ],
    strategy: "Connect hydroelectric GPE back to the solar-driven water cycle",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm3-16",
    question:
      "Although hydroelectric power is very reliable and produces no CO₂ during operation, what is a major disadvantage of building a large hydroelectric scheme?",
    options: [
      "It stops generating electricity immediately whenever local wind speeds fall",
      "It produces long-lived radioactive waste that must be buried deep underground",
      "It requires continuous deliveries of fossil fuel to keep the reservoir warm",
      "It requires specific hilly geography and floods large areas of land and wildlife habitat",
    ],
    answerIndex: 3,
    explanation:
      "Large hydroelectric stations require steep valleys or rivers with suitable geography, and damming a valley floods huge areas of land, displacing people and altering ecosystems. Students sometimes confuse hydroelectric disadvantages with wind intermittency or nuclear waste.",
    difficulty: "core",
    hints: [
      "What happens to the valley upstream when a tall dam is built to form a reservoir?",
      "Can a large hydroelectric dam be built on flat coastal plains?",
    ],
    strategy: "Match each renewable resource to its specific environmental trade-off",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm3-17",
    question:
      "Both wave power and tidal power use seawater to generate electricity. Which comparison between them is correct?",
    options: [
      "Wave power is driven by the Moon's gravity, whereas tidal power is driven by surface winds",
      "Wave power has steady predictable output, whereas tidal power stops completely on cloudy days",
      "Wave power has variable output driven ultimately by the Sun, whereas tidal power is predictable",
      "Wave power burns dissolved marine biofuel, whereas tidal power uses hot volcanic sea-bed rocks",
    ],
    answerIndex: 2,
    explanation:
      "Ocean waves are created by wind (which is driven by solar heating of the atmosphere), making wave power variable and weather-dependent. Tides are driven by the Moon's gravity and Earth's rotation, making tidal output highly predictable. A frequent trap is swapping the energy origins of waves and tides.",
    difficulty: "core",
    hints: [
      "What creates surface ocean waves versus regular daily tides?",
      "Which of the two can be forecast years in advance regardless of weather?",
    ],
    strategy: "Contrast wind-driven waves (variable) with gravity-driven tides (predictable)",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm3-18",
    question:
      "Comparing typical operating efficiencies of electricity generators, which pairing correctly identifies the generator with the lowest typical efficiency (15–22%) and one achieving 55–60%?",
    options: [
      "Wind turbine (15–22%) and nuclear power station (55–60%)",
      "Solar PV cell (15–22%) and combined-cycle gas turbine (55–60%)",
      "Nuclear power station (15–22%) and coal-fired station (55–60%)",
      "Combined-cycle gas turbine (15–22%) and solar PV cell (55–60%)",
    ],
    answerIndex: 1,
    explanation:
      "Typical efficiencies are: solar PV ~15–22%, nuclear ~33%, coal/gas ~35–40%, wind ~40–50%, and combined-cycle gas turbine (CCGT) ~55–60%. A common misconception is assuming nuclear power stations have the highest efficiency because of their huge power output, when in reality nuclear thermal efficiency is only around 33%.",
    difficulty: "core",
    hints: [
      "Recall which renewable converts sunlight directly at roughly 15–22% efficiency.",
      "Compare a standard coal station (~35–40%) with a combined-cycle gas turbine (~55–60%).",
    ],
    strategy: "Recall benchmark efficiencies across generator types",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm3-19",
    question:
      "A standard coal power station has an efficiency of about 35–40%, whereas a combined heat and power (CHP) plant can reach 70–80%. How does a CHP plant achieve this higher overall efficiency?",
    options: [
      "It captures waste thermal energy from steam cooling and pipes it to heat nearby buildings",
      "It removes the steam turbine completely so chemical energy converts straight to electricity",
      "It operates above 100% electrical efficiency by recycling the same steam without cooling it",
      "It mixes solar photovoltaic panels into the boiler to eliminate all thermal energy losses",
    ],
    answerIndex: 0,
    explanation:
      "In a CHP plant, thermal energy that would normally be wasted to the surroundings during electricity generation is captured and distributed as useful heating for nearby homes, hospitals, or industry, lifting overall useful efficiency to 70–80%. A common trap is thinking CHP removes the turbine or somehow eliminates all heat losses.",
    difficulty: "challenge",
    hints: [
      "Look closely at the name: Combined HEAT and POWER.",
      "What normally happens to the low-grade heat rejected from a standard power station's condenser?",
    ],
    strategy: "Link CHP's efficiency boost to turning wasted heat into useful heating",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm3-20",
    question:
      "A region replaces coal with wood-pellet biofuel in a power station and replants trees at the same rate they are harvested. Which statement best evaluates this switch?",
    options: [
      "No carbon dioxide is released from the chimney during combustion, eliminating all greenhouse gas effects",
      "Wood pellets are non-renewable because burning them destroys the chemical energy stored in the wood",
      "The station becomes completely weather-dependent and can only generate electricity during sunny afternoons",
      "Net CO₂ emissions fall if replanting matches harvesting, though growing fuel crops competes for land",
    ],
    answerIndex: 3,
    explanation:
      "Burning biofuel still releases CO₂ at the chimney, but replanting absorbs a comparable amount via photosynthesis, making it arguably carbon-neutral overall; however, large-scale biofuel production requires significant land that could otherwise grow food or support habitats. A classic misconception is thinking biofuel produces zero CO₂ when burned.",
    difficulty: "challenge",
    hints: [
      "Does burning wood still emit CO₂, or is carbon neutrality about the full growth-and-burning cycle?",
      "Recall the main practical disadvantage of dedicating large areas to biofuel crops.",
    ],
    strategy: "Balance carbon-cycle neutrality against land-use drawbacks",
    guideRef: "Renewable Energy Resources",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-energy-bm4-11",
    question:
      "A homeowner fits thick lagging around a hot-water cylinder and installs double glazing. How do these measures affect energy transfers in the house?",
    options: [
      "They increase the power rating of the boiler so it heats water to a higher temperature",
      "They convert dissipated sound energy from the pipes back into useful thermal energy",
      "They completely stop all thermal energy from ever leaving the house to the surroundings",
      "They reduce the rate of heat loss to the surroundings, so less fuel is needed to stay warm",
    ],
    answerIndex: 3,
    explanation:
      "Thermal insulation such as cylinder lagging and double glazing slows heat transfer by conduction, convection, and radiation, reducing the rate of wasted thermal energy and cutting fuel input needed. A common trap is claiming insulation stops heat loss completely — it reduces the rate of loss, never to zero.",
    difficulty: "warmup",
    hints: [
      "Does insulation eliminate heat transfer completely or slow its rate?",
      "Think about how reducing unwanted heat loss affects the fuel required.",
    ],
    strategy: "Describe insulation as reducing the rate of heat loss",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm4-12",
    question:
      "A car travelling at 10 m/s stops in a braking distance of 8.0 m under a constant braking force. If the same car travels at 20 m/s and applies the exact same braking force, what is its new braking distance?",
    options: ["16 m", "4.0 m", "32 m", "64 m"],
    answerIndex: 2,
    explanation:
      "Work done by the brakes equals initial kinetic energy: Fd = ½mv². Doubling the speed from 10 m/s to 20 m/s multiplies kinetic energy by 2² = 4. With the same braking force F, the braking distance d also multiplies by 4: 4 × 8.0 = 32 m. A very common exam trap is doubling the distance to 16 m, treating kinetic energy as linear with speed.",
    difficulty: "core",
    hints: [
      "Equate braking work (Fd) to the car's initial kinetic energy (½mv²).",
      "When speed doubles, by what factor does kinetic energy increase?",
      "With constant braking force F, braking distance changes by that same factor.",
    ],
    strategy: "Use Fd = ½mv² to show braking distance ∝ v²",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm4-13",
    question:
      "In an electricity supply chain, the power station is 40% efficient, the transformers are 95% efficient, and the transmission lines are 90% efficient. What is the overall efficiency from fuel to consumer?",
    options: ["34.2%", "75.0%", "25.0%", "38.0%"],
    answerIndex: 0,
    explanation:
      "Overall efficiency is the product of all stage efficiencies as decimals: 0.40 × 0.95 × 0.90 = 0.342 = 34.2%. Common traps include averaging the percentages ((40 + 95 + 90) / 3 = 75.0%), subtracting percentage losses from 40% (25.0%), or omitting the transmission stage (0.40 × 0.95 = 38.0%).",
    difficulty: "core",
    hints: [
      "Convert all three percentage efficiencies into decimals.",
      "Multiply the three decimals together: η = η₁ × η₂ × η₃.",
    ],
    strategy: "Multiply every stage efficiency as a decimal",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm4-14",
    question:
      "A 1.5 kW electric kettle runs for 2.0 minutes and is 80% efficient. How much useful thermal energy is transferred to the water?",
    options: ["180 kJ", "144 kJ", "2.4 kJ", "225 kJ"],
    answerIndex: 1,
    explanation:
      "Convert time to seconds (2.0 × 60 = 120 s) and power to watts (1500 W). Total electrical energy = Pt = 1500 × 120 = 180 000 J = 180 kJ. Useful thermal energy = 0.80 × 180 kJ = 144 kJ. Traps include forgetting to convert minutes to seconds (giving 2.4 kJ), ignoring efficiency (180 kJ), or dividing by 0.80 instead of multiplying (225 kJ).",
    difficulty: "core",
    hints: [
      "Convert 2.0 minutes into seconds and 1.5 kW into watts.",
      "Calculate total electrical energy supplied using E = Pt.",
      "Multiply by 0.80 to find the useful thermal energy.",
    ],
    strategy: "Convert units to W and s, compute E = Pt, then apply efficiency",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm4-15",
    question:
      "A 30 kg box is pushed 10 m along a smooth frictionless ramp that rises vertically by 2.0 m. How much work is done against gravity to reach the top of the ramp? (g = 10 N/kg)",
    options: ["3000 J", "60 J", "300 J", "600 J"],
    answerIndex: 3,
    explanation:
      "Work done against gravity equals the gain in gravitational potential energy, which depends only on vertical height change: ΔGPE = mgΔh = 30 × 10 × 2.0 = 600 J. A classic exam trap is multiplying weight by the 10 m slope length to get 3000 J, forgetting that gravity acts vertically rather than along the slope.",
    difficulty: "core",
    hints: [
      "Work done against gravity equals the gain in GPE.",
      "Does ΔGPE = mgΔh use the 10 m length along the ramp or the 2.0 m vertical rise?",
    ],
    strategy: "Use vertical height change Δh for work done against gravity",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm4-16",
    question:
      "An electric delivery van travels along a level road at a constant 20 m/s against total resistive forces of 1200 N. Its electric drive system is 75% efficient. What electrical power is drawn from the battery?",
    options: ["18 kW", "24 kW", "32 kW", "96 kW"],
    answerIndex: 2,
    explanation:
      "At constant speed, driving force equals resistive force (1200 N), so useful mechanical power is P = Fv = 1200 × 20 = 24 000 W = 24 kW. Input power from the battery = useful power / efficiency = 24 / 0.75 = 32 kW. Students commonly trap themselves by multiplying 24 × 0.75 = 18 kW (which is smaller than the useful output!) or dividing by the 25% wasted fraction (96 kW).",
    difficulty: "challenge",
    hints: [
      "First find the useful mechanical power using P = Fv.",
      "Rearrange efficiency = useful power / input power to find input power.",
      "Check that input power is larger than useful power.",
    ],
    strategy: "Find useful power via P = Fv, then divide by efficiency",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm4-17",
    question:
      "A compressed spring launcher stores 18 J of elastic energy and fires a toy car horizontally along a rough floor. If 75% of the stored energy becomes initial kinetic energy and a steady 3.0 N friction force stops the car, how far does the car travel?",
    options: ["4.5 m", "6.0 m", "1.5 m", "40.5 m"],
    answerIndex: 0,
    explanation:
      "Initial kinetic energy = 0.75 × 18 = 13.5 J. All of this kinetic energy is dissipated by work done against friction: W = Fd → d = 13.5 / 3.0 = 4.5 m. Common traps are ignoring the 75% transfer efficiency (18 / 3.0 = 6.0 m), using the 25% wasted energy instead (4.5 / 3.0 = 1.5 m), or multiplying 13.5 × 3.0.",
    difficulty: "challenge",
    hints: [
      "Calculate how much of the 18 J elastic store actually becomes kinetic energy.",
      "Set that kinetic energy equal to work done by friction, W = Fd.",
      "Divide by the 3.0 N friction force to find distance d.",
    ],
    strategy: "Apply efficiency to get initial KE, then use d = KE / F",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm4-18",
    question:
      "A 0.50 kg stone is thrown vertically upward at 12 m/s. Air resistance dissipates 6.0 J of energy to the surroundings before the stone momentarily stops at its highest point. What maximum height does the stone reach? (g = 10 N/kg)",
    options: ["7.2 m", "6.0 m", "8.4 m", "3.0 m"],
    answerIndex: 1,
    explanation:
      "Initial kinetic energy = ½mv² = ½ × 0.50 × 12² = 36 J. Subtracting the 6.0 J dissipated by air resistance leaves 36 − 6.0 = 30 J converted into GPE at the top. Then h = GPE / (mg) = 30 / (0.50 × 10) = 6.0 m. Frequent traps are ignoring air resistance (7.2 m) or adding 6.0 J instead of subtracting it (8.4 m).",
    difficulty: "challenge",
    hints: [
      "Calculate the stone's launch kinetic energy using Ek = ½mv².",
      "Subtract the 6.0 J dissipated by air resistance to find GPE at the highest point.",
      "Use h = GPE / (mg) with m = 0.50 kg and g = 10 N/kg.",
    ],
    strategy: "Write GPE at top = initial KE − energy dissipated by drag",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm4-19",
    question:
      "A coal-fired power station generates 420 MW of useful electrical power at an overall efficiency of 35%. At what rate is energy wasted as heat to the surroundings?",
    options: ["1200 MW", "273 MW", "147 MW", "780 MW"],
    answerIndex: 3,
    explanation:
      "First find total input power from fuel: Pin = Pout / η = 420 / 0.35 = 1200 MW. Then wasted power = Pin − Pout = 1200 − 420 = 780 MW. Two classic traps are stopping at the total input power (1200 MW) or multiplying 420 MW by 0.65 (273 MW), which wrongly treats 420 MW as the total input instead of the useful output.",
    difficulty: "challenge",
    hints: [
      "Remember that 420 MW is the useful output (35%), NOT the total fuel input.",
      "Divide 420 MW by 0.35 to find the total input power from the coal.",
      "Subtract 420 MW from the total input power to find the wasted power.",
    ],
    strategy: "Find total input from useful / η, then subtract useful output",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm4-20",
    question:
      "A rubber ball is dropped from a height of 4.0 m onto concrete. On each bounce, 25% of its mechanical energy is dissipated as thermal energy and sound. What height does the ball reach after its SECOND bounce?",
    options: ["2.00 m", "3.00 m", "2.25 m", "0.25 m"],
    answerIndex: 2,
    explanation:
      "Because GPE = mgh is directly proportional to height, losing 25% of energy means retaining 75% (0.75) of the previous height on every bounce. After the first bounce: 4.0 × 0.75 = 3.00 m. After the second bounce: 3.00 × 0.75 = 2.25 m. A major trap is subtracting 1.0 m twice to get 2.00 m, forgetting that the second 25% loss is 25% of 3.00 m rather than 4.0 m.",
    difficulty: "challenge",
    hints: [
      "If 25% of energy is dissipated per bounce, what percentage is retained?",
      "Since GPE ∝ h, multiply the height by 0.75 for the first bounce.",
      "Multiply that new height by 0.75 again for the second bounce.",
    ],
    strategy: "Multiply height by the retained fraction (0.75) for each bounce",
    guideRef: "Conservation of Energy and Key Equations",
  },
];

const paper5Questions: MCQ[] = [
  {
    id: "phys-energy-bm5-01",
    question:
      "A student holds a steel paperclip 2 cm from a strong bar magnet and releases it so the paperclip accelerates onto the magnet. Which main energy store change takes place as the paperclip moves toward the magnet?",
    options: [
      "Gravitational potential store to elastic strain store",
      "Magnetic store to kinetic store of the paperclip",
      "Nuclear store to electrostatic store of the magnet",
      "Chemical store to internal thermal store of the air",
    ],
    answerIndex: 1,
    explanation:
      "Energy stored between the magnet and magnetic steel paperclip in the magnetic store is transferred by mechanical work (the magnetic force acting over a distance) into the kinetic store of the accelerating paperclip. A common trap is confusing magnetic interactions with electrostatic interactions, which involve electric charges rather than magnetic materials.",
    difficulty: "warmup",
    hints: [
      "Which of the eight energy stores applies to a magnet and a magnetic material?",
      "What store increases whenever an object speeds up?",
    ],
    strategy: "Identify the field store before release and the motion store after",
    guideRef: "Energy Stores and Transfers",
  },
  {
    id: "phys-energy-bm5-02",
    question:
      "A solar garden lamp absorbs sunlight during the day to charge its rechargeable battery. By which transfer mechanism does energy reach the solar panel from the Sun, and in which store is it held inside the battery?",
    options: [
      "Transfer by heating; stored in the electrostatic store",
      "Transfer by electrical working; stored in the nuclear store",
      "Transfer by mechanical work; stored in the kinetic store",
      "Transfer by radiation (light); stored in the chemical store",
    ],
    answerIndex: 3,
    explanation:
      "Sunlight carries energy from the Sun across space by radiation (light is an electromagnetic wave), and charging the battery increases its chemical store. Students often slip by calling sunlight a 'heating transfer' in this context or picking electrostatic instead of chemical for a battery.",
    difficulty: "warmup",
    hints: [
      "Which of the four transfer mechanisms covers light and sound?",
      "Which energy store holds energy inside food, fuels, and batteries?",
    ],
    strategy: "Distinguish wave radiation transfer from the battery's chemical store",
    guideRef: "Energy Stores and Transfers",
  },
  {
    id: "phys-energy-bm5-03",
    question:
      "A delivery drone lifts a 400 g camera vertically upward by 15 m. What is the gain in gravitational potential energy of the camera? (g = 10 N/kg)",
    options: ["60 J", "60 000 J", "6.0 J", "600 J"],
    answerIndex: 0,
    explanation:
      "First convert mass from grams to kilograms: 400 g = 0.40 kg. Then ΔGPE = mgΔh = 0.40 × 10 × 15 = 60 J. The most common exam error is substituting 400 g directly into the formula without converting to kilograms, producing 60 000 J (1000 times too large).",
    difficulty: "warmup",
    hints: [
      "Check the unit of mass: ΔGPE = mgΔh requires mass in kilograms.",
      "Divide 400 g by 1000 before multiplying by g = 10 N/kg and Δh = 15 m.",
    ],
    strategy: "Always convert grams to kilograms before using mgΔh",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm5-04",
    question:
      "A gardener does 360 J of work pushing a lawnmower across a flat lawn with a constant horizontal force of 45 N. How far does the lawnmower move?",
    options: ["0.13 m", "16 200 m", "8.0 m", "16 m"],
    answerIndex: 2,
    explanation:
      "Rearranging W = Fd gives d = W / F = 360 / 45 = 8.0 m. Common student mistakes include multiplying 360 × 45 = 16 200 m, dividing the wrong way round (45 / 360 = 0.13 m), or inserting an unnecessary factor of 2.",
    difficulty: "warmup",
    hints: [
      "Write W = Fd and rearrange to make distance d the subject.",
      "Divide the work in joules by the force in newtons.",
    ],
    strategy: "Rearrange W = Fd to d = W / F",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm5-05",
    question:
      "High-speed passenger trains are built with smooth, tapered noses rather than flat vertical fronts. How does this streamlined shape improve energy efficiency?",
    options: [
      "It reduces air resistance, so less kinetic energy is dissipated heating the surrounding air",
      "It reduces the mass of the train, so gravitational potential energy is eliminated on hills",
      "It increases friction between the wheels and steel rails so the motors need less voltage",
      "It traps sound waves inside the carriages and converts them back into electrical energy",
    ],
    answerIndex: 0,
    explanation:
      "Streamlining lowers air resistance (drag), which reduces the work done against drag at high speed so less energy is wasted to the thermal store of the air. A common misconception is confusing streamlining with increasing rail friction or reducing gravitational potential energy.",
    difficulty: "warmup",
    hints: [
      "Which resistive force opposes a fast-moving train travelling through air?",
      "Reducing that force lowers which unwanted energy transfer?",
    ],
    strategy: "Link streamlining directly to reduced air resistance and drag losses",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm5-06",
    question:
      "A tennis ball of mass 60 g is served horizontally at a speed of 30 m/s. What is its kinetic energy?",
    options: ["27 000 J", "54 J", "0.90 J", "27 J"],
    answerIndex: 3,
    explanation:
      "Convert 60 g to 0.060 kg first. Then Ek = ½mv² = ½ × 0.060 × 30² = 0.030 × 900 = 27 J. Students frequently trip on one of three traps: forgetting to convert grams to kilograms (27 000 J), omitting the ½ factor (54 J), or failing to square the 30 m/s speed (0.90 J).",
    difficulty: "core",
    hints: [
      "Convert 60 g into kilograms by dividing by 1000.",
      "Substitute m = 0.060 kg and v = 30 m/s into Ek = ½mv².",
      "Remember to square 30 before multiplying by ½ and m.",
    ],
    strategy: "Convert g → kg, square v, then apply ½mv²",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm5-07",
    question:
      "A cyclist pedals steadily along a flat road, producing 240 W of useful power against a total resistive force of 30 N. What constant speed does the cyclist maintain?",
    options: ["7200 m/s", "8.0 m/s", "0.13 m/s", "4.0 m/s"],
    answerIndex: 1,
    explanation:
      "At constant speed, the driving force equals the 30 N resistive force. Rearranging P = Fv gives v = P / F = 240 / 30 = 8.0 m/s. Common traps are multiplying 240 × 30 = 7200 m/s, inverting the ratio (30 / 240 = 0.13 m/s), or halving the result by confusing P = Fv with Ek = ½mv².",
    difficulty: "core",
    hints: [
      "Use the constant-velocity power equation P = Fv.",
      "Rearrange to solve for speed v = P / F.",
    ],
    strategy: "Rearrange P = Fv to v = P / F",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm5-08",
    question:
      "A filament bulb is 10% efficient and an LED bulb is 50% efficient. Both emit 5.0 W of useful light power. How much less electrical input power does the LED bulb draw compared with the filament bulb?",
    options: ["10 W", "50 W", "40 W", "2.0 W"],
    answerIndex: 2,
    explanation:
      "For 5.0 W useful light, the filament bulb draws 5.0 / 0.10 = 50 W while the LED draws 5.0 / 0.50 = 10 W. The LED therefore saves 50 − 10 = 40 W of electrical input power. A common trap is stopping at the LED's input power (10 W) or multiplying 5.0 W by the 40% efficiency gap (2.0 W) instead of dividing by each efficiency.",
    difficulty: "core",
    hints: [
      "Find the input power of each bulb separately using Pin = Puseful / efficiency.",
      "Subtract the LED's input power from the filament bulb's input power.",
    ],
    strategy: "Compute input power for both devices before taking the difference",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm5-09",
    question:
      "A student draws a Sankey diagram for a hairdryer receiving 1200 W of electrical input. The straight-ahead useful arrow (hot moving air) represents 900 W. Which pair of downward-branching wasted arrows correctly completes the diagram?",
    options: [
      "400 W sound arrow and 200 W unwanted casing heat arrow",
      "900 W sound arrow and 300 W unwanted casing heat arrow",
      "150 W sound arrow and 50 W unwanted casing heat arrow",
      "120 W sound arrow and 180 W unwanted casing heat arrow",
    ],
    answerIndex: 3,
    explanation:
      "By conservation of energy, all output arrows on a Sankey diagram must sum to the 1200 W input, so the wasted branches must total 1200 − 900 = 300 W. Only 120 W + 180 W = 300 W satisfies this condition. Students often slip by picking branches that add to 200 W or 600 W without verifying the sum against 1200 − 900.",
    difficulty: "core",
    hints: [
      "Subtract the 900 W useful output from the 1200 W total input.",
      "Find the pair of wasted arrows whose values add up to that exact remainder.",
    ],
    strategy: "Check that useful + all wasted Sankey branches equal total input",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm5-10",
    question:
      "Two identical toy cars start from rest at the top of identical ramps and roll onto a flat floor. Car P has oiled axles while Car Q has dry, unlubricated axles. Why does Car P roll further along the flat floor?",
    options: [
      "Less friction in Car P's axles transfers kinetic energy to thermal energy at a lower rate",
      "Oiling the axles increases Car P's gravitational potential energy at the top of the ramp",
      "Car Q destroys part of its total energy on the ramp before reaching the horizontal floor",
      "Car P's oiled axles create extra kinetic energy as the wheels rotate along the flat floor",
    ],
    answerIndex: 0,
    explanation:
      "Both identical cars start with the same GPE at the top of the ramp. Lubrication reduces friction in Car P's axles, so less work is done against friction per metre and kinetic energy is dissipated into the thermal store more slowly, letting Car P travel further. A classic misconception is claiming Car Q 'destroys' energy or that oil 'creates' extra energy.",
    difficulty: "core",
    hints: [
      "Compare the starting GPE of both identical cars at the top of identical ramps.",
      "How does axle friction affect the rate at which kinetic energy becomes thermal energy?",
    ],
    strategy: "Explain longer travel via slower dissipation from reduced friction",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm5-11",
    question:
      "Which row correctly identifies a shared advantage of coal-fired and nuclear power stations alongside a major disadvantage specific to nuclear power?",
    options: [
      "Shared: zero waste products; nuclear disadvantage: depends on daily wind speed",
      "Shared: renewable fuel supply; nuclear disadvantage: releases sulfur dioxide gas",
      "Shared: weather-independent reliability; nuclear disadvantage: long-lived radioactive waste",
      "Shared: low building cost; nuclear disadvantage: emits high levels of carbon dioxide",
    ],
    answerIndex: 2,
    explanation:
      "Both coal and nuclear stations provide reliable electricity regardless of weather or time of day, while a major drawback specific to nuclear power is managing radioactive waste with very long half-lives. Common student errors include attributing CO₂ or SO₂ emissions to nuclear stations or calling nuclear fuel renewable.",
    difficulty: "core",
    hints: [
      "Think of an advantage that BOTH coal and nuclear have over wind or solar.",
      "Recall the main hazardous waste produced by nuclear fission.",
    ],
    strategy: "Compare shared reliability against fuel-specific waste hazards",
    guideRef: "Non-Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm5-12",
    question:
      "Why does an electricity grid that relies heavily on wind turbines and solar PV farms require energy storage solutions such as batteries or pumped-storage hydro?",
    options: [
      "Because wind turbines and solar cells generate alternating current at too high a voltage",
      "Because their power output is intermittent and may not match peak consumer demand",
      "Because solar panels and wind turbines release carbon dioxide whenever demand surges",
      "Because renewable generators cannot stay connected to transformers for more than an hour",
    ],
    answerIndex: 1,
    explanation:
      "Wind speed varies and solar PV only generates during daylight, so both resources are intermittent and cannot always match surges in consumer demand on their own; storage holds surplus energy for calm or dark periods. A common trap is confusing intermittency with voltage or transformer limits.",
    difficulty: "core",
    hints: [
      "What happens to solar output at night and wind output on calm days?",
      "How does energy storage bridge the gap between supply and demand?",
    ],
    strategy: "Link grid storage directly to solving renewable intermittency",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm5-13",
    question:
      "Geothermal power stations deliver reliable 24-hour electricity with very low CO₂ emissions. Why are they not used as the main electricity source in most countries?",
    options: [
      "Hot underground rocks close enough to drill economically only occur in geologically active regions",
      "Geothermal stations can only boil water during daylight hours when surface ground warms up",
      "Drilling into underground rocks rapidly cools the entire Earth's core within a few months",
      "Geothermal steam cannot turn standard generators because it contains no kinetic energy",
    ],
    answerIndex: 0,
    explanation:
      "Geothermal power depends on hot rocks close enough to the surface to heat water into steam, which restricts practical power stations to geologically active regions (such as volcanic zones). A common misconception is thinking geothermal heat comes from daytime sunlight warming the ground.",
    difficulty: "core",
    hints: [
      "Where on Earth are very hot rocks found close to the surface?",
      "Recall the geographic limitation listed for geothermal power.",
    ],
    strategy: "Identify geological location as geothermal's main constraint",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm5-14",
    question:
      "A nuclear power station releases 3000 MJ of energy from uranium fission every second and operates at 33% efficiency. Approximately what electrical power does it output, and what happens to the remaining energy?",
    options: [
      "2010 MW electrical output; 990 MW stored permanently in the transmission cables",
      "990 MW electrical output; 2010 MW destroyed inside the steam condenser",
      "2010 MW electrical output; 990 MW converted back into uranium nuclei",
      "990 MW electrical output; 2010 MW dissipated as thermal energy to the surroundings",
    ],
    answerIndex: 3,
    explanation:
      "Since 1 MJ/s = 1 MW, useful electrical power = 0.33 × 3000 = 990 MW. The remaining 3000 − 990 = 2010 MW is NOT destroyed — it is dissipated as thermal energy to the surroundings via the condenser, cooling water, and generator. Traps include swapping useful and wasted values (2010 MW output) or stating that wasted energy is destroyed.",
    difficulty: "core",
    hints: [
      "Convert 3000 MJ/s to 3000 MW and take 33% for the useful electrical output.",
      "Remember that wasted energy is always dissipated, never destroyed.",
    ],
    strategy: "Apply efficiency to find useful MW, then track dissipated heat",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm5-15",
    question:
      "A 4.0 kg flowerpot falls from rest off a balcony 20 m above the ground. Ignoring air resistance, what are its gravitational potential energy and kinetic energy when it is 5.0 m above the ground? (g = 10 N/kg)",
    options: [
      "GPE = 600 J and KE = 200 J",
      "GPE = 400 J and KE = 400 J",
      "GPE = 200 J and KE = 600 J",
      "GPE = 200 J and KE = 800 J",
    ],
    answerIndex: 2,
    explanation:
      "Total mechanical energy at the balcony is mgh = 4.0 × 10 × 20 = 800 J. At 5.0 m above the ground, remaining GPE = 4.0 × 10 × 5.0 = 200 J, so the GPE lost has become kinetic energy: KE = 800 − 200 = 600 J. A frequent trap is reversing the two values (putting 600 J for GPE) or setting KE equal to the full 800 J before the pot hits the ground.",
    difficulty: "challenge",
    hints: [
      "Find the total initial GPE at 20 m using mgh.",
      "Calculate the remaining GPE at height 5.0 m above the ground.",
      "Subtract remaining GPE from total energy to find KE.",
    ],
    strategy: "Use total energy = GPE + KE = constant at every height",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm5-16",
    question:
      "A worker pushes a 20 kg crate 5.0 m up a rough ramp, raising it vertically by 1.5 m at constant speed. The constant friction force along the ramp is 40 N. What is the total work done by the worker? (g = 10 N/kg)",
    options: ["300 J", "500 J", "200 J", "1200 J"],
    answerIndex: 1,
    explanation:
      "At constant speed, the worker's total work equals GPE gained plus work done against friction. GPE gained = mgΔh = 20 × 10 × 1.5 = 300 J; work against friction = F × d = 40 × 5.0 = 200 J; total work = 300 + 200 = 500 J. Common traps include forgetting friction (300 J) or using the 5.0 m ramp length for GPE (giving 1000 + 200 = 1200 J).",
    difficulty: "challenge",
    hints: [
      "Calculate the GPE gained using the 1.5 m vertical rise.",
      "Calculate work done against friction using the 5.0 m distance along the ramp.",
      "Add the two work terms together.",
    ],
    strategy: "Split ramp work into vertical GPE gain + friction work along slope",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm5-17",
    question:
      "A 1.0 kg glider and a 4.0 kg glider move along a frictionless air track with the exact same kinetic energy. If the 4.0 kg glider travels at 3.0 m/s, what is the speed of the 1.0 kg glider?",
    options: ["12 m/s", "3.0 m/s", "1.5 m/s", "6.0 m/s"],
    answerIndex: 3,
    explanation:
      "The 4.0 kg glider's kinetic energy is Ek = ½ × 4.0 × 3.0² = 18 J. Setting ½ × 1.0 × v² = 18 gives v² = 36, so v = 6.0 m/s. A classic student trap is assuming speed scales linearly as 1/m and multiplying 3.0 m/s by 4 to get 12 m/s, forgetting that kinetic energy depends on v².",
    difficulty: "challenge",
    hints: [
      "First calculate the kinetic energy of the 4.0 kg glider using Ek = ½mv².",
      "Set that same kinetic energy equal to ½ × 1.0 × v² for the lighter glider.",
      "Solve for v² and take its square root.",
    ],
    strategy: "Compute numerical KE for the known object, then solve for the unknown speed",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm5-18",
    question:
      "A warehouse hoist draws 2.0 kW of electrical power and has an efficiency of 60%. What is the minimum time needed to lift a 300 kg load vertically through 8.0 m? (g = 10 N/kg)",
    options: ["20 s", "12 s", "7.2 s", "30 s"],
    answerIndex: 0,
    explanation:
      "Useful work needed is W = mgh = 300 × 10 × 8.0 = 24 000 J. Useful power output is 0.60 × 2000 W = 1200 W. Minimum time is t = W / Puseful = 24 000 / 1200 = 20 s. Common traps are ignoring the 60% efficiency (24 000 / 2000 = 12 s), multiplying time by 0.60 (7.2 s — faster than a 100% efficient hoist!), or using the 40% wasted power (30 s).",
    difficulty: "challenge",
    hints: [
      "Calculate the useful work required to lift the load: W = mgh.",
      "Find the useful power output: 60% of 2000 W.",
      "Divide useful work by useful power to find the time.",
    ],
    strategy: "Use useful power = η × Pin before finding t = W / Puseful",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm5-19",
    question:
      "Electricity from a gas turbine (efficiency 50%) passes through transformers (efficiency 96%) and transmission cables of unknown efficiency. If the overall efficiency from gas to home is 42%, what is the efficiency of the transmission cables?",
    options: ["96.0%", "87.5%", "92.0%", "84.0%"],
    answerIndex: 1,
    explanation:
      "Using overall efficiency η = η₁ × η₂ × η₃: 0.42 = 0.50 × 0.96 × η₃ = 0.48 × η₃, so η₃ = 0.42 / 0.48 = 0.875 = 87.5%. Frequent traps include ignoring the transformer stage (0.42 / 0.50 = 84.0%) or subtracting percentages linearly instead of dividing decimals (getting 92.0%).",
    difficulty: "challenge",
    hints: [
      "Write 0.42 = 0.50 × 0.96 × η₃.",
      "Multiply 0.50 × 0.96 first, then divide 0.42 by that product.",
    ],
    strategy: "Rearrange overall η = η₁ × η₂ × η₃ for the unknown stage",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm5-20",
    question:
      "A region requires 1800 MJ of electrical energy every second. Switching from a 36% efficient coal station to a 60% efficient combined-cycle gas turbine (CCGT) reduces the fuel energy required each second by how much?",
    options: ["432 MJ/s", "3000 MJ/s", "2000 MJ/s", "5000 MJ/s"],
    answerIndex: 2,
    explanation:
      "Coal fuel input rate = 1800 / 0.36 = 5000 MJ/s, whereas CCGT fuel input rate = 1800 / 0.60 = 3000 MJ/s. The fuel energy saved each second is 5000 − 3000 = 2000 MJ/s. Common traps are giving the CCGT input (3000 MJ/s) instead of the saving, or multiplying 1800 × (0.60 − 0.36) = 432 MJ/s instead of dividing output by efficiency.",
    difficulty: "challenge",
    hints: [
      "Find the fuel energy input per second needed by the coal station: 1800 / 0.36.",
      "Find the fuel energy input per second needed by the CCGT station: 1800 / 0.60.",
      "Subtract the two input rates to get the reduction.",
    ],
    strategy: "Calculate input = output / η for each station, then subtract",
    guideRef: "Efficiency of Electricity Generation",
  },
];

const paper6Questions: MCQ[] = [
  {
    id: "phys-energy-bm6-01",
    question:
      "Which statement accurately defines the internal (thermal) energy store of a substance?",
    options: [
      "The energy stored solely inside the atomic nuclei of the substance",
      "The energy a substance possesses because of its height above sea level",
      "The total kinetic and potential energy of all particles in the substance",
      "The energy transferred between two objects only by electromagnetic waves",
    ],
    answerIndex: 2,
    explanation:
      "The internal (thermal) store of a substance is defined as the total kinetic and potential energy of all the particles within it. Students often confuse it with nuclear energy (stored in atomic nuclei) or with heating (the transfer mechanism between regions at different temperatures).",
    difficulty: "warmup",
    hints: [
      "Think at the microscopic level about the particles that make up a solid, liquid, or gas.",
      "Does internal energy include kinetic energy, potential energy, or both?",
    ],
    strategy: "Recall the particle definition of the internal (thermal) store",
    guideRef: "Energy Stores and Transfers",
  },
  {
    id: "phys-energy-bm6-02",
    question:
      "Two factory trolleys roll along a level floor. Trolley A has twice the mass of Trolley B, while Trolley B moves at twice the speed of Trolley A. How do their kinetic energies compare?",
    options: [
      "Trolley B has twice the kinetic energy of Trolley A",
      "Trolley A and Trolley B have the exact same kinetic energy",
      "Trolley A has twice the kinetic energy of Trolley B",
      "Trolley B has four times the kinetic energy of Trolley A",
    ],
    answerIndex: 0,
    explanation:
      "Let Trolley A have mass 2m and speed v: EkA = ½(2m)v² = mv². Trolley B has mass m and speed 2v: EkB = ½m(2v)² = 2mv². Thus Trolley B has twice Trolley A's kinetic energy because speed is squared whereas mass is linear. A very common trap is thinking 'double mass' and 'double speed' cancel out to give equal kinetic energies.",
    difficulty: "warmup",
    hints: [
      "Try easy numbers: e.g. Trolley A has m = 2 kg, v = 1 m/s; Trolley B has m = 1 kg, v = 2 m/s.",
      "Calculate Ek = ½mv² for both trolleys and compare them.",
    ],
    strategy: "Test with simple numbers in Ek = ½mv² to avoid linear intuition traps",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm6-03",
    question:
      "A communications satellite moves in a circular orbit around the Earth at constant speed. Why does the Earth's gravitational pull do zero work on the satellite?",
    options: [
      "Because gravity does not act on objects once they are above the atmosphere",
      "Because the satellite moves in a vacuum where there is no air resistance",
      "Because the mass of the satellite is too small for work to be measured",
      "Because the gravitational force always acts perpendicular to the satellite's motion",
    ],
    answerIndex: 3,
    explanation:
      "In a circular orbit, the gravitational force points toward the centre of the Earth while the satellite's velocity is tangent to the circle (always at 90° to the force). Because there is no component of force in the direction of displacement, W = 0 J. A major misconception is believing there is no gravity in space.",
    difficulty: "warmup",
    hints: [
      "What angle does a radius make with the tangent to a circle?",
      "Recall how much work a force does when it acts perpendicular to motion.",
    ],
    strategy: "Check the angle between force and displacement in circular motion",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm6-04",
    question:
      "In a nuclear power station, thermal energy is produced to boil water into high-pressure steam. From which initial store is this energy released, and by what process?",
    options: [
      "From the chemical store of uranium via combustion in oxygen",
      "From the nuclear store via fission of heavy nuclei such as uranium-235",
      "From the elastic store via compression of solid plutonium fuel rods",
      "From the electrostatic store via sparks passed through liquid water",
    ],
    answerIndex: 1,
    explanation:
      "Nuclear power stations release energy from the nuclear store by nuclear fission — splitting heavy nuclei such as uranium-235 — rather than by burning fuel. A common student misconception is saying uranium is 'burned' in oxygen (chemical combustion), which does not occur in a nuclear reactor.",
    difficulty: "warmup",
    hints: [
      "Does a nuclear reactor burn fuel chemically or split atomic nuclei?",
      "Name the store held inside the nucleus of an atom.",
    ],
    strategy: "Distinguish nuclear fission from chemical combustion",
    guideRef: "Non-Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm6-05",
    question:
      "A heavy pendulum is released in a classroom and gradually swings with smaller and smaller amplitude until it stops. Which statement accurately describes what happened to its original gravitational potential energy?",
    options: [
      "It was steadily destroyed by air resistance until zero energy remained",
      "It was converted permanently into gravitational field strength at the pivot",
      "It was dissipated to the internal store of the air and pivot, keeping total energy constant",
      "It was stored as elastic energy inside the classroom walls and ceiling",
    ],
    answerIndex: 2,
    explanation:
      "Air resistance and friction at the pivot do work against the pendulum's motion, gradually transferring its mechanical energy into the internal (thermal) store of the air and pivot. Because energy cannot be destroyed, total energy in the closed system stays constant. Saying air resistance 'destroys' energy is the most common exam error.",
    difficulty: "core",
    hints: [
      "Which two resistive forces gradually slow a real pendulum down?",
      "Remember conservation of energy: the energy is never destroyed.",
    ],
    strategy: "Trace damped motion into the thermal store of air and pivot",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm6-06",
    question:
      "On the Moon, the gravitational field strength is 1.6 N/kg. An astronaut lifts a 5.0 kg rock sample vertically through 1.5 m. How much gravitational potential energy does the rock gain?",
    options: ["75 J", "12 J", "7.5 J", "8.0 J"],
    answerIndex: 1,
    explanation:
      "Using the Moon's gravitational field strength in ΔGPE = mgΔh gives 5.0 × 1.6 × 1.5 = 12 J. A very frequent trap is automatically substituting Earth's g = 10 N/kg to get 75 J, or stopping at the rock's weight mg = 8.0 N without multiplying by height.",
    difficulty: "core",
    hints: [
      "Read the value of g given for the Moon carefully — do NOT use 10 N/kg here.",
      "Substitute m = 5.0 kg, g = 1.6 N/kg, and Δh = 1.5 m into ΔGPE = mgΔh.",
    ],
    strategy: "Use the local gravitational field strength g stated in the problem",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm6-07",
    question:
      "An electric heater transfers 540 kJ of useful thermal energy to a room in 5.0 minutes. What is the useful power output of the heater?",
    options: ["1.8 kW", "108 kW", "18 kW", "2700 kW"],
    answerIndex: 0,
    explanation:
      "Convert 540 kJ to 540 000 J and 5.0 minutes to 300 s. Then P = E / t = 540 000 / 300 = 1800 W = 1.8 kW. A classic exam error is dividing 540 kJ directly by 5.0 minutes without converting to seconds, producing 108 kW (60 times too large).",
    difficulty: "core",
    hints: [
      "Convert 5.0 minutes into seconds: 5.0 × 60.",
      "Divide 540 000 J by the time in seconds, then convert watts to kilowatts.",
    ],
    strategy: "Convert kJ → J and minutes → seconds before applying P = E / t",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm6-08",
    question:
      "Four electric motors each run for 10 s:\nMotor P: 500 W input, 80% efficient\nMotor Q: 300 W input, 50% efficient\nMotor R: 900 W input, 85% efficient\nMotor S: 800 W input, 75% efficient\nWhich motor wastes the MOST energy during the 10 s?",
    options: ["Motor P", "Motor Q", "Motor R", "Motor S"],
    answerIndex: 3,
    explanation:
      "Wasted energy in 10 s = Pin × (1 − η) × 10: Motor P wastes 500 × 0.20 × 10 = 1000 J; Motor Q wastes 300 × 0.50 × 10 = 1500 J; Motor R wastes 900 × 0.15 × 10 = 1350 J; Motor S wastes 800 × 0.25 × 10 = 2000 J. Students often fall for the trap of picking Motor Q (lowest percentage efficiency) or Motor R (highest input power) without calculating the actual wasted energy for every row.",
    difficulty: "core",
    hints: [
      "For each motor, find the wasted percentage: 100% − efficiency.",
      "Multiply input power by the wasted fraction to find wasted power in watts.",
      "Compare the wasted power across all four motors.",
    ],
    strategy: "Compute wasted power = Pin × (1 − η) for every row before comparing",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm6-09",
    question:
      "An island sits on an active tectonic boundary with hot volcanic rocks near the surface, frequent heavy cloud cover, and no large rivers. Which renewable resource can provide the most reliable 24-hour baseload electricity for this island?",
    options: [
      "Solar photovoltaic farms",
      "Geothermal power stations",
      "Wave energy floats",
      "Hydroelectric reservoir dams",
    ],
    answerIndex: 1,
    explanation:
      "Hot underground volcanic rocks make geothermal power ideal here: it delivers steady, weather-independent 24-hour output. Solar PV is hindered by heavy clouds and darkness, wave floats have variable output, and hydroelectric dams are ruled out by the lack of large rivers.",
    difficulty: "core",
    hints: [
      "Eliminate any resource ruled out by clouds, lack of rivers, or variable output.",
      "Match the island's hot volcanic rocks to the right renewable technology.",
    ],
    strategy: "Match local geography and reliability needs to the resource",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm6-10",
    question:
      "In a coal-fired power station, high-pressure steam is directed onto the blades of a turbine. Which energy transfer takes place directly at the turbine?",
    options: [
      "Chemical energy in coal is converted directly into electrical energy",
      "Nuclear energy is converted directly into gravitational potential energy",
      "Thermal energy of the steam is transferred to kinetic energy of the spinning shaft",
      "Kinetic energy of the spinning shaft is transferred to chemical energy in water",
    ],
    answerIndex: 2,
    explanation:
      "High-pressure steam drives the turbine blades, transferring thermal energy from the steam into kinetic energy of the rotating turbine shaft. A common exam mix-up is describing the generator's role (kinetic → electrical) when the question specifically asks about the turbine.",
    difficulty: "core",
    hints: [
      "What enters the turbine (steam) and what physical motion does the turbine produce?",
      "Remember that the generator comes AFTER the turbine to produce electricity.",
    ],
    strategy: "Isolate the turbine stage (thermal → kinetic) from the generator stage",
    guideRef: "Non-Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm6-11",
    question:
      "Even in a well-maintained coal-fired power station connected to the national grid, more than half of the fuel's chemical energy fails to reach consumers as useful electricity. Where is most of this wasted energy transferred?",
    options: [
      "As thermal energy to the surroundings from the boiler, condenser, generator and cables",
      "As gravitational potential energy stored permanently inside high-voltage pylon towers",
      "As nuclear energy absorbed by the steel turbine blades during continuous rotation",
      "As elastic strain energy trapped inside step-up and step-down grid transformers",
    ],
    answerIndex: 0,
    explanation:
      "Every stage of electricity generation and transmission dissipates energy as heat — notably in the boiler, condenser, generator, transformers, and transmission cables — warming the surroundings. Students sometimes invent non-existent storage in pylons or transformers rather than identifying thermal dissipation.",
    difficulty: "core",
    hints: [
      "Recall the main wasted store in almost every thermal and electrical process.",
      "Think about what happens to hot steam in the condenser and current in resistance cables.",
    ],
    strategy: "Trace power-station and grid losses to thermal dissipation",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm6-12",
    question:
      "A stone is dropped from rest off a cliff and strikes the sea below at 20 m/s. Ignoring air resistance, how high is the cliff? (g = 10 N/kg)",
    options: ["40 m", "1.0 m", "10 m", "20 m"],
    answerIndex: 3,
    explanation:
      "Setting GPE lost equal to KE gained gives mgh = ½mv², so mass cancels and h = v² / (2g) = 20² / (2 × 10) = 400 / 20 = 20 m. Common traps are omitting the factor of 2 in ½mv² (giving 400 / 10 = 40 m) or failing to square the speed (giving 20 / 20 = 1.0 m).",
    difficulty: "core",
    hints: [
      "Equate mgh = ½mv² and cancel the mass from both sides.",
      "Rearrange for height: h = v² / (2g).",
      "Substitute v = 20 m/s and g = 10 N/kg.",
    ],
    strategy: "Rearrange mgh = ½mv² to h = v² / (2g)",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm6-13",
    question:
      "A 50 kg cyclist coasts down a smooth frictionless hill that drops vertically by 3.2 m. At the top of the hill the cyclist is already moving at 6.0 m/s. What is the cyclist's speed at the bottom of the hill? (g = 10 N/kg)",
    options: ["8.0 m/s", "14 m/s", "10 m/s", "12 m/s"],
    answerIndex: 2,
    explanation:
      "By conservation of energy, final KE = initial KE + GPE lost. Initial KE = ½ × 50 × 6.0² = 900 J and GPE lost = 50 × 10 × 3.2 = 1600 J, so final KE = 2500 J. Then ½ × 50 × v² = 2500 → v² = 100 → v = 10 m/s. A classic trap is finding √(2gh) = 8.0 m/s and adding it straight onto 6.0 m/s to get 14 m/s — energies add linearly, not speeds!",
    difficulty: "challenge",
    hints: [
      "Calculate the cyclist's initial kinetic energy at 6.0 m/s.",
      "Add the GPE lost (mgΔh) during the 3.2 m drop to find the final kinetic energy.",
      "Rearrange Ek = ½mv² to find the final speed — do NOT simply add speeds.",
    ],
    strategy: "Add energies (KE_final = KE_initial + ΔGPE), never add speeds",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm6-14",
    question:
      "A hydroelectric power station has a vertical water drop of 50 m and an overall efficiency of 80%. What mass of water must flow through its turbines every second to generate 2.0 MW of electrical power? (g = 10 N/kg)",
    options: ["5000 kg/s", "4000 kg/s", "3200 kg/s", "50 000 kg/s"],
    answerIndex: 0,
    explanation:
      "To generate 2.0 MW (2.0 × 10⁶ W) at 80% efficiency, the falling water must supply Pin = 2.0 × 10⁶ / 0.80 = 2.5 × 10⁶ W of GPE per second. Since GPE per kg is gh = 10 × 50 = 500 J/kg, the required mass flow rate is 2.5 × 10⁶ / 500 = 5000 kg/s. Traps include ignoring efficiency (4000 kg/s), multiplying by 0.80 instead of dividing (3200 kg/s), or omitting g = 10 (50 000 kg/s).",
    difficulty: "challenge",
    hints: [
      "First divide 2.0 MW by 0.80 to find the input power required from the falling water.",
      "Find the GPE lost by each 1 kg of water falling 50 m: gh = 10 × 50.",
      "Divide the required input power (in J/s) by the GPE per kilogram.",
    ],
    strategy: "Find required input power first, then divide by gh per kg",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm6-15",
    question:
      "A 400 kg pile-driver hammer strikes a steel post at 6.0 m/s and drives the post 0.20 m into the ground before coming to rest. Assuming all the hammer's kinetic energy does work against ground resistance, what is the average resistive force from the ground?",
    options: ["1440 N", "36 000 N", "72 000 N", "6000 N"],
    answerIndex: 1,
    explanation:
      "Hammer kinetic energy = ½mv² = ½ × 400 × 6.0² = 7200 J. Equating this to work done against ground resistance (W = Fd) gives F = 7200 / 0.20 = 36 000 N. Common errors are multiplying 7200 × 0.20 (1440 N), forgetting the ½ in KE (72 000 N), or forgetting to square 6.0 m/s (6000 N).",
    difficulty: "challenge",
    hints: [
      "Calculate the kinetic energy of the hammer on impact using Ek = ½mv².",
      "Set that kinetic energy equal to W = Fd with d = 0.20 m.",
      "Solve for the average force F = W / d.",
    ],
    strategy: "Equate impact KE to resistive work Fd and solve for F",
    guideRef: "Conservation of Energy and Key Equations",
  },
  {
    id: "phys-energy-bm6-16",
    question:
      "A 25 kg sled starts from rest at the top of a 20 m long snowy slope that drops vertically by 4.0 m. At the bottom its speed is 6.0 m/s. What is the average resistive force acting along the 20 m slope? (g = 10 N/kg)",
    options: ["50.0 N", "137.5 N", "22.5 N", "27.5 N"],
    answerIndex: 3,
    explanation:
      "GPE lost = mgΔh = 25 × 10 × 4.0 = 1000 J, while KE gained = ½ × 25 × 6.0² = 450 J. Energy dissipated by friction along the slope is 1000 − 450 = 550 J. Since friction acts over the 20 m slope length, F = 550 / 20 = 27.5 N. A subtle trap is dividing 550 J by the 4.0 m vertical drop (137.5 N) instead of the 20 m distance along which friction acts.",
    difficulty: "challenge",
    hints: [
      "Calculate GPE lost using the 4.0 m vertical drop, and KE gained at 6.0 m/s.",
      "Subtract KE gained from GPE lost to find the energy dissipated by friction.",
      "Divide the dissipated energy by the 20 m length of the slope.",
    ],
    strategy: "Use vertical height for GPE and slope length for friction work",
    guideRef: "Dissipation and Reducing Wasted Energy",
  },
  {
    id: "phys-energy-bm6-17",
    question:
      "An electric heating system transfers 16 kW of useful thermal power to keep a house at a steady temperature. Cavity-wall insulation then cuts the rate of heat loss from the house by 25%. If the system is 80% efficient, what electrical input power is now needed to maintain the same temperature?",
    options: ["15 kW", "9.6 kW", "12 kW", "20 kW"],
    answerIndex: 0,
    explanation:
      "Cutting heat loss by 25% lowers the useful thermal power needed to 0.75 × 16 = 12 kW. At 80% efficiency, the required electrical input power is 12 / 0.80 = 15 kW. Students commonly stop at the useful power (12 kW), multiply by 0.80 instead of dividing (9.6 kW), or give the pre-insulation input power (16 / 0.80 = 20 kW).",
    difficulty: "challenge",
    hints: [
      "Reduce 16 kW by 25% to find the new useful thermal power required.",
      "Divide that useful power by the 0.80 efficiency to get the electrical input power.",
    ],
    strategy: "Update useful power after insulation, then divide by efficiency",
    guideRef: "Work Done, Power and Efficiency",
  },
  {
    id: "phys-energy-bm6-18",
    question:
      "A roof solar PV array receives 4000 W of sunlight power. The panels are 20% efficient, the battery storage cycle is 80% efficient, and the inverter is 90% efficient. What useful electrical power reaches home appliances from the battery?",
    options: ["800 W", "640 W", "576 W", "2533 W"],
    answerIndex: 2,
    explanation:
      "Multiply all three stage efficiencies as decimals: overall η = 0.20 × 0.80 × 0.90 = 0.144 (14.4%). Useful appliance power = 0.144 × 4000 = 576 W. Common traps are applying only the panel efficiency (800 W), skipping the inverter stage (640 W), or averaging the three percentages to 63.3% (2533 W).",
    difficulty: "challenge",
    hints: [
      "Multiply the three stage efficiencies as decimals: 0.20 × 0.80 × 0.90.",
      "Multiply that overall decimal efficiency by 4000 W.",
    ],
    strategy: "Multiply all stage efficiencies, then apply to input power",
    guideRef: "Efficiency of Electricity Generation",
  },
  {
    id: "phys-energy-bm6-19",
    question:
      "Which row correctly states whether tidal power, hydroelectric power, and geothermal power ultimately originate from the Sun?",
    options: [
      "Tidal: Sun; Hydroelectric: Sun; Geothermal: Sun",
      "Tidal: not the Sun; Hydroelectric: not the Sun; Geothermal: Sun",
      "Tidal: Sun; Hydroelectric: not the Sun; Geothermal: not the Sun",
      "Tidal: not the Sun; Hydroelectric: Sun; Geothermal: not the Sun",
    ],
    answerIndex: 3,
    explanation:
      "Hydroelectric power traces back to the Sun driving the water cycle, whereas tidal power comes from the Moon's gravity and Earth's rotation, and geothermal power comes from hot rocks heated deep inside the Earth. A common misconception is classifying tidal or geothermal as solar simply because they are renewable.",
    difficulty: "challenge",
    hints: [
      "Check which resource relies on the solar-powered water cycle.",
      "Recall the two major renewables that do NOT come from solar radiation.",
    ],
    strategy: "Classify each renewable by its true primary source (Sun, Moon, or Earth)",
    guideRef: "Renewable Energy Resources",
  },
  {
    id: "phys-energy-bm6-20",
    question:
      "A 1000 kg van climbs a straight hill at a constant speed of 10 m/s, gaining 1.5 m of vertical height every second while facing a steady 500 N resistive force. What total useful mechanical power must the engine provide? (g = 10 N/kg)",
    options: ["15 kW", "20 kW", "5.0 kW", "10 kW"],
    answerIndex: 1,
    explanation:
      "At constant speed, the engine must supply power both to increase GPE and to overcome resistance. Power for GPE gain = mg(Δh/t) = 1000 × 10 × 1.5 = 15 000 W (15 kW). Power against resistance = Fv = 500 × 10 = 5000 W (5.0 kW). Total useful power = 15 + 5.0 = 20 kW. Common traps are omitting resistive drag (15 kW), omitting the climb (5.0 kW), or subtracting the two powers (10 kW).",
    difficulty: "challenge",
    hints: [
      "Find the power needed to gain 1.5 m of height each second: mg(Δh/t).",
      "Find the power needed to overcome the 500 N drag force at 10 m/s: Fv.",
      "Add both useful mechanical powers together.",
    ],
    strategy: "Sum climbing power mg(Δh/t) and drag power Fv",
    guideRef: "Work Done, Power and Efficiency",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-energy-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied energy analysis: store-transfer chains, dissipation, work/power calculations, and evaluating energy resources.",
    questions: paper5Questions,
  },
  {
    id: "phys-energy-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Exam-style mastery: synoptic energy transfers, multi-stage calculations, real-world efficiency, and energy resource trade-offs.",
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
