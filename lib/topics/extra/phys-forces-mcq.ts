import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-forces-bm1-11",
    question: "Which group contains ONLY contact forces?",
    options: [
      "Friction, tension and normal contact force",
      "Electrostatic force, friction and tension",
      "Magnetic force, upthrust and air resistance",
      "Gravitational force, upthrust and friction",
    ],
    answerIndex: 0,
    explanation:
      "Friction, tension (in ropes or springs) and the normal reaction force all require physical contact between objects, so they are all contact forces. A common trap is classifying magnetic or electrostatic forces as contact forces because magnets or charged rods can touch, even though both act at a distance through fields.",
    difficulty: "warmup",
    hints: [
      "Recall the three non-contact (field) forces: gravitational, electrostatic and magnetic.",
      "Eliminate any list that includes a force able to act across empty space without touching.",
    ],
    strategy: "Filter out the three field forces (gravity, electrostatic, magnetic) to isolate contact forces",
    guideRef: "What Is a Force?",
  },
  {
    id: "phys-forces-bm1-12",
    question:
      "Which row correctly classifies force, mass and weight as scalar or vector quantities?",
    options: [
      "Force: scalar; mass: vector; weight: scalar",
      "Force: vector; mass: vector; weight: scalar",
      "Force: scalar; mass: scalar; weight: vector",
      "Force: vector; mass: scalar; weight: vector",
    ],
    answerIndex: 3,
    explanation:
      "Force has both magnitude and direction, so it is a vector; weight is the gravitational force on a mass and acts downwards, so weight is also a vector; mass is simply the amount of matter and has no direction, making it a scalar. Students often misclassify weight as a scalar because everyday speech confuses weight with mass.",
    difficulty: "warmup",
    hints: [
      "A vector quantity has both magnitude (size) and direction.",
      "Remember that weight is a type of force (gravitational pull), whereas mass is an amount of matter.",
    ],
    strategy: "All forces—including weight—are vectors; mass is a scalar",
    guideRef: "What Is a Force?",
  },
  {
    id: "phys-forces-bm1-13",
    question:
      "Two tugboats pull a barge horizontally with perpendicular forces of 600 N east and 800 N north. What is the magnitude of the resultant force on the barge?",
    options: ["200 N", "700 N", "1000 N", "1400 N"],
    answerIndex: 2,
    explanation:
      "For two perpendicular forces, combine them using Pythagoras' theorem: resultant = √(600² + 800²) = √(360 000 + 640 000) = √1 000 000 = 1000 N. A very common mistake is simply adding the two forces as if they acted along the same line (600 + 800 = 1400 N) or subtracting them (200 N).",
    difficulty: "core",
    hints: [
      "Because east and north are at 90°, the two forces form the perpendicular sides of a right-angled triangle.",
      "Use resultant = √(F₁² + F₂²) with F₁ = 600 N and F₂ = 800 N.",
    ],
    strategy: "Combine perpendicular forces with Pythagoras: √(F₁² + F₂²)",
    guideRef: "What Is a Force?",
  },
  {
    id: "phys-forces-bm1-14",
    question:
      "A small boat experiences a wind force of 5.0 N east and a water-current force of 5.0 N north. What are the magnitude and direction of the resultant force?",
    options: [
      "10.0 N at 45° north of east",
      "7.1 N at 45° north of east",
      "7.1 N at 30° north of east",
      "5.0 N at 45° north of east",
    ],
    answerIndex: 1,
    explanation:
      "The magnitude is √(5.0² + 5.0²) = √50 ≈ 7.1 N, and the direction is tan⁻¹(5.0 / 5.0) = tan⁻¹(1) = 45° north of east. Students frequently identify the 45° symmetry correctly but mistakenly add 5.0 + 5.0 to write 10.0 N instead of taking the Pythagorean diagonal.",
    difficulty: "core",
    hints: [
      "Apply resultant = √(F₁² + F₂²) for the magnitude of the diagonal.",
      "Find the angle using tan θ = (north force) / (east force).",
    ],
    strategy: "Use Pythagoras for magnitude and tan⁻¹(F₂/F₁) for direction of perpendicular forces",
    guideRef: "What Is a Force?",
  },
  {
    id: "phys-forces-bm1-15",
    question:
      "A loose parcel rests on the smooth floor of a bus travelling steadily at 15 m/s. When the bus brakes sharply, the parcel slides forwards relative to the bus. Which explanation is correct?",
    options: [
      "A forward braking force pushes the parcel towards the front of the bus",
      "The parcel's mass increases suddenly while the bus is decelerating",
      "Air inside the bus pushes the parcel forwards as the brakes engage",
      "The parcel's inertia tends to keep it moving forwards at constant velocity",
    ],
    answerIndex: 3,
    explanation:
      "By Newton's first law (the law of inertia), an object continues moving at constant velocity in a straight line unless a resultant force acts on it; when the smooth floor provides very little backward friction, the parcel keeps moving forwards at 15 m/s while the bus slows down beneath it. The classic misconception is inventing a forward pushing force acting on the parcel.",
    difficulty: "core",
    hints: [
      "Think about what Newton's first law says happens to a moving object with nearly zero horizontal force on it.",
      "Ask whether the parcel actually speeds up relative to the road, or whether the bus slows down underneath it.",
    ],
    strategy: "Apply Newton's first law (inertia): no backward force means constant forward velocity",
    guideRef: "Newton's Laws of Motion",
  },
  {
    id: "phys-forces-bm1-16",
    question:
      "A planetary rover has a mass of 180 kg. On the surface of Mars, its weight is measured to be 666 N. What is the gravitational field strength on Mars?",
    options: ["3.7 N/kg", "0.27 N/kg", "6.7 N/kg", "10.0 N/kg"],
    answerIndex: 0,
    explanation:
      "Rearranging W = mg gives g = W / m = 666 / 180 = 3.7 N/kg. Common mistakes include inverting the fraction to compute m / W = 0.27 N/kg, or assuming gravitational field strength is always 10 N/kg regardless of the planet.",
    difficulty: "core",
    hints: [
      "Start with W = mg and rearrange to make g the subject.",
      "Divide the weight in newtons (666 N) by the mass in kilograms (180 kg).",
    ],
    strategy: "Rearrange W = mg to g = W / m and check that units are N/kg",
    guideRef: "Newton's Laws of Motion",
  },
  {
    id: "phys-forces-bm1-17",
    question:
      "A 900 kg van travelling at 18 m/s decelerates uniformly to 6.0 m/s in 4.0 s along a straight level road. What is the magnitude of the resultant braking force on the van?",
    options: ["1350 N", "4050 N", "2700 N", "10 800 N"],
    answerIndex: 2,
    explanation:
      "First calculate the magnitude of deceleration: a = (18 − 6.0) / 4.0 = 12 / 4.0 = 3.0 m/s². Then apply Newton's second law: F = ma = 900 × 3.0 = 2700 N. Frequent errors are using the initial speed 18 m/s instead of the speed change 12 m/s (giving 4050 N) or forgetting to divide by 4.0 s (giving 10 800 N).",
    difficulty: "core",
    hints: [
      "Find the change in velocity first: Δv = 18 − 6.0 m/s.",
      "Divide Δv by the time (4.0 s) to get acceleration, then multiply by the mass (900 kg).",
    ],
    strategy: "Find a = Δv / t first, then substitute into F = ma",
    guideRef: "Newton's Laws of Motion",
  },
  {
    id: "phys-forces-bm1-18",
    question:
      "A swimmer pushes backwards on the water with a force of 85 N, and the water pushes forwards on the swimmer with an equal force of 85 N. Why do these two forces NOT cancel each other out?",
    options: [
      "The water's forward force is actually slightly larger than the swimmer's push",
      "The swimmer's push finishes before the water starts pushing back forwards",
      "Drag between the swimmer and the water removes the backward force first",
      "The two forces act on different objects, so only one acts on the swimmer",
    ],
    answerIndex: 3,
    explanation:
      "Newton's third law action–reaction pairs always act on two different objects: the backward 85 N force acts on the water, while the forward 85 N force acts on the swimmer. Because forces can only cancel when they act on the same object, the swimmer accelerates forwards. Students often wrongly claim the forward force must be larger than the backward push.",
    difficulty: "challenge",
    hints: [
      "Forces can only cancel out to give zero resultant if they act on the exact same body.",
      "Identify which object each 85 N force acts ON: one acts on the water, one acts on the swimmer.",
    ],
    strategy: "Check which body each force acts on—N3L pairs act on different objects so never cancel",
    guideRef: "Newton's Laws of Motion",
  },
  {
    id: "phys-forces-bm1-19",
    question:
      "A locomotive pulls two coupled identical carriages of mass 4000 kg each along a level track with negligible friction. If the locomotive exerts a forward tension of 6000 N on the first carriage, what is the acceleration of the two-carriage pair?",
    options: ["0.50 m/s²", "0.75 m/s²", "1.33 m/s²", "1.50 m/s²"],
    answerIndex: 1,
    explanation:
      "The 6000 N forward tension accelerates both carriages together, so the total mass being pulled is 4000 + 4000 = 8000 kg. Using Newton's second law, a = F / m = 6000 / 8000 = 0.75 m/s². A classic trap is dividing 6000 N by the mass of only the first carriage (4000 kg) to get 1.50 m/s².",
    difficulty: "challenge",
    hints: [
      "Treat both coupled carriages as a single combined system moving with the same acceleration.",
      "Add the masses of both carriages before using a = F / m.",
    ],
    strategy: "For coupled objects moving together, use the total combined mass in F = ma",
    guideRef: "Newton's Laws of Motion",
  },
  {
    id: "phys-forces-bm1-20",
    question:
      "A drone of weight 14 N experiences an upward lift of 20 N, a forward thrust of 15 N and a backward air resistance of 7.0 N. What is the magnitude of the overall resultant force on the drone?",
    options: ["10 N", "14 N", "25 N", "2.0 N"],
    answerIndex: 0,
    explanation:
      "First find the net force along each axis: vertical resultant = 20 − 14 = 6.0 N upward, and horizontal resultant = 15 − 7.0 = 8.0 N forward. Combine these two perpendicular resultants with Pythagoras: √(6.0² + 8.0²) = √(36 + 64) = √100 = 10 N. Common traps are adding 6 + 8 linearly to get 14 N, or forgetting weight and drag to compute √(20² + 15²) = 25 N.",
    difficulty: "challenge",
    hints: [
      "Resolve the four forces into a single vertical resultant and a single horizontal resultant.",
      "Vertical resultant = 20 − 14 = 6.0 N; horizontal resultant = 15 − 7.0 = 8.0 N.",
      "Combine the perpendicular vertical and horizontal resultants using Pythagoras.",
    ],
    strategy: "Subtract opposite forces along each axis first, then combine perpendicular resultants with Pythagoras",
    guideRef: "What Is a Force?",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-forces-bm2-11",
    question:
      "On a force–extension graph (force on the vertical axis, extension on the horizontal axis), spring P produces a steeper straight line through the origin than spring Q. What does this show about spring P?",
    options: [
      "Spring P has a smaller spring constant and stretches more per newton",
      "Spring P has a larger spring constant and is stiffer than spring Q",
      "Spring P has already exceeded its elastic limit at zero applied force",
      "Spring P stores less elastic energy for the same extension than spring Q",
    ],
    answerIndex: 1,
    explanation:
      "The gradient of a force–extension graph equals F / x = k, the spring constant. A steeper straight line means a larger gradient, so spring P has a larger spring constant k and is stiffer (needs more force per metre of extension). Students often confuse this with an extension–force graph and mistakenly think steeper means stretchier.",
    difficulty: "warmup",
    hints: [
      "Check which quantity is on the y-axis (force) and which is on the x-axis (extension).",
      "Gradient = rise / run = F / x. Compare this with Hooke's law, F = kx.",
    ],
    strategy: "On an F–x graph, gradient = k (stiffness): steeper line = stiffer spring",
    guideRef: "Hooke's Law and Force–Extension Graphs",
  },
  {
    id: "phys-forces-bm2-12",
    question:
      "A heavy load is hung on a steel spring, stretching it beyond its elastic limit. What happens when the load is completely removed?",
    options: [
      "The spring snaps back to a length shorter than its original unstretched length",
      "The spring returns smoothly to its exact original unstretched length",
      "The spring remains permanently extended and does not return to its original length",
      "The spring's spring constant becomes infinite so it can never be stretched again",
    ],
    answerIndex: 2,
    explanation:
      "Once a spring is stretched beyond its elastic limit, it suffers permanent (inelastic) deformation and no longer returns to its original unstretched length when the force is removed. A common student mistake is assuming that all metal springs always spring fully back to their original length once unloaded.",
    difficulty: "warmup",
    hints: [
      "Think about what the term 'elastic limit' defines for a stretched spring.",
      "Past the elastic limit, the F–x graph curves and deformation is no longer reversible.",
    ],
    strategy: "Beyond the elastic limit = permanent deformation (does not return to original length)",
    guideRef: "Hooke's Law and Force–Extension Graphs",
  },
  {
    id: "phys-forces-bm2-13",
    question:
      "An unstretched spring has a natural length of 15.0 cm. When a force of 12 N is applied, its total length becomes 21.0 cm (within the limit of proportionality). What is its spring constant?",
    options: ["200 N/m", "80 N/m", "57 N/m", "2.0 N/m"],
    answerIndex: 0,
    explanation:
      "Extension x = new length − natural length = 21.0 − 15.0 = 6.0 cm = 0.060 m. Applying Hooke's law gives k = F / x = 12 / 0.060 = 200 N/m. The two classic exam traps are dividing by total length 0.21 m (giving 57 N/m) instead of extension, or forgetting to convert centimetres to metres (giving 2.0 N/m).",
    difficulty: "core",
    hints: [
      "Hooke's law uses extension, not total length: subtract 15.0 cm from 21.0 cm.",
      "Convert the extension from centimetres to metres before calculating k = F / x.",
    ],
    strategy: "Always compute extension = stretched length − natural length and convert cm → m",
    guideRef: "Hooke's Law and Force–Extension Graphs",
  },
  {
    id: "phys-forces-bm2-14",
    question:
      "A bungee cord obeys Hooke's law up to an applied force of 36 N, where its extension is 0.15 m. How much elastic potential energy is stored in the cord at this extension?",
    options: ["0.41 J", "5.4 J", "240 J", "2.7 J"],
    answerIndex: 3,
    explanation:
      "Elastic potential energy equals the area under the straight-line F–x graph—a triangle of base x and height F: E = ½Fx = ½ × 36 × 0.15 = 2.7 J (equivalently k = 36 / 0.15 = 240 N/m, and ½kx² = ½ × 240 × 0.15² = 2.7 J). Students frequently forget the factor of ½ and calculate the rectangular area 36 × 0.15 = 5.4 J, or stop at k = 240.",
    difficulty: "core",
    hints: [
      "Elastic potential energy is the area under the force–extension graph.",
      "For a straight line through the origin, that area is a triangle: ½ × force × extension.",
    ],
    strategy: "Use area under F–x triangle: E = ½Fx (equivalent to ½kx²)",
    guideRef: "Hooke's Law and Force–Extension Graphs",
  },
  {
    id: "phys-forces-bm2-15",
    question:
      "A small steel ball is released from rest at the surface of a tall cylinder of oil. As the ball speeds up during its fall before reaching terminal velocity, how do the drag force and acceleration change?",
    options: [
      "Drag decreases and acceleration increases",
      "Drag increases and acceleration decreases",
      "Drag stays constant and acceleration stays constant",
      "Drag increases and acceleration increases",
    ],
    answerIndex: 1,
    explanation:
      "Fluid drag increases as speed increases. Since weight is constant while upward drag grows, the downward resultant force (weight − drag) shrinks, so by F = ma the ball's acceleration decreases towards zero even while it is still speeding up. Students commonly confuse 'still speeding up' with 'acceleration is increasing'.",
    difficulty: "core",
    hints: [
      "Recall how drag (fluid resistance) depends on an object's speed.",
      "As upward drag grows while downward weight stays fixed, what happens to the resultant force (W − drag)?",
    ],
    strategy: "Speed up → drag up → resultant (W − drag) down → acceleration down towards zero",
    guideRef: "Newton's Laws of Motion",
  },
  {
    id: "phys-forces-bm2-16",
    question:
      "A 60 kg skydiver falls through the air before reaching terminal velocity. At a particular instant, the upward air resistance acting on her is 240 N. What is her downward acceleration at this instant? (g = 10 N/kg)",
    options: ["4.0 m/s²", "10.0 m/s²", "6.0 m/s²", "14.0 m/s²"],
    answerIndex: 2,
    explanation:
      "Her weight is W = mg = 60 × 10 = 600 N downwards. The downward resultant force is 600 − 240 = 360 N, so her acceleration is a = F / m = 360 / 60 = 6.0 m/s². Common traps are dividing only the air resistance by mass (240 / 60 = 4.0 m/s²) or adding drag and weight (840 / 60 = 14.0 m/s²).",
    difficulty: "core",
    hints: [
      "Calculate the skydiver's downward weight first using W = mg.",
      "Subtract the upward air resistance (240 N) from weight to get the resultant force, then divide by 60 kg.",
    ],
    strategy: "Draw vertical forces: resultant = W − drag, then a = resultant / m",
    guideRef: "Newton's Laws of Motion",
  },
  {
    id: "phys-forces-bm2-17",
    question:
      "A vertical spring with spring constant 250 N/m obeys Hooke's law. What mass must be hung from it to produce an extension of 8.0 cm? (g = 10 N/kg)",
    options: ["2.0 kg", "20 kg", "0.20 kg", "200 kg"],
    answerIndex: 0,
    explanation:
      "Convert 8.0 cm to 0.080 m, then find the weight needed: F = kx = 250 × 0.080 = 20 N. Since W = mg, the mass is m = W / g = 20 / 10 = 2.0 kg. Students often forget to divide by g = 10 N/kg and write 20 kg (confusing weight with mass), or forget to convert cm to m (giving 200 kg).",
    difficulty: "core",
    hints: [
      "Convert 8.0 cm to metres and use F = kx to find the stretching force (weight) in newtons.",
      "Convert the weight in newtons to mass in kilograms using m = W / g.",
    ],
    strategy: "Two-step bridge: F = kx (with x in m), then m = W / g",
    guideRef: "Hooke's Law and Force–Extension Graphs",
  },
  {
    id: "phys-forces-bm2-18",
    question:
      "Two identical springs, each of spring constant 150 N/m, are hung side by side (in parallel) to support a horizontal bar carrying a 15 N load shared equally between them. What is the extension of the pair?",
    options: ["0.025 m", "0.050 m", "0.10 m", "0.20 m"],
    answerIndex: 1,
    explanation:
      "Because the two identical springs share the 15 N load equally in parallel, each spring supports 7.5 N. Each spring therefore extends by x = F / k = 7.5 / 150 = 0.050 m (equivalently, parallel springs double the stiffness to 300 N/m, giving 15 / 300 = 0.050 m). Students often confuse parallel with series (0.20 m) or treat the pair as one single spring (0.10 m).",
    difficulty: "challenge",
    hints: [
      "When two identical springs hang side by side in parallel, how much of the 15 N load does each spring carry?",
      "Apply x = F / k to a single spring carrying half the total load.",
    ],
    strategy: "In parallel, identical springs split the load equally (effective k doubles, extension halves)",
    guideRef: "Hooke's Law and Force–Extension Graphs",
  },
  {
    id: "phys-forces-bm2-19",
    question:
      "A catapult spring of spring constant 400 N/m obeys Hooke's law. What extension is required to store 18 J of elastic potential energy?",
    options: ["0.09 m", "0.21 m", "0.60 m", "0.30 m"],
    answerIndex: 3,
    explanation:
      "Substitute into E = ½kx²: 18 = ½ × 400 × x² = 200x², so x² = 18 / 200 = 0.09, and x = √0.09 = 0.30 m. The most frequent errors are forgetting to take the square root of 0.09 (choosing 0.09 m) or omitting the factor of ½ to compute √(18 / 400) ≈ 0.21 m.",
    difficulty: "challenge",
    hints: [
      "Start from E = ½kx² and simplify ½ × 400 first.",
      "Solve for x² = 18 / 200 = 0.09, then remember to take the square root.",
    ],
    strategy: "Rearrange E = ½kx² to x = √(2E / k)—never skip the square root",
    guideRef: "Hooke's Law and Force–Extension Graphs",
  },
  {
    id: "phys-forces-bm2-20",
    question:
      "Two spheres of the exact same size and shape—one hollow plastic (0.05 kg) and one solid lead (0.50 kg)—are dropped simultaneously from a high tower in air. Which statement about their fall is correct?",
    options: [
      "The lead sphere has a larger initial acceleration and a lower terminal velocity",
      "Both spheres reach the same terminal velocity because drag depends only on size",
      "Both start with the same downward acceleration g, but the lead sphere reaches a higher terminal velocity",
      "The plastic sphere accelerates faster at the start because it has much less inertia",
    ],
    answerIndex: 2,
    explanation:
      "At release (speed = 0), drag is zero for both, so a = W / m = mg / m = g for both spheres regardless of mass. However, at terminal velocity drag must equal weight; because the lead sphere has 10 times the weight for the same size, it must fall faster before air resistance grows large enough to balance its weight, giving it a higher terminal velocity. Students commonly think either heavier objects accelerate faster initially or identical sizes share the same terminal velocity.",
    difficulty: "challenge",
    hints: [
      "At the instant of release, air resistance is zero—calculate a = mg / m for each sphere.",
      "At terminal velocity, drag = weight. Which sphere needs a greater speed to generate enough drag to balance its weight?",
    ],
    strategy: "Compare two moments separately: initial release (drag = 0 → a = g) vs terminal velocity (drag = W)",
    guideRef: "Newton's Laws of Motion",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-forces-bm3-11",
    question:
      "A mechanic pushes a spanner straight along its handle, directly towards the centre of the bolt, with a force of 50 N. What turning moment does this produce about the bolt?",
    options: [
      "50 N m, because the full force acts directly on the bolt",
      "25 N m, because half the force creates a turning effect",
      "0 N m, because the line of action passes through the pivot",
      "100 N m, because pushing straight doubles the leverage",
    ],
    answerIndex: 2,
    explanation:
      "Moment = force × perpendicular distance from the line of action of the force to the pivot. Pushing straight towards the bolt means the line of action passes directly through the pivot, so the perpendicular distance is 0 m and the moment is 50 × 0 = 0 N m. Students often forget that 'perpendicular distance' is essential and assume any force on a lever turns it.",
    difficulty: "warmup",
    hints: [
      "Trace the line of action of the 50 N force—where does it pass relative to the bolt (pivot)?",
      "What is the perpendicular distance from a point to a line passing straight through that point?",
    ],
    strategy: "Line of action through the pivot → perpendicular distance = 0 → moment = 0 N m",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-12",
    question:
      "A solid wooden block standing on a flat bench is tilted slowly onto one bottom edge. At what exact point will the block topple over on its own when released?",
    options: [
      "When a vertical line through its centre of mass falls outside its base",
      "When its centre of mass rises to the same height as its top corner",
      "When its weight becomes smaller than the reaction force from the bench",
      "When a vertical line through its centre of mass stays inside its base",
    ],
    answerIndex: 0,
    explanation:
      "An object remains stable and falls back onto its base as long as a vertical line through its centre of mass passes inside the base area; once tilted past the point where that vertical line falls outside the base edge, the block's weight creates a turning moment that topples it over. A common misconception is thinking any tilt at all causes an object to topple.",
    difficulty: "warmup",
    hints: [
      "Think about the direction of the turning moment caused by the block's weight about the tilted edge.",
      "Recall the stability rule linking a vertical line from the centre of mass and the base area.",
    ],
    strategy: "Plumb-line test for stability: inside base → returns; outside base → topples",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-13",
    question:
      "A light horizontal beam is pivoted at its centre. On the left, a 10 N weight hangs 0.40 m from the pivot and a 20 N weight hangs 0.50 m from the pivot. A single 35 N weight balances them on the right. How far from the pivot is the 35 N weight?",
    options: ["0.11 m", "0.29 m", "0.77 m", "0.40 m"],
    answerIndex: 3,
    explanation:
      "Total anticlockwise moment = (10 × 0.40) + (20 × 0.50) = 4.0 + 10.0 = 14.0 N m. By the principle of moments, clockwise moment = 35 × d = 14.0 N m, giving d = 14.0 / 35 = 0.40 m. A classic exam error is adding the forces (30 N) and distances (0.90 m) separately before multiplying (27 / 35 = 0.77 m).",
    difficulty: "core",
    hints: [
      "Calculate the moment of each weight on the left side separately, then add them.",
      "Total ACW moment = 4.0 + 10.0 = 14.0 N m.",
      "Set 35 × d = 14.0 and solve for d.",
    ],
    strategy: "Compute each force's moment individually before summing moments on the same side",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-14",
    question:
      "A light horizontal lever is pivoted at its centre. A 15 N downward force acts 0.60 m to the left of the pivot, and a 25 N downward force acts 0.40 m to the right of the pivot. What is the resultant moment about the pivot?",
    options: [
      "1.0 N m anticlockwise",
      "1.0 N m clockwise",
      "19.0 N m clockwise",
      "10.0 N m anticlockwise",
    ],
    answerIndex: 1,
    explanation:
      "Anticlockwise moment = 15 × 0.60 = 9.0 N m; clockwise moment = 25 × 0.40 = 10.0 N m. Because the clockwise moment is larger, the resultant moment is 10.0 − 9.0 = 1.0 N m clockwise. Students frequently add opposing moments instead of subtracting (giving 19.0 N m) or assign the wrong rotation direction.",
    difficulty: "core",
    hints: [
      "Calculate the anticlockwise moment on the left and the clockwise moment on the right.",
      "Subtract the smaller moment from the larger one; the lever turns in the direction of the larger moment.",
    ],
    strategy: "Opposing moments subtract; net direction follows the larger moment",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-15",
    question:
      "A gardener lifts a wheelbarrow carrying a 300 N load whose centre of mass is 0.40 m horizontally from the wheel axle (pivot). She pulls vertically upwards on the handles 1.20 m from the axle. Ignoring the wheelbarrow's weight, what upward force is needed?",
    options: ["100 N", "150 N", "300 N", "900 N"],
    answerIndex: 0,
    explanation:
      "The downward load produces a moment of 300 × 0.40 = 120 N m about the axle. The upward effort at the handles produces an opposing moment of F × 1.20 = 120 N m, so F = 120 / 1.20 = 100 N. A very common trap is measuring the handle's distance from the load (0.80 m, giving 150 N) instead of from the pivot (1.20 m).",
    difficulty: "core",
    hints: [
      "Measure EVERY distance from the pivot—here, the wheel axle.",
      "Set effort moment (F × 1.20) equal to load moment (300 × 0.40).",
    ],
    strategy: "Always measure both lever arms directly from the pivot (the wheel axle)",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-16",
    question:
      "Four laboratory glass flasks of the same total mass rest on a flat bench. Which flask has the greatest stability against being knocked over?",
    options: [
      "A tall, narrow cylinder filled almost to the rim with water",
      "A wide-based conical flask filled to the narrow neck with water",
      "A tall, narrow cylinder with a heavy metal ring fixed at its rim",
      "A wide-based conical flask with a thick, heavy glass base",
    ],
    answerIndex: 3,
    explanation:
      "Maximum stability comes from combining a wide base area with a low centre of mass. A wide-based conical flask with a thick, heavy glass base puts most of its mass near the bottom while keeping the base wide, so it can tilt through a large angle before toppling. Students sometimes think filling a flask to the top makes it steadier, forgetting that mass high up raises the centre of mass.",
    difficulty: "core",
    hints: [
      "Recall the two design features that give high stability: wide base and low centre of mass.",
      "Compare where the heaviest part of each flask sits—near the bottom or near the top.",
    ],
    strategy: "Most stable = widest base + lowest centre of mass",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-17",
    question:
      "A uniform beam of weight 50 N rests horizontally in equilibrium on a single central pivot. A 30 N weight hangs on the left side and a 20 N weight hangs on the right side so that the beam balances. What upward force does the pivot exert on the beam?",
    options: ["0 N", "50 N", "100 N", "10 N"],
    answerIndex: 2,
    explanation:
      "For an object in equilibrium, there must be zero resultant force as well as zero resultant moment. Total downward force = beam weight (50 N) + 30 N + 20 N = 100 N, so the pivot must exert an upward reaction force of 100 N. Common traps are forgetting the beam's own 50 N weight (giving 50 N) or confusing zero resultant force with zero reaction force (0 N).",
    difficulty: "core",
    hints: [
      "A balanced beam does not fall downwards, so total upward force must equal total downward force.",
      "Include ALL three downward weights: the beam itself plus both hanging weights.",
    ],
    strategy: "Equilibrium requires both balanced moments AND total upward force = total downward force",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-18",
    question:
      "A uniform steel bridge girder of length 5.0 m and weight 400 N rests horizontally across two piers, X at the left end and Y at the right end. A 600 N generator sits 1.0 m from pier X. What upward force does pier Y exert on the girder?",
    options: ["320 N", "120 N", "500 N", "680 N"],
    answerIndex: 0,
    explanation:
      "Take moments about pier X (eliminating the unknown force at X). Clockwise moments about X = girder weight (400 × 2.5 = 1000 N m) + generator (600 × 1.0 = 600 N m) = 1600 N m. Anticlockwise moment from pier Y = F_Y × 5.0, so F_Y = 1600 / 5.0 = 320 N. Frequent mistakes include splitting the 1000 N total equally (500 N), ignoring the girder's own weight (120 N), or finding the force at pier X instead (680 N).",
    difficulty: "challenge",
    hints: [
      "Take moments about pier X so that pier X's upward force produces zero moment.",
      "The uniform girder's 400 N weight acts at its midpoint, 2.5 m from pier X.",
      "Balance total clockwise moment (400 × 2.5 + 600 × 1.0) against F_Y × 5.0.",
    ],
    strategy: "Take moments about the OTHER pier (X) to solve directly for the upward force at Y",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-19",
    question:
      "A uniform metre rule has a weight of 1.2 N acting at the 50 cm mark. A 0.40 N weight is hung at the 10 cm mark. At which centimetre mark must a pivot be placed for the rule to balance horizontally?",
    options: ["20 cm", "40 cm", "30 cm", "35 cm"],
    answerIndex: 1,
    explanation:
      "Let the pivot sit at mark x cm between 10 cm and 50 cm. Setting anticlockwise moment equal to clockwise moment gives 0.40(x − 10) = 1.2(50 − x) → 0.4x − 4 = 60 − 1.2x → 1.6x = 64 → x = 40 cm (check: 0.40 × 30 = 12 N cm and 1.2 × 10 = 12 N cm). Students commonly place the pivot midway between 10 cm and 50 cm (30 cm) or closer to the lighter weight (20 cm).",
    difficulty: "challenge",
    hints: [
      "The pivot must lie between 10 cm and 50 cm, and closer to the heavier 1.2 N weight.",
      "Call the pivot mark x cm: distances from the pivot are (x − 10) and (50 − x).",
      "Solve 0.40(x − 10) = 1.2(50 − x).",
    ],
    strategy: "Set up distances from the unknown pivot mark x, then equate CW and ACW moments",
    guideRef: "Moments and Stability",
  },
  {
    id: "phys-forces-bm3-20",
    question:
      "A uniform 6.0 m scaffold plank of weight 300 N rests on two trestles: trestle X at the left end (0 m) and trestle Y at 4.0 m from the left end, leaving a 2.0 m overhang on the right. What maximum weight can stand at the far right end (6.0 m) before the plank starts to tip about trestle Y?",
    options: ["300 N", "450 N", "600 N", "150 N"],
    answerIndex: 3,
    explanation:
      "At the tipping threshold, the plank just lifts off trestle X (reaction at X = 0) and pivots about trestle Y (at 4.0 m). The plank's 300 N weight acts at its midpoint (3.0 m), which is 1.0 m left of Y, giving a restoring anticlockwise moment of 300 × 1.0 = 300 N m. The load at 6.0 m is 2.0 m right of Y, so W × 2.0 = 300 → W = 150 N. Measuring the plank's centre of mass from X instead of Y (3.0 m) wrongly gives 450 N.",
    difficulty: "challenge",
    hints: [
      "Just as tipping begins, the left end lifts off trestle X, so trestle Y (at 4.0 m) is the pivot.",
      "Find the distance from the plank's centre (3.0 m) to trestle Y (4.0 m): that is 1.0 m.",
      "Balance 300 × 1.0 against W × 2.0.",
    ],
    strategy: "At the tipping limit, pivot is the outer support Y and force at X drops to zero",
    guideRef: "Moments and Stability",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-forces-bm4-11",
    question:
      "A car tyre pressure gauge reads 240 kPa. What is this pressure expressed in newtons per square metre (N/m²)?",
    options: ["240 000 N/m²", "2400 N/m²", "24 000 N/m²", "0.24 N/m²"],
    answerIndex: 0,
    explanation:
      "The prefix kilo- (k) means 1000, and 1 Pa = 1 N/m², so 240 kPa = 240 × 1000 = 240 000 Pa = 240 000 N/m². Students often slip a factor of 10 (writing 24 000 N/m²) or divide by 1000 instead of multiplying (writing 0.24 N/m²).",
    difficulty: "warmup",
    hints: [
      "Recall that 1 Pa is identical to 1 N/m².",
      "Multiply kilopascals by 1000 to convert to pascals.",
    ],
    strategy: "1 kPa = 1000 Pa = 1000 N/m²",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-12",
    question:
      "Three open containers—a narrow test tube, a wide cylindrical tank and a flared funnel—are filled with pure water to the exact same vertical depth of 0.40 m. How does the water pressure at the base of the three containers compare?",
    options: [
      "It is greatest in the wide tank because it holds the greatest total weight of water",
      "It is the same in all three because water pressure depends only on density, g and depth",
      "It is greatest in the narrow test tube because the water sits over a tiny base area",
      "It is greatest in the flared funnel because the wider surface collects more air pressure",
    ],
    answerIndex: 1,
    explanation:
      "Liquid pressure follows p = ρgh, which depends only on fluid density ρ, gravitational field strength g and vertical depth h—not on the shape, width or total volume of the container. The classic misconception is assuming the wide tank has a higher base pressure because it contains more water (confusing total force on the base with pressure).",
    difficulty: "warmup",
    hints: [
      "Look at the variables in the liquid-pressure equation p = ρgh.",
      "Does container width, cross-sectional area or total volume appear in p = ρgh?",
    ],
    strategy: "Liquid pressure p = ρgh is independent of container width or shape",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-13",
    question:
      "Compressed air inside a cylinder exerts a pressure of 150 000 Pa on a circular piston of area 40 cm². What force does the air exert on the piston?",
    options: ["3750 N", "60 000 N", "6 000 000 N", "600 N"],
    answerIndex: 3,
    explanation:
      "Convert 40 cm² to m² using 1 m² = 100 cm × 100 cm = 10 000 cm²: A = 40 / 10 000 = 0.0040 m². Rearranging p = F / A gives F = p × A = 150 000 × 0.0040 = 600 N. The classic unit-conversion trap is dividing 40 cm² by 100 instead of 10 000, giving 60 000 N.",
    difficulty: "core",
    hints: [
      "Remember that 1 m² = 100 cm × 100 cm = 10 000 cm².",
      "Convert 40 cm² to m² by dividing by 10 000, then calculate F = p × A.",
    ],
    strategy: "Convert cm² to m² by dividing by 10 000 before using F = p × A",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-14",
    question:
      "Atmospheric pressure at the surface of a freshwater lake is 100 kPa. What is the total pressure on a submarine hull at a depth of 15 m? (ρ = 1000 kg/m³, g = 10 N/kg)",
    options: ["50 kPa", "150 kPa", "250 kPa", "115 kPa"],
    answerIndex: 2,
    explanation:
      "Pressure due to the water column alone is p = ρgh = 1000 × 10 × 15 = 150 000 Pa = 150 kPa. Adding atmospheric pressure acting on the lake surface gives total pressure = 100 + 150 = 250 kPa. Students frequently stop after calculating the water pressure (150 kPa) and forget to include atmospheric pressure.",
    difficulty: "core",
    hints: [
      "First calculate the water pressure alone using p = ρgh and convert to kPa.",
      "Add the 100 kPa atmospheric pressure pressing down on the surface of the lake.",
    ],
    strategy: "Total underwater pressure = atmospheric pressure + ρgh",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-15",
    question:
      "A 1600 kg car rests evenly on four identical tyres. If each tyre exerts a pressure of 200 000 Pa on the road, what is the contact area of ONE tyre with the road? (g = 10 N/kg)",
    options: ["0.020 m²", "0.080 m²", "0.0020 m²", "0.0080 m²"],
    answerIndex: 0,
    explanation:
      "Total weight = mg = 1600 × 10 = 16 000 N, so each of the four tyres supports 16 000 / 4 = 4000 N. Rearranging p = F / A gives A = F / p = 4000 / 200 000 = 0.020 m². Common errors are finding the combined area of all four tyres (0.080 m²) or using mass 1600 kg instead of weight 16 000 N (0.0020 m²).",
    difficulty: "core",
    hints: [
      "Convert mass to total weight (W = mg), then divide by 4 to get the force on ONE tyre.",
      "Rearrange p = F / A to A = F / p.",
    ],
    strategy: "Convert mass to weight, divide among the four tyres, then find A = F / p",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-16",
    question:
      "A pressure sensor submerged in a tank of oil (density 850 kg/m³) records a pressure due to the oil of 34 000 Pa. How deep below the oil surface is the sensor? (g = 10 N/kg)",
    options: ["0.25 m", "4.0 m", "3.4 m", "40 m"],
    answerIndex: 1,
    explanation:
      "Rearranging p = ρgh gives h = p / (ρg) = 34 000 / (850 × 10) = 34 000 / 8500 = 4.0 m. Frequent traps are forgetting g = 10 in the denominator (giving 40 m), inverting the formula (0.25 m), or automatically using water's density 1000 kg/m³ (giving 3.4 m).",
    difficulty: "core",
    hints: [
      "Rearrange p = ρgh to make depth h the subject: h = p / (ρg).",
      "Substitute ρ = 850 kg/m³ (not 1000 kg/m³) and g = 10 N/kg.",
    ],
    strategy: "Use h = p / (ρg) with the exact liquid density given in the question",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-17",
    question:
      "Why does a car's hydraulic braking system use liquid brake fluid rather than air to transmit force from the brake pedal to the wheel pads?",
    options: [
      "Liquids exert pressure only forwards along the length of the brake pipes",
      "Air has a much higher density than brake fluid and would make the brakes heavier",
      "Liquids are virtually incompressible, so pressure transmits directly without squashing",
      "Liquids automatically multiply the pressure as they flow through narrow metal pipes",
    ],
    answerIndex: 2,
    explanation:
      "By Pascal's principle, pressure applied to an enclosed incompressible liquid transmits equally and unchanged in all directions to the output pistons; air would simply compress (squash) instead of transferring the pedal force efficiently. A common trap is claiming a hydraulic liquid multiplies pressure—it transmits the SAME pressure, while a larger output piston area multiplies the force.",
    difficulty: "core",
    hints: [
      "Think about what happens if you push a syringe filled with air compared with one filled with water.",
      "Recall what stays unchanged throughout the fluid in a hydraulic system (Pascal's principle).",
    ],
    strategy: "Hydraulics rely on incompressible liquids transmitting equal pressure throughout",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-18",
    question:
      "A hydraulic lift must raise a 12 000 N car using a large output piston of area 600 cm². The small input piston has an area of 15 cm². Neglecting friction, what minimum input force must be applied to the small piston?",
    options: ["20 N", "800 N", "480 000 N", "300 N"],
    answerIndex: 3,
    explanation:
      "Pressure is equal on both pistons: F_in / A_in = F_out / A_out (since cm² appears on both sides, the ratio is unchanged). Thus F_in = 12 000 × (15 / 600) = 12 000 / 40 = 300 N. Common mistakes are multiplying by the area ratio 40 instead of dividing (giving 480 000 N) or stopping at the pressure 12 000 / 600 = 20 N/cm².",
    difficulty: "challenge",
    hints: [
      "Pascal's principle means F_in / A_in = F_out / A_out.",
      "The small piston has 1/40 of the area of the large piston, so it needs 1/40 of the output force.",
    ],
    strategy: "Equate pressure on both pistons: small piston needs the smaller force in proportion to its area",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-19",
    question:
      "A solid rectangular metal block measures 0.50 m × 0.25 m × 0.10 m and weighs 150 N. What is the ratio of the maximum pressure it can exert on a flat floor to the minimum pressure it can exert?",
    options: ["5 : 1", "2 : 1", "2.5 : 1", "10 : 1"],
    answerIndex: 0,
    explanation:
      "Maximum pressure occurs on the smallest face (0.25 × 0.10 = 0.025 m²): p_max = 150 / 0.025 = 6000 Pa. Minimum pressure occurs on the largest face (0.50 × 0.25 = 0.125 m²): p_min = 150 / 0.125 = 1200 Pa. The ratio is 6000 : 1200 = 5 : 1 (equivalently, largest area ÷ smallest area = 0.50 ÷ 0.10 = 5 : 1). Students often compare adjacent edge lengths (0.50 / 0.25 = 2 : 1) instead of extreme face areas.",
    difficulty: "challenge",
    hints: [
      "Maximum pressure uses the smallest face area; minimum pressure uses the largest face area.",
      "Compute the smallest face area (0.25 × 0.10) and largest face area (0.50 × 0.25), then take their ratio.",
    ],
    strategy: "For fixed weight, p_max / p_min = A_largest / A_smallest",
    guideRef: "Pressure",
  },
  {
    id: "phys-forces-bm4-20",
    question:
      "A tall tank holds a 1.5 m layer of oil (density 800 kg/m³) floating on top of a 2.0 m layer of water (density 1000 kg/m³). What is the total pressure due to both liquids at the bottom of the tank? (g = 10 N/kg)",
    options: ["20 000 Pa", "32 000 Pa", "28 000 Pa", "35 000 Pa"],
    answerIndex: 1,
    explanation:
      "Calculate each liquid layer separately using p = ρgh and add them: p_oil = 800 × 10 × 1.5 = 12 000 Pa, and p_water = 1000 × 10 × 2.0 = 20 000 Pa, giving a total liquid pressure of 12 000 + 20 000 = 32 000 Pa. Common traps are counting only the bottom water layer (20 000 Pa) or treating the entire 3.5 m depth as pure water (35 000 Pa).",
    difficulty: "challenge",
    hints: [
      "Find the pressure from the 1.5 m oil layer and the 2.0 m water layer separately with p = ρgh.",
      "Add both pressures together because the bottom supports both liquid columns.",
    ],
    strategy: "For layered immiscible liquids, sum ρgh for each layer separately",
    guideRef: "Pressure",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-forces-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Momentum, conservation of momentum, impulse, car safety features and force as rate of change of momentum.",
    questions: [
      {
        id: "phys-forces-bm5-01",
        question: "Which pair of units are both valid SI units for momentum?",
        options: [
          "kg m/s² and N m",
          "kg m/s and N/s",
          "kg m/s and N s",
          "kg/m s and N m",
        ],
        answerIndex: 2,
        explanation:
          "From p = mv, momentum has units kg m/s; from impulse = F × Δt = Δp, the equivalent unit is newton-second (N s). Students frequently confuse N s with N m (the unit of moment or work) or write N/s instead of N s.",
        difficulty: "warmup",
        hints: [
          "Check the units from both p = mv and impulse = F × Δt = Δp.",
          "Remember that N m is a unit of moment/energy, not momentum.",
        ],
        strategy: "Derive equivalent momentum units from p = mv (kg m/s) and Δp = FΔt (N s)",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-02",
        question:
          "Two identical ice skaters, each of mass 50 kg, glide directly towards each other at 3.0 m/s. What is the magnitude of the total momentum of the two-skater system?",
        options: ["0 kg m/s", "150 kg m/s", "300 kg m/s", "900 kg m/s"],
        answerIndex: 0,
        explanation:
          "Momentum is a vector, so opposite directions have opposite signs: taking one skater's direction as positive gives (+50 × 3.0) + (−50 × 3.0) = +150 − 150 = 0 kg m/s. The classic mistake is treating momentum as a scalar and adding the magnitudes (150 + 150 = 300 kg m/s).",
        difficulty: "warmup",
        hints: [
          "Momentum is a vector—assign + to one direction and − to the opposite direction.",
          "Add the two signed momenta together: (+150) + (−150).",
        ],
        strategy: "Always choose a positive direction before summing momenta of opposing bodies",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-03",
        question:
          "A cricket ball of mass 0.16 kg has a momentum of 4.8 kg m/s towards the boundary. What is the speed of the cricket ball?",
        options: ["0.77 m/s", "3.0 m/s", "0.033 m/s", "30 m/s"],
        answerIndex: 3,
        explanation:
          "Rearranging p = mv gives v = p / m = 4.8 / 0.16 = 30 m/s. Common errors are multiplying instead of dividing (4.8 × 0.16 = 0.77 m/s), misplacing a decimal point (3.0 m/s), or inverting the ratio (0.16 / 4.8 = 0.033 m/s).",
        difficulty: "warmup",
        hints: [
          "Rearrange p = mv to make v the subject: v = p / m.",
          "Calculate 4.8 / 0.16 (note that 480 / 16 = 30).",
        ],
        strategy: "Rearrange p = mv → v = p / m and check decimal place magnitude",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-04",
        question:
          "How does an air bag reduce the risk of serious injury to a driver during a sudden car crash?",
        options: [
          "It reduces the driver's total change in momentum during the crash",
          "It increases the time taken to bring the driver to rest, reducing the force",
          "It decreases the driver's mass briefly while the collision is taking place",
          "It eliminates the impulse experienced by the driver during the collision",
        ],
        answerIndex: 1,
        explanation:
          "Because the driver slows from the car's crash speed to rest either way, the change in momentum Δp (and impulse) is the same; by F = Δp / Δt, an air bag cushions the driver to increase the impact time Δt, thereby reducing the force F. The most common student trap is claiming safety features reduce the change in momentum or impulse.",
        difficulty: "warmup",
        hints: [
          "Compare the driver's initial and final velocities with and without an air bag—does Δp change?",
          "Look at F = Δp / Δt: if Δp is fixed, what must increase to make F smaller?",
        ],
        strategy: "Safety features (air bags, crumple zones, seat belts): same Δp, larger Δt → smaller F",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-05",
        question:
          "Two trolleys collide in a closed system with no external forces and bounce apart, producing a loud bang and slight warming at the bumpers. Which quantities are conserved in this collision?",
        options: [
          "Total momentum is conserved, but total kinetic energy is not conserved",
          "Total kinetic energy is conserved, but total momentum is not conserved",
          "Both total momentum and total kinetic energy are completely conserved",
          "Neither total momentum nor total kinetic energy is conserved in crashes",
        ],
        answerIndex: 0,
        explanation:
          "In any closed system with no external resultant force, total momentum is ALWAYS conserved—whether the collision is elastic or inelastic. Because some kinetic energy is transferred to sound and heat (making it an inelastic collision), total kinetic energy is NOT conserved. Students often mistakenly think losing kinetic energy means momentum is lost too.",
        difficulty: "core",
        hints: [
          "Check whether there is any external resultant force acting on the two-trolley system.",
          "Sound and heat show that some kinetic energy was transferred to other energy stores.",
        ],
        strategy: "Closed system: momentum is ALWAYS conserved; KE is only conserved in elastic collisions",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-06",
        question:
          "A 0.45 kg football starts at rest on the penalty spot. A player's boot stays in contact with the ball for 0.030 s and launches it at 20 m/s. What average force does the boot exert on the ball?",
        options: ["0.27 N", "9.0 N", "300 N", "30 N"],
        answerIndex: 2,
        explanation:
          "Using Newton's second law as rate of change of momentum, F = (mv − mu) / t = (0.45 × 20 − 0) / 0.030 = 9.0 / 0.030 = 300 N. Common errors are multiplying Δp by t (0.27 N), stopping at Δp = 9.0 without dividing by time, or misplacing the decimal (30 N).",
        difficulty: "core",
        hints: [
          "Calculate the change in momentum: Δp = mv − mu = 0.45 × 20.",
          "Divide Δp by the contact time 0.030 s using F = Δp / Δt.",
        ],
        strategy: "Apply F = (mv − mu) / t carefully with small contact times",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-07",
        question:
          "A 200 kg space probe drifts in deep space at 12 m/s. Its thruster gives it a constant forward force of 80 N for 15 s. What is the new speed of the probe?",
        options: ["6.0 m/s", "18 m/s", "12.4 m/s", "24 m/s"],
        answerIndex: 1,
        explanation:
          "Impulse = F × Δt = 80 × 15 = 1200 N s, which equals the change in momentum Δp = mΔv. Thus Δv = 1200 / 200 = 6.0 m/s, and the new speed is v = 12 + 6.0 = 18 m/s. A classic trap is giving the change in speed (6.0 m/s) as the final answer without adding the initial 12 m/s.",
        difficulty: "core",
        hints: [
          "Find the impulse supplied by the thruster: impulse = F × Δt.",
          "Divide the impulse by mass (200 kg) to find the increase in velocity Δv, then add it to 12 m/s.",
        ],
        strategy: "Impulse FΔt = m(v − u) gives Δv; add Δv to initial velocity u",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-08",
        question:
          "A stationary 4.0 kg rifle fires a 0.020 kg bullet horizontally at 400 m/s. What is the recoil speed of the rifle immediately after firing?",
        options: ["0.50 m/s", "8.0 m/s", "20 m/s", "2.0 m/s"],
        answerIndex: 3,
        explanation:
          "Total momentum before firing is 0 kg m/s, so total momentum after must also be 0: 0 = (0.020 × 400) + (4.0 × v) → 8.0 + 4.0v = 0 → v = −2.0 m/s, a recoil speed of 2.0 m/s in the opposite direction. Students often forget to divide the bullet's momentum (8.0 kg m/s) by the rifle's 4.0 kg mass, giving 8.0 m/s.",
        difficulty: "core",
        hints: [
          "In an explosion starting from rest, the two objects gain equal and opposite momenta.",
          "Bullet momentum = 0.020 × 400 = 8.0 kg m/s; divide this by the rifle's mass (4.0 kg).",
        ],
        strategy: "Recoil from rest: m₁v₁ = −m₂v₂ (equal and opposite momenta)",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-09",
        question:
          "A 3.0 kg trolley moving right at 6.0 m/s catches up with and sticks to a 2.0 kg trolley moving right at 1.0 m/s. What is their common velocity immediately after the collision?",
        options: [
          "3.2 m/s to the right",
          "3.5 m/s to the right",
          "4.0 m/s to the right",
          "3.6 m/s to the right",
        ],
        answerIndex: 2,
        explanation:
          "Both trolleys move in the same direction (right), so total momentum before = (3.0 × 6.0) + (2.0 × 1.0) = 18 + 2.0 = 20 kg m/s. Combined mass = 3.0 + 2.0 = 5.0 kg, so v = 20 / 5.0 = 4.0 m/s to the right. Common errors are averaging the two speeds ((6.0 + 1.0)/2 = 3.5 m/s) or subtracting the second trolley's momentum (3.2 m/s).",
        difficulty: "core",
        hints: [
          "Calculate the momentum of each trolley separately and add them (same direction = same sign).",
          "Divide the total momentum (20 kg m/s) by the combined mass (5.0 kg).",
        ],
        strategy: "Conserve momentum: (m₁u₁ + m₂u₂) / (m₁ + m₂), keeping signs consistent",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-10",
        question:
          "Why is total momentum always conserved when two isolated objects collide?",
        options: [
          "They exert equal and opposite forces for the same time, giving equal and opposite momentum changes",
          "Neither object exerts a force on the other unless an external engine is switched on",
          "The heavier object always transfers all of its kinetic energy cleanly to the lighter object",
          "Friction between the two surfaces always cancels out the change in velocity during impact",
        ],
        answerIndex: 0,
        explanation:
          "Conservation of momentum is a direct consequence of Newton's third law: during contact, object A and object B exert equal and opposite forces (+F and −F) on each other for the exact same time Δt, so their momentum changes (+FΔt and −FΔt) cancel out and total momentum stays unchanged. Students sometimes confuse this with kinetic energy transfer.",
        difficulty: "core",
        hints: [
          "Link Newton's third law (equal and opposite forces) to impulse = F × Δt.",
          "If the forces are +F and −F for the same contact time Δt, what is the sum of their momentum changes?",
        ],
        strategy: "N3L (+F and −F for equal Δt) → equal and opposite Δp → total momentum conserved",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-11",
        question:
          "A 70 kg crash-test dummy is brought to rest from 20 m/s. Without a crumple zone the impact lasts 0.050 s; with a crumple zone it lasts 0.20 s. By how much does the crumple zone reduce the average force on the dummy?",
        options: ["7000 N", "14 000 N", "28 000 N", "21 000 N"],
        answerIndex: 3,
        explanation:
          "Momentum change magnitude = 70 × 20 = 1400 kg m/s. Without the crumple zone, F₁ = 1400 / 0.050 = 28 000 N; with it, F₂ = 1400 / 0.20 = 7000 N. The reduction in force is 28 000 − 7000 = 21 000 N. Read carefully: the biggest exam trap is selecting the new force (7000 N) instead of the reduction (21 000 N).",
        difficulty: "core",
        hints: [
          "Calculate Δp = 70 × 20 = 1400 kg m/s, then find the force for both 0.050 s and 0.20 s.",
          "The question asks 'by how much' the force is reduced—subtract the smaller force from the larger one.",
        ],
        strategy: "Compute both forces with F = Δp / Δt, then subtract to find the reduction",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-12",
        question:
          "A 60 kg gymnast lands vertically on a thick crash mat at 6.0 m/s and comes to rest. To keep the average force on the gymnast below 1800 N, what minimum stopping time must the mat provide?",
        options: ["0.033 s", "0.20 s", "0.60 s", "5.0 s"],
        answerIndex: 1,
        explanation:
          "The change in momentum magnitude is Δp = 60 × 6.0 = 360 kg m/s. Rearranging F = Δp / Δt gives Δt = Δp / F = 360 / 1800 = 0.20 s. Common mistakes are inverting the division to get 1800 / 360 = 5.0 s, or dividing mass alone by force (60 / 1800 = 0.033 s).",
        difficulty: "core",
        hints: [
          "First find the magnitude of momentum change: Δp = m × v.",
          "Rearrange F = Δp / Δt to Δt = Δp / F.",
        ],
        strategy: "Rearrange F = Δp / Δt → Δt = Δp / F",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-13",
        question:
          "A 0.060 kg tennis ball strikes a vertical practice wall perpendicularly at 25 m/s and rebounds directly back along the same line at 15 m/s. Contact lasts 0.020 s. What is the magnitude of the average force exerted by the wall on the ball?",
        options: ["30 N", "75 N", "120 N", "45 N"],
        answerIndex: 2,
        explanation:
          "Take 'towards the wall' as positive: u = +25 m/s and v = −15 m/s (opposite direction). Change in momentum Δp = m(v − u) = 0.060 × (−15 − 25) = 0.060 × (−40) = −2.4 kg m/s. Magnitude of average force = 2.4 / 0.020 = 120 N. The classic IGCSE sign trap is subtracting speeds (25 − 15 = 10 m/s), which gives 30 N instead of 120 N.",
        difficulty: "challenge",
        hints: [
          "Because the ball reverses direction, give the rebound velocity a negative sign (−15 m/s).",
          "Calculate Δv = v − u = −15 − 25 = −40 m/s.",
          "Use |F| = m|Δv| / t = (0.060 × 40) / 0.020.",
        ],
        strategy: "Rebound = direction reversal: v and u have opposite signs, so |v − u| adds the two speeds",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-14",
        question:
          "A 4.0 kg dynamics trolley moving east at 5.0 m/s collides head-on with a 6.0 kg trolley moving west at 2.0 m/s. They couple together on impact. What is their velocity immediately after the collision?",
        options: [
          "0.80 m/s east",
          "0.80 m/s west",
          "2.0 m/s east",
          "3.2 m/s east",
        ],
        answerIndex: 0,
        explanation:
          "Take east as positive: total momentum before = (4.0 × +5.0) + (6.0 × −2.0) = +20 − 12 = +8.0 kg m/s (east). Combined mass = 4.0 + 6.0 = 10.0 kg, so v = +8.0 / 10.0 = +0.80 m/s (0.80 m/s east). The classic trap is ignoring the opposite direction and adding 20 + 12 = 32 to get 3.2 m/s east.",
        difficulty: "challenge",
        hints: [
          "Choose east as positive, so the westbound trolley has velocity −2.0 m/s.",
          "Total momentum = (4.0 × 5.0) + (6.0 × −2.0) = +8.0 kg m/s.",
          "Divide +8.0 kg m/s by the combined mass of 10.0 kg.",
        ],
        strategy: "Head-on collision: opposite directions must take opposite signs before summing",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-15",
        question:
          "A 2.0 kg puck sliding right at 8.0 m/s hits a stationary 4.0 kg puck on a frictionless air table. After impact, the 2.0 kg puck rebounds to the left at 2.0 m/s. What is the velocity of the 4.0 kg puck immediately after the collision?",
        options: [
          "3.0 m/s to the right",
          "5.0 m/s to the right",
          "4.0 m/s to the right",
          "10.0 m/s to the right",
        ],
        answerIndex: 1,
        explanation:
          "Take right as positive: p_before = 2.0 × 8.0 + 0 = +16 kg m/s. After impact, the 2.0 kg puck moves left, so its momentum is 2.0 × (−2.0) = −4.0 kg m/s. Conservation gives 16 = −4.0 + 4.0v₂ → 4.0v₂ = 20 → v₂ = +5.0 m/s (to the right). Forgetting the negative sign on the rebounding puck gives 16 = +4.0 + 4.0v₂ → 3.0 m/s, the #1 student trap here.",
        difficulty: "challenge",
        hints: [
          "Take right as positive: total momentum before is +16 kg m/s.",
          "Since the 2.0 kg puck rebounds LEFT, its momentum after is 2.0 × (−2.0) = −4.0 kg m/s.",
          "Solve 16 = −4.0 + 4.0v₂ for v₂.",
        ],
        strategy: "Keep a negative sign for any rebounding object in m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-16",
        question:
          "A 1.5 kg glider moving at 4.0 m/s collides with and sticks to a stationary glider of unknown mass m on a frictionless air track. Together they move off at 1.2 m/s. What is the mass m of the initially stationary glider?",
        options: ["0.45 kg", "5.0 kg", "6.5 kg", "3.5 kg"],
        answerIndex: 3,
        explanation:
          "Momentum before = 1.5 × 4.0 = 6.0 kg m/s. After sticking together, (1.5 + m) × 1.2 = 6.0, so total combined mass 1.5 + m = 6.0 / 1.2 = 5.0 kg, which gives m = 5.0 − 1.5 = 3.5 kg. The most frequent trap is stopping after dividing 6.0 by 1.2 and selecting the total mass (5.0 kg) instead of subtracting 1.5 kg.",
        difficulty: "challenge",
        hints: [
          "Find the total combined mass after impact from total mass = p_before / v_after.",
          "Once you have total mass (5.0 kg), subtract the first glider's mass (1.5 kg) to get m.",
        ],
        strategy: "Find total combined mass first, then subtract the known mass",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-17",
        question:
          "A 5.0 kg medicine ball thrown horizontally at 6.0 m/s is caught by a stationary 55 kg student on frictionless roller skates. What is their combined speed immediately afterwards, and how much kinetic energy is lost in the catch?",
        options: [
          "0.50 m/s; 82.5 J lost",
          "0.50 m/s; 7.5 J lost",
          "0.55 m/s; 82.5 J lost",
          "0.50 m/s; 0 J lost",
        ],
        answerIndex: 0,
        explanation:
          "Momentum before = 5.0 × 6.0 = 30 kg m/s; total mass = 5.0 + 55 = 60 kg; combined speed v = 30 / 60 = 0.50 m/s. KE before = ½ × 5.0 × 6.0² = 90 J; KE after = ½ × 60 × 0.50² = 7.5 J; kinetic energy lost = 90 − 7.5 = 82.5 J. Common errors are reporting the remaining KE (7.5 J) as the loss, assuming 0 J is lost, or dividing 30 by 55 kg instead of 60 kg (0.55 m/s).",
        difficulty: "challenge",
        hints: [
          "Use momentum conservation with combined mass (5.0 + 55 = 60 kg) to find the final speed.",
          "Calculate KE_before = ½ × 5.0 × 6.0² and KE_after = ½ × 60 × v², then subtract.",
        ],
        strategy: "Conserve momentum to get v, then audit KE_before − KE_after to find energy lost",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-18",
        question:
          "A lump of modelling clay and a bouncy rubber ball have equal mass and hit identical wooden doors horizontally at the same speed. The clay sticks to its door while the rubber ball rebounds backwards; both contacts last the same time. Which exerts the greater average force on its door, and why?",
        options: [
          "The clay, because sticking transfers all its kinetic energy straight into momentum",
          "Both exert equal force, because they have the same mass, speed and contact time",
          "The rubber ball, because reversing direction produces a greater change in momentum",
          "The clay, because bringing an object cleanly to rest always gives maximum impulse",
        ],
        answerIndex: 2,
        explanation:
          "From F = Δp / Δt with equal contact time Δt, the greater force comes from the greater change in momentum Δp. The clay's velocity changes from +u to 0 (|Δp| = mu), whereas the rubber ball reverses from +u to −v (|Δp| = m(u + v) > mu), so the rebounding ball exerts a larger average force. Students frequently assume both exert equal force because their initial mass and speed match.",
        difficulty: "challenge",
        hints: [
          "Compare Δv for an object stopping (u → 0) versus an object bouncing back (u → −v).",
          "Recall that F = Δp / Δt: for equal contact time, larger |Δp| means larger average force.",
        ],
        strategy: "Rebounding changes velocity past zero (larger |Δp|), producing a bigger force than sticking",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-19",
        question:
          "A model rocket engine burns fuel so that 0.050 kg of exhaust gas is expelled downwards at 240 m/s every 0.20 s (starting from rest inside the rocket). What upward thrust force does the expelled gas exert on the rocket?",
        options: ["2.4 N", "12 N", "120 N", "60 N"],
        answerIndex: 3,
        explanation:
          "In Δt = 0.20 s, the gas gains downward momentum Δp = 0.050 × 240 = 12 kg m/s. The downward force exerted on the gas is F = Δp / Δt = 12 / 0.20 = 60 N, and by Newton's third law the gas exerts an equal upward thrust of 60 N on the rocket. Common traps are stopping at Δp = 12 kg m/s (and calling it 12 N) or multiplying by 0.20 s (2.4 N) instead of dividing.",
        difficulty: "challenge",
        hints: [
          "Calculate the momentum given to the exhaust gas every 0.20 s: Δp = m × v.",
          "Divide Δp by Δt = 0.20 s using F = Δp / Δt, then apply Newton's third law for the upward thrust.",
        ],
        strategy: "Thrust equals rate of momentum expulsion: F = Δp / Δt",
        guideRef: "Momentum and Its Conservation",
      },
      {
        id: "phys-forces-bm5-20",
        question:
          "A 2.0 kg ball moving at 3.0 m/s collides head-on with a stationary 2.0 kg ball on a smooth track. Immediately afterwards, the first ball stops dead and the second moves forwards at 3.0 m/s. Which statement correctly classifies this collision?",
        options: [
          "Inelastic, because the first ball loses all 9.0 J of its kinetic energy",
          "Elastic, because total momentum and total kinetic energy are both conserved",
          "Inelastic, because the total momentum doubles when the second ball moves",
          "Impossible, because a moving ball can never come completely to rest on impact",
        ],
        answerIndex: 1,
        explanation:
          "Check the whole two-ball system: total momentum before = 2.0 × 3.0 = 6.0 kg m/s = total momentum after; total KE before = ½ × 2.0 × 3.0² = 9.0 J = total KE after (now carried by the second ball). Because total kinetic energy of the system is conserved, the collision is elastic. A frequent mistake is checking only the first ball and calling the collision inelastic because that single ball stopped.",
        difficulty: "challenge",
        hints: [
          "Calculate TOTAL kinetic energy of both balls together before impact and after impact.",
          "Remember that elastic vs inelastic is judged by total system KE, not one ball alone.",
        ],
        strategy: "Audit total system KE_before vs KE_after to classify elastic vs inelastic",
        guideRef: "Momentum and Its Conservation",
      },
    ],
  },
  {
    id: "phys-forces-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Circular motion, stopping distances (thinking and braking), and synoptic mechanics applications.",
    questions: [
      {
        id: "phys-forces-bm6-01",
        question:
          "A satellite orbits Earth in a circular path at a constant speed of 7800 m/s. Why is the satellite accelerating even though its speed stays constant?",
        options: [
          "Its mass decreases slightly as it moves around the circular orbit",
          "Its direction of motion is continually changing, so its velocity is changing",
          "Air resistance in space slows the satellite and speeds it up each orbit",
          "Speed and acceleration are always equal for any object moving in a curve",
        ],
        answerIndex: 1,
        explanation:
          "Velocity is a vector with both speed and direction. Even at constant speed, moving around a circle means the satellite's direction is continually changing, so its velocity is changing—and a changing velocity means it is accelerating. Students commonly assume constant speed means zero acceleration by forgetting that direction is part of velocity.",
        difficulty: "warmup",
        hints: [
          "Recall the difference between speed (scalar) and velocity (vector).",
          "Does the direction in which the satellite moves stay fixed as it orbits?",
        ],
        strategy: "Circular motion at constant speed = changing direction = changing velocity = acceleration",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-02",
        question:
          "A car drives around a flat circular roundabout at a steady speed. Which force provides the centripetal force, and in which direction does it act?",
        options: [
          "Engine thrust, acting forwards along the car's direction of motion",
          "Air resistance, acting backwards opposite to the car's motion",
          "Weight, acting outwards away from the centre of the roundabout",
          "Tyre–road friction, acting inwards towards the centre of the roundabout",
        ],
        answerIndex: 3,
        explanation:
          "Centripetal force always points inwards towards the centre of the circle; for a car turning on a flat road, this inward resultant force is provided by friction between the tyres and the road surface. A very common misconception is thinking centripetal force pushes outwards away from the centre or is supplied forwards by the engine.",
        difficulty: "warmup",
        hints: [
          "Centripetal force ALWAYS points towards the centre of the circle.",
          "Think about which contact force between a car and a flat road stops the car from skidding straight on.",
        ],
        strategy: "Centripetal force always points towards the centre; on a flat bend, tyre friction provides it",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-03",
        question:
          "A driver travelling at 20 m/s spots a hazard ahead. Her reaction time is 0.65 s before she presses the brake pedal. What is her thinking distance?",
        options: ["13 m", "6.5 m", "20.7 m", "31 m"],
        answerIndex: 0,
        explanation:
          "During the driver's reaction time the brakes have not yet been applied, so the car keeps moving at constant speed: thinking distance = speed × reaction time = 20 × 0.65 = 13 m. Frequent traps are including a factor of ½ as if the car were already decelerating (6.5 m) or dividing speed by time (20 / 0.65 ≈ 31 m).",
        difficulty: "warmup",
        hints: [
          "Before the brakes are applied, the car moves at a steady 20 m/s.",
          "Use thinking distance = speed × reaction time.",
        ],
        strategy: "Thinking distance = v × t_reaction (constant speed—no factor of ½)",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-04",
        question:
          "Which pair of factors increases ONLY a car's thinking distance without directly changing its braking distance?",
        options: [
          "Worn brake pads and an icy road surface",
          "Heavy luggage in the boot and bald tyres",
          "Driver tiredness and texting on a mobile phone",
          "Wet tarmac and driving at a higher speed",
        ],
        answerIndex: 2,
        explanation:
          "Thinking distance depends on the driver's reaction time (worsened by tiredness, alcohol, drugs or distractions such as a phone) and speed. Worn brakes, bald tyres, icy/wet roads and greater mass affect braking distance, while higher speed increases BOTH thinking and braking distance—a classic exam trap.",
        difficulty: "warmup",
        hints: [
          "Separate driver-state factors (reaction time → thinking) from vehicle/road factors (grip/force → braking).",
          "Watch out for 'higher speed'—it increases BOTH parts of stopping distance.",
        ],
        strategy: "Driver condition → thinking distance only; vehicle/road/mass → braking only; speed → both",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-05",
        question:
          "A student whirls a rubber bung in a horizontal circle on the end of a string. At the exact instant the string snaps, which path does the bung follow (viewed from above)?",
        options: [
          "It flies radially straight outwards away from the centre of the circle",
          "It spirals slowly inwards towards the student's hand",
          "It continues curving around the same circle for one more complete turn",
          "It flies off in a straight line along the tangent to the circle",
        ],
        answerIndex: 3,
        explanation:
          "Once the string snaps, the inward centripetal force (tension) vanishes. By Newton's first law, with zero horizontal resultant force the bung keeps moving at its instantaneous velocity—straight ahead along the tangent to the circle. Students very commonly imagine the bung flying radially straight outwards from the centre.",
        difficulty: "core",
        hints: [
          "When the string snaps, the inward tension force disappears immediately.",
          "By Newton's first law, what direction does an object travel once the resultant force is removed?",
        ],
        strategy: "Remove centripetal force → straight line along the tangent (Newton's first law)",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-06",
        question:
          "Which row correctly identifies the ordinary force providing the centripetal force for (1) a planet orbiting the Sun, (2) a stone whirled on a string, and (3) a cyclist cornering on a flat road?",
        options: [
          "(1) Magnetic force; (2) Normal force; (3) Weight",
          "(1) Gravity; (2) Tension in the string; (3) Friction",
          "(1) Gravity; (2) Air resistance; (3) Normal force",
          "(1) Tension; (2) Gravity; (3) Engine thrust",
        ],
        answerIndex: 1,
        explanation:
          "Centripetal force is not a new kind of force—it is always provided by an ordinary inward force: gravity for orbiting planets and satellites, tension in the string for a whirled stone, and tyre–road friction for a cyclist or car turning on a flat road. Students often confuse normal force or air resistance with the inward force on a flat bend.",
        difficulty: "core",
        hints: [
          "Ask what physically pulls each object towards the centre of its circle.",
          "Match orbit → gravity, string → tension, flat road turn → friction.",
        ],
        strategy: "Identify the real physical force pointing towards the centre in each circular-motion context",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-07",
        question:
          "A go-kart drives around a circular bend on a flat track. Which combination of changes requires the LARGEST centripetal force to stay on the circular path?",
        options: [
          "Increasing the speed, increasing the mass and making the bend radius smaller",
          "Increasing the speed, decreasing the mass and making the bend radius larger",
          "Decreasing the speed, increasing the mass and making the bend radius larger",
          "Increasing the speed, increasing the mass and making the bend radius larger",
        ],
        answerIndex: 0,
        explanation:
          "The centripetal force needed increases when the speed is greater, when the mass is greater, and when the circle's radius is SMALLER (a tighter turn changes direction more sharply). The most common exam trap is thinking a larger radius requires a larger centripetal force.",
        difficulty: "core",
        hints: [
          "Think about which bend is harder for tyres to grip: a wide, gentle curve or a tight, sharp turn.",
          "Centripetal force needed rises with larger speed, larger mass, and SMALLER radius.",
        ],
        strategy: "Larger centripetal force needed when speed ↑, mass ↑, or radius ↓",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-08",
        question:
          "A car safely negotiates a curved road at 15 m/s in dry weather, but skids off the bend at the same speed when the road turns icy. Which explanation is correct?",
        options: [
          "Ice creates an outward pushing force that throws the car off the curved road",
          "Ice increases the car's mass, so the engine cannot pull it around the bend",
          "Maximum tyre–road friction is too small to provide the centripetal force needed",
          "Ice removes gravity from the car, reducing the vertical weight holding it down",
        ],
        answerIndex: 2,
        explanation:
          "To follow the bend at 15 m/s, the tyres must supply a definite inward centripetal force via friction. Ice greatly reduces the maximum available friction below the centripetal force needed, so the car cannot stay on the circle and slides outwards along a straight tangent. Students frequently invent an outward 'throwing' force instead of recognising insufficient inward friction.",
        difficulty: "core",
        hints: [
          "What force normally supplies the inward centripetal force for a cornering car?",
          "Compare the maximum available friction on ice with the centripetal force needed at 15 m/s.",
        ],
        strategy: "Skidding on a bend = available inward friction < required centripetal force",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-09",
        question:
          "A car travelling at 25 m/s has a total stopping distance of 65 m. Its braking distance is 50 m. What was the driver's reaction time?",
        options: ["1.67 s", "0.60 s", "2.0 s", "2.6 s"],
        answerIndex: 1,
        explanation:
          "Since stopping distance = thinking distance + braking distance, thinking distance = 65 − 50 = 15 m. Because thinking distance = speed × reaction time, reaction time = 15 / 25 = 0.60 s. Common errors are dividing the full stopping distance (65 / 25 = 2.6 s) or the braking distance (50 / 25 = 2.0 s) by speed.",
        difficulty: "core",
        hints: [
          "Subtract braking distance (50 m) from total stopping distance (65 m) to find thinking distance.",
          "Divide thinking distance (15 m) by the steady speed (25 m/s).",
        ],
        strategy: "Thinking distance = stopping − braking; reaction time = thinking distance / speed",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-10",
        question:
          "On a dry road at 15 m/s, a car has a thinking distance of 9.0 m and a braking distance of 14 m. Assuming the same reaction time and constant braking force, what is its total stopping distance at 30 m/s?",
        options: ["74 m", "46 m", "65 m", "92 m"],
        answerIndex: 0,
        explanation:
          "Speed doubles from 15 m/s to 30 m/s (×2). Thinking distance is proportional to speed (d_think ∝ v), so it doubles: 9.0 × 2 = 18 m. Braking distance is proportional to speed squared (d_brake ∝ v²), so it quadruples: 14 × 4 = 56 m. Total stopping distance = 18 + 56 = 74 m. Classic traps are doubling both distances (46 m) or quadrupling both (92 m).",
        difficulty: "core",
        hints: [
          "Scale thinking distance and braking distance using DIFFERENT speed rules.",
          "Doubling speed doubles thinking distance (×2) but quadruples braking distance (×4).",
          "Add the new thinking distance (18 m) and new braking distance (56 m).",
        ],
        strategy: "Scale parts separately: thinking ∝ v (×2), braking ∝ v² (×4), then add",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-11",
        question:
          "Why does doubling a car's speed roughly quadruple its braking distance (for a given constant braking force)?",
        options: [
          "The driver's reaction time automatically quadruples when travelling twice as fast",
          "The braking force from the brake pads falls to one quarter at double speed",
          "The car's momentum becomes four times larger whenever its speed is doubled",
          "Kinetic energy (½mv²) becomes four times larger, needing four times the braking work F × d",
        ],
        answerIndex: 3,
        explanation:
          "During braking, the work done by the braking force (F × d) transfers the car's kinetic energy (½mv²) into thermal energy in the brakes. Setting F × d = ½mv² gives d ∝ v², so doubling v makes ½mv² four times bigger and quadruples d for the same force F. Students often mistakenly claim momentum quadruples (momentum is linear in v, p = mv).",
        difficulty: "core",
        hints: [
          "Write the energy equation linking work done by brakes (F × d) to kinetic energy (½mv²).",
          "See what happens to v² when v is replaced by 2v.",
        ],
        strategy: "F × d = ½mv² → for fixed braking force F, d ∝ v²",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-12",
        question:
          "A 1200 kg car travelling at 20 m/s applies a constant braking force of 6000 N until it stops. What is the car's braking distance?",
        options: ["2.0 m", "4.0 m", "40 m", "80 m"],
        answerIndex: 2,
        explanation:
          "Kinetic energy before braking = ½mv² = ½ × 1200 × 20² = 600 × 400 = 240 000 J. Equating braking work F × d to KE gives d = 240 000 / 6000 = 40 m. Common traps are omitting the ½ in ½mv² (giving 80 m) or forgetting to square the speed 20 m/s (giving 2.0 m).",
        difficulty: "core",
        hints: [
          "First find the car's kinetic energy using KE = ½mv² (remember to square 20 m/s).",
          "Set F × d = KE, so d = KE / 6000.",
        ],
        strategy: "Use F × d = ½mv² → d = ½mv² / F",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-13",
        question:
          "An empty delivery van of mass 1500 kg has a braking distance of 24 m from 20 m/s. Loaded with 500 kg of cargo (total mass 2000 kg), it brakes from 20 m/s with the exact same braking force. What is the new braking distance?",
        options: ["32 m", "18 m", "24 m", "43 m"],
        answerIndex: 0,
        explanation:
          "From F × d = ½mv², for the same speed v and braking force F, braking distance is directly proportional to mass (d ∝ m). Increasing mass from 1500 kg to 2000 kg multiplies mass by 2000 / 1500 = 4/3, so d = 24 × (4/3) = 32 m. Common traps are thinking mass does not affect braking distance (24 m) or inverting the ratio (18 m).",
        difficulty: "core",
        hints: [
          "Look at F × d = ½mv² when v and F stay unchanged—how does d depend on m?",
          "Multiply 24 m by the mass ratio 2000 / 1500.",
        ],
        strategy: "For fixed v and F, F·d = ½mv² shows braking distance is directly proportional to mass",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-14",
        question:
          "On a dry road, a rested driver moving at 20 m/s has a thinking distance of 12 m and a braking distance of 24 m. Later, driving at the same 20 m/s while tired (reaction time 50% longer) on a wet road where maximum braking force is halved, what is the new total stopping distance?",
        options: ["30 m", "66 m", "54 m", "72 m"],
        answerIndex: 1,
        explanation:
          "At the same speed, a 50% longer reaction time multiplies thinking distance by 1.5: 12 × 1.5 = 18 m. From F × d = ½mv², halving the braking force doubles the braking distance: 24 × 2 = 48 m. The new total stopping distance is 18 + 48 = 66 m. Common traps are halving the braking distance instead of doubling it (18 + 12 = 30 m), or applying the same factor to both parts (54 m or 72 m).",
        difficulty: "challenge",
        hints: [
          "Adjust thinking distance and braking distance separately using their own factors.",
          "Reaction time increases by 50% → thinking distance × 1.5; braking force halves → from F·d = ½mv², braking distance doubles.",
          "Add the new thinking distance (18 m) and new braking distance (48 m).",
        ],
        strategy: "Apply driver factor to thinking distance and road/force factor (F·d = ½mv²) to braking distance",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-15",
        question:
          "A 1000 kg car travelling at 24 m/s stops in a braking distance of 36 m on a wet road. Assuming all kinetic energy transfers to heat in the brakes via a constant braking force, what is that braking force?",
        options: ["333 N", "667 N", "16 000 N", "8000 N"],
        answerIndex: 3,
        explanation:
          "Initial kinetic energy = ½mv² = ½ × 1000 × 24² = 500 × 576 = 288 000 J. Since work done by brakes F × d = KE, F = 288 000 / 36 = 8000 N. Classic traps are dropping the ½ in ½mv² (giving 16 000 N) or forgetting to square 24 m/s (giving 333 N).",
        difficulty: "challenge",
        hints: [
          "Calculate KE = ½ × 1000 × 24² (note that 24² = 576).",
          "Divide the kinetic energy (288 000 J) by the braking distance (36 m).",
        ],
        strategy: "Rearrange F × d = ½mv² to F = ½mv² / d",
        guideRef: "Stopping Distance (Thinking + Braking)",
      },
      {
        id: "phys-forces-bm6-16",
        question:
          "The Moon orbits Earth in an approximately circular path at nearly constant speed under Earth's gravitational pull. Why does Earth's gravity change the Moon's direction without increasing its speed?",
        options: [
          "Earth's gravity is balanced by an equal outward force in empty space",
          "The Moon is far enough away that Earth's gravity is nearly zero there",
          "The gravitational force acts perpendicular to the Moon's velocity at every point",
          "Gravity only changes speed inside an atmosphere and never in a vacuum",
        ],
        answerIndex: 2,
        explanation:
          "In a circular orbit, the inward gravitational (centripetal) force is always at 90° (perpendicular) to the Moon's tangential velocity, so it has no component along the direction of motion to speed it up or slow it down—it only turns the velocity vector continuously. A major misconception is claiming an outward force balances gravity; if forces balanced, Newton's first law says the Moon would move in a straight line.",
        difficulty: "challenge",
        hints: [
          "Remember that the Moon's velocity is along the tangent, whereas gravity points straight towards Earth's centre.",
          "What angle lies between a radius and a tangent to a circle?",
        ],
        strategy: "Force perpendicular to velocity changes direction only, not speed",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-17",
        question:
          "Car X and Car Y have identical mass and drive around flat circular bends. Car X travels faster than Car Y and also takes a bend of smaller radius than Car Y. How does the centripetal force needed by Car X compare with Car Y?",
        options: [
          "Car X needs a smaller centripetal force because its bend is shorter to complete",
          "Car X needs a much larger centripetal force because of both higher speed and tighter radius",
          "Both cars need the exact same centripetal force because they have identical mass",
          "Car X needs less force because higher speed reduces the time spent cornering",
        ],
        answerIndex: 1,
        explanation:
          "Required centripetal force increases sharply with greater speed AND increases when the turn radius is smaller. Because Car X has both a higher speed and a tighter (smaller) radius for the same mass, both changes reinforce each other, so Car X requires a much larger centripetal force. Students often think identical mass implies identical force, or that a smaller radius needs less force.",
        difficulty: "challenge",
        hints: [
          "Check the effect of higher speed on required centripetal force.",
          "Check the effect of smaller radius (tighter bend) on required centripetal force—do both effects act in the same direction?",
        ],
        strategy: "Check each circular-motion factor (speed ↑, radius ↓) separately—both increase required force",
        guideRef: "Forces in Circular Motion",
      },
      {
        id: "phys-forces-bm6-18",
        question:
          "A 2.0 kg railway buffer trolley moving at 3.0 m/s strikes a horizontal bumper spring of spring constant 450 N/m and comes momentarily to rest. Assuming all kinetic energy transfers into elastic potential energy within the limit of proportionality, what is the maximum compression of the spring?",
        options: ["0.20 m", "0.040 m", "0.14 m", "0.020 m"],
        answerIndex: 0,
        explanation:
          "Initial kinetic energy = ½mv² = ½ × 2.0 × 3.0² = 9.0 J. Equating this to stored elastic energy ½kx² gives ½ × 450 × x² = 9.0 → 225x² = 9.0 → x² = 9.0 / 225 = 0.040 → x = √0.040 = 0.20 m. Classic traps are forgetting to take the square root of 0.040 (choosing 0.040 m) or omitting the ½ on the elastic energy side (√(9.0/450) ≈ 0.14 m).",
        difficulty: "challenge",
        hints: [
          "Calculate the trolley's kinetic energy before impact: KE = ½ × 2.0 × 3.0².",
          "Set ½kx² = 9.0 J with k = 450 N/m, solve for x², and take the square root.",
        ],
        strategy: "Bridge KE and Hooke's law: ½mv² = ½kx², then take the square root for compression x",
        guideRef: "Hooke's Law and Force–Extension Graphs",
      },
      {
        id: "phys-forces-bm6-19",
        question:
          "A research submarine is 40 m below the surface of seawater of density 1025 kg/m³. A flat circular viewing window has an area of 0.20 m². Neglecting atmospheric pressure, what force does the seawater alone exert on the outside of the window? (g = 10 N/kg)",
        options: ["8200 N", "410 000 N", "82 000 N", "2 050 000 N"],
        answerIndex: 2,
        explanation:
          "First find the seawater pressure at 40 m depth: p = ρgh = 1025 × 10 × 40 = 410 000 Pa. Then rearrange p = F / A to find force: F = p × A = 410 000 × 0.20 = 82 000 N. Common errors are dividing pressure by area (410 000 / 0.20 = 2 050 000 N), stopping after finding pressure (410 000 N), or omitting g = 10 (8200 N).",
        difficulty: "challenge",
        hints: [
          "Step 1: calculate the seawater pressure at 40 m using p = ρgh.",
          "Step 2: multiply that pressure (410 000 Pa) by the window area (0.20 m²) using F = p × A.",
        ],
        strategy: "Two-step pressure bridge: p = ρgh, then F = p × A",
        guideRef: "Pressure",
      },
      {
        id: "phys-forces-bm6-20",
        question:
          "A spring of spring constant 120 N/m is stretched by 0.15 m to pull a 3.0 kg trolley horizontally across a rough bench. A constant frictional force of 6.0 N opposes the motion. What is the instantaneous acceleration of the trolley?",
        options: ["2.0 m/s²", "6.0 m/s²", "8.0 m/s²", "4.0 m/s²"],
        answerIndex: 3,
        explanation:
          "By Hooke's law, the forward pulling force from the spring is F_spring = kx = 120 × 0.15 = 18 N. Subtracting opposing friction gives the resultant force: 18 − 6.0 = 12 N. By Newton's second law, a = F / m = 12 / 3.0 = 4.0 m/s². Common errors are using 18 N directly without subtracting friction (6.0 m/s²) or adding friction to the pull (8.0 m/s²).",
        difficulty: "challenge",
        hints: [
          "Find the spring's forward pulling force first using F = kx.",
          "Subtract the 6.0 N opposing friction to get the resultant force, then divide by 3.0 kg.",
        ],
        strategy: "Combine Hooke's law (F = kx), resultant force (pull − friction), and N2L (a = F / m)",
        guideRef: "Newton's Laws of Motion",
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
