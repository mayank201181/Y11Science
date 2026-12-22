import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-waves-bm1-11",
    question:
      "A cork floats on a still pond as circular ripples travel past it. The cork bobs up and down repeatedly but does not drift toward the bank. What does this observation demonstrate?",
    options: [
      "Waves transfer energy outward while the water oscillates in place without travelling along",
      "Waves transfer water molecules outward while energy remains stationary at the source",
      "Water surface ripples are longitudinal waves whose particles oscillate parallel to travel",
      "Floating objects cancel out the motion of water waves by absorbing their wavelength",
    ],
    answerIndex: 0,
    explanation:
      "The bobbing cork shows that water ripples transfer energy across the pond without transferring matter — each water particle oscillates up and down about its rest position rather than drifting to the bank. A common trap is assuming that because ripples visibly move outward, the water itself must flow outward with them.",
    difficulty: "warmup",
    hints: [
      "Notice that the cork moves vertically but makes no net horizontal progress across the pond.",
      "Ask what moves from the stone's splash to the bank if the water itself stays in place.",
    ],
    strategy: "Separate energy transfer from matter movement",
    guideRef: "Describing Waves",
  },
  {
    id: "phys-waves-bm1-12",
    question:
      "In a longitudinal sound wave travelling through air, how do compressions compare with rarefactions?",
    options: [
      "Compressions are the highest peaks of oscillation; rarefactions are the lowest troughs below equilibrium",
      "Compressions have spread-out particles at low pressure; rarefactions have close-together particles at high pressure",
      "Compressions travel faster through the air than rarefactions, causing the wave to stretch out over time",
      "Compressions have close-together particles at high pressure; rarefactions have spread-out particles at low pressure",
    ],
    answerIndex: 3,
    explanation:
      "In a longitudinal wave, particles oscillate parallel to the direction of travel, bunching into high-pressure compressions and spreading out into low-pressure rarefactions. A frequent misconception is reversing the two definitions or confusing them with transverse crests and troughs.",
    difficulty: "warmup",
    hints: [
      "Think of the everyday word 'compress' — does it mean pushing particles closer together or pulling them apart?",
      "More particles packed into a region means higher local air pressure.",
    ],
    strategy: "Link everyday word roots to pressure regions",
    guideRef: "Describing Waves",
  },
  {
    id: "phys-waves-bm1-13",
    question:
      "A stretched horizontal rope is shaken up and down at one end so that a wave travels horizontally from left to right. Which description correctly matches this wave?",
    options: [
      "Longitudinal wave with oscillations left and right, forming compressions and rarefactions",
      "Transverse wave with oscillations up and down, forming crests and troughs",
      "Transverse wave with oscillations left and right, forming crests and troughs",
      "Longitudinal wave with oscillations up and down, forming compressions and rarefactions",
    ],
    answerIndex: 1,
    explanation:
      "Because the rope oscillates vertically (up and down), which is perpendicular to the horizontal (left-to-right) direction of energy transfer, it is a transverse wave featuring crests and troughs. Students often slip by matching the oscillation direction to the travel direction, which instead describes a longitudinal wave.",
    difficulty: "core",
    hints: [
      "Compare the direction the rope moves (vertical) with the direction the wave travels (horizontal).",
      "Perpendicular oscillation identifies a transverse wave; recall its named high and low points.",
    ],
    strategy: "Compare oscillation direction with energy-transfer direction",
    guideRef: "Describing Waves",
  },
  {
    id: "phys-waves-bm1-14",
    question:
      "On a transverse wave trace, the vertical distance measured directly from the bottom of a trough to the top of a crest is 18 cm. What is the amplitude of this wave?",
    options: ["4.5 cm", "18 cm", "9.0 cm", "36 cm"],
    answerIndex: 2,
    explanation:
      "Amplitude is the maximum displacement from the central equilibrium position to a crest (or to a trough), which is half the full trough-to-crest height: 18 cm / 2 = 9.0 cm. The classic exam trap is quoting 18 cm directly without halving the peak-to-trough distance.",
    difficulty: "core",
    hints: [
      "Where is amplitude measured from — the bottom of a trough or the middle equilibrium line?",
      "The distance from trough to crest spans two amplitudes (2A).",
    ],
    strategy: "Distinguish amplitude from peak-to-trough height",
    guideRef: "Wave Quantities and the Wave Equation",
  },
  {
    id: "phys-waves-bm1-15",
    question:
      "A vibrating tuning fork emits sound waves of frequency 250 Hz. What is the period of these waves?",
    options: ["0.0040 s", "0.025 s", "0.040 s", "2.5 s"],
    answerIndex: 0,
    explanation:
      "Period and frequency are reciprocals: T = 1 / f = 1 / 250 = 0.0040 s. A common arithmetic trap is misplacing the decimal point to get 0.040 s (which corresponds to 25 Hz) or dividing 250 by 100 to get 2.5 s.",
    difficulty: "core",
    hints: [
      "Use the reciprocal relationship between period T and frequency f: T = 1 / f.",
      "Compute 1 / 250 carefully — notice that 1 / 100 = 0.01, so 1 / 250 must be smaller than 0.01.",
    ],
    strategy: "Apply T = 1 / f and check the order of magnitude",
    guideRef: "Wave Quantities and the Wave Equation",
  },
  {
    id: "phys-waves-bm1-16",
    question:
      "The amplitude of a wave on a string is doubled while its frequency and speed remain unchanged. How does the energy carried by the wave change?",
    options: [
      "It stays the same because frequency and speed did not change",
      "It increases to twice its original value",
      "It decreases to half its original value",
      "It increases to four times its original value",
    ],
    answerIndex: 3,
    explanation:
      "The energy carried by a wave is proportional to the square of its amplitude (energy ∝ A²). Doubling the amplitude multiplies the energy by 2² = 4. A frequent student trap is assuming a linear relationship and picking 'twice its original value'.",
    difficulty: "core",
    hints: [
      "Recall how wave energy depends on amplitude A — is it proportional to A or to A²?",
      "Substitute 2A in place of A into the proportionality relationship.",
    ],
    strategy: "Use proportional scaling with energy ∝ A²",
    guideRef: "Wave Quantities and the Wave Equation",
  },
  {
    id: "phys-waves-bm1-17",
    question:
      "A water wave has a wavelength of 1.8 m and a period of 0.60 s. What is the speed of the wave?",
    options: ["0.33 m/s", "1.08 m/s", "3.0 m/s", "3.6 m/s"],
    answerIndex: 2,
    explanation:
      "First find frequency f = 1 / T = 1 / 0.60 = 1.67 Hz, then v = fλ = 1.67 × 1.8 = 3.0 m/s (equivalently v = λ / T = 1.8 / 0.60 = 3.0 m/s). A common mistake is multiplying wavelength by period (1.8 × 0.60 = 1.08 m/s) as if period were frequency.",
    difficulty: "core",
    hints: [
      "Be careful: you are given the period T, not the frequency f.",
      "Find f = 1 / T first, or use v = λ / T since the wave advances one wavelength in one period.",
    ],
    strategy: "Convert period to frequency before using v = fλ",
    guideRef: "Wave Quantities and the Wave Equation",
  },
  {
    id: "phys-waves-bm1-18",
    question:
      "A snapshot of water ripples in a tank shows that the distance from the first crest to the fifth crest is 2.4 m. If the dipper vibrates at 3.5 Hz, what is the wave speed?",
    options: ["1.68 m/s", "2.10 m/s", "5.83 m/s", "8.40 m/s"],
    answerIndex: 1,
    explanation:
      "From the 1st crest to the 5th crest there are 5 − 1 = 4 complete wavelengths, so λ = 2.4 / 4 = 0.60 m. Then v = fλ = 3.5 × 0.60 = 2.10 m/s. The classic fence-post trap is dividing 2.4 m by 5 instead of 4, which wrongly yields 1.68 m/s.",
    difficulty: "challenge",
    hints: [
      "Count the number of gaps (complete wavelengths) between the 1st crest and the 5th crest — sketch five marks if helpful.",
      "Divide 2.4 m by the number of complete wavelengths to find λ.",
      "Multiply λ by the frequency 3.5 Hz using v = fλ.",
    ],
    strategy: "Count intervals between crests, not the crests themselves",
    guideRef: "Wave Quantities and the Wave Equation",
  },
  {
    id: "phys-waves-bm1-19",
    question:
      "A ship's sonar sends an acoustic wave through seawater at a speed of 1500 m/s. The wave has a period of 4.0 × 10⁻⁴ s. What is its wavelength in seawater?",
    options: ["0.15 m", "1.67 m", "6.0 m", "0.60 m"],
    answerIndex: 3,
    explanation:
      "First find frequency: f = 1 / T = 1 / (4.0 × 10⁻⁴) = 2500 Hz. Then λ = v / f = 1500 / 2500 = 0.60 m (or directly λ = vT = 1500 × 4.0 × 10⁻⁴ = 0.60 m). Common errors are inverting the ratio to f / v = 1.67 m or slipping by a factor of 10 in standard form to obtain 6.0 m.",
    difficulty: "challenge",
    hints: [
      "Convert the period T = 4.0 × 10⁻⁴ s into frequency using f = 1 / T.",
      "Rearrange v = fλ to make wavelength the subject: λ = v / f.",
      "Check powers of 10 carefully: 1 / 10⁻⁴ = 10⁴.",
    ],
    strategy: "Chain T = 1/f into λ = v/f",
    guideRef: "Wave Quantities and the Wave Equation",
  },
  {
    id: "phys-waves-bm1-20",
    question:
      "In a ripple tank of uniform depth, the wave speed is fixed by the water depth. If the frequency of the vibrating bar is tripled, what happens to the period and the wavelength?",
    options: [
      "Both the period and the wavelength decrease to one third of their original values",
      "The period decreases to one third, while the wavelength triples to keep speed constant",
      "The period triples, while the wavelength decreases to one third of its original value",
      "Both the period and the wavelength triple because the source vibrates three times faster",
    ],
    answerIndex: 0,
    explanation:
      "Since T = 1 / f, tripling frequency cuts the period to one third. Because speed v is fixed by the uniform water depth and v = fλ, tripling f also forces λ = v / f to drop to one third. A common trap is assuming higher frequency creates longer waves or thinking speed triples with frequency.",
    difficulty: "challenge",
    hints: [
      "Identify which quantity stays constant in uniform-depth water: speed v.",
      "Check how T = 1 / f responds when f is multiplied by 3.",
      "Check how λ = v / f responds when v is constant and f is multiplied by 3.",
    ],
    strategy: "Hold the medium's wave speed constant and use inverse proportionality",
    guideRef: "Wave Quantities and the Wave Equation",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-waves-bm2-11",
    question:
      "A ray of light strikes a plane mirror along the normal (perpendicular to the mirror surface). Which statement describes what happens to the ray?",
    options: [
      "It reflects along the mirror surface at 90° to the normal",
      "It passes straight through the mirror without changing direction",
      "It reflects straight back along the normal at an angle of reflection of 0°",
      "It splits into two rays reflected at 45° on either side of the normal",
    ],
    answerIndex: 2,
    explanation:
      "A ray travelling along the normal meets the mirror at an angle of incidence i = 0°. By the law of reflection (i = r), the angle of reflection is also 0°, so the ray reflects straight back along its incoming path. A frequent trap is confusing the 90° angle with the mirror surface for an angle of incidence of 90°.",
    difficulty: "warmup",
    hints: [
      "Remember that angles of incidence and reflection are measured from the normal, not from the mirror surface.",
      "If the ray travels along the normal, what is the angle between the ray and the normal?",
    ],
    strategy: "Measure incidence from the normal even at head-on impact",
    guideRef: "Reflection of Light",
  },
  {
    id: "phys-waves-bm2-12",
    question:
      "When you raise your right hand while standing in front of a vertical plane mirror, your image appears to raise its left hand. Which image property explains this?",
    options: [
      "Lateral inversion, in which left and right are swapped in the image",
      "Vertical inversion, in which top and bottom are swapped in the image",
      "Magnification, in which one side of the image appears larger than the other",
      "Dispersion, in which light from each hand reflects at a different angle",
    ],
    answerIndex: 0,
    explanation:
      "A plane mirror produces an upright image that is laterally inverted — left and right are reversed while top and bottom remain upright. Students sometimes confuse lateral inversion with vertical inversion (turning upside down), which a plane mirror does not cause.",
    difficulty: "warmup",
    hints: [
      "Check whether the image appears upside down or swapped left-to-right.",
      "Recall the specific physics term for a left-right swap in a plane mirror.",
    ],
    strategy: "Distinguish lateral inversion from top-bottom inversion",
    guideRef: "Reflection of Light",
  },
  {
    id: "phys-waves-bm2-13",
    question:
      "When constructing a ray diagram for a plane mirror, why are dashed lines drawn behind the mirror extending backward from the reflected rays?",
    options: [
      "To represent light rays that pass through the silvered backing of the mirror",
      "To show the path of refracted rays bending inside the glass coating",
      "To measure the angle of incidence between the mirror surface and the eye",
      "To trace where the reflected rays appear to diverge from and locate the virtual image",
    ],
    answerIndex: 3,
    explanation:
      "No real light passes behind a plane mirror; dashed lines are virtual extensions of the reflected rays showing the point from which they appear to diverge, locating the virtual image. A common error is thinking the dashed lines show real light penetrating behind the mirror.",
    difficulty: "core",
    hints: [
      "Does real light travel behind an opaque silvered mirror?",
      "Think about what the intersection of the backward-extended reflected rays locates.",
    ],
    strategy: "Link dashed construction lines to virtual rays",
    guideRef: "Reflection of Light",
  },
  {
    id: "phys-waves-bm2-14",
    question:
      "The total angle between an incident ray and its reflected ray at a plane mirror is 76°. What angle does the reflected ray make with the mirror surface?",
    options: ["38°", "52°", "14°", "76°"],
    answerIndex: 1,
    explanation:
      "Because i = r and i + r = 76°, the angle of reflection from the normal is r = 76° / 2 = 38°. The normal is at 90° to the mirror surface, so the angle between the reflected ray and the surface is 90° − 38° = 52°. Stopping at 38° is the main trap because 38° is measured from the normal, not the mirror surface.",
    difficulty: "core",
    hints: [
      "The total angle between the incident and reflected rays equals i + r = 2i.",
      "Find r from the normal first, then subtract from 90° to get the angle with the mirror surface.",
    ],
    strategy: "Halve the total angle to find r, then complement to 90°",
    guideRef: "Reflection of Light",
  },
  {
    id: "phys-waves-bm2-15",
    question:
      "A student stands 2.6 m in front of a vertical plane mirror and then walks 0.8 m directly toward the mirror. What is the new distance between the student and their image?",
    options: ["3.6 m", "1.8 m", "4.4 m", "5.2 m"],
    answerIndex: 0,
    explanation:
      "After walking 0.8 m closer, the student stands 2.6 − 0.8 = 1.8 m in front of the mirror. The virtual image stands 1.8 m behind the mirror, giving a total student-to-image distance of 1.8 + 1.8 = 3.6 m. Common traps are giving only the distance to the mirror (1.8 m) or subtracting 0.8 m only once from the original 5.2 m separation (4.4 m).",
    difficulty: "core",
    hints: [
      "First calculate the student's new distance in front of the mirror.",
      "Remember the image moves closer by the same amount, so it is the same distance behind the mirror.",
      "Add the object distance and image distance together.",
    ],
    strategy: "Double the new object-to-mirror distance",
    guideRef: "Reflection of Light",
  },
  {
    id: "phys-waves-bm2-16",
    question:
      "A narrow beam of light passes obliquely from water into air. What happens to the speed and direction of the light as it crosses the boundary?",
    options: [
      "It slows down and bends toward the normal",
      "It speeds up and bends toward the normal",
      "It slows down and bends away from the normal",
      "It speeds up and bends away from the normal",
    ],
    answerIndex: 3,
    explanation:
      "Air is optically less dense (lower refractive index) than water, so light speeds up on entering air and bends away from the normal, making the angle of refraction larger than the angle of incidence. Many students automatically answer 'slows down and bends toward the normal' because they memorize only the air-to-glass direction.",
    difficulty: "core",
    hints: [
      "Which medium is optically denser — water or air?",
      "Light leaving a denser medium into a less dense medium speeds up; which way does it bend relative to the normal?",
    ],
    strategy: "Check travel direction between denser and less dense media",
    guideRef: "Refraction and Refractive Index",
  },
  {
    id: "phys-waves-bm2-17",
    question:
      "Why does a coin resting at the bottom of a swimming pool appear closer to the surface than it really is when viewed from above?",
    options: [
      "Light leaving the water bends toward the normal, so the eye traces rays to a deeper position",
      "Light entering the water is totally internally reflected off the bottom of the pool",
      "Light leaving the water bends away from the normal, so the eye traces rays straight back to a shallower position",
      "Water magnifies the coin's wavelength so light takes less time to reach the observer's eye",
    ],
    answerIndex: 2,
    explanation:
      "Rays from the coin pass from water (denser) into air (less dense), speeding up and bending away from the normal. The brain assumes light travels in straight lines and traces the refracted rays straight back to a shallower apparent depth. Confusing the bend direction (saying 'toward the normal') is the most common misconception.",
    difficulty: "core",
    hints: [
      "Trace light travelling FROM the coin UP through the water surface into your eye in air.",
      "Does light bend toward or away from the normal when moving from water into air?",
    ],
    strategy: "Trace rays from object to eye across the boundary",
    guideRef: "Refraction and Refractive Index",
  },
  {
    id: "phys-waves-bm2-18",
    question:
      "A laser beam reflects off a flat mirror onto a distant screen. Keeping the incident beam fixed, the mirror is rotated so that the reflected beam turns through 26°. Through what angle was the mirror rotated?",
    options: ["13°", "26°", "52°", "6.5°"],
    answerIndex: 0,
    explanation:
      "Rotating a plane mirror by an angle θ rotates the normal by θ, changing both the angle of incidence and the angle of reflection by θ so the reflected ray turns through 2θ. Therefore 2θ = 26°, giving θ = 13°. Students often pick 26° (assuming 1-to-1 rotation) or double instead of halving to get 52°.",
    difficulty: "challenge",
    hints: [
      "When a mirror turns by θ with a fixed incident ray, the reflected ray turns by 2θ.",
      "Here you are given the reflected beam's rotation (26°) and asked to work backwards to find the mirror's rotation.",
    ],
    strategy: "Invert the 2θ mirror-rotation rule",
    guideRef: "Reflection of Light",
  },
  {
    id: "phys-waves-bm2-19",
    question:
      "A ray of light in air hits the flat face of a clear acrylic block (n = 1.50) making an angle of 30° with the surface of the block. What is the angle of refraction inside the acrylic (to 1 d.p.)?",
    options: ["19.5°", "35.3°", "40.0°", "54.7°"],
    answerIndex: 1,
    explanation:
      "First convert the surface angle to the angle of incidence from the normal: i = 90° − 30° = 60°. Using Snell's law, sin r = sin i / n = sin 60° / 1.50 = 0.8660 / 1.50 = 0.5774, so r = arcsin(0.5774) = 35.3°. Using 30° directly in Snell's law is the main trap and gives 19.5°, while dividing angles directly (60° / 1.50) gives the wrong value 40.0°.",
    difficulty: "challenge",
    hints: [
      "Check carefully: 30° is measured from the block surface, NOT from the normal.",
      "Find i = 90° − 30° first, then rearrange n = sin i / sin r to find sin r.",
      "Take the inverse sine (arcsin) of sin i / n.",
    ],
    strategy: "Convert surface angle to normal angle before Snell's law",
    guideRef: "Refraction and Refractive Index",
  },
  {
    id: "phys-waves-bm2-20",
    question:
      "A ray of light passes from air into a rectangular glass block (n = 1.52) at an angle of incidence of 44.0° and exits through the parallel opposite face back into air. What angle does the emergent ray make with the normal at the exit face?",
    options: ["27.2°", "46.0°", "22.0°", "44.0°"],
    answerIndex: 3,
    explanation:
      "At the entry face, sin r = sin 44.0° / 1.52 (giving r = 27.2°). Because the two opposite faces are parallel, the internal ray hits the exit face at the same angle r = 27.2° to the normal. On leaving back into air, sin i_exit = 1.52 × sin 27.2° = sin 44.0°, so the emergent ray leaves at 44.0° parallel to the incident ray. Giving the internal angle 27.2° is the most common error.",
    difficulty: "challenge",
    hints: [
      "Because the entry and exit faces of a rectangular block are parallel, the internal angle at the exit face equals r.",
      "Applying Snell's law in reverse at the exit face multiplies by n, undoing the earlier division by n.",
    ],
    strategy: "Use symmetry across parallel faces",
    guideRef: "Refraction and Refractive Index",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-waves-bm3-11",
    question:
      "When light travelling inside a glass block reaches the glass-air boundary at an angle of incidence equal to the exact critical angle, what path does the refracted ray follow?",
    options: [
      "It bends sharply toward the normal and passes straight into the air",
      "It reflects back into the glass at twice the critical angle",
      "It stops completely at the boundary and is absorbed by the glass",
      "It grazes along the glass-air boundary at an angle of refraction of 90°",
    ],
    answerIndex: 3,
    explanation:
      "By definition, the critical angle c is the angle of incidence in the denser medium for which the refracted ray emerges along the boundary at r = 90°. Total internal reflection only begins once the angle of incidence exceeds c; at i = c the refracted ray runs along the surface.",
    difficulty: "warmup",
    hints: [
      "Recall the defining value of the angle of refraction r at the critical angle.",
      "An angle of refraction of 90° from the normal lies right along the surface.",
    ],
    strategy: "Anchor critical angle to r = 90°",
    guideRef: "Total Internal Reflection and Critical Angle",
  },
  {
    id: "phys-waves-bm3-12",
    question:
      "Extension (beyond 4PH1): Why can you hear someone speaking around an open doorway long before you can see them?",
    options: [
      "Sound has a wavelength comparable to the doorway and diffracts strongly, whereas light's tiny wavelength barely diffracts",
      "Sound travels faster than light in air and therefore reaches your ears around the corner first",
      "Sound is a transverse wave that bends around walls, whereas light is a longitudinal wave that travels straight",
      "Light undergoes total internal reflection at the doorframe while sound refracts through the open air",
    ],
    answerIndex: 0,
    explanation:
      "Diffraction is strongest when the gap width is similar to the wavelength. Sound waves have wavelengths around 1 m (similar to a doorway) so they spread strongly round the corner, whereas visible light has a tiny wavelength (~5 × 10⁻⁷ m) and passes almost straight through. A common misconception is claiming sound bends because it travels faster than light.",
    difficulty: "warmup",
    hints: [
      "Compare the typical wavelength of sound (~1 m) and light (~5 × 10⁻⁷ m) with the width of a doorway (~1 m).",
      "Which wave spreads out strongly when gap width matches wavelength?",
    ],
    strategy: "Compare gap size with wavelength for sound vs light",
    guideRef: "Diffraction",
  },
  {
    id: "phys-waves-bm3-13",
    question:
      "Light travels at 2.4 × 10⁸ m/s in a transparent plastic block, compared with 3.0 × 10⁸ m/s in a vacuum. What is the refractive index of the plastic?",
    options: ["0.80", "1.25", "1.50", "0.60"],
    answerIndex: 1,
    explanation:
      "Using n = c / v = (3.0 × 10⁸) / (2.4 × 10⁸) = 1.25. Inverting the formula to v / c gives the common trap 0.80 — always remember that refractive index for any material medium must be greater than 1 because light travels slower in matter than in a vacuum.",
    difficulty: "core",
    hints: [
      "Recall the speed definition of refractive index: n = c / v.",
      "Since light slows down inside the plastic, check that your answer for n is greater than 1.",
    ],
    strategy: "Apply n = c / v and verify n > 1",
    guideRef: "Refraction and Refractive Index",
  },
  {
    id: "phys-waves-bm3-14",
    question:
      "Water has a refractive index of 1.33. What is the critical angle for light reaching a water-to-air boundary (to 1 d.p.)?",
    options: ["41.2°", "41.8°", "48.8°", "67.7°"],
    answerIndex: 2,
    explanation:
      "Using sin c = 1 / n = 1 / 1.33 = 0.7519, taking the inverse sine gives c = arcsin(0.7519) = 48.8°. Common errors include quoting the glass value (41.8°), subtracting c from 90° (41.2°), or dividing 90° directly by 1.33 (67.7°).",
    difficulty: "core",
    hints: [
      "Start with the critical angle formula sin c = 1 / n.",
      "Calculate 1 / 1.33, then use the sin⁻¹ (arcsin) key on your calculator.",
    ],
    strategy: "Apply sin c = 1 / n then take arcsin",
    guideRef: "Total Internal Reflection and Critical Angle",
  },
  {
    id: "phys-waves-bm3-15",
    question:
      "Extension (beyond 4PH1): Plane water waves in a ripple tank of uniform depth pass through a narrow gap between two barriers and diffract strongly. How do their speed, frequency and wavelength after the gap compare with before the gap?",
    options: [
      "Wavelength increases as the waves spread out, while speed and frequency stay the same",
      "Speed decreases after passing the barrier, while frequency and wavelength stay the same",
      "Frequency decreases through the narrow gap, causing the wavelength to increase",
      "Speed, frequency and wavelength all remain completely unchanged",
    ],
    answerIndex: 3,
    explanation:
      "Diffraction changes the shape and spreading of the wavefronts, not the wave's medium or source. Because the water depth (medium) and vibrating bar (source) are unchanged, speed, frequency and wavelength all stay the same. Many students mistakenly think 'spreading out' means the wavelength increases.",
    difficulty: "core",
    hints: [
      "Has the water depth (the medium) changed? Has the vibrating source changed?",
      "If neither speed v nor frequency f changes, what does v = fλ say about wavelength λ?",
    ],
    strategy: "Check whether medium or source changed during diffraction",
    guideRef: "Diffraction",
  },
  {
    id: "phys-waves-bm3-16",
    question:
      "Extension (beyond 4PH1): In a ripple tank, straight water waves approach a gap that is MUCH wider than their wavelength. What pattern is observed after the waves pass through the gap?",
    options: [
      "The waves pass almost straight through with only slight curving at the edges",
      "The waves fan out into complete semicircular wavefronts across the entire tank",
      "The waves are completely reflected back and almost no energy enters the far side",
      "The waves split into separate bands of different wavelengths behind the barrier",
    ],
    answerIndex: 0,
    explanation:
      "When a gap is much wider than the wavelength, diffraction is minimal: the central wavefronts remain straight and only the edges curve slightly. Semicircular wavefronts occur when the gap is narrow (comparable to the wavelength), not when it is much wider.",
    difficulty: "core",
    hints: [
      "Compare the gap size to the wavelength: wide gaps give weak or strong diffraction?",
      "Visualise sunlight entering a wide window — it forms a nearly straight beam with tiny edge spreading.",
    ],
    strategy: "Match gap-to-wavelength ratio to wavefront curvature",
    guideRef: "Diffraction",
  },
  {
    id: "phys-waves-bm3-17",
    question:
      "A transparent crystal has a critical angle of 30.0° at its boundary with air. What is the refractive index of this crystal?",
    options: ["0.50", "1.50", "2.00", "3.00"],
    answerIndex: 2,
    explanation:
      "Using n = 1 / sin c = 1 / sin 30.0° = 1 / 0.50 = 2.00. A very common slip is stopping after computing sin 30.0° = 0.50 and forgetting to take its reciprocal — remember that refractive index n must always be greater than 1.",
    difficulty: "core",
    hints: [
      "Rearrange sin c = 1 / n to make n the subject: n = 1 / sin c.",
      "Recall that sin 30.0° = 0.50, then take the reciprocal.",
    ],
    strategy: "Rearrange to n = 1 / sin c and take the reciprocal",
    guideRef: "Total Internal Reflection and Critical Angle",
  },
  {
    id: "phys-waves-bm3-18",
    question:
      "Light travels inside a glass block (n = 1.50, critical angle 41.8°) and meets the boundary with air at an angle of incidence of 30.0°. What happens to the light ray at the boundary?",
    options: [
      "It undergoes total internal reflection back into the glass at 30.0°",
      "It refracts into the air at an angle of 48.6° from the normal",
      "It refracts into the air at an angle of 19.5° from the normal",
      "It grazes straight along the glass-air boundary at 90.0° from the normal",
    ],
    answerIndex: 1,
    explanation:
      "Because 30.0° is less than the critical angle (41.8°), total internal reflection does NOT occur; the ray refracts into air, bending away from the normal. Rearranging n = sin i_air / sin r_glass gives sin i_air = 1.50 × sin 30.0° = 0.750, so i_air = arcsin(0.750) = 48.6°. Dividing by 1.50 instead of multiplying gives the common trap 19.5° (bending the wrong way toward the normal).",
    difficulty: "challenge",
    hints: [
      "First compare the angle of incidence (30.0°) with the critical angle (41.8°): does TIR occur?",
      "Since the ray leaves glass into air, the angle in air must be LARGER than 30.0°.",
      "Compute sin i_air = n × sin 30.0° = 1.50 × 0.50, then take arcsin.",
    ],
    strategy: "Check i against c before applying Snell's law from denser to less dense",
    guideRef: "Total Internal Reflection and Critical Angle",
  },
  {
    id: "phys-waves-bm3-19",
    question:
      "The speed of light in a dense optical glass is 1.80 × 10⁸ m/s, and the speed of light in a vacuum is 3.00 × 10⁸ m/s. What is the critical angle for this glass in air (to 1 d.p.)?",
    options: ["36.9°", "53.1°", "41.8°", "30.0°"],
    answerIndex: 0,
    explanation:
      "First find the refractive index: n = c / v = 3.00 × 10⁸ / 1.80 × 10⁸ = 1.667. Then sin c = 1 / n = v / c = 1.80 / 3.00 = 0.600, so c = arcsin(0.600) = 36.9°. A frequent mistake is taking arccos(0.600) or subtracting 36.9° from 90° to get 53.1°, or assuming standard crown glass (41.8°).",
    difficulty: "challenge",
    hints: [
      "Find the refractive index first using n = c / v.",
      "Substitute n into sin c = 1 / n (notice this simplifies directly to sin c = v / c).",
      "Take the inverse sine of 0.600.",
    ],
    strategy: "Combine n = c / v with sin c = 1 / n",
    guideRef: "Total Internal Reflection and Critical Angle",
  },
  {
    id: "phys-waves-bm3-20",
    question:
      "Extension (beyond 4PH1): Water waves in a ripple tank travel at a constant speed of 0.24 m/s toward a barrier with a gap 6.0 cm wide. Which dipper frequency makes the wavelength equal to the width of the gap, so that the waves diffract strongly?",
    options: ["0.04 Hz", "0.25 Hz", "1.44 Hz", "4.0 Hz"],
    answerIndex: 3,
    explanation:
      "The wavelength must equal the gap width: λ = 6.0 cm = 0.060 m. Using f = v / λ = 0.24 / 0.060 = 4.0 Hz. Forgetting to convert 6.0 cm into 0.060 m produces the classic unit-conversion trap 0.24 / 6.0 = 0.04 Hz, while inverting the ratio yields 0.25 Hz.",
    difficulty: "challenge",
    hints: [
      "Waves diffract strongly when the wavelength is about the same as the gap width, so set λ = gap width.",
      "Convert the gap width 6.0 cm into metres so units match 0.24 m/s.",
      "Use f = v / λ to calculate the required frequency.",
    ],
    strategy: "Set λ equal to gap width and convert units to SI",
    guideRef: "Diffraction",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-waves-bm4-11",
    question:
      "Which list gives the colours of the visible spectrum produced by a glass prism in order from LEAST refracted to MOST refracted?",
    options: [
      "Violet, indigo, blue, green, yellow, orange, red",
      "Red, yellow, orange, green, blue, violet, indigo",
      "Red, orange, yellow, green, blue, indigo, violet",
      "Blue, green, yellow, orange, red, indigo, violet",
    ],
    answerIndex: 2,
    explanation:
      "Red light has the longest visible wavelength and lowest refractive index in glass, so it is refracted least; violet has the shortest wavelength and highest refractive index, so it is refracted most. The correct order from least to most refracted is ROYGBIV: red, orange, yellow, green, blue, indigo, violet. Reversing the order (violet first) is the main trap.",
    difficulty: "warmup",
    hints: [
      "Recall the mnemonic ROYGBIV for the visible spectrum.",
      "Check which end (red or violet) bends the least in a glass prism.",
    ],
    strategy: "Match ROYGBIV order to increasing refraction",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-12",
    question:
      "Extension (beyond 4PH1): In a ray diagram for a thin converging lens, what happens to a ray of light that passes directly through the optical centre of the lens?",
    options: [
      "It passes straight through the lens undeviated without changing direction",
      "It refracts sharply to pass through the principal focus F on the far side",
      "It emerges travelling parallel to the principal axis on the far side",
      "It undergoes total internal reflection straight back toward the object",
    ],
    answerIndex: 0,
    explanation:
      "One of the three standard ray rules states that any ray passing through the optical centre of a thin converging lens continues straight through undeviated. Students often confuse this with the parallel ray (which bends through F) or the focal ray (which emerges parallel).",
    difficulty: "warmup",
    hints: [
      "Recall the three standard construction rays for a converging lens.",
      "At the exact centre of a thin lens, the two faces are parallel so there is no overall bend.",
    ],
    strategy: "Recall the three standard converging-lens construction rays",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-13",
    question:
      "Why does a triangular glass prism disperse a beam of white light into a spectrum of colours?",
    options: [
      "The glass creates new colours inside the prism by absorbing white light and re-emitting it",
      "Every colour travels at the exact same speed in glass, but the prism reflects violet more than red",
      "Different colours undergo diffraction at different angles through the sharp corners of the prism",
      "Each colour travels at a slightly different speed in glass because refractive index varies with wavelength",
    ],
    answerIndex: 3,
    explanation:
      "White light is already a mixture of all visible wavelengths. Inside glass, the refractive index varies with wavelength so each colour travels at a slightly different speed and refracts by a slightly different angle, spreading the beam into a spectrum. A common misconception is thinking the prism 'adds' colours to white light or causes dispersion by diffraction.",
    difficulty: "core",
    hints: [
      "Does white light already contain all the colours of the spectrum before entering the prism?",
      "Think about how speed and refractive index n in glass differ for shorter versus longer wavelengths.",
    ],
    strategy: "Link dispersion to wavelength-dependent refractive index",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-14",
    question:
      "Extension (beyond 4PH1): An object is placed at a distance of exactly 2F from a converging lens. Which description correctly matches the image formed?",
    options: [
      "Virtual, upright, same size as the object, and on the same side of the lens",
      "Real, inverted, same size as the object, and formed at 2F on the opposite side",
      "Real, inverted, magnified, and formed beyond 2F on the opposite side",
      "Real, inverted, diminished, and formed between F and 2F on the opposite side",
    ],
    answerIndex: 1,
    explanation:
      "When the object sits at 2F, the real image forms symmetrically at 2F on the opposite side of the lens, giving magnification = 2F / 2F = 1 (same size) and inverted orientation. Students often misremember 2F as producing either a diminished image (the beyond-2F case) or a magnified image (the F-to-2F case).",
    difficulty: "core",
    hints: [
      "Think about the symmetry of the lens when object distance equals 2F.",
      "If image distance also equals 2F, what is magnification = image distance / object distance?",
    ],
    strategy: "Use symmetry at 2F as the boundary between magnified and diminished real images",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-15",
    question:
      "Extension (beyond 4PH1): A converging lens has a focal length of 25 cm. What is the power of this lens in dioptres (D)?",
    options: ["0.04 D", "0.25 D", "4.0 D", "25 D"],
    answerIndex: 2,
    explanation:
      "Lens power is P = 1 / f where focal length f MUST be in metres. Converting 25 cm = 0.25 m gives P = 1 / 0.25 = 4.0 D. Forgetting to convert centimetres to metres is the classic exam trap and yields 1 / 25 = 0.04 D.",
    difficulty: "core",
    hints: [
      "Recall the lens power equation P = 1 / f, noting the required unit for f.",
      "Convert 25 cm into metres before taking the reciprocal.",
    ],
    strategy: "Convert focal length to metres before applying P = 1 / f",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-16",
    question:
      "Extension (beyond 4PH1): In a slide projector, the slide is placed between F and 2F of the converging lens so that a large image forms on a distant screen. Why must the slide be inserted upside down?",
    options: [
      "Because a converging lens always forms a virtual image that flips left to right only",
      "Because putting the slide upside down increases the magnification on the screen",
      "Because the projector lens turns a diminished virtual image into a real image",
      "Because the lens forms a real, inverted image, so an upside-down slide appears the right way up",
    ],
    answerIndex: 3,
    explanation:
      "An object placed between F and 2F of a converging lens produces a real, magnified, INVERTED image on the far screen. Inserting the slide upside down cancels that inversion so the audience views the projected picture upright. Confusing vertical inversion with virtual left-right lateral inversion is a common slip.",
    difficulty: "core",
    hints: [
      "What is the orientation (upright or inverted) of any real image formed by a single converging lens?",
      "If the lens flips the object top-to-bottom, how should the object be oriented to look right-way-up on screen?",
    ],
    strategy: "Connect projector real-image inversion to slide orientation",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-17",
    question:
      "Extension (beyond 4PH1): A light ray leaves the top of an object and passes through the principal focus F on the object side before striking a converging lens. How does this ray travel after passing through the lens?",
    options: [
      "It emerges travelling parallel to the principal axis on the far side of the lens",
      "It passes straight through undeviated along its original diagonal line",
      "It bends toward the principal focus F on the far side of the lens",
      "It diverges sharply away from the principal axis as if from the optical centre",
    ],
    answerIndex: 0,
    explanation:
      "By the third standard ray rule (the reverse of the parallel-ray rule), a ray passing through F on the object side is refracted by the converging lens so that it emerges parallel to the principal axis. A common trap is confusing this with the ray through the optical centre, which goes straight through undeviated.",
    difficulty: "core",
    hints: [
      "Parallel rays converge at F — now imagine running that path in reverse.",
      "What happens when a ray passes through F before hitting the lens?",
    ],
    strategy: "Use reversibility of light paths for the focal ray",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-18",
    question:
      "A narrow beam of pure monochromatic red laser light enters a triangular glass prism at an angle to the normal. What happens to the beam as it passes through the prism?",
    options: [
      "It disperses into a full rainbow spectrum from red to violet on the screen",
      "It passes straight through the prism without refracting because it has only one colour",
      "It refracts and changes direction, but does not disperse into a spectrum of colours",
      "It changes frequency inside the glass and emerges as shorter-wavelength blue light",
    ],
    answerIndex: 2,
    explanation:
      "Monochromatic red light consists of a single wavelength (and single refractive index in glass), so it refracts and bends at both faces of the prism without splitting into other colours. A widespread misconception is thinking any light passing through a prism automatically produces a rainbow, or that glass creates extra colours.",
    difficulty: "challenge",
    hints: [
      "What does 'monochromatic' mean in terms of wavelengths present in the beam?",
      "Can a beam containing only one wavelength split into multiple different colours?",
    ],
    strategy: "Separate refraction from dispersion for single-wavelength light",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-19",
    question:
      "Extension (beyond 4PH1): A converging lens forms a sharp real image 1.5 cm tall at a distance of 10 cm from the lens. If the object was placed 40 cm from the lens, what is the height of the object?",
    options: ["0.38 cm", "6.0 cm", "4.0 cm", "2.7 cm"],
    answerIndex: 1,
    explanation:
      "First calculate magnification from the distances: m = image distance / object distance = 10 / 40 = 0.25 (diminished). Since m = image height / object height, object height = image height / m = 1.5 / 0.25 = 6.0 cm. Multiplying 1.5 × 0.25 = 0.38 cm is a frequent trap — always check that a closer image must be smaller than the object.",
    difficulty: "challenge",
    hints: [
      "Use magnification = image distance / object distance to find m first.",
      "Since the image is closer to the lens (10 cm) than the object (40 cm), should the object be taller or shorter than 1.5 cm?",
      "Rearrange m = image height / object height to solve for object height.",
    ],
    strategy: "Find magnification from distances, then check physical size direction",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
  {
    id: "phys-waves-bm4-20",
    question:
      "Extension (beyond 4PH1): Two converging lenses are compared: Lens X has a power of 5.0 D, while Lens Y has a focal length of 12.5 cm. Which lens is more powerful, and why?",
    options: [
      "Lens X is more powerful because 12.5 cm is numerically larger than 5.0 D",
      "Lens X is more powerful because its focal length of 20 cm bends rays more sharply than 12.5 cm",
      "Both lenses have the same power because they are both converging glass lenses",
      "Lens Y is more powerful (8.0 D) because it has a shorter focal length than Lens X (20 cm)",
    ],
    answerIndex: 3,
    explanation:
      "Converting to the same units: Lens X has f = 1 / 5.0 = 0.20 m = 20 cm, whereas Lens Y has f = 0.125 m so P = 1 / 0.125 = 8.0 D. A more powerful lens bends parallel rays more strongly and therefore has a shorter focal length, making Lens Y more powerful. A common mistake is thinking a longer focal length corresponds to a stronger lens.",
    difficulty: "challenge",
    hints: [
      "Convert both lenses to the same quantity — either both in dioptres (D) or both in focal length (m or cm).",
      "Recall P = 1 / f (with f in metres): does a shorter focal length mean higher or lower power?",
    ],
    strategy: "Convert both lenses to common units before comparing power",
    guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-waves-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Mixed waves, refraction practicals, apparent depth, diffraction and total internal reflection.",
    questions: [
      {
        id: "phys-waves-bm5-01",
        question:
          "Which pair consists of one transverse wave and one longitudinal wave?",
        options: [
          "Visible light waves and radio waves",
          "Water surface waves and seismic P-waves",
          "Sound waves in air and seismic P-waves",
          "Waves on a stretched string and microwaves",
        ],
        answerIndex: 1,
        explanation:
          "Water surface waves are transverse (oscillation perpendicular to travel) whereas seismic P-waves are longitudinal (oscillation parallel to travel). Visible light, radio waves, microwaves, and waves on a string are all transverse, while sound and P-waves are both longitudinal — mixing up electromagnetic waves as longitudinal is a common trap.",
        difficulty: "warmup",
        hints: [
          "Recall that ALL electromagnetic waves (light, radio, microwaves) are transverse.",
          "Identify which standard examples in the guide are longitudinal (sound in air, seismic P-waves).",
        ],
        strategy: "Classify each wave in the pair as transverse or longitudinal",
        guideRef: "Describing Waves",
      },
      {
        id: "phys-waves-bm5-02",
        question:
          "In a longitudinal wave travelling along a stretched spring, what does the distance from the centre of one compression to the centre of the very next compression equal?",
        options: [
          "Half of one wavelength of the wave",
          "The amplitude of the oscillation",
          "Twice the wavelength of the wave",
          "One complete wavelength of the wave",
        ],
        answerIndex: 3,
        explanation:
          "Wavelength is the distance between any two successive points in phase — for a longitudinal wave this is the distance from one compression to the next compression (or one rarefaction to the next rarefaction). Confusing compression-to-compression with half a wavelength (which is compression to adjacent rarefaction) is a common mistake.",
        difficulty: "warmup",
        hints: [
          "Recall the general definition of wavelength: the distance between two successive points in phase.",
          "Adjacent compressions are analogous to adjacent crests on a transverse wave.",
        ],
        strategy: "Match longitudinal compressions to transverse crests",
        guideRef: "Describing Waves",
      },
      {
        id: "phys-waves-bm5-03",
        question:
          "A signal generator drives a loudspeaker at a frequency of 850 Hz. Taking the speed of sound in air as 340 m/s, what is the wavelength of the sound produced?",
        options: ["0.40 m", "2.50 m", "0.80 m", "1.25 m"],
        answerIndex: 0,
        explanation:
          "Rearranging v = fλ gives λ = v / f = 340 / 850 = 0.40 m. The most common exam slip is dividing the larger number by the smaller number (850 / 340 = 2.50 m), which incorrectly calculates f / v instead of v / f.",
        difficulty: "core",
        hints: [
          "Rearrange the wave equation v = fλ to make wavelength λ the subject.",
          "Divide speed (340 m/s) by frequency (850 Hz) — do not automatically divide the bigger number by the smaller.",
        ],
        strategy: "Rearrange algebraically before substituting numbers",
        guideRef: "Wave Quantities and the Wave Equation",
      },
      {
        id: "phys-waves-bm5-04",
        question:
          "An oscilloscope trace shows that the time for one complete oscillation of a sound wave is 5.0 ms. What is the frequency of this sound wave?",
        options: ["0.20 Hz", "20 Hz", "200 Hz", "500 Hz"],
        answerIndex: 2,
        explanation:
          "First convert milliseconds to seconds: T = 5.0 ms = 5.0 × 10⁻³ s = 0.0050 s. Then f = 1 / T = 1 / 0.0050 = 200 Hz. Forgetting the milli- prefix (1 / 5.0 = 0.20 Hz) or miscounting zeros (20 Hz) are the classic traps.",
        difficulty: "core",
        hints: [
          "Convert 5.0 ms into seconds using 1 s = 1000 ms.",
          "Substitute T in seconds into f = 1 / T.",
        ],
        strategy: "Convert prefix units to base SI before inverting",
        guideRef: "Wave Quantities and the Wave Equation",
      },
      {
        id: "phys-waves-bm5-05",
        question:
          "A student places a 6.0 cm tall chess piece 15 cm in front of a flat vertical plane mirror. Which statement correctly describes the image formed?",
        options: [
          "Real, upright, 6.0 cm tall, and 15 cm behind the mirror",
          "Virtual, upright, 6.0 cm tall, and 15 cm behind the mirror",
          "Virtual, inverted, 6.0 cm tall, and 30 cm behind the mirror",
          "Virtual, upright, 3.0 cm tall, and 15 cm behind the mirror",
        ],
        answerIndex: 1,
        explanation:
          "A plane mirror always forms a virtual, upright, same-size (6.0 cm), laterally inverted image at the same distance behind the mirror (15 cm) as the object is in front. Common traps are writing 'real' instead of 'virtual' or confusing the 30 cm object-to-image distance with the distance behind the mirror.",
        difficulty: "warmup",
        hints: [
          "Check the five standard properties of a plane mirror image.",
          "Read carefully: does it ask for distance behind the mirror or distance from the object?",
        ],
        strategy: "Verify each plane-mirror property individually",
        guideRef: "Reflection of Light",
      },
      {
        id: "phys-waves-bm5-06",
        question:
          "A simple periscope uses two plane mirrors set at 45° to the horizontal. A horizontal ray from a distant object strikes the upper mirror. Through what total angle is the ray turned by the upper mirror alone?",
        options: ["90°", "45°", "180°", "135°"],
        answerIndex: 0,
        explanation:
          "The horizontal ray strikes the 45° mirror at an angle of incidence of 45° to the normal and reflects at 45° on the other side of the normal, travelling vertically downward. The total change in direction is 45° + 45° = 90°. Students often answer 45° by confusing the angle of incidence with the total turning angle.",
        difficulty: "core",
        hints: [
          "The ray arrives horizontally and reflects vertically downward toward the lower mirror.",
          "Add the angle of incidence (45°) and angle of reflection (45°) to find the total turn.",
        ],
        strategy: "Sketch the incoming horizontal and outgoing vertical rays",
        guideRef: "Reflection of Light",
      },
      {
        id: "phys-waves-bm5-07",
        question:
          "In the required practical investigating refraction through a rectangular glass block, a student wants to determine the refractive index n directly from the gradient of a straight-line graph. Which quantities should be plotted?",
        options: [
          "Angle i on the y-axis against angle r on the x-axis",
          "sin r on the y-axis against sin i on the x-axis",
          "cos i on the y-axis against cos r on the x-axis",
          "sin i on the y-axis against sin r on the x-axis",
        ],
        answerIndex: 3,
        explanation:
          "Snell's law rearranges to sin i = n × sin r, which matches y = mx through the origin when sin i is plotted on the y-axis and sin r on the x-axis, making the gradient equal to n. Plotting i against r gives a curve rather than a straight line, and swapping the axes gives gradient = 1 / n.",
        difficulty: "core",
        hints: [
          "Compare Snell's law (sin i = n sin r) with the straight-line equation y = mx.",
          "To make the gradient m equal n (not 1 / n), which term must go on the y-axis?",
        ],
        strategy: "Match Snell's law to y = mx to identify axes",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm5-08",
        question:
          "When carrying out the glass-block refraction practical with optical pins, why should you keep your eye directly in line with the pins and mark crosses with a sharp pencil?",
        options: [
          "To increase the refractive index of the glass block during the experiment",
          "To force the light ray to travel faster inside the block and reduce dispersion",
          "To avoid parallax error and mark precise ray paths before measuring angles from the normal",
          "To ensure the angle of refraction is always equal to the angle of incidence",
        ],
        answerIndex: 2,
        explanation:
          "Sighting along the line of the pins, so that each pin hides the one behind it, prevents parallax error, and a sharp pencil marks thin, precise points so the drawn ray and normal yield accurate protractor measurements of i and r. Practical precautions reduce measurement uncertainty; they never alter physical constants like refractive index or speed.",
        difficulty: "core",
        hints: [
          "Think about the specific measurement errors caused by viewing pins from an angle or drawing thick pencil lines.",
          "Remember that experimental technique improves accuracy rather than changing the physics of the glass.",
        ],
        strategy: "Link practical precautions to reducing measurement error",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm5-09",
        question:
          "A straight drinking straw stands at an angle in a clear glass of water and appears sharply bent at the water surface. What causes this optical illusion?",
        options: [
          "Light from the submerged straw bends away from the normal on leaving water into air, shifting its apparent position upward",
          "Light from the submerged straw bends toward the normal on leaving water into air, shifting its apparent position downward",
          "Light from the straw above the water reflects off the water surface and creates a real image below the glass",
          "Water waves diffract the light from the submerged straw so its frequency increases on entering air",
        ],
        answerIndex: 0,
        explanation:
          "Light travelling from the underwater part of the straw passes from water (denser) into air (less dense), speeding up and bending away from the normal. Tracing those rays backward in straight lines shifts the apparent position of the submerged straw upward and sideways, making it appear bent. Saying the light bends toward the normal is the most common error.",
        difficulty: "core",
        hints: [
          "Which way does light travel — from the submerged straw to your eye, or from your eye to the straw?",
          "Does light leaving water into air bend toward or away from the normal?",
        ],
        strategy: "Trace light from submerged object into air and back-project",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm5-10",
        question:
          "Why is a semicircular glass block used when measuring the critical angle of glass in a laboratory experiment?",
        options: [
          "Because semicircular glass has a much higher refractive index than a rectangular block",
          "Because the curved face causes total internal reflection before the light reaches the flat face",
          "Because the curved surface disperses white light so only one colour reaches the flat face",
          "Because a ray aimed at the centre of the flat face enters the curved face along a normal without bending",
        ],
        answerIndex: 3,
        explanation:
          "Every radius of a circle meets the curved edge at 90°, so any ray aimed at the centre of the flat face enters along the normal (i = 0°) and continues straight without refracting until it strikes the flat glass-air boundary from inside. This lets you vary and measure the internal angle cleanly at the flat face alone.",
        difficulty: "core",
        hints: [
          "What angle does a radius make with the curved surface of a semicircle?",
          "Recall what happens to a light ray crossing a boundary at i = 0° (along the normal).",
        ],
        strategy: "Use circle geometry to see why entry refraction is eliminated",
        guideRef: "Total Internal Reflection and Critical Angle",
      },
      {
        id: "phys-waves-bm5-11",
        question:
          "A medical endoscope uses thin glass optical fibres to carry light around curves inside a patient's body. What happens if an optical fibre is bent too tightly?",
        options: [
          "The refractive index of the glass increases and blocks the light signal",
          "Light strikes the fibre wall at an angle smaller than the critical angle and escapes by refraction",
          "The light slows down to zero because its wavelength becomes longer than the fibre",
          "Light reflects back toward the light source at 90° by total internal reflection",
        ],
        answerIndex: 1,
        explanation:
          "Optical fibres guide light only while rays hit the wall at angles greater than the critical angle. Bending the fibre too sharply makes rays meet the boundary more steeply (closer to the normal), so the angle of incidence drops below the critical angle and light leaks out by refraction. A common trap is thinking a sharper bend increases the angle of incidence.",
        difficulty: "core",
        hints: [
          "What condition on the angle of incidence is needed to keep light trapped by total internal reflection?",
          "If the wall curves sharply into the ray's path, does the ray hit closer to the normal (smaller i) or more glancing (larger i)?",
        ],
        strategy: "Test whether a sharp bend pushes i below the critical angle",
        guideRef: "Total Internal Reflection and Critical Angle",
      },
      {
        id: "phys-waves-bm5-12",
        question:
          "Extension (beyond 4PH1): Long-wavelength radio signals can often be received in a valley behind a large hill, whereas shorter-wavelength television signals are blocked. Which wave phenomenon explains this?",
        options: [
          "Total internal reflection of radio waves off the hillside",
          "Refraction of radio waves slowing down as they pass over rock",
          "Diffraction, because longer wavelengths spread more strongly around large obstacles",
          "Dispersion, because radio waves split into multiple colours over hills",
        ],
        answerIndex: 2,
        explanation:
          "Waves diffract (spread) around obstacles much more strongly when their wavelength is comparable to the obstacle size. Long-wavelength radio waves diffract over hills into valleys, whereas much shorter television wavelengths travel nearly straight past the ridge. Confusing diffraction around an obstacle with refraction is a frequent slip.",
        difficulty: "warmup",
        hints: [
          "Notice that the waves are spreading around the edge of a large obstacle (a hill), not crossing into a new medium.",
          "Which wave behaviour becomes stronger when wavelength is longer?",
        ],
        strategy: "Match obstacle spreading to diffraction and wavelength",
        guideRef: "Diffraction",
      },
      {
        id: "phys-waves-bm5-13",
        question:
          "Extension (beyond 4PH1): In a ripple tank, plane water waves arrive at a barrier with a gap MUCH narrower than their wavelength. Which description best matches what happens?",
        options: [
          "The waves pass straight through with flat wavefronts and maximum energy transfer",
          "The wavelength shrinks to match the narrow gap so the waves speed up after leaving",
          "No diffraction occurs at all because the gap must be wider than the wavelength to bend waves",
          "The emerging wavefronts curve strongly into semicircles, but very little energy gets through",
        ],
        answerIndex: 3,
        explanation:
          "When a gap is much narrower than the wavelength, the waves that emerge fan out strongly in almost semicircular wavefronts as if from a point source, but most of the wave is blocked by the barrier so very little energy passes through. Students often assume narrower gaps always transmit more wave energy or think diffraction stops below one wavelength.",
        difficulty: "core",
        hints: [
          "Consider both the shape of the emerging wavefronts AND how much of the incident wave can fit through a tiny slit.",
          "Recall the three gap-size regimes in the guide: much wider, about equal, and much narrower than λ.",
        ],
        strategy: "Check both spreading and transmitted energy for a tiny gap",
        guideRef: "Diffraction",
      },
      {
        id: "phys-waves-bm5-14",
        question:
          "Extension (beyond 4PH1): Which everyday device uses a converging lens to bring light rays to a focus further forward onto the retina of the eye?",
        options: [
          "Spectacles prescribed to correct long sight (hyperopia)",
          "A periscope designed to look over a high wall",
          "A triangular prism used to split sunlight into a spectrum",
          "A plane mirror mounted inside a camera viewfinder",
        ],
        answerIndex: 0,
        explanation:
          "In long sight (hyperopia), the eye focuses nearby light behind the retina; a converging lens pre-converges the incoming rays to bring the focus forward onto the retina. Confusing converging lens uses with prism dispersion or mirror reflection is a common error.",
        difficulty: "core",
        hints: [
          "Look for the optical application that specifically assists the human eye in focusing onto the retina.",
          "Recall the four converging-lens uses listed in the guide: magnifying glass, camera/eye, projector, and long-sight spectacles.",
        ],
        strategy: "Match optical defect to converging-lens action",
        guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
      },
      {
        id: "phys-waves-bm5-15",
        question:
          "A transverse wave travels along a rope at 12 m/s with a frequency of 15 Hz. What is the horizontal distance between a crest and the very next adjacent trough?",
        options: ["0.80 m", "1.25 m", "0.40 m", "0.63 m"],
        answerIndex: 2,
        explanation:
          "First find the full wavelength: λ = v / f = 12 / 15 = 0.80 m. The horizontal distance from a crest to the very next trough is half a wavelength: 0.80 / 2 = 0.40 m. Stopping at the full wavelength (0.80 m) or inverting v / f to 15 / 12 = 1.25 m are the two biggest traps.",
        difficulty: "challenge",
        hints: [
          "Calculate the full wavelength first using λ = v / f.",
          "Sketch one full wave cycle: what fraction of a wavelength lies between a crest and the very next trough?",
        ],
        strategy: "Compute full wavelength first, then take half for crest-to-trough",
        guideRef: "Wave Quantities and the Wave Equation",
      },
      {
        id: "phys-waves-bm5-16",
        question:
          "Two plane mirrors meet at a right angle (90°). A ray of light strikes the first mirror at an angle of incidence of 34°. What is its angle of incidence when it subsequently hits the second mirror?",
        options: ["34°", "56°", "68°", "22°"],
        answerIndex: 1,
        explanation:
          "At the first mirror, i₁ = r₁ = 34° from the first normal, so the reflected ray leaves at 90° − 34° = 56° to the first mirror surface. In the right-angled triangle formed with the two perpendicular mirrors, the ray meets the second mirror at 90° − 56° = 34° to its surface, giving an angle of incidence from the second normal of i₂ = 90° − 34° = 56°. Assuming the angle stays 34° on both mirrors is the standard trap.",
        difficulty: "challenge",
        hints: [
          "Sketch two perpendicular mirrors forming a 90° corner and draw the normal at each reflection point.",
          "Notice that the two normals are also perpendicular to each other, so i₁ + i₂ = 90°.",
        ],
        strategy: "Use the right-triangle angle sum for perpendicular mirrors",
        guideRef: "Reflection of Light",
      },
      {
        id: "phys-waves-bm5-17",
        question:
          "In a glass-block practical, a student plots sin i on the y-axis against sin r on the x-axis. The straight line of best fit passes through the origin and the point (sin r = 0.48, sin i = 0.72). What are the refractive index of the glass and the speed of light inside it? (c = 3.0 × 10⁸ m/s)",
        options: [
          "n = 0.67 and v = 4.5 × 10⁸ m/s",
          "n = 1.50 and v = 4.5 × 10⁸ m/s",
          "n = 1.24 and v = 2.4 × 10⁸ m/s",
          "n = 1.50 and v = 2.0 × 10⁸ m/s",
        ],
        answerIndex: 3,
        explanation:
          "The gradient of sin i versus sin r equals the refractive index: n = 0.72 / 0.48 = 1.50. Then the speed of light in the glass is v = c / n = (3.0 × 10⁸) / 1.50 = 2.0 × 10⁸ m/s. Common traps are inverting the gradient (0.48 / 0.72 = 0.67) or multiplying c × n to get an impossible speed greater than c (4.5 × 10⁸ m/s).",
        difficulty: "challenge",
        hints: [
          "Find the gradient of the line through (0, 0) and (0.48, 0.72): gradient = rise / run = sin i / sin r.",
          "That gradient is the refractive index n; check that n > 1.",
          "Use v = c / n and verify that light travels SLOWER in glass than in a vacuum.",
        ],
        strategy: "Extract n from graph gradient, then find v = c / n",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm5-18",
        question:
          "Green light has a wavelength of 360 nm while travelling inside a glass block of refractive index 1.50. When this light exits into air (n = 1.00), what happens to its frequency and what is its wavelength in air?",
        options: [
          "Frequency decreases; wavelength in air is 240 nm",
          "Frequency increases; wavelength in air is 540 nm",
          "Frequency stays constant; wavelength in air is 540 nm",
          "Frequency stays constant; wavelength in air is 240 nm",
        ],
        answerIndex: 2,
        explanation:
          "Frequency is fixed by the light source and never changes at a boundary. On leaving glass into air, the light speeds up by a factor of n = 1.50, so its wavelength increases by the same factor: λ_air = n × λ_glass = 1.50 × 360 = 540 nm. Dividing 360 by 1.50 (240 nm) is the classic trap from applying the air-to-glass formula backwards.",
        difficulty: "challenge",
        hints: [
          "Does crossing a boundary change the frequency of light?",
          "When light leaves glass into air, does its speed increase or decrease?",
          "Since v = fλ with constant f, wavelength changes by the same factor as speed.",
        ],
        strategy: "Hold frequency constant and scale wavelength up on exiting glass",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm5-19",
        question:
          "Three transparent materials have refractive indices P (n = 1.33), Q (n = 1.62), and R (n = 1.49). Which option ranks them from SMALLEST critical angle to LARGEST critical angle in air?",
        options: [
          "Material Q, then Material R, then Material P",
          "Material P, then Material R, then Material Q",
          "Material R, then Material Q, then Material P",
          "Material P, then Material Q, then Material R",
        ],
        answerIndex: 0,
        explanation:
          "Because sin c = 1 / n, a larger refractive index gives a smaller sin c and therefore a smaller critical angle (Q: 38.1°, R: 42.2°, P: 48.8°). Ranking from smallest to largest critical angle reverses the order of n: Q, then R, then P. Listing P, R, Q in order of increasing n is the main trap.",
        difficulty: "challenge",
        hints: [
          "Look at sin c = 1 / n: as n gets larger, does sin c get larger or smaller?",
          "Higher refractive index means a SMALLER critical angle.",
        ],
        strategy: "Use the inverse relationship between n and critical angle c",
        guideRef: "Total Internal Reflection and Critical Angle",
      },
      {
        id: "phys-waves-bm5-20",
        question:
          "How does the speed of red light compare with the speed of violet light in a vacuum and inside a triangular glass prism?",
        options: [
          "Red travels faster than violet in both a vacuum and glass",
          "Both travel at the same speed in a vacuum, but red travels faster than violet in glass",
          "Both travel at the same speed in a vacuum, but violet travels faster than red in glass",
          "Both travel at the exact same speed in a vacuum and inside glass",
        ],
        answerIndex: 1,
        explanation:
          "All electromagnetic waves travel at 3.0 × 10⁸ m/s in a vacuum, so red and violet have identical speeds there. Inside glass, violet has a higher refractive index (v = c / n) than red, so violet slows down more and bends more, leaving red travelling slightly faster than violet. Thinking violet is faster because it bends more is a very common misconception.",
        difficulty: "challenge",
        hints: [
          "Recall the speed of ALL colours of light in a vacuum.",
          "In glass, which colour has the higher refractive index n — red or violet — and what does v = c / n imply for its speed?",
        ],
        strategy: "Connect larger refraction of violet to higher n and lower speed",
        guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
      },
    ],
  },
  {
    id: "phys-waves-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic challenge: multi-step optics, wave transitions, critical angles, prisms and lens applications.",
    questions: [
      {
        id: "phys-waves-bm6-01",
        question:
          "On a top-down diagram of straight water ripples moving across a ripple tank, adjacent wavefronts are drawn 4.0 cm apart. What does this 4.0 cm separation represent?",
        options: [
          "The amplitude of the water wave measured from rest",
          "The period of oscillation of the vibrating dipper",
          "One complete wavelength between successive points in phase",
          "The distance the water molecules drift each second",
        ],
        answerIndex: 2,
        explanation:
          "Wavefronts connect points at the same phase (such as all the crests), so the distance between two consecutive wavefronts is one complete wavelength (4.0 cm). Students sometimes mistake the spacing between lines on a top-down diagram for the wave's vertical amplitude.",
        difficulty: "warmup",
        hints: [
          "Remember what each wavefront line connects — for example, every point along a crest.",
          "What is the distance from one crest to the very next crest called?",
        ],
        strategy: "Interpret adjacent wavefront spacing as one wavelength",
        guideRef: "Describing Waves",
      },
      {
        id: "phys-waves-bm6-02",
        question:
          "As a continuous sound wave travels horizontally from left to right through air, how does a single air molecule behave over several complete cycles?",
        options: [
          "It oscillates back and forth horizontally about its rest position with zero net travel",
          "It travels steadily from left to right at 340 m/s alongside the sound energy",
          "It oscillates vertically up and down perpendicular to the path of the sound",
          "It remains completely stationary while pressure rises and falls around it",
        ],
        answerIndex: 0,
        explanation:
          "Sound is a longitudinal wave, so each air molecule vibrates parallel (left and right) to the direction of wave travel, returning symmetrically to its equilibrium position with zero net displacement across full cycles. Saying the molecule travels at 340 m/s confuses energy propagation with matter transfer, while saying up and down describes a transverse wave.",
        difficulty: "core",
        hints: [
          "Is sound in air a transverse wave or a longitudinal wave?",
          "Recall that waves transfer energy without causing net transport of the medium.",
        ],
        strategy: "Combine longitudinal direction with zero net matter flow",
        guideRef: "Describing Waves",
      },
      {
        id: "phys-waves-bm6-03",
        question:
          "A microwave oven emits electromagnetic waves of frequency 2.4 × 10⁹ Hz travelling at 3.0 × 10⁸ m/s. What is the wavelength of these microwaves?",
        options: ["8.0 cm", "1.25 cm", "72 cm", "12.5 cm"],
        answerIndex: 3,
        explanation:
          "Using λ = v / f = (3.0 × 10⁸) / (2.4 × 10⁹) = 0.125 m = 12.5 cm. Common errors include inverting the ratio to f / v = 8.0, slipping by a power of 10 to get 1.25 cm, or multiplying 3.0 × 2.4 instead of dividing.",
        difficulty: "core",
        hints: [
          "Rearrange v = fλ to λ = v / f.",
          "Divide 3.0 × 10⁸ by 2.4 × 10⁹ to get the answer in metres, then multiply by 100 to convert to centimetres.",
        ],
        strategy: "Handle standard-form powers before converting m to cm",
        guideRef: "Wave Quantities and the Wave Equation",
      },
      {
        id: "phys-waves-bm6-04",
        question:
          "A vibration generator sends waves of frequency 25 Hz and wavelength 0.32 m along a long stretched cord. How far does a single wave crest travel along the cord in 4.0 seconds?",
        options: ["8.0 m", "32 m", "2.0 m", "1.28 m"],
        answerIndex: 1,
        explanation:
          "First find the wave speed: v = fλ = 25 × 0.32 = 8.0 m/s. Then distance travelled = speed × time = 8.0 × 4.0 = 32 m. Stopping after finding the speed (8.0 m) or dividing by 4.0 s instead of multiplying (2.0 m) are frequent two-step traps.",
        difficulty: "core",
        hints: [
          "First calculate the speed of the wave using v = fλ.",
          "Then apply distance = speed × time for t = 4.0 s.",
        ],
        strategy: "Chain v = fλ with distance = speed × time",
        guideRef: "Wave Quantities and the Wave Equation",
      },
      {
        id: "phys-waves-bm6-05",
        question:
          "A card printed with large capital letters is held directly in front of a vertical plane mirror. Which set of letters still reads identically when laterally inverted in the mirror?",
        options: ["B, E, K, P", "F, L, N, R", "A, H, M, T", "C, D, G, S"],
        answerIndex: 2,
        explanation:
          "A plane mirror swaps left and right (lateral inversion) without flipping top and bottom. Letters with a vertical line of symmetry — A, H, M, and T — look identical when reversed left-to-right, whereas letters like B, C, D, E, K only have horizontal symmetry (which is unchanged by a top-bottom flip, not a left-right swap).",
        difficulty: "core",
        hints: [
          "Lateral inversion swaps left and right — look for letters symmetric across a VERTICAL mirror line down their middle.",
          "Check letters like B, C, E carefully: their symmetry line is horizontal, so reversing left-to-right changes how they look.",
        ],
        strategy: "Test vertical-axis symmetry for lateral inversion",
        guideRef: "Reflection of Light",
      },
      {
        id: "phys-waves-bm6-06",
        question:
          "Light in air enters two different transparent blocks, Block X and Block Y, at the same angle of incidence of 50°. Inside Block X the angle of refraction is 34°, while inside Block Y it is 27°. Which conclusion is correct?",
        options: [
          "Block X has the higher refractive index, so light travels slower in Block X than in Block Y",
          "Block Y has the higher refractive index, so light travels faster in Block Y than in Block X",
          "Both blocks have the same refractive index because the angle of incidence in air is identical",
          "Block Y has the higher refractive index, so light travels slower in Block Y than in Block X",
        ],
        answerIndex: 3,
        explanation:
          "Because sin i is the same (sin 50°), a smaller angle of refraction r gives a smaller sin r and therefore a larger refractive index n = sin i / sin r. Block Y bends the light closer to the normal (27° < 34°), so Block Y has the higher refractive index and lower light speed (v = c / n). Linking higher refractive index to faster speed is a common misconception.",
        difficulty: "core",
        hints: [
          "Compare how strongly each block bends light toward the normal from 50°.",
          "From n = sin i / sin r and v = c / n, does a smaller r mean higher or lower n and speed?",
        ],
        strategy: "Compare bending strength directly via n = sin i / sin r and v = c / n",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm6-07",
        question:
          "When plane wavefronts of light pass obliquely from air into a glass block, why does the direction of travel bend toward the normal?",
        options: [
          "The edge of each wavefront entering the glass first slows down while the rest still moves faster in air",
          "The edge of each wavefront entering the glass first speeds up while the rest stays slower in air",
          "The frequency of the wavefronts drops on entering glass while their speed remains constant",
          "Glass pulls the light sideways with a magnetic force acting perpendicular to the normal",
        ],
        answerIndex: 0,
        explanation:
          "Wavefronts stay continuous across the boundary: the part of each wavefront that enters the denser glass first slows down while the part still in air keeps moving faster, causing the wavefront to swing round and bend the ray toward the normal. Claiming the entering edge speeds up reverses the bending direction.",
        difficulty: "core",
        hints: [
          "Picture a row of marchers stepping diagonally from tarmac onto mud: which end slows down first?",
          "How does slowing one side of a wavefront while the other side moves faster tilt the wavefront?",
        ],
        strategy: "Use the continuous-wavefront tilt model of refraction",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm6-08",
        question:
          "In a pair of binoculars, a 45°–45°–90° glass prism (n = 1.50, critical angle ≈ 42°) receives a beam entering its longest face perpendicularly. Inside the glass, the beam hits each of the two shorter perpendicular faces at 45° before exiting the longest face. Through what total angle is the beam turned?",
        options: ["90°", "180°", "45°", "135°"],
        answerIndex: 1,
        explanation:
          "Entering the longest face at i = 0° causes no bending. Inside the glass, 45° > 42° so the ray undergoes total internal reflection at the first shorter face (turning 90°) and again at the second shorter face (turning another 90°), emerging parallel to its incoming path in the opposite direction — a total turn of 180°. Remembering only the single-reflection periscope case (90°) is the classic trap.",
        difficulty: "core",
        hints: [
          "Count how many internal reflections occur at 45° inside this prism arrangement.",
          "Each 45° total internal reflection turns the beam by 90°.",
        ],
        strategy: "Add the 90° turn from each consecutive TIR face",
        guideRef: "Total Internal Reflection and Critical Angle",
      },
      {
        id: "phys-waves-bm6-09",
        question:
          "Extension (beyond 4PH1): A musician plays first a low-pitched bass note and then a high-pitched treble note through an open classroom doorway. Assuming constant sound speed in air, how does the diffraction of the two notes compare?",
        options: [
          "The high-pitched note diffracts more because higher frequency waves always bend more around corners",
          "Both notes diffract by the exact same amount because both travel through air at the same speed",
          "Neither note diffracts because sound waves only diffract when passing through liquids",
          "The low-pitched note diffracts more because its lower frequency gives it a longer wavelength",
        ],
        answerIndex: 3,
        explanation:
          "Since v = fλ and speed v is constant, a lower-pitched (lower frequency) note has a longer wavelength. Longer wavelengths spread out more strongly around doorway-sized gaps and corners than shorter high-pitched wavelengths. Students often mistakenly equate higher frequency with greater diffraction.",
        difficulty: "core",
        hints: [
          "How are pitch, frequency, and wavelength related when speed is constant?",
          "Which diffracts more strongly through a gap — a longer wavelength or a shorter wavelength?",
        ],
        strategy: "Link low pitch -> low frequency -> long wavelength -> stronger diffraction",
        guideRef: "Diffraction",
      },
      {
        id: "phys-waves-bm6-10",
        question:
          "Extension (beyond 4PH1): When a camera photographs a distant tree positioned well beyond 2F, what type of image does its converging lens form on the light sensor?",
        options: [
          "Real, inverted, and diminished",
          "Virtual, upright, and diminished",
          "Real, inverted, and magnified",
          "Real, upright, and the same size",
        ],
        answerIndex: 0,
        explanation:
          "An object beyond 2F forms a real, inverted, diminished image between F and 2F on the opposite side of a converging lens — allowing a large distant tree to fit onto a tiny camera sensor (or the eye's retina). Choosing 'upright' because photographs look upright after processing is a common trap.",
        difficulty: "warmup",
        hints: [
          "Can the camera sensor capture a virtual image, or must the image be real?",
          "Compare the size of the tree with the tiny sensor inside a camera.",
        ],
        strategy: "Apply the beyond-2F converging lens case to cameras",
        guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
      },
      {
        id: "phys-waves-bm6-11",
        question:
          "Extension (beyond 4PH1): To estimate the focal length of a converging lens in a classroom, a student focuses a sharp image of a very distant window onto a white card. Which distance equals the focal length?",
        options: [
          "The distance from the distant window to the optical centre of the lens",
          "Half the distance from the lens to the sharp image on the white card",
          "The distance from the optical centre of the lens to the sharp image on the white card",
          "Twice the distance from the lens to the sharp image on the white card",
        ],
        answerIndex: 2,
        explanation:
          "Light rays arriving from a very distant object are effectively parallel to the principal axis, so a converging lens focuses them onto the principal focus F. Therefore, the distance from the optical centre of the lens to the sharp image on the card equals the focal length f. Halving or doubling this distance confuses the distant-object case with the 2F case.",
        difficulty: "core",
        hints: [
          "How do light rays from a very distant object arrive at the lens — diverging strongly or nearly parallel?",
          "Where does a converging lens bring parallel rays to a sharp focus?",
        ],
        strategy: "Treat rays from a distant object as parallel rays focusing at F",
        guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
      },
      {
        id: "phys-waves-bm6-12",
        question:
          "White light passes through a triangular glass prism to form a visible spectrum on a screen. Comparing orange light and blue light from this spectrum, which statement is correct?",
        options: [
          "Orange light has a higher refractive index in glass than blue light and is deviated more",
          "Blue light has a higher refractive index in glass than orange light and is deviated more",
          "Blue light has a longer wavelength than orange light and travels faster inside the glass",
          "Orange light and blue light have the same refractive index in glass but enter at different angles",
        ],
        answerIndex: 1,
        explanation:
          "In ROYGBIV order, blue lies closer to the violet end than orange, meaning blue has a shorter wavelength, a higher refractive index in glass, and a slower speed in glass, so it is refracted (deviated) more strongly than orange. Reversing the wavelength or refractive-index order of blue and orange is the typical slip.",
        difficulty: "core",
        hints: [
          "Locate orange and blue in the spectrum order ROYGBIV (least refracted to most refracted).",
          "Higher refractive index in glass causes greater bending (deviation).",
        ],
        strategy: "Locate both colours in ROYGBIV to compare n and deviation",
        guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
      },
      {
        id: "phys-waves-bm6-13",
        question:
          "Two waves of the same frequency travel along identical strings at the same wave speed. Wave P has half the amplitude of Wave Q. How do the wavelength and energy of Wave P compare with Wave Q?",
        options: [
          "Wave P has the same wavelength and one quarter of the energy of Wave Q",
          "Wave P has the same wavelength and half the energy of Wave Q",
          "Wave P has half the wavelength and one quarter of the energy of Wave Q",
          "Wave P has the same wavelength and four times the energy of Wave Q",
        ],
        answerIndex: 0,
        explanation:
          "With the same speed v and the same frequency f, the wavelength λ = v / f is the same for both waves: amplitude does not affect wavelength. For waves of the same frequency, energy is proportional to amplitude squared (energy ∝ A²), so halving the amplitude reduces the energy to (1/2)² = 1/4. Picking 'half the energy' falls into the linear-amplitude trap instead of squaring the amplitude factor.",
        difficulty: "challenge",
        hints: [
          "Use λ = v / f: do v or f differ between the two waves?",
          "Use energy ∝ A² to see how multiplying A by 1/2 changes energy.",
        ],
        strategy: "Wavelength depends only on v and f; energy scales with A²",
        guideRef: "Wave Quantities and the Wave Equation",
      },
      {
        id: "phys-waves-bm6-14",
        question:
          "A small lamp stands 18 cm in front of a vertical plane mirror. Keeping the lamp fixed in place, the mirror is moved 5 cm further away from the lamp. How far does the virtual image move, and in which direction?",
        options: [
          "5 cm further away from the lamp",
          "5 cm closer toward the lamp",
          "10 cm further away from the lamp",
          "23 cm further away from the lamp",
        ],
        answerIndex: 2,
        explanation:
          "Initially the lamp is 18 cm from the mirror, so the image is 18 + 18 = 36 cm from the lamp. After moving the mirror 5 cm further away, the lamp is 23 cm from the mirror, so the image is 23 cm behind it — 23 + 23 = 46 cm from the lamp. The image therefore moves 46 − 36 = 10 cm further away from the lamp. Answering 5 cm forgets that both the front and back distances increase by 5 cm.",
        difficulty: "challenge",
        hints: [
          "Calculate the initial lamp-to-image distance (double 18 cm).",
          "Calculate the new lamp-to-mirror distance (18 + 5 = 23 cm), then double it to get the new lamp-to-image distance.",
          "Subtract the initial distance from the new distance.",
        ],
        strategy: "Track image position relative to the fixed lamp before and after",
        guideRef: "Reflection of Light",
      },
      {
        id: "phys-waves-bm6-15",
        question:
          "A ray of light in air strikes the flat surface of still water (n = 1.33) at an angle of incidence of 45.0°. What is the angle of refraction in the water (to 1 d.p.)?",
        options: ["33.8°", "70.1°", "57.9°", "32.1°"],
        answerIndex: 3,
        explanation:
          "From Snell's law, sin r = sin i / n = sin 45.0° / 1.33 = 0.7071 / 1.33 = 0.5317, so r = arcsin(0.5317) = 32.1°. Dividing the angle directly without taking sine gives 45.0° / 1.33 = 33.8°, multiplying instead of dividing gives 70.1° (bending the wrong way), and subtracting from 90° gives the surface angle 57.9°.",
        difficulty: "challenge",
        hints: [
          "Rearrange n = sin i / sin r to sin r = sin i / n.",
          "Evaluate sin 45.0° before dividing by 1.33 — never divide angles directly.",
          "Take arcsin of your result and verify r < 45.0° since water is denser than air.",
        ],
        strategy: "Use sines (never raw angles) in Snell's law and check r < i",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm6-16",
        question:
          "Violet light of frequency 7.5 × 10¹⁴ Hz passes from a vacuum (c = 3.0 × 10⁸ m/s) into dense flint glass of refractive index 1.60. What is the wavelength of this light inside the flint glass?",
        options: ["400 nm", "250 nm", "640 nm", "160 nm"],
        answerIndex: 1,
        explanation:
          "First find the vacuum wavelength: λ_vacuum = c / f = (3.0 × 10⁸) / (7.5 × 10¹⁴) = 4.0 × 10⁻⁷ m = 400 nm. Inside the flint glass, frequency stays unchanged while speed and wavelength shrink by the factor n: λ_glass = 400 / 1.60 = 250 nm. Stopping at 400 nm gives the vacuum wavelength, while multiplying 400 × 1.60 = 640 nm goes the wrong way.",
        difficulty: "challenge",
        hints: [
          "First find the wavelength in a vacuum using λ = c / f (remember 1 nm = 10⁻⁹ m).",
          "Inside glass of refractive index n = 1.60, does the wavelength become shorter or longer?",
          "Divide the vacuum wavelength by n = 1.60.",
        ],
        strategy: "Find vacuum wavelength from c / f, then divide by n",
        guideRef: "Refraction and Refractive Index",
      },
      {
        id: "phys-waves-bm6-17",
        question:
          "A ray of light travelling inside a glass block (n = 1.50, critical angle 41.8°) strikes the glass-air boundary at an angle of 32° to the glass surface. What is the total angle between the incident ray and the reflected ray?",
        options: ["116°", "64°", "58°", "32°"],
        answerIndex: 0,
        explanation:
          "First find the angle of incidence measured from the normal: i = 90° − 32° = 58°. Because 58° exceeds the critical angle (41.8°), total internal reflection occurs with r = 58°, making the total angle between the incident and reflected rays i + r = 58° + 58° = 116°. Common traps are doubling the surface angle (64°) or giving only the single angle of reflection (58°).",
        difficulty: "challenge",
        hints: [
          "Convert the 32° angle to the glass surface into an angle of incidence measured from the normal.",
          "Compare that angle of incidence with the 41.8° critical angle to confirm TIR occurs.",
          "Add i + r to get the TOTAL angle between the incident and reflected rays.",
        ],
        strategy: "Measure from normal, confirm i > c, then sum i + r",
        guideRef: "Total Internal Reflection and Critical Angle",
      },
      {
        id: "phys-waves-bm6-18",
        question:
          "A student claims that shining a laser from air into a glass block (n = 1.50) at an angle of incidence of 80° will cause total internal reflection because 80° is greater than glass's critical angle of 42°. Why is the student incorrect?",
        options: [
          "Because laser light is monochromatic and can never undergo total internal reflection",
          "Because the critical angle of glass in air is 85°, so 80° is still too small",
          "Because total internal reflection only happens when light enters along the normal at 0°",
          "Because light is travelling from a less dense into a denser medium, so it bends toward the normal and refracts",
        ],
        answerIndex: 3,
        explanation:
          "Total internal reflection requires BOTH that i > c AND that light travels from a denser medium toward a less dense medium. Going from air into glass, light slows down and bends toward the normal (r < i < 90°), so it always refracts into the glass even at 80°. Focusing only on the 'i > c' condition while ignoring the travel direction is a classic exam error.",
        difficulty: "challenge",
        hints: [
          "Check BOTH necessary conditions for total internal reflection.",
          "Which medium is optically denser — air or glass — and which way is the laser travelling?",
        ],
        strategy: "Verify both TIR conditions: denser-to-less-dense AND i > c",
        guideRef: "Total Internal Reflection and Critical Angle",
      },
      {
        id: "phys-waves-bm6-19",
        question:
          "Extension (beyond 4PH1): In a ripple tank, water waves of wavelength 3.0 cm pass through a 3.0 cm gap and diffract strongly. Without moving the barriers or changing the water depth, the dipper's frequency is doubled. How does the diffraction pattern change?",
        options: [
          "Diffraction increases because doubling the frequency doubles the wavelength",
          "Diffraction decreases because the wavelength halves, making the gap wider relative to the wavelength",
          "Diffraction stays unchanged because the physical width of the gap was not altered",
          "Diffraction stops completely because higher-frequency water waves cannot spread around barriers",
        ],
        answerIndex: 1,
        explanation:
          "With unchanged water depth, wave speed v remains constant. Doubling the frequency halves the wavelength (from 3.0 cm to 1.5 cm) via λ = v / f. Because the 3.0 cm gap is now twice the wavelength (wider relative to λ), the waves spread less. Assuming diffraction depends only on physical gap width ignores the gap-to-wavelength ratio.",
        difficulty: "challenge",
        hints: [
          "Constant water depth means wave speed v does not change.",
          "Use λ = v / f to find the new wavelength when frequency doubles.",
          "Now compare the 3.0 cm gap with the new 1.5 cm wavelength: does spreading increase or decrease?",
        ],
        strategy: "Link constant-speed frequency change to gap-to-wavelength ratio",
        guideRef: "Diffraction",
      },
      {
        id: "phys-waves-bm6-20",
        question:
          "Extension (beyond 4PH1): A converging lens has a power of 8.0 D. A small object is placed 10 cm from the optical centre of this lens. Which description correctly matches the image formed?",
        options: [
          "Real, inverted and magnified, formed beyond 2F on the opposite side",
          "Real, inverted and diminished, formed between F and 2F on the opposite side",
          "Virtual, upright and magnified, formed on the same side as the object",
          "Real, inverted and the same size, formed at 2F on the opposite side",
        ],
        answerIndex: 2,
        explanation:
          "First find the focal length from lens power: f = 1 / P = 1 / 8.0 = 0.125 m = 12.5 cm. Because the object distance (10 cm) is smaller than the focal length (12.5 cm), the object lies inside F and the lens acts as a magnifying glass, forming a virtual, upright, magnified image on the same side as the object. Mistaking 8.0 D for a focal length of 8.0 cm wrongly puts 10 cm between F and 2F (real, inverted, magnified).",
        difficulty: "challenge",
        hints: [
          "First calculate the focal length f in metres using P = 1 / f, then convert to centimetres.",
          "Compare the object distance (10 cm) with your calculated focal length f.",
          "Identify which image-formation zone the object lies in (inside F, between F and 2F, or beyond 2F).",
        ],
        strategy: "Convert lens power to focal length before locating object zone",
        guideRef: "Dispersion in Prisms (with Converging Lens Extension)",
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
