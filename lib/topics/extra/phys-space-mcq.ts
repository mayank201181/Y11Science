import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-space-bm1-11",
    question:
      "Where is the main asteroid belt located within our Solar System, and what are asteroids mostly made of?",
    options: [
      "Between Earth and Mars; small icy bodies with long glowing tails",
      "Beyond Neptune; large gaseous bodies left over from star formation",
      "Between Mars and Jupiter; small rocky debris from Solar System formation",
      "Between Venus and Earth; metallic fragments ejected from the Sun's core",
    ],
    answerIndex: 2,
    explanation:
      "The asteroid belt lies between the orbits of Mars and Jupiter and consists of small rocky debris left over from when the Solar System formed about 4.6 billion years ago. A common misconception is confusing rocky asteroids with icy comets, which originate beyond Neptune in highly elliptical orbits.",
    difficulty: "warmup",
    hints: [
      "Recall which two planets sit on either side of the dividing line between inner rocky planets and outer giants.",
      "Distinguish rocky asteroids from icy bodies ('dirty snowballs') found beyond Neptune.",
    ],
    strategy: "Separate the Solar System into inner rocky planets, the asteroid belt boundary, and outer giants.",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm1-12",
    question:
      "Which list gives the four outer (gas and ice giant) planets in the correct order moving outward from the Sun?",
    options: [
      "Jupiter, Saturn, Uranus, Neptune",
      "Saturn, Jupiter, Uranus, Neptune",
      "Jupiter, Saturn, Neptune, Uranus",
      "Jupiter, Uranus, Saturn, Neptune",
    ],
    answerIndex: 0,
    explanation:
      "Moving outward beyond the asteroid belt, the four outer planets appear in the order Jupiter, Saturn, Uranus, Neptune. A frequent student slip is swapping Uranus and Neptune at the outer edge of the Solar System.",
    difficulty: "warmup",
    hints: [
      "Start with the fifth planet from the Sun, which is the largest planet in the Solar System.",
      "Check the final pair carefully: remember the full eight-planet sequence ending with the farthest planet.",
    ],
    strategy: "Recite the full eight-planet sequence from Mercury outward to verify the final four.",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm1-13",
    question:
      "After swinging around the Sun at perihelion, a comet heads back out toward the outer Solar System. Which way does its bright tail point during this outward journey?",
    options: [
      "Directly behind the comet, pointing back toward the Sun",
      "Perpendicular to the orbit, pointing toward the nearest planet",
      "Curved inward along the comet's curved elliptical orbital track",
      "Directly ahead of the comet, pointing away from the Sun",
    ],
    answerIndex: 3,
    explanation:
      "A comet's tail is pushed outward by solar radiation and the solar wind, so it always points away from the Sun regardless of which way the comet is moving. On the outward leg this means the tail actually leads ahead of the comet, catching students who mistakenly assume a comet's tail always trails behind it like smoke from a moving train.",
    difficulty: "core",
    hints: [
      "Think about what physical mechanism pushes the gas and dust out of the comet to form a tail.",
      "Because radiation and the solar wind travel radially outward from the Sun, the tail orientation depends on the Sun's position, not the comet's velocity.",
    ],
    strategy: "Draw the Sun and the comet moving away from it, then point the tail radially outward from the Sun.",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm1-14",
    question:
      "Surface temperature generally decreases for planets farther from the Sun, yet Venus is hotter than Mercury. What explains this exception?",
    options: [
      "Venus orbits closer to the Sun than Mercury during half of its year",
      "Venus has a thick atmosphere that traps heat emitted from its surface",
      "Venus generates substantial energy inside its core by nuclear fusion",
      "Venus has a much faster orbital speed, causing frictional heating in space",
    ],
    answerIndex: 1,
    explanation:
      "Although radiation intensity falls with distance from the Sun, Venus possesses a very thick atmosphere that traps thermal energy, raising its surface temperature above Mercury's. Students often wrongly pick a closer orbit or space friction, forgetting that planets orbit in a vacuum and Venus is always the second planet from the Sun.",
    difficulty: "core",
    hints: [
      "Check the planetary order first: Mercury is closer to the Sun than Venus.",
      "Think about what feature of a planet can trap radiated heat near its surface.",
    ],
    strategy: "Separate the general distance trend from atmospheric heat-trapping effects.",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm1-15",
    question:
      "Which comparison accurately distinguishes a comet from a typical asteroid in our Solar System?",
    options: [
      "A comet is an icy body in a highly elliptical orbit; an asteroid is a rocky body mostly orbiting between Mars and Jupiter",
      "A comet is a dense rocky planetesimal inside Mercury's orbit; an asteroid is an icy moon orbiting around Jupiter",
      "A comet follows a nearly circular orbit inside the asteroid belt; an asteroid travels far beyond Neptune with a gas tail",
      "A comet orbits a planet as a natural satellite; an asteroid orbits the Sun and emits its own light by fusion",
    ],
    answerIndex: 0,
    explanation:
      "Comets are icy bodies ('dirty snowballs') that follow highly elliptical (eccentric) orbits taking them far beyond the planets and then close to the Sun, whereas asteroids are small rocky bodies mostly concentrated in the asteroid belt between Mars and Jupiter. A common trap is confusing natural satellites (moons), which orbit planets, with comets or asteroids, which orbit the Sun.",
    difficulty: "warmup",
    hints: [
      "Compare both composition (ice vs rock) and orbital shape (highly elliptical vs mostly in the belt between Mars and Jupiter).",
      "Remember that moons orbit planets, whereas both comets and asteroids orbit the Sun.",
    ],
    strategy: "Check both properties—composition and orbit—against each statement.",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm1-16",
    question:
      "Approximately how long ago did our Solar System form from a rotating nebula, and where did most of the nebula's mass end up?",
    options: [
      "About 13.8 billion years ago; most of the mass formed the four outer gas giants",
      "About 4.6 million years ago; most of the mass formed the rocky inner planets",
      "About 13.8 billion years ago; most of the mass collapsed to form the Sun",
      "About 4.6 billion years ago; most of the mass collapsed to form the Sun",
    ],
    answerIndex: 3,
    explanation:
      "Our Solar System formed about 4.6 billion years ago when a rotating nebula collapsed under gravity, with most of its mass pulling inward to form the Sun while the remaining disc accreted into planets and smaller bodies. A very common trap is confusing the Solar System's age (4.6 billion years) with the age of the Universe (13.8 billion years).",
    difficulty: "core",
    hints: [
      "Do not mix up the age of the Solar System with the age of the entire Universe (13.8 billion years).",
      "Which single body contains almost all the mass of the Solar System?",
    ],
    strategy: "Recall the two distinct timescales: ~4.6 billion years (Solar System/Sun) vs ~13.8 billion years (Big Bang).",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm1-17",
    question:
      "A planet moves around the Sun in a nearly circular orbit at steady speed. At any instant, how are the directions of its velocity and the gravitational force on it related?",
    options: [
      "Both the velocity and the gravitational force point forward along the orbital path",
      "The velocity is tangential to the orbit, while the gravitational force points radially toward the Sun",
      "The velocity points radially away from the Sun, while the gravitational force points along the orbit",
      "The velocity and the gravitational force point in directly opposite directions along the tangent",
    ],
    answerIndex: 1,
    explanation:
      "In circular orbital motion, the planet's instantaneous velocity is along the tangent to the circle, while the Sun's gravitational attraction provides a centripetal force directed radially inward toward the centre of the orbit (perpendicular to the velocity). Many students wrongly believe a forward force along the orbit is needed to keep the planet moving.",
    difficulty: "core",
    hints: [
      "If gravity suddenly vanished, in which direction would the planet move? That is its instantaneous velocity.",
      "Centripetal force always acts toward the centre of the circular path.",
    ],
    strategy: "Picture a circular orbit: velocity is tangent to the circle; centripetal force points to the centre.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm1-18",
    question:
      "Energy produced by nuclear fusion in the Sun's core travels outward into space mainly as which regions of the electromagnetic spectrum?",
    options: [
      "Gamma rays, X-rays, and radio waves only",
      "Microwaves, radio waves, and X-rays only",
      "Infrared, visible light, and ultraviolet radiation",
      "Sound waves, microwaves, and gamma radiation",
    ],
    answerIndex: 2,
    explanation:
      "Energy released by hydrogen fusion in the Sun's core (~15 million °C) radiates outward into space mostly as infrared, visible, and ultraviolet electromagnetic radiation. A common trap is choosing sound waves (which cannot travel through the vacuum of space) or assuming the Sun emits mostly high-energy gamma rays from its surface.",
    difficulty: "core",
    hints: [
      "Eliminate any option containing mechanical waves that cannot travel through a vacuum.",
      "Think about the three adjacent regions centred on visible light that reach Earth from the Sun.",
    ],
    strategy: "Identify the three neighbouring electromagnetic bands around visible light.",
    guideRef: "The Sun and Stellar Energy",
  },
  {
    id: "phys-space-bm1-19",
    question:
      "Moving outward from Mercury (~88-day orbit) to Neptune (~165-year orbit), which row of planetary trends is completely accurate?",
    options: [
      "Orbital period increases; orbital speed increases; general surface temperature decreases",
      "Orbital period decreases; orbital speed decreases; general surface temperature decreases",
      "Orbital period increases; orbital speed decreases; general surface temperature increases",
      "Orbital period increases; orbital speed decreases; general surface temperature decreases",
    ],
    answerIndex: 3,
    explanation:
      "Moving outward from the Sun, orbital radius grows and gravity weakens, so orbital speed decreases while orbital period increases sharply (from 88 days for Mercury to ~165 Earth years for Neptune); meanwhile, solar radiation intensity drops, so surface temperature generally decreases (with Venus as an atmospheric exception). A frequent error is thinking outer planets must move faster to cover their larger orbits.",
    difficulty: "challenge",
    hints: [
      "Compare Mercury's 88-day year with Neptune's 165-year orbit to fix the period trend.",
      "Weaker gravity farther out provides less centripetal force, so orbital speed falls with distance.",
    ],
    strategy: "Evaluate each of the three trends independently as distance from the Sun increases.",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm1-20",
    question:
      "The summary equation 4 ¹H → ⁴He + energy represents the main reaction in the Sun's core. Under what core conditions does this occur, and roughly how much longer will the Sun remain on the main sequence?",
    options: [
      "Extreme temperature (~15 million °C) and pressure; roughly another 4.6 billion years",
      "Surface temperature (~5500 °C) and low pressure; roughly another 13.8 billion years",
      "Extreme temperature (~15 million °C) and pressure; roughly another 4.6 million years",
      "Surface temperature (~5500 °C) and high pressure; roughly another 100 000 years",
    ],
    answerIndex: 0,
    explanation:
      "Hydrogen fusion occurs only in the Sun's core under extreme temperature (~15 million °C) and pressure, not at the cooler ~5500 °C surface. The Sun has shone stably for about 4.6 billion years and has enough core hydrogen to continue for roughly another 4.6 billion years. Students frequently confuse the core temperature (~15 million °C) with the surface temperature (~5500 °C) or mix up million and billion.",
    difficulty: "challenge",
    hints: [
      "Distinguish the Sun's surface temperature (~5500 °C) from its far hotter core temperature (~15 million °C).",
      "Recall that the Sun is roughly halfway through its main-sequence life, having shone for ~4.6 billion years so far.",
    ],
    strategy: "Match core fusion temperature (~15 million °C) and main-sequence lifetime scale (billions of years).",
    guideRef: "The Sun and Stellar Energy",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-space-bm2-11",
    question:
      "At roughly what altitude do geostationary satellites orbit Earth, and why do they appear fixed in the sky from the ground?",
    options: [
      "At ~400 km altitude, because atmospheric drag holds them stationary above one city",
      "At ~36 000 km altitude, because their 24-hour orbital period matches Earth's rotation",
      "At ~36 000 km altitude, because Earth's gravity falls to zero at that height",
      "At ~400 km altitude, because their 90-minute period keeps them above one hemisphere",
    ],
    answerIndex: 1,
    explanation:
      "Geostationary satellites orbit at about 36 000 km above Earth with a period of 24 hours, matching Earth's rotation, so they remain directly above the same point on the equator. A common misconception is thinking a 'stationary' satellite has stopped moving or feels zero gravity; in reality it orbits rapidly under Earth's gravitational centripetal force.",
    difficulty: "warmup",
    hints: [
      "Compare the altitude of low Earth orbit (~300–500 km) with that of a geostationary orbit.",
      "To stay above one point on a rotating Earth, the satellite's orbital period must match Earth's rotation period.",
    ],
    strategy: "Link geostationary altitude (~36 000 km) with the 24-hour rotation period of Earth.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-12",
    question:
      "Which pair of values correctly describes an artificial satellite placed in a typical low Earth orbit (LEO)?",
    options: [
      "Altitude ~36 000 km and orbital period ~24 hours",
      "Altitude ~36 000 km and orbital period ~90 minutes",
      "Altitude ~300–500 km and orbital period ~24 hours",
      "Altitude ~300–500 km and orbital period ~90 minutes",
    ],
    answerIndex: 3,
    explanation:
      "Satellites in low Earth orbit travel at altitudes of roughly 300–500 km, where gravity is strong and the orbital path is relatively short, producing an orbital period of about 90 minutes. Students often mix up LEO figures (~300–500 km, ~90 min) with geostationary figures (~36 000 km, 24 h).",
    difficulty: "warmup",
    hints: [
      "A 'low' orbit has an altitude of a few hundred kilometres, far below 36 000 km.",
      "A smaller radius means a faster speed and a much shorter period than 24 hours.",
    ],
    strategy: "Pair low altitude with short orbital period, and high altitude with 24-hour period.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-13",
    question:
      "An exoplanet orbits its star in a circular path at an orbital speed of 2.0 × 10⁴ m/s with an orbital period of 1.57 × 10⁷ s. What is its orbital radius r?",
    options: [
      "3.1 × 10¹¹ m",
      "1.0 × 10¹¹ m",
      "5.0 × 10¹⁰ m",
      "2.5 × 10¹⁰ m",
    ],
    answerIndex: 2,
    explanation:
      "Rearrange v = 2πr / T to solve for r: r = vT / (2π) = (2.0 × 10⁴ × 1.57 × 10⁷) / (2π) = (3.14 × 10¹¹) / 6.283 ≈ 5.0 × 10¹⁰ m. Common algebra traps include forgetting to divide by 2π (giving 3.1 × 10¹¹ m, which is the circumference) or dividing by π instead of 2π (giving 1.0 × 10¹¹ m).",
    difficulty: "core",
    hints: [
      "Start with v = 2πr / T and multiply both sides by T to find the circumference 2πr.",
      "Divide the circumference by 2π (≈ 6.28) to obtain the orbital radius r.",
    ],
    strategy: "Rearrange v = 2πr / T into r = vT / (2π) before substituting values.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-14",
    question:
      "A robotic probe orbits Mars in a circular path of radius 4.0 × 10⁶ m with an orbital period of 2.0 hours. What is the probe's orbital speed?",
    options: [
      "3.5 × 10³ m/s",
      "1.7 × 10³ m/s",
      "2.1 × 10⁵ m/s",
      "1.3 × 10⁷ m/s",
    ],
    answerIndex: 0,
    explanation:
      "First convert the period to seconds: T = 2.0 × 3600 = 7200 s. Then v = 2πr / T = (2π × 4.0 × 10⁶) / 7200 = 2.513 × 10⁷ / 7200 ≈ 3.5 × 10³ m/s. Classic exam traps are forgetting to convert hours to seconds (giving 1.3 × 10⁷ m/s), converting only to minutes (giving 2.1 × 10⁵ m/s), or omitting the factor of 2 in 2πr (giving 1.7 × 10³ m/s).",
    difficulty: "core",
    hints: [
      "Convert 2.0 hours into seconds by multiplying by 3600 before using the formula.",
      "Calculate the circumference 2πr, then divide by the period in seconds.",
    ],
    strategy: "Convert time to SI units (seconds) first, then apply v = 2πr / T.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-15",
    question:
      "Earth has a radius of 6400 km. A weather satellite orbits at an altitude of 600 km above Earth's surface with a period of 5800 s. What is its orbital speed?",
    options: [
      "6.5 × 10² m/s",
      "3.8 × 10³ m/s",
      "7.6 × 10³ m/s",
      "6.9 × 10³ m/s",
    ],
    answerIndex: 2,
    explanation:
      "Orbital radius r is measured from the centre of Earth, so r = 6400 km + 600 km = 7000 km = 7.0 × 10⁶ m. Substituting into v = 2πr / T gives v = (2π × 7.0 × 10⁶) / 5800 ≈ 7.6 × 10³ m/s. The classic exam trap is using only the altitude 600 km (giving 6.5 × 10² m/s) or using only Earth's radius 6400 km (giving 6.9 × 10³ m/s).",
    difficulty: "core",
    hints: [
      "Remember that orbital radius r is measured from the centre of Earth, not from the surface.",
      "Add Earth's radius and the altitude, convert kilometres to metres, and substitute into v = 2πr / T.",
    ],
    strategy: "Compute r = R_Earth + altitude in metres before calculating orbital speed.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-16",
    question:
      "Gravitational force between two bodies follows an inverse-square relationship with separation (F ∝ 1/r²). If a satellite is moved to an orbit with 3 times its original orbital radius, the gravitational force on it becomes:",
    options: [
      "One-third as large as before",
      "One-ninth as large as before",
      "Three times as large as before",
      "Nine times as large as before",
    ],
    answerIndex: 1,
    explanation:
      "Because F ∝ 1/r², tripling the orbital radius r divides the gravitational force by 3² = 9, so the force becomes one-ninth as large. A very common student mistake is assuming a simple inverse proportion (1/r) and answering one-third instead of squaring the distance factor.",
    difficulty: "core",
    hints: [
      "Look closely at the exponent in F ∝ 1/r².",
      "Replace r by 3r in 1/r² and simplify (3r)².",
    ],
    strategy: "Substitute the distance multiplier into the inverse-square relation 1/r².",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-17",
    question:
      "An imaging satellite in low Earth orbit has an orbital period of exactly 90 minutes. How many complete orbits of Earth does it make in 24 hours?",
    options: ["4 orbits", "8 orbits", "12 orbits", "16 orbits"],
    answerIndex: 3,
    explanation:
      "Convert 24 hours into minutes: 24 × 60 = 1440 minutes. Dividing by the 90-minute orbital period gives 1440 / 90 = 16 complete orbits per day. A frequent slip is dividing 24 by 2 (mistaking 90 minutes for 2 hours, giving 12 orbits) or dividing 24 by 1.5 incorrectly.",
    difficulty: "core",
    hints: [
      "Express both 24 hours and 90 minutes in the same unit (either both in hours or both in minutes).",
      "Since 90 minutes = 1.5 hours, divide 24 hours by 1.5 hours.",
    ],
    strategy: "Unify the time units, then divide total time by the orbital period.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-18",
    question:
      "As a comet travels outward along its highly elliptical orbit from perihelion toward aphelion, how do its gravitational potential energy (GPE), kinetic energy (KE), and speed change?",
    options: [
      "GPE increases, KE decreases, and speed decreases to a minimum at aphelion",
      "GPE decreases, KE increases, and speed increases to a maximum at aphelion",
      "GPE increases, KE increases, and speed reaches a maximum at aphelion",
      "GPE remains constant, KE decreases, and speed falls to zero at aphelion",
    ],
    answerIndex: 0,
    explanation:
      "Moving away from the Sun against gravitational attraction transfers kinetic energy into gravitational potential energy, so GPE rises while KE and speed fall to their lowest values at aphelion (the farthest point). Students often reverse perihelion and aphelion or wrongly assume the comet stops completely at aphelion.",
    difficulty: "core",
    hints: [
      "Identify which point is farthest from the Sun: aphelion ('away') vs perihelion ('near').",
      "As the comet climbs away from the Sun's gravity, kinetic energy converts into gravitational potential energy.",
    ],
    strategy: "Track energy transfer between KE and GPE as distance from the Sun increases.",
    guideRef: "The Solar System",
  },
  {
    id: "phys-space-bm2-19",
    question:
      "Planet X orbits a star at 9 times the orbital radius of Planet Y, and its orbital speed is one-third that of Planet Y. How many times longer is Planet X's orbital period than Planet Y's?",
    options: [
      "3 times longer",
      "27 times longer",
      "9 times longer",
      "81 times longer",
    ],
    answerIndex: 1,
    explanation:
      "From T = 2πr / v, Planet X has a circumference 9 times larger (r → 9r) and travels at one-third the speed (v → v/3), so its period changes by a factor of 9 / (1/3) = 27 (matching Kepler's Third Law, T² ∝ r³ → √(9³) = 27). A classic trap is multiplying 9 × (1/3) = 3 instead of dividing by the speed factor.",
    difficulty: "challenge",
    hints: [
      "Rearrange v = 2πr / T to give T = 2πr / v.",
      "Substitute 9r for the radius and (1/3)v for the speed, then simplify 9 ÷ (1/3).",
    ],
    strategy: "Use proportional scaling in T = 2πr / v: dividing by 1/3 multiplies by 3.",
    guideRef: "Orbits and Gravitational Force",
  },
  {
    id: "phys-space-bm2-20",
    question:
      "Mercury orbits the Sun at an average radius of 5.8 × 10¹⁰ m with an orbital period of 88 days. What is Mercury's approximate orbital speed?",
    options: [
      "7.6 × 10³ m/s",
      "2.4 × 10⁴ m/s",
      "4.8 × 10⁴ m/s",
      "2.9 × 10⁶ m/s",
    ],
    answerIndex: 2,
    explanation:
      "Convert 88 days into seconds: T = 88 × 24 × 3600 = 7.603 × 10⁶ s. Then v = 2πr / T = (2π × 5.8 × 10¹⁰) / (7.603 × 10⁶) ≈ 4.8 × 10⁴ m/s (faster than Earth's 3.0 × 10⁴ m/s, as expected for an inner planet). Common traps include forgetting 2π (giving 7.6 × 10³ m/s), using πr instead of 2πr (giving 2.4 × 10⁴ m/s), or converting days only to minutes (giving 2.9 × 10⁶ m/s).",
    difficulty: "challenge",
    hints: [
      "Convert 88 days to seconds: 88 × 24 × 3600.",
      "Substitute r = 5.8 × 10¹⁰ m and T into v = 2πr / T, and check that Mercury moves faster than Earth (3.0 × 10⁴ m/s).",
    ],
    strategy: "Convert days to seconds, calculate 2πr / T, and sanity-check against Earth's orbital speed.",
    guideRef: "Orbits and Gravitational Force",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-space-bm3-11",
    question:
      "Which single property of a newly formed star primarily determines whether it ends its life as a white dwarf or explodes in a supernova?",
    options: [
      "Its initial distance from the centre of its galaxy",
      "Its initial number of orbiting rocky planets",
      "Its initial direction of rotation around the galaxy",
      "Its initial mass gathered from the collapsing nebula",
    ],
    answerIndex: 3,
    explanation:
      "A star's entire evolutionary path—and whether it finishes as a white dwarf (Sun-like mass) or undergoes a supernova to leave a neutron star or black hole (high mass)—is determined by its initial mass. Students sometimes mistakenly think location in the galaxy or planetary systems control stellar evolution.",
    difficulty: "warmup",
    hints: [
      "Recall how the stellar life-cycle diagram splits into two branches after the main sequence.",
      "The two branches are labelled 'Sun-like star' and 'massive star'—what property distinguishes them?",
    ],
    strategy: "Link the two branches of stellar evolution directly to the star's initial mass.",
    guideRef: "The Life Cycle of a Star",
  },
  {
    id: "phys-space-bm3-12",
    question:
      "When a main-sequence star exhausts the hydrogen fuel in its core, what happens to its core and outer layers as it becomes a red giant or red supergiant?",
    options: [
      "The core expands and cools while the outer layers contract and turn blue-white",
      "The core contracts and heats up while the outer layers expand and cool, turning red",
      "Both the core and the outer layers contract together until the star becomes a white dwarf",
      "Both the core and the outer layers expand and heat up, making the star blue-white",
    ],
    answerIndex: 1,
    explanation:
      "Once core hydrogen fusion stops, outward pressure drops so the core contracts under gravity and heats up; meanwhile, the outer layers swell outward enormously and cool down, giving the star its red colour. A common trap is assuming the whole star simply cools and shrinks together when fuel runs out.",
    difficulty: "warmup",
    hints: [
      "Think about why the next stage is called a 'red giant'—what do 'red' and 'giant' tell you about the outer layers?",
      "Without core hydrogen fusion holding it up, gravity pulls the inner core inward, compressing and heating it.",
    ],
    strategy: "Track the core and outer layers separately: the core shrinks and heats; the envelope swells and cools.",
    guideRef: "The Life Cycle of a Star",
  },
  {
    id: "phys-space-bm3-13",
    question:
      "Nuclear fusion has not yet started inside a newly forming protostar, yet its temperature rises steadily. What causes the protostar to heat up?",
    options: [
      "Gravitational collapse converts gravitational potential energy into thermal energy as gas and dust fall inward",
      "Nuclear fission of heavy uranium nuclei inside the nebula releases large amounts of thermal energy",
      "Friction between the nebula and surrounding space warms the outside of the protostar",
      "Chemical combustion of hydrogen with oxygen in the cloud produces flames inside the core",
    ],
    answerIndex: 0,
    explanation:
      "As gravity pulls gas and dust inward inside a contracting nebula, gravitational potential energy is converted into kinetic and thermal energy of the particles, raising the protostar's core temperature until hydrogen fusion can ignite. Students often wrongly suggest chemical burning or fission, neither of which powers protostar heating.",
    difficulty: "core",
    hints: [
      "Remember that fusion has NOT begun yet in a protostar, so look for a gravitational energy transfer.",
      "What happens to the speed and temperature of gas particles when gravity pulls them inward and compresses them?",
    ],
    strategy: "Apply conservation of energy to a gas cloud contracting under gravity.",
    guideRef: "The Life Cycle of a Star",
  },
  {
    id: "phys-space-bm3-14",
    question:
      "In the life cycle of a Sun-like star, what is a planetary nebula?",
    options: [
      "A rotating cloud of gas and dust from which new rocky planets are currently forming",
      "A violent explosion of a massive star that creates a black hole at its centre",
      "The shell of outer gas layers expelled by a red giant, exposing a hot dense white dwarf core",
      "A ring of rocky asteroids orbiting around a main-sequence star between its planets",
    ],
    answerIndex: 2,
    explanation:
      "Despite its historical name, a planetary nebula has nothing to do with planets: it is the glowing shell of outer layers cast off by a red giant near the end of a Sun-like star's life, leaving behind a hot, dense white dwarf core. The classic misconception is taking the word 'planetary' literally and confusing it with planet-forming nebulae.",
    difficulty: "core",
    hints: [
      "Do not be misled by the word 'planetary'—this stage happens near the END of a Sun-like star's life.",
      "Identify which stage sits between 'red giant' and 'white dwarf'.",
    ],
    strategy: "Place 'planetary nebula' in the Sun-like sequence: red giant → planetary nebula → white dwarf.",
    guideRef: "The Life Cycle of a Star",
  },
  {
    id: "phys-space-bm3-15",
    question:
      "After a massive star undergoes a supernova explosion, what determines whether the remaining stellar core becomes a neutron star or a black hole?",
    options: [
      "The colour of the star when it was still on the main sequence",
      "The mass of the remnant core left behind (up to ~3 solar masses vs more massive)",
      "The distance between the exploding star and the Milky Way's centre",
      "The amount of hydrogen gas still remaining in the outer planetary nebula",
    ],
    answerIndex: 1,
    explanation:
      "Following a supernova, a remnant core of up to roughly 3 solar masses forms an ultra-dense neutron star, whereas a more massive remnant core collapses completely under gravity into a black hole. A common error is confusing supernova remnants with a planetary nebula, which belongs only to Sun-like stars.",
    difficulty: "core",
    hints: [
      "Both neutron stars and black holes come from the collapsed core left after a supernova.",
      "Recall the approximate mass threshold (~3 solar masses) that separates the two outcomes.",
    ],
    strategy: "Use the remnant core mass threshold (~3 solar masses) to distinguish neutron stars from black holes.",
    guideRef: "The Life Cycle of a Star",
  },
  {
    id: "phys-space-bm3-16",
    question:
      "Which statement accurately describes a white dwarf star after it has formed at the end of a Sun-like star's life?",
    options: [
      "It fuses helium rapidly in its core until it explodes violently as a supernova",
      "It is enormous in radius and cool at the surface, glowing with a dim red colour",
      "It pulls in surrounding nebulae to reignite hydrogen fusion and return to the main sequence",
      "It is a small, hot, dense core with no ongoing fusion that slowly cools over billions of years",
    ],
    answerIndex: 3,
    explanation:
      "A white dwarf is the tiny, extremely dense, hot remnant core of a Sun-like star after its outer layers are shed; nuclear fusion has ceased, so it simply radiates away its stored thermal energy and slowly cools over billions of years. A frequent trap is thinking a white dwarf still fuses fuel or will eventually explode as a supernova.",
    difficulty: "core",
    hints: [
      "Check whether nuclear fusion is still occurring inside a white dwarf.",
      "Compare its size and temperature with those of a red giant: a white dwarf is compact and initially very hot.",
    ],
    strategy: "Recall the key features of a white dwarf: hot, dense, tiny, no fusion, slowly cooling.",
    guideRef: "The Life Cycle of a Star",
  },
  {
    id: "phys-space-bm3-17",
    question:
      "The Sun has a surface temperature of roughly 5500 °C and appears yellow-white. Which statement correctly compares two other stars with the Sun?",
    options: [
      "A star at 3000 °C appears blue-white, while a star at 15 000 °C appears deep red",
      "A star at 3000 °C appears yellow-white, while a star at 15 000 °C appears orange",
      "A star at 3000 °C appears red, while a star at 15 000 °C appears blue-white",
      "Both stars appear yellow-white because all stars emit the same visible spectrum",
    ],
    answerIndex: 2,
    explanation:
      "Surface temperature determines a star's colour: hotter stars (~15 000 °C) appear blue-white, medium stars like the Sun (~5500 °C) appear yellow-white, and cooler stars (~3000 °C) appear orange or red. A very common everyday trap is associating 'red' with hot and 'blue' with cold (like bathroom taps), which is the exact opposite of thermal radiation physics!",
    difficulty: "core",
    hints: [
      "Avoid the everyday hot-tap/cold-tap association—in physics, shorter-wavelength blue light means higher temperature.",
      "Order the colours from hottest to coolest: blue-white → yellow → orange → red.",
    ],
    strategy: "Map higher temperature to blue-white and lower temperature to orange/red.",
    guideRef: "The Sun and Stellar Energy",
  },
  {
    id: "phys-space-bm3-18",
    question:
      "Inside a star's core, nuclear fusion converts 2.0 × 10⁹ kg of mass into energy every second. Taking the speed of light c = 3.0 × 10⁸ m/s and using E = mc², how much energy is released each second?",
    options: [
      "1.8 × 10²⁶ J",
      "6.0 × 10¹⁷ J",
      "1.8 × 10²⁵ J",
      "6.0 × 10²⁵ J",
    ],
    answerIndex: 0,
    explanation:
      "Using E = mc²: first square c to get c² = (3.0 × 10⁸)² = 9.0 × 10¹⁶ m²/s². Then multiply by mass: E = (2.0 × 10⁹) × (9.0 × 10¹⁶) = 18 × 10²⁵ = 1.8 × 10²⁶ J. The most common exam trap is forgetting to square c (giving 2.0 × 10⁹ × 3.0 × 10⁸ = 6.0 × 10¹⁷ J) or squaring 10⁸ without squaring 3.0 (giving 6.0 × 10²⁵ J).",
    difficulty: "core",
    hints: [
      "Square the entire value of c = 3.0 × 10⁸ m/s, including both the 3.0 and the power of ten.",
      "Multiply 2.0 × 10⁹ by 9.0 × 10¹⁶, then rewrite 18 × 10²⁵ in standard form.",
    ],
    strategy: "Evaluate c² = 9.0 × 10¹⁶ first, then multiply by m and tidy standard form.",
    guideRef: "The Sun and Stellar Energy",
  },
  {
    id: "phys-space-bm3-19",
    question:
      "Which statement accurately contrasts a red giant with a red supergiant?",
    options: [
      "A red giant forms from a massive star and explodes; a red supergiant forms from a Sun-like star and cools into a white dwarf",
      "A red giant is hotter and smaller than the Sun; a red supergiant is cooler and smaller than a white dwarf",
      "A red giant evolves from a Sun-like star toward a white dwarf; a red supergiant evolves from a massive star toward a supernova",
      "A red giant undergoes hydrogen fusion in its core; a red supergiant has not yet started fusion and is still a protostar",
    ],
    answerIndex: 2,
    explanation:
      "After exhausting core hydrogen, a Sun-like star expands into a red giant and later forms a planetary nebula and white dwarf, whereas a much more massive star expands into a red supergiant and ends in a violent supernova leaving a neutron star or black hole. A common error is swapping the two branches or thinking both become supernovae.",
    difficulty: "challenge",
    hints: [
      "Match 'red giant' with Sun-like stars and 'red supergiant' with massive stars.",
      "Follow each star to its next major stage after leaving the giant/supergiant phase.",
    ],
    strategy: "Check both the parent star mass and the subsequent end-stage for each giant type.",
    guideRef: "The Life Cycle of a Star",
  },
  {
    id: "phys-space-bm3-20",
    question:
      "The early Universe contained mainly hydrogen and helium, yet rocky planets like Earth contain abundant heavy elements such as iron and carbon. How did these heavy elements enter the nebula that formed our Solar System?",
    options: [
      "Nuclear fusion inside Earth's molten core created iron and carbon after the planet cooled",
      "Earlier massive stars forged heavy elements by fusion and dispersed them in supernova explosions",
      "The Sun's main-sequence hydrogen fusion directly created iron and pushed it out via the solar wind",
      "Comets colliding with the asteroid belt converted frozen water into heavy metallic elements",
    ],
    answerIndex: 1,
    explanation:
      "Heavy elements beyond helium are synthesised by nuclear fusion inside stars, and when earlier massive stars exploded as supernovae they dispersed those heavy elements into space, enriching the nebulae from which later stars and rocky planets (like Earth) formed. Students often mistakenly think our Sun produced Earth's iron or that planets fuse elements internally.",
    difficulty: "challenge",
    hints: [
      "Ask two questions: where are elements heavier than helium formed, and how do they escape into space?",
      "Remember that main-sequence stars like the Sun fuse hydrogen into helium—not into iron.",
    ],
    strategy: "Connect heavy-element synthesis in stars with supernova dispersal into later nebulae.",
    guideRef: "The Life Cycle of a Star",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-space-bm4-11",
    question:
      "Which description correctly states the type of galaxy the Milky Way is and roughly how many stars it contains?",
    options: [
      "A barred-spiral galaxy containing an estimated 200–400 billion stars",
      "A small irregular galaxy containing an estimated 200–400 million stars",
      "A spherical star cluster containing an estimated 2 trillion stars",
      "A barred-spiral galaxy containing an estimated 200–400 thousand stars",
    ],
    answerIndex: 0,
    explanation:
      "The Milky Way is a barred-spiral galaxy containing an estimated 200–400 billion stars (along with gas, dust, and dark matter), with our Solar System about 26 000 light-years (roughly halfway out) from its centre. A common confusion is mixing up the number of stars in the Milky Way (hundreds of billions) with the number of galaxies in the observable Universe (estimates run from about 200 billion to 2 trillion).",
    difficulty: "warmup",
    hints: [
      "Recall the structural type of our galaxy: it has spiral arms and a central bar.",
      "A typical galaxy contains billions—not thousands or millions—of stars.",
    ],
    strategy: "Distinguish stars in one galaxy (~200–400 billion) from galaxies in the Universe (estimates run up to ~2 trillion).",
    guideRef: "Galaxies and the Scale of the Universe",
  },
  {
    id: "phys-space-bm4-12",
    question:
      "Which list correctly orders cosmic distances or sizes from SMALLEST to LARGEST?",
    options: [
      "Diameter of Milky Way → distance to Proxima Centauri → distance to Andromeda → observable Universe",
      "Distance to Proxima Centauri → distance to Andromeda → diameter of Milky Way → observable Universe",
      "Distance to Andromeda → distance to Proxima Centauri → diameter of Milky Way → observable Universe",
      "Distance to Proxima Centauri → diameter of Milky Way → distance to Andromeda → observable Universe",
    ],
    answerIndex: 3,
    explanation:
      "Using key astronomical distances: Proxima Centauri is ~4.2 ly away, the Milky Way's diameter is ~100 000 ly, the Andromeda Galaxy is ~2.5 million ly away, and the observable Universe is ~93 billion ly across. A frequent student slip is placing the Andromeda Galaxy closer than the width of our own Milky Way.",
    difficulty: "warmup",
    hints: [
      "Proxima Centauri is a star inside our own galaxy (~4.2 ly away), so it must be the smallest distance.",
      "Compare the Milky Way's diameter (~100 000 ly) with the distance to the nearest major galaxy, Andromeda (~2.5 million ly).",
    ],
    strategy: "Match each benchmark distance in light-years: 4.2 ly < 100 000 ly < 2.5 million ly < 93 billion ly.",
    guideRef: "Galaxies and the Scale of the Universe",
  },
  {
    id: "phys-space-bm4-13",
    question:
      "The Andromeda Galaxy lies about 2.5 million (2.5 × 10⁶) light-years from Earth. Taking 1 light-year ≈ 9.46 × 10¹⁵ m, what is this distance in metres?",
    options: [
      "3.8 × 10⁹ m",
      "2.4 × 10²² m",
      "2.4 × 10²¹ m",
      "2.4 × 10¹⁹ m",
    ],
    answerIndex: 1,
    explanation:
      "Multiply the distance in light-years by the metres in one light-year: (2.5 × 10⁶) × (9.46 × 10¹⁵) = 23.65 × 10²¹ = 2.365 × 10²² m ≈ 2.4 × 10²² m. Common traps include forgetting to adjust the power of ten when rewriting 23.65 × 10²¹ in standard form (giving 2.4 × 10²¹ m) or dividing instead of multiplying (giving 3.8 × 10⁹ m).",
    difficulty: "core",
    hints: [
      "Multiply 2.5 × 10⁶ by 9.46 × 10¹⁵.",
      "Add the exponents (6 + 15 = 21), then shift 23.65 × 10²¹ into proper standard form.",
    ],
    strategy: "Multiply the numbers, add powers of ten, and normalise the mantissa to between 1 and 10.",
    guideRef: "Galaxies and the Scale of the Universe",
  },
  {
    id: "phys-space-bm4-14",
    question:
      "A distant star cluster is measured to be 4.73 × 10¹⁹ m from Earth. Taking 1 light-year ≈ 9.46 × 10¹⁵ m, what is this distance in light-years?",
    options: [
      "2.0 × 10³ light-years",
      "5.0 × 10⁴ light-years",
      "5.0 × 10³ light-years",
      "4.5 × 10³⁵ light-years",
    ],
    answerIndex: 2,
    explanation:
      "Divide the distance in metres by the length of one light-year: (4.73 × 10¹⁹) / (9.46 × 10¹⁵) = 0.50 × 10⁴ = 5.0 × 10³ light-years (5000 ly). Students often stumble when converting 0.50 × 10⁴ into standard form (writing 5.0 × 10⁴ instead of 5.0 × 10³) or invert the fraction (computing 9.46 / 4.73 = 2.0).",
    difficulty: "core",
    hints: [
      "To convert metres into light-years, divide by 9.46 × 10¹⁵ m.",
      "Notice that 4.73 is exactly half of 9.46, so you get 0.5 × 10⁴ — rewrite that carefully in standard form.",
    ],
    strategy: "Divide metres by 9.46 × 10¹⁵ m and subtract exponents carefully.",
    guideRef: "Galaxies and the Scale of the Universe",
  },
  {
    id: "phys-space-bm4-15",
    question:
      "According to the Big Bang theory, approximately when did the Universe begin, and what is physically expanding today?",
    options: [
      "About 4.6 billion years ago; galaxies are flying outward through empty pre-existing space",
      "About 13.8 billion years ago; galaxies are flying outward from a single explosion point in empty space",
      "About 4.6 billion years ago; space itself is stretching and carrying the galaxies apart",
      "About 13.8 billion years ago; space itself is stretching and carrying the galaxies apart",
    ],
    answerIndex: 3,
    explanation:
      "The Big Bang occurred approximately 13.8 billion years ago from an extremely hot, dense state, and space itself has been expanding ever since, carrying the galaxies apart. A pervasive misconception is picturing the Big Bang as a conventional explosion firing galaxies outward into pre-existing empty space—or confusing 13.8 billion years with the 4.6-billion-year age of the Solar System.",
    difficulty: "core",
    hints: [
      "Distinguish the age of the Universe (~13.8 billion years) from the age of the Solar System (~4.6 billion years).",
      "Recall that cosmic expansion means space itself stretches, rather than galaxies shooting through static space.",
    ],
    strategy: "Pair the 13.8-billion-year timescale with stretching of space itself.",
    guideRef: "The Expanding Universe and the Big Bang",
  },
  {
    id: "phys-space-bm4-16",
    question:
      "Astronomers compare galaxies in an expanding Universe to dots drawn on the surface of an inflating balloon. What key feature of cosmic expansion does an ant standing on one dot demonstrate?",
    options: [
      "Every galaxy sees all other galaxies moving away from it, so there is no special centre to the expansion",
      "Only the Milky Way stands still at the exact centre while all other galaxies explode outward around it",
      "Galaxies grow physically larger in diameter at the exact same rate that the Universe expands",
      "Nearby dots move away faster than distant dots because the rubber stretches most near the ant",
    ],
    answerIndex: 0,
    explanation:
      "An ant on any dot on an inflating balloon sees every other dot receding, with more distant dots moving away faster—proving that observing all galaxies moving away from us does not place Earth at a special centre. A common misconception is assuming that because all distant galaxies recede from the Milky Way, we must sit at the centre of the Universe.",
    difficulty: "core",
    hints: [
      "Imagine standing on ANY dot on the balloon's surface—does one dot look different from another as the balloon inflates?",
      "If every observer sees all other dots moving away, can any single dot claim to be the centre?",
    ],
    strategy: "Use the symmetry of points on a balloon surface to rule out a special centre.",
    guideRef: "The Expanding Universe and the Big Bang",
  },
  {
    id: "phys-space-bm4-17",
    question:
      "Shortly after the Big Bang, the Universe was filled with very high-energy, short-wavelength radiation. Why is this remnant radiation detected today as faint cosmic microwave background radiation (CMBR)?",
    options: [
      "Interstellar dust absorbed all the original light and re-emitted it as microwave radio signals",
      "As the Universe expanded, the radiation's wavelength was stretched to much longer values and it cooled",
      "Gravity from nearby stars slowed the photons down until they lost speed and became microwaves",
      "The original radiation bounced off the edge of the Universe and changed into low-speed microwaves",
    ],
    answerIndex: 1,
    explanation:
      "As space expanded over billions of years, the high-energy, short-wavelength radiation filling the hot early Universe was stretched (redshifted) to much longer wavelengths and cooled, leaving uniform microwaves arriving from every direction. Students often wrongly claim photons slowed down—all electromagnetic waves travel at c = 3.0 × 10⁸ m/s in vacuum!",
    difficulty: "core",
    hints: [
      "All electromagnetic waves travel at the same speed c in space, so eliminate any idea that light slowed down.",
      "Think about what the expansion of space does to the wavelength of radiation travelling through it.",
    ],
    strategy: "Connect expansion of space → stretched wavelength (cosmological redshift) → cooling into microwaves.",
    guideRef: "The Expanding Universe and the Big Bang",
  },
  {
    id: "phys-space-bm4-18",
    question:
      "Why was the discovery of the cosmic microwave background radiation (CMBR) by Penzias and Wilson in 1965 considered such decisive support for the Big Bang theory over the older steady-state model?",
    options: [
      "The CMBR came only from the centre of the Milky Way, pinpointing the exact explosion site",
      "The CMBR proved that the Universe stopped expanding shortly after the first stars formed",
      "The steady-state model predicted much stronger gamma-ray signals arriving from the Sun",
      "The Big Bang theory predicted the CMBR before it was found, whereas rival models cannot naturally explain it",
    ],
    answerIndex: 3,
    explanation:
      "A major strength of the Big Bang theory is that it predicted a faint, uniform, cooled microwave afterglow from a hot, dense early Universe BEFORE Penzias and Wilson detected it in 1965; rival models such as the steady-state theory have no natural mechanism to produce the CMBR. A frequent trap is thinking CMBR comes from a single direction in the sky.",
    difficulty: "core",
    hints: [
      "Remember that the CMBR arrives uniformly from EVERY direction in the sky, not from one point.",
      "What makes a scientific prediction especially convincing when an observation is later made?",
    ],
    strategy: "Focus on predictive power: Big Bang predicted uniform cooled radiation before its 1965 discovery.",
    guideRef: "The Expanding Universe and the Big Bang",
  },
  {
    id: "phys-space-bm4-19",
    question:
      "Unlike distant galaxies, the nearby Andromeda Galaxy shows absorption lines shifted slightly toward SHORTER wavelengths compared with laboratory values. What does this observation show?",
    options: [
      "Andromeda is moving away from the Milky Way faster than distant galaxies",
      "Andromeda is undergoing a supernova that emits only short-wavelength blue light",
      "Andromeda is moving toward the Milky Way, producing a Doppler blueshift",
      "Andromeda is stationary relative to us, and space between us is shrinking rapidly",
    ],
    answerIndex: 2,
    explanation:
      "A shift of spectral lines toward shorter wavelengths is a blueshift, caused by the Doppler effect when a source moves toward the observer—showing that nearby Andromeda is approaching the Milky Way under mutual gravity (whereas cosmic expansion dominates for distant galaxies). Students often mistakenly think shorter wavelength means moving away faster or simply indicates a hotter galaxy.",
    difficulty: "challenge",
    hints: [
      "Compare wavelength direction: moving away stretches waves (longer wavelength = redshift); what does moving toward us do?",
      "Shorter wavelength shifts spectral lines toward the blue end of the visible spectrum.",
    ],
    strategy: "Apply the Doppler effect in reverse: shorter observed wavelength = blueshift = approaching source.",
    guideRef: "The Expanding Universe and the Big Bang",
  },
  {
    id: "phys-space-bm4-20",
    question:
      "A supernova occurs on the far side of the Milky Way, 60 000 light-years away, and its light reaches Earth telescopes in the year 2025. Roughly when did the explosion happen, and how far did the light travel? (1 ly ≈ 9.46 × 10¹⁵ m)",
    options: [
      "60 000 years before 2025; the light travelled about 5.7 × 10²⁰ m",
      "60 000 years before 2025; the light travelled about 5.7 × 10¹⁹ m",
      "In the year 2025 itself; the light travelled about 5.7 × 10²⁰ m",
      "6.0 million years before 2025; the light travelled about 1.6 × 10¹¹ m",
    ],
    answerIndex: 0,
    explanation:
      "Light from 60 000 light-years away takes 60 000 years to reach us, so the supernova actually exploded 60 000 years before 2025. The distance travelled is (6.0 × 10⁴) × (9.46 × 10¹⁵) = 56.76 × 10¹⁹ = 5.68 × 10²⁰ m ≈ 5.7 × 10²⁰ m. Common traps include forgetting to bump the power of ten from 10¹⁹ to 10²⁰ when tidying standard form, or thinking we see events instantaneously.",
    difficulty: "challenge",
    hints: [
      "A distance of 60 000 light-years means light spends 60 000 years in transit.",
      "Multiply 6.0 × 10⁴ by 9.46 × 10¹⁵ and convert 56.76 × 10¹⁹ into standard form carefully.",
    ],
    strategy: "Determine look-back time directly from light-years, then convert distance to metres.",
    guideRef: "Galaxies and the Scale of the Universe",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-space-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Star colours, apparent brightness vs absolute magnitude, the Hertzsprung–Russell diagram, and cosmological redshift calculations (8.7–8.8; Triple 8.11P–8.12P and 8.15P–8.18P).",
    questions: [
      {
        id: "phys-space-bm5-01",
        question:
          "Which sequence correctly orders star colours from HOTTEST surface temperature to COOLEST surface temperature?",
        options: [
          "Red → Orange → Yellow → White → Blue-white → Blue",
          "Blue → Blue-white → White → Yellow → Orange → Red",
          "White → Blue → Yellow → Orange → Blue-white → Red",
          "Yellow → White → Blue → Blue-white → Orange → Red",
        ],
        answerIndex: 1,
        explanation:
          "From hottest (shortest peak wavelength) to coolest (longest peak wavelength), star colours follow the sequence Blue → Blue-white → White → Yellow-white → Yellow (like the Sun) → Orange → Red. The classic student trap is reversing the order because red is associated with 'hot' in everyday life.",
        difficulty: "warmup",
        hints: [
          "Recall that hotter objects emit peak radiation at shorter wavelengths—toward the blue end of the visible spectrum.",
          "Place the Sun (yellow) in the middle, with hotter stars toward blue and cooler stars toward red.",
        ],
        strategy: "Map temperature directly to spectrum order: short wavelength (blue) = hottest; long wavelength (red) = coolest.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-02",
        question:
          "Star A has a surface temperature of 28 000 K and Star B has a surface temperature of 3100 K. How do their colours and peak emitted wavelengths compare?",
        options: [
          "Star A appears red with a longer peak wavelength; Star B appears blue with a shorter peak wavelength",
          "Star A appears yellow with the same peak wavelength as Star B, which also appears yellow",
          "Star A appears blue with a longer peak wavelength; Star B appears red with a shorter peak wavelength",
          "Star A appears blue with a shorter peak wavelength; Star B appears red with a longer peak wavelength",
        ],
        answerIndex: 3,
        explanation:
          "Hotter stars emit radiation peaking at shorter wavelengths, so Star A (~28 000 K) appears blue with a shorter peak wavelength, while cool Star B (~3100 K) appears red with a longer peak wavelength. Students frequently pair 'blue' with 'longer wavelength', forgetting that blue light sits at the short-wavelength end of the visible spectrum.",
        difficulty: "warmup",
        hints: [
          "Which end of the visible spectrum has shorter wavelength: blue or red?",
          "Higher surface temperature means shorter peak wavelength.",
        ],
        strategy: "Match high temperature ↔ blue ↔ short wavelength, and low temperature ↔ red ↔ long wavelength.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-03",
        question:
          "Why does a star's apparent brightness in Earth's night sky NOT directly tell astronomers its true luminosity (total power output)?",
        options: [
          "Apparent brightness depends on the star's distance from Earth as well as its true luminosity",
          "Apparent brightness depends only on a star's colour and never changes with distance",
          "Apparent brightness measures the star's mass rather than the amount of light it radiates",
          "Apparent brightness is identical for every main-sequence star regardless of how far away it is",
        ],
        answerIndex: 0,
        explanation:
          "Just as a dim torch held 1 m away looks brighter than a lighthouse 20 km away, a star's apparent brightness depends strongly on its distance from Earth as well as its intrinsic luminosity. A common misconception is assuming the brightest-looking stars in the night sky are always the most luminous stars in space.",
        difficulty: "warmup",
        hints: [
          "Think of the torch-versus-lighthouse analogy: why can a weak torch outshine a powerful lighthouse?",
          "Identify the extra factor besides total power output that affects how bright a light source appears.",
        ],
        strategy: "Separate intrinsic power output (luminosity) from distance-dependent brightness (apparent brightness).",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-04",
        question:
          "What does the absolute magnitude of a star measure?",
        options: [
          "How bright the star appears to the naked eye from Earth at its actual distance in space",
          "The total diameter of the star measured in light-years compared with the diameter of the Sun",
          "How bright the star would appear if placed at a standard fixed distance (10 parsecs) from Earth",
          "The maximum surface temperature reached by the star during the red giant stage of its life",
        ],
        answerIndex: 2,
        explanation:
          "Absolute magnitude is how bright a star would appear if placed at the same standard fixed distance (10 parsecs / ~32.6 light-years), removing the effect of distance so it directly reflects the star's true luminosity. Students commonly confuse absolute magnitude with apparent brightness, which depends on actual distance.",
        difficulty: "warmup",
        hints: [
          "To compare the true power output of two stars fairly, astronomers imagine placing them at the same distance.",
          "Recall the standard reference distance used for absolute magnitude (10 parsecs).",
        ],
        strategy: "Define absolute magnitude as fair-test brightness at a fixed standard distance.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-05",
        question:
          "Four stars have the following absolute magnitudes: Star W (−6.2), Star X (−1.4), Star Y (+4.8), and Star Z (+12.5). Which star has the GREATEST true luminosity?",
        options: [
          "Star W (absolute magnitude −6.2)",
          "Star Z (absolute magnitude +12.5)",
          "Star Y (absolute magnitude +4.8)",
          "Star X (absolute magnitude −1.4)",
        ],
        answerIndex: 0,
        explanation:
          "On the historical magnitude scale, brighter and more luminous stars have MORE NEGATIVE absolute magnitudes, so Star W (−6.2) is by far the most luminous while Star Z (+12.5) is the dimmest. The classic exam trap is treating absolute magnitude like a regular positive scale and choosing the largest positive number (+12.5).",
        difficulty: "core",
        hints: [
          "Watch out for the backwards historical magnitude scale!",
          "More luminous stars have more NEGATIVE absolute magnitudes (e.g. −5 is far brighter than +10).",
        ],
        strategy: "Remember the rule: more negative absolute magnitude = higher luminosity.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-06",
        question:
          "Star P has an absolute magnitude of −4.5 and Star Q has an absolute magnitude of +5.0, yet Star Q appears brighter than Star P in Earth's night sky. What can you correctly deduce?",
        options: [
          "Star Q emits more total light energy per second than Star P and is also farther from Earth",
          "Star P and Star Q must lie at the exact same distance of 10 parsecs from Earth",
          "Star Q must be hotter than Star P because positive magnitudes belong to blue stars",
          "Star P is intrinsically much more luminous, so Star Q must be much closer to Earth",
        ],
        answerIndex: 3,
        explanation:
          "Because −4.5 is far more negative than +5.0, Star P has a much higher intrinsic luminosity than Star Q. The only way the dimmer Star Q can look brighter from Earth is if Star Q is significantly closer to us than Star P. A common error is misreading +5.0 as brighter than −4.5.",
        difficulty: "core",
        hints: [
          "First compare their true luminosities using their absolute magnitudes (−4.5 vs +5.0).",
          "How can an intrinsically dimmer star outshine a far more luminous star in our sky?",
        ],
        strategy: "Compare intrinsic luminosities first (more negative = brighter), then deduce relative distance.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-07",
        question:
          "How are the axes arranged on a standard Hertzsprung–Russell (HR) diagram?",
        options: [
          "Luminosity increases upward on the y-axis; surface temperature increases from left to right on the x-axis",
          "Surface temperature increases upward on the y-axis; luminosity increases from left to right on the x-axis",
          "Luminosity increases upward on the y-axis; surface temperature decreases from hottest on the left to coolest on the right",
          "Absolute magnitude becomes more positive upward on the y-axis; surface temperature decreases from left to right",
        ],
        answerIndex: 2,
        explanation:
          "A standard HR diagram plots Luminosity increasing upward (or Absolute Magnitude becoming more negative upward) on the y-axis against Surface Temperature running BACKWARDS on the x-axis, from hottest (blue) on the left to coolest (red) on the right. The single biggest exam trap is assuming temperature increases left-to-right like an ordinary graph.",
        difficulty: "warmup",
        hints: [
          "Identify what goes on the y-axis: brightness/luminosity increases going UP.",
          "Check the famous HR x-axis trap: hot blue stars sit on the LEFT, while cool red stars sit on the RIGHT.",
        ],
        strategy: "Always check both axes: y = luminosity ↑ (more negative abs mag ↑), x = temperature HOT ← → COOL.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-08",
        question:
          "Which region on the Hertzsprung–Russell (HR) diagram contains roughly 90% of all stars, and what nuclear process powers them?",
        options: [
          "The top-right Red Giant cluster; all stars there are cooling without any nuclear fusion",
          "The diagonal Main Sequence band from top-left to bottom-right; stable fusion of hydrogen into helium",
          "The bottom-left White Dwarf cluster; rapid fusion of carbon into iron inside small cores",
          "The diagonal band from bottom-left to top-right; gravitational contraction of protostars before fusion",
        ],
        answerIndex: 1,
        explanation:
          "About 90% of stars lie along the Main Sequence—a diagonal band stretching from top-left (hot, bright) to bottom-right (cool, dim)—because stars spend most of their lives stably fusing hydrogen into helium in their cores. Students sometimes reverse the diagonal direction (bottom-left to top-right) when forgetting that the temperature axis runs backwards.",
        difficulty: "core",
        hints: [
          "Recall which stage of a star's life lasts by far the longest.",
          "Hot luminous stars sit at top-left and cool dim stars sit at bottom-right—trace the diagonal connecting them.",
        ],
        strategy: "Link long stable hydrogen fusion with the top-left to bottom-right Main Sequence diagonal.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-09",
        question:
          "Star M sits near the TOP-LEFT of the Main Sequence on an HR diagram, while Star N sits near the BOTTOM-RIGHT of the Main Sequence. Which comparison is correct?",
        options: [
          "Star M is cool, dim, and red; Star N is hot, bright, and blue-white",
          "Star M is hot, dim, and Earth-sized; Star N is cool, enormous, and very luminous",
          "Star M and Star N have the same surface temperature, but Star M is much older",
          "Star M is hot, blue-white, high-mass, and very luminous; Star N is cool, dim, and red",
        ],
        answerIndex: 3,
        explanation:
          "On the HR diagram, top-left means high luminosity (top) and high surface temperature (left), where massive, hot, blue-white main-sequence stars sit; bottom-right means low luminosity (bottom) and low surface temperature (right), where cool, dim red dwarfs sit. Confusing top-left with White Dwarfs (which sit at bottom-left) is a frequent slip.",
        difficulty: "core",
        hints: [
          "Read each coordinate separately: top = high luminosity, bottom = low luminosity.",
          "Remember the reversed x-axis: left = hot (blue-white), right = cool (red).",
        ],
        strategy: "Decode HR positions by reading vertical (luminosity) and horizontal (temperature) coordinates separately.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-10",
        question:
          "Where is our Sun located on a Hertzsprung–Russell (HR) diagram?",
        options: [
          "Near the middle of the Main Sequence diagonal band, as a yellow star at ~5800 K",
          "At the very top-left corner of the Main Sequence, as a hot blue star at ~30 000 K",
          "In the top-right Red Giant region, because it has already exhausted its core hydrogen",
          "In the bottom-left White Dwarf region, because it is smaller than a red supergiant",
        ],
        answerIndex: 0,
        explanation:
          "The Sun is an average, stable hydrogen-fusing yellow star (~5800 K) sitting near the middle of the Main Sequence diagonal band. A common misconception is placing the Sun at the top-left (assuming it is among the hottest, brightest stars) or confusing its future white-dwarf state with its current position.",
        difficulty: "core",
        hints: [
          "Recall the Sun's current evolutionary stage and its yellow surface temperature (~5800 K).",
          "Is the Sun an extreme blue star, an extreme red dwarf, or near the middle of the Main Sequence?",
        ],
        strategy: "Locate the Sun as a mid-temperature yellow Main Sequence star.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-11",
        question:
          "Red Giants and Red Supergiants lie in the TOP-RIGHT of the HR diagram. How can a star be simultaneously cool (red) and extremely luminous?",
        options: [
          "It is much closer to Earth than all other stars, making its absolute magnitude very large",
          "Its core emits X-rays directly through space that boost its visible brightness without heating its surface",
          "It has expanded to an enormous radius, giving it a huge surface area that radiates vast total power",
          "Its thick atmosphere reflects light from neighbouring blue stars on the Main Sequence",
        ],
        answerIndex: 2,
        explanation:
          "A star's total luminosity depends on both its surface temperature and its surface area. Although Red Giants and Supergiants have cool red surfaces (right side of HR diagram), they have expanded to gigantic radii, so their enormous surface area radiates vast total power (high luminosity, top of HR diagram). A common trap is thinking cool objects can never be luminous.",
        difficulty: "core",
        hints: [
          "Luminosity depends on TWO properties of a star: surface temperature and surface area.",
          "If a star has a low surface temperature yet emits huge total energy per second, what must its size be like?",
        ],
        strategy: "Balance temperature against surface area to explain the top-right corner of the HR diagram.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-12",
        question:
          "White Dwarfs sit in the BOTTOM-LEFT of the Hertzsprung–Russell diagram. What physical reason explains why they have such low luminosity despite being very hot?",
        options: [
          "They are surrounded by thick dark nebulae that block almost all of their radiation",
          "They are tiny Earth-sized stellar cores with a very small surface area",
          "They lie so far outside the Milky Way that most of their light never reaches Earth",
          "They have cool red outer layers that hide their hot white interiors from view",
        ],
        answerIndex: 1,
        explanation:
          "White Dwarfs have scorching hot surfaces (placing them on the left side of the HR diagram), yet they are compressed to roughly Earth-sized radii; their tiny surface area limits their total power output, giving them very low luminosity (bottom-left). Students often wrongly blame great distance—forgetting that luminosity and absolute magnitude are independent of distance.",
        difficulty: "core",
        hints: [
          "Remember that luminosity is an intrinsic property, so distance from Earth cannot explain low luminosity.",
          "Combine 'very hot' (left) with 'very small total power output' (bottom): what must be very small?",
        ],
        strategy: "Link low luminosity at high temperature directly to tiny radius / surface area.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-13",
        question:
          "Which path correctly traces the future evolution of our Sun across the Hertzsprung–Russell (HR) diagram after it leaves the Main Sequence?",
        options: [
          "Up and left to the top-left corner, then straight down to the bottom-left White Dwarf region",
          "Down and right along the Main Sequence into the red dwarf region, then up to Red Supergiants",
          "Straight down into the bottom-left White Dwarf region, then up and right into Red Giants",
          "Up and right into the Red Giant region, then down and left into the White Dwarf region",
        ],
        answerIndex: 3,
        explanation:
          "When the Sun exhausts core hydrogen, it cools and expands into a luminous Red Giant (moving up and right on the HR diagram); after expelling its outer layers as a planetary nebula, the exposed tiny hot core appears in the bottom-left White Dwarf region (moving down and left). A frequent error is moving up and left first because students forget temperature decreases to the right.",
        difficulty: "challenge",
        hints: [
          "Recall the Sun-like life cycle: Main Sequence → Red Giant → White Dwarf.",
          "Locate each stage on the HR diagram: middle → top-right → bottom-left.",
        ],
        strategy: "Plot the three stages on the HR diagram (middle → top-right → bottom-left) and trace the arrows.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-14",
        question:
          "On an HR diagram, Star J and Star K have the exact same horizontal position (same surface temperature of 4000 K), but Star J sits much higher vertically than Star K. Which conclusion must be true?",
        options: [
          "Star J has a much greater luminosity and a much larger radius than Star K",
          "Star J is much hotter at its surface and appears bluer than Star K",
          "Star J is much closer to Earth than Star K, making it look brighter in our sky",
          "Star J has a much smaller surface area and a more positive absolute magnitude than Star K",
        ],
        answerIndex: 0,
        explanation:
          "The same x-position means identical surface temperature (same colour), so both stars radiate the same power per square metre. Since Star J sits much higher on the y-axis, it has a far greater total luminosity (more negative absolute magnitude), which is only possible if Star J has a much larger surface area and radius. A common trap is attributing higher y-position to higher temperature or closer distance.",
        difficulty: "challenge",
        hints: [
          "Same x-coordinate on an HR diagram means the two stars have the same surface temperature.",
          "If two stars have the same temperature per unit area, how can one emit vastly more total light per second?",
        ],
        strategy: "Hold T constant along a vertical line on the HR diagram; higher luminosity then requires larger radius.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-15",
        question:
          "In the Edexcel cosmological Doppler redshift equation, λ₀ is the laboratory reference wavelength, λ is the observed wavelength from a receding galaxy, v is the recession speed, and c is the speed of light. Which equation is correct?",
        options: [
          "(λ − λ₀) / λ = c / v",
          "(λ − λ₀) / λ₀ = v / c",
          "(λ₀ − λ) / λ₀ = v / c",
          "λ / λ₀ = v / c",
        ],
        answerIndex: 1,
        explanation:
          "The cosmological redshift formula is (λ − λ₀) / λ₀ = Δλ / λ₀ = v / c, where Δλ = λ − λ₀ is positive for a receding galaxy (λ > λ₀) and is divided by the reference laboratory wavelength λ₀. Common exam errors include dividing Δλ by the observed wavelength λ, inverting v/c, or omitting the subtraction and writing λ / λ₀.",
        difficulty: "core",
        hints: [
          "The fractional change in wavelength equals the fraction of the speed of light: Δλ / λ₀ = v / c.",
          "Check the denominator: fractional change is always divided by the original (laboratory reference) wavelength λ₀.",
        ],
        strategy: "Verify both the numerator (change Δλ = λ − λ₀) and the reference denominator (λ₀).",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-16",
        question:
          "Through a spectrograph, an absorption line whose laboratory wavelength is λ₀ = 5.0 × 10⁻⁷ m is measured to be shifted upward by Δλ = 1.5 × 10⁻⁸ m in light from a spiral galaxy. Taking c = 3.0 × 10⁸ m/s, how fast is the galaxy receding?",
        options: [
          "3.0 × 10⁶ m/s",
          "9.0 × 10⁵ m/s",
          "9.0 × 10⁶ m/s",
          "9.0 × 10⁷ m/s",
        ],
        answerIndex: 2,
        explanation:
          "Both wavelengths are in metres, so substitute directly into Δλ / λ₀ = v / c: Δλ / λ₀ = (1.5 × 10⁻⁸) / (5.0 × 10⁻⁷) = 0.30 × 10⁻¹ = 0.030. Multiplying by c gives v = 0.030 × 3.0 × 10⁸ = 9.0 × 10⁶ m/s. Classic traps are mishandling the powers of ten when dividing 10⁻⁸ by 10⁻⁷ (giving 9.0 × 10⁷ m/s or 9.0 × 10⁵ m/s) or inverting the ratio.",
        difficulty: "core",
        hints: [
          "Compute the ratio Δλ / λ₀ = (1.5 × 10⁻⁸) / (5.0 × 10⁻⁷) carefully, paying close attention to the powers of ten.",
          "Once you have Δλ / λ₀ = 0.03, multiply by c = 3.0 × 10⁸ m/s to find v.",
        ],
        strategy: "Divide standard-form numbers and powers of ten separately, then multiply by c.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-17",
        question:
          "A distant galaxy is moving away from Earth at v = 1.2 × 10⁷ m/s. A calcium absorption line has a laboratory wavelength λ₀ = 400 nm. Taking c = 3.0 × 10⁸ m/s, at what wavelength λ is this line observed?",
        options: ["416 nm", "384 nm", "16 nm", "440 nm"],
        answerIndex: 0,
        explanation:
          "First calculate v / c = (1.2 × 10⁷) / (3.0 × 10⁸) = 0.04. Then Δλ = 0.04 × λ₀ = 0.04 × 400 = 16 nm. Because the galaxy is receding, the wavelength increases (redshift): λ = λ₀ + Δλ = 400 + 16 = 416 nm. Very common exam traps are stopping after finding Δλ = 16 nm or subtracting 16 nm instead of adding (giving 384 nm, which would be a blueshift).",
        difficulty: "core",
        hints: [
          "Use Δλ / λ₀ = v / c to find the change in wavelength Δλ first.",
          "Since the galaxy is moving AWAY, add Δλ to λ₀ to get the observed wavelength λ.",
        ],
        strategy: "Compute Δλ = (v / c) × λ₀, then add it to λ₀ for a receding galaxy.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-18",
        question:
          "A galaxy recedes from Earth at v = 3.0 × 10⁷ m/s (taking c = 3.0 × 10⁸ m/s). An absorption line in its spectrum is observed at λ = 550 nm. What is the laboratory reference wavelength λ₀ of this line?",
        options: ["495 nm", "605 nm", "505 nm", "500 nm"],
        answerIndex: 3,
        explanation:
          "Here v / c = (3.0 × 10⁷) / (3.0 × 10⁸) = 0.10, so (λ − λ₀) / λ₀ = 0.10, which rearranges to λ = 1.10 λ₀. Therefore λ₀ = 550 / 1.10 = 500 nm (check: Δλ = 50 nm, and 50 / 500 = 0.10). The classic higher-tier trap is taking 10% of the observed wavelength 550 nm and subtracting 55 nm to get 495 nm—incorrect because the 10% shift is a fraction of λ₀, not λ!",
        difficulty: "challenge",
        hints: [
          "Find v / c = 0.10, which tells you that λ is 10% larger than λ₀, i.e. λ = 1.10 λ₀.",
          "Divide the observed wavelength 550 nm by 1.10 (do NOT subtract 10% of 550 nm).",
        ],
        strategy: "Rewrite (λ − λ₀) / λ₀ = v / c as λ = λ₀(1 + v/c), then divide to isolate λ₀.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-19",
        question:
          "A galaxy moves away from Earth at v = 1.8 × 10⁷ m/s (c = 3.0 × 10⁸ m/s). In its spectrum, a line of reference wavelength 400 nm is shifted by Δλ = 24 nm. What shift Δλ is observed for a different line from the SAME galaxy with reference wavelength 650 nm?",
        options: ["24 nm", "39 nm", "15 nm", "65 nm"],
        answerIndex: 1,
        explanation:
          "Every spectral line from the same galaxy shares the same recession speed v, so the fractional shift Δλ / λ₀ = v / c = (1.8 × 10⁷) / (3.0 × 10⁸) = 0.06 is identical for all lines. Therefore for λ₀ = 650 nm, Δλ = 0.06 × 650 = 39 nm. A very tempting trap is thinking every spectral line shifts by the same fixed number of nanometres (24 nm) rather than by the same percentage.",
        difficulty: "challenge",
        hints: [
          "Calculate the fractional redshift Δλ / λ₀ = v / c for the galaxy; it is constant across its entire spectrum.",
          "Multiply that fraction (0.06) by the new reference wavelength 650 nm.",
        ],
        strategy: "Keep the ratio Δλ / λ₀ constant for the same galaxy, not the raw shift Δλ.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm5-20",
        question:
          "In Galaxy M, a 450 nm spectral line is observed at 468 nm. In Galaxy N, a 600 nm spectral line is observed at 636 nm. Which comparison of their recession speeds and distances from Earth is correct?",
        options: [
          "Galaxy N is receding twice as fast as Galaxy M, so Galaxy N is about twice as far away",
          "Galaxy M is receding faster than Galaxy N because its observed wavelength is shorter",
          "Galaxy N is receding 1.5 times as fast as Galaxy M, so Galaxy N is farther from Earth",
          "Both galaxies are receding at the same speed because both lines shift toward the red end",
        ],
        answerIndex: 2,
        explanation:
          "Compare fractional redshifts Δλ / λ₀: for Galaxy M, Δλ / λ₀ = (468 − 450) / 450 = 18 / 450 = 0.04 (v = 1.2 × 10⁷ m/s); for Galaxy N, Δλ / λ₀ = (636 − 600) / 600 = 36 / 600 = 0.06 (v = 1.8 × 10⁷ m/s). Thus Galaxy N recedes 0.06 / 0.04 = 1.5 times faster and is farther away. The classic trap is comparing raw shifts (36 nm vs 18 nm) and wrongly claiming N is twice as fast.",
        difficulty: "challenge",
        hints: [
          "Do not compare the raw shifts (18 nm vs 36 nm) directly—the two lines have DIFFERENT reference wavelengths!",
          "Calculate Δλ / λ₀ for Galaxy M (18 / 450) and for Galaxy N (36 / 600), then compare the two ratios.",
        ],
        strategy: "Always compare fractional redshifts Δλ / λ₀ when different spectral lines are measured.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
    ],
  },
  {
    id: "phys-space-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Mixed-topic Space Physics problems combining Solar System orbits, stellar evolution, HR diagrams, galactic scales, and Big Bang cosmology.",
    questions: [
      {
        id: "phys-space-bm6-01",
        question:
          "Astronomers track a small Solar System body made of ice and dust in a highly eccentric orbit that swings far beyond Neptune before diving close to the Sun, where it grows a bright tail. How is it classified and where does it move fastest?",
        options: [
          "An asteroid; it moves fastest at aphelion when farthest from the Sun",
          "A dwarf planet; it moves at a constant orbital speed around its entire path",
          "A comet; it moves fastest at perihelion when closest to the Sun",
          "A natural satellite; it moves fastest while crossing the asteroid belt",
        ],
        answerIndex: 2,
        explanation:
          "An icy body ('dirty snowball') with a highly elliptical orbit and a bright tail near the Sun is a comet; because the Sun's gravity is strongest near perihelion (converting GPE to KE), it moves fastest at perihelion and slowest at aphelion. A common slip is confusing comets with rocky asteroids or reversing perihelion and aphelion.",
        difficulty: "core",
        hints: [
          "Identify which Solar System object is composed of ice and dust and forms a tail when heated near the Sun.",
          "Recall the name of the closest point to the Sun, where kinetic energy and speed peak.",
        ],
        strategy: "Match composition + eccentric orbit + tail to comet, and link maximum speed to perihelion.",
        guideRef: "The Solar System",
      },
      {
        id: "phys-space-bm6-02",
        question:
          "Compared with a geostationary communications satellite at ~36 000 km altitude, how do the gravitational pull, orbital speed, and orbital period of a low Earth orbit weather satellite at ~400 km altitude compare?",
        options: [
          "Stronger gravitational pull, higher orbital speed, and much shorter orbital period",
          "Weaker gravitational pull, higher orbital speed, and much shorter orbital period",
          "Stronger gravitational pull, lower orbital speed, and much longer orbital period",
          "Stronger gravitational pull, higher orbital speed, and the same 24-hour period",
        ],
        answerIndex: 0,
        explanation:
          "At ~400 km altitude, the satellite is much closer to Earth's centre, so gravitational pull is far stronger (F ∝ 1/r²), providing a larger centripetal force that supports a higher orbital speed around a smaller circumference—giving a much shorter period (~90 minutes vs 24 hours). A common misconception is thinking stronger gravity slows a satellite down.",
        difficulty: "core",
        hints: [
          "How does gravitational attraction change when orbital radius r decreases?",
          "Compare low Earth orbit (~90 min) with geostationary orbit (24 h).",
        ],
        strategy: "Closer orbit → stronger gravity → faster speed → smaller circumference → much shorter period.",
        guideRef: "Orbits and Gravitational Force",
      },
      {
        id: "phys-space-bm6-03",
        question:
          "A moon orbits a gas giant planet in a circular path of radius 5.4 × 10⁸ m with an orbital period of 2.0 days. What is the moon's orbital speed?",
        options: [
          "3.1 × 10³ m/s",
          "9.8 × 10³ m/s",
          "1.7 × 10⁹ m/s",
          "2.0 × 10⁴ m/s",
        ],
        answerIndex: 3,
        explanation:
          "First convert the orbital period into seconds: T = 2.0 × 24 × 3600 = 1.728 × 10⁵ s. Substituting into v = 2πr / T gives v = (2π × 5.4 × 10⁸) / (1.728 × 10⁵) = 1.96 × 10⁴ m/s ≈ 2.0 × 10⁴ m/s. Classic traps include forgetting 2π (giving 3.1 × 10³ m/s), using πr instead of 2πr (giving 9.8 × 10³ m/s), or forgetting to convert days to seconds (giving 1.7 × 10⁹ m/s).",
        difficulty: "core",
        hints: [
          "Convert 2.0 days to seconds: 2.0 × 24 × 3600 = 172 800 s.",
          "Calculate the circumference 2πr = 2π × 5.4 × 10⁸ m, then divide by T in seconds.",
        ],
        strategy: "Convert days → seconds first, then apply v = 2πr / T.",
        guideRef: "Orbits and Gravitational Force",
      },
      {
        id: "phys-space-bm6-04",
        question:
          "A navigation satellite orbits Earth at an orbital radius of 2.66 × 10⁷ m (measured from Earth's centre) with an orbital speed of 3.87 × 10³ m/s. What is its orbital period in hours?",
        options: ["1.9 hours", "12.0 hours", "6.0 hours", "24.0 hours"],
        answerIndex: 1,
        explanation:
          "Rearrange v = 2πr / T to T = 2πr / v = (2π × 2.66 × 10⁷) / (3.87 × 10³) = 43 187 s. Converting seconds to hours: 43 187 / 3600 = 12.0 hours. Common errors include omitting the factor of 2 in 2πr (giving 6.0 hours), forgetting 2π altogether (giving 1.9 hours), or guessing 24.0 hours by assuming every high satellite is geostationary.",
        difficulty: "challenge",
        hints: [
          "Rearrange v = 2πr / T to find T = 2πr / v in seconds.",
          "Divide your time in seconds by 3600 to convert into hours.",
        ],
        strategy: "Solve T = 2πr / v in SI seconds, then divide by 3600 for hours.",
        guideRef: "Orbits and Gravitational Force",
      },
      {
        id: "phys-space-bm6-05",
        question:
          "A planet moves around its star in a circular orbit at a constant speed of 25 km/s. Why is a resultant centripetal force still required?",
        options: [
          "To overcome friction with interplanetary dust that would otherwise stop the planet",
          "To keep increasing the planet's kinetic energy as it travels around the circle",
          "To prevent the planet from collapsing inward under its own gravity",
          "Because the planet's direction of motion—and therefore its velocity—is continuously changing",
        ],
        answerIndex: 3,
        explanation:
          "Velocity is a vector that depends on both speed and direction. Even at constant speed, a planet in a circular orbit is constantly changing direction, so it is continuously accelerating toward the centre and requires a resultant inward centripetal force (gravity). A common misconception is assuming constant speed means zero resultant force, or thinking gravity overcomes space friction.",
        difficulty: "core",
        hints: [
          "Distinguish between speed (a scalar) and velocity (a vector with direction).",
          "Without a resultant force, Newton's first law says the planet would travel in a straight line off into space.",
        ],
        strategy: "Connect constant speed in a circle → continuously changing direction → changing velocity → centripetal force needed.",
        guideRef: "Orbits and Gravitational Force",
      },
      {
        id: "phys-space-bm6-06",
        question:
          "A main-sequence star remains in equilibrium while outward radiation and gas pressure balance inward gravity. What immediately happens to the star's core when hydrogen fusion stops?",
        options: [
          "Outward pressure exceeds gravity, so the core explodes straight into a white dwarf",
          "Both inward gravity and outward pressure drop to zero, leaving the core frozen at constant size",
          "Inward gravity exceeds outward pressure, so the core contracts and heats up",
          "Outward radiation pressure reverses direction and pulls the outer layers into the core",
        ],
        answerIndex: 2,
        explanation:
          "When core hydrogen runs out and fusion halts, the outward pressure of radiation and hot gas falls below the inward pull of gravity, causing the core to contract and heat up (while the outer layers expand and cool into a red giant or red supergiant). Students often mistakenly think the core itself expands to form the red giant.",
        difficulty: "core",
        hints: [
          "Think about the two opposing forces in equilibrium: inward gravity vs outward fusion pressure.",
          "If outward pressure drops while gravity remains, which way must the core move?",
        ],
        strategy: "Remove outward fusion pressure from the force balance: gravity wins in the core, causing contraction and heating.",
        guideRef: "The Sun and Stellar Energy",
      },
      {
        id: "phys-space-bm6-07",
        question:
          "Why can chemical burning of hydrogen with oxygen NOT explain how the Sun has shone for 4.6 billion years, whereas nuclear fusion can?",
        options: [
          "Nuclear fusion joins hydrogen nuclei into helium with a small mass loss converted to huge energy via E = mc², whereas chemical burning releases far too little energy and needs oxygen",
          "Nuclear fusion splits uranium nuclei into lighter fragments, whereas chemical burning requires temperatures above 15 million °C that cannot exist in stars",
          "Nuclear fusion destroys protons completely without forming helium, whereas chemical burning stops as soon as the Sun forms a red giant core",
          "Nuclear fusion takes place only on the cool outer surface of the Sun, whereas chemical burning occurs only inside white dwarf cores",
        ],
        answerIndex: 0,
        explanation:
          "In nuclear fusion (4 ¹H → ⁴He + energy), the helium nucleus has slightly less mass than the four hydrogen nuclei, and multiplying that tiny mass defect by c² (E = mc²) yields enormous energy per kilogram—enough to power the Sun for ~9–10 billion years total—whereas chemical combustion rearranges bonds, requires oxygen, and releases far too little energy. Confusing nuclear fusion with nuclear fission or chemical burning is a frequent exam pitfall.",
        difficulty: "core",
        hints: [
          "Compare the mechanism and energy scale of nuclear fusion (E = mc², 4 ¹H → ⁴He) with ordinary chemical reactions.",
          "Eliminate any option that describes fission (splitting heavy nuclei) or puts fusion at the cool surface.",
        ],
        strategy: "Contrast nuclear mass-to-energy conversion (E = mc²) against low-energy chemical bonding.",
        guideRef: "The Sun and Stellar Energy",
      },
      {
        id: "phys-space-bm6-08",
        question:
          "Star A has the same mass as our Sun, while Star B has 15 times the Sun's mass. Which statement correctly compares their main-sequence lifetimes and final fates?",
        options: [
          "Star B spends billions of years on the main sequence because it has more fuel, and ends as a white dwarf",
          "Star B spends millions of years on the main sequence and ends via a supernova; Star A spends billions of years and ends as a white dwarf",
          "Star A and Star B spend the same time on the main sequence, and both explode as supernovae",
          "Star A spends millions of years on the main sequence and forms a neutron star; Star B cools quietly into a white dwarf",
        ],
        answerIndex: 1,
        explanation:
          "Massive Star B fuses hydrogen vastly faster due to extreme core temperature and pressure, spending only millions of years on the main sequence before becoming a red supergiant and exploding as a supernova (leaving a neutron star or black hole). Sun-like Star A burns steadily for billions of years and ends as a white dwarf. The classic misconception is assuming 'more fuel = longer lifetime'.",
        difficulty: "core",
        hints: [
          "Remember: more massive stars have more fuel, but they burn through it vastly faster!",
          "Match the 1-solar-mass star to white dwarf and the 15-solar-mass star to supernova.",
        ],
        strategy: "Check both lifetime scale (millions vs billions of years) and end-state for each mass.",
        guideRef: "The Life Cycle of a Star",
      },
      {
        id: "phys-space-bm6-09",
        question:
          "Which sequence gives the COMPLETE life cycle of a star much more massive than the Sun, in the correct chronological order?",
        options: [
          "Nebula → protostar → main-sequence star → red supergiant → supernova → neutron star or black hole",
          "Nebula → main-sequence star → protostar → red giant → planetary nebula → white dwarf",
          "Protostar → nebula → main-sequence star → red supergiant → planetary nebula → neutron star",
          "Nebula → protostar → main-sequence star → red giant → supernova → white dwarf or black hole",
        ],
        answerIndex: 0,
        explanation:
          "A massive star follows the exact sequence: nebula → protostar → main-sequence star → red supergiant → supernova → neutron star or black hole. Common exam traps include inserting 'red giant', 'planetary nebula', or 'white dwarf' (which belong exclusively to Sun-like stars) or reversing nebula and protostar.",
        difficulty: "core",
        hints: [
          "Check the opening two stages first: nebula comes BEFORE protostar.",
          "For a massive star, remove any stage belonging to Sun-like stars (red giant, planetary nebula, white dwarf).",
        ],
        strategy: "Eliminate Sun-like stages and verify chronological order from nebula to remnant.",
        guideRef: "The Life Cycle of a Star",
      },
      {
        id: "phys-space-bm6-10",
        question:
          "Following a supernova explosion, astronomers detect a tiny, ultra-dense stellar remnant with no nuclear fusion occurring inside it, and determine its mass is 2.0 solar masses. What type of object is this remnant?",
        options: [
          "A white dwarf formed from a planetary nebula",
          "A red supergiant about to begin helium fusion",
          "A black hole formed from an ultra-massive core",
          "A neutron star left behind by the collapsed core",
        ],
        answerIndex: 3,
        explanation:
          "After a supernova, a remnant core up to approximately 3 solar masses forms an extremely dense neutron star, whereas a remnant core above ~3 solar masses collapses into a black hole. Students frequently guess 'black hole' for any supernova remnant, overlooking the ~3-solar-mass threshold, or pick 'white dwarf' (which does not follow a supernova).",
        difficulty: "challenge",
        hints: [
          "A supernova leaves only two possible remnants: a neutron star or a black hole.",
          "Compare the remnant mass (2.0 solar masses) against the ~3-solar-mass dividing threshold.",
        ],
        strategy: "Apply the supernova remnant threshold: ≤ ~3 solar masses → neutron star; > ~3 solar masses → black hole.",
        guideRef: "The Life Cycle of a Star",
      },
      {
        id: "phys-space-bm6-11",
        question:
          "An astronomer measures a star with a surface temperature of 3200 K and an absolute magnitude of −5.5. Where does this star sit on an HR diagram, and what type of star is it?",
        options: [
          "Bottom-right; a dim red dwarf on the Main Sequence",
          "Top-right; a cool but very luminous Red Giant or Red Supergiant",
          "Top-left; a scorching hot blue-white Main Sequence star",
          "Bottom-left; a small, hot White Dwarf remnant",
        ],
        answerIndex: 1,
        explanation:
          "A surface temperature of 3200 K is cool and red (placing it on the RIGHT side of the HR diagram), while an absolute magnitude of −5.5 is strongly negative, indicating very high luminosity (TOP of the HR diagram)—the exact location of Red Giants and Red Supergiants. A common mistake is thinking −5.5 means 'dim' because of the minus sign.",
        difficulty: "core",
        hints: [
          "Use the surface temperature (3200 K ≈ red) to decide left vs right on the HR diagram.",
          "Remember that a negative absolute magnitude (−5.5) means VERY luminous (near the top).",
        ],
        strategy: "Translate temperature → x-position (3200 K = right) and absolute magnitude → y-position (−5.5 = top).",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm6-12",
        question:
          "A star has a surface temperature of 20 000 K and an absolute magnitude of +11.5. Which stellar group on the HR diagram does it belong to?",
        options: [
          "Red Supergiants in the top-right corner",
          "Hot blue-white Main Sequence stars in the top-left corner",
          "White Dwarfs in the bottom-left corner",
          "Cool red Main Sequence stars in the bottom-right corner",
        ],
        answerIndex: 2,
        explanation:
          "A surface temperature of 20 000 K is very hot (LEFT side of the HR diagram), while a large positive absolute magnitude of +11.5 indicates very low luminosity (BOTTOM of the HR diagram). Hot yet dim stars occupy the bottom-left White Dwarf region because of their tiny Earth-sized radii. Students often misread +11.5 as very bright and wrongly place the star at top-left.",
        difficulty: "core",
        hints: [
          "Is 20 000 K hot (left) or cool (right) compared with the Sun (~5800 K)?",
          "On the absolute magnitude scale, a large positive number (+11.5) means very DIM (near the bottom).",
        ],
        strategy: "Decode both numbers: 20 000 K → left; +11.5 → bottom → bottom-left White Dwarf.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm6-13",
        question:
          "Four stars are plotted on an HR diagram: Star 1 (28 000 K, very high luminosity), Star 2 (5800 K, medium luminosity), Star 3 (3200 K, very low luminosity), and Star 4 (18 000 K, very low luminosity). Which star does NOT lie on the Main Sequence?",
        options: [
          "Star 1 (28 000 K, very high luminosity)",
          "Star 2 (5800 K, medium luminosity)",
          "Star 3 (3200 K, very low luminosity)",
          "Star 4 (18 000 K, very low luminosity)",
        ],
        answerIndex: 3,
        explanation:
          "Along the Main Sequence diagonal (top-left to bottom-right), hotter stars are brighter and cooler stars are dimmer—matching Star 1 (top-left), Star 2 (middle, Sun-like), and Star 3 (bottom-right, red dwarf). Star 4 is hot (left) yet has very low luminosity (bottom), placing it off the diagonal in the bottom-left White Dwarf region. A common trap is picking Star 3 because it is dim, forgetting that cool dim red dwarfs lie on the bottom-right of the Main Sequence.",
        difficulty: "challenge",
        hints: [
          "On the Main Sequence, temperature and luminosity rise and fall together (hot = bright, medium = medium, cool = dim).",
          "Look for the outlier that breaks that pattern by being hot yet very dim.",
        ],
        strategy: "Check whether each star follows the Main Sequence correlation (higher T ↔ higher L).",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm6-14",
        question:
          "Where is our Solar System located within the Milky Way, and approximately how wide is the Milky Way galaxy?",
        options: [
          "About halfway out from the centre (~26 000 light-years); diameter approximately 100 000 light-years",
          "At the exact centre of the galaxy; diameter approximately 2.5 million light-years",
          "About halfway out from the centre (~26 000 light-years); diameter approximately 4.2 light-years",
          "Outside the galaxy in empty space; diameter approximately 93 billion light-years",
        ],
        answerIndex: 0,
        explanation:
          "Our Solar System orbits about 26 000 light-years (roughly halfway out) from the centre of the Milky Way, which has a diameter of about 100 000 light-years. Students frequently mix up the Milky Way's width (~100 000 ly) with the distance to Andromeda (~2.5 million ly) or the diameter of the observable Universe (~93 billion ly), or wrongly place the Sun at the galaxy's centre.",
        difficulty: "core",
        hints: [
          "Our Solar System is NOT at the centre of the Milky Way.",
          "Distinguish the key distances: 4.2 ly (nearest star), 100 000 ly (Milky Way width), 2.5 million ly (Andromeda).",
        ],
        strategy: "Match Milky Way position (about halfway out from the centre) and diameter (~100 000 ly).",
        guideRef: "Galaxies and the Scale of the Universe",
      },
      {
        id: "phys-space-bm6-15",
        question:
          "A space telescope images a distant galaxy estimated to be 4.0 billion (4.0 × 10⁹) light-years away. Taking 1 light-year ≈ 9.46 × 10¹⁵ m, what is this distance in metres, and how long did the light take to reach Earth?",
        options: [
          "3.8 × 10²⁴ m; the light travelled for 4.0 million years",
          "2.4 × 10⁶ m; the light travelled for 4.0 billion years",
          "3.8 × 10²⁵ m; the light travelled for 4.0 billion years",
          "3.8 × 10²⁵ m; the light travelled for 13.8 billion years",
        ],
        answerIndex: 2,
        explanation:
          "Distance in metres = (4.0 × 10⁹) × (9.46 × 10¹⁵) = 37.84 × 10²⁴ = 3.784 × 10²⁵ m ≈ 3.8 × 10²⁵ m, and because 1 light-year is the distance light travels in 1 year, light from 4.0 billion light-years away travelled for 4.0 billion years. Classic traps include failing to shift 37.84 × 10²⁴ to 3.8 × 10²⁵ m or confusing the travel time with the age of the Universe (13.8 billion years).",
        difficulty: "core",
        hints: [
          "Multiply 4.0 × 10⁹ by 9.46 × 10¹⁵ and write 37.84 × 10²⁴ properly in standard form.",
          "The number of light-years equals the number of years light spent travelling to Earth.",
        ],
        strategy: "Convert light-years to metres by multiplying by 9.46 × 10¹⁵ m, and read travel time directly in years.",
        guideRef: "Galaxies and the Scale of the Universe",
      },
      {
        id: "phys-space-bm6-16",
        question:
          "Light emitted by a star takes 8.0 years to travel through space to Earth. Using c = 3.0 × 10⁸ m/s and 1 year = 3.15 × 10⁷ s, what is the distance to the star in metres?",
        options: [
          "9.5 × 10¹⁵ m",
          "7.6 × 10¹⁶ m",
          "2.5 × 10⁸ m",
          "7.6 × 10¹⁵ m",
        ],
        answerIndex: 1,
        explanation:
          "Total travel time t = 8.0 × 3.15 × 10⁷ = 2.52 × 10⁸ s. Using distance = speed × time: d = (3.0 × 10⁸) × (2.52 × 10⁸) = 7.56 × 10¹⁶ m ≈ 7.6 × 10¹⁶ m (equivalently, 8.0 × 9.46 × 10¹⁵ ≈ 7.6 × 10¹⁶ m). Common traps include stopping at 1 light-year (9.5 × 10¹⁵ m), stopping after finding t in seconds (2.5 × 10⁸), or dropping a power of ten.",
        difficulty: "core",
        hints: [
          "Convert 8.0 years into seconds first by multiplying by 3.15 × 10⁷ s/year.",
          "Multiply the total time in seconds by the speed of light c = 3.0 × 10⁸ m/s.",
        ],
        strategy: "Use distance = c × t with t in seconds (or multiply 8.0 by 1 light-year).",
        guideRef: "Galaxies and the Scale of the Universe",
      },
      {
        id: "phys-space-bm6-17",
        question:
          "Which statement correctly pairs the TWO main pieces of observational evidence for the Big Bang theory with what each demonstrates?",
        options: [
          "Galactic redshift shows the Universe is expanding; CMBR is the cooled microwave afterglow of a hot, dense early Universe",
          "Galactic redshift shows the Solar System formed by accretion; CMBR shows stars fuse hydrogen into helium",
          "Galactic redshift shows all galaxies are shrinking; CMBR comes solely from hot blue stars inside the Milky Way",
          "Galactic redshift shows space is static and unchanging; CMBR proves that comets orbit in elliptical paths",
        ],
        answerIndex: 0,
        explanation:
          "Together, the two pillars of Big Bang evidence are (1) redshift of light from distant galaxies—showing all distant galaxies are receding, with more distant ones receding faster, meaning the Universe is expanding—and (2) the cosmic microwave background radiation (CMBR)—uniform microwaves from all directions representing the stretched, cooled radiation from a hot, dense early Universe. A common trap is confusing stellar/Solar-System processes with cosmological evidence.",
        difficulty: "core",
        hints: [
          "Recall the two cosmological observations highlighted for Big Bang theory: redshift and CMBR.",
          "Check what each observation proves about the entire Universe—not just our Solar System or single stars.",
        ],
        strategy: "Pair redshift → cosmic expansion and CMBR → cooled remnant of hot early Universe.",
        guideRef: "The Expanding Universe and the Big Bang",
      },
      {
        id: "phys-space-bm6-18",
        question:
          "An astronomer records an absorption line from a receding galaxy at an observed wavelength of 516 nm and determines that it has been redshifted by Δλ = 36 nm. Taking c = 3.0 × 10⁸ m/s, what is the galaxy's recession speed?",
        options: [
          "2.1 × 10⁷ m/s",
          "2.25 × 10⁶ m/s",
          "2.25 × 10⁷ m/s",
          "1.96 × 10⁷ m/s",
        ],
        answerIndex: 2,
        explanation:
          "First recover the laboratory reference wavelength λ₀ by subtracting the redshift from the observed wavelength: λ₀ = 516 − 36 = 480 nm. Then apply Δλ / λ₀ = v / c: v = (36 / 480) × 3.0 × 10⁸ = 0.075 × 3.0 × 10⁸ = 2.25 × 10⁷ m/s. The classic exam trap is dividing 36 directly by the observed 516 nm (giving 2.1 × 10⁷ m/s) or adding 36 to 516 nm (giving 1.96 × 10⁷ m/s).",
        difficulty: "challenge",
        hints: [
          "Remember that the denominator in Δλ / λ₀ = v / c must be the unshifted reference wavelength λ₀, NOT the observed 516 nm.",
          "Find λ₀ = 516 − 36 = 480 nm first, then compute (36 / 480) × 3.0 × 10⁸ m/s.",
        ],
        strategy: "Recover λ₀ = λ − Δλ before substituting into Δλ / λ₀ = v / c.",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
      },
      {
        id: "phys-space-bm6-19",
        question:
          "Why does running cosmic expansion backwards in time lead Big Bang cosmology to an extremely hot, dense early Universe rather than a cold empty one?",
        options: [
          "Because stars burned backwards in time and released extra thermal energy into the Milky Way",
          "Because reversing expansion removes dark matter while leaving ordinary planets closely packed together",
          "Because the speed of light was much slower in the past, causing radiation to pile up into microwaves",
          "Because all matter and radiation now spread across space were compressed into a tiny volume at enormous density and temperature",
        ],
        answerIndex: 3,
        explanation:
          "If space has been expanding for ~13.8 billion years, rewinding time compresses all the Universe's matter and radiation into an extraordinarily tiny, hot, dense state—and the stretched, cooled remnant of that intense early radiation is observed today as the CMBR. Students sometimes mistakenly think the speed of light changed over time or that planets already existed at the Big Bang.",
        difficulty: "challenge",
        hints: [
          "Think about what happens to the density and temperature of matter and radiation when the space containing them is compressed.",
          "Link that hot, dense early state to the second major piece of Big Bang evidence (CMBR).",
        ],
        strategy: "Reverse expansion → compression of all matter and energy → extreme density and temperature.",
        guideRef: "The Expanding Universe and the Big Bang",
      },
      {
        id: "phys-space-bm6-20",
        question:
          "A laboratory absorption line has wavelength λ₀ = 450 nm. In Galaxy X this line is observed at 459 nm, and in Galaxy Y it is observed at 486 nm. Using the cosmological redshift equation and the Hubble relationship (v ∝ distance), how does Galaxy Y's distance from Earth compare with Galaxy X's?",
        options: [
          "Galaxy Y is approximately 1.06 times farther away than Galaxy X",
          "Galaxy Y is approximately 4 times farther away than Galaxy X",
          "Galaxy Y is approximately 2 times farther away than Galaxy X",
          "Galaxy Y is approximately 4 times closer to Earth than Galaxy X",
        ],
        answerIndex: 1,
        explanation:
          "Since both galaxies use the same reference wavelength λ₀ = 450 nm, compare their wavelength shifts Δλ: for Galaxy X, Δλ = 459 − 450 = 9 nm (Δλ / λ₀ = 0.02); for Galaxy Y, Δλ = 486 − 450 = 36 nm (Δλ / λ₀ = 0.08). Because 36 / 9 = 4, Galaxy Y recedes 4 times faster and (since v ∝ distance) is roughly 4 times farther away. The classic trap is dividing the observed wavelengths directly (486 / 459 ≈ 1.06) instead of comparing the shifts Δλ!",
        difficulty: "challenge",
        hints: [
          "Calculate the shift Δλ = λ − λ₀ separately for Galaxy X and for Galaxy Y.",
          "Because v ∝ Δλ / λ₀ and v ∝ distance, the ratio of the shifts gives the ratio of their distances.",
        ],
        strategy: "Compare Δλ values (36 nm vs 9 nm), not the raw observed wavelengths (486 nm vs 459 nm).",
        guideRef:
          "Star Colours, Absolute Magnitude & the Hertzsprung–Russell (HR) Diagram (8.7–8.8 & Triple 8.11P–8.12P)",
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
