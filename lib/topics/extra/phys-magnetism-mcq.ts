import type { MCQ, Paper } from "../../types";
import type { ExtraMcqBundle } from "./merge";

const p1Extra: MCQ[] = [
  {
    id: "phys-magnetism-bm1-11",
    question:
      "A student holds a strong bar magnet close to a strip of copper foil and a strip of aluminium foil. What happens to the two metal strips?",
    options: [
      "Neither strip is attracted nor repelled because both metals are non-magnetic",
      "Both strips are strongly repelled because non-magnetic metals oppose magnets",
      "The copper strip is attracted weakly while the aluminium strip is repelled",
      "Both strips are attracted weakly because every metal contains magnetic domains",
    ],
    answerIndex: 0,
    explanation:
      "Copper and aluminium are non-magnetic materials, so they are completely unaffected by a stationary magnet — they are neither attracted nor repelled. A very common misconception is thinking that all metals are magnetic or that non-magnetic materials are repelled by magnets.",
    difficulty: "warmup",
    hints: [
      "Recall the four magnetic materials at IGCSE: iron, steel, nickel and cobalt.",
      "Does a non-magnetic material repel a magnet, or is it simply unaffected?",
    ],
    strategy: "Non-magnetic materials experience no static magnetic attraction or repulsion",
    guideRef: "Magnets, Poles and Magnetic Fields",
  },
  {
    id: "phys-magnetism-bm1-12",
    question:
      "Outside a bar magnet, magnetic field lines point from the north pole to the south pole. Inside the body of the bar magnet itself, how do the field lines continue?",
    options: [
      "They stop completely at both ends because no field exists inside solid metal",
      "They run straight from the north pole to the south pole inside the magnet too",
      "They curve outwards through the middle of the bar to form open-ended branches",
      "They run from the south pole to the north pole to form continuous closed loops",
    ],
    answerIndex: 3,
    explanation:
      "Magnetic field lines always form unbroken closed loops: outside a bar magnet they curve from N to S, and inside the magnet they continue from S back to N. Students often assume field lines simply start at N and end at S, or run N to S inside as well as outside.",
    difficulty: "warmup",
    hints: [
      "Magnetic field lines never start or stop abruptly — they always form closed loops.",
      "If the lines go from N to S outside the magnet, which way must they travel inside to complete the loop?",
    ],
    strategy: "Trace a complete loop: N → S outside, S → N inside",
    guideRef: "Magnets, Poles and Magnetic Fields",
  },
  {
    id: "phys-magnetism-bm1-13",
    question:
      "Two identical bar magnets are placed in a straight line with their south poles facing each other a few centimetres apart. What is true at the exact midpoint (neutral point) between the two south poles?",
    options: [
      "The magnetic field is twice as strong because both south poles reinforce each other",
      "The resultant magnetic field is zero because the two equal fields cancel out",
      "The field lines run straight and parallel across the gap from one pole to the other",
      "A plotting compass needle placed there spins continuously at high speed",
    ],
    answerIndex: 1,
    explanation:
      "Between two identical like poles (S facing S), the field lines bow outward away from the centre and the two individual fields point in opposite directions with equal strength at the midpoint, cancelling to give a resultant field of zero (a neutral point). A frequent trap is confusing like poles with unlike poles, where parallel lines cross the gap.",
    difficulty: "core",
    hints: [
      "Check whether the facing poles are like poles (S–S) or unlike poles (N–S).",
      "Think about what a 'neutral point' means for the resultant magnetic field strength.",
    ],
    strategy: "Like poles facing → bowing lines and a zero-field neutral point midway between them",
    guideRef: "Magnets, Poles and Magnetic Fields",
  },
  {
    id: "phys-magnetism-bm1-14",
    question:
      "A student brings one end of an unknown metal bar X close to the north pole of a known bar magnet and observes strong attraction. What can the student reliably conclude about bar X?",
    options: [
      "Bar X must definitely be a permanent magnet with its south pole facing the magnet",
      "Bar X must be made of copper or aluminium because only non-magnetic metals attract",
      "Bar X is either a permanent magnet or an unmagnetised magnetic material like iron",
      "Bar X must be an unmagnetised steel bar because permanent magnets only repel each other",
    ],
    answerIndex: 2,
    explanation:
      "Strong attraction to a north pole occurs either if bar X is a permanent magnet presenting its south pole OR if bar X is an unmagnetised magnetic material (such as iron, steel, nickel or cobalt) that acquires an induced south pole. Students often fall into the trap of treating attraction as proof of a permanent magnet — only repulsion proves that an object is itself a magnet.",
    difficulty: "core",
    hints: [
      "Does a bar magnet attract an unmagnetised iron nail as well as another magnet?",
      "Consider why repulsion, rather than attraction, is the only sure test for a permanent magnet.",
    ],
    strategy: "Attraction happens for both unlike poles and unmagnetised magnetic materials; only repulsion confirms a magnet",
    guideRef: "Magnets, Poles and Magnetic Fields",
  },
  {
    id: "phys-magnetism-bm1-15",
    question:
      "Extension (beyond 4PH1): A teacher wants to demagnetise a permanent steel bar magnet using a solenoid and a power supply. Which procedure will successfully demagnetise the steel bar?",
    options: [
      "Place it inside a solenoid carrying a large steady direct current and leave it still",
      "Place it inside a solenoid carrying a direct current and rapidly switch off the supply",
      "Place it outside a solenoid carrying alternating current and hold it next to one end",
      "Place it inside a solenoid carrying alternating current and slowly withdraw it far away",
    ],
    answerIndex: 3,
    explanation:
      "Slowly withdrawing a magnet from a solenoid carrying alternating current exposes it to a steadily reversing, gradually weakening magnetic field that leaves its magnetic domains randomly oriented. A common mistake is choosing a direct-current solenoid, which actually magnetises steel rather than demagnetising it.",
    difficulty: "core",
    hints: [
      "Demagnetising requires jumbling the aligned domains back into random directions.",
      "Recall whether magnetising uses d.c. or a.c., and why the bar must be withdrawn slowly.",
    ],
    strategy: "d.c. solenoid magnetises; slowly withdrawing from an a.c. solenoid demagnetises",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm1-16",
    question:
      "Extension (beyond 4PH1): A permanent steel bar magnet is dropped repeatedly onto a hard concrete floor and then heated strongly in a Bunsen burner flame. What happens to the magnet and why?",
    options: [
      "It loses its magnetism because jolts and thermal vibration jumble the domain alignment",
      "Its north and south poles swap places because heating reverses the magnetic field",
      "Its magnetism becomes stronger because heating lets domains lock together more tightly",
      "It turns into soft iron permanently because high temperature removes carbon from steel",
    ],
    answerIndex: 0,
    explanation:
      "Hammering or dropping a magnet gives mechanical jolts, and strong heating (above the Curie temperature) gives intense thermal vibration; both knock the aligned magnetic domains back into random directions, demagnetising the bar. Students sometimes think heating or impacts merely swap the poles or increase strength.",
    difficulty: "core",
    hints: [
      "What microscopic alignment gives a permanent magnet its magnetic field?",
      "Think about what strong heating and repeated mechanical impacts do to that ordered alignment.",
    ],
    strategy: "Heating, hammering/dropping, or an a.c. solenoid all demagnetise by randomising domains",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm1-17",
    question:
      "Three unmagnetised soft-iron paperclips hang end-to-end in a vertical chain beneath the north (N) pole of a bar magnet. What are the induced poles at the top and bottom of the lowest (third) paperclip?",
    options: [
      "Top is a north (N) pole and bottom is a south (S) pole",
      "Top is a south (S) pole and bottom is a north (N) pole",
      "Both the top and bottom are south (S) poles due to induction",
      "Only the first paperclip is magnetised, so the third has no poles",
    ],
    answerIndex: 1,
    explanation:
      "By induced magnetism, the top of the first paperclip nearest the magnet's N pole becomes an S pole and its bottom becomes an N pole. This induces an S pole at the top of the second paperclip (bottom N), which in turn induces an S pole at the top of the third paperclip and an N pole at its bottom. A common error is thinking the polarity alternates oppositely on each clip or that induction cannot pass down a chain.",
    difficulty: "core",
    hints: [
      "Trace the chain one paperclip at a time using 'unlike poles attract' at every touching joint.",
      "Clip 1 top = S, bottom = N → what must Clip 2 top and bottom be, and then Clip 3?",
    ],
    strategy: "At every contact in an induced chain, the touching ends are unlike poles (N touches S)",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm1-18",
    question:
      "Extension (beyond 4PH1): Which pair of methods will BOTH successfully turn an unmagnetised steel needle into a permanent magnet?",
    options: [
      "Heating it strongly in a flame, or withdrawing it slowly from an a.c. solenoid",
      "Hammering it on a bench, or stroking it back and forth in both directions",
      "Placing it near a copper bar, or withdrawing it slowly from an a.c. solenoid",
      "Stroking it repeatedly one way with one pole, or placing it in a d.c. solenoid",
    ],
    answerIndex: 3,
    explanation:
      "A permanent magnet is made from steel either by stroking it repeatedly in one direction with one pole of a permanent magnet or by placing it inside a solenoid carrying a large direct current; both methods align the magnetic domains. A frequent trap is mixing up magnetising methods with demagnetising methods such as heating, hammering, or withdrawing from an a.c. solenoid.",
    difficulty: "challenge",
    hints: [
      "Separate methods that ALIGN magnetic domains from methods that JUMBLE them.",
      "Which type of current in a solenoid magnetises steel rather than demagnetising it?",
    ],
    strategy: "Magnetise = one-way stroking or d.c. solenoid; demagnetise = heat, hammer, or a.c. solenoid",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm1-19",
    question:
      "On a map of a non-uniform magnetic field, point P lies where field lines are closely packed and point due east, while point Q lies where field lines are widely spaced and point due south. How would a tiny free north pole move if placed at P compared with Q?",
    options: [
      "Weaker force due west at P, and stronger force due north at Q",
      "Equal force at both points, directed west at P and north at Q",
      "Stronger force due east at P, and weaker force due south at Q",
      "Stronger force due west at P, and weaker force due north at Q",
    ],
    answerIndex: 2,
    explanation:
      "The direction of a magnetic field line is defined as the direction a free north pole would move (so east at P and south at Q), and closer field lines indicate a stronger magnetic field (so stronger at P than at Q). Students often invert the spacing rule or assume a free north pole moves opposite to the arrows.",
    difficulty: "challenge",
    hints: [
      "Recall two rules of magnetic field lines: what does line spacing show, and what do the arrows show?",
      "Denser lines = stronger field; arrows show the force direction on a free north pole.",
    ],
    strategy: "Read both strength (line density) and direction (force on a free N pole) directly from field lines",
    guideRef: "Magnets, Poles and Magnetic Fields",
  },
  {
    id: "phys-magnetism-bm1-20",
    question:
      "A student hangs two identical vertical chains from the north pole of a strong magnet: one chain of three soft-iron nails and one chain of three steel nails. The magnet is then pulled far away from both chains. What is observed?",
    options: [
      "The soft-iron nails fall apart quickly while the steel nails remain clinging together",
      "The steel nails fall apart quickly while the soft-iron nails remain clinging together",
      "Both chains stay clinging together because induced magnetism is always permanent",
      "Both chains fall apart immediately because neither metal keeps any induced magnetism",
    ],
    answerIndex: 0,
    explanation:
      "Soft iron is a magnetically soft (temporary) material, so once the external field is removed its domains quickly lose alignment and the iron nails fall apart. Steel is magnetically hard, so it retains most of its induced magnetism and its nails continue attracting one another. A classic exam trap is swapping the properties of soft iron and steel.",
    difficulty: "challenge",
    hints: [
      "Contrast magnetically soft (soft iron) with magnetically hard (steel) once the external magnet is removed.",
      "Which material loses induced magnetism easily, and which retains it?",
    ],
    strategy: "Soft iron = temporary magnet (falls apart); steel = permanent magnet (stays magnetised)",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
];

const p2Extra: MCQ[] = [
  {
    id: "phys-magnetism-bm2-11",
    question:
      "A long straight wire passes vertically downward through a horizontal card, carrying conventional current from top to bottom. Viewed from above the card, in which direction do the circular magnetic field lines point?",
    options: [
      "Anticlockwise around the wire",
      "Radially outward from the wire",
      "Clockwise around the wire",
      "Straight downward along the wire",
    ],
    answerIndex: 2,
    explanation:
      "Using the right-hand grip rule, point your right thumb downward in the direction of the conventional current; viewed from above, your curled fingers point clockwise. A common mistake is using the left hand or assuming every straight wire has an anticlockwise field regardless of current direction.",
    difficulty: "warmup",
    hints: [
      "Apply the right-hand grip rule: right thumb points in the direction of conventional current.",
      "Point your right thumb straight down and look at the curl of your fingers from above.",
    ],
    strategy: "Right-hand grip rule: thumb downward → fingers curl clockwise when viewed from above",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-12",
    question:
      "A straight vertical wire carries a steady 5.0 A current through a horizontal sheet of card. How do the magnetic field lines at a distance of 2 cm from the wire compare with those at 8 cm from the wire?",
    options: [
      "The circles at 2 cm are closer together because the magnetic field is stronger near the wire",
      "The circles at 8 cm are closer together because the field builds up further from the wire",
      "The circles are equally spaced at 2 cm and 8 cm because the current is steady everywhere",
      "The lines are circular at 2 cm but become straight parallel lines pointing upward at 8 cm",
    ],
    answerIndex: 0,
    explanation:
      "Around a long straight current-carrying wire, the concentric circular field lines are closer together near the wire and spread further apart with increasing distance, showing that the magnetic field weakens as distance from the wire increases. A frequent error is drawing equally spaced circles as if the field were uniform.",
    difficulty: "warmup",
    hints: [
      "Does a wire's magnetic field get stronger or weaker as you move further away from it?",
      "Remember that closer field lines always represent a stronger magnetic field.",
    ],
    strategy: "Straight wire field: concentric circles packed closest near the wire and wider apart further out",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-13",
    question:
      "A flat circular coil of wire carries a steady direct current. Where is the magnetic field produced by this circular coil most concentrated?",
    options: [
      "Far outside the rim of the coil where the field lines spread widest",
      "Only at the battery terminals connecting the supply to the coil",
      "In a neutral zero-field zone directly at the middle of the loop",
      "Passing straight through the centre of the circular coil",
    ],
    answerIndex: 3,
    explanation:
      "Every short segment around a circular loop contributes circular field lines that point in the same direction through the inside of the loop, so the magnetic field is concentrated through the centre of the coil. Students sometimes confuse the centre of a current loop with a neutral point between two like magnetic poles.",
    difficulty: "core",
    hints: [
      "Apply the right-hand grip rule to both the left and right edges of a circular loop.",
      "Do the fields from opposite sides of the loop cancel or add together at the centre?",
    ],
    strategy: "A flat circular coil concentrates magnetic field lines through its centre",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-14",
    question:
      "Looking face-on at the left end of a current-carrying solenoid, the conventional current flows clockwise. The battery connections to the solenoid are then reversed. Which magnetic pole now faces you at the left end?",
    options: [
      "A south pole, because reversing the battery leaves the poles unchanged",
      "A north pole, because the current now flows anticlockwise at that end",
      "No pole at all, because reversing the current demagnetises the solenoid",
      "Both north and south poles simultaneously at the left end of the coil",
    ],
    answerIndex: 1,
    explanation:
      "Originally, clockwise current at the left end produces a south pole (end rule: clockwise = S). Reversing the battery reverses the current so it now flows anticlockwise when viewed from the left end, turning that end into a north pole (aNticlockwise = N). A common slip is stopping after identifying the initial pole and forgetting the reversal step.",
    difficulty: "core",
    hints: [
      "First use the solenoid end rule: clockwise = S, anticlockwise = N.",
      "Now reverse the direction of the current — clockwise becomes anticlockwise.",
    ],
    strategy: "Track two steps: initial direction → reversed direction → apply solenoid end rule",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-15",
    question:
      "When the switch of an electric bell is held closed, why does the striker hit the gong repeatedly instead of striking once and staying pressed against it?",
    options: [
      "The power supply automatically alternates direction fifty times per second to shake the arm",
      "The gong becomes magnetised with the same pole and pushes the striker away after impact",
      "Pulling the armature forward breaks the contacts, switching off the magnet so the spring resets it",
      "The iron core heats up on contact and temporarily loses its magnetism until it cools down",
    ],
    answerIndex: 2,
    explanation:
      "When current flows, the electromagnet attracts the soft-iron armature so the striker hits the gong; this movement opens the contact screw, breaking the circuit. The soft-iron electromagnet switches off, the spring pulls the armature back to remake the circuit, and the cycle repeats continuously. A common trap is thinking an electric bell only works because of alternating mains current.",
    difficulty: "core",
    hints: [
      "Follow the circuit loop through the springy contact mounted on the armature.",
      "What happens to the circuit—and therefore to the electromagnet—the moment the armature pulls away from the contact?",
    ],
    strategy: "Electric bell cycle: current on → attract & strike → contact breaks → magnet off → spring returns → repeat",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-16",
    question:
      "A horizontal current-carrying solenoid has its north (N) pole at the right-hand end and its south (S) pole at the left-hand end. Which best describes the magnetic field INSIDE the solenoid?",
    options: [
      "Zero everywhere along the hollow axis because opposing turns cancel out",
      "Nearly uniform lines pointing from the right (N) end toward the left (S) end",
      "Concentric circular loops wrapped around the outside of the central axis",
      "Nearly uniform lines pointing from the left (S) end toward the right (N) end",
    ],
    answerIndex: 3,
    explanation:
      "Inside a solenoid the magnetic field is strong and nearly uniform (parallel, evenly spaced lines), running along the axis from the S end to the N end before emerging from the N end and looping back to the S end outside. Students frequently pick N to S inside, forgetting that N to S applies outside the magnet/solenoid so the lines form closed loops.",
    difficulty: "core",
    hints: [
      "A solenoid's field pattern matches a bar magnet: lines emerge from the N end and enter the S end.",
      "To form continuous closed loops, which way must the lines run inside the coil?",
    ],
    strategy: "Inside a solenoid (as inside a bar magnet), field lines run uniformly from S to N",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-17",
    question:
      "A student slides a solid copper rod into the hollow centre of a current-carrying solenoid to try to increase its magnetic field strength. Compared with the air-filled solenoid carrying the same current, what happens to the field strength?",
    options: [
      "It remains virtually unchanged because copper is non-magnetic and cannot be magnetised",
      "It increases dramatically because copper is a better electrical conductor than soft iron",
      "It drops to zero because the copper rod completely blocks the solenoid's magnetic field",
      "It reverses polarity because copper induces an opposite magnetic field inside the coil",
    ],
    answerIndex: 0,
    explanation:
      "An electromagnet core amplifies the magnetic field only if the core material is magnetic (specifically soft iron, which becomes strongly magnetised by induction). Because copper is non-magnetic, inserting a copper rod does not amplify the field. A classic trap is confusing good electrical conductivity with magnetic properties.",
    difficulty: "core",
    hints: [
      "Is copper one of the magnetic materials (iron, steel, nickel, cobalt)?",
      "Why does a soft-iron core strengthen a solenoid's field?",
    ],
    strategy: "Only a magnetic core (soft iron) amplifies an electromagnet; good electrical conductors like copper do not",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-18",
    question:
      "Two long straight parallel wires carry electric currents in OPPOSITE directions. What force acts between the wires, and why?",
    options: [
      "They attract because their circular fields cancel in the space between them",
      "They experience zero force because opposite currents completely cancel all fields",
      "They repel because their circular fields point the same way and reinforce between them",
      "They attract only when the two opposite currents have identical magnitudes",
    ],
    answerIndex: 2,
    explanation:
      "By the right-hand grip rule, when two parallel wires carry currents in opposite directions, their circular magnetic fields point in the same direction in the gap between them and reinforce, creating a stronger field between the wires than outside and pushing them apart (repulsion). A common mistake is thinking 'opposites attract' applies to current directions—that rule applies to magnetic poles and electric charges, whereas opposite currents repel.",
    difficulty: "challenge",
    hints: [
      "Sketch one wire with current into the page (clockwise field) and a neighbour with current out of the page (anticlockwise field).",
      "Check whether the two fields point in the SAME direction or OPPOSITE directions in the gap between the wires.",
    ],
    strategy: "Parallel currents: SAME direction attracts; OPPOSITE directions repel (fields reinforce between them)",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-19",
    question:
      "A student replaces the soft-iron core inside an electric bell's electromagnet with a hardened steel core. When the bell switch is pressed and held down, what is the most likely fault?",
    options: [
      "The striker does not move at all because steel cannot be magnetised by a solenoid",
      "The striker hits the gong once and stays stuck because the steel core remains magnetised",
      "The striker vibrates twice as fast because steel loses its magnetism faster than soft iron",
      "The bell rings normally at first and then reverses direction every half-second",
    ],
    answerIndex: 1,
    explanation:
      "When the switch is pressed, the steel core becomes magnetised and pulls the striker onto the gong, breaking the contacts. However, because steel is magnetically hard it retains its magnetism even after the current stops, so it keeps holding the armature against the gong instead of releasing it. Students sometimes mistakenly think steel cannot be magnetised at all by an electromagnet.",
    difficulty: "challenge",
    hints: [
      "What must the core of an electric bell do the instant the contact opens and current drops to zero?",
      "Compare how steel behaves vs soft iron once current stops flowing.",
    ],
    strategy: "Steel retains magnetism when current stops → armature stays attracted → bell strikes only once",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
  {
    id: "phys-magnetism-bm2-20",
    question:
      "A long straight vertical wire carries a large conventional current straight upward. A plotting compass is placed directly east of the wire, where the wire's field is much stronger than the Earth's field. In which direction does the north end of the compass needle point?",
    options: [
      "Due south",
      "Due east",
      "Due west",
      "Due north",
    ],
    answerIndex: 3,
    explanation:
      "By the right-hand grip rule (thumb pointing upward), the circular magnetic field lines circulate anticlockwise when viewed from above. At a point directly east of the wire (the 3 o'clock position on an anticlockwise circle), the tangent to the circle points toward 12 o'clock — due north. A common trap is pointing the compass radially away from the wire (due east) or using the wrong hand (due south).",
    difficulty: "challenge",
    hints: [
      "Use the right-hand grip rule with your thumb pointing vertically upward to find whether the field circles clockwise or anticlockwise from above.",
      "Imagine a clock face viewed from above with 12 = north and 3 = east; which way does an anticlockwise arrow point at 3 o'clock?",
    ],
    strategy: "Draw the circular field from above, locate the compass position on the circle, and read the tangent arrow",
    guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
  },
];

const p3Extra: MCQ[] = [
  {
    id: "phys-magnetism-bm3-11",
    question: "What is the function of the carbon brushes in a simple d.c. electric motor?",
    options: [
      "To generate the uniform magnetic field across the spinning rectangular coil",
      "To make sliding electrical contact between the stationary supply and the commutator",
      "To reverse the magnetic poles of the permanent magnet every half-revolution",
      "To slow the armature down smoothly by adding mechanical braking friction",
    ],
    answerIndex: 1,
    explanation:
      "Carbon brushes press gently against the rotating split-ring commutator to maintain a sliding electrical connection from the stationary battery wires to the rotating coil without tangling the leads. A common misconception is confusing the brushes with the commutator itself or thinking their main purpose is creating a magnetic field.",
    difficulty: "warmup",
    hints: [
      "Think about the practical problem of feeding current from fixed wires into a coil that spins continuously.",
      "Which component actually reverses the current, and which component simply delivers current to it?",
    ],
    strategy: "Brushes = sliding electrical contact; split-ring commutator = current reversal every half-turn",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-12",
    question:
      "A horizontal current-carrying wire placed between the poles of a magnet is pushed vertically upward. The student then reverses BOTH the current direction AND the magnetic field direction. In which direction is the wire pushed now?",
    options: [
      "Vertically upward, because the two reversals cancel each other out",
      "Vertically downward, because any reversal of the setup flips the force",
      "Horizontally sideways, because the force rotates by ninety degrees",
      "There is zero force, because reversing both causes the fields to cancel",
    ],
    answerIndex: 0,
    explanation:
      "Reversing the current alone flips the force from upward to downward; reversing the magnetic field as well flips it back from downward to upward. Checking with Fleming's Left-Hand Rule confirms that flipping both First and seCond fingers leaves the thuMb pointing in its original direction. A common error is thinking any double change either cancels the force to zero or still reverses it.",
    difficulty: "warmup",
    hints: [
      "Apply one change at a time: first reverse only the current — what happens to the force direction?",
      "Now also reverse the magnetic field — what happens to that reversed force?",
    ],
    strategy: "One reversal flips the motor force; two simultaneous reversals restore the original direction",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-13",
    question:
      "A straight horizontal wire carries conventional current from left to right across the page. A uniform magnetic field points perpendicularly INTO the page. Using Fleming's Left-Hand Rule, in which direction does the magnetic force act on the wire?",
    options: [
      "Down the page",
      "Out of the page",
      "Up the page",
      "From right to left",
    ],
    answerIndex: 2,
    explanation:
      "Using Fleming's Left-Hand Rule: point the First finger (Field) perpendicularly into the page and the seCond finger (Current) from left to right across the page; the thuMb (Motion/force) then points straight up the page. The most frequent trap is accidentally using the right hand, which gives the opposite answer (down the page).",
    difficulty: "core",
    hints: [
      "Check you are using your LEFT hand: First = Field, seCond = Current, thuMb = Motion (force).",
      "Point your left index finger into the page and your left middle finger to the right — where does your thumb point?",
    ],
    strategy: "FLHR: First finger into page, second finger right → thumb points up the page",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-14",
    question:
      "A horizontal wire between the poles of a U-shaped magnet is pushed vertically upward when a direct current flows in it. The battery is then replaced by a low-frequency (1 Hz) alternating supply. How does the wire move now?",
    options: [
      "It is pushed steadily upward, because the magnet has not been changed",
      "It does not move at all, because an alternating current produces no magnetic field",
      "It rotates continuously, because an alternating supply acts like a split-ring commutator",
      "It moves up and down repeatedly, because the force reverses each time the current reverses",
    ],
    answerIndex: 3,
    explanation:
      "By Fleming's Left-Hand Rule, reversing the current while the magnetic field stays the same reverses the force on the wire. An alternating current reverses direction repeatedly, so the force is upward during one half of each cycle and downward during the other half, and the wire moves up and down. An alternating current still produces a magnetic field, and continuous rotation needs a coil and a commutator, not a single straight wire.",
    difficulty: "core",
    hints: [
      "What happens to the direction of the force on the wire when the current reverses but the magnet stays the same?",
      "An alternating current keeps reversing its direction, here about once every half second.",
    ],
    strategy: "Alternating current in a fixed magnetic field → force reverses every half cycle → wire moves to and fro",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-15",
    question:
      "The alternating current supplied to a moving-coil loudspeaker is changed so that both its amplitude and its frequency increase. How does the sound produced by the loudspeaker change?",
    options: [
      "It becomes louder and higher in pitch because the cone vibrates with larger amplitude and more times per second",
      "It becomes quieter and higher in pitch because faster vibration leaves less time for the cone to move",
      "It becomes louder and lower in pitch because a stronger magnetic force slows the cone down",
      "It stays at the same loudness and pitch because the permanent magnet inside the speaker is unchanged",
    ],
    answerIndex: 0,
    explanation:
      "A larger current amplitude produces a stronger motor-effect force on the speaker coil, so the paper cone vibrates with a larger amplitude and produces a louder sound. A higher alternating-current frequency makes the force reverse more times per second, so the cone vibrates at a higher frequency and produces a higher-pitched sound.",
    difficulty: "core",
    hints: [
      "Link alternating-current amplitude to the size of the motor-effect force and loudness.",
      "Link alternating-current frequency to how many times per second the cone vibrates and pitch.",
    ],
    strategy: "In a loudspeaker: larger a.c. amplitude → louder sound; higher a.c. frequency → higher pitch",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-16",
    question:
      "Suppose the split-ring commutator of a simple d.c. motor is removed so the coil ends stay permanently connected to the d.c. battery. When released from horizontal, how does the coil move?",
    options: [
      "It spins continuously in one direction at double its normal rotational speed",
      "It stays completely stationary in the horizontal position with zero torque",
      "It turns past vertical, reverses back, and oscillates around the vertical position",
      "It spins smoothly in the opposite direction because the current never reverses",
    ],
    answerIndex: 2,
    explanation:
      "Without a split-ring commutator, the current in each side of the coil never reverses when it crosses the vertical position; as soon as a side passes vertical, the unchanged force pulls it back again, causing the coil to oscillate back and forth around the vertical until it comes to rest. Students sometimes think the coil will not move at all or will simply spin backwards.",
    difficulty: "core",
    hints: [
      "Consider what happens to the force on each side of the coil just AFTER it swings past the vertical position.",
      "If the current does NOT reverse, does the force continue pushing the coil round or pull it back?",
    ],
    strategy: "No commutator → forces pull back after vertical → oscillation instead of continuous rotation",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-17",
    question:
      "In a simple d.c. motor, when the rectangular coil reaches the vertical position, the split in the commutator briefly breaks contact with the brushes so the turning effect drops to zero. What carries the coil past this vertical position?",
    options: [
      "A brief surge of high voltage induced by the permanent magnet poles",
      "The momentum of the spinning coil carrying it forward past vertical",
      "Electrostatic repulsion between the two halves of the split-ring commutator",
      "Gravitational pull acting downward on the lower side of the coil",
    ],
    answerIndex: 1,
    explanation:
      "At the exact vertical (dead-centre) position, the current momentarily cuts off and the magnetic torque is zero, but the moving coil has rotational momentum (inertia) that carries it slightly past vertical so the commutator halves reconnect with the opposite brushes and torque resumes in the same rotational sense. A common trap is inventing an electrostatic or induced-voltage kick across the gap.",
    difficulty: "core",
    hints: [
      "If the magnetic turning force is momentarily zero while the coil is already spinning, what keeps any moving object going?",
      "Think about Newton's first law and the momentum of the rotating coil.",
    ],
    strategy: "Rotational momentum carries a d.c. motor coil across the vertical dead-centre gap",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-18",
    question:
      "A beam of negatively charged electrons travels vertically downward through a uniform magnetic field pointing horizontally due north. In which direction is the magnetic force on the electron beam?",
    options: ["Due west", "Due east", "Due south", "Vertically upward"],
    answerIndex: 0,
    explanation:
      "Because electrons carry negative charge, conventional current flows OPPOSITE to the electron motion — so conventional current points vertically upward. Using Fleming's Left-Hand Rule with First finger (Field) pointing north and seCond finger (Conventional Current) pointing upward, the thuMb (force) points due west. The classic exam trap is pointing the second finger downward in the electron direction, which gives the opposite answer (due east).",
    difficulty: "challenge",
    hints: [
      "First find the direction of CONVENTIONAL current: opposite to the motion of negatively charged electrons.",
      "Now apply Fleming's Left-Hand Rule with Field = north and Conventional Current = vertically upward.",
    ],
    strategy: "For electrons, flip velocity first to get conventional current, then apply FLHR",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-19",
    question:
      "Extension (beyond 4PH1): In a practical d.c. electric motor, why is the rotating coil wound onto a soft-iron core placed between curved magnetic poles?",
    options: [
      "To prevent any current from flowing in the coil while it passes through the vertical position",
      "To convert the direct current from the battery into alternating current inside the brushes",
      "To keep the core permanently magnetised even after the motor is switched off",
      "To concentrate the magnetic field into a stronger radial field so the coil experiences a larger, steadier turning effect",
    ],
    answerIndex: 3,
    explanation:
      "A soft-iron core concentrates the magnetic field lines through the coil (increasing the field strength), and curved poles create a radial magnetic field so the plane of the coil stays parallel to the field lines for more of each rotation and the forces keep acting at their greatest distance from the axle, giving a larger and steadier turning effect. Soft iron is magnetically soft so it does not stay permanently magnetised.",
    difficulty: "challenge",
    hints: [
      "Think about what a soft-iron core does to magnetic field lines inside a coil.",
      "Curved poles shape the field radially so the coil sides cut across the field for more of the turn.",
    ],
    strategy: "Soft-iron core + curved poles → stronger radial magnetic field → larger, steadier motor torque",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
  {
    id: "phys-magnetism-bm3-20",
    question:
      "A horizontal straight wire carries conventional current from west to east inside a uniform magnetic field pointing vertically upward. Using Fleming's Left-Hand Rule, what is the direction of the force on the wire?",
    options: ["Due north", "Vertically downward", "Due south", "Due west"],
    answerIndex: 2,
    explanation:
      "Using Fleming's Left-Hand Rule: point the First finger (Field) vertically upward and the seCond finger (Current) due east; the thuMb (Motion/force) points due south. Pointing with the right hand by mistake, or reversing the current, gives the opposite direction (due north).",
    difficulty: "challenge",
    hints: [
      "Use your LEFT hand: First finger = Field (upward), seCond finger = Current (east).",
      "Face north so east is to your right: point your left index finger straight up and your left middle finger to the right — where does your thumb point?",
    ],
    strategy: "FLHR: First finger upward, second finger east → thumb points due south",
    guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
  },
];

const p4Extra: MCQ[] = [
  {
    id: "phys-magnetism-bm4-11",
    question:
      "Extension (beyond 4PH1): When using Fleming's Right-Hand Rule to find the direction of an induced current in a straight conductor moving through a magnetic field, what do the first finger, second finger and thumb represent, in order?",
    options: [
      "Motion of conductor, magnetic Field, induced Current",
      "Induced Current, magnetic Field, Motion of conductor",
      "Magnetic Field, Motion of conductor, induced Current",
      "Magnetic Field, induced Current, Motion of conductor",
    ],
    answerIndex: 3,
    explanation:
      "In Fleming's Right-Hand Rule (used for generators and induction), First finger = magnetic Field (N to S), seCond finger = induced Current, and thuMb = Motion of the conductor. A frequent error is swapping the roles of the thumb and the second finger or confusing which hand to use.",
    difficulty: "warmup",
    hints: [
      "Notice that the letter mnemonics are the same as in the Left-Hand Rule: First, seCond, thuMb.",
      "Match F = Field, C = induced Current, M = Motion.",
    ],
    strategy: "Right-Hand Rule = induction/generator; First = Field, seCond = induced Current, thuMb = Motion",
    guideRef: "Electromagnetic Induction and the A.C. Generator",
  },
  {
    id: "phys-magnetism-bm4-12",
    question:
      "At which orientation during the rotation of a simple a.c. generator coil is the induced e.m.f. momentarily ZERO?",
    options: [
      "When the plane of the coil is parallel to the field and the sides cut lines fastest",
      "When the plane of the coil is perpendicular to the field and sides move along lines",
      "When the coil rotates at its highest steady angular speed inside a strong magnet",
      "Never, because a continuously spinning coil always induces a non-zero voltage",
    ],
    answerIndex: 1,
    explanation:
      "When the plane of the coil is perpendicular to the magnetic field (vertical in a horizontal field), the long sides of the coil are momentarily moving parallel to the field lines instead of cutting across them, so the rate of change of flux is zero and the induced e.m.f. is zero. A very common exam trap is thinking the e.m.f. is maximum here because the maximum flux passes through the coil.",
    difficulty: "warmup",
    hints: [
      "Induced e.m.f. depends on the RATE of cutting field lines, not the amount of flux passing through.",
      "At which coil orientation do the moving sides slide parallel to the field lines without cutting them?",
    ],
    strategy: "Generator coil plane perpendicular to field → sides move parallel to lines → zero e.m.f.",
    guideRef: "Electromagnetic Induction and the A.C. Generator",
  },
  {
    id: "phys-magnetism-bm4-13",
    question:
      "Extension (beyond 4PH1): The north pole of a bar magnet is pushed rapidly toward the left end of a solenoid connected in a closed circuit. According to Lenz's law, what pole is induced at the left end of the solenoid, and why?",
    options: [
      "A north pole, to repel the approaching north pole and oppose its inward motion",
      "A south pole, to attract the approaching north pole and speed up its motion",
      "A south pole, because induced magnetism always creates an unlike pole nearby",
      "No magnetic pole forms because a copper coil cannot produce a magnetic field",
    ],
    answerIndex: 0,
    explanation:
      "By Lenz's law, the induced current flows so as to oppose the change causing it. Pushing a north pole into the left end induces a north pole at that end to repel the magnet and oppose its approach, conserving energy. A classic trap is applying static induced magnetism ('unlike pole attracts') instead of Lenz's law for a moving magnet in a coil.",
    difficulty: "core",
    hints: [
      "Lenz's law says the induced current creates a field that OPPOSES the magnet's motion.",
      "To oppose an approaching north pole, must the near end of the coil attract it or repel it?",
    ],
    strategy: "Approaching N pole → coil makes N pole to repel and oppose the motion (Lenz's law)",
    guideRef: "Electromagnetic Induction and the A.C. Generator",
  },
  {
    id: "phys-magnetism-bm4-14",
    question:
      "Extension (beyond 4PH1): A straight horizontal copper rod lies east–west in a uniform magnetic field pointing due north. The rod is moved vertically downward across the field lines. Using Fleming's Right-Hand Rule, in which direction is conventional current induced along the rod?",
    options: ["Due west", "Due north", "Due east", "Due south"],
    answerIndex: 2,
    explanation:
      "Using Fleming's Right-Hand Rule: point the First finger (Field) due north and the thuMb (Motion) vertically downward; the seCond finger (induced Current) then points due east. A common mistake is using the left hand by habit, which incorrectly predicts due west.",
    difficulty: "core",
    hints: [
      "Because motion is causing an induced current, use Fleming's RIGHT-Hand Rule.",
      "Point your right index finger north and your right thumb straight down — which way does your middle finger point?",
    ],
    strategy: "FRHR: First finger north, thumb down → second finger (induced current) points east",
    guideRef: "Electromagnetic Induction and the A.C. Generator",
  },
  {
    id: "phys-magnetism-bm4-15",
    question:
      "The coil of an a.c. generator is rotated at TWICE its original speed in the same magnetic field. How do the peak induced voltage and the frequency of the alternating output change?",
    options: [
      "Peak voltage doubles while the frequency stays unchanged",
      "Both the peak voltage and the frequency double",
      "Peak voltage stays unchanged while the frequency doubles",
      "Peak voltage quadruples while the frequency doubles",
    ],
    answerIndex: 1,
    explanation:
      "Rotating the coil twice as fast cuts the magnetic field lines at twice the rate (doubling the peak induced e.m.f.) AND completes twice as many full rotations each second (doubling the frequency of the a.c. output). Students frequently remember only one of these two effects — typically saying peak voltage doubles while forgetting that frequency doubles too.",
    difficulty: "core",
    hints: [
      "Think separately about (1) how fast field lines are cut, and (2) how many turns happen each second.",
      "Faster cutting changes amplitude; more turns per second changes frequency.",
    ],
    strategy: "Doubling generator speed doubles BOTH peak voltage (amplitude) and frequency",
    guideRef: "Electromagnetic Induction and the A.C. Generator",
  },
  {
    id: "phys-magnetism-bm4-16",
    question:
      "Why are the primary and secondary coils of a transformer wound on a closed soft-iron core?",
    options: [
      "To conduct electric current directly from the primary windings to the secondary windings",
      "To retain permanent magnetism so the transformer also works smoothly with steady d.c.",
      "To insulate the two coils thermally so neither coil can ever overheat under load",
      "To magnetise and demagnetise easily, channelling the changing magnetic flux between coils",
    ],
    answerIndex: 3,
    explanation:
      "Soft iron is magnetically soft, so it easily magnetises and demagnetises as the alternating current reverses, channelling and concentrating the changing magnetic flux from the primary coil through the secondary coil. A common misconception is thinking electrical current flows through the iron core itself from primary to secondary; the two coils are electrically insulated from the core.",
    difficulty: "core",
    hints: [
      "Does electrical current pass through the iron core from primary to secondary, or does magnetic flux?",
      "Why must the core be made of SOFT iron rather than steel or plastic?",
    ],
    strategy: "Soft-iron transformer core links the two coils magnetically by channelling changing flux",
    guideRef: "Transformers and the National Grid",
  },
  {
    id: "phys-magnetism-bm4-17",
    question:
      "A step-up transformer has 400 turns on its primary coil and steps a 230 V a.c. supply up to 1150 V. How many turns are on its secondary coil?",
    options: ["80", "1000", "2000", "4000"],
    answerIndex: 2,
    explanation:
      "Using the turns ratio equation Vp / Vs = Np / Ns, we get Ns = Np × (Vs / Vp) = 400 × (1150 / 230) = 400 × 5 = 2000 turns. A common trap is inverting the voltage ratio (400 × 230 / 1150 = 80 turns), which would make a step-down transformer instead of a step-up transformer.",
    difficulty: "core",
    hints: [
      "Use Vp / Vs = Np / Ns and rearrange for Ns.",
      "First find the voltage step-up factor 1150 / 230, then multiply Np = 400 by that factor.",
    ],
    strategy: "Sanity-check direction: step-up means Vs > Vp so Ns MUST be larger than Np",
    guideRef: "Transformers and the National Grid",
  },
  {
    id: "phys-magnetism-bm4-18",
    question:
      "An ideal step-down transformer reduces a 230 V mains supply to 11.5 V to power a halogen lamp drawing a secondary current of 4.0 A. What is the current in the primary coil?",
    options: ["0.20 A", "2.0 A", "4.0 A", "80 A"],
    answerIndex: 0,
    explanation:
      "For an ideal (100% efficient) transformer, Vp × Ip = Vs × Is, so Ip = (Vs × Is) / Vp = (11.5 × 4.0) / 230 = 46 / 230 = 0.20 A. Voltage drops by a factor of 20, so current rises by a factor of 20 from primary to secondary. A classic mistake is multiplying 4.0 A by 20 to get 80 A, forgetting that the higher-voltage side always carries the smaller current.",
    difficulty: "challenge",
    hints: [
      "Apply ideal transformer power conservation: Vp × Ip = Vs × Is.",
      "Compute the output power 11.5 × 4.0 = 46 W, then divide by Vp = 230 V.",
    ],
    strategy: "Ideal transformer: higher voltage side always carries the smaller current (VpIp = VsIs)",
    guideRef: "Transformers and the National Grid",
  },
  {
    id: "phys-magnetism-bm4-19",
    question:
      "In what order does electrical energy pass through transformers as it travels from a power station (25 kV) across the National Grid transmission cables (400 kV) to a domestic home (230 V)?",
    options: [
      "Step-down transformer at the power station, then step-up transformers near homes",
      "Step-up transformers only, raising the voltage in stages all the way to homes",
      "Step-down transformers only, lowering the voltage steadily from station to home",
      "Step-up transformer at the power station, then step-down transformers at substations",
    ],
    answerIndex: 3,
    explanation:
      "A step-up transformer at the power station raises the generated voltage (e.g. 25 kV) to very high transmission voltage (up to 400 kV) to minimise cable heating losses; step-down transformers at substations then reduce the voltage in stages down to 230 V for homes. Students sometimes reverse the two roles, thinking high voltage is needed inside homes rather than on long cables.",
    difficulty: "challenge",
    hints: [
      "Compare the three voltages in order: 25 kV → 400 kV → 230 V.",
      "Going from 25 kV to 400 kV needs a step-up; going from 400 kV to 230 V needs step-down stages.",
    ],
    strategy: "Track the voltage journey: 25 kV —(step-up)→ 400 kV —(step-down)→ 230 V",
    guideRef: "Transformers and the National Grid",
  },
  {
    id: "phys-magnetism-bm4-20",
    question:
      "A transmission cable delivers a fixed electrical power at a certain voltage. If a step-up transformer raises the transmission voltage to 4 times its original value (for the same transmitted power), how does the power wasted as heat in the cable change?",
    options: [
      "It decreases to one quarter of its original value",
      "It decreases to one sixteenth of its original value",
      "It decreases to one half of its original value",
      "It increases to four times its original value",
    ],
    answerIndex: 1,
    explanation:
      "For fixed power P = VI, raising V by a factor of 4 reduces the current I to 1/4 of its original value. Because heating loss in the cable is P_loss = I²R, the wasted power becomes (1/4)² = 1/16 of its original value. The most common exam trap is forgetting the square on I and picking one quarter.",
    difficulty: "challenge",
    hints: [
      "With P = VI fixed, what factor does the current I change by when V is multiplied by 4?",
      "Substitute that factor for I into P_loss = I²R — remember to square the factor!",
    ],
    strategy: "Fixed P: V × k → I ÷ k → cable loss (I²R) ÷ k²",
    guideRef: "Transformers and the National Grid",
  },
];

const extraPapers: Paper<MCQ>[] = [
  {
    id: "phys-magnetism-bankmcq-5",
    title: "Question Bank — MCQ Paper 5",
    description:
      "Applied magnetism, electromagnetism, motor effect and electromagnetic induction across practical scenarios.",
    questions: [
      {
        id: "phys-magnetism-bm5-01",
        question:
          "When mapping the magnetic field of a bar magnet on paper with a small plotting compass, why do you mark a dot at the tip of the needle and then move the compass so its tail sits over that dot?",
        options: [
          "To step along the direction of the field line smoothly from the north pole to the south pole",
          "To prevent the plotting compass from becoming demagnetised by resting in one spot",
          "To measure the exact magnetic flux density in tesla at each marked dot on the paper",
          "To ensure the plotted field lines cross over each other cleanly near the magnet's centre",
        ],
        answerIndex: 0,
        explanation:
          "Moving the compass tail onto each successive dot builds a continuous tangent chain tracing one magnetic field line from the north pole around to the south pole, with the arrow matching the needle's north end. Students sometimes think a plotting compass measures field strength numerically in tesla rather than tracing field shape and direction.",
        difficulty: "warmup",
        hints: [
          "Think about how joining consecutive compass-needle directions traces a curve.",
          "Does a plotting compass give a numerical tesla reading or a field-line direction?",
        ],
        strategy: "Tail-to-tip dot stepping with a plotting compass traces a single smooth N → S field line",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm5-02",
        question:
          "A student sprinkles iron filings onto a sheet of paper placed over a bar magnet and taps the paper gently. What does this experiment reveal, and what can it NOT show on its own?",
        options: [
          "It shows the direction of the field lines, but cannot show where the field is strongest",
          "It shows which end is north and which is south, but cannot show the shape of the loops",
          "It shows the shape and relative strength of the field, but cannot show the N-to-S direction",
          "It shows the neutral point inside the bar, but cannot show any field outside the magnet",
        ],
        answerIndex: 2,
        explanation:
          "Iron filings become magnetised by induction and align into chains showing the field-line pattern and clustering most densely where the field is strongest (at the poles). However, iron filings have no marked north end, so they cannot distinguish N-to-S direction without a plotting compass. A frequent mistake is assuming iron filings reveal which pole is north.",
        difficulty: "warmup",
        hints: [
          "Can a tiny iron filing tell you whether an arrow points left-to-right or right-to-left?",
          "What DOES the density and pattern of the iron filings show clearly?",
        ],
        strategy: "Iron filings = field shape & relative strength; plotting compass = field direction (N → S)",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm5-03",
        question:
          "A long bar magnet with its north (N) pole at the left end and its south (S) pole at the right end is snapped cleanly into three equal pieces: Left, Middle and Right. What are the poles on the left and right ends of the Middle piece?",
        options: [
          "Left end is S and right end is N",
          "Left end is N and right end is S",
          "Both ends are neutral with no magnetism",
          "Left end is N and right end is also N",
        ],
        answerIndex: 1,
        explanation:
          "Every piece of a broken magnet keeps the same internal domain alignment as the original bar. Because the original magnet had N on the left and S on the right, each of the three pieces — Left, Middle and Right — has an N pole at its left end and an S pole at its right end. A common trap is thinking the middle piece comes from the 'neutral' centre and has no poles.",
        difficulty: "core",
        hints: [
          "Imagine the original bar magnet as a row of tiny aligned arrows all pointing from S to N (right to left).",
          "If you slice that row into three sections without turning any section around, which way do the poles face on the middle section?",
        ],
        strategy: "Breaking a bar magnet preserves domain orientation: every fragment keeps N on the original N side",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm5-04",
        question:
          "Why is it physically impossible for two magnetic field lines around a magnet or arrangement of magnets to cross each other?",
        options: [
          "Magnetic field lines repel each other electrostatically whenever they come close",
          "Two magnets can never occupy the same laboratory bench without demagnetising",
          "Field lines only exist in flat two-dimensional planes around permanent bar magnets",
          "At any single point, the resultant magnetic field has only one unique direction",
        ],
        answerIndex: 3,
        explanation:
          "A field line shows the direction of the resultant magnetic force on a free north pole at each point. If two lines crossed, that single point would have two different resultant field directions at once, which is impossible. Students sometimes invent an electrostatic repulsion between lines rather than stating the unique-direction reason.",
        difficulty: "core",
        hints: [
          "Remember what a field-line arrow tells you about a compass needle placed at that point.",
          "Could a compass needle point in two different directions at the same instant?",
        ],
        strategy: "No crossing field lines = only one resultant field direction at any point in space",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm5-05",
        question:
          "Extension (beyond 4PH1): When magnetising an unmagnetised steel bar by stroking it with one pole of a permanent magnet, why must you stroke repeatedly in the SAME direction (lifting the magnet away on the return pass) rather than rubbing back and forth?",
        options: [
          "Rubbing back and forth generates friction heat that melts the surface of the steel bar",
          "Stroking in one direction turns steel into soft iron so it magnetises more quickly",
          "Stroking in one direction aligns domains consistently, whereas reversing strokes cancel alignment",
          "Lifting the magnet away on the return pass induces an alternating current inside the bar",
        ],
        answerIndex: 2,
        explanation:
          "Each pass in the same direction pulls more magnetic domains into the same orientation, building a strong permanent magnet. If you rubbed the pole back in the opposite direction while touching the steel, the return stroke would pull the domains back the other way and undo the alignment. A common trap is blaming friction heating instead of domain reversal.",
        difficulty: "core",
        hints: [
          "Think about what the moving magnet pole does to the microscopic domains inside the steel.",
          "What happens to those domains if you drag the same pole straight back in the opposite direction?",
        ],
        strategy: "One-way stroking builds consistent domain alignment; back-and-forth strokes undo it",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm5-06",
        question:
          "In a car ignition system, turning the key sends a small current through a relay coil, which closes heavy contacts to power the high-current starter motor. What is the main advantage of using a relay in this circuit?",
        options: [
          "A small isolated switch and thin wires can safely control a separate high-current circuit",
          "The relay steps up the 12 V car battery voltage to 230 V to turn the starter motor",
          "The relay converts the battery's direct current into alternating current for the motor",
          "The relay eliminates the need for a battery by generating its own electrical energy",
        ],
        answerIndex: 0,
        explanation:
          "A relay magnetically links two electrically isolated circuits so a small control current (using thin wires and a small dashboard switch) can switch a separate, much larger load current safely. Students often confuse a relay with a transformer and wrongly claim it steps up voltage.",
        difficulty: "core",
        hints: [
          "Compare the current in the ignition key switch with the huge current needed by a starter motor.",
          "Does a relay change voltage, or does it act as an electromagnetically operated switch?",
        ],
        strategy: "Relay = small control current electromagnetically switches a separate, isolated high-current circuit",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm5-07",
        question:
          "A student grips a horizontal solenoid with their right hand so that their curled fingers follow the direction of conventional current around the turns of wire, and their thumb points to the left. Which statement is correct?",
        options: [
          "The right end is the north pole and field lines emerge from the right end",
          "The left end is the south pole and field lines enter the left end",
          "The left end is the north pole and field lines enter the left end from outside",
          "The left end is the north pole and field lines emerge from the left end",
        ],
        answerIndex: 3,
        explanation:
          "By the right-hand grip rule for a solenoid, when the curled fingers follow the conventional current around the coil, the thumb points out of the north (N) pole. Thus the left end is the N pole, and external magnetic field lines emerge from that left end and curve around to enter the right (S) end. A classic trap is correctly finding the N pole but claiming field lines enter an N pole from outside.",
        difficulty: "core",
        hints: [
          "In the solenoid right-hand grip rule, curled fingers = current, thumb = which magnetic pole?",
          "Do magnetic field lines emerge from or enter a north pole outside the solenoid?",
        ],
        strategy: "Right-hand grip on solenoid: fingers = current → thumb points out of the N pole (where lines emerge)",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm5-08",
        question:
          "Three solenoids of identical length are compared: X has 150 turns, a soft-iron core, and carries 2.0 A; Y has 300 turns, a soft-iron core, and carries 1.5 A; Z has 300 turns, a plastic core, and carries 2.0 A. Which lists them from STRONGEST to WEAKEST electromagnet?",
        options: [
          "Z, then Y, then X",
          "Y, then X, then Z",
          "X, then Y, then Z",
          "Z, then X, then Y",
        ],
        answerIndex: 1,
        explanation:
          "Adding a soft-iron core greatly amplifies a solenoid's magnetic field compared with a non-magnetic plastic core, so Z (plastic core) is by far the weakest despite carrying 2.0 A. Between the two iron-cored electromagnets, strength depends on current × turns: Y has 300 × 1.5 = 450 A·turns while X has 150 × 2.0 = 300 A·turns, so Y is stronger than X. The main trap is multiplying turns × current for Z (600) while ignoring that its plastic core provides no magnetic amplification.",
        difficulty: "challenge",
        hints: [
          "First check the core material of each solenoid: plastic is non-magnetic, whereas soft iron hugely amplifies the field.",
          "Compare the two soft-iron-cored solenoids using ampere-turns (number of turns × current).",
        ],
        strategy: "Check core material first (soft iron ≫ plastic), then compare N × I for iron-cored coils",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm5-09",
        question:
          "Extension (beyond 4PH1): A straight wire carrying a constant current is slowly rotated inside a uniform magnetic field from perpendicular (90°) to the field lines until it lies parallel (0°) to them. How does the magnitude of the magnetic force on the wire change?",
        options: [
          "It stays constant at its maximum value throughout because the current and magnet are unchanged",
          "It decreases smoothly from its maximum value down to zero",
          "It increases smoothly from zero up to its maximum value",
          "It remains at its maximum value until 1° and then drops suddenly to zero at 0°",
        ],
        answerIndex: 1,
        explanation:
          "The motor-effect force is maximum when the conductor is perpendicular to the magnetic field lines (90°) and decreases smoothly to zero as the angle decreases to 0° (parallel to the field lines, where no current cuts across the field). A common misconception is assuming the force stays constant at all angles except exact alignment, or confusing 0° with maximum force.",
        difficulty: "warmup",
        hints: [
          "Recall when the motor-effect force is maximum and when it is zero.",
          "Think about how the perpendicular component of current crossing the field lines changes from 90° down to 0°.",
        ],
        strategy: "Motor-effect force is maximum at 90° (perpendicular) and decreases smoothly to zero at 0° (parallel)",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm5-10",
        question:
          "A vertical wire carries conventional current straight downward. The magnetic field at the wire points horizontally due west. Using Fleming's Left-Hand Rule, what is the direction of the magnetic force on the wire?",
        options: ["Due south", "Due east", "Vertically upward", "Due north"],
        answerIndex: 3,
        explanation:
          "Applying Fleming's Left-Hand Rule: point the First finger (Field) due west and the seCond finger (Current) straight downward; the thuMb (Motion/force) then points due north. Using the right hand by mistake, or swapping the field and current fingers, produces the opposite direction (due south).",
        difficulty: "core",
        hints: [
          "Use your LEFT hand: First = Field (west), seCond = Current (downward).",
          "Face north so west is to your left: point left index finger left and middle finger down — where does your thumb point?",
        ],
        strategy: "FLHR: First finger west, second finger downward → thumb points due north",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm5-11",
        question:
          "A horizontal rectangular coil of a d.c. motor sits in a magnetic field pointing from left to right (N on left, S on right). Current flows INTO the page along the left side AB and OUT of the page along the right side CD. What forces act on sides AB and CD?",
        options: [
          "Side AB is pushed downward and side CD is pushed upward",
          "Side AB is pushed upward and side CD is pushed downward",
          "Both sides AB and CD are pushed downward together",
          "Side AB is pushed left and side CD is pushed right",
        ],
        answerIndex: 0,
        explanation:
          "By Fleming's Left-Hand Rule with First finger pointing right (N to S): on side AB, seCond finger into the page gives thuMb pointing downward; on side CD, seCond finger out of the page gives thuMb pointing upward. These equal and opposite forces create an anticlockwise torque that rotates the coil. A frequent mistake is predicting forces along the magnetic field (left/right) or using the right hand (swapping up and down).",
        difficulty: "core",
        hints: [
          "Apply Fleming's Left-Hand Rule separately to side AB and side CD with Field pointing left to right.",
          "On side AB, current goes into the page — check your thumb; on side CD, current reverses, so the force must reverse too.",
        ],
        strategy: "Apply FLHR to each coil side independently: opposite currents give opposite vertical forces (a torque)",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm5-12",
        question:
          "A student connects a moving-coil loudspeaker to a steady 1.5 V d.c. battery instead of an alternating audio signal. What happens to the speaker cone while the steady direct current flows?",
        options: [
          "It vibrates back and forth rapidly at 50 Hz, producing a loud continuous hum",
          "It spins continuously around the central magnet pole like a d.c. motor",
          "It moves to one displaced position and stays stationary there, giving only a single click on connection",
          "It does not move at all because direct current produces no magnetic field in the coil",
        ],
        answerIndex: 2,
        explanation:
          "A steady direct current produces a steady magnetic field in the coil, which interacts with the permanent magnet to create a constant force in one direction. The cone moves out (or in) once and stays held at that displaced position — producing only a brief click rather than continuous sound waves, which require an alternating current to reverse the force repeatedly.",
        difficulty: "challenge",
        hints: [
          "Does a steady direct current ever reverse direction?",
          "If the motor-effect force stays constant in one direction, does the cone vibrate or hold one position?",
        ],
        strategy: "Steady d.c. → constant one-way force → cone shifts once and holds position (no continuous vibration)",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm5-13",
        question:
          "A student holds a bar magnet completely stationary on a wooden bench and moves a coil of wire connected to a centre-zero galvanometer quickly over the magnet, then stops. What does the galvanometer show?",
        options: [
          "Zero throughout because the magnet itself did not move at all",
          "A steady constant deflection for as long as the coil rests over the magnet",
          "A steady alternating swing even after the coil has stopped moving",
          "A brief deflection while the coil moves, returning to zero once it stops",
        ],
        answerIndex: 3,
        explanation:
          "Electromagnetic induction depends only on relative motion between the conductor and the magnetic field. Moving the coil over a stationary magnet changes the magnetic flux through the coil and induces a brief e.m.f. and current; once the coil stops, the flux is constant and the reading returns to zero. A common misconception is believing the magnet must be the object that moves.",
        difficulty: "warmup",
        hints: [
          "Does induction require the magnet to move, or only RELATIVE motion between magnet and coil?",
          "Once the coil stops moving, is the magnetic flux through it still changing?",
        ],
        strategy: "Relative motion induces e.m.f. (coil moving or magnet moving); stopping returns e.m.f. to zero",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm5-14",
        question:
          "When the north pole of a bar magnet is pushed into a coil at a steady speed, a centre-zero ammeter deflects 4 divisions to the right. The same north pole is then pulled out of the same end at TWICE the speed. What does the ammeter show?",
        options: [
          "A deflection of 8 divisions to the right",
          "A deflection of 8 divisions to the left",
          "A deflection of 2 divisions to the left",
          "A deflection of 4 divisions to the left",
        ],
        answerIndex: 1,
        explanation:
          "Reversing the direction of motion (pulling out instead of pushing in) reverses the direction of the induced current, so the needle deflects to the left. Moving the magnet twice as fast doubles the rate of change of magnetic flux, doubling the induced e.m.f. and current from 4 divisions to 8 divisions. Common traps are forgetting to flip the direction (8 right) or forgetting to double the size (4 left).",
        difficulty: "core",
        hints: [
          "Split the change into two parts: (1) opposite direction of motion, and (2) twice the speed.",
          "Opposite direction reverses the deflection; twice the speed doubles its size.",
        ],
        strategy: "Check both sign (direction of motion flips polarity) and magnitude (speed × 2 → e.m.f. × 2)",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm5-15",
        question:
          "Two separate insulated coils, P and Q, are placed side by side on a soft-iron rod. Coil P is wired to a d.c. battery and a switch, while coil Q is wired only to a sensitive galvanometer. When does the galvanometer show a deflection?",
        options: [
          "Only at the brief moments when the switch is closed or opened",
          "Continuously for the entire time the switch remains closed",
          "Never, because there is no electrical wire connecting coil P to coil Q",
          "Only while the switch stays open and no current flows in coil P",
        ],
        answerIndex: 0,
        explanation:
          "Closing the switch causes the current in P (and the magnetic flux in the iron rod) to grow rapidly from zero, inducing a momentary pulse of e.m.f. in Q by mutual induction; opening the switch causes the flux to collapse, inducing a pulse in the opposite direction. While the steady d.c. flows continuously, the flux is constant so the reading is zero. Students often think steady current in P induces a steady current in Q.",
        difficulty: "core",
        hints: [
          "An e.m.f. is induced in Q ONLY while the magnetic flux passing through Q is changing.",
          "When is the magnetic field of a d.c.-powered coil P actually changing?",
        ],
        strategy: "Mutual induction with d.c. happens only during switching on (rising flux) and switching off (falling flux)",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm5-16",
        question:
          "Extension (beyond 4PH1): Why does it require extra mechanical work to push a bar magnet into a closed coil of wire, whereas almost no resistance is felt when pushing the same magnet into an identical open-circuit coil?",
        options: [
          "Air trapped inside the closed coil pushes back harder than air in an open coil",
          "The permanent magnet gains extra mass when surrounded by a complete copper circuit",
          "Induced current in the closed coil creates an opposing magnetic field you must push against",
          "Static electric charge builds up on the closed coil and repels the metal magnet",
        ],
        answerIndex: 2,
        explanation:
          "In a closed circuit, the induced e.m.f. drives an induced current whose magnetic field opposes the magnet's motion (Lenz's law), so you must do mechanical work against this magnetic repulsion — and that work is transferred into electrical energy. In an open circuit, no current can flow, so there is no opposing magnetic field. A frequent trap is thinking an induced e.m.f. alone produces repulsion even when no current flows.",
        difficulty: "challenge",
        hints: [
          "Compare whether an induced CURRENT can flow in a closed coil versus an open-circuit coil.",
          "Link Lenz's law to conservation of energy: where does the electrical energy in the closed coil come from?",
        ],
        strategy: "Closed circuit → induced current → opposing magnetic field (Lenz's law) → mechanical work becomes electrical energy",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm5-17",
        question:
          "A transformer has 150 turns on its primary coil and 600 turns on its secondary coil. What type of transformer is it, and how does its output voltage compare with its input voltage?",
        options: [
          "Step-down transformer; output voltage is one quarter of the input voltage",
          "Step-up transformer; output voltage is four times the input voltage",
          "Step-up transformer; output voltage is four times smaller than input voltage",
          "Step-down transformer; output voltage is four times the input voltage",
        ],
        answerIndex: 1,
        explanation:
          "Because the secondary coil has more turns than the primary coil (Ns = 600 > Np = 150), it is a step-up transformer. By Vs / Vp = Ns / Np = 600 / 150 = 4, the output (secondary) voltage is four times the input (primary) voltage. Students sometimes invert the ratio and mistakenly label Ns > Np as step-down.",
        difficulty: "warmup",
        hints: [
          "Compare Ns (600 turns) with Np (150 turns): more turns on the secondary means higher or lower voltage?",
          "Calculate the turns ratio Ns / Np = 600 / 150.",
        ],
        strategy: "Ns > Np → step-up (Vs > Vp); ratio Ns / Np directly gives Vs / Vp",
        guideRef: "Transformers and the National Grid",
      },
      {
        id: "phys-magnetism-bm5-18",
        question:
          "A step-down transformer reduces a 240 V a.c. supply to 12 V a.c. to power a model railway. If the secondary coil has 60 turns, how many turns must the primary coil have?",
        options: ["3", "300", "2400", "1200"],
        answerIndex: 3,
        explanation:
          "Using Vp / Vs = Np / Ns, we get Np = Ns × (Vp / Vs) = 60 × (240 / 12) = 60 × 20 = 1200 turns. Common errors are dividing instead of multiplying (60 / 20 = 3 turns) or miscalculating 240 / 12 as 40 (giving 2400 turns) or 5 (giving 300 turns).",
        difficulty: "core",
        hints: [
          "Because this is a step-down transformer (240 V → 12 V), the primary coil must have MORE turns than the secondary.",
          "Calculate 240 / 12 = 20, then multiply the 60 secondary turns by 20.",
        ],
        strategy: "Step-down means Np > Ns: find Vp / Vs = 20, then Np = 20 × Ns",
        guideRef: "Transformers and the National Grid",
      },
      {
        id: "phys-magnetism-bm5-19",
        question:
          "A transformer has 200 primary turns and 1000 secondary turns. A student connects its primary coil to a 12 V d.c. battery through a closed switch and measures the steady secondary voltage after several seconds. What does the voltmeter read?",
        options: ["60 V", "2.4 V", "0 V", "12 V"],
        answerIndex: 2,
        explanation:
          "A steady direct current from a 12 V battery creates a constant (unchanging) magnetic flux in the soft-iron core. Because there is no change in magnetic flux, no e.m.f. is induced in the secondary coil and the voltmeter reads 0 V. The classic exam trap is blindly applying the turns ratio formula (12 × 1000 / 200 = 60 V) without noticing the input is d.c.",
        difficulty: "challenge",
        hints: [
          "Look carefully at the type of power supply connected to the primary coil!",
          "Can a steady direct current produce a continuously changing magnetic flux?",
        ],
        strategy: "Always check 'a.c.' vs 'd.c.' before using the turns ratio equation — steady d.c. gives 0 V output",
        guideRef: "Transformers and the National Grid",
      },
      {
        id: "phys-magnetism-bm5-20",
        question:
          "A generator transmits 200 kW of electrical power along cables of total resistance 5.0 Ω at a transmission voltage of 20 kV. How much power is wasted as heat in the cables?",
        options: ["500 W", "50 W", "2000 W", "5000 W"],
        answerIndex: 0,
        explanation:
          "First find the cable current using P = VI: I = 200 000 W / 20 000 V = 10 A. Then find the heating power loss using P_loss = I²R = 10² × 5.0 = 100 × 5.0 = 500 W. Common traps are forgetting to square the current (10 × 5.0 = 50 W) or making a power-of-ten slip in the final multiplication (5000 W).",
        difficulty: "challenge",
        hints: [
          "Step 1: convert 200 kW and 20 kV to watts and volts, then find the current I = P / V.",
          "Step 2: calculate cable heating loss with P_loss = I²R — remember to square I.",
        ],
        strategy: "Transmission loss two-step: I = P / V, then P_loss = I²R",
        guideRef: "Transformers and the National Grid",
      },
    ],
  },
  {
    id: "phys-magnetism-bankmcq-6",
    title: "Question Bank — MCQ Paper 6",
    description:
      "Higher-tier reasoning, multi-step calculations and cross-concept mastery across magnetism and electromagnetism.",
    questions: [
      {
        id: "phys-magnetism-bm6-01",
        question:
          "Three identical unpainted bars consist of one permanent magnet, one unmagnetised soft-iron bar, and one brass bar. Bars 1 and 2 attract each other even when bar 1 is reversed end-for-end, while bar 3 neither attracts nor repels either bar. What can be deduced with certainty?",
        options: [
          "Bar 1 is definitely the permanent magnet and bar 2 is definitely soft iron",
          "Bar 2 is definitely the permanent magnet and bar 3 is definitely soft iron",
          "Bars 1 and 2 are both permanent magnets with opposite poles at their ends",
          "Bar 3 is definitely brass, while bars 1 and 2 are the magnet and soft iron",
        ],
        answerIndex: 3,
        explanation:
          "Because bar 3 shows no magnetic interaction with either bar, it must be the non-magnetic brass bar. Bars 1 and 2 attract regardless of orientation because a magnet attracts both ends of an unmagnetised soft-iron bar by induction — so one of them is the magnet and the other is soft iron, though this test alone cannot distinguish which is which. A common error is assuming bar 1 must be the magnet just because it was reversed.",
        difficulty: "core",
        hints: [
          "First identify the non-magnetic bar (brass) from the lack of attraction or repulsion.",
          "If two bars attract no matter which way one is turned, could both be permanent magnets? Can you yet tell which of the two is iron?",
        ],
        strategy: "No interaction → non-magnetic; always-attracting pair → one magnet + one unmagnetised magnetic bar",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm6-02",
        question:
          "The flat north and south pole faces of a horseshoe magnet sit 2 cm apart facing each other. How does the magnetic field in the middle of the gap compare with the field just outside the edges of the gap?",
        options: [
          "It is weaker in the middle of the gap and becomes parallel and uniform at the outer edges",
          "It is nearly uniform with parallel lines in the middle, and weaker with curved lines at the edges",
          "It forms a zero-field neutral point in the middle and becomes strongest far outside the edges",
          "It is strictly uniform everywhere inside and outside the horseshoe with identical line spacing",
        ],
        answerIndex: 1,
        explanation:
          "Between two close, flat opposite poles (N facing S), the field lines across the middle of the gap are straight, parallel and evenly spaced (a strong, nearly uniform field). Near the outer edges of the gap, the lines bow outward and spread further apart, showing a weaker non-uniform field. Students often confuse opposite poles with like poles and wrongly expect a neutral point in the centre.",
        difficulty: "core",
        hints: [
          "Are the facing poles of a horseshoe magnet like poles or unlike poles?",
          "Recall how field lines behave across the middle of a narrow N–S gap versus around its outer edges.",
        ],
        strategy: "Close flat unlike poles: uniform parallel field in the centre, bowing weaker fringe at the edges",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm6-03",
        question:
          "A student slides a thin sheet of aluminium between a strong bar magnet and a small steel ball bearing resting on a desk. What happens to the magnetic attraction between the magnet and the steel ball bearing?",
        options: [
          "The magnet still attracts the steel ball bearing through the non-magnetic aluminium sheet",
          "The attraction drops to zero because any solid sheet of metal blocks magnetic fields",
          "The aluminium sheet becomes magnetised and strongly repels the steel ball bearing",
          "The attraction doubles because aluminium concentrates the magnetic field lines like iron",
        ],
        answerIndex: 0,
        explanation:
          "Aluminium is a non-magnetic material, so magnetic field lines pass right through it unaffected and the magnet continues to attract the steel ball bearing on the far side. A widespread misconception is believing that all metals block magnetic fields or behave like soft iron.",
        difficulty: "core",
        hints: [
          "Classify aluminium: is it a magnetic material or a non-magnetic material?",
          "Do magnetic fields pass through non-magnetic barriers like paper, wood, glass and aluminium?",
        ],
        strategy: "Magnetic fields pass straight through non-magnetic materials (including aluminium and copper)",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm6-04",
        question:
          "Two identical steel bars X and Y consist of one permanent magnet and one unmagnetised steel bar. When the middle of bar X is brought to an end of bar Y, there is almost no pull; when the middle of bar Y is brought to an end of bar X, there is strong attraction. Which bar is the permanent magnet, and why?",
        options: [
          "Bar Y is the magnet because a permanent magnet is always strongest at its exact centre",
          "Bar Y is the magnet because unmagnetised steel can only attract at its two outer ends",
          "Bar X is the magnet because its field is strongest at its poles and weakest at its middle",
          "Neither bar can be identified unless a third permanent magnet is brought in to test repulsion",
        ],
        answerIndex: 2,
        explanation:
          "A bar magnet's magnetic field is concentrated at its two poles (ends) and very weak at its middle. Bringing the strong pole (end) of magnet X near the middle of unmagnetised steel bar Y induces poles and causes strong attraction, whereas bringing the weak middle of magnet X near an end of Y produces almost no pull — proving bar X is the permanent magnet. Students often get the T-test backwards by thinking the bar whose middle attracts is the magnet.",
        difficulty: "challenge",
        hints: [
          "Where on a bar magnet is the magnetic field strongest, and where is it weakest?",
          "Which bar's END caused strong attraction when touched to the other bar's MIDDLE?",
        ],
        strategy: "T-test: the magnet's END strongly attracts the unmagnetised bar's MIDDLE, not vice versa",
        guideRef: "Magnets, Poles and Magnetic Fields",
      },
      {
        id: "phys-magnetism-bm6-05",
        question:
          "An electromagnet coil of fixed resistance 6.0 Ω is connected first to a 6.0 V d.c. supply and then to an 18 V d.c. supply. Assuming the soft-iron core does not saturate, how do the current and electromagnet strength change?",
        options: [
          "Current falls from 3.0 A to 1.0 A and the electromagnet becomes weaker",
          "Current triples from 1.0 A to 3.0 A and the electromagnet becomes much stronger",
          "Current stays constant at 1.0 A because the coil resistance is unchanged",
          "Current triples from 1.0 A to 3.0 A while the electromagnet's strength stays the same",
        ],
        answerIndex: 1,
        explanation:
          "By V = IR, the current rises from 6.0 / 6.0 = 1.0 A to 18 / 6.0 = 3.0 A (tripling). Because increasing the current in a solenoid increases the strength of its magnetic field, the electromagnet becomes much stronger. A common trap is assuming changing voltage does not affect electromagnet strength unless you also change the number of turns.",
        difficulty: "core",
        hints: [
          "Use I = V / R to find the current at 6.0 V and at 18 V.",
          "Recall how electromagnet strength depends on the size of the current in the coil.",
        ],
        strategy: "Combine Ohm's law (I = V / R) with electromagnet factors: higher voltage → higher current → stronger field",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm6-06",
        question:
          "A long straight horizontal wire carries a large conventional current due east. A small plotting compass is held directly ABOVE the wire (ignoring the Earth's weak magnetic field). In which direction does the north pole of the compass needle point?",
        options: ["Due north", "Due east", "Due west", "Due south"],
        answerIndex: 3,
        explanation:
          "Applying the right-hand grip rule with your right thumb pointing due east (conventional current), your fingers curl OVER the top of the wire toward the south (and underneath toward the north). Therefore, directly above the wire the magnetic field points due south. Common mistakes are pointing the compass north (which is the field BELOW the wire) or east along the current.",
        difficulty: "core",
        hints: [
          "Face north so east is to your right, and point your right thumb to the right (east) along the wire.",
          "Watch which direction your right-hand fingers sweep across the TOP surface of the wire.",
        ],
        strategy: "Right-hand grip with thumb east: fingers sweep south ABOVE the wire and north BELOW the wire",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm6-07",
        question:
          "A scrapyard electromagnet carrying direct current is holding a heavy block of unmagnetised soft iron suspended in mid-air. If the direction of the direct current is suddenly reversed to the same magnitude, what happens to the iron block once the current is steady again?",
        options: [
          "It is violently repelled downward because the electromagnet's poles have reversed",
          "It drops freely under gravity because reversed current cannot magnetise soft iron",
          "It remains attracted because the soft iron acquires the opposite induced pole again",
          "It rotates upside down in mid-air before falling straight to the ground",
        ],
        answerIndex: 2,
        explanation:
          "Reversing the current swaps the N and S poles of the electromagnet, but soft iron is magnetised by induction so its nearest surface immediately acquires the new opposite pole (N if facing S, or S if facing N). Because unlike poles still face each other, the electromagnet still attracts the iron block. The classic trap is thinking reversing the poles of an electromagnet makes it repel an unmagnetised iron load.",
        difficulty: "challenge",
        hints: [
          "Remember that the soft-iron block is NOT a permanent magnet — its poles are induced by the crane.",
          "If the bottom of the electromagnet switches from N to S, what induced pole forms on the top of the soft iron?",
        ],
        strategy: "Induced magnetism always makes the nearest face an unlike pole → both N and S attract soft iron",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm6-08",
        question:
          "When a horizontal solenoid is switched on, conventional current flows clockwise as viewed face-on from its right-hand end. A permanent bar magnet is suspended near the right-hand end with its south (S) pole facing the solenoid. What happens to the bar magnet?",
        options: [
          "It is repelled away from the solenoid because the right end of the solenoid is a south pole",
          "It is attracted toward the solenoid because the right end of the solenoid is a north pole",
          "It is attracted toward the solenoid because clockwise current always creates a north pole",
          "It experiences no force because a solenoid cannot exert forces on a permanent magnet",
        ],
        answerIndex: 0,
        explanation:
          "By the solenoid end rule, clockwise conventional current viewed from an end means that end is a south (S) pole. Since the right end of the solenoid is an S pole facing the bar magnet's S pole, like poles repel and the bar magnet is pushed away. Common errors are mixing up clockwise = S with anticlockwise = N, or forgetting that like poles repel.",
        difficulty: "challenge",
        hints: [
          "Step 1: use the solenoid end rule (clockwise = S, anticlockwise = N) for the right-hand end.",
          "Step 2: apply the law of poles between that end of the solenoid and the bar magnet's facing S pole.",
        ],
        strategy: "Combine solenoid end rule (clockwise = S) with law of poles (S facing S → repulsion)",
        guideRef: "Induced Magnetism, Permanent vs Temporary Magnets, and Electromagnets",
      },
      {
        id: "phys-magnetism-bm6-09",
        question:
          "Which statement accurately contrasts the main energy transfer and rotating contact arrangement in a simple d.c. motor and a simple a.c. generator?",
        options: [
          "A d.c. motor transfers kinetic to electrical energy via slip rings; an a.c. generator does the reverse",
          "Both devices use a split-ring commutator, differing only in whether a battery is connected",
          "A d.c. motor transfers electrical to kinetic energy via a commutator; an a.c. generator transfers kinetic to electrical via slip rings",
          "A d.c. motor uses slip rings to keep current one-way; an a.c. generator uses a commutator to alternate output",
        ],
        answerIndex: 2,
        explanation:
          "A simple d.c. motor takes electrical input and transfers it into kinetic (mechanical) energy of rotation using a split-ring commutator to reverse coil current every half-turn. An a.c. generator takes mechanical kinetic input and transfers it into alternating electrical output using two continuous slip rings. Students often swap slip rings and the split-ring commutator under exam pressure.",
        difficulty: "core",
        hints: [
          "Match each device to its input and output energy: motor = electrical → kinetic; generator = kinetic → electrical.",
          "Recall which device uses a split-ring commutator and which uses two separate slip rings.",
        ],
        strategy: "Motor = electrical → kinetic + split-ring commutator; a.c. generator = kinetic → electrical + slip rings",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm6-10",
        question:
          "A simple d.c. motor coil rotates clockwise when viewed from the front. If the battery leads are swapped to reverse the supply current (keeping the magnets and voltage unchanged), how does the motor behave?",
        options: [
          "It keeps spinning clockwise because the split-ring commutator cancels the battery reversal",
          "It spins anticlockwise at the same speed because the forces on both sides reverse direction",
          "It stops completely because a split-ring commutator only conducts current in one direction",
          "It spins anticlockwise at half the speed because the coil now fights its own commutator",
        ],
        answerIndex: 1,
        explanation:
          "Reversing the d.c. supply reverses the current in every part of the coil, so by Fleming's Left-Hand Rule the forces on both active sides reverse direction while keeping the same size; the coil therefore spins in the opposite direction (anticlockwise) at the same speed. A common trap is thinking the split-ring commutator stops a motor from reversing.",
        difficulty: "core",
        hints: [
          "Does reversing the battery reverse the current in the coil sides relative to the unchanged magnetic field?",
          "Check how reversing the current affects both the direction and the size of the motor-effect force.",
        ],
        strategy: "Reversing battery polarity reverses a d.c. motor's spin direction without changing its speed",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm6-11",
        question:
          "A straight wire carrying conventional current perpendicularly INTO the page sits inside a uniform horizontal magnetic field pointing from left to right. Where do the two magnetic fields reinforce each other, and which way is the wire pushed?",
        options: [
          "They reinforce below the wire and weaken above it, so the wire is pushed upward",
          "They reinforce above the wire and weaken below it, so the wire is pushed upward",
          "They reinforce below the wire and weaken above it, so the wire is pushed downward",
          "They reinforce above the wire and weaken below it, so the wire is pushed downward",
        ],
        answerIndex: 3,
        explanation:
          "By the right-hand grip rule (thumb into the page), the wire's circular field goes clockwise — pointing left-to-right ABOVE the wire (reinforcing the magnet's field) and right-to-left BELOW the wire (weakening it). The catapult-field resultant pushes the wire from the stronger-field region toward the weaker-field region, so it is pushed downward (confirmed by Fleming's Left-Hand Rule). A frequent trap is thinking the wire moves toward the stronger field rather than away from it.",
        difficulty: "challenge",
        hints: [
          "Use the right-hand grip rule (thumb into page → clockwise circles) to see whether the wire's field points right ABOVE or BELOW the wire.",
          "Remember that the motor force always pushes a wire FROM the stronger combined field TOWARD the weaker field — and verify with FLHR.",
        ],
        strategy: "Catapult field: wire is pushed from where fields reinforce (stronger) toward where they cancel (weaker)",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm6-12",
        question:
          "A beam of positively charged alpha particles travels vertically upward into a uniform horizontal magnetic field pointing due east. In which direction is the beam initially deflected?",
        options: ["Due north", "Due south", "Due west", "Vertically downward"],
        answerIndex: 0,
        explanation:
          "Because alpha particles are positively charged, their motion defines the direction of conventional current directly — vertically upward. Using Fleming's Left-Hand Rule with First finger (Field) pointing due east and seCond finger (Conventional Current) pointing vertically upward, the thuMb (force) points due north. A common trap is flipping the current direction as if alpha particles were negatively charged electrons, which falsely gives due south.",
        difficulty: "challenge",
        hints: [
          "Check the charge of an alpha particle: positive charges move in the SAME direction as conventional current.",
          "Apply Fleming's Left-Hand Rule with First finger = east and seCond finger = upward.",
        ],
        strategy: "Positive particles → conventional current matches particle velocity; then apply FLHR",
        guideRef: "The Motor Effect and Fleming's Left-Hand Rule",
      },
      {
        id: "phys-magnetism-bm6-13",
        question:
          "A straight copper wire connected to a sensitive ammeter lies horizontally between the north and south poles of a horseshoe magnet. In which direction can the wire be moved WITHOUT inducing any e.m.f.?",
        options: [
          "Parallel to the magnetic field lines, directly from the north pole toward the south pole",
          "Vertically upward across the gap, perpendicular to the magnetic field lines",
          "Vertically downward across the gap, perpendicular to the magnetic field lines",
          "Diagonally upward at 45° across the magnetic field lines inside the gap",
        ],
        answerIndex: 0,
        explanation:
          "An e.m.f. is induced only when a conductor cuts across magnetic field lines (changing the magnetic flux). Moving the wire parallel to the field lines — directly from the N pole toward the S pole — cuts zero field lines and induces zero e.m.f. Students often think ANY motion inside a magnetic field induces a voltage.",
        difficulty: "core",
        hints: [
          "To induce an e.m.f., the moving wire must CUT across magnetic field lines.",
          "Which direction of motion slides along the field lines without cutting a single one?",
        ],
        strategy: "Zero induced e.m.f. occurs when motion is parallel to the magnetic field lines (no flux cutting)",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm6-14",
        question:
          "The rectangular coil of a simple a.c. generator rotates steadily at 50 complete revolutions per second in a uniform magnetic field. What is the frequency of the output e.m.f., and how often does the current reverse direction?",
        options: [
          "25 Hz, reversing direction once during every complete revolution",
          "100 Hz, reversing direction four times during every complete revolution",
          "50 Hz, reversing direction twice during every complete revolution",
          "50 Hz, remaining in the same direction throughout every complete revolution",
        ],
        answerIndex: 2,
        explanation:
          "One complete revolution of a simple two-pole a.c. generator coil produces one full sinusoidal cycle, so 50 revolutions per second gives a frequency of 50 Hz (standard mains frequency). During each full revolution, the coil sides swap upward/downward motion every half-turn, so the induced current reverses direction twice per revolution (100 reversals per second). A frequent mistake is equating the two reversals per cycle with a frequency of 100 Hz.",
        difficulty: "core",
        hints: [
          "How many complete a.c. wave cycles are produced in one full 360° turn of the generator coil?",
          "Remember that in an a.c. generator, the output reverses direction every half-turn.",
        ],
        strategy: "1 full revolution = 1 a.c. cycle (frequency = rev/s) and 2 half-turns (2 reversals per revolution)",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm6-15",
        question:
          "Extension (beyond 4PH1): The south (S) pole of a bar magnet is pulled rapidly AWAY from the right-hand end of a closed solenoid. By Lenz's law and the solenoid end rule, what pole is induced at the right-hand end, and which way does the induced current flow when viewed face-on from the right?",
        options: [
          "A south pole, with induced current flowing clockwise",
          "A south pole, with induced current flowing anticlockwise",
          "A north pole, with induced current flowing clockwise",
          "A north pole, with induced current flowing anticlockwise",
        ],
        answerIndex: 3,
        explanation:
          "By Lenz's law, the induced current opposes the removal of the south pole by attracting it back — so the right-hand end of the solenoid becomes a north (N) pole. By the solenoid end rule, a north pole viewed face-on corresponds to anticlockwise conventional current (aNticlockwise = N). Common traps are thinking the coil makes a like pole (S) even when the magnet is pulled away, or mixing up clockwise and anticlockwise.",
        difficulty: "challenge",
        hints: [
          "Step 1 (Lenz's law): to oppose a south pole being pulled AWAY, must the near end of the coil attract it or repel it?",
          "Step 2 (end rule): once you know the pole at the right end, match N = anticlockwise and S = clockwise.",
        ],
        strategy: "Pulling S away → coil attracts it with N pole (Lenz's law) → anticlockwise current (end rule)",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm6-16",
        question:
          "Extension (beyond 4PH1): A straight vertical metal rod is moved horizontally to the right across the page through a uniform magnetic field pointing perpendicularly OUT of the page. Using Fleming's Right-Hand Rule, in which direction is conventional current induced along the rod?",
        options: [
          "Up the page",
          "Down the page",
          "Into the page",
          "To the left",
        ],
        answerIndex: 1,
        explanation:
          "Applying Fleming's Right-Hand Rule: point the First finger (Field) perpendicularly out of the page (toward you) and the thuMb (Motion) to the right across the page; the seCond finger (induced Current) then points straight down the page. Using the left hand instead of the right hand is the classic trap, yielding the opposite direction (up the page).",
        difficulty: "challenge",
        hints: [
          "Because motion through a field induces current, use Fleming's RIGHT-Hand Rule.",
          "Point your right index finger straight out of the page toward you and your right thumb to the right — check your middle finger.",
        ],
        strategy: "FRHR: First finger out of page, thumb right → second finger (induced current) points down the page",
        guideRef: "Electromagnetic Induction and the A.C. Generator",
      },
      {
        id: "phys-magnetism-bm6-17",
        question:
          "What is the primary reason that mains electricity is generated and distributed across the National Grid as alternating current (50 Hz) rather than direct current?",
        options: [
          "Alternating current travels faster through copper wires than direct current does",
          "Direct current cannot heat kettles or light filament lamps inside domestic homes",
          "Alternating current produces zero heating loss in cables even at low voltage",
          "Only alternating current can be stepped up and down efficiently using transformers",
        ],
        answerIndex: 3,
        explanation:
          "Transformers work by electromagnetic induction and therefore require a continually changing magnetic flux, which only alternating current provides. Stepping voltage up for transmission and down for safe use is essential to keep cable losses small, which is the main reason mains electricity is distributed as a.c. A common misconception is believing that a.c. itself eliminates I²R heating without needing high voltage.",
        difficulty: "core",
        hints: [
          "What essential National Grid devices only operate with alternating current?",
          "Why does efficient long-distance transmission depend on those devices?",
        ],
        strategy: "Mains is a.c. because transformers need a.c. to step voltage up for transmission and down for safe use",
        guideRef: "Transformers and the National Grid",
      },
      {
        id: "phys-magnetism-bm6-18",
        question:
          "An ideal transformer has 2000 primary turns and 100 secondary turns. Its primary coil is connected to a 240 V a.c. supply and draws a primary current of 0.50 A. What are the secondary voltage and secondary current?",
        options: [
          "12 V and 10 A",
          "12 V and 0.025 A",
          "12 V and 0.50 A",
          "4800 V and 0.025 A",
        ],
        answerIndex: 0,
        explanation:
          "From Vp / Vs = Np / Ns, Vs = 240 × (100 / 2000) = 12 V (stepped down by a factor of 20). For an ideal transformer, VpIp = VsIs, so Is = (240 × 0.50) / 12 = 120 / 12 = 10 A (stepped up by the same factor of 20). Classic mistakes are dividing the current by 20 as well (0.025 A), assuming current stays unchanged (0.50 A), or inverting the turns ratio (4800 V).",
        difficulty: "challenge",
        hints: [
          "Step 1: use Vp / Vs = Np / Ns to find Vs (fewer secondary turns → lower voltage).",
          "Step 2: use input power = output power (VpIp = VsIs) to find Is.",
        ],
        strategy: "Step-down by 20× means voltage ÷ 20 and ideal current × 20 (power VpIp = VsIs conserved)",
        guideRef: "Transformers and the National Grid",
      },
      {
        id: "phys-magnetism-bm6-19",
        question:
          "A power station transmits 4.0 MW along cables of total resistance 2.0 Ω. Originally it transmits at 20 kV, and then a step-up transformer raises the transmission voltage to 200 kV. What is the power wasted in the cables at 200 kV, and by what factor did stepping up the voltage reduce the wasted power?",
        options: [
          "8.0 kW; reduced by a factor of 10",
          "800 W; reduced by a factor of 100",
          "80 W; reduced by a factor of 1000",
          "40 W; reduced by a factor of 200",
        ],
        answerIndex: 1,
        explanation:
          "At 200 kV, the cable current is I = 4 000 000 W / 200 000 V = 20 A, so the power lost as heat is P_loss = I²R = 20² × 2.0 = 400 × 2.0 = 800 W. Because raising the voltage by a factor of 10 (20 kV → 200 kV) reduced the current by a factor of 10 (200 A → 20 A), the heating loss I²R fell by 10² = 100 (from 80 kW down to 800 W). A frequent mistake is assuming a 10× voltage rise cuts losses only by 10× (to 8.0 kW).",
        difficulty: "challenge",
        hints: [
          "Find the current at 200 kV using I = P / V (with P = 4 000 000 W and V = 200 000 V), then compute I²R.",
          "Check the voltage ratio 200 kV / 20 kV = 10, and remember P_loss depends on I².",
        ],
        strategy: "Voltage × 10 → current ÷ 10 → heating loss I²R ÷ 100; verify numerically at 200 kV",
        guideRef: "Transformers and the National Grid",
      },
      {
        id: "phys-magnetism-bm6-20",
        question:
          "A power station feeds 10 MW of electrical power at 50 kV into transmission cables with a total resistance of 10 Ω. What percentage of the input power is wasted as heat in the cables?",
        options: ["0.020%", "0.40%", "4.0%", "40%"],
        answerIndex: 2,
        explanation:
          "First convert to base SI units: P = 10 000 000 W and V = 50 000 V, so I = P / V = 10 000 000 / 50 000 = 200 A. The heating power wasted in the cables is P_loss = I²R = 200² × 10 = 400 000 W (0.40 MW). Expressed as a percentage of 10 MW, this is (0.40 / 10) × 100% = 4.0%. Common errors are omitting the × 100% step (giving 0.04 or misreading 0.40%), forgetting to square I (200 × 10 = 2000 W → 0.020%), or slipping a factor of ten (40%).",
        difficulty: "challenge",
        hints: [
          "Step 1: calculate the cable current I = 10 000 000 W / 50 000 V.",
          "Step 2: calculate P_loss = I²R, then divide P_loss by 10 000 000 W and multiply by 100%.",
        ],
        strategy: "Three-step grid audit: I = P / V → P_loss = I²R → % lost = (P_loss / P_in) × 100%",
        guideRef: "Transformers and the National Grid",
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
