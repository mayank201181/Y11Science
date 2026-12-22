import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-sound-em-bm1-11",
    question:
      "In a longitudinal sound wave travelling through air, what happens to the air particles inside a rarefaction?",
    options: [
      "They are packed closer together, creating a region of above-normal pressure",
      "They vibrate perpendicular to the wave travel direction at constant pressure",
      "They are spread further apart, creating a region of below-normal pressure",
      "They move steadily forward with the wave until they reach the listener's ear",
    ],
    answerIndex: 2,
    explanation:
      "A rarefaction is the low-pressure region of a longitudinal sound wave where air particles are temporarily spread further apart than normal. A common exam trap is reversing rarefaction and compression — compressions have closely packed particles at above-normal pressure — or thinking particles travel continuously forward with the wave.",
    guideRef: "Sound as a Longitudinal Wave",
    difficulty: "warmup",
    hints: [
      "Contrast the everyday meaning of 'compress' with 'rarefy' (to make less dense).",
      "When air particles spread further apart in a region, does local air pressure rise or fall?",
    ],
    strategy: "Link rarefaction to spread-out particles and low pressure",
  },
  {
    id: "phys-sound-em-bm1-12",
    question:
      "A microphone is connected to a cathode-ray oscilloscope (CRO) to display a sound wave. What quantities are plotted on the vertical and horizontal axes of the screen?",
    options: [
      "Microphone voltage on the vertical axis against time on the horizontal axis",
      "Wave speed on the vertical axis against wavelength on the horizontal axis",
      "Frequency on the vertical axis against distance travelled on the horizontal axis",
      "Particle mass on the vertical axis against air temperature on the horizontal axis",
    ],
    answerIndex: 0,
    explanation:
      "The microphone converts sound pressure variations into a varying electrical voltage, and the oscilloscope plots that voltage vertically against time horizontally. A frequent mistake is assuming the horizontal axis shows physical distance or wavelength directly, whereas it actually shows time controlled by the time-base.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "warmup",
    hints: [
      "Think about what electrical signal a microphone sends into the oscilloscope.",
      "The horizontal control is called the time-base — what quantity does that show along the x-axis?",
    ],
    strategy: "CRO trace = voltage (y) against time (x)",
  },
  {
    id: "phys-sound-em-bm1-13",
    question:
      "Elephants communicate over long distances using low-frequency rumbles at around 14 Hz. How is a sound of frequency 14 Hz classified?",
    options: [
      "Ultrasound, because its frequency lies above the upper limit of human hearing",
      "Audible bass sound, because humans can hear frequencies down to 10 Hz",
      "Electromagnetic radiation, because its wavelength is too long for air particles",
      "Infrasound, because its frequency lies below the 20 Hz lower limit of human hearing",
    ],
    answerIndex: 3,
    explanation:
      "Human hearing extends from 20 Hz to 20 000 Hz (20 kHz), so any sound below 20 Hz — including 14 Hz elephant rumbles and earthquake tremors — is classified as infrasound. Students often confuse the prefixes 'infra-' (below) and 'ultra-' (above), or misremember the lower audible limit as 10 Hz instead of 20 Hz.",
    guideRef: "Frequency, Pitch, Amplitude, Loudness, and the Audible Range",
    difficulty: "core",
    hints: [
      "Recall the lower and upper limits of the human audible range.",
      "Compare 14 Hz with 20 Hz: is it below the bottom limit or above the top limit?",
    ],
    strategy: "Below 20 Hz = infrasound; above 20 kHz = ultrasound",
  },
  {
    id: "phys-sound-em-bm1-14",
    question:
      "A narrow beam of sound strikes a smooth flat concrete wall at an angle of incidence of 35° to the normal. At what angle to the normal is the sound wave reflected?",
    options: [
      "55° to the normal",
      "35° to the normal",
      "70° to the normal",
      "17.5° to the normal",
    ],
    answerIndex: 1,
    explanation:
      "Sound obeys the same law of reflection as light: the angle of reflection equals the angle of incidence when both are measured from the normal, so it reflects at 35° to the normal. A common error is subtracting from 90° to give 55° (the angle to the wall surface) or doubling 35° to give the total angle between the incident and reflected beams.",
    guideRef: "Reflection of Sound and Echoes",
    difficulty: "core",
    hints: [
      "Sound follows the exact same law of reflection as light.",
      "Check whether the given angle of 35° is already measured from the normal.",
    ],
    strategy: "Law of reflection: angle of incidence = angle of reflection (from normal)",
  },
  {
    id: "phys-sound-em-bm1-15",
    question:
      "Two sounds, P and Q, are displayed on an oscilloscope with identical time-base and gain settings. Trace Q has shorter peaks than trace P, but twice as many complete waves fit across the screen. How does sound Q compare with sound P?",
    options: [
      "Sound Q is louder and lower in pitch than sound P",
      "Sound Q is louder and higher in pitch than sound P",
      "Sound Q is quieter and higher in pitch than sound P",
      "Sound Q is quieter and lower in pitch than sound P",
    ],
    answerIndex: 2,
    explanation:
      "With identical oscilloscope settings, shorter peaks show a smaller amplitude (so sound Q is quieter), while twice as many complete waves across the same time span show twice the frequency (so sound Q is higher in pitch). A classic trap is mixing up wave height with pitch or assuming more waves across the screen means a louder sound.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "core",
    hints: [
      "Peak height represents amplitude — does amplitude control loudness or pitch?",
      "More complete waves fitting across the same screen width means closer-together cycles and higher frequency.",
    ],
    strategy: "Height → amplitude → loudness; crowding → frequency → pitch",
  },
  {
    id: "phys-sound-em-bm1-16",
    question:
      "Which description accurately explains the physical structure of all electromagnetic waves?",
    options: [
      "Alternating compressions and rarefactions of air molecules vibrating along the wave",
      "Electric and magnetic fields oscillating parallel to the direction of wave travel",
      "Stationary electric charges surrounded by a steady, unchanging magnetic field",
      "Oscillating electric and magnetic fields perpendicular to each other and to travel",
    ],
    answerIndex: 3,
    explanation:
      "All electromagnetic waves are transverse waves consisting of oscillating electric and magnetic fields that vibrate at right angles (perpendicular) to each other and to the direction of wave travel, which is why they need no material medium. Students often confuse them with longitudinal mechanical waves or wrongly state that the fields oscillate parallel to travel.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "core",
    hints: [
      "Are electromagnetic waves transverse or longitudinal?",
      "Think about what oscillates inside an EM wave so it can travel through an empty vacuum.",
    ],
    strategy: "EM waves = transverse oscillating E and B fields",
  },
  {
    id: "phys-sound-em-bm1-17",
    question:
      "A fire engine with its siren sounding speeds directly towards a stationary observer. Compared with the waves emitted when the fire engine is parked, the wavefronts ahead of the moving vehicle are:",
    options: [
      "compressed closer together, giving a shorter observed wavelength and higher pitch",
      "stretched further apart, giving a longer observed wavelength and lower pitch",
      "travelling faster through the air while keeping the same wavelength and pitch",
      "compressed closer together, causing the speed of sound in air to increase sharply",
    ],
    answerIndex: 0,
    explanation:
      "As the fire engine moves forward between emitting each wave crest, the wavefronts ahead become bunched closer together, reducing the observed wavelength. Because wave speed v in air stays constant, f = v / λ gives a higher observed frequency and higher pitch. The most common exam trap is claiming the sound waves themselves travel faster through the air.",
    guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
    difficulty: "core",
    hints: [
      "Between releasing one wavefront and the next, the fire engine moves forward in the same direction as the sound.",
      "Remember that the speed of sound in still air stays constant — use f = v / λ once you know how λ changes.",
    ],
    strategy: "Approaching source → bunched wavefronts → smaller λ → higher f (constant v)",
  },
  {
    id: "phys-sound-em-bm1-18",
    question:
      "An oscilloscope time-base is set to 2.5 ms per division. A steady pure note produces a trace in which one complete wave cycle spans 4.0 horizontal divisions. What is the frequency of the note?",
    options: ["10 Hz", "40 Hz", "100 Hz", "400 Hz"],
    answerIndex: 2,
    explanation:
      "First find the period T for one complete cycle: T = 4.0 divisions × 2.5 ms/div = 10 ms = 0.010 s. Then calculate frequency using f = 1 / T = 1 / 0.010 = 100 Hz. Common errors are forgetting to convert milliseconds into seconds (1 / 10 = 0.1), quoting the period of 10 ms as 10 Hz, or using 1 / 0.0025 = 400 Hz without multiplying by the 4.0 divisions.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "challenge",
    hints: [
      "Find the time period T of one wave: multiply divisions per cycle by the time-base.",
      "Convert milliseconds (ms) into seconds by dividing by 1000.",
      "Use f = 1 / T to calculate the frequency in hertz.",
    ],
    strategy: "T = divisions × time-base (in s), then f = 1 / T",
  },
  {
    id: "phys-sound-em-bm1-19",
    question:
      "In a sound wave travelling through air at 340 m/s, the distance measured from the first compression to the sixth consecutive compression is 4.0 m. What is the frequency of the sound wave?",
    options: ["85 Hz", "425 Hz", "510 Hz", "272 Hz"],
    answerIndex: 1,
    explanation:
      "From the 1st compression to the 6th compression there are 6 − 1 = 5 complete wavelengths (not 6). Therefore λ = 4.0 / 5 = 0.80 m, and f = v / λ = 340 / 0.80 = 425 Hz. The classic fencepost trap is dividing 4.0 m by 6 to get 510 Hz, or treating 4.0 m as a single wavelength to get 85 Hz.",
    guideRef: "Speed of Sound and Measuring It",
    difficulty: "challenge",
    hints: [
      "Count the gaps between consecutive compressions: from the 1st to the 2nd is 1 wavelength, so how many wavelengths from the 1st to the 6th?",
      "Divide 4.0 m by the number of complete wavelengths to find λ.",
      "Rearrange v = f × λ to f = v / λ.",
    ],
    strategy: "Count intervals (N − 1 wavelengths), then use f = v / λ",
  },
  {
    id: "phys-sound-em-bm1-20",
    question:
      "A medical ultrasound probe sends a pulse into soft tissue where ultrasound travels at 1500 m/s. An echo from the front wall of an organ arrives at 40 × 10^-6 s and an echo from its back wall arrives at 100 × 10^-6 s. What is the thickness of the organ?",
    options: ["3.0 cm", "7.5 cm", "9.0 cm", "4.5 cm"],
    answerIndex: 3,
    explanation:
      "The extra round-trip time spent crossing the organ and returning is Δt = (100 − 40) × 10^-6 = 60 × 10^-6 s. Using thickness = (v × Δt) / 2 gives (1500 × 60 × 10^-6) / 2 = 0.045 m = 4.5 cm (equivalently, 7.5 cm − 3.0 cm = 4.5 cm). A frequent error is forgetting to halve the round-trip distance, which produces 9.0 cm.",
    guideRef: "Ultrasound and Its Uses",
    difficulty: "challenge",
    hints: [
      "Find the time difference between the front-wall echo and back-wall echo.",
      "Remember the pulse travels across the organ AND back during that extra time.",
      "Use thickness = (v × Δt) / 2, then convert metres to centimetres.",
    ],
    strategy: "Use echo time difference Δt in depth = (v × Δt) / 2",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-sound-em-bm2-11",
    question:
      "How is one complete wavelength defined for a longitudinal sound wave travelling through air?",
    options: [
      "The distance from one compression to the very next rarefaction",
      "The distance from one compression to the next adjacent compression",
      "The maximum distance an air particle moves from its rest position",
      "The number of compressions passing a fixed microphone every second",
    ],
    answerIndex: 1,
    explanation:
      "One wavelength of a longitudinal wave is the distance between two consecutive identical points in phase, such as from one compression to the next compression (or one rarefaction to the next rarefaction). A very common trap is measuring from a compression to the adjacent rarefaction, which is only half a wavelength.",
    guideRef: "Sound as a Longitudinal Wave",
    difficulty: "warmup",
    hints: [
      "One full cycle must include both a compression and a rarefaction before repeating.",
      "Compare wavelength (a distance) with amplitude and frequency so you do not mix up definitions.",
    ],
    strategy: "Wavelength = compression to next compression (or rarefaction to next rarefaction)",
  },
  {
    id: "phys-sound-em-bm2-12",
    question:
      "In an empty sports hall, a single loud clap seems to linger and blur for over a second after the hands strike. What is this persistence of sound due to multiple reflections called?",
    options: [
      "Cavitation",
      "Refraction",
      "The Doppler effect",
      "Reverberation",
    ],
    answerIndex: 3,
    explanation:
      "Reverberation is the persistence of sound in an enclosed space caused by many overlapping reflections off hard surfaces like walls, ceilings, and floors. Students sometimes confuse it with cavitation (microscopic bubble collapse in ultrasonic cleaning) or refraction (bending of waves changing speed between media).",
    guideRef: "Reflection of Sound and Echoes",
    difficulty: "warmup",
    hints: [
      "Look for the acoustic term describing overlapping multiple reflections inside a room.",
      "Rule out terms that belong to ultrasonic cleaning, wave bending, or moving sources.",
    ],
    strategy: "Multiple overlapping indoor reflections = reverberation",
  },
  {
    id: "phys-sound-em-bm2-13",
    question:
      "As people grow older, how does their audible frequency range typically change?",
    options: [
      "The range narrows because the upper frequency limit decreases first",
      "The range narrows because the lower frequency limit rises above 500 Hz",
      "The range widens so older adults can detect ultrasound above 20 kHz",
      "The range stays fixed at 20 Hz to 20 kHz throughout an entire lifetime",
    ],
    answerIndex: 0,
    explanation:
      "The human audible range narrows with age, and adults typically lose sensitivity to the highest frequencies first — dropping well below 20 kHz over time while low bass frequencies remain audible. A common misconception is assuming hearing fails equally at low frequencies or stays fixed at 20 Hz to 20 kHz for life.",
    guideRef: "Frequency, Pitch, Amplitude, Loudness, and the Audible Range",
    difficulty: "core",
    hints: [
      "Think about very high-pitched mosquito alarms that teenagers hear easily but older adults cannot.",
      "Which end of the 20 Hz to 20 kHz spectrum is lost first with age?",
    ],
    strategy: "Ageing narrows hearing from the high-frequency end downward",
  },
  {
    id: "phys-sound-em-bm2-14",
    question:
      "A student looks at a sinusoidal wave on a cathode-ray oscilloscope screen and claims it proves sound is a transverse wave. Why is this conclusion incorrect?",
    options: [
      "The microphone converts longitudinal sound into transverse light rays inside air",
      "Sound is only longitudinal in solids and becomes transverse while in air",
      "The trace is a voltage-against-time graph, not a picture of particle movement",
      "The oscilloscope rotates the air particles through 90° before measuring pressure",
    ],
    answerIndex: 2,
    explanation:
      "Although sound in air is longitudinal, an oscilloscope draws a transverse-looking waveform simply because it plots microphone voltage (proportional to pressure variation) vertically against time horizontally — it is a graph, not a snapshot of particle trajectories. Students often mistake the shape of a pressure-time graph for the physical direction of vibration.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "core",
    hints: [
      "Ask whether the oscilloscope screen shows actual air particles moving up and down.",
      "Recall what physical quantities the CRO plots on its vertical and horizontal axes.",
    ],
    strategy: "Distinguish a graph of pressure vs time from physical particle motion",
  },
  {
    id: "phys-sound-em-bm2-15",
    question:
      "Shop assistants often hold banknotes under a special lamp to reveal hidden glowing security markings. Which region of the electromagnetic spectrum is used, and which property makes the markings visible?",
    options: [
      "Infrared radiation, which heats the special ink until it begins to glow",
      "Ultraviolet radiation, which causes fluorescent security inks to emit visible light",
      "Microwaves, which vibrate water molecules trapped inside genuine paper fibres",
      "Radio waves, which induce an electric current in the metallic thread of the note",
    ],
    answerIndex: 1,
    explanation:
      "Banknote checkers use ultraviolet (UV) light because special security inks absorb UV and emit visible light by fluorescence, making hidden features glow brightly. A frequent slip is confusing UV with infrared — infrared causes thermal heating rather than fluorescence.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "core",
    hints: [
      "Which EM region just above visible light in frequency is famous for causing fluorescence?",
      "Remember that fluorescent inks absorb invisible higher-frequency radiation and re-emit visible light.",
    ],
    strategy: "Link fluorescence and forged-banknote detection to ultraviolet",
  },
  {
    id: "phys-sound-em-bm2-16",
    question:
      "Inside a medical ultrasound transducer, what produces the ultrasound pulses, and why do echoes return from internal body structures?",
    options: [
      "A vibrating metal diaphragm creates pulses that bounce back only from solid bone",
      "A heated wire filament emits pulses that reflect whenever body temperature changes",
      "A spinning magnetic coil makes waves that stop completely at the first layer of skin",
      "Electrically vibrating piezoelectric crystals emit pulses that partly reflect at tissue boundaries",
    ],
    answerIndex: 3,
    explanation:
      "Ultrasound is generated by electrically vibrating piezoelectric crystals inside the probe, and partial reflection occurs at each boundary between tissues of different density (such as fluid and foetal tissue). A common trap is thinking ultrasound only reflects off bone or is produced like X-rays from a heated filament.",
    guideRef: "Ultrasound and Its Uses",
    difficulty: "core",
    hints: [
      "Recall the special type of crystal that vibrates rapidly when an alternating voltage is applied.",
      "What property changes across a boundary between two tissues to cause partial reflection?",
    ],
    strategy: "Piezoelectric crystals emit ultrasound; density boundaries cause partial reflection",
  },
  {
    id: "phys-sound-em-bm2-17",
    question:
      "A racing car approaches a spectator at high speed, so its engine note sounds higher in pitch than when stationary. Which statement correctly explains what happens to the speed and wavelength of the sound waves in the air?",
    options: [
      "Wave speed increases while wavelength stays the same",
      "Wave speed increases and wavelength becomes shorter",
      "Wave speed stays constant while observed wavelength becomes shorter",
      "Wave speed decreases while observed wavelength becomes longer",
    ],
    answerIndex: 2,
    explanation:
      "In the Doppler effect, wave speed v in air stays strictly constant because it depends only on the medium. The approaching car crowds successive wavefronts closer together so observed wavelength λ decreases, raising observed frequency via f = v / λ. Claiming that the sound waves speed up is the single most common exam mistake on Doppler questions.",
    guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
    difficulty: "core",
    hints: [
      "Does the speed of sound in air depend on the speed of the moving car?",
      "If v stays constant and observed pitch (frequency) increases, what must happen to λ in f = v / λ?",
    ],
    strategy: "Doppler rule: wave speed v in medium stays constant",
  },
  {
    id: "phys-sound-em-bm2-18",
    question:
      "A steady 250 Hz note is displayed on an oscilloscope with the time-base at 2 ms/div, showing 5 complete waves across the 10-division screen. Without changing the sound, the time-base is switched to 1 ms/div. What appears on the screen now?",
    options: [
      "2.5 complete waves of the same height, appearing more spread out horizontally",
      "10 complete waves of the same height, packed twice as tightly horizontally",
      "2.5 complete waves with double the peak height because the scale is halved",
      "5 complete waves of the same width, because the note's frequency did not change",
    ],
    answerIndex: 0,
    explanation:
      "A 250 Hz wave has period T = 1 / 250 = 4 ms. At 1 ms/div, the 10-division screen represents only 10 ms in total (half of the original 20 ms), so 10 ms / 4 ms = 2.5 complete waves fit across it — stretched twice as wide horizontally while peak height stays unchanged because y-gain did not change. Students frequently reverse the scaling and pick 10 waves.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "challenge",
    hints: [
      "Calculate the period T of a 250 Hz sound wave in milliseconds.",
      "Find the new total time shown across all 10 horizontal divisions at 1 ms/div.",
      "Divide the new screen time by the wave's unchanged period T, and check whether y-gain changed.",
    ],
    strategy: "Cycles shown = (screen divisions × time-base) ÷ period T",
  },
  {
    id: "phys-sound-em-bm2-19",
    question:
      "Electromagnetic wave X has a frequency four times greater than electromagnetic wave Y. Both travel through a vacuum. How do the speed and wavelength of wave X compare with those of wave Y?",
    options: [
      "Wave X has four times the speed and the same wavelength as wave Y",
      "Wave X has the same speed and one quarter the wavelength of wave Y",
      "Wave X has the same speed and four times the wavelength of wave Y",
      "Wave X has one quarter the speed and one quarter the wavelength of wave Y",
    ],
    answerIndex: 1,
    explanation:
      "All EM waves travel at the exact same speed c ≈ 3 × 10^8 m/s in a vacuum. Because c = f × λ is constant, frequency and wavelength are inversely proportional (λ = c / f), so quadrupling frequency reduces wavelength to one quarter. A frequent misconception is assuming higher-frequency EM waves travel faster or have longer wavelengths.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "challenge",
    hints: [
      "Do different EM waves travel at different speeds in a vacuum?",
      "Rearrange c = f × λ to λ = c / f: if c is fixed and f is multiplied by 4, what happens to λ?",
    ],
    strategy: "Constant c ⇒ f and λ are inversely proportional",
  },
  {
    id: "phys-sound-em-bm2-20",
    question:
      "To measure the speed of sound directly without echoes, student A fires a starting pistol while student B stands 510 m away across a flat field. Student B starts a stopwatch on seeing the smoke and stops it 1.50 s later on hearing the bang. What speed of sound does this give?",
    options: ["170 m/s", "680 m/s", "765 m/s", "340 m/s"],
    answerIndex: 3,
    explanation:
      "Light from the smoke reaches student B almost instantaneously, so 1.50 s is the one-way travel time for sound to cover 510 m: speed = distance / time = 510 / 1.50 = 340 m/s. A classic trap is mechanically applying the echo formula 2d / t even though there is no reflection here, which wrongly doubles the result to 680 m/s.",
    guideRef: "Speed of Sound and Measuring It",
    difficulty: "challenge",
    hints: [
      "Does the sound travel there and back, or only one way from student A to student B?",
      "Because light arrives nearly instantly, use v = d / t with d = 510 m and t = 1.50 s.",
    ],
    strategy: "Direct timing = one-way v = d / t (do not multiply by 2)",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-sound-em-bm3-11",
    question:
      "Which region of the electromagnetic spectrum is used for radio and television broadcasting and MRI scanners, and has no known harmful effects at normal intensities?",
    options: [
      "Radio waves",
      "Microwaves",
      "Infrared radiation",
      "Ultraviolet radiation",
    ],
    answerIndex: 0,
    explanation:
      "Radio waves occupy the lowest-frequency, longest-wavelength end of the EM spectrum and are used for radio and TV broadcasting and MRI scanning, with no known hazards at normal intensities. Students sometimes pick microwaves because of mobile phones, overlooking MRI and television broadcasting and microwaves' high-intensity heating hazard.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "warmup",
    hints: [
      "Which EM region has the lowest frequency and no significant hazard at normal levels?",
      "Check which region covers radio and TV broadcasting and MRI.",
    ],
    strategy: "Match lowest-energy non-hazardous uses to radio waves",
  },
  {
    id: "phys-sound-em-bm3-12",
    question:
      "On a cathode-ray oscilloscope displaying a microphone signal, what does the y-gain control adjust?",
    options: [
      "The number of milliseconds represented by each horizontal grid division",
      "The physical pitch of the sound emitted by the loudspeaker being tested",
      "The speed at which sound waves travel from the source to the microphone",
      "The number of volts represented by each vertical grid division on the screen",
    ],
    answerIndex: 3,
    explanation:
      "The gain (y-gain) sets the vertical scale — how much voltage each vertical grid square represents — whereas the time-base sets the horizontal time scale per division. A common mistake is mixing up y-gain with time-base, or thinking CRO controls alter the actual sound wave in the room.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "warmup",
    hints: [
      "The letter 'y' refers to the vertical axis of the oscilloscope graph.",
      "Recall which quantity is plotted vertically on a CRO connected to a microphone.",
    ],
    strategy: "y-gain = vertical voltage scale; time-base = horizontal time scale",
  },
  {
    id: "phys-sound-em-bm3-13",
    question:
      "Architects designing a large concert hall place curved hard reflectors behind the orchestra and fit heavy curtains and padded seats around the back walls. Why are both features used?",
    options: [
      "Curved reflectors increase frequency while padded seats slow down the speed of sound",
      "Curved reflectors direct sound evenly while soft furnishings absorb excess reverberation",
      "Curved reflectors block echoes completely while soft furnishings amplify quiet notes",
      "Curved reflectors create ultrasound while soft furnishings turn sound into light energy",
    ],
    answerIndex: 1,
    explanation:
      "Concert hall acoustics balance reflection and absorption: smooth curved reflectors direct sound evenly toward the audience, while soft, irregular furnishings absorb excess sound energy so excessive reverberation does not blur the music. A common misconception is thinking soft surfaces amplify sound or that reflectors change wave frequency.",
    guideRef: "Reflection of Sound and Echoes",
    difficulty: "core",
    hints: [
      "Compare how sound interacts with hard, smooth surfaces versus soft, porous materials.",
      "Too much reverberation blurs sound, while directed reflections help the back rows hear clearly.",
    ],
    strategy: "Hard smooth surfaces reflect; soft irregular surfaces absorb",
  },
  {
    id: "phys-sound-em-bm3-14",
    question:
      "When air is pumped out of a sealed glass bell jar containing a ringing electric bell, the sound fades away completely, yet an observer can still see the clapper striking the bell. What does this pair of observations prove?",
    options: [
      "Glass absorbs all sound waves completely while letting air vibrations escape freely",
      "The electric bell stops vibrating strongly once atmospheric pressure is removed",
      "Sound requires a material medium to travel, whereas light can travel through a vacuum",
      "Light travels at 340 m/s inside glass while sound cannot penetrate transparent solids",
    ],
    answerIndex: 2,
    explanation:
      "Seeing the clapper still moving proves the bell is vibrating and that light passes effortlessly through the vacuum inside the jar, while the silence proves mechanical sound waves cannot travel without a material medium of particles. Students sometimes wrongly assume the vacuum stops the clapper from vibrating.",
    guideRef: "Sound as a Longitudinal Wave",
    difficulty: "core",
    hints: [
      "Why is it important that you can STILL see the clapper hitting the bell?",
      "Compare what sound waves and light waves each require in order to propagate.",
    ],
    strategy: "Moving clapper seen + silence = light crosses vacuum, sound cannot",
  },
  {
    id: "phys-sound-em-bm3-15",
    question:
      "Which hazard is specifically associated with very intense visible light, and which two EM regions are commonly used to transmit signals along optical fibres?",
    options: [
      "Damage to the retina; visible light and infrared",
      "Skin cancer from ionisation; ultraviolet and X-rays",
      "Internal heating of tissue; microwaves and radio waves",
      "Severe surface skin burns; infrared and gamma rays",
    ],
    answerIndex: 0,
    explanation:
      "Very bright visible light can permanently damage the retina of the eye, and optical fibre communications carry high-speed signals using visible light and infrared radiation. A common error is assuming visible light has no hazards at all or forgetting that infrared is also used alongside visible light in optical fibres.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "core",
    hints: [
      "Think about why you must never stare directly at the Sun or a powerful laser beam.",
      "Recall which two neighbouring regions of the EM spectrum travel efficiently down glass optical fibres.",
    ],
    strategy: "Visible hazard = retina damage; optical fibres use visible + IR",
  },
  {
    id: "phys-sound-em-bm3-16",
    question:
      "A violinist plays concert A at 440 Hz and a double-bass player plays a low note at 80 Hz at the same loudness. How do the sound waves in air compare?",
    options: [
      "The 440 Hz note travels faster through air and has a larger amplitude than the 80 Hz note",
      "The 440 Hz note has a longer wavelength and fewer vibrations per second than the 80 Hz note",
      "The 440 Hz note has a larger amplitude and the same wavelength as the 80 Hz note",
      "The 440 Hz note has the same speed and amplitude, but a shorter wavelength than the 80 Hz note",
    ],
    answerIndex: 3,
    explanation:
      "Both notes travel through the same air, so they share the same speed (~340 m/s); equal loudness means equal amplitude; and from λ = v / f, the higher frequency (440 Hz) gives a shorter wavelength than 80 Hz. A frequent misconception is believing higher-pitched notes travel faster or carry greater amplitude.",
    guideRef: "Frequency, Pitch, Amplitude, Loudness, and the Audible Range",
    difficulty: "core",
    hints: [
      "Does pitch affect the speed of sound in air?",
      "Equal loudness tells you about amplitude; use λ = v / f to compare wavelengths.",
    ],
    strategy: "Same air ⇒ same v; same loudness ⇒ same amplitude; higher f ⇒ shorter λ",
  },
  {
    id: "phys-sound-em-bm3-17",
    question:
      "Light arriving at Earth from a distant galaxy shows red-shift. Using the Doppler effect, what does red-shift tell astronomers about the galaxy's motion and the observed light waves?",
    options: [
      "The galaxy is moving towards Earth, so the observed wavelength is shorter and frequency is higher",
      "The galaxy is moving away from Earth, so the observed wavelength is longer and frequency is lower",
      "The galaxy is moving away from Earth, causing the light waves to travel slower than 3 × 10^8 m/s",
      "The galaxy is stationary, and space dust turns blue light into lower-speed red light",
    ],
    answerIndex: 1,
    explanation:
      "When a light source moves away from an observer, its emitted wavefronts are stretched further apart, increasing the observed wavelength toward the longer-wavelength red end of the visible spectrum and lowering the observed frequency (while speed remains c). Students often confuse red-shift with approaching sources or think the light slows down.",
    guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
    difficulty: "core",
    hints: [
      "In the visible spectrum, does red have the longest or shortest wavelength?",
      "Does a receding source bunch wavefronts together or stretch them further apart?",
    ],
    strategy: "Receding light source → stretched λ → red-shift (lower f, constant c)",
  },
  {
    id: "phys-sound-em-bm3-18",
    question:
      "A sound wave displayed on an oscilloscope shows exactly 3 complete cycles across 6.0 horizontal divisions. The time-base is set to 0.50 ms per division. What is the frequency of the sound?",
    options: ["1000 Hz", "333 Hz", "3000 Hz", "500 Hz"],
    answerIndex: 0,
    explanation:
      "Six divisions contain 3 complete cycles, so 1 complete cycle spans 6.0 / 3 = 2.0 divisions. The period is T = 2.0 × 0.50 ms = 1.0 ms = 0.0010 s, giving f = 1 / 0.0010 = 1000 Hz. A very common exam error is multiplying all 6.0 divisions by 0.50 ms without dividing by 3 cycles, which gives T = 3.0 ms and 333 Hz.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "challenge",
    hints: [
      "First find how many horizontal divisions correspond to ONE complete wave cycle.",
      "Multiply divisions per cycle by 0.50 ms/div to get the period T, then convert ms to s.",
      "Calculate f = 1 / T.",
    ],
    strategy: "Find divisions for 1 cycle first, then T, then f = 1 / T",
  },
  {
    id: "phys-sound-em-bm3-19",
    question:
      "A sound wave of frequency 680 Hz travels from air (speed 340 m/s) into a swimming pool (speed 1500 m/s). What happens to its frequency and wavelength as it enters the water?",
    options: [
      "Frequency increases to 3000 Hz while wavelength stays constant at 0.50 m",
      "Frequency stays constant at 680 Hz while wavelength decreases to 0.11 m",
      "Frequency stays constant at 680 Hz while wavelength increases to about 2.2 m",
      "Both frequency and wavelength increase in proportion to the speed of sound",
    ],
    answerIndex: 2,
    explanation:
      "When a wave crosses into a new medium, its frequency is fixed by the source and stays constant at 680 Hz. Because speed increases from 340 m/s to 1500 m/s, wavelength increases from λ = 340 / 680 = 0.50 m to λ = 1500 / 680 ≈ 2.2 m. A common trap is assuming frequency rises when wave speed rises.",
    guideRef: "Speed of Sound and Measuring It",
    difficulty: "challenge",
    hints: [
      "When any wave passes from one medium into another, which quantity stays unchanged?",
      "Keep f = 680 Hz constant and recalculate λ = v / f using v = 1500 m/s.",
    ],
    strategy: "Changing medium: f stays constant, so λ changes proportionally with v",
  },
  {
    id: "phys-sound-em-bm3-20",
    question:
      "A survey ship uses sonar in seawater where sound travels at 1500 m/s. At point X, the seabed echo returns after 0.64 s. Further along at point Y, the echo returns after 0.48 s. How much shallower is the sea at point Y than at point X?",
    options: ["60 m", "240 m", "360 m", "120 m"],
    answerIndex: 3,
    explanation:
      "At point X, depth = (1500 × 0.64) / 2 = 480 m; at point Y, depth = (1500 × 0.48) / 2 = 360 m. Thus point Y is 480 − 360 = 120 m shallower (or directly, Δdepth = (1500 × 0.16) / 2 = 120 m). Students often forget to divide the round-trip difference by 2 (getting 240 m) or report the depth at Y (360 m) instead of the difference.",
    guideRef: "Ultrasound and Its Uses",
    difficulty: "challenge",
    hints: [
      "Calculate the depth at X and the depth at Y using depth = (v × t) / 2.",
      "Subtract the shallower depth from the deeper depth to find the difference.",
      "Check you did not forget the factor of 1/2 for the round trip.",
    ],
    strategy: "Find both depths with (v × t) / 2, then subtract",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-sound-em-bm4-11",
    question:
      "Which group contains ONLY the ionising regions of the electromagnetic spectrum that can damage DNA and increase the risk of cancer?",
    options: [
      "Microwaves, infrared, and visible light",
      "Infrared, ultraviolet, and X-rays",
      "Radio waves, microwaves, and gamma rays",
      "Ultraviolet, X-rays, and gamma rays",
    ],
    answerIndex: 3,
    explanation:
      "Only the three highest-frequency regions of the EM spectrum — ultraviolet, X-rays, and gamma rays — are ionising and capable of damaging DNA and causing cancer. A frequent mistake is including infrared as ionising because it causes skin burns, or forgetting that ultraviolet is also ionising.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "warmup",
    hints: [
      "Ionising radiation sits at the high-frequency end of the EM spectrum.",
      "Start from visible light and list the three regions with higher frequencies.",
    ],
    strategy: "Ionising EM trio = UV, X-rays, gamma",
  },
  {
    id: "phys-sound-em-bm4-12",
    question:
      "White light splits into the colours of the visible spectrum. Which sequence lists four colours in order of INCREASING frequency (and decreasing wavelength)?",
    options: [
      "Red, yellow, blue, violet",
      "Violet, blue, yellow, red",
      "Red, blue, yellow, violet",
      "Yellow, red, violet, blue",
    ],
    answerIndex: 0,
    explanation:
      "The visible spectrum in order of increasing frequency (and decreasing wavelength) follows ROYGBIV: red, orange, yellow, green, blue, indigo, violet — so red, yellow, blue, violet is correct. Students commonly reverse the order (violet to red) by confusing increasing frequency with increasing wavelength.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "warmup",
    hints: [
      "Recall the ROYGBIV sequence from lowest frequency (longest wavelength) to highest frequency (shortest wavelength).",
      "Check which end sits next to infrared (red) and which sits next to ultraviolet (violet).",
    ],
    strategy: "ROYGBIV = increasing frequency, decreasing wavelength",
  },
  {
    id: "phys-sound-em-bm4-13",
    question:
      "An ambulance drives at constant speed along a straight road with its siren on. Compared with the pitch heard by the ambulance driver inside the cab, what pitch is heard by a stationary pedestrian standing ahead of the ambulance?",
    options: [
      "The same pitch, because both listeners receive sound travelling at 340 m/s in air",
      "A lower pitch, because the sound waves lose energy rapidly as the ambulance moves forward",
      "A higher pitch, because the wavefronts are bunched closer together ahead of the vehicle",
      "A continuously rising pitch that increases without limit even at steady vehicle speed",
    ],
    answerIndex: 2,
    explanation:
      "The driver moves alongside the siren (zero relative motion) and hears its true emitted frequency, whereas the stationary pedestrian ahead receives bunched wavefronts of shorter wavelength and therefore hears a higher pitch. A subtle misconception is thinking a steady approach causes pitch to climb continuously, rather than staying at a steady higher pitch until passing.",
    guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
    difficulty: "core",
    hints: [
      "Is there any relative motion between the siren and the driver inside the ambulance?",
      "For a stationary pedestrian ahead of the approaching vehicle, are wavefronts bunched or stretched?",
    ],
    strategy: "Compare relative motion: driver hears true pitch; ahead observer hears higher pitch",
  },
  {
    id: "phys-sound-em-bm4-14",
    question:
      "A sound wave hits a smooth brick wall at an angle of 25° to the wall's surface. What is the angle of reflection measured from the normal to the wall?",
    options: ["25°", "65°", "50°", "130°"],
    answerIndex: 1,
    explanation:
      "The normal is perpendicular (90°) to the wall surface, so a ray meeting the surface at 25° has an angle of incidence of 90° − 25° = 65° to the normal. By the law of reflection, the angle of reflection from the normal is also 65°. Quoting 25° without subtracting from 90° is a classic IGCSE reflection trap.",
    guideRef: "Reflection of Sound and Echoes",
    difficulty: "core",
    hints: [
      "Sketch the wall and draw the normal at 90° to the wall surface.",
      "Find the angle between the incoming wave and the normal before applying i = r.",
    ],
    strategy: "Always convert surface angle to normal angle: i = 90° − surface angle",
  },
  {
    id: "phys-sound-em-bm4-15",
    question:
      "A lit candle is placed directly in front of a loudspeaker playing a loud, steady low-frequency note. How does the candle flame move, and why?",
    options: [
      "It bends permanently away from the speaker as air flows continuously outward",
      "It oscillates purely up and down because sound is a transverse wave in air",
      "It stays completely motionless because sound waves carry no mechanical energy",
      "It vibrates back and forth parallel to the speaker direction as air particles oscillate",
    ],
    answerIndex: 3,
    explanation:
      "Because sound is a longitudinal wave, the air particles oscillate back and forth parallel to the direction of wave travel about their rest positions, causing the flame to vibrate back and forth along the line from the speaker. A common misconception is imagining a continuous breeze blowing air permanently outward from the cone.",
    guideRef: "Sound as a Longitudinal Wave",
    difficulty: "core",
    hints: [
      "Does a sound wave transport air permanently away, or do air particles oscillate about fixed positions?",
      "Recall whether particle vibrations in sound are parallel or perpendicular to wave travel.",
    ],
    strategy: "Longitudinal sound ⇒ back-and-forth vibration parallel to travel",
  },
  {
    id: "phys-sound-em-bm4-16",
    question:
      "Which pair of practical applications both rely on X-rays, and why must operators stand behind lead shielding?",
    options: [
      "Imaging broken bones and airport security scanning; X-rays are ionising and can damage DNA",
      "Thermal night-vision cameras and TV remotes; X-rays cause severe surface skin burns",
      "Pre-natal baby scans and sterilising water; X-rays cause internal heating of water molecules",
      "Satellite telephone links and Wi-Fi routers; X-rays damage the retina when viewed directly",
    ],
    answerIndex: 0,
    explanation:
      "X-rays are used for medical imaging of bones and airport security scanning because they penetrate soft tissue and luggage while being absorbed by denser materials, and operators use lead shielding because X-rays are ionising and can damage DNA and cause cancer. A common error is confusing X-ray bone imaging with ultrasound pre-natal scanning.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "core",
    hints: [
      "Match medical bone imaging and airport baggage scanners to the right EM region.",
      "Recall the biological hazard shared by all ionising radiation.",
    ],
    strategy: "X-rays: bone imaging + airport scanners; ionising DNA hazard",
  },
  {
    id: "phys-sound-em-bm4-17",
    question:
      "In the echo-clapping experiment to measure the speed of sound, why does timing 20 consecutive echoes give a more accurate result than timing a single echo?",
    options: [
      "Sound travels faster during repeated claps because the air warms up along the path",
      "Clapping 20 times doubles the distance between the student and the reflecting wall",
      "Human stopwatch reaction-time error becomes a much smaller percentage of the longer total time",
      "Repeated claps eliminate reverberation so the returning echo becomes louder and sharper",
    ],
    answerIndex: 2,
    explanation:
      "A single echo takes only a fraction of a second, so human reaction-time error when starting and stopping the stopwatch causes a huge percentage error. Timing 20 rhythmic echoes spreads that same reaction-time error over a much longer total time, greatly reducing percentage uncertainty. Clapping repeatedly does not alter wave speed or wall distance.",
    guideRef: "Speed of Sound and Measuring It",
    difficulty: "core",
    hints: [
      "Think about how large human stopwatch reaction time (~0.2 s) is compared with a single 0.3 s echo.",
      "How does dividing a fixed timing error over 20 intervals affect the percentage error?",
    ],
    strategy: "Timing N repeats reduces percentage timing error",
  },
  {
    id: "phys-sound-em-bm4-18",
    question:
      "On an oscilloscope set to a y-gain of 50 mV/div and a time-base of 4.0 ms/div, a sound wave measures 6.0 vertical divisions from trough to crest and 5.0 horizontal divisions for one full cycle. What are its peak voltage amplitude and frequency?",
    options: [
      "300 mV and 50 Hz",
      "150 mV and 20 Hz",
      "300 mV and 250 Hz",
      "150 mV and 50 Hz",
    ],
    answerIndex: 3,
    explanation:
      "Amplitude is measured from the centre line to a peak, which is half of 6.0 trough-to-crest divisions: 3.0 × 50 mV = 150 mV. One cycle spans 5.0 × 4.0 ms = 20 ms = 0.020 s, so f = 1 / 0.020 = 50 Hz. Two classic traps are forgetting to halve the trough-to-crest height (getting 300 mV) and mistaking T = 20 ms for f = 20 Hz.",
    guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
    difficulty: "challenge",
    hints: [
      "Trough-to-crest spans TWO amplitudes — halve 6.0 divisions before multiplying by 50 mV/div.",
      "Find the period T = 5.0 × 4.0 ms, then convert to seconds.",
      "Calculate f = 1 / T in hertz.",
    ],
    strategy: "Amplitude = half peak-to-peak; period T in s → f = 1 / T",
  },
  {
    id: "phys-sound-em-bm4-19",
    question:
      "A stationary police siren emits sound of frequency 500 Hz in air where the speed of sound is 340 m/s. As the car drives rapidly towards a pedestrian, the compressed wavefronts reaching the pedestrian have an observed wavelength of 0.625 m. What frequency does the pedestrian hear?",
    options: ["460 Hz", "544 Hz", "500 Hz", "213 Hz"],
    answerIndex: 1,
    explanation:
      "Because wave speed in air stays constant at v = 340 m/s during the Doppler effect, the observed frequency is f = v / λ = 340 / 0.625 = 544 Hz — higher than the emitted 500 Hz, as expected for an approaching source. Common mistakes are assuming observed frequency remains 500 Hz or multiplying 340 × 0.625 to get 213 Hz.",
    guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
    difficulty: "challenge",
    hints: [
      "Does the speed of sound in air change when the police car moves?",
      "Apply the wave equation f = v / λ using v = 340 m/s and the observed wavelength 0.625 m.",
      "Sanity-check: should an approaching siren sound higher or lower than 500 Hz?",
    ],
    strategy: "Constant v in air ⇒ f_obs = v / λ_obs",
  },
  {
    id: "phys-sound-em-bm4-20",
    question:
      "An ultraviolet sun lamp emits waves of wavelength 300 nm (3.0 × 10^-7 m). Taking the speed of light in a vacuum as 3.0 × 10^8 m/s, what is the frequency of this ultraviolet radiation?",
    options: [
      "1.0 × 10^15 Hz",
      "1.0 × 10^1 Hz",
      "9.0 × 10^1 Hz",
      "1.0 × 10^13 Hz",
    ],
    answerIndex: 0,
    explanation:
      "Rearrange c = f × λ to f = c / λ = (3.0 × 10^8) / (3.0 × 10^-7) = 1.0 × 10^(8 − (−7)) = 1.0 × 10^15 Hz. A classic standard-form error is adding 8 + (−7) instead of subtracting exponents (giving 1.0 × 10^1 Hz), or multiplying c by λ to get 90 Hz.",
    guideRef: "The Electromagnetic Spectrum",
    difficulty: "challenge",
    hints: [
      "Rearrange v = f × λ for frequency: f = c / λ.",
      "Remember that dividing by 10^-7 is the same as multiplying by 10^+7.",
      "Check the index: 8 − (−7) = 15.",
    ],
    strategy: "f = c / λ, subtracting negative powers of ten carefully",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-sound-em-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Twenty multiple-choice questions spanning longitudinal sound, oscilloscope traces, echoes, ultrasound, the EM spectrum, and the Doppler effect.",
    questions: [
      {
        id: "phys-sound-em-bm5-01",
        question:
          "A teacher stretches a long slinky spring along a bench to model a longitudinal sound wave. How should the teacher move one end of the spring?",
        options: [
          "Side to side at right angles to the length of the stretched spring",
          "Back and forth along the same direction as the stretched spring",
          "In steady circular loops while keeping the coils equally spaced",
          "Up and down vertically so crests and troughs travel along the bench",
        ],
        answerIndex: 1,
        explanation:
          "To model a longitudinal wave, the coils must vibrate parallel to the direction the wave travels — pushed and pulled back and forth along the spring's length to produce compressions and rarefactions. Shaking side to side or up and down creates a transverse wave instead, which is a common demonstration mix-up.",
        guideRef: "Sound as a Longitudinal Wave",
        difficulty: "warmup",
        hints: [
          "In a longitudinal wave, are vibrations parallel or perpendicular to wave travel?",
          "Which motion crowds coils together into compressions and spreads them into rarefactions?",
        ],
        strategy: "Push-pull along the spring = longitudinal wave",
      },
      {
        id: "phys-sound-em-bm5-02",
        question:
          "When a drummer strikes a drum skin much harder, the sound heard is louder at the same pitch. What increases about the air particles' oscillations and the energy carried by the wave?",
        options: [
          "Their frequency increases while the wave carries the same energy per second",
          "Their wave speed increases while their maximum displacement stays constant",
          "Their wavelength becomes shorter while the pressure variations decrease",
          "Their maximum displacement (amplitude) increases, so more energy arrives per second",
        ],
        answerIndex: 3,
        explanation:
          "Hitting the drum harder makes the skin and air particles vibrate with a greater maximum displacement (larger amplitude) and larger pressure variations, transferring more energy per second to the listener's ears while pitch (frequency) stays unchanged. Students often wrongly associate a louder sound with higher frequency or faster wave speed.",
        guideRef: "Frequency, Pitch, Amplitude, Loudness, and the Audible Range",
        difficulty: "warmup",
        hints: [
          "Same pitch means frequency does not change — which wave property controls loudness?",
          "Recall how amplitude relates to the energy carried by a sound wave.",
        ],
        strategy: "Louder sound = greater amplitude = more energy per second",
      },
      {
        id: "phys-sound-em-bm5-03",
        question:
          "Four devices emit different electromagnetic waves: a TV remote (infrared), a sun lamp (ultraviolet), a radio-broadcast transmitter (radio waves), and a hospital bone scanner (X-rays). Which sequence orders these four waves from SHORTEST to LONGEST wavelength?",
        options: [
          "X-rays, ultraviolet, infrared, radio waves",
          "Radio waves, infrared, ultraviolet, X-rays",
          "Ultraviolet, X-rays, radio waves, infrared",
          "X-rays, infrared, ultraviolet, radio waves",
        ],
        answerIndex: 0,
        explanation:
          "Shortest wavelength corresponds to highest frequency, so moving from shortest to longest wavelength runs opposite to the radio-to-gamma sequence: X-rays, ultraviolet, infrared, radio waves. A very common exam mistake is picking the radio-to-X-ray sequence without noticing the question asks for shortest wavelength first.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "warmup",
        hints: [
          "Shortest wavelength corresponds to highest frequency — which of the four waves has the highest frequency?",
          "Order them from highest frequency down to lowest frequency (the reverse of radio → gamma).",
        ],
        strategy: "Shortest λ = highest f (gamma → radio direction)",
      },
      {
        id: "phys-sound-em-bm5-04",
        question:
          "Dolphins navigate underwater by emitting clicks at frequencies around 120 kHz and detecting the returning echoes. Why cannot a human swimmer hear these clicks?",
        options: [
          "Sound waves cannot travel through seawater to reach human ears",
          "The clicks are below 20 Hz and therefore fall in the infrasound region",
          "The clicks are above 20 kHz, beyond the upper limit of human hearing",
          "The clicks are transverse electromagnetic waves rather than sound waves",
        ],
        answerIndex: 2,
        explanation:
          "Human hearing spans 20 Hz to 20 kHz (20 000 Hz), so 120 kHz clicks are ultrasound well above the upper limit of human hearing. Common misconceptions are thinking sound does not travel through water or mistaking 120 kHz for infrasound.",
        guideRef: "Ultrasound and Its Uses",
        difficulty: "warmup",
        hints: [
          "Compare 120 kHz with the upper limit of the human audible range (20 kHz).",
          "Sound actually travels faster in seawater than in air, so medium transmission is not the issue.",
        ],
        strategy: "Compare frequency with the 20 Hz – 20 kHz audible limits",
      },
      {
        id: "phys-sound-em-bm5-05",
        question:
          "A high-pitched, quiet whistle is played into a microphone connected to an oscilloscope. Compared with a low-pitched, loud foghorn shown at the same settings, how does the whistle's trace look?",
        options: [
          "Narrower, closer-together cycles with much shorter peaks and shallower troughs",
          "Wider, more spread-out cycles with much taller peaks and deeper troughs",
          "Narrower, closer-together cycles with much taller peaks and deeper troughs",
          "Wider, more spread-out cycles with much shorter peaks and shallower troughs",
        ],
        answerIndex: 0,
        explanation:
          "Higher pitch means higher frequency, so cycles are narrower and closer together across the screen; quieter means smaller amplitude, so peaks are shorter and troughs are shallower. Frequency and amplitude are independent, and students often slip by making a high-pitched trace taller as well as narrower.",
        guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
        difficulty: "core",
        hints: [
          "Handle pitch and loudness separately: what does higher pitch do to horizontal spacing?",
          "What does a quieter sound do to the vertical height of peaks and troughs?",
        ],
        strategy: "High pitch = close cycles; quiet = short peaks",
      },
      {
        id: "phys-sound-em-bm5-06",
        question:
          "Which list orders materials from SLOWEST to FASTEST speed of sound, and gives the correct particle-model reason?",
        options: [
          "Steel, water, air — because tightly packed particles block vibrations from passing through",
          "Air, steel, water — because liquid molecules flow freely to carry compressions fastest",
          "Air, water, steel — because closer particles and stronger restoring forces pass vibrations faster",
          "Water, air, steel — because gases have higher pressure than liquids at room temperature",
        ],
        answerIndex: 2,
        explanation:
          "Sound travels slowest in gases (air), faster in liquids (water), and fastest in solids (steel) because particles in liquids and solids are closer together with stronger restoring forces that transmit vibrations more rapidly. A frequent misconception is imagining closely packed solid atoms 'get in the way' and slow sound down.",
        guideRef: "Speed of Sound and Measuring It",
        difficulty: "core",
        hints: [
          "Recall whether sound travels fastest in gases, liquids, or solids.",
          "Think about how quickly one vibrating particle pushes its neighbour when particles are closer together.",
        ],
        strategy: "Speed of sound: gas < liquid < solid (closer particles, stronger restoring forces)",
      },
      {
        id: "phys-sound-em-bm5-07",
        question:
          "How do the main thermal hazards of intense infrared radiation and intense microwaves differ when they strike the human body?",
        options: [
          "Infrared causes DNA ionisation deep inside organs, whereas microwaves only tan the outer skin",
          "Infrared mainly causes surface skin burns, whereas microwaves can cause internal heating of tissue",
          "Infrared causes cataracts in the eye lens, whereas microwaves have no heating effect on tissue",
          "Infrared penetrates bone like X-rays, whereas microwaves reflect completely off skin without warming it",
        ],
        answerIndex: 1,
        explanation:
          "Both infrared and microwaves are non-ionising heating hazards, but infrared is absorbed mainly at the surface causing skin burns, whereas high-intensity microwaves can penetrate further and cause internal heating of body tissue. Students frequently misclassify infrared as ionising or confuse its hazard with ultraviolet cataracts and sunburn.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "core",
        hints: [
          "Both regions are below visible light — are either of them ionising?",
          "Contrast the surface heating felt near a grill (IR) with how a microwave oven cooks food inside.",
        ],
        strategy: "IR = surface skin burns; microwaves = internal tissue heating",
      },
      {
        id: "phys-sound-em-bm5-08",
        question:
          "A human ear needs a gap of at least 0.10 s to hear an echo separately from the original sound. If sound travels at 1500 m/s underwater, what is the minimum distance an underwater cliff must be for a diver to hear a distinct echo?",
        options: ["17 m", "150 m", "300 m", "75 m"],
        answerIndex: 3,
        explanation:
          "In 0.10 s underwater, sound travels a round-trip distance of 1500 × 0.10 = 150 m. Because the wave goes to the cliff and back, the minimum one-way distance is 150 / 2 = 75 m. Classic errors are quoting the air value (17 m) without recalculating for water, or forgetting to divide 150 m by 2.",
        guideRef: "Reflection of Sound and Echoes",
        difficulty: "core",
        hints: [
          "Find how far sound travels in water during 0.10 s using distance = v × t.",
          "Remember that an echo covers the distance to the cliff and back, so halve that total.",
        ],
        strategy: "Minimum echo distance = (v × 0.10 s) / 2 using the medium's speed",
      },
      {
        id: "phys-sound-em-bm5-09",
        question:
          "A moving buzzer emits circular sound wavefronts in still air. An overhead snapshot shows the circular wavefronts crowded closely together on the east side of the buzzer and widely stretched apart on the west side. In which direction is the buzzer moving?",
        options: [
          "Due west, chasing the more widely spaced wavefronts",
          "Due north, perpendicular to the compressed wavefronts",
          "Due east, catching up with each wavefront it just emitted",
          "It is stationary, while wind blows the sound toward the west",
        ],
        answerIndex: 2,
        explanation:
          "Between emitting successive circular wavefronts, the moving source travels forward in its direction of motion, crowding wavefronts ahead of it and stretching them behind it. Because the wavefronts are bunched on the east side, the buzzer is moving due east. A common mistake is thinking the bunched wavefronts are pushed behind the source.",
        guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
        difficulty: "core",
        hints: [
          "As a source moves forward, does it catch up with wavefronts ahead of it or leave them behind?",
          "Match the crowded side (smaller wavelength) to the direction of source motion.",
        ],
        strategy: "Wavefronts bunch in front of the direction of motion",
      },
      {
        id: "phys-sound-em-bm5-10",
        question:
          "During a pre-natal ultrasound scan, why is it essential that ultrasound waves are only PARTLY reflected at each boundary between tissues of different density?",
        options: [
          "The transmitted portion must continue deeper so boundaries behind the first layer can also be imaged",
          "Full reflection would increase the wave's frequency into the dangerous ionising X-ray region",
          "Only transmitted waves can return to the probe, while reflected waves are absorbed by fluid",
          "Partial reflection keeps the ultrasound travelling at the speed of light inside amniotic fluid",
        ],
        answerIndex: 0,
        explanation:
          "At each density boundary, some ultrasound reflects back to locate that boundary while the rest is transmitted deeper to reach and reflect off subsequent internal boundaries, allowing a full 2-D or 3-D image to be built up. If 100% reflected at the first layer, nothing deeper could ever be detected; reflection never turns sound into X-rays.",
        guideRef: "Ultrasound and Its Uses",
        difficulty: "core",
        hints: [
          "Imagine what would happen to deeper organs or the foetus if 100% of the ultrasound bounced back at the first tissue boundary.",
          "Both reflection (to make an echo) and transmission (to probe deeper) are required.",
        ],
        strategy: "Partial reflection images current boundary; transmission reaches deeper layers",
      },
      {
        id: "phys-sound-em-bm5-11",
        question:
          "A clarinet plays a steady note with a frequency of 250 Hz. What is the time period for one complete vibration of the air particles?",
        options: ["0.25 s", "250 s", "0.040 s", "0.0040 s"],
        answerIndex: 3,
        explanation:
          "Time period T is the reciprocal of frequency: T = 1 / f = 1 / 250 = 0.0040 s (4.0 ms). Common arithmetic traps are misplacing the decimal point to get 0.040 s or dividing by 1000 instead of taking the reciprocal to get 0.25 s.",
        guideRef: "Frequency, Pitch, Amplitude, Loudness, and the Audible Range",
        difficulty: "core",
        hints: [
          "Recall the relationship linking period T and frequency f: T = 1 / f.",
          "Compute 1 ÷ 250 carefully (note that 1 ÷ 250 = 4 ÷ 1000).",
        ],
        strategy: "Use T = 1 / f and check the decimal place",
      },
      {
        id: "phys-sound-em-bm5-12",
        question:
          "Blue light and orange light both travel through a vacuum. Which statement correctly compares their properties?",
        options: [
          "Blue light has a longer wavelength, lower frequency, and higher speed than orange light",
          "Blue light has a shorter wavelength, higher frequency, and the same speed as orange light",
          "Blue light has a longer wavelength, higher frequency, and the same speed as orange light",
          "Blue light has a shorter wavelength, lower frequency, and lower speed than orange light",
        ],
        answerIndex: 1,
        explanation:
          "In ROYGBIV order of increasing frequency (red, orange, yellow, green, blue, indigo, violet), blue lies above orange, so blue has a higher frequency and therefore a shorter wavelength, while both travel at the exact same speed c in a vacuum. Students often forget that all colours share speed c or pair higher frequency with longer wavelength.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "core",
        hints: [
          "Write out ROYGBIV in order of increasing frequency and compare the positions of orange and blue.",
          "Remember that all EM waves have the same speed in a vacuum, so higher f means shorter λ.",
        ],
        strategy: "ROYGBIV gives f order; vacuum speed is equal for all colours",
      },
      {
        id: "phys-sound-em-bm5-13",
        question:
          "An express train sounds its horn at a constant frequency as it races straight past a passenger waiting on a platform. What pitch change does the passenger hear?",
        options: [
          "A higher pitch while approaching, dropping to a lower pitch after the train passes",
          "A lower pitch while approaching, rising to a higher pitch after the train passes",
          "The exact same pitch throughout, only becoming louder and then quieter as it passes",
          "A lower pitch both before and after passing, with the true pitch heard only far away",
        ],
        answerIndex: 0,
        explanation:
          "As the train approaches, wavefronts are compressed (shorter λ, higher observed pitch); the moment it passes and recedes, wavefronts stretch apart (longer λ, lower observed pitch), producing the familiar high-to-low drop. A common confusion is mixing up loudness changes with pitch changes and claiming pitch stays constant.",
        guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
        difficulty: "core",
        hints: [
          "Split the journey into two halves: train moving towards the passenger, then train moving away.",
          "Match approaching to bunched wavefronts (higher pitch) and receding to stretched wavefronts (lower pitch).",
        ],
        strategy: "Approaching = high pitch; passing = drop; receding = low pitch",
      },
      {
        id: "phys-sound-em-bm5-14",
        question:
          "Hospital radiographers use one EM region to trace tumours and kill cancer cells in radiotherapy, and another EM region to sterilise surfaces and cause fluorescence. Which pair matches these two regions in order?",
        options: [
          "X-rays for tracing tumours and radiotherapy; infrared for sterilisation and fluorescence",
          "Microwaves for killing cancer cells in radiotherapy; visible light for sterilising surfaces",
          "Ultraviolet for radiotherapy and tumour tracing; gamma rays for detecting forged banknotes",
          "Gamma rays for radiotherapy and tumour tracing; ultraviolet for sterilisation and fluorescence",
        ],
        answerIndex: 3,
        explanation:
          "Gamma rays are used in radiotherapy to kill cancer cells, trace tumours, and sterilise medical equipment, while ultraviolet (UV) is used for sterilisation, fluorescence, Sun lamps, and detecting forged banknotes. Students frequently swap X-rays and gamma rays or confuse UV fluorescence with infrared.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "core",
        hints: [
          "Which highest-frequency EM region is used in radiotherapy and tumour tracing?",
          "Which region just above visible light causes fluorescence?",
        ],
        strategy: "Gamma = radiotherapy & tracing tumours; UV = sterilisation & fluorescence",
      },
      {
        id: "phys-sound-em-bm5-15",
        question:
          "A 200 Hz sound wave is displayed on an oscilloscope screen that is 10 divisions wide. If the time-base is set to 2.0 ms per division, how many complete wave cycles are visible across the full screen?",
        options: [
          "2.0 complete cycles",
          "4.0 complete cycles",
          "10 complete cycles",
          "5.0 complete cycles",
        ],
        answerIndex: 1,
        explanation:
          "The full 10-division screen represents a total time of 10 × 2.0 ms = 20 ms = 0.020 s. A 200 Hz wave has period T = 1 / 200 = 0.0050 s (5.0 ms), so the number of cycles fitting across the screen is 20 ms / 5.0 ms = 4.0 (equivalently f × t = 200 × 0.020 = 4.0). A common slip is dividing 10 divisions by 2.0 ms/div to get 5.0 cycles.",
        guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
        difficulty: "challenge",
        hints: [
          "Calculate the total time across the 10-division screen: 10 × 2.0 ms.",
          "Find the period T of one 200 Hz cycle using T = 1 / f (in ms).",
          "Divide the total screen time by the period T (or compute f × total time in seconds).",
        ],
        strategy: "Number of cycles = f × total screen time",
      },
      {
        id: "phys-sound-em-bm5-16",
        question:
          "In a sound wave of frequency 850 Hz travelling through air, the distance from a compression to the very next rarefaction is 0.20 m. What speed of sound does this give?",
        options: ["170 m/s", "425 m/s", "340 m/s", "680 m/s"],
        answerIndex: 2,
        explanation:
          "The distance from a compression to the adjacent rarefaction is half a wavelength (λ / 2 = 0.20 m), so the full wavelength is λ = 0.40 m. Using v = f × λ gives v = 850 × 0.40 = 340 m/s. Treating 0.20 m as a full wavelength is a classic exam trap that halves the speed to 170 m/s.",
        guideRef: "Speed of Sound and Measuring It",
        difficulty: "challenge",
        hints: [
          "Is the distance from a compression to the next rarefaction a full wavelength or half a wavelength?",
          "Double 0.20 m to obtain the full wavelength λ.",
          "Substitute λ and f = 850 Hz into v = f × λ.",
        ],
        strategy: "Compression to adjacent rarefaction = λ / 2, then v = f × λ",
      },
      {
        id: "phys-sound-em-bm5-17",
        question:
          "A student stands in front of a large flat wall and claps rhythmically so each clap coincides with the echo of the previous clap. She times 25 echo intervals in 10.0 s. Taking the speed of sound in air as 340 m/s, how far is she from the wall?",
        options: ["136 m", "34 m", "170 m", "68 m"],
        answerIndex: 3,
        explanation:
          "One echo round-trip takes t = 10.0 / 25 = 0.40 s. During 0.40 s the sound travels to the wall and back: total distance = 340 × 0.40 = 136 m, so the one-way distance to the wall is 136 / 2 = 68 m. Forgetting to halve the round-trip distance gives the common wrong answer 136 m.",
        guideRef: "Reflection of Sound and Echoes",
        difficulty: "challenge",
        hints: [
          "Find the time for ONE echo interval by dividing 10.0 s by 25.",
          "Use distance = v × t to find the round-trip distance for one echo.",
          "Divide by 2 to get the one-way distance from the student to the wall.",
        ],
        strategy: "Find single-echo time t = total time / N, then d = (v × t) / 2",
      },
      {
        id: "phys-sound-em-bm5-18",
        question:
          "A spacecraft orbiting the Moon sends a radio message to Earth across a distance of 3.84 × 10^8 m. Taking the speed of radio waves in space as 3.0 × 10^8 m/s, how long does the signal take to reach Earth?",
        options: ["1.28 s", "2.56 s", "0.64 s", "0.78 s"],
        answerIndex: 0,
        explanation:
          "This is a one-way radio transmission, so time = distance / speed = (3.84 × 10^8) / (3.0 × 10^8) = 1.28 s. Students often fall into the trap of doubling the time to 2.56 s as if it were a two-way radar echo, or inverting the fraction (3.0 / 3.84) to obtain 0.78 s.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "challenge",
        hints: [
          "Check whether the radio message makes a one-way trip or a round-trip reflection.",
          "Use t = d / c; notice that the 10^8 factors cancel cleanly.",
        ],
        strategy: "One-way EM transmission: t = d / c (no factor of 2)",
      },
      {
        id: "phys-sound-em-bm5-19",
        question:
          "A siren emits sound at 425 Hz when stationary in air (speed 340 m/s, wavelength 0.80 m). As the vehicle speeds away from a stationary listener, the wavefronts stretch to an observed wavelength of 0.85 m. What frequency does the listener hear?",
        options: ["453 Hz", "425 Hz", "400 Hz", "289 Hz"],
        answerIndex: 2,
        explanation:
          "The speed of sound in air stays constant at v = 340 m/s, so the stretched observed wavelength of 0.85 m gives an observed frequency f = v / λ = 340 / 0.85 = 400 Hz — lower than 425 Hz, matching a receding source. Common traps are keeping frequency fixed at 425 Hz or multiplying 340 × 0.85 to get 289 Hz.",
        guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
        difficulty: "challenge",
        hints: [
          "Keep wave speed constant at v = 340 m/s.",
          "Calculate observed frequency from f = v / λ_obs using λ_obs = 0.85 m.",
          "Check that a receding siren produces a lower frequency than 425 Hz.",
        ],
        strategy: "Receding source: constant v ⇒ f_obs = v / λ_obs (lower pitch)",
      },
      {
        id: "phys-sound-em-bm5-20",
        question:
          "A trawler's sonar transmits a pulse vertically down into seawater (speed of sound = 1500 m/s). A weak echo from a shoal of fish returns after 0.14 s, and a stronger echo from the seabed returns after 0.34 s. How far above the seabed is the shoal of fish?",
        options: ["105 m", "150 m", "300 m", "255 m"],
        answerIndex: 1,
        explanation:
          "The shoal is at depth (1500 × 0.14) / 2 = 105 m and the seabed is at depth (1500 × 0.34) / 2 = 255 m, so the shoal swims 255 − 105 = 150 m above the seabed (or using Δt = 0.20 s: (1500 × 0.20) / 2 = 150 m). Common errors are giving the shoal's depth below the boat (105 m) or forgetting to divide the round-trip gap by 2 (300 m).",
        guideRef: "Ultrasound and Its Uses",
        difficulty: "challenge",
        hints: [
          "Calculate both the shoal's depth and the seabed's depth using depth = (v × t) / 2.",
          "Subtract the shoal's depth from the seabed's depth to find the vertical separation.",
          "Shortcut: halve the product of 1500 m/s and the time gap (0.34 − 0.14 s).",
        ],
        strategy: "Separation = (v × Δt) / 2 between two sonar echoes",
      },
    ],
  },
  {
    id: "phys-sound-em-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Twenty higher-tier and application multiple-choice questions integrating CRO calculations, acoustics, ultrasound, EM radiation, and the Doppler effect.",
    questions: [
      {
        id: "phys-sound-em-bm6-01",
        question:
          "Violent nuclear reactions occur constantly inside the Sun, yet people on Earth can see sunlight without ever hearing any sound from the Sun. Why?",
        options: [
          "Sound from the Sun is too high-pitched and falls in the ultrasound region",
          "The Earth's atmosphere reflects all incoming sound waves back into space",
          "Space is a vacuum with no particles to carry sound, while light needs no medium",
          "Sound travels so slowly across space that it has not yet reached the Earth",
        ],
        answerIndex: 2,
        explanation:
          "Sound is a longitudinal mechanical wave that requires particles to vibrate and pass energy along, so it cannot cross the vacuum of space between the Sun and Earth. Sunlight is an electromagnetic wave that requires no material medium and travels across space at c ≈ 3 × 10^8 m/s. Thinking sound is merely too slow or filtered by the atmosphere is a classic misconception.",
        guideRef: "Sound as a Longitudinal Wave",
        difficulty: "warmup",
        hints: [
          "What fills the space between the Sun and the Earth?",
          "Contrast what sound waves need to propagate with what electromagnetic waves need.",
        ],
        strategy: "Vacuum blocks mechanical sound but transmits EM light",
      },
      {
        id: "phys-sound-em-bm6-02",
        question:
          "Three sound sources vibrate at 12 Hz, 440 Hz, and 35 kHz respectively. Which row correctly classifies all three sounds?",
        options: [
          "12 Hz: infrasound; 440 Hz: audible; 35 kHz: ultrasound",
          "12 Hz: audible; 440 Hz: audible; 35 kHz: infrasound",
          "12 Hz: infrasound; 440 Hz: ultrasound; 35 kHz: ultrasound",
          "12 Hz: ultrasound; 440 Hz: audible; 35 kHz: infrasound",
        ],
        answerIndex: 0,
        explanation:
          "With human hearing spanning 20 Hz to 20 kHz, 12 Hz is below 20 Hz (infrasound), 440 Hz lies comfortably inside the audible range (concert A), and 35 kHz is above 20 kHz (ultrasound). Students commonly slip by swapping the meanings of infrasound and ultrasound or misreading 35 kHz as 35 Hz.",
        guideRef: "Frequency, Pitch, Amplitude, Loudness, and the Audible Range",
        difficulty: "warmup",
        hints: [
          "Convert 35 kHz to 35 000 Hz so all three numbers are easy to compare with 20 Hz and 20 000 Hz.",
          "Below 20 Hz is infrasound; above 20 000 Hz is ultrasound.",
        ],
        strategy: "Sort frequencies against the 20 Hz and 20 kHz thresholds",
      },
      {
        id: "phys-sound-em-bm6-03",
        question:
          "Which pairing correctly identifies the two extreme ends of the electromagnetic spectrum?",
        options: [
          "Lowest frequency: gamma rays; highest frequency: radio waves",
          "Longest wavelength: microwaves; shortest wavelength: X-rays",
          "Lowest frequency: infrared; highest frequency: ultraviolet",
          "Longest wavelength: radio waves; shortest wavelength: gamma rays",
        ],
        answerIndex: 3,
        explanation:
          "Radio waves lie at the lowest-frequency, longest-wavelength end of the EM spectrum, whereas gamma rays lie at the highest-frequency, shortest-wavelength end. A common exam error is swapping the two ends or stopping one region short at microwaves and X-rays.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "warmup",
        hints: [
          "Recall the full 7-region sequence from radio waves to gamma rays.",
          "Remember that longest wavelength goes with lowest frequency, and shortest wavelength goes with highest frequency.",
        ],
        strategy: "Extremes of EM spectrum: radio (longest λ) ↔ gamma (shortest λ)",
      },
      {
        id: "phys-sound-em-bm6-04",
        question:
          "A newly built lecture theatre has bare concrete walls and a bare stone floor, making lecturers' voices muddy and hard to understand. What is the cause, and what is the most effective fix?",
        options: [
          "Too little reflection makes the room sound dead; polish the concrete to reflect more sound",
          "Excessive reverberation blurs words; add soft furnishings and acoustic panels to absorb sound",
          "The Doppler effect lowers voice pitch; move the lecturer closer to the back wall",
          "Destructive cavitation absorbs high frequencies; replace the floor with smooth steel plates",
        ],
        answerIndex: 1,
        explanation:
          "Hard, smooth bare surfaces reflect sound repeatedly, causing excessive reverberation that overlaps syllables and blurs speech. Adding soft, irregular furnishings (such as carpets, curtains, and padded panels) absorbs excess sound energy and reduces reverberation. Polishing surfaces or adding steel plates would make reflections even worse.",
        guideRef: "Reflection of Sound and Echoes",
        difficulty: "core",
        hints: [
          "Do bare concrete and stone mostly reflect sound or absorb sound?",
          "Recall what happens to speech clarity when reverberation is too long, and which materials reduce it.",
        ],
        strategy: "Muddy speech in bare room = excess reverberation → add soft absorbers",
      },
      {
        id: "phys-sound-em-bm6-05",
        question:
          "A steady note is displayed on an oscilloscope with y-gain set to 20 mV/div, giving peaks 4 divisions tall above the centre line. Without changing the sound, the y-gain is changed to 40 mV/div. How does the trace change?",
        options: [
          "Peaks become 8 divisions tall while the horizontal wave spacing stays the same",
          "Peaks stay 4 divisions tall while the waves become twice as close together horizontally",
          "Peaks become 2 divisions tall and the waves become twice as spread out horizontally",
          "Peaks become 2 divisions tall while the horizontal wave spacing stays the same",
        ],
        answerIndex: 3,
        explanation:
          "The sound's true peak voltage is 4 div × 20 mV/div = 80 mV and does not change. When each vertical division represents 40 mV instead of 20 mV, the 80 mV peak needs only 80 / 40 = 2 divisions, while horizontal spacing is unchanged because the time-base was untouched. Doubling the display height to 8 divisions is the classic inverse-scaling trap.",
        guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
        difficulty: "core",
        hints: [
          "First calculate the unchanged peak voltage: 4 divisions × 20 mV/div.",
          "Divide that unchanged voltage by the new vertical scale of 40 mV/div.",
          "Ask whether changing y-gain affects the horizontal time scale.",
        ],
        strategy: "Keep actual signal voltage constant when y-gain changes",
      },
      {
        id: "phys-sound-em-bm6-06",
        question:
          "A star moves rapidly towards Earth. According to the Doppler effect, how do the observed wavelength and frequency of the star's light compare with when it is at rest, and what is this shift called?",
        options: [
          "Shorter observed wavelength and higher observed frequency — called blue-shift",
          "Longer observed wavelength and lower observed frequency — called blue-shift",
          "Shorter observed wavelength and lower observed frequency — called red-shift",
          "Longer observed wavelength and higher observed frequency — called red-shift",
        ],
        answerIndex: 0,
        explanation:
          "When a light source moves towards an observer, wavefronts bunch closer together, decreasing the observed wavelength and raising the observed frequency towards the higher-frequency blue end of the visible spectrum — known as blue-shift. Students often mix up blue-shift with red-shift (which occurs when a source recedes).",
        guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
        difficulty: "core",
        hints: [
          "An approaching wave source bunches wavefronts together — does wavelength get shorter or longer?",
          "Which end of the visible spectrum corresponds to shorter wavelengths and higher frequencies?",
        ],
        strategy: "Approaching light source → shorter λ, higher f → blue-shift",
      },
      {
        id: "phys-sound-em-bm6-07",
        question:
          "Why can an ultrasonic cleaning bath remove trapped dirt from tiny crevices inside intricate surgical instruments without scrubbing them physically?",
        options: [
          "Ultrasound waves travel at 3 × 10^8 m/s through the liquid and vaporise dirt instantaneously",
          "Ultrasound ionises the dirt molecules so they repel each other and dissolve into the metal",
          "Rapid pressure oscillations create and collapse microscopic bubbles in the liquid inside crevices",
          "Ultrasound reflects only off outer smooth edges, shaking the metal at 10 Hz until dirt drops off",
        ],
        answerIndex: 2,
        explanation:
          "High-frequency ultrasound passing through the cleaning bath produces rapid pressure oscillations that form and collapse microscopic bubbles (cavitation), dislodging dirt even from complex, hard-to-reach crevices. Common misconceptions are thinking ultrasound is ionising, travels at the speed of light, or operates at 10 Hz (which is infrasound).",
        guideRef: "Ultrasound and Its Uses",
        difficulty: "core",
        hints: [
          "Recall the name and mechanism of the cleaning process in an ultrasonic bath (cavitation).",
          "Eliminate statements that describe EM wave speed, ionisation, or infrasound frequencies.",
        ],
        strategy: "Ultrasonic cleaning = rapid pressure changes → cavitation bubbles dislodge dirt",
      },
      {
        id: "phys-sound-em-bm6-08",
        question:
          "A student prepares a revision table pairing electromagnetic regions with one practical application and one biological hazard. Which entry in the student's table is completely accurate?",
        options: [
          "Infrared — sterilising medical equipment — ionising damage to DNA",
          "Ultraviolet — detecting forged banknotes — sunburn, skin cancer, and cataracts",
          "Microwaves — imaging broken bones — damage to the retina from bright light",
          "Visible light — satellite communication — lethal cell destruction by ionisation",
        ],
        answerIndex: 1,
        explanation:
          "Ultraviolet is used to detect forged banknotes via fluorescence and is ionising, posing hazards of sunburn, skin cancer, and eye damage (cataracts). The other entries scramble uses and hazards from gamma rays (sterilising medical equipment), X-rays (imaging broken bones), visible light (retina damage), and microwaves (satellite communication).",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "core",
        hints: [
          "Check BOTH the use and the hazard in each entry against the EM spectrum table.",
          "Remember that only UV, X-rays, and gamma rays are ionising.",
        ],
        strategy: "Verify both use AND hazard for each EM region",
      },
      {
        id: "phys-sound-em-bm6-09",
        question:
          "Sound wave A has a frequency of 900 Hz and sound wave B has a frequency of 300 Hz. Both travel through the same room at the same temperature. How do the speed and wavelength of wave A compare with wave B?",
        options: [
          "Wave A has the same speed as wave B, and one third the wavelength of wave B",
          "Wave A has three times the speed of wave B, and the same wavelength as wave B",
          "Wave A has the same speed as wave B, and three times the wavelength of wave B",
          "Wave A has one third the speed of wave B, and one third the wavelength of wave B",
        ],
        answerIndex: 0,
        explanation:
          "Both sound waves travel through the same medium at the same temperature, so they have the same wave speed v. From λ = v / f, having 3 times the frequency (900 Hz vs 300 Hz) gives wave A one third the wavelength of wave B. A frequent trap is assuming higher frequency produces either triple the speed or triple the wavelength.",
        guideRef: "Speed of Sound and Measuring It",
        difficulty: "core",
        hints: [
          "Does the speed of sound in a room depend on the note's frequency?",
          "With fixed v in v = f × λ, if f is 3 times bigger, what happens to λ?",
        ],
        strategy: "Same medium ⇒ same v ⇒ λ inversely proportional to f",
      },
      {
        id: "phys-sound-em-bm6-10",
        question:
          "At a single instant, a sound wave is travelling from left to right through still air. How does the local air pressure vary along the direction of travel?",
        options: [
          "It stays equal to normal atmospheric pressure everywhere while particles rise and fall",
          "It increases steadily with distance from the source without ever dropping below normal",
          "It drops below normal inside compressions and rises above normal inside rarefactions",
          "It alternates smoothly between above-normal at compressions and below-normal at rarefactions",
        ],
        answerIndex: 3,
        explanation:
          "A longitudinal sound wave consists of alternating high-pressure compressions (above normal atmospheric pressure) and low-pressure rarefactions (below normal atmospheric pressure) along its path. Students often reverse high and low pressure or think sound only raises pressure without creating low-pressure troughs.",
        guideRef: "Sound as a Longitudinal Wave",
        difficulty: "core",
        hints: [
          "Think about how local air pressure compares with normal atmospheric pressure in a compression versus a rarefaction.",
          "Sound waves produce repeating cycles of both regions along the travel path.",
        ],
        strategy: "Sound pressure alternates above normal (compressions) and below normal (rarefactions)",
      },
      {
        id: "phys-sound-em-bm6-11",
        question:
          "A motorcycle with a steady engine note drives directly away from an observer at 15 m/s, and later repeats the run moving away at 30 m/s. How does the sound heard during the faster run compare with the slower run?",
        options: [
          "The wavefronts are stretched less, so the observer hears a higher pitch",
          "The wavefronts are stretched further apart, so the observer hears an even lower pitch",
          "The sound waves slow down more in air, keeping the observed wavelength constant",
          "The observer hears the exact same pitch because the engine's emitted frequency is unchanged",
        ],
        answerIndex: 1,
        explanation:
          "Moving away faster means the motorcycle travels further between emitting successive wavefronts, stretching the observed wavelength even more. With wave speed in air still constant, f = v / λ produces an even lower observed frequency (lower pitch). A common error is assuming the Doppler shift does not depend on how fast the source moves.",
        guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
        difficulty: "core",
        hints: [
          "Compare how far the motorcycle moves away between emitting one wave crest and the next at 30 m/s vs 15 m/s.",
          "Larger stretching of λ at constant v makes f = v / λ smaller still.",
        ],
        strategy: "Faster recession → greater wavefront stretching → even lower observed f",
      },
      {
        id: "phys-sound-em-bm6-12",
        question:
          "A tuning fork of frequency 500 Hz produces a trace on an oscilloscope in which one complete wave cycle occupies exactly 4.0 horizontal divisions. What is the oscilloscope's time-base setting?",
        options: [
          "2.0 ms/div",
          "8.0 ms/div",
          "0.50 ms/div",
          "125 ms/div",
        ],
        answerIndex: 2,
        explanation:
          "First find the period of the 500 Hz tuning fork: T = 1 / 500 = 0.0020 s = 2.0 ms. Since 4.0 divisions span 2.0 ms, each division represents 2.0 / 4.0 = 0.50 ms/div. Common mistakes are quoting the full period 2.0 ms/div without dividing by 4 divisions, or multiplying 2.0 × 4.0 to get 8.0 ms/div.",
        guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
        difficulty: "core",
        hints: [
          "Calculate the time period T of one wave from f = 500 Hz using T = 1 / f, and express it in ms.",
          "That period T equals 4.0 horizontal divisions — divide T by 4.0 to find ms per division.",
        ],
        strategy: "T = 1 / f (in ms), then time-base = T ÷ divisions per cycle",
      },
      {
        id: "phys-sound-em-bm6-13",
        question:
          "A worker strikes a long steel rail 510 m away from a listener whose ear is close to the track. Sound travels at 340 m/s in air and 5100 m/s in steel. How much earlier does the sound through the steel rail arrive than the sound through the air?",
        options: ["1.60 s", "1.50 s", "0.10 s", "1.40 s"],
        answerIndex: 3,
        explanation:
          "Through air, t_air = 510 / 340 = 1.50 s. Through steel, t_steel = 510 / 5100 = 0.10 s. Therefore the sound through the steel rail arrives 1.50 − 0.10 = 1.40 s earlier. Students frequently add the two times (1.60 s) or forget to subtract the 0.10 s steel travel time (1.50 s).",
        guideRef: "Speed of Sound and Measuring It",
        difficulty: "challenge",
        hints: [
          "Find the travel time through air using t = d / v.",
          "Find the travel time through steel using t = d / v.",
          "Subtract the shorter steel time from the longer air time.",
        ],
        strategy: "Compute t_air and t_steel separately, then take the difference",
      },
      {
        id: "phys-sound-em-bm6-14",
        question:
          "A hiker stands inside a narrow canyon between two parallel rock walls and shouts once. She hears the first echo after 0.80 s and the second echo from the opposite wall after 1.40 s. Taking the speed of sound as 340 m/s, what is the total distance between the two walls?",
        options: ["102 m", "374 m", "748 m", "238 m"],
        answerIndex: 1,
        explanation:
          "Distance to the nearer wall = (340 × 0.80) / 2 = 136 m; distance to the farther wall = (340 × 1.40) / 2 = 238 m. Since the hiker stands between them, total canyon width = 136 + 238 = 374 m. Common traps are forgetting to divide by 2 (giving 748 m) or subtracting the two distances instead of adding (102 m).",
        guideRef: "Reflection of Sound and Echoes",
        difficulty: "challenge",
        hints: [
          "Use d = (v × t) / 2 separately for the 0.80 s echo and the 1.40 s echo.",
          "Because the hiker is BETWEEN the two walls, add both one-way distances together.",
        ],
        strategy: "Between two walls: total width = d1 + d2 where each d = (v × t) / 2",
      },
      {
        id: "phys-sound-em-bm6-15",
        question:
          "A wireless router transmits signals at a frequency of 2.5 GHz (2.5 × 10^9 Hz). Taking the speed of electromagnetic waves as 3.0 × 10^8 m/s, what is the wavelength of these waves?",
        options: ["0.12 m", "1.2 m", "8.3 m", "7.5 × 10^17 m"],
        answerIndex: 0,
        explanation:
          "Rearrange c = f × λ to λ = c / f = (3.0 × 10^8) / (2.5 × 10^9) = 1.2 × 10^-1 = 0.12 m (12 cm). Frequent mistakes are miscounting the power of ten to get 1.2 m, inverting the fraction (f / c = 8.3 m), or multiplying c × f to get 7.5 × 10^17 m.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "challenge",
        hints: [
          "Use λ = c / f with c = 3.0 × 10^8 m/s and f = 2.5 × 10^9 Hz.",
          "Watch the powers of ten: 10^8 ÷ 10^9 = 10^-1.",
          "Calculate (3.0 ÷ 2.5) × 10^-1.",
        ],
        strategy: "λ = c / f with careful index subtraction",
      },
      {
        id: "phys-sound-em-bm6-16",
        question:
          "A microphone records a sound wave in air (speed 340 m/s) on an oscilloscope whose time-base is 0.50 ms/div. One complete wave spans 5.0 horizontal divisions. What is the wavelength of this sound wave in air?",
        options: ["0.17 m", "1.18 m", "0.85 m", "850 m"],
        answerIndex: 2,
        explanation:
          "Period T = 5.0 × 0.50 ms = 2.5 ms = 0.0025 s, giving frequency f = 1 / 0.0025 = 400 Hz. Then wavelength λ = v / f = 340 / 400 = 0.85 m (equivalently λ = v × T = 340 × 0.0025 = 0.85 m). Typical errors are forgetting to convert ms to s (giving 850 m) or forgetting to multiply by 5.0 divisions (giving 0.17 m).",
        guideRef: "Oscilloscope Traces: Comparing Pitch and Loudness",
        difficulty: "challenge",
        hints: [
          "First find the period T of one cycle in seconds from 5.0 div × 0.50 ms/div.",
          "Calculate frequency f = 1 / T in hertz.",
          "Substitute v = 340 m/s and f into λ = v / f.",
        ],
        strategy: "CRO trace → T (in s) → f = 1 / T → λ = v / f",
      },
      {
        id: "phys-sound-em-bm6-17",
        question:
          "An ultrasound pulse is sent through a biological tissue sample that is 6.0 cm thick and reflects off the flat back surface. The echo returns to the transducer 7.5 × 10^-5 s after emission. What is the speed of ultrasound in this tissue?",
        options: ["1600 m/s", "800 m/s", "1.6 × 10^5 m/s", "3200 m/s"],
        answerIndex: 0,
        explanation:
          "Convert 6.0 cm to 0.060 m. Because the pulse travels across the sample and back, total distance = 2 × 0.060 = 0.12 m, so speed v = 0.12 / (7.5 × 10^-5) = 1600 m/s. Common traps are forgetting the return journey (giving 800 m/s) or forgetting to convert centimetres to metres (giving 1.6 × 10^5 m/s).",
        guideRef: "Ultrasound and Its Uses",
        difficulty: "challenge",
        hints: [
          "Convert the thickness from centimetres to metres: 6.0 cm = 0.060 m.",
          "Double the thickness because the pulse travels through the sample and back.",
          "Compute v = total distance ÷ time.",
        ],
        strategy: "Convert cm to m, double thickness for echo, then v = 2d / t",
      },
      {
        id: "phys-sound-em-bm6-18",
        question:
          "A coastal radar station emits a short microwave pulse towards a cargo ship located 45 km away. Taking the speed of microwaves in air as 3.0 × 10^8 m/s, how long after emission does the reflected pulse return to the station?",
        options: [
          "1.5 × 10^-4 s",
          "3.0 × 10^-7 s",
          "6.0 × 10^-4 s",
          "3.0 × 10^-4 s",
        ],
        answerIndex: 3,
        explanation:
          "Convert 45 km to 45 000 m and double it for the round trip to the ship and back: total distance = 9.0 × 10^4 m. Time t = (9.0 × 10^4) / (3.0 × 10^8) = 3.0 × 10^-4 s. Forgetting the return trip gives 1.5 × 10^-4 s, while forgetting to convert kilometres to metres gives 3.0 × 10^-7 s.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "challenge",
        hints: [
          "Convert 45 km into metres (4.5 × 10^4 m).",
          "Because the radar pulse reflects back to the station, double the distance.",
          "Calculate t = total distance ÷ (3.0 × 10^8 m/s).",
        ],
        strategy: "Radar echo: convert to metres, double distance, then t = 2d / c",
      },
      {
        id: "phys-sound-em-bm6-19",
        question:
          "An emergency vehicle with a constant-frequency siren drives at steady speed straight towards observer X and directly away from observer Y. Which statement correctly compares the sound waves reaching X and Y?",
        options: [
          "Waves reach X at a higher speed than Y, giving X a shorter wavelength and higher pitch",
          "Waves reach X and Y at the same speed, with X observing a shorter wavelength and higher pitch than Y",
          "Waves reach X and Y at the same speed and wavelength, but X hears a higher pitch due to loudness",
          "Waves reach Y at a lower speed than X, giving Y a longer wavelength and lower pitch",
        ],
        answerIndex: 1,
        explanation:
          "Sound travels through the air at the exact same speed v towards both observers. Ahead of the vehicle (observer X), wavefronts are bunched into a shorter wavelength giving a higher observed frequency; behind it (observer Y), wavefronts are stretched into a longer wavelength giving a lower observed frequency. Claiming sound travels faster ahead or slower behind is the classic Doppler misconception.",
        guideRef: "The Doppler Effect & Moving Wavefronts (Edexcel 3.8)",
        difficulty: "challenge",
        hints: [
          "First check wave speed: does sound travel at different speeds ahead of and behind a moving siren?",
          "Then compare observed wavelength and pitch for approaching observer X versus receding observer Y.",
        ],
        strategy: "Equal wave speed v in both directions; bunched ahead (high f), stretched behind (low f)",
      },
      {
        id: "phys-sound-em-bm6-20",
        question:
          "A broadcast radio wave has a wavelength of 600 m and an infrared wave has a wavelength of 6.0 × 10^-6 m. Both travel through a vacuum at 3.0 × 10^8 m/s. How many times greater is the frequency of the infrared wave than the frequency of the radio wave?",
        options: [
          "1.0 × 10^4 times greater",
          "1.0 × 10^-8 times greater",
          "1.0 × 10^8 times greater",
          "3.6 × 10^-3 times greater",
        ],
        answerIndex: 2,
        explanation:
          "Because both waves share the same speed c in a vacuum, f is inversely proportional to λ, so f_IR / f_radio = λ_radio / λ_IR = 600 / (6.0 × 10^-6) = 1.0 × 10^8 (check: f_radio = 5.0 × 10^5 Hz and f_IR = 5.0 × 10^13 Hz; ratio = 1.0 × 10^8). Common errors are inverting the ratio (1.0 × 10^-8) or mishandling the negative power of ten.",
        guideRef: "The Electromagnetic Spectrum",
        difficulty: "challenge",
        hints: [
          "Since both waves travel at the same speed c, frequency is inversely proportional to wavelength.",
          "Either compute both frequencies with f = c / λ and divide, or directly divide λ_radio by λ_IR.",
          "Carefully evaluate 600 ÷ (6.0 × 10^-6).",
        ],
        strategy: "Same speed c ⇒ frequency ratio = inverse wavelength ratio",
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
