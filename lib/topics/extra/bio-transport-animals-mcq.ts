import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

// ── PAPER 1 EXTRA (bm1-11 .. bm1-20) ── Double circulation & heart structure
const p1Extra: MCQ[] = [
  {
    id: "bio-transport-animals-bm1-11",
    question: "Which sequence correctly traces the pulmonary circulation loop in a mammal?",
    options: [
      "Right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium",
      "Left ventricle → pulmonary artery → lungs → pulmonary vein → right atrium",
      "Right atrium → pulmonary vein → lungs → pulmonary artery → left ventricle",
      "Left atrium → aorta → lungs → vena cava → right ventricle",
    ],
    answerIndex: 0,
    explanation:
      "The pulmonary circuit pumps deoxygenated blood from the right ventricle through the pulmonary artery to the lungs for gas exchange, then returns oxygenated blood via the pulmonary vein to the left atrium. A common student trap is placing the left ventricle at the start of the pulmonary loop, confusing it with the systemic circuit.",
    guideRef: "The Double Circulatory System",
    difficulty: "warmup",
    hints: [
      "Identify which side of the heart handles deoxygenated blood bound for the lungs.",
      "Arteries always carry blood away from the heart, even when the blood is deoxygenated.",
      "Oxygenated blood returns from the lungs into the upper chamber on the left side.",
    ],
    strategy: "Trace each loop: right ventricle out to lungs, left atrium back from lungs.",
  },
  {
    id: "bio-transport-animals-bm1-12",
    question: "Which major blood vessel carries oxygenated blood directly out of the left ventricle to the body?",
    options: [
      "Superior vena cava",
      "Pulmonary artery",
      "Pulmonary vein",
      "Aorta",
    ],
    answerIndex: 3,
    explanation:
      "The aorta is the main systemic artery leaving the left ventricle, carrying high-pressure oxygenated blood to organs around the body. Students often mistakenly select the pulmonary vein because it also carries oxygenated blood, forgetting that veins carry blood into the heart rather than out of it.",
    guideRef: "Structure of the Heart",
    difficulty: "warmup",
    hints: [
      "Blood leaving a ventricle must travel in an artery, not a vein.",
      "The left ventricle supplies the systemic circulation to the whole body.",
    ],
    strategy: "Match chamber to vessel: left ventricle connects directly to the main body artery.",
  },
  {
    id: "bio-transport-animals-bm1-13",
    question: "Which chamber of the mammalian heart first receives oxygenated blood returning from the lungs?",
    options: [
      "Right atrium",
      "Right ventricle",
      "Left atrium",
      "Left ventricle",
    ],
    answerIndex: 2,
    explanation:
      "Blood returning from the lungs arrives via the pulmonary vein and enters the left atrium before passing into the left ventricle. A frequent mistake is choosing the left ventricle directly, forgetting that returning blood always enters an upper atrium first.",
    guideRef: "Structure of the Heart",
    difficulty: "warmup",
    hints: [
      "Which side of the heart carries oxygenated blood — left or right?",
      "Returning blood always enters an upper receiving chamber before moving to a lower pumping chamber.",
    ],
    strategy: "Atria receive blood; ventricles pump blood out.",
  },
  {
    id: "bio-transport-animals-bm1-14",
    question: "Where are the semilunar valves located in the mammalian heart?",
    options: [
      "Between the left atrium and the left ventricle, and between the right atrium and right ventricle",
      "At the base of the aorta and at the base of the pulmonary artery",
      "Inside the muscular septum dividing the left and right sides of the heart",
      "At the openings where the vena cava and pulmonary vein enter the atria",
    ],
    answerIndex: 1,
    explanation:
      "The two semilunar valves sit at the exits of the ventricles — at the bases of the aorta and the pulmonary artery — preventing arterial blood from flowing backwards when the ventricles relax. A common error is confusing semilunar valves with atrioventricular valves, which lie between the atria and ventricles.",
    guideRef: "Structure of the Heart",
    difficulty: "core",
    hints: [
      "Recall the two pairs of valves in the heart: atrioventricular and semilunar.",
      "Atrioventricular valves sit between atria and ventricles, so where must the other pair sit?",
      "They prevent backflow from the two major arteries leaving the ventricles.",
    ],
    strategy: "Pair each valve type with the boundary it guards.",
  },
  {
    id: "bio-transport-animals-bm1-15",
    question: "Where do the coronary arteries branch off from, and why is this location important for the heart muscle?",
    options: [
      "From the vena cava, so the heart muscle receives low-pressure blood slowly",
      "From the pulmonary artery, so carbon dioxide is removed directly into the lungs",
      "From the left atrium, so blood bypasses the thick left ventricular wall",
      "From the base of the aorta, supplying freshly oxygenated blood at high pressure",
    ],
    answerIndex: 3,
    explanation:
      "Coronary arteries branch off the base of the aorta immediately outside the left ventricle, ensuring the constantly respiring myocardium receives freshly oxygenated, glucose-rich blood under high pressure. Students sometimes assume cardiac muscle absorbs oxygen directly from blood inside the heart chambers, overlooking that the heart walls are far too thick for direct diffusion.",
    guideRef: "Structure of the Heart",
    difficulty: "core",
    hints: [
      "Think about which vessel carries freshly oxygenated blood at the highest pressure.",
      "The heart muscle needs a rapid, continuous supply of oxygen and glucose for aerobic respiration.",
    ],
    strategy: "Link vessel origin to oxygen content and pressure.",
  },
  {
    id: "bio-transport-animals-bm1-16",
    question: "In a fish with a single circulatory system, how many times does blood pass through the heart in one complete circuit, and in what order does it visit the exchange surfaces?",
    options: [
      "Once through the heart: heart → gills → body organs → heart",
      "Twice through the heart: heart → gills → heart → body organs",
      "Once through the heart: heart → body organs → gills → heart",
      "Twice through the heart: heart → body organs → heart → gills",
    ],
    answerIndex: 0,
    explanation:
      "In a single circulation, blood passes through the heart only once per complete circuit: the heart pumps deoxygenated blood to the gills to pick up oxygen, and that oxygenated blood flows directly on to the body organs before returning to the heart. A frequent trap is reversing gills and body organs, which would send deoxygenated blood straight to the body first.",
    guideRef: "The Double Circulatory System",
    difficulty: "core",
    hints: [
      "What does the word 'single' tell you about the number of passes through the heart?",
      "Blood leaving the heart in a fish must be oxygenated before supplying the body organs.",
    ],
    strategy: "Count passes through the heart and check where gas exchange must happen first.",
  },
  {
    id: "bio-transport-animals-bm1-17",
    question: "Why are the muscular walls of both atria much thinner than the muscular walls of both ventricles?",
    options: [
      "Atria hold a much smaller fraction of the blood volume than the ventricles receive",
      "Atria do not contract during the cardiac cycle and rely entirely on gravity to empty",
      "Atria only push blood a short distance into the ventricles directly below them",
      "Atria must stay thin enough for dissolved oxygen to diffuse directly into the myocardium",
    ],
    answerIndex: 2,
    explanation:
      "Both atria only need to generate enough pressure to push blood a very short distance across the open atrioventricular valves into the ventricles right beneath them, whereas the ventricles must pump blood out of the heart to the lungs or the entire body. A common misconception is claiming atria never contract at all, forgetting atrial systole.",
    guideRef: "Structure of the Heart",
    difficulty: "core",
    hints: [
      "Compare how far blood must travel when pushed by an atrium versus a ventricle.",
      "Greater pumping distance and resistance require a thicker layer of cardiac muscle.",
    ],
    strategy: "Structure → function: wall thickness always reflects the pressure needed.",
  },
  {
    id: "bio-transport-animals-bm1-18",
    question: "A red blood cell picks up oxygen in the lungs and travels to a capillary in a leg muscle. Which sequence of heart structures does it pass through on the way?",
    options: [
      "Right atrium → tricuspid valve → right ventricle → pulmonary semilunar valve → aorta",
      "Left atrium → tricuspid valve → left ventricle → aortic semilunar valve → pulmonary artery",
      "Right atrium → bicuspid valve → left ventricle → aortic semilunar valve → aorta",
      "Left atrium → bicuspid valve → left ventricle → aortic semilunar valve → aorta",
    ],
    answerIndex: 3,
    explanation:
      "Oxygenated blood returning from the lungs enters the left atrium, passes through the bicuspid (mitral) valve into the left ventricle, and is ejected through the aortic semilunar valve into the aorta to reach the leg. A classic exam error is swapping the bicuspid and tricuspid valves between the left and right sides.",
    guideRef: "Structure of the Heart",
    difficulty: "challenge",
    hints: [
      "Blood coming from the lungs is oxygenated, so it enters the left side of the heart.",
      "Recall which atrioventricular valve is on the left side: bicuspid or tricuspid?",
      "Which major artery and semilunar valve lead out of the left ventricle to the body?",
    ],
    strategy: "Trace chamber → AV valve → ventricle → semilunar valve → artery on the left side.",
  },
  {
    id: "bio-transport-animals-bm1-19",
    question: "During a heart dissection, a student gently pushes a blunt probe downwards inside the pulmonary artery towards the right ventricle, but the probe is stopped. Which structure blocks the probe, and what is its function?",
    options: [
      "The tricuspid valve, which prevents blood flowing from the right ventricle into the right atrium",
      "The pulmonary semilunar valve, which prevents blood flowing back into the right ventricle during diastole",
      "The muscular septum, which stops oxygenated blood entering the pulmonary artery from the aorta",
      "The bicuspid valve, which closes tightly to prevent arterial blood entering the left atrium",
    ],
    answerIndex: 1,
    explanation:
      "The probe moves backwards against the normal direction of blood flow down the pulmonary artery and meets the closed pocket flaps of the pulmonary semilunar valve, whose job is to prevent backflow into the right ventricle when the ventricle relaxes. Students often confuse this with the tricuspid valve, which guards the entrance from the right atrium rather than the exit to the pulmonary artery.",
    guideRef: "Structure of the Heart",
    difficulty: "challenge",
    hints: [
      "Which direction does blood normally move inside the pulmonary artery?",
      "A valve allows movement in one direction and blocks movement in the reverse direction.",
      "Name the valve found at the base of the pulmonary artery.",
    ],
    strategy: "Identify the exact boundary crossed when going backwards from an artery into a ventricle.",
  },
  {
    id: "bio-transport-animals-bm1-20",
    question: "A single red blood cell leaves a leg muscle in a vein and completes one full journey around the human body until it returns to that same leg muscle. How many times does it pass through the heart, and which capillary beds does it visit?",
    options: [
      "Twice through the heart; once through lung capillaries and once through systemic capillaries",
      "Once through the heart; once through lung capillaries and once through systemic capillaries",
      "Twice through the heart; twice through lung capillaries and once through systemic capillaries",
      "Once through the heart; only through systemic capillaries before re-entering the leg vein",
    ],
    answerIndex: 0,
    explanation:
      "In a double circulatory system, blood passes through the heart twice per complete circuit: first through the right side to the lung capillaries (pulmonary loop), and then through the left side to the systemic body capillaries including the leg muscle (systemic loop). A frequent trap is thinking blood visits the heart only once, which describes a fish's single circulation.",
    guideRef: "The Double Circulatory System",
    difficulty: "challenge",
    hints: [
      "Start at the leg vein: which side of the heart does the vena cava lead to first?",
      "After visiting the lungs, where must the red blood cell go before it can be pumped back to the leg?",
    ],
    strategy: "Count both passes through the heart (right side then left side) across the two loops.",
  },
];

// ── PAPER 2 EXTRA (bm2-11 .. bm2-20) ── Cardiac cycle, valves, SAN & rate maths
const p2Extra: MCQ[] = [
  {
    id: "bio-transport-animals-bm2-11",
    question: "Extension (beyond 4BI1): Where in the mammalian heart is the sino-atrial node (SAN) located?",
    options: [
      "In the thick muscular wall of the left ventricle",
      "At the base of the septum between both ventricles",
      "In the muscular wall of the right atrium",
      "Inside the cusps of the aortic semilunar valve",
    ],
    answerIndex: 2,
    explanation:
      "The sino-atrial node (pacemaker) sits in the wall of the right atrium, allowing its electrical impulses to spread immediately across both atria to trigger atrial systole. Students often mistakenly place the SAN in the left ventricle because that chamber is the largest and most muscular.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "warmup",
    hints: [
      "Which chambers contract first in each heartbeat — the atria or the ventricles?",
      "The pacemaker lies in the upper chamber that receives blood from the vena cava.",
    ],
    strategy: "Link pacemaker location to the chambers that must contract first.",
  },
  {
    id: "bio-transport-animals-bm2-12",
    question: "What causes the second ('dub') sound heard through a stethoscope during a heartbeat?",
    options: [
      "The atrioventricular valves snapping shut at the start of ventricular systole",
      "Electrical impulses travelling down the bundle of His into the ventricular walls",
      "Atrial walls contracting forcefully to push blood into the relaxed ventricles",
      "The semilunar valves snapping shut at the end of ventricular systole",
    ],
    answerIndex: 3,
    explanation:
      "The second sound ('dub') is produced when the ventricles relax at the end of ventricular systole and higher arterial pressure snaps the semilunar valves shut. A common student trap is mixing up 'lub' and 'dub' — remember AV valves close first ('lub') and semilunar valves close second ('dub').",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "warmup",
    hints: [
      "Both heart sounds are caused by valves snapping shut, never by valves opening.",
      "'Lub' happens at the start of ventricular contraction; which valves close at the end?",
    ],
    strategy: "Order the two valve closures chronologically: AV ('lub') then semilunar ('dub').",
  },
  {
    id: "bio-transport-animals-bm2-13",
    question: "Which row correctly describes the positions of the heart valves during atrial systole?",
    options: [
      "Atrioventricular valves: open | Semilunar valves: closed",
      "Atrioventricular valves: closed | Semilunar valves: open",
      "Atrioventricular valves: open | Semilunar valves: open",
      "Atrioventricular valves: closed | Semilunar valves: closed",
    ],
    answerIndex: 0,
    explanation:
      "During atrial systole, the atria contract to push remaining blood down into the relaxed ventricles through open atrioventricular valves, while higher pressure in the aorta and pulmonary artery keeps the semilunar valves firmly closed. Students often assume all four valves open simultaneously whenever any chamber contracts.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "warmup",
    hints: [
      "Where is blood moving when the atria contract?",
      "The ventricles are still relaxed during atrial systole, so arterial pressure exceeds ventricular pressure.",
    ],
    strategy: "Check where blood enters and where backflow must be blocked in each phase.",
  },
  {
    id: "bio-transport-animals-bm2-14",
    question: "Extension (beyond 4BI1): Which sequence correctly shows the pathway of electrical impulses through the heart during one heartbeat?",
    options: [
      "AVN → atrial walls → SAN → Purkinje fibres → ventricular walls",
      "SAN → atrial walls → AVN → bundle of His and Purkinje fibres → ventricular walls",
      "SAN → ventricular walls → AVN → bundle of His → atrial walls",
      "Bundle of His → SAN → AVN → atrial walls → ventricular walls",
    ],
    answerIndex: 1,
    explanation:
      "The SAN initiates each electrical impulse, which spreads across both atrial walls (triggering atrial systole), reaches the AVN, and then travels down the bundle of His and Purkinje fibres to trigger ventricular systole. A common error is swapping the SAN and AVN, reversing the start of the impulse.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "core",
    hints: [
      "The heartbeat always begins at the natural pacemaker.",
      "Atria must contract before the signal passes through the relay node to the ventricles.",
      "Conducting fibres carry the signal from the AVN into the ventricular muscle.",
    ],
    strategy: "Follow top-to-bottom excitation: SAN → atria → AVN → conducting fibres → ventricles.",
  },
  {
    id: "bio-transport-animals-bm2-15",
    question: "During vigorous exercise, a runner's heart rate increases to 150 beats per minute. How long does one complete cardiac cycle last?",
    options: [
      "0.25 s",
      "0.60 s",
      "2.50 s",
      "0.40 s",
    ],
    answerIndex: 3,
    explanation:
      "One cardiac cycle takes 60 s ÷ 150 beats = 0.40 s. A classic calculation trap is dividing 150 by 60 to get 2.50 s, which actually gives the number of beats per second (2.5 beats/s) rather than the time per beat.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "core",
    hints: [
      "Convert 1 minute into seconds first.",
      "Time per beat = total seconds ÷ number of beats.",
      "Calculate 60 ÷ 150 carefully — a faster heart rate means a shorter cycle than 0.8 s.",
    ],
    strategy: "Cycle duration (s) = 60 ÷ heart rate (bpm); check that faster rate gives shorter time.",
  },
  {
    id: "bio-transport-animals-bm2-16",
    question: "A trace of a resting patient's heartbeat shows that each complete cardiac cycle takes 0.75 s. What is the patient's heart rate?",
    options: [
      "45 beats per minute",
      "75 beats per minute",
      "80 beats per minute",
      "90 beats per minute",
    ],
    answerIndex: 2,
    explanation:
      "Heart rate = 60 s ÷ 0.75 s per beat = 80 beats per minute. A frequent error is multiplying 60 × 0.75 to get 45 bpm, or reading 0.75 s directly as 75 bpm without calculating how many 0.75 s intervals fit into 60 seconds.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "core",
    hints: [
      "Find how many complete 0.75 s cycles occur in 60 seconds.",
      "Since 0.75 s is less than 1 second, there must be more than 60 beats per minute.",
      "Divide 60 by 0.75 (or divide 60 by 3/4).",
    ],
    strategy: "Heart rate (bpm) = 60 ÷ cycle time (s); sanity-check whether rate is above or below 60 bpm.",
  },
  {
    id: "bio-transport-animals-bm2-17",
    question: "At the end of ventricular systole, what pressure change causes the semilunar valves to snap shut?",
    options: [
      "Blood pressure in the aorta and pulmonary artery becomes greater than pressure in the relaxing ventricles",
      "Blood pressure in the atria becomes greater than pressure in the aorta and pulmonary artery",
      "Blood pressure inside the ventricles rises above the blood pressure inside the major arteries",
      "Blood pressure in the vena cava drops below the blood pressure inside the right atrium",
    ],
    answerIndex: 0,
    explanation:
      "As the ventricles begin to relax, their internal pressure drops sharply below the pressure in the aorta and pulmonary artery, so arterial blood pushes the semilunar valve flaps shut to stop backflow. Students often choose ventricular pressure exceeding arterial pressure, which is actually the condition that forces the semilunar valves open.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "core",
    hints: [
      "Heart valves are passive and close whenever pressure on the downstream side exceeds pressure behind them.",
      "Which vessels lie on the downstream side of the semilunar valves?",
      "As the ventricles relax, how does ventricular pressure compare with arterial pressure?",
    ],
    strategy: "Valve closes when downstream pressure > upstream pressure.",
  },
  {
    id: "bio-transport-animals-bm2-18",
    question: "If a patient's aortic semilunar valve became damaged and failed to close fully during diastole, what would be the most direct effect?",
    options: [
      "Deoxygenated blood would flow backwards from the right ventricle into the right atrium",
      "Oxygenated blood would be blocked from entering the left atrium from the pulmonary vein",
      "The sino-atrial node would stop sending impulses across the atrial walls during rest",
      "Oxygenated blood would leak backwards from the aorta into the left ventricle during relaxation",
    ],
    answerIndex: 3,
    explanation:
      "During diastole, aortic pressure exceeds left ventricular pressure, so a leaky aortic semilunar valve allows oxygenated blood to flow backwards from the aorta into the left ventricle, reducing effective systemic delivery. A common trap is confusing backflow into the atrium (caused by a leaky AV valve) with backflow from the aorta into the ventricle.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "challenge",
    hints: [
      "Recall which two compartments are separated by the aortic semilunar valve.",
      "During diastole, pressure is higher in the aorta than in the relaxed left ventricle.",
      "If the valve does not seal, which direction will blood move down that pressure gradient?",
    ],
    strategy: "Identify the exact compartments on each side of the damaged valve and compare pressures.",
  },
  {
    id: "bio-transport-animals-bm2-19",
    question: "In one cardiac cycle lasting 0.80 s, atrial systole lasts 0.10 s and ventricular systole lasts 0.30 s. For what percentage of the cycle are both the atria and ventricles relaxed (diastole)?",
    options: [
      "37.5%",
      "50.0%",
      "62.5%",
      "12.5%",
    ],
    answerIndex: 1,
    explanation:
      "Diastole occupies the remaining time of the cycle: 0.80 s − (0.10 s + 0.30 s) = 0.40 s, which is (0.40 ÷ 0.80) × 100% = 50.0%. A common mistake is calculating 0.30 ÷ 0.80 = 37.5% (ventricular systole alone) or forgetting to subtract atrial systole before finding the percentage (giving 62.5%).",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "challenge",
    hints: [
      "Add the durations of atrial systole and ventricular systole together.",
      "Subtract that contracting time from the total 0.80 s cycle to find diastole.",
      "Convert the diastole duration to a percentage of 0.80 s.",
    ],
    strategy: "Diastole = total cycle − (atrial systole + ventricular systole), then convert to %.",
  },
  {
    id: "bio-transport-animals-bm2-20",
    question: "At one instant in the cardiac cycle, pressures are measured as: left atrium 1 kPa, left ventricle 14 kPa, and aorta 12 kPa. What is the state of the bicuspid and aortic semilunar valves at this instant?",
    options: [
      "Bicuspid valve: open | Aortic semilunar valve: closed",
      "Bicuspid valve: open | Aortic semilunar valve: open",
      "Bicuspid valve: closed | Aortic semilunar valve: open",
      "Bicuspid valve: closed | Aortic semilunar valve: closed",
    ],
    answerIndex: 2,
    explanation:
      "Because left ventricular pressure (14 kPa) exceeds left atrial pressure (1 kPa), the bicuspid valve is forced shut; because left ventricular pressure (14 kPa) also exceeds aortic pressure (12 kPa), the aortic semilunar valve is forced open to eject blood. A frequent trap is comparing aortic pressure directly with atrial pressure instead of testing each valve against the two chambers directly beside it.",
    guideRef: "The Cardiac Cycle and Valve Function",
    difficulty: "challenge",
    hints: [
      "Test each valve independently using the two pressures immediately on either side of it.",
      "Compare left atrium (1 kPa) with left ventricle (14 kPa) to find the state of the bicuspid valve.",
      "Compare left ventricle (14 kPa) with aorta (12 kPa) to find the state of the aortic semilunar valve.",
    ],
    strategy: "Apply the passive-valve rule to each boundary separately: higher pressure pushes the valve forward or shut.",
  },
];

// ── PAPER 3 EXTRA (bm3-11 .. bm3-20) ── Vessels, arterioles & tissue fluid
const p3Extra: MCQ[] = [
  {
    id: "bio-transport-animals-bm3-11",
    question: "Which sequence correctly orders the blood vessels that blood flows through as it passes through a body organ?",
    options: [
      "Artery → capillary → arteriole → venule → vein",
      "Vein → venule → capillary → arteriole → artery",
      "Arteriole → artery → capillary → vein → venule",
      "Artery → arteriole → capillary → venule → vein",
    ],
    answerIndex: 3,
    explanation:
      "An artery entering an organ branches into smaller arterioles, which divide into capillary networks for exchange; capillaries rejoin into venules, which merge into a vein leaving the organ. A common mistake is swapping arterioles and venules or placing capillaries before arterioles.",
    guideRef: "Blood Vessels: Structure and Function",
    difficulty: "warmup",
    hints: [
      "Blood enters an organ from an artery and leaves through a vein.",
      "The suffix '-ole' or '-ule' indicates a smaller transitional branch right next to capillaries.",
    ],
    strategy: "Narrow down from artery to capillary, then widen back out to vein.",
  },
  {
    id: "bio-transport-animals-bm3-12",
    question: "Why do veins have a much wider lumen than arteries of similar external size?",
    options: [
      "To reduce resistance to blood flow so low-pressure blood returns easily to the heart",
      "To generate extra high pressure so blood can be forced rapidly through capillary pores",
      "To force red blood cells into single file so oxygen diffuses rapidly through vein walls",
      "To hold thick layers of elastic fibres that stretch and recoil with every heartbeat",
    ],
    answerIndex: 0,
    explanation:
      "After passing through high-resistance capillary beds, venous blood is at low pressure; a wide lumen reduces frictional resistance so large volumes of blood can return smoothly to the heart. Students sometimes confuse the wide lumen of veins with the narrow single-file lumen of capillaries.",
    guideRef: "Blood Vessels: Structure and Function",
    difficulty: "warmup",
    hints: [
      "What is the blood pressure like inside a vein compared with an artery?",
      "Think about how easily liquid flows through a wide pipe versus a narrow pipe at low pressure.",
    ],
    strategy: "Connect low blood pressure in veins to the need for low resistance.",
  },
  {
    id: "bio-transport-animals-bm3-13",
    question: "Extension (beyond 4BI1): How does the composition of tissue fluid differ from that of blood plasma?",
    options: [
      "Tissue fluid contains red blood cells and platelets, whereas plasma contains only dissolved gases",
      "Tissue fluid contains water and small solutes, but lacks the large plasma proteins",
      "Tissue fluid contains high levels of large plasma proteins, whereas plasma contains only water",
      "Tissue fluid contains no glucose or oxygen because cells absorb those directly from arterioles",
    ],
    answerIndex: 1,
    explanation:
      "Tissue fluid is formed when blood pressure forces water and small dissolved molecules (such as glucose, amino acids, ions and oxygen) out through tiny gaps in capillary walls, leaving red blood cells, platelets and large plasma proteins inside the blood. A frequent misconception is believing large plasma proteins pass freely into tissue fluid.",
    guideRef: "Capillary Exchange (with Tissue Fluid Extension Context)",
    difficulty: "warmup",
    hints: [
      "Think about which components of blood are too large to pass through tiny capillary pores.",
      "Tissue fluid must still carry nutrients like glucose and oxygen to bathe body cells.",
    ],
    strategy: "Tissue fluid = plasma minus the large plasma proteins.",
  },
  {
    id: "bio-transport-animals-bm3-14",
    question: "Which statement accurately compares the pulmonary artery and the pulmonary vein?",
    options: [
      "The pulmonary artery carries oxygenated blood away from the heart, and the pulmonary vein carries deoxygenated blood towards it",
      "Both the pulmonary artery and the pulmonary vein carry oxygenated blood between the lungs and the left atrium",
      "The pulmonary artery carries deoxygenated blood away from the heart, and the pulmonary vein carries oxygenated blood towards it",
      "Both the pulmonary artery and the pulmonary vein carry deoxygenated blood between the body organs and the right ventricle",
    ],
    answerIndex: 2,
    explanation:
      "Arteries are defined by direction (away from the heart) and veins by direction (towards the heart), NOT by oxygen content; the pulmonary vessels are the key exception to the usual pattern, with the pulmonary artery carrying deoxygenated blood to the lungs and the pulmonary vein returning oxygenated blood to the heart. Memorising 'all arteries carry oxygenated blood' is one of the most common IGCSE exam traps.",
    guideRef: "Blood Vessels: Structure and Function",
    difficulty: "core",
    hints: [
      "Define arteries and veins strictly by direction of flow relative to the heart.",
      "Ask yourself whether blood heading to the lungs is oxygenated or deoxygenated.",
    ],
    strategy: "Arteries Away, Veins Visit — check oxygen status separately for the pulmonary loop.",
  },
  {
    id: "bio-transport-animals-bm3-15",
    question: "During vigorous running, blood flow is redirected away from the digestive tract and towards active leg muscles. Which vessels control this redistribution of blood flow?",
    options: [
      "Arterioles, which use a ring of smooth muscle in their walls to constrict or relax",
      "Capillaries, which contract muscular rings around their single-cell walls to close off",
      "Venules, which open or close pocket valves to block blood from leaving the gut",
      "Lymph vessels, which pump blood directly from intestinal veins into leg arteries",
    ],
    answerIndex: 0,
    explanation:
      "Arterioles have a ring of muscle in their walls that can contract (reducing flow into capillary beds such as the gut) or relax (increasing flow into capillary beds of active leg muscles). A common misconception is attributing active muscular constriction to capillaries, whose walls are only a single layer of endothelial cells with no muscle.",
    guideRef: "Blood Vessels: Structure and Function",
    difficulty: "core",
    hints: [
      "Which small vessels lie immediately upstream of each capillary bed?",
      "Capillaries have walls only one endothelial cell thick — they have no muscle layer.",
    ],
    strategy: "Remember that arterioles act as muscular 'taps' controlling flow into capillary beds.",
  },
  {
    id: "bio-transport-animals-bm3-16",
    question: "Extension (beyond 4BI1): Not all tissue fluid returns directly to the bloodstream at the venous end of a capillary. What happens to the excess tissue fluid?",
    options: [
      "It evaporates through the epidermis so blood volume stays constant at rest",
      "It is actively pumped back into arteries through thick muscular arteriole walls",
      "It is broken down into urea by phagocytes inside the tissue spaces",
      "It drains into blind-ended lymph vessels as lymph and returns to the blood near the heart",
    ],
    answerIndex: 3,
    explanation:
      "Excess tissue fluid that is not reabsorbed at the venous end of capillaries drains into blind-ended lymph vessels (forming lymph) and is eventually returned to the bloodstream near the heart, preventing swelling (oedema). Students often wrongly think all tissue fluid must re-enter the capillaries directly or is excreted as sweat.",
    guideRef: "Capillary Exchange (with Tissue Fluid Extension Context)",
    difficulty: "core",
    hints: [
      "Recall the secondary drainage network that prevents fluid build-up in tissues.",
      "What is tissue fluid called once it enters those blind-ended vessels?",
    ],
    strategy: "Two return routes for tissue fluid: most via venous end of capillary, remainder via lymph.",
  },
  {
    id: "bio-transport-animals-bm3-17",
    question: "When you press two fingers lightly against the radial artery at your wrist, you feel a rhythmic pulse. What produces this pulse?",
    options: [
      "Pocket valves snapping shut inside the wrist vessel after each beat",
      "The stretching and elastic recoil of the artery wall with each pressure surge from the heart",
      "Skeletal muscles in the forearm contracting rhythmically to push venous blood back",
      "Red blood cells squeezing past each other in single file along a microscopic lumen",
    ],
    answerIndex: 1,
    explanation:
      "Each ventricular contraction sends a high-pressure surge of blood into the arteries, stretching their elastic walls; the walls then recoil between beats, creating the regular pulse wave felt at surface arteries. A common misconception is blaming pocket valves, which are absent from arteries.",
    guideRef: "Blood Vessels: Structure and Function",
    difficulty: "core",
    hints: [
      "A pulse is felt in an artery, not a vein or capillary.",
      "Which property of an artery wall allows it to expand during systole and spring back during diastole?",
    ],
    strategy: "Link elastic fibres in artery walls to stretching, recoil and the pulse.",
  },
  {
    id: "bio-transport-animals-bm3-18",
    question: "Extension (beyond 4BI1): Severe protein deficiency in a person's diet can cause the concentration of large plasma proteins in their blood to fall sharply. What effect will this have on tissue fluid?",
    options: [
      "Less water returns to the venous end of capillaries by osmosis, causing tissue fluid to build up and tissues to swell",
      "More red blood cells leak out through capillary pores, turning tissue fluid bright red across the body",
      "Arterial blood pressure rises dramatically, stopping any plasma from leaving the arterial end of capillaries",
      "All tissue fluid is drawn rapidly back into capillaries, leaving body cells severely dehydrated",
    ],
    answerIndex: 0,
    explanation:
      "Large plasma proteins normally remain inside capillaries, lowering the water potential of blood at the venous end so water returns by osmosis; with fewer plasma proteins, this osmotic pull weakens, so less water re-enters the blood and excess tissue fluid accumulates (oedema/swelling). Students often wrongly predict dehydration of tissues, reversing the direction of osmosis.",
    guideRef: "Capillary Exchange (with Tissue Fluid Extension Context)",
    difficulty: "challenge",
    hints: [
      "What role do large plasma proteins play at the venous end of a capillary?",
      "If there are fewer solutes (proteins) left inside the blood, how does its water potential change?",
      "Weaker osmotic pull back into the blood means more fluid remains outside around the cells.",
    ],
    strategy: "Fewer plasma proteins → weaker osmotic return → fluid retention in tissues.",
  },
  {
    id: "bio-transport-animals-bm3-19",
    question: "A deep cut on a forearm causes bright red blood to spurt out in regular jets synchronised with the heartbeat. Which vessel has been cut, and why does the blood behave this way?",
    options: [
      "A systemic vein, because pocket valves force blood backwards in regular bursts",
      "A capillary network, because red blood cells are squeezed out under pressure filtration",
      "A pulmonary artery, because it carries bright red oxygenated blood under low pressure",
      "A systemic artery, because it carries oxygenated blood under high, pulsing ventricular pressure",
    ],
    answerIndex: 3,
    explanation:
      "Bright red colour indicates oxygenated blood (oxyhaemoglobin), and rhythmic spurting indicates high pulsing pressure directly driven by ventricular contractions — both characteristic of a systemic artery. A frequent trap is confusing systemic arteries with the pulmonary artery (which carries deoxygenated blood) or with veins (from which low-pressure blood flows smoothly rather than spurting).",
    guideRef: "Blood Vessels: Structure and Function",
    difficulty: "challenge",
    hints: [
      "Use two clues from the stem: bright red colour and rhythmic spurting jets.",
      "Which vessels carry blood at high, pulsing pressure directly from the left ventricle?",
    ],
    strategy: "Combine colour clue (oxygenated) with pressure clue (high pulsing jets).",
  },
  {
    id: "bio-transport-animals-bm3-20",
    question: "Which row correctly matches the net movement of glucose, carbon dioxide and large plasma proteins across the wall of a capillary supplying an actively respiring skeletal muscle?",
    options: [
      "Glucose: enters capillary | Carbon dioxide: leaves capillary | Large plasma proteins: leave capillary",
      "Glucose: leaves capillary | Carbon dioxide: leaves capillary | Large plasma proteins: remain inside capillary",
      "Glucose: leaves capillary | Carbon dioxide: enters capillary | Large plasma proteins: remain inside capillary",
      "Glucose: remains inside capillary | Carbon dioxide: enters capillary | Large plasma proteins: enter capillary",
    ],
    answerIndex: 2,
    explanation:
      "Respiring muscle cells consume glucose (so it leaves the capillary via tissue fluid into cells) and produce carbon dioxide (so CO₂ diffuses from cells into tissue fluid and enters the capillary), while large plasma proteins are too big to cross the capillary wall and remain in the blood. Students sometimes forget that CO₂ enters the blood from respiring tissues rather than leaving the blood.",
    guideRef: "Capillary Exchange (with Tissue Fluid Extension Context)",
    difficulty: "challenge",
    hints: [
      "Recall the reactants and waste products of aerobic respiration inside muscle cells.",
      "Glucose is used up by muscle cells, whereas carbon dioxide is produced by them.",
      "Can large plasma proteins pass through the tiny pores of a capillary wall?",
    ],
    strategy: "Check each substance individually: reactants move out to cells, wastes move into blood, large proteins stay inside.",
  },
];

// ── PAPER 4 EXTRA (bm4-11 .. bm4-20) ── Blood, clotting, CHD & exercise
const p4Extra: MCQ[] = [
  {
    id: "bio-transport-animals-bm4-11",
    question: "Approximately what percentage of whole human blood volume is made up of liquid plasma?",
    options: [
      "About 15%",
      "About 55%",
      "About 85%",
      "About 30%",
    ],
    answerIndex: 1,
    explanation:
      "Plasma makes up roughly 55% of whole blood volume, with cellular components (chiefly red blood cells, plus white blood cells and platelets) accounting for the remaining ~45%. A common misconception is assuming red blood cells occupy well over half the volume because whole blood looks solid red.",
    guideRef: "Blood Components and Functions",
    difficulty: "warmup",
    hints: [
      "When blood is spun in a centrifuge, the pale-yellow liquid layer makes up slightly more than half.",
      "Cells occupy roughly 45% of blood volume.",
    ],
    strategy: "Recall the ~55% plasma / ~45% cells split of blood.",
  },
  {
    id: "bio-transport-animals-bm4-12",
    question: "How is most carbon dioxide transported in human blood from respiring tissues to the lungs?",
    options: [
      "Bound permanently to haemoglobin as bright red oxyhaemoglobin",
      "Carried inside platelets as solid carbonate crystals",
      "Engulfed inside phagocytes and carried in digestive vacuoles",
      "Dissolved in blood plasma as hydrogencarbonate ions",
    ],
    answerIndex: 3,
    explanation:
      "Although a small proportion of carbon dioxide binds to haemoglobin, the majority is transported dissolved in blood plasma as hydrogencarbonate ions (HCO₃⁻). A very common exam trap is claiming most carbon dioxide is carried by haemoglobin just like oxygen.",
    guideRef: "Blood Components and Functions",
    difficulty: "warmup",
    hints: [
      "Oxygen is carried mainly by red blood cells, but carbon dioxide uses a different main transport route.",
      "Think about which dissolved ion in plasma carries carbon dioxide back to the lungs.",
    ],
    strategy: "Distinguish main O₂ carrier (haemoglobin) from main CO₂ carrier (HCO₃⁻ in plasma).",
  },
  {
    id: "bio-transport-animals-bm4-13",
    question: "Mature human red blood cells have no nucleus. How does this structural feature adapt them for oxygen transport?",
    options: [
      "It allows them to divide rapidly by mitosis inside narrow capillaries",
      "It enables them to squeeze out through capillary walls to engulf bacteria",
      "It provides extra internal space to pack in more haemoglobin molecules",
      "It increases the thickness of the cell membrane to stop oxygen escaping",
    ],
    answerIndex: 2,
    explanation:
      "Having no nucleus frees up more internal volume inside each erythrocyte for haemoglobin, maximising the amount of oxygen the cell can carry as oxyhaemoglobin. Students frequently mix up the two red blood cell adaptations — remember biconcave shape increases surface area, whereas lack of a nucleus increases space for haemoglobin.",
    guideRef: "Blood Components and Functions",
    difficulty: "warmup",
    hints: [
      "Separate the function of the biconcave shape from the function of having no nucleus.",
      "Removing a large organelle leaves more room inside the cell for an oxygen-binding protein.",
    ],
    strategy: "No nucleus → more haemoglobin; biconcave disc → larger surface area.",
  },
  {
    id: "bio-transport-animals-bm4-14",
    question: "Which statement correctly contrasts phagocytes and lymphocytes in defending the body against pathogens?",
    options: [
      "Phagocytes engulf and digest pathogens non-specifically, whereas lymphocytes produce antibodies specific to antigens",
      "Phagocytes produce antibodies specific to antigens, whereas lymphocytes engulf and digest pathogens non-specifically",
      "Phagocytes form insoluble fibrin threads at wounds, whereas lymphocytes carry oxygen to infected tissues",
      "Phagocytes act only against viruses, whereas lymphocytes act only against bacteria in the gut",
    ],
    answerIndex: 0,
    explanation:
      "Phagocytes (such as neutrophils and monocytes) carry out non-specific immunity by engulfing and digesting pathogens via phagocytosis, whereas lymphocytes provide specific (adaptive) immunity by secreting antibodies that bind complementary antigens. Reversing the jobs of phagocytes and lymphocytes is one of the commonest errors on blood questions.",
    guideRef: "Blood Components and Functions",
    difficulty: "core",
    hints: [
      "Look at the root 'phago-' (to eat/engulf) to remind yourself what phagocytes do.",
      "Recall which type of white blood cell gives specific immunity by releasing protein molecules.",
    ],
    strategy: "Phagocytes = engulf (non-specific); lymphocytes = antibodies (specific).",
  },
  {
    id: "bio-transport-animals-bm4-15",
    question: "Extension (beyond 4BI1): During blood clotting, platelets and damaged tissue release clotting factors that catalyse the conversion of soluble fibrinogen into insoluble fibrin. Which two other substances does the body need for clotting to work normally?",
    options: [
      "Iron ions and vitamin C",
      "Sodium ions and haemoglobin",
      "Calcium ions and vitamin K",
      "Potassium ions and urea",
    ],
    answerIndex: 2,
    explanation:
      "Calcium ions are needed for the clotting reactions (such as the conversion of prothrombin to thrombin, the enzyme that turns soluble fibrinogen into insoluble fibrin), and vitamin K is needed by the liver to make clotting factors such as prothrombin. Students often guess iron and vitamin C because iron is famous for its role in haemoglobin and blood.",
    guideRef: "Blood Components and Functions",
    difficulty: "core",
    hints: [
      "Iron is essential for haemoglobin, not for blood clotting.",
      "Recall the mineral ion and vitamin specifically linked to the blood clotting cascade.",
    ],
    strategy: "Clotting cofactors: calcium ions + vitamin K.",
  },
  {
    id: "bio-transport-animals-bm4-16",
    question: "What is a thrombosis, and why is it particularly dangerous if it forms inside a coronary artery?",
    options: [
      "A tear in the septum that lets venous blood bypass the lungs entirely",
      "A weakness in a vein valve that slows blood return from the legs during rest",
      "A bacterial infection of red blood cells that destroys their haemoglobin",
      "A blood clot formed inside a vessel, which can cut off the oxygen supply to heart muscle",
    ],
    answerIndex: 3,
    explanation:
      "While clotting at an external wound is protective, a thrombosis is an unwanted blood clot forming inside a blood vessel that has not been cut; inside a coronary artery it can completely block blood flow to a region of heart muscle, triggering a heart attack. Students sometimes confuse thrombosis with atherosclerosis itself, whereas atherosclerosis is the gradual plaque build-up that can rupture and trigger a thrombosis.",
    guideRef: "Blood Components and Functions",
    difficulty: "core",
    hints: [
      "Recall the medical term for platelets — thrombocytes — as a clue to 'thrombosis'.",
      "Think about what happens when the clotting process happens inside a coronary artery instead of at a skin cut.",
    ],
    strategy: "Distinguish gradual plaque build-up (atherosclerosis) from sudden clot blockage (thrombosis).",
  },
  {
    id: "bio-transport-animals-bm4-17",
    question: "How does a heart attack (myocardial infarction) differ from angina?",
    options: [
      "Angina is chest pain from narrowed arteries restricting flow during exertion, whereas a heart attack is complete blockage causing heart muscle death",
      "Angina occurs when a coronary vein bursts, whereas a heart attack occurs when the vena cava becomes narrowed by plaques",
      "Angina is permanent death of cardiac muscle cells, whereas a heart attack is brief pain that always disappears with rest",
      "Angina affects only the right atrium, whereas a heart attack is caused solely by a leaky bicuspid valve",
    ],
    answerIndex: 0,
    explanation:
      "In angina, narrowed coronary arteries cannot supply enough oxygenated blood when the heart works harder, causing chest pain (ischaemia) that eases with rest; in a heart attack, a clot completely blocks a coronary artery so downstream myocardium respires anaerobically and dies. A frequent misconception is reversing the severity of angina and myocardial infarction.",
    guideRef: "Coronary Heart Disease and Exercise",
    difficulty: "core",
    hints: [
      "Compare a partially narrowed artery during exercise with a completely blocked artery.",
      "Which condition eases with rest, and which involves actual death of heart muscle cells?",
    ],
    strategy: "Angina = partial restriction + pain on exertion; heart attack = complete clot blockage + muscle death.",
  },
  {
    id: "bio-transport-animals-bm4-18",
    question: "Extension (beyond 4BI1): Doctors often prescribe statins to patients at high risk of coronary heart disease. How do statins help reduce this risk?",
    options: [
      "They physically widen narrowed arteries like an expanding wire-mesh tube",
      "They lower blood cholesterol levels, slowing the build-up of fatty plaques in arterial walls",
      "They bind permanently to carbon monoxide in cigarette smoke so haemoglobin stays free",
      "They slow the firing rate of the sino-atrial node so the heart beats below 30 bpm",
    ],
    answerIndex: 1,
    explanation:
      "Statins are drugs that reduce blood cholesterol (specifically LDL cholesterol), slowing the deposition of fatty atherosclerotic plaques inside coronary artery walls. Students often confuse statins (cholesterol-lowering drugs) with stents (wire-mesh tubes inserted into arteries) because the names sound similar.",
    guideRef: "Coronary Heart Disease and Exercise",
    difficulty: "core",
    hints: [
      "Do not confuse 'statins' (a medicine) with 'stents' (a mechanical device).",
      "Which fatty substance makes up much of an atherosclerotic plaque?",
    ],
    strategy: "Statin = tablet lowering cholesterol; Stent = scaffold widening an artery.",
  },
  {
    id: "bio-transport-animals-bm4-19",
    question: "Extension (beyond 4BI1): A patient has severe blockages in several coronary arteries and undergoes coronary bypass surgery. How does this procedure restore oxygen supply to the heart muscle?",
    options: [
      "A tiny balloon inflates a wire-mesh tube inside each blockage to push the plaque flat",
      "High-dose antibiotics dissolve the fatty plaques inside the damaged arterial walls",
      "An artificial pacemaker is wired to the left ventricle to double its contraction force",
      "A healthy blood vessel taken from elsewhere in the body is grafted to carry blood around each blockage",
    ],
    answerIndex: 3,
    explanation:
      "In coronary bypass surgery, a healthy vessel (commonly from the leg or chest) is grafted from the aorta to the coronary artery beyond the blockage, creating a detour that restores oxygenated blood flow to the myocardium. Students frequently mix up coronary bypass surgery with angioplasty and stent insertion.",
    guideRef: "Coronary Heart Disease and Exercise",
    difficulty: "challenge",
    hints: [
      "Focus on the literal meaning of the word 'bypass' — going around an obstacle.",
      "Where does the surgeon obtain a healthy replacement vessel to reroute blood?",
    ],
    strategy: "Stent goes through the narrowing; bypass grafts a vessel around the blockage.",
  },
  {
    id: "bio-transport-animals-bm4-20",
    question: "In addition to nerve impulses triggered by rising blood carbon dioxide, which hormone raises heart rate during exercise or excitement, and where is it released from?",
    options: [
      "Insulin, released from the pancreas into the hepatic portal vein",
      "Fibrinogen, released from damaged platelets into blood plasma",
      "Adrenaline, released from the adrenal glands into the bloodstream",
      "Haemoglobin, released from red bone marrow into the pulmonary vein",
    ],
    answerIndex: 2,
    explanation:
      "During exercise, stress or excitement, the adrenal glands secrete the hormone adrenaline into the bloodstream, where it travels to the heart and stimulates the SAN to increase heart rate (and stroke volume), raising cardiac output. Students often forget that heart rate is raised by BOTH nervous control (via CO₂ and chemoreceptors) and hormonal control (adrenaline).",
    guideRef: "Coronary Heart Disease and Exercise",
    difficulty: "challenge",
    hints: [
      "Think of the 'fight-or-flight' hormone that prepares muscles for rapid action.",
      "Its name closely matches the glands sitting above the kidneys that secrete it.",
    ],
    strategy: "Exercise heart rate control has two arms: neural (CO₂ → chemoreceptors → SAN) + hormonal (adrenaline).",
  },
];

// ── EXTRA PAPERS (Paper 5 & Paper 6, 20 MCQs each, exact [5,5,5,5] answerIndex) ──
const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-transport-animals-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied circulation, cardiac output calculations, vessel comparisons, capillary exchange and clotting mechanisms.",
    questions: [
      {
        id: "bio-transport-animals-bm5-01",
        question: "Which pair of heart chambers both contain deoxygenated blood in a healthy adult?",
        options: [
          "Left atrium and left ventricle",
          "Right atrium and left atrium",
          "Right atrium and right ventricle",
          "Right ventricle and left ventricle",
        ],
        answerIndex: 2,
        explanation:
          "The entire right side of the heart — both the right atrium and the right ventricle — handles deoxygenated blood returning from the body via the vena cava and heading to the lungs via the pulmonary artery. A frequent misconception is grouping both atria together as deoxygenated and both ventricles as oxygenated.",
        guideRef: "Structure of the Heart",
        difficulty: "warmup",
        hints: [
          "The septum separates oxygenated and deoxygenated blood vertically (left vs right), not top vs bottom.",
          "Which side of the heart receives blood from the body and pumps it to the lungs?",
        ],
        strategy: "Right side = deoxygenated; left side = oxygenated.",
      },
      {
        id: "bio-transport-animals-bm5-02",
        question: "Which mineral element is an essential component of haemoglobin, allowing it to bind oxygen reversibly?",
        options: [
          "Iron",
          "Calcium",
          "Sodium",
          "Potassium",
        ],
        answerIndex: 0,
        explanation:
          "Haemoglobin is a red, iron-containing protein inside red blood cells whose iron groups bind oxygen reversibly to form oxyhaemoglobin. Students sometimes confuse iron (needed for haemoglobin) with calcium (needed for blood clotting).",
        guideRef: "Blood Components and Functions",
        difficulty: "warmup",
        hints: [
          "A deficiency of this mineral causes anaemia and poor oxygen transport.",
          "Recall which metal gives haemoglobin its red colour when bound to oxygen.",
        ],
        strategy: "Iron → haemoglobin; calcium → clotting.",
      },
      {
        id: "bio-transport-animals-bm5-03",
        question: "Which component of blood consists of tiny cell fragments with no nucleus that initiate clot formation at a wound?",
        options: [
          "Lymphocytes",
          "Erythrocytes",
          "Phagocytes",
          "Platelets",
        ],
        answerIndex: 3,
        explanation:
          "Platelets (thrombocytes) are small cell fragments lacking a nucleus that clump at damaged blood vessel walls and release clotting factors to trigger fibrin formation. Students sometimes pick erythrocytes because they also lack a nucleus, forgetting that red blood cells are whole cells specialised for oxygen transport rather than cell fragments.",
        guideRef: "Blood Components and Functions",
        difficulty: "warmup",
        hints: [
          "Both red blood cells and this clotting component lack a nucleus — focus on the clue 'tiny cell fragments'.",
          "Which component forms a temporary plug at a cut blood vessel?",
        ],
        strategy: "Match 'cell fragments + clotting' specifically to platelets.",
      },
      {
        id: "bio-transport-animals-bm5-04",
        question: "Which component of cigarette smoke directly raises blood pressure, increasing mechanical stress on coronary artery walls?",
        options: [
          "Carbon monoxide",
          "Nicotine",
          "Water vapour",
          "Haemoglobin",
        ],
        answerIndex: 1,
        explanation:
          "Nicotine in tobacco smoke raises blood pressure and heart rate, putting greater stress on arterial walls and accelerating plaque development, whereas carbon monoxide acts by binding haemoglobin and lowering oxygen-carrying capacity. Mixing up the mechanisms of nicotine and carbon monoxide is a very common IGCSE exam trap.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "warmup",
        hints: [
          "Recall the two main harmful components of cigarette smoke affecting CHD: nicotine and carbon monoxide.",
          "Carbon monoxide binds to haemoglobin; which stimulant raises blood pressure?",
        ],
        strategy: "Nicotine → raises blood pressure; carbon monoxide → reduces O₂ capacity of haemoglobin.",
      },
      {
        id: "bio-transport-animals-bm5-05",
        question: "Extension (beyond 4BI1): A cyclist's left ventricle ejects a stroke volume of 95 cm³ per beat while maintaining a cardiac output of 11.4 dm³ per minute. What is the cyclist's heart rate during this ride?",
        options: [
          "120 beats per minute",
          "108 beats per minute",
          "83 beats per minute",
          "12 beats per minute",
        ],
        answerIndex: 0,
        explanation:
          "First convert cardiac output to cm³: 11.4 dm³ = 11 400 cm³ per minute. Rearranging cardiac output = heart rate × stroke volume gives heart rate = 11 400 ÷ 95 = 120 beats per minute. Classic mistakes include multiplying by 100 instead of 1000 when converting dm³ to cm³ (giving 12 bpm) or inverting the division (95 ÷ 1.14 ≈ 83 bpm).",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "core",
        hints: [
          "Convert 11.4 dm³ per minute into cm³ per minute by multiplying by 1000.",
          "Rearrange cardiac output = heart rate × stroke volume to make heart rate the subject.",
          "Divide 11 400 cm³ per minute by 95 cm³ per beat.",
        ],
        strategy: "Heart rate (bpm) = cardiac output (cm³/min) ÷ stroke volume (cm³).",
      },
      {
        id: "bio-transport-animals-bm5-06",
        question: "Extension (beyond 4BI1): During a fast sprint, an athlete's cardiac output reaches 18.0 dm³ per minute at a heart rate of 150 beats per minute. What is the athlete's stroke volume during the sprint?",
        options: [
          "83 cm³",
          "100 cm³",
          "150 cm³",
          "120 cm³",
        ],
        answerIndex: 3,
        explanation:
          "First convert cardiac output to cm³: 18.0 dm³ = 18 000 cm³ per minute. Rearranging cardiac output = heart rate × stroke volume gives stroke volume = 18 000 ÷ 150 = 120 cm³. A common trap is dividing 150 by 1.8 (giving 83 cm³) by inverting the rearranged formula.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "core",
        hints: [
          "Convert 18.0 dm³ into cm³ by multiplying by 1000.",
          "Rearrange cardiac output = heart rate × stroke volume to make stroke volume the subject.",
          "Divide 18 000 cm³ by 150 beats.",
        ],
        strategy: "Stroke volume = cardiac output (in cm³/min) ÷ heart rate (bpm).",
      },
      {
        id: "bio-transport-animals-bm5-07",
        question: "During diastole, blood begins filling the ventricles before the atria even contract. What allows this passive ventricular filling to take place?",
        options: [
          "The semilunar valves open wide so arterial blood flows backwards into the ventricles",
          "The ventricular walls contract outwards to create suction on the vena cava",
          "The AV valves are open because pressure in the filling atria exceeds pressure in the relaxed ventricles",
          "The sino-atrial node pulls the AV valves open using electrical impulses along the septum",
        ],
        answerIndex: 2,
        explanation:
          "During diastole, both atria and ventricles are relaxed; blood flowing from the vena cava and pulmonary veins raises atrial pressure slightly above ventricular pressure, forcing the AV valves open so blood enters the ventricles passively. Students often wrongly think all ventricular filling waits until atrial systole, whereas atrial systole only tops up the final portion.",
        guideRef: "The Cardiac Cycle and Valve Function",
        difficulty: "core",
        hints: [
          "Remember that heart valves open passively whenever upstream pressure exceeds downstream pressure.",
          "When both chambers are relaxed and blood enters the atria from veins, which chamber has slightly higher pressure?",
        ],
        strategy: "Follow pressure gradients during relaxation: veins → atria → open AV valves → ventricles.",
      },
      {
        id: "bio-transport-animals-bm5-08",
        question: "Why does blood slow down sharply as it enters an organ's capillary network from an artery, and how does this aid capillary function?",
        options: [
          "Pocket valves inside capillaries trap red blood cells to raise hydrostatic pressure",
          "Blood spreads across a huge total cross-sectional area, giving more time and a vast surface area for diffusion",
          "Thick muscular capillary walls constrict tightly, forcing plasma proteins out into the cells",
          "Deoxygenated blood is much denser than oxygenated blood, causing gravity to halt flow",
        ],
        answerIndex: 1,
        explanation:
          "Although each individual capillary is microscopic, millions of capillaries branch in parallel to create an enormous total cross-sectional area and total surface area, slowing blood flow so there is ample time for oxygen, glucose and carbon dioxide to diffuse across the thin walls. Students often assume narrower tubes must always speed blood up, forgetting that total cross-sectional area increases vastly across a branching network.",
        guideRef: "Blood Vessels: Structure and Function",
        difficulty: "core",
        hints: [
          "Compare the combined area of millions of parallel capillaries with the single artery feeding them.",
          "Does slower blood flow give more or less time for substances to diffuse across the wall?",
        ],
        strategy: "Huge branching network → huge total surface area + slower flow → maximum exchange.",
      },
      {
        id: "bio-transport-animals-bm5-09",
        question: "After a person recovers from an infection, some lymphocytes remain in the bloodstream for a long time. What are these cells called, and what is their role?",
        options: [
          "Phagocytes, which permanently block wounds with insoluble fibrin threads",
          "Platelets, which release thromboplastin whenever oxygen levels drop",
          "Erythrocytes, which store extra antibodies inside their nuclei for future use",
          "Memory cells, which provide rapid specific immunity if the same pathogen returns",
        ],
        answerIndex: 3,
        explanation:
          "Certain lymphocytes differentiate into long-lived memory cells after an immune response, allowing the body to produce specific antibodies far faster if the same antigen is encountered again. A common misconception is attributing immunological memory to phagocytes, which mount only non-specific responses.",
        guideRef: "Blood Components and Functions",
        difficulty: "core",
        hints: [
          "Which white blood cells are responsible for specific (adaptive) immunity?",
          "Recall the name given to long-lived lymphocytes that 'remember' a previous antigen.",
        ],
        strategy: "Specific immunity → lymphocytes → antibodies + memory cells.",
      },
      {
        id: "bio-transport-animals-bm5-10",
        question: "Which statement correctly explains how urea is transported from the liver to the kidneys in human blood?",
        options: [
          "Dissolved in the watery liquid of blood plasma",
          "Bound reversibly to iron inside red blood cell haemoglobin",
          "Enclosed inside phagocyte vesicles as insoluble crystals",
          "Attached to fibrin threads travelling along capillary pores",
        ],
        answerIndex: 0,
        explanation:
          "Urea is a soluble metabolic waste product carried dissolved in blood plasma along with glucose, amino acids, hormones, plasma proteins, antibodies, hydrogencarbonate ions and heat. Students sometimes mistakenly assign waste transport to red blood cells, whose role is specialised for oxygen carriage.",
        guideRef: "Blood Components and Functions",
        difficulty: "core",
        hints: [
          "Is urea a gas bound to haemoglobin or a soluble dissolved waste molecule?",
          "Which component of blood acts as the solvent carrying dissolved nutrients, hormones and wastes?",
        ],
        strategy: "Plasma transports all dissolved solutes (glucose, amino acids, urea, hormones, HCO₃⁻).",
      },
      {
        id: "bio-transport-animals-bm5-11",
        question: "Why is it vital that a blood clot dries into a scab quickly after a cut in the skin?",
        options: [
          "It releases haemoglobin into surrounding tissues and raises systemic blood pressure",
          "It prevents excessive blood loss, blocks entry of pathogens and provides a scaffold for new skin",
          "It converts white blood cells into red blood cells to replace the blood lost at the cut",
          "It widens the broken capillaries so more tissue fluid can leak out and wash the wound",
        ],
        answerIndex: 1,
        explanation:
          "Blood clotting and scab formation achieve three protective outcomes: sealing the vessel to prevent excessive blood loss, forming a physical barrier against pathogen entry, and creating a scaffold underneath which new skin cells can grow. Students often name only blood loss and overlook pathogen defence and tissue repair.",
        guideRef: "Blood Components and Functions",
        difficulty: "core",
        hints: [
          "Think beyond just stopping bleeding: what harmful microbes sit on the skin surface?",
          "What grows underneath the scab while the cut heals?",
        ],
        strategy: "Recall all three roles of a clot/scab: stop blood loss, block pathogens, scaffold new skin.",
      },
      {
        id: "bio-transport-animals-bm5-12",
        question: "Which valve lies between the right atrium and the right ventricle?",
        options: [
          "Bicuspid (mitral) valve",
          "Aortic semilunar valve",
          "Tricuspid valve",
          "Pulmonary semilunar valve",
        ],
        answerIndex: 2,
        explanation:
          "The right atrioventricular valve is the tricuspid valve (three flaps), which prevents deoxygenated blood from flowing back into the right atrium when the right ventricle contracts. A classic trap is confusing tricuspid with bicuspid — use 'tri-right' to lock in the right-side AV valve.",
        guideRef: "Structure of the Heart",
        difficulty: "core",
        hints: [
          "Valves between atria and ventricles are atrioventricular valves, not semilunar valves.",
          "The left AV valve is the bicuspid (mitral) valve; what is the right AV valve called?",
        ],
        strategy: "Right AV = Tricuspid ('Try-Right'); Left AV = Bicuspid (Mitral).",
      },
      {
        id: "bio-transport-animals-bm5-13",
        question: "Extension (beyond 4BI1): What is the name of the process by which high blood pressure at the arterial end of a capillary forces water and small solutes out through gaps in the wall?",
        options: [
          "Pressure filtration",
          "Active transport",
          "Osmotic diffusion",
          "Arterial recoil",
        ],
        answerIndex: 0,
        explanation:
          "At the arterial end of a capillary, hydrostatic blood pressure pushes water, glucose, amino acids, ions and oxygen out through tiny pores between endothelial cells in a process called pressure filtration (ultrafiltration). Students often wrongly choose active transport, forgetting that tissue fluid formation is driven mechanically by blood pressure rather than ATP pumps in capillary walls.",
        guideRef: "Capillary Exchange (with Tissue Fluid Extension Context)",
        difficulty: "core",
        hints: [
          "This process is driven physically by blood pressure pushing small molecules through microscopic gaps.",
          "Cells and large proteins are filtered out and stay behind inside the capillary.",
        ],
        strategy: "High arterial pressure pushing small molecules through pores = pressure filtration (ultrafiltration).",
      },
      {
        id: "bio-transport-animals-bm5-14",
        question: "The left ventricle generates about 120 mmHg of pressure while the right ventricle generates about 25 mmHg, yet over time both ventricles must pump the exact same volume of blood per minute. Why is this necessary?",
        options: [
          "Because both ventricles have identically thick muscular walls and contract against equal resistance",
          "Because blood mixes freely across the septum to equalise the volumes on each beat",
          "Because the pulmonary artery is longer and narrower than the systemic aorta",
          "Because the two circuits are linked in series, so any sustained mismatch would cause blood to pool in one circuit",
        ],
        answerIndex: 3,
        explanation:
          "In a closed double circulation, every drop pumped by the right ventricle travels through the lungs directly to the left side, and every drop pumped by the left ventricle returns from the body to the right side; if either ventricle persistently pumped more per minute, blood would rapidly back up in the lungs or systemic veins. Students often wrongly assume higher pressure in the left ventricle must mean a larger volume pumped per beat.",
        guideRef: "The Double Circulatory System",
        difficulty: "challenge",
        hints: [
          "Imagine two pumps connected in a single closed figure-of-eight loop.",
          "What would happen in the lungs if the right ventricle pumped 100 cm³ more every minute than the left ventricle could clear?",
        ],
        strategy: "Separate pressure (different due to circuit resistance) from flow volume (must match in a closed loop).",
      },
      {
        id: "bio-transport-animals-bm5-15",
        question: "A patient develops narrowing of the aortic semilunar valve so that the left ventricle has to push blood through a much smaller opening. Over several years, how is the left ventricle wall most likely to adapt?",
        options: [
          "It becomes thinner because less blood enters the aorta on each heartbeat",
          "It stops contracting entirely and relies on left atrial systole to supply the aorta",
          "Its muscular wall thickens further to generate the extra pressure needed against higher resistance",
          "Its septum opens a hole so deoxygenated blood from the right ventricle helps push blood out",
        ],
        answerIndex: 2,
        explanation:
          "Just as the left ventricle is naturally thicker than the right because it pumps against greater systemic resistance, a narrowed aortic valve increases outflow resistance further, causing the left ventricular myocardium to thicken so it can generate higher systolic force. A common trap is predicting wall thinning, confusing reduced outflow ease with reduced muscular effort.",
        guideRef: "Structure of the Heart",
        difficulty: "challenge",
        hints: [
          "Recall why the left ventricle wall is normally thicker than the right ventricle wall.",
          "Does pushing blood through a narrower exit increase or decrease the resistance the left ventricle faces?",
        ],
        strategy: "Higher resistance → greater force required → thicker muscular wall.",
      },
      {
        id: "bio-transport-animals-bm5-16",
        question: "Under a light microscope, a student compares cross-sections of three unlabelled vessels: Vessel X has a very thick muscular elastic wall and narrow lumen; Vessel Y has a thin wall and wide irregular lumen; Vessel Z has a wall one cell thick. Which row identifies X, Y and Z?",
        options: [
          "X: vein | Y: artery | Z: capillary",
          "X: artery | Y: vein | Z: capillary",
          "X: artery | Y: capillary | Z: vein",
          "X: capillary | Y: vein | Z: artery",
        ],
        answerIndex: 1,
        explanation:
          "Arteries (X) have thick muscular, elastic walls and relatively narrow lumens to withstand high pressure; veins (Y) have thin walls and wide lumens (often appearing collapsed or irregular on slides) for low-pressure return; capillaries (Z) have single-cell-thick walls for minimal diffusion distance. Students sometimes misidentify the wide-lumen vessel as an artery, mistakenly thinking 'larger lumen = carries more high-pressure blood'.",
        guideRef: "Blood Vessels: Structure and Function",
        difficulty: "challenge",
        hints: [
          "Match wall thickness to blood pressure: which vessel must resist the highest pressure?",
          "Which microscopic vessel has a wall just one endothelial cell thick?",
          "In microscope slides, thin-walled veins often look wider and less circular than arteries.",
        ],
        strategy: "Thick wall + small lumen = artery; thin wall + wide lumen = vein; 1-cell wall = capillary.",
      },
      {
        id: "bio-transport-animals-bm5-17",
        question: "Extension (beyond 4BI1): A patient has a blockage in the lymph vessels draining their left arm. What symptom is most likely to develop in that arm, and why?",
        options: [
          "Immediate cessation of pulse in the arm, because lymph vessels pump arterial blood into muscles",
          "Rapid clotting inside the arm's arteries, because lymph vessels normally remove fibrinogen from blood",
          "Severe drop in red blood cell count in the arm, because lymph vessels manufacture haemoglobin",
          "Persistent swelling of the arm, because excess tissue fluid cannot be drained away back towards the blood",
        ],
        answerIndex: 3,
        explanation:
          "Because some tissue fluid formed at capillaries does not re-enter at the venous end, blind-ended lymph vessels are essential to drain the excess back into the bloodstream; blocking them causes tissue fluid to accumulate in the intercellular spaces, resulting in swelling (oedema). Students sometimes mistakenly think lymph vessels carry whole blood or red blood cells.",
        guideRef: "Capillary Exchange (with Tissue Fluid Extension Context)",
        difficulty: "challenge",
        hints: [
          "Recall what enters blind-ended lymph vessels around capillary beds.",
          "If fluid keeps entering the tissue spaces faster than it can leave, what happens to the volume of the tissue?",
        ],
        strategy: "Blocked lymphatic drainage → excess tissue fluid trapped → swelling (oedema).",
      },
      {
        id: "bio-transport-animals-bm5-18",
        question: "A patient has a rare disorder in which blood plasma contains almost no fibrinogen. What direct consequence will this have if the patient suffers a cut?",
        options: [
          "Oxygen cannot bind to haemoglobin in red blood cells near the wound",
          "A stable blood clot will fail to form because no insoluble fibrin mesh can be produced",
          "Lymphocytes will stop producing specific antibodies against bacteria in the blood",
          "Blood pressure in the veins will double because plasma becomes thicker",
        ],
        answerIndex: 1,
        explanation:
          "During clotting, platelets and clotting factors convert soluble fibrinogen into insoluble fibrin threads that form a mesh trapping red blood cells; without fibrinogen, no fibrin mesh can form, so bleeding continues. Students occasionally confuse fibrinogen (a soluble plasma protein) with platelets themselves, assuming platelets alone can permanently seal a wound without fibrin.",
        guideRef: "Blood Components and Functions",
        difficulty: "challenge",
        hints: [
          "Recall the exact chemical conversion that creates the mesh of a blood clot.",
          "What is soluble fibrinogen converted into during the clotting cascade?",
        ],
        strategy: "No fibrinogen → no fibrin mesh → red blood cells cannot be trapped into a clot.",
      },
      {
        id: "bio-transport-animals-bm5-19",
        question: "Extension (beyond 4BI1): A doctor prescribes daily low-dose aspirin for a patient who already has fatty plaques in their coronary arteries. How does aspirin lower the patient's chance of having a heart attack?",
        options: [
          "It reduces blood clotting, making a clot less likely to block a coronary artery if a plaque ruptures",
          "It dissolves cholesterol plaques completely out of the arterial walls within a few hours",
          "It strengthens the left ventricle wall by stimulating cardiac hypertrophy at rest",
          "It widens the lumen of the vena cava so more oxygenated blood reaches the right atrium",
        ],
        answerIndex: 0,
        explanation:
          "A heart attack usually occurs when a fatty plaque ruptures and triggers a blood clot (thrombosis) that blocks the coronary artery; aspirin reduces clotting so a lethal blockage is much less likely to form. A common student trap is crediting aspirin with lowering blood cholesterol or dissolving plaques — lowering cholesterol is the role of statins, not aspirin.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "challenge",
        hints: [
          "Recall what immediately completes the blockage of a coronary artery when a plaque ruptures.",
          "Distinguish the role of aspirin (anti-clotting) from statins (cholesterol-lowering).",
        ],
        strategy: "Aspirin = reduces clotting; Statins = lower cholesterol.",
      },
      {
        id: "bio-transport-animals-bm5-20",
        question: "Extension (beyond 4BI1): A trained runner and an untrained adult both have a resting cardiac output of 5.25 dm³ per minute. The runner's resting heart rate is 50 bpm, while the untrained adult's resting heart rate is 75 bpm. How much larger is the runner's resting stroke volume?",
        options: [
          "25 cm³",
          "50 cm³",
          "35 cm³",
          "70 cm³",
        ],
        answerIndex: 2,
        explanation:
          "Convert 5.25 dm³ to 5250 cm³. Runner's stroke volume = 5250 ÷ 50 = 105 cm³; untrained adult's stroke volume = 5250 ÷ 75 = 70 cm³; difference = 105 − 70 = 35 cm³. Common traps are stopping after finding the untrained person's stroke volume (70 cm³) or simply subtracting the two heart rates (75 − 50 = 25).",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "challenge",
        hints: [
          "Convert 5.25 dm³ per minute into cm³ per minute first.",
          "Calculate each person's stroke volume separately using stroke volume = cardiac output ÷ heart rate.",
          "Subtract the untrained adult's stroke volume from the runner's stroke volume.",
        ],
        strategy: "Solve both stroke volumes in cm³, then take the difference — read carefully whether the question asks for a value or a difference.",
      },
    ],
  },
  {
    id: "bio-transport-animals-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic exam practice: experimental data, exercise physiology, CHD prevention vs treatment, blood transport and clinical scenarios.",
    questions: [
      {
        id: "bio-transport-animals-bm6-01",
        question: "Which statement accurately compares white blood cells with red blood cells in healthy human blood?",
        options: [
          "White blood cells lack a nucleus and outnumber red blood cells by roughly ten to one",
          "White blood cells contain a nucleus and are much fewer in number than red blood cells",
          "White blood cells contain haemoglobin and have a rigid biconcave disc shape",
          "White blood cells are tiny cell fragments that lack both a nucleus and cytoplasm",
        ],
        answerIndex: 1,
        explanation:
          "White blood cells (leucocytes) possess a nucleus and are far less numerous in blood than red blood cells, which lack a nucleus and are packed with haemoglobin. A common misconception is assuming white blood cells outnumber red blood cells or that neither blood cell type contains a nucleus.",
        guideRef: "Blood Components and Functions",
        difficulty: "warmup",
        hints: [
          "Compare two key features: presence of a nucleus and relative abundance in blood.",
          "Remember that red blood cells are specialised by losing their nucleus, whereas white blood cells keep theirs.",
        ],
        strategy: "Contrast RBC (no nucleus, huge numbers, haemoglobin) with WBC (nucleus, far fewer, immunity).",
      },
      {
        id: "bio-transport-animals-bm6-02",
        question: "During exercise, rising carbon dioxide levels in the blood are detected by chemoreceptors. Where are these chemoreceptors located?",
        options: [
          "Inside the red blood cells travelling through leg veins",
          "Inside the bicuspid and tricuspid valves of the heart",
          "In the blind-ended lymph vessels draining skeletal muscle",
          "In the walls of the aorta and carotid arteries",
        ],
        answerIndex: 3,
        explanation:
          "Chemoreceptors situated in the walls of the aorta and carotid arteries monitor blood CO₂ concentration and signal the brain, which then sends nerve impulses to speed up the SAN. Students sometimes guess that the SAN itself is the chemoreceptor, whereas the SAN is the effector pacemaker stimulated by nerves and adrenaline.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "warmup",
        hints: [
          "The body samples freshly pumped arterial blood heading to the body and brain.",
          "Recall the two major arteries near the heart and neck whose walls contain chemoreceptors.",
        ],
        strategy: "Chemoreceptors (aorta & carotid arteries) → brain → nerves → SAN.",
      },
      {
        id: "bio-transport-animals-bm6-03",
        question: "Why do systemic arteries NOT require pocket valves along their length, whereas veins do?",
        options: [
          "High pressure from ventricular contraction keeps arterial blood moving steadily in one direction",
          "Arteries carry blood downwards by gravity only, so backflow is physically impossible",
          "Artery walls are too thin to hold pocket valves without tearing open during systole",
          "Arteries contain no liquid plasma, so blood moves as a solid column driven by muscles",
        ],
        answerIndex: 0,
        explanation:
          "Arteries carry blood at high pressure directly from the ventricles, which naturally maintains one-way forward flow without valves, whereas veins carry low-pressure blood that could easily flow backwards without pocket valves. A frequent trap is claiming artery walls are too thin for valves — arteries actually have thick muscular, elastic walls.",
        guideRef: "Blood Vessels: Structure and Function",
        difficulty: "warmup",
        hints: [
          "Compare blood pressure inside arteries with blood pressure inside veins.",
          "Think about why a high-pressure flow away from a strong pump naturally prevents backflow.",
        ],
        strategy: "High arterial pressure = forward flow maintained; low venous pressure = valves required.",
      },
      {
        id: "bio-transport-animals-bm6-04",
        question: "Which pair of animal groups both possess a complete double circulatory system with separate pulmonary and systemic loops?",
        options: [
          "Fish and amphibians",
          "Fish and mammals",
          "Mammals and birds",
          "Fish and insects",
        ],
        answerIndex: 2,
        explanation:
          "Both mammals and birds are active endothermic (warm-blooded) vertebrates with a complete double circulatory system that keeps oxygenated and deoxygenated blood separate and maintains high systemic pressure. Students often remember mammals correctly but mistakenly pair them with fish, which have a single circulation.",
        guideRef: "The Double Circulatory System",
        difficulty: "warmup",
        hints: [
          "Which vertebrate groups are endothermic (warm-blooded) and need high sustained metabolic rates?",
          "Eliminate any choice containing fish, which have a single circulatory system.",
        ],
        strategy: "Double circulation = mammals and birds; single circulation = fish.",
      },
      {
        id: "bio-transport-animals-bm6-05",
        question: "When a person stops running, their elevated heart rate gradually returns to its resting rate. Which explanation best accounts for this fall in heart rate?",
        options: [
          "Chemoreceptors switch off permanently until the next meal raises blood glucose",
          "The left ventricle shrinks in thickness so less blood is pumped into the aorta",
          "Pocket valves in the pulmonary artery close tightly to stop blood reaching the SAN",
          "Blood CO₂ concentration falls and adrenaline is broken down, so the SAN slows its firing rate",
        ],
        answerIndex: 3,
        explanation:
          "Once exercise ends, muscle respiration declines, blood CO₂ levels return towards normal and adrenaline is broken down, removing both the nervous and hormonal stimuli so the SAN fires less frequently. Students often claim the heart slows simply because 'the muscles run out of ATP', missing the specific regulatory drop in CO₂ and adrenaline acting on the SAN.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "core",
        hints: [
          "Identify the two signals that originally sped up the SAN during exercise.",
          "What happens to those two signals once muscle respiration slows down after exercise?",
        ],
        strategy: "Recovery is the reverse of exercise activation: lower CO₂ + adrenaline breakdown → SAN slows.",
      },
      {
        id: "bio-transport-animals-bm6-06",
        question: "A person at risk of CHD replaces saturated fats in their diet with unsaturated fats and begins 30 minutes of aerobic exercise five days a week. What combined physiological benefit does this provide?",
        options: [
          "It increases blood LDL cholesterol and raises resting heart rate to pump blood faster",
          "It lowers blood LDL cholesterol, strengthens cardiac muscle and lowers resting blood pressure",
          "It prevents platelets from clotting at skin cuts and removes all plasma proteins from blood",
          "It converts the single circulatory system into a faster pulmonary loop during rest",
        ],
        answerIndex: 1,
        explanation:
          "Cutting saturated fat lowers blood LDL cholesterol (reducing fatty plaque build-up), while regular aerobic exercise strengthens cardiac muscle (increasing stroke volume) and lowers resting blood pressure. A common trap is confusing higher exercise heart rate with resting heart rate — regular training actually lowers resting heart rate and blood pressure.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "core",
        hints: [
          "Link dietary saturated fat reduction to blood cholesterol levels.",
          "Recall how regular aerobic training affects heart muscle strength and resting blood pressure.",
        ],
        strategy: "Match each lifestyle change to its physiological mechanism: diet → cholesterol; exercise → stronger heart & lower resting BP.",
      },
      {
        id: "bio-transport-animals-bm6-07",
        question: "Chronic stress is a recognised risk factor for coronary heart disease. How does prolonged stress increase CHD risk?",
        options: [
          "It keeps blood pressure and heart rate chronically elevated, and stress hormones promote plaque instability",
          "It directly destroys red blood cells in the spleen, causing blood plasma to turn into solid plaques",
          "It blocks vitamin K absorption in the gut, stopping blood from clotting at internal wounds",
          "It permanently paralyses the sino-atrial node so blood pools inside the pulmonary veins",
        ],
        answerIndex: 0,
        explanation:
          "Chronic stress keeps blood pressure and heart rate persistently raised (damaging arterial linings), and stress hormones make existing atherosclerotic plaques more unstable and prone to rupture, triggering clots. Students often dismiss stress as purely mental without linking it to raised blood pressure and plaque instability.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "core",
        hints: [
          "Think about what stress hormones (such as adrenaline) do to blood pressure and heart rate.",
          "High blood pressure and stress hormones put extra strain on artery walls and plaques.",
        ],
        strategy: "Link every CHD risk factor to arterial wall damage, blood pressure, cholesterol or clotting.",
      },
      {
        id: "bio-transport-animals-bm6-08",
        question: "An exam question asks specifically for a way to PREVENT coronary heart disease rather than treat arteries that are already blocked. Which option is a prevention measure?",
        options: [
          "Inserting an expandable wire-mesh stent into a narrowed coronary artery",
          "Grafting a healthy leg vein to carry blood around a blocked coronary artery",
          "Stopping smoking and eating a diet low in saturated fat and rich in fibre",
          "Performing emergency angioplasty using a tiny balloon to flatten a plaque",
        ],
        answerIndex: 2,
        explanation:
          "Prevention lowers the chance of fatty plaques forming in the first place (such as not smoking, eating less saturated fat and more fibre, and exercising regularly), whereas stents, angioplasty and bypass surgery are surgical treatments used after arteries have already narrowed. Giving a surgical treatment when a question asks for prevention is a very common mark-losing exam slip.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "core",
        hints: [
          "Read the command focus carefully: prevention happens BEFORE arteries become blocked.",
          "Eliminate surgical interventions designed to open or bypass an existing blockage.",
        ],
        strategy: "Prevention = diet, exercise, no smoking, healthy mass; Treatment = stents, angioplasty, bypass.",
      },
      {
        id: "bio-transport-animals-bm6-09",
        question: "What happens to the colour and chemistry of blood as red blood cells pass through capillaries in the lungs?",
        options: [
          "Haemoglobin combines reversibly with oxygen to form bright red oxyhaemoglobin",
          "Oxyhaemoglobin breaks down into haemoglobin and oxygen, turning blood dark purple",
          "Fibrinogen reacts with carbon dioxide in plasma to form bright red fibrin threads",
          "Carbon monoxide binds irreversibly to haemoglobin, raising the oxygen content of plasma",
        ],
        answerIndex: 0,
        explanation:
          "In the lungs, oxygen concentration is high, so haemoglobin combines reversibly with oxygen to form bright red oxyhaemoglobin. A common mistake is thinking oxygen reacts irreversibly with haemoglobin — if binding were irreversible, oxygen could never be unloaded in respiring body tissues.",
        guideRef: "Blood Components and Functions",
        difficulty: "core",
        hints: [
          "Is oxygen concentration high or low inside the lungs?",
          "Recall the name and colour of the compound formed when haemoglobin binds oxygen.",
        ],
        strategy: "Lungs (high O₂): Hb + O₂ → oxyhaemoglobin (bright red, reversible).",
      },
      {
        id: "bio-transport-animals-bm6-10",
        question: "How does a phagocyte destroy a bacterium after its cell membrane has surrounded and engulfed the pathogen?",
        options: [
          "It secretes specific antibodies that glue the bacterium to red blood cells",
          "It wraps the bacterium in insoluble fibrin threads and pushes it into lymph",
          "It pumps carbon dioxide into the bacterium until its cell wall bursts",
          "It encloses the bacterium in a phagosome that fuses with lysosomes releasing digestive enzymes",
        ],
        answerIndex: 3,
        explanation:
          "During phagocytosis, the phagocyte's membrane flows around the bacterium to enclose it inside a vacuole (phagosome), which then fuses with lysosomes containing digestive enzymes that break the pathogen down. Students frequently blur phagocytosis with antibody production, forgetting that antibodies are made by lymphocytes, not phagocytes.",
        guideRef: "Blood Components and Functions",
        difficulty: "core",
        hints: [
          "Engulfing the bacterium is only step one — what actually breaks the pathogen down inside the cell?",
          "Recall which organelles hold hydrolytic/digestive enzymes inside animal cells.",
        ],
        strategy: "Phagocytosis = membrane surrounds pathogen → phagosome → fuses with lysosomes → enzyme digestion.",
      },
      {
        id: "bio-transport-animals-bm6-11",
        question: "A textbook shows a standard front-view diagram of the human heart (drawn as if facing the patient). Which two chambers appear on the right-hand side of the printed page?",
        options: [
          "Right atrium at the top and right ventricle at the bottom",
          "Left ventricle at the top and left atrium at the bottom",
          "Left atrium at the top and left ventricle at the bottom",
          "Right ventricle at the top and left atrium at the bottom",
        ],
        answerIndex: 2,
        explanation:
          "Anatomical heart diagrams are always drawn from the patient's perspective facing you, so the patient's left side (left atrium above, left ventricle below) appears on the viewer's right-hand side of the page. Labelling the viewer's right as 'right atrium / right ventricle' is one of the single most frequent diagram errors in IGCSE Biology.",
        guideRef: "Structure of the Heart",
        difficulty: "core",
        hints: [
          "Imagine holding the diagram up against your own chest facing outwards.",
          "Remember that atria are always the upper chambers and ventricles are always the lower chambers.",
        ],
        strategy: "Always invert left and right on anatomical heart diagrams; verify by checking which ventricle has the thicker wall.",
      },
      {
        id: "bio-transport-animals-bm6-12",
        question: "A student counts 15 pulse beats in 15 seconds while resting quietly. After 5 minutes of vigorous step-ups, they count 33 beats in 15 seconds. What is the percentage increase in their heart rate?",
        options: [
          "72%",
          "120%",
          "220%",
          "18%",
        ],
        answerIndex: 1,
        explanation:
          "Resting heart rate = 15 × 4 = 60 bpm; exercise heart rate = 33 × 4 = 132 bpm; increase = 132 − 60 = 72 bpm; percentage increase = (72 ÷ 60) × 100% = 120%. Common traps include quoting the raw bpm rise (72%), quoting the raw 15-second difference (18%), or computing 132 ÷ 60 × 100% = 220% without subtracting the original 100%.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "core",
        hints: [
          "Multiply each 15-second count by 4 to convert both readings to beats per minute.",
          "Find the increase in heart rate: exercise rate − resting rate.",
          "Percentage increase = (increase ÷ resting rate) × 100%.",
        ],
        strategy: "% increase = [(new − original) ÷ original] × 100%; always divide by the starting resting value.",
      },
      {
        id: "bio-transport-animals-bm6-13",
        question: "A heart-rate graph for an untrained student running for 5 minutes starts at 72 bpm, peaks at 168 bpm, and takes 8 minutes to return to 72 bpm after stopping. If the student trains aerobically for six months and repeats the exact same run, how will the new graph most likely differ?",
        options: [
          "It will start at a higher resting rate, peak higher during the run and take longer than 8 minutes to recover",
          "It will start at 72 bpm, stay completely flat during the run and drop below 40 bpm after stopping",
          "It will start at a lower resting rate, peak at 168 bpm and take more than 12 minutes to recover",
          "It will start at a lower resting rate, rise less steeply and return to resting rate in fewer than 8 minutes",
        ],
        answerIndex: 3,
        explanation:
          "Aerobic training strengthens the heart muscle and increases stroke volume, so the fitter student has a lower resting heart rate, needs a smaller heart-rate rise for the same workload, and clears CO₂ faster so recovery takes fewer than 8 minutes. A common misconception is expecting a trained athlete's heart to beat faster at rest because it is 'more powerful'.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "challenge",
        hints: [
          "How does a higher stroke volume affect resting heart rate?",
          "Compare recovery time after standard exercise in a fitter person versus an untrained person.",
        ],
        strategy: "Fitter heart → higher stroke volume → lower resting HR + faster recovery time.",
      },
      {
        id: "bio-transport-animals-bm6-14",
        question: "Extension (beyond 4BI1): A patient with angina is offered a coronary stent rather than bypass surgery. Which pair correctly states one advantage AND one limitation of a stent compared with bypass surgery?",
        options: [
          "Advantage: less invasive with faster recovery | Limitation: fatty plaques may re-form and narrow the artery again",
          "Advantage: permanently eliminates blood cholesterol | Limitation: requires grafting a vein taken from the leg",
          "Advantage: replaces the sino-atrial node permanently | Limitation: stops oxygenated blood entering the aorta",
          "Advantage: requires major open-chest surgery | Limitation: cannot restore blood flow through a narrowed vessel",
        ],
        answerIndex: 0,
        explanation:
          "Stent insertion (angioplasty) is minimally invasive and allows a quick recovery compared with major bypass surgery, but it does not cure the underlying atherosclerosis so plaques can re-form around or inside the treated vessel. Students often confuse the long surgical recovery of bypass surgery with stent placement, or assume a stent lowers blood cholesterol.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "challenge",
        hints: [
          "Compare how invasive threading a tiny mesh tube is versus opening the chest to graft a vessel.",
          "Does placing a metal mesh tube stop high cholesterol or smoking from causing new plaque growth?",
        ],
        strategy: "Stent = quick recovery, less invasive, risk of re-narrowing; Bypass = major surgery, long recovery, effective for multiple/severe blockages.",
      },
      {
        id: "bio-transport-animals-bm6-15",
        question: "During a heart attack, a blood clot completely blocks a branch of a coronary artery. What happens to the heart muscle cells supplied by that blocked branch?",
        options: [
          "They switch permanently to photosynthesis and continue contracting normally at rest",
          "Starved of oxygen, they respire anaerobically and then die, preventing effective pumping",
          "They absorb oxygen directly from blood inside the left ventricle so no damage occurs",
          "They divide rapidly into white blood cells to digest the clot from inside the muscle wall",
        ],
        answerIndex: 1,
        explanation:
          "When a clot cuts off coronary blood flow, the downstream myocardium receives no oxygen or glucose; cells switch briefly to anaerobic respiration and soon die, weakening or stopping the heart's pumping action. A common trap is assuming heart muscle cells can simply obtain oxygen directly from blood inside the heart chambers.",
        guideRef: "Coronary Heart Disease and Exercise",
        difficulty: "challenge",
        hints: [
          "Without oxygen delivery from the coronary artery, which type of respiration can muscle cells briefly attempt?",
          "Can continuously active cardiac muscle survive without aerobic respiration?",
        ],
        strategy: "Blocked coronary artery → no O₂ → anaerobic respiration → cardiac muscle death → impaired pumping.",
      },
      {
        id: "bio-transport-animals-bm6-16",
        question: "On a 12-hour flight, passengers are advised to flex their calves and walk down the aisle occasionally. Why does sitting completely still for many hours slow venous return from the legs?",
        options: [
          "The leg arteries stop recoiling elastically whenever the knees are bent",
          "Red blood cells lose their haemoglobin when leg muscles remain inactive",
          "Without skeletal muscle contractions squeezing leg veins, less low-pressure blood is pushed past the valves",
          "Sitting still closes the tricuspid valve permanently so no blood can enter the right atrium",
        ],
        answerIndex: 2,
        explanation:
          "Venous blood from the legs returns against gravity at very low pressure and relies heavily on surrounding skeletal muscles contracting to squeeze the thin-walled veins while pocket valves prevent backflow; prolonged immobility removes this muscle-pump assistance, causing blood to pool. Students often forget the role of skeletal muscles and assume heart pressure alone pushes venous blood all the way back from the feet.",
        guideRef: "Blood Vessels: Structure and Function",
        difficulty: "challenge",
        hints: [
          "What two mechanisms work together to move low-pressure blood up leg veins towards the heart?",
          "Which of those two mechanisms stops helping when leg muscles stay completely still?",
        ],
        strategy: "Venous return in limbs = skeletal muscle squeeze + one-way pocket valves.",
      },
      {
        id: "bio-transport-animals-bm6-17",
        question: "Extension (beyond 4BI1): Across a capillary bed, hydrostatic blood pressure pushes fluid out while the osmotic pull of retained plasma proteins draws water in. Why is there net outflow at the arterial end but net return of water at the venous end?",
        options: [
          "Hydrostatic pressure drops along the capillary, exceeding osmotic pull at the arterial end but falling below it at the venous end",
          "Hydrostatic pressure increases along the capillary as blood moves further away from the heart",
          "Plasma proteins leave the capillary at the arterial end and then diffuse back inside at the venous end",
          "Capillary walls are permeable only at the arterial end and become completely waterproof at the venous end",
        ],
        answerIndex: 0,
        explanation:
          "Because of resistance along the narrow capillary, hydrostatic blood pressure falls steadily from the arterial end to the venous end, whereas the osmotic pull of retained plasma proteins stays relatively steady; hydrostatic pressure wins at the arterial end (forcing fluid out), while osmotic pull wins at the venous end (drawing water back in). A common misconception is claiming blood pressure increases towards the vein.",
        guideRef: "Capillary Exchange (with Tissue Fluid Extension Context)",
        difficulty: "challenge",
        hints: [
          "Compare the two opposing forces: outward hydrostatic pressure vs inward osmotic pull.",
          "Which of those two forces falls significantly as blood travels from the arterial end to the venous end?",
        ],
        strategy: "Arterial end: hydrostatic > osmotic (outflow); Venous end: osmotic > hydrostatic (return).",
      },
      {
        id: "bio-transport-animals-bm6-18",
        question: "People who live permanently at high altitude, where oxygen concentration in the air is lower, develop more red blood cells per cm³ of blood than people living at sea level. How does this adaptation help their body cells?",
        options: [
          "Extra red blood cells widen the coronary arteries and prevent atherosclerotic plaques forming",
          "Extra red blood cells produce more antibodies to fight high-altitude respiratory infections",
          "Extra red blood cells release more fibrinogen so capillary walls become thicker at altitude",
          "Extra red blood cells provide more haemoglobin to bind and deliver enough oxygen for aerobic respiration",
        ],
        answerIndex: 3,
        explanation:
          "With less oxygen available in thin mountain air, producing more red blood cells increases the total haemoglobin concentration in the blood, allowing the blood to pick up and transport enough oxygen to sustain aerobic respiration in respiring tissues. A frequent misconception is linking higher red blood cell count to immunity or clotting rather than oxygen-carrying capacity.",
        guideRef: "Blood Components and Functions",
        difficulty: "challenge",
        hints: [
          "What key oxygen-binding protein is packed inside every red blood cell?",
          "If each breath supplies less oxygen, how does having more oxygen carriers per cm³ of blood compensate?",
        ],
        strategy: "More red blood cells → more haemoglobin → greater O₂-carrying capacity per unit volume of blood.",
      },
      {
        id: "bio-transport-animals-bm6-19",
        question: "Extension (beyond 4BI1): During light jogging, a student's cardiac cycle lasts 0.60 s and their left ventricle ejects a stroke volume of 80 cm³ on every beat. What is the student's cardiac output in dm³ per minute?",
        options: [
          "4.8 dm³ per minute",
          "0.8 dm³ per minute",
          "8.0 dm³ per minute",
          "48.0 dm³ per minute",
        ],
        answerIndex: 2,
        explanation:
          "First find heart rate: 60 s ÷ 0.60 s per beat = 100 beats per minute. Then calculate cardiac output: 100 bpm × 80 cm³ = 8000 cm³ per minute = 8.0 dm³ per minute. A classic trap is multiplying 0.60 × 80 (giving 48 or 4.8) instead of first dividing 60 by the cycle duration to obtain beats per minute.",
        guideRef: "The Cardiac Cycle and Valve Function",
        difficulty: "challenge",
        hints: [
          "Step 1: Convert a 0.60 s cardiac cycle into heart rate (beats per minute) using 60 ÷ 0.60.",
          "Step 2: Multiply heart rate by the stroke volume of 80 cm³.",
          "Step 3: Divide by 1000 to convert cm³ per minute into dm³ per minute.",
        ],
        strategy: "Two-step chain: cycle time → heart rate (60 ÷ T) → cardiac output (HR × SV ÷ 1000).",
      },
      {
        id: "bio-transport-animals-bm6-20",
        question: "Even during ventricular diastole, when the left ventricle is completely relaxed and the aortic semilunar valve is shut, blood continues to flow smoothly into body capillaries. What keeps blood moving forward during diastole?",
        options: [
          "Contraction of the left atrium pushing blood directly through the closed aortic valve",
          "Elastic recoil of the stretched aorta and large artery walls maintaining arterial pressure",
          "Pocket valves inside the aorta contracting rhythmically to push blood towards organs",
          "Osmotic pull of tissue fluid sucking whole blood rapidly out of the arterioles",
        ],
        answerIndex: 1,
        explanation:
          "During ventricular systole, high pressure stretches the elastic walls of the aorta and large arteries; during diastole, those stretched elastic walls recoil inwards, smoothing out pressure pulses and keeping blood flowing steadily onwards through the systemic circulation. Students often wrongly assume blood stops moving between heartbeats or credit pocket valves inside arteries.",
        guideRef: "Blood Vessels: Structure and Function",
        difficulty: "challenge",
        hints: [
          "The aortic semilunar valve is closed during diastole, so the heart itself is not pushing blood into the aorta right then.",
          "Recall how elastic fibres in large artery walls store energy during systole and release it during diastole.",
        ],
        strategy: "Systole stretches elastic arteries → diastole elastic recoil sustains continuous flow.",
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
