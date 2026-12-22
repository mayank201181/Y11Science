import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

// ── PAPER 1 EXTENSION (bm1-11 .. bm1-20) ── Nervous system, reflex arcs, eye structure
const p1Extra: MCQ[] = [
  {
    id: "bio-coordination-bm1-11",
    question:
      "Which pair of structures together form the human central nervous system (CNS)?",
    options: [
      "The brain and the spinal cord",
      "The brain and the sensory nerves",
      "The spinal cord and the motor nerves",
      "The sense organs and the spinal cord",
    ],
    answerIndex: 0,
    explanation:
      "The central nervous system (CNS) consists strictly of the brain and the spinal cord, where impulses are coordinated and decisions are made. A common misconception is including sensory or motor nerves in the CNS, but all nerves outside the brain and spinal cord belong to the peripheral nervous system.",
    difficulty: "warmup",
    hints: [
      "Think of the two main coordinating structures running along the midline of the body.",
      "Nerves branching out to limbs and sense organs belong to the peripheral nervous system.",
    ],
    strategy: "Separate CNS (coordinating centre) from PNS (connecting nerves)",
    guideRef: "The Human Nervous System",
  },
  {
    id: "bio-coordination-bm1-12",
    question:
      "Which part of a neurone consists of branched extensions that receive incoming signals from other cells?",
    options: [
      "The fatty myelin sheath",
      "The single long axon",
      "The synaptic cleft",
      "The branching dendrites",
    ],
    answerIndex: 3,
    explanation:
      "Dendrites are the branched extensions of a neurone that receive incoming signals and pass them towards the cell body. Students frequently confuse dendrites with the axon, which transmits electrical impulses away from the cell body towards the next neurone or effector.",
    difficulty: "warmup",
    hints: [
      "Distinguish the structures that receive signals from the long fibre that sends impulses away.",
      "Its name comes from the Greek word for 'tree', reflecting its branched shape.",
    ],
    strategy: "Match neurone anatomy to signal direction",
    guideRef: "The Human Nervous System",
  },
  {
    id: "bio-coordination-bm1-13",
    question:
      "Which two human sense organs both contain receptor cells that respond specifically to chemical stimuli?",
    options: [
      "The eyes and the ears",
      "The skin and the ears",
      "The nose and the tongue",
      "The skin and the eyes",
    ],
    answerIndex: 2,
    explanation:
      "Both the nose (detecting chemicals in the air for smell) and the tongue (detecting chemicals in food and drink for taste) contain chemoreceptors. A common trap is selecting the skin, whose receptors detect touch, pressure, temperature, and pain rather than chemicals.",
    difficulty: "warmup",
    hints: [
      "Think about which two senses rely on dissolved or airborne molecules binding to receptors.",
      "Recall the stimuli for all five main sense organs: light, sound, chemicals, and mechanical/thermal stimuli.",
    ],
    strategy: "Match sense organ to stimulus type",
    guideRef: "The Human Nervous System",
  },
  {
    id: "bio-coordination-bm1-14",
    question:
      "Both picking up a pencil (voluntary) and peristalsis in the gut (involuntary) are coordinated by the nervous system. How do these two types of action differ?",
    options: [
      "Voluntary actions use motor neurones only, whereas involuntary actions use sensory neurones only",
      "Voluntary actions involve conscious decisions by the brain, whereas involuntary actions occur automatically",
      "Voluntary actions use hormones in the blood, whereas involuntary actions use electrical impulses only",
      "Voluntary actions act only on glands as effectors, whereas involuntary actions act only on skeletal muscles",
    ],
    answerIndex: 1,
    explanation:
      "Voluntary and involuntary nervous responses both use the same neurone types, but voluntary actions are consciously decided by the brain while involuntary actions (such as reflexes, heartbeat regulation, and peristalsis) happen automatically without conscious control. Students often wrongly assume involuntary actions cannot use motor neurones or effectors.",
    difficulty: "core",
    hints: [
      "Ask whether both types of action still rely on sensory, relay, and motor neurones.",
      "Focus on the role of conscious thought in deciding whether to carry out the action.",
    ],
    strategy: "Contrast control level rather than neurone type",
    guideRef: "The Human Nervous System",
  },
  {
    id: "bio-coordination-bm1-15",
    question:
      "When a cook accidentally touches a hot frying pan, their hand pulls away before they consciously feel pain. Why does the movement happen before the sensation of pain?",
    options: [
      "Pain receptors in the skin respond much more slowly than heat receptors when heated",
      "Motor neurones transmit electrical impulses faster than sensory neurones carry signals",
      "The brain suppresses the feeling of pain until the arm muscles have finished relaxing",
      "The spinal relay neurone triggers the motor neurone before impulses reach the conscious brain",
    ],
    answerIndex: 3,
    explanation:
      "In a withdrawal reflex, the sensory impulse reaches a relay neurone in the spinal cord, which immediately synapses with a motor neurone to contract the biceps muscle. A separate impulse travels up to the brain so you feel pain afterwards. A frequent trap is claiming motor neurones conduct faster than sensory neurones, when the true reason is the shorter spinal pathway.",
    difficulty: "core",
    hints: [
      "Trace where the withdrawal reflex arc is coordinated versus where pain is consciously felt.",
      "Which organ receives the impulse first: the spinal cord or the conscious brain?",
    ],
    strategy: "Trace the spinal arc and brain pathway in parallel",
    guideRef: "Reflex Arcs",
  },
  {
    id: "bio-coordination-bm1-16",
    question:
      "What are the two main functions of the dark, pigmented choroid layer located behind the retina?",
    options: [
      "Supplying blood to the eye and absorbing stray light to prevent internal reflection",
      "Refracting incoming light rays and changing the shape of the flexible lens",
      "Detecting colour in bright light and transmitting electrical impulses to the brain",
      "Protecting the front surface of the eye and keeping the cornea moist with tears",
    ],
    answerIndex: 0,
    explanation:
      "The choroid is richly supplied with blood vessels to nourish the eye and contains dark pigment that absorbs stray light, preventing internal reflection that would blur the image. Students often mix up the choroid with the sclera (tough white protective coat) or the retina (light-sensitive layer containing rods and cones).",
    difficulty: "core",
    hints: [
      "Why is the inside of a camera painted matte black, and what living tissue needs oxygen and glucose?",
      "Eliminate structures at the front of the eye such as the cornea and conjunctiva.",
    ],
    strategy: "Link dark pigmentation and blood vessels to eye structure",
    guideRef: "The Eye and Pupil Reflex",
  },
  {
    id: "bio-coordination-bm1-17",
    question:
      "Why does focusing an image directly onto the fovea (yellow spot) produce the sharpest, most detailed vision?",
    options: [
      "The fovea contains the thickest layer of sclera to reflect light evenly across the eye",
      "The fovea has a high density of rod cells that respond rapidly to dim black-and-white light",
      "The fovea is densely packed with cone cells positioned directly behind the centre of the lens",
      "The fovea is where the optic nerve leaves the eye, giving the shortest route to the brain",
    ],
    answerIndex: 2,
    explanation:
      "The fovea is a small pit directly behind the lens that is densely packed with cone cells, providing sharp, high-detail colour vision in bright light. A common exam trap is confusing the fovea with the blind spot (where the optic nerve exits and no photoreceptors exist) or linking it to rod cells instead of cones.",
    difficulty: "core",
    hints: [
      "Which photoreceptor type provides detailed colour vision rather than dim-light vision?",
      "Where is the fovea positioned relative to the lens and the optic disc?",
    ],
    strategy: "Distinguish fovea (packed cones) from blind spot (no receptors)",
    guideRef: "The Eye and Pupil Reflex",
  },
  {
    id: "bio-coordination-bm1-18",
    question:
      "Why is an object invisible if light reflected from it falls directly onto the blind spot (optic disc) of the retina?",
    options: [
      "The choroid layer is absent behind the optic disc, causing light to bounce away",
      "The iris casts a permanent shadow over the optic disc regardless of pupil diameter",
      "The optic disc contains only rod cells, which cannot function in normal daylight",
      "The optic nerve exits the retina there, leaving no rod or cone receptor cells present",
    ],
    answerIndex: 3,
    explanation:
      "At the blind spot (optic disc), bundles of nerve fibres leave the retina to form the optic nerve, so there are no rod or cone photoreceptor cells to detect light and generate impulses. Students sometimes mistakenly think the blind spot contains damaged receptors or is blocked by the iris.",
    difficulty: "core",
    hints: [
      "What structure must pass out through the back of the eyeball to carry signals to the brain?",
      "Can an electrical impulse be generated if no photoreceptor cells are present at that spot?",
    ],
    strategy: "Connect missing photoreceptors to the optic nerve exit point",
    guideRef: "The Eye and Pupil Reflex",
  },
  {
    id: "bio-coordination-bm1-19",
    question:
      "A goalkeeper looks up from the ball at their feet to watch a striker at the far end of the pitch. Which sequence of changes occurs during accommodation for this distant object?",
    options: [
      "Ciliary muscles relax, suspensory ligaments become taut, and the lens is pulled thin and flat",
      "Ciliary muscles contract, suspensory ligaments go slack, and the lens becomes fat and curved",
      "Ciliary muscles relax, suspensory ligaments go slack, and the lens becomes fat and curved",
      "Ciliary muscles contract, suspensory ligaments become taut, and the lens is pulled thin and flat",
    ],
    answerIndex: 0,
    explanation:
      "To focus on a distant object, light rays entering the eye are nearly parallel and require less refraction. The ciliary muscles relax (widening the ring), pulling the suspensory ligaments taut, which stretches the elastic lens into a thinner, flatter shape. A classic trap is assuming muscles contract to pull the ligaments tight, when relaxing the ciliary ring actually increases ligament tension.",
    difficulty: "challenge",
    hints: [
      "Light rays from a distant object need LESS bending (refraction) than rays from a near object.",
      "Remember that the ciliary muscle forms a ring around the lens: relaxing it widens the ring.",
      "A wider ciliary ring pulls the suspensory ligaments tight, flattening the lens.",
    ],
    strategy: "Derive the mechanical chain: distant → less refraction → thin lens → taut ligaments → relaxed ciliary muscles",
    guideRef: "The Eye and Pupil Reflex",
  },
  {
    id: "bio-coordination-bm1-20",
    question:
      "A neurotoxin binds permanently to receptor proteins on the post-synaptic membrane without activating them. What is the immediate effect when an electrical impulse reaches the pre-synaptic knob?",
    options: [
      "Electrical ions jump directly across the synaptic cleft and stimulate the next neurone normally",
      "Neurotransmitter is released and diffuses across the cleft, but cannot trigger a new impulse",
      "Neurotransmitter diffuses backwards into the pre-synaptic knob and reverses the original impulse",
      "The myelin sheath expands across the synaptic cleft to replace the blocked receptor proteins",
    ],
    answerIndex: 1,
    explanation:
      "When an impulse arrives at the pre-synaptic knob, neurotransmitter is still released and diffuses across the synaptic cleft, but because the toxin occupies the post-synaptic receptors, the neurotransmitter cannot bind and no new electrical impulse is triggered. Students often fall for the trap that electrical impulses can jump directly across the gap when chemical binding fails.",
    difficulty: "challenge",
    hints: [
      "Does blocking post-synaptic receptors stop events occurring on the pre-synaptic side?",
      "What must bind to post-synaptic receptors in order to initiate a fresh electrical impulse?",
    ],
    strategy: "Trace each step of synaptic transmission to locate the blockage",
    guideRef: "Reflex Arcs",
  },
];

// ── PAPER 2 EXTENSION (bm2-11 .. bm2-20) ── Pupil reflex, eye, adrenaline, blood glucose
const p2Extra: MCQ[] = [
  {
    id: "bio-coordination-bm2-11",
    question:
      "A cinema-goer walks out of a dark theatre into bright midday sunlight. How do the antagonistic muscles of the iris respond to protect the retina?",
    options: [
      "Radial muscles contract and circular muscles relax, making the pupil dilate",
      "Both circular and radial muscles contract together, making the pupil constrict",
      "Circular muscles relax and radial muscles relax, keeping the pupil unchanged",
      "Circular muscles contract and radial muscles relax, making the pupil constrict",
    ],
    answerIndex: 3,
    explanation:
      "In bright light, the circular muscles of the iris contract while the radial muscles relax, constricting the pupil so less intense light enters and the retina is protected from damage. A common trap is confusing bright-light constriction with dim-light dilation, where radial muscles contract instead.",
    difficulty: "warmup",
    hints: [
      "In bright sunlight, should the pupil become smaller (constrict) or larger (dilate)?",
      "Antagonistic muscle pairs always work in opposition: when one set contracts, the other relaxes.",
    ],
    strategy: "Circular = constrict (both start with C) in bright light",
    guideRef: "The Eye and Pupil Reflex",
  },
  {
    id: "bio-coordination-bm2-12",
    question:
      "When walking in a garden at twilight, a student can still see the outlines of flowers clearly, but their bright red and blue petals appear grey. Which statement best explains this?",
    options: [
      "Rod cells work in dim light to give black-and-white vision, while cone cells need bright light for colour",
      "Cone cells switch to black-and-white mode in dim light, while rod cells detect colour only in bright light",
      "The cornea stops refracting coloured wavelengths of light once the pupil dilates in dim light",
      "The dark pigment in the choroid absorbs all coloured light before it can reach the retina at twilight",
    ],
    answerIndex: 0,
    explanation:
      "Rod cells are sensitive to dim light and provide monochromatic (black-and-white) vision, whereas cone cells require bright light intensity to function and detect colour. Students frequently reverse the roles of rods and cones; remember 'Cones = Colour'.",
    difficulty: "warmup",
    hints: [
      "Recall the two types of photoreceptor cells found in the retina.",
      "Use the memory hook: 'Cones' detect 'Colour', and require higher light intensity.",
    ],
    strategy: "Link Cones → Colour/bright light; Rods → black-and-white/dim light",
    guideRef: "The Eye and Pupil Reflex",
  },
  {
    id: "bio-coordination-bm2-13",
    question:
      "Which thin, transparent protective membrane covers the very front of the eye and is kept moist by tear fluid?",
    options: [
      "The tough white sclera",
      "The thin conjunctiva",
      "The elastic lens",
      "The dark choroid",
    ],
    answerIndex: 1,
    explanation:
      "The conjunctiva is the thin, transparent protective membrane covering the front surface of the eye, kept moist by tear fluid. Students often confuse it with the sclera (the tough white outer coat around the eyeball) or the choroid (the pigmented vascular layer behind the retina).",
    difficulty: "warmup",
    hints: [
      "Think of the membrane that becomes inflamed during 'conjunctivitis'.",
      "It is a thin surface covering rather than the tough white outer wall of the eyeball.",
    ],
    strategy: "Match front-of-eye layers: conjunctiva (thin moist membrane) vs sclera (tough white coat)",
    guideRef: "The Eye and Pupil Reflex",
  },
  {
    id: "bio-coordination-bm2-14",
    question:
      "Which statement accurately describes how endocrine glands deliver hormones to their target organs?",
    options: [
      "They pump hormones along hollow ducts directly into the digestive tract",
      "They transmit hormones as electrical impulses along myelinated motor neurones",
      "They secrete chemical messengers directly into the bloodstream to reach target organs",
      "They diffuse hormones across tiny synaptic clefts straight onto muscle fibres",
    ],
    answerIndex: 2,
    explanation:
      "Endocrine glands secrete hormones (chemical messengers) directly into the blood, which transports them around the body to specific target organs that respond. A common misconception is confusing endocrine glands with exocrine glands that use ducts, or mixing up hormones with neurotransmitters crossing synapses.",
    difficulty: "warmup",
    hints: [
      "By which transport fluid do insulin, glucagon, and adrenaline travel around the body?",
      "Eliminate answers that describe nervous transmission or digestive ducts.",
    ],
    strategy: "Endocrine = chemical messengers secreted directly into blood",
    guideRef: "Hormonal Control and Blood Glucose Regulation",
  },
  {
    id: "bio-coordination-bm2-15",
    question:
      "What is the biological term for the process stimulated by insulin in which liver and muscle cells convert excess blood glucose into stored glycogen?",
    options: [
      "Glycogenesis",
      "Glycogenolysis",
      "Ultrafiltration",
      "Osmoregulation",
    ],
    answerIndex: 0,
    explanation:
      "Glycogenesis ('glycogen-making') is the conversion of glucose into glycogen in liver and muscle cells under the action of insulin when blood glucose is high. Students very commonly confuse glycogenesis with glycogenolysis ('glycogen-splitting'), which is the reverse breakdown triggered by glucagon or adrenaline.",
    difficulty: "core",
    hints: [
      "Break down the word endings: '-genesis' means creation/synthesis, while '-lysis' means splitting.",
      "Insulin promotes the STORAGE of glucose as glycogen.",
    ],
    strategy: "Decode Greek roots: genesis = making, lysis = breaking",
    guideRef: "Hormonal Control and Blood Glucose Regulation",
  },
  {
    id: "bio-coordination-bm2-16",
    question:
      "How does the underlying cause of Type 2 diabetes differ from that of Type 1 diabetes?",
    options: [
      "In Type 2 diabetes, the liver permanently loses all ability to store glucose as glycogen",
      "In Type 2 diabetes, the adrenal glands stop secreting adrenaline during physical exercise",
      "In Type 2 diabetes, the pancreas secretes excess glucagon that destroys insulin in the blood",
      "In Type 2 diabetes, body cells become less responsive to insulin rather than the pancreas making none",
    ],
    answerIndex: 3,
    explanation:
      "In Type 1 diabetes, the pancreas cannot produce insulin at all, whereas in Type 2 diabetes the pancreas may still produce insulin but body cells become less responsive (resistant) to it. A common mistake is thinking Type 2 diabetes is caused by excess glucagon destroying insulin or by complete liver failure.",
    difficulty: "core",
    hints: [
      "Compare whether the fault lies in insulin production (pancreas) or insulin sensitivity (target cells).",
      "Recall why Type 1 always requires insulin injections, whereas Type 2 starts with poor cell response.",
    ],
    strategy: "Type 1 = no insulin produced; Type 2 = cells less responsive to insulin",
    guideRef: "Hormonal Control and Blood Glucose Regulation",
  },
  {
    id: "bio-coordination-bm2-17",
    question:
      "During an unexpected emergency, adrenaline dilates the pupils and diverts blood flow towards skeletal muscles. How do these two responses aid survival?",
    options: [
      "More light is blocked from the retina, while extra blood speeds up food digestion in the gut",
      "More light enters the eyes to improve threat detection, while extra oxygen and glucose reach muscles",
      "The lens flattens permanently for distant vision, while blood cools the muscles by vasodilation",
      "Cone cells convert into rod cells for night vision, while skeletal muscles convert glucose to glycogen",
    ],
    answerIndex: 1,
    explanation:
      "Dilated pupils admit more light so visual awareness of danger improves, while diverting blood towards skeletal muscles supplies more oxygen and glucose for rapid aerobic respiration during 'fight or flight'. A frequent trap is claiming adrenaline boosts digestion or glycogen storage, when it actually suppresses digestion and promotes glycogen breakdown.",
    difficulty: "core",
    hints: [
      "Think about what active leg and arm muscles urgently require to contract forcefully.",
      "Does a dilated pupil admit more light or block light?",
    ],
    strategy: "Link every adrenaline effect directly to immediate physical action",
    guideRef: "Hormonal Control and Blood Glucose Regulation",
  },
  {
    id: "bio-coordination-bm2-18",
    question:
      "Two hours after eating a pasta meal, a healthy student's blood glucose has returned to its normal set point. What happens to insulin secretion at this point, and why?",
    options: [
      "Insulin secretion falls so blood glucose does not continue dropping below the normal set point",
      "Insulin secretion stays at its peak to make sure every last glucose molecule leaves the blood",
      "Insulin secretion stops permanently until adrenaline stimulates the pancreas to make more",
      "Insulin secretion increases further so the liver can start converting glycogen back to glucose",
    ],
    answerIndex: 0,
    explanation:
      "Blood glucose regulation operates by negative feedback: once insulin lowers blood glucose back to the normal level, the pancreas detects the fall and secretes less insulin, preventing blood glucose from dropping dangerously low. A common misconception is thinking insulin keeps being released at maximum rate until all blood glucose is removed.",
    difficulty: "core",
    hints: [
      "Remember the defining feature of negative feedback: the corrective response switches off once normal levels return.",
      "What would happen to brain cells if blood glucose kept falling past the normal level?",
    ],
    strategy: "Complete the negative feedback loop: restoration reduces the corrective hormone",
    guideRef: "Hormonal Control and Blood Glucose Regulation",
  },
  {
    id: "bio-coordination-bm2-19",
    question:
      "Two volunteers drink identical glucose solutions. After 120 minutes, Volunteer X's blood glucose returns from 7.4 to 4.8 mmol/dm³, while Volunteer Y's stays at 13.8 mmol/dm³ with glucose in their urine. What best explains Volunteer Y's results?",
    options: [
      "Volunteer Y secreted excessive insulin, causing the liver to release stored glycogen into the blood",
      "Volunteer Y's kidneys actively secreted extra glucose into the blood instead of filtering it out",
      "Volunteer Y lacks sufficient insulin or cell responsiveness, so blood glucose stays high and spills into urine",
      "Volunteer Y's digestive tract absorbed glucose too slowly, leaving none available for cell respiration",
    ],
    answerIndex: 2,
    explanation:
      "In Volunteer Y (consistent with diabetes), lack of insulin or reduced cellular responsiveness prevents glucose uptake and conversion to glycogen, keeping blood glucose elevated long after the drink; filtrate glucose then overwhelms kidney reabsorption and appears in urine. A classic trap is confusing high blood glucose with excess insulin, when insulin lowers blood glucose.",
    difficulty: "challenge",
    hints: [
      "Compare Volunteer Y's prolonged high blood glucose (13.8 mmol/dm³) with the normal return seen in Volunteer X.",
      "Which hormone is responsible for clearing absorbed glucose from the bloodstream?",
    ],
    strategy: "Interpret glucose-tolerance data through insulin action and kidney threshold",
    guideRef: "Hormonal Control and Blood Glucose Regulation",
  },
  {
    id: "bio-coordination-bm2-20",
    question:
      "An optician applies eye drops that temporarily prevent the circular muscles of the iris from contracting. What will happen if a bright torch is then shone into the patient's eye?",
    options: [
      "The pupil will constrict twice as fast because the radial muscles take over constriction",
      "The ciliary muscles will contract instead to close the pupil and protect the retina",
      "The lens will become cloudy so bright light cannot pass through the cornea",
      "The pupil will fail to constrict and stay wide, allowing excess bright light to hit the retina",
    ],
    answerIndex: 3,
    explanation:
      "Bright-light pupil constriction relies on the circular iris muscles contracting to narrow the pupil. If those muscles cannot contract, the pupil remains dilated even in bright light, letting excessive light strike the retina. Students often mistakenly think radial muscles can constrict the pupil or that ciliary muscles control pupil size (ciliary muscles adjust lens shape, not the iris).",
    difficulty: "challenge",
    hints: [
      "Which iris muscle set causes the pupil to constrict in bright light?",
      "Keep iris muscles (pupil size) separate from ciliary muscles (lens focusing).",
    ],
    strategy: "Predict loss-of-function outcome from antagonistic muscle roles",
    guideRef: "The Eye and Pupil Reflex",
  },
];

// ── PAPER 3 EXTENSION (bm3-11 .. bm3-20) ── Homeostasis and temperature control
const p3Extra: MCQ[] = [
  {
    id: "bio-coordination-bm3-11",
    question:
      "When a person walks out into freezing winter wind, how do skin hair erector muscles respond to help conserve body heat?",
    options: [
      "Erector muscles relax so body hairs lie flat and release trapped air",
      "Erector muscles contract rapidly to generate heat through shivering",
      "Erector muscles contract so body hairs stand on end and trap an insulating air layer",
      "Erector muscles block sweat pores by squeezing blood vessels shut near the surface",
    ],
    answerIndex: 2,
    explanation:
      "When the body is too cold, hair erector muscles contract, pulling body hairs upright to trap a thicker layer of still air that insulates the skin and reduces heat loss. A frequent misconception is confusing erector muscle contraction with shivering, which involves rapid contractions of skeletal muscles rather than tiny hair muscles.",
    difficulty: "warmup",
    hints: [
      "Still air is a poor conductor of heat — how can hairs hold more air close to the skin?",
      "Do muscles pull by contracting or by relaxing?",
    ],
    strategy: "Cold → erector muscles contract → hairs upright → trapped insulating air",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-12",
    question:
      "When the body becomes too hot on a summer afternoon, what happens to the hair erector muscles and the air layer next to the skin?",
    options: [
      "Erector muscles relax, hairs lie flat, and the insulating layer of trapped air is reduced",
      "Erector muscles contract, hairs stand upright, and more heat escapes through the hair shafts",
      "Erector muscles relax, hairs stand upright, and sweat evaporates faster from the hair tips",
      "Erector muscles contract, hairs lie flat, and skin blood vessels widen beneath the follicles",
    ],
    answerIndex: 0,
    explanation:
      "When too hot, hair erector muscles relax so body hairs lie flat against the skin, reducing the thickness of the trapped insulating air layer and allowing heat to escape more easily. Students sometimes wrongly assume muscles contract to push hairs flat, forgetting that hairs stand up on contraction and flatten on relaxation.",
    difficulty: "warmup",
    hints: [
      "To lose heat more easily, do you want a thicker or thinner insulating air layer?",
      "If contracting erector muscles pulls hairs upright, what does relaxing them do?",
    ],
    strategy: "Hot → erector muscles relax → flat hairs → less insulation",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-13",
    question:
      "How does vasoconstriction in the skin help restore normal body temperature when a person becomes too cold?",
    options: [
      "Blood vessels near the skin surface widen so warm blood radiates heat back into muscles",
      "Blood vessels deep inside the liver narrow so more warm blood is forced to the skin",
      "Sweat glands constrict their ducts so warm water is reabsorbed directly into capillaries",
      "Blood vessels near the skin surface narrow so less warm blood flows near the surface, reducing heat loss",
    ],
    answerIndex: 3,
    explanation:
      "During vasoconstriction, blood vessels (arterioles) supplying the skin surface narrow, reducing blood flow near the surface so less thermal energy is lost to the cold surroundings by radiation and conduction. A common trap is reversing vasoconstriction and vasodilation — remember 'constrict' means narrow.",
    difficulty: "warmup",
    hints: [
      "Look at the word root: 'constrict' means to become narrower.",
      "If less warm blood reaches the surface of the skin, does heat loss increase or decrease?",
    ],
    strategy: "Cold → VasoCONSTRICTION → narrower surface vessels → less blood at surface → less heat lost",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-14",
    question:
      "In an exam answer, a student writes: 'During vasodilation, capillaries move closer to the skin surface to lose more heat.' Which statement correctly fixes this biological misconception?",
    options: [
      "Capillaries actually move deeper into the skin so they can absorb more heat from muscles",
      "Blood vessels stay in fixed positions; arterioles near the skin surface widen so more blood flows there",
      "Capillaries stay still, while veins directly under the epidermis open pores to release warm plasma",
      "Blood vessels stay in fixed positions; arterioles near the skin surface narrow to speed up blood flow",
    ],
    answerIndex: 1,
    explanation:
      "Blood vessels are anchored in tissue and NEVER physically migrate towards or away from the skin surface. Instead, smooth muscle in the walls of arterioles near the skin relaxes so the vessels widen (dilate), allowing a greater volume of warm blood to flow near the surface. Writing 'vessels move to the surface' is one of the most common mark-losing errors in IGCSE Biology.",
    difficulty: "core",
    hints: [
      "Can blood vessels physically crawl up and down through the layers of skin?",
      "Focus on changes in vessel diameter (width) and blood flow volume instead.",
    ],
    strategy: "Eliminate the 'moving capillaries' trap: vessels change diameter, never position",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-15",
    question:
      "Why do the rapid, involuntary muscle contractions of shivering raise body temperature when a person is cold?",
    options: [
      "Muscle contractions require increased cellular respiration, which releases thermal energy",
      "Shivering forces blood vessels in the skin to dilate and draw warmth from the surrounding air",
      "Shivering squeezes sweat back into sweat glands, releasing latent heat of vaporisation",
      "Muscle fibres rub against skin hairs, generating enough static electricity to heat the blood",
    ],
    answerIndex: 0,
    explanation:
      "Shivering involves rapid involuntary contractions of skeletal muscles, which demand extra energy from respiration; thermal energy released by respiration warms the surrounding blood and tissues. Students often lose marks by saying shivering warms the body through 'friction between bones or skin' rather than increased respiration.",
    difficulty: "core",
    hints: [
      "Which chemical process inside muscle cells provides energy for contraction and also releases heat?",
      "Think of biology (respiration) rather than mechanical rubbing.",
    ],
    strategy: "Link shivering directly to muscle contraction → higher respiration → heat released",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-16",
    question:
      "Alongside shivering, vasoconstriction, and upright body hairs, which additional internal change occurs when core body temperature falls below 37 °C?",
    options: [
      "Sweat glands increase secretion to coat the skin in a warm liquid layer",
      "Insulin secretion rises sharply to stop cells respiring blood glucose",
      "Metabolic rate increases so chemical reactions release more internal heat",
      "The hypothalamus lowers its set point to match the cooler surrounding air",
    ],
    answerIndex: 2,
    explanation:
      "When the body is too cold, metabolic rate increases so cellular respiration proceeds faster and releases more heat internally to help restore the 37 °C set point. A common trap is thinking the hypothalamus adjusts its set point downwards in cold weather, when homeostasis works to keep core temperature constant around 37 °C.",
    difficulty: "core",
    hints: [
      "Homeostasis maintains a fixed core set point of ~37 °C rather than changing it.",
      "How can cells across the body generate extra internal heat without moving limbs?",
    ],
    strategy: "Check all four cold responses: shivering, vasoconstriction, hairs upright, higher metabolic rate",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-17",
    question:
      "A cyclist trains at 34 °C in very humid coastal air and overheats far more rapidly than at 34 °C in dry desert air, even though they sweat heavily in both conditions. Why?",
    options: [
      "Humid air blocks the hypothalamus from detecting that blood temperature has exceeded 37 °C",
      "High humidity stops sweat glands from secreting water onto the surface of the skin",
      "Humid air causes immediate vasoconstriction of skin arterioles despite high body temperature",
      "High humidity reduces sweat evaporation, so far less latent heat is removed from the skin",
    ],
    answerIndex: 3,
    explanation:
      "Sweating cools the body only when the water evaporates from the skin surface, absorbing latent heat of vaporisation. In very humid air, the air is already close to saturation with water vapour, so sweat evaporates slowly (or drips off) and removes much less heat. Students often forget that secreting sweat does not cool the body unless evaporation occurs.",
    difficulty: "core",
    hints: [
      "What physical change of state must happen to sweat on the skin for cooling to take place?",
      "How does air already full of water vapour affect the rate of evaporation?",
    ],
    strategy: "No evaporation = no latent heat removal",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-18",
    question:
      "When vasodilation brings more warm blood near the skin surface in a cool room, by which physical processes is heat transferred from the skin to the environment?",
    options: [
      "Photosynthesis and active transport across the epidermis",
      "Radiation and conduction from the warm skin to the cooler surroundings",
      "Condensation and freezing of water vapour onto the skin hairs",
      "Osmosis and ultrafiltration through the capillary walls",
    ],
    answerIndex: 1,
    explanation:
      "Vasodilation increases warm blood flow close to the skin surface, raising skin surface temperature so more thermal energy is transferred to the cooler environment by radiation and conduction. A common trap is picking biological transport processes like osmosis or active transport, which move substances rather than transferring thermal energy.",
    difficulty: "core",
    hints: [
      "Look for physical methods of heat transfer rather than biological transport mechanisms.",
      "Warm objects emit infrared energy and pass heat by direct contact with cooler air.",
    ],
    strategy: "Vasodilation → more warm blood near surface → heat loss by radiation and conduction",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-19",
    question:
      "A hiker waits in 0 °C snow for 20 minutes. Their finger skin temperature drops to 16 °C while their core body temperature remains at 36.9 °C. Which homeostatic response best explains this contrast?",
    options: [
      "Vasodilation sent extra warm blood into the fingers so heat could radiate safely away",
      "Sweat glands stopped working in the torso while continuing to cool the fingers rapidly",
      "Hair erector muscles relaxed on the fingers while contracting only across the chest and head",
      "Vasoconstriction reduced warm blood flow to the skin, conserving heat inside the body core",
    ],
    answerIndex: 3,
    explanation:
      "Vasoconstriction narrows arterioles supplying the skin and extremities, restricting warm blood near the cold surface. As a result, skin temperature falls significantly while warm blood is retained deeper in the body to protect the vital 37 °C core temperature. Students often think a drop in skin temperature means thermoregulation has failed, when it is actually evidence that vasoconstriction is working.",
    difficulty: "challenge",
    hints: [
      "Which temperature is homeostasis primarily trying to keep at ~37 °C: fingertips or the internal core?",
      "What happens to finger skin temperature when warm blood flow to the surface is reduced?",
    ],
    strategy: "Separate core temperature protection from peripheral skin cooling",
    guideRef: "Homeostasis: Temperature Control",
  },
  {
    id: "bio-coordination-bm3-20",
    question:
      "During a hot race, a dehydrated runner stops sweating and their core temperature climbs rapidly towards 41 °C. Why is this rise especially dangerous for body cells?",
    options: [
      "Without evaporative cooling, heat builds up and body enzymes begin to denature above their 37 °C optimum",
      "Without sweating, the blood becomes too dilute and body cells burst from rapid osmotic water entry",
      "Above 37 °C, enzyme molecules gain too little kinetic energy to collide with substrate molecules",
      "Stopping sweat triggers immediate shivering, which uses up all remaining oxygen in the lungs",
    ],
    answerIndex: 0,
    explanation:
      "Human enzymes have an optimum temperature near 37 °C; without evaporative cooling from sweating, metabolic heat accumulates and rising temperature denatures enzymes, disrupting vital metabolic reactions. A frequent misconception is confusing high-temperature denaturation with low-temperature loss of kinetic energy, or thinking dehydration makes blood too dilute.",
    difficulty: "challenge",
    hints: [
      "What happens to the 3-D active site of enzyme proteins significantly above 37 °C?",
      "Eliminate options that confuse dehydration with dilute blood or cold responses.",
    ],
    strategy: "Link failed cooling → temperature > 37 °C → enzyme denaturation",
    guideRef: "Homeostasis: Temperature Control",
  },
];

// ── PAPER 4 EXTENSION (bm4-11 .. bm4-20) ── Plant tropisms, auxin, nervous vs hormonal
const p4Extra: MCQ[] = [
  {
    id: "bio-coordination-bm4-11",
    question:
      "Commercial plant growers dip the cut base of a stem cutting into rooting powder containing synthetic auxin. What is the purpose of this treatment?",
    options: [
      "To kill broad-leaved weeds growing around the stem cutting in the soil",
      "To stimulate rapid growth of new roots so the cutting establishes as a clone",
      "To stop the shoot tip bending towards greenhouse lamps during daylight",
      "To prevent water evaporating through the stomata of the cut stem leaves",
    ],
    answerIndex: 1,
    explanation:
      "Rooting powder contains synthetic auxin that stimulates the rapid growth of new (adventitious) roots from the cut end of a stem cutting, enabling growers to clone desirable plants quickly. A common trap is mixing up rooting powder with the other commercial use of synthetic auxins — selective weedkillers.",
    difficulty: "warmup",
    hints: [
      "Focus on the name 'rooting powder' and the horticultural practice of taking stem cuttings.",
      "Keep the two commercial auxin uses separate: cloning cuttings vs killing broad-leaved weeds.",
    ],
    strategy: "Match synthetic auxin application to its specific horticultural goal",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-12",
    question:
      "A seedling is grown in a clear glass jar so bright light shines onto its roots from the left side only. How do the roots respond to this directional light?",
    options: [
      "They grow horizontally towards the light (positive phototropism)",
      "They grow straight upward against gravity (negative gravitropism)",
      "They stop growing completely because roots cannot produce or respond to auxin",
      "They grow away from the light source (negative phototropism)",
    ],
    answerIndex: 3,
    explanation:
      "Roots are negatively phototropic, meaning they grow away from directional light (helping keep them buried in soil where water and minerals are found). A common student trap is assuming all parts of a plant are positively phototropic, whereas shoots are positively phototropic and roots are negatively phototropic.",
    difficulty: "warmup",
    hints: [
      "Think about where roots need to be located to absorb water and mineral ions effectively.",
      "What does 'negative' mean in a tropism name: towards or away from the stimulus?",
    ],
    strategy: "Shoots = + phototropic / - gravitropic; Roots = - phototropic / + gravitropic",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-13",
    question:
      "Although a hormone such as insulin circulates throughout the entire bloodstream, it only alters the activity of specific organs like the liver and muscles. Why?",
    options: [
      "Only target organs possess specific receptors that respond to that particular hormone",
      "Blood vessels carrying hormones branch exclusively to target organs and bypass all other tissues",
      "Hormones travel inside myelinated neurones that terminate only on their target organ",
      "Non-target organs pump hormones out into the air before they can cross capillary walls",
    ],
    answerIndex: 0,
    explanation:
      "Hormones travel everywhere in the bloodstream, but only target organs carrying specific receptors for a given hormone respond to it. Students often wrongly assume the circulatory system routes each hormone down dedicated blood vessels only to its target organ.",
    difficulty: "warmup",
    hints: [
      "Does blood containing insulin flow past all organs, or only the liver?",
      "What molecular feature allows one organ to detect a chemical messenger while another ignores it?",
    ],
    strategy: "Hormonal specificity comes from target-organ receptors, not separate blood routes",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-14",
    question:
      "A potted seedling is laid horizontally in a completely dark cupboard. After 24 hours, its shoot bends upward. How does auxin cause this negative gravitropism?",
    options: [
      "Auxin collects on the upper side of the shoot and promotes greater cell elongation there",
      "Auxin collects on the lower side of the shoot and inhibits cell elongation on that side",
      "Auxin collects on the lower side of the shoot and promotes greater cell elongation there",
      "Auxin disappears from the shoot tip in darkness so gravity pulls the tip upward",
    ],
    answerIndex: 2,
    explanation:
      "In a horizontal shoot, gravity causes auxin to accumulate on the lower side. Because auxin promotes cell elongation in shoots, cells on the lower side elongate faster than those on the upper side, pushing the shoot to curve upward (negative gravitropism). A classic trap is applying the root rule (high auxin inhibits elongation) to a shoot.",
    difficulty: "core",
    hints: [
      "First ask which side of a horizontal organ gravity causes auxin to accumulate on.",
      "Next ask whether high auxin PROMOTES or INHIBITS cell elongation in a shoot.",
      "If the lower side grows longer than the upper side, which way does the shoot tip curve?",
    ],
    strategy: "Horizontal shoot: auxin on lower side → promotes elongation → lower side longer → bends UP",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-15",
    question:
      "A student covers ONLY the very tip of a growing shoot with an opaque tin-foil cap and shines a lamp from the left side. What happens after three days?",
    options: [
      "The shoot bends sharply to the left because the lower stem detects the light instead",
      "The shoot bends to the right because foil reflects light onto the shaded side",
      "The shoot stops elongating completely because the foil blocks photosynthesis in the tip",
      "The shoot grows straight upward because the tip cannot detect light, keeping auxin evenly distributed",
    ],
    answerIndex: 3,
    explanation:
      "Light direction is detected at the shoot tip, where auxin is produced and redistributed. Covering the tip with opaque foil prevents unilateral light from causing auxin migration to one side, so auxin diffuses down evenly on both sides and the shoot grows straight upward. Students frequently confuse covering the tip (grows straight up) with cutting the tip off (little or no elongation).",
    difficulty: "core",
    hints: [
      "Is the shoot tip still present and able to produce auxin under the foil cap?",
      "Without directional light reaching the tip, will auxin become unevenly distributed?",
    ],
    strategy: "Intact tip in dark/foil = auxin still made, distributed evenly → straight upward growth",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-16",
    question:
      "A waterproof mica sheet (which blocks auxin diffusion) is pushed halfway into the SHADED side of a shoot just below the tip, and light is shone from the opposite side. What is the outcome?",
    options: [
      "The shoot fails to bend towards the light because auxin cannot diffuse down the shaded side",
      "The shoot bends twice as sharply towards the light because auxin piles up below the barrier",
      "The shoot bends straight towards the light because auxin jumps through the waterproof mica",
      "The shoot reverses into negative phototropism and grows straight down into the soil",
    ],
    answerIndex: 0,
    explanation:
      "For positive phototropism, auxin migrates to the shaded side of the tip and must diffuse down into the elongation zone beneath. An impermeable mica barrier inserted on the shaded side stops auxin reaching the cells below, preventing greater elongation on the shaded side so the shoot fails to bend towards the light. A common trap is ignoring which side the barrier blocks.",
    difficulty: "core",
    hints: [
      "Which side of a unilaterally lit shoot normally receives the higher concentration of auxin?",
      "If a waterproof barrier blocks auxin from diffusing down that side, can that side elongate faster?",
    ],
    strategy: "Track auxin path from tip to elongation zone on the shaded side",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-17",
    question:
      "Which row correctly compares a blinking reflex with the hormonal control of puberty?",
    options: [
      "Blinking: chemical in blood, slow, long-lasting; Puberty: electrical along neurones, fast, short-lived",
      "Blinking: electrical along neurones, fast, long-lasting; Puberty: chemical in blood, fast, short-lived",
      "Blinking: electrical along neurones, fast, short-lived; Puberty: chemical in blood, slow, long-lasting",
      "Blinking: electrical along neurones, slow, short-lived; Puberty: chemical in blood, fast, long-lasting",
    ],
    answerIndex: 2,
    explanation:
      "Blinking is a nervous reflex transmitted as fast, short-lived electrical impulses along neurones to a specific effector, whereas puberty is controlled by hormones carried as slower, long-lasting chemical messengers in the blood acting on widespread target organs. Students often mix up duration or speed when comparing the two systems.",
    difficulty: "core",
    hints: [
      "Classify blinking as nervous control and puberty as hormonal control.",
      "Compare three features for each: signal type, speed, and duration.",
    ],
    strategy: "Nervous = fast/electrical/short-lived; Hormonal = slow/chemical in blood/long-lasting",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-18",
    question:
      "A horizontal germinating bean seedling is rotated slowly and continuously around its horizontal axis on a clinostat in complete darkness. How will the shoot and root grow?",
    options: [
      "The shoot will bend upward and the root will bend downward as normal",
      "Both the shoot and the root will continue growing straight horizontally",
      "The shoot will bend downward and the root will bend upward in reverse",
      "Both the shoot and the root will curl tightly into a spiral towards the centre",
    ],
    answerIndex: 1,
    explanation:
      "Continuous slow rotation on a clinostat ensures gravity acts equally on every side of the horizontal shoot and root over time, preventing auxin from accumulating on any single side. With equal auxin distribution all around, both organs grow straight horizontally. A frequent trap is predicting normal gravitropic bending without accounting for the continuous rotation cancelling the directional stimulus.",
    difficulty: "core",
    hints: [
      "If the seedling rotates slowly, is there any permanent 'lower side' where auxin can settle?",
      "What happens to bending when auxin concentration is identical on all sides of a stem or root?",
    ],
    strategy: "No persistent directional stimulus → equal auxin distribution → straight growth",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-19",
    question:
      "A student cuts the tip off an oat shoot in complete darkness and places an agar block containing auxin ONLY on the right half of the cut stump. Which way will the shoot bend, and why?",
    options: [
      "It bends to the right because auxin inhibits cell elongation on the right side of the shoot",
      "It grows straight upward because auxin cannot act on shoot cells in complete darkness",
      "It bends to the right because auxin diffuses across to make the left side elongate faster",
      "It bends to the left because auxin diffuses down the right side, causing greater elongation there",
    ],
    answerIndex: 3,
    explanation:
      "Auxin from the off-centre agar block diffuses vertically down only the right side of the shoot stump, stimulating greater cell elongation on the right side than on the left. Because the right side becomes longer, the shoot curves towards the left. Students regularly make the mirror-image error of predicting the shoot bends towards the side with more auxin.",
    difficulty: "challenge",
    hints: [
      "Which side of the shoot receives auxin from the agar block?",
      "In a shoot, does auxin speed up or slow down cell elongation?",
      "Picture a cylinder whose right wall becomes longer than its left wall — which way does it curve?",
    ],
    strategy: "Longer side is on the OUTSIDE of the curve: right side elongates → bends LEFT",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
  {
    id: "bio-coordination-bm4-20",
    question:
      "An investigation shows that a relatively high auxin concentration strongly stimulates cell elongation in shoot tissue but strongly inhibits cell elongation in root tissue. How does this explain a knocked-over plant straightening both its stem and roots?",
    options: [
      "Gravity moves auxin to the upper side of shoots and the lower side of roots to bend both organs",
      "Gravity moves auxin to the lower side of both organs, inhibiting shoot growth and boosting root growth",
      "Gravity moves auxin to the lower side of both organs, elongating the shoot's lower side and inhibiting the root's lower side",
      "Gravity destroys auxin on the lower side of shoots while creating extra auxin on the upper side of roots",
    ],
    answerIndex: 2,
    explanation:
      "Gravity pulls auxin to the lower side of BOTH a horizontal shoot and a horizontal root. In the shoot, high auxin stimulates lower-side elongation so the shoot bends upward; in the root, the same high auxin inhibits lower-side elongation so the upper side grows longer and the root bends downward. A common misconception is thinking auxin migrates to opposite sides in shoots and roots.",
    difficulty: "challenge",
    hints: [
      "Does gravity pull auxin to the lower side in BOTH organs, or to different sides?",
      "Apply the opposite sensitivities of shoots (stimulated) and roots (inhibited) to that same lower side.",
    ],
    strategy: "Same auxin side (lower) + opposite tissue response (shoot stimulated, root inhibited) = opposite bending",
    guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
  },
];

// ── EXTRA PAPERS (Papers 5 & 6 — 20 MCQs each, exact [5, 5, 5, 5] balance) ──
const extraPapers: Paper<MCQ>[] = [
  {
    id: "bio-coordination-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Excretion in plants and humans, kidney nephron function, ADH osmoregulation, and hormones (2.70–2.79B, 2.94–2.95B; only the B points are Triple).",
    questions: [
      {
        id: "bio-coordination-bm5-01",
        question:
          "Why is removing undigested cellulose fibre from the body in faeces classified as egestion rather than excretion?",
        options: [
          "Cellulose fibre is broken down by liver enzymes into urea before leaving the gut",
          "Excretion applies only to gaseous wastes removed through the lungs or plant stomata",
          "Excretion removes toxic metabolic wastes made inside cells, whereas undigested fibre never entered cell metabolism",
          "Faeces contain excess water and mineral ions, which are always filtered through the kidneys first",
        ],
        answerIndex: 2,
        explanation:
          "Excretion is specifically the removal of toxic waste products produced by metabolic chemical reactions inside living cells (such as CO₂ and urea). Undigested dietary fibre passes straight through the gut lumen without being absorbed or made by cell metabolism, so its removal is egestion. Confusing egestion with excretion is one of the most frequent IGCSE exam traps.",
        difficulty: "warmup",
        hints: [
          "Recall the precise biological definition of excretion: where must the waste product be made?",
          "Did undigested plant fibre ever cross the gut wall into body cells?",
        ],
        strategy: "Excretion = metabolic waste from cells; Egestion = undigested food from gut",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-02",
        question:
          "Which two metabolic waste gases are excreted by flowering plants via diffusion through their stomata?",
        options: [
          "Oxygen from photosynthesis in daylight and carbon dioxide from aerobic respiration",
          "Nitrogen from soil absorption and urea from protein breakdown in the roots",
          "Carbon dioxide from photosynthesis in daylight and oxygen from aerobic respiration",
          "Water vapour from ultrafiltration and methane from chloroplast digestion",
        ],
        answerIndex: 0,
        explanation:
          "Flowering plants excrete oxygen (a waste product of photosynthesis during daylight) and carbon dioxide (a waste product of aerobic respiration occurring day and night) by diffusion out through leaf stomata. A common trap is swapping which process produces oxygen and which produces carbon dioxide.",
        difficulty: "warmup",
        hints: [
          "Which gas is released as a by-product of photosynthesis, and which by aerobic respiration?",
          "Through which microscopic leaf pores do both gases diffuse out?",
        ],
        strategy: "Link plant waste gases directly to photosynthesis (O₂) and respiration (CO₂)",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-03",
        question:
          "Which row correctly pairs each of the three human excretory organs with the metabolic wastes it removes?",
        options: [
          "Lungs: urea, excess water and mineral ions; Kidneys: carbon dioxide and water vapour; Skin: undigested cellulose fibre",
          "Lungs: oxygen and nitrogenous urea; Kidneys: carbon dioxide, glucose and bile; Skin: plasma proteins and excess amino acids",
          "Lungs: carbon dioxide, urea and salts; Kidneys: oxygen, glucose and water; Skin: bile pigments, starch and excess glucose",
          "Lungs: carbon dioxide and water vapour; Kidneys: urea, excess water and ions; Skin: sweat with water, salts and trace urea",
        ],
        answerIndex: 3,
        explanation:
          "The three main human excretory organs are the lungs (excreting CO₂ and water vapour), the kidneys (excreting urea, excess water, and excess mineral ions in urine), and the skin (excreting sweat containing water, salts/ions, and traces of urea). Students sometimes mistakenly list the rectum or claim the lungs excrete urea.",
        difficulty: "warmup",
        hints: [
          "Check which single organ excretes the main nitrogenous waste, urea, in large amounts.",
          "Remember that healthy kidneys do not excrete glucose or plasma proteins.",
        ],
        strategy: "Audit each of the three organs: lungs, kidneys, skin",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-04",
        question:
          "Which pathway shows the correct order of structures that urine passes through from the kidney to the outside of the body?",
        options: [
          "Kidney → urethra → bladder → ureter",
          "Kidney → ureter → bladder → urethra",
          "Kidney → renal vein → bladder → urethra",
          "Kidney → bladder → ureter → renal artery",
        ],
        answerIndex: 1,
        explanation:
          "Urine formed in the kidneys travels down the ureters to be stored in the bladder, and is released outside the body through the urethra. Mixing up the spellings and positions of 'ureter' and 'urethra' is a classic exam mistake — remember 'two ureters enter the bladder, one urethra exits'.",
        difficulty: "warmup",
        hints: [
          "Both 'ureter' and 'urethra' are tubes carrying urine, but only one connects the kidney to the bladder.",
          "Eliminate any pathway containing renal arteries or veins, which carry blood rather than urine.",
        ],
        strategy: "UreTER = To bladder; UreTHRA = THRough and out",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-05",
        question:
          "Compared with blood arriving at a healthy kidney in the renal artery, how does blood leaving in the renal vein differ?",
        options: [
          "It has a higher urea concentration and a higher oxygen concentration",
          "It has zero glucose, zero plasma protein, and a higher urea concentration",
          "It has a higher plasma protein concentration because proteins are made in the nephron",
          "It has a lower urea concentration and a lower oxygen concentration",
        ],
        answerIndex: 3,
        explanation:
          "The renal artery delivers oxygenated blood high in urea to the kidney. After nephrons remove urea into urine and kidney cells use oxygen for aerobic respiration (especially active transport in the PCT), blood leaving in the renal vein has less urea and less oxygen, while keeping its glucose and plasma proteins. A frequent trap is thinking the renal vein has zero glucose, forgetting that 100% of filtered glucose is reabsorbed back into the blood.",
        difficulty: "core",
        hints: [
          "What waste substance do the kidneys remove from the incoming blood?",
          "Do living kidney cells consume oxygen or produce oxygen during aerobic respiration?",
        ],
        strategy: "Compare renal artery (in: more O₂, more urea) vs renal vein (out: less O₂, less urea)",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-06",
        question:
          "What structural arrangement of blood vessels at the glomerulus creates the high hydrostatic blood pressure needed for ultrafiltration?",
        options: [
          "The renal vein wraps tightly around Bowman's capsule to squeeze plasma inward",
          "The efferent vessel leaving the glomerulus is wider than the afferent arteriole entering it",
          "The afferent arteriole entering the glomerulus is wider than the efferent vessel leaving it",
          "Ciliary muscles around the glomerulus contract rhythmically to pump filtrate into the tubule",
        ],
        answerIndex: 2,
        explanation:
          "Because the afferent arteriole bringing blood into the glomerulus is wider than the efferent vessel leaving it, resistance builds up and generates high hydrostatic blood pressure inside the glomerular capillaries, forcing small molecules into Bowman's capsule. Students commonly reverse the two diameters and wrongly claim the outgoing vessel is wider.",
        difficulty: "core",
        hints: [
          "Think of pinching the end of a garden hose: pressure rises when the exit is narrower than the entrance.",
          "Remember 'Afferent = Arriving' and 'Efferent = Exiting'.",
        ],
        strategy: "Wide incoming (afferent) + narrow outgoing (efferent) → high hydrostatic pressure",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-07",
        question:
          "During ultrafiltration in a healthy nephron, water, glucose, urea, and mineral ions enter Bowman's capsule, while plasma proteins and red blood cells stay in the blood. Why?",
        options: [
          "Plasma proteins and blood cells are too large to pass through the capillary wall and basement membrane",
          "Plasma proteins and blood cells are actively pumped back out of Bowman's capsule using ATP",
          "Bowman's capsule carries a negative charge that attracts only urea and mineral ions",
          "Plasma proteins and red blood cells bypass the glomerulus completely through the ureter",
        ],
        answerIndex: 0,
        explanation:
          "Ultrafiltration acts as a pressure-driven molecular sieve: small dissolved molecules (water, glucose, urea, ions) are forced through the glomerular capillary wall and basement membrane, whereas red/white blood cells and large plasma proteins are physically too large to pass through. A common misconception is claiming proteins enter the filtrate and are later reabsorbed like glucose.",
        difficulty: "core",
        hints: [
          "Compare the physical size of a glucose or urea molecule with a plasma protein or red blood cell.",
          "Does ultrafiltration sort substances by chemical usefulness or by molecular size?",
        ],
        strategy: "Ultrafiltration separates strictly by molecular size under high pressure",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-08",
        question:
          "Microscope images show that the epithelial cells lining the proximal convoluted tubule (PCT) are packed with unusually large numbers of mitochondria. Why is this adaptation essential?",
        options: [
          "Mitochondria break down urea into harmless water and carbon dioxide inside the PCT",
          "Mitochondria release ATP to power active transport of glucose back into the blood",
          "Mitochondria generate the high hydrostatic blood pressure required for ultrafiltration",
          "Mitochondria synthesise ADH and secrete it straight into the collecting duct",
        ],
        answerIndex: 1,
        explanation:
          "In the proximal convoluted tubule (PCT), 100% of filtered glucose (plus needed amino acids) is selectively reabsorbed back into peritubular capillaries by active transport against its concentration gradient. Abundant mitochondria carry out aerobic respiration to supply the ATP needed for this active transport. A common trap is linking mitochondria to passive diffusion or hydrostatic pressure.",
        difficulty: "core",
        hints: [
          "What molecule do mitochondria produce during aerobic respiration?",
          "Which transport process in the PCT requires cellular energy to reclaim 100% of glucose?",
        ],
        strategy: "Many mitochondria → high ATP demand → active transport in PCT",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-09",
        question:
          "A urine sample from an untreated diabetic patient tests strongly positive for glucose. Why does glucose end up in their urine?",
        options: [
          "Filtrate glucose concentration is so high that it exceeds the PCT active-transport capacity",
          "Untreated diabetes destroys the glomerulus so red blood cells convert into glucose in urine",
          "High insulin levels actively pump excess glucose out of the collecting duct into the ureter",
          "The Loop of Henle produces new glucose from urea when blood sugar levels rise too high",
        ],
        answerIndex: 0,
        explanation:
          "In untreated diabetes, blood glucose is abnormally high, so a huge load of glucose is filtered into Bowman's capsule. Even though PCT cells actively transport glucose back into the blood at maximum rate, the filtrate glucose exceeds transporter capacity and the excess remains in the urine. Students often falsely assume the kidneys are 'broken' or that insulin pumps glucose into urine.",
        difficulty: "core",
        hints: [
          "Normally 100% of filtered glucose is reabsorbed in the PCT — what happens if far more glucose arrives than carriers can pump?",
          "Does an untreated Type 1 diabetic have too much insulin or too little?",
        ],
        strategy: "High blood glucose → high filtrate glucose → exceeds PCT active transport capacity → glucose in urine",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-10",
        question:
          "What is the main role of the Loop of Henle in a mammalian kidney nephron?",
        options: [
          "Filtering large plasma proteins out of the renal artery under high blood pressure",
          "Secreting ADH directly into the blood whenever the person becomes dehydrated",
          "Actively pumping 100% of filtered urea into the medulla so urine contains zero urea",
          "Establishing a salty concentration gradient in the medulla to allow water reabsorption by osmosis",
        ],
        answerIndex: 3,
        explanation:
          "The Loop of Henle establishes a high salt (solute) concentration gradient in the kidney medulla, which lowers the water potential outside the collecting duct so water can move out of the collecting duct back into the blood by osmosis. Students often confuse the Loop of Henle with the PCT (where 100% glucose reabsorption occurs) or the glomerulus (ultrafiltration).",
        difficulty: "core",
        hints: [
          "Why does water move out of the collecting duct by osmosis into the surrounding kidney tissue?",
          "Which nephron region sets up the salty medulla environment that drives this osmosis?",
        ],
        strategy: "Match nephron regions: Glomerulus = filter; PCT = glucose; Loop of Henle = salty medulla; Collecting duct = ADH water control",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-11",
        question:
          "On a cool morning, a student quickly drinks 1.5 dm³ of plain water. How does the ADH negative feedback loop restore normal blood water content?",
        options: [
          "More ADH is released, collecting duct permeability rises, and a small volume of dark urine forms",
          "Less ADH is released, collecting duct permeability drops, and a large volume of dilute urine forms",
          "More ADH is released, collecting duct permeability drops, and a large volume of dark urine forms",
          "Less ADH is released, collecting duct permeability rises, and a small volume of dilute urine forms",
        ],
        answerIndex: 1,
        explanation:
          "Drinking a large volume of water makes the blood more dilute (high water content). The hypothalamus detects this and signals the pituitary gland to secrete LESS ADH; the collecting duct walls become LESS permeable to water, so less water is reabsorbed into the blood and a large volume of dilute, pale urine is excreted. A common exam trap is thinking more water triggers more ADH.",
        difficulty: "core",
        hints: [
          "ADH stands for Anti-Diuretic Hormone — it CONSERVES water when the body is short of water.",
          "After drinking 1.5 dm³ of excess water, does the body need to save water or get rid of excess water?",
        ],
        strategy: "Over-hydrated → LESS ADH → LESS permeable collecting duct → LESS water reabsorbed → large dilute urine",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-12",
        question:
          "Why is osmoregulation — keeping blood water potential constant — essential for the survival of human body cells such as red blood cells?",
        options: [
          "So blood cells can carry out photosynthesis without their cell walls collapsing",
          "So blood cells never freeze when body temperature drops below 37 °C in winter",
          "So cells neither swell and burst (lyse) in dilute blood nor shrink (crenate) in concentrated blood",
          "So red blood cells keep enough urea inside their cytoplasm to power active transport",
        ],
        answerIndex: 2,
        explanation:
          "Animal cells lack rigid cell walls. If blood becomes too dilute (high water potential), water enters cells by osmosis and can cause them to swell and lyse (burst); if blood becomes too concentrated (low water potential), water leaves cells by osmosis, causing them to shrink (crenate). Students often forget that animal cells burst in hypotonic solutions because they have no cellulose cell wall.",
        difficulty: "core",
        hints: [
          "Recall how water moves by osmosis across a partially permeable membrane when external water potential changes.",
          "Do human red blood cells have a rigid cellulose cell wall to stop them bursting?",
        ],
        strategy: "Osmoregulation protects wall-less animal cells from osmotic lysis or crenation",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-13",
        question:
          "Which row correctly identifies the detector of blood water concentration, the gland secreting ADH, and the target structure of ADH?",
        options: [
          "Detector: kidneys; Secreting gland: hypothalamus; Target structure: bladder wall",
          "Detector: pituitary gland; Secreting gland: adrenal glands; Target structure: glomerulus",
          "Detector: hypothalamus; Secreting gland: kidneys; Target structure: proximal convoluted tubule",
          "Detector: hypothalamus; Secreting gland: pituitary gland; Target structure: collecting duct walls",
        ],
        answerIndex: 3,
        explanation:
          "Osmoreceptors in the hypothalamus detect changes in blood water concentration and stimulate the pituitary gland to adjust ADH secretion; ADH travels in the blood to its target — the walls of the collecting ducts in the kidneys. A very frequent exam error is claiming the kidneys or adrenal glands secrete ADH, or saying ADH acts on the glomerulus.",
        difficulty: "core",
        hints: [
          "Separate the brain region that detects blood concentration from the gland directly beneath it that releases ADH.",
          "Which final section of the nephron changes its water permeability in response to ADH?",
        ],
        strategy: "Chain of command: Hypothalamus (detects) → Pituitary (secretes ADH) → Collecting duct (responds)",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-14",
        question:
          "A hiker eats a very salty lunch and drinks no water for three hours. Which sequence of changes occurs in their blood and urine?",
        options: [
          "Blood becomes more concentrated → pituitary releases more ADH → more water reabsorbed → small volume of concentrated urine",
          "Blood becomes more dilute → pituitary releases more ADH → less water reabsorbed → large volume of dilute urine",
          "Blood becomes more concentrated → pituitary releases less ADH → less water reabsorbed → small volume of dilute urine",
          "Blood becomes more dilute → pituitary releases less ADH → more water reabsorbed → large volume of concentrated urine",
        ],
        answerIndex: 0,
        explanation:
          "Eating salty food without drinking lowers blood water content (making blood more concentrated). Osmoreceptors in the hypothalamus trigger the pituitary gland to secrete MORE ADH, increasing collecting duct permeability so more water is reabsorbed by osmosis into the blood, leaving a small volume of dark, concentrated urine. Students sometimes miss that high salt intake has the same osmotic effect as dehydration.",
        difficulty: "core",
        hints: [
          "Adding salt to blood without water makes blood water concentration LOWER (more concentrated).",
          "Does the body now want to save more water (more ADH) or excrete more water (less ADH)?",
        ],
        strategy: "Salty meal = low blood water potential → MORE ADH → more water reabsorbed → small concentrated urine",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-15",
        question:
          "Which list shows the normal components of final urine leaving the collecting duct of a healthy, non-diabetic person?",
        options: [
          "Water, glucose, urea, and plasma proteins",
          "Water, urea, and excess mineral ions only",
          "Water, glucose, excess mineral ions, and red blood cells",
          "Water, plasma proteins, amino acids, and urea",
        ],
        answerIndex: 1,
        explanation:
          "Healthy final urine contains water, urea, and excess mineral ions — with zero glucose (100% reabsorbed at the PCT) and zero plasma proteins or blood cells (too large to pass through during ultrafiltration). A common mistake is including glucose in normal urine simply because it enters the glomerular filtrate.",
        difficulty: "warmup",
        hints: [
          "Check what is kept out during ultrafiltration (proteins, blood cells) and what is 100% reclaimed in the PCT (glucose).",
          "Only waste and excess substances should remain in final urine.",
        ],
        strategy: "Healthy urine = water + urea + excess ions (zero glucose, zero protein)",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-16",
        question:
          "During the human menstrual cycle, what are the two main roles of follicle-stimulating hormone (FSH) secreted by the pituitary gland?",
        options: [
          "Maintaining the uterus lining and stimulating testosterone production in the testes",
          "Triggering ovulation on day 14 and thickening the collecting duct walls in the kidney",
          "Maturing an ovarian follicle and stimulating the ovary to secrete oestrogen",
          "Repairing the uterus lining directly and inhibiting the release of LH at day 14",
        ],
        answerIndex: 2,
        explanation:
          "FSH is secreted by the pituitary gland; it causes an ovarian follicle (containing an egg) to mature and stimulates the ovary to secrete oestrogen. A frequent exam trap is mixing up FSH with LH (which triggers ovulation at day 14) or progesterone (which maintains the uterus lining).",
        difficulty: "core",
        hints: [
          "Use the full name 'Follicle-Stimulating Hormone' to identify its first action.",
          "Which ovarian hormone starts rising as the follicle develops?",
        ],
        strategy: "FSH (pituitary) → matures follicle + stimulates oestrogen",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-17",
        question:
          "In the menstrual cycle, rising oestrogen from the ovaries repairs the uterus lining. What two effects does oestrogen also have on pituitary hormones around day 14?",
        options: [
          "It inhibits FSH secretion and stimulates a surge of LH to trigger ovulation",
          "It stimulates extra FSH secretion and inhibits LH so no egg is released",
          "It inhibits ADH secretion and stimulates insulin release from the pancreas",
          "It stimulates progesterone breakdown and inhibits oestrogen receptors in the uterus",
        ],
        answerIndex: 0,
        explanation:
          "High oestrogen repairs the uterus lining, inhibits further FSH release from the pituitary gland (so no second follicle matures), and stimulates a surge of pituitary LH that triggers ovulation around day 14. Students often confuse which pituitary hormone oestrogen inhibits (FSH) and which it stimulates (LH).",
        difficulty: "core",
        hints: [
          "Once one follicle is mature, the body stops maturing extra follicles by switching off FSH.",
          "Which pituitary hormone peaks sharply at day 14 to release the egg?",
        ],
        strategy: "Oestrogen: repairs uterus, inhibits FSH, stimulates LH surge",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-18",
        question:
          "Which structures secrete progesterone, and what is its primary role in the menstrual cycle and pregnancy?",
        options: [
          "Secreted by the pituitary gland; triggers ovulation on day 14 of the cycle",
          "Secreted by the adrenal glands; raises heart rate and breaks down liver glycogen",
          "Secreted by the corpus luteum and placenta; maintains the thickened uterus lining",
          "Secreted by the pancreas and ovaries; matures ovarian follicles before day 14",
        ],
        answerIndex: 2,
        explanation:
          "Progesterone is secreted by the corpus luteum (remaining follicle tissue after ovulation) and later by the placenta during pregnancy; its key role is maintaining the thickened uterus lining ready for or supporting an embryo. Students frequently mix up the uterus-lining roles of oestrogen (repairs/builds) and progesterone (maintains).",
        difficulty: "core",
        hints: [
          "Think of 'Pro-gestation' (supporting pregnancy): what must be maintained in the uterus?",
          "Which temporary ovarian structure forms after ovulation, and which organ takes over during pregnancy?",
        ],
        strategy: "Oestrogen repairs lining; Progesterone (corpus luteum/placenta) maintains lining",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-19",
        question:
          "A patient's urine analysis detects large amounts of plasma protein and some red blood cells, while glucose is completely absent. Which part of the nephron is most likely damaged?",
        options: [
          "The proximal convoluted tubule, which has failed to actively reabsorb plasma proteins",
          "The collecting duct wall, which has become too permeable to ADH and blood cells",
          "The Loop of Henle, which has stopped building a salty concentration gradient in the medulla",
          "The glomerulus and Bowman's capsule membrane, allowing large molecules and cells to pass through",
        ],
        answerIndex: 3,
        explanation:
          "Normally, plasma proteins and red blood cells are too large to cross the glomerular capillary wall and basement membrane during ultrafiltration. Finding them in urine (while glucose is still fully reabsorbed by the healthy PCT) points directly to damage in the glomerular filtration barrier. A common trap is blaming the PCT, which never handles proteins or blood cells under healthy conditions.",
        difficulty: "challenge",
        hints: [
          "Since glucose is zero, the PCT active-transport system is still working normally.",
          "Which nephron structure is normally responsible for keeping blood cells and large proteins out of the filtrate?",
        ],
        strategy: "Diagnose nephron fault by matching leaked substance to the barrier that normally stops it",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm5-20",
        question:
          "In a healthy kidney, urea concentration is 0.3 g/dm³ in glomerular filtrate inside Bowman's capsule, but rises 60-fold to 18.0 g/dm³ in final urine. What mainly causes this dramatic increase in urea concentration?",
        options: [
          "Kidney cells convert reabsorbed glucose directly into extra urea inside the collecting duct",
          "Most of the filtered water is reabsorbed back into the blood, concentrating the remaining urea in a much smaller volume",
          "Mitochondria in the bladder wall actively pump extra urea out of the renal vein into stored urine",
          "Plasma proteins break down into urea as the glomerular filtrate flows past the Loop of Henle",
        ],
        answerIndex: 1,
        explanation:
          "Urea concentration rises 60-fold primarily because the vast majority of filtered water is reabsorbed back into the bloodstream along the nephron and collecting duct, leaving the remaining urea dissolved in a much smaller volume of urine. A classic exam misconception is claiming extra urea is actively pumped into the collecting duct or bladder to make it concentrated.",
        difficulty: "challenge",
        hints: [
          "Remember concentration = mass of solute ÷ volume of solvent (water).",
          "How can a solution become 60 times more concentrated without adding any extra solute?",
        ],
        strategy: "Water removal shrinks volume → remaining solute concentration rises sharply",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
    ],
  },

  {
    id: "bio-coordination-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Synoptic challenge & experimental application across nervous, hormonal, homeostatic, plant tropism, and kidney systems.",
    questions: [
      {
        id: "bio-coordination-bm6-01",
        question:
          "Following a nerve injury, a patient can still consciously wiggle their left toes on command, but feels nothing when ice or a pin touches the skin of that foot. Which neurones are most likely damaged?",
        options: [
          "Motor neurones carrying impulses from the CNS to the foot muscles",
          "Sensory neurones carrying impulses from foot skin receptors to the CNS",
          "Relay neurones located exclusively inside the eye and optic nerve",
          "Both sensory and motor neurones supplying the entire left leg",
        ],
        answerIndex: 1,
        explanation:
          "Because the patient can still move their toes voluntarily, the motor neurones from the CNS to the foot muscles are intact. Complete loss of temperature and pain sensation from the skin shows that sensory neurones carrying impulses from foot receptors to the CNS are damaged. Students often confuse sensory loss with motor paralysis.",
        difficulty: "core",
        hints: [
          "Can impulses still travel FROM the CNS TO the muscles?",
          "Which neurone type carries information FROM skin receptors TO the CNS?",
        ],
        strategy: "Intact movement = intact motor pathway; lost sensation = damaged sensory pathway",
        guideRef: "The Human Nervous System",
      },
      {
        id: "bio-coordination-bm6-02",
        question:
          "A healthy myelinated axon conducts impulses at 100 m/s, whereas a demyelinated axon conducts at 5 m/s. How much longer does an impulse take to travel 1.0 m along the demyelinated axon compared with the myelinated axon?",
        options: [
          "10 ms longer",
          "20 ms longer",
          "200 ms longer",
          "190 ms longer",
        ],
        answerIndex: 3,
        explanation:
          "Using time = distance ÷ speed: the myelinated axon takes 1.0 ÷ 100 = 0.01 s (10 ms), while the demyelinated axon takes 1.0 ÷ 5 = 0.20 s (200 ms). The extra time taken is 200 ms − 10 ms = 190 ms. A classic quantitative trap is picking 200 ms (the total demyelinated time) and forgetting to subtract the 10 ms taken by the myelinated axon.",
        difficulty: "challenge",
        hints: [
          "Calculate time = distance ÷ speed for EACH axon separately in seconds, then convert to milliseconds (× 1000).",
          "Read the phrasing carefully: 'How much LONGER' means find the difference between the two times.",
        ],
        strategy: "Compute both times in ms, then subtract (t_demyelinated − t_myelinated)",
        guideRef: "The Human Nervous System",
      },
      {
        id: "bio-coordination-bm6-03",
        question:
          "A patient suffers a spinal cord injury in the neck that blocks impulses travelling between the brain and the lower spinal cord. When a sharp pin touches the sole of their foot, the leg pulls away, yet the patient feels no pain. Why?",
        options: [
          "The local reflex arc in the lower spinal cord still works, but impulses cannot ascend to the brain",
          "Pain receptors in the foot stop working whenever the neck spinal cord is injured",
          "Hormones in the blood trigger the leg muscles directly without using any neurones",
          "Motor neurones carry pain signals upwards to the brain only during voluntary actions",
        ],
        answerIndex: 0,
        explanation:
          "Withdrawal reflexes are coordinated locally via sensory, relay, and motor neurones within the lower spinal cord, so the protective movement still happens even when communication with the brain is severed. However, conscious pain requires sensory impulses to travel up the spinal cord to the brain, which is blocked at the neck injury. Students often assume cutting the connection to the brain abolishes all reflexes below the injury.",
        difficulty: "challenge",
        hints: [
          "Does a spinal withdrawal reflex require the conscious brain in order to pull the leg away?",
          "Where must sensory impulses arrive for a person to consciously feel pain?",
        ],
        strategy: "Spinal reflex arc = local cord circuit; pain sensation = ascending path to brain",
        guideRef: "Reflex Arcs",
      },
      {
        id: "bio-coordination-bm6-04",
        question:
          "An insecticide inhibits the enzyme that normally removes neurotransmitter from the synaptic cleft after transmission. What happens at the post-synaptic neurone once a single signal arrives?",
        options: [
          "The synaptic cleft widens permanently so no neurotransmitter can diffuse across",
          "Neurotransmitter cannot be released from the pre-synaptic knob during future impulses",
          "Neurotransmitter stays bound to post-synaptic receptors, triggering repeated continuous impulses",
          "The post-synaptic membrane stops making receptors and immediately reverses the impulse direction",
        ],
        answerIndex: 2,
        explanation:
          "If neurotransmitter is not broken down or cleared from the synaptic cleft, it remains bound to post-synaptic receptors and repeatedly triggers new electrical impulses in the next neurone, leading to uncontrolled muscle contractions. A common misconception is assuming any synaptic poison must block impulses, whereas blocking breakdown causes continuous over-stimulation.",
        difficulty: "core",
        hints: [
          "Ask what normally stops a post-synaptic neurone from firing again and again after one impulse.",
          "If neurotransmitter lingers in the gap, will the post-synaptic receptors stay silent or keep firing?",
        ],
        strategy: "Blocked clearance = persistent receptor binding = continuous firing",
        guideRef: "Reflex Arcs",
      },
      {
        id: "bio-coordination-bm6-05",
        question:
          "An eye examination confirms that a patient's cornea, iris, lens, and retina are completely healthy, yet they cannot see anything with their right eye. Damage to which structure explains this?",
        options: [
          "The optic nerve, preventing electrical impulses from reaching the brain for interpretation",
          "The suspensory ligaments, stopping any light from entering through the pupil",
          "The conjunctiva, blocking the choroid from absorbing stray internal light",
          "The fovea alone, preventing rod cells across the outer retina from detecting light",
        ],
        answerIndex: 0,
        explanation:
          "Even when light focuses cleanly onto a healthy retina and stimulates rods and cones, vision depends on the optic nerve carrying those electrical impulses to the brain to be interpreted. Total blindness with an intact eyeball points to optic nerve damage. Students sometimes blame suspensory ligaments or the conjunctiva, which would blur or irritate the eye rather than block all nerve signals.",
        difficulty: "core",
        hints: [
          "If the retina detects light normally, what is the next essential link needed for conscious sight?",
          "Which bundle of sensory neurones connects the retina to the brain?",
        ],
        strategy: "Healthy eye + zero vision → broken link between retina and brain (optic nerve)",
        guideRef: "The Eye and Pupil Reflex",
      },
      {
        id: "bio-coordination-bm6-06",
        question:
          "In which exact order does a ray of light travel through the eye before striking the photoreceptor cells of the retina?",
        options: [
          "Cornea → conjunctiva → lens → pupil → retina",
          "Conjunctiva → cornea → pupil → lens → retina",
          "Sclera → iris → cornea → lens → retina",
          "Conjunctiva → lens → pupil → cornea → retina",
        ],
        answerIndex: 1,
        explanation:
          "Light passes first through the thin protective conjunctiva on the very front, then the transparent refracting cornea, through the pupil (the central gap surrounded by the iris), then through the flexible lens behind the iris, and finally onto the retina. A frequent exam error is reversing the order of the pupil and the lens, or forgetting that the conjunctiva lies in front of the cornea.",
        difficulty: "core",
        hints: [
          "Start at the very outer front surface kept moist by tears, then move inward.",
          "Remember the lens sits BEHIND the iris and pupil, not in front of them.",
        ],
        strategy: "Trace light front-to-back: conjunctiva → cornea → pupil → lens → retina",
        guideRef: "The Eye and Pupil Reflex",
      },
      {
        id: "bio-coordination-bm6-07",
        question:
          "As a person ages, their eye lens loses elasticity and stays fairly flat even when ciliary muscles contract and suspensory ligaments slacken. What visual problem directly results?",
        options: [
          "Complete inability to see any colours in bright daylight because cone cells stop working",
          "Inability to constrict the pupil in bright light because the iris muscles become rigid",
          "Blurry distant vision because the flat lens refracts parallel rays far too strongly",
          "Difficulty focusing on near objects because the lens cannot curve enough for strong refraction",
        ],
        answerIndex: 3,
        explanation:
          "Focusing on near objects requires the elastic lens to recoil into a fat, strongly curved shape for greater refraction once the suspensory ligaments go slack. If an ageing lens stays flat, diverging light from close print is not refracted strongly enough to focus on the retina, making near reading blurry. Students often mix up near and distant accommodation requirements.",
        difficulty: "challenge",
        hints: [
          "Which viewing distance requires a FAT, strongly curved lens: near objects or distant objects?",
          "If the lens stays flat, which distance can still be focused easily and which becomes blurry?",
        ],
        strategy: "Stiff flat lens = can still refract weakly (distant OK), fails strong refraction (near blurry)",
        guideRef: "The Eye and Pupil Reflex",
      },
      {
        id: "bio-coordination-bm6-08",
        question:
          "Moments before a 100 m sprint begins, adrenaline surges into a sprinter's bloodstream. How does adrenaline directly boost fuel delivery to active leg muscles?",
        options: [
          "It stimulates glycogenesis in the liver while narrowing arteries supplying skeletal muscles",
          "It stimulates insulin secretion so muscle cells store glucose as glycogen before running",
          "It stimulates glycogenolysis in the liver to raise blood glucose and diverts blood to muscles",
          "It slows heart rate so red blood cells have longer to unload glucose into leg capillaries",
        ],
        answerIndex: 2,
        explanation:
          "Adrenaline prepares the body for 'fight or flight' by promoting glycogenolysis (breaking glycogen down to glucose) to raise blood glucose, increasing heart and breathing rates, and diverting blood flow towards skeletal muscles for rapid respiration. A common trap is confusing glycogenolysis (releasing glucose) with glycogenesis (storing glucose).",
        difficulty: "core",
        hints: [
          "Does a sprinter need glucose stored away as glycogen, or released into the blood?",
          "Check how heart rate and blood distribution to muscles change under adrenaline.",
        ],
        strategy: "Adrenaline = glycogenolysis (glucose UP) + faster heart + blood diverted to muscles",
        guideRef: "Hormonal Control and Blood Glucose Regulation",
      },
      {
        id: "bio-coordination-bm6-09",
        question:
          "After a starchy meal, blood arriving at the liver from the small intestine has a glucose concentration of 9.2 mmol/dm³, while blood leaving the liver at the same moment measures 5.4 mmol/dm³. What caused this 3.8 mmol/dm³ drop?",
        options: [
          "Glucagon stimulated liver cells to break down stored glycogen into glucose",
          "Adrenaline stimulated the liver to filter excess glucose straight into the kidneys",
          "Insulin stimulated liver cells to excrete glucose into the bile duct as waste",
          "Insulin stimulated liver cells to absorb glucose and convert it into glycogen",
        ],
        answerIndex: 3,
        explanation:
          "The 3.8 mmol/dm³ fall across the liver shows excess absorbed glucose is being removed from the bloodstream. High blood glucose triggers the pancreas to secrete insulin, which causes liver cells to take up glucose and convert it into stored glycogen (glycogenesis). Students often confuse glucagon and insulin when interpreting blood glucose data across the liver.",
        difficulty: "core",
        hints: [
          "Blood glucose dropped from 9.2 to 5.4 mmol/dm³ as it passed through the liver — was glucose stored or released?",
          "Which pancreatic hormone lowers blood glucose by promoting glycogen storage?",
        ],
        strategy: "Glucose falling across liver → insulin active → glycogenesis",
        guideRef: "Hormonal Control and Blood Glucose Regulation",
      },
      {
        id: "bio-coordination-bm6-10",
        question:
          "A pedestrian leaps back from a speeding car in 0.15 s, yet their heart keeps pounding rapidly for several minutes afterwards. Why does the rapid heartbeat last so much longer than the jump?",
        options: [
          "The leap is a rapid, short-lived nervous response, whereas adrenaline in the blood produces a longer-lasting hormonal effect",
          "Nerve impulses stop in skeletal muscles immediately, but electrical impulses keep looping endlessly inside the heart",
          "The leap is controlled by glucagon from the pancreas, whereas the rapid heartbeat is a slow spinal reflex",
          "Adrenaline travels along myelinated neurones at 0.15 s and stays trapped permanently inside heart muscle cells",
        ],
        answerIndex: 0,
        explanation:
          "Leaping back relies on fast, short-lived electrical impulses in the nervous system, which stop once the threat passes. The elevated heart rate is sustained by adrenaline circulating in the blood — a slower, longer-lasting hormonal effect that continues until the hormone is broken down. A common trap is thinking both responses use the exact same nervous pathway.",
        difficulty: "challenge",
        hints: [
          "Match the rapid 0.15 s jump to one coordination system and the multi-minute pounding heart to the other.",
          "Recall how nervous and hormonal responses differ in duration.",
        ],
        strategy: "Instant brief movement = nervous; sustained minutes-long body state = hormonal (adrenaline)",
        guideRef: "Hormonal Control and Blood Glucose Regulation",
      },
      {
        id: "bio-coordination-bm6-11",
        question:
          "A drug causes vasodilation of blood vessels near the skin surface while a person sits outdoors in 4 °C air. How does this affect their skin sensation and core body temperature?",
        options: [
          "The skin feels cold and core body temperature rises because warm blood stays deep inside",
          "The skin feels warm, but increased heat loss to cold air makes core body temperature fall faster",
          "The skin feels warm and core body temperature stays higher because vasodilation generates heat",
          "The skin feels cold and core body temperature stays constant because sweating immediately begins",
        ],
        answerIndex: 1,
        explanation:
          "Vasodilation increases warm blood flow near the skin surface, stimulating warmth receptors so the skin feels flushed and warm. However, in 4 °C air this accelerates heat loss by radiation and conduction, causing internal core body temperature to drop faster. A classic misconception is thinking feeling warm at the skin means the body core is being warmed.",
        difficulty: "challenge",
        hints: [
          "Where does the extra heat felt at the skin surface actually come from?",
          "In 4 °C air, does bringing warm blood to the surface conserve core heat or lose it faster?",
        ],
        strategy: "Surface warmth ≠ core warmth: vasodilation in cold air speeds up core heat loss",
        guideRef: "Homeostasis: Temperature Control",
      },
      {
        id: "bio-coordination-bm6-12",
        question:
          "During a two-hour football match in hot weather, a player loses 1.8 dm³ of water in sweat without drinking. Which combination of hypothalamic responses occurs at the same time?",
        options: [
          "Vasoconstriction and shivering to conserve energy, plus less ADH so the kidneys produce dilute urine",
          "Vasodilation and sweating to lose heat, plus less ADH so extra water leaves in the urine",
          "Vasodilation and sweating to lose heat, plus more ADH so the kidneys reabsorb more water",
          "Vasoconstriction and reduced sweating to save water, plus more insulin to raise blood glucose",
        ],
        answerIndex: 2,
        explanation:
          "The hypothalamus coordinates both thermoregulation and osmoregulation simultaneously: high core temperature triggers vasodilation and sweating to dissipate heat, while sweat water loss concentrates the blood, stimulating pituitary ADH release so collecting ducts reabsorb more water. Students often forget that heavy sweating links directly to high ADH secretion.",
        difficulty: "core",
        hints: [
          "Treat the two stresses separately first: (1) body is too HOT, (2) blood is DEHYDRATED from sweating.",
          "Combine the cooling responses with the water-conserving ADH response.",
        ],
        strategy: "Synoptic link: Heat → vasodilation + sweating; Dehydration → MORE ADH",
        guideRef: "Homeostasis: Temperature Control",
      },
      {
        id: "bio-coordination-bm6-13",
        question:
          "A volunteer moves from a hot room (38 °C) into a cold room (10 °C). Which row correctly predicts skin arteriole width, sweat output, and hair erector muscle state at 10 °C compared with 38 °C?",
        options: [
          "Arterioles narrower (vasoconstricted); sweat output much lower; hair erector muscles contracted",
          "Arterioles wider (vasodilated); sweat output much lower; hair erector muscles relaxed",
          "Arterioles narrower (vasoconstricted); sweat output much higher; hair erector muscles relaxed",
          "Arterioles wider (vasodilated); sweat output much higher; hair erector muscles contracted",
        ],
        answerIndex: 0,
        explanation:
          "In the 10 °C cold room, the hypothalamus triggers heat-conserving responses: skin arterioles narrow (vasoconstriction) to keep blood away from the surface, sweat secretion drops sharply to avoid evaporative cooling, and hair erector muscles contract so hairs stand on end to trap insulating air. Students commonly slip on hair erector muscle contraction versus relaxation.",
        difficulty: "core",
        hints: [
          "Check each of the three effectors for a COLD (10 °C) environment.",
          "Eliminate any row that combines a hot response (vasodilation or relaxed erector muscles) with cold air.",
        ],
        strategy: "Audit all three thermoregulatory effectors column by column",
        guideRef: "Homeostasis: Temperature Control",
      },
      {
        id: "bio-coordination-bm6-14",
        question:
          "A farmer sprays a wheat field (narrow-leaved monocot crop) with a selective synthetic auxin weedkiller (2,4-D) to control broad-leaved weeds. What is the biological outcome?",
        options: [
          "The wheat absorbs all the synthetic auxin and doubles in height while the weeds remain dormant",
          "Both the wheat and the broad-leaved weeds stop producing chlorophyll and die equally quickly",
          "The broad-leaved weeds are prevented from elongating at all while the wheat roots stop gravitropism",
          "The broad-leaved weeds undergo uncontrolled abnormal growth and die, leaving the wheat largely unharmed",
        ],
        answerIndex: 3,
        explanation:
          "Broad-leaved weeds (dicots) are far more sensitive to high concentrations of synthetic auxins like 2,4-D than narrow-leaved grasses and cereal crops (monocots). The weeds are forced into uncontrolled, abnormal growth and die, reducing competition while leaving the wheat crop largely unharmed. A common trap is thinking auxin weedkillers work by blocking growth rather than over-stimulating it.",
        difficulty: "core",
        hints: [
          "Does a high concentration of synthetic auxin stop broad-leaved weeds growing, or force abnormal overgrowth?",
          "Wheat is a narrow-leaved monocot grass — how sensitive is it compared with broad-leaved dicot weeds?",
        ],
        strategy: "Synthetic auxin herbicide = over-stimulates sensitive broad-leaved dicots; spares monocot crops",
        guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
      },
      {
        id: "bio-coordination-bm6-15",
        question:
          "A buried seed germinates in completely dark soil, grows its shoot straight upward until it breaks through the surface, and then bends towards a sunlit gap between taller trees. Which sequence of tropisms guides these two stages?",
        options: [
          "Positive phototropism underground, followed by negative gravitropism above ground",
          "Negative gravitropism underground, followed by positive phototropism above ground",
          "Positive gravitropism underground, followed by negative phototropism above ground",
          "Negative phototropism underground, followed by positive gravitropism above ground",
        ],
        answerIndex: 1,
        explanation:
          "In total darkness beneath the soil there is no light stimulus, so negative gravitropism (growing upward against gravity) brings the shoot to the surface. Once above ground, positive phototropism bends the shoot towards the directional sunlight for photosynthesis. Students often mislabel upward shoot growth as 'positive' gravitropism because 'up' feels positive, when growing against gravity is negative gravitropism.",
        difficulty: "core",
        hints: [
          "Can a shoot respond to light while buried in completely dark soil?",
          "Gravity pulls downwards — so is growing UPWARDS positive or negative gravitropism?",
        ],
        strategy: "Against gravity = NEGATIVE gravitropism; Towards light = POSITIVE phototropism",
        guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
      },
      {
        id: "bio-coordination-bm6-16",
        question:
          "A student cuts off two shoot tips. On Seedling 1, she replaces the tip on top of a permeable gelatin block; on Seedling 2, she replaces the tip on top of an impermeable mica sheet. Both are lit from the right. Which results confirm a diffusing chemical causes phototropism?",
        options: [
          "Both seedlings bend equally towards the right-hand light because the tips remain alive",
          "Neither seedling bends towards the light because cutting the stem breaks the plant's nerves",
          "Seedling 1 bends towards the right-hand light, while Seedling 2 neither elongates normally nor bends",
          "Seedling 2 bends towards the right-hand light, while Seedling 1 bends away to the left",
        ],
        answerIndex: 2,
        explanation:
          "Auxin is a water-soluble chemical that can diffuse through permeable gelatin into the shoot below, allowing Seedling 1 to establish an auxin gradient and bend towards the light. Impermeable mica blocks chemical diffusion from the tip of Seedling 2, preventing normal elongation and bending. A frequent misconception is claiming plants use nerves or that any cut automatically stops auxin passing through gelatin.",
        difficulty: "challenge",
        hints: [
          "Compare what can pass through a permeable gelatin block versus a waterproof mica sheet.",
          "If a chemical made in the tip must travel downwards to cause bending, which seedling allows that?",
        ],
        strategy: "Permeable gelatin passes auxin (bends); impermeable mica blocks auxin (no bending)",
        guideRef: "Nervous vs Hormonal Control and Plant Tropisms",
      },
      {
        id: "bio-coordination-bm6-17",
        question:
          "At bright midday, a green leaf photosynthesises much faster than it respires; at midnight in complete darkness, it only respires. Which net metabolic waste gas diffuses out of the stomata at midday versus midnight?",
        options: [
          "Midday: carbon dioxide only; Midnight: oxygen only",
          "Midday: carbon dioxide and urea; Midnight: oxygen and water",
          "Midday: no gas diffuses out; Midnight: oxygen diffuses out",
          "Midday: net oxygen diffuses out; Midnight: carbon dioxide diffuses out",
        ],
        answerIndex: 3,
        explanation:
          "In bright daylight, photosynthesis exceeds respiration, so excess oxygen is excreted by diffusion out through stomata. In darkness at midnight, photosynthesis stops while aerobic respiration continues, so carbon dioxide is excreted by diffusion out through stomata. A common student trap is thinking plants stop respiring during the day or excrete oxygen at night.",
        difficulty: "core",
        hints: [
          "Which process stops completely in darkness, and which process runs 24 hours a day?",
          "Identify the waste gas produced in excess during each time of day.",
        ],
        strategy: "Midday (photosynthesis > respiration) → net O₂ out; Midnight (respiration only) → CO₂ out",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm6-18",
        question:
          "Over two hours, Volunteer P drinks 1.2 dm³ of water and produces 680 cm³ of pale urine, while Volunteer Q exercises without drinking and produces 85 cm³ of dark urine. What is the ratio of P's urine volume to Q's, and who had higher blood ADH?",
        options: [
          "8 : 1; Volunteer Q had higher blood ADH concentration",
          "8 : 1; Volunteer P had higher blood ADH concentration",
          "4 : 1; Volunteer Q had higher blood ADH concentration",
          "1 : 8; Volunteer P had higher blood ADH concentration",
        ],
        answerIndex: 0,
        explanation:
          "Dividing 680 cm³ by 85 cm³ gives an exact ratio of 8 : 1 (P : Q). Because Volunteer Q lost water by sweating without drinking, their concentrated blood triggered higher pituitary ADH secretion to make the collecting ducts more permeable and conserve water, producing a small volume of dark urine. A common trap is associating the larger urine volume with higher ADH.",
        difficulty: "challenge",
        hints: [
          "Divide 680 by 85 to simplify the ratio P : Q.",
          "Remember that HIGH ADH causes MORE water reabsorption, leaving a SMALLER volume of darker urine.",
        ],
        strategy: "Simplify volume ratio first, then match small dark urine → HIGH ADH",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm6-19",
        question:
          "A patient develops a pituitary gland condition in which zero ADH is released into the blood, even during severe dehydration. What symptoms directly result?",
        options: [
          "Collecting ducts reabsorb almost all water, causing tiny volumes of very dark urine",
          "Glomerular ultrafiltration stops completely, causing high plasma protein levels in urine",
          "Collecting ducts remain impermeable to water, causing huge volumes of very dilute urine and intense thirst",
          "Active transport of glucose in the PCT stops, causing sweet urine and low blood sugar",
        ],
        answerIndex: 2,
        explanation:
          "Without ADH from the pituitary gland, the collecting duct walls remain poorly permeable to water even when blood is concentrated. Very little water can be reabsorbed back into the blood, so the patient excretes huge volumes of extremely dilute urine and suffers constant thirst. Students frequently confuse lack of ADH (dilute, glucose-free urine) with lack of insulin (glucose in urine).",
        difficulty: "challenge",
        hints: [
          "Recall how collecting duct permeability behaves when ADH levels are very low or zero.",
          "Do not confuse ADH deficiency (water reabsorption failure) with insulin deficiency (blood glucose control).",
        ],
        strategy: "Zero ADH → impermeable collecting duct → minimal water reabsorption → huge dilute urine",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
      },
      {
        id: "bio-coordination-bm6-20",
        question:
          "Which sequence accurately describes how pituitary and ovarian hormones coordinate follicle development, uterus lining repair, and ovulation around day 14 of the menstrual cycle?",
        options: [
          "Pituitary LH matures a follicle and stimulates progesterone, which repairs the uterus lining, inhibits oestrogen, and triggers an FSH surge",
          "Pituitary FSH matures a follicle and stimulates oestrogen, which repairs the uterus lining, inhibits FSH, and triggers an LH surge for ovulation",
          "Ovarian oestrogen matures a follicle and stimulates FSH, which breaks down the uterus lining, inhibits LH, and triggers progesterone release",
          "Corpus luteum progesterone matures a follicle and stimulates LH, which repairs the uterus lining, inhibits oestrogen, and triggers an FSH surge",
        ],
        answerIndex: 1,
        explanation:
          "Pituitary FSH matures an ovarian follicle and stimulates the ovary to secrete oestrogen; rising oestrogen repairs the uterus lining, inhibits further FSH secretion, and triggers a pituitary LH surge that causes ovulation around day 14. A common exam trap is swapping the roles of FSH and LH, or placing progesterone before ovulation instead of after it.",
        difficulty: "challenge",
        hints: [
          "Start with the pituitary hormone that matures the follicle, then trace the ovarian hormone it stimulates.",
          "Remember that progesterone rises AFTER ovulation (from the corpus luteum), not before.",
        ],
        strategy: "Timeline: FSH → follicle + oestrogen → lining repaired + FSH inhibited + LH surge → ovulation",
        guideRef: "Excretion, the Kidney Nephron & ADH Osmoregulation (2.70–2.71 & Triple 2.72B–2.79B)",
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
