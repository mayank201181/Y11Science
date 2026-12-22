import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "chem-rates-bm1-11",
    question:
      "Two reactant molecules collide with kinetic energy greater than the activation energy (Ea), yet they bounce apart without reacting. What is the best explanation?",
    options: [
      "The molecules collided with the wrong orientation so their reactive sites did not meet",
      "The molecules moved too quickly for new chemical bonds to form during the impact",
      "The collision lacked a solid catalyst to supply extra kinetic energy to the particles",
      "The activation energy automatically increased at the instant the two particles touched",
    ],
    answerIndex: 0,
    explanation:
      "Collision theory states that a successful collision requires BOTH energy ≥ Ea AND the correct orientation (geometry) so the reactive parts of the molecules strike one another. A common student trap is assuming that having energy ≥ Ea guarantees a reaction, forgetting that misaligned collisions are still unsuccessful.",
    difficulty: "warmup",
    hints: [
      "Recall the two conditions needed for any collision to be successful.",
      "The stem tells you the energy condition is already met — which requirement is missing?",
    ],
    strategy: "Check both collision-theory criteria: energy ≥ Ea and correct orientation.",
    guideRef: "Collision Theory: Why Reactions Happen",
  },
  {
    id: "chem-rates-bm1-12",
    question:
      "Catalysts are usually specific to particular reactions. Which catalyst is used to speed up the decomposition of aqueous hydrogen peroxide (2H₂O₂ → 2H₂O + O₂)?",
    options: [
      "Finely divided iron promoted with potassium oxide",
      "Vanadium(V) oxide pellets heated to 450 °C",
      "Platinum and rhodium alloy on a ceramic mesh",
      "Manganese(IV) oxide powder added to the solution",
    ],
    answerIndex: 3,
    explanation:
      "Manganese(IV) oxide (MnO₂) is the catalyst usually used for the decomposition of hydrogen peroxide into water and oxygen (4CH1 practical 3.16 compares different solids as catalysts for this reaction). A frequent trap is mixing up catalysts: iron is for the Haber process, vanadium(V) oxide is for the Contact process, and platinum/rhodium is used in car catalytic converters.",
    difficulty: "warmup",
    hints: [
      "Recall the four specific catalysts named in the study guide.",
      "Eliminate the catalysts used in the Haber process, Contact process, and catalytic converters.",
    ],
    strategy: "Match each specific catalyst to its named chemical reaction.",
    guideRef: "Factors Affecting Rate of Reaction",
  },
  {
    id: "chem-rates-bm1-13",
    question:
      "Only 0.5 g of manganese(IV) oxide can catalyse the decomposition of several hundred grams of hydrogen peroxide. Which property of a catalyst explains this?",
    options: [
      "The catalyst breaks down slowly to release extra oxygen atoms into the solution",
      "The catalyst is chemically unchanged overall and can be reused over and over again",
      "The catalyst dissolves completely to raise the total concentration of the reactant",
      "The catalyst increases the temperature of the mixture by releasing stored heat",
    ],
    answerIndex: 1,
    explanation:
      "A catalyst is not consumed in the overall reaction; it provides an alternative lower-Ea pathway and is regenerated unchanged, so a tiny mass can process a large amount of reactant repeatedly. Students often wrongly think a catalyst gets used up gradually like a limiting reactant.",
    difficulty: "core",
    hints: [
      "Ask yourself whether the mass of a catalyst changes from the start to the end of a reaction.",
      "If a catalyst is not used up, how many times can each catalyst site act?",
    ],
    strategy: "Link 'tiny mass needed' to catalysts being regenerated and not consumed.",
    guideRef: "Factors Affecting Rate of Reaction",
  },
  {
    id: "chem-rates-bm1-14",
    question:
      "An enzyme-catalysed fermentation speeds up steadily from 20 °C to 30 °C, but when heated to 60 °C the rate drops sharply to near zero. Why does this happen?",
    options: [
      "At 60 °C the activation energy rises sharply so no collisions can succeed",
      "At 60 °C the reactant molecules slow down and stop colliding frequently",
      "At 60 °C the protein enzyme is denatured and permanently loses its shape",
      "At 60 °C the enzyme is completely consumed as a reactant in the mixture",
    ],
    answerIndex: 2,
    explanation:
      "Enzymes are biological protein catalysts that work best in a narrow temperature range. Above roughly 40–45 °C the enzyme is denatured — its three-dimensional shape changes permanently so it stops catalysing the reaction. A common misconception is assuming enzymes keep working faster at all higher temperatures like inorganic catalysts.",
    difficulty: "core",
    hints: [
      "What type of molecule is an enzyme, and how does excessive heat affect it?",
      "Recall what happens to enzyme activity above roughly 40–45 °C.",
    ],
    strategy: "Contrast protein enzymes (denatured by high heat) with inorganic catalysts.",
    guideRef: "Factors Affecting Rate of Reaction",
  },
  {
    id: "chem-rates-bm1-15",
    question:
      "Two reacting gases are held inside a sealed gas syringe at constant temperature. The plunger is pulled outwards so the gas volume doubles. How do collision frequency and reaction rate change?",
    options: [
      "Collision frequency decreases because there are fewer particles per unit volume, so the rate slows down",
      "Collision frequency decreases because the gas molecules lose kinetic energy, so the rate slows down",
      "Collision frequency stays the same because the total number of gas molecules inside is unchanged",
      "Collision frequency increases because the particles have more space to speed up before colliding",
    ],
    answerIndex: 0,
    explanation:
      "Doubling the volume halves the gas pressure and spreads the same number of particles into twice the space, so there are fewer particles per unit volume and fewer collisions per second. A common trap is thinking particles lose kinetic energy when volume increases, but constant temperature means average kinetic energy is unchanged.",
    difficulty: "core",
    hints: [
      "Pulling the plunger out decreases the gas pressure at constant temperature.",
      "Focus on how many particles occupy each cubic centimetre of space.",
    ],
    strategy: "Connect larger gas volume to lower pressure, fewer particles per unit volume, and lower collision frequency.",
    guideRef: "Factors Affecting Rate of Reaction",
  },
  {
    id: "chem-rates-bm1-16",
    question:
      "A solid marble cube of side 2 cm (surface area 24 cm²) is cut into eight smaller 1 cm cubes (total surface area 48 cm²) of the same total mass. When reacted with excess dilute acid, how does the initial rate change?",
    options: [
      "The initial rate halves because each individual cube has a much smaller mass than before",
      "The initial rate stays identical because the total mass of calcium carbonate is unchanged",
      "The initial rate increases because cutting the marble lowers the activation energy of the reaction",
      "The initial rate increases because twice as many surface particles are exposed to acid collisions",
    ],
    answerIndex: 3,
    explanation:
      "Only particles at the surface of a solid can collide with acid particles. Cutting the cube into eight smaller pieces doubles the surface area to volume ratio (24 cm² → 48 cm²), exposing twice as many surface particles and raising collision frequency. A common trap is thinking identical total mass means identical initial rate.",
    difficulty: "core",
    hints: [
      "Can acid particles collide with calcium carbonate particles buried inside the middle of a lump?",
      "Compare the total exposed surface area before and after cutting the cube.",
    ],
    strategy: "Relate subdividing a solid to a greater surface area to volume ratio and more frequent surface collisions.",
    guideRef: "Factors Affecting Rate of Reaction",
  },
  {
    id: "chem-rates-bm1-17",
    question:
      "On a reaction profile diagram for the same reaction, the catalysed pathway has a lower peak than the uncatalysed pathway, while reactant and product energy levels stay the same. What does this show?",
    options: [
      "The catalyst makes the overall reaction more exothermic by releasing extra heat energy",
      "The catalyst gives reactant particles extra kinetic energy so they climb the same peak",
      "The catalyst provides an alternative pathway with a lower Ea without changing overall ΔH",
      "The catalyst raises the energy of the reactants so fewer collisions need the right geometry",
    ],
    answerIndex: 2,
    explanation:
      "The height from reactants to peak is the activation energy (Ea), and the difference between reactants and products is the overall energy change (ΔH). A lower peak with unchanged start and finish levels shows a lower-Ea alternative pathway with ΔH completely unchanged. A classic trap is thinking a catalyst makes ΔH more negative or gives particles more kinetic energy.",
    difficulty: "core",
    hints: [
      "What does the vertical distance from reactants to the peak represent on a reaction profile?",
      "Does moving the peak down change the vertical gap between reactants and products?",
    ],
    strategy: "Read activation energy from reactants-to-peak and ΔH from reactants-to-products.",
    guideRef: "Collision Theory: Why Reactions Happen",
  },
  {
    id: "chem-rates-bm1-18",
    question:
      "Using the rough rule of thumb that a 10 °C rise doubles reaction rate, a reaction finishes in 8 s at 50 °C. Approximately how long would the same reaction take at 20 °C?",
    options: [
      "24 s",
      "64 s",
      "32 s",
      "16 s",
    ],
    answerIndex: 1,
    explanation:
      "Cooling from 50 °C to 20 °C is three 10 °C drops, so the rate halves three times (to 1/2³ = 1/8 of the rate at 50 °C). Because a slower rate takes proportionally longer, the reaction time multiplies by 8: 8 s × 8 = 64 s. The most common trap is multiplying by 3 (getting 24 s) instead of multiplying by 2³ = 8.",
    difficulty: "challenge",
    hints: [
      "Count how many 10 °C intervals lie between 50 °C and 20 °C.",
      "Each 10 °C drop roughly halves the rate, which doubles the time taken.",
      "Double 8 s once for each 10 °C drop: 8 → 16 → 32 → ?",
    ],
    strategy: "Count 10 °C steps and apply a factor of 2 per step (×2 to time for each 10 °C cooler).",
    guideRef: "Factors Affecting Rate of Reaction",
  },
  {
    id: "chem-rates-bm1-19",
    question:
      "In car catalytic converters, platinum and rhodium are coated as an ultra-thin layer over a honeycomb structure rather than used as a solid block. What is the main chemical and economic advantage?",
    options: [
      "The honeycomb raises exhaust pressure so the activation energy becomes zero",
      "The thin coating reacts with exhaust gases more slowly so it lasts for several years",
      "The honeycomb melts at exhaust temperatures to form a liquid catalyst mixture",
      "The thin honeycomb maximises exposed surface area while using minimal expensive catalyst",
    ],
    answerIndex: 3,
    explanation:
      "Spreading expensive platinum/rhodium over a honeycomb creates a huge surface area exposed to hot exhaust gases for frequent contact with the catalyst while keeping the required mass of precious metal small — and because catalysts are not consumed, that small coating works continuously. A common trap is thinking the metal slowly reacts away or lowers Ea to zero.",
    difficulty: "challenge",
    hints: [
      "Think about both surface area for solid catalysts and the cost of platinum and rhodium.",
      "Remember that catalytic reactions occur at the surface of a solid catalyst.",
    ],
    strategy: "Combine surface area to volume ratio with catalyst reusability.",
    guideRef: "Factors Affecting Rate of Reaction",
  },
  {
    id: "chem-rates-bm1-20",
    question:
      "Which single change increases the rate of a reaction ONLY by increasing the proportion of collisions with energy ≥ Ea, WITHOUT increasing the total frequency of collisions?",
    options: [
      "Adding a suitable catalyst to the reaction mixture at constant temperature",
      "Increasing the temperature of the reaction mixture by 20 °C in a water bath",
      "Increasing the concentration of an aqueous reactant while keeping temperature fixed",
      "Compressing a gaseous reaction mixture into a smaller volume at constant temperature",
    ],
    answerIndex: 0,
    explanation:
      "A catalyst lowers Ea so a larger fraction of existing collisions are successful, without making particles collide more often. A major exam trap is choosing higher temperature: although proportion ≥ Ea is temperature's dominant effect, faster-moving particles also slightly increase collision frequency, whereas concentration and pressure only raise collision frequency.",
    difficulty: "challenge",
    hints: [
      "Classify each factor by whether it changes collision frequency, proportion ≥ Ea, or both.",
      "Temperature increases BOTH frequency (slightly) and proportion ≥ Ea — look for the one that changes ONLY proportion.",
    ],
    strategy: "Map every rate factor onto collision frequency vs proportion of collisions with energy ≥ Ea.",
    guideRef: "Factors Affecting Rate of Reaction",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "chem-rates-bm2-11",
    question:
      "A student wants to follow the rate of Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g). Why is measuring the loss in mass on a top-pan balance NOT suitable for this reaction?",
    options: [
      "Hydrogen gas is denser than air so it stays trapped inside the conical flask",
      "Hydrogen gas dissolves completely in dilute hydrochloric acid before escaping",
      "Hydrogen gas is so light that the mass lost is too small to measure reliably",
      "Magnesium chloride evaporates rapidly and causes the balance reading to rise",
    ],
    answerIndex: 2,
    explanation:
      "Hydrogen (Mr = 2) has a very low relative mass compared with CO₂ (Mr = 44), so the mass decrease during a typical lab experiment is tiny and cannot be measured accurately on a standard top-pan balance; a gas syringe should be used instead. A common trap is assuming mass loss works equally well for every gas-producing reaction.",
    difficulty: "warmup",
    hints: [
      "Compare the relative molecular mass of H₂ with that of CO₂.",
      "Think about how sensitive a normal school top-pan balance is to very small mass changes.",
    ],
    strategy: "Match the measurement method to the physical properties (such as density/mass) of the gas produced.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-12",
    question:
      "A reaction in solution gradually changes from deep purple to colourless, producing neither a gas nor a precipitate. Which experimental method gives an objective, continuous measurement of its rate?",
    options: [
      "Placing the flask over a drawn cross and timing when the cross first appears",
      "Using a colorimeter to record light absorbance through the solution over time",
      "Connecting the conical flask to a 100 cm³ gas syringe to track volume changes",
      "Standing the open flask on an electronic balance to measure total mass lost",
    ],
    answerIndex: 1,
    explanation:
      "A colorimeter passes light through the mixture and measures absorbance continuously as the coloured species fades, giving objective numerical data throughout the reaction. A common trap is picking the disappearing-cross method, which relies on a cloudy precipitate rather than a transparent colour change and only yields one time value per run.",
    difficulty: "warmup",
    hints: [
      "Check what observable change actually happens — gas, precipitate, or colour fading?",
      "Which instrument measures how much light a coloured solution absorbs over time?",
    ],
    strategy: "Select colorimetry whenever a coloured species appears or fades continuously in solution.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-13",
    question:
      "Instead of a gas syringe, a student collects a gas produced in a reaction using an inverted measuring cylinder filled with water. Which property must the gas have for this method to give accurate volumes?",
    options: [
      "The gas must have a darker colour than water so the meniscus is easy to read",
      "The gas must be much denser than air so it sinks into the water trough quickly",
      "The gas must react slowly with water to form an acidic indicator colour change",
      "The gas must be insoluble or very slightly soluble in water so almost none dissolves",
    ],
    answerIndex: 3,
    explanation:
      "When gas bubbles upward through water into an inverted measuring cylinder, a soluble gas would dissolve in the water and give an artificially low measured volume. Therefore the gas must be insoluble (or only very slightly soluble) in water. A common trap is thinking high gas density is required, when buoyancy makes any insoluble gas rise to the top of the cylinder.",
    difficulty: "warmup",
    hints: [
      "Trace the path of the gas bubbles as they travel into the inverted cylinder.",
      "What would happen to the measured volume if the gas dissolved in the water?",
    ],
    strategy: "Evaluate water-displacement collection by checking gas solubility in water.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-14",
    question:
      "A student plots a curved graph of gas volume against time and wants to determine the instantaneous rate of reaction at exactly t = 30 s. What is the correct procedure?",
    options: [
      "Draw a tangent touching the curve at t = 30 s and calculate its gradient (Δy ÷ Δx)",
      "Read the total volume at t = 30 s and divide that volume directly by 30 s",
      "Divide the final plateau volume of gas by the total time taken to finish",
      "Draw a straight line from the origin to the curve at t = 30 s and multiply x by y",
    ],
    answerIndex: 0,
    explanation:
      "The rate at a single instant equals the gradient of a tangent drawn to the curve at that exact time (Δy ÷ Δx of the tangent). A classic IGCSE trap is dividing the volume at 30 s by 30 s — that calculates the MEAN rate over the first 30 s, NOT the instantaneous rate at 30 s.",
    difficulty: "core",
    hints: [
      "Distinguish carefully between mean (average) rate over an interval and rate at a single moment.",
      "How do you find the slope of a curved line at one specific point?",
    ],
    strategy: "Mean rate = Δquantity ÷ Δt over an interval; instantaneous rate = gradient of a tangent at that point.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-15",
    question:
      "A tangent is drawn to a volume-of-gas-versus-time curve at t = 25 s. The tangent line passes through the points (10 s, 20 cm³) and (50 s, 68 cm³). What is the instantaneous rate at t = 25 s?",
    options: [
      "0.83 cm³/s",
      "1.36 cm³/s",
      "1.2 cm³/s",
      "1.92 cm³/s",
    ],
    answerIndex: 2,
    explanation:
      "Gradient of the tangent = ΔV ÷ Δt = (68 − 20) cm³ ÷ (50 − 10) s = 48 ÷ 40 = 1.2 cm³/s. Common traps include inverting the fraction to get 40 ÷ 48 = 0.83 cm³/s, dividing a single coordinate (68 ÷ 50 = 1.36 cm³/s), or dividing ΔV by the tangent's time value 25 s (48 ÷ 25 = 1.92 cm³/s).",
    difficulty: "core",
    hints: [
      "Use two widely spaced points on the tangent: gradient = (y₂ − y₁) ÷ (x₂ − x₁).",
      "Calculate ΔV = 68 − 20 and Δt = 50 − 10, then divide ΔV by Δt.",
    ],
    strategy: "Compute gradient as Δy ÷ Δx using two points on the tangent line, not the time value t itself.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-16",
    question:
      "Why does the gradient of a volume-of-gas-versus-time curve become progressively less steep as a reaction proceeds toward completion?",
    options: [
      "The activation energy steadily increases as more product molecules build up",
      "Reactant particles are used up, so concentration falls and collisions occur less often",
      "The product gas cools the solution down, lowering the kinetic energy of all particles",
      "The gas syringe plunger exerts a growing back-pressure that slows the acid down",
    ],
    answerIndex: 1,
    explanation:
      "As reactants are consumed, their concentration falls, leaving fewer reactant particles per unit volume; collision frequency drops, so fewer successful collisions occur per second and the curve flattens. A common misconception is thinking activation energy rises during the reaction, whereas Ea stays constant.",
    difficulty: "core",
    hints: [
      "What happens to the number of reactant particles left in the flask as time passes?",
      "Connect lower concentration to collision frequency and graph gradient.",
    ],
    strategy: "Explain a flattening curve via falling reactant concentration and decreasing collision frequency.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-17",
    question:
      "A student monitors oxygen production from hydrogen peroxide for 100 s. The volume reaches its final maximum of 90 cm³ at t = 60 s and remains constant at 90 cm³ until 100 s. What is the mean rate over the complete reaction?",
    options: [
      "1.5 cm³/s",
      "0.90 cm³/s",
      "2.25 cm³/s",
      "0.67 cm³/s",
    ],
    answerIndex: 0,
    explanation:
      "The reaction finishes as soon as the graph becomes horizontal at 60 s, so total volume = 90 cm³ and reaction time = 60 s: mean rate = 90 ÷ 60 = 1.5 cm³/s. A very common exam trap is dividing by 100 s (the total recording time) to get 0.90 cm³/s, which unfairly includes 40 s after the reaction had already stopped.",
    difficulty: "core",
    hints: [
      "Identify the exact time at which the reaction actually stops producing gas.",
      "Divide the total volume of oxygen by the time taken to reach that plateau, not the total clock time.",
    ],
    strategy: "Use the time where the plateau begins as the completion time when computing overall mean rate.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-18",
    question:
      "A student follows CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g) on a top-pan balance and plots TOTAL MASS OF FLASK AND CONTENTS (not mass lost) against time. Which graph shape is obtained?",
    options: [
      "Starts at zero, rises steeply at first, then flattens off horizontally",
      "Starts high, falls in a straight line at constant slope until it reaches zero",
      "Starts at zero, falls steeply into negative values, then levels off horizontally",
      "Starts high, falls steeply at first, curves less steeply, then levels off above zero",
    ],
    answerIndex: 3,
    explanation:
      "Total mass starts at the initial mass of flask plus reactants, drops fastest at the start when rate is highest, curves less steeply as reactants are used up, and levels off horizontally at a positive value (the mass of flask + remaining solution/excess solid). A frequent trap is confusing a total-mass curve with a mass-lost curve (which starts at zero and rises) or thinking total mass drops to zero.",
    difficulty: "core",
    hints: [
      "Check the y-axis label carefully: is it total mass of the flask or mass lost?",
      "Does the flask plus solution ever weigh 0 g when the CO₂ finishes escaping?",
    ],
    strategy: "Always read the y-axis quantity carefully: total flask mass falls to a non-zero plateau.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-19",
    question:
      "Compared with using a colorimeter, what are two key limitations of the 'disappearing cross' method for sodium thiosulfate and dilute hydrochloric acid?",
    options: [
      "It requires expensive electronic sensors and cannot be used at room temperature",
      "Judgement of when the cross vanishes is subjective and each run gives only one rate value",
      "It measures mass loss inaccurately and only works when a coloured gas is released",
      "The sulfur precipitate redissolves rapidly and the reaction rate equals time directly",
    ],
    answerIndex: 1,
    explanation:
      "In the disappearing-cross experiment, deciding the exact instant the cross disappears depends on the observer's eye (subjective endpoint), and each trial yields only a single time (one rate ∝ 1/t) rather than a continuous curve. Students often confuse 'rate ∝ 1/time' with 'rate ∝ time' or forget that a colorimeter removes human subjectivity.",
    difficulty: "challenge",
    hints: [
      "Think about who decides when the cross has disappeared — would two students stop the clock at the exact same instant?",
      "Does the method produce a full curve of product vs time, or a single number per experiment?",
    ],
    strategy: "Evaluate practical methods by objectivity of measurement and continuous vs single-point data.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
  {
    id: "chem-rates-bm2-20",
    question:
      "Experiment 1 reacts 2.0 g of marble chips with excess HCl at 20 °C, producing a final volume of 480 cm³ of CO₂. Experiment 2 reacts 1.0 g of identical marble chips with the same excess HCl at 40 °C. (Assume a 10 °C rise roughly doubles the rate.) How does Curve 2 compare with Curve 1?",
    options: [
      "Less steep at the start and levels off at 240 cm³ of CO₂",
      "Steeper at the start and levels off at 480 cm³ of CO₂",
      "Steeper at the start and levels off at 240 cm³ of CO₂",
      "Same initial steepness and levels off at 240 cm³ of CO₂",
    ],
    answerIndex: 2,
    explanation:
      "Raising the temperature from 20 °C to 40 °C speeds up the reaction strongly (even with half the marble surface area, a 20 °C rise roughly quadruples the rate per unit surface area, giving a steeper initial gradient), while halving the limiting marble mass from 2.0 g to 1.0 g halves the total CO₂ produced to 240 cm³. A common trap is assuming a steeper curve must reach the same or a higher plateau.",
    difficulty: "challenge",
    hints: [
      "Separate the two features of the graph: initial gradient (rate) and final plateau (amount of limiting reactant).",
      "Which reactant is limiting here — marble chips or excess HCl? What happens to total CO₂ when its mass is halved?",
      "Consider the large temperature increase (+20 °C) on the initial reaction rate.",
    ],
    strategy: "Analyse gradient (rate factors) and final plateau (moles of limiting reactant) independently.",
    guideRef: "Measuring Rate & Interpreting Rate Graphs",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "chem-rates-bm3-11",
    question:
      "Anhydrous cobalt(II) chloride paper is blue. When a drop of water touches it, the reaction CoCl₂(s) + 6H₂O(l) ⇌ CoCl₂·6H₂O(s) occurs. What colour change is seen, and what does it test for?",
    options: [
      "Blue to white; it is a standard chemical test for the presence of oxygen",
      "Blue to pink; it is a standard chemical test for the presence of water",
      "Pink to blue; it is a standard chemical test for the presence of water",
      "White to blue; it is a standard chemical test for the presence of steam",
    ],
    answerIndex: 1,
    explanation:
      "Anhydrous cobalt(II) chloride (CoCl₂) is blue and turns pink when hydrated to CoCl₂·6H₂O upon adding water — this blue-to-pink change is a standard test for water. A very frequent trap is reversing the colour direction (pink → blue happens on heating/dehydration) or confusing cobalt(II) chloride with white-to-blue copper(II) sulfate.",
    difficulty: "warmup",
    hints: [
      "Check the guide's two chemical tests for water: copper(II) sulfate and cobalt(II) chloride.",
      "Make sure you go in the right direction: anhydrous (dry) → hydrated (with water).",
    ],
    strategy: "Memorise both water tests clearly: CuSO₄ white → blue; CoCl₂ blue → pink.",
    guideRef: "Reversible Reactions & Dynamic Equilibrium",
  },
  {
    id: "chem-rates-bm3-12",
    question:
      "Solid ammonium chloride is heated in the bottom of a boiling tube: NH₄Cl(s) ⇌ NH₃(g) + HCl(g). As the gases rise toward the cooler mouth of the tube, a white solid forms on the glass. Why?",
    options: [
      "Cooling drives the reverse reaction so NH₃ and HCl recombine into solid NH₄Cl",
      "Ammonia gas freezes directly into white ice crystals near the cooler tube mouth",
      "Heating melts the ammonium chloride and the liquid splashes up onto the glass wall",
      "Hydrogen chloride reacts irreversibly with glass to form a white silicate coating",
    ],
    answerIndex: 0,
    explanation:
      "Heating decomposes ammonium chloride into colourless ammonia and hydrogen chloride gases (forward reaction). Near the cooler top of the tube, the reverse reaction occurs and the two gases recombine to reform white solid NH₄Cl. Students often mistake this reversible decomposition-recombination for simple sublimation (a physical change).",
    difficulty: "warmup",
    hints: [
      "Look at the ⇌ symbol in the equation: what happens when conditions are reversed from hot to cool?",
      "Which substance in the equation is a white solid?",
    ],
    strategy: "Recognise reversible thermal decomposition where cooling reforms the original compound.",
    guideRef: "Reversible Reactions & Dynamic Equilibrium",
  },
  {
    id: "chem-rates-bm3-13",
    question:
      "Converting blue hydrated copper(II) sulfate to white anhydrous copper(II) sulfate by heating is endothermic. What energy change occurs when water is added back to the white anhydrous solid?",
    options: [
      "Endothermic, absorbing the same magnitude of energy per mole as dehydration",
      "Neither endothermic nor exothermic, because adding water is purely physical",
      "Exothermic, releasing the same magnitude of energy per mole as dehydration absorbed",
      "Exothermic, releasing twice as much energy per mole as dehydration absorbed",
    ],
    answerIndex: 2,
    explanation:
      "In any reversible reaction, the forward and reverse directions have opposite energy changes with the exact same magnitude. Because dehydration (blue → white) is endothermic, rehydration (white → blue) is exothermic and releases heat (the solid feels warm). A common trap is thinking both directions can be endothermic or that energy magnitudes differ.",
    difficulty: "warmup",
    hints: [
      "Recall the general rule linking the forward and reverse energy changes of a reversible reaction.",
      "If going left-to-right absorbs heat, what must going right-to-left do?",
    ],
    strategy: "Forward and reverse reactions always have equal-magnitude, opposite-sign energy changes.",
    guideRef: "Reversible Reactions & Dynamic Equilibrium",
  },
  {
    id: "chem-rates-bm3-14",
    question:
      "Calcium carbonate decomposes reversibly when heated strongly: CaCO₃(s) ⇌ CaO(s) + CO₂(g). Why does this reaction NOT reach dynamic equilibrium if carried out in an open crucible?",
    options: [
      "Oxygen from the air reacts with CaO and destroys the catalyst required",
      "Solid CaCO₃ and solid CaO cannot mix together without being dissolved in water",
      "The high temperature makes the reaction irreversible so the ⇌ symbol stops applying",
      "Carbon dioxide gas escapes into the air so the system is not closed and cannot reverse",
    ],
    answerIndex: 3,
    explanation:
      "Dynamic equilibrium can only be established in a closed system where no substances can enter or leave. In an open crucible, CO₂ gas escapes continuously, preventing the reverse reaction from balancing the forward reaction until all CaCO₃ decomposes. A common trap is thinking high heat turns a reversible reaction into an irreversible one.",
    difficulty: "core",
    hints: [
      "Look at the state symbols: one product is a gas.",
      "What essential requirement for dynamic equilibrium is broken by an open crucible?",
    ],
    strategy: "Check whether any gaseous species can escape — equilibrium strictly requires a closed system.",
    guideRef: "Reversible Reactions & Dynamic Equilibrium",
  },
  {
    id: "chem-rates-bm3-15",
    question:
      "A reversible reaction reaches dynamic equilibrium in a sealed vessel when the mixture contains 92% product and 8% reactant. Which statement correctly describes this equilibrium?",
    options: [
      "The position of equilibrium lies far to the right, and forward and reverse rates are equal",
      "The forward reaction rate is still much greater than the reverse rate because products dominate",
      "The system has not yet reached true equilibrium because reactant and product amounts are unequal",
      "The position of equilibrium lies far to the left, and both reactions have now come to a stop",
    ],
    answerIndex: 0,
    explanation:
      "Having 92% product means the equilibrium position lies far to the right (more products than reactants). Once dynamic equilibrium is reached, the forward and reverse rates are equal and all concentrations stay constant — NOT necessarily 50:50. A major exam trap is believing equilibrium requires equal concentrations (50% each) or that more product means a faster forward rate.",
    difficulty: "core",
    hints: [
      "At equilibrium, what must be equal — concentrations or reaction rates?",
      "Recall what 'position of equilibrium to the right' means in terms of relative amounts.",
    ],
    strategy: "Separate position of equilibrium (relative amounts) from equilibrium condition (equal opposing rates).",
    guideRef: "Reversible Reactions & Dynamic Equilibrium",
  },
  {
    id: "chem-rates-bm3-16",
    question:
      "Consider a gaseous equilibrium whose forward reaction is endothermic (ΔH = +131 kJ/mol). What happens when the temperature of the closed equilibrium mixture is lowered?",
    options: [
      "Equilibrium shifts to the right in the endothermic direction, increasing product yield",
      "Equilibrium does not shift because lowering temperature slows both directions equally",
      "Equilibrium shifts to the left in the exothermic direction, decreasing product yield",
      "Equilibrium shifts to the right because cooling always favours product formation",
    ],
    answerIndex: 2,
    explanation:
      "Lowering the temperature causes the equilibrium to shift in the exothermic direction to release heat and oppose the cooling. Since the forward reaction is endothermic (+131 kJ/mol), the reverse reaction is exothermic, so equilibrium shifts to the left and product yield falls. A common trap is assuming cooling slows both rates equally so the position cannot shift.",
    difficulty: "core",
    hints: [
      "If the forward reaction is endothermic, which direction is exothermic?",
      "According to Le Chatelier's principle, does cooling favour the exothermic or endothermic direction?",
    ],
    strategy: "Cooling favours the exothermic direction; check whether exothermic is forward or reverse.",
    guideRef: "Le Chatelier's Principle",
  },
  {
    id: "chem-rates-bm3-17",
    question:
      "For the gaseous equilibrium PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), the pressure is decreased at constant temperature. How does the equilibrium respond?",
    options: [
      "Shifts to the left toward fewer gas moles, increasing the amount of PCl₅",
      "Shifts to the right toward more gas moles, increasing the amounts of PCl₃ and Cl₂",
      "Shows no shift because each molecule contains the same types of atoms",
      "Shifts to the left because lower pressure always favours reactants over products",
    ],
    answerIndex: 1,
    explanation:
      "There is 1 mole of gas on the left and 2 moles of gas (1 + 1) on the right. Decreasing pressure shifts the equilibrium toward the side with MORE moles of gas (the right) to oppose the drop in pressure, forming more PCl₃ and Cl₂. A common trap is memorising 'pressure shifts right' without checking whether pressure increased or decreased.",
    difficulty: "core",
    hints: [
      "Count the total moles of gas on the left side and on the right side.",
      "To oppose a pressure DECREASE, should the system make more moles of gas or fewer?",
    ],
    strategy: "Lower pressure favours the side with more moles of gas.",
    guideRef: "Le Chatelier's Principle",
  },
  {
    id: "chem-rates-bm3-18",
    question:
      "In the aqueous equilibrium BiCl₃(aq) + H₂O(l) ⇌ BiOCl(s) + 2HCl(aq), adding aqueous sodium hydroxide neutralises and removes HCl(aq). How does the equilibrium shift?",
    options: [
      "To the left, dissolving more of the white BiOCl solid to oppose the added alkali",
      "No shift occurs because NaOH does not appear anywhere in the balanced equation",
      "To the left, using up water molecules so the concentration of BiCl₃ increases",
      "To the right, replacing the removed HCl and forming more white BiOCl solid",
    ],
    answerIndex: 3,
    explanation:
      "Neutralising HCl decreases the concentration of a product on the right. By Le Chatelier's principle, equilibrium shifts toward the removed substance (to the right) to replace HCl, forming more BiOCl(s). A classic student trap is assuming that because NaOH is not in the equation, it cannot disturb the equilibrium.",
    difficulty: "core",
    hints: [
      "What effect does adding NaOH have on the concentration of HCl(aq)?",
      "When a substance on the right is removed, which way does equilibrium shift to replace it?",
    ],
    strategy: "Removing a product pulls equilibrium toward the products side (right).",
    guideRef: "Le Chatelier's Principle",
  },
  {
    id: "chem-rates-bm3-19",
    question:
      "Consider the heterogeneous equilibrium C(s) + H₂O(g) ⇌ CO(g) + H₂(g). What is the effect of increasing the total pressure at constant temperature?",
    options: [
      "Equilibrium shifts to the left because there is 1 mole of gas on the left versus 2 on the right",
      "No shift occurs because there are 2 moles of substances on the left and 2 moles on the right",
      "Equilibrium shifts to the right because solid carbon takes up less volume than two gases",
      "Equilibrium shifts to the right because higher pressure increases the collision rate of steam",
    ],
    answerIndex: 0,
    explanation:
      "Pressure changes depend ONLY on the number of moles of GAS on each side, ignoring solids and liquids. The left has 1 mole of gas (H₂O(g)) and the right has 2 moles of gas (CO(g) + H₂(g)), so higher pressure shifts equilibrium to the left (fewer gas moles). The #1 exam trap here is counting C(s) as if it were a gas and wrongly concluding '2 moles = 2 moles, no shift'.",
    difficulty: "challenge",
    hints: [
      "Look closely at every state symbol — is carbon a gas or a solid?",
      "Count ONLY the moles of gas on each side before applying Le Chatelier's principle.",
    ],
    strategy: "For pressure shifts, count ONLY species with state symbol (g); ignore (s) and (l).",
    guideRef: "Le Chatelier's Principle",
  },
  {
    id: "chem-rates-bm3-20",
    question:
      "For a closed equilibrium mixture X(g) + 2Y(g) ⇌ 2Z(g), raising the temperature from 300 °C to 450 °C at fixed pressure increases the equilibrium percentage of Z from 35% to 62%. What does this prove?",
    options: [
      "The forward reaction is exothermic because more Z is formed at higher temperature",
      "The catalyst works better at 450 °C and pushes the equilibrium position to the right",
      "The forward reaction is endothermic because higher temperature shifts equilibrium right",
      "The reverse reaction is endothermic because fewer moles of gas exist on the right side",
    ],
    answerIndex: 2,
    explanation:
      "Increasing temperature always shifts an equilibrium in the endothermic direction to absorb the extra heat. Because raising temperature increased the equilibrium percentage of product Z (a shift to the right), the forward direction must be endothermic. A frequent trap is confusing 'higher yield at higher temperature' with 'exothermic' or attributing a position shift to a catalyst.",
    difficulty: "challenge",
    hints: [
      "Did raising temperature shift the equilibrium toward products (right) or reactants (left)?",
      "Remember: raising temperature ALWAYS favours the endothermic direction.",
    ],
    strategy: "Work backwards from yield data: higher T → higher product yield proves the forward reaction is endothermic.",
    guideRef: "Le Chatelier's Principle",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "chem-rates-bm4-11",
    question:
      "The Contact process converts sulfur trioxide (SO₃) from the reversible step 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) into a major industrial chemical. Which chemical is manufactured, and what approximate temperature and pressure are used in the reversible step?",
    options: [
      "Nitric acid (HNO₃), using approximately 250 °C and 200 atm",
      "Ammonia (NH₃), using approximately 450 °C and 200 atm",
      "Hydrochloric acid (HCl), using approximately 650 °C and 1–2 atm",
      "Sulfuric acid (H₂SO₄), using approximately 450 °C and 1–2 atm",
    ],
    answerIndex: 3,
    explanation:
      "The Contact process manufactures sulfuric acid (H₂SO₄) from SO₃, running the reversible oxidation of SO₂ at about 450 °C and 1–2 atm over a V₂O₅ catalyst. A common student trap is recalling the Haber process conditions (450 °C and 200 atm) and wrongly applying 200 atm to the Contact process.",
    difficulty: "warmup",
    hints: [
      "Recall which major industrial acid is made from sulfur trioxide (SO₃).",
      "Check the operating temperature (~450 °C) and low operating pressure (~1–2 atm) of the Contact process.",
    ],
    strategy: "Keep Haber (NH₃, 450 °C, 200 atm, Fe) and Contact (H₂SO₄, 450 °C, 1–2 atm, V₂O₅) distinct.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-12",
    question:
      "Which row correctly states the key reversible equation and catalyst used in the Contact process for making sulfuric acid?",
    options: [
      "SO₂(g) + O₂(g) ⇌ SO₃(g) with an iron catalyst",
      "2SO₂(g) + O₂(g) ⇌ 2SO₃(g) with a vanadium(V) oxide (V₂O₅) catalyst",
      "2SO₂(g) + O₂(g) ⇌ 2SO₃(g) with a manganese(IV) oxide (MnO₂) catalyst",
      "S(s) + O₂(g) ⇌ SO₂(g) with a vanadium(V) oxide (V₂O₅) catalyst",
    ],
    answerIndex: 1,
    explanation:
      "The key reversible equilibrium in the Contact process is 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), catalysed by vanadium(V) oxide (V₂O₅) at ~450 °C and ~1–2 atm. Common traps include forgetting to balance the equation (SO₂ + O₂ ⇌ SO₃ has 4 O vs 3 O) or mixing up V₂O₅ with iron (Haber) or MnO₂ (H₂O₂ decomposition).",
    difficulty: "warmup",
    hints: [
      "Check atom balance for sulfur and oxygen first.",
      "Recall the specific transition-metal oxide catalyst used in the Contact process.",
    ],
    strategy: "Verify both stoichiometric balance and the specific industrial catalyst.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-13",
    question:
      "Under standard Haber operating conditions (~450 °C, ~200 atm, iron catalyst), approximately what percentage of the nitrogen and hydrogen converts to ammonia in a single pass through the reactor?",
    options: [
      "Around 15–25%",
      "Around 95–98%",
      "Around 65–75%",
      "Around 1–3%",
    ],
    answerIndex: 0,
    explanation:
      "At ~450 °C and ~200 atm, the compromise conditions give a single-pass yield of roughly 15–25%, which is why unreacted N₂ and H₂ are continuously recycled to achieve high overall efficiency. A very common trap is quoting ~98%, which is the yield of SO₃ in the Contact process rather than NH₃ in the Haber process.",
    difficulty: "warmup",
    hints: [
      "Remember why recycling unreacted N₂ and H₂ is essential in the Haber process.",
      "Do not confuse the Haber single-pass yield with the ~98% yield of the Contact process.",
    ],
    strategy: "Contrast Haber single-pass yield (~15–25%) with Contact process yield (~98%).",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-14",
    question:
      "In the Haber process, ammonia is continuously removed from the gas mixture by cooling and liquefying it. Besides collecting the product, how does removing NH₃ affect the equilibrium N₂(g) + 3H₂(g) ⇌ 2NH₃(g)?",
    options: [
      "It shifts equilibrium to the left because the overall gas pressure drops sharply",
      "It has no effect on equilibrium position because only temperature and pressure cause shifts",
      "It pulls equilibrium to the right to replace the removed ammonia and produce more NH₃",
      "It lowers the activation energy of the forward reaction by clearing the iron surface",
    ],
    answerIndex: 2,
    explanation:
      "Removing ammonia decreases the concentration of the product. By Le Chatelier's principle, the equilibrium continuously shifts toward the removed substance (to the right) to replace it, increasing overall ammonia formation. A common trap is thinking only temperature and pressure changes can shift equilibrium, forgetting concentration changes.",
    difficulty: "core",
    hints: [
      "Is ammonia a reactant (left) or a product (right) in the Haber equation?",
      "Apply Le Chatelier's principle for decreasing the concentration of a product.",
    ],
    strategy: "Removing a product continuously shifts equilibrium to the right to replace it.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-15",
    question:
      "An iron catalyst does NOT increase the equilibrium percentage yield of ammonia in the Haber process. Why is it still economically essential?",
    options: [
      "It allows the plant to lower the pressure from 200 atm to 1 atm without losing yield",
      "Without it the rate at 450 °C would be far too slow, forcing an even hotter temperature and lower yield",
      "It reacts with impurities in natural gas to supply extra hydrogen atoms to the reactor",
      "It makes the forward reaction less exothermic so high temperatures no longer lower yield",
    ],
    answerIndex: 1,
    explanation:
      "Although iron speeds up forward and reverse reactions equally without changing the equilibrium position, without it the reaction at 450 °C would be uneconomically slow; raising the temperature further to compensate would drop the yield even more. A frequent trap is thinking the catalyst alters ΔH or removes the need for high pressure.",
    difficulty: "core",
    hints: [
      "Think about what would happen to ammonia production per hour at 450 °C if the iron catalyst were removed.",
      "How else could operators speed up the reaction, and what penalty would that cause to yield?",
    ],
    strategy: "Link industrial catalysts to achieving an economical rate at a moderate compromise temperature.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-16",
    question:
      "Running the Haber reactor at 1000 atm instead of 200 atm would give a much higher equilibrium yield of ammonia and a faster rate. Why do industrial plants still choose ~200 atm?",
    options: [
      "Above 200 atm the iron catalyst melts and loses all catalytic activity",
      "Above 200 atm the reaction reverses because nitrogen liquefies before reacting",
      "Above 200 atm the forward reaction switches from exothermic to endothermic",
      "Very high pressures are extremely expensive to generate and hazardous to contain safely",
    ],
    answerIndex: 3,
    explanation:
      "Compressing gases to extreme pressures consumes huge amounts of energy, requires very thick-walled, costly steel vessels and pipes, and poses severe explosion/safety risks. Thus ~200 atm is an engineering and economic compromise. A common misconception is thinking chemical laws reverse or catalysts fail above 200 atm.",
    difficulty: "core",
    hints: [
      "Both chemistry factors (rate and yield) actually improve at higher pressure — so why stop at 200 atm?",
      "Consider equipment cost, energy bills for gas compressors, and plant safety.",
    ],
    strategy: "Identify the pressure compromise as chemical gain (rate + yield) vs engineering cost and safety.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-17",
    question:
      "A Haber reactor operating at 450 °C and 200 atm has its temperature increased to 600 °C while pressure stays at 200 atm. How do the rate of reaction and the equilibrium yield of ammonia change?",
    options: [
      "Rate increases and equilibrium yield of ammonia decreases",
      "Rate increases and equilibrium yield of ammonia increases",
      "Rate decreases and equilibrium yield of ammonia decreases",
      "Rate increases and equilibrium yield of ammonia stays constant",
    ],
    answerIndex: 0,
    explanation:
      "Raising temperature increases particle kinetic energy so a higher proportion of collisions exceed Ea (faster rate). Because N₂ + 3H₂ ⇌ 2NH₃ is exothermic (ΔH = −92 kJ/mol), higher temperature shifts equilibrium left in the endothermic direction, reducing yield. A classic trap is confusing 'faster rate' with 'higher yield'.",
    difficulty: "core",
    hints: [
      "Handle rate first using collision theory: what does higher temperature always do to rate?",
      "Handle yield second using Le Chatelier's principle and ΔH = −92 kJ/mol.",
    ],
    strategy: "Always evaluate rate (collision theory) and equilibrium yield (Le Chatelier) as two separate steps.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-18",
    question:
      "In the Haber process, iron is used with promoters such as K₂O and Al₂O₃. Which statement accurately describes the iron catalyst's effect on the forward and reverse reactions?",
    options: [
      "It lowers the forward activation energy only, leaving the reverse activation energy unchanged",
      "It increases the collision frequency of N₂ and H₂ molecules inside the reactor",
      "It speeds up both forward and reverse reactions equally so equilibrium is reached faster",
      "It shifts the equilibrium position right by absorbing ammonia onto its promoted surface",
    ],
    answerIndex: 2,
    explanation:
      "The promoted iron catalyst provides an alternative lower-Ea pathway that speeds up both the forward and reverse reactions by the same factor, reaching equilibrium faster without changing the equilibrium position. A very common exam trap is claiming a catalyst only speeds up the forward reaction.",
    difficulty: "core",
    hints: [
      "Does a catalyst distinguish between the forward and reverse directions of the same pathway?",
      "Remember the key rule for catalysts in equilibrium systems.",
    ],
    strategy: "Catalysts accelerate forward and reverse rates equally; position of equilibrium never moves.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-19",
    question:
      "Compare the gas-mole changes in the Contact process step (2SO₂(g) + O₂(g) ⇌ 2SO₃(g)) and the Haber process (N₂(g) + 3H₂(g) ⇌ 2NH₃(g)). Which comparison is correct?",
    options: [
      "Contact: 2 mol → 2 mol (no change); Haber: 4 mol → 2 mol (decrease of 2 mol)",
      "Contact: 3 mol → 2 mol (decrease of 1 mol); Haber: 4 mol → 2 mol (decrease of 2 mol)",
      "Contact: 3 mol → 2 mol (decrease of 1 mol); Haber: 2 mol → 2 mol (no change)",
      "Contact: 2 mol → 3 mol (increase of 1 mol); Haber: 4 mol → 2 mol (decrease of 2 mol)",
    ],
    answerIndex: 1,
    explanation:
      "In the Contact process, 2 + 1 = 3 moles of gas form 2 moles of gas (a decrease of 1 mole). In the Haber process, 1 + 3 = 4 moles of gas form 2 moles of gas (a decrease of 2 moles). Both favour products at higher pressure, though Contact already achieves ~98% yield at 1–2 atm. A common trap is overlooking the implied coefficient '1' in front of O₂ or N₂.",
    difficulty: "challenge",
    hints: [
      "Remember that an unwritten coefficient in front of a formula means 1 mole.",
      "Add the coefficients on the left and right separately for each equation.",
    ],
    strategy: "Sum stoichiometric gas coefficients explicitly, including unwritten '1's.",
    guideRef: "The Haber Process",
  },
  {
    id: "chem-rates-bm4-20",
    question:
      "A Haber reactor is fed with 600 mol of N₂ and 1800 mol of H₂. In one pass, 240 mol of NH₃ is formed (N₂ + 3H₂ ⇌ 2NH₃). How many moles of unreacted H₂ leave the reactor to be recycled?",
    options: [
      "1560 mol",
      "1680 mol",
      "1080 mol",
      "1440 mol",
    ],
    answerIndex: 3,
    explanation:
      "From the balanced equation N₂ + 3H₂ ⇌ 2NH₃, forming 2 mol of NH₃ consumes 3 mol of H₂. Therefore 240 mol of NH₃ consumes 240 × (3/2) = 360 mol of H₂. Unreacted H₂ remaining = 1800 − 360 = 1440 mol. Common traps are subtracting 240 directly (1560 mol), subtracting the N₂ reacted (1800 − 120 = 1680 mol), or multiplying 240 by 3 without dividing by 2 (1800 − 720 = 1080 mol).",
    difficulty: "challenge",
    hints: [
      "Use the mole ratio 3 H₂ : 2 NH₃ to calculate how many moles of H₂ reacted to make 240 mol NH₃.",
      "Moles of H₂ reacted = 240 × (3 ÷ 2) = 360 mol.",
      "Subtract the reacted H₂ from the 1800 mol of H₂ fed into the reactor.",
    ],
    strategy: "Convert product moles to reactant moles consumed via the balanced ratio, then subtract from initial feed.",
    guideRef: "The Haber Process",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "chem-rates-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied kinetics: experimental design, rate calculations, graph analysis, and catalyst comparisons.",
    questions: [
      {
        id: "chem-rates-bm5-01",
        question:
          "A student monitors a reaction by recording the loss in mass in grams every minute. Which unit correctly expresses the mean rate of reaction?",
        options: [
          "min/g",
          "g/min",
          "g × min",
          "cm³/g",
        ],
        answerIndex: 1,
        explanation:
          "Rate is defined as change in quantity divided by time taken. Dividing mass in grams (g) by time in minutes (min) gives g/min. A common trap is inverting the division to min/g or multiplying mass by time to get g × min.",
        difficulty: "warmup",
        hints: [
          "Recall the formula: rate = change in quantity ÷ time taken.",
          "Substitute the units 'g' for quantity and 'min' for time.",
        ],
        strategy: "Derive rate units directly from quantity unit divided by time unit.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-02",
        question:
          "Two reactant particles collide with the correct orientation, but their combined kinetic energy is less than the activation energy (Ea). What happens immediately after they collide?",
        options: [
          "They react slowly to form half the normal amount of product molecules",
          "They stick together permanently until a catalyst arrives to break them apart",
          "They absorb energy from the vacuum around them and react immediately",
          "They simply bounce off one another unchanged with no reaction occurring",
        ],
        answerIndex: 3,
        explanation:
          "Activation energy is the minimum energy required for a successful collision. Any collision with energy below Ea is unsuccessful — the particles simply bounce off unchanged, even if their orientation was favourable. Students sometimes wrongly think low-energy collisions still react 'just more slowly'.",
        difficulty: "warmup",
        hints: [
          "What does 'minimum energy needed for a successful collision' mean for collisions below that threshold?",
          "Recall from the guide what happens to collisions with energy < Ea.",
        ],
        strategy: "Treat Ea as a strict threshold: below Ea, collisions bounce off without reacting.",
        guideRef: "Collision Theory: Why Reactions Happen",
      },
      {
        id: "chem-rates-bm5-03",
        question:
          "Biological washing powders contain enzymes that catalyse the breakdown of protein and fat stains. Why do packet instructions advise washing at 30–40 °C rather than a 90 °C boil wash?",
        options: [
          "At 90 °C the enzymes are denatured and lose their catalytic shape permanently",
          "At 90 °C the stain molecules freeze and can no longer collide with water",
          "At 90 °C the enzymes evaporate out of the washing machine as a gas",
          "At 90 °C the enzymes raise the activation energy above the boiling point",
        ],
        answerIndex: 0,
        explanation:
          "Enzymes are protein biological catalysts that work best around 30–40 °C. Above roughly 40–45 °C they are denatured — their shape changes permanently and they stop catalysing stain breakdown. A common trap is assuming hotter water always cleans faster with biological detergent because normal reaction rates rise with temperature.",
        difficulty: "warmup",
        hints: [
          "What kind of molecule is an enzyme, and what happens to it above ~45 °C?",
          "Connect enzyme denaturation to the washing temperature limit.",
        ],
        strategy: "Apply enzyme denaturation above ~40–45 °C to real-world uses such as biological washing powders.",
        guideRef: "Factors Affecting Rate of Reaction",
      },
      {
        id: "chem-rates-bm5-04",
        question:
          "A student investigates how particle size affects the rate of reaction between calcium carbonate and hydrochloric acid. Which set of variables must ALL be kept constant to ensure a fair test?",
        options: [
          "Particle size of marble, final volume of gas, and time taken to finish",
          "Mass of marble, type of acid, and size of each marble chip",
          "Mass of marble, volume of acid, concentration of acid, and temperature",
          "Surface area of marble, volume of acid, temperature, and gas syringe brand",
        ],
        answerIndex: 2,
        explanation:
          "When testing particle size (the independent variable), every other factor that affects rate or total gas volume — mass of marble, acid volume, acid concentration, and temperature — must be controlled. A classic student trap is accidentally listing the independent variable (particle size/surface area) or the dependent variable (time) as a control variable.",
        difficulty: "warmup",
        hints: [
          "Identify the independent variable (the one you deliberately change) and exclude it from the control list.",
          "List every OTHER rate factor plus the reactant amounts that could affect the curve.",
        ],
        strategy: "Control every rate factor except the single independent variable being investigated.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-05",
        question:
          "When following CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g) by loss in mass on a top-pan balance, why is a loose plug of cotton wool placed in the neck of the conical flask?",
        options: [
          "To allow CO₂ gas to escape while stopping acid spray from leaving the flask",
          "To trap all the CO₂ gas inside the flask so no mass is lost during the reaction",
          "To absorb water vapour and stop oxygen from entering the hydrochloric acid",
          "To act as a solid catalyst that speeds up the breakdown of calcium carbonate",
        ],
        answerIndex: 0,
        explanation:
          "Rapid effervescence can spit tiny droplets of acid solution out of an open flask, causing an extra, false drop in mass. Loose cotton wool lets CO₂ gas pass freely while catching liquid spray. A common trap is thinking the plug traps CO₂ gas — if it did, the mass would not decrease at all!",
        difficulty: "core",
        hints: [
          "For the mass-loss method to work, must CO₂ gas escape or stay inside?",
          "What unwanted liquid could splash out of the flask during vigorous fizzing?",
        ],
        strategy: "Cotton wool in mass-loss experiments permits gas escape while retaining acid spray.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-06",
        question:
          "A conical flask containing marble chips and dilute acid sits on a balance. Its mass reads 142.80 g at t = 0 s, 142.32 g at t = 20 s, and 142.08 g at t = 60 s. What is the mean rate of CO₂ loss between 20 s and 60 s?",
        options: [
          "0.012 g/s",
          "0.0040 g/s",
          "0.0060 g/s",
          "0.024 g/s",
        ],
        answerIndex: 2,
        explanation:
          "Mass lost between 20 s and 60 s = 142.32 − 142.08 = 0.24 g. Time interval = 60 − 20 = 40 s. Mean rate = 0.24 g ÷ 40 s = 0.0060 g/s. Common traps are dividing 0.24 g by 60 s (getting 0.0040 g/s), computing the 0–60 s mean rate (0.72 ÷ 60 = 0.012 g/s), or computing the 0–20 s mean rate (0.48 ÷ 20 = 0.024 g/s).",
        difficulty: "core",
        hints: [
          "Find the mass lost ONLY between 20 s and 60 s: 142.32 − 142.08.",
          "Find the length of the time interval: 60 − 20.",
          "Divide the interval mass loss by the interval time.",
        ],
        strategy: "For a middle interval [t₁, t₂], compute (m₁ − m₂) ÷ (t₂ − t₁).",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-07",
        question:
          "In a gas-syringe experiment, total gas volume is recorded every 10 s: 0 s → 0 cm³, 10 s → 28 cm³, 20 s → 46 cm³, 30 s → 55 cm³. How much gas formed during the second 10 s interval (10–20 s), and why is it less than during the first 10 s?",
        options: [
          "46 cm³; fewer collisions occur because the reaction is now halfway to equilibrium",
          "18 cm³; reactant concentration fell, reducing collision frequency between particles",
          "18 cm³; the activation energy rose after 10 s so fewer particles had enough energy",
          "28 cm³; reactant particles moved more slowly as the gas escaped into the syringe",
        ],
        answerIndex: 1,
        explanation:
          "During the second 10 s interval (10 s to 20 s), volume rose from 28 cm³ to 46 cm³, so 46 − 28 = 18 cm³ of gas formed (down from 28 cm³ in the first 10 s). As reactants are consumed, concentration drops and collisions become less frequent. A common trap is reading the cumulative total (46 cm³) instead of subtracting 28 cm³.",
        difficulty: "core",
        hints: [
          "Remember that the table gives CUMULATIVE gas volume from t = 0 s.",
          "Subtract the 10 s reading from the 20 s reading to get the volume made between 10 s and 20 s.",
        ],
        strategy: "Subtract consecutive cumulative readings to find product formed in a specific time interval.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-08",
        question:
          "Adding a black powder X makes hydrogen peroxide decompose rapidly into water and oxygen. Which two observations together prove that X acted as a catalyst rather than a reactant?",
        options: [
          "Bubbles appear immediately AND the solution becomes warmer during the reaction",
          "More oxygen gas is collected overall AND the black powder dissolves completely",
          "The reaction finishes faster AND the powder changes colour to pale green at the end",
          "The reaction finishes faster AND the filtered, dried powder has the same mass and identity",
        ],
        answerIndex: 3,
        explanation:
          "A catalyst increases the reaction rate AND remains chemically unchanged (same mass and chemical identity) at the end, without increasing the total yield of product from a fixed amount of reactant. A common trap is thinking a catalyst produces a larger total volume of oxygen or dissolves to become part of the product.",
        difficulty: "core",
        hints: [
          "Recall both halves of the definition of a catalyst: effect on rate and fate at the end.",
          "If X had been a reactant, what would have happened to its mass after filtering and drying?",
        ],
        strategy: "Verify a catalyst experimentally by checking faster rate plus unchanged mass and chemical nature.",
        guideRef: "Factors Affecting Rate of Reaction",
      },
      {
        id: "chem-rates-bm5-09",
        question:
          "When varying sodium thiosulfate concentration in the 'disappearing cross' experiment, a student adds distilled water to smaller volumes of thiosulfate so the total liquid volume in the flask is always 50 cm³. Why is keeping total volume constant essential?",
        options: [
          "Water acts as a catalyst that keeps the activation energy constant across all runs",
          "Adding water ensures the temperature rises by the exact same amount in every run",
          "Keeping liquid depth constant ensures the same amount of sulfur hides the cross each time",
          "Water prevents sulfur dioxide gas from bubbling out and disturbing the liquid surface",
        ],
        answerIndex: 2,
        explanation:
          "You look vertically down through the solution at the cross underneath. If one flask had a deeper column of liquid than another, a different concentration of sulfur precipitate would be needed to block the view. Keeping total volume (and flask size) constant fixes the liquid depth so every run reaches the same turbidity endpoint. Students often wrongly assume water is added just to cool the flask or act as a catalyst.",
        difficulty: "core",
        hints: [
          "Think about how your line of sight passes through the flask toward the cross beneath it.",
          "If one flask had half the liquid depth, would the cross disappear after the same amount of sulfur formed?",
        ],
        strategy: "Link constant total volume in the same flask to constant liquid depth for a fair turbidity endpoint.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-10",
        question:
          "In a 'disappearing cross' investigation, the cross vanishes in 45 s when using 0.15 mol/dm³ sodium thiosulfate. Assuming rate is directly proportional to concentration and all other variables stay constant, what time is expected using 0.05 mol/dm³ sodium thiosulfate?",
        options: [
          "135 s",
          "15 s",
          "90 s",
          "22.5 s",
        ],
        answerIndex: 0,
        explanation:
          "Lowering concentration from 0.15 to 0.05 mol/dm³ reduces concentration by a factor of 3 (to 1/3). Since rate ∝ concentration and rate ∝ 1/time, time is inversely proportional to concentration: 1/3 the rate means 3 times the time, so 45 s × 3 = 135 s. The classic trap is dividing 45 s by 3 to get 15 s (forgetting that a slower reaction takes LONGER).",
        difficulty: "core",
        hints: [
          "Compare 0.05 mol/dm³ with 0.15 mol/dm³: is the reaction faster or slower?",
          "Because rate ∝ 1/time, cutting the rate to one-third multiplies the time by what factor?",
        ],
        strategy: "Check physical direction first: lower concentration → slower rate → longer time.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-11",
        question:
          "Two experiments each react the same length of magnesium ribbon (in excess) with dilute sulfuric acid at 25 °C. Experiment 1 uses 50 cm³ of 0.80 mol/dm³ acid; Experiment 2 uses 25 cm³ of 0.80 mol/dm³ acid. How does Experiment 2's hydrogen volume-vs-time curve compare with Experiment 1's?",
        options: [
          "Half as steep initially and levels off at half the final volume of hydrogen",
          "Same initial steepness and levels off at the same final volume of hydrogen",
          "Twice as steep initially and levels off at half the final volume of hydrogen",
          "Same initial steepness and levels off at half the final volume of hydrogen",
        ],
        answerIndex: 3,
        explanation:
          "Both experiments have the exact same acid concentration (0.80 mol/dm³) and temperature (25 °C), so the initial collision frequency per unit surface area — and therefore initial gradient — is the same. However, Experiment 2 has half the volume (half the moles) of the limiting acid, so it finishes at half the final volume of H₂. A classic trap is thinking half the volume of acid halves the initial rate.",
        difficulty: "core",
        hints: [
          "What controls the initial rate: the total volume of acid, or its concentration?",
          "Since magnesium is in excess, which reactant determines the final volume of hydrogen?",
        ],
        strategy: "Same concentration → same initial slope; half the moles of limiting reactant → half the plateau.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-12",
        question:
          "Two identical samples of 50 cm³ of hydrogen peroxide solution decompose at 25 °C. Sample B has 0.5 g of MnO₂ catalyst added; Sample A has none. How does Sample B's oxygen volume-vs-time curve compare with Sample A's?",
        options: [
          "Steeper initially and levels off at a higher final volume of oxygen",
          "Steeper initially, levels off earlier, and reaches the same final volume of oxygen",
          "Same initial steepness, then becomes steeper later to reach a higher final volume",
          "Less steep initially because the catalyst absorbs some oxygen before releasing it",
        ],
        answerIndex: 1,
        explanation:
          "The MnO₂ catalyst lowers Ea and speeds up decomposition, so Sample B rises more steeply and flattens out sooner. Because both samples contain the exact same amount of H₂O₂ and the catalyst is not consumed to make extra O₂, both curves reach the same final plateau volume. A frequent trap is assuming a catalyst increases the total volume of product.",
        difficulty: "core",
        hints: [
          "Does a catalyst change the rate of reaction, the total amount of product, or both?",
          "Compare the starting moles of H₂O₂ in Sample A and Sample B.",
        ],
        strategy: "Catalysts steepen the curve and shorten completion time without changing the final plateau.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-13",
        question:
          "How does increasing the temperature affect the rate of an exothermic reaction compared with the rate of an endothermic reaction?",
        options: [
          "It increases the rate of BOTH exothermic and endothermic reactions",
          "It increases the rate of endothermic reactions but decreases the rate of exothermic ones",
          "It increases the rate of exothermic reactions only because they release heat",
          "It increases the rate of endothermic reactions only because they absorb heat",
        ],
        answerIndex: 0,
        explanation:
          "Raising the temperature always increases particle kinetic energy so a much greater proportion of collisions exceed the activation energy Ea — speeding up EVERY reaction, whether exothermic or endothermic (excluding enzyme denaturation). A major GCSE/IGCSE trap is confusing Le Chatelier's effect on equilibrium YIELD (which depends on ΔH) with kinetic RATE (which always rises with temperature).",
        difficulty: "core",
        hints: [
          "Be careful not to mix up reaction RATE with equilibrium YIELD.",
          "Does raising temperature give reactant particles more kinetic energy regardless of whether ΔH is positive or negative?",
        ],
        strategy: "Higher temperature ALWAYS increases reaction rate (for both exothermic and endothermic reactions).",
        guideRef: "Factors Affecting Rate of Reaction",
      },
      {
        id: "chem-rates-bm5-14",
        question:
          "Flask 1 contains 50 cm³ of 1.0 mol/dm³ HCl and one 5 g marble cube (in excess). Flask 2 contains 50 cm³ of 1.0 mol/dm³ HCl and TWO identical 5 g marble cubes (also in excess) at the same temperature. How does Flask 2 compare with Flask 1?",
        options: [
          "Same initial rate and double the final volume of CO₂ gas",
          "Double the initial rate and double the final volume of CO₂ gas",
          "Faster initial rate and the exact same final volume of CO₂ gas",
          "Same initial rate and the exact same final volume of CO₂ gas",
        ],
        answerIndex: 2,
        explanation:
          "Using two identical marble cubes instead of one doubles the total solid surface area exposed to the acid, increasing collision frequency and giving a faster initial rate. Because marble is in excess in both flasks and both contain the exact same moles of limiting HCl (50 cm³ of 1.0 mol/dm³), the final volume of CO₂ is identical. Students often wrongly think adding more excess solid doubles the product volume.",
        difficulty: "core",
        hints: [
          "Compare the total exposed solid surface area in Flask 2 versus Flask 1.",
          "Which reactant is the limiting reactant that fixes the final volume of CO₂?",
        ],
        strategy: "Adding more of an excess solid increases exposed surface area (faster rate) without increasing final yield.",
        guideRef: "Factors Affecting Rate of Reaction",
      },
      {
        id: "chem-rates-bm5-15",
        question:
          "Excess calcium carbonate reacts with 50 cm³ of 0.80 mol/dm³ hydrochloric acid: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). What is the maximum volume of CO₂ produced at room temperature and pressure (1 mol gas = 24,000 cm³)?",
        options: [
          "960 cm³",
          "480 cm³",
          "240 cm³",
          "1920 cm³",
        ],
        answerIndex: 1,
        explanation:
          "First find moles of limiting HCl: n(HCl) = 0.050 dm³ × 0.80 mol/dm³ = 0.040 mol. From the 2 HCl : 1 CO₂ equation ratio, n(CO₂) = 0.040 ÷ 2 = 0.020 mol. Volume of CO₂ = 0.020 × 24,000 cm³ = 480 cm³. The most common trap is forgetting to divide by 2 in the 2:1 ratio, giving 960 cm³.",
        difficulty: "challenge",
        hints: [
          "Convert 50 cm³ to dm³ (0.050 dm³) and calculate moles of HCl using n = c × V.",
          "Use the balanced equation ratio 2 mol HCl → 1 mol CO₂ to find moles of CO₂.",
          "Multiply moles of CO₂ by 24,000 cm³/mol.",
        ],
        strategy: "Convert cm³ to dm³, find moles of limiting reactant, apply equation ratio, then multiply by 24,000 cm³.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-16",
        question:
          "In Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g) (Ar: Mg = 24), Experiment 1 reacts 0.12 g of Mg with 20 cm³ of 0.50 mol/dm³ HCl. Experiment 2 reacts 0.12 g of Mg with 20 cm³ of 1.0 mol/dm³ HCl at the same temperature. How does Curve 2 compare with Curve 1?",
        options: [
          "Steeper initial gradient and twice the final volume of hydrogen",
          "Same initial gradient and twice the final volume of hydrogen",
          "Same initial gradient and the same final volume of hydrogen",
          "Steeper initial gradient and the exact same final volume of hydrogen",
        ],
        answerIndex: 3,
        explanation:
          "Calculate moles first: n(Mg) = 0.12 ÷ 24 = 0.0050 mol (which requires 0.010 mol HCl). Experiment 1 has n(HCl) = 0.020 × 0.50 = 0.010 mol (exact stoichiometric match, producing 0.0050 mol H₂). Experiment 2 has 0.020 mol HCl (in excess), so 0.0050 mol Mg still limits the reaction to 0.0050 mol H₂ (same plateau), while double the HCl concentration gives a steeper initial gradient! A common trap is assuming doubling HCl concentration must double the gas volume.",
        difficulty: "challenge",
        hints: [
          "Calculate n(Mg) = mass ÷ 24 and n(HCl) = c × V for BOTH experiments.",
          "Check which reactant limits the amount of H₂ in Experiment 1 and in Experiment 2.",
          "Now compare initial acid concentration (slope) and limiting moles (plateau).",
        ],
        strategy: "Always calculate moles of BOTH reactants to identify the true limiting reactant before predicting plateau height.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-17",
        question:
          "On a reaction profile diagram, reactants are at 120 kJ/mol, the uncatalysed peak is at 310 kJ/mol, and products are at 200 kJ/mol. Adding a catalyst lowers the peak to 250 kJ/mol. What are the catalysed activation energy (Ea) and overall energy change (ΔH)?",
        options: [
          "Catalysed Ea = 130 kJ/mol; ΔH = +80 kJ/mol",
          "Catalysed Ea = 190 kJ/mol; ΔH = +80 kJ/mol",
          "Catalysed Ea = 130 kJ/mol; ΔH = −80 kJ/mol",
          "Catalysed Ea = 250 kJ/mol; ΔH = +130 kJ/mol",
        ],
        answerIndex: 0,
        explanation:
          "Catalysed forward Ea = catalysed peak − reactants = 250 − 120 = 130 kJ/mol. Overall energy change ΔH = products − reactants = 200 − 120 = +80 kJ/mol (endothermic, unchanged by the catalyst). Common traps include quoting the peak height itself (250 kJ/mol) instead of subtracting reactant energy, using the uncatalysed Ea (310 − 120 = 190 kJ/mol), or reversing the sign of ΔH.",
        difficulty: "challenge",
        hints: [
          "Activation energy is the rise from the reactant level to the peak: Ea = peak − reactants.",
          "ΔH = products − reactants; check whether products are higher or lower than reactants.",
        ],
        strategy: "Compute Ea = peak − reactants and ΔH = products − reactants directly from profile levels.",
        guideRef: "Collision Theory: Why Reactions Happen",
      },
      {
        id: "chem-rates-bm5-18",
        question:
          "A reaction produces a total of 60 cm³ of gas in 40 s before stopping. A tangent drawn to the curve at t = 0 s passes through (0 s, 0 cm³) and (10 s, 35 cm³). What are the initial rate and the overall mean rate?",
        options: [
          "Initial rate = 1.5 cm³/s; overall mean rate = 3.5 cm³/s",
          "Initial rate = 3.5 cm³/s; overall mean rate = 0.67 cm³/s",
          "Initial rate = 3.5 cm³/s; overall mean rate = 1.5 cm³/s",
          "Initial rate = 6.0 cm³/s; overall mean rate = 1.5 cm³/s",
        ],
        answerIndex: 2,
        explanation:
          "Initial rate = gradient of tangent at t = 0 s = (35 − 0) ÷ (10 − 0) = 3.5 cm³/s. Overall mean rate = total volume ÷ total time = 60 ÷ 40 = 1.5 cm³/s. As expected, the initial rate is faster than the mean rate because reactant concentration is highest at t = 0 s. A common trap is swapping the two values or inverting 60 ÷ 40 to 40 ÷ 60 = 0.67.",
        difficulty: "challenge",
        hints: [
          "Initial rate comes from the tangent at t = 0 s: ΔV ÷ Δt = 35 ÷ 10.",
          "Overall mean rate uses the whole reaction: total volume ÷ completion time = 60 ÷ 40.",
        ],
        strategy: "Verify that initial rate is greater than overall mean rate for a standard slowing reaction curve.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
      {
        id: "chem-rates-bm5-19",
        question:
          "A solid heap of flour burns slowly when touched with a flame, whereas fine flour dust suspended in air inside a mill can explode violently if sparked. Which collision-theory explanation accounts for this?",
        options: [
          "Suspending flour in air lowers the activation energy of combustion dramatically",
          "Suspended dust particles move at much higher temperatures than flour in a heap",
          "Flour dust acts as its own catalyst once mixed with atmospheric nitrogen gas",
          "Fine suspended dust has a huge surface area to volume ratio, causing extremely frequent collisions",
        ],
        answerIndex: 3,
        explanation:
          "Breaking a solid into fine airborne dust creates an enormous surface area to volume ratio, exposing vastly more particles simultaneously to oxygen molecules in the air. Collision frequency skyrockets, causing an explosively fast combustion rate. A common trap is claiming fine powder lowers Ea or raises particle temperature before ignition.",
        difficulty: "challenge",
        hints: [
          "Compare how much of the flour can touch oxygen gas in a pile versus as a cloud of fine dust.",
          "Which rate factor applies when a solid is divided into tiny particles?",
        ],
        strategy: "Apply solid particle-size and surface-area collision theory to real-world dust explosions.",
        guideRef: "Factors Affecting Rate of Reaction",
      },
      {
        id: "chem-rates-bm5-20",
        question:
          "For which of the following reactions is a colorimeter the MOST appropriate method to monitor reaction rate continuously?",
        options: [
          "Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g) (colourless solutions, colourless gas)",
          "I₂(aq) + CH₃COCH₃(aq) → CH₃COCH₂I(aq) + HI(aq) (brown solution fades to colourless)",
          "CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g) (white solid, colourless gas)",
          "2H₂O₂(aq) → 2H₂O(l) + O₂(g) (colourless solution, colourless gas)",
        ],
        answerIndex: 1,
        explanation:
          "A colorimeter requires a coloured species whose concentration changes during the reaction so light absorbance changes over time — ideal for brown aqueous iodine fading to colourless with no gas formed. The other three reactions produce colourless gases in colourless solutions, so gas-syringe (or mass-loss for CO₂) methods are appropriate instead.",
        difficulty: "challenge",
        hints: [
          "Check what a colorimeter actually measures: light absorption by a coloured solution.",
          "Eliminate reactions involving only colourless solutions and gases.",
        ],
        strategy: "Match experimental technique directly to the observable physical change in the equation.",
        guideRef: "Measuring Rate & Interpreting Rate Graphs",
      },
    ],
  },
  {
    id: "chem-rates-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Equilibrium mastery: Le Chatelier predictions, industrial compromises, rate-versus-yield trade-offs, and synoptic calculations.",
    questions: [
      {
        id: "chem-rates-bm6-01",
        question:
          "A student gently heats a pink crystalline solid in a boiling tube; it turns blue and water droplets condense near the top of the tube. Adding water back to the cooled blue solid turns it pink again. Which solid was tested?",
        options: [
          "Hydrated copper(II) sulfate, CuSO₄·5H₂O",
          "Solid ammonium chloride, NH₄Cl",
          "Hydrated cobalt(II) chloride, CoCl₂·6H₂O",
          "Anhydrous vanadium(V) oxide, V₂O₅",
        ],
        answerIndex: 2,
        explanation:
          "Hydrated cobalt(II) chloride (CoCl₂·6H₂O) is pink; heating drives off water to form blue anhydrous CoCl₂, and adding water reverses it back to pink. A frequent trap is choosing hydrated copper(II) sulfate, whose reversible colour change is blue (hydrated) ⇌ white (anhydrous).",
        difficulty: "warmup",
        hints: [
          "Match the exact hydrated and anhydrous colours given in the guide.",
          "Copper(II) sulfate is blue ↔ white; which salt is pink ↔ blue?",
        ],
        strategy: "Distinguish the two water-test salts by their colour pairs: CuSO₄ (blue/white) vs CoCl₂ (pink/blue).",
        guideRef: "Reversible Reactions & Dynamic Equilibrium",
      },
      {
        id: "chem-rates-bm6-02",
        question:
          "According to Le Chatelier's principle, when an external change in temperature, pressure, or concentration is imposed on a system at equilibrium, how does the system respond?",
        options: [
          "The equilibrium position shifts in the direction that opposes the imposed change",
          "The equilibrium position shifts in the direction that amplifies the imposed change",
          "The equilibrium freezes in place until the original external condition is restored",
          "The forward reaction speeds up permanently while the reverse reaction stops",
        ],
        answerIndex: 0,
        explanation:
          "Le Chatelier's principle states that if a system at equilibrium is subjected to a change, the equilibrium shifts in the direction that opposes that change. A common misconception is thinking the system amplifies the disturbance or that one direction completely halts.",
        difficulty: "warmup",
        hints: [
          "Focus on the single key verb in Le Chatelier's principle: does the system oppose or assist the change?",
          "Check whether the reaction ever stops at a new equilibrium.",
        ],
        strategy: "Anchor every equilibrium prediction on Le Chatelier's core rule: shift to oppose the change.",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-03",
        question:
          "Which row correctly matches all three reactions with the catalysts usually used for them?",
        options: [
          "Haber: vanadium(V) oxide | Contact: iron | H₂O₂ decomposition: platinum",
          "Haber: iron | Contact: manganese(IV) oxide | H₂O₂ decomposition: vanadium(V) oxide",
          "Haber: platinum/rhodium | Contact: iron | H₂O₂ decomposition: manganese(IV) oxide",
          "Haber: iron | Contact: vanadium(V) oxide | H₂O₂ decomposition: manganese(IV) oxide",
        ],
        answerIndex: 3,
        explanation:
          "From the study guide: the Haber process uses iron, the Contact process uses vanadium(V) oxide (V₂O₅), and hydrogen peroxide decomposition uses manganese(IV) oxide (MnO₂). Platinum/rhodium is used in car catalytic converters. Students frequently swap iron and vanadium(V) oxide between Haber and Contact.",
        difficulty: "warmup",
        hints: [
          "Start with the catalyst you are most certain of (iron for Haber) to eliminate wrong rows.",
          "Check the Contact process catalyst (V₂O₅) and H₂O₂ catalyst (MnO₂).",
        ],
        strategy: "Eliminate table rows systematically by checking one confirmed pairing at a time.",
        guideRef: "The Haber Process",
      },
      {
        id: "chem-rates-bm6-04",
        question:
          "Gaseous reactants A and B are sealed into an empty container where they undergo A(g) + B(g) ⇌ C(g). How do the forward and reverse reaction rates change from the moment of mixing until equilibrium is established?",
        options: [
          "Both forward and reverse rates start high and fall steadily to zero at equilibrium",
          "Forward rate starts high and falls while reverse rate starts at zero and rises until equal",
          "Forward rate stays constant throughout while reverse rate rises until it exceeds forward rate",
          "Forward rate starts at zero and rises while reverse rate starts high and falls until equal",
        ],
        answerIndex: 1,
        explanation:
          "Initially only A and B are present (high concentration → fast forward rate) and no C exists (reverse rate = 0). As A and B react to form C, forward rate falls and reverse rate rises until both become equal and non-zero at dynamic equilibrium. A classic trap is thinking both rates drop to zero when equilibrium is reached.",
        difficulty: "core",
        hints: [
          "At t = 0 s, how much product C is present, so what must the reverse rate be?",
          "Once equilibrium is reached, are the two rates zero or equal and non-zero?",
        ],
        strategy: "Trace reactant and product concentrations from t = 0 s to predict forward and reverse rate curves.",
        guideRef: "Reversible Reactions & Dynamic Equilibrium",
      },
      {
        id: "chem-rates-bm6-05",
        question:
          "Which statement about a reversible reaction at dynamic equilibrium in a closed system is INCORRECT?",
        options: [
          "The rate of the forward reaction equals the rate of the reverse reaction",
          "The concentrations of reactants and products remain constant over time",
          "Both the forward and reverse reactions continue to occur simultaneously",
          "The concentrations of all reactants and products must be equal to each other",
        ],
        answerIndex: 3,
        explanation:
          "At dynamic equilibrium, concentrations remain CONSTANT, not necessarily EQUAL — an equilibrium mixture may be 90% product and 10% reactant, or 15% product and 85% reactant. Confusing 'constant concentrations' with 'equal concentrations' is the single most common IGCSE equilibrium misconception.",
        difficulty: "core",
        hints: [
          "Look for the subtle difference between the words 'constant' and 'equal'.",
          "Three statements are defining features of dynamic equilibrium — spot the false claim.",
        ],
        strategy: "At equilibrium: rates are EQUAL, concentrations are CONSTANT (not necessarily equal).",
        guideRef: "Reversible Reactions & Dynamic Equilibrium",
      },
      {
        id: "chem-rates-bm6-06",
        question:
          "Chlorine gas reacts reversibly with brown liquid iodine monochloride to form yellow solid iodine trichloride: ICl(l, brown) + Cl₂(g) ⇌ ICl₃(s, yellow). If the U-tube is tilted so Cl₂ gas pours out, what is observed and why?",
        options: [
          "More brown liquid ICl forms because equilibrium shifts left to replace the lost Cl₂ gas",
          "More yellow solid ICl₃ forms because losing Cl₂ pushes equilibrium to the right",
          "No colour change occurs because liquids and solids cannot shift equilibrium positions",
          "More yellow solid ICl₃ forms because lower pressure favours fewer moles of gas",
        ],
        answerIndex: 0,
        explanation:
          "Pouring out Cl₂ reduces the concentration (and partial pressure) of a gaseous reactant on the left. By Le Chatelier's principle, equilibrium shifts to the left to replace the removed Cl₂, decomposing yellow ICl₃ back into brown liquid ICl. A common trap is thinking removing a reactant pushes the reaction forward, or thinking lower pressure favours fewer gas moles (lower pressure actually favours MORE gas moles — here, the left side!).",
        difficulty: "core",
        hints: [
          "Which side of the equation is Cl₂(g) on?",
          "If a reactant is removed, which way does equilibrium shift to replace it?",
        ],
        strategy: "Removing a reactant shifts equilibrium left (toward reactants) to oppose the loss.",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-07",
        question:
          "Consider the aqueous equilibrium: 2CrO₄²⁻(aq, yellow) + 2H⁺(aq) ⇌ Cr₂O₇²⁻(aq, orange) + H₂O(l). What colour change occurs when a few drops of dilute sulfuric acid (a source of H⁺ ions) are added?",
        options: [
          "Turns more yellow because equilibrium shifts left to use up the extra acid",
          "Remains unchanged because H⁺ ions act only as a catalyst in this equilibrium",
          "Turns more orange because equilibrium shifts right to oppose the added H⁺ ions",
          "Turns colourless because acid destroys both chromate and dichromate ions",
        ],
        answerIndex: 2,
        explanation:
          "Adding dilute sulfuric acid increases the concentration of H⁺(aq) on the left side. Equilibrium shifts away from the added species — to the right — using up H⁺ and CrO₄²⁻ and forming more orange Cr₂O₇²⁻ ions. A frequent trap is treating H⁺ as a catalyst even though it explicitly appears as a reactant in the equation.",
        difficulty: "core",
        hints: [
          "Locate H⁺(aq) in the balanced equilibrium equation.",
          "Adding a substance on the left pushes equilibrium in which direction?",
        ],
        strategy: "Increasing a reactant's concentration shifts equilibrium away from it (to the right).",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-08",
        question:
          "For the same aqueous equilibrium 2CrO₄²⁻(aq, yellow) + 2H⁺(aq) ⇌ Cr₂O₇²⁻(aq, orange) + H₂O(l), adding aqueous sodium hydroxide neutralises H⁺ ions (H⁺ + OH⁻ → H₂O). What colour change occurs?",
        options: [
          "Turns more orange because equilibrium shifts right to oppose the added alkali",
          "Turns more yellow because equilibrium shifts left to replace the removed H⁺ ions",
          "No colour change occurs because NaOH does not contain chromium or oxygen ions",
          "Turns darker orange because forming extra H₂O pushes the reaction to the right",
        ],
        answerIndex: 1,
        explanation:
          "Hydroxide ions from NaOH neutralise H⁺ ions, reducing the H⁺(aq) concentration on the left. Equilibrium shifts to the left to replace the lost H⁺ ions, converting orange Cr₂O₇²⁻ into yellow CrO₄²⁻. A classic trap is assuming that because OH⁻ is not written in the equation, no shift happens.",
        difficulty: "core",
        hints: [
          "Neutralisation removes H⁺ ions — which side of the equation loses concentration?",
          "Equilibrium shifts toward a removed substance: which colour sits on that side?",
        ],
        strategy: "Track indirect removals (like alkali neutralising H⁺) just like direct concentration drops.",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-09",
        question:
          "Why does adding a catalyst to a reversible reaction fail to shift the position of equilibrium?",
        options: [
          "It lowers the forward and reverse activation energies equally, speeding up both rates by the same factor",
          "It reacts equally with reactants and products so their concentrations cancel out",
          "It only works before equilibrium starts and becomes completely inactive once equilibrium forms",
          "It lowers the activation energy of the forward reaction while raising that of the reverse reaction",
        ],
        answerIndex: 0,
        explanation:
          "A catalyst provides an alternative pathway whose lower transition-state peak drops BOTH the forward Ea and reverse Ea by the exact same amount. Consequently, forward and reverse rates increase equally and the equilibrium position is unchanged — equilibrium is simply attained faster. A common trap is imagining a catalyst lowers forward Ea while raising reverse Ea.",
        difficulty: "core",
        hints: [
          "Picture a reaction profile diagram: if the peak drops by 50 kJ/mol, how much does the barrier drop from the left AND from the right?",
          "If forward and reverse rates are multiplied by the same factor, can the balance point move?",
        ],
        strategy: "Lowering the energy peak drops forward and reverse Ea equally → equal acceleration → zero position shift.",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-10",
        question:
          "Hydrogen for the Haber process is made from methane by steam reforming: CH₄(g) + H₂O(g) ⇌ CO(g) + 3H₂(g), ΔH = +206 kJ/mol. Which conditions give the HIGHEST equilibrium yield of hydrogen?",
        options: [
          "Low temperature and high pressure",
          "Low temperature and low pressure",
          "High temperature and high pressure",
          "High temperature and low pressure",
        ],
        answerIndex: 3,
        explanation:
          "Because ΔH = +206 kJ/mol (endothermic forward), high temperature shifts equilibrium right to absorb heat. Counting gas moles gives 1 + 1 = 2 mol on the left vs 1 + 3 = 4 mol on the right, so LOW pressure shifts equilibrium right toward more gas moles. A major trap is blindly applying Haber conditions ('high pressure') without counting gas moles for the new equation!",
        difficulty: "core",
        hints: [
          "Check the sign of ΔH: is +206 kJ/mol endothermic or exothermic?",
          "Count gas moles: left = 1 + 1 = 2; right = 1 + 3 = 4.",
          "Which pressure favours the side with MORE gas moles?",
        ],
        strategy: "Never memorise 'high pressure = high yield'; always check ΔH and count gas moles for the given equation.",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-11",
        question:
          "In the Haber process, the hot gas mixture leaving the reactor contains NH₃, N₂, and H₂. When this mixture is cooled in a condenser, ammonia turns into a liquid while N₂ and H₂ remain gaseous and are recycled. Why does cooling separate them?",
        options: [
          "Ammonia is much heavier than nitrogen so gravity pulls liquid ammonia downward",
          "Ammonia has a much higher boiling point than nitrogen and hydrogen, so it condenses first",
          "Nitrogen and hydrogen cannot be liquefied at any temperature, whereas ammonia can",
          "Cooling causes nitrogen and hydrogen to react with the iron pipes while ammonia escapes",
        ],
        answerIndex: 1,
        explanation:
          "Ammonia has a significantly higher boiling point (around −33 °C at 1 atm, and higher under 200 atm pressure) than nitrogen (−196 °C) and hydrogen (−253 °C), so cooling condenses NH₃ to a liquid while N₂ and H₂ stay gases ready to be pumped back into the reactor. A common trap is claiming N₂ and H₂ can never be liquefied — liquid air is actually how N₂ is distilled!",
        difficulty: "core",
        hints: [
          "Think about the physical property that determines which gas turns into a liquid first upon cooling.",
          "Remember that liquid air exists, so nitrogen CAN be liquefied — just at a much lower temperature.",
        ],
        strategy: "Explain condensation separation by comparing boiling points of product vs unreacted gases.",
        guideRef: "The Haber Process",
      },
      {
        id: "chem-rates-bm6-12",
        question:
          "If impurities poison the iron catalyst in a Haber reactor so it stops working, while temperature (450 °C) and pressure (200 atm) remain unchanged, how does plant operation change?",
        options: [
          "Both the theoretical equilibrium yield and the rate of ammonia production decrease sharply",
          "The theoretical equilibrium yield increases slightly while the rate stays the same",
          "The theoretical equilibrium yield stays unchanged, but the rate becomes far too slow",
          "The reactor immediately switches direction and converts ammonia back into N₂ and H₂",
        ],
        answerIndex: 2,
        explanation:
          "A catalyst does not alter the equilibrium position, so the theoretical equilibrium yield at 450 °C and 200 atm stays identical. However, without the lower-Ea catalytic pathway, the rate at 450 °C is far too slow, so gas passes through before reaching equilibrium and hourly ammonia output collapses. A common trap is thinking removing a catalyst lowers the theoretical equilibrium yield.",
        difficulty: "core",
        hints: [
          "Separate theoretical equilibrium yield (set by T and P) from kinetic rate (affected by the catalyst).",
          "What happens to the speed at which equilibrium is reached when the catalyst stops working?",
        ],
        strategy: "Catalyst loss leaves equilibrium position unchanged but severely reduces production rate.",
        guideRef: "The Haber Process",
      },
      {
        id: "chem-rates-bm6-13",
        question:
          "In the Contact process step 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), operators pass an excess of air (oxygen) with the sulfur dioxide over the V₂O₅ catalyst. What is the main chemical benefit of using excess oxygen?",
        options: [
          "Higher O₂ concentration shifts equilibrium right to convert more SO₂ into SO₃ and raises rate",
          "Excess O₂ lowers the activation energy of the reaction more effectively than V₂O₅ alone",
          "Excess O₂ makes the forward reaction endothermic so 450 °C gives a 100% yield",
          "Excess O₂ raises the total pressure to 200 atm so fewer gas moles are favoured strongly",
        ],
        answerIndex: 0,
        explanation:
          "Increasing the concentration of reactant O₂ shifts the equilibrium away from O₂ (to the right) by Le Chatelier's principle, converting more SO₂ into SO₃, while also raising collision frequency. Air is cheap, making excess O₂ very economical. A common trap is claiming excess reactant lowers Ea or changes the sign of ΔH.",
        difficulty: "core",
        hints: [
          "Locate O₂(g) in 2SO₂(g) + O₂(g) ⇌ 2SO₃(g).",
          "Apply both Le Chatelier's principle (adding a reactant) and collision theory (higher concentration).",
        ],
        strategy: "Adding excess of a cheap reactant boosts both equilibrium conversion (Le Chatelier) and collision rate.",
        guideRef: "The Haber Process",
      },
      {
        id: "chem-rates-bm6-14",
        question:
          "For an unknown gaseous equilibrium A ⇌ B, experiments measure the equilibrium percentage of B:\n• At 100 atm: 300 °C → 45% B; 500 °C → 22% B.\n• At 400 °C: 50 atm → 28% B; 200 atm → 28% B.\nWhat can be deduced about the forward reaction?",
        options: [
          "Forward reaction is endothermic, and the right side has fewer moles of gas",
          "Forward reaction is exothermic, and both sides have equal moles of gas",
          "Forward reaction is exothermic, and the right side has more moles of gas",
          "Forward reaction is endothermic, and both sides have equal moles of gas",
        ],
        answerIndex: 1,
        explanation:
          "Raising temperature from 300 °C to 500 °C lowers %B from 45% to 22% (shift left in the endothermic direction), proving the forward reaction is exothermic. Quadrupling pressure from 50 atm to 200 atm leaves %B completely unchanged at 28%, proving both sides contain the exact same number of gas moles. A frequent trap is misreading falling yield at higher T as 'endothermic'.",
        difficulty: "challenge",
        hints: [
          "Look at the temperature row first: when T increases, does %B go up or down? Higher T always favours endothermic.",
          "Look at the pressure row second: when P quadruples, what happens to %B? What does 'no change' imply about gas moles?",
        ],
        strategy: "Deduce enthalpy sign from the T-vs-yield trend and gas-mole difference from the P-vs-yield trend.",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-15",
        question:
          "Ethanol is manufactured reversibly from ethene and steam: C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g), ΔH = −45 kJ/mol. Which single change increases the rate at which equilibrium is reached while DECREASING the equilibrium yield of ethanol?",
        options: [
          "Increasing the pressure at constant temperature",
          "Adding a suitable phosphoric acid catalyst",
          "Decreasing the temperature at constant pressure",
          "Increasing the temperature at constant pressure",
        ],
        answerIndex: 3,
        explanation:
          "Increasing temperature speeds up the reaction (higher kinetic energy, greater proportion ≥ Ea) while shifting this exothermic equilibrium (ΔH = −45 kJ/mol) to the left in the endothermic reverse direction, decreasing ethanol yield. Increasing pressure increases BOTH rate and yield (2 → 1 gas moles); a catalyst raises rate without changing yield; lowering temperature lowers rate while raising yield.",
        difficulty: "challenge",
        hints: [
          "Test each option on TWO criteria: (1) rate goes UP, and (2) yield of C₂H₅OH goes DOWN.",
          "Check gas moles (2 left → 1 right) to rule out pressure, and check ΔH (−45 kJ/mol) for temperature.",
        ],
        strategy: "Make a quick two-column mental check (Rate ↑/↓, Yield ↑/↓) for each proposed condition change.",
        guideRef: "Le Chatelier's Principle",
      },
      {
        id: "chem-rates-bm6-16",
        question:
          "In the Haber process (N₂ + 3H₂ ⇌ 2NH₃; Ar: N = 14, H = 1), 56 tonnes of N₂ reacts with excess H₂ in a single pass with a 20% yield. What mass of NH₃ is produced in that single pass?",
        options: [
          "6.8 tonnes",
          "11.2 tonnes",
          "13.6 tonnes",
          "68.0 tonnes",
        ],
        answerIndex: 2,
        explanation:
          "Mr(N₂) = 28 and Mr(NH₃) = 17. From N₂ → 2NH₃, 28 tonnes of N₂ would theoretically yield 2 × 17 = 34 tonnes of NH₃, so 56 tonnes of N₂ gives a theoretical maximum of 2 × 34 = 68.0 tonnes of NH₃. At 20% yield: 0.20 × 68.0 = 13.6 tonnes. Common traps are forgetting the factor of 2 in 2NH₃ (6.8 tonnes), taking 20% of 56 tonnes directly (11.2 tonnes), or stopping at 100% theoretical yield (68.0 tonnes).",
        difficulty: "challenge",
        hints: [
          "Calculate Mr(N₂) = 28 and Mr(NH₃) = 17, then find the theoretical mass of 2 mol NH₃ from 1 mol N₂.",
          "56 tonnes is twice 28 tonnes, so theoretical yield = 2 × (2 × 17) = 68 tonnes.",
          "Finally multiply the theoretical mass by 20% (0.20).",
        ],
        strategy: "Find 100% theoretical product mass from the balanced equation first, then apply the percentage yield.",
        guideRef: "The Haber Process",
      },
      {
        id: "chem-rates-bm6-17",
        question:
          "Two identical sealed flasks are kept at 400 °C for the equilibrium H₂(g) + I₂(g) ⇌ 2HI(g). Flask 1 starts with 1.0 mol H₂ and 1.0 mol I₂; Flask 2 starts with 2.0 mol HI. Once both reach dynamic equilibrium, what is true?",
        options: [
          "Both flasks contain the exact same equilibrium amounts of H₂, I₂, and HI",
          "Flask 1 contains more H₂ and I₂ because it started only from the reactants side",
          "Flask 2 contains 100% HI because hydrogen iodide cannot decompose in a closed flask",
          "Flask 2 reaches a higher pressure because it started with 2.0 mol of a single gas",
        ],
        answerIndex: 0,
        explanation:
          "Both flasks contain the exact same total numbers of H atoms (2.0 mol) and I atoms (2.0 mol) at the same temperature and volume. Because a reversible reaction can reach dynamic equilibrium from either direction, both flasks settle at the exact same equilibrium composition. A common trap is assuming the starting side permanently biases the final equilibrium amounts.",
        difficulty: "challenge",
        hints: [
          "Count the total moles of H atoms and I atoms placed into Flask 1 and into Flask 2.",
          "Remember that dynamic equilibrium can be approached from reactants, from products, or from a mixture.",
        ],
        strategy: "Same atom totals + same temperature & volume → identical dynamic equilibrium composition from either side.",
        guideRef: "Reversible Reactions & Dynamic Equilibrium",
      },
      {
        id: "chem-rates-bm6-18",
        question:
          "For the Haber process N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = −92 kJ/mol), an operator lowers the pressure from 200 atm to 50 atm AND raises the temperature from 450 °C to 550 °C. How does the equilibrium yield of ammonia change?",
        options: [
          "It definitely increases because both changes shift the equilibrium to the right",
          "It definitely decreases because both changes shift the equilibrium to the left",
          "It cannot be predicted because the pressure and temperature effects oppose each other",
          "It remains unchanged because the iron catalyst keeps the equilibrium yield constant",
        ],
        answerIndex: 1,
        explanation:
          "Lowering pressure shifts equilibrium toward MORE moles of gas — the left (4 mol vs 2 mol). Raising temperature shifts equilibrium in the ENDOTHERMIC direction — also the left (since forward ΔH = −92 kJ/mol is exothermic). Because both changes push left, ammonia yield definitely decreases. A common trap is thinking the two changes cancel out or that the catalyst holds yield constant.",
        difficulty: "challenge",
        hints: [
          "Find the shift direction for lowering pressure (4 gas moles left vs 2 gas moles right).",
          "Find the shift direction for raising temperature (forward reaction is exothermic).",
          "Do the two shifts reinforce each other or oppose each other?",
        ],
        strategy: "Analyse each disturbance independently; when both shift in the same direction, the overall yield change is unambiguous.",
        guideRef: "The Haber Process",
      },
      {
        id: "chem-rates-bm6-19",
        question:
          "Both the Haber process (N₂ + 3H₂ ⇌ 2NH₃) and the Contact process (2SO₂ + O₂ ⇌ 2SO₃) operate near 450 °C with a catalyst, yet the Haber process uses ~200 atm while the Contact process uses only ~1–2 atm. What best explains this difference?",
        options: [
          "Pressure does not shift the Contact equilibrium because SO₃ is formed as a liquid",
          "In the Contact process, higher pressure would shift equilibrium left and lower the yield",
          "The vanadium(V) oxide catalyst breaks down rapidly if pressure exceeds 5 atm",
          "Contact yield is already ~98% at 1–2 atm, whereas Haber yield would be too low without 200 atm",
        ],
        answerIndex: 3,
        explanation:
          "In both reactions, higher pressure favours products (4 → 2 and 3 → 2 moles of gas). However, at 450 °C and 1–2 atm the Contact process already achieves ~98% yield of SO₃, so expensive high-pressure plant is unnecessary, whereas Haber ammonia yield at low pressure would be far too tiny to be viable. A common trap is thinking pressure has no effect or an opposite effect in the Contact process.",
        difficulty: "challenge",
        hints: [
          "Does high pressure favour products in the Contact process too? Check 3 mol → 2 mol gas.",
          "Recall the equilibrium percentage yield of SO₃ at ~450 °C and 1–2 atm from the guide.",
        ],
        strategy: "Compare industrial pressure choices by balancing marginal yield gain against high-pressure plant cost.",
        guideRef: "The Haber Process",
      },
      {
        id: "chem-rates-bm6-20",
        question:
          "For an exothermic reversible reaction with ΔH = −92 kJ/mol, the uncatalysed forward activation energy is 140 kJ/mol. A catalyst lowers the transition-state peak by 50 kJ/mol. What are the catalysed forward and reverse activation energies?",
        options: [
          "Forward Ea = 90 kJ/mol; reverse Ea = 90 kJ/mol",
          "Forward Ea = 90 kJ/mol; reverse Ea = 140 kJ/mol",
          "Forward Ea = 90 kJ/mol; reverse Ea = 182 kJ/mol",
          "Forward Ea = 140 kJ/mol; reverse Ea = 182 kJ/mol",
        ],
        answerIndex: 2,
        explanation:
          "Because the forward reaction is exothermic (ΔH = −92 kJ/mol), products sit 92 kJ/mol BELOW reactants, so the uncatalysed reverse barrier is 140 + 92 = 232 kJ/mol. Lowering the energy peak by 50 kJ/mol reduces BOTH barriers by 50 kJ/mol: catalysed forward Ea = 140 − 50 = 90 kJ/mol and catalysed reverse Ea = 232 − 50 = 182 kJ/mol (still differing by 92 kJ/mol). A frequent trap is thinking forward and reverse Ea become equal or forgetting to add |ΔH| for the reverse barrier.",
        difficulty: "challenge",
        hints: [
          "Sketch an exothermic profile: products sit 92 kJ/mol below reactants, and the uncatalysed peak sits 140 kJ/mol above reactants.",
          "Uncatalysed reverse Ea = distance from products up to peak = 140 + 92 = 232 kJ/mol.",
          "Subtract 50 kJ/mol from BOTH the forward and reverse activation energies.",
        ],
        strategy: "For an exothermic reaction, reverse Ea = forward Ea + |ΔH|; a catalyst reduces both by the exact same drop.",
        guideRef: "Collision Theory: Why Reactions Happen",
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
